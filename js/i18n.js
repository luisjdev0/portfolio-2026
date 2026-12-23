(() => {
  'use strict';

  // El español vive en index.html. Aquí van las traducciones al inglés, por clave:
  // data-i18n cambia el contenido y data-i18n-label, el aria-label (y el title si tiene).
  const en = {
    "skip": "Skip to content",
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.label": "Main",
    "brand": "Jose Luis Ortiz, home",
    "theme.label": "Theme",
    "theme.light": "Light theme",
    "theme.system": "System theme",
    "theme.dark": "Dark theme",
    "hero.title": "From idea<br><span>to production.</span>",
    "hero.intro": "I’m Jose Luis Ortiz, a fullstack developer focused on backend. I design the architecture, build the product and stand behind it once people are using it.",
    "hero.experience": "See experience",
    "hero.cv": "Download CV",
    "now.title": "Right now",
    "now.job": "<strong>Backend at Innovasoft</strong>Laravel and NestJS",
    "now.sundry": "<strong>Sundry Apps</strong>My Android app studio",
    "now.cerebro": "<strong>Cerebro</strong>Memory for AI",
    "about.title": "About me",
    "about.1": "I live in Bogotá, Colombia, and I’ve been designing, building and maintaining web and mobile platforms since 2021. I’ve worked for higher education institutions, for a barbershop chain in the United States and with clients across much of Latin America.",
    "about.2": "Backend is my home ground: the part that decides whether a system holds up or falls over. But I don’t stop there. When a project calls for it, I also take on the interface, the mobile app and the server it runs on, in a Scrum team or on my own.",
    "about.3": "In my own time I build my own products. That’s where I make every decision, from the name to the database, and where I try out most of what I later bring to work.",
    "str.arch": "Backend architecture",
    "str.arch.d": "REST APIs, data models, roles and permissions designed to last and to make sense to the next team.",
    "str.perf": "Performance",
    "str.perf.d": "Indexes and queries that fetch only what’s needed, pagination, caching and heavy work in the background.",
    "str.full": "The whole product",
    "str.full.d": "From the React or Flutter interface to deployment on Linux and support after launch.",
    "str.ai": "Applied AI",
    "str.ai.d": "Language models integrated into real products, with memory, tools and clear limits.",
    "exp.title": "Experience",
    "exp.lead": "Over four years across product teams, remote contracts and direct clients.",
    "exp.chart": "Bersoft, from December 2021 to November 2024. Then three jobs at once from November 2024: independent until February 2026, InnClod until December 2025 and Webtronick until April 2025. Innovasoft, from February 2026 to today.",
    "exp.solo": "Independent",
    "exp.multi": "At the same time",
    "exp.one": "Single job",
    "d.now": "Feb 2026 — present",
    "d.innclod": "Nov 2024 — Dec 2025",
    "d.webtronick": "Nov 2024 — Apr 2025",
    "d.bersoft": "Dec 2021 — Nov 2024",
    "d.edu": "In progress",
    "job.backend": "Backend Developer",
    "job.fullstack": "Fullstack Developer",
    "job.solo": "Independent Fullstack Developer",
    "job.innova.d": "I design APIs and business logic with Laravel and NestJS, and maintain production services as part of the engineering team. Part of the job is performance: queries and endpoints that respond faster.",
    "par.title": "Three remote jobs at the same time",
    "par.d": "They started the same month and ended at different times.",
    "job.solo.org": "Remote · Latin America and the Caribbean",
    "job.solo.d": "I built web and mobile apps from scratch and handled the full cycle: analysis, development, deployment and support. I worked directly with clients in Ecuador, Peru, Puerto Rico, the Dominican Republic, Chile and Argentina.",
    "job.innclod.org": "InnClod S.A.S · Remote",
    "job.innclod.d": "I developed and supported several active projects at once for different clients: REST APIs, MySQL query optimization and ongoing technical requests.",
    "job.web.org": "Webtronick · Remote, United States",
    "job.web.d": "I worked on the management platform for a US barbershop chain, with scheduling, payments and payroll modules. REST APIs and a React frontend, in a remote Scrum team.",
    "job.ber.d": "Three years building and maintaining platforms for higher education institutions: academic and administrative modules, roles and permissions, query optimization and deployment on Linux.",
    "edu": "Software Engineering degree",
    "proj.title": "My own projects",
    "proj.sundry.d": "My Android app studio. It publishes reading apps, games and tools on Google Play, in a catalog that keeps growing.",
    "proj.sundry.s": "Design, development, publishing and maintenance",
    "proj.sundry.a": "Visit sundry-apps.com →",
    "proj.cerebro.d": "Persistent memory, documents and workflows for AI agents. It works with different models, is self-hosted and open source.",
    "proj.cerebro.s": "Python, PostgreSQL with pgvector, Redis, React, Docker, MCP",
    "proj.cerebro.a": "View on GitHub →",
    "tech.title": "Technologies",
    "tech.mobile": "Mobile",
    "tech.data": "Data",
    "tech.infra": "Infrastructure",
    "tech.ai": "AI",
    "tech.ai.d": "OpenAI and Anthropic APIs, Claude Code, LLM integration",
    "contact.title": "Let’s talk about your next project",
    "contact.d": "Tell me what you want to build, or what you need to work better.",
    "contact.nav": "Profiles",
    "lang.label": "Language",
    "meta.title": "Jose Luis Ortiz · Fullstack Developer",
    "meta.description": "Jose Luis Ortiz, fullstack developer focused on backend. Laravel, NestJS, React and Flutter. Over four years taking web and mobile platforms from idea to production."
  };

  const CV = {
    es: 'assets/Jose_Luis_Ortiz_CV.pdf?v=2',
    en: 'assets/Jose_Luis_Ortiz_CV_EN.pdf?v=1',
  };

  const root = document.documentElement;
  const group = document.querySelector('.langs');
  const buttons = group.querySelectorAll('[data-set-lang]');
  const cv = document.getElementById('cv');
  const description = document.querySelector('meta[name="description"]');

  const texts = [...document.querySelectorAll('[data-i18n]')].map((el) => ({ el, key: el.dataset.i18n, es: el.innerHTML }));
  const labels = [...document.querySelectorAll('[data-i18n-label]')].map((el) => ({ el, key: el.dataset.i18nLabel, es: el.getAttribute('aria-label') }));
  const es = { title: document.title, description: description.content };

  const show = (lang) => {
    const pick = (item) => (lang === 'en' ? en[item.key] ?? item.es : item.es);
    texts.forEach((item) => { item.el.innerHTML = pick(item); });
    labels.forEach((item) => {
      item.el.setAttribute('aria-label', pick(item));
      if (item.el.title) item.el.title = pick(item);
    });
    document.title = lang === 'en' ? en['meta.title'] : es.title;
    description.content = lang === 'en' ? en['meta.description'] : es.description;
    cv.href = CV[lang];
    cv.download = CV[lang].split('/')[1].split('?')[0];
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
    root.lang = lang;
  };

  buttons.forEach((b) => b.addEventListener('click', () => {
    show(b.dataset.setLang);
    try { localStorage.setItem('idioma', b.dataset.setLang); } catch { /* sin almacenamiento */ }
    // Un ?lang= en la dirección ganaría al recargar: se quita al elegir a mano
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
  }));

  show(root.lang === 'en' ? 'en' : 'es');
  group.hidden = false;
  root.classList.remove('translating');
})();
