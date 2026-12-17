import sharp from "sharp"; import fs from "fs";
const dir="../_private/extracted"; const rows=JSON.parse(fs.readFileSync(dir+"/_index.json"));
const files=rows.filter(r=>!r.file.startsWith("DUP") && r.w*r.h>=40000).map(r=>r);
const per=20, cols=4, tw=380, th=260;
fs.mkdirSync("../_private/contact-sheets",{recursive:true});
for(let s=0;s*per<files.length;s++){
  const chunk=files.slice(s*per,(s+1)*per); const comps=[];
  for(let i=0;i<chunk.length;i++){
    const r=chunk[i]; const x=(i%cols)*(tw+10), y=Math.floor(i/cols)*(th+34);
    const buf=await sharp(dir+"/"+r.file).resize(tw,th,{fit:"contain",background:"#ddd"}).png().toBuffer();
    comps.push({input:buf,left:x,top:y});
    const label=`<svg width="${tw}" height="30"><rect width="100%" height="100%" fill="#111"/><text x="6" y="20" font-size="15" fill="#fff" font-family="Arial">#${s*per+i+1} ${r.pdf} p${r.page} · ${r.w}x${r.h}</text></svg>`;
    comps.push({input:Buffer.from(label),left:x,top:y+th+2});
  }
  const H=Math.ceil(chunk.length/cols)*(th+34);
  await sharp({create:{width:cols*(tw+10),height:H,channels:3,background:"#fff"}}).composite(comps).jpeg({quality:80}).toFile(`../_private/contact-sheets/sheet_${String(s+1).padStart(2,"0")}.jpg`);
}
fs.writeFileSync("../_private/contact-sheets/_numbered.json",JSON.stringify(files.map((r,i)=>({n:i+1,...r})),null,1));
console.log(files.length);
