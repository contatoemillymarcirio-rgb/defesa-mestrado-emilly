// Forward presentation keys from focused, sandboxed resources after their own controls run.
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.target.closest('input,textarea,select,[contenteditable="true"],[role="slider"]')) return;
  if (event.key === ' ' && event.target.closest('button,a,[role="button"]')) return;
  if (!['ArrowLeft','ArrowRight','PageUp','PageDown','Home','End','Escape',' '].includes(event.key)) return;
  if (window.parent !== window) window.parent.postMessage({type:'slide-key', key:event.key}, '*');
});
