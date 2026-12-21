import * as mupdf from "mupdf"; import fs from "fs";
const d = mupdf.Document.openDocument(fs.readFileSync(process.argv[2]), "application/pdf"); let t = "";
for (let i = 0; i < d.countPages(); i++) t += "\n--- p" + (i + 1) + "\n" + d.loadPage(i).toStructuredText().asText();
console.log(t);
