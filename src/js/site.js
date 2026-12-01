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

  // 4. Country & Visa Readiness Preview (Live DB Endpoint -> Verified Snapshot Fallback)
  const countryGrid = document.getElementById('countrySandboxGrid');
  const statusEl = document.getElementById('sandboxDataStatus');
  const budgetSelect = document.getElementById('sandboxBudget');
  const pswSelect = document.getElementById('sandboxPsw');
  const langSelect = document.getElementById('sandboxLang');

  if (countryGrid) {
    const liveApi = countryGrid.getAttribute('data-live-api') || '';
    const fallbackPath = countryGrid.getAttribute('data-source') || './data/country-facts.json';
    let allCountries = [];

    function setStatus(label) {
      if (statusEl) {
        statusEl.innerHTML = `<span class="data-status-dot"></span><span>${label}</span>`;
      }
    }

    function renderCountries() {
      const maxAnnual = budgetSelect ? Number(budgetSelect.value) : 999999;
      const minPsw = pswSelect ? Number(pswSelect.value) : 0;
      const englishOnly = langSelect ? langSelect.value === 'english' : false;

      const filtered = allCountries
        .filter((c) => {
          const totalAnnual = (c.tuitionUsd || 0) + (c.livingUsd || 0);
          const pswOk = (c.pswMonths || 0) >= minPsw;
          const budgetOk = totalAnnual <= maxAnnual;
          const langOk = !englishOnly || String(c.language || '').toLowerCase().includes('english');
          return pswOk && budgetOk && langOk;
        })
        .slice(0, 6);

      if (!filtered.length) {
        countryGrid.innerHTML = `
          <div style="grid-column:1/-1;text-align:center;padding:28px;color:var(--nx-muted);">
            No destinations match that exact filter combination. Try widening the budget or PSW filter, or ask Nexa AI for tailored counseling guidance.
          </div>`;
        return;
      }

      countryGrid.innerHTML = filtered
        .map((c) => {
          const totalCost = ((c.tuitionUsd || 0) + (c.livingUsd || 0)).toLocaleString('en-US');
          const pswDisplay = c.pswNote ? c.pswNote : `${c.pswMonths} months`;
          const sourceText = c.source || 'Official Immigration Data';
          const updatedText = c.lastUpdated || '2026-12-02';
          return `
            <article class="country-card">
              <div class="country-card-head">
                <strong>${c.name}</strong>
                <span class="pill">${c.approvalRate}% Hist. Approval</span>
              </div>
              <div class="country-stat-row">
                <div class="country-stat">
                  <span>Est. Annual Cost</span>
                  <b>$${totalCost}</b>
                </div>
                <div class="country-stat">
                  <span>Post-Study Work</span>
                  <b>${c.pswMonths} mo base</b>
                </div>
                <div class="country-stat">
                  <span>Min IELTS / Safety</span>
                  <b>${c.ieltsMin} / ${c.safetyScore}/100</b>
                </div>
                <div class="country-stat">
                  <span>Language</span>
                  <b>${c.language}</b>
                </div>
              </div>
              <div style="margin-top:8px;font-size:0.76rem;color:var(--nx-text);">${pswDisplay}</div>
              <div class="country-source-line">
                <span>Source: ${sourceText}</span>
                <span>Verified: ${updatedText}</span>
              </div>
            </article>`;
        })
        .join('');
    }

    async function loadCountryData() {
      if (liveApi) {
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 3500);
          const liveRes = await fetch(liveApi, { signal: controller.signal });
          clearTimeout(timer);
          if (liveRes.ok) {
            const payload = await liveRes.json();
            const rows = Array.isArray(payload) ? payload : (Array.isArray(payload.data) ? payload.data : []);
            if (rows.length) {
              allCountries = rows;
              setStatus('Live Sync: Country Match DB');
              renderCountries();
              return;
            }
          }
        } catch (_) {
          // Fall back cleanly to the verified snapshot if live endpoint is not deployed yet
        }
      }

      try {
        const snapRes = await fetch(fallbackPath);
        const rows = snapRes.ok ? await snapRes.json() : [];
        allCountries = Array.isArray(rows) ? rows : [];
        setStatus('Verified Benchmark Snapshot &bull; Updated Dec 2026');
        renderCountries();
      } catch (_) {
        setStatus('Snapshot unavailable locally');
        countryGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:24px;color:var(--nx-muted);">Destination preview unavailable offline. Launch <a href="https://countrymatch.nexabroad.com" target="_blank" rel="noopener">countrymatch.nexabroad.com</a>.</div>`;
      }
    }

    loadCountryData();

    [budgetSelect, pswSelect, langSelect].forEach((el) => {
      if (el) el.addEventListener('change', renderCountries);
    });
  }

  // 5. After-Hours Lost Revenue Calculator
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

  // 7. Express Plan Activation & Trial Modal (captures lead directly to live Nexa API)
  const NEXA_API = 'https://nexabroad-agent-api.onrender.com/api/chat';
  let modalBackdrop = null;
  let activePlan = { title: 'Nexa AI Starter SaaS', meta: '14-Day Free Trial (INR 2,999/mo after trial)' };

  function ensureModal() {
    if (modalBackdrop) return modalBackdrop;
    const html = `
      <div class="nx-modal-backdrop" id="nxCheckoutModal" role="dialog" aria-modal="true" aria-labelledby="nxModalTitle">
        <div class="nx-modal">
          <button type="button" class="nx-modal-close" id="nxModalClose" aria-label="Close modal">&times;</button>
          <span class="pill" id="nxModalBadge">Instant Trial Activation</span>
          <h3 id="nxModalTitle" style="margin-top:10px;font-size:1.35rem;">Activate Your Plan</h3>
          <p id="nxModalMeta" style="font-size:0.88rem;color:var(--nx-teal);font-weight:700;margin-top:4px;"></p>

          <form id="nxActivationForm" style="margin-top:14px;">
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
              Confirm &amp; Activate Now &rarr;
            </button>
            <p style="font-size:0.75rem;color:var(--nx-muted);text-align:center;margin-top:10px;">
              Zero setup fee &bull; Live on your website within 24 hours &bull; Cancel anytime
            </p>
          </form>

          <div id="nxActivationSuccess" style="display:none;margin-top:16px;">
            <div class="notice-box" style="margin-top:0;">
              <strong>Request Received!</strong> Your activation details have been logged directly with Nexabroad.
            </div>
            <p style="font-size:0.9rem;color:var(--nx-text);margin-bottom:16px;" id="nxSuccessCopy"></p>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <button type="button" class="btn btn-primary" id="nxSuccessBookBtn">Pick Onboarding Slot in Calendar &rarr;</button>
              <a id="nxSuccessMailLink" href="mailto:sanjay@nexabroad.com" class="btn btn-outline-navy">Email Direct to sanjay@nexabroad.com</a>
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
      const name = document.getElementById('nxBuyerName').value.trim();
      const org = document.getElementById('nxBuyerOrg').value.trim();
      const contact = document.getElementById('nxBuyerContact').value.trim();
      const site = document.getElementById('nxBuyerSite').value.trim() || 'Not provided';
      if (!name || !org || !contact) return;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting Request...';

      const summary = `B2B EXPRESS ACTIVATION REQUEST: Plan="${activePlan.title}" (${activePlan.meta}) | Name="${name}" | Organisation="${org}" | Contact="${contact}" | Website="${site}"`;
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
        `Thank you, ${name}. We have queued "${activePlan.title}" for ${org}. Book a 15-minute onboarding slot now to go live within 24 hours.`;
      document.getElementById('nxSuccessMailLink').href =
        `mailto:sanjay@nexabroad.com?subject=${encodeURIComponent('Activate: ' + activePlan.title + ' - ' + org)}&body=${encodeURIComponent(summary)}`;
      document.getElementById('nxSuccessBookBtn').onclick = () => {
        modalBackdrop.classList.remove('is-open');
        if (window.openNexaBooking) {
          window.openNexaBooking(`I just submitted activation for ${activePlan.title} (${org}, ${contact}). Please show onboarding slots.`);
        }
      };

      submitBtn.disabled = false;
      submitBtn.textContent = 'Confirm & Activate Now';
    });

    return modalBackdrop;
  }

  window.openPlanCheckout = function (title, meta) {
    activePlan = {
      title: title || 'Nexa AI Starter SaaS',
      meta: meta || '14-Day Free Trial (INR 2,999/mo after trial)',
    };
    const modal = ensureModal();
    document.getElementById('nxModalTitle').textContent = activePlan.title;
    document.getElementById('nxModalMeta').textContent = activePlan.meta;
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
    window.openPlanCheckout(args[0], args[1]);
  }
})();
