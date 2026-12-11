// Animations GSAP sobres. Sans GSAP ou avec « réduire les animations », le site reste statique et lisible.
(function () {
  if (!window.gsap) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Bandeau d'accueil : texte puis visuel
  const hero = document.querySelectorAll("[data-hero] > *");
  if (hero.length) gsap.from(hero, { y: 24, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, delay: 0.1 });
  const side = document.querySelectorAll("[data-hero-side] > *");
  if (side.length) gsap.from(side, { y: 30, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.12, delay: 0.35, clearProps: "transform" });

  // Photo du bandeau d'accueil : dévoilement + léger dézoom
  const heroImg = document.querySelector("[data-hero-img]");
  if (heroImg) {
    gsap.from(heroImg, { clipPath: "inset(12% 12% 12% 12% round 16px)", opacity: 0, duration: 1.1, ease: "power3.out", delay: 0.2 });
    gsap.from(heroImg.querySelector("img"), { scale: 1.18, duration: 1.6, ease: "power2.out", delay: 0.2 });
  }

  // Mosaïque de photos (page Services) : dévoilement de bas en haut, en cascade
  const mosaic = gsap.utils.toArray("[data-mosaic]");
  if (mosaic.length) {
    gsap.from(mosaic, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.1, ease: "power4.out", stagger: 0.15, delay: 0.2 });
    gsap.from(mosaic.map((m) => m.querySelector("img")), { scale: 1.3, duration: 1.6, ease: "power2.out", stagger: 0.15, delay: 0.2 });
  }

  // Décors, surlignages jaunes et cartes flottantes des en-têtes
  const deco = gsap.utils.toArray("[data-hero-deco]");
  if (deco.length) gsap.from(deco, { scale: 0.6, opacity: 0, duration: 0.8, ease: "back.out(1.6)", stagger: 0.1, delay: 0.6 });
  const highlights = gsap.utils.toArray("[data-highlight]");
  if (highlights.length) gsap.from(highlights, { scaleX: 0, transformOrigin: "left center", duration: 0.8, ease: "power3.inOut", delay: 0.7 });
  const floats = gsap.utils.toArray("[data-float]");
  if (floats.length) {
    gsap.from(floats, { y: 30, opacity: 0, duration: 0.7, ease: "back.out(1.7)", stagger: 0.15, delay: 0.9 });
    floats.forEach((el, i) =>
      gsap.to(el, { y: i % 2 ? 8 : -8, duration: 2.6 + i * 0.4, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.8 })
    );
  }

  // Chiffres animés
  gsap.utils.toArray("[data-count]").forEach((el) => {
    const o = { v: 0 };
    gsap.to(o, { v: parseFloat(el.dataset.count), duration: 1.6, ease: "power2.out", delay: 0.5, onUpdate: () => { el.textContent = Math.round(o.v); } });
  });

  if (!window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // Cartes et blocs qui glissent en douceur au défilement
  gsap.set("[data-reveal]", { y: 28, opacity: 0 });
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%",
    once: true,
    onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 0.7, ease: "power2.out", stagger: 0.08, clearProps: "transform" }),
  });

  // Cartes de services : entrée en cascade, photo dévoilée, puis inclinaison 3D qui suit la souris
  const services = gsap.utils.toArray("[data-service]");
  if (services.length) {
    gsap.set(services, { transformPerspective: 1000 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: "[data-services]", start: "top 80%" } });
    tl.from(services, { y: 90, rotationX: 12, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.15 })
      .from(services.map((c) => c.querySelector("[data-service-img]")), { scale: 1.35, duration: 1.4, ease: "power2.out", stagger: 0.15, clearProps: "transform" }, 0)
      .from(services.map((c) => c.querySelector("[data-service-line]")), { width: 0, duration: 0.8, ease: "power2.out", stagger: 0.15, clearProps: "width" }, 0.5);

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      services.forEach((card) => {
        const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" });
        const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" });
        card.addEventListener("pointermove", (e) => {
          const r = card.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 10);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
        });
        card.addEventListener("pointerleave", () => { rx(0); ry(0); });
      });
    }
  }

  // Soulignements jaunes progressifs sous les titres
  gsap.utils.toArray("[data-underline]").forEach((el) =>
    gsap.from(el, { scaleX: 0, transformOrigin: "left center", duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 92%" } })
  );
})();
