const stack = document.getElementById('stack');
let audioCtx = null;

function beep(volume = 0.2) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) audioCtx = new AudioContext();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 680;
    gain.gain.value = Math.min(Math.max(volume, 0.01), 0.5) * 0.15;

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.08);
  } catch (_) {}
}

function setPosition(pos) {
  stack.className = 'stack';
  const allowed = ['top-right', 'top-left', 'bottom-right', 'bottom-left'];
  stack.classList.add(`pos-${allowed.includes(pos) ? pos : 'top-right'}`);
}

function trimQueue(maxVisible) {
  const limit = Number(maxVisible) || 4;
  const items = Array.from(stack.children);
  if (items.length <= limit) return;

  const extra = items.length - limit;
  for (let i = 0; i < extra; i++) {
    items[i].remove();
  }
}

function pushToast(data) {
  setPosition(data.position);

  const el = document.createElement('div');
  el.className = 'toast';
  el.style.setProperty('--accent', data.accent || '#38bdf8');
  el.style.setProperty('--duration', `${data.duration || 4500}ms`);

  const head = document.createElement('div');
  head.className = 'toast-head';

  const title = document.createElement('span');
  title.className = 'toast-title';
  title.textContent = data.title || 'Info';

  const tag = document.createElement('span');
  tag.className = 'toast-tag';
  tag.textContent = data.type || 'info';

  head.append(title, tag);

  const msg = document.createElement('p');
  msg.className = 'toast-msg';
  msg.textContent = data.message || '';

  const bar = document.createElement('div');
  bar.className = 'toast-bar';

  el.append(head, msg, bar);
  stack.appendChild(el);
  trimQueue(data.maxVisible);

  requestAnimationFrame(() => el.classList.add('show'));

  if (data.sound) {
    beep(data.volume);
  }

  const ttl = Number(data.duration) || 4500;
  setTimeout(() => {
    el.classList.add('leaving');
    setTimeout(() => el.remove(), 220);
  }, ttl);
}

window.addEventListener('message', (event) => {
  const msg = event.data;
  if (!msg || msg.action !== 'notify') return;
  pushToast(msg.payload || {});
});
