/* Motor de decks AEST: escala, navegação, ícones, contadores, modo edição e impressão.
   Sem dependências e funcionando em file://. */
(() => {
  "use strict";
  const doc = document.documentElement;
  const deck = document.querySelector(".deck");
  if (!deck) return;

  /* Painel 15:3 (LED único do Minascentro): <main class="deck" data-painel="4b">. O deck continua escrito em 5:3;
     ao abrir, cada slide vira um quadro 15:3 = slide à esquerda, campo branco com o logo do evento no meio e uma
     cópia do slide à direita (sem som e sem clique). Slide só de vídeo (.slide.video) fica sozinho, no centro, em
     altura cheia; a apresentação embutida fica no meio. Sem data-painel, nada muda (plano B: o deck 5:3 como está).
     O logo do meio vem de <img class="painel-logo" src=(logo) alt="" hidden> fora do <main> (assim o construir.mjs embute).
     Mini logos e molduras dos quadros saem pelo CSS (.painel-4b). */
  /* Modo negativo (baixa visão): ?negativo na URL, data-negativo no <html> ou a tecla N.
     Inverte a luminosidade e mantém os matizes; fotos e vídeos voltam às cores naturais (CSS .negativo). */
  if (new URLSearchParams(location.search).has("negativo") || doc.hasAttribute("data-negativo")) doc.classList.add("negativo");
  addEventListener("keydown", (e) => {
    if ((e.key === "n" || e.key === "N") && !e.ctrlKey && !e.metaKey && !e.altKey && !document.querySelector(".editando, [contenteditable=true]:focus"))
      doc.classList.toggle("negativo");
  });
  // ?5x3 na URL abre o deck como sempre foi (plano B), mesmo com data-painel
  if (new URLSearchParams(location.search).has("5x3")) deck.removeAttribute("data-painel");
  /* Mapa de MG: <div class="mapa-mg"> recebe uma cópia do <template id="mapa-mg"> (antes do painel, para ir também à cópia t3).
     A cópia leva data-gerado: some ao salvar, e o template continua no arquivo. */
  const tplMapa = document.getElementById("mapa-mg");
  if (tplMapa) deck.querySelectorAll(".mapa-mg:empty").forEach((m) => {
    const svg = tplMapa.content.firstElementChild.cloneNode(true);
    svg.setAttribute("data-gerado", "");
    m.append(svg);
  });

  if (deck.dataset.painel === "4b") {
    deck.dataset.proporcaoOriginal = deck.dataset.proporcao || "";
    deck.dataset.proporcao = "15:3";
    const logo = document.querySelector("img.painel-logo")?.getAttribute("src") || "";
    /* Campo do logo por slide: data-ala="cor marinho" (classes de .ala; o logo fica branco) e/ou
       <img class="painel-arte" src=(fundo) hidden> dentro do slide (imagem de fundo do campo, logo branco).
       data-ala-logo="#89320a" pinta o logo dessa cor. Sem nada: campo branco com o logo colorido. */
    const campo = (pos, s) => {
      // Copia o <img> inteiro: no empacotado, imagem repetida vira classe ref-N (o src é um GIF vazio)
      const arte = s.querySelector(":scope > img.painel-arte")?.cloneNode();
      if (arte) { arte.removeAttribute("hidden"); arte.classList.remove("painel-arte"); }
      // Telas de fundo único (.tela-grad): o campo do meio fica transparente sobre o degradê do painel, com a logo branca
      const tipo = s.dataset.ala || (arte ? "arte" : s.matches(".tela-grad") ? "grad" : "logo-branco");
      const fundo = arte ? arte.outerHTML : "";
      const cor = s.dataset.alaLogo;
      // Pinta via filtro SVG da própria página (mask-image falha em file:// por regra de origem)
      let tinta = "";
      if (cor) {
        const id = "tinta-" + cor.replace(/[^\w]/g, "");
        if (!document.getElementById(id)) document.body.insertAdjacentHTML("beforeend",
          `<svg width="0" height="0" style="position:absolute" aria-hidden="true" data-gerado-painel><filter id="${id}" color-interpolation-filters="sRGB"><feFlood flood-color="${cor}"/><feComposite in2="SourceGraphic" operator="in"/></filter></svg>`);
        tinta = ` style="filter:url(#${id}); opacity:1"`;
      }
      const marca = `<img class="logo-ala completo" src="${logo}" alt=""${tinta}>`;
      return `<div class="ala ${tipo}${arte && !/\barte\b/.test(tipo) ? " arte" : ""} ${pos}" data-gerado-painel>${fundo}${marca}</div>`;
    };
    const COPIAR = ["data-topico", "data-nivel", "data-bloco", "data-transicao"];
    let par = 0;
    deck.querySelectorAll(":scope > .slide").forEach((s) => {
      const q = document.createElement("section");
      q.className = "slide painel-4b";
      COPIAR.forEach((a) => s.hasAttribute(a) && q.setAttribute(a, s.getAttribute(a)));
      q._quadro = s;
      s.before(q);
      s.dataset.quadro = "orig";
      if (s.matches(".video")) { q.classList.add("painel-video"); s.classList.add("t-video"); q.append(s); return; }
      // data-painel-pos="so-logo": o painel inteiro branco, só com o logo colorido no meio (o slide fica escondido)
      if (s.dataset.painelPos === "so-logo") {
        s.classList.add("t1", "painel-oculto"); q.append(s); q.insertAdjacentHTML("beforeend", campo("t2", s));
        // .logo-vira-video: sai do slide escondido e fica por cima do painel inteiro
        const lv = s.querySelector(".logo-vira-video");
        if (lv) q.append(lv);
        return;
      }
      // data-painel-pos="centro": o slide sozinho no meio e os campos dos lados (ex.: a capa)
      if (s.matches(".embutido") || s.dataset.painelPos === "centro") { s.classList.add("t2"); q.insertAdjacentHTML("beforeend", campo("t1", s)); q.append(s); q.insertAdjacentHTML("beforeend", campo("t3", s)); return; }
      // o que precisa andar junto nas duas cópias ganha um par
      s.querySelectorAll(".rodizio").forEach((r) => (r.dataset.par = ++par));
      s.querySelectorAll(".cronometro:not([data-grupo])").forEach((c) => (c.dataset.grupo = "painel-" + ++par));
      if (s.matches(".tela-grad")) q.classList.add("grad-15x3"); // o degradê atravessa os três quadros
      const c = s.cloneNode(true);
      c.dataset.quadro = "copia";
      c.setAttribute("aria-hidden", "true");
      c.inert = true;
      c.querySelectorAll("audio").forEach((a) => a.remove());
      c.querySelectorAll("video").forEach((v) => { v.muted = true; v.setAttribute("muted", ""); v.removeAttribute("data-ao-fim"); });
      c.querySelectorAll("iframe").forEach((f) => f.remove());
      s.classList.add("t1");
      c.classList.add("t3");
      q.append(s);
      q.insertAdjacentHTML("beforeend", campo("t2", s));
      q.append(c);
    });
  }
  const painel = deck.dataset.painel === "4b";
  /* O slide de navegação que contém um elemento (no painel, o quadro 15:3; fora dele, o próprio slide) */
  const topo = (el) => el.closest(".deck > .slide");

  const slides = Array.from(deck.querySelectorAll(":scope > .slide"));
  const params = new URLSearchParams(location.search);
  if (params.has("estatico")) document.body.classList.add("estatico");

  /* Proporção: altura fixa 1080; largura = 1080 × a/b (padrão 16:9) */
  const [pa, pb] = (deck.dataset.proporcao || "16:9").split(":").map(Number);
  const H = 1080, W = Math.round(H * pa / pb);
  doc.style.setProperty("--w", W + "px");
  doc.style.setProperty("--h", H + "px");
  const pagina = document.createElement("style");
  pagina.dataset.gerado = "";
  pagina.textContent = `@page { size: ${W}px ${H}px; margin: 0; }`;
  document.head.appendChild(pagina);

  /* Recorte 5:3 do painel (?recorte ou data-recorte="5x3" no <main>): o painel 15:3 é montado igual, mas a tela
     mostra só o quadro principal de cada slide (1800×1080): o slide da esquerda; nos de só logo e nos centralizados,
     o meio; nos vídeos, o vídeo. Serve para testar o LED com a logo no meio e o deck repetido dos lados. */
  // ?recorte=meio (ou data-recorte="meio"): mostra sempre o campo do meio (a logo de cada slide, com as cores do 15:3)
  const recorte = painel && (params.has("recorte") || !!deck.dataset.recorte);
  const meio = (params.get("recorte") || deck.dataset.recorte) === "meio";
  const WV = recorte ? 1800 : W;
  if (recorte) {
    deck.classList.add("recorte-5x3");
    deck.style.width = WV + "px";
    slides.forEach((q) => {
      if (q.matches(".painel-video")) q.classList.add("r-video");
      else if (meio || q.querySelector(":scope > .painel-oculto, :scope > .slide.t2")) q.classList.add("r-meio");
    });
    pagina.textContent = `@page { size: ${WV}px ${H}px; margin: 0; }`;
  }
  function escalar() {
    const s = Math.min(innerWidth / WV, innerHeight / H);
    if (s > 0) deck.style.setProperty("--escala", s);
  }
  addEventListener("resize", escalar);
  escalar();

  /* Ícones Lucide: <span class="ic" data-icone="nome"></span> */
  const ICONES = window.ICONES || {};
  deck.querySelectorAll("[data-icone]").forEach((el) => {
    const svg = ICONES[el.dataset.icone];
    if (svg) el.innerHTML = svg;
    else console.warn("Ícone não encontrado:", el.dataset.icone);
  });

  /* Trilha em onda: posiciona cada .no[data-t] ao longo do path.guia e mede o path para a animação */
  deck.querySelectorAll(".onda-trilha").forEach((tr) => {
    const guia = tr.querySelector("path.guia");
    if (!guia) return;
    const L = guia.getTotalLength();
    tr.style.setProperty("--comp", Math.ceil(L) + 1);
    tr.querySelectorAll(".no[data-t]").forEach((no) => {
      const p = guia.getPointAtLength(parseFloat(no.dataset.t) * L);
      no.style.left = p.x + "px";
      no.style.top = p.y + "px";
      /* rótulo alinhado à esquerda a partir do nó; perto da borda direita, passa a terminar no nó */
      const rot = no.querySelector(".rot");
      if (rot && no.dataset.rot) no.classList.toggle("fim", no.dataset.rot === "fim");
      else if (rot) no.classList.toggle("fim", p.x - no.offsetWidth / 2 + (rot.offsetWidth || 380) > tr.offsetWidth - 40);
    });
    /* Rótulos do mesmo lado (acima/abaixo) não podem se cruzar: estreita o rótulo "fim" e depois o vizinho */
    ["acima", "abaixo"].forEach((lado) => {
      const rots = [...tr.querySelectorAll(`.no.${lado}[data-t] .rot`)]
        .sort((a, b) => parseFloat(a.parentElement.style.left) - parseFloat(b.parentElement.style.left));
      const MIN = 240, FOLGA = 28;
      for (let i = 0; i + 1 < rots.length; i++) {
        const a = rots[i], b = rots[i + 1];
        let falta = a.getBoundingClientRect().right - b.getBoundingClientRect().left;
        const esc = a.getBoundingClientRect().width / a.offsetWidth || 1;
        falta = falta / esc + FOLGA;
        if (falta <= 0) continue;
        if (b.parentElement.classList.contains("fim")) {
          const tira = Math.min(falta, b.offsetWidth - MIN);
          if (tira > 0) { b.style.width = b.offsetWidth - tira + "px"; falta -= tira; }
        }
        if (falta > 0) a.style.width = Math.max(MIN, a.offsetWidth - falta) + "px";
      }
    });
  });

  /* Números que não cabem: reduz a fonte até caber na largura disponível (sem quebrar linha) */
  function caber(el) {
    el.style.fontSize = "";
    const box = el.closest(".num-card, .bloco, .passo-card, .destaque, .lado, .pb, .degrau") || el.parentElement;
    const cs = getComputedStyle(box);
    /* espaço livre: a largura do próprio elemento (bloco) ou o miolo da caixa, o que for menor */
    const livre = Math.min(el.clientWidth || Infinity, box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
    /* ícone solto no canto do card: o texto do número não pode passar por baixo dele */
    let limIc = Infinity, esc = 1;
    const ic = box.querySelector(":scope > .ic");
    if (ic && getComputedStyle(ic).position === "absolute") {
      esc = box.getBoundingClientRect().width / box.offsetWidth || 1;
      const ri = ic.getBoundingClientRect(), re = el.getBoundingClientRect();
      if (ri.bottom > re.top && ri.top < re.bottom) limIc = (ri.left - re.left) / esc - 14;
    }
    const larguraTexto = () => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().width / esc; };
    let fs = parseFloat(getComputedStyle(el).fontSize), guarda = 40;
    while (guarda-- > 0 && (el.scrollWidth > livre + 1 || larguraTexto() > limIc) && fs > 18) { fs *= 0.94; el.style.fontSize = fs + "px"; }
  }
  const ajustarNumeros = () => deck.querySelectorAll(".num, .bloco .grande, .passo-card .grande, .val").forEach((el) => {
    const t = el.dataset.final || el.textContent; const v = el.textContent; el.textContent = t; caber(el); el.textContent = v;
  });
  ajustarNumeros();
  document.fonts?.ready.then(ajustarNumeros);

  /* Revelação por clique: [data-clique="N"] só aparece no N-ésimo avanço dentro do slide.
     Dentro de cada grupo, a ordem de entrada (--i) recomeça do zero. [data-esmaece="N"] esmaece no avanço N. */
  slides.forEach((s) => {
    const grupos = {};
    const quadros = [...s.querySelectorAll(".slide")];
    s.querySelectorAll("[data-clique]").forEach((el) => {
      const n = parseInt(el.dataset.clique, 10) || 1;
      (grupos[n + "|" + quadros.indexOf(el.closest(".slide"))] ??= []).push(el); // cada cópia do painel conta do zero
    });
    Object.values(grupos).forEach((els) => {
      let i = 0;
      els.forEach((g) => [g, ...g.querySelectorAll("[data-anim]")].forEach((el) => {
        if (el.hasAttribute("data-anim") && !el.style.getPropertyValue("--i")) el.style.setProperty("--i", i++);
      }));
    });
    const marcas = [...s.querySelectorAll("[data-clique], [data-esmaece]")].map((el) => parseInt(el.dataset.clique || el.dataset.esmaece, 10) || 1);
    if (marcas.length) s.dataset.cliques = Math.max(...marcas);
  });
  function mostrarPasso(s, k, completo) {
    s.dataset.passo = k;
    // Painel 15:3: os quadros de dentro (original e cópia) também recebem o passo, para o CSS .x[data-passo] valer lá (ex.: caminhão das Etapas)
    s.querySelectorAll(":scope > .slide").forEach((q) => (q.dataset.passo = k));
    s.querySelectorAll("[data-clique]").forEach((el) => {
      const antes = el.classList.contains("revelado");
      el.classList.toggle("revelado", (parseInt(el.dataset.clique, 10) || 1) <= k);
      // Números revelados no clique contam a partir desse momento (fora do modo estático)
      if (!antes && el.classList.contains("revelado") && s.classList.contains("ativo") && !document.body.classList.contains("estatico") && !document.body.classList.contains("editando") && !matchMedia("(prefers-reduced-motion: reduce)").matches)
        [el, ...el.querySelectorAll("[data-contar]")].filter((x) => x.hasAttribute("data-contar")).forEach(contar);
    });
    s.querySelectorAll("[data-esmaece]").forEach((el) => el.classList.toggle("esmaecido", (parseInt(el.dataset.esmaece, 10) || 1) <= k));
    logoViraVideo(s, completo);
  }
  /* .logo-vira-video[data-clique]: no clique, a logo do campo vai para a posição em que o vídeo começa e o vídeo
     segue dali (com som), parando no último quadro. Voltando ao slide, no estático ou sem movimento: já no fim. */
  function logoViraVideo(s, completo) {
    s.querySelectorAll(".logo-vira-video").forEach((lv) => {
      const v = lv.querySelector("video:not(.lv-loop)");
      if (!v) return;
      clearTimeout(lv._t); clearTimeout(lv._r);
      const on = lv.classList.contains("revelado");
      lv.parentElement?.classList.toggle("lv-revelado", on); // some com a logo do campo (painel 15:3)
      const fim = () => { const ir = () => { try { v.currentTime = Math.max(0, v.duration - 0.05); } catch (_) {} }; v.readyState >= 1 ? ir() : v.addEventListener("loadedmetadata", ir, { once: true }); };
      // <video class="lv-loop" loop muted>: trecho curto que continua quando o vídeo acaba (ex.: brilhos em volta da esfera).
      // Fica parado no primeiro quadro por baixo e só aparece e toca no fim, sem busca dentro do vídeo (não trava).
      const lp = lv.querySelector("video.lv-loop");
      const pararLoop = () => { if (!lp) return; lp.pause(); lv.classList.remove("em-loop"); try { lp.currentTime = 0; } catch (_) {} };
      const loop = () => { if (!lp || !lv.classList.contains("revelado") || !v.closest(".slide.ativo") || editando) return; lv.classList.add("em-loop"); lp.play?.().catch(() => {}); };
      if (lp && !v._loop) { v._loop = true; v.addEventListener("ended", loop); }
      pararLoop();
      lv.classList.remove("tocando", "rodando");
      if (!on) { v.pause(); lv.classList.remove("no-fim"); try { v.currentTime = 0; } catch (_) {} return; }
      if (completo && lp && !reduzido && !editando && !document.body.classList.contains("estatico") && s.classList.contains("ativo")) {
        v.pause(); lv.classList.add("no-fim"); fim(); loop(); return;
      }
      if (completo || reduzido || editando || document.body.classList.contains("estatico") || !s.classList.contains("ativo")) {
        v.pause(); lv.classList.add("no-fim"); fim(); return;
      }
      lv.classList.remove("no-fim");
      try { v.currentTime = 0; } catch (_) {}
      lv.classList.add("tocando");
      // O vídeo só aparece quando começa a tocar de verdade (evento "playing"); se o navegador demorar, aparece mesmo assim em 0,8 s
      const rodar = () => { clearTimeout(lv._r); if (lv.classList.contains("tocando")) lv.classList.add("rodando"); };
      lv._t = setTimeout(() => {
        v.muted = mudo;
        v.addEventListener("playing", rodar, { once: true });
        lv._r = setTimeout(rodar, 800);
        v.play?.().catch(rodar);
      }, (parseFloat(lv.dataset.atraso) || 1.25) * 1000);
    });
  }

  /* Ordem de entrada: cada [data-anim] recebe --i na ordem do documento, salvo se já tiver */
  slides.forEach((s) => {
    // Quadros 5:3 dentro de um slide 15:3 (.slide .slide): a contagem recomeça em cada quadro,
    // para as cópias do mesmo slide entrarem juntas
    const cont = new Map();
    s.querySelectorAll("[data-anim]").forEach((el) => {
      const q = el.closest(".slide"), i = cont.get(q) || 0;
      cont.set(q, i + 1);
      if (!el.style.getPropertyValue("--i")) el.style.setProperty("--i", i);
    });
  });

  /* Contadores: <span class="num" data-contar>2.437</span> (formato pt-BR, com prefixo e sufixo) */
  const animando = new WeakMap();
  function contar(el) {
    if (!("final" in el.dataset)) el.dataset.final = el.textContent.trim();
    const final = el.dataset.final;
    const m = final.match(/^(\D*?)(\d[\d.]*(?:,\d+)?)(.*)$/);
    if (!m) return;
    const [, pre, numStr, suf] = m;
    const dec = (numStr.split(",")[1] || "").length;
    const alvo = parseFloat(numStr.replace(/\./g, "").replace(",", "."));
    const fmt = (v) => pre + v.toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
    const atraso = (parseFloat(getComputedStyle(el.closest("[data-anim]") || el).getPropertyValue("--i")) || 0) * 110 + 200;
    const dur = 1400;
    const t0 = performance.now() + atraso;
    const id = {};
    animando.set(el, id);
    el.textContent = fmt(0);
    const passo = (t) => {
      if (animando.get(el) !== id) return;
      const p = Math.min(1, Math.max(0, (t - t0) / dur));
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = p >= 1 ? final : fmt(alvo * e);
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
    // Garantia: se o navegador pausar a animação (aba oculta), o valor final aparece mesmo assim
    setTimeout(() => { if (animando.get(el) === id) { animando.delete(el); el.textContent = final; } }, atraso + dur + 150);
  }
  function finalizarContadores(raiz) {
    raiz.querySelectorAll("[data-contar]").forEach((el) => {
      animando.delete(el);
      if ("final" in el.dataset) el.textContent = el.dataset.final;
    });
  }

  /* Rodízio: <div class="rodizio" data-intervalo="12"> com filhos .painel.
     Troca sozinho enquanto o slide está ativo; para no modo edição. ?painel=N fixa um painel (conferência). */
  // No painel 15:3, o rodízio da cópia (mesmo data-par) anda junto com o original
  const rodizios = Array.from(deck.querySelectorAll(".rodizio:not([data-quadro=copia] .rodizio)")).map((el) => {
    const copia = el.dataset.par ? deck.querySelector(`[data-quadro=copia] .rodizio[data-par="${el.dataset.par}"]`) : null;
    const seg = parseFloat(el.dataset.intervalo) || 12;
    const partes = [el, copia].filter(Boolean).map((r) => {
      const barra = document.createElement("div");
      barra.className = "rodizio-barra";
      barra.dataset.gerado = "";
      barra.innerHTML = "<i></i>";
      barra.style.setProperty("--dur", seg + "s");
      const cont = document.createElement("div");
      cont.className = "rodizio-cont";
      cont.dataset.gerado = "";
      r.closest(".slide").append(barra, cont);
      const paineis = Array.from(r.querySelectorAll(":scope > .painel"));
      paineis.forEach((p) => p.querySelectorAll(".num-card, .lista li, .foto").forEach((c, i) => c.style.setProperty("--i", i)));
      return { paineis, fill: barra.firstElementChild, cont };
    });
    return { el, paineis: partes[0].paineis, partes, seg, slide: topo(el), idx: -1, timer: null };
  });
  function mostrarPainel(r, i, animar) {
    i = (i + r.paineis.length) % r.paineis.length;
    const antes = r.idx;
    r.idx = i;
    r.partes.forEach((pt) => {
      if (antes >= 0) finalizarContadores(pt.paineis[antes]);
      pt.paineis.forEach((p, k) => p.classList.toggle("ativo", k === i));
      pt.cont.textContent = `${i + 1} / ${pt.paineis.length}`;
      pt.fill.classList.remove("correndo");
      if (animar) {
        void pt.fill.offsetWidth;
        pt.fill.classList.add("correndo");
        pt.paineis[i].querySelectorAll("[data-contar]").forEach(contar);
      } else finalizarContadores(pt.paineis[i]);
    });
  }
  function rodar(r, ligado) {
    clearInterval(r.timer);
    r.timer = null;
    const fixo = params.get("painel");
    if (fixo) { mostrarPainel(r, parseInt(fixo, 10) - 1, false); return; }
    const parado = !ligado || editando || document.body.classList.contains("estatico");
    if (parado) { mostrarPainel(r, Math.max(r.idx, 0), false); return; }
    mostrarPainel(r, r.idx < 0 ? 0 : r.idx, !reduzido);
    r.timer = setInterval(() => mostrarPainel(r, r.idx + 1, !reduzido), r.seg * 1000);
  }
  const atualizarRodizios = () => rodizios.forEach((r) => rodar(r, r.slide.classList.contains("ativo")));

  /* Cronômetro: <button class="cronometro" data-segundos="300">.
     Com data-grupo="x", os cronômetros do mesmo grupo (em vários slides) dividem um só relógio: o tempo continua de um slide para o outro. */
  const gruposCrono = new Map();
  const cronos = Array.from(deck.querySelectorAll(".cronometro")).map((el) => {
    const total = parseInt(el.dataset.segundos, 10) || 300;
    let tempo = el.querySelector(".tempo");
    if (!tempo) { tempo = document.createElement("span"); tempo.className = "tempo"; el.appendChild(tempo); }
    const g = el.dataset.grupo;
    if (g && gruposCrono.has(g)) { const c = gruposCrono.get(g); c.els.push(el); c.tempos.push(tempo); pintarCrono(c); return null; }
    const c = { el, els: [el], tempo, tempos: [tempo], total, resta: total * 1000, fim: 0, timer: null, chave: "aest-crono:" + location.pathname + ":" + (g || topo(el) && slides.indexOf(topo(el))) };
    if (g) gruposCrono.set(g, c);
    pintarCrono(c);
    return c;
  }).filter(Boolean);
  /* Com data-palco em qualquer slide do grupo, o cronômetro é "de palco": começa ao entrar em qualquer slide do grupo,
     não pausa com clique (só R zera), segue correndo fora dele e sobrevive a um F5 (sessionStorage). Ao zerar, pisca em "Tempo!". */
  const guardar = (c) => { try { c.fim ? sessionStorage.setItem(c.chave, String(c.fim)) : sessionStorage.removeItem(c.chave); } catch (_) {} };
  cronos.forEach((c) => {
    c.auto = c.els.some((el) => "palco" in el.dataset);
    if (!c.auto) return;
    let fim = 0; try { fim = +sessionStorage.getItem(c.chave) || 0; } catch (_) {}
    if (fim) { c.iniciado = true; c.resta = Math.max(0, fim - Date.now()); if (c.resta > 0) alternarCrono(c); else pintarCrono(c); c.fim = fim; }
  });
  function pintarCrono(c) {
    const s = Math.ceil(c.resta / 1000);
    const txt = s <= 0 ? "Tempo!" : `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    c.tempos.forEach((t) => { t.textContent = txt; });
    c.els.forEach((el) => {
      el.classList.toggle("alerta", s > 0 && s <= 60);
      el.classList.toggle("fim", s <= 0);
      el.classList.toggle("pausado", !c.timer && s > 0 && s < c.total);
    });
  }
  function alternarCrono(c) {
    if (c.timer) { clearInterval(c.timer); c.timer = null; c.resta = Math.max(0, c.fim - Date.now()); }
    else if (c.resta > 0) {
      c.fim = Date.now() + c.resta;
      if (c.auto) guardar(c);
      c.timer = setInterval(() => {
        c.resta = Math.max(0, c.fim - Date.now());
        if (c.resta <= 0) { clearInterval(c.timer); c.timer = null; }
        pintarCrono(c);
      }, 200);
    }
    pintarCrono(c);
  }
  function zerarCrono(c) { clearInterval(c.timer); c.timer = null; c.resta = c.total * 1000; c.fim = 0; c.iniciado = false; if (c.auto) guardar(c); pintarCrono(c); }
  const cronoAtivo = () => cronos.find((c) => c.els.some((el) => el.closest(".slide").classList.contains("ativo")));
  cronos.forEach((c) => c.els.forEach((el) => el.addEventListener("click", (e) => { e.stopPropagation(); if (!editando && !c.auto) alternarCrono(c); })));

  /* Navegação */
  let atual = -1;
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Transição em cortina: só nos slides com data-transicao="cortina" (ao entrar ou sair deles).
     No <main class="deck" data-transicao="cortina"> vale para o deck inteiro (evite: cansa). */
  const cortinaEm = (sl) => deck.dataset.transicao === "cortina" || sl?.dataset.transicao === "cortina";
  const comCortina = slides.some(cortinaEm);
  let cortina = null, trocando = false;
  if (comCortina) {
    cortina = document.createElement("div");
    cortina.className = "cortina";
    cortina.dataset.gerado = "";
    cortina.innerHTML = "<i></i><i></i><i></i>";
    document.body.appendChild(cortina);
  }
  function ir(n) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    if (n === atual || trocando) return;
    const semEfeito = reduzido || editando || document.body.classList.contains("estatico");
    if (comCortina && atual >= 0 && !semEfeito && (cortinaEm(slides[n]) || cortinaEm(slides[atual]))) {
      trocando = true;
      cortina.classList.remove("vai"); void cortina.offsetWidth; cortina.classList.add("vai");
      setTimeout(() => { trocando = false; trocar(n); }, 430);
      setTimeout(() => cortina.classList.remove("vai"), 1100);
      return;
    }
    trocar(n);
  }
  function trocar(n) {
    const seguem = sonsQueSeguem(atual >= 0 ? slides[atual] : null, slides[n]);
    if (atual >= 0) { finalizarContadores(slides[atual]); sairSons(slides[atual], seguem); sairEmbutido(slides[atual]); }
    slides.forEach((s, i) => {
      s.classList.toggle("ativo", i === n);
      s.querySelectorAll(".slide").forEach((q) => q.classList.toggle("ativo", i === n)); // quadros do painel 15:3
    });
    atual = n;
    // Slide com cliques começa no passo 0; no modo estático, completo. ?passo=K força o passo K (conferência)
    if (slides[n].dataset.cliques) {
      const max = +slides[n].dataset.cliques;
      const k = params.has("passo") ? parseInt(params.get("passo"), 10) || 0 : document.body.classList.contains("estatico") ? max : 0;
      mostrarPasso(slides[n], Math.min(max, k));
    }
    history.replaceState(null, "", "#" + (n + 1));
    contador.textContent = `${n + 1} / ${slides.length}`;
    const estatico = reduzido || document.body.classList.contains("estatico") || editando;
    slides[n].querySelectorAll("[data-contar]").forEach((el) => {
      if (el.closest(".painel")) return;
      estatico ? finalizarContadores(slides[n]) : contar(el);
    });
    slides[n].querySelectorAll("video[data-reiniciar]").forEach((v) => { try { v.currentTime = 0; } catch (_) {} });
    atualizarRodizios();
    sincronizarVideos();
    entrarSons(slides[n]);
    if (typeof marcarSumario === "function" && sumario?.classList.contains("aberto")) marcarSumario();
    entrarEmbutido(slides[n]);
    // <button class="cronometro" data-iniciar>: começa sozinho na primeira vez que o slide aparece
    cronos.forEach((c) => {
      const entra = c.auto ? c.els.some((el) => topo(el) === slides[n]) : c.els.some((el) => topo(el) === slides[n] && "iniciar" in el.dataset);
      if (entra && !c.iniciado && !estatico) {
        c.iniciado = true;
        if (!c.timer) alternarCrono(c);
      }
    });
  }
  /* Avançar e voltar: num slide com rodízio, passa os painéis primeiro (passador incluído);
     do último painel segue para o próximo slide, e do primeiro volta para o anterior. */
  function andar(d) {
    const sl = slides[atual];
    const semPassos = editando || document.body.classList.contains("estatico");
    if (sl?.dataset.cliques && !semPassos) {
      const k = (parseInt(sl.dataset.passo, 10) || 0) + d;
      if (k >= 0 && k <= +sl.dataset.cliques) { mostrarPasso(sl, k); return; }
    }
    const r = rodizios.find((x) => x.slide === slides[atual]);
    if (r && !editando && !params.get("painel")) {
      const alvo = r.idx + d;
      if (alvo >= 0 && alvo < r.paineis.length) {
        mostrarPainel(r, alvo, !reduzido && !document.body.classList.contains("estatico"));
        rodar(r, true);
        return;
      }
    }
    const antes = atual;
    ir(atual + d);
    // voltando, o slide anterior aparece completo; avançando, começa do passo 0 (trocar já zerou)
    if (atual !== antes && d < 0 && slides[atual].dataset.cliques) mostrarPasso(slides[atual], +slides[atual].dataset.cliques, true);
    const r2 = rodizios.find((x) => x.slide === slides[atual]);
    if (r2 && atual !== antes) { mostrarPainel(r2, d > 0 ? 0 : r2.paineis.length - 1, false); rodar(r2, true); }
  }
  const prox = () => andar(1);
  const ant = () => andar(-1);

  /* Controles flutuantes */
  const ctr = document.createElement("div");
  ctr.className = "controles";
  ctr.dataset.gerado = "";
  ctr.innerHTML = `<span class="cont"></span>
    <button type="button" data-a="ant" title="Anterior (←)">‹</button>
    <button type="button" data-a="prox" title="Próximo (→)">›</button>
    <button type="button" data-a="tela" title="Tela cheia (F)">⛶</button>
    <button type="button" data-a="editar" title="Editar textos (E)">✎</button>
    <button type="button" data-a="salvar" class="salvar" title="Baixar HTML com as alterações">Salvar</button>`;
  document.body.appendChild(ctr);
  const contador = ctr.querySelector(".cont");
  const aviso = document.createElement("div");
  aviso.className = "aviso-edicao";
  aviso.dataset.gerado = "";
  aviso.textContent = "Modo edição: clique num texto para alterar · Esc sai · Salvar baixa o arquivo";
  document.body.appendChild(aviso);
  ctr.addEventListener("click", (e) => {
    const a = e.target.closest("button")?.dataset.a;
    e.stopPropagation();
    ({ ant, prox, tela: telaCheia, editar: alternarEdicao, salvar }[a] || (() => {}))();
  });
  let tOcultar;
  addEventListener("mousemove", () => {
    ctr.classList.add("visivel");
    clearTimeout(tOcultar);
    tOcultar = setTimeout(() => ctr.classList.remove("visivel"), 2200);
  });

  function telaCheia() {
    if (document.fullscreenElement) document.exitFullscreen();
    else doc.requestFullscreen?.();
  }

  /* Modo edição */
  const EDITAVEIS = "h1, h2, h3, h4, p, li, td, th, figcaption, kbd, .num, .rotulo, .chip, .etapa, .selo-decide, .selo, .det, .sub, .logo-slot, [data-editavel]";
  let editando = false;
  function alternarEdicao() {
    editando = !editando;
    document.body.classList.toggle("editando", editando);
    if (editando) {
      finalizarContadores(deck);
      deck.querySelectorAll(EDITAVEIS).forEach((el) => el.setAttribute("contenteditable", "true"));
    } else {
      deck.querySelectorAll("[contenteditable]").forEach((el) => el.removeAttribute("contenteditable"));
      document.activeElement?.blur();
    }
    atualizarRodizios();
  }
  deck.addEventListener("input", (e) => {
    const c = e.target.closest?.("[data-contar]");
    if (c) c.dataset.final = c.textContent.trim();
  });

  function salvar() {
    if (editando) alternarEdicao();
    finalizarContadores(deck);
    const clone = doc.cloneNode(true);
    if (painel) { // o arquivo salvo volta a ser o deck 5:3; o painel é montado de novo ao abrir
      clone.querySelectorAll(".deck > .slide.painel-4b").forEach((q) => {
        const o = q.querySelector(':scope > [data-quadro="orig"]');
        o.classList.remove("t1", "t2", "t-video", "painel-oculto", "ativo");
        o.removeAttribute("data-quadro");
        q.replaceWith(o);
      });
      const d = clone.querySelector(".deck");
      d.dataset.proporcaoOriginal ? (d.dataset.proporcao = d.dataset.proporcaoOriginal) : d.removeAttribute("data-proporcao");
      d.removeAttribute("data-proporcao-original");
      clone.querySelectorAll("[data-par]").forEach((el) => el.removeAttribute("data-par"));
      clone.querySelectorAll("body > svg[data-gerado-painel]").forEach((el) => el.remove());
      clone.querySelectorAll('.cronometro[data-grupo^="painel-"]').forEach((el) => el.removeAttribute("data-grupo"));
    }
    clone.querySelectorAll("[data-gerado]").forEach((el) => el.remove());
    clone.querySelectorAll(".slide, .painel").forEach((s) => s.classList.remove("ativo"));
    clone.querySelectorAll(".cronometro").forEach((c) => c.classList.remove("alerta", "fim", "pausado"));
    clone.querySelectorAll(".revelado, .esmaecido").forEach((el) => el.classList.remove("revelado", "esmaecido"));
    clone.querySelectorAll("[data-passo], [data-cliques]").forEach((el) => { el.removeAttribute("data-passo"); el.removeAttribute("data-cliques"); });
    clone.querySelectorAll("[contenteditable]").forEach((el) => el.removeAttribute("contenteditable"));
    clone.querySelectorAll("[data-final]").forEach((el) => el.removeAttribute("data-final"));
    clone.querySelectorAll("[data-icone]").forEach((el) => (el.innerHTML = ""));
    clone.querySelector("body").classList.remove("editando", "estatico");
    clone.removeAttribute("style");
    const d = clone.querySelector(".deck");
    d.style.removeProperty("--escala");
    if (!d.getAttribute("style")) d.removeAttribute("style");
    const html = "<!DOCTYPE html>\n" + clone.outerHTML;
    const nome = decodeURIComponent(location.pathname.split("/").pop() || "") || "apresentacao.html";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    a.download = nome;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  /* Teclado, clique e toque */
  let salto = "", tSalto;
  addEventListener("keydown", (e) => {
    if (editando) {
      if (e.key === "Escape") { alternarEdicao(); e.preventDefault(); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { salvar(); e.preventDefault(); }
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    // Pular para um slide: digite o número e Enter (ex.: 1 2 Enter vai para o 12)
    if (/^[0-9]$/.test(e.key)) {
      salto += e.key;
      clearTimeout(tSalto);
      tSalto = setTimeout(() => { salto = ""; contador.textContent = `${atual + 1} / ${slides.length}`; }, 2500);
      contador.textContent = `ir para ${salto}…`;
      ctr.classList.add("visivel");
      e.preventDefault();
      return;
    }
    if (e.key === "Enter" && salto) {
      const n = parseInt(salto, 10);
      salto = ""; clearTimeout(tSalto);
      if (n >= 1) ir(n - 1);
      contador.textContent = `${atual + 1} / ${slides.length}`;
      e.preventDefault();
      return;
    }
    if (e.key === "Escape" && salto) { salto = ""; contador.textContent = `${atual + 1} / ${slides.length}`; return; }
    switch (e.key) {
      case "ArrowRight": case "ArrowDown": case "PageDown": case " ": case "Enter": prox(); break;
      case "ArrowLeft": case "ArrowUp": case "PageUp": case "Backspace": ant(); break;
      case "Home": ir(0); break;
      case "End": ir(slides.length - 1); break;
      case "f": case "F": telaCheia(); break;
      case "e": case "E": alternarEdicao(); break;
      // Cronômetro: C, ou o botão de "tela preta" (. ou B) e o de "apresentar" (F5) do passador
      case "c": case "C": case ".": case "b": case "B": case "F5": {
        const c = cronoAtivo();
        if (!c) { if (e.key === "F5") break; return; } // F5 nunca recarrega o deck no meio da apresentação
        if (c.auto) break; // cronômetro de palco (data-palco) não congela: só R zera
        alternarCrono(c);
        break;
      }
      case "r": case "R": { const c = cronoAtivo(); if (!c) return; zerarCrono(c); break; }
      // J e L: volta e avança 10 s no vídeo do slide (para pular um trecho ou repetir sem sair do slide)
      case "j": case "J": case "l": case "L": {
        const vs = slides[atual].querySelectorAll("video");
        if (!vs.length) return;
        const d = /l/i.test(e.key) ? 10 : -10;
        vs.forEach((v) => { try { v.currentTime = Math.max(0, Math.min((v.duration || 1e9) - 0.3, v.currentTime + d)); } catch (_) {} });
        contador.textContent = `vídeo ${d > 0 ? "+" : "−"}10 s`; ctr.classList.add("visivel");
        break;
      }
      case "k": case "K": {
        const vs = [...slides[atual].querySelectorAll("video")];
        if (!vs.length) return;
        const tocar = vs[0].paused;
        vs.forEach((v) => (tocar ? v.play().catch(() => {}) : v.pause()));
        break;
      }
      default: return;
    }
    e.preventDefault();
  });
  deck.addEventListener("click", (e) => {
    if (editando || e.target.closest("a, video, button, input, select, textarea")) return;
    prox();
  });
  let x0 = null;
  addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  addEventListener("touchend", (e) => {
    if (x0 === null || editando) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) (dx < 0 ? prox : ant)();
    x0 = null;
  });

  /* Vídeos só tocam no slide ativo. Use data-autoplay (e não o atributo autoplay, que faz o
     navegador soltar o vídeo sozinho quando termina de carregar, mesmo com o slide escondido). */
  deck.querySelectorAll("video[autoplay]").forEach((v) => { v.removeAttribute("autoplay"); v.dataset.autoplay = ""; v.pause(); });
  function sincronizarVideos() {
    slides.forEach((s, i) => s.querySelectorAll("video").forEach((v) => {
      if (i === atual && "autoplay" in v.dataset && !editando) v.play?.().catch(() => {});
      else if (!v.paused) v.pause();
    }));
  }
  deck.querySelectorAll("video").forEach((v) => v.addEventListener("play", () => {
    if (!v.closest(".slide").classList.contains("ativo")) v.pause();
  }));
  /* <video data-ao-fim="avancar">: ao terminar, passa para o próximo slide */
  deck.querySelectorAll('video[data-ao-fim="avancar"]').forEach((v) =>
    v.addEventListener("ended", () => { if (v.closest(".slide").classList.contains("ativo") && !editando) prox(); }));

  /* Sons por momento: <audio class="som" src=(arquivo .mp3) data-inicio="57.6" data-fim="60.5" data-volume=".9"
     data-entrada=".4" data-saida=".8" data-loop data-abaixar="15" data-abaixar-para=".45"> dentro do slide. Toca ao entrar, com entrada suave; para
     sozinho no data-fim (com saída suave) e some aos poucos quando o slide sai. M liga e desliga o som do deck. */
  let mudo = false;
  const sons = Array.from(deck.querySelectorAll("audio.som"));
  sons.forEach((a) => { a.preload = "auto"; a.removeAttribute("autoplay"); });
  function rampa(a, alvo, seg, fim) {
    cancelAnimationFrame(a._rampa);
    const v0 = a.volume, t0 = performance.now(), dur = Math.max(0, seg) * 1000;
    const passo = (t) => {
      const p = dur ? Math.min(1, (t - t0) / dur) : 1;
      a.volume = Math.max(0, Math.min(1, v0 + (alvo - v0) * p));
      if (p < 1) a._rampa = requestAnimationFrame(passo); else fim?.();
    };
    a._rampa = requestAnimationFrame(passo);
  }
  /* <audio class="som" data-segue>: se o slide anterior já toca o mesmo arquivo, a música continua sem parar
     (não recomeça nem some na troca de slide). Chegando de outro lugar, toca normalmente. */
  var herdados; // var: trocar() pode rodar antes desta linha
  function sonsQueSeguem(de, para) {
    const seguem = [];
    para.querySelectorAll("audio.som").forEach((d) => {
      d._herdado = false;
      if (!de || !("segue" in d.dataset)) return;
      const tocando = [...de.querySelectorAll("audio.som"), ...(herdados || [])].find((a) => !a.paused && !a._saindo && a.getAttribute("src") === d.getAttribute("src"));
      if (tocando) { seguem.push(tocando); d._herdado = true; }
    });
    return seguem;
  }
  function entrarSons(slide) {
    if (editando || document.body.classList.contains("estatico")) return;
    slide.querySelectorAll("audio.som").forEach((a) => {
      if (a._herdado) return;
      const d = a.dataset, vol = d.volume ? parseFloat(d.volume) : 1;
      const ini = parseFloat(d.inicio) || 0, fim = parseFloat(d.fim) || 0, saida = parseFloat(d.saida || ".6");
      a.loop = "loop" in d;
      a.muted = mudo;
      try { a.currentTime = ini; } catch (_) {}
      a.volume = 0;
      a.play().catch(() => {});
      rampa(a, vol, parseFloat(d.entrada || ".4"));
      clearInterval(a._vigia);
      // data-abaixar="15": depois de 15 s no mesmo slide, a música baixa para data-abaixar-para (fração do volume, padrão .45)
      clearTimeout(a._abaixa);
      if (d.abaixar) a._abaixa = setTimeout(() => { if (!a.paused && !a._saindo) rampa(a, vol * parseFloat(d.abaixarPara || ".45"), 2.5); }, parseFloat(d.abaixar) * 1000);
      if (fim > ini) a._vigia = setInterval(() => {
        if (a.currentTime >= fim - saida && !a._saindo) { a._saindo = true; rampa(a, 0, saida, () => { a.pause(); a._saindo = false; }); clearInterval(a._vigia); }
      }, 60);
    });
  }
  function sairSons(slide, seguem = []) {
    const saem = [...slide.querySelectorAll("audio.som"), ...(herdados || [])].filter((a) => !seguem.includes(a));
    herdados = seguem;
    saem.forEach((a) => {
      clearInterval(a._vigia); clearTimeout(a._abaixa);
      if (a.paused) return;
      rampa(a, 0, parseFloat(a.dataset.saida || ".6"), () => a.pause());
    });
  }
  function alternarMudo() {
    mudo = !mudo;
    deck.querySelectorAll("audio, video").forEach((m) => (m.muted = mudo || !!m.closest("[data-quadro=copia]")));
    contador.textContent = mudo ? "som desligado (M)" : `${atual + 1} / ${slides.length}`;
    ctr.classList.add("visivel");
  }
  addEventListener("keydown", (e) => { if (!editando && (e.key === "m" || e.key === "M") && !e.ctrlKey && !e.metaKey) { alternarMudo(); e.preventDefault(); } });

  /* Apresentação embutida: <section class="slide embutido"><iframe src=(outra apresentação)></iframe></section>.
     Ao entrar, o deck passa o comando para ela ({aest:'inicio'}); ela devolve {aest:'proximo'} no fim e
     {aest:'anterior'} no começo. Ao sair, a página embutida é recarregada (para os sons e volta ao início). */
  const IFRAME = ":scope > iframe, :scope > .embutido > iframe"; // no painel 15:3 a embutida fica num quadro
  function entrarEmbutido(slide) {
    const f = slide.querySelector(IFRAME);
    if (!f) return;
    const comecar = () => { f.focus(); f.contentWindow?.postMessage({ aest: "inicio" }, "*"); };
    if (f._pronto) setTimeout(comecar, 60); else f.addEventListener("load", () => { f._pronto = true; if (slides[atual] === slide) comecar(); }, { once: true });
  }
  function sairEmbutido(slide) {
    const f = slide.querySelector(IFRAME);
    if (!f) return;
    f._pronto = false;
    f.addEventListener("load", () => (f._pronto = true), { once: true });
    f.src = f.getAttribute("src");
    window.focus();
  }
  deck.querySelectorAll(".slide.embutido > iframe").forEach((f) => f.addEventListener("load", () => (f._pronto = true), { once: true }));
  let tBordaIframe = 0;
  addEventListener("message", (e) => {
    const f = slides[atual]?.querySelector(IFRAME);
    if (!f || e.source !== f.contentWindow || !e.data || !e.data.aest) return;
    if (e.data.aest === "proximo") { window.focus(); ir(atual + 1); }
    else if (e.data.aest === "ir" && e.data.n >= 1) { window.focus(); ir(e.data.n - 1); }
    else if (e.data.aest === "sumario") abrirSumario(!sumario.classList.contains("aberto"));
    else if (e.data.aest === "digitando") { contador.textContent = `ir para ${e.data.n}…`; ctr.classList.add("visivel"); }
    else if (e.data.aest === "mouse" && e.data.x < 0.012) { if (!tBordaIframe) tBordaIframe = setTimeout(() => abrirSumario(true), 250); }
    else if (e.data.aest === "mouse" && tBordaIframe) { clearTimeout(tBordaIframe); tBordaIframe = 0; }
    else if (e.data.aest === "mouse") { ctr.classList.add("visivel"); clearTimeout(tOcultar); tOcultar = setTimeout(() => ctr.classList.remove("visivel"), 2200); }
    else if (e.data.aest === "anterior") { window.focus(); ir(atual - 1); }
  });

  /* Sumário escondido: encoste o mouse na borda esquerda (ou tecle S). Lista os tópicos do deck, na ordem,
     e um clique leva ao primeiro slide do tópico. Tópico = data-topico na <section> ou, se não houver, o título
     da capa de projeto, da capa de fala, do marcador pendente, da participação regional ou da apresentação embutida. */
  const txt = (el) => {
    if (!el) return "";
    const c = el.cloneNode(true);
    c.querySelectorAll("br").forEach((b) => b.replaceWith(" "));
    return c.textContent.replace(/\s+/g, " ").trim();
  };
  function tituloTopico(s) {
    if (s.dataset.topico) return [s.dataset.topico, +(s.dataset.nivel || 1)];
    s = s._quadro || s; // painel 15:3: o título vem do slide 5:3 original
    if (s.matches(".pendente")) return [txt(s.querySelector("h2")), 1];
    if (s.matches(".capa-tv")) return ["Casos de Regional · " + txt(s.querySelector(".etiqueta-papel strong, .apresentador strong")), 1];
    if (s.matches(".embutido")) return [s.querySelector("iframe")?.title || "Apresentação", 1];
    const reg = [...s.querySelectorAll(".etiqueta-reg")].find((e) => /participa/i.test(e.textContent));
    if (reg && !s.matches(".estudio")) return ["Regional · " + txt(s.querySelector(".titulo h2")) + " · " + txt(s.querySelector(".titulo .sub strong")).replace(/URS /g, ""), 2];
    const proj = s.querySelector(".capa.projeto h1");
    if (proj) return [txt(proj), 1];
    const capa = s.querySelector(".capa h1");
    if (capa && !/obrigad|caminhar/i.test(txt(capa))) return [txt(capa), 1];
    const frente = s.querySelector(".frente h1");
    if (frente) return [txt(frente), 2];
    const parada = s.querySelector(".parada-txt h1");
    if (parada) return [txt(parada), 2];
    return null;
  }
  // data-bloco="SUBRAS" no primeiro slide de uma fala abre um subtítulo no sumário (divide as apresentações das subsecretarias)
  const topicos = [];
  slides.forEach((s, i) => {
    if (s.dataset.bloco) topicos.push({ i, t: s.dataset.bloco, nivel: 0 });
    const t = tituloTopico(s);
    if (t && t[0] && t[0] !== topicos[topicos.length - 1]?.t) topicos.push({ i, t: t[0], nivel: t[1] });
  });
  const sumario = document.createElement("nav");
  sumario.className = "sumario";
  sumario.dataset.gerado = "";
  sumario.innerHTML = `<div class="sumario-cab">Sumário <small>S abre e fecha</small></div><ol>${topicos.map((t, k) =>
    `<li class="n${t.nivel}"><button type="button" data-k="${k}"><span>${t.i + 1}</span>${t.t.replace(/</g, "&lt;")}</button></li>`).join("")}</ol>`;
  document.body.appendChild(sumario);
  const borda = document.createElement("div");
  borda.className = "sumario-borda";
  borda.dataset.gerado = "";
  document.body.appendChild(borda);
  function marcarSumario() {
    let k = -1;
    topicos.forEach((t, j) => { if (t.i <= atual) k = j; });
    sumario.querySelectorAll("li").forEach((li, j) => li.classList.toggle("atual", j === k));
    return sumario.querySelectorAll("li")[k];
  }
  function abrirSumario(sim) {
    if (sim === sumario.classList.contains("aberto")) return;
    sumario.classList.toggle("aberto", sim);
    if (sim) marcarSumario()?.scrollIntoView({ block: "center" });
  }
  let tBorda;
  borda.addEventListener("mouseenter", () => { tBorda = setTimeout(() => abrirSumario(true), 250); });
  borda.addEventListener("mouseleave", () => clearTimeout(tBorda));
  sumario.addEventListener("mouseleave", () => abrirSumario(false));
  sumario.addEventListener("click", (e) => {
    e.stopPropagation();
    const b = e.target.closest("button[data-k]");
    if (!b) return;
    abrirSumario(false);
    ir(topicos[+b.dataset.k].i);
  });
  addEventListener("keydown", (e) => {
    if (editando || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "s" || e.key === "S") { abrirSumario(!sumario.classList.contains("aberto")); e.preventDefault(); }
    else if (e.key === "Escape" && sumario.classList.contains("aberto")) { abrirSumario(false); e.preventDefault(); }
  });

  /* Mouse some sozinho depois de 2 s parado */
  let tMouse;
  addEventListener("mousemove", () => {
    doc.classList.remove("mouse-oculto");
    clearTimeout(tMouse);
    tMouse = setTimeout(() => doc.classList.add("mouse-oculto"), 2000);
  }, { passive: true });

  /* Tela de espera: <img class="marca-espera" src=(marca) hidden> fora do <main>. Mostra só a marca até o
     primeiro toque do passador (ou clique), que entra em tela cheia e começa no slide 1. */
  const marcaEspera = document.querySelector("img.marca-espera");
  if (marcaEspera && !document.body.classList.contains("estatico") && !location.hash) {
    const espera = document.createElement("div");
    espera.className = "tela-espera";
    espera.dataset.gerado = "";
    const marca = marcaEspera.cloneNode(true);
    marca.removeAttribute("hidden");
    espera.appendChild(marca);
    document.body.appendChild(espera);
    const sair = (e) => {
      e?.preventDefault?.(); e?.stopImmediatePropagation?.();
      removeEventListener("keydown", sair, true);
      espera.removeEventListener("click", sair);
      if (!document.fullscreenElement) doc.requestFullscreen?.().catch?.(() => {});
      espera.classList.add("saindo");
      setTimeout(() => espera.remove(), 700);
      atual = -1; trocar(0);
    };
    addEventListener("keydown", sair, true);
    espera.addEventListener("click", sair);
  }

  const inicial = parseInt(location.hash.slice(1), 10);
  ir(Number.isFinite(inicial) ? inicial - 1 : 0);
})();
