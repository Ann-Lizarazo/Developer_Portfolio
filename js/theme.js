// El tema se aplica antes de cargar los estilos para evitar destellos.
(function () {
  const root = document.documentElement;
  let theme = 'dark';
  try {
    const saved = localStorage.getItem('ana-portfolio-theme');
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch {
    // El tema sigue funcionando si el navegador bloquea el almacenamiento.
  }
  root.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('#theme-toggle');
    const favicon = document.querySelector('link[rel="icon"]');
    const logos = document.querySelectorAll('img[src="assets/icons/logo.svg"]');

    function updateTheme() {
      const dark = theme === 'dark';
      root.dataset.theme = theme;
      toggle.setAttribute('aria-label', dark ? 'Activar tema claro' : 'Activar tema oscuro');
      toggle.title = dark ? 'Tema claro' : 'Tema oscuro';
      favicon.href = dark ? 'assets/icons/logo-dark.svg' : 'assets/icons/logo.svg';
      logos.forEach(logo => {
        logo.src = dark ? 'assets/icons/logo-dark.svg' : 'assets/icons/logo.svg';
      });
      document.querySelector('meta[name="theme-color"]').content = dark ? '#080b19' : '#fafafd';
    }

    updateTheme();
    toggle.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      updateTheme();
      try {
        localStorage.setItem('ana-portfolio-theme', theme);
      } catch {
        // La elección se conserva durante esta visita.
      }
    });
  });
})();
