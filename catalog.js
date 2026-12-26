async function showEpisodes() {
  const response = await fetch('episodes.json', {cache: 'no-cache'});
  if (!response.ok) return;
  const {episodes} = await response.json();
  episodes.sort((a,b) => b.number - a.number);
  function url(episode) {
    return episode.number === 1 ? 'tap-01.html' : 'tap-01.html?tap=' + encodeURIComponent(episode.number);
  }
  function card(episode) {
    const article = document.createElement('article');
    const link = document.createElement('a');
    link.href = url(episode);
    const cover = new Image();
    cover.src = episode.cover;
    cover.alt = '';
    const heading = document.createElement('h3');
    heading.textContent = 'Tập ' + episode.number + ' · ' + episode.title;
    link.append(cover, heading);
    article.append(link);
    return article;
  }
  const cards = document.querySelector('.cards');
  if (cards && episodes.length > 1) cards.replaceChildren(...episodes.slice(0,3).map(card));
  const search = document.querySelector('#tim');
  if (search) {
    const results = document.createElement('div');
    results.className = 'cards';
    document.querySelector('#ketqua').replaceWith(results);
    const normalize = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').trim();
    function filter() {
      const matches = episodes.filter(ep => normalize(search.value).split(/\s+/).every(term =>
        normalize('Tập ' + ep.number + ' ' + String(ep.number).padStart(2,'0') + ' ' + ep.title).includes(term)));
      results.replaceChildren(...matches.map(card));
      document.querySelector('#empty').hidden = matches.length > 0;
    }
    search.addEventListener('input',filter);
    filter();
  }
  const reader = document.querySelector('.reader');
  if (!reader) return;
  const number = Number(new URLSearchParams(location.search).get('tap') || 1);
  const index = episodes.findIndex(ep => Number(ep.number) === number);
  const episode = episodes[index];
  if (!episode) {
    reader.querySelector('h1').textContent = 'Chưa có tập này';
    reader.querySelectorAll('img').forEach(img => img.remove());
    return;
  }
  reader.querySelector('h1').textContent = episode.title;
  document.title = episode.title + ' · Bình Thường Mà!';
  const back = reader.querySelector('.btn');
  reader.querySelectorAll('img').forEach(img => img.remove());
  const images = episode.pages.map((src,i) => {
    const img = new Image();
    img.alt = episode.title + ', trang ' + (i+1);
    img.src = src;
    return img;
  });
  back.before(...images);
  for (const [other,label] of [[episodes[index+1],'← Tập trước'],[episodes[index-1],'Tập sau →']]) {
    if (!other) continue;
    const link = document.createElement('a');
    link.className = 'btn light';
    link.href = url(other);
    link.textContent = label;
    back.before(link);
  }
  await Promise.allSettled(images.map(img => img.decode()));
  const key = 'binh-thuong-ma.tap' + String(number).padStart(2,'0') + '.progress';
  const range = () => Math.max(1,document.documentElement.scrollHeight-innerHeight);
  try {
    if (location.hash === '#doc-tiep') scrollTo(0, Number(localStorage.getItem(key))*range());
    localStorage.setItem('btm.last',url(episode));
    addEventListener('scroll',() => {try {localStorage.setItem(key,String(scrollY/range()));} catch {}},{passive:true});
  } catch {}
}
try {
  const resume = document.querySelector('.hero .light');
  const last = localStorage.getItem('btm.last');
  if (resume && /^tap-01\.html(?:\?tap=\d+)?$/.test(last)) resume.href = last + '#doc-tiep';
} catch {}
showEpisodes().catch(console.error);
