
(() => {
  'use strict';

  const SHOW_PLACEHOLDERS = true;
  const STORAGE_KEY = 'portfolio-lang';
  const THEME_KEY = 'portfolio-theme';

  /* ---------------------------------------------------------
     Language (EN / FR)
     --------------------------------------------------------- */
  const UI = {
    en: {
      docTitle: 'Mohamed Anis LAOUAR — Data & Analytics Engineer',
      metaDesc: 'Portfolio of Mohamed Anis LAOUAR, a data and analytics engineer in Algiers. Streaming and batch pipelines with Kafka, NiFi, Airflow, dbt and ClickHouse.',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      themeToDark: 'Switch to dark theme',
      themeToLight: 'Switch to light theme',
      chipOne: '{n} photo or video',
      chipMany: '{n} photos & videos',
      more: '+{n} more',
      viewDetails: 'View project details',
      cardAria: '{i} of {n}: {title}',
      showProject: 'Show project {i}: {title}',
      galleryRegion: '{title}: photos and videos',
      galleryPrev: 'Previous image or video',
      galleryNext: 'Next image or video',
      galleryDots: 'Choose an image or video',
      galleryItem: 'Show item {i} of {n}',
      arch: 'Architecture',
      archAria: 'Architecture: {flow}',
      flowThen: 'then',
      videoOf: 'Video of {title}',
      placeholderHint: 'Placeholder: add your file in js/main.js',
      fullscreen: 'Fullscreen'
    },
    fr: {
      docTitle: 'LAOUAR Mohamed Anis — Ingénieur Data & Analytics',
      metaDesc: "Portfolio de LAOUAR Mohamed Anis, ingénieur Data & Analytics à Alger. Pipelines de streaming et de traitement batch avec Kafka, NiFi, Airflow, dbt et ClickHouse.",
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
      themeToDark: 'Passer au thème sombre',
      themeToLight: 'Passer au thème clair',
      chipOne: '{n} photo ou vidéo',
      chipMany: '{n} photos & vidéos',
      more: '+{n} de plus',
      viewDetails: 'Voir les détails du projet',
      cardAria: '{i} sur {n} : {title}',
      showProject: 'Afficher le projet {i} : {title}',
      galleryRegion: '{title} : photos et vidéos',
      galleryPrev: 'Image ou vidéo précédente',
      galleryNext: 'Image ou vidéo suivante',
      galleryDots: 'Choisir une image ou une vidéo',
      galleryItem: 'Afficher l’élément {i} sur {n}',
      arch: 'Architecture',
      archAria: 'Architecture : {flow}',
      flowThen: 'puis',
      videoOf: 'Vidéo de {title}',
      placeholderHint: 'Emplacement vide : ajoutez votre fichier dans js/main.js',
      fullscreen: 'Plein écran'
    }
  };

  let storedLang = null;
  try { storedLang = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  let lang = storedLang === 'en' ? 'en' : 'fr';

  const t = (key, vars) => {
    let str = (UI[lang] && UI[lang][key]) ?? UI.en[key] ?? key;
    if (vars) str = str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : ''));
    return str;
  };

  const T = (value) => {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[lang] ?? value.en ?? '';
  };

  /* flow.type: 'in' (cyan) | 'mid' (indigo) | 'out' (emerald) */
  const PROJECTS = [
    {
      id: 'djezzy-big-data-ml',
      accent: 'indigo',
      featured: true,
      category: {
        en: 'Big Data & Machine Learning Engineering',
        fr: 'Big Data & Ingénierie du Machine Learning'
      },
      title: {
        en: 'Big Data Platform at a Telecom Company (Djezzy): POS Analytics & ML',
        fr: 'Plateforme Big Data chez un opérateur télécom (Djezzy) : analyse des points de vente & Machine Learning'
      },
      context: {
        en: "Master's final-year project at Djezzy",
        fr: "Projet de fin d'études de Master chez Djezzy"
      },
      objective: {
        en: 'Analyze and predict the behavior of points of sale with big data and machine learning, to optimize performance and distribution networks.',
        fr: "Analyser et prédire le comportement des points de vente grâce au Big Data et au Machine Learning, afin d'optimiser les performances et les réseaux de distribution."
      },
      stack: ['Apache NiFi', 'Apache Kafka', 'ClickHouse', 'Apache Airflow', 'Python', 'Docker', 'XGBoost', 'K-Means'],
      flow: [
        { label: { en: 'Multi-Source Data Ingestion', fr: 'Ingestion multi-sources' }, type: 'in' },
        { label: { en: 'Event Streaming Layer', fr: "Couche de streaming d'événements" }, type: 'in' },
        { label: { en: 'Analytical Storage', fr: 'Stockage analytique' }, type: 'mid' },
        { label: { en: 'ML Analytics & Scoring', fr: 'Analyse ML & scoring' }, type: 'out' }
      ],
      bar: {
        en: 'Orchestrated end to end by Apache Airflow, containerized with Docker',
        fr: 'Orchestré de bout en bout par Apache Airflow, conteneurisé avec Docker'
      },
      highlights: [
        {
          en: 'Architected and deployed a fully containerized Big Data platform covering the entire lifecycle from multi-frequency ingestion to predictive analytics.',
          fr: "Conçu et déployé une plateforme Big Data entièrement conteneurisée couvrant tout le cycle de vie, de l'ingestion multi-fréquence à l'analyse prédictive."
        },
        {
          en: 'Engineered a hybrid processing architecture: a Hot Path (NiFi + Kafka) for low-latency streaming alerts and a Cold Path for high-performance OLAP analytics in ClickHouse.',
          fr: "Mis en place une architecture de traitement hybride : un flux temps réel (Hot Path : NiFi + Kafka) pour les alertes en streaming à faible latence et un flux différé (Cold Path) pour l'analyse OLAP haute performance dans ClickHouse."
        },
        {
          en: 'Designed a Medallion Architecture using dbt and Kimball Star Schema modeling with SCD to preserve historical business trends.',
          fr: "Conçu une architecture Medallion reposant sur dbt et une modélisation en étoile de Kimball avec SCD afin de préserver les tendances historiques."
        },
        {
          en: 'Automated pipeline orchestration using Apache Airflow, incorporating retry policies, backpressure handling, SLA tracking, and real-time failure alerts.',
          fr: "Automatisé l'orchestration des pipelines avec Apache Airflow : politiques de reprise, gestion du backpressure, suivi des SLA et alertes en temps réel en cas d'échec."
        },
        {
          en: 'Built an In-Warehouse Feature Store directly in ClickHouse to drive rapid feature engineering for Machine Learning workloads.',
          fr: "Construit un Feature Store directement dans ClickHouse pour accélérer la création de variables destinées aux modèles de Machine Learning."
        },
        {
          en: 'Deployed Machine Learning solutions to solve key business challenges: behavioral segmentation, proactive POS dormancy prediction, and transaction volume forecasting with automated concept drift detection.',
          fr: "Déployé des solutions Machine Learning répondant à des enjeux métier clés : segmentation comportementale, prédiction proactive de l'inactivité des points de vente et prévision du volume des transactions, avec détection automatique de dérive conceptuelle."
        },
        {
          en: 'Surfaced actionable business intelligence through interactive Apache Superset dashboards, enabling spatial risk analysis and 7-day forward-looking forecasting.',
          fr: "Créé des tableaux de bord interactifs Apache Superset pour rendre les données métier exploitables, avec analyse spatiale des risques et prévisions à 7 jours."
        }
      ],
      metrics: [
        { value: { en: 'Full lifecycle', fr: 'Cycle complet' }, label: { en: 'ingestion to insights', fr: "de l'ingestion à la décision" } },
        { value: '3', label: { en: 'machine learning use cases', fr: "cas d'usage en machine learning" } },
        { value: { en: 'Batch + stream', fr: 'Batch + streaming' }, label: { en: 'ingestion modes', fr: "modes d'ingestion" } }
      ],
      links: [],
      featuredVideo: 'assets/djezzy_case_study.mp4',
      videoBadge: { en: 'Case study · 72s', fr: 'Étude de cas · 72 s' },
      featuredVideoCaption: {
        en: 'Djezzy case study — 72s overview',
        fr: 'Étude de cas Djezzy — présentation en 72 s'
      },
      gallery: [
        { type: 'image', src: 'assets/p1_global_arch.png', alt: { en: 'Global architecture', fr: 'Architecture globale' }, caption: { en: 'Global architecture', fr: 'Architecture globale' } },
        { type: 'image', src: 'assets/p1_medallion.png', alt: { en: 'Medallion architecture', fr: 'Architecture Medallion' }, caption: { en: 'Medallion architecture', fr: 'Architecture Medallion' } }
      ]
    },
    {
      id: 'data-warehouse-bi',
      accent: 'cyan',
      category: {
        en: 'Data Warehousing & Business Intelligence',
        fr: 'Entreposage de données & Business Intelligence'
      },
      title: {
        en: 'Data Warehouse & Business Intelligence',
        fr: 'Entrepôt de données & Business Intelligence'
      },
      context: { en: 'Personal project', fr: 'Projet personnel' },
      objective: {
        en: 'Design a data warehouse and interactive dashboards to analyze company performance.',
        fr: "Concevoir un entrepôt de données et des tableaux de bord interactifs pour analyser la performance de l'entreprise."
      },
      stack: [
        { en: 'Data warehouse', fr: 'Entrepôt de données' },
        { en: 'Dimensional modeling', fr: 'Modélisation dimensionnelle' },
        'ETL',
        { en: 'Interactive dashboards', fr: 'Tableaux de bord interactifs' }
      ],
      flow: [
        { label: { en: 'Source data', fr: 'Données sources' }, type: 'in' },
        { label: { en: 'ETL processes', fr: 'Processus ETL' }, type: 'in' },
        { label: { en: 'Dimensional warehouse', fr: 'Entrepôt dimensionnel' }, type: 'mid' },
        { label: { en: 'Interactive dashboards', fr: 'Tableaux de bord interactifs' }, type: 'out' }
      ],
      bar: {
        en: 'From operational data to company performance insights',
        fr: "Des données opérationnelles aux indicateurs de performance de l'entreprise"
      },
      highlights: [
        {
          en: 'Designed a data warehouse based on dimensional modeling.',
          fr: 'Conçu un entrepôt de données reposant sur la modélisation dimensionnelle.'
        },
        {
          en: 'Implemented ETL processes to load and prepare the data.',
          fr: 'Mis en œuvre des processus ETL pour charger et préparer les données.'
        },
        {
          en: 'Developed interactive dashboards to analyze company performance.',
          fr: "Développé des tableaux de bord interactifs pour analyser la performance de l'entreprise."
        }
      ],
      metrics: [
        { value: { en: 'Dimensional', fr: 'Dimensionnel' }, label: { en: 'data model', fr: 'modèle de données' } },
        { value: 'ETL', label: { en: 'loading processes', fr: 'processus de chargement' } },
        { value: { en: 'Interactive', fr: 'Interactifs' }, label: { en: 'dashboards', fr: 'tableaux de bord' } }
      ],
      links: [{ label: { en: 'View on GitHub', fr: 'Voir sur GitHub' }, href: 'https://github.com/medanis7/BI-Project.git' }],
      gallery: [
        { type: 'image', src: 'assets/p2_dashboard1.png', alt: { en: 'Business intelligence dashboard 1', fr: 'Tableau de bord décisionnel 1' }, caption: { en: 'Dashboard 1', fr: 'Tableau de bord 1' } },
        { type: 'image', src: 'assets/p2_dashboard2.png', alt: { en: 'Business intelligence dashboard 2', fr: 'Tableau de bord décisionnel 2' }, caption: { en: 'Dashboard 2', fr: 'Tableau de bord 2' } }
      ]
    },
    {
      id: 'skin-safe',
      accent: 'emerald',
      category: {
        en: 'Deep Learning & Mobile Development',
        fr: 'Deep Learning & Développement mobile'
      },
      title: {
        en: 'Skin Safe: skin cancer detection with deep learning',
        fr: 'Skin Safe : détection du cancer de la peau par apprentissage profond'
      },
      context: { en: "Bachelor's final-year project", fr: "Projet de fin d'études de Licence" },
      objective: {
        en: 'A mobile app that detects skin cancer from images using a convolutional neural network.',
        fr: 'Une application mobile qui détecte le cancer de la peau à partir d’images grâce à un réseau de neurones convolutif.'
      },
      stack: ['Python', 'CNN (Deep Learning)', 'Flutter', 'Firebase'],
      flow: [
        { label: { en: 'Skin images', fr: 'Images cutanées' }, type: 'in' },
        { label: { en: 'Preprocessing', fr: 'Prétraitement' }, type: 'in' },
        { label: { en: 'CNN model (Python)', fr: 'Modèle CNN (Python)' }, type: 'mid' },
        { label: { en: 'Flutter app', fr: 'Application Flutter' }, type: 'out' }
      ],
      bar: {
        en: 'User authentication and data storage on Firebase',
        fr: 'Authentification utilisateur et stockage des données sur Firebase'
      },
      highlights: [
        {
          en: 'Designed and developed a mobile application that integrates an image classification model for skin cancer detection.',
          fr: "Conçu et développé une application mobile intégrant un modèle de classification d'images pour la détection du cancer de la peau."
        },
        {
          en: 'Preprocessed the images, then trained and evaluated the convolutional neural network in Python.',
          fr: 'Prétraité les images, puis entraîné et évalué le réseau de neurones convolutif en Python.'
        },
        {
          en: 'Integrated the model into a Flutter application with user authentication and data storage on Firebase.',
          fr: "Intégré le modèle dans une application Flutter avec authentification utilisateur et stockage des données sur Firebase."
        }
      ],
      metrics: [
        { value: 'CNN', label: { en: 'image classification', fr: "classification d'images" } },
        { value: 'Flutter', label: { en: 'mobile app', fr: 'application mobile' } },
        { value: 'Firebase', label: { en: 'auth and storage', fr: 'authentification et stockage' } }
      ],
      links: [{ label: { en: 'View on Kaggle', fr: 'Voir sur Kaggle' }, href: 'https://www.kaggle.com/code/anismd7/notebook5f697ff691' }],
      gallery: [
        {
          type: 'video',
          src: 'assets/p3_skin_safe.mp4',
          poster: 'assets/p3_skin_safe_poster.jpg',
          caption: { en: 'Teaser', fr: 'Aperçu' }
        }
      ]
    }
  ];

  /* ---------------------------------------------------------
     Helpers
     --------------------------------------------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const smooth = () => (reduceMotion.matches ? 'auto' : 'smooth');
  const icon = (id, size = 18) =>
    `<svg class="icon" width="${size}" height="${size}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  const galleryOf = (p) => (p.gallery || []).filter((g) => SHOW_PLACEHOLDERS || g.type !== 'placeholder');

  /* ---------------------------------------------------------
     Static text / attributes
     --------------------------------------------------------- */
  let updateNavLabel = () => {};

  const currentTheme = () =>
    document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';

  function syncThemeToggle() {
    const theme = currentTheme();
    const btn = $('#theme-toggle');
    if (btn) {
      const label = theme === 'dark' ? t('themeToLight') : t('themeToDark');
      btn.setAttribute('aria-label', label);
      btn.title = label;
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
    }
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0c1117' : '#e4e9ef');
  }

  function applyTheme(theme) {
    const next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
    syncThemeToggle();
  }

  function initTheme() {
    syncThemeToggle();
    const btn = $('#theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });
  }

  function applyStatic() {
    $$('[data-en][data-fr]').forEach((el) => { el.textContent = el.dataset[lang]; });
    $$('[data-en-aria][data-fr-aria]').forEach((el) => {
      el.setAttribute('aria-label', lang === 'fr' ? el.dataset.frAria : el.dataset.enAria);
    });
    $$('[data-en-alt][data-fr-alt]').forEach((el) => {
      el.setAttribute('alt', lang === 'fr' ? el.dataset.frAlt : el.dataset.enAlt);
    });
    document.documentElement.lang = lang;
    document.title = t('docTitle');
    const meta = $('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('metaDesc'));
    $$('.lang-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.setLang === lang));
    });
    updateNavLabel();
    syncThemeToggle();
  }

  /* ---------------------------------------------------------
     Media pieces
     --------------------------------------------------------- */
  function diagramEl(p) {
    const el = document.createElement('div');
    el.className = 'media';
    const labels = p.flow.map((n) => T(n.label));
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', t('archAria', { flow: labels.join(', ' + t('flowThen') + ' ') }));
    const nodes = p.flow
      .map((n, i) =>
        `${i ? `<span class="flow__sep" aria-hidden="true">${icon('chevron-right', 16)}</span>` : ''}<span class="node node--${n.type}">${T(n.label)}</span>`)
      .join('');
    el.innerHTML = `<div class="media__inner"><div class="flow">${nodes}</div>${p.bar ? `<p class="flow__bar">${T(p.bar)}</p>` : ''}</div>`;
    return el;
  }

  function imageEl(item, fallbackAlt) {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = T(item.alt) || fallbackAlt || '';
    img.loading = 'lazy';
    img.draggable = false;
    return img;
  }

  function videoEl(item, fallbackLabel) {
    const v = document.createElement('video');
    v.src = item.src;
    if (item.poster) v.poster = item.poster;
    v.controls = true;
    v.playsInline = true;
    v.preload = 'metadata';
    v.setAttribute('playsinline', '');
    if (item.autoplay) {
      v.autoplay = true;
      v.muted = true;
      v.loop = true;
      v.dataset.autoplay = 'true';
      v.setAttribute('autoplay', '');
      v.setAttribute('muted', '');
      v.setAttribute('loop', '');
    }
    v.setAttribute('aria-label', T(item.alt) || T(item.caption) || fallbackLabel);
    return v;
  }

  function cardVideoEl(src, label) {
    const v = document.createElement('video');
    v.className = 'card__video';
    v.src = src;
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.autoplay = true;
    v.preload = 'metadata';
    v.tabIndex = -1;
    v.setAttribute('muted', '');
    v.setAttribute('loop', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('autoplay', '');
    v.setAttribute('aria-hidden', 'true');
    v.title = label;
    return v;
  }

  function enterFullscreen(video) {
    if (!video) return;
    if (document.fullscreenElement === video) {
      if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
      return;
    }
    const request = video.requestFullscreen || video.webkitRequestFullscreen;
    if (request) {
      try {
        const result = request.call(video);
        if (result && result.catch) {
          result.catch(() => {
            if (typeof video.webkitEnterFullscreen === 'function') {
              try { video.webkitEnterFullscreen(); } catch (e) { /* ignore */ }
            }
          });
        }
      } catch (e) {
        if (typeof video.webkitEnterFullscreen === 'function') {
          try { video.webkitEnterFullscreen(); } catch (err) { /* ignore */ }
        }
      }
    } else if (typeof video.webkitEnterFullscreen === 'function') {
      try { video.webkitEnterFullscreen(); } catch (e) { /* ignore */ }
    }
    const play = video.play();
    if (play && play.catch) play.catch(() => {});
  }

  function makeExpandButton(className) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = className;
    btn.setAttribute('aria-label', t('fullscreen'));
    btn.innerHTML = `${icon('maximize', 15)}<span>${t('fullscreen')}</span>`;
    return btn;
  }

  function placeholderEl(item) {
    const el = document.createElement('div');
    el.className = 'slide-ph';
    el.innerHTML = `${icon('image', 40)}<p class="slide-ph__title">${T(item.caption) || 'Image or video'}</p><p class="slide-ph__hint">${t('placeholderHint')}</p>`;
    return el;
  }

  /* Card media: featured video, your cover image, or the generated diagram */
  function buildCardMedia(p) {
    if (p.featuredVideo) {
      const wrap = document.createElement('div');
      wrap.className = 'media media--file media--video';
      const inner = document.createElement('div');
      inner.className = 'media__inner';
      inner.append(cardVideoEl(p.featuredVideo, T(p.featuredVideoCaption)));
      const shade = document.createElement('span');
      shade.className = 'media__shade';
      shade.setAttribute('aria-hidden', 'true');
      const badge = document.createElement('span');
      badge.className = 'video-badge';
      badge.innerHTML = `${icon('play', 12)} ${T(p.videoBadge)}`;
      wrap.append(inner, shade, badge);
      return wrap;
    }
    if (p.cover) {
      const wrap = document.createElement('div');
      wrap.className = 'media media--file';
      const inner = document.createElement('div');
      inner.className = 'media__inner';
      inner.style.height = '100%';
      inner.append(imageEl(p.cover, T(p.title)));
      wrap.append(inner);
      return wrap;
    }
    return diagramEl(p);
  }

  /* ---------------------------------------------------------
     Carousel of projects
     --------------------------------------------------------- */
  const root = $('#carousel');
  const track = $('.carousel__track', root);
  const dotsWrap = $('.carousel__dots', root);
  const prevBtns = $$('[data-dir="-1"]');
  const nextBtns = $$('[data-dir="1"]');
  let cards = [];
  let cardVideoObserver = null;

  const badgesHTML = (stack, limit = Infinity) => {
    const shown = stack.slice(0, limit);
    const extra = stack.length - shown.length;
    return shown.map((tag) => `<li class="badge">${T(tag)}</li>`).join('')
      + (extra > 0 ? `<li class="badge">${t('more', { n: extra })}</li>` : '');
  };
  const factsHTML = (metrics) =>
    metrics.map((m) => `<div><dt>${T(m.label)}</dt><dd>${T(m.value)}</dd></div>`).join('');

  function buildCards() {
    track.replaceChildren();
    dotsWrap.replaceChildren();
    cards = [];

    PROJECTS.forEach((p, i) => {
      const card = document.createElement('article');
      card.className = 'card' + (p.featured ? ' card--featured' : '');
      card.dataset.accent = p.accent;
      card.setAttribute('role', 'group');
      card.setAttribute('aria-roledescription', 'slide');
      card.setAttribute('aria-label', t('cardAria', { i: i + 1, n: PROJECTS.length, title: T(p.title) }));

      const media = document.createElement('div');
      media.className = 'card__media';
      media.append(buildCardMedia(p));

      const extras = galleryOf(p).length + (p.featuredVideo ? 1 : 0);
      if (extras) {
        const chip = document.createElement('span');
        chip.className = 'media-chip';
        chip.innerHTML = `${icon('image', 15)} ${t(extras === 1 ? 'chipOne' : 'chipMany', { n: extras })}`;
        media.append(chip);
      }
      if (p.featuredVideo) {
        const expand = makeExpandButton('card__expand');
        expand.addEventListener('click', (e) => {
          e.stopPropagation();
          openProject(i, card, true);
        });
        media.append(expand);
      }
      media.addEventListener('click', () => openProject(i, card));

      const body = document.createElement('div');
      body.className = 'card__body';
      body.innerHTML = `
        <p class="category">${T(p.category)}</p>
        <h3 class="card__title">${T(p.title)}</h3>
        <p class="card__objective">${T(p.objective)}</p>
        <ul class="badges" aria-label="${lang === 'fr' ? 'Stack technique' : 'Technology stack'}">${badgesHTML(p.stack, 5)}</ul>
        <dl class="facts">${factsHTML(p.metrics)}</dl>
        <div class="card__cta"><button class="btn btn--primary" type="button">${t('viewDetails')}</button></div>`;
      $('button', body).addEventListener('click', () => openProject(i, card));

      card.append(media, body);
      track.append(card);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot';
      dot.setAttribute('aria-label', t('showProject', { i: i + 1, title: T(p.title) }));
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.append(dot);
    });
    cards = $$('.card', track);
  }

  function setupCardVideoObserver() {
    if (cardVideoObserver) {
      cardVideoObserver.disconnect();
      cardVideoObserver = null;
    }
    const vids = $$('.card__video', track);
    if (!vids.length) return;

    if (reduceMotion.matches) {
      vids.forEach((v) => {
        v.autoplay = false;
        v.removeAttribute('autoplay');
        v.controls = true;
        v.setAttribute('aria-hidden', 'false');
      });
      return;
    }

    cardVideoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const v = entry.target;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
          if (!dlg.open) {
            const play = v.play();
            if (play && play.catch) play.catch(() => {});
          }
        } else {
          v.pause();
        }
      });
    }, { threshold: [0, 0.25, 0.55, 0.8] });
    vids.forEach((v) => cardVideoObserver.observe(v));
  }

  function pauseCardVideos() {
    $$('.card__video', track).forEach((v) => v.pause());
  }

  function resumeVisibleCardVideos() {
    if (reduceMotion.matches) return;
    $$('.card__video', track).forEach((v) => {
      const r = v.getBoundingClientRect();
      const visibleW = Math.max(0, Math.min(r.right, window.innerWidth) - Math.max(r.left, 0));
      const visibleH = Math.max(0, Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0));
      const ratio = r.width && r.height ? (visibleW * visibleH) / (r.width * r.height) : 0;
      if (ratio >= 0.55) {
        const play = v.play();
        if (play && play.catch) play.catch(() => {});
      }
    });
  }

  const padLeft = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;
  const cardLeft = (i) => cards[i].offsetLeft - padLeft();

  function currentIndex() {
    if (!cards.length) return 0;
    const max = track.scrollWidth - track.clientWidth;
    if (track.scrollLeft >= max - 4) return cards.length - 1;
    let best = 0, bestDist = Infinity;
    cards.forEach((_, i) => {
      const d = Math.abs(cardLeft(i) - track.scrollLeft);
      if (d < bestDist) { best = i; bestDist = d; }
    });
    return best;
  }

  // Remembers the project we're heading to so a quick Prev tap right after
  // Next still goes back one project even while the smooth scroll is running.
  let activeIndex = 0;
  let programmatic = false;
  let settleTimer = 0;

  function settleScroll() {
    programmatic = false;
    if (cards.length) activeIndex = currentIndex();
    syncControls();
  }

  function goTo(i) {
    if (!cards.length) return;
    const idx = Math.max(0, Math.min(cards.length - 1, i));
    activeIndex = idx;
    programmatic = false;
    clearTimeout(settleTimer);

    // Always jump instantly with snapping paused, then restore snapping.
    // This works identically on every device and can never be pulled back
    // to the card we just left (e.g. Previous from the last project).
    track.classList.add('is-snap-off');
    track.scrollLeft = cardLeft(idx);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      track.classList.remove('is-snap-off');
      settleScroll();
    }));
  }

  function syncControls() {
    const idx = currentIndex();
    $$('.dot', dotsWrap).forEach((d, i) => d.setAttribute('aria-current', String(i === idx)));
    // Arrows wrap around, so they always stay usable.
    prevBtns.forEach((btn) => { btn.disabled = false; });
    nextBtns.forEach((btn) => { btn.disabled = false; });
  }

  function stepCarousel(dir) {
    if (!cards.length) return;
    const n = cards.length;
    // activeIndex is always kept up to date, so Previous/Next never depend
    // on a mid-scroll position.
    const base = Math.max(0, Math.min(n - 1, activeIndex));
    goTo(((base + dir) % n + n) % n);
  }

  function renderProjects() {
    const idx = cards.length ? currentIndex() : activeIndex;
    buildCards();
    setupCardVideoObserver();
    activeIndex = Math.max(0, Math.min(cards.length - 1, idx));
    programmatic = false;
    syncControls();
    if (idx) requestAnimationFrame(() => goTo(idx, 'auto'));
  }

  let nudgedOnce = false;

  function cancelCarouselNudge() {
    track.classList.remove('is-nudging');
  }

  function stopCarouselHint() {
    nextBtns.forEach((btn) => btn.classList.remove('is-hinting'));
  }

  const touchLike = window.matchMedia('(hover: none), (pointer: coarse)');

  function playCarouselNudge() {
    if (nudgedOnce || reduceMotion.matches) return;
    if (track.scrollWidth <= track.clientWidth + 4) return;
    nudgedOnce = true;
    nextBtns.forEach((btn) => btn.classList.add('is-hinting'));
    // On touch screens keep the arrow hint only: translating the whole
    // scroller made the first swipe feel stuck.
    if (touchLike.matches) return;
    cancelCarouselNudge();
    void track.offsetWidth;
    track.classList.add('is-nudging');
  }

  function initCarousel() {
    renderProjects();
    let ticking = false;
    track.addEventListener('scroll', () => {
      stopCarouselHint();
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        if (!programmatic) activeIndex = currentIndex();
        syncControls();
        ticking = false;
      });
    }, { passive: true });
    window.addEventListener('resize', syncControls);

    track.addEventListener('animationend', (e) => {
      if (e.animationName === 'carousel-nudge') cancelCarouselNudge();
    });
    track.addEventListener('scrollend', () => {
      if (programmatic) settleScroll();
    });
    track.addEventListener('pointerdown', () => {
      programmatic = false;
      cancelCarouselNudge();
      stopCarouselHint();
    }, { passive: true });
    track.addEventListener('touchstart', () => { programmatic = false; }, { passive: true });
    track.addEventListener('wheel', cancelCarouselNudge, { passive: true });

    const nudgeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        playCarouselNudge();
        nudgeObserver.disconnect();
      });
    }, { threshold: 0.15 });
    nudgeObserver.observe(track);

    // Bind both click and touch pointerup (deduplicated) so a tap always
    // registers, even if the browser delays or swallows the synthetic click.
    const bindStep = (btn, dir) => {
      let pointerHandledAt = -1000;
      const fire = (e) => {
        if (e.type === 'pointerdown') {
          // Desktop mouse: act on press so the button works even if the
          // click event is cancelled by anything.
          if (e.pointerType !== 'mouse' || e.button !== 0) return;
          pointerHandledAt = performance.now();
        } else if (e.type === 'pointerup') {
          if (e.pointerType === 'mouse') return;
          pointerHandledAt = performance.now();
        } else if (performance.now() - pointerHandledAt < 800) {
          // Ignore the synthetic click that follows a handled pointer event.
          pointerHandledAt = -1000;
          return;
        }
        if (e.cancelable) e.preventDefault();
        e.stopPropagation();
        stopCarouselHint();
        stepCarousel(dir);
      };
      btn.addEventListener('pointerdown', fire);
      btn.addEventListener('pointerup', fire);
      btn.addEventListener('click', fire);
    };
    prevBtns.forEach((btn) => bindStep(btn, -1));
    nextBtns.forEach((btn) => bindStep(btn, 1));

    track.addEventListener('keydown', (e) => {
      if (e.target !== track) return;
      cancelCarouselNudge();
      stopCarouselHint();
      if (e.key === 'ArrowRight') { e.preventDefault(); stepCarousel(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepCarousel(-1); }
    });

    // Mouse drag (touch and trackpads already scroll natively)
    let down = false, startX = 0, startScroll = 0, moved = 0;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if (e.target.closest('button, video, a')) return;
      down = true; moved = 0; startX = e.clientX; startScroll = track.scrollLeft;
      track.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      track.scrollLeft = startScroll - dx;
    });
    const endDrag = () => {
      if (!down) return;
      down = false;
      track.classList.remove('is-dragging');
      if (moved > 4) goTo(currentIndex());
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    track.addEventListener('click', (e) => {
      if (moved > 4) { e.preventDefault(); e.stopPropagation(); moved = 0; }
    }, true);
    track.addEventListener('dragstart', (e) => e.preventDefault());

    syncControls();
  }

  /* ---------------------------------------------------------
     Gallery inside the dialog (swipe through images and videos)
     --------------------------------------------------------- */
  function buildGallery(p) {
    const slides = [];
    if (p.featuredVideo) {
      slides.push({
        type: 'video',
        src: p.featuredVideo,
        caption: p.featuredVideoCaption,
        alt: p.featuredVideoCaption,
        autoplay: true
      });
    }
    if (p.cover) slides.push({ type: 'image', src: p.cover.src, alt: p.cover.alt, caption: p.cover.caption });
    slides.push(...galleryOf(p));
    slides.push({ type: 'diagram', caption: { en: 'Architecture', fr: 'Architecture' } });

    const g = document.createElement('div');
    g.className = 'gallery' + (p.featured ? ' gallery--featured' : '');
    g.setAttribute('role', 'region');
    g.setAttribute('aria-roledescription', 'carousel');
    g.setAttribute('aria-label', t('galleryRegion', { title: T(p.title) }));

    const gTrack = document.createElement('div');
    gTrack.className = 'gallery__track';
    gTrack.tabIndex = 0;

    slides.forEach((s, i) => {
      const slide = document.createElement('div');
      slide.className = 'gallery__slide' + (s.type === 'video' && s.autoplay ? ' gallery__slide--video' : '');
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'slide');
      slide.setAttribute('aria-label', `${i + 1} / ${slides.length}`);
      if (s.type === 'image') slide.append(imageEl(s, T(p.title)));
      else if (s.type === 'video') slide.append(videoEl(s, t('videoOf', { title: T(p.title) })));
      else if (s.type === 'placeholder') slide.append(placeholderEl(s));
      else slide.append(diagramEl(p));
      const capText = T(s.caption);
      if (capText && s.type !== 'placeholder' && s.type !== 'diagram') {
        const cap = document.createElement('p');
        cap.className = 'gallery__caption';
        cap.textContent = capText;
        slide.append(cap);
      }
      if (s.type === 'video') {
        const expand = makeExpandButton('video-expand');
        const video = slide.querySelector('video');
        expand.addEventListener('click', () => enterFullscreen(video));
        slide.append(expand);
      }
      gTrack.append(slide);
    });
    g.append(gTrack);

    if (slides.length > 1) {
      const prev = document.createElement('button');
      prev.type = 'button'; prev.className = 'gallery__nav gallery__nav--prev';
      prev.setAttribute('aria-label', t('galleryPrev'));
      prev.innerHTML = icon('chevron-left', 20);
      const next = document.createElement('button');
      next.type = 'button'; next.className = 'gallery__nav gallery__nav--next';
      next.setAttribute('aria-label', t('galleryNext'));
      next.innerHTML = icon('chevron-right', 20);

      const bar = document.createElement('div');
      bar.className = 'gallery__bar';
      const dots = document.createElement('div');
      dots.className = 'carousel__dots';
      dots.setAttribute('role', 'group');
      dots.setAttribute('aria-label', t('galleryDots'));
      const count = document.createElement('span');
      count.className = 'gallery__count';
      count.setAttribute('aria-hidden', 'true');
      slides.forEach((_, i) => {
        const d = document.createElement('button');
        d.type = 'button'; d.className = 'dot';
        d.setAttribute('aria-label', t('galleryItem', { i: i + 1, n: slides.length }));
        d.addEventListener('click', () => go(i));
        dots.append(d);
      });
      bar.append(dots, count);
      g.append(prev, next, bar);

      const idx = () => Math.round(gTrack.scrollLeft / gTrack.clientWidth);
      const go = (i) => gTrack.scrollTo({ left: Math.max(0, Math.min(slides.length - 1, i)) * gTrack.clientWidth, behavior: smooth() });
      const sync = () => {
        const i = idx();
        $$('.dot', dots).forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
        count.textContent = `${i + 1} / ${slides.length}`;
        prev.disabled = i === 0;
        next.disabled = i === slides.length - 1;
        const activeSlide = gTrack.children[i];
        $$('video', gTrack).forEach((v) => {
          if (v.closest('.gallery__slide') !== activeSlide) {
            v.pause();
          } else if (v.dataset.autoplay === 'true' && dlg.open) {
            const play = v.play();
            if (play && play.catch) play.catch(() => {});
          }
        });
      };
      let tm = 0;
      gTrack.addEventListener('scroll', () => { cancelAnimationFrame(tm); tm = requestAnimationFrame(sync); }, { passive: true });
      prev.addEventListener('click', () => go(idx() - 1));
      next.addEventListener('click', () => go(idx() + 1));
      gTrack.addEventListener('keydown', (e) => {
        if (e.target !== gTrack) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); go(idx() + 1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx() - 1); }
      });
      requestAnimationFrame(sync);
    }
    return g;
  }

  function playActiveGalleryVideo() {
    const v = $('.gallery__slide video[data-autoplay="true"]', dlg);
    if (v) {
      const play = v.play();
      if (play && play.catch) play.catch(() => {});
    }
  }

  /* ---------------------------------------------------------
     Project dialog
     --------------------------------------------------------- */
  const dlg = $('#project-dialog');

  function openProject(i, trigger, fullscreen = false) {
    const p = PROJECTS[i];
    pauseCardVideos();
    $('.modal__panel', dlg).dataset.accent = p.accent;
    $('.modal__panel', dlg).classList.toggle('modal__panel--featured', Boolean(p.featured));
    $('#modal-media').replaceChildren(buildGallery(p));
    $('#modal-category').textContent = T(p.category);
    $('#modal-title').textContent = T(p.title);
    $('#modal-context').textContent = T(p.context);
    $('#modal-objective').textContent = T(p.objective);
    $('#modal-highlights').innerHTML = p.highlights.map((h) => `<li>${T(h)}</li>`).join('');
    $('#modal-facts').innerHTML = factsHTML(p.metrics);
    $('#modal-stack').innerHTML = badgesHTML(p.stack);
    $('#modal-links').innerHTML = (p.links || [])
      .map((l) => `<a class="btn btn--ghost" href="${l.href}" target="_blank" rel="noopener">${icon('external')} ${T(l.label)}</a>`)
      .join('');
    dlg._trigger = trigger;
    dlg.showModal();
    $('.modal__panel', dlg).scrollTop = 0;
    if (fullscreen) {
      const video = $('.gallery__slide--video video', dlg);
      if (video) { enterFullscreen(video); return; }
    }
    requestAnimationFrame(playActiveGalleryVideo);
  }

  function initDialog() {
    $('#modal-close').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => {
      $$('video', dlg).forEach((v) => v.pause());
      resumeVisibleCardVideos();
      const trigger = dlg._trigger;
      if (trigger && document.contains(trigger)) (trigger.querySelector('.card__cta button') || trigger).focus({ preventScroll: true });
    });
  }

  /* ---------------------------------------------------------
     Nav, scroll spy
     --------------------------------------------------------- */
  function initNav() {
    const toggle = $('.nav-toggle');
    const nav = $('#site-nav');
    const syncMenuLabel = () => {
      toggle.setAttribute('aria-label', t(nav.classList.contains('is-open') ? 'menuClose' : 'menuOpen'));
    };
    updateNavLabel = syncMenuLabel;
    syncMenuLabel();

    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      syncMenuLabel();
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

    const links = new Map($$('.site-nav a').map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        const a = links.get(en.target.id);
        if (a) a.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------------------------------------------------------
     Scroll-in reveal: each section animates as it's reached.
     Elements get a small staggered delay based on their order.
     With JS disabled, nothing gets the .reveal class, so the
     page renders fully visible with no animation at all.
     --------------------------------------------------------- */
  function initReveal() {
    const stagger = (list, step = 90) =>
      list.forEach((el, i) => { el.style.transitionDelay = `${Math.min(i, 6) * step}ms`; });

    // Elements with their own transition (.skill, .card): state class only.
    const panels = [...$$('.skill'), ...cards];
    panels.forEach((el) => el.classList.add('reveal'));
    stagger($$('.skill'));
    stagger(cards);

    // Plain elements: state class + a timing class, since they don't
    // already define a transition of their own.
    const fades = [
      $('.hero__copy'), $('.lifecycle'),
      $('.about__text'), $('.about__edu'),
      $('#skills .section__head'),
      $('#projects .section__head'), $('.carousel'),
      ...$$('.contact__list, .contact > div')
    ].filter(Boolean);
    fades.forEach((el, i) => {
      el.classList.add('reveal', 'reveal-fade');
      el.style.transitionDelay = `${(i % 2) * 110}ms`;
    });

    const all = [...panels, ...fades];
    if (reduceMotion.matches) { all.forEach((el) => el.classList.add('is-visible')); return; }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    all.forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------
     Language switcher
     --------------------------------------------------------- */
  function setLang(next) {
    if (next !== 'en' && next !== 'fr') return;
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
    if (dlg.open) dlg.close();
    applyStatic();
    renderProjects();
  }

  function initLang() {
    applyStatic();
    $$('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => setLang(btn.dataset.setLang));
    });
  }

  function initYear() {
    const el = $('#footer-year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ---------------------------------------------------------
     Init
     --------------------------------------------------------- */
  initCarousel();
  initDialog();
  initNav();
  initReveal();
  initTheme();
  initLang();
  initYear();
})();
