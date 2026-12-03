// OBSOLETO desde 03/12/2026: o roteiro foi reestruturado (blocos trocaram de dia) e o index.html passou a ser editado direto.
// Rodar este script de novo duplicaria slides. As fontes em dados/fonte-*.html ficam só como histórico.
throw new Error("montar.mjs obsoleto: edite o index.html do deck direto.");
// Expande dados/fonte-*.html (macros) e encaixa no index.html, na ordem do roteiro.
// Uso: node decks/2026-12-10-encontro-gerencial-dia-1/dados/montar.mjs
// Pode rodar de novo: substitui o que estiver entre os marcadores @bloco:inicio / @bloco:fim.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const INDEX = path.join(AQUI, "..", "index.html");

const LB = `    <div class="logos"><img class="logo-ses" src="../../marca/logos/ses-2023-2026.png" alt="SES-MG"><img class="logo-evento" src="../../marca/logos/encontro-gerencial-2026.png" alt="Encontro Gerencial de Resultados 2026"></div>`;
const LA = `    <img class="logo-evento-topo" src="../../marca/logos/encontro-gerencial-2026.png" alt="Encontro Gerencial de Resultados 2026">
    <div class="logos"><span class="tag-sus">Tornar real<br>o SUS ideal</span><img class="logo-ses" src="../../marca/logos/ses-2023-2026.png" alt="SES-MG"></div>`;
const TIPOS = { video: "Vídeo", apresentacao: "Apresentação", dinamica: "Dinâmica", intervalo: "Intervalo" };

const onda = (id, d, extra = "") => `    <div class="onda-trilha azul ${extra}">
      <svg viewBox="0 0 1800 1080" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1800" y2="0"><stop offset="0" stop-color="#5CC3F2"/><stop offset=".45" stop-color="#0AA0E6"/><stop offset=".8" stop-color="#0C6BAA"/><stop offset="1" stop-color="#FF8900"/></linearGradient></defs>
        <path class="halo" stroke="url(#${id})" d="${d}"/>
        <path class="guia" stroke="url(#${id})" d="${d}"/>
      </svg>`;
const ONDAS = {
  "@ONDA": "M-40 740 C240 740 380 570 640 600 S1010 700 1220 550 S1560 430 1840 480",
  "@ONDA2": "M-40 430 C220 330 460 330 660 390 S1060 450 1260 370 S1600 310 1840 340",
  "@ONDA3": "M-40 690 C240 690 380 570 640 600 S1010 680 1220 570 S1560 490 1840 520",
};

let nOnda = 0;
function expandir(txt) {
  return txt.split("\n").map((linha) => {
    const t = linha.trim();
    if (t === "@LB") return LB;
    if (t === "@LA") return LA;
    if (ONDAS[t]) return onda(`ot-${++nOnda}`, ONDAS[t], t === "@ONDA3" ? "densa" : "");
    if (t.startsWith("@HEX ")) {
      const ic = t.slice(5).trim(), id = `hx-${++nOnda}`;
      return `    <div class="selo-hex" style="right:200px" data-anim="zoom">
      <svg class="hex" viewBox="0 0 300 300" aria-hidden="true">
        <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0AA0E6"/><stop offset="1" stop-color="#0C6BAA"/></linearGradient></defs>
        <polygon points="270,170 210,274 90,274 30,170 90,66 210,66" fill="url(#${id})"/>
        <polygon points="290,58 267,98 221,98 198,58 221,18 267,18" fill="#097CC0" stroke="#fff" stroke-width="8"/>
      </svg>
      <span class="ic" data-icone="${ic}" style="margin-top:-45px"></span>
    </div>`;
    }
    if (t.startsWith("@PONTOS ")) {
      // @PONTOS acesos total estilo → grade de pontos (1 ponto = 1 unidade), os acesos entram em sequência
      const [on, total, ...st] = t.slice(8).trim().split(" ");
      const pts = Array.from({ length: +total }, (_, k) => (k < +on ? `<i class="on" style="--n:${k}"></i>` : "<i></i>")).join("");
      return `    <div class="pontos" style="${st.join(" ")}" aria-label="${on} de ${total}">${pts}</div>`;
    }
    if (t.startsWith("@VOZ ")) {
      // @VOZ n → onda de voz com n barras de alturas variadas
      const n = +t.slice(5);
      const bar = Array.from({ length: n }, (_, k) => `<i style="--n:${k}; --h:${Math.round(35 + 60 * Math.abs(Math.sin(k * 1.7) * Math.cos(k * 0.45)))}%"></i>`).join("");
      return `    <div class="voz" aria-hidden="true">${bar}</div>`;
    }
    if (t.startsWith("@REDE ")) {
      // @REDE ícone estilo → hub laranja com 12 raios e nós azuis
      const [ic, ...st] = t.slice(6).trim().split(" ");
      const pts = Array.from({ length: 12 }, (_, k) => [200 + 160 * Math.cos((k * Math.PI) / 6), 200 + 160 * Math.sin((k * Math.PI) / 6)].map((v) => v.toFixed(1)));
      const linhas = pts.map(([x, y], k) => `<line x1="200" y1="200" x2="${x}" y2="${y}" style="--n:${k}"/>`).join("");
      const nos = pts.map(([x, y], k) => `<circle class="no" cx="${x}" cy="${y}" r="22" style="--n:${k}"/>`).join("");
      return `    <div class="rede" style="${st.join(" ")}" aria-hidden="true"><svg viewBox="0 0 400 400">${linhas}${nos}<circle class="hub" cx="200" cy="200" r="70"/></svg><span class="ic" data-icone="${ic}"></span></div>`;
    }
    if (t.startsWith("@INCLUI ")) {
      // @INCLUI arquivo.html#chave → trecho entre <!-- @@chave --> e o próximo <!-- @@ (ou o fim) do arquivo em dados/
      const [arq, chave] = t.slice(8).trim().split("#");
      let txt = fs.readFileSync(path.join(AQUI, arq), "utf8");
      if (chave) {
        const ini = txt.indexOf(`<!-- @@${chave} -->`);
        if (ini < 0) throw new Error(`trecho não encontrado: ${arq}#${chave}`);
        const prox = txt.indexOf("<!-- @@", ini + 8);
        txt = txt.slice(ini, prox < 0 ? undefined : prox);
      }
      return expandir(txt.trimEnd());
    }
    if (t.startsWith("@PEND ")) {
      const [tipo, ic, titulo, texto] = t.slice(6).split("|").map((s) => s.trim());
      return `  <section class="slide pendente" data-pendente="${tipo}">
    <div class="pendente-cartao ${tipo}">
      <span class="tipo"><span class="ic" data-icone="${ic}"></span>${TIPOS[tipo] || tipo}</span>
      <h2>${titulo}</h2>
      <p>${texto}</p>
    </div>
  </section>`;
    }
    return linha;
  }).join("\n");
}

function encaixar(html, bloco, conteudo, ancora, depois = false) {
  const ini = `  <!-- @${bloco}:inicio (gerado por dados/montar.mjs a partir de dados/fonte-${bloco}.html; edite a fonte) -->`;
  const fim = `  <!-- @${bloco}:fim -->`;
  const novo = `${ini}\n${conteudo}\n${fim}`;
  const a = html.indexOf(ini.slice(0, ini.indexOf(" (")));
  if (a >= 0) {
    const b = html.indexOf(fim, a) + fim.length;
    return html.slice(0, a) + novo + html.slice(b);
  }
  const p = html.indexOf(ancora);
  if (p < 0) throw new Error("âncora não encontrada: " + ancora);
  const pos = depois ? p + ancora.length : p;
  return html.slice(0, pos) + (depois ? "\n" : "") + novo + "\n\n" + html.slice(pos);
}

let html = fs.readFileSync(INDEX, "utf8");
html = encaixar(html, "subras", expandir(fs.readFileSync(path.join(AQUI, "fonte-subras.html"), "utf8")), "  <!-- ================= SUBGF · Inteligência do Gasto");
html = encaixar(html, "fim", expandir(fs.readFileSync(path.join(AQUI, "fonte-fim.html"), "utf8")), "\n</main>", false);
fs.writeFileSync(INDEX, html);
console.log("Slides no deck:", (html.match(/<section class="slide/g) || []).length);
