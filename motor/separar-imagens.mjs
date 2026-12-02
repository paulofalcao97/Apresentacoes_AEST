// Prepara uma cópia do deck empacotado para publicar como Artifact quando o index.html passa de 16 MB:
// tira do HTML as imagens embutidas grandes (base64 ≥ 40 kB) e grava cada uma em img/<hash>.<ext>.
// Uso: node motor/separar-imagens.mjs decks/<deck>/dist/<deck>/index.html <pasta-de-saída>
// Depois, publique <saída>/index.html com `root` = <saída> e `files` = a lista de img/* impressa no fim.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const [, , origem, saida] = process.argv;
if (!origem || !saida) { console.error("Uso: node motor/separar-imagens.mjs <index.html> <pasta-de-saída>"); process.exit(1); }
const EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" };
fs.mkdirSync(path.join(saida, "img"), { recursive: true });
const feitos = new Set();
const html = fs.readFileSync(origem, "utf8").replace(/data:(image\/[a-z+]+);base64,([A-Za-z0-9+/=]+)/g, (m, tipo, b64) => {
  if (!EXT[tipo] || b64.length < 40000) return m;
  const nome = `img/${crypto.createHash("sha1").update(b64).digest("hex").slice(0, 12)}.${EXT[tipo]}`;
  if (!feitos.has(nome)) { fs.writeFileSync(path.join(saida, nome), Buffer.from(b64, "base64")); feitos.add(nome); }
  return nome;
});
fs.writeFileSync(path.join(saida, "index.html"), html);
console.log(`index.html: ${(Buffer.byteLength(html) / 1e6).toFixed(1)} MB · ${feitos.size} imagens em img/`);
console.log(JSON.stringify([...feitos].map((p) => ({ path: p }))));
