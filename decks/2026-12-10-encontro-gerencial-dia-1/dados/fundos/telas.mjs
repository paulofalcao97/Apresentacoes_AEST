// Gera as telas de transição em vetor, a 2× do quadro (3600×2160), para ficarem nítidas até num telão 4K:
//   comecaremos-em-breve.jpg e voltaremos-em-breve.jpg (breve.html + logos do Canva em logos-evento.svg)
//   medalhas.jpg e com-a-palavra-os-mineiros.jpg (vinhetas.html)
// No Canva essas artes eram imagens de 1280×720 ou 1920×1080; redesenhadas aqui, não dependem mais delas.
// JPEG sem subamostragem de cor (4:4:4), para o texto azul não borrar nas bordas.
// Uso: node decks/2026-12-10-encontro-gerencial-dia-1/dados/fundos/telas.mjs   (CHROME=<caminho do Chrome> se não for o padrão do Windows)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, "../../../..");
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const ESCALA = 2;

const DIA1 = path.join(RAIZ, "decks/2026-12-10-encontro-gerencial-dia-1/assets/fundos");
const DIA2 = path.join(RAIZ, "decks/2026-12-11-encontro-gerencial-dia-2/assets/fundos");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "telas-"));
const raiz = pathToFileURL(RAIZ).href;

// Logos da pág. 1 do Canva (exportada em PDF e convertida com pdftocairo, sem o fundo). Mesmo enquadramento do recompor.mjs:
// recorte 5:3 a partir de x = 45 e logos deslocados (−30, +16) → viewBox começando em (75, −16).
const logos = fs.readFileSync(path.join(AQUI, "logos-evento.svg"), "utf8")
  .replace(/<\?xml[^>]*\?>/, "")
  .replace(/<svg([^>]*?) width="[^"]*" height="[^"]*" viewBox="[^"]*"/, '<svg$1 class="logos" viewBox="75 -16 1350 810" width="1800" height="1080"');
const cssLogos = "<style>svg.logos{position:absolute;left:0;top:0;width:1800px;height:1080px;pointer-events:none}</style>";

const breve = (texto) => fs.readFileSync(path.join(AQUI, "breve.html"), "utf8").replaceAll("{{TEXTO}}", texto).replaceAll("{{RAIZ}}", raiz) + cssLogos + logos;
const vinheta = (tela) => fs.readFileSync(path.join(AQUI, "vinhetas.html"), "utf8").replaceAll("{{TELA}}", tela).replaceAll("{{RAIZ}}", raiz);

const TELAS = [
  { saida: "comecaremos-em-breve.jpg", html: breve("Começaremos"), decks: [DIA1, DIA2] },
  { saida: "voltaremos-em-breve.jpg", html: breve("Voltaremos"), decks: [DIA1] },
  { saida: "medalhas.jpg", html: vinheta("medalhas"), decks: [DIA1, DIA2] },
  { saida: "com-a-palavra-os-mineiros.jpg", html: vinheta("mineiros"), decks: [DIA1, DIA2] },
];

for (const t of TELAS) {
  const pagina = path.join(tmp, t.saida + ".html");
  const png = path.join(tmp, t.saida + ".png");
  const final = path.join(tmp, t.saida);
  fs.writeFileSync(pagina, t.html);
  execFileSync(CHROME, ["--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", `--force-device-scale-factor=${ESCALA}`, "--window-size=1800,1080",
    "--virtual-time-budget=20000", `--screenshot=${png}`, pathToFileURL(pagina).href], { stdio: "ignore" });
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", png, "-pix_fmt", "yuvj444p", "-q:v", "2", final]);
  for (const d of t.decks) fs.copyFileSync(final, path.join(d, t.saida));
  console.log(`${t.saida}: ${(fs.statSync(final).size / 1e6).toFixed(2)} MB`);
}
fs.rmSync(tmp, { recursive: true, force: true });
