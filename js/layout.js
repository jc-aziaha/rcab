// En-tête (barre d'infos + navigation), menu déroulant Services, menu mobile et pied de page partagés.
(function () {
  const page = document.body.dataset.page || "";

  const formations = [
    ["algorithmique", "Algorithmique"],
    ["backend", "Développement BackEnd"],
    ["frontend", "Développement FrontEnd"],
    ["bdd", "Bases de données"],
    ["docker", "Conteneurisation"],
    ["cicd", "Versioning & CI/CD"],
    ["claude-code", "Workflows Claude Code"],
  ];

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
      <a href="index.html" class="flex items-center gap-2.5 font-semibold text-navy">
        <span class="w-9 h-9 rounded-lg bg-navy text-gold grid place-items-center font-bold">R</span>
        <span>RCAB Technologies</span>
      </a>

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
          <div id="services-menu" class="hidden absolute left-1/2 -translate-x-1/2 top-full pt-5 w-[640px]">
            <div class="rounded-xl bg-white shadow-xl ring-1 ring-navy/5 grid grid-cols-5 overflow-hidden">
              <div class="col-span-3 p-6">
                <p class="text-xs font-semibold uppercase tracking-wider text-navy/50">Formations</p>
                <ul class="mt-3 space-y-0.5">
                  ${formations.map(([id, label]) => `<li><a href="services.html#${id}" class="block rounded-md px-3 py-2 text-sm text-navy hover:bg-mist">${label}</a></li>`).join("")}
                </ul>
              </div>
              <div class="col-span-2 bg-mist p-6 flex flex-col gap-5">
                <a href="services.html#interventions" class="group block">
                  <p class="text-xs font-semibold uppercase tracking-wider text-navy/50">Interventions</p>
                  <p class="mt-1.5 text-sm font-medium text-navy group-hover:underline">Audit, DevOps, IA en équipe</p>
                </a>
                <a href="services.html#materiel" class="group block">
                  <p class="text-xs font-semibold uppercase tracking-wider text-navy/50">Matériel</p>
                  <p class="mt-1.5 text-sm font-medium text-navy group-hover:underline">Ordinateurs & accessoires</p>
                </a>
                <a href="services.html" class="mt-auto text-sm font-semibold text-navy">Tous les services →</a>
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
        <div class="pl-3 pb-2">
          <a href="services.html#formations" class="block px-3 py-2 text-sm text-navy/70">Formations</a>
          <a href="services.html#interventions" class="block px-3 py-2 text-sm text-navy/70">Interventions en entreprise</a>
          <a href="services.html#materiel" class="block px-3 py-2 text-sm text-navy/70">Ordinateurs & accessoires</a>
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
        <a href="index.html" class="flex items-center gap-2.5 font-semibold text-white">
          <span class="w-9 h-9 rounded-lg bg-white/10 text-gold grid place-items-center font-bold">R</span>RCAB Technologies
        </a>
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
