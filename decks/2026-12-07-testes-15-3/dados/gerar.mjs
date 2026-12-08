#!/usr/bin/env node
/* Gera o index.html do deck "Testes 15:3": os mesmos 6 slides do Encontro Gerencial em cinco cenários
   para o painel de LED único de 15:3 (5400×1080 = três quadros 5:3).
   Uso: node decks/2026-12-07-testes-15-3/dados/gerar.mjs   (depois: node motor/construir.mjs decks/2026-12-07-testes-15-3)
   Os slides 5:3 são lidos dos decks dos dias 1 e 2 (cópia fiel, sem áudio); o index.html é gerado: não edite à mão. */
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
const FONTE = {
  capa: `<section class="slide fundo-tela">\n    <img src="../${DIA1}/assets/fundos/logo-evento.jpg" alt="Encontro Gerencial de Resultados 2026">\n  </section>`,
  miguilim: recortar(h1, DIA1, "data-contar>186.211"),
  regulacao: recortar(h2, DIA2, "<strong>URS Sete Lagoas e URS Juiz de Fora</strong> · Desafios e estratégias"),
  casos: recortar(h1, DIA1, "Bloco 1 · Atenção especializada"),
  video: `<section class="slide video">\n    <video src="assets/regulacao-manchete-core.mp4" poster="assets/regulacao-manchete-core.jpg" data-autoplay playsinline preload="auto" data-reiniciar loop></video>\n  </section>`,
  sorteio: recortar(h1, DIA1, "Sorteio · 3 CDL masculinos").replace(/^[\s\S]*?(<section)/, "$1"),
};
// o recorte do sorteio começa no comentário; garante que é o <section class="slide sorteio">
if (!/^<section class="slide sorteio"/.test(FONTE.sorteio)) FONTE.sorteio = recortar(h1, DIA1, 'class="slide sorteio"');

/* Põe classes extras no <section> de fora de um slide 5:3 (ex.: "t2", "largo") e atributos (ex.: data-clique) */
function quadro(chave, classes, attrs = "", mudo = false) {
  let s = FONTE[chave].replace(/<section class="slide([^"]*)"/, `<section class="slide$1 ${classes}"${attrs ? " " + attrs : ""}`);
  if (mudo) s = s.replace(/<video\b/, "<video muted");
  return s;
}

const IMG = {
  logoEvento: "../../marca/logos/encontro-gerencial-2026.png",
  logoEventoG: "../../marca/logos/encontro-gerencial-2026-grande.png",
  ses: "../../marca/logos/ses-2023-2026.png",
  arteLogo: `../${DIA1}/assets/fundos/logo-evento.jpg`,
  estudio: `../${DIA1}/assets/subr-casos/estudio-amplo.jpg`,
  sorteio: `../${DIA1}/assets/fundos/hora-do-sorteio.jpg`,
};
const logoAla = () => `<img class="logo-ala" src="${IMG.logoEventoG}" alt="">`;
const alaFoto = (pos, src, extra = "", estilo = "", comLogo = true, miolo = "") =>
  `<div class="ala desfoque ${pos} ${extra}"${estilo ? ` style="${estilo}"` : ""}><img src="${src}" alt=""${/b-esq/.test(pos) ? ' style="object-position:left"' : /b-dir/.test(pos) ? ' style="object-position:right"' : ""}>${miolo}${comLogo ? logoAla() : ""}</div>`;
const alaCanto = (tipo, pos) => `<div class="ala canto-${tipo} ${pos}">${logoAla()}</div>`;
const alaCor = (cor, pos) => `<div class="ala cor ${cor} ${pos}">${logoAla()}</div>`;
const COR = { capa: "azul", miguilim: "azul", regulacao: "azul", casos: "laranja", video: "escura", sorteio: "sorteio" };
const GLITTER = "--zoom:3; --origem:30% 100%";
const ESTUDIO = "--zoom:2.2; --origem:50% 75%"; // corta o logo "Casos de Regional" do fundo
const alaEscura = (pos) => `<div class="ala escura ${pos}"><img class="logo-ala" src="${IMG.logoEventoG}" alt=""></div>`;
const brilhos = '<div class="brilhos" aria-hidden="true">' + "<i></i>".repeat(12) + "</div>";

/* Ondas brancas da capa: nas pontas do quadro de largura W, mais duas faixas longas e translúcidas */
function ondasCapa(W) {
  const d = W - 1800; // as ondas das pontas têm o tamanho das da arte 5:3; o meio cresce
  return `<svg class="ondas" viewBox="0 0 ${W} 1080" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,820 C${W * .22},700 ${W * .42},960 ${W * .62},880 S${W * .9},760 ${W},820 L${W},1080 L0,1080 Z" fill="#fff" opacity=".07"/>
      <path d="M0,150 C${W * .2},250 ${W * .45},40 ${W * .7},120 S${W * .92},230 ${W},140 L${W},0 L0,0 Z" fill="#fff" opacity=".06"/>
      <path d="M0,640 C160,700 330,860 520,940 C700,1016 880,1040 1060,1080 L0,1080 Z" fill="#CDEBFA" opacity=".55"/>
      <path d="M0,760 C180,800 320,900 470,980 C560,1030 650,1060 720,1080 L0,1080 Z" fill="#fff"/>
      <path d="M${W},380 C${W - 160},330 ${W - 330},180 ${W - 520},110 C${W - 700},44 ${W - 880},28 ${W - 1060},0 L${W},0 Z" fill="#CDEBFA" opacity=".55"/>
      <path d="M${W},250 C${W - 180},220 ${W - 320},120 ${W - 470},50 C${W - 540},20 ${W - 640},6 ${W - 720},0 L${W},0 Z" fill="#fff"/>
    </svg><!-- ${d} -->`;
}
const capaPan = (classes = "", W = 5400) => `<section class="slide capa-pan ${classes}">
    ${ondasCapa(W)}
    <img class="logo-capa" src="${IMG.logoEventoG}" alt="Encontro Gerencial de Resultados 2026" data-anim="zoom">
    <img class="logo-rodape" src="${IMG.ses}" alt="SES-MG" data-anim>
  </section>`;

/* Ondas brancas do terço do meio entre duas capas (cenário 4) */
const ondasMeioCapa = `<svg viewBox="0 0 1800 1080" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,0 L0,250 C260,300 520,120 760,60 C880,30 960,10 1040,0 Z" fill="#fff" opacity=".9"/>
      <path d="M1800,1080 L1800,760 C1560,700 1300,900 1060,1000 C960,1040 880,1060 800,1080 Z" fill="#fff" opacity=".9"/>
      <path d="M0,820 C500,700 1100,980 1800,820 L1800,1080 L0,1080 Z" fill="#fff" opacity=".06"/>
    </svg>`;

/* ---------- Cenário 1: slides redesenhados em 9:3 (3240 px) no meio, bordas de 1080 px ---------- */
const logos = `<div class="logos"><img class="logo-ses" src="${IMG.ses}" alt="SES-MG"><img class="logo-evento" src="${IMG.logoEvento}" alt="Encontro Gerencial de Resultados 2026"></div>`;
const MIG = `../${DIA1}/assets/subras`;
const largoMiguilim = `<section class="slide m-canto azul largo">
    <div class="titulo"><h2 data-anim>Programa Miguilim</h2><p class="sub" data-anim>Acesso a consultas especializadas e óculos · 2024–2025</p></div>
    <div class="numeros" style="left:110px; right:auto; width:1720px; top:340px; grid-template-columns:1fr 1fr 1.3fr; gap:30px">
      <div class="num-card azul" data-anim><span class="num medio" data-contar>186.211</span><span class="rotulo">consultas oftalmológicas realizadas</span></div>
      <div class="num-card azul" data-anim><span class="num medio" data-contar>18.261</span><span class="rotulo">óculos entregues</span></div>
      <div class="num-card" data-anim><span class="de">Recurso</span><span class="num pequeno" data-contar>R$ 39.821.703,52</span></div>
    </div>
    <figure class="polaroide" style="left:1960px; top:300px; width:600px; height:338px; --r:-2.5deg; --foco:50% 30%" data-anim="cair"><img src="${MIG}/mig-consultas-3.jpg" alt=""></figure>
    <figure class="polaroide" style="left:2600px; top:250px; width:470px; height:314px; --r:3deg; --foco:50% 35%" data-anim="cair"><img src="${MIG}/mig-consultas-1.jpg" alt=""></figure>
    <figure class="polaroide" style="left:2380px; top:620px; width:400px; height:270px; --r:-4deg; --foco:50% 40%" data-anim="cair"><img src="${MIG}/mig-consultas-2.jpg" alt=""></figure>
    ${logos}
  </section>`;
const largoRegulacao = FONTE.regulacao
  .replace(/<section class="slide([^"]*)"/, '<section class="slide$1 largo"')
  .replace("left:110px; top:320px; width:690px; height:570px", "left:110px; top:330px; width:1400px; height:500px")
  .replace("left:830px; top:320px; width:870px; height:570px", "left:1560px; top:330px; width:1570px; height:500px")
  .replace(/height:500px; padding:8px 34px 10px/g, "height:430px; padding:8px 34px 10px");
const largoCasos = FONTE.casos
  .replace(/<section class="slide([^"]*)"/, '<section class="slide$1 largo"')
  .replace(/<img class="fundo-casos"([^>]*)>/, `<img class="fundo-casos"$1 style="right:auto; width:1800px">\n    ${alaFoto("", IMG.estudio, "", "left:1800px; width:1440px", false).replace("<img ", '<img style="object-position:right" ')}`)
  .replace("left:750px; top:70px; width:494px; height:376px; --r:-2deg", "left:1080px; top:110px; width:494px; height:376px; --r:-2deg")
  .replace("left:1270px; top:60px; width:494px; height:376px; --r:1.5deg", "left:1720px; top:80px; width:494px; height:376px; --r:1.5deg")
  .replace("left:1005px; top:476px; width:494px; height:376px; --r:-1deg", "left:2380px; top:120px; width:494px; height:376px; --r:-1deg")
  .replace('<img src="../' + DIA1 + '/assets/subr-casos/fundo-tema.svg" alt="">', '<img src="../' + DIA1 + '/assets/subr-casos/fundo-tema.svg" alt="" style="object-fit:cover">');
const largoSorteio = FONTE.sorteio
  .replace(/<section class="slide([^"]*)"/, '<section class="slide$1 largo"')
  .replace(/<img class="fundo-sorteio"([^>]*)>/, `${alaFoto("", IMG.sorteio, "", "left:0; width:720px; " + GLITTER, false)}\n    ${alaFoto("", IMG.sorteio, "", "left:2520px; width:720px; " + GLITTER, false)}\n    <img class="fundo-sorteio"$1 style="left:720px; width:1800px">`)
  .replace(/<img class="logos-sorteio"([^>]*)>/, '<img class="logos-sorteio"$1 style="left:720px; width:1800px">');

/* ---------- Monta os slides 15:3 ---------- */
const s = (topico, classes, miolo) => `  <section class="slide ${classes}" data-topico="${topico}">\n    ${miolo.join("\n    ")}\n  </section>\n`;
const divisoria = (n, titulo, sub) => s(`Cenário ${n}`, "cenario", [
  `<p class="fantasma${String(n).length > 1 ? " duplo" : ""}">${n}</p>`, `<h2 data-anim>${titulo}</h2>`, `<p class="sub" data-anim>${sub}</p>`,
  '<p class="guia g1">Quadro 1 · 1800 px</p>', '<p class="guia g2">Quadro 2 · 1800 px</p>', '<p class="guia g3">Quadro 3 · 1800 px</p>']);

const C = [];
C.push(s("Testes 15:3", "cenario", [
  '<h2 data-anim>Testes para o painel de LED 15:3</h2>',
  '<p class="sub" data-anim>5400 × 1080 px = três quadros 5:3 lado a lado. Dois cenários finalistas: as sobras ganham as cores principais do slide, com véu de ondas e o logo do evento no centro. Os mesmos 6 slides em cada cenário: capa, números (Miguilim), SUBASS (Regulação 4.0), SUBR (Casos de Regional), vídeo e sorteio.</p>',
  '<ul class="lista-cen">' + [
    ["4B · Slides nas pontas", "O slide aparece à esquerda e à direita; o quadro do meio fica na cor do slide, com o logo"],
    ["5B · Slide no meio", "O slide fica no quadro do meio; as laterais ficam na cor do slide, com o logo em cada uma"],
  ].map(([b, t]) => `<li data-anim><b>${b}</b>${t}</li>`).join("") + "</ul>",
  '<p class="guia g1">Quadro 1</p>', '<p class="guia g2">Quadro 2</p>', '<p class="guia g3">Quadro 3</p>']));

// Cenário 1
C.push(divisoria(1, "Largo: conteúdo em 9:3 e bordas", "Cada slide é redesenhado em 3240 px no meio. Nas bordas de 1080 px a onda do slide toma tudo, com o logo do evento no centro. A capa é panorâmica."));
C.push(s("C1 · Capa", "capa-pan", [ondasCapa(5400), `<img class="logo-capa" src="${IMG.logoEventoG}" alt="Encontro Gerencial de Resultados 2026" data-anim="zoom">`, `<img class="logo-rodape" src="${IMG.ses}" alt="SES-MG" data-anim>`]));
C.push(s("C1 · Miguilim", "", [alaCanto("esq", "b-esq"), alaCanto("dir", "b-dir"), largoMiguilim]));
C.push(s("C1 · Regulação 4.0", "", [alaCanto("esq", "b-esq"), alaCanto("dir", "b-dir"), largoRegulacao]));
C.push(s("C1 · Casos de Regional", "", [alaFoto("b-esq", IMG.estudio, "foco", ESTUDIO), alaFoto("b-dir", IMG.estudio, "foco", ESTUDIO), largoCasos]));
C.push(s("C1 · Vídeo", "", [alaEscura("b-esq"), alaEscura("b-dir"), quadro("video", "largo")]));
C.push(s("C1 · Sorteio", "", [alaFoto("b-esq", IMG.sorteio, "foco", GLITTER), alaFoto("b-dir", IMG.sorteio, "foco", GLITTER), largoSorteio]));

// Cenário 4
C.push(divisoria(4, "Slides nas pontas, moldura no meio", "O slide aparece igual nos quadros da esquerda e da direita. No quadro do meio a onda dos dois lados toma tudo, com o logo do evento no centro."));
const meio4 = {
  capa: `<div class="ala capa-meio t2">${ondasMeioCapa}${logoAla()}</div>`,
  miguilim: alaCanto("meio", "t2"),
  regulacao: alaCanto("meio", "t2"),
  casos: alaFoto("t2", IMG.estudio, "", ESTUDIO),
  video: alaEscura("t2"),
  sorteio: alaFoto("t2", IMG.sorteio, "", GLITTER, true, brilhos),
};
for (const [k, t] of [["capa", "Capa"], ["miguilim", "Miguilim"], ["regulacao", "Regulação 4.0"], ["casos", "Casos de Regional"], ["video", "Vídeo"], ["sorteio", "Sorteio"]])
  C.push(s(`C4 · ${t}`, k === "sorteio" ? "sorteio" : "", [quadro(k, "t1"), meio4[k], quadro(k, "t3", "", true)]));

// Cenário 5
C.push(divisoria(5, "Moldura contínua", "O slide fica no quadro do meio, como está. Nas laterais a onda do slide toma tudo, com o logo do evento no centro de cada uma; a capa é panorâmica."));
C.push(s("C5 · Capa", "capa-pan", [ondasCapa(5400), `<img class="logo-capa" src="${IMG.logoEventoG}" alt="Encontro Gerencial de Resultados 2026" data-anim="zoom">`, `<img class="logo-rodape" src="${IMG.ses}" alt="SES-MG" data-anim>`]));
C.push(s("C5 · Miguilim", "", [alaCanto("esq", "t1"), quadro("miguilim", "t2"), alaCanto("dir", "t3")]));
C.push(s("C5 · Regulação 4.0", "", [alaCanto("esq", "t1"), quadro("regulacao", "t2"), alaCanto("dir", "t3")]));
C.push(s("C5 · Casos de Regional", "", [alaFoto("t1", IMG.estudio, "", ESTUDIO), quadro("casos", "t2"), alaFoto("t3", IMG.estudio, "", ESTUDIO)]));
C.push(s("C5 · Vídeo", "", [alaEscura("t1"), quadro("video", "t2"), alaEscura("t3")]));
C.push(s("C5 · Sorteio", "sorteio", [alaFoto("t1", IMG.sorteio, "", GLITTER, true, brilhos), quadro("sorteio", "t2"), alaFoto("t3", IMG.sorteio, "", GLITTER, true, brilhos)]));

// Variantes B: sem onda nas sobras; campo com as cores principais do slide e o logo no meio
const semMoldura = (h) => h.replace(/<section class="slide([^"]*)"/, '<section class="slide$1 sem-moldura"');
const BRANCO = new Set(["miguilim", "regulacao"]);
const quadroB = (k, cls, attrs = "", mudo = false) => (BRANCO.has(k) ? semMoldura(quadro(k, cls, attrs, mudo)) : quadro(k, cls, attrs, mudo));
const LISTA = [["capa", "Capa"], ["miguilim", "Miguilim"], ["regulacao", "Regulação 4.0"], ["casos", "Casos de Regional"], ["video", "Vídeo"], ["sorteio", "Sorteio"]];
const largos = { miguilim: semMoldura(largoMiguilim), regulacao: semMoldura(largoRegulacao), casos: largoCasos, video: quadro("video", "largo"), sorteio: largoSorteio };
const capa5400 = [ondasCapa(5400), `<img class="logo-capa" src="${IMG.logoEventoG}" alt="Encontro Gerencial de Resultados 2026" data-anim="zoom">`, `<img class="logo-rodape" src="${IMG.ses}" alt="SES-MG" data-anim>`];
C.push(divisoria("1B", "Largo, sobras na cor do slide", "Slides em 9:3 no meio, como no cenário 1. Nas bordas, um campo com as cores principais do slide, véu de ondas e o logo no meio; os slides brancos perdem a onda de canto."));
for (const [k, t] of LISTA) C.push(k === "capa" ? s("C1B · Capa", "capa-pan", capa5400) : s(`C1B · ${t}`, "", [alaCor(COR[k], "b-esq"), alaCor(COR[k], "b-dir"), largos[k]]));
C.push(divisoria("4B", "Slides nas pontas, cor no meio", "Slide igual à esquerda e à direita, como no cenário 4. No meio, as cores principais do slide, véu de ondas e o logo; os slides brancos perdem a onda de canto."));
for (const [k, t] of LISTA) C.push(s(`C4B · ${t}`, k === "sorteio" ? "sorteio" : "", [quadroB(k, "t1"), alaCor(COR[k], "t2"), quadroB(k, "t3", "", true)]));
C.push(divisoria("5B", "Slide no meio, laterais na cor do slide", "O slide fica no quadro do meio, como no cenário 5. Nas laterais, as cores principais do slide, véu de ondas e o logo; os slides brancos perdem a onda de canto."));
for (const [k, t] of LISTA) C.push(k === "capa" ? s("C5B · Capa", "capa-pan", capa5400) : s(`C5B · ${t}`, "", [alaCor(COR[k], "t1"), quadroB(k, "t2"), alaCor(COR[k], "t3")]));

const FICA = /data-topico="(Testes 15:3|C4B|C5B|Cenário 4B|Cenário 5B)"?/;
const FINAL = C.filter((x) => FICA.test(x));
const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Testes 15:3 · painel de LED do Encontro Gerencial</title>
<link rel="stylesheet" href="../../marca/tokens.css">
<link rel="stylesheet" href="../../motor/deck.css">
<script src="assets/icones.js"></script>
</head>
<body>
<!-- GERADO por dados/gerar.mjs (07/12/2026): não edite à mão. LED do Minascentro: um painel único 15:3 (5400×1080 no quadro). -->
<main class="deck" data-proporcao="15:3" data-tema="evento">
${FINAL.join("\n")}
</main>
<script src="../../motor/deck.js"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(DECK, "index.html"), html);
console.log(`index.html: ${C.length} slides`);
