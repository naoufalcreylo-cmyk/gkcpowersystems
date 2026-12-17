import * as mupdf from "mupdf"; import fs from "fs";
const f = process.argv[2]; const doc = mupdf.Document.openDocument(fs.readFileSync(f), "application/pdf");
let out = ""; for (let i = 0; i < doc.countPages(); i++) { out += `\n=== p.${i+1}\n` + doc.loadPage(i).toStructuredText().asText().replace(/\n{2,}/g, "\n"); }
fs.writeFileSync(process.argv[3], out);
