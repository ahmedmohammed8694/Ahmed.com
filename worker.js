const DEFAULT_TARGET_EMAIL = 'ahmed.mohammed8694@gmail.com';

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

async function sendViaResend(env, { name, email, subject, message }) {
  const toEmail = env.MAIL_TO || DEFAULT_TARGET_EMAIL;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: env.MAIL_FROM || 'Portfolio Contact <onboarding@resend.dev>',
      to: [toEmail],
      reply_to: email,
      subject: `[Portfolio] ${subject} - ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Resend error (${res.status})`);
  }
  return data;
}

async function sendViaWeb3Forms(env, { name, email, subject, message }) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      access_key: env.WEB3FORMS_ACCESS_KEY,
      name,
      email,
      replyto: email,
      subject: `[Portfolio] ${subject} - ${name}`,
      message
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.message || `Web3Forms error (${res.status})`);
  }
  return data;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact' && request.method === 'POST') {
      try {
        const body = await request.json();
        const name = String(body.name || '').trim();
        const email = String(body.email || '').trim();
        const subject = String(body.subject || 'Portfolio Inquiry').trim();
        const message = String(body.message || '').trim();

        if (!name || !email || !message) {
          return jsonResponse({ success: false, message: 'Name, email, and message are required.' }, 400);
        }

        if (env.RESEND_API_KEY) {
          await sendViaResend(env, { name, email, subject, message });
          return jsonResponse({ success: true, provider: 'resend' });
        }

        if (env.WEB3FORMS_ACCESS_KEY) {
          await sendViaWeb3Forms(env, { name, email, subject, message });
          return jsonResponse({ success: true, provider: 'web3forms' });
        }

        return jsonResponse(
          {
            success: false,
            message: 'Email service not configured yet. Add RESEND_API_KEY or WEB3FORMS_ACCESS_KEY in Cloudflare Worker Variables & Secrets.'
          },
          503
        );
      } catch (err) {
        return jsonResponse(
          { success: false, message: err.message || 'Failed to send email.' },
          500
        );
      }
    }

    return env.ASSETS.fetch(request);
  }
};
