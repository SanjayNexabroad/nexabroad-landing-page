(function() {
  const API_URL = "https://nexabroad-agent-api.onrender.com/api/chat";
  let chatHistory = [];
  let isAwaitingResponse = false;

  const pageLabel = document.title ? document.title.split('|')[0].trim() : 'Nexabroad Home';

  const quickRepliesHTML = `
    <div class="nexa-quick-chips" id="nexa-quick-chips">
      <button type="button" class="nexa-chip" data-chip="Route me to the Study-Abroad AI Counsellor. I want to explore the AI Helpdesk for Study Abroad and counsellor training.">AI Helpdesk for Study Abroad</button>
      <button type="button" class="nexa-chip" data-chip="Route me to the K-12 AI Counsellor. I want to explore the AI Helpdesk for K-12, assessment, or teacher training for our school.">AI Helpdesk for K-12</button>
      <button type="button" class="nexa-chip" data-chip="Help me compare AI Helpdesk plans (\u20B92,999/mo Starter vs \u20B97,999/mo White-Label) and route me to the right specialist counsellor.">Pricing (\u20B92,999/mo)</button>
      <button type="button" class="nexa-chip" data-chip="I would like to book a demo with the appropriate specialist AI counsellor.">Book Specialist Demo</button>
    </div>
  `;

  const widgetHTML = `
    <div id="nexa-widget-container">
      <div id="nexa-teaser">Nexabroad Help Desk \u2022 K-12 &amp; Study-Abroad AI Helpdesks \uD83D\uDC4B</div>
      
      <button id="nexa-chat-button" aria-label="Open Nexa Help Desk">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
      </button>

      <div id="nexa-chat-window" role="dialog" aria-label="Nexa Help Desk">
        <div id="nexa-chat-header">
          <div class="nexa-header-info">
            <div class="nexa-avatar-container">
              <svg class="nexa-avatar-svg" viewBox="0 0 24 24"><path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2zM7.5 13a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>
              <span class="nexa-status-dot"></span>
            </div>
            <div>
              <h3>Nexa Help Desk</h3>
              <p>Routes to K-12 &amp; Study-Abroad Counsellors</p>
            </div>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="nexa-action-btn" id="nexa-restart-btn" title="Restart Help Desk" aria-label="Restart Help Desk">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
            </button>
            <button class="nexa-action-btn" id="nexa-close-btn" title="Close" aria-label="Close Help Desk">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
        </div>
        
        <div id="nexa-chat-body">
          <div class="nexa-message bot">
            Welcome to the <strong>Nexabroad Help Desk</strong>. Looking for our <strong>AI Helpdesk for K-12</strong> or <strong>AI Helpdesk for Study Abroad</strong>? Share your institution's requirements and I'll route you to the matching specialist AI counsellor.
          </div>
          ${quickRepliesHTML}
        </div>
        
        <div id="nexa-chat-input-area">
          <input type="text" id="nexa-chat-input" placeholder="Describe your institution's needs..." autocomplete="off">
          <button id="nexa-send-btn" aria-label="Send message">
             <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          </button>
        </div>
        
        <div id="nexa-branding">\u26A1 Powered by <strong>Nexabroad AI Help Desk</strong></div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', widgetHTML);

  const chatButton = document.getElementById('nexa-chat-button');
  const chatWindow = document.getElementById('nexa-chat-window');
  const closeBtn = document.getElementById('nexa-close-btn');
  const restartBtn = document.getElementById('nexa-restart-btn');
  const chatBody = document.getElementById('nexa-chat-body');
  const chatInput = document.getElementById('nexa-chat-input');
  const sendBtn = document.getElementById('nexa-send-btn');
  const teaser = document.getElementById('nexa-teaser');

  const initialGreeting = `
    <div class="nexa-message bot">
      Welcome to the <strong>Nexabroad Help Desk</strong>. Looking for our <strong>AI Helpdesk for K-12</strong> or <strong>AI Helpdesk for Study Abroad</strong>? Share your institution's requirements and I'll route you to the matching specialist AI counsellor.
    </div>
    ${quickRepliesHTML}
  `;

  setTimeout(() => {
    if (chatWindow.style.display !== 'flex') teaser.classList.add('show');
  }, 4000);

  teaser.addEventListener('click', () => {
    teaser.classList.remove('show');
    chatWindow.style.display = 'flex';
    chatInput.focus();
  });

  chatButton.addEventListener('click', () => {
    teaser.classList.remove('show');
    chatWindow.style.display = chatWindow.style.display === 'flex' ? 'none' : 'flex';
    if (chatWindow.style.display === 'flex') chatInput.focus();
  });

  closeBtn.addEventListener('click', () => chatWindow.style.display = 'none');

  restartBtn.addEventListener('click', () => {
    chatHistory = [];
    chatBody.innerHTML = initialGreeting;
    chatInput.value = '';
    isAwaitingResponse = false;
    sendBtn.disabled = false;
  });

  function formatMessage(text) {
    let formatted = String(text || '');
    const sendRegex = /\[(.*?)\]\(send:(.*?)\)/g;
    formatted = formatted.replace(sendRegex, '<button class="chat-time-btn" data-time="$2">$1</button>');
    
    const markdownLinkRegex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
    formatted = formatted.replace(markdownLinkRegex, '<a href="$2" target="_blank" rel="noopener" style="color: #00A896; font-weight: 600;">$1</a>');

    const rawUrlRegex = /(^|[^"'])(https?:\/\/[^\s<]+)/g;
    formatted = formatted.replace(rawUrlRegex, '$1<a href="$2" target="_blank" rel="noopener" style="color: #00A896; font-weight: 600;">$2</a>');

    return formatted.replace(/\n/g, '<br>');
  }

  function appendMessage(role, text) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('nexa-message', role);
    msgDiv.innerHTML = formatMessage(text);
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function showTyping() {
    const typingDiv = document.createElement('div');
    typingDiv.id = 'nexa-typing-indicator';
    typingDiv.classList.add('nexa-typing');
    typingDiv.innerHTML = '<span></span><span></span><span></span>';
    chatBody.appendChild(typingDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function hideTyping() {
    const typingDiv = document.getElementById('nexa-typing-indicator');
    if (typingDiv) typingDiv.remove();
  }

  async function sendMessage(text) {
    if (!text || !text.trim() || isAwaitingResponse) return;
    const chips = document.getElementById('nexa-quick-chips');
    if (chips) chips.remove();

    appendMessage('user', text);
    chatInput.value = '';
    isAwaitingResponse = true;
    sendBtn.disabled = true;
    showTyping();

    const slowTimer = setTimeout(() => {
      const typingDiv = document.getElementById('nexa-typing-indicator');
      if (typingDiv) {
        typingDiv.innerHTML = '<small style="color:var(--nexa-text);font-size:12px;">Connecting to specialist counsellor...</small>';
      }
    }, 4000);

    const outboundMessage = chatHistory.length === 0
      ? `${text}\n[Help Desk Context - Visitor Page: ${pageLabel}]`
      : text;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: outboundMessage, history: chatHistory })
      });

      clearTimeout(slowTimer);
      if (!response.ok) throw new Error('API Error');
      const data = await response.json();
      
      hideTyping();
      appendMessage('bot', data.reply);
      chatHistory.push({ role: "user", content: outboundMessage });
      chatHistory.push({ role: "assistant", content: data.reply });
    } catch (error) {
      clearTimeout(slowTimer);
      hideTyping();
      appendMessage('bot', "The Help Desk server is temporarily unreachable. You can submit the Express Activation form on the page or email info@nexabroad.com.");
    } finally {
      isAwaitingResponse = false;
      sendBtn.disabled = false;
      chatInput.focus();
    }
  }

  sendBtn.addEventListener('click', () => sendMessage(chatInput.value));
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage(chatInput.value);
  });

  document.addEventListener('click', function(e) {
    const chip = e.target.closest('.nexa-chip');
    if (chip) {
      e.preventDefault();
      const prompt = chip.getAttribute('data-chip');
      if (prompt) sendMessage(prompt);
      return;
    }

    const btn = e.target.closest('.chat-time-btn');
    if (!btn) return;
    e.preventDefault();
    const timeValue = btn.getAttribute('data-time');
    const parentMsg = btn.closest('.nexa-message');
    if (parentMsg) parentMsg.querySelectorAll('.chat-time-btn').forEach(b => b.disabled = true);
    if (timeValue) sendMessage(timeValue);
  });

  window.openNexaChat = function(initialMessage) {
    teaser.classList.remove('show');
    if (chatWindow) {
      chatWindow.style.display = 'flex';
      if (typeof initialMessage === 'string' && initialMessage.trim()) {
        setTimeout(() => sendMessage(initialMessage.trim()), 200);
      } else if (chatInput) {
        chatInput.focus();
      }
    }
  };

  window.openNexaBooking = function(contextPrompt) {
    teaser.classList.remove('show');
    if (chatWindow) {
      chatWindow.style.display = 'flex';
      const prompt = (typeof contextPrompt === 'string' && contextPrompt.trim())
        ? contextPrompt.trim()
        : "Please route me to the right specialist AI counsellor (Study-Abroad or K-12) and show available demo slots.";
      setTimeout(() => sendMessage(prompt), 300);
    }
  };

  if (window.__nexaBookingPending) {
    const msg = typeof window.__nexaBookingPending === 'string' ? window.__nexaBookingPending : undefined;
    window.__nexaBookingPending = false;
    window.openNexaBooking(msg);
  } else if (window.__nexaOpenPending) {
    const msg = typeof window.__nexaOpenPending === 'string' ? window.__nexaOpenPending : undefined;
    window.__nexaOpenPending = false;
    window.openNexaChat(msg);
  }
})();
