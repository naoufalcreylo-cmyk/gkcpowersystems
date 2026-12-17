// Télécharge la sélection d'illustrations libres (Commons) et écrit un manifeste.
import fs from "fs"; import sharp from "sharp"; const UA = { "User-Agent": "Mozilla/5.0 image-search-script" }; const zz = s => new Promise(r => setTimeout(r, s * 1000));
const J = t => JSON.parse(fs.readFileSync(`cm/${t}.json`)); const S = {
 "salle-tgbt":["ov_elec",20],"armoires-orange":["ov_elec",21],"armoire-cablage":["ov_water",16],"armoires-grises":["ov_elec",39],"chemins-cables":["c_elec",4],"chemin-cables-2":["c_elec",16],
 "brassage":["c_elec",115],"camera-mur":["c_bld",19],"camera-jaune":["c_bld",22],"manometres":["ov_water",10],"manometres-2":["ov_water",19],"collecteur":["ov_water",17],"local-ventilation":["ov_water",13],"gaines":["ov_water",7],
 "station-pompage":["ov_water",21],"tuyauteries":["c_bld",180],"tuyauteries-2":["c_bld",181],"conduits-pose":["ov_elec",70],"chantier-grues":["c_bld",126],"nuit-1":["c_bld",118],"nuit-2":["c_bld",119],"nuit-3":["c_bld",120],"nuit-4":["c_bld",121],
 "skyline":["c_bld",114],"cfc":["c_bld",110],"cfc-2":["c_bld",113],"grue-ville":["c_bld",123],"lobby":["w_b",18],"atrium":["w_b",13],"couloir-hotel":["c_bld",154],"clim":["c_bld",53],"arrosage":["c_bld",87],"detecteur":["c_bld",8] };
const man = {};
for (const [k, [t, n]] of Object.entries(S)) { const a = J(t)[n]; man[k] = { title: a.title, artist: a.artist, lic: a.lic, page: a.page, w: a.w, h: a.h }; const f = `../private/illus-src/${k}.jpg`; if (fs.existsSync(f)) continue;
  for (let i = 0; i < 8; i++) { const r = await fetch(a.url, { headers: UA }); if (r.ok) { fs.writeFileSync(f, Buffer.from(await r.arrayBuffer())); break; } console.log(k, r.status); await zz(Math.min(Math.max(75, +(r.headers.get("retry-after")||0)), 240)); } await zz(35); }
fs.writeFileSync("../private/illus-src/_manifest.json", JSON.stringify(man, null, 1));
const ks = Object.keys(S).filter(k => fs.existsSync(`../private/illus-src/${k}.jpg`)); const cols = 4, tw = 470, th = 265, comps = [];
for (let i = 0; i < ks.length; i++) { const b = await sharp(`../private/illus-src/${ks[i]}.jpg`).rotate().resize(tw, th, { fit: "cover" }).toBuffer(); const left = (i % cols) * (tw + 4), top = Math.floor(i / cols) * (th + 22);
 comps.push({ input: b, left, top }, { input: Buffer.from(`<svg width="${tw}" height="18"><rect width="100%" height="100%"/><text x="3" y="14" font-size="13" fill="#fff" font-family="Arial">${ks[i]} ${man[ks[i]].w}x${man[ks[i]].h} ${man[ks[i]].lic}</text></svg>`), left, top: top + th }); }
await sharp({ create: { width: cols * (tw + 4), height: Math.ceil(ks.length / cols) * (th + 22), channels: 3, background: "#fff" } }).composite(comps).jpeg({ quality: 80 }).toFile("../private/contact-sheets/illus.jpg");
for (const k in man) console.log(k, "|", man[k].lic, "|", man[k].title.slice(0, 80), "|", man[k].artist);
