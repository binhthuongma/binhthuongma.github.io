const key = 'binh-thuong-ma.tap01.progress';
function scrollRange() {
  return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
}
window.addEventListener('load', () => {
  try {
    if (location.hash === '#doc-tiep') {
      window.scrollTo(0, Number(localStorage.getItem(key)) * scrollRange());
    }
    function saveProgress() {
      try { localStorage.setItem(key, String(window.scrollY / scrollRange())); } catch {}
    }
    window.addEventListener('scroll', saveProgress, {passive:true});
    window.addEventListener('pagehide', saveProgress);
  } catch {}
});
