const coverMovie = cover.querySelector('video');
const coverDrawing = cover.querySelector('img');
let useMovie = Boolean(coverMovie.canPlayType('video/webm; codecs="vp9"')) && !/AppleWebKit.*Version\/.*Safari/.test(navigator.userAgent);
function useAnimatedDrawing() {
  useMovie = false;
  cover.classList.remove('playing');
  coverDrawing.src = 'capa-escrita.webp';
}
coverMovie.addEventListener('error', useAnimatedDrawing);
coverMovie.addEventListener('playing', () => cover.classList.add('playing'));
function showCover(visible) {
  cover.hidden = !visible;
  if (!visible) {
    coverMovie.pause();
    return;
  }
  if (!useMovie) { useAnimatedDrawing(); return; }
  if (!coverMovie.hasAttribute('src')) coverMovie.src = 'capa-escrita.webm';
  coverMovie.play().catch(error => {
    if (error.name !== 'AbortError') useAnimatedDrawing();
  });
}
