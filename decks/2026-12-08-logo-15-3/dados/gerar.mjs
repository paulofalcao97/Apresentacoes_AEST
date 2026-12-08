#!/usr/bin/env node
/* Gera o index.html do deck "Logo 15:3": 5 slides do Encontro Gerencial (projeto, SUB, SUBASS, SUBR e transição)
   nos cenários 4B (slides nas pontas, cor no meio) e 5B (slide no meio, cor nas laterais), com o logo completo
   (Encontro Gerencial + SES) no campo de cor. Painel único 15:3 (5400×1080 no quadro).
   Uso: node decks/2026-12-08-logo-15-3/dados/gerar.mjs   (depois: node motor/construir.mjs decks/2026-12-08-logo-15-3 --unico)
   O index.html é gerado: não edite à mão. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const DECK = path.resolve(AQUI, "..");
const DIA1 = "2026-12-10-encontro-gerencial-dia-1", DIA2 = "2026-12-11-encontro-gerencial-dia-2";
const ler = (d) => fs.readFileSync(path.resolve(DECK, "..", d, "index.html"), "utf8");
const h1 = ler(DIA1), h2 = ler(DIA2);

/* Recorta o <section> que contém `marca` e acerta os caminhos das imagens para este deck */
function recortar(html, deck, marca) {
  const i = html.indexOf(marca);
  if (i < 0) throw new Error("Não achei: " + marca);
  const ini = html.lastIndexOf("<section", i), fim = html.indexOf("</section>", i) + "</section>".length;
  return html.slice(ini, fim)
    .replace(/<audio\b[^>]*><\/audio>\s*/g, "")
    .replace(/\s(data-transicao|data-topico|data-bloco|data-nivel)="[^"]*"/g, "")
    .replace(/(src|poster)="assets\//g, `$1="../${deck}/assets/`);
}
const semMoldura = (h) => h.replace(/<section class="slide([^"]*)"/, '<section class="slide$1 sem-moldura"');

/* [chave, nome, slide 5:3, cor do campo] */
const SLIDES = [
  ["projeto", "Projeto · Cuidar na Hora Certa", semMoldura(recortar(h1, DIA1, "Cuidar na Hora Certa</h2><p class=\"sub\" data-anim>Quais são os nossos resultados?")), "azul"],
  ["sub", "SUB · SGDP (SUBGF)", recortar(h2, DIA2, "assessoramento jurídico"), "verde"],
  ["subass", "SUBASS · Regulação 4.0", semMoldura(recortar(h2, DIA2, "<strong>URS Sete Lagoas e URS Juiz de Fora</strong> · Desafios e estratégias")), "marinho"],
  ["subr", "SUBR · Casos de Regional", recortar(h1, DIA1, "Bloco 1 · Atenção especializada"), "laranja"],
  ["transicao", "Transição · Entrega das medalhas", recortar(h2, DIA2, "assets/fundos/medalhas.jpg"), "clara"],
];

const quadro = (h, classes) => h.replace(/<section class="slide([^"]*)"/, `<section class="slide$1 ${classes}"`);
const campo = (cor, pos) => `<div class="ala logo-branco ${pos}"><img class="logo-ala completo" src="assets/logo-encontro-ses.png" alt=""></div>`;
const s = (topico, miolo) => `  <section class="slide" data-topico="${topico}">\n    ${miolo.join("\n    ")}\n  </section>\n`;

const C = [];
for (const [, nome, h, cor] of SLIDES) C.push(s(`4B · ${nome}`, [quadro(h, "t1"), campo(cor, "t2"), quadro(h, "t3")]));
for (const [, nome, h, cor] of SLIDES) C.push(s(`5B · ${nome}`, [campo(cor, "t1"), quadro(h, "t2"), campo(cor, "t3")]));

const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Logo 15:3 · cenários 4B e 5B · Encontro Gerencial</title>
<link rel="stylesheet" href="../../marca/tokens.css">
<link rel="stylesheet" href="../../motor/deck.css">
<script src="assets/icones.js"></script>
</head>
<body>
<!-- GERADO por dados/gerar.mjs (08/12/2026): não edite à mão. LED do Minascentro: painel único 15:3. -->
<main class="deck" data-proporcao="15:3" data-tema="evento">
${C.join("\n")}
</main>
<script src="../../motor/deck.js"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(DECK, "index.html"), html);
console.log(`index.html: ${C.length} slides`);
