/* Tema gelap/terang — dimuat di <head> agar tidak berkedip saat halaman dibuka */
(() => {
  const KEY = 'rzky-theme';
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}

  // Default ke dark mode untuk tampilan modern, tetap hormati pilihan user sebelumnya
  const initial = saved || 'dark';
  root.dataset.theme = initial;

  const updateMeta = (theme) => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#070a12' : '#4f46e5';
  };

  updateMeta(initial);

  document.addEventListener('DOMContentLoaded', () => {
    updateMeta(root.dataset.theme);
    document.querySelectorAll('.theme-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        root.dataset.theme = next;
        try { localStorage.setItem(KEY, next); } catch (e) {}
        updateMeta(next);
      });
    });
  });
})();
