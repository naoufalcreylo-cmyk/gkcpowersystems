import * as mupdf from "mupdf";
import fs from "fs"; import path from "path"; import crypto from "crypto";
const src = "../sources"; const out = "../_private/extracted"; fs.mkdirSync(out,{recursive:true});
const pdfs = {CF:"GKC_POWER_SYSTEMS_Courant_Fort.pdf", FL:"GKC_POWER_SYSTEMS_PRESENTATION_FLUIDE.pdf", PRO:"GKC_POWER_SYSTEMS_Presentation_Professionnelle.pdf"};
const seen = new Map(); const rows=[];
for (const [k,f] of Object.entries(pdfs)) {
  const doc = mupdf.Document.openDocument(fs.readFileSync(path.join(src,f)), "application/pdf");
  const n = doc.countPages();
  for (let i=0;i<n;i++){
    const page = doc.loadPage(i); let idx=0;
    const dev = new mupdf.Device({ fillImage(image, ctm){ 
      idx++; const w=image.getWidth(), h=image.getHeight();
      let pix = image.toPixmap(); 
      if (pix.getColorSpace() && pix.getColorSpace().getName && pix.getColorSpace().getName()!=="DeviceRGB") { try{ pix = pix.convertToColorSpace(mupdf.ColorSpace.DeviceRGB);}catch(e){} }
      const png = pix.asPNG(); const hash = crypto.createHash("md5").update(png).digest("hex").slice(0,10);
      const dispW = Math.hypot(ctm[0],ctm[1]), dispH=Math.hypot(ctm[2],ctm[3]);
      const name = `${k}_p${String(i+1).padStart(2,"0")}_${idx}_${w}x${h}.png`;
      const dup = seen.get(hash);
      if (!dup) { fs.writeFileSync(path.join(out,name), png); seen.set(hash,name); }
      rows.push({pdf:k,page:i+1,idx,w,h,disp:`${dispW.toFixed(0)}x${dispH.toFixed(0)}`,file: dup?`DUP of ${dup}`:name, rot: (Math.abs(ctm[1])>0.01? "rotated":"")});
    }});
    page.run(dev, mupdf.Matrix.identity); dev.close();
  }
}
fs.writeFileSync(path.join(out,"_index.json"), JSON.stringify(rows,null,1));
for (const r of rows) console.log(r.pdf,r.page,r.idx,`${r.w}x${r.h}`,"disp",r.disp,r.rot,r.file.startsWith("DUP")?r.file:"");
