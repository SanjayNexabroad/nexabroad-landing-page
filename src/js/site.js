/* NexaAbroad B2B Site Interactions, Theme Engine, Dual-Output Tabs & Agency Onboarding Request Modal */
(function () {
  // 1. Dark / Light Theme Engine
  const sunIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const moonIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function getSavedTheme() {
    try {
      const ls = localStorage.getItem('nexabroad_theme');
      if (ls === 'dark' || ls === 'light') return ls;
    } catch (_) {}
    const m = document.cookie.match(/(?:^|; )nexabroad_theme=([^;]+)/);
    if (m) {
      const val = decodeURIComponent(m[1]);
      if (val === 'dark' || val === 'light') return val;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('nexabroad_theme', t); } catch (_) {}
    document.cookie = `nexabroad_theme=${t}; path=/; max-age=${86400 * 365}; SameSite=Lax`;

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.innerHTML = t === 'dark' ? sunIcon : moonIcon;
      btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('aria-pressed', String(t === 'dark'));
      btn.title = t === 'dark' ? 'Light mode' : 'Dark mode';
    });
  }

  applyTheme(getSavedTheme());

  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('[data-theme-toggle]');
    if (!toggle) return;
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // 2. Mobile Drawer
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Interactive Dual-Output & Workflow Tab Switcher
  document.querySelectorAll('[data-tab-group]').forEach((group) => {
    const groupName = group.getAttribute('data-tab-group');
    const buttons = group.querySelectorAll('[data-tab-target]');
    const panels = document.querySelectorAll(`[data-tab-panel-group="${groupName}"]`);

    function activate(target) {
      buttons.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-tab-target') === target));
      panels.forEach((p) => p.classList.toggle('is-active', p.getAttribute('data-tab-panel') === target));
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => activate(btn.getAttribute('data-tab-target')));
    });
  });

  // 4. B2B FAQ Accordion
  document.addEventListener('click', (e) => {
    const qBtn = e.target.closest('.faq-q');
    if (!qBtn) return;
    const item = qBtn.closest('.faq-item');
    if (!item) return;
    const isOpen = item.classList.toggle('is-open');
    qBtn.setAttribute('aria-expanded', String(isOpen));
    const icon = qBtn.querySelector('.faq-icon');
    if (icon) icon.textContent = isOpen ? '-' : '+';
  });

  // 5. Agency Onboarding / Demo Request Modal
  let modalBackdrop = null;

  function ensureModal() {
    if (modalBackdrop) return modalBackdrop;
    const html = `
      <div class="nx-modal-backdrop" id="nxAgencyModal" role="dialog" aria-modal="true" aria-labelledby="nxModalTitle">
        <div class="nx-modal">
          <button type="button" class="nx-modal-close" id="nxModalClose" aria-label="Close modal">&times;</button>
          <span class="pill">Pure B2B &bull; Study Abroad Consultancies</span>
          <h3 id="nxModalTitle" style="margin-top:10px;font-size:1.35rem;">Request Agency Access</h3>
          <p id="nxModalMeta" style="font-size:0.88rem;color:var(--nx-teal);font-weight:700;margin-top:4px;"></p>

          <form id="nxAgencyForm" style="margin-top:14px;">
            <div class="nx-form-group">
              <label for="nxAdminName">Your Name &amp; Role *</label>
              <input id="nxAdminName" class="nx-form-input" type="text" required placeholder="e.g., Arjun Mehta (Director)" />
            </div>
            <div class="nx-form-group">
              <label for="nxAgencyName">Consultancy Name &amp; City *</label>
              <input id="nxAgencyName" class="nx-form-input" type="text" required placeholder="e.g., Meridian Overseas, Hyderabad" />
            </div>
            <div class="nx-form-group">
              <label for="nxAgencyContact">Work Email or WhatsApp Number *</label>
              <input id="nxAgencyContact" class="nx-form-input" type="text" required placeholder="e.g., arjun@meridianedu.in / +91 98..." />
            </div>
            <div class="nx-form-group">
              <label for="nxAgencyVolume">Monthly Student Inquiries &amp; CRM Used (Optional)</label>
              <input id="nxAgencyVolume" class="nx-form-input" type="text" placeholder="e.g., 250 leads/mo &bull; Zoho / LeadSquared / Excel" />
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;margin-top:18px;">
              Prepare Onboarding Request &rarr;
            </button>
            <p style="font-size:0.75rem;color:var(--nx-muted);text-align:center;margin-top:10px;">
              5-minute agency onboarding &bull; Only 1 Admin login per client
            </p>
          </form>

          <div id="nxAgencySuccess" style="display:none;margin-top:16px;">
            <div class="notice-box" style="margin-top:0;">
              <strong>Request Ready!</strong> Click below to send directly via email or copy your brief for WhatsApp/founder follow-up.
            </div>
            <p style="font-size:0.88rem;color:var(--nx-text);margin-bottom:14px;" id="nxSuccessSummary"></p>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <a id="nxMailBtn" href="mailto:info@nexabroad.com" class="btn btn-primary">Send Request to info@nexabroad.com &rarr;</a>
              <button type="button" id="nxCopyBriefBtn" class="btn btn-outline-navy">Copy Details to Clipboard</button>
            </div>
          </div>
        </div>
      </div>`;
    document.body.insertAdjacentHTML('beforeend', html);
    modalBackdrop = document.getElementById('nxAgencyModal');

    document.getElementById('nxModalClose').addEventListener('click', () => modalBackdrop.classList.remove('is-open'));
    modalBackdrop.addEventListener('click', (ev) => {
      if (ev.target === modalBackdrop) modalBackdrop.classList.remove('is-open');
    });

    const form = document.getElementById('nxAgencyForm');
    const successBox = document.getElementById('nxAgencySuccess');

    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const name = document.getElementById('nxAdminName').value.trim();
      const agency = document.getElementById('nxAgencyName').value.trim();
      const contact = document.getElementById('nxAgencyContact').value.trim();
      const volume = document.getElementById('nxAgencyVolume').value.trim() || 'Not specified';
      if (!name || !agency || !contact) return;

      const summary = `NexaAbroad B2B Agency Request\nName: ${name}\nConsultancy: ${agency}\nContact: ${contact}\nVolume & CRM: ${volume}`;
      document.getElementById('nxSuccessSummary').textContent =
        `${agency} (${name}) — ready to send to our onboarding team at info@nexabroad.com.`;
      document.getElementById('nxMailBtn').href =
        `mailto:info@nexabroad.com?subject=${encodeURIComponent('[NexaAbroad Agency Demo] ' + agency)}&body=${encodeURIComponent(summary)}`;
      document.getElementById('nxCopyBriefBtn').onclick = async () => {
        try {
          await navigator.clipboard.writeText(summary);
          document.getElementById('nxCopyBriefBtn').textContent = 'Copied!';
        } catch (_) {
          document.getElementById('nxCopyBriefBtn').textContent = 'Copy manually from email link';
        }
      };

      form.style.display = 'none';
      successBox.style.display = 'block';
    });

    return modalBackdrop;
  }

  window.openAgencyModal = function (title, meta) {
    const modal = ensureModal();
    document.getElementById('nxModalTitle').textContent = title || 'Request NexaAbroad Agency Demo';
    document.getElementById('nxModalMeta').textContent =
      meta || 'Student Gap Analyzer & Counselor Cheat Sheet • 1 Admin Login • Strict Cutoff';
    document.getElementById('nxAgencyForm').style.display = 'block';
    document.getElementById('nxAgencySuccess').style.display = 'none';
    const copyBtn = document.getElementById('nxCopyBriefBtn');
    if (copyBtn) copyBtn.textContent = 'Copy Details to Clipboard';
    modal.classList.add('is-open');
    setTimeout(() => {
      const nameInput = document.getElementById('nxAdminName');
      if (nameInput) nameInput.focus();
    }, 80);
  };
})();
