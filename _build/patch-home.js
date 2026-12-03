/* Aplica uma vez: link do CSS, marcadores da secao, traducoes e lang no <html>. */
const fs = require("fs"), path = require("path");
const f = path.join(__dirname, "..", "index.html");
let h = fs.readFileSync(f, "utf8");
if (h.includes("thoughts:start")) { console.log("ja aplicado"); process.exit(0); }

h = h.replace('<link rel="stylesheet" href="style.css?v=16">', '<link rel="stylesheet" href="style.css?v=17">\n  <link rel="stylesheet" href="thoughts.css?v=1">');

const i = h.indexOf("</section>", h.indexOf('id="experiments"')) + "</section>".length;
h = h.slice(0, i) + "\n\n      <!-- thoughts:start -->\n      <!-- thoughts:end -->" + h.slice(i);

const tr = { pt: "Pensamentos", en: "Thoughts", es: "Pensamientos", zh: "想法" };
for (const l of Object.keys(tr)) {
  const re = new RegExp("(\\r?\\n\\s*" + l + ": \\{\\r?\\n)");
  if (!re.test(h)) throw new Error("bloco de traducao nao achado: " + l);
  h = h.replace(re, '$1        thoughts_title: "' + tr[l] + '",\n');
}
const a = 'document.documentElement.lang = htmlLang[lang] || "pt-BR";';
if (!h.includes(a)) throw new Error("applyLanguage nao achado");
h = h.replace(a, a + "\n      document.documentElement.dataset.lang = lang;");

fs.writeFileSync(f, h, "utf8");
console.log("ok");
