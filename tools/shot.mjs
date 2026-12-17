// usage: node shot.mjs <path> <w>x<h> [full] [name] [js:off]
import { chromium } from "playwright"; import fs from "fs";
const [path="/", size="1440x900", full="", name="", jsoff=""] = process.argv.slice(2);
const [w,h]=size.split("x").map(Number);
const base=process.env.BASE||"http://127.0.0.1:4380";
fs.mkdirSync("../private/screens",{recursive:true});
const b=await chromium.launch();
const p=await b.newPage({viewport:{width:w,height:h}, reducedMotion: "reduce", deviceScaleFactor: w<500?2:1, javaScriptEnabled: jsoff!=="js:off"});
const errs=[]; p.on("console",m=>{if(m.type()==="error")errs.push(m.text())}); p.on("pageerror",e=>errs.push(e.message));
await p.goto(base+path,{waitUntil:"networkidle"});
await p.evaluate(async()=>{ for(const i of document.images){ i.loading="eager"; } await Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r}))); });
const ov = await p.evaluate(()=>document.documentElement.scrollWidth - window.innerWidth);
const out=`../private/screens/${name||(path.replace(/\//g,"_")||"home")+"_"+size+(full?"_full":"")}.jpg`;
await p.screenshot({path:out,fullPage:!!full,type:"jpeg",quality:72});
console.log(out, "overflowX:",ov, errs.length?("ERR "+errs.join(" | ")):"");
await b.close();
