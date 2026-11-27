const menuButton = document.getElementById('menuButton');
const navMenu = document.getElementById('navMenu');
const messageForm = document.getElementById('messageForm');
const messagesEl = document.getElementById('messages');
const clearDemo = document.getElementById('clearDemo');
const charCount = document.getElementById('charCount');
const messageInput = document.getElementById('guestMessage');
const formStatus = document.getElementById('formStatus');
const LOCAL_KEY = 'shuyang-dai-guestbook-v1';

menuButton.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
});

document.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => navMenu.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

if (messageForm) {
messageInput.addEventListener('input', () => {
  charCount.textContent = `${messageInput.value.length} / 500`;
});

function escapeHTML(value = '') {
  return value.replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
}

function renderMessages(messages) {
  messagesEl.innerHTML = '';
  if (!messages.length) {
    messagesEl.innerHTML = '<div class="empty-state">No messages yet. You can be the first ✨</div>';
    return;
  }
  messages.forEach(item => {
    const card = document.createElement('article');
    card.className = 'message';
    const date = new Date(item.created_at || item.date || Date.now());
    card.innerHTML = `
      <div class="message-head">
        <strong>${escapeHTML(item.name)}</strong>
        <span>${date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
      </div>
      ${item.role ? `<div class="message-role">${escapeHTML(item.role)}</div>` : ''}
      <p>${escapeHTML(item.message)}</p>`;
    messagesEl.appendChild(card);
  });
}

function getLocalMessages() {
  try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]'); }
  catch { return []; }
}
function saveLocalMessages(messages) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(messages.slice(0, 20)));
}

function hasSupabaseConfig() {
  const c = window.SHuyangSiteConfig || {};
  return Boolean(c.supabaseUrl && c.supabaseAnonKey);
}

async function supabaseRequest(path, options = {}) {
  const c = window.SHuyangSiteConfig;
  const response = await fetch(`${c.supabaseUrl}/rest/v1/${path}`, {
    ...options,
    headers: {
      'apikey': c.supabaseAnonKey,
      'Authorization': `Bearer ${c.supabaseAnonKey}`,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  if (!response.ok) throw new Error(`Guestbook backend error (${response.status})`);
  const body = await response.text(); return body ? JSON.parse(body) : null;
}

async function loadMessages() {
  if (hasSupabaseConfig()) {
    try {
      const data = await supabaseRequest('guestbook?select=id,name,role,message,created_at&order=created_at.desc&limit=20');
      renderMessages(data || []);
      clearDemo.style.display = 'none';
      return;
    } catch (error) {
      console.warn(error);
      formStatus.textContent = 'Shared guestbook is temporarily unavailable; demo mode is active.';
    }
  }
  renderMessages(getLocalMessages());
}

messageForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const name = document.getElementById('guestName').value.trim();
  const role = document.getElementById('guestRole').value.trim();
  const message = messageInput.value.trim();
  const allowDisplay = document.getElementById('allowDisplay').checked;
  if (!name || !message) return;

  formStatus.textContent = 'Posting…';
  const record = { name, role, message };

  try {
    if (allowDisplay && hasSupabaseConfig()) {
      await supabaseRequest('guestbook', {
        method: 'POST',
        headers: { 'Prefer': 'return=minimal' },
        body: JSON.stringify(record)
      });
    } else if (allowDisplay) {
      const current = getLocalMessages();
      current.unshift({ ...record, date: new Date().toISOString() });
      saveLocalMessages(current);
    }

    const subject = encodeURIComponent(`Website message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}${role ? `\nRole / Company: ${role}` : ''}`);
    formStatus.innerHTML = allowDisplay
      ? (hasSupabaseConfig() ? 'Message posted. ' : 'Saved in this browser only. ') + '<a href="mailto:jenniferdai1231@gmail.com?subject=' + subject + '&body=' + body + '">Send it to Jennifer by email too ↗</a>'
      : '<a href="mailto:jenniferdai1231@gmail.com?subject=' + subject + '&body=' + body + '">Open your email app to send this privately ↗</a>';

    messageForm.reset();
    charCount.textContent = '0 / 500';
    await loadMessages();
  } catch (error) {
    console.error(error);
    formStatus.textContent = 'Could not post right now. Please try the email link in the Contact section.';
  }
});

clearDemo.addEventListener('click', () => {
  localStorage.removeItem(LOCAL_KEY);
  loadMessages();
});

loadMessages();
}

const photoDialog=document.getElementById('photoDialog');
document.querySelectorAll('[data-photo]').forEach(btn=>btn.addEventListener('click',()=>{const img=document.getElementById('fullPhoto');img.src=btn.dataset.photo;img.alt=btn.querySelector('img').alt;photoDialog.showModal();}));
document.getElementById('closePhoto')?.addEventListener('click',()=>photoDialog.close());

function openLinkedCase() {
  const id = location.hash.slice(1);
  const target = id && document.getElementById(id);
  if (target) target.querySelectorAll('details').forEach(d => d.open = true);
}
openLinkedCase();
window.addEventListener('hashchange', openLinkedCase);
photoDialog?.addEventListener('click', e => { if (e.target === photoDialog) photoDialog.close(); });
