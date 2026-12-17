// Recette automatisée. Usage : node qa.mjs [base]  (défaut http://127.0.0.1:4381)
import { chromium } from "playwright";
import fs from "fs";

const BASE = process.argv[2] || "http://127.0.0.1:4381";
const routes = ["/", "/expertises/", "/expertises/courant-fort/", "/expertises/courant-faible/", "/expertises/fluides/", "/realisations/", "/realisations/pompage-tanger/", "/realisations/diagnostic-electrique/", "/realisations/climatisation/", "/secteurs/", "/entreprise/", "/contact/", "/page-inexistante/"];
const sizes = [[360, 740], [390, 844], [768, 1024], [1440, 900], [1920, 1080]];
const out = [];
const log = (...a) => { const s = a.join(" "); out.push(s); console.log(s); };
let fails = 0;
const check = (ok, msg) => { if (!ok) fails++; log(ok ? "  OK  " : "  KO  ", msg); };

const browser = await chromium.launch();

// 1. Routes × tailles : statut, débordement, images, titre/description uniques, h1 unique, cibles tactiles
log("== Routes et tailles");
const titles = new Map(), links = new Set();
for (const [w, h] of sizes) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error" && !/404/.test(m.text())) errors.push(m.text()); });
  for (const r of routes) {
    const res = await page.goto(BASE + r, { waitUntil: "networkidle" });
    const st = res.status();
    await page.evaluate(async () => { for (const i of document.images) { i.loading = "eager"; } await Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((ok) => { i.onload = i.onerror = ok; }))); });
    const d = await page.evaluate(() => {
      const over = document.documentElement.scrollWidth - window.innerWidth;
      const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.offsetParent !== null).map((i) => i.currentSrc || i.src);
      const noAlt = [...document.images].filter((i) => !i.hasAttribute("alt")).length;
      const h1 = document.querySelectorAll("h1").length;
      const small = [...document.querySelectorAll("a[href], button, input, select, textarea, [role=tab]")].filter((el) => {
        const b = el.getBoundingClientRect(); if (!b.width || !b.height) return false;
        const cs = getComputedStyle(el); if (cs.visibility === "hidden") return false;
        // Les liens dans un paragraphe sont exemptés (WCAG 2.5.8, exception « en ligne »).
        const inline = cs.display === "inline" && el.closest("p, li, dd, address, figcaption");
        return !inline && b.height < 44 && b.width < 44 ? true : (!inline && b.height < 24);
      }).map((el) => (el.textContent || el.getAttribute("aria-label") || el.tagName).trim().slice(0, 30));
      const hrefs = [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href"));
      return { over, broken, noAlt, h1, small, hrefs, title: document.title, desc: document.querySelector("meta[name=description]")?.content, lang: document.documentElement.lang, robots: document.querySelector("meta[name=robots]")?.content };
    });
    d.hrefs.forEach((x) => links.add(x));
    if (w === 1440) titles.set(r, d.title);
    const bad = d.over > 0 || d.broken.length || d.noAlt || d.h1 !== 1 || (r !== "/page-inexistante/" && st !== 200);
    if (bad || d.small.length) log(`${w}x${h} ${r} [${st}] overflow=${d.over} broken=${d.broken.length} noAlt=${d.noAlt} h1=${d.h1} small=${JSON.stringify(d.small.slice(0, 6))}`);
    if (bad) fails++;
    if (w === 390 && r === "/") log(`  lang=${d.lang} robots=${d.robots}`);
  }
  check(errors.length === 0, `${w}px : aucune erreur JS ${errors.slice(0, 3).join(" | ")}`);
  await ctx.close();
}
check(new Set(titles.values()).size === titles.size, "titres uniques");

// 2. Liens internes
log("== Liens internes");
for (const l of links) {
  if (!l.startsWith("/") || l.startsWith("//")) continue;
  const res = await fetch(BASE + l.split("#")[0]);
  if (res.status !== 200) check(false, `lien ${l} → ${res.status}`);
}
log(`  ${[...links].filter((l) => l.startsWith("/")).length} liens internes vérifiés`);

// 3. Interactions
log("== Interactions");
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  const trig = p.locator("[data-disclosure-trigger]");
  await trig.click();
  check(await trig.getAttribute("aria-expanded") === "true", "menu Expertises s'ouvre au clic");
  check(await p.locator("#nav-expertises").isVisible(), "panneau Expertises visible");
  await p.keyboard.press("Escape");
  check(await trig.getAttribute("aria-expanded") === "false", "Échap ferme le panneau");
  check(await p.evaluate(() => document.activeElement?.hasAttribute("data-disclosure-trigger")), "focus revient sur le déclencheur");
  await trig.focus(); await p.keyboard.press("Enter");
  check(await trig.getAttribute("aria-expanded") === "true", "Entrée ouvre le panneau au clavier");
  await p.keyboard.press("Tab");
  check(await p.evaluate(() => document.activeElement?.classList.contains("nav__sub")), "Tab entre dans les liens du panneau");
  await p.mouse.click(700, 600);
  check(await trig.getAttribute("aria-expanded") === "false", "clic extérieur ferme le panneau");
  await p.screenshot({ path: "../_private/screens/qa_menu_closed.jpg", type: "jpeg" });
  await trig.click(); await p.waitForTimeout(300);
  await p.screenshot({ path: "../_private/screens/qa_menu_expertises_1440.jpg", type: "jpeg" });
  await p.keyboard.press("Escape");

  // Séquence photo : flèches clavier
  const tab0 = p.locator("[role=tab]").first();
  await tab0.focus(); await p.keyboard.press("ArrowRight");
  const sel = await p.locator("[role=tab][aria-selected=true]").textContent();
  check(/Commander/.test(sel), "flèche droite → étape « Commander les pompes »");
  check(await p.locator("[role=tabpanel]:visible").count() === 1, "un seul panneau visible");
  await p.keyboard.press("End");
  check(/Évacuer/.test(await p.locator("[role=tab][aria-selected=true]").textContent()), "Fin → dernière étape");
  await p.locator("[role=tabpanel]:visible").scrollIntoViewIfNeeded();
  await p.screenshot({ path: "../_private/screens/qa_essay_step3_1440.jpg", type: "jpeg" });
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.goto(BASE + "/realisations/", { waitUntil: "networkidle" });
  const btn = p.locator("[data-menu-btn]");
  check(await btn.isVisible(), "bouton Menu visible en mobile");
  await btn.click(); await p.waitForTimeout(300);
  check(await btn.getAttribute("aria-expanded") === "true", "menu mobile ouvert");
  await p.screenshot({ path: "../_private/screens/qa_menu_mobile_390.jpg", type: "jpeg" });
  await p.keyboard.press("Escape");
  check(await btn.getAttribute("aria-expanded") === "false", "Échap ferme le menu mobile");
  await ctx.close();
}

// 4. Formulaire
log("== Formulaire de contact");
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  const tracked = [];
  await p.exposeFunction("__t", (d) => tracked.push(d));
  await p.addInitScript(() => window.addEventListener("gkc:track", (e) => window.__t(e.detail)));
  await p.goto(BASE + "/contact/?besoin=diagnostic&cas=diagnostic-electrique", { waitUntil: "networkidle" });
  check(await p.locator("#ctx").isVisible(), "contexte transmis affiché");
  check(await p.locator("#f-nature").inputValue() === "diagnostic", "nature présélectionnée depuis le lien");
  await p.locator("#submit").click();
  check(await p.locator("#errors").isVisible(), "résumé d'erreurs affiché");
  check(await p.evaluate(() => document.activeElement?.id === "errors"), "focus sur le résumé d'erreurs");
  check(await p.locator("[aria-invalid=true]").count() === 3, "3 champs marqués invalides");
  await p.screenshot({ path: "../_private/screens/qa_form_errors_390.jpg", type: "jpeg", fullPage: true });
  await p.locator("#errors-list a").first().click();
  check(await p.evaluate(() => document.activeElement?.id === "f-nom"), "lien d'erreur → champ concerné");
  await p.fill("#f-nom", "Test Recette");
  await p.fill("#f-contact", "0600000000");
  await p.fill("#f-besoin", "Déclenchements répétés sur un tableau divisionnaire.");
  await p.locator("#submit").click();
  check(await p.locator("#draft").isVisible(), "brouillon d'e-mail affiché (aucun envoi simulé)");
  const body = await p.locator("#draft-body").inputValue();
  check(/Diagnostiquer/.test(body) && /Test Recette/.test(body), "brouillon contient besoin et coordonnées");
  await p.screenshot({ path: "../_private/screens/qa_form_draft_390.jpg", type: "jpeg", fullPage: true });
  const leak = JSON.stringify(tracked);
  check(!/Test Recette|0600000000|Déclenchements/.test(leak), "aucune donnée personnelle dans les événements analytiques");
  log("  événements :", leak);
  await ctx.close();
}

// 5. Sans JavaScript
log("== Sans JavaScript");
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "load" });
  check(await p.locator("h1").isVisible(), "titre visible sans JS");
  check(await p.locator("[role=tabpanel]").evaluateAll((els) => els.every((e) => getComputedStyle(e).display !== "none")), "les 3 étapes de la séquence sont lisibles sans JS");
  check(await p.locator("#site-nav a[href='/expertises/']").isVisible(), "navigation accessible sans JS");
  await p.screenshot({ path: "../_private/screens/qa_nojs_390.jpg", type: "jpeg", fullPage: true });
  await ctx.close();
}

// 6. Mouvement réduit, zoom 200 %
log("== Mouvement réduit et zoom");
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  const dur = await p.evaluate(() => getComputedStyle(document.querySelector(".btn")).transitionDuration);
  check(/^0(\.0+)?1?m?s|0s/.test(dur) || parseFloat(dur) < 0.02, `transitions neutralisées (${dur})`);
  await ctx.close();
  // 200 % = 1440 px affichés comme une fenêtre de 720 px CSS
  const z = await browser.newContext({ viewport: { width: 720, height: 450 }, deviceScaleFactor: 2 });
  const zp = await z.newPage();
  for (const r of ["/", "/contact/", "/realisations/diagnostic-electrique/"]) {
    await zp.goto(BASE + r, { waitUntil: "networkidle" });
    const over = await zp.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    check(over <= 0, `zoom 200 % ${r} sans défilement horizontal`);
  }
  await zp.screenshot({ path: "../_private/screens/qa_zoom200.jpg", type: "jpeg" });
  await z.close();
}

await browser.close();
log(`\n${fails === 0 ? "TOUT EST CONFORME" : fails + " point(s) à corriger"}`);
fs.writeFileSync("../_private/qa-report.txt", out.join("\n"));
