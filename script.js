/*--------------------------------------------------------------
# iPortfolio JavaScript Functionality
# Mobile Toggle, Typed Text, Progress Animation, Stats Counter, Filter
--------------------------------------------------------------*/

document.addEventListener('DOMContentLoaded', () => {
  initMobileToggle();
  initTypedEffect();
  initNavScrollspy();
  initScrollTop();
  initSkillsAnimation();
  initStatsCounter();
  initPortfolioFilter();
  initContactForm();
  initImageModal();
  initDynamicBackgrounds();
  initGitHubLiveStatus();
});

/* 1. Mobile Header Sidebar Toggle */
function initMobileToggle() {
  const header = document.getElementById('header');
  const toggleBtn = document.querySelector('.header-toggle');

  if (toggleBtn && header) {
    toggleBtn.addEventListener('click', () => {
      header.classList.toggle('header-show');
      toggleBtn.classList.toggle('bi-list');
      toggleBtn.classList.toggle('bi-x');
    });

    // Close sidebar when clicking any navigation link
    document.querySelectorAll('#navmenu a').forEach(link => {
      link.addEventListener('click', () => {
        if (header.classList.contains('header-show')) {
          header.classList.remove('header-show');
          toggleBtn.classList.add('bi-list');
          toggleBtn.classList.remove('bi-x');
        }
      });
    });
  }
}

/* 2. Authentic iPortfolio Typed Text Effect */
function initTypedEffect() {
  const typedSpan = document.querySelector('.typed');
  if (!typedSpan) return;

  const itemsAttr = typedSpan.getAttribute('data-typed-items');
  const items = itemsAttr ? itemsAttr.split(',').map(s => s.trim()) : [
    'Client Relationship Manager',
    'Customer Success Specialist',
    'CRM Automation Architect',
    'Account Growth Leader',
    'Retention Strategist'
  ];

  let itemIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function typeLoop() {
    const currentWord = items[itemIdx];

    if (isDeleting) {
      typedSpan.textContent = currentWord.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 45;
    } else {
      typedSpan.textContent = currentWord.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIdx === currentWord.length) {
      // Pause at end of word
      isDeleting = true;
      typingSpeed = 1800;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      itemIdx = (itemIdx + 1) % items.length;
      typingSpeed = 400;
    }

    setTimeout(typeLoop, typingSpeed);
  }

  typeLoop();
}

/* 3. Navigation Active Link on Scroll */
function initNavScrollspy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#navmenu a');

  function updateActiveLink() {
    let position = window.scrollY + 180;

    sections.forEach(sec => {
      let top = sec.offsetTop;
      let height = sec.offsetHeight;
      let id = sec.getAttribute('id');

      if (position >= top && position < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink();
}

/* 4. Scroll To Top Button */
function initScrollTop() {
  const scrollTop = document.querySelector('.scroll-top');
  if (!scrollTop) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollTop.classList.add('active');
    } else {
      scrollTop.classList.remove('active');
    }
  });

  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* 5. Animated Skills Progress Bars */
function initSkillsAnimation() {
  const skillsSection = document.getElementById('skills');
  if (!skillsSection) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        document.querySelectorAll('.skills .progress-bar').forEach(bar => {
          const val = bar.getAttribute('aria-valuenow');
          bar.style.width = val + '%';
        });
      }
    });
  }, { threshold: 0.2 });

  observer.observe(skillsSection);
}

/* 6. Stats Pure Counter Animation */
function initStatsCounter() {
  const statsSection = document.getElementById('stats');
  if (!statsSection) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        document.querySelectorAll('.stats-item .count').forEach(el => {
          const target = parseInt(el.getAttribute('data-target'), 10);
          const suffix = el.getAttribute('data-suffix') || '';
          let current = 0;
          const step = Math.ceil(target / 40);
          const interval = setInterval(() => {
            current += step;
            if (current >= target) {
              el.textContent = target + suffix;
              clearInterval(interval);
            } else {
              el.textContent = current + suffix;
            }
          }, 25);
        });
      }
    });
  }, { threshold: 0.25 });

  observer.observe(statsSection);
}

/* 7. Portfolio Filter Tabs */
function initPortfolioFilter() {
  const filterList = document.querySelectorAll('.portfolio-filters li');
  const portfolioItems = document.querySelectorAll('.portfolio-card');

  filterList.forEach(filter => {
    filter.addEventListener('click', () => {
      filterList.forEach(el => el.classList.remove('filter-active'));
      filter.classList.add('filter-active');

      const filterVal = filter.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterVal === '*' || itemCategory.includes(filterVal)) {
          item.style.display = 'flex';
          item.style.opacity = '1';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/* 8. Contact Form Handling (Direct Email via Cloudflare Worker /api/contact) */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  if (!form || !feedback) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Send Message';
  const whatsappBtn = form.querySelector('a[href*="wa.me/"]');
  const targetEmail = 'mdahmed08061994@gmail.com';

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', (e) => {
      const name = document.getElementById('name-field').value.trim();
      const email = document.getElementById('email-field').value.trim();
      const subject = document.getElementById('subject-field').value.trim();
      const message = document.getElementById('message-field').value.trim();

      if (name || message) {
        e.preventDefault();
        const lines = ['Hi Mohammed,'];
        if (name) lines.push(`Name: ${name}`);
        if (email) lines.push(`Email: ${email}`);
        if (subject) lines.push(`Subject: ${subject}`);
        if (message) lines.push(`\n${message}`);
        const waUrl = `https://wa.me/919014008694?text=${encodeURIComponent(lines.join('\n'))}`;
        window.open(waUrl, '_blank', 'noopener');
      }
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name-field').value.trim();
    const email = document.getElementById('email-field').value.trim();
    const subject = document.getElementById('subject-field').value.trim() || 'Portfolio Inquiry';
    const message = document.getElementById('message-field').value.trim();

    if (!name || !email || !message) return;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending...';
    }

    feedback.className = 'form-feedback';
    feedback.style.display = 'none';

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message
        })
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        const reason = result.message ? `${result.message} ` : 'Could not send automatically. ';
        const mailto = `mailto:${targetEmail}?subject=${encodeURIComponent(subject + ' - ' + name)}&body=${encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message)}`;
        feedback.className = 'form-feedback error';
        feedback.innerHTML = `${reason}<a href="${mailto}" style="color:inherit;text-decoration:underline;">Click here to send via your email app</a>.`;
        feedback.style.display = 'block';
        return;
      }

      feedback.className = 'form-feedback success';
      feedback.innerHTML = `&#10003; Thank you, <strong>${name}</strong>! Your message has been sent successfully.`;
      feedback.style.display = 'block';
      form.reset();
    } catch (err) {
      const mailto = `mailto:${targetEmail}?subject=${encodeURIComponent(subject + ' - ' + name)}&body=${encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message)}`;
      feedback.className = 'form-feedback error';
      feedback.innerHTML = `Could not reach server. <a href="${mailto}" style="color:inherit;text-decoration:underline;">Click here to send via your email app</a>.`;
      feedback.style.display = 'block';
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    }
  });
}

/* 9. Image Lightbox Modal */
function initImageModal() {
  const modal = document.getElementById('image-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCaption = document.getElementById('modal-caption');
  const closeBtn = document.querySelector('.modal-close');
  const triggers = document.querySelectorAll('.js-open-photo');

  if (!modal || !modalImg || !closeBtn) return;

  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const imgSrc = trigger.getAttribute('data-img') || trigger.getAttribute('href');
      const captionText = trigger.getAttribute('data-caption') || trigger.getAttribute('title') || '';

      modalImg.src = imgSrc;
      modalCaption.textContent = captionText;
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    modalImg.src = '';
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* 10. Dynamic Random Panoramic Backgrounds from Images Collection */
function initDynamicBackgrounds() {
  const bgGallery = [
    { src: 'assets/bg/bg-1.jpg', name: 'Mountain Highway Panorama' },
    { src: 'assets/bg/bg-2.jpg', name: 'Western Ghats Ridge Lookout' },
    { src: 'assets/bg/bg-3.jpg', name: 'Tea Plantation Slopes' },
    { src: 'assets/bg/bg-4.jpg', name: 'Winding Mountain Pass' },
    { src: 'assets/bg/bg-5.jpg', name: 'Scenic Summit Overlook' },
    { src: 'assets/bg/bg-6.jpg', name: 'Alpine Reservoir Shore' },
    { src: 'assets/bg/bg-7.jpg', name: 'Valley Horizon Vista' },
    { src: 'assets/bg/bg-8.jpg', name: 'Sunrise Mountain Ascent' }
  ];

  const slider = document.getElementById('global-bg-slider') || document.getElementById('hero-bg-slider');
  const slide1 = document.getElementById('global-bg-1') || document.getElementById('hero-bg-1');
  const slide2 = document.getElementById('global-bg-2') || document.getElementById('hero-bg-2');
  const indicator = document.getElementById('bg-scene-indicator');
  const shuffleBtn = document.getElementById('btn-shuffle-bg');
  const philosophySection = document.getElementById('philosophy');

  if (!slider || !slide1 || !slide2) return;

  // Preload all 8 background images so transitions are buttery smooth
  bgGallery.forEach(item => {
    const img = new Image();
    img.src = item.src;
  });

  // Pick initial random background from collection
  let currentIndex = Math.floor(Math.random() * bgGallery.length);
  let activeSlide = 1;

  function applyBackground(index) {
    const scene = bgGallery[index];
    const incomingSlide = activeSlide === 1 ? slide2 : slide1;
    const outgoingSlide = activeSlide === 1 ? slide1 : slide2;

    incomingSlide.style.backgroundImage = `url('${scene.src}')`;
    incomingSlide.classList.add('active');
    outgoingSlide.classList.remove('active');
    activeSlide = activeSlide === 1 ? 2 : 1;

    if (indicator) {
      indicator.innerHTML = `<i class="bi bi-geo-alt"></i> ${scene.name} (${index + 1}/8)`;
    }

    // Keep Philosophy transparent so the global background shines through seamlessly
    if (philosophySection) {
      philosophySection.style.backgroundColor = 'transparent';
    }
  }

  // Set initial random scene on page load
  applyBackground(currentIndex);

  // Switch to another random scene
  function nextRandomBackground() {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * bgGallery.length);
    } while (nextIndex === currentIndex && bgGallery.length > 1);
    currentIndex = nextIndex;
    applyBackground(currentIndex);
  }

  // Auto-rotate every 8 seconds
  let autoTimer = setInterval(nextRandomBackground, 8000);

  // Manual shuffle button
  if (shuffleBtn) {
    shuffleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      clearInterval(autoTimer);
      nextRandomBackground();
      autoTimer = setInterval(nextRandomBackground, 8000);
    });
  }
}


// ── Skills Tab Switcher ──────────────────────────────────
(function initSkillsTabs() {
  const btns = document.querySelectorAll('.skills-tab-btn');
  const panels = document.querySelectorAll('.skills-tab-panel');
  if (!btns.length) return;
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById('tab-' + btn.dataset.tab);
      if (target) target.classList.add('active');
    });
  });
})();

/* ── Certificate Lightbox ─────────────────────────────────── */
function openCertModal(src, title) {
  const modal   = document.getElementById('certModal');
  const img     = document.getElementById('certModalImg');
  const iframe  = document.getElementById('certModalPdf');
  const caption = document.getElementById('certModalTitle');

  if (!modal) return;

  caption.textContent = title || '';

  const isPdf = src.toLowerCase().endsWith('.pdf');

  if (isPdf) {
    img.style.display    = 'none';
    iframe.style.display = 'block';
    iframe.src = src;
    img.src    = '';
  } else {
    iframe.style.display = 'none';
    img.style.display    = 'block';
    img.src  = src;
    iframe.src = '';
  }

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCertModal() {
  const modal  = document.getElementById('certModal');
  const iframe = document.getElementById('certModalPdf');
  const img    = document.getElementById('certModalImg');
  if (!modal) return;
  modal.classList.remove('open');
  iframe.src = '';
  img.src    = '';
  document.body.style.overflow = '';
}

/* Close modal on Escape key */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCertModal();
});

/* 11. Live GitHub Profile & Repo Auto-Update */
async function initGitHubLiveStatus() {
  const repoCountEl = document.getElementById('github-live-repos');
  const followersEl = document.getElementById('github-live-followers');
  const syncEl = document.getElementById('github-live-sync');
  const repoBadges = document.querySelectorAll('[data-github-repo]');

  if (!repoCountEl && repoBadges.length === 0) return;

  const formatDate = (iso) => {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  let data = null;
  try {
    const res = await fetch('/api/github', { headers: { Accept: 'application/json' } });
    if (res.ok) {
      const json = await res.json();
      if (json && json.success) data = json;
    }
  } catch (_) {
    // Fallback below if running outside Cloudflare Worker
  }

  if (!data) {
    try {
      const user = 'ahmedmohammed8694';
      const repoNames = Array.from(new Set(Array.from(repoBadges).map(el => el.getAttribute('data-github-repo')).filter(Boolean)));
      const [profileRes, ...repoResList] = await Promise.all([
        fetch(`https://api.github.com/users/${user}`),
        ...repoNames.map(r => fetch(`https://api.github.com/repos/${user}/${r}`).catch(() => null))
      ]);
      if (profileRes.ok) {
        const profile = await profileRes.json();
        const repos = {};
        for (let i = 0; i < repoNames.length; i++) {
          if (repoResList[i] && repoResList[i].ok) {
            const rd = await repoResList[i].json();
            repos[repoNames[i]] = {
              language: rd.language || 'Multi-language',
              stars: rd.stargazers_count || 0,
              updatedAt: rd.pushed_at || rd.updated_at
            };
          }
        }
        data = {
          profile: { publicRepos: profile.public_repos, followers: profile.followers },
          repos
        };
      }
    } catch (_) {
      return;
    }
  }

  if (!data) return;

  if (repoCountEl && data.profile && typeof data.profile.publicRepos === 'number') {
    repoCountEl.textContent = `${data.profile.publicRepos} Public Repos`;
  }
  if (followersEl && data.profile && typeof data.profile.followers === 'number') {
    followersEl.textContent = `${data.profile.followers} Followers`;
  }
  if (syncEl) {
    syncEl.textContent = 'Live GitHub Sync Active';
  }

  repoBadges.forEach((badge) => {
    const repoKey = badge.getAttribute('data-github-repo');
    const info = data.repos && data.repos[repoKey];
    if (!info) return;
    const updated = formatDate(info.updatedAt);
    badge.innerHTML = `<i class="bi bi-github"></i> ${info.language} &middot; &#9733; ${info.stars}${updated ? ` &middot; Updated ${updated}` : ''}`;
  });
}

