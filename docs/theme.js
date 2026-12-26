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
