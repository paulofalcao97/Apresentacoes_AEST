#!/usr/bin/env node
/* Constrói um deck: gera assets/icones.js e empacota em dist/.
   Uso: node motor/construir.mjs decks/AAAA-MM-DD-tema [--pasta | --unico]
   - PADRÃO: um arquivo HTML único e autocontido (CSS, JS, fontes, imagens, ícones, vídeos e sons embutidos).
   - Pasta + .zip só quando você pede: --pasta, ou o deck declara <meta name="aest-entrega" content="pasta">
     (eventos com muita mídia pesada), ou tem apresentação embutida em <iframe> (precisa de arquivo à parte).
   - --unico: força arquivo único mesmo se o deck declarar pasta.
   - Arquivo único acima de 25 MB: avisa, mas não troca de formato sozinho. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LIMITE_MB = 25;
const MIME = {
  ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".otf": "font/otf",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".gif": "image/gif", ".avif": "image/avif",
  ".mp4": "video/mp4", ".webm": "video/webm", ".mp3": "audio/mpeg", ".m4a": "audio/mp4",
};
const VIDEO = new Set([".mp4", ".webm", ".mov", ".m4a", ".mp3"]);

const arg = process.argv[2];
if (!arg) { console.error("Uso: node motor/construir.mjs <pasta-do-deck> [--pasta]"); process.exit(1); }
const DECK = path.resolve(arg);
const forcarPasta = process.argv.includes("--pasta");
const fonte = path.join(DECK, "index.html");
if (!fs.existsSync(fonte)) { console.error("Não achei", fonte); process.exit(1); }
const nome = path.basename(DECK);
let html = fs.readFileSync(fonte, "utf8");

/* 1. Ícones usados → assets/icones.js */
const usados = [...new Set([...html.matchAll(/data-icone="([a-z0-9-]+)"/g)].map((m) => m[1]))].sort();
const icones = {}, faltando = [];
for (const n of usados) {
  const f = path.join(RAIZ, "marca/icones/lucide", n + ".svg");
  if (!fs.existsSync(f)) { faltando.push(n); continue; }
  icones[n] = fs.readFileSync(f, "utf8").replace(/<!--[\s\S]*?-->/g, "").replace(/\s+/g, " ").trim();
}
if (faltando.length) { console.error("Ícones inexistentes no Lucide:", faltando.join(", ")); process.exit(1); }
fs.mkdirSync(path.join(DECK, "assets"), { recursive: true });
fs.writeFileSync(path.join(DECK, "assets/icones.js"),
  "/* Gerado por motor/construir.mjs: não editar.\n   Ícones: Lucide (https://lucide.dev), licença ISC, © Lucide Icons and Contributors. */\nwindow.ICONES = " + JSON.stringify(icones, null, 1) + ";\n");
console.log(`Ícones: ${usados.length}`);

/* 2. Empacotamento */
const ehLocal = (u) => u && !/^(data:|https?:|\/\/|#|mailto:)/i.test(u) && !u.includes("${"); // ${...} é modelo dentro do JS do motor
const temMidia = [...html.matchAll(/<(?:video|audio|source)\b[^>]*\bsrc="([^"]+)"/g)].some((m) => VIDEO.has(path.extname(m[1]).toLowerCase()))
  || /<iframe\b[^>]*\bsrc="(?!https?:|data:)[^"]+"/.test(html); // apresentação embutida (.slide.embutido) vai como arquivo

const forcarUnico = process.argv.includes("--unico");
const metaPasta = /<meta\s+name=["']aest-entrega["']\s+content=["']pasta["']/i.test(html);
const temIframe = /<iframe\b[^>]*\bsrc="(?!https?:|data:)[^"]+"/.test(html);
const modoPasta = temIframe || (!forcarUnico && (forcarPasta || metaPasta));
const unico = !modoPasta; // no arquivo único, vídeo e som também vão embutidos
const copiar = []; // arquivos que vão como arquivo no modo pasta

function dataUri(arq) {
  const ext = path.extname(arq).toLowerCase();
  return `data:${MIME[ext] || "application/octet-stream"};base64,${fs.readFileSync(arq).toString("base64")}`;
}
function resolver(base, url) {
  const limpo = decodeURIComponent(url.split(/[?#]/)[0]);
  const arq = path.resolve(base, limpo);
  if (!fs.existsSync(arq)) throw new Error(`Arquivo não encontrado: ${url} (a partir de ${path.relative(RAIZ, base)})`);
  return arq;
}
function embutirUrlsCss(css, base) {
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (m, q, u) => (ehLocal(u) ? `url("${dataUri(resolver(base, u))}")` : m));
}

// <link rel="stylesheet" href="...">
html = html.replace(/<link\b[^>]*>/g, (tag) => {
  if (!/rel=["']stylesheet["']/.test(tag)) return tag;
  const href = tag.match(/href=["']([^"']+)["']/)?.[1];
  if (!ehLocal(href)) return tag;
  const arq = resolver(DECK, href);
  const css = embutirUrlsCss(fs.readFileSync(arq, "utf8"), path.dirname(arq));
  return `<style>/* ${path.relative(RAIZ, arq).replace(/\\/g, "/")} */\n${css}</style>`;
});
// <script src="..."></script>
html = html.replace(/<script\b([^>]*)\bsrc=["']([^"']+)["']([^>]*)><\/script>/g, (tag, a, src, b) => {
  if (!ehLocal(src)) return tag;
  const arq = resolver(DECK, src);
  const js = fs.readFileSync(arq, "utf8").replace(/<\/script/gi, "<\\/script");
  return `<script${a}${b}>/* ${path.relative(RAIZ, arq).replace(/\\/g, "/")} */\n${js}</script>`;
});
// Imagens repetidas (ex.: logos em todo slide) entram uma vez só: o <img> aponta para uma
// classe cujo CSS `content: url(...)` traz a imagem (Chrome e Edge aceitam).
const contagem = {};
for (const m of html.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/g)) if (ehLocal(m[1])) contagem[m[1]] = (contagem[m[1]] || 0) + 1;
const refs = Object.keys(contagem).filter((u) => contagem[u] > 1);
if (refs.length) {
  const GIF = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
  const css = refs.map((u, i) => `img.ref-${i}{content:url("${dataUri(resolver(DECK, u))}")}`).join("\n");
  html = html.replace(/<img\b([^>]*)>/g, (tag, attrs) => {
    const u = attrs.match(/\bsrc=["']([^"']+)["']/)?.[1];
    const i = refs.indexOf(u);
    if (i < 0) return tag;
    let a = attrs.replace(/\bsrc=["'][^"']+["']/, `src="${GIF}"`);
    a = /\bclass=["']/.test(a) ? a.replace(/\bclass=(["'])/, `class=$1ref-${i} `) : a + ` class="ref-${i}"`;
    return `<img${a}>`;
  });
  html = html.replace(/<\/head>/, `<style>/* imagens repetidas */\n${css}</style>\n</head>`);
  console.log(`Imagens repetidas embutidas uma vez: ${refs.length}`);
}
// src / poster / href de imagem; vídeo fica como arquivo no modo pasta
html = html.replace(/\b(src|poster)=["']([^"']+)["']/g, (m, attr, u) => {
  if (!ehLocal(u)) return m;
  // Vídeo que ainda não está na máquina (ex.: grande demais para o Git) não trava o empacotamento.
  if (VIDEO.has(path.extname(u.split(/[?#]/)[0]).toLowerCase()) && !fs.existsSync(path.resolve(DECK, decodeURIComponent(u.split(/[?#]/)[0])))) {
    console.warn(`Aviso: vídeo ausente, fica sem arquivo: ${u}`);
    return m;
  }
  const arq = resolver(DECK, u);
  if ((!unico && VIDEO.has(path.extname(arq).toLowerCase())) || /\.html?$/i.test(arq)) { copiar.push([arq, u]); return m; }
  return `${attr}="${dataUri(arq)}"`;
});
// style="...url(...)..." e <style> inline do próprio deck
html = html.replace(/style="([^"]*url\([^"]*)"/g, (m, s) => `style="${embutirUrlsCss(s.replace(/&quot;/g, '"'), DECK).replace(/"/g, "&quot;")}"`);

/* 3. Saída */
const dist = path.join(DECK, "dist");
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
const mb = (n) => (n / 1048576).toFixed(1) + " MB";
const tamanho = Buffer.byteLength(html);

if (!modoPasta) {
  const saida = path.join(dist, nome + ".html");
  fs.writeFileSync(saida, html);
  console.log(`Arquivo único: ${path.relative(RAIZ, saida)} (${mb(tamanho)})`);
  if (tamanho > LIMITE_MB * 1048576) console.warn(`AVISO: passou de ${LIMITE_MB} MB (${temMidia ? "vídeo/som embutido pesa ~33% a mais" : "imagens grandes?"}). Funciona, mas abre devagar e é ruim para e-mail. Comprima a mídia ou, se for evento pesado, use --pasta.`);
  console.log(`\n>>> LEVAR NO PENDRIVE / ENVIAR: só este arquivo\n    ${saida}\n    Abra no Chrome ou Edge; não precisa de internet nem do repositório.`);
} else {
  const pasta = path.join(dist, nome);
  fs.mkdirSync(pasta, { recursive: true });
  fs.writeFileSync(path.join(pasta, "index.html"), html);
  fs.writeFileSync(path.join(pasta, "LEIA-ME.txt"),
    "Apresentação " + nome + "\r\n\r\nPara apresentar: copie ESTA PASTA INTEIRA (ou descompacte o .zip) para o computador e abra o index.html no Chrome ou no Edge.\r\nNão separe o index.html das outras pastas: os vídeos e sons ficam ao lado dele.\r\nNão precisa de internet nem do repositório.\r\nTeclas: setas avançam/voltam, F tela cheia, E edita o texto.\r\n");
  // Deck de painel 15:3: gera também o recorte 5:3 (só o quadro principal), index-5x3.html, ao lado do index.html.
  const tagDeck = (fs.readFileSync(fonte, "utf8").match(/<main class="deck"[^>]*>/) || [""])[0];
  if (/data-painel=/.test(tagDeck) && !/data-recorte=/.test(tagDeck)) {
    fs.writeFileSync(path.join(pasta, "index-5x3.html"), html.replace(tagDeck, tagDeck.replace(/>$/, ' data-recorte="5x3">')));
    console.log("Recorte 5:3: index-5x3.html");
  }
  for (const [arq, rel] of copiar) {
    const destino = path.join(pasta, rel);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(arq, destino);
  }
  const zip = path.join(dist, nome + ".zip");
  // No Windows, usa o tar do sistema (bsdtar, gera .zip); o tar do Git Bash não gera zip e confunde "C:" com host.
  const tarWin = path.join(process.env.SystemRoot || "C:\\Windows", "System32", "tar.exe");
  const tar = process.platform === "win32" && fs.existsSync(tarWin) ? tarWin : "tar";
  const r = spawnSync(tar, ["-a", "-c", "-f", nome + ".zip", nome], { cwd: dist, stdio: "inherit" });
  const motivo = temIframe ? "apresentação embutida em iframe" : forcarPasta ? "--pasta" : "deck declara entrega em pasta";
  console.log(`Pasta (${motivo}): ${path.relative(RAIZ, pasta)}` + (r.status === 0 ? ` + ${path.relative(RAIZ, zip)} (${mb(fs.statSync(zip).size)})` : " (falhou ao zipar)"));
  console.log(`\n>>> LEVAR NO PENDRIVE / ENVIAR: a pasta inteira abaixo (ou o .zip dela)\n    ${pasta}\n    ${zip}\n    Abra o index.html de dentro dela no Chrome ou Edge. NÃO leve decks/${nome}/ (é o código-fonte e não funciona sem o repositório).`);
}
