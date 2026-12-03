// Gera oficial/mg-macros.svg: uma <path> por macrorregião de saúde (municípios unidos), leve para usar em slide.
// Fonte: proxy-ibge/mg-municipios.geojson (malha) + oficial/municipios-micro-macro-2026.csv (SES-MG/SUBR).
// Uso: node dados-base/regioes-saude/gerar-macros-svg.mjs
import fs from "fs";
import { fileURLToPath } from "url";
const base = fileURLToPath(new URL(".", import.meta.url));
const geo = JSON.parse(fs.readFileSync(base + "proxy-ibge/mg-municipios.geojson", "utf8"));
const linhas = fs.readFileSync(base + "oficial/municipios-micro-macro-2026.csv", "utf8").trim().split("\n").slice(1);
const macroDe = {};
for (const l of linhas) {
  const c = []; l.replace(/("(?:[^"]|"")*"|[^,]*)(,|$)/g, (_, v) => { c.push(v.replace(/^"|"$/g, "")); return ""; });
  macroDe[c[0]] = { cod: c[7], nome: c[8] };
}
const W = 400, k = Math.cos(18.5 * Math.PI / 180);
const aneis = f => f.geometry.type === "Polygon" ? f.geometry.coordinates : f.geometry.coordinates.flat();
let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
for (const f of geo.features) for (const a of aneis(f)) for (const [x, y] of a) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
const s = W / ((x1 - x0) * k), H = Math.ceil((y1 - y0) * s);
// coordenadas em grade de 0,25 px: vértices compartilhados continuam iguais entre municípios vizinhos
const P = ([x, y]) => [Math.round((x - x0) * k * s * 4) / 4, Math.round((y1 - y) * s * 4) / 4];
const chave = (a, b) => (a < b ? a + "|" + b : b + "|" + a);

const nomes = {}, contagem = {}; // contagem[macro][segmento] = quantas vezes aparece
for (const f of geo.features) {
  const m = macroDe[f.properties.codarea]; if (!m) throw new Error("município sem macro: " + f.properties.codarea);
  nomes[m.cod] = m.nome; const cm = contagem[m.cod] ??= {};
  for (const a of aneis(f)) {
    const pts = a.map(p => P(p).join(","));
    for (let i = 0; i < pts.length - 1; i++) if (pts[i] !== pts[i + 1]) { const kk = chave(pts[i], pts[i + 1]); cm[kk] = (cm[kk] || 0) + 1; }
  }
}
// contorno da macro = segmentos que aparecem uma vez só dentro dela; encadeia em anéis e simplifica
function contorno(cm) {
  const viz = {};
  for (const [kk, n] of Object.entries(cm)) if (n === 1) { const [a, b] = kk.split("|"); (viz[a] ??= []).push(b); (viz[b] ??= []).push(a); }
  const usado = new Set(), aneisF = [], abertas = [];
  const andar = (ini, v0) => {
    usado.add(chave(ini, v0));
    const cad = [ini]; let at = v0;
    while (at !== ini) {
      cad.push(at);
      const nx = viz[at].find(v => !usado.has(chave(at, v)));
      if (!nx) return { cad, fechada: false };
      usado.add(chave(at, nx)); at = nx;
    }
    return { cad, fechada: true };
  };
  // malha do IBGE tem pequenas frestas entre vizinhos: começa pelas pontas soltas (grau ímpar), depois os anéis
  const ordem = Object.keys(viz).sort((a, b) => (viz[b].length % 2) - (viz[a].length % 2));
  for (const ini of ordem) for (const v0 of viz[ini]) {
    if (usado.has(chave(ini, v0))) continue;
    const r = andar(ini, v0); (r.fechada ? aneisF : abertas).push(r.cad.map(p => p.split(",").map(Number)));
  }
  // costura as cadeias abertas pela ponta mais próxima até fechar
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  while (abertas.length) {
    let cad = abertas.shift();
    for (;;) {
      const fim = cad.at(-1); let melhor = -1, inv = false, dm = dist(fim, cad[0]);
      abertas.forEach((c, i) => { const d1 = dist(fim, c[0]), d2 = dist(fim, c.at(-1)); if (d1 < dm) { dm = d1; melhor = i; inv = false; } if (d2 < dm) { dm = d2; melhor = i; inv = true; } });
      if (melhor < 0) break;
      const c = abertas.splice(melhor, 1)[0]; cad = cad.concat(inv ? c.reverse() : c);
    }
    aneisF.push(cad);
  }
  const d = [];
  for (const pts of aneisF) {
    const q = [pts[0]];
    for (const p of pts.slice(1)) { const r = q.at(-1); if (Math.hypot(p[0] - r[0], p[1] - r[1]) >= 1.5) q.push(p); }
    if (q.length > 3) d.push("M" + q.map(p => p.map(n => Math.round(n)).join(" ")).join("L") + "Z");
  }
  return d.join("");
}
const slug = n => n.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]+/g, "-");
let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="mapa-macros">\n`;
for (const cod of Object.keys(nomes).sort()) out += `<path data-macro="${slug(nomes[cod])}" d="${contorno(contagem[cod])}"><title>${nomes[cod]}</title></path>\n`;
out += `</svg>\n`;
fs.writeFileSync(base + "oficial/mg-macros.svg", out);
console.log(Object.keys(nomes).length, "macros;", (out.length / 1024).toFixed(0), "KB");
