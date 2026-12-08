const controls = document.querySelector('nav');
const standalone = document.querySelector('#standalone');
let hideTimer;
function presenting() { return document.body.classList.contains('presenting'); }
function nativeScreen() { return document.fullscreenElement || document.webkitFullscreenElement; }

function reveal() {
  clearTimeout(hideTimer);
  document.body.classList.remove('quiet');
  if (presenting()) hideTimer = setTimeout(() => document.body.classList.add('quiet'), 2300);
}
function mode(active) {
  document.body.classList.toggle('presenting', active);
  full.setAttribute('aria-pressed', String(active));
  full.textContent = active ? 'Sair da apresentação' : 'Apresentar em tela cheia';
  standalone.hidden = true;
  reveal();
}
async function toggleScreen() {
  const root = document.documentElement;
  if (presenting()) {
    mode(false);
    if (nativeScreen()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    return;
  }
  mode(true);
  full.blur();
  const request = root.requestFullscreen || root.webkitRequestFullscreen;
  try {
    if (request) await request.call(root);
  } catch { /* The slide still fills the available browser viewport. */ }
  if (window.self !== window.top && !nativeScreen()) {
    standalone.hidden = false;
    reveal();
  }
}
standalone.onclick = () => { standalone.href = location.href; };
standalone.href = location.href;
full.onclick = toggleScreen;
for (const event of ['fullscreenchange','webkitfullscreenchange']) {
  document.addEventListener(event, () => mode(Boolean(nativeScreen())));
}

function navigate(key) {
  switch (key) {
    case 'ArrowRight': case 'PageDown': case ' ': show(page + 1); break;
    case 'ArrowLeft': case 'PageUp': show(page - 1); break;
    case 'Home': show(1); break;
    case 'End': show(titles.length); break;
    case 'Escape': if (presenting()) toggleScreen(); else return false; break;
    default: return false;
  }
  return true;
}
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'Tab') reveal();
  if (event.target.closest('select,input,textarea,video') && event.key !== 'Escape') return;
  if (event.key === ' ' && event.target.closest('button,a')) return;
  if (navigate(event.key)) event.preventDefault();
});
window.addEventListener('message', event => {
  if (!presenting() || !resourceFrame || event.source !== resourceFrame.contentWindow) return;
  if (event.data?.type === 'slide-key') navigate(event.data.key);
});
document.addEventListener('pointermove', reveal, {passive:true});
document.addEventListener('pointerdown', event => {
  if (presenting() && event.clientY >= window.innerHeight - 55) reveal();
}, {passive:true});
controls.addEventListener('focusin', reveal);
stage.addEventListener('click', event => {
  if (!presenting() || event.target.closest('a,button,video,.resource,.concept-bubbles')) return;
  if (event.clientY < window.innerHeight - 55) show(page + 1);
});
