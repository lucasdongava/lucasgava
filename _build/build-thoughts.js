/* Gera /thoughts (listagem + 1 pagina por post), feed.xml, sitemap.xml e a secao da home.
 * Uso: node _build/build-thoughts.js   (dentro da pasta do site). Fonte: _build/posts.json */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const SITE = "https://lucasgava.com";
const LANGS = ["pt", "en", "es", "zh"];
const LOCALE = { pt: "pt-BR", en: "en-US", es: "es-ES", zh: "zh-CN" };
const V = "11"; // trocar a cada publicacao (cache do Cloudflare)

const posts = JSON.parse(fs.readFileSync(path.join(__dirname, "posts.json"), "utf8"))
  .sort((a, b) => b.date.localeCompare(a.date));

const UI = {
  title: { pt: "Pensamentos", en: "Thoughts", es: "Pensamientos", zh: "想法" },
  lede: {
    pt: "Tecnologia que vale a pena acompanhar, com resumo, fonte e a minha leitura para quem trabalha com front-end.",
    en: "Technology worth following, with a summary, the source and my take for people working in front-end.",
    es: "Tecnología que vale la pena seguir, con resumen, fuente y mi lectura para quien trabaja con front-end.",
    zh: "值得关注的技术动态，附摘要、来源以及我对前端从业者的看法。"
  },
  back: { pt: "Pensamentos", en: "Thoughts", es: "Pensamientos", zh: "想法" },
  home: { pt: "Lucas Gava", en: "Lucas Gava", es: "Lucas Gava", zh: "Lucas Gava" },
  sources: { pt: "Referências", en: "References", es: "Referencias", zh: "参考资料" },
  take: { pt: "Minha leitura", en: "My take", es: "Mi lectura", zh: "我的看法" },
  copy: { pt: "Copiar link", en: "Copy link", es: "Copiar enlace", zh: "复制链接" },
  copied: { pt: "Link copiado", en: "Link copied", es: "Enlace copiado", zh: "已复制" },
  newer: { pt: "Mais recente", en: "Newer", es: "Más reciente", zh: "较新" },
  older: { pt: "Mais antigo", en: "Older", es: "Más antiguo", zh: "较旧" },
  more: { pt: "Ler mais", en: "Read more", es: "Leer más", zh: "阅读更多" },
  next: { pt: "Próximo", en: "Next", es: "Siguiente", zh: "下一篇" },
  back2: { pt: "Voltar", en: "Back", es: "Volver", zh: "返回" }
};

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmt = (d, l) => new Intl.DateTimeFormat(LOCALE[l], { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(d + "T12:00:00Z"));
const plain = h => h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
/* um <tag data-l="xx"> por idioma */
const multi = (tag, cls, fn) => LANGS.map(l => `<${tag}${cls ? ` class="${cls}"` : ""} data-l="${l}">${fn(l)}</${tag}>`).join("");

const HEAD_COMMON = `<meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="author" content="Lucas Gava">
  <meta name="theme-color" content="#ffffff">
  <meta property="og:site_name" content="Lucas Gava">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:image" content="${SITE}/og-v3.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${SITE}/og-v3.png">
  <link rel="alternate" type="application/rss+xml" title="Lucas Gava - Pensamentos" href="/feed.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..600&display=swap">
  <link rel="stylesheet" href="/style.css?v=18">
  <link rel="stylesheet" href="/thoughts.css?v=${V}">
  <link rel="icon" href="/icon.png" type="image/x-icon">
  <script>try{var t=localStorage.getItem("theme");if(t==="dark")document.documentElement.dataset.theme="dark";var g=localStorage.getItem("lang");if(g){document.documentElement.dataset.lang=g;document.documentElement.lang={pt:"pt-BR",en:"en",es:"es",zh:"zh-CN"}[g]||"pt-BR"}}catch(e){}</script>`;

const LANG_SELECT = `<div class="lang-select-wrapper">
    <select class="lang-select" id="lang-switcher">
      <option value="pt">português</option>
      <option value="en">english</option>
      <option value="es">español</option>
      <option value="zh">中文</option>
    </select>
  </div>`;

const SCRIPT = `<script>
    var HL = { pt: "pt-BR", en: "en", es: "es", zh: "zh-CN" };
    var sw = document.getElementById("lang-switcher");
    var saved = "pt"; try { saved = localStorage.getItem("lang") || "pt"; } catch (e) {}
    function apply(l) { document.documentElement.dataset.lang = l; document.documentElement.lang = HL[l] || "pt-BR"; }
    sw.value = saved; apply(saved);
    sw.addEventListener("change", function () { try { localStorage.setItem("lang", sw.value); } catch (e) {} apply(sw.value); });
    document.querySelectorAll("details.t-sources").forEach(function (d) {
      var sm = d.querySelector("summary"), ul = d.querySelector("ul"), run = null;
      var EASE = "cubic-bezier(.215,.61,.355,1)";
      sm.addEventListener("click", function (e) {
        e.preventDefault();
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) { d.open = !d.open; return; }
        if (run) run.cancel();
        if (!d.open) {
          d.open = true;
          var h = ul.offsetHeight;
          run = ul.animate([{ height: "0px", marginTop: "0px", opacity: 0 }, { height: h + "px", marginTop: "12px", opacity: 1 }], { duration: 320, easing: EASE });
          run.onfinish = function () { run = null; };
        } else {
          d.classList.add("closing");
          var h2 = ul.offsetHeight;
          run = ul.animate([{ height: h2 + "px", marginTop: "12px", opacity: 1 }, { height: "0px", marginTop: "0px", opacity: 0 }], { duration: 260, easing: EASE });
          run.onfinish = function () { d.open = false; d.classList.remove("closing"); run = null; };
          run.oncancel = function () { d.classList.remove("closing"); };
        }
      });
    });
    var cp = document.getElementById("copy-link");
    if (cp) cp.addEventListener("click", function () {
      var l = document.documentElement.dataset.lang || "pt";
      var done = function () { var o = cp.innerHTML; cp.textContent = cp.getAttribute("data-ok-" + l) || "ok"; setTimeout(function () { cp.innerHTML = o; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href.split("#")[0]).then(done, done); else done();
    });
  </script>
  <script src="/lang-select.js?v=2"></script>
  <script src="/theme.js?v=3" defer></script>
  <script src="/stack-hover.js?v=1" defer></script>`;

const crumbs = items => ({ "@type": "BreadcrumbList", itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x[0], item: x[1] })) });
const ld = o => `<script type="application/ld+json">\n  ${JSON.stringify(o)}\n  </script>`;

const stackRow = (p, href) => `<li class="stack-item"><a class="stack-row" href="${href}">${multi("span", "stack-meta", l => esc(fmt(p.date, l)) + " · " + esc(p.tag[l]))}${multi("span", "stack-title", l => esc(p.title[l]))}${multi("span", "stack-desc", l => esc(p.excerpt[l]))}</a></li>`;

const svgx = (inner, vb) => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid meet" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner || ""}</svg>`;
const art = p => svgx(p.art, "0 0 400 400");
const figHtml = (fg, l) => `<figure class="fig"><div class="fig-box art">${svgx(fg.svg, "0 0 640 230")}</div><figcaption>${esc(fg.caption[l])}</figcaption></figure>`;
const withFig = (html, p, l) => {
  if (p.figures) { // varias figuras: before = antes de qual <h3> (1 = primeiro)
    let out = html;
    [...p.figures].sort((a, b) => b.before - a.before).forEach(fg => {
      let idx = -1, n = 0, from = 0;
      while (n < fg.before) { idx = out.indexOf("<h3>", from); if (idx < 0) break; from = idx + 4; n++; }
      out = idx < 0 ? out + figHtml(fg, l) : out.slice(0, idx) + figHtml(fg, l) + out.slice(idx);
    });
    return out;
  }
  return p.figure ? html.replace("</p>", m => m + figHtml(p.figure, l)) : html;
};
const gi = (p, i) => (p.g != null ? p.g : i) % 7;
const card = (p, i) => `<a class="bcard" href="/thoughts/${p.slug}"><div class="thumb art" aria-hidden="true">${art(p)}</div><div class="txt"><div class="meta">${multi("span", "", l => esc(fmt(p.date, l)) + " &middot; " + esc(p.tag[l]))}</div><div><h2>${multi("span", "", l => esc(p.title[l]))}</h2><p>${multi("span", "", l => esc(p.excerpt[l]))}</p></div></div></a>`;

/* ---------- listagem ---------- */
function listing() {
  const url = SITE + "/thoughts/";
  const title = "Pensamentos - Lucas Gava | Tecnologia e front-end";
  const desc = UI.lede.pt;
  return `<!DOCTYPE html>
<html lang="pt-BR">

<head>
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${url}">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(desc)}">
  ${HEAD_COMMON}
  ${ld({ "@context": "https://schema.org", "@graph": [
    { "@type": "Blog", "@id": url + "#blog", url, name: "Pensamentos - Lucas Gava", description: desc, inLanguage: "pt-BR", publisher: { "@id": SITE + "/#person" }, blogPost: posts.map(p => ({ "@type": "BlogPosting", headline: p.title.pt, url: `${SITE}/thoughts/${p.slug}`, datePublished: p.date })) },
    crumbs([["Lucas Gava", SITE + "/"], ["Pensamentos", url]])
  ] })}
</head>

<body>
  <main class="t-main">
    <div class="layout">
      <div class="t-nav"><a href="/">${multi("span", "", l => esc(UI.home[l]))}</a></div>
      <header class="t-hero">
        <h1>${multi("span", "", l => esc(UI.title[l]))}</h1>
        <p>${multi("span", "", l => esc(UI.lede[l]))}</p>
      </header>
      <section aria-label="Posts">
        <div class="blog-grid">
          ${posts.map((p, i) => card(p, i)).join("\n          ")}
        </div>
      </section>
    </div>
  </main>

  ${LANG_SELECT}

  ${SCRIPT}
</body>

</html>
`;
}

/* ---------- post ---------- */
function postPage(p, i) {
  const url = `${SITE}/thoughts/${p.slug}`;
  const title = `${p.title.pt} - Lucas Gava`;
  const desc = p.excerpt.pt;
  const newer = posts[i - 1], older = posts[i + 1];
  const sources = (p.sources || []).length ? `<details class="t-sources"><summary>${multi("span", "", l => esc(UI.sources[l]))}<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5 12 15.5 18 9.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></summary><ul>${p.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>${s.date ? " (" + esc(s.date) + ")" : ""}</li>`).join("")}</ul></details>` : "";
  const take = p.take ? `<h3>${multi("span", "", l => esc(UI.take[l]))}</h3>${multi("blockquote", "", l => plain(p.take[l]) && esc(plain(p.take[l])))}` : "";
  const pager = (newer || older) ? `<nav class="t-pager" aria-label="Posts">${older ? `<a href="/thoughts/${older.slug}" rel="prev"><span class="pl">${multi("span", "", l => esc(UI.older[l]))}</span><span class="pt">${multi("span", "", l => esc(older.title[l]))}</span></a>` : "<span></span>"}${newer ? `<a href="/thoughts/${newer.slug}" rel="next"><span class="pl">${multi("span", "", l => esc(UI.newer[l]))}</span><span class="pt">${multi("span", "", l => esc(newer.title[l]))}</span></a>` : ""}</nav>` : "";
  const copyAttrs = LANGS.map(l => `data-ok-${l}="${esc(UI.copied[l])}"`).join(" ");
  return `<!DOCTYPE html>
<html lang="pt-BR">

<head>
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${url}">
  <meta property="article:published_time" content="${p.date}">
  <meta property="article:author" content="Lucas Gava">
  <meta property="article:tag" content="${esc(p.tag.pt)}">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(desc)}">
  ${HEAD_COMMON}
  ${ld({ "@context": "https://schema.org", "@graph": [
    { "@type": "BlogPosting", "@id": url + "#post", mainEntityOfPage: url, headline: p.title.pt, description: desc, inLanguage: "pt-BR", datePublished: p.date, dateModified: p.updated || p.date, image: SITE + "/og-v3.png", author: { "@id": SITE + "/#person" }, publisher: { "@id": SITE + "/#person" }, keywords: p.tag.pt, articleBody: plain(p.body.pt), isPartOf: { "@id": SITE + "/thoughts/#blog" }, workTranslation: ["en", "es", "zh"].map(l => ({ "@type": "BlogPosting", inLanguage: HTMLLANG(l), headline: p.title[l] })) },
    crumbs([["Lucas Gava", SITE + "/"], ["Pensamentos", SITE + "/thoughts/"], [p.title.pt, url]])
  ] })}
</head>

<body>
  <main class="t-main">
    <article class="layout t-wrap">
      <div class="post-col">
        <div class="t-nav"><a href="/thoughts/">${multi("span", "", l => esc(UI.back[l]))}</a>${newer ? `<a href="/thoughts/${newer.slug}" rel="next">${multi("span", "", l => esc(UI.next[l]))}</a>` : (older ? `<a href="/thoughts/${older.slug}" rel="prev">${multi("span", "", l => esc(UI.older[l]))}</a>` : "")}</div>
        <h1 class="post-title">${multi("span", "", l => esc(p.title[l]))}</h1>
      </div>
      <div class="post-cover"><div class="img art" role="img" aria-label="${esc(p.title.pt)}">${art(p)}</div></div>
      ${LANGS.map(l => `<div class="post-col prose" data-l="${l}" lang="${HTMLLANG(l)}">${withFig(p.body[l], p, l)}</div>`).join("\n      ")}
      <div class="post-col">
        ${sources}
        <div class="byline"><span class="who">Lucas Gava</span><time class="when" datetime="${p.date}">${multi("span", "", l => esc(fmt(p.date, l)))} &middot; ${multi("span", "", l => esc(p.tag[l]))}</time><button type="button" class="t-copy" id="copy-link" ${copyAttrs}>${multi("span", "", l => esc(UI.copy[l]))}</button></div>
        ${pager}
      </div>
    </article>
  </main>

  ${LANG_SELECT}

  ${SCRIPT}
</body>

</html>
`;
}
function HTMLLANG(l) { return { pt: "pt-BR", en: "en", es: "es", zh: "zh-CN" }[l]; }

/* ---------- feed, sitemap, home ---------- */
function feed() {
  const items = posts.map(p => `  <item>
    <title>${esc(p.title.pt)}</title>
    <link>${SITE}/thoughts/${p.slug}</link>
    <guid isPermaLink="true">${SITE}/thoughts/${p.slug}</guid>
    <pubDate>${new Date(p.date + "T12:00:00Z").toUTCString()}</pubDate>
    <description>${esc(p.excerpt.pt)}</description>
  </item>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>Lucas Gava - Pensamentos</title>
  <link>${SITE}/thoughts/</link>
  <description>${esc(UI.lede.pt)}</description>
  <language>pt-BR</language>
${items}
</channel>
</rss>
`;
}
function sitemap() {
  const last = posts[0].date;
  const u = (loc, d, pr) => `  <url><loc>${loc}</loc><lastmod>${d}</lastmod><priority>${pr}</priority></url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[u(SITE + "/", last, "1.0"), u(SITE + "/thoughts/", last, "0.8"), ...posts.map(p => u(`${SITE}/thoughts/${p.slug}`, p.updated || p.date, "0.7"))].join("\n")}
</urlset>
`;
}
function homeSection() {
  const latest = posts.slice(0, 3);
  return `<!-- thoughts:start -->
      <section id="thoughts" class="section" aria-labelledby="thoughts-heading">
        <div class="section-head">
          <h2 id="thoughts-heading" class="section-title" data-i18n="thoughts_title">Pensamentos</h2>
        </div>
        <div class="stack">
          <ul class="stack-list">
            ${latest.map(p => stackRow(p, "thoughts/" + p.slug)).join("\n            ")}
          </ul>
        </div>
        <a class="more-btn" href="thoughts/">${multi("span", "", l => esc(UI.more[l]))}</a>
      </section>
      <!-- thoughts:end -->`;
}

const w = (f, c) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), c, "utf8"); console.log("ok", f); };
w("thoughts/index.html", listing());
posts.forEach((p, i) => w(`thoughts/${p.slug}.html`, postPage(p, i)));
w("feed.xml", feed());
w("sitemap.xml", sitemap());

const idx = path.join(ROOT, "index.html");
let h = fs.readFileSync(idx, "utf8");
if (/<!-- thoughts:start -->[\s\S]*<!-- thoughts:end -->/.test(h)) {
  h = h.replace(/<!-- thoughts:start -->[\s\S]*<!-- thoughts:end -->/, () => homeSection());
  fs.writeFileSync(idx, h, "utf8"); console.log("ok index.html (secao)");
} else console.log("index.html: marcadores ausentes, secao nao inserida");
