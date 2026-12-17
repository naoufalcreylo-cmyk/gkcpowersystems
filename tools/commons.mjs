import fs from "fs"; import sharp from "sharp";
const qs = process.argv.slice(3); const tag=process.argv[2];
const UA={"User-Agent":"GKC-site-build/1.0 (local preview tool)"};
const all=[];
for(const q of qs){
  const u=new URL("https://commons.wikimedia.org/w/api.php");
  Object.entries({action:"query",format:"json",generator:"search",gsrsearch:q,gsrnamespace:"6",gsrlimit:"40",prop:"imageinfo",iiprop:"url|size|extmetadata|mime",iiurlwidth:"480",iiextmetadatafilter:"LicenseShortName|Artist|Credit"}).forEach(([k,v])=>u.searchParams.set(k,v));
  await new Promise(r=>setTimeout(r,3000)); let txt=await (await fetch(u,{headers:UA})).text(); if(txt.startsWith("You are")){await new Promise(r=>setTimeout(r,20000)); txt=await (await fetch(u,{headers:UA})).text();} const j=JSON.parse(txt);
  for(const p of Object.values(j.query?.pages||{})){const i=p.imageinfo[0]; if(!/jpeg|png/.test(i.mime)) continue; if(Math.max(i.width,i.height)<2400) continue; const lic=i.extmetadata?.LicenseShortName?.value||""; if(/fair|non-free/i.test(lic)) continue; if(all.find(a=>a.title===p.title)) continue; all.push({title:p.title,w:i.width,h:i.height,lic,artist:(i.extmetadata?.Artist?.value||"").replace(/<[^>]+>/g,"").slice(0,60),url:i.url,thumb:i.thumburl,page:i.descriptionurl,q});}
}
fs.mkdirSync("cm",{recursive:true}); fs.writeFileSync(`cm/${tag}.json`,JSON.stringify(all,null,1));
const cols=5,tw=300,th=210; const comps=[];
for(let n=0;n<all.length;n++){ const a=all[n]; try{await new Promise(r=>setTimeout(r,400)); const buf=Buffer.from(await (await fetch(a.thumb,{headers:UA})).arrayBuffer()); const t=await sharp(buf).resize(tw,th,{fit:"cover"}).toBuffer(); const x=(n%cols)*(tw+6),y=Math.floor(n/cols)*(th+26); comps.push({input:t,left:x,top:y}); comps.push({input:Buffer.from(`<svg width="${tw}" height="22"><rect width="100%" height="100%" fill="#000"/><text x="4" y="16" font-size="13" fill="#fff" font-family="Arial">${n} ${a.w}x${a.h} ${a.lic.replace(/&/g,"")}</text></svg>`),left:x,top:y+th+2});}catch(e){} }
const H=Math.ceil(all.length/cols)*(th+26)||10;
await sharp({create:{width:cols*(tw+6),height:H,channels:3,background:"#fff"}}).composite(comps).jpeg({quality:75}).toFile(`../_private/contact-sheets/commons_${tag}.jpg`);
console.log(all.length); all.forEach((a,n)=>console.log(n,a.w+"x"+a.h,a.lic,"|",a.title.slice(5,80)));
