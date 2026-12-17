import fs from "fs"; import sharp from "sharp";
const [tag, ...cs] = process.argv.slice(2); const UA = { "User-Agent": "Mozilla/5.0 image-search-script" };
const zz = (s) => new Promise(r => setTimeout(r, s * 1000)); const all = [];
for (const c of cs) { const u = new URL("https://commons.wikimedia.org/w/api.php");
  Object.entries({ action: "query", format: "json", generator: "categorymembers", gcmtitle: "Category:" + c, gcmtype: "file", gcmlimit: "60", prop: "imageinfo", iiprop: "url|size|extmetadata|mime", iiurlwidth: "330", iiextmetadatafilter: "LicenseShortName|Artist" }).forEach(([k, v]) => u.searchParams.set(k, v));
  let j = {}; for (let k = 0; k < 4; k++) { const t = await (await fetch(u, { headers: UA })).text(); try { j = JSON.parse(t); if (!j.error) break; } catch { } await zz(20); }
  let n = 0; for (const p of Object.values(j.query?.pages || {})) { const i = p.imageinfo?.[0]; if (!i || !/jpeg/.test(i.mime) || i.width < 2400 || i.width < i.height || n > 17) continue; n++; all.push({ title: p.title, w: i.width, h: i.height, lic: i.extmetadata?.LicenseShortName?.value || "", artist: (i.extmetadata?.Artist?.value || "").replace(/<[^>]+>/g, "").trim().slice(0, 80), url: i.url, thumb: i.thumburl, page: i.descriptionurl, c }); }
  console.log(c, n); await zz(2); }
fs.writeFileSync(`cm/c_${tag}.json`, JSON.stringify(all, null, 1));
const cols = 7, tw = 280, th = 185, comps = [];
for (let n = 0; n < all.length; n++) { const a = all[n]; await zz(.7); try { const r = await fetch(a.thumb, { headers: UA }); if (!r.ok) { await zz(5); continue; } const t = await sharp(Buffer.from(await r.arrayBuffer())).resize(tw, th, { fit: "cover" }).toBuffer(); const left = (n % cols) * (tw + 4), top = Math.floor(n / cols) * (th + 22);
  comps.push({ input: t, left, top }, { input: Buffer.from(`<svg width="${tw}" height="18"><rect width="100%" height="100%"/><text x="3" y="14" font-size="12" fill="#fff" font-family="Arial">${n} ${a.w}x${a.h} ${a.lic}</text></svg>`), left, top: top + th }); } catch { } }
await sharp({ create: { width: cols * (tw + 4), height: Math.ceil(all.length / cols) * (th + 22) || 10, channels: 3, background: "#fff" } }).composite(comps).jpeg({ quality: 76 }).toFile(`../private/contact-sheets/c_${tag}.jpg`); console.log(tag, all.length);
