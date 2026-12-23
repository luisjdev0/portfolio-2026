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
│   ├── i18n.js           # Traducciones al inglés y selector de idioma
│   └── main.js           # Selector de tema y eje de la gráfica de experiencia
└── assets/
    ├── favicon.svg
    ├── img/              # Logos de Sundry Apps y Cerebro
    ├── Jose_Luis_Ortiz_CV.pdf   # CV descargable desde el sitio
    ├── Jose_Luis_Ortiz_CV_EN.pdf # CV en inglés
    ├── cv-source.html           # Fuente del CV en español (se convierte a PDF)
    └── cv-source-en.html        # Fuente del CV en inglés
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

## Idiomas

El español está en `index.html` y el inglés en `js/i18n.js`, por clave (`data-i18n`). Al cambiar un texto hay que actualizar los dos, y también los dos CV.

Se usa el idioma del dispositivo; si no es español ni inglés, inglés. El selector guarda la elección en `localStorage`. Un enlace con `?lang=es` o `?lang=en` abre directamente en ese idioma.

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

Para el inglés, lo mismo con `Jose_Luis_Ortiz_CV_EN.pdf` y `cv-source-en.html`.

## Licencia

Contenido y código de uso personal — © Jose Luis Ortiz Sánchez.
