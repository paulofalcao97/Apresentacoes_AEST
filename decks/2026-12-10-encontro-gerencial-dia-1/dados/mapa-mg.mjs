// Gera o contorno de MG em SVG (assets/mg-contorno.svg) e a posição (%) de municípios no mesmo quadro.
// Uso: node decks/2026-12-10-encontro-gerencial-dia-1/dados/mapa-mg.mjs "Sete Lagoas" "Divinópolis" ...
// Fonte: malhas do IBGE em dados-base/regioes-saude/proxy-ibge/.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const base = path.join(RAIZ, "dados-base/regioes-saude/proxy-ibge");
const contorno = JSON.parse(fs.readFileSync(path.join(base, "mg-contorno.geojson"), "utf8"));
const munis = JSON.parse(fs.readFileSync(path.join(base, "mg-municipios.geojson"), "utf8"));
const nomes = JSON.parse(fs.readFileSync(path.join(base, "mg-municipios.json"), "utf8"));
const aneis = (g) => (g.type === "Polygon" ? g.coordinates : g.coordinates.flat());
const pts = contorno.features.flatMap((f) => aneis(f.geometry)).flat();
const lon0 = Math.min(...pts.map((p) => p[0])), lon1 = Math.max(...pts.map((p) => p[0]));
const lat0 = Math.min(...pts.map((p) => p[1])), lat1 = Math.max(...pts.map((p) => p[1]));
const k = Math.cos(((lat0 + lat1) / 2) * Math.PI / 180);
const W = 1000, H = Math.round(W * (lat1 - lat0) / ((lon1 - lon0) * k));
const xy = ([lo, la]) => [((lo - lon0) / (lon1 - lon0)) * W, ((lat1 - la) / (lat1 - lat0)) * H];
const d = contorno.features.flatMap((f) => aneis(f.geometry)).map((r) => "M" + r.map((p) => xy(p).map((v) => v.toFixed(1)).join(",")).join("L") + "Z").join("");
fs.writeFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "../assets/mg-contorno.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><path d="${d}" fill="#EEF4F9" stroke="#B9D3E8" stroke-width="3" stroke-linejoin="round"/></svg>\n`);
const porNome = (n) => nomes.find((m) => m.nome.toLowerCase() === n.toLowerCase());
console.log(`quadro ${W}x${H} (proporção ${(W / H).toFixed(3)})`);
for (const n of process.argv.slice(2)) {
  const m = porNome(n);
  if (!m) { console.log("não achei:", n); continue; }
  const f = munis.features.find((f) => String(f.properties.codarea) === String(m.ibge7));
  const ps = aneis(f.geometry).flat();
  const c = [ps.reduce((s, p) => s + p[0], 0) / ps.length, ps.reduce((s, p) => s + p[1], 0) / ps.length];
  const [x, y] = xy(c);
  console.log(`${n}: left ${(x / W * 100).toFixed(1)}%  top ${(y / H * 100).toFixed(1)}%`);
}
