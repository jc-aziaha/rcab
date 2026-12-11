// En-tête (barre d'infos + navigation), menu déroulant Services, menu mobile et pied de page partagés.
(function () {
  const page = document.body.dataset.page || "";

  const formations = [
    ["algorithmique", "Algorithmique", "Logique et structures de données"],
    ["backend", "Développement BackEnd", "Node.js, FastAPI, Symfony"],
    ["frontend", "Développement FrontEnd", "HTML, CSS, React, Next.js"],
    ["bdd", "Bases de données", "SQL, PostgreSQL, Redis"],
    ["docker", "Conteneurisation", "Docker, Docker Compose"],
    ["cicd", "Versioning & CI/CD", "Git, pipelines automatisés"],
    ["claude-code", "Workflows Claude Code", "Agents, skills, hooks"],
  ];
  const interventions = [
    ["audit", "Audit & conseil", "Architecture, code et pratiques passés en revue"],
    ["devops", "DevOps & CI/CD", "Conteneurs et pipelines de déploiement"],
    ["ia-equipe", "IA en équipe", "Claude Code intégré à vos processus"],
    ["intra", "Formation intra-entreprise", "Sessions dédiées, sur votre stack"],
  ];
  const materiel = [
    ["portables", "Ordinateurs portables", "Pour développer en mobilité"],
    ["bureau", "Ordinateurs de bureau", "Postes fixes configurables"],
    ["ecrans", "Écrans", "Du Full HD au 4K, avec supports"],
  ];
  const accessoires = ["Claviers", "Souris", "Casques", "Webcams", "Stations d'accueil", "Stockage", "Câbles"];

  const ico = (d) => `<span class="w-9 h-9 shrink-0 rounded-lg bg-navy text-gold grid place-items-center"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="${d}"/></svg></span>`;
  const IC = {
    formations: "M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342",
    interventions: "M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0",
    materiel: "M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25",
  };
  const colHead = (key, title, href) => `
    <a href="${href}" class="group/h flex items-center gap-3 pb-4 mb-3 border-b border-navy/10">
      ${ico(IC[key])}
      <span class="font-semibold text-navy">${title}</span>
      <svg class="ml-auto w-4 h-4 text-navy/40 transition group-hover/h:translate-x-1 group-hover/h:text-navy" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6"/></svg>
    </a>`;
  const item = ([id, label, desc], compact) => `<li><a href="services.html#${id}" class="block rounded-lg px-3 ${compact ? "py-1.5" : "py-2.5"} hover:bg-mist transition-colors">
      <span class="block text-sm font-medium text-navy">${label}</span>
      <span class="block text-xs text-navy/50">${desc}</span></a></li>`;

  const navLink = (href, label, key) =>
    `<a href="${href}" class="relative py-2 text-sm font-medium transition-colors ${
      page === key ? "text-navy after:absolute after:inset-x-0 after:-bottom-[21px] after:h-0.5 after:bg-gold" : "text-navy/60 hover:text-navy"
    }">${label}</a>`;

  const header = `
  <div class="bg-navy text-white/70 text-xs">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between gap-4">
      <span class="flex gap-5"><span>contact@rcab-technologies.fr</span><a href="tel:+33666528336" class="hidden sm:inline hover:text-gold">+33 6 66 52 83 36</a></span>
      <span class="hidden md:inline">Formations sur site ou à distance</span>
    </div>
  </div>
  <header class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-mist">
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
      <a href="index.html" class="font-logo text-[1.6rem] sm:text-[1.75rem] leading-none text-navy whitespace-nowrap pb-1" aria-label="RCAB Technologies, accueil">RCAB <span class="text-gold-dark">Technologies</span></a>

      <div class="hidden lg:flex items-center gap-9">
        ${navLink("index.html", "Accueil", "home")}
        <div class="relative" id="services-dd">
          <button type="button" id="services-btn" aria-expanded="false" aria-haspopup="true"
            class="relative flex items-center gap-1.5 py-2 text-sm font-medium transition-colors ${
              page === "services" ? "text-navy after:absolute after:inset-x-0 after:-bottom-[21px] after:h-0.5 after:bg-gold" : "text-navy/60 hover:text-navy"
            }">
            Services
            <svg id="services-chevron" class="w-4 h-4 transition-transform duration-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m19 9-7 7-7-7"/></svg>
          </button>
          <div id="services-menu" class="hidden absolute left-1/2 -translate-x-1/2 top-full pt-5 w-[min(920px,calc(100vw-2rem))]">
            <div class="rounded-2xl bg-white shadow-2xl shadow-navy/15 ring-1 ring-navy/5 overflow-hidden">
              <div class="grid grid-cols-3">
                <div class="p-6">
                  ${colHead("formations", "Formations", "services.html#formations")}
                  <ul class="space-y-0.5 -mx-3">${formations.map((f) => item(f, true)).join("")}</ul>
                </div>
                <div class="p-6 border-x border-mist">
                  ${colHead("interventions", "Interventions", "services.html#interventions")}
                  <ul class="space-y-1 -mx-3">${interventions.map((f) => item(f)).join("")}</ul>
                  <a href="contact.html?type=intervention" class="mt-4 block rounded-xl bg-navy p-4 text-white hover:bg-navy-light transition-colors">
                    <span class="block text-sm font-semibold">Un projet en cours ?</span>
                    <span class="block text-xs text-white/60 mt-0.5">Planifiez un échange gratuit →</span>
                  </a>
                </div>
                <div class="p-6 bg-mist/60">
                  ${colHead("materiel", "Vente de matériel", "services.html#materiel")}
                  <ul class="space-y-1 -mx-3">${materiel.map((f) => item(f)).join("")}</ul>
                  <a href="services.html#accessoires" class="mt-3 block text-sm font-medium text-navy hover:underline">Accessoires</a>
                  <ul class="mt-2 flex flex-wrap gap-1.5">${accessoires.map((a) => `<li class="rounded-md bg-white px-2 py-1 text-xs text-navy/70 ring-1 ring-navy/10">${a}</li>`).join("")}</ul>
                </div>
              </div>
              <div class="flex items-center justify-between gap-4 bg-navy/[0.03] border-t border-mist px-6 py-3 text-sm">
                <span class="text-navy/60">Besoin d'aide pour choisir ? <a href="tel:+33666528336" class="font-semibold text-navy hover:underline">+33 6 66 52 83 36</a></span>
                <a href="services.html" class="font-semibold text-navy hover:underline">Tous les services →</a>
              </div>
            </div>
          </div>
        </div>
        ${navLink("faq.html", "FAQ", "faq")}
        ${navLink("contact.html", "Contact", "contact")}
      </div>

      <a href="contact.html" class="hidden lg:inline-flex btn btn-gold">Demander un devis</a>

      <button id="mobile-btn" class="lg:hidden p-2 -mr-2 text-navy" aria-label="Ouvrir le menu" aria-expanded="false">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </nav>

    <div id="mobile-menu" class="hidden lg:hidden border-t border-mist bg-white px-4 pb-5 pt-2">
      <a href="index.html" class="block rounded-lg px-3 py-3 font-medium text-navy hover:bg-mist">Accueil</a>
      <details class="group">
        <summary class="list-none cursor-pointer flex justify-between items-center rounded-lg px-3 py-3 font-medium text-navy hover:bg-mist">Services
          <svg class="w-4 h-4 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m19 9-7 7-7-7"/></svg>
        </summary>
        <div class="pl-3 pb-2 border-l-2 border-gold/60 ml-3">
          <a href="services.html#formations" class="block px-3 pt-3 pb-1 text-sm font-semibold text-navy">Formations</a>
          ${formations.map(([id, label]) => `<a href="services.html#${id}" class="block px-3 py-1.5 text-sm text-navy/65">${label}</a>`).join("")}
          <a href="services.html#interventions" class="block px-3 pt-3 pb-1 text-sm font-semibold text-navy">Interventions</a>
          ${interventions.map(([id, label]) => `<a href="services.html#${id}" class="block px-3 py-1.5 text-sm text-navy/65">${label}</a>`).join("")}
          <a href="services.html#materiel" class="block px-3 pt-3 pb-1 text-sm font-semibold text-navy">Vente de matériel</a>
          ${materiel.map(([id, label]) => `<a href="services.html#${id}" class="block px-3 py-1.5 text-sm text-navy/65">${label}</a>`).join("")}
          <a href="services.html#accessoires" class="block px-3 py-1.5 text-sm text-navy/65">Accessoires</a>
        </div>
      </details>
      <a href="faq.html" class="block rounded-lg px-3 py-3 font-medium text-navy hover:bg-mist">FAQ</a>
      <a href="contact.html" class="block rounded-lg px-3 py-3 font-medium text-navy hover:bg-mist">Contact</a>
      <a href="contact.html" class="mt-3 w-full btn btn-gold">Demander un devis</a>
    </div>
  </header>`;

  const footer = `
  <footer class="bg-navy text-white/70">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-4">
      <div class="md:col-span-2">
        <a href="index.html" class="inline-block font-logo text-3xl leading-none text-white pb-1">RCAB <span class="text-gold">Technologies</span></a>
        <p class="mt-4 max-w-sm text-sm leading-relaxed">Formations au développement, interventions en entreprise et vente de matériel informatique.</p>
      </div>
      <div>
        <p class="text-sm font-semibold text-white">Navigation</p>
        <ul class="mt-4 space-y-2 text-sm">
          <li><a href="index.html" class="hover:text-gold">Accueil</a></li>
          <li><a href="services.html" class="hover:text-gold">Services</a></li>
          <li><a href="faq.html" class="hover:text-gold">FAQ</a></li>
          <li><a href="contact.html" class="hover:text-gold">Contact</a></li>
        </ul>
      </div>
      <div>
        <p class="text-sm font-semibold text-white">Contact</p>
        <ul class="mt-4 space-y-2 text-sm">
          <li>contact@rcab-technologies.fr</li>
          <li><a href="tel:+33666528336" class="hover:text-gold">+33 6 66 52 83 36</a></li>
          <li>11 Avenue Romain Rolland<br>93200 Saint-Denis</li>
        </ul>
      </div>
    </div>
    <div class="border-t border-white/10">
      <p class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-xs text-white/50">© ${new Date().getFullYear()} RCAB Technologies — Mentions légales</p>
    </div>
  </footer>`;

  document.getElementById("site-header").outerHTML = header;
  document.getElementById("site-footer").outerHTML = footer;

  const animate = !!window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Menu déroulant Services (survol + clic + clavier)
  const dd = document.getElementById("services-dd");
  const btn = document.getElementById("services-btn");
  const menu = document.getElementById("services-menu");
  const chevron = document.getElementById("services-chevron");
  let isOpen = false, openedByHover = false, closeTimer;

  const setOpen = (open) => {
    clearTimeout(closeTimer);
    if (open === isOpen) return;
    isOpen = open;
    btn.setAttribute("aria-expanded", String(open));
    chevron.classList.toggle("rotate-180", open);
    if (open) {
      menu.classList.remove("hidden");
      if (animate) gsap.fromTo(menu, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" });
    } else {
      openedByHover = false;
      if (animate) gsap.to(menu, { opacity: 0, y: 8, duration: 0.15, ease: "power2.in", onComplete: () => { if (!isOpen) menu.classList.add("hidden"); } });
      else menu.classList.add("hidden");
    }
  };
  btn.addEventListener("click", () => {
    if (openedByHover) { openedByHover = false; return; }
    setOpen(!isOpen);
  });
  dd.addEventListener("mouseenter", () => { if (!isOpen) openedByHover = true; setOpen(true); });
  dd.addEventListener("mouseleave", () => { closeTimer = setTimeout(() => setOpen(false), 150); });
  document.addEventListener("click", (e) => { if (!dd.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });

  // Menu mobile
  const mBtn = document.getElementById("mobile-btn");
  const mMenu = document.getElementById("mobile-menu");
  mBtn.addEventListener("click", () => {
    const open = mMenu.classList.toggle("hidden") === false;
    mBtn.setAttribute("aria-expanded", String(open));
    if (open && animate) gsap.from(mMenu.children, { opacity: 0, y: -6, duration: 0.3, stagger: 0.04, ease: "power2.out" });
  });
})();
