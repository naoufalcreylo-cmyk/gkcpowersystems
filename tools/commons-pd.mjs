// Recherche Commons lente et respectueuse des limites. node commons2.mjs tag "req1" "req2"…
import fs from "fs"; import sharp from "sharp";
const [tag, ...qs] = process.argv.slice(2); const UA = { "User-Agent": "Mozilla/5.0 image-search-script" };
const zz = (s) => new Promise(r => setTimeout(r, s * 1000));
async function get(u) { for (let k = 0; k < 5; k++) { const r = await fetch(u, { headers: UA }); const t = await r.text(); if (r.ok && t.startsWith("{")) { const j = JSON.parse(t); if (!j.error) return j; console.log(j.error.code); } await zz(Math.max(45, +(r.headers.get("retry-after") || 0))); } return {}; }
const all = [];
for (const q of qs) {
  const u = new URL("https://commons.wikimedia.org/w/api.php");
  Object.entries({ action: "query", format: "json", generator: "search", gsrsearch: q + " filetype:bitmap filew:>2400", gsrnamespace: "6", gsrlimit: "30", prop: "imageinfo", iiprop: "url|size|extmetadata|mime", iiurlwidth: "330", iiextmetadatafilter: "LicenseShortName|Artist" }).forEach(([k, v]) => u.searchParams.set(k, v));
  const j = await get(u); let n = 0;
  for (const p of Object.values(j.query?.pages || {})) { const i = p.imageinfo?.[0]; if (!i || !/jpeg/.test(i.mime)) continue; const lic = i.extmetadata?.LicenseShortName?.value || ""; if (all.find(a => a.title === p.title) || !/CC0|Public domain|PD/i.test(lic)) continue; n++;
    all.push({ title: p.title, w: i.width, h: i.height, lic, artist: (i.extmetadata?.Artist?.value || "").replace(/<[^>]+>/g, "").trim().slice(0, 80), url: i.url, thumb: i.thumburl, page: i.descriptionurl, q }); }
  console.log(q, n); await zz(8);
}
fs.writeFileSync(`cm/w_${tag}.json`, JSON.stringify(all, null, 1));
const cols = 6, tw = 300, th = 190, comps = [];
for (let n = 0; n < all.length; n++) { const a = all[n]; await zz(1.2); try { const b = Buffer.from(await (await fetch(a.thumb, { headers: UA })).arrayBuffer()); const t = await sharp(b).resize(tw, th, { fit: "cover" }).toBuffer(); const left = (n % cols) * (tw + 4), top = Math.floor(n / cols) * (th + 24);
  comps.push({ input: t, left, top }, { input: Buffer.from(`<svg width="${tw}" height="20"><rect width="100%" height="100%"/><text x="4" y="15" font-size="13" fill="#fff" font-family="Arial">${n} ${a.w}x${a.h} ${a.lic}</text></svg>`), left, top: top + th }); } catch { } }
await sharp({ create: { width: cols * (tw + 4), height: Math.ceil(all.length / cols) * (th + 24) || 10, channels: 3, background: "#fff" } }).composite(comps).jpeg({ quality: 76 }).toFile(`../private/contact-sheets/w_${tag}.jpg`); console.log("fini", tag, all.length);
