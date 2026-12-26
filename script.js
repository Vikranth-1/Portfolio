/* ==========================================================================
   VIKRANTH V — PORTFOLIO 2027 INTERACTIVE ENGINE
   Pure Vanilla JS · Zero Dependencies · Accessible & Fast
   ========================================================================== */

const PORTFOLIO_DATA = {
  email: 'vvikranth08@gmail.com',
  phone: '+919500951199',
  github: 'https://github.com/Vikranth-1',
  linkedin: 'https://www.linkedin.com/in/vikranth-vijayakumar/',
  whatsapp: 'https://wa.me/919500951199',
  resume: 'Resume.pdf',
  year: 2027,
  roles: [
    'Software Developer',
    'Full-Stack & Mobile Builder',
    'IEEE CIS Treasurer @ KIOT',
    'FastAPI · .NET · Python · AI',
    'Commercial Software Shipper'
  ],
  commands: [
    { group: 'Navigate', label: 'About / Home', icon: 'fas fa-house', action: () => navigate('index.html'), hint: 'G H' },
    { group: 'Navigate', label: 'Projects', icon: 'fas fa-code', action: () => navigate('projects.html'), hint: 'G P' },
    { group: 'Navigate', label: 'Skills & Certifications', icon: 'fas fa-layer-group', action: () => navigate('skills.html'), hint: 'G S' },
    { group: 'Navigate', label: 'Competitions & Awards', icon: 'fas fa-trophy', action: () => navigate('competitions.html'), hint: 'G A' },
    { group: 'Navigate', label: 'Contact', icon: 'fas fa-paper-plane', action: () => navigate('contact.html'), hint: 'G C' },
    { group: 'Quick Actions', label: 'Toggle Dark / Light Theme', icon: 'fas fa-circle-half-stroke', action: () => toggleTheme(), hint: 'T' },
    { group: 'Quick Actions', label: 'Open Resume PDF', icon: 'fas fa-file-pdf', action: () => window.open('Resume.pdf', '_blank', 'noopener,noreferrer'), hint: 'R' },
    { group: 'Quick Actions', label: 'Copy Email Address', icon: 'fas fa-copy', action: () => copyText('vvikranth08@gmail.com', 'Email copied to clipboard'), hint: 'Enter' },
    { group: 'Socials', label: 'GitHub — @Vikranth-1', icon: 'fab fa-github', action: () => window.open('https://github.com/Vikranth-1', '_blank', 'noopener,noreferrer') },
    { group: 'Socials', label: 'LinkedIn — Vikranth Vijayakumar', icon: 'fab fa-linkedin-in', action: () => window.open('https://www.linkedin.com/in/vikranth-vijayakumar/', '_blank', 'noopener,noreferrer') },
    { group: 'Socials', label: 'WhatsApp Chat', icon: 'fab fa-whatsapp', action: () => window.open('https://wa.me/919500951199', '_blank', 'noopener,noreferrer') }
  ]
};

/* --- Safe Storage Helpers (prevents SecurityError crashes in strict Edge/privacy modes) --- */
function safeLocalGet(key) {
  try { return localStorage.getItem(key); } catch (_) { return null; }
}
function safeLocalSet(key, val) {
  try { localStorage.setItem(key, val); } catch (_) {}
}
function safeSessionGet(key) {
  try { return sessionStorage.getItem(key); } catch (_) { return null; }
}
function safeSessionSet(key, val) {
  try { sessionStorage.setItem(key, val); } catch (_) {}
}

function navigate(url) {
  window.location.href = url;
}

/* --- Toast Notification --- */
let toastTimer = null;
function showToast(message) {
  let toast = document.getElementById('portfolio-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'portfolio-toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fas fa-check-circle" aria-hidden="true"></i><span>${message}</span>`;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

/* --- Clipboard Helper --- */
function copyText(text, successMessage = 'Copied to clipboard', buttonEl = null) {
  const onDone = () => {
    showToast(successMessage);
    if (buttonEl) {
      const icon = buttonEl.querySelector('i');
      if (icon) {
        const prev = icon.className;
        icon.className = 'fas fa-check';
        setTimeout(() => { icon.className = prev; }, 1600);
      }
    }
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone));
  } else {
    fallbackCopy(text, onDone);
  }
}

function fallbackCopy(text, cb) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (_) {}
  document.body.removeChild(ta);
  cb();
}

/* --- Theme Management --- */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  safeLocalSet('theme', theme);
  const toggleBtn = document.getElementById('darkModeToggle');
  if (toggleBtn) {
    const isDark = theme === 'dark';
    toggleBtn.innerHTML = isDark
      ? '<i class="fas fa-sun" aria-hidden="true"></i>'
      : '<i class="fas fa-moon" aria-hidden="true"></i>';
    toggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  const toggleBtn = document.getElementById('darkModeToggle');
  if (toggleBtn) {
    toggleBtn.classList.add('mode-switching');
    setTimeout(() => toggleBtn.classList.remove('mode-switching'), 350);
  }
  applyTheme(next);
  showToast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
}

function initTheme() {
  const saved = safeLocalGet('theme');
  const initial = saved || 'dark';
  applyTheme(initial);

  const toggleBtn = document.getElementById('darkModeToggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleTheme);
  }
}

/* --- Navbar Scroll Border --- */
function initScrollUI() {
  const navbar = document.querySelector('.navbar');
  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (navbar) navbar.classList.toggle('scrolled', scrollTop > 16);
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* --- Active Nav Link & Mobile Drawer --- */
function initNavigation() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });

  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('mobile-drawer');
  if (!hamburger || !drawer) return;

  const setDrawer = (open) => {
    hamburger.classList.toggle('active', open);
    drawer.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  };

  hamburger.addEventListener('click', () => setDrawer(!drawer.classList.contains('active')));
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) setDrawer(false);
  });
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('active')) setDrawer(false);
  });
}

/* --- Spotlight Hover Tracking (Desktop) --- */
function initSpotlight() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.bento-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  }, { passive: true });
}

/* --- Scroll Reveal --- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('appear'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  els.forEach((el) => io.observe(el));
}

/* --- Role Typewriter (Home) --- */
function initRoleRotator() {
  const target = document.getElementById('role-rotator');
  if (!target) return;
  const roles = PORTFOLIO_DATA.roles;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    target.textContent = roles[0];
    return;
  }
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  const tick = () => {
    const word = roles[roleIdx];
    if (!deleting) {
      charIdx++;
      target.textContent = word.slice(0, charIdx);
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 52);
    } else {
      charIdx--;
      target.textContent = word.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 28);
    }
  };
  tick();
}

/* --- Interactive Mini Terminal (Home) --- */
function initTerminal() {
  const body = document.getElementById('terminal-body');
  if (!body) return;

  const responses = {
    whoami: 'Vikranth V — B.Tech IT @ KIOT, Salem (2024–2028). Builder of backend systems, mobile apps & real commercial software.',
    stack: 'FastAPI · React Native · C# & .NET · Python · Java · C++ · JavaScript · MySQL · Postman · AI/ML · IoT',
    shipped: 'Desktop Shipping Label Generator — sold & actively deployed at a real logistics business.',
    awards: '1st Place Idea Pitching · 1st Place Outstanding Student (25–26) · Innovate India 2047 Grant · Top 10 Alliance Hackathon · ICCBIET\'25 & ITEF\'25 Presenter',
    contact: 'email: vvikranth08@gmail.com | github: @Vikranth-1 | linkedin: /in/vikranth-vijayakumar',
    resume: 'Opening Resume.pdf in a new tab...'
  };

  const runCmd = (cmd) => {
    if (cmd === 'clear') {
      body.innerHTML = '<div class="terminal-line"><span class="terminal-prompt">$</span><span>ready — click a command below</span></div>';
      return;
    }
    const line = document.createElement('div');
    line.className = 'terminal-line';
    line.innerHTML = `<span class="terminal-prompt">$</span><span>${cmd}</span>`;
    body.appendChild(line);

    const out = document.createElement('div');
    out.className = 'terminal-output';
    out.textContent = responses[cmd] || `command not found: ${cmd}`;
    body.appendChild(out);
    body.scrollTop = body.scrollHeight;

    if (cmd === 'resume') {
      window.open('Resume.pdf', '_blank', 'noopener,noreferrer');
    }
  };

  document.querySelectorAll('[data-term-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => runCmd(btn.getAttribute('data-term-cmd')));
  });
}

/* --- Command Palette (⌘K / Ctrl+K) --- */
function initCommandPalette() {
  if (!document.getElementById('cmd-palette')) {
    const html = `
      <div id="cmd-palette" class="modal-overlay" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Command palette">
        <div class="cmd-dialog">
          <div class="cmd-input-wrap">
            <i class="fas fa-magnifying-glass" aria-hidden="true"></i>
            <input id="cmd-input" class="cmd-input" type="text" placeholder="Type a command or jump to..." autocomplete="off" aria-label="Search commands">
            <span class="kbd">ESC</span>
          </div>
          <div id="cmd-list" class="cmd-list"></div>
          <div class="cmd-footer">
            <span>↑↓ Navigate · ↵ Select</span>
            <span>Vikranth V · 2027</span>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
  }

  const overlay = document.getElementById('cmd-palette');
  const input = document.getElementById('cmd-input');
  const list = document.getElementById('cmd-list');
  let selectedIndex = 0;
  let visibleCommands = [];

  const render = (query = '') => {
    const q = query.trim().toLowerCase();
    visibleCommands = PORTFOLIO_DATA.commands.filter((c) =>
      c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
    selectedIndex = 0;
    if (!visibleCommands.length) {
      list.innerHTML = '<div class="cmd-empty">No matching commands</div>';
      return;
    }

    let html = '';
    let lastGroup = '';
    visibleCommands.forEach((cmd, idx) => {
      if (cmd.group !== lastGroup) {
        html += `<div class="cmd-group-label">${cmd.group}</div>`;
        lastGroup = cmd.group;
      }
      html += `
        <button type="button" class="cmd-item${idx === 0 ? ' selected' : ''}" data-cmd-idx="${idx}">
          <span class="cmd-item-left">
            <i class="${cmd.icon}" aria-hidden="true"></i>
            <span>${cmd.label}</span>
          </span>
          ${cmd.hint ? `<span class="kbd">${cmd.hint}</span>` : ''}
        </button>
      `;
    });
    list.innerHTML = html;

    list.querySelectorAll('.cmd-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-cmd-idx'));
        closePalette();
        visibleCommands[i]?.action();
      });
    });
  };

  const updateSelection = () => {
    list.querySelectorAll('.cmd-item').forEach((btn, idx) => {
      btn.classList.toggle('selected', idx === selectedIndex);
      if (idx === selectedIndex) btn.scrollIntoView({ block: 'nearest' });
    });
  };

  const openPalette = () => {
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    input.value = '';
    render('');
    setTimeout(() => input.focus(), 40);
  };

  const closePalette = () => {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-cmd]').forEach((btn) => {
    btn.addEventListener('click', openPalette);
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closePalette();
  });

  input.addEventListener('input', () => render(input.value));

  input.addEventListener('keydown', (e) => {
    if (!visibleCommands.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % visibleCommands.length;
      updateSelection();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIndex = (selectedIndex - 1 + visibleCommands.length) % visibleCommands.length;
      updateSelection();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const cmd = visibleCommands[selectedIndex];
      closePalette();
      cmd?.action();
    }
  });

  document.addEventListener('keydown', (e) => {
    const isTyping = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (overlay.classList.contains('active')) closePalette();
      else openPalette();
      return;
    }
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closePalette();
      return;
    }
    if (isTyping || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key.toLowerCase() === 't') toggleTheme();
    if (e.key.toLowerCase() === 'r') window.open('Resume.pdf', '_blank', 'noopener,noreferrer');
  });
}

/* --- File / Certificate Preview Modal (PDF + Image Support) --- */
function initPreviewModal() {
  if (!document.getElementById('preview-modal')) {
    const html = `
      <div id="preview-modal" class="modal-overlay" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="preview-modal-title">
        <div class="modal-dialog">
          <div class="modal-header">
            <h3 id="preview-modal-title">Certificate Preview</h3>
            <div class="modal-header-actions">
              <a id="preview-modal-open" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i> Open
              </a>
              <button id="preview-modal-close" type="button" class="icon-btn" aria-label="Close preview">
                <i class="fas fa-xmark" aria-hidden="true"></i>
              </button>
            </div>
          </div>
          <div id="preview-modal-body" class="modal-body"></div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
  }

  const overlay = document.getElementById('preview-modal');
  const titleEl = document.getElementById('preview-modal-title');
  const openLink = document.getElementById('preview-modal-open');
  const bodyEl = document.getElementById('preview-modal-body');
  const closeBtn = document.getElementById('preview-modal-close');

  let closingTimer = null;
  const close = () => {
    if (!overlay.classList.contains('active') || overlay.classList.contains('closing')) return;
    overlay.classList.add('closing');
    if (window.playMicroTick) window.playMicroTick(420, 0.04);
    clearTimeout(closingTimer);
    closingTimer = setTimeout(() => {
      overlay.classList.remove('active', 'closing');
      overlay.setAttribute('aria-hidden', 'true');
      bodyEl.innerHTML = '';
      document.body.style.overflow = '';
    }, 250);
  };

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) close();
  });

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-preview]');
    if (!trigger) return;
    e.preventDefault();
    clearTimeout(closingTimer);
    overlay.classList.remove('closing');

    const url = trigger.getAttribute('data-preview');
    const title = trigger.getAttribute('data-title') || 'Certificate Preview';
    const isImage = /\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(url);

    titleEl.textContent = title;
    openLink.href = url;
    if (isImage) {
      bodyEl.innerHTML = `<div class="preview-image-wrap"><img src="${url}" alt="${title}"></div>`;
    } else {
      bodyEl.innerHTML = `<iframe class="preview-iframe" src="${url}#toolbar=0&navpanes=0" title="${title}"></iframe>`;
    }

    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (window.playMicroTick) window.playMicroTick(640, 0.045);
  });
}

/* --- Project Detail Quick-View Modal --- */
function initProjectModal() {
  if (!document.querySelector('[data-project-detail]')) return;

  if (!document.getElementById('project-modal')) {
    const html = `
      <div id="project-modal" class="modal-overlay" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
        <div class="modal-dialog modal-sm">
          <div class="modal-header">
            <h3 id="project-modal-title">Project Details</h3>
            <button id="project-modal-close" type="button" class="icon-btn" aria-label="Close details">
              <i class="fas fa-xmark" aria-hidden="true"></i>
            </button>
          </div>
          <div id="project-modal-body" class="modal-body padded"></div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
  }

  const overlay = document.getElementById('project-modal');
  const titleEl = document.getElementById('project-modal-title');
  const bodyEl = document.getElementById('project-modal-body');
  const closeBtn = document.getElementById('project-modal-close');

  const close = () => {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) close();
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-project-detail]');
    if (!btn) return;
    const card = btn.closest('.project-card');
    if (!card) return;
    const title = card.querySelector('h3')?.textContent || 'Project';
    const badge = card.querySelector('.badge')?.outerHTML || '';
    const desc = card.getAttribute('data-full-desc') || card.querySelector('.project-desc')?.textContent || '';
    const pills = card.querySelector('.pills')?.outerHTML || '';
    const repoUrl = card.getAttribute('data-repo');

    titleEl.textContent = title;
    bodyEl.innerHTML = `
      <div style="margin-bottom:14px;">${badge}</div>
      <p style="color:var(--text-secondary);font-size:0.96rem;line-height:1.7;margin-bottom:18px;">${desc}</p>
      <div style="margin-bottom:22px;">${pills}</div>
      ${repoUrl ? `<a href="${repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><i class="fab fa-github" aria-hidden="true"></i> View on GitHub</a>` : '<span class="badge badge-green"><i class="fas fa-check" aria-hidden="true"></i> Commercial Deployment (Private Repo)</span>'}
    `;

    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
}

/* --- Unified Filter + Search Controller --- */
function initFilterableGrid() {
  document.querySelectorAll('[data-filter-grid]').forEach((grid) => {
    const gridName = grid.getAttribute('data-filter-grid');
    const items = Array.from(grid.querySelectorAll('[data-item]'));
    const filterBtns = Array.from(document.querySelectorAll(`[data-filter-for="${gridName}"]`));
    const searchInput = document.querySelector(`[data-search-for="${gridName}"]`);
    const countEl = document.querySelector(`[data-count-for="${gridName}"]`);
    let activeFilter = 'all';

    const update = () => {
      const q = (searchInput?.value || '').trim().toLowerCase();
      let visible = 0;

      items.forEach((item) => {
        const cats = (item.getAttribute('data-category') || '').toLowerCase().split(/\s+/);
        const text = item.textContent.toLowerCase();
        const matchCat = activeFilter === 'all' || cats.includes(activeFilter);
        const matchQuery = !q || text.includes(q);
        const show = matchCat && matchQuery;
        item.classList.toggle('is-hidden', !show);
        if (show) visible++;
      });

      if (countEl) {
        countEl.textContent = `Showing ${visible} of ${items.length}`;
      }

      let empty = grid.querySelector('.empty-state');
      if (visible === 0) {
        if (!empty) {
          empty = document.createElement('div');
          empty.className = 'empty-state';
          empty.textContent = 'No matching entries found. Try a different filter or search term.';
          grid.appendChild(empty);
        }
      } else if (empty) {
        empty.remove();
      }
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.getAttribute('data-filter') || 'all';
        update();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', update);
    }
    update();
  });
}

/* --- Copy Buttons --- */
function initCopyButtons() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const value = btn.getAttribute('data-copy');
    const msg = btn.getAttribute('data-copy-msg') || 'Copied to clipboard';
    copyText(value, msg, btn);
  });
}

/* --- Contact Quick Message Form (opens mailto:) --- */
function initContactForm() {
  const form = document.getElementById('quick-message-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#msg-name')?.value.trim() || '';
    const subject = form.querySelector('#msg-subject')?.value.trim() || 'Portfolio Inquiry';
    const body = form.querySelector('#msg-body')?.value.trim() || '';
    if (!body) {
      showToast('Please write a short message first');
      return;
    }
    const fullBody = `${body}${name ? `\n\n— ${name}` : ''}`;
    const mailto = `mailto:${PORTFOLIO_DATA.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
    window.location.href = mailto;
    showToast('Opening your email client...');
  });
}

/* --- Copyright Year (2027) --- */
function initYear() {
  document.querySelectorAll('#copyright-year, [data-year]').forEach((el) => {
    el.textContent = String(PORTFOLIO_DATA.year);
  });
}

/* --- Init --- */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initScrollUI();
  initNavigation();
  initSpotlight();
  initReveal();
  initRoleRotator();
  initTerminal();
  initCommandPalette();
  initPreviewModal();
  initProjectModal();
  initFilterableGrid();
  initCopyButtons();
  initContactForm();
  initYear();
});

/* ==========================================================================
   V2 INTERACTIVE UPGRADES: ACCENTS, 3D MODE, SFX, CURSOR, TILT, CLOCK, DECK
   ========================================================================== */

/* --- Synthesized Web Audio Micro-SFX (Opt-in) --- */
let audioCtx = null;
let sfxEnabled = safeLocalGet('sfx') === 'on';

function playMicroTick(freq = 540, duration = 0.045) {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, audioCtx.currentTime + duration);
    gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (_) {}
}
window.playMicroTick = playMicroTick;

function initSFXToggle() {
  const btns = document.querySelectorAll('[data-toggle-sfx]');
  const sync = () => {
    btns.forEach((b) => {
      b.classList.toggle('active', sfxEnabled);
      b.setAttribute('aria-pressed', sfxEnabled ? 'true' : 'false');
      const icon = b.querySelector('i');
      if (icon) icon.className = sfxEnabled ? 'fas fa-volume-high' : 'fas fa-volume-xmark';
    });
  };
  sync();
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sfxEnabled = !sfxEnabled;
      safeLocalSet('sfx', sfxEnabled ? 'on' : 'off');
      sync();
      if (sfxEnabled) playMicroTick(660, 0.06);
      showToast(sfxEnabled ? 'Micro SFX enabled' : 'Micro SFX muted');
    });
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest('button, a.btn, .term-chip, .filter-btn, .view-btn, .stage-mode-btn')) {
      playMicroTick(500, 0.03);
    }
  });
}

/* --- Accent Color Theme Switcher --- */
function setAccent(accent) {
  document.documentElement.setAttribute('data-accent', accent);
  safeLocalSet('accent', accent);
  document.querySelectorAll('[data-set-accent]').forEach((sw) => {
    sw.classList.toggle('active', sw.getAttribute('data-set-accent') === accent);
  });
  playMicroTick(620, 0.05);
}

function initAccents() {
  const saved = safeLocalGet('accent') || 'cobalt';
  document.documentElement.setAttribute('data-accent', saved);
  document.querySelectorAll('[data-set-accent]').forEach((sw) => {
    sw.classList.toggle('active', sw.getAttribute('data-set-accent') === saved);
    sw.addEventListener('click', () => {
      const name = sw.getAttribute('data-set-accent');
      setAccent(name);
      showToast(`Accent: ${name.charAt(0).toUpperCase() + name.slice(1)}`);
    });
  });

  // Register accent & 3D commands in Command Palette
  PORTFOLIO_DATA.commands.push(
    { group: 'Experience', label: 'Toggle 3D Spatial View', icon: 'fas fa-cube', action: () => toggle3DMode(), hint: '3' },
    { group: 'Experience', label: 'Toggle Sound Micro-SFX', icon: 'fas fa-volume-high', action: () => { document.querySelector('[data-toggle-sfx]')?.click(); } },
    { group: 'Accent Color', label: 'Accent: Cobalt Blue', icon: 'fas fa-palette', action: () => setAccent('cobalt') },
    { group: 'Accent Color', label: 'Accent: Emerald Green', icon: 'fas fa-palette', action: () => setAccent('emerald') },
    { group: 'Accent Color', label: 'Accent: Amber Gold', icon: 'fas fa-palette', action: () => setAccent('amber') },
    { group: 'Accent Color', label: 'Accent: Crimson Rose', icon: 'fas fa-palette', action: () => setAccent('rose') },
    { group: 'Accent Color', label: 'Accent: Monochrome', icon: 'fas fa-palette', action: () => setAccent('mono') }
  );
}

/* --- 3D Spatial Depth Mode Toggle --- */
let mode3D = safeLocalGet('mode3d') === 'on';

function sync3DMode() {
  document.body.classList.toggle('mode-3d', mode3D);
  document.querySelectorAll('[data-toggle-3d]').forEach((b) => {
    b.classList.toggle('active', mode3D);
    b.setAttribute('aria-pressed', mode3D ? 'true' : 'false');
  });
}

function toggle3DMode() {
  mode3D = !mode3D;
  safeLocalSet('mode3d', mode3D ? 'on' : 'off');
  sync3DMode();
  playMicroTick(mode3D ? 720 : 420, 0.07);
  showToast(mode3D ? '3D Spatial View ON' : '3D Spatial View OFF');
}

function init3DMode() {
  sync3DMode();
  document.querySelectorAll('[data-toggle-3d]').forEach((btn) => {
    btn.addEventListener('click', toggle3DMode);
  });
  document.addEventListener('keydown', (e) => {
    const typing = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === '3') toggle3DMode();
  });
}

/* --- Tactile Film Grain Overlay --- */
function initGrain() {
  if (document.querySelector('.grain-overlay')) return;
  const grain = document.createElement('div');
  grain.className = 'grain-overlay';
  grain.setAttribute('aria-hidden', 'true');
  document.body.appendChild(grain);
}

/* --- Precision Custom Cursor (Desktop Only) --- */
function initCustomCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cursor);

  const core = document.createElement('div');
  core.className = 'custom-cursor-core';
  core.setAttribute('aria-hidden', 'true');
  document.body.appendChild(core);

  document.body.classList.add('has-custom-cursor');

  let cx = -100, cy = -100, tx = -100, ty = -100;
  document.addEventListener('pointermove', (e) => {
    tx = e.clientX;
    ty = e.clientY;
    // Inner bubble core tracks exact pointer position with zero lag for precise navigation
    core.style.left = `${tx}px`;
    core.style.top = `${ty}px`;
    cursor.classList.add('visible');
    core.classList.add('visible');
    const hovering = !!e.target.closest('a, button, .hm-cell, .hl-tab, .qc-tile, input, textarea, .stage-3d-viewport');
    cursor.classList.toggle('hovering', hovering);
    core.classList.toggle('hovering', hovering);
  }, { passive: true });
  document.addEventListener('pointerdown', () => {
    cursor.classList.add('clicking');
    core.classList.add('clicking');
  });
  document.addEventListener('pointerup', () => {
    cursor.classList.remove('clicking');
    core.classList.remove('clicking');
  });
  document.addEventListener('pointerleave', () => {
    cursor.classList.remove('visible');
    core.classList.remove('visible');
  });

  const loop = () => {
    cx += (tx - cx) * 0.28;
    cy += (ty - cy) * 0.28;
    cursor.style.left = `${cx}px`;
    cursor.style.top = `${cy}px`;
    requestAnimationFrame(loop);
  };
  loop();
}

/* --- True CSS 3D Tilt + Glare on Bento Cards (keeps portrait buttons rock-solid) --- */
function initTilt3D() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cards = document.querySelectorAll('.bento-card:not(.portrait-card):not(.marquee-card)');
  cards.forEach((card) => {
    card.classList.add('tilt-3d');
    if (!card.querySelector('.tilt-glare')) {
      const glare = document.createElement('div');
      glare.className = 'tilt-glare';
      glare.setAttribute('aria-hidden', 'true');
      card.appendChild(glare);
    }

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const isLarge = rect.width > 500;
      const maxX = isLarge ? 5.5 : 10;
      const maxY = isLarge ? 6.5 : 12;
      const rx = (0.5 - y) * maxX;
      const ry = (x - 0.5) * maxY;
      const zLift = document.body.classList.contains('mode-3d') ? 18 : 6;
      card.style.transition = 'transform 0.08s ease-out, border-color 0.25s ease';
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -4px, ${zLift}px)`;
      card.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
    });

    card.addEventListener('pointerleave', () => {
      card.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease';
      card.style.transform = '';
    });
  });
}

/* --- Animated Metric Counters --- */
function initCountUp() {
  const els = document.querySelectorAll('[data-countup]');
  if (!els.length) return;
  const run = (el) => {
    const target = Number(el.getAttribute('data-countup')) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    const pad = el.getAttribute('data-pad') === 'true';
    const duration = 900;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(eased * target);
      el.textContent = `${pad && val < 10 ? '0' : ''}${val}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    els.forEach(run);
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        run(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  els.forEach((el) => io.observe(el));
}

/* --- Days Alive Live Counter --- */
function initDaysAlive() {
  const el = document.getElementById('days-alive-count');
  const subEl = document.getElementById('days-alive-sub');
  if (!el) return;

  const rawDob = (el.getAttribute('data-dob') || '').trim();
  if (!rawDob) {
    el.textContent = '— days';
    if (subEl) subEl.textContent = 'Set data-dob (YYYY-MM-DD)';
    return;
  }

  const dob = new Date(`${rawDob}T00:00:00`);
  if (Number.isNaN(dob.getTime())) {
    el.textContent = '— days';
    if (subEl) subEl.textContent = 'Invalid DOB format';
    return;
  }

  const update = () => {
    const now = new Date();
    const totalSec = Math.floor(Math.max(0, now - dob) / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad2 = (n) => String(n).padStart(2, '0');
    const years = (days / 365.2425).toFixed(1);
    el.textContent = `${days.toLocaleString('en-IN')}d ${pad2(hours)}h ${pad2(mins)}m ${pad2(secs)}s`;
    if (subEl) subEl.textContent = `${years} years on Earth`;
  };
  update();
  setInterval(update, 1000);
}

/* --- Interactive Builder Momentum Heatmap --- */
function initHeatmap() {
  const grid = document.getElementById('momentum-heatmap');
  const info = document.getElementById('heatmap-readout');
  if (!grid) return;

  const total = 26 * 7; // 26 weeks
  const milestones = [
    'Shipped Shipping Label System v1',
    'Built HerWay AI prototype',
    'Presented at ICCBIET\'25',
    'ByteBattle 2026 coding showdown',
    'Completed NPTEL Cloud Computing',
    'Issued Claude Code 101 badge',
    'Won 1st Place Idea Pitching',
    'Built EduTrack+ QR automation',
    'IEEE CIS Treasurer leadership',
    'VNR Design-A-Thon 2026'
  ];

  // Deterministic pseudo-random pattern so it feels authentic & stable
  let seed = 2027;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const frag = document.createDocumentFragment();
  for (let i = 0; i < total; i++) {
    const r = rand();
    const level = r > 0.88 ? 4 : r > 0.72 ? 3 : r > 0.5 ? 2 : r > 0.28 ? 1 : 0;
    const cell = document.createElement('div');
    cell.className = 'hm-cell';
    cell.setAttribute('data-level', String(level));
    const week = Math.floor(i / 7) + 1;
    const label = level === 4
      ? `Week ${week} · ${milestones[i % milestones.length]}`
      : level === 0
        ? `Week ${week} · Rest / planning`
        : `Week ${week} · ${level * 2} coding & build sessions`;
    cell.title = label;
    cell.addEventListener('pointerenter', () => {
      if (info) info.textContent = label;
    });
    cell.addEventListener('click', () => {
      if (info) info.textContent = label;
      playMicroTick(460 + level * 70, 0.03);
    });
    frag.appendChild(cell);
  }
  grid.appendChild(frag);
}

/* --- Projects View Switcher (Grid / List / 3D Stacked Deck) --- */
function initProjectViews() {
  const grid = document.querySelector('[data-filter-grid="projects"]');
  const deckWrapper = document.getElementById('project-deck-wrapper');
  const deckStage = document.getElementById('project-deck-stage');
  const counterEl = document.getElementById('deck-counter');
  const viewBtns = document.querySelectorAll('[data-project-view]');
  if (!grid || !viewBtns.length) return;

  let deckCards = [];
  let deckIndex = 0;

  const buildDeck = () => {
    if (!deckStage) return;
    const visible = Array.from(grid.querySelectorAll('.project-card:not(.is-hidden)'));
    deckStage.innerHTML = '';
    if (!visible.length) {
      deckStage.innerHTML = '<div class="empty-state">No projects match this filter.</div>';
      if (counterEl) counterEl.textContent = '0 / 0';
      deckCards = [];
      return;
    }
    deckIndex = 0;
    deckCards = visible.map((src) => {
      const card = document.createElement('div');
      card.className = 'deck-card';
      card.innerHTML = src.innerHTML;
      deckStage.appendChild(card);
      return card;
    });
    positionDeck();
  };

  const positionDeck = () => {
    const n = deckCards.length;
    if (!n) return;
    deckCards.forEach((card, i) => {
      const diff = (i - deckIndex + n) % n;
      if (diff === 0) card.setAttribute('data-pos', '0');
      else if (diff === 1) card.setAttribute('data-pos', '1');
      else if (diff === 2) card.setAttribute('data-pos', '2');
      else if (diff === n - 1) card.setAttribute('data-pos', '-1');
      else card.setAttribute('data-pos', 'hidden');
    });
    if (counterEl) counterEl.textContent = `${deckIndex + 1} / ${n}`;
  };

  const stepDeck = (dir) => {
    if (!deckCards.length) return;
    deckIndex = (deckIndex + dir + deckCards.length) % deckCards.length;
    positionDeck();
    playMicroTick(dir > 0 ? 580 : 480, 0.04);
  };

  document.getElementById('deck-prev')?.addEventListener('click', () => stepDeck(-1));
  document.getElementById('deck-next')?.addEventListener('click', () => stepDeck(1));

  // Swipe support on 3D deck
  if (deckStage) {
    let startX = 0;
    deckStage.addEventListener('pointerdown', (e) => { startX = e.clientX; });
    deckStage.addEventListener('pointerup', (e) => {
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 45) stepDeck(dx < 0 ? 1 : -1);
    });
  }

  // Forward project detail click inside deck
  deckStage?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-project-detail]');
    if (!btn) return;
    const deckCard = btn.closest('.deck-card');
    const title = deckCard?.querySelector('h3')?.textContent;
    const orig = Array.from(grid.querySelectorAll('.project-card')).find(
      (c) => c.querySelector('h3')?.textContent === title
    );
    orig?.querySelector('[data-project-detail]')?.click();
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-project-view');
      viewBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      grid.classList.toggle('view-list', view === 'list');
      grid.classList.toggle('view-deck', view === 'deck');
      deckWrapper?.classList.toggle('active', view === 'deck');
      if (view === 'deck') buildDeck();
    });
  });

  // Rebuild deck whenever filters/search change
  document.querySelectorAll('[data-filter-for="projects"], [data-search-for="projects"]').forEach((ctrl) => {
    ctrl.addEventListener('click', () => setTimeout(() => {
      if (deckWrapper?.classList.contains('active')) buildDeck();
    }, 20));
    ctrl.addEventListener('input', () => setTimeout(() => {
      if (deckWrapper?.classList.contains('active')) buildDeck();
    }, 20));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initGrain();
  initAccents();
  init3DMode();
  initSFXToggle();
  initCustomCursor();
  initTilt3D();
  initCountUp();
  initDaysAlive();
  initHeatmap();
  initProjectViews();
});

/* --- V3: Interactive Highlights Switcher --- */
function initHighlights() {
  const panel = document.getElementById('highlight-panel');
  const tabs = document.querySelectorAll('[data-hl-tab]');
  if (!panel || !tabs.length) return;

  const data = {
    shipped: {
      badge: 'Commercial · Active',
      badgeClass: 'badge-green',
      meta: 'Python Desktop',
      title: 'Shipping Label Generation System',
      desc: 'Commercially sold and actively deployed at a real logistics business — automating print-ready parcel labels and accelerating daily dispatch workflows.',
      link: 'projects.html',
      cta: 'Inspect Projects'
    },
    won: {
      badge: '1st Place × 2',
      badgeClass: 'badge-gold',
      meta: 'KIOT · iStart',
      title: 'Idea Pitching & Outstanding Student (25–26)',
      desc: 'First Place in National Startup Day Idea Pitching and First Place Outstanding Student Award from the Department of IT, KIOT.',
      link: 'competitions.html',
      cta: 'View Awards'
    },
    grant: {
      badge: 'Stage 1 & Grant',
      badgeClass: 'badge-accent',
      meta: 'Innovate India 2047',
      title: 'iStartKIOT MXIncubator Grant Recipient',
      desc: 'Selected for Stage 1 (Ideathon Round) and awarded a ₹1,000 innovation grant to build out the project.',
      link: 'competitions.html',
      cta: 'See Certificate'
    },
    conf: {
      badge: 'International',
      badgeClass: 'badge-violet',
      meta: '2025 Presenter',
      title: 'ICCBIET\'25 & ITEF Chennai Presentations',
      desc: 'Presented "Integrated Digital Care For Elderly Wellbeing" at AICTE-sponsored ICCBIET\'25 and "Blockchain in Supply Chain" at ITEF 2025.',
      link: 'competitions.html',
      cta: 'View Papers'
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-hl-tab');
      const item = data[key];
      if (!item) return;
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      panel.classList.add('swap');
      setTimeout(() => {
        panel.innerHTML = `
          <div class="hl-meta">
            <span class="badge ${item.badgeClass}">${item.badge}</span>
            <span class="mono" style="font-size:0.72rem;color:var(--text-muted);">${item.meta}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <a href="${item.link}" class="btn btn-secondary btn-sm">${item.cta} <i class="fas fa-arrow-right" aria-hidden="true"></i></a>
        `;
        panel.classList.remove('swap');
      }, 160);
    });
  });
}

/* --- V3: Live Countdown to 01 Jan 2027 (20th Birthday & New Year!) --- */
function initBirthdayCountdown() {
  const el = document.getElementById('birthday-countdown');
  if (!el) return;
  const target = new Date('2027-01-01T00:00:00+05:30');
  const pad2 = (n) => String(n).padStart(2, '0');

  const tick = () => {
    const diff = target - new Date();
    if (diff <= 0) {
      el.textContent = 'Welcome, 2027! 🎉';
      return;
    }
    const totalSec = Math.floor(diff / 1000);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    el.textContent = `${d}d ${pad2(h)}h ${pad2(m)}m ${pad2(s)}s`;
  };
  tick();
  setInterval(tick, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
  initHighlights();
  initBirthdayCountdown();
});

/* --- V4: Full-Screen Interactive Scratch-Card Reveal (Home) --- */
function initScratchCard(forceShow = false) {
  const isHome = !!(document.getElementById('hero-heading'));
  if (!isHome) return;

  const alreadyScratched = safeSessionGet('portfolio_scratched') === '1';
  if (alreadyScratched && !forceShow) return;

  document.getElementById('scratch-overlay')?.remove();

  const overlay = document.createElement('div');
  overlay.id = 'scratch-overlay';
  overlay.className = 'scratch-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', 'Scratch to reveal portfolio');
  overlay.innerHTML = `
    <canvas id="scratch-canvas"></canvas>
    <div id="scratch-hud" class="scratch-hud">
      <span id="scratch-pct">0 / 2 scratches</span>
      <button type="button" id="scratch-skip" class="scratch-skip-btn">Reveal All</button>
    </div>
  `;
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  const canvas = document.getElementById('scratch-canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const pctEl = document.getElementById('scratch-pct');
  const hudEl = document.getElementById('scratch-hud');
  const skipBtn = document.getElementById('scratch-skip');

  let w = 0, h = 0;
  let scratching = false;
  let done = false;
  let lastPt = null;
  let scratches = 0;
  let strokeDist = 0;
  let strokeCounted = false;
  const REQUIRED_SCRATCHES = 2;

  const paintFoil = () => {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    ctx.globalCompositeOperation = 'source-over';

    const light = document.documentElement.getAttribute('data-theme') === 'light';
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#3b82f6';

    // Lower-density translucent brushed metallic gradient (subtle peek-through)
    const grad = ctx.createLinearGradient(0, 0, w, h);
    if (light) {
      grad.addColorStop(0, 'rgba(212, 212, 216, 0.72)');
      grad.addColorStop(0.35, 'rgba(244, 244, 245, 0.78)');
      grad.addColorStop(0.65, 'rgba(203, 213, 225, 0.72)');
      grad.addColorStop(1, 'rgba(228, 228, 231, 0.76)');
    } else {
      grad.addColorStop(0, 'rgba(24, 24, 27, 0.72)');
      grad.addColorStop(0.35, 'rgba(39, 39, 42, 0.78)');
      grad.addColorStop(0.65, 'rgba(17, 17, 20, 0.70)');
      grad.addColorStop(1, 'rgba(32, 32, 38, 0.75)');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle diagonal metallic sheen lines
    ctx.save();
    ctx.strokeStyle = light ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 1;
    for (let x = -h; x < w + h; x += 26) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h, h);
      ctx.stroke();
    }
    ctx.restore();

    // Subtle architectural dot shimmer
    ctx.fillStyle = light ? 'rgba(24,24,27,0.07)' : 'rgba(255,255,255,0.06)';
    for (let i = 0; i < 90; i++) {
      const rx = ((i * 197) % 100) / 100 * w;
      const ry = ((i * 353) % 100) / 100 * h;
      ctx.beginPath();
      ctx.arc(rx, ry, (i % 3) + 0.7, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center typography stamped on the foil
    const cx = w / 2;
    const cy = h / 2;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Top badge text
    ctx.font = `600 ${Math.max(11, Math.min(14, w * 0.015))}px "JetBrains Mono", monospace`;
    ctx.fillStyle = accent;
    ctx.fillText('VIKRANTH V  ·  PORTFOLIO 2027', cx, cy - 52);

    // Main title
    ctx.font = `700 ${Math.max(30, Math.min(64, w * 0.065))}px "Space Grotesk", "Inter", sans-serif`;
    ctx.fillStyle = light ? '#09090b' : '#fafafa';
    ctx.fillText('Scratch to Reveal', cx, cy);

    // Helper line
    ctx.font = `400 ${Math.max(12, Math.min(16, w * 0.018))}px "Inter", sans-serif`;
    ctx.fillStyle = light ? 'rgba(9,9,11,0.58)' : 'rgba(250,250,250,0.52)';
    ctx.fillText('Move cursor or swipe to uncover', cx, cy + 48);

    // Decorative dashed frame
    ctx.strokeStyle = light ? 'rgba(9,9,11,0.14)' : 'rgba(255,255,255,0.12)';
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = 1.5;
    const pad = Math.min(48, w * 0.06);
    ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    ctx.setLineDash([]);
  };

  paintFoil();

  const revealAll = () => {
    if (done) return;
    done = true;
    safeSessionSet('portfolio_scratched', '1');
    hudEl.classList.add('hidden');
    overlay.classList.add('revealed');
    document.body.style.overflow = '';

    // Expanding accent shockwave burst
    const burst = document.createElement('div');
    burst.className = 'reveal-burst';
    burst.setAttribute('aria-hidden', 'true');
    document.body.appendChild(burst);
    setTimeout(() => burst.remove(), 950);

    // Staggered spring reveal for every Bento card
    document.body.classList.add('scratch-just-revealed');
    const cards = document.querySelectorAll('.bento-card');
    cards.forEach((card, idx) => {
      card.style.animationDelay = `${Math.min(idx * 55, 500)}ms`;
      card.classList.add('appear');
    });
    setTimeout(() => {
      document.body.classList.remove('scratch-just-revealed');
      cards.forEach((card) => { card.style.animationDelay = ''; });
    }, 1250);

    if (window.playMicroTick) window.playMicroTick(780, 0.09);
    setTimeout(() => overlay.remove(), 900);
  };

  const updateScratchCount = () => {
    if (done) return;
    scratches++;
    if (pctEl) pctEl.textContent = `${Math.min(scratches, REQUIRED_SCRATCHES)} / ${REQUIRED_SCRATCHES} scratches`;
    if (scratches >= REQUIRED_SCRATCHES) {
      revealAll();
    }
  };

  const scratchAt = (x, y) => {
    if (done) return;
    ctx.globalCompositeOperation = 'destination-out';
    const radius = w < 640 ? 72 : 96;

    if (lastPt) {
      const segDist = Math.hypot(x - lastPt.x, y - lastPt.y);
      strokeDist += segDist;
      ctx.lineWidth = radius * 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(lastPt.x, lastPt.y);
      ctx.lineTo(x, y);
      ctx.stroke();

      // Count a sweep after moving ~160px on hover/drag; wait for pause/lift for the next sweep
      if (!strokeCounted && strokeDist >= 160) {
        strokeCounted = true;
        updateScratchCount();
      }
    } else {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPt = { x, y };
  };

  let idleTimer = null;
  const resetStroke = () => {
    lastPt = null;
    strokeDist = 0;
    strokeCounted = false;
  };

  canvas.addEventListener('pointerdown', (e) => {
    scratching = true;
    resetStroke();
    scratchAt(e.clientX, e.clientY);
    if (window.playMicroTick) window.playMicroTick(420, 0.025);
  });

  window.addEventListener('pointermove', (e) => {
    if (done) return;
    // Hover scratches immediately on mouse/pen; touch scratches while dragging
    if (e.pointerType === 'touch' && !scratching) return;
    scratchAt(e.clientX, e.clientY);
    // Reset stroke detection after a brief pause so 2 quick sweeps register naturally
    clearTimeout(idleTimer);
    idleTimer = setTimeout(resetStroke, 140);
  });

  window.addEventListener('pointerleave', () => {
    resetStroke();
  });

  window.addEventListener('pointerup', () => {
    scratching = false;
    resetStroke();
  });

  skipBtn?.addEventListener('click', revealAll);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !done) revealAll();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initScratchCard(false);
  document.querySelectorAll('[data-replay-scratch]').forEach((btn) => {
    btn.addEventListener('click', () => initScratchCard(true));
  });
});

/* --- V5: Minimalist Page Loader & Smooth Page Transitions --- */
function initPageLoaderAndTransitions() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const currentName = (window.location.pathname.split('/').pop() || 'index.html').replace('.html', '').toUpperCase();

  // Create exit curtain for smooth internal link navigation
  let curtain = document.getElementById('page-exit-curtain');
  if (!curtain) {
    curtain = document.createElement('div');
    curtain.id = 'page-exit-curtain';
    curtain.className = 'page-exit-curtain';
    curtain.setAttribute('aria-hidden', 'true');
    document.body.appendChild(curtain);
  }

  // Create network-aware hacker-terminal boot loader (strict 1000ms max)
  if (!prefersReduced) {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const effType = (conn?.effectiveType || '4g').toLowerCase();
    const saveData = !!conn?.saveData;
    const isSlowNet = saveData || effType === '2g' || effType === 'slow-2g';
    const isMidNet = effType === '3g';

    // Scale total boot speed to network, never exceeding 400ms
    const scale = isSlowNet ? 0.38 : isMidNet ? 0.34 : 0.3;
    const netLabel = saveData ? 'DATA-SAVER' : effType.toUpperCase();
    const targetName = currentName === 'INDEX' ? 'portfolio' : currentName.toLowerCase();

    const loader = document.createElement('div');
    loader.id = 'page-loader';
    loader.className = 'page-loader';
    loader.setAttribute('aria-hidden', 'true');
    loader.innerHTML = `
      ${isSlowNet ? '' : '<video class="loader-bg-video" src="loader-bg.mp4" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video>'}
      <div class="loader-bg-vignette" aria-hidden="true"></div>
      <div class="hacker-box">
        <div class="hacker-head">
          <span>root@vikranth-v:~/${targetName} [${netLabel}]</span>
          <span id="hacker-pct" class="hacker-pct">00%</span>
        </div>
        <div id="hacker-log" class="hacker-log">
          <div class="hacker-line">
            <span class="hacker-cmd"><span class="hacker-prompt">&gt;</span> booting kernel<span class="hacker-cursor"></span></span>
            <span class="hacker-status">...</span>
          </div>
        </div>
        <div class="loader-bar-wrap">
          <div id="loader-bar" class="loader-bar"></div>
        </div>
      </div>
    `;
    document.body.appendChild(loader);

    const logEl = document.getElementById('hacker-log');
    const pctEl = document.getElementById('hacker-pct');
    const bar = document.getElementById('loader-bar');

    const baseSteps = [
      { delay: 70,  pct: null, cmd: `ssh guest@vikranth-v.dev --net=${netLabel.toLowerCase()}`, status: '[LINK]' },
      { delay: 180, pct: 28,   cmd: `init ${targetName}.sys --mode=secure`, status: '[OK]' },
      { delay: 330, pct: null, cmd: 'verify certs: nptel guvi hackerrank claude', status: '[PASS]' },
      { delay: 490, pct: 67,   cmd: 'mount ./projects ./awards ./lattice.3d', status: '[OK]' },
      { delay: 650, pct: null, cmd: 'sync quantum_q_labs.profile --live', status: '[SYNC]' },
      { delay: 810, pct: 100,  cmd: `exec launch --view=${targetName}`, status: '[READY]' }
    ];

    let dismissed = false;
    let loadReady = document.readyState === 'complete';
    let sequenceDone = false;

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      if (pctEl) pctEl.textContent = '100%';
      if (bar) bar.style.width = '100%';
      loader.classList.add('hidden');
      document.body.classList.add('page-entering');
      setTimeout(() => loader.remove(), 520);
      setTimeout(() => document.body.classList.remove('page-entering'), 500);
    };

    const tryDismiss = () => {
      if (loadReady && sequenceDone) setTimeout(dismiss, 60);
    };

    if (!loadReady) {
      window.addEventListener('load', () => {
        loadReady = true;
        tryDismiss();
      }, { once: true });
    }

    // Crisp synthesized mechanical keystroke click for each printed boot command
    const playKeyClick = () => {
      if (!sfxEnabled) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const now = audioCtx.currentTime;
        const bufferSize = Math.floor(audioCtx.sampleRate * 0.028);
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.32));
        }
        const noise = audioCtx.createBufferSource();
        noise.buffer = buffer;
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1900 + Math.random() * 900, now);
        filter.Q.value = 1.4;
        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        noise.start(now);
      } catch (_) {}
    };

    logEl.innerHTML = '';
    baseSteps.forEach((step) => {
      // Clamp every scheduled step well inside the 400ms hard cap
      const t = Math.min(320, Math.round(step.delay * scale));
      setTimeout(() => {
        if (dismissed) return;
        const line = document.createElement('div');
        line.className = 'hacker-line';
        line.innerHTML = `
          <span class="hacker-cmd"><span class="hacker-prompt">$</span> ${step.cmd}</span>
          <span class="hacker-status">${step.status}</span>
        `;
        logEl.appendChild(line);
        playKeyClick();
        if (step.pct !== null) {
          if (pctEl) pctEl.textContent = `${step.pct}%`;
          if (bar) bar.style.width = `${step.pct}%`;
        }
        if (step.pct === 100) {
          sequenceDone = true;
          tryDismiss();
        }
      }, t);
    });

    // Strict hard cap: NEVER longer than 400ms
    setTimeout(dismiss, 400);
  }

  // Reset exit curtain when returning via browser Back/Forward cache
  window.addEventListener('pageshow', () => {
    curtain.classList.remove('active');
  });

  // Gentle synthesized page transition whoosh (plays when audio is enabled)
  const playTransitionWhoosh = () => {
    if (!sfxEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.18);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    } catch (_) {}
  };

  // Intercept internal page links for smooth curtain exit animation + SFX
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    const href = link.getAttribute('href');
    if (!href || link.target === '_blank' || link.hasAttribute('download')) return;
    if (/^(https?:|mailto:|tel:|#)/i.test(href)) return;
    if (/\.pdf(\?.*)?$/i.test(href)) return;

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const targetPage = href.split('#')[0];
    if (!targetPage || targetPage === currentPage) return;

    e.preventDefault();
    playTransitionWhoosh();
    curtain.classList.add('active');
    setTimeout(() => {
      window.location.href = href;
    }, 220);
  });
}

document.addEventListener('DOMContentLoaded', initPageLoaderAndTransitions);

/* --- V6: Alternating Right -> Left Experience Timeline Focus --- */
function initExperienceTimeline() {
  const container = document.getElementById('experience-timeline');
  if (!container) return;
  const items = Array.from(container.querySelectorAll('.exp-item'));
  if (!items.length) return;

  let activeIdx = 0;

  const setActive = (idx) => {
    activeIdx = Math.max(0, Math.min(items.length - 1, idx));
    items.forEach((item, i) => {
      item.classList.remove('is-active', 'is-past', 'is-upcoming');
      if (i === activeIdx) item.classList.add('is-active');
      else if (i < activeIdx) item.classList.add('is-past');
      else item.classList.add('is-upcoming');
    });
  };

  // Start with the first (right-side) item popped out
  setActive(0);

  // Hover or click any item to immediately pop it out and fade past/upcoming
  items.forEach((item, i) => {
    item.addEventListener('pointerenter', () => setActive(i));
    item.addEventListener('click', () => setActive(i));
  });

  // Scroll-driven focus: highlights whichever item is closest to viewport center
  const updateOnScroll = () => {
    const viewCenter = window.innerHeight * 0.54;
    let bestIdx = 0;
    let bestDist = Infinity;
    items.forEach((item, i) => {
      const rect = item.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const d = Math.abs(center - viewCenter);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    });
    if (bestIdx !== activeIdx) setActive(bestIdx);
  };

  // Auto-cycle subtly every 2.8s ONLY when cursor is not hovering the timeline on single-window desktop
  let hovering = false;
  container.addEventListener('pointerenter', () => { hovering = true; });
  container.addEventListener('pointerleave', () => { hovering = false; });

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  setInterval(() => {
    if (hovering || document.hidden) return;
    if (window.innerWidth >= 981 && document.documentElement.scrollHeight <= window.innerHeight + 60) {
      setActive((activeIdx + 1) % items.length);
    }
  }, 2600);
}

document.addEventListener('DOMContentLoaded', initExperienceTimeline);

/* --- V7: Scroll-Driven Book-Stacking Experience Section (R -> L -> R -> L) --- */
function initBookStackExperience() {
  const section = document.getElementById('experience-stack-section');
  if (!section) return;
  const cards = Array.from(section.querySelectorAll('.book-card'));
  const progressEl = document.getElementById('book-stack-progress');
  if (!cards.length) return;

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  // Subtle spring overshoot for tactile "pop out" landing feel
  const easeOutBack = (t) => {
    const c1 = 1.45;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };

  const stage = document.getElementById('book-stack-stage');
  let lastTopIndex = -1;

  const shardShapes = [
    'polygon(0% 0%, 100% 25%, 35% 100%)',
    'polygon(20% 0%, 100% 10%, 80% 100%, 0% 70%)',
    'polygon(50% 0%, 100% 60%, 15% 100%)',
    'polygon(0% 30%, 90% 0%, 100% 85%, 25% 100%)',
    'polygon(10% 0%, 100% 45%, 45% 100%, 0% 60%)'
  ];

  const spawnGlassShatter = (card, isPopOut = true) => {
    if (!stage || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const layer = document.createElement('div');
    layer.className = 'glass-shard-layer';
    layer.setAttribute('aria-hidden', 'true');

    const count = window.innerWidth < 640 ? 11 : 16;
    for (let i = 0; i < count; i++) {
      const shard = document.createElement('div');
      shard.className = 'glass-shard';
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const dist = (isPopOut ? 1 : 0.8) * (120 + Math.random() * 190);
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist + 28; // slight gravity drop
      const w = 14 + Math.random() * 24;
      const h = 12 + Math.random() * 22;
      const rot = (Math.random() - 0.5) * 340;

      shard.style.width = `${w.toFixed(0)}px`;
      shard.style.height = `${h.toFixed(0)}px`;
      shard.style.clipPath = shardShapes[i % shardShapes.length];
      shard.style.setProperty('--dx', `${dx.toFixed(0)}px`);
      shard.style.setProperty('--dy', `${dy.toFixed(0)}px`);
      shard.style.setProperty('--rot', `${rot.toFixed(0)}deg`);
      shard.style.left = `${22 + Math.random() * 56}%`;
      shard.style.top = `${22 + Math.random() * 56}%`;
      layer.appendChild(shard);
    }

    stage.appendChild(layer);
    card?.classList.remove('shatter-flash');
    void card?.offsetWidth;
    card?.classList.add('shatter-flash');
    if (window.playMicroTick) window.playMicroTick(isPopOut ? 1320 : 980, 0.055);
    setTimeout(() => layer.remove(), 750);
  };

  let ticking = false;

  const render = () => {
    ticking = false;
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const rawProgress = clamp01(-rect.top / scrollable);

    const n = cards.length;
    const seg = 1 / n;
    let topIndex = 0;

    cards.forEach((card, i) => {
      const side = card.getAttribute('data-side') === 'left' ? -1 : 1;
      const start = i * seg * 0.88;
      const enter = clamp01((rawProgress - start) / (seg * 0.72));
      const e = easeOut(enter);
      const ePop = easeOutBack(enter);

      // How many books have started stacking ON TOP of this one
      let stackedAbove = 0;
      for (let j = i + 1; j < n; j++) {
        const nextStart = j * seg * 0.88;
        const nextEnter = clamp01((rawProgress - nextStart) / (seg * 0.72));
        stackedAbove += easeOut(nextEnter);
      }

      if (enter > 0.25) topIndex = i;

      // Pop-out on arrival (0.86 -> ~1.04 overshoot -> 1.0), then pop-in as new books cover it
      const arrivalScale = 0.86 + 0.14 * ePop;
      const slideX = side * (1 - e) * 115; // %
      const tilt = side * (1 - e) * 11 - stackedAbove * 1.2 * side;
      const tuckY = -stackedAbove * 18;
      const scale = Math.max(0.82, arrivalScale - stackedAbove * 0.055);
      const opacity = e === 0 ? 0 : Math.max(0.28, Math.min(1, e * 1.35) - stackedAbove * 0.18);

      card.style.zIndex = String(i + 1);
      card.style.opacity = opacity.toFixed(3);
      card.style.transform = `translate3d(${slideX.toFixed(2)}%, ${tuckY.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${tilt.toFixed(2)}deg)`;
      card.classList.toggle('is-front', i === topIndex && e > 0.55);
      card.style.pointerEvents = (i === topIndex && e > 0.55) ? 'auto' : 'none';
    });

    // Trigger breaking-glass burst whenever a card pops out or pops back in
    if (lastTopIndex !== -1 && topIndex !== lastTopIndex && rect.top < window.innerHeight * 0.4 && rect.bottom > 0) {
      spawnGlassShatter(cards[topIndex], topIndex > lastTopIndex);
    }
    lastTopIndex = topIndex;

    if (progressEl) {
      progressEl.textContent = `0${topIndex + 1} / 0${n}`;
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(render);
    }
  };

  render();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', render, { passive: true });
}

document.addEventListener('DOMContentLoaded', initBookStackExperience);

/* --- V8: Double-Tap / Double-Click Breaking Glass Anywhere on Clean Space --- */
function initDoubleTapGlass() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const shapes = [
    'polygon(0% 0%, 100% 25%, 35% 100%)',
    'polygon(20% 0%, 100% 10%, 80% 100%, 0% 70%)',
    'polygon(50% 0%, 100% 60%, 15% 100%)',
    'polygon(0% 30%, 90% 0%, 100% 85%, 25% 100%)',
    'polygon(10% 0%, 100% 45%, 45% 100%, 0% 60%)'
  ];

  const isCleanTarget = (el) => {
    if (!el || !el.closest) return false;
    return !el.closest('a, button, input, textarea, select, [role="dialog"], .cmd-dialog, .scratch-overlay, .page-loader');
  };

  const isButtonTarget = (el) => {
    if (!el || !el.closest) return false;
    return !!el.closest('button, a.btn, .qc-tile, .hl-tab, .filter-btn, .view-btn, .icon-btn, .nav-link, .accent-swatch');
  };

  const shatterAt = (x, y, isLarge = false, withQuake = false) => {
    const root = document.createElement('div');
    root.className = 'tap-shatter-root';
    root.style.left = `${x}px`;
    root.style.top = `${y}px`;
    root.setAttribute('aria-hidden', 'true');

    const ring = document.createElement('div');
    ring.className = isLarge ? 'tap-shatter-ring large' : 'tap-shatter-ring';
    root.appendChild(ring);

    const isMobile = window.innerWidth < 640;
    const count = isLarge ? (isMobile ? 18 : 26) : (isMobile ? 10 : 14);
    const minDist = isLarge ? 130 : 55;
    const extraDist = isLarge ? 230 : 115;
    const sizeScale = isLarge ? 1.85 : 1;

    for (let i = 0; i < count; i++) {
      const shard = document.createElement('div');
      shard.className = 'glass-shard';
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
      const dist = minDist + Math.random() * extraDist;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist + (isLarge ? 48 : 24);
      const w = (10 + Math.random() * 18) * sizeScale;
      const h = (9 + Math.random() * 16) * sizeScale;
      const rot = (Math.random() - 0.5) * (isLarge ? 420 : 320);

      shard.style.top = '0';
      shard.style.left = '0';
      shard.style.width = `${w.toFixed(0)}px`;
      shard.style.height = `${h.toFixed(0)}px`;
      shard.style.clipPath = shapes[i % shapes.length];
      shard.style.setProperty('--dx', `${dx.toFixed(0)}px`);
      shard.style.setProperty('--dy', `${dy.toFixed(0)}px`);
      shard.style.setProperty('--rot', `${rot.toFixed(0)}deg`);
      if (isLarge) shard.style.animationDuration = '0.9s';
      root.appendChild(shard);
    }

    document.body.appendChild(root);

    // Earthquake shake ONLY when tapping a button
    if (withQuake) {
      document.body.classList.remove('glass-shake');
      void document.body.offsetWidth;
      document.body.classList.add('glass-shake');
      setTimeout(() => document.body.classList.remove('glass-shake'), 320);
    }

    if (window.playMicroTick) window.playMicroTick(isLarge ? 1120 : 1380, isLarge ? 0.08 : 0.045);
    setTimeout(() => root.remove(), isLarge ? 950 : 750);
  };

  // Single click / tap -> button gets shatter + earthquake; clean space gets compact shatter only
  document.addEventListener('click', (e) => {
    if (e.target.closest('.scratch-overlay, .page-loader')) return;
    if (isButtonTarget(e.target)) {
      shatterAt(e.clientX, e.clientY, false, true);
    } else if (isCleanTarget(e.target)) {
      shatterAt(e.clientX, e.clientY, false, false);
    }
  });

  // Double click (desktop) -> MASSIVE glass shatter on clean space (no earthquake)
  document.addEventListener('dblclick', (e) => {
    if (!isCleanTarget(e.target)) return;
    shatterAt(e.clientX, e.clientY, true, false);
  });

  // Double tap (mobile) -> MASSIVE glass shatter on clean space (no earthquake)
  let lastTapTime = 0;
  let lastTapX = 0;
  let lastTapY = 0;
  document.addEventListener('touchend', (e) => {
    if (!isCleanTarget(e.target) || !e.changedTouches.length) return;
    const t = e.changedTouches[0];
    const now = Date.now();
    const dt = now - lastTapTime;
    const dist = Math.hypot(t.clientX - lastTapX, t.clientY - lastTapY);
    if (dt > 0 && dt < 300 && dist < 36) {
      shatterAt(t.clientX, t.clientY, true, false);
      lastTapTime = 0;
    } else {
      lastTapTime = now;
      lastTapX = t.clientX;
      lastTapY = t.clientY;
    }
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', initDoubleTapGlass);

/* --- V9: Calm, Energetic & Trustworthy Ambient Music (Pure Web Audio, Zero Assets) --- */
const AmbientMusic = (function () {
  let ctx = null;
  let master = null;
  let timer = null;
  let running = false;
  let step = 0;

  // Uplifting, trustworthy progression: Cmaj9 -> Am9 -> Fmaj9 -> G6
  const chords = [
    [130.81, 164.81, 196.00, 246.94, 293.66], // Cmaj9
    [110.00, 130.81, 164.81, 196.00, 246.94], // Am9
    [87.31,  130.81, 164.81, 174.61, 220.00], // Fmaj9
    [98.00,  146.83, 196.00, 246.94, 329.63]  // G6
  ];

  // Gentle optimistic arpeggio notes (octave higher)
  const arpPatterns = [
    [523.25, 659.25, 783.99, 659.25],
    [493.88, 659.25, 523.25, 659.25],
    [440.00, 523.25, 659.25, 523.25],
    [493.88, 587.33, 659.25, 587.33]
  ];

  function ensureCtx() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1150;
      filter.Q.value = 0.7;
      master.gain.value = 0.0001;
      master.connect(filter);
      filter.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
  }

  function playPad(freqs, duration) {
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      const peak = idx === 0 ? 0.22 : 0.085;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(peak, now + 1.8);
      g.gain.setValueAtTime(peak, now + duration - 2.0);
      g.gain.linearRampToValueAtTime(0.0001, now + duration);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + duration + 0.1);
    });
  }

  function playPluck(freq, delaySec) {
    if (!ctx || !master) return;
    const t = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.08, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.85);
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + 1.9);
  }

  function tick() {
    if (!running) return;
    const barIdx = step % chords.length;
    playPad(chords[barIdx], 7.8);
    arpPatterns[barIdx].forEach((note, i) => {
      playPluck(note, i * 1.75 + 0.35);
    });
    step++;
  }

  return {
    start() {
      if (running) return;
      try {
        ensureCtx();
        running = true;
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
        master.gain.linearRampToValueAtTime(0.08, now + 1.2); // ultra-light volume
        tick();
        timer = setInterval(tick, 7200);
      } catch (_) {}
    },
    stop() {
      if (!running || !ctx || !master) return;
      running = false;
      clearInterval(timer);
      timer = null;
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    },
    isRunning() {
      return running;
    }
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  // Tie ambient music cleanly to the existing SFX / Audio button
  document.querySelectorAll('[data-toggle-sfx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (sfxEnabled) AmbientMusic.start();
      else AmbientMusic.stop();
    });
  });

  // If user previously enabled audio, resume gently on first interaction (browser autoplay rule)
  if (sfxEnabled) {
    const resume = () => {
      if (sfxEnabled) AmbientMusic.start();
      document.removeEventListener('pointerdown', resume);
    };
    document.addEventListener('pointerdown', resume, { once: true });
  }

  PORTFOLIO_DATA.commands.push({
    group: 'Experience',
    label: 'Toggle Calm Ambient Music',
    icon: 'fas fa-music',
    action: () => {
      if (AmbientMusic.isRunning()) {
        AmbientMusic.stop();
        showToast('Ambient music paused');
      } else {
        AmbientMusic.start();
        showToast('Ambient music playing');
      }
    }
  });
});
