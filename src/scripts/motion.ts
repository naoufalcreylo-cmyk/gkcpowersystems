/**
 * Moteur d'animation du site. Tout le contenu est visible sans JavaScript et avec
 * « réduire les animations » : les effets ne s'ajoutent que si l'utilisateur les accepte.
 *
 * - Défilement fluide (Lenis)
 * - [data-words] : titres révélés mot à mot
 * - [data-reveal] : blocs en fondu + translation
 * - [data-clip] : images dévoilées de bas en haut
 * - [data-parallax="0.12"] : décalage vertical proportionnel au défilement
 * - [data-progress] : barre de progression de lecture
 * - [data-circuit] : câble SVG dessiné au fil du défilement, avec l'impulsion lumineuse
 * - [data-hscroll] : galerie horizontale épinglée (ordinateur)
 */
import Lenis from "lenis";

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
let lenis: Lenis | null = null;
const ticks: ((y: number) => void)[] = [];
const onScroll = (fn: (y: number) => void) => ticks.push(fn);

if (!reduce) {
  root.classList.add("motion");
  lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 3), smoothWheel: true });
  (window as unknown as { lenis: Lenis }).lenis = lenis;
  const raf = (t: number) => { lenis!.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  lenis.on("scroll", () => ticks.forEach((f) => f(scrollY)));
  // Ancres internes : défilement fluide, focus conservé pour le clavier.
  document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!a || a.origin !== location.origin || a.pathname !== location.pathname || !a.hash) return;
    const t = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!t) return;
    e.preventDefault(); history.pushState(null, "", a.hash);
    lenis!.scrollTo(t, { offset: -110 }); t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true });
  });
} else {
  addEventListener("scroll", () => ticks.forEach((f) => f(scrollY)), { passive: true });
}

/* ── Titres mot à mot ── */
document.querySelectorAll<HTMLElement>("[data-words]").forEach((el) => {
  if (reduce) return;
  const walk = (n: Node): Node[] => {
    if (n.nodeType === 3) return (n.textContent ?? "").split(/(\s+)/).map((w) => {
      if (!w.trim()) return document.createTextNode(w);
      const o = document.createElement("span"); o.className = "w"; const i = document.createElement("span"); i.textContent = w; o.append(i); return o;
    });
    if (n.nodeType === 1 && (n as Element).tagName !== "BR") { const c = (n as Element).cloneNode(false) as Element; [...n.childNodes].flatMap(walk).forEach((x) => c.append(x)); return [c]; }
    return [n.cloneNode(true)];
  };
  const label = el.textContent?.replace(/\s+/g, " ").trim() ?? "";
  const kids = [...el.childNodes].flatMap(walk); el.replaceChildren(...kids);
  el.setAttribute("aria-label", label);
  el.querySelectorAll<HTMLElement>(".w").forEach((w, i) => { w.setAttribute("aria-hidden", "true"); w.style.setProperty("--i", String(i)); });
  el.classList.add("words");
});

/* ── Apparitions au défilement ── */
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px", threshold: 0.01 });
// Un élément entièrement masqué par clip-path n'est jamais vu comme visible : on observe son parent.
const clipIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { (e.target as HTMLElement & { _clip?: Element[] })._clip?.forEach((c) => c.classList.add("in")); clipIO.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px", threshold: 0.01 });
if (!reduce) {
  document.querySelectorAll("[data-reveal], .words").forEach((el) => { el.classList.add("pre"); io.observe(el); });
  document.querySelectorAll<HTMLElement>("[data-clip]").forEach((el) => { el.classList.add("pre"); const p = el.parentElement as HTMLElement & { _clip?: Element[] }; (p._clip ??= []).push(el); clipIO.observe(p); });
}

/* ── Parallaxe ── */
const par = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
if (!reduce && par.length) {
  const run = () => { const h = innerHeight; par.forEach((el) => { const r = el.parentElement!.getBoundingClientRect(); if (r.bottom < -200 || r.top > h + 200) return; const k = parseFloat(el.dataset.parallax || "0.1"); el.style.transform = `translate3d(0, ${((r.top + r.height / 2 - h / 2) * -k).toFixed(1)}px, 0) scale(${1 + Math.abs(k) * 1.4})`; }); };
  onScroll(run); run(); addEventListener("resize", run);
}

/* ── Barre de progression ── */
const bar = document.querySelector<HTMLElement>("[data-progress]");
if (bar) { const run = () => { const m = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${m > 0 ? Math.min(1, scrollY / m) : 0})`; }; onScroll(run); run(); }

/* ── Câble de courant ── */
const circuit = document.querySelector<HTMLElement>("[data-circuit]");
if (circuit) {
  const svg = circuit.querySelector("svg")!, path = svg.querySelector<SVGPathElement>(".c-line")!, ghost = svg.querySelector<SVGPathElement>(".c-ghost")!, spark = svg.querySelector<SVGGElement>(".c-spark")!;
  const nodes = [...document.querySelectorAll<HTMLElement>("[data-node]")];
  let len = 0, top = 0;
  const build = () => {
    const box = circuit.getBoundingClientRect(); top = box.top + scrollY; const W = box.width, H = box.height;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const g = parseFloat(getComputedStyle(root).getPropertyValue("--gutter")) || 40; const side = W > 1512 ? (W - 1400) / 4 : Math.max(16, Math.min(g / 2, 30)); const narrow = W < 760, xs = narrow ? [18, 18] : [side, W - side];
    // Le câble rejoint chaque nœud (repère de section), alternant gauche et droite, avec des coudes à 90° adoucis.
    const pts = nodes.map((n, i) => { const r = n.getBoundingClientRect(); return { x: narrow ? 18 : (n.dataset.node === "r" ? xs[1] : n.dataset.node === "l" ? xs[0] : xs[i % 2]), y: r.top + scrollY - top + r.height / 2 }; });
    let d = `M ${pts[0]?.x ?? xs[0]} 0`;
    pts.forEach((p, i) => { const prev = i ? pts[i - 1] : { x: p.x, y: 0 }; if (prev.x === p.x) { d += ` L ${p.x} ${p.y}`; return; } const my = Math.max(prev.y + 60, p.y - 70), rr = 36, dir = p.x > prev.x ? 1 : -1; d += ` L ${prev.x} ${my - rr} Q ${prev.x} ${my} ${prev.x + rr * dir} ${my} L ${p.x - rr * dir} ${my} Q ${p.x} ${my} ${p.x} ${my + rr} L ${p.x} ${p.y}`; });
    d += ` L ${pts.at(-1)?.x ?? xs[0]} ${H}`;
    path.setAttribute("d", d); ghost.setAttribute("d", d); len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`; nodes.forEach((n, i) => n.style.setProperty("--nx", `${pts[i].x}px`));
    draw();
  };
  const draw = () => {
    if (!len) return;
    const head = Math.min(len, Math.max(0, scrollY + innerHeight * 0.62 - top));
    // Longueur parcourue ≈ hauteur atteinte : recherche par dichotomie du point du câble à cette hauteur.
    let lo = 0, hi = len; for (let k = 0; k < 18; k++) { const mid = (lo + hi) / 2; if (path.getPointAtLength(mid).y < head) lo = mid; else hi = mid; }
    const p = path.getPointAtLength(lo);
    path.style.strokeDashoffset = `${len - lo}`;
    spark.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
    nodes.forEach((n) => n.classList.toggle("lit", n.getBoundingClientRect().top + scrollY - top < head + 4));
  };
  if (reduce) { circuit.classList.add("static"); }
  const ro = new ResizeObserver(() => build()); ro.observe(document.body);
  onScroll(draw); addEventListener("load", build); build();
}

/* ── Galerie horizontale épinglée ── */
document.querySelectorAll<HTMLElement>("[data-hscroll]").forEach((wrap) => {
  const track = wrap.querySelector<HTMLElement>("[data-track-x]")!;
  const mq = matchMedia("(min-width: 1001px)");
  const size = () => { if (!mq.matches || reduce) { wrap.style.height = ""; track.style.transform = ""; return; } wrap.style.height = `${track.scrollWidth - innerWidth + innerHeight * 1.1}px`; };
  const run = () => { if (!mq.matches || reduce) return; const r = wrap.getBoundingClientRect(), max = track.scrollWidth - innerWidth; const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); track.style.transform = `translate3d(${(-p * max).toFixed(1)}px,0,0)`; wrap.style.setProperty("--p", p.toFixed(3)); };
  size(); run(); addEventListener("resize", () => { size(); run(); }); addEventListener("load", () => { size(); run(); }); onScroll(run);
  // Navigation clavier : le focus d'une carte la ramène dans le champ.
  track.addEventListener("focusin", (e) => { if (!mq.matches || reduce) return; const c = (e.target as HTMLElement).closest<HTMLElement>("[data-card]"); if (!c) return; const i = [...track.children].indexOf(c), n = track.children.length; const r = wrap.getBoundingClientRect(); const y = scrollY + r.top + (r.height - innerHeight) * (n > 1 ? i / (n - 1) : 0); lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y); });
});

export { lenis };
