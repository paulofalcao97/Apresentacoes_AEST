// Gera as telas do evento em 5:3 (quadro 1800×1080, renderizadas a 1,5×) a partir das páginas do Canva "Fundos evento"
// exportadas em SVG (1.svg … 5.svg, 16:9). Os SVGs não ficam no Git (somam ~100 MB).
// Em vez de cortar as laterais do 16:9, o script recentra o enquadramento no conteúdo e traz as logos para dentro,
// todas a 60 unidades do SVG (80 px do quadro) da borda. Nos sorteios as logos saem num PNG à parte, que não entra no zoom.
// Uso: node decks/2026-12-10-encontro-gerencial-dia-1/dados/fundos/recompor.mjs <pasta com 1.svg … 5.svg>
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, "../../../..");
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const ESCALA = 1.5;
const [, , pastaCanva] = process.argv;
if (!pastaCanva) { console.error("Uso: node recompor.mjs <pasta com 1.svg … 5.svg>"); process.exit(1); }

const DIA1 = path.join(RAIZ, "decks/2026-12-10-encontro-gerencial-dia-1/assets/fundos");
const DIA2 = path.join(RAIZ, "decks/2026-12-11-encontro-gerencial-dia-2/assets/fundos");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "fundos-"));

// Camadas = filhos do <svg> raiz, sem o <defs>, na ordem do arquivo. x0: início do recorte 5:3 (1350×810 do viewBox 1440×810).
const LOGOS_BREVE = { 3: [-30, 16], 4: [-30, 16], 5: [-30, 16], 6: [-30, 16], 7: [-30, 16], 8: [-30, 16], 9: [-30, 16], 10: [-30, 16], 11: [-30, 16] };
const TELAS = [
  { saida: "comecaremos-em-breve.jpg", svg: "1.svg", x0: 45, remover: [0, 1, 2], mover: LOGOS_BREVE, breve: "Começaremos", decks: [DIA1, DIA2] },
  { saida: "voltaremos-em-breve.jpg", svg: "2.svg", x0: 45, remover: [0, 1, 2], mover: LOGOS_BREVE, breve: "Voltaremos", decks: [DIA1] },
  { saida: "logo-evento.jpg", svg: "3.svg", x0: 45, mover: { 3: [-62, -15], 4: [-62, -15], 5: [-62, -15] }, decks: [DIA1, DIA2] },
  { saida: "hora-do-sorteio.jpg", svg: "4.svg", x0: 30, remover: [6, 7, 8, 9], decks: [DIA1, DIA2] },
  { saida: "hora-do-sorteio-logos.png", svg: "4.svg", x0: 30, manter: [6, 7, 8, 9], mover: { 6: [53, 0], 7: [53, 0], 8: [53, 0], 9: [53, 0] }, decks: [DIA1, DIA2] },
  { saida: "sorteio-dourado.jpg", svg: "5.svg", x0: 26, remover: [8, 9, 10, 11], decks: [DIA2] },
  { saida: "sorteio-dourado-logos.png", svg: "5.svg", x0: 26, manter: [8, 9, 10, 11], mover: { 8: [-68, 0], 9: [27, 0], 10: [27, 0], 11: [27, 0] }, decks: [DIA2] },
];

for (const t of TELAS) {
  const svg = fs.readFileSync(path.join(pastaCanva, t.svg), "utf8");
  const raiz = pathToFileURL(RAIZ).href;
  const fundo = t.breve ? fs.readFileSync(path.join(AQUI, "breve.html"), "utf8").replaceAll("{{TEXTO}}", t.breve).replaceAll("{{RAIZ}}", raiz) : "<meta charset=utf-8>";
  const cfg = { x0: t.x0, remover: t.remover || [], manter: t.manter || null, mover: t.mover || {} };
  const html = `${fundo}<style>html,body{margin:0;width:1800px;height:1080px;overflow:hidden}${t.breve ? "" : "body{background:transparent}"}
svg.canva{position:absolute;left:0;top:0;width:1800px;height:1080px}</style>
<div id="canva">${svg}</div><script>
const CFG=${JSON.stringify(cfg)};
const s=document.querySelector("#canva > svg"); s.classList.add("canva");
s.setAttribute("viewBox", CFG.x0+" 0 1350 810"); s.setAttribute("width","1800"); s.setAttribute("height","1080");
[...s.children].filter(e=>e.tagName!=="defs").forEach((e,i)=>{
  if (CFG.remover.includes(i) || (CFG.manter && !CFG.manter.includes(i))) { e.remove(); return; }
  const d=CFG.mover[i]; if (!d) return;
  const g=document.createElementNS("http://www.w3.org/2000/svg","g"); g.setAttribute("transform","translate("+d[0]+" "+d[1]+")");
  e.replaceWith(g); g.appendChild(e);
});
<\/script>`;
  const pagina = path.join(tmp, t.saida + ".html");
  const png = path.join(tmp, t.saida.replace(/\.\w+$/, "") + ".png");
  fs.writeFileSync(pagina, html);
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--force-device-scale-factor=${ESCALA}`, "--window-size=1800,1080",
    "--default-background-color=00000000", "--virtual-time-budget=20000", `--screenshot=${png}`, pathToFileURL(pagina).href], { stdio: "ignore" });
  const final = path.join(tmp, t.saida);
  if (t.saida.endsWith(".jpg")) execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", png, "-q:v", "3", final]);
  for (const d of t.decks) fs.copyFileSync(t.saida.endsWith(".jpg") ? final : png, path.join(d, t.saida));
  console.log(`${t.saida}: ${(fs.statSync(t.saida.endsWith(".jpg") ? final : png).size / 1e6).toFixed(2)} MB`);
}
fs.rmSync(tmp, { recursive: true, force: true });
