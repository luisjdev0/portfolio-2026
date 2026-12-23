(() => {
  'use strict';

  const root = document.documentElement;

  // ---- Selector de tema: claro, sistema u oscuro ----
  const group = document.querySelector('.themes');
  const buttons = group.querySelectorAll('[data-set-theme]');

  // Si el visitante fija un tema, la barra del navegador lo sigue también
  const metas = [...document.querySelectorAll('meta[name="theme-color"]')];
  const [light, dark] = metas.map((m) => m.content);

  const paint = (theme) => {
    root.dataset.theme = theme;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setTheme === theme)));
    metas[0].content = theme === 'oscuro' ? dark : light;
    metas[1].content = theme === 'claro' ? light : dark;
  };

  buttons.forEach((b) => b.addEventListener('click', () => {
    paint(b.dataset.setTheme);
    try { localStorage.setItem('tema', b.dataset.setTheme); } catch { /* sin almacenamiento */ }
  }));

  paint(root.dataset.theme);
  group.hidden = false;

  // ---- Barras de experiencia: extiende el eje hasta el mes actual ----
  const now = new Date();
  const months = (now.getFullYear() - 2021) * 12 + now.getMonth() - 11;
  if (months > 50) {
    root.style.setProperty('--hoy', months);
    const years = document.getElementById('years');
    // Un año nuevo se rotula cuando ya tiene espacio en el eje
    for (let y = 2027, i = 61; i + 4 <= months; y += 1, i += 12) {
      const label = document.createElement('em');
      label.textContent = y;
      label.style.setProperty('--i', i);
      years.append(label);
    }
  }
})();
