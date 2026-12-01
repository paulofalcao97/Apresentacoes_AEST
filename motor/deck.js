/* Motor de decks AEST: escala, navegação, ícones, contadores, modo edição e impressão.
   Sem dependências e funcionando em file://. */
(() => {
  "use strict";
  const doc = document.documentElement;
  const deck = document.querySelector(".deck");
  if (!deck) return;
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

  function escalar() {
    const s = Math.min(innerWidth / W, innerHeight / H);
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
    });
  });

  /* Ordem de entrada: cada [data-anim] recebe --i na ordem do documento, salvo se já tiver */
  slides.forEach((s) => {
    s.querySelectorAll("[data-anim]").forEach((el, i) => {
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

  /* Navegação */
  let atual = -1;
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function ir(n) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    if (n === atual) return;
    if (atual >= 0) finalizarContadores(slides[atual]);
    slides.forEach((s, i) => s.classList.toggle("ativo", i === n));
    atual = n;
    history.replaceState(null, "", "#" + (n + 1));
    contador.textContent = `${n + 1} / ${slides.length}`;
    const estatico = reduzido || document.body.classList.contains("estatico") || editando;
    slides[n].querySelectorAll("[data-contar]").forEach((el) => (estatico ? finalizarContadores(slides[n]) : contar(el)));
  }
  const prox = () => ir(atual + 1);
  const ant = () => ir(atual - 1);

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
  const EDITAVEIS = "h1, h2, h3, h4, p, li, td, th, figcaption, kbd, .num, .rotulo, .chip, .etapa, .selo-decide, .sub, .logo-slot, [data-editavel]";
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
  }
  deck.addEventListener("input", (e) => {
    const c = e.target.closest?.("[data-contar]");
    if (c) c.dataset.final = c.textContent.trim();
  });

  function salvar() {
    if (editando) alternarEdicao();
    finalizarContadores(deck);
    const clone = doc.cloneNode(true);
    clone.querySelectorAll("[data-gerado]").forEach((el) => el.remove());
    clone.querySelectorAll(".slide").forEach((s) => s.classList.remove("ativo"));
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

  /* Vídeos só tocam no slide ativo */
  new MutationObserver(() => {
    slides.forEach((s) => s.querySelectorAll("video").forEach((v) => {
      if (s.classList.contains("ativo")) { if (v.autoplay) v.play?.().catch(() => {}); }
      else v.pause?.();
    }));
  }).observe(deck, { subtree: true, attributeFilter: ["class"] });

  const inicial = parseInt(location.hash.slice(1), 10);
  ir(Number.isFinite(inicial) ? inicial - 1 : 0);
})();
