// Light/dark switch. Follows the system until the visitor picks one.
{
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch {}
  if (saved === 'light' || saved === 'dark') root.dataset.mode = saved;
  addEventListener('click', (e) => {
    if (!e.target.closest('.theme')) return;
    // Light text on the page means the dark theme is showing.
    const dark = parseInt(getComputedStyle(document.body).color.match(/\d+/)[0]) > 128;
    root.dataset.mode = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.mode); } catch {}
  });
}

// Marks the section being read in a post's side list.
addEventListener('DOMContentLoaded', () => {
  const links = [...document.querySelectorAll('.toc a')];
  if (!links.length) return;
  const heads = links.map((a) => document.getElementById(a.hash.slice(1)));
  const mark = () => {
    const now = heads.findLastIndex((h) => h.getBoundingClientRect().top < 120);
    links.forEach((a, i) => (i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  addEventListener('scroll', mark, { passive: true });
  mark();
});
