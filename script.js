const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
toggle?.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');
const chatStatus = document.getElementById('chatStatus');
const sendButton = chatForm?.querySelector('button[type="submit"]');
const conversation = [];

function addBubble(text, role, extraClass = '') {
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${role} ${extraClass}`.trim();
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return bubble;
}

async function askAssistant(message) {
  if (!message || !chatMessages) return;
  addBubble(message, 'user');
  conversation.push({ role: 'user', content: message });
  chatInput.value = '';
  chatInput.disabled = true;
  sendButton.disabled = true;
  chatStatus.textContent = 'Thinking…';
  const thinking = addBubble('Thinking through the portfolio details…', 'assistant');
  try {
    const response = await fetch('/api/chat', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: conversation.slice(-8) })
    });
    const data = await response.json();
    thinking.remove();
    if (!response.ok) throw new Error(data.error || 'The assistant is temporarily unavailable.');
    addBubble(data.answer, 'assistant');
    conversation.push({ role: 'assistant', content: data.answer });
    chatStatus.textContent = 'AI-powered replies · Portfolio information only';
  } catch (error) {
    thinking.remove();
    const messageText = error.message.includes('Failed to fetch')
      ? 'The live AI endpoint is not deployed yet. Once the server function and API key are configured in Vercel, I can answer questions about Bhagya’s work here.'
      : error.message;
    addBubble(messageText, 'assistant', 'error');
    chatStatus.textContent = 'Setup required for live AI responses.';
  } finally {
    chatInput.disabled = false;
    sendButton.disabled = false;
    chatInput.focus();
  }
}

chatForm?.addEventListener('submit', event => {
  event.preventDefault();
  askAssistant(chatInput.value.trim());
});
document.querySelectorAll('[data-prompt]').forEach(button => {
  button.addEventListener('click', () => askAssistant(button.dataset.prompt));
});


// Interactive behavioural-security scenario explorer. This is an illustrative
// rule-based teaching demo, not the MSc Isolation Forest model or a live detector.
const scenarioSelect = document.getElementById('scenarioSelect');
const scenarioData = {
  routine: { score: 12, level: 'LOW', title: 'No unusual pattern highlighted', explanation: 'The selected example contains familiar activity signals. An analyst would still validate the context before closing an alert.', action: 'Compare with the user’s normal access pattern and retain routine monitoring.', signals: [['Login time','Within normal hours','NORMAL'],['Device activity','Known device pattern','NORMAL'],['File access','Expected volume','NORMAL']] },
  afterhours: { score: 58, level: 'ELEVATED', title: 'An unusual login time needs context', explanation: 'An account signs in outside its usual working window. This can be legitimate, but it is a useful signal to correlate with role, location and recent activity.', action: 'Verify whether the user had an approved reason to work late; review authentication and device logs.', signals: [['Login time','Outside usual hours','REVIEW'],['Device activity','Recognised device','NORMAL'],['File access','No unusual volume shown','NORMAL']] },
  exfiltration: { score: 86, level: 'HIGH', title: 'Multiple signals warrant investigation', explanation: 'The example combines an unusual login window, unfamiliar device activity and a higher-than-usual file-access pattern. No single signal proves malicious intent.', action: 'Preserve relevant logs, validate the device and user context, review accessed files, and follow the organisation’s incident-response process.', signals: [['Login time','Outside usual hours','REVIEW'],['Device activity','Unfamiliar device','REVIEW'],['File access','Higher-than-usual pattern','REVIEW']] }
};
function renderScenario(key) {
  const item = scenarioData[key]; if (!item) return;
  document.getElementById('riskScore').textContent = item.score;
  document.getElementById('riskLevel').textContent = item.level;
  document.getElementById('riskLevel').className = `risk-pill ${item.level.toLowerCase()}`;
  document.getElementById('riskFill').style.width = `${item.score}%`;
  document.getElementById('riskTitle').textContent = item.title;
  document.getElementById('riskExplanation').textContent = item.explanation;
  document.getElementById('riskAction').textContent = item.action;
  document.getElementById('signalList').innerHTML = item.signals.map(([name,value,status]) => `<div class="signal-row"><span>${name}</span><b>${value}</b><em class="${status === 'NORMAL' ? 'signal-ok' : 'signal-review'}">${status}</em></div>`).join('');
}
scenarioSelect?.addEventListener('change', event => renderScenario(event.target.value));
