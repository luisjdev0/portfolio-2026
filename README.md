# Portfolio 2026 — Jose Luis Ortiz Sánchez

Sitio personal / portfolio de Jose Luis Ortiz Sánchez, desarrollador fullstack con foco en backend.

En vivo en [portfolio.luisjdev.com](https://portfolio.luisjdev.com).

## Stack

Sitio 100% estático, sin frameworks ni build step:

- HTML5
- CSS3 (variables, grid/flexbox, tema claro y oscuro)
- JavaScript vanilla

## Estructura

```
.
├── index.html            # Contenido y estructura de todas las secciones
├── css/
│   └── style.css         # Estilos, temas y responsive
├── js/
│   └── main.js           # Selector de tema y eje de la gráfica de experiencia
└── assets/
    ├── favicon.svg
    ├── img/              # Logos de Sundry Apps y Cerebro
    ├── Jose_Luis_Ortiz_CV.pdf   # CV descargable desde el sitio
    └── cv-source.html           # Fuente HTML del CV (se convierte a PDF)
```

## Secciones

- **Portada** — presentación, CV y en qué trabajo ahora
- **Sobre mí** — resumen profesional y fortalezas
- **Experiencia** — barras por año (los trabajos simultáneos van en azul) y línea de tiempo
- **Tecnologías** — agrupadas por área
- **Proyectos** — Sundry Apps y Cerebro
- **Contacto** — email, LinkedIn y GitHub

## Tema

Por defecto sigue el del sistema. El selector guarda la elección (`claro`, `sistema` u `oscuro`) en `localStorage`. Los colores son variables al inicio de `css/style.css`. Al cambiar el CSS, el JS, el CV o el favicon, sube el número de `?v=` en `index.html` para evitar copias en caché.

## Desarrollo local

No requiere instalación de dependencias. Basta con servir la carpeta con cualquier servidor estático, por ejemplo:

```bash
python -m http.server 8000
```

y abrir `http://localhost:8000`.

## CV

El PDF en `assets/Jose_Luis_Ortiz_CV.pdf` se genera a partir de `assets/cv-source.html` usando impresión headless de Chromium/Edge:

```bash
msedge --headless --disable-gpu --no-pdf-header-footer --print-to-pdf-no-header \
  --print-to-pdf="assets/Jose_Luis_Ortiz_CV.pdf" "assets/cv-source.html"
```

## Licencia

Contenido y código de uso personal — © Jose Luis Ortiz Sánchez.
