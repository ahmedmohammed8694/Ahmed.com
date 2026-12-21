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

async function sendViaWhatsApp(env, { name, email, subject, message }) {
  const toNumber = env.WHATSAPP_TO || '919014008694';
  const url = `https://graph.facebook.com/v21.0/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`;
  const textBody = `New Portfolio Message\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.WHATSAPP_ACCESS_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: toNumber,
      type: 'text',
      text: { body: textBody }
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error) {
    throw new Error(data.error?.message || `WhatsApp API error (${res.status})`);
  }
  return data;
}

const GITHUB_USER = 'ahmedmohammed8694';
const GITHUB_REPOS = [
  'Resune-Analiyes',
  'Mid-Night-stories-Logins',
  'Traveler-Travel-Synk-TTS',
  'PCB'
];

async function fetchGitHubJson(apiPath) {
  const res = await fetch(`https://api.github.com${apiPath}`, {
    headers: {
      'User-Agent': 'AhmedPortfolioWorker/1.0',
      Accept: 'application/vnd.github+json'
    }
  });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status}`);
  }
  return res.json();
}

async function fetchGitHubText(url) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; AhmedPortfolioWorker/1.0)',
      Accept: 'text/html,application/xhtml+xml'
    }
  });
  if (!res.ok) {
    throw new Error(`GitHub HTML ${res.status}`);
  }
  return res.text();
}

function parseContributions(html) {
  const totalMatch = html.match(/(\d[\d,]*)\s+contributions?\s+in\s+(?:the\s+last\s+year|\d{4})/i);
  const totalText = totalMatch ? totalMatch[0].trim() : 'Contributions in the last year';
  const totalCount = totalMatch ? parseInt(totalMatch[1].replace(/,/g, ''), 10) : 0;

  // Parse day cells (GitHub renders td with data-date and data-level)
  const daysMap = new Map();
  const tdRegex = /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="(\d)"[^>]*>/g;
  let m;
  while ((m = tdRegex.exec(html)) !== null) {
    daysMap.set(m[1], { date: m[1], level: parseInt(m[2], 10), count: null });
  }
  // Handle reversed attribute order just in case
  if (daysMap.size === 0) {
    const revRegex = /<td[^>]*data-level="(\d)"[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;
    while ((m = revRegex.exec(html)) !== null) {
      daysMap.set(m[2], { date: m[2], level: parseInt(m[1], 10), count: null });
    }
  }

  const days = Array.from(daysMap.values()).sort((a, b) => a.date.localeCompare(b.date));

  // Calculate streaks from active days (level > 0)
  let longestStreak = 0;
  let longestStart = '';
  let longestEnd = '';
  let run = 0;
  let runStart = '';

  for (let i = 0; i < days.length; i++) {
    if (days[i].level > 0) {
      if (run === 0) runStart = days[i].date;
      run++;
      if (run >= longestStreak) {
        longestStreak = run;
        longestStart = runStart;
        longestEnd = days[i].date;
      }
    } else {
      run = 0;
    }
  }

  // Current streak ending at last day or day before last
  let currentStreak = 0;
  let currentStart = '';
  let currentEnd = '';
  if (days.length > 0) {
    let idx = days.length - 1;
    if (days[idx].level === 0 && idx > 0 && days[idx - 1].level > 0) {
      idx--;
    }
    while (idx >= 0 && days[idx].level > 0) {
      if (currentStreak === 0) currentEnd = days[idx].date;
      currentStart = days[idx].date;
      currentStreak++;
      idx--;
    }
  }

  return {
    totalCount,
    totalText,
    days,
    streak: {
      current: currentStreak,
      currentStart,
      currentEnd,
      longest: longestStreak,
      longestStart,
      longestEnd,
      rangeStart: days[0]?.date || '',
      rangeEnd: days[days.length - 1]?.date || ''
    }
  };
}

function parseAchievements(html) {
  const badges = [];
  const seen = new Set();
  const imgRegex = /<img[^>]*alt="Achievement:\s*([^"]+)"[^>]*src="([^"]+)"[^>]*>/gi;
  let m;
  while ((m = imgRegex.exec(html)) !== null) {
    const name = m[1].trim();
    if (!seen.has(name)) {
      seen.add(name);
      badges.push({ name, img: m[2] });
    }
  }
  return badges;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/github' && request.method === 'GET') {
      try {
        const yearParam = url.searchParams.get('year');
        const validYear = yearParam && /^\d{4}$/.test(yearParam) ? yearParam : null;
        const contribUrl = validYear
          ? `https://github.com/users/${GITHUB_USER}/contributions?from=${validYear}-01-01&to=${validYear}-12-31`
          : `https://github.com/users/${GITHUB_USER}/contributions`;

        const [profile, contribHtml, achievementsHtml, ...repoResults] = await Promise.all([
          fetchGitHubJson(`/users/${GITHUB_USER}`),
          fetchGitHubText(contribUrl).catch(() => ''),
          fetchGitHubText(`https://github.com/${GITHUB_USER}?tab=achievements`).catch(() => ''),
          ...GITHUB_REPOS.map((repo) =>
            fetchGitHubJson(`/repos/${GITHUB_USER}/${repo}`).catch(() => null)
          )
        ]);

        const repos = {};
        repoResults.forEach((repoData, idx) => {
          if (repoData) {
            repos[GITHUB_REPOS[idx]] = {
              name: repoData.name,
              language: repoData.language || 'Multi-language',
              stars: repoData.stargazers_count || 0,
              forks: repoData.forks_count || 0,
              updatedAt: repoData.pushed_at || repoData.updated_at,
              url: repoData.html_url
            };
          }
        });

        const contributions = contribHtml ? parseContributions(contribHtml) : null;
        const achievements = achievementsHtml ? parseAchievements(achievementsHtml) : [];

        return new Response(
          JSON.stringify({
            success: true,
            year: validYear || 'last-year',
            profile: {
              login: profile.login,
              name: profile.name,
              publicRepos: profile.public_repos,
              followers: profile.followers,
              url: profile.html_url
            },
            contributions,
            achievements,
            repos
          }),
          {
            status: 200,
            headers: {
              'Content-Type': 'application/json',
              'Cache-Control': 'public, max-age=600'
            }
          }
        );
      } catch (err) {
        return jsonResponse({ success: false, message: err.message || 'GitHub status unavailable' }, 502);
      }
    }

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

        const tasks = [];
        if (env.RESEND_API_KEY) {
          tasks.push({ name: 'resend', promise: sendViaResend(env, { name, email, subject, message }) });
        } else if (env.WEB3FORMS_ACCESS_KEY) {
          tasks.push({ name: 'web3forms', promise: sendViaWeb3Forms(env, { name, email, subject, message }) });
        }

        if (env.WHATSAPP_ACCESS_TOKEN && env.WHATSAPP_PHONE_NUMBER_ID) {
          tasks.push({ name: 'whatsapp', promise: sendViaWhatsApp(env, { name, email, subject, message }) });
        }

        if (tasks.length === 0) {
          return jsonResponse(
            {
              success: false,
              message: 'No delivery channel configured. Add RESEND_API_KEY or WHATSAPP_ACCESS_TOKEN + WHATSAPP_PHONE_NUMBER_ID in Cloudflare Worker Secrets.'
            },
            503
          );
        }

        const results = await Promise.allSettled(tasks.map(t => t.promise));
        const succeeded = [];
        const errors = [];

        results.forEach((r, idx) => {
          if (r.status === 'fulfilled') {
            succeeded.push(tasks[idx].name);
          } else {
            errors.push(`${tasks[idx].name}: ${r.reason?.message || 'failed'}`);
          }
        });

        if (succeeded.length === 0) {
          return jsonResponse({ success: false, message: errors.join(' | ') }, 500);
        }

        return jsonResponse({ success: true, deliveredVia: succeeded, warnings: errors });
      } catch (err) {
        return jsonResponse(
          { success: false, message: err.message || 'Failed to send message.' },
          500
        );
      }
    }

    return env.ASSETS.fetch(request);
  }
};
