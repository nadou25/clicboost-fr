/* ============================================
   CLICBOOST — Landing JS
   i18n · Dark mode · Magnetic · Tilt · Reveal
   Lightbox · FAQ · Contact form · WhatsApp
   ============================================ */

(() => {
  'use strict';

  /* ──────────────────────────────────────────────
     I18N — dictionnaire anglais seulement.
     Le français est dans le HTML (voir « Langue » plus bas).
     ────────────────────────────────────────────── */
  const I18N = {
    en: {
      /* Meta */
      'meta.title': "Showcase website design for tradespeople & SMBs from €390 — delivered in 7 days | Clicboost",
      'meta.desc': 'Freelance web studio. Professional showcase websites for tradespeople and SMEs across France, delivered in 7 days from EUR 390. Targeted local SEO. Free quote within 24h.',

      /* Brand */
      'brand.name': 'Clic',

      /* Nav */
      'nav.works': 'Examples',
      'nav.servicespage': 'Services',
      'nav.about': 'About',
      'about.eyebrow': "About Clicboost",
      'about.h2.l1': "Behind Clicboost, one single person —",
      'about.h2.l2': "and that's your advantage.",
      'about.role': "website designer, based in Versailles",
      'about.p1': "I build showcase websites for tradespeople and small businesses across France. No middleman: I design, I code, I put it live.",
      'about.p2': "A fast, clear site that brings in clients. You approve every step — the site is 100% yours.",
      'about.pt1': "One single contact, reachable directly",
      'about.pt2': "Delivered in 7 days, no bad surprises",
      'about.pt3': "Fast sites, optimised for mobile and Google",
      'about.pt4': "Registered French business · verifiable SIRET",
      'about.cta': "Let's talk about your project",
      'about.sign': "Merouani (sole trader) · SIRET 10720502300016 · Versailles, France",
      'nav.testi': "Guarantees",
      'pledge.title.l1': "Guarantees,",
      'pledge.title.l2': "not promises.",
      'pledge.sub': "Clicboost is just launching: instead of fake reviews, here are concrete commitments — written in black and white on every quote.",
      'pledge.p1.title': "Mockup approved before any code",
      'pledge.p1.text': "Full-size mockup by day 2-3. I code only after you approve.",
      'pledge.p2.title': "Delivered in 7 days",
      'pledge.p2.text': "The clock starts at mockup approval. It is on the quote.",
      'pledge.p3.title': "The site is 100% yours",
      'pledge.p3.text': "Code, domain, access: all in your name. No forced subscription.",
      'pledge.p4.title': "Split payment at no cost",
      'pledge.p4.text': "50% on order. The balance 30 days later by card, or at delivery by bank transfer.",
      'pledge.note': "You will be among our first clients — and the first reviews published here, with a verifiable Google link.",
      'nav.services': 'Pricing',
      'nav.contact': 'Contact',
      'nav.cta': 'Free quote',

      /* Hero */
      'hero.eyebrow': 'Across France · 100% online',
      'hero.h1.l1': "Your business website",
      'hero.h1.em1': 'in 7 days.',
      'hero.sub': "A pro website that turns Google searches into calls. For trades and small firms.",
      'hero.price.amount': "From €390 incl. VAT",
      'hero.price.terms': 'Pay in 2× at no extra cost',
      'hero.cta1': 'Request a free quote',
      'hero.stat3': "See the 8 demos",
      'hero.scroll': 'Scroll',
      'hero.avail': "Solo studio — limited slots each month",
      'hero.reply24': "yours forever",
      /* Works */
      'works.title.l1': "Sample websites",
      'works.title.l2': "by trade",
      'works.sub': "8 demonstration sites by Clicboost, one per trade — what you'd get for €390–890.",
      'works.seo': "Showcase site, local SEO: every demo is a real live website.",
      'work.demo': "Demo site",
      'works.cta.text': "Your trade deserves the same level of website.",
      'works.cta.btn': "Request my free quote",
      'metiers.title': "A website built for your trade",
      'metiers.all': "All trades",
      'metiers.artisan': "Tradesperson",
      'metiers.plombier': "Plumber",
      'metiers.electricien': "Electrician",
      'metiers.macon': "Mason",
      'metiers.couvreur': "Roofer",
      'metiers.peintre': "Painter",
      'metiers.menuisier': "Joiner",
      'metiers.paysagiste': "Landscaper",
      'metiers.serrurier': "Locksmith",
      'metiers.coiffeur': "Hair salon",
      'metiers.institut_beaute': "Beauty salon",
      'metiers.restaurant': "Restaurant",
      'metiers.coach_sportif': "Personal trainer",
      'metiers.vtc': "Private driver",
      'metiers.taxi': "Taxi",
      'metiers.auto_entrepreneur': "Sole trader",
      'work.view': 'View site',
      'work.view.live': 'View live site',

      /* Filtres */
      'filter.all': 'All',
      'filter.artisan': 'Crafts',
      'filter.services': 'Pro Services',
      'filter.wellness': 'Wellness',
      'filter.commerce': 'Commerce',
      'filter.health': 'Health',

      /* Work cards */
      'work.av.tag1': 'Electrician',
      'work.av.tag2': 'Versailles',
      'work.av.metric': "Quotes 24/7",
      'work.av.desc': "On site, you miss calls: the website takes quote requests 24/7.",
      'work.av.result': "24/7 quote form + local Google optimisation",
      'work.pd.tag1': 'Premium VTC',
      'work.pd.tag2': 'Paris',
      'work.pd.metric': 'Booking in 60s',
      'work.pd.desc': "High-end clients judge in 8 seconds. Video, booking in 3 clicks.",
      'work.pd.result': "Cinematic video hero + 3-step booking",
      'work.me.tag1': 'Wellness',
      'work.me.tag2': 'Paris 8th',
      'work.me.metric': "Online booking",
      'work.me.desc': "Holds visitors from the first screen: immersive video, online booking.",
      'work.me.result': "Built-in online booking + calming premium design",
      'work.ap.tag1': 'Plumber 24/7',
      'work.ap.tag2': 'Paris',
      'work.ap.metric': "24/7 emergency",
      'work.ap.desc': "Leak at 11pm: permanent emergency button, one page per district.",
      'work.ap.result': "Permanent emergency button + district pages",
      'work.cl.tag1': 'Ceramics',
      'work.cl.tag2': 'Paris showroom',
      'work.cl.metric': "Editorial design",
      'work.cl.desc': "Each piece shown like art in a gallery, far from e-commerce giants.",
      'work.cl.result': "Editorial gallery design + refined product pages",
      'work.vc.tag1': 'Veterinary clinic',
      'work.vc.tag2': 'Paris 11th',
      'work.vc.tag3': 'New',
      'work.vc.metric': "FR/EN/ES trilingual",
      'work.vc.desc': "Trilingual FR-EN-ES site, 2-minute booking, 7-day emergencies.",
      'work.vc.result': "FR/EN/ES trilingual + 2-minute online booking",
      'work.mt.tag1':   'Personal trainer',
      'work.mt.tag2':   'Paris 8th',
      'work.mt.tag3':   'New',
      'work.mt.metric': "Qualifying form",
      'work.mt.desc': "The form pre-qualifies your leads before the first call.",
      'work.mt.result': "Form that pre-qualifies prospects before the call",
      'work.mo.tag1':   'Hair salon',
      'work.mo.tag2':   'Lyon 2nd',
      'work.mo.tag3':   'New',
      'work.mo.metric': 'Editorial premium',
      'work.mo.desc': "Video hero, gallery filtered by cut, booking that pre-qualifies.",
      'work.mo.result': "Gallery filtered by cut + qualifying booking form",
      /* Testimonials */
      'ctabar.cta': 'Free quote — 24h reply',
      /* Services */
      'services.title.l1': 'Choose your',
      'services.title.l2': 'package',
      'services.sub': 'A fast website, built for user experience and targeted local SEO — designed to turn your visitors into customers. Anywhere in France.',
      'services.stat.leads': "in mandatory monthly fees",
      'services.stat.delay': 'to go live',
      'services.stat.mobile': 'mobile & fast',
      'services.stat.hidden': "split payment, no fees",
      'services.compare': "Subscription: €50/month, €1,800 over 3 years, never yours. Here: pay once, own it.",
      'services.p2.f6': "Copy written with you",
      'addons.eyebrow': 'After going live',
      'addons.title': 'Keep your site alive',
      'addons.sub': "Stay visible: à la carte, no commitment, cancel anytime.",
      'addons.group.month': 'Monthly plans',
      'addons.group.oneoff': 'One-off options',
      'addons.permonth': '/mo',
      'addons.details': "See full details →",
      'calc.eyebrow': "What if you had a website?",
      'calc.title.l1': "How many clients",
      'calc.title.l2': "could your website bring you?",
      'calc.sub': "Set the sliders: instant estimate, deliberately conservative.",
      'calc.metier': "Your trade",
      'calc.m.artisan': "Building tradesperson",
      'calc.m.plombier': "Plumber",
      'calc.m.electricien': "Electrician",
      'calc.m.coiffeur': "Hairdresser / salon",
      'calc.m.vtc': "Private driver (VTC)",
      'calc.m.commerce': "Shop owner",
      'calc.m.autre': "Other business",
      'calc.visitors': "Monthly visitors on your site",
      'calc.visitors.help': "Local searches, Google profile, social media…",
      'calc.conv': "Share of visitors who contact you",
      'calc.conv.help': "A well-built site converts 2 to 5% of its visitors.",
      'calc.ticket': "Average value of a client",
      'calc.ticket.help': "What a new client is worth to you, on average.",
      'calc.res.clients': "Potential new clients",
      'calc.res.permonth': "/ month",
      'calc.res.ca.month': "Estimated extra revenue",
      'calc.res.ca.year': "That's per year",
      'calc.res.payback': "A €390 site would pay for itself in",
      'calc.res.days': "days",
      'calc.cta': "Get my free quote",
      'calc.disclaimer': "Indicative estimate based on sector averages. Results depend on your area, trade and visibility — this is not a promise.",
      'addons.maint.name': 'Basic maintenance',
      'addons.maint.desc': 'Updates, backups, security and troubleshooting.',
      'addons.maint.meta': "Monthly check · fixes within 24-48 business hours",
      'addons.maintplus.name': 'Maintenance + edits',
      'addons.maintplus.desc': 'All of Maintenance, plus your small content edits every month.',
      'addons.maintplus.meta': "2 content updates/month · handled within 48h",
      'addons.seo.name': 'Targeted local SEO',
      'addons.seo.desc': 'Rank higher on Google for your city and keywords.',
      'addons.seo.meta': "Monthly report · first results within 2-3 months",
      'addons.seo.range': 'to €249',
      'addons.gmb.name': 'Google Business profile',
      'addons.gmb.desc': 'We manage your profile: reviews, photos, posts, hours.',
      'addons.gmb.meta': "2-4 posts/month · review replies within 48h",
      'addons.gmb.range': 'to €99',
      'addons.social.name': 'Social media visibility',
      'addons.social.desc': 'Regular posts to stay present and attract customers.',
      'addons.social.meta': "4 posts/month · schedule approved together",
      'addons.page.name': 'Extra page',
      'addons.page.desc': 'One more page: services, gallery, blog, FAQ…',
      'addons.page.range': 'to €150',
      'addons.trad.name': 'FR / EN translation',
      'addons.trad.desc': 'Your site in English, professional and natural.',
      'addons.trad.range': 'to €250',
      'addons.cta': 'Build my custom offer',
      'addons.note': 'No commitment · cancel anytime',
      'sr.recommended': 'Recommended package: ',

      'services.p1.badge': 'Starter',
      'services.p1.name': 'Essential',
      'services.p1.tag': 'One-page site · delivered in 7 days',
      'services.p1.f1': 'One-page site (landing)',
      'services.p1.f2': 'Contact form',
      'services.p1.f3': '100% mobile responsive',
      'services.p1.f4': 'Live within 7 days',
      'services.p1.cta': 'Choose Essential',

      'services.p2.badge': 'Popular',
      'services.p2.name': 'Pro',
      'services.p2.tag': "Full site, up to 5 pages · delivered in 7 days",
      'services.p2.f1': "Up to 5 pages: home, services, pricing, reviews, contact",
      'services.p2.f2': 'Local Google SEO optimised',
      'services.p2.f3': "Google Business Profile",
      'services.p2.f4': '1st year hosting included',
      'services.p2.f5': 'Form + WhatsApp button',
      'services.p2.cta': 'Choose Pro',
      'services.p2.guarantee': 'Free quote within 24h · No commitment',
      'services.pay2x': 'Pay in 2× at no extra cost',

      'services.p3.badge': 'All inclusive',
      'services.p3.name': 'Premium',
      'services.p3.tag': 'Pro + animations + maintenance',
      'services.p3.f1': 'Everything in Pro',
      'services.p3.f2': 'Custom animations',
      'services.p3.f3': 'Bilingual FR/EN',
      'services.p3.f4': 'Integrated blog module',
      'services.p3.f5': '3 months maintenance included',
      'services.p3.cta': 'Choose Premium',


      /* Process */
      'process.title.l1': 'How we work',
      'process.title.l2': 'together',
      'process.sub': '4 clear steps, from initial chat to launch.',
      'process.s1.time': 'Free brief (Day 1)',
      'process.s1.title': 'Free brief',
      'process.s1.text': "15 minutes, a clear plan — even if we never work together.",
      'process.s2.time': 'Mockup (Days 2-3)',
      'process.s2.title': 'Mockup',
      'process.s2.text': "Your site at full size. You approve everything before I code.",
      'process.s3.time': 'Development (Days 4-6)',
      'process.s3.title': 'Development',
      'process.s3.text': "I code your site: clean HTML, fast, no needless dependencies.",
      'process.s4.time': 'Launch (Day 7)',
      'process.s4.title': 'Launch',
      'process.s4.text': "Site live + 30-minute training. You update everything yourself.",
      /* FAQ */
      'faq.title.l1': 'Frequently asked',
      'faq.title.l2': 'questions',
      'faq.q1': 'How soon will my site go live?',
      'faq.a1': "Your site is live within 7 calendar days after mockup approval — often sooner for the Essential plan. The clock starts when I receive your content, and if you have no text or photos, I handle it with you.",
      'faq.q2': 'How does payment work?',
      'faq.a2': "50% when you order, 50% later, at no extra cost, on all plans. By card, the second instalment is charged automatically 30 days after the first. By bank transfer, you pay the balance at delivery, once you have approved the site.",
      'faq.q3': 'Who handles hosting and the domain name?',
      'faq.a3': "I take care of everything. First-year hosting is included with Pro and Premium. The domain can be yours or purchased for you. From year 2, hosting costs about €5/month.",
      'faq.q4': 'Can I edit my site myself after delivery?',
      'faq.a4': "Yes: a 30-minute training session is included with every plan. You learn to edit your text, images and contact details without touching the code. You stay independent.",
      'faq.q5': 'Will my site show up on Google?',
      'faq.a5': "Every site is optimised for local SEO on delivery: meta tags, Schema.org, sitemap, Google Business profile (Pro and Premium). Your clients find you when they search for your trade in your city.",
      'faq.q6': 'Will my site work on mobile?',
      'faq.a6': "Yes, all my sites are built mobile-first: they adapt perfectly to phones, tablets and computers. About 6 in 10 visitors browse on mobile — it is my number one priority.",
      'faq.q7': 'What if I want to change something after launch?',
      'faq.a7': "Small edits (text, photo, opening hours) are included for 1 month after delivery. After that, you choose: hourly (€40) or a maintenance plan from €39/month. Premium includes 3 months of full maintenance.",
      'faq.q8': 'Who owns the site once it\'s delivered?',
      'faq.a8': "The site is 100% yours upon delivery and final payment. You receive all access: hosting, domain name, source code. No mandatory subscription.",
      'faq.q9': "I have no text, no logo, no photos. Is that a problem?",
      'faq.a9': "No — it is actually the most common case. The copy is written with you from a simple conversation, and I select professional royalty-free visuals until you have your own photos. You approve everything before going live.",
      'faq.q10': "Are the monthly plans (maintenance, SEO…) mandatory?",
      'faq.a10': "No. Your site works perfectly without any subscription. Monthly services are optional, commitment-free and cancellable anytime — the site stays yours no matter what.",
      'faq.q11': "How is this different from subscription website offers?",
      'faq.a11': "With a subscription you rent your site: stop paying and it disappears. With Clicboost you buy it once (€390–890) and it is yours for good — code, domain and access included. Over 3 years, a €50/month subscription costs more than €1,800.",
      /* Contact */
      'contact.title.l1': "Let's talk about",
      'contact.title.l2': 'your project',
      'contact.sub': 'Free quote in 24h. No commitment.',
      'contact.alts.title': 'Or reach out directly',
      'contact.alt.email.label': 'Direct email',
      'contact.alt.phone.label': 'Phone',
      'contact.alt.wa.label': 'WhatsApp',
      'contact.alt.wa.text': 'Fast reply',
      'contact.alt.cal.label': "Book a free call",
      'contact.alt.cal.text': "15 minutes, no commitment",
      /* Form */
      'form.label.name': 'Your name *',
      'form.label.email': 'Your email *',
      'form.label.phone': 'Phone',
      'form.label.plan': 'Project type',
      'form.label.message': 'Your project *',
      'form.plan.choose': 'Choose a plan',
      'services.ttc': 'incl. VAT',
      'form.plan.essentiel': 'Essential — €390',
      'form.plan.pro': 'Pro — €590',
      'form.plan.premium': 'Premium — €890',
      'form.plan.custom': 'Custom',
      'form.plan.seo': "Local SEO — from €149/mo",
      'form.plan.maint': "Maintenance — from €39/mo",
      'form.plan.gmb': "Google Business profile — from €49/mo",
      'form.plan.social': "Social media — €39/mo",
      'form.error.send': "The message could not be sent. Try again, or contact me directly:",
      'form.submit': 'Get my free quote',
      'form.reassure': '✓ Free · ✓ Reply within 24h · ✓ No commitment',
      'form.success.title': "Message received!",
      'form.success.text': "Within 24 business hours you will receive an email from contact@clicboost.fr with a priced quote and concrete recommendations. Urgent? Message me on WhatsApp.",
      'form.error.required': 'This field is required.',
      'form.error.email': 'Invalid email address.',

      /* About */
      /* Footer */
      'footer.tag': 'Independent studio · Across France',
      'footer.rights': 'All rights reserved',
      'footer.legal': 'Legal notice',
      'footer.cookies': 'Cookie settings',
      'footer.legalid': 'Sole trader Merouani — SIRET 10720502300016',
      'footer.avail': "Limited slots each month · Across France",
      'footer.response': 'Response within 24h',
    }
  };

  /* ── Langue ──
     Le français affiché est celui du HTML : c'est la version que lisent Google
     et les visiteurs. Le dictionnaire ne sert qu'à passer en anglais, et
     seulement quand le visiteur le demande. Avant, la langue du navigateur
     décidait : Googlebot, qui s'annonce en anglais, recevait la page en anglais. */
  const LANG_KEY = 'cb-lang';
  const langButtons = Array.from(document.querySelectorAll('.lang-toggle button'));
  const i18nNodes = Array.from(document.querySelectorAll('[data-i18n]'));
  const metaDesc = document.querySelector('meta[name="description"]');
  const translatesMeta = document.documentElement.getAttribute('data-i18n-meta') !== 'off';

  // Français d'origine, relevé une seule fois avant toute traduction
  const frenchText = new Map(i18nNodes.map(el => [el, el.textContent]));
  const frenchMeta = Object.freeze({
    title: document.title,
    desc: metaDesc ? metaDesc.getAttribute('content') : ''
  });

  const readStoredLang = () => {
    try { return localStorage.getItem(LANG_KEY); } catch (e) { return null; }
  };
  const storeLang = (lang) => {
    // Stockage refusé (navigation privée) : le choix vaut pour la page en cours
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* voir ci-dessus */ }
  };
  // Ancienne clé : elle retenait la langue devinée, pas un choix du visiteur
  try { localStorage.removeItem('lang'); } catch (e) { /* stockage indisponible */ }

  // L'anglais ne s'applique que sur une page qui propose le sélecteur
  const getLang = () => (langButtons.length > 0 && readStoredLang() === 'en' ? 'en' : 'fr');

  const applyLang = (lang) => {
    const dict = lang === 'en' ? I18N.en : null;
    document.documentElement.lang = lang;

    if (translatesMeta) {
      document.title = dict ? dict['meta.title'] : frenchMeta.title;
      if (metaDesc) metaDesc.setAttribute('content', dict ? dict['meta.desc'] : frenchMeta.desc);
    }

    i18nNodes.forEach(el => {
      const translated = dict ? dict[el.getAttribute('data-i18n')] : null;
      el.textContent = translated != null ? translated : frenchText.get(el);
    });

    langButtons.forEach(btn => {
      const isOn = btn.dataset.lang === lang;
      btn.classList.toggle('on', isOn);
      btn.setAttribute('aria-pressed', String(isOn));
    });
  };

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang === 'en' ? 'en' : 'fr';
      storeLang(lang);
      applyLang(lang);
    });
  });

  // En français il n'y a rien à réécrire : le HTML est déjà la bonne version
  if (getLang() === 'en') applyLang('en');

  /* ──────────────────────────────────────────────
     DARK MODE TOGGLE — persisté localStorage
     ────────────────────────────────────────────── */
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');

  // Le stockage peut être bloqué par le navigateur : le thème s'applique quand même, sans être mémorisé.
  const readStoredTheme = () => {
    try { return localStorage.getItem('lb-theme'); } catch (e) { return null; }
  };

  const getTheme = () => {
    const stored = readStoredTheme();
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const applyTheme = (theme) => {
    html.setAttribute('data-theme', theme);
    try { localStorage.setItem('lb-theme', theme); } catch (e) { /* stockage indisponible : thème non mémorisé */ }
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
      themeToggle.setAttribute('aria-label',
        theme === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre');
    }
  };

  applyTheme(getTheme());

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ──────────────────────────────────────────────
     MAX WOW — BACKGROUND 3D PARALLAX (mouse-tracking)
     La scène 3D tilt subtilement selon la position souris
     via custom props CSS --mx et --my (en %).
     Off sur touch + reduced-motion.
     ────────────────────────────────────────────── */
  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (supportsHover && !prefersReducedMotion) {
    const bg3dScene = document.querySelector('.bg-3d-scene');
    if (bg3dScene) {
      let pendingRAF = null;
      let targetMx = 50, targetMy = 50;
      let currMx = 50, currMy = 50;

      /* Mouse → update target % */
      document.addEventListener('mousemove', (e) => {
        targetMx = (e.clientX / window.innerWidth)  * 100;
        targetMy = (e.clientY / window.innerHeight) * 100;
        if (!pendingRAF) pendingRAF = requestAnimationFrame(updateScene);
      }, { passive: true });

      /* Easing : interpolation linéaire douce vers cible */
      const updateScene = () => {
        currMx += (targetMx - currMx) * 0.06;
        currMy += (targetMy - currMy) * 0.06;
        bg3dScene.style.setProperty('--mx', currMx.toFixed(2) + '%');
        bg3dScene.style.setProperty('--my', currMy.toFixed(2) + '%');
        pendingRAF = null;
        /* Continue tant qu'on n'a pas atteint la cible */
        if (Math.abs(targetMx - currMx) > 0.1 || Math.abs(targetMy - currMy) > 0.1) {
          pendingRAF = requestAnimationFrame(updateScene);
        }
      };
    }
  }

  /* ──────────────────────────────────────────────
     MAX WOW — HERO PHOTO PARALLAX
     translateY = scroll * -0.2 via rAF
     Désactivé si prefers-reduced-motion
     ────────────────────────────────────────────── */
  const heroPhoto = document.querySelector('.hero-photo');
  /* Parallax désactivé sur mobile (<=480px) et touch — UX + perf */
  const isMobileViewport = window.matchMedia('(max-width: 480px)').matches;
  if (heroPhoto && !prefersReducedMotion && !isMobileViewport && supportsHover) {
    let heroScrollRAF = null;
    let heroScrollY   = 0;

    const updateHeroParallax = () => {
      /* Plafonne à la hauteur du hero pour éviter l'effet hors-zone */
      const heroEl    = document.getElementById('hero');
      const heroH     = heroEl ? heroEl.offsetHeight : window.innerHeight;
      const clampedY  = Math.min(window.scrollY, heroH);
      const parallax  = clampedY * -0.20;
      heroPhoto.style.transform = `translateY(${parallax}px)`;
      heroScrollRAF = null;
    };

    const onHeroScroll = () => {
      if (!heroScrollRAF) {
        heroScrollRAF = requestAnimationFrame(updateHeroParallax);
      }
    };

    /* Active uniquement quand le hero est visible (économie CPU) */
    const ioHero = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        window.addEventListener('scroll', onHeroScroll, { passive: true });
      } else {
        window.removeEventListener('scroll', onHeroScroll);
        if (heroScrollRAF) { cancelAnimationFrame(heroScrollRAF); heroScrollRAF = null; }
        heroPhoto.style.transform = '';
      }
    }, { threshold: 0 });
    ioHero.observe(document.getElementById('hero') || heroPhoto);
  }

  /* ──────────────────────────────────────────────
     MAGNETIC BUTTONS — amplitude renforcée 0.25
     (était 0.07 → maintenant 0.25 sur btn-primary,
      0.12 sur les autres éléments magnétiques)
     ────────────────────────────────────────────── */
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('[data-magnetic]').forEach(el => {
      /* Force plus prononcée sur les CTA principaux */
      const isPrimary = el.classList.contains('btn-primary');
      const strength  = isPrimary ? 0.25 : 0.12;
      el.addEventListener('pointermove', e => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ──────────────────────────────────────────────
     MAX WOW — RIPPLE EFFECT sur .btn-primary
     Cercle depuis le point de clic exact
     ────────────────────────────────────────────── */
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', (e) => {
      /* Coordonnées relatives au bouton */
      const rect    = btn.getBoundingClientRect();
      const x       = e.clientX - rect.left;
      const y       = e.clientY - rect.top;
      /* Taille : au moins la diagonale du bouton */
      const size    = Math.max(rect.width, rect.height) * 2;

      const ripple  = document.createElement('span');
      ripple.classList.add('btn-ripple');
      ripple.style.cssText = [
        `width: ${size}px`,
        `height: ${size}px`,
        `left: ${x - size / 2}px`,
        `top: ${y - size / 2}px`,
      ].join(';');

      btn.appendChild(ripple);
      /* Suppression après animation (550ms + marge) */
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ──────────────────────────────────────────────
     3D TILT CARDS — désactivé sur les work-cards
     (remplacé par lightbox au click)
     ────────────────────────────────────────────── */
  if (supportsHover) {
    document.querySelectorAll('[data-tilt]:not(.work-card)').forEach(card => {
      const max = 4;
      card.addEventListener('pointermove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1200px) rotateY(${x * max}deg) rotateX(${-y * max}deg) translateZ(8px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  /* ──────────────────────────────────────────────
     SCROLL REVEAL (IntersectionObserver)
     ────────────────────────────────────────────── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        /* Stagger discret des work-cards : la 2e colonne suit de 90ms.
           Delay inline temporaire → n'affecte pas les transitions hover ensuite. */
        if (entry.target.matches('.works-grid .work-card')) {
          const idx = Array.prototype.indexOf.call(entry.target.parentElement.children, entry.target);
          entry.target.style.transitionDelay = ((idx % 2) * 90) + 'ms';
          setTimeout(() => { entry.target.style.transitionDelay = ''; }, 900);
        }
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10, rootMargin: '0px 0px -48px 0px' });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ──────────────────────────────────────────────
     STATS COUNTER (animate on scroll)
     ────────────────────────────────────────────── */
  /* prefersReducedMotion est déclaré plus haut (bloc cursor) — réutilisation */
  const prefersReduce = prefersReducedMotion;
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  const formatStat = (val, decimals) => {
    const lang = document.documentElement.lang || 'fr';
    return decimals
      ? val.toLocaleString(lang, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : Math.round(val).toString();
  };

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.counter);
    if (isNaN(target)) return;
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const decimals = (target % 1 !== 0) ? 1 : 0;
    if (prefersReduce) { el.textContent = formatStat(target, decimals) + suffix; return; }
    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const val = target * easeOutCubic(t);
      el.textContent = formatStat(val, decimals) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const ioCounters = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        ioCounters.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('[data-counter]').forEach(el => {
    const suffix = el.dataset.suffix || '';
    el.textContent = '0' + suffix;
    ioCounters.observe(el);
  });

  /* ──────────────────────────────────────────────
     NAV SCROLL STATE
     ────────────────────────────────────────────── */
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 32);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ──────────────────────────────────────────────
     MOBILE MENU
     ────────────────────────────────────────────── */
  const burger = document.getElementById('burger');
  const navMobile = document.getElementById('navMobile');
  if (burger && navMobile) {
    const setMenu = (on) => {
      burger.classList.toggle('on', on);
      navMobile.classList.toggle('on', on);
      burger.setAttribute('aria-expanded', String(on));
      burger.setAttribute('aria-label', on ? 'Fermer le menu' : 'Ouvrir le menu');
      navMobile.setAttribute('aria-hidden', String(!on));
      document.body.style.overflow = on ? 'hidden' : '';
    };
    burger.addEventListener('click', () => setMenu(!burger.classList.contains('on')));
    navMobile.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => setMenu(false));
    });
    /* Fermeture au clavier (Échap) + retour du focus sur le burger */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && burger.classList.contains('on')) {
        setMenu(false);
        burger.focus();
      }
    });
  }

  /* ──────────────────────────────────────────────
     TESTIMONIALS CAROUSEL
     Auto-rotate 6s · pause hover · dots · swipe
     ────────────────────────────────────────────── */
  const carousel = document.querySelector('[data-carousel]');
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll('.testi-slide'));
    const dots   = Array.from(carousel.querySelectorAll('.testi-dot'));
    let current = 0;
    let timer = null;
    let isPaused = false;
    const INTERVAL = 6000;

    const goTo = (idx) => {
      slides[current].classList.remove('is-active');
      dots[current].classList.remove('is-active');
      dots[current].setAttribute('aria-selected', 'false');
      current = (idx + slides.length) % slides.length;
      slides[current].classList.add('is-active');
      dots[current].classList.add('is-active');
      dots[current].setAttribute('aria-selected', 'true');
    };

    const startAuto = () => {
      stopAuto();
      /* Respecte « prefers-reduced-motion » : pas de défilement automatique */
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      /* Desktop ≥1025px : grille statique 3 colonnes, pas de rotation */
      if (window.matchMedia('(min-width: 1025px)').matches) return;
      timer = setInterval(() => { if (!isPaused) goTo(current + 1); }, INTERVAL);
    };
    const stopAuto = () => { if (timer) { clearInterval(timer); timer = null; } };

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => { goTo(idx); startAuto(); });
    });

    carousel.addEventListener('mouseenter', () => { isPaused = true; });
    carousel.addEventListener('mouseleave', () => { isPaused = false; });

    let touchStartX = 0;
    carousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      isPaused = true;
    }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 50) { goTo(dx < 0 ? current + 1 : current - 1); startAuto(); }
      isPaused = false;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => { isPaused = document.hidden; });

    const ioCar = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) startAuto(); else stopAuto(); });
    }, { threshold: 0.3 });
    ioCar.observe(carousel);
  }

  /* ──────────────────────────────────────────────
     BARRE CTA MOBILE — apparaît après la sortie du hero
     (chemin permanent vers le devis sur une page de ~9500px)
     ────────────────────────────────────────────── */
  const ctaBar = document.getElementById('ctaBarMobile');
  const heroSection = document.getElementById('hero');
  const setCtaBar = (show) => {
    ctaBar.classList.toggle('show', show);
    ctaBar.setAttribute('aria-hidden', String(!show));
    document.body.classList.toggle('has-cta-bar', show);
  };
  if (ctaBar && heroSection && 'IntersectionObserver' in window) {
    const ioBar = new IntersectionObserver((entries) => {
      entries.forEach(entry => setCtaBar(!entry.isIntersecting));
    }, { threshold: 0 });
    ioBar.observe(heroSection);
  } else if (ctaBar) {
    // Pages sans hero (services, métiers, paiement) : la barre reste visible en permanence
    setCtaBar(true);
  }

  /* ──────────────────────────────────────────────
     WORK FILTERS (pill-tabs)
     ────────────────────────────────────────────── */
  const filterContainer = document.querySelector('.work-filters');
  if (filterContainer) {
    const pills = Array.from(filterContainer.querySelectorAll('.pill-tab'));
    const cards = Array.from(document.querySelectorAll('.work-card[data-category]'));

    const filterCards = (activeFilter) => {
      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        const matches = activeFilter === 'all' || category === activeFilter;
        if (matches) {
          card.removeAttribute('data-hidden');
          card.style.opacity = '1';
          card.style.transform = '';
          card.style.display = '';
        } else {
          card.setAttribute('data-hidden', '');
          card.style.opacity = '0';
          card.style.transform = 'scale(0.96)';
          setTimeout(() => {
            if (card.hasAttribute('data-hidden')) card.style.display = 'none';
          }, 200);
        }
      });
      cards.forEach(card => {
        if (activeFilter === 'all' || card.getAttribute('data-category') === activeFilter) {
          card.style.display = '';
          requestAnimationFrame(() => { card.style.opacity = '1'; card.style.transform = ''; });
        }
      });
    };

    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => { p.classList.remove('is-active'); p.setAttribute('aria-selected', 'false'); });
        pill.classList.add('is-active');
        pill.setAttribute('aria-selected', 'true');
        filterCards(pill.getAttribute('data-filter'));
      });
    });
  }

  /* ──────────────────────────────────────────────
     LIGHTBOX — click sur work-card
     ────────────────────────────────────────────── */
  const lightbox        = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxClose   = document.getElementById('lightboxClose');
  const lightboxImg     = document.getElementById('lightboxImg');
  const lightboxTitle   = document.getElementById('lightboxTitle');
  const lightboxResult  = document.getElementById('lightboxResult');
  const lightboxLink    = document.getElementById('lightboxLink');
  const lightboxTags    = document.getElementById('lightboxTags');
  let lastFocused = null;

  const openLightbox = (card) => {
    const img   = card.querySelector('.work-visual img');
    const title = card.querySelector('.work-title');
    const tags  = card.querySelectorAll('.tag');
    const result = card.querySelector('.work-result span:last-child');
    const liveUrl = card.dataset.live || card.dataset.href || '#';

    if (lightboxImg)   { lightboxImg.src = img ? img.src : ''; lightboxImg.alt = img ? img.alt : ''; }
    if (lightboxTitle) lightboxTitle.textContent = title ? title.textContent : '';
    if (lightboxResult) lightboxResult.textContent = result ? result.textContent : '';
    if (lightboxLink)  lightboxLink.href = liveUrl;
    if (lightboxTags)  {
      lightboxTags.innerHTML = '';
      tags.forEach(t => {
        const clone = t.cloneNode(true);
        lightboxTags.appendChild(clone);
      });
    }

    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lastFocused = document.activeElement;
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  };

  document.querySelectorAll('.work-card').forEach(card => {
    card.addEventListener('click', (e) => {
      /* Laisser passer le click sur le lien "Voir le site" */
      if (e.target.closest('.work-link') || e.target.closest('.lightbox-cta')) return;
      e.preventDefault();
      openLightbox(card);
    });
    /* Keyboard + sémantique « bouton » pour lecteurs d'écran */
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    const _wt = card.querySelector('.work-title');
    card.setAttribute('aria-label', 'Voir le projet ' + (_wt ? _wt.textContent.trim() : '') + ' en détail');
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(card); }
    });
    /* Lien "Voir le site" dans la carte — navigation directe */
    const workLink = card.querySelector('.work-link');
    if (workLink) {
      workLink.addEventListener('click', (e) => {
        e.stopPropagation();
        const href = card.dataset.href || card.dataset.live || '#';
        window.open(href, '_blank', 'noopener,noreferrer');
      });
    }
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox && lightbox.getAttribute('aria-hidden') === 'false') {
      closeLightbox();
    }
  });

  /* ──────────────────────────────────────────────
     CONTACT FORM — validation inline + succès
     ────────────────────────────────────────────── */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    const requiredFields = contactForm.querySelectorAll('[required]');
    // Texte d'interface : l'anglais si la page est affichée en anglais, sinon le français fourni
    const t = (key, french) => (document.documentElement.lang === 'en' && I18N.en[key] != null ? I18N.en[key] : french);

    const validateField = (field) => {
      const errorEl = document.getElementById(field.id + '-error');
      if (!errorEl) return true;
      let error = '';
      if (!field.value.trim()) {
        error = t('form.error.required', 'Ce champ est obligatoire.');
      } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        error = t('form.error.email', 'Adresse email invalide.');
      }
      errorEl.textContent = error;
      field.setAttribute('aria-invalid', error ? 'true' : 'false');
      return !error;
    };

    requiredFields.forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      /* Honeypot check */
      const honeypot = contactForm.querySelector('[name="website"]');
      if (honeypot && honeypot.value) return;

      let valid = true;
      requiredFields.forEach(field => {
        if (!validateField(field)) valid = false;
      });

      if (!valid) {
        const firstError = contactForm.querySelector('[aria-invalid="true"]');
        if (firstError) firstError.focus();
        return;
      }

      /* Envoi réel (FormSubmit AJAX) — le succès n'est affiché
         qu'après une vraie réponse OK du serveur. */
      const data = new FormData(contactForm);
      const payload = {
        name: data.get('name'),
        email: data.get('email'),
        telephone: data.get('phone') || 'non renseigné',
        projet: data.get('plan') || 'non précisé',
        message: data.get('message'),
        _subject: 'Nouvelle demande de devis — Clicboost',
        _template: 'table'
      };

      const submitBtn = contactForm.querySelector('.form-submit');
      const submitLabel = submitBtn ? submitBtn.querySelector('[data-i18n="form.submit"]') : null;
      const sendError = document.getElementById('formSendError');
      const isFr = (document.documentElement.lang || 'fr').startsWith('fr');
      if (sendError) sendError.hidden = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        if (submitLabel) submitLabel.textContent = isFr ? 'Envoi…' : 'Sending…';
      }

      fetch('https://formsubmit.co/ajax/contact@clicboost.fr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then((r) => {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        })
        .then(() => {
          if (formSuccess) {
            formSuccess.classList.add('visible');
            formSuccess.setAttribute('aria-hidden', 'false');
            contactForm.setAttribute('aria-hidden', 'true');
          }
          if (typeof window.plausible === 'function') window.plausible('devis_envoye');
        })
        .catch(() => {
          /* Échec réseau/serveur : on rend la main et on propose un canal direct */
          if (submitBtn) {
            submitBtn.disabled = false;
            if (submitLabel) submitLabel.textContent = t('form.submit', frenchText.get(submitLabel) || 'Recevoir mon devis gratuit');
          }
          if (sendError) sendError.hidden = false;
        });
    });
  }

  /* ──────────────────────────────────────────────
     PRÉ-SÉLECTION DE LA FORMULE — les CTA « Choisir X »
     remplissent le select du formulaire (zéro re-saisie)
     ────────────────────────────────────────────── */
  document.querySelectorAll('[data-plan]').forEach((el) => {
    el.addEventListener('click', () => {
      const sel = document.getElementById('contactPlan');
      if (sel) sel.value = el.getAttribute('data-plan');
    });
  });

  /* ──────────────────────────────────────────────
     PLAUSIBLE — tracking data-event
     Ajoute le tracking sur les boutons annotés
     ────────────────────────────────────────────── */
  document.querySelectorAll('[data-event]').forEach(el => {
    el.addEventListener('click', () => {
      const eventName = el.getAttribute('data-event');
      if (typeof window.plausible === 'function') {
        window.plausible(eventName);
      }
    });
  });


  /* ───────────────────────
     HERO WALL — parallax souris sur le mur incliné
     (pointeurs fins uniquement, respecte prefers-reduced-motion)
     ─────────────────────── */
  const wallParallax = document.getElementById('wallParallax');
  const wallHero = document.querySelector('.hero-wall');
  if (
    wallParallax && wallHero &&
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    let wallRaf = null;
    wallHero.addEventListener('mousemove', (e) => {
      if (wallRaf) return;
      wallRaf = requestAnimationFrame(() => {
        wallRaf = null;
        const r = wallHero.getBoundingClientRect();
        const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
        const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
        wallParallax.style.transform =
          'rotateX(' + (-ny * 1.6).toFixed(2) + 'deg) rotateY(' + (nx * 2.2).toFixed(2) + 'deg)';
      });
    }, { passive: true });
    wallHero.addEventListener('mouseleave', () => {
      if (wallRaf) { cancelAnimationFrame(wallRaf); wallRaf = null; }
      wallParallax.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }


  /* ------------------------------------------------------------
     CINETIQUE ULTRA - barre de progression de lecture
     ------------------------------------------------------------ */
  const scrollProg = document.createElement('div');
  scrollProg.className = 'scroll-progress';
  scrollProg.setAttribute('aria-hidden', 'true');
  document.body.appendChild(scrollProg);
  let spTick = false;
  const updateProg = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const y = window.pageYOffset || doc.scrollTop || 0;
    scrollProg.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    spTick = false;
  };
  window.addEventListener('scroll', () => {
    if (!spTick) { spTick = true; requestAnimationFrame(updateProg); }
  }, { passive: true });
  updateProg();

  /* ------------------------------------------------------------
     CINETIQUE ULTRA - reveals en cascade dans les grilles
     (delai --rd pose par index, retire apres la 1re apparition
      pour ne pas retarder les transitions de hover)
     ------------------------------------------------------------ */
  document.querySelectorAll('.works-grid, .services-grid, .process').forEach((grid) => {
    const items = grid.querySelectorAll(':scope .reveal');
    items.forEach((el, i) => {
      el.style.setProperty('--rd', Math.min(i * 80, 400) + 'ms');
      el.addEventListener('transitionend', function clearDelay(e) {
        if (e.propertyName === 'opacity' && el.classList.contains('in')) {
          el.style.setProperty('--rd', '0ms');
          el.removeEventListener('transitionend', clearDelay);
        }
      });
    });
  });

})();

/* ══════════ Calculateur de potentiel clients (#calculateur) ══════════ */
(function () {
  var root = document.getElementById('calculateur');
  if (!root) return;
  var vis = document.getElementById('calcVis');
  var conv = document.getElementById('calcConv');
  var ticket = document.getElementById('calcTicket');
  var metier = document.getElementById('calcMetier');
  var out = {
    vis: document.getElementById('calcVisVal'),
    conv: document.getElementById('calcConvVal'),
    ticket: document.getElementById('calcTicketVal'),
    clients: document.getElementById('calcClients'),
    caMonth: document.getElementById('calcCaMonth'),
    caYear: document.getElementById('calcCaYear'),
    payback: document.getElementById('calcPayback')
  };
  if (!vis || !conv || !ticket || !metier) return;

  /* Préréglages prudents par métier : [valeur moyenne client €, % contact] */
  var PRESETS = {
    artisan: [900, 2], plombier: [180, 3], electricien: [250, 3],
    coiffeur: [45, 4], vtc: [80, 3], commerce: [35, 4], autre: [150, 3]
  };
  var SITE_PRICE = 390;

  function fmtInt(n) { return Math.round(n).toLocaleString('fr-FR'); }
  function fmtDec(n) { return (+n).toLocaleString('fr-FR'); }

  function update() {
    var v = +vis.value, c = +conv.value, t = +ticket.value;
    var clients = v * c / 100;
    var caMonth = clients * t;
    out.vis.textContent = fmtInt(v);
    out.conv.textContent = fmtDec(c);
    out.ticket.textContent = fmtInt(t);
    out.clients.textContent = fmtInt(clients);
    out.caMonth.textContent = fmtInt(caMonth) + '\u00a0€';
    out.caYear.textContent = fmtInt(caMonth * 12) + '\u00a0€';
    out.payback.textContent = caMonth > 0 ? fmtInt(Math.max(1, Math.ceil(SITE_PRICE / (caMonth / 30)))) : '—';
  }

  [vis, conv, ticket].forEach(function (el) { el.addEventListener('input', update); });
  metier.addEventListener('change', function () {
    var p = PRESETS[metier.value] || PRESETS.autre;
    ticket.value = p[0];
    conv.value = p[1];
    update();
  });
  update();
})();
