/* Nexabroad B2B Site Interactions, Theme Engine, and Live Benchmark Feed */
(function () {
  // 1. Dark / Light Theme Engine (syncs localStorage + nexabroad_theme cookie)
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

  // 2. Mobile Navigation Drawer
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

  // 3. Generic Tab Switcher (Audience & Intelligence Sandbox)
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

  window.selectAudienceTrack = function (track) {
    const targetBtn = document.querySelector(`[data-tab-group="audience"] [data-tab-target="${track}"]`);
    if (targetBtn) targetBtn.click();
    const targetSection = document.getElementById('solutions');
    if (targetSection) targetSection.scrollIntoView({ behavior: 'smooth' });
  };

  // 4. After-Hours Lost Revenue Calculator
  const visitorsInput = document.getElementById('monthly-visitors');
  const feeInput = document.getElementById('average-fee');
  const visitorsOut = document.getElementById('monthly-visitors-value');
  const feeOut = document.getElementById('average-fee-value');
  const revOut = document.getElementById('lost-revenue-value');

  if (visitorsInput && feeInput && visitorsOut && feeOut && revOut) {
    const inr = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    });

    function updateCalc() {
      const visitors = Number(visitorsInput.value);
      const fee = Number(feeInput.value);
      const missedLeads = visitors * 0.02;
      const lost = missedLeads * fee;
      visitorsOut.textContent = visitors.toLocaleString('en-IN');
      feeOut.textContent = inr.format(fee);
      revOut.textContent = inr.format(lost);
    }

    visitorsInput.addEventListener('input', updateCalc);
    feeInput.addEventListener('input', updateCalc);
    updateCalc();
  }

  // 6. B2B Buyer FAQ Accordion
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

  // 7. Express Plan Activation & Help Desk Routing Modal
  const NEXA_API = 'https://nexabroad-agent-api.onrender.com/api/chat';
  let modalBackdrop = null;
  let activePlan = {
    title: 'Nexa AI Starter SaaS',
    meta: '14-Day Free Trial (INR 2,999/mo after trial)',
    defaultTrack: 'Study-Abroad AI Counsellor'
  };

  function ensureModal() {
    if (modalBackdrop) return modalBackdrop;
    const html = `
      <div class="nx-modal-backdrop" id="nxCheckoutModal" role="dialog" aria-modal="true" aria-labelledby="nxModalTitle">
        <div class="nx-modal">
          <button type="button" class="nx-modal-close" id="nxModalClose" aria-label="Close modal">&times;</button>
          <span class="pill" id="nxModalBadge">Help Desk Express Routing</span>
          <h3 id="nxModalTitle" style="margin-top:10px;font-size:1.35rem;">Activate Your Plan</h3>
          <p id="nxModalMeta" style="font-size:0.88rem;color:var(--nx-teal);font-weight:700;margin-top:4px;"></p>

          <form id="nxActivationForm" style="margin-top:14px;">
            <div class="nx-form-group">
              <label for="nxBuyerTrack">Helpdesk Track &amp; Specialist AI Counsellor *</label>
              <select id="nxBuyerTrack" class="nx-form-input" required>
                <option value="Study-Abroad AI Counsellor">AI Helpdesk for Study Abroad (Study-Abroad AI Counsellor)</option>
                <option value="K-12 AI Counsellor">AI Helpdesk for K-12 (K-12 AI Counsellor)</option>
                <option value="Study-Abroad & K-12 Counsellors">Both Helpdesks / Multi-Division Institution</option>
              </select>
            </div>
            <div class="nx-form-group">
              <label for="nxBuyerName">Your Name *</label>
              <input id="nxBuyerName" class="nx-form-input" type="text" required placeholder="e.g., Priya Sharma" />
            </div>
            <div class="nx-form-group">
              <label for="nxBuyerOrg">Consultancy / School Name *</label>
              <input id="nxBuyerOrg" class="nx-form-input" type="text" required placeholder="e.g., Horizon Overseas / Delhi Public Academy" />
            </div>
            <div class="nx-form-group">
              <label for="nxBuyerContact">Work Email or WhatsApp Number *</label>
              <input id="nxBuyerContact" class="nx-form-input" type="text" required placeholder="e.g., priya@agency.com / +91 98..." />
            </div>
            <div class="nx-form-group">
              <label for="nxBuyerSite">Website URL (Optional)</label>
              <input id="nxBuyerSite" class="nx-form-input" type="text" placeholder="e.g., https://yourinstitution.com" />
            </div>
            <button type="submit" id="nxActivationSubmit" class="btn btn-primary" style="width:100%;margin-top:18px;">
              Route &amp; Activate Now &rarr;
            </button>
            <p style="font-size:0.75rem;color:var(--nx-muted);text-align:center;margin-top:10px;">
              Zero setup fee &bull; Live on your website within 24 hours &bull; Cancel anytime
            </p>
          </form>

          <div id="nxActivationSuccess" style="display:none;margin-top:16px;">
            <div class="notice-box" style="margin-top:0;">
              <strong>Routed Successfully!</strong> The Nexabroad Help Desk has assigned your request to the selected specialist AI counsellor.
            </div>
            <p style="font-size:0.9rem;color:var(--nx-text);margin-bottom:16px;" id="nxSuccessCopy"></p>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <button type="button" class="btn btn-primary" id="nxSuccessBookBtn">Book Slot With Specialist Counsellor &rarr;</button>
              <a id="nxSuccessMailLink" href="mailto:info@nexabroad.com" class="btn btn-outline-navy">Email Help Desk (info@nexabroad.com)</a>
            </div>
          </div>
        </div>
      </div>`;
    document.body.insertAdjacentHTML('beforeend', html);
    modalBackdrop = document.getElementById('nxCheckoutModal');

    document.getElementById('nxModalClose').addEventListener('click', () => {
      modalBackdrop.classList.remove('is-open');
    });
    modalBackdrop.addEventListener('click', (ev) => {
      if (ev.target === modalBackdrop) modalBackdrop.classList.remove('is-open');
    });

    const form = document.getElementById('nxActivationForm');
    const successBox = document.getElementById('nxActivationSuccess');
    const submitBtn = document.getElementById('nxActivationSubmit');

    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const track = document.getElementById('nxBuyerTrack').value;
      const name = document.getElementById('nxBuyerName').value.trim();
      const org = document.getElementById('nxBuyerOrg').value.trim();
      const contact = document.getElementById('nxBuyerContact').value.trim();
      const site = document.getElementById('nxBuyerSite').value.trim() || 'Not provided';
      if (!name || !org || !contact) return;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Routing to Specialist...';

      const summary = `B2B HELP DESK ROUTING REQUEST: TargetCounsellor="${track}" | Plan="${activePlan.title}" (${activePlan.meta}) | Name="${name}" | Organisation="${org}" | Contact="${contact}" | Website="${site}"`;
      try {
        await fetch(NEXA_API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: summary, history: [] }),
        });
      } catch (_) {
        // Fallback mailto link remains available below
      }

      form.style.display = 'none';
      successBox.style.display = 'block';
      document.getElementById('nxSuccessCopy').textContent =
        `Thank you, ${name}. Your "${activePlan.title}" request for ${org} has been routed to our ${track}. Select an onboarding slot below to go live within 24 hours.`;
      document.getElementById('nxSuccessMailLink').href =
        `mailto:info@nexabroad.com?subject=${encodeURIComponent('[' + track + '] Activate: ' + activePlan.title + ' - ' + org)}&body=${encodeURIComponent(summary)}`;
      document.getElementById('nxSuccessBookBtn').onclick = () => {
        modalBackdrop.classList.remove('is-open');
        if (window.openNexaBooking) {
          window.openNexaBooking(`Route me to ${track}. I just submitted activation for ${activePlan.title} (${org}, ${contact}). Please show available onboarding slots.`);
        }
      };

      submitBtn.disabled = false;
      submitBtn.textContent = 'Route & Activate Now';
    });

    return modalBackdrop;
  }

  window.openPlanCheckout = function (title, meta, defaultTrack) {
    const inferredTrack = defaultTrack
      || (/k-?12|school/i.test(document.title) ? 'K-12 AI Counsellor' : 'Study-Abroad AI Counsellor');
    activePlan = {
      title: title || 'Nexa AI Helpdesk Starter SaaS',
      meta: meta || '14-Day Free Trial (INR 2,999/mo after trial)',
      defaultTrack: inferredTrack,
    };
    const modal = ensureModal();
    document.getElementById('nxModalTitle').textContent = activePlan.title;
    document.getElementById('nxModalMeta').textContent = activePlan.meta;
    const trackSel = document.getElementById('nxBuyerTrack');
    if (trackSel) trackSel.value = activePlan.defaultTrack;
    document.getElementById('nxActivationForm').style.display = 'block';
    document.getElementById('nxActivationSuccess').style.display = 'none';
    modal.classList.add('is-open');
    setTimeout(() => {
      const nameInput = document.getElementById('nxBuyerName');
      if (nameInput) nameInput.focus();
    }, 80);
  };

  if (Array.isArray(window.__nxCheckoutPending)) {
    const args = window.__nxCheckoutPending;
    window.__nxCheckoutPending = null;
    window.openPlanCheckout(args[0], args[1], args[2]);
  }
})();
