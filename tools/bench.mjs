import { chromium } from "playwright"; import fs from "fs";
const sites={cegelec:"https://www.vinci-energies.ma/que-faisons-nous/nos-marques/cegelec/",eiffage:"https://www.eiffageenergiesystemes.com/",equans:"https://www.equans.fr/",spie:"https://www.spie.com/fr"};
fs.mkdirSync("../_private/benchmarks",{recursive:true});
const b=await chromium.launch();
for(const [k,u] of Object.entries(sites)){
 for(const [vk,vp] of [["d",{width:1440,height:900}],["m",{width:390,height:844}]]){
  const p=await b.newPage({viewport:vp, locale:"fr-FR", userAgent:"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36"});
  try{ const r=await p.goto(u,{waitUntil:"domcontentloaded",timeout:45000}); await p.waitForTimeout(4000);
   await p.screenshot({path:`../_private/benchmarks/${k}_${vk}.jpg`,quality:60,type:"jpeg"});
   await p.screenshot({path:`../_private/benchmarks/${k}_${vk}_full.jpg`,quality:50,type:"jpeg",fullPage:true});
   console.log(k,vk,r&&r.status());
  }catch(e){console.log(k,vk,"FAIL",e.message.slice(0,100))}
  await p.close();
 }}
await b.close();
