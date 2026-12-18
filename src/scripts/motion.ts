/**
 * Apparitions discrètes au défilement. Tout le contenu est visible sans JavaScript et avec
 * « réduire les animations » : la classe .motion n'est posée que si l'utilisateur accepte le mouvement.
 * - [data-reveal] : montée courte en fondu (listes, cartes)
 * - [data-fade]   : fondu seul (logos)
 * Aucun défilement forcé, aucune parallaxe.
 */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduce && "IntersectionObserver" in window) {
  document.documentElement.classList.add("motion");
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.01 });
  const vh = innerHeight;
  document.querySelectorAll("[data-reveal], [data-fade]").forEach((el) => {
    // Ce qui est déjà à l'écran au chargement ne joue pas d'apparition : rien ne clignote.
    if (el.getBoundingClientRect().top < vh * 0.9) return;
    el.classList.add("pre"); io.observe(el);
  });
}
export {};
