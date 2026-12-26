function normalizeTitle(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').trim();
}
document.querySelector('#tim').addEventListener('input', event => {
  const terms = normalizeTitle(event.target.value).split(/\s+/);
  const matches = terms.every(term => 'tap 01 1 gop y an danh'.includes(term));
  document.querySelector('#ketqua').hidden = !matches;
  document.querySelector('#empty').hidden = matches;
});
