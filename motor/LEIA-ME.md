# Motor dos decks

Código compartilhado por todas as apresentações. O primeiro uso foi o deck `decks/2026-11-27-teste-o-sistema/`; use-o como exemplo vivo.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `deck.css` | Escala do quadro, transições, impressão, molduras e componentes. |
| `deck.js` | Navegação (teclado, clique, toque, passador), ícones, contadores, modo edição (E) e Salvar. |
| `construir.mjs` | Gera `assets/icones.js` com os ícones usados e empacota em `dist/`. |
| `molduras/` | Ondas redesenhadas em SVG próprio: canto (laranja e azul) e rodapé. |
| `elementos/` | Hexágono duplo (azul e laranja). |

## Construir um deck

```
node motor/construir.mjs decks/AAAA-MM-DD-tema
```

**O padrão é sempre um arquivo HTML único e autocontido** em `dist/<nome>.html` (CSS, JS, fontes, imagens, ícones, e também vídeos e sons, que vão embutidos). Passou de 25 MB: avisa, mas continua único. Pasta + `.zip` só em três casos: `--pasta` na linha de comando, `<meta name="aest-entrega" content="pasta">` no `<head>` do deck (eventos com muita mídia pesada; os dois dias do Encontro Gerencial têm), ou apresentação embutida em `<iframe>`. `--unico` força arquivo único mesmo com a meta.

**O que levar ou enviar (a regra de ouro):** só o que está em `dist/`. Nunca a pasta `decks/<deck>/` (é o código-fonte e quebra fora do repositório) nem o repositório inteiro. Deck comum (quase todos, mesmo com um vídeo ou som leve) = **um arquivo `.html`**. Só evento pesado, com a meta de pasta = **a pasta `dist/<deck>/` inteira** (ou o `.zip`), com o `index.html` dentro dela. O script imprime o caminho certo no fim e a pasta traz um `LEIA-ME.txt`.

Para conferir um slide sem animação: abra o arquivo com `?estatico#N` no fim do endereço.

## Esqueleto do deck

```html
<link rel="stylesheet" href="../../marca/tokens.css">
<link rel="stylesheet" href="../../motor/deck.css">
<script src="assets/icones.js"></script>
...
<main class="deck" data-proporcao="16:9" data-tema="institucional">
  <section class="slide m-rodape">...</section>
</main>
<script src="../../motor/deck.js"></script>
```

- `data-proporcao`: `16:9` (padrão), `4:3`, `32:9`… A altura é sempre 1080; a largura acompanha.
- `data-anim` (vazio, `esquerda` ou `zoom`): o elemento entra em sequência. Não use em elemento que tenha `transform` próprio.
- `data-anim` extras: `cresce` (surge com leve exagero), `direita` (desliza da direita; serve em `<tr>`), `lupa` (cresce de um ponto `--origem` e realça a imagem uma vez), `cair` (foto cai girada e assenta em `--giro`).
- Recorte 5:3 do painel: `?recorte` na URL (ou `data-recorte="5x3"` no `<main>`) monta o painel 15:3 igual, mas a tela mostra só o quadro principal de cada slide, em 1800×1080: o slide da esquerda; nos de só logo e nos centralizados, o meio; nos vídeos, o vídeo. Para testar o LED com a logo no meio e o deck repetido dos lados. `?recorte=meio` (ou `data-recorte="meio"`) mostra sempre o campo do meio de cada slide (a logo com as cores e fundos do 15:3), com a mesma numeração, para a tela do meio andar junto. Diferente de `?5x3`, que abre o deck antigo, sem o painel. O `construir.mjs` gera sozinho, em deck de painel, o `index-5x3.html` (arquivo único com o recorte ligado) ao lado do `index.html` do `dist/`; uma cópia dele pode ficar na raiz do deck, que usa os mesmos `assets/` para vídeos e música.
- `data-clique="N"`: o elemento só aparece no N-ésimo avanço dentro do slide (seta, PageDown, passador, clique); voltar recolhe, e voltando de outro slide ele já aparece completo. Dentro de cada grupo a ordem de entrada recomeça do zero. `data-esmaece="N"` esmaece o elemento a 50% no avanço N. Modo `?estatico` mostra o slide completo; `?passo=K` abre no passo K (conferência). Exemplo: dia 1, MIS.
- `.logo-vira-video[data-clique="1"]` (só no slide `data-painel-pos="so-logo"`): no clique, a logo do campo some, a logo recortada (`img.lv-logo`) vai do lugar dela no campo até onde o `<video>` começa e o vídeo toca por cima, com som, parando no último quadro. Medidas no painel 5400×1080, no `style`: `--fx`, `--fy`, `--fw` (logo no primeiro quadro do vídeo), `--dx`, `--dy`, `--s` (deslocamento e escala até a logo do campo), `--vx` (esquerda do vídeo, 1920×1080; padrão centralizado). Um segundo `<video class="lv-loop" muted loop>` (trecho curto que começa onde o vídeo principal termina) entra no fim e segue em loop, sem som, enquanto o slide estiver na tela; é um arquivo à parte para não buscar dentro do vídeo, o que trava. Voltando ao slide, o loop já começa; no `?estatico` ou sem movimento: parado no fim. Exemplo: dia 2, antes do sorteio final.
- `data-contar` num `.num`: conta até o valor (formato pt-BR, aceita prefixo e sufixo: `+R$ 1,57 bi`).
- `<span class="ic" data-icone="nome-lucide"></span>`: ícone do Lucide (busque em `marca/icones/lucide-tags.json`).

## Catálogo de componentes

| Classe | Uso | Exemplo no deck de teste |
|---|---|---|
| `.rotulo-card` | Título de seção solto no slide, no estilo do h3 de card (bola com ícone) | dia 1, MIS |
| `.blocos.enxuto` | Grade de cards mais baixa, para caber sob outro card | dia 1, MIS |
| `.selo-hex .rota-hex` | Rota (Lucide route) desenhada no selo hexagonal: ponto de partida, trajeto, chegada | dia 1, capa MIS |
| `.destaque-mapa` + `.mini-mg` | Razão grande ("11 de 16") com mini mapa de MG por macrorregião; `path.divisa` acende com `--i` | dia 1, MIS |
| `svg.ponte` | Seta tracejada que se desenha entre dois cards (máscara `.revela` + `.tracejado` + `.ponta`) | dia 1, MIS |
| `.legenda-cores` | Legenda de cores (quadradinho + texto) sob mapa ou figura | dia 1, MIS |
| `.salta` / `.pulsa-ic` | Ícone (`.bola`) dá um pulo ao entrar / alerta pulsa uma vez no card | dia 1, MIS |
| `section.cena` | Slide com animações em elementos filhos: param no modo estático, na edição e com movimento reduzido | dia 1, MIS |
| `.m-canto` / `.m-canto.azul` | Moldura B (ondas de canto) | slides 1, 3, 5 |
| `.m-rodape` | Moldura A (onda no rodapé + contorno). O contorno é desenhado em CSS (`::before`, recuo `--m-borda`); a imagem de fundo só traz a onda. `img.logo-evento-topo` fica 36px para dentro das linhas, sem tocar o contorno. | slides 2, 4, 6 |
| `.capa` | Capa e encerramento | 1, 12 |
| `.divisoria` | Divisória de seção com número-fantasma | 3, 8 |
| `.titulo` (`h2` + `.sub`) | Título do slide em gradiente azul (`--grad-titulo`) | quase todos |
| `.cards-3` / `.cards-2` + `.card` | Cards com hexágono duplo (`.laranja` opcional, `.hex-ic` = ícone no hexágono) | 2, 6 |
| `.passos` + `.passo` (`.parada`) | Linha do tempo ascendente com trilha pontilhada | 4 |
| `.grade.c3` / `.grade.c2.compacta` + `.item` | Itens com ícone em círculo | 5, 9 |
| `.numeros` + `.num-card` (`.azul`) | Números de destaque | 7 |
| `.teclas` + `kbd` | Atalhos de teclado | 10 |
| `.status` + `.st` (`.pendente`, `.andamento`) | Situação com chips | 11 |
| `.faixa` | Mensagem de destaque em pílula laranja | 9 |
| `.logos` + `img.logo-ses` / `img.logo-evento` | Faixa de logos (arquivos em `marca/logos/`; `.logo-slot` = espaço reservado) | todos |

**Criados no Encontro Gerencial 2026** (exemplo vivo: `decks/2026-12-10-encontro-gerencial-dia-1/`, slides do Inteligência do Gasto):

| Classe | Uso |
|---|---|
| `data-tema="evento"` | Entradas mais marcadas (sobem mais e desfocam). Usar em evento; `institucional` fica para reunião. |
| `.capa.projeto` + `.marcador` + `.quem` + `.selo-hex` | Capa de projeto: objetivo estratégico, nome em laranja (`.azul` para objetivo SUS), área e apresentador, hexágono com o ícone. |
| `.card.vidro` | Card claro, par do card colorido (ex.: objetivo × problema). `.rotulo-card` = rótulo em caixa alta. |
| `.passos.laranja` | Trilha pontilhada toda em laranja. |
| `.onda-trilha` + `.no[data-t]` (`.acima` / `.abaixo`, `.azul`) | Trilha em onda (fita laranja → azul que se desenha ao entrar). O motor põe cada nó na posição `data-t` (0 a 1) do `path.guia`. Preferida para entregas e marcos. |
| `.lead` | Parágrafo de abertura logo abaixo do título. |
| `.monitor` (`.tela` + `.pe` + `.base`) | Print de painel dentro de um monitor. |
| `.janela` (`.barra`) | Print de sistema dentro de uma janela de navegador. |
| `.marcos` + `.marco` (`.data`) | Marcos com data numa linha vertical. |
| `.lista-ic` (`.laranja`, `li.ok`, `li.pendente`, `h4`) | Lista com ícone em bolinha; serve para status por grupo. |

**Criados para a SUBRAS (Encontro 2026):**

| Classe | Uso |
|---|---|
| `.slide.pendente` + `.pendente-cartao` (`.video`, `.dinamica`) | Marca no roteiro um item que ainda não chegou (vídeo, apresentação, dinâmica). |
| `.galeria` (`.alta`, `.larga`) | Grade de fotos; colunas e linhas no `style`. |
| `.foto` (`.contem`) | Foto ou vídeo solto com moldura branca. |
| `.quadro` (`h4`, `.nota`) | Gráfico, tabela ou infográfico em cartão branco, com fonte. |
| `.quadro.compacto` | Quadro com tabela mais baixa (padding, fonte e linhas menores), para dividir o slide com blocos. |
| `.frase` (`.grad`) / `.frase-apoio` | Frase de impacto (falas da subsecretaria). |
| `.pilulas` + `.pilula` | Palavras-chave em pílula. |
| `.cards-4` | 4 cards 2×2 (ex.: "o que ainda precisa ser feito"). |
| `.meta` | "De → para" (meta, antes e depois). |
| `.mapa` + `.pino` (`.ok`) | Contorno de MG (IBGE) com pinos em %; ver `dados/mapa-mg.mjs` do deck do dia 1. |
| `.local` | Card de cidade com status (chip) e lista curta. |
| `.fluxo` + `.passo-card` (`.cor`, `.laranja`) | Fluxo horizontal de cards com setas. |
| `.rostos` + `.chips` | Fotos de equipe em círculo e áreas. |
| `.onda-trilha .no .rot` (`.ano`, `p`), `.densa`, `.no.menor` | Trilha em onda com rótulos de texto (históricos). |
| `.selo-marca` | Marca do programa no lugar do hexágono da capa. |

**Criados para a SUBGF (Encontro 2026)** (exemplo vivo: `decks/2026-12-10-encontro-gerencial-dia-1/` (`dados/fonte-subgf.html`)):

| Classe | Uso | Onde |
|---|---|---|
| `.card.verde` / `.num-card.verde` | Variação verde dos cards (hexágono verde) | dia 1, fala da SUBGF |
| `.slide.video` + `<video data-autoplay>` | Vídeo em tela cheia. Só toca com o slide na tela: use `data-autoplay`, **nunca** o atributo `autoplay`, que faz o vídeo escondido tocar sozinho. `data-reiniciar` volta ao início ao entrar; `data-ao-fim="avancar"` passa ao próximo slide ao terminar; **K** pausa e retoma. `.video-pendente` é o espaço reservado | dia 1, fala da SUBGF |
| `.cronometro[data-segundos]` | Cronômetro regressivo. Pausa e retoma: clique, **C**, ou os botões do passador de "tela preta" (**.** ou **B**) e **F5**, que nunca recarrega o deck. **R** zera. Fica laranja no último minuto e pisca em "Tempo!" no fim. `data-iniciar` faz começar sozinho na primeira entrada no slide. Com `data-palco` (em qualquer slide de um `data-grupo`) vira **cronômetro de palco**: começa ao entrar em qualquer slide do grupo, não pausa (clique, C, B e F5 não fazem nada), continua correndo fora dele e sobrevive a recarregar a página; só **R** zera | dia 1, fala da SUBGF |
| `.rodizio[data-intervalo]` + `.painel` | Painéis que trocam sozinhos no slide ativo, com barra e contador. Avançar e voltar (passador, setas, clique) passam os painéis; depois do último, segue para o próximo slide. Cor: `.painel.laranja`, `.verde` ou `.profundo`. Dentro: `.painel-cab` (`.selo` + `h2`, com `<small>` opcional) e `.painel-corpo` com `.numeros` (`--col`, `.c4`) e `.lista`, com uma entrega por linha na largura toda (`.densa` preenche a altura com listas longas, `.baixa` deixa as linhas mais baixas; o texto de cada item vai dentro de um `<span>`). Com lista longa, os números ficam numa faixa baixa: `.numeros.faixa-num`. Para conferir um painel: `?estatico&painel=N#slide` | dia 1, fala da SUBGF |

**Criados para SUBVS, SUBR e participações regionais (Encontro 2026)** (exemplo vivo: `decks/2026-12-10-encontro-gerencial-dia-1/dados/fonte-subvs.html` e `fonte-regionais.html`):

| Classe | Uso |
|---|---|
| `.etiqueta-reg` | Pílula laranja "Participação regional" acima do título. |
| `.blocos` + `.bloco` (`.cor`, `.laranja`, `.compacto`; `.blocos.amplo` = texto maior) | Bloco de texto com cabeçalho e ícone em bolinha; `.grande` = número dentro do bloco. |
| `.destaque` (`.rot`, `.num`, `.num.medio`, `.frase-grande`, `.laranja`) | Número ou frase de destaque solta, com rótulo em pílula. |
| `.barra-meta` (`.trilho i` = valor, `.trilho b` = meta; `.laranja`) | Barra de progresso até a meta. |
| `.barras` + `.b` (`--v`, `.clara`) + `.barras-leg` + `.legenda-cor` | Gráfico de barras simples em HTML. |
| `.ciclo` + `.lin` (`.prioridade`; `.ciclo.laranja`) | Próximo ciclo: Aprimorar / Expandir / Prioridade. |
| `.frente` (`.n`, `h1`, `.part`) + `.circulo-ic` (`.laranja`) | Divisória de frente de uma fala, com participações e ícone em círculo. |
| `.retrato` | Foto de pessoa em círculo (boas-vindas). |
| `.tabela` | Tabela simples com cabeçalho azul. |
| `.titulo.longo` | Título-mensagem longo: fonte menor e mais largura sobre a onda. |

Nos decks do Encontro, `dados/montar.mjs` aceita `@INCLUI arquivo.html#chave` para puxar um trecho marcado com `<!-- @@chave -->`.

**Recursos do motor trazidos do "BBB do Acesso" (SUBASS, 02/12/2026):**

| Recurso | Como usar |
|---|---|
| Sons por momento | `<audio class="som" src="..." data-inicio="57.6" data-fim="60.5" data-volume=".9" data-entrada=".4" data-saida=".8" data-loop>` dentro do slide. Toca ao entrar, com entrada suave, para no `data-fim` e some aos poucos ao sair. **M** liga e desliga o som do deck. |
| Cortina entre slides | `data-transicao="cortina"` na `<section>`: roda ao entrar e ao sair daquele slide. Use em momentos especiais (ex.: Casos de Regional); no deck inteiro cansa. |
| Tela de espera | `<img class="marca-espera" src="(marca)" hidden>` antes do `<main>`. Só a marca até o primeiro toque, que entra em tela cheia. Não aparece com `#N` no endereço nem em `?estatico`. |
| Mouse que some | Automático: some depois de 2 s parado. |
| Apresentação embutida | `<section class="slide embutido"><iframe src="..."></iframe></section>`. O deck manda `{aest:'inicio'}` ao entrar; a página embutida devolve `{aest:'proximo'}` / `{aest:'anterior'}` nas pontas. O empacotador copia o HTML como arquivo. Se ela tiver som, use `allow="autoplay *"` no iframe: só `autoplay` não vale com o deck aberto como arquivo. Exemplo: BBB do Acesso no dia 2. |
| Casos de Regional (`.casos`, `.capa-casos`) | Estúdio de TV (`img.fundo-casos`), fotos em `.polaroide` com `.num`, `.tarja-casos` (logo, bloco, frase, `.ao-vivo`) e `.vinheta-casos` ("Nosso tema de hoje", abre o bloco). Capa = exportação do Canva. |

**Criados para a ATI (Encontro 2026)** (exemplo vivo: `decks/2026-12-10-encontro-gerencial-dia-1/dados/fonte-ati.html`):

| Classe | Uso |
|---|---|
| `.frente .n small` + `.frente .etiqueta-reg` | Divisória "KM 1" com etiqueta acima do título. |
| `.chegada` (`.pista`, `.xadrez`, `.corredores` > `.corredor`, `.laranja`) | Áreas em círculo sobre uma pista que cresce até a bandeira quadriculada. |
| `.organo` (`.org-caixa`, `.chefe`, `.laranja`; `.org-apoio`, `.org-nucleos`) | Organograma simples: chefe, apoio e quatro núcleos. |
| `.tripe` (`span`, `.novo`) | Três pilares em caixas azuis e um pilar novo tracejado. |
| `.citacao` (`.aspas`, `blockquote`, `cite`) | Fala de alguém em destaque. |
| `.pista-barras` + `.pb` (`h3`, `.trilho i` com `--v`, `.val`, `p`; `.laranja`) | Lista de barras de progresso com valor grande à direita. |
| `.pontos` (macro `@PONTOS acesos total estilo`) | Grade em que cada ponto é um município; os acesos entram em sequência. |
| `.rede` (macro `@REDE ícone estilo`) | Rede em estrela: raios se desenham e nós acendem. |
| `.slide.palco-ia` + `.sobre` + `.voz` (macro `@VOZ n`) | Palco escuro para demonstração ao vivo, com onda de voz animada. |
| `.pergunta` (`.circulo-ic`, `h1`, `p`) | Pergunta ou frase central com ícone em círculo (também serve de encerramento). |
| `.escada` + `.degrau` (`.largada`) | Cards em degraus; o último é a largada. |
| `.equipe` (`figure` > `img`, `b`, `span`) | Retratos grandes com nome e área. |
| `.bloco.com-selo` + `.selo-piloto`, `.bloco h3 small` | Selo no canto do bloco e subtítulo pequeno no cabeçalho. |

**Revisão de alinhamento e números (02/12/2026):**

| Recurso | Uso |
|---|---|
| Fundos `motor/molduras/fundo-*.webp` | Molduras A e B recortadas do Canva, sempre 1920×1080 centralizadas (nunca esticar). |
| Ajuste automático de números | `.num`, `.bloco .grande`, `.passo-card .grande` e `.val` nunca quebram linha; o motor reduz a fonte quando não cabem. |
| `.onda-trilha .no[data-rot="fim"]` | Força o rótulo da trilha a terminar no nó (o motor escolhe sozinho perto da borda direita). |
| `.trilha-estreita` (na `<section>`) | Rótulos da trilha mais estreitos, para trilhas com muitos nós. |

**Ajustes automáticos do motor (não exigem classe):**
- Rótulos da trilha do mesmo lado (acima/abaixo) nunca se cruzam: o motor estreita o rótulo (mínimo 240px, folga 28px). Se ficar apertado, espalhe os `data-t`.
- Números grandes encolhem para caber no card e, quando o card tem `.ic` solto no canto, também para não passar por baixo do ícone.
- Em `.bloco` com `h3`, o título fica no topo e o corpo centraliza no espaço restante, para títulos alinhados numa mesma linha de blocos.

## Navegação extra

- Digite o número do slide e Enter para pular direto (Esc cancela).
- **M** liga e desliga o som (áudios e vídeos).
- **J** / **L** voltam e avançam 10 s no vídeo do slide atual (o contador mostra "vídeo ±10 s").
- **Sumário escondido:** encoste o mouse na borda esquerda (ou tecle **S**) para ver os tópicos e clicar num deles. Os tópicos saem das capas, marcadores pendentes, participações regionais e apresentações embutidas; `data-topico="..."` na `<section>` força um título.

## Empacotamento

- Imagem usada em mais de um slide (logos) entra uma vez só no arquivo: o `<img>` recebe uma classe com `content: url(...)`.

## Pendências conhecidas

- Vídeo acima de 100 MB não entra no Git: liste-o no `.gitignore` e comprima (H.264) antes de versionar. O `dist/` inteiro fica fora do Git.
- O tema `evento` ainda está em teste nos decks do Encontro Gerencial.

**Criados para Regulação 4.0 e sorteio (Encontro 2026, 03/12/2026)** (exemplo vivo: `decks/2026-12-11-encontro-gerencial-dia-2/dados/fonte-regulacao.html`):

| Classe | Uso |
|---|---|
| `.pend-dado` | Dado a confirmar com a área: sublinhado ondulado laranja no slide até ser resolvido. |
| `.selo-video-pend` | Selo "vídeo a receber" sobre a imagem parada de um vídeo que ainda não chegou (dentro de `.foto`). |
| `.legenda-depo` (`b`, `span`) | Legenda de depoimento sobre foto ou vídeo vertical. |
| `.slide.sorteio` (`img.fundo-sorteio`, `.brilhos` com 12 `<i>`) | "Hora do Sorteio": arte do Canva em 1920×1080 alinhada à esquerda, zoom lento e brilhos piscando. |

**Artes do evento (Canva "Fundos evento"):**

| Classe | Uso |
|---|---|
| `.slide.fundo-tela` + `img` | Arte 16:9 em tela cheia (Começaremos em breve, logo do evento). Cobre o quadro; no 5:3 corta 60 px de cada lado. |
| `.slide.sorteio` | Hora do Sorteio (azul), com zoom lento e brilhos. |
| `.slide.sorteio` + `.fundo-sorteio` + `.logos-sorteio` (+ `.dourado`) | Sorteio: arte recomposta no quadro (gerada por `dados/fundos/recompor.mjs` do dia 1), com zoom lento; as logos ficam num PNG à parte, fora do zoom. `.dourado` é o sorteio final. |

### Componentes da rodada 2 (dia 1, 03/12)

| Classe | Uso |
|---|---|
| `.titulo.forte` | Título de slide maior (92 px) e subtítulo 42 px. Usado nos slides do Opera Mais. |
| `.polaroide` (+ `figcaption`) | Foto com moldura branca, inclinação `--r` e enquadramento `--foco`; a legenda vai na margem de baixo. Combina com `data-anim="cair"`. |
| `.noticia` | Matéria recortada: foto (`--foco`), `figcaption` com `.editoria`, `h3` (manchete) e `.data`. |
| `.acoes` | Lista de ações em cards azuis empilhados, com ícone em círculo (`li.laranja` opcional). |
| `.grafico-area` | Gráfico de área empilhada em SVG inline; `rect.revela` no `clipPath` revela da esquerda para a direita; `.marco` para linha de evento. |
| `.raias` + `.raia` + `.no` + `svg.setas` | Fluxo em raias (quem faz o quê). Cores por `--cor` e `--tinta`. |
| `.colunas-ic` | Quatro colunas com ícone grande saindo do topo, número-fantasma `.n` e cor por classe (`azul`, `laranja`, `verde`, `claro`). |
| `.barras-pct` | Barras horizontais de participação (`--v` em %, `--n` atraso) com valor na ponta. |
| `.salto` | Dois cards de número com seta laranja no meio (hoje → meta). |
| `.num-card .det`, `.num-card.claro` | Lista curta de detalhes dentro do card de número; variante azul-claro. |

### Componentes do APS para Todos (dia 1, 03/12)
| Classe | Uso |
|---|---|
| `.slide.evolucao` | Linhas antes → investimento → depois por clique: `.polaroide.cenario.antes` (apagada), `.seta-ev` (seta laranja que se move), `.num-card.invest` (valor grande + `.unid`) e `.polaroide.cenario.depois` (contorno laranja). No último passo os antes esmaecem. |
| `.fin-aps` (em `.cards-2`) | Card de financiamento: `.valor-g` (número grande contando + unidade + `.aumento`), `.apoio` e `.detalhe`. |
| `.janela.quadrada` | Moldura de janela com a imagem recortada em quadrado. |
| `.desafios-col` + `.desafio` | Colunas laranja com ícone em círculo branco saindo do topo e número-fantasma `.n`. |
| `.paradigma` | De (cinza) → para (azul), com `.seta-mov`; use `data-clique` no lado "para". |

Números (`data-contar`) dentro de elementos com `data-clique` contam quando são revelados.

**Criados para as dinâmicas e a Pesquisa de Satisfação (Encontro 2026)** (exemplo vivo: dia 2, bloco "Pesquisa de Satisfação Organizacional 2026" e "Cê é fi de quem?"; dia 1, "Oncê tá?"):

| Classe | Uso |
|---|---|
| `.slide.tela-evento` (`.laranja`) | Tela azul (ou laranja) do Canva "Fundos evento" em CSS: `svg.ondas-evento` (grupos `.oa`, `.ob`, `.oc` respiram) e `.bolhas` de luz subindo. Logos ficam brancas. Título claro: `.titulo h2 .realce` em laranja. |
| `.once` (`.mapa-once`, `.pino`, `.titulo-once`) | Abertura da dinâmica "Oncê tá?": contorno de MG se desenha, pinos caem em cidades-polo (`--k` = ordem), título letra a letra e "?" que balança. "Oncê" fica sobre o mapa, em azul; "tá?" fica fora dele, em branco. |
| `.cefi` (`svg.boneco` com `.rosto.r0`…`.r4`, `.titulo-cefi`, `.interrogacoes`) | Abertura da dinâmica "Cê é fi de quem?": boneco cuja cabeça gira como roleta trocando de rosto a cada 2 s. Rostos em vetor próprio. |
| `.pontos-pessoas` (`.enche`, `.maos`) | Grade de pontos, um por pessoa (38 × 33 = 1.254); `.enche` acende linha a linha; `.maos` (com `data-clique`) acende pontos laranja. |
| `.faixa-mao` | Pílula laranja com mão que acena ("Levante a mão…"). |
| `svg.grafico-linha` | Linha por ano sobre faixas (Baixo/Mediano/Alto): trechos se desenham por máscara (`.revela`, `--t`, `--dur`), pontos e rótulos entram, o último pulsa. Gerado no `pso.mjs` (ver comentário do bloco). |
| `.num-heroi` + `.pilula-antes` | Número grande em laranja ao lado de um gráfico, com "era X em AAAA". |
| `.frase-tela` (`.p` com `--k`, `.realce`, `svg.sublinha`) + `.hex-junta` / `.interrog-fundo` | Frase de transição em tela cheia: palavras entram uma a uma, sublinhado se desenha; hexágonos que se encaixam ou "?" gigante ao fundo. |
| `.quiz` + `.carta` (`.certa`, `.letra`, `.resposta[data-clique]`, `.selo-certo`) + `.faixa-resposta` | Quiz A/B/C: letras chamam a votação; no clique, números contam, barras de/para crescem e a certa ganha selo. |
| `.salto-faixas` (`.item-salto`, `.de-para-num`) + `.regua` (`--de`, `--para`, `--t`) | "De → para" com régua de 5 faixas (Muito baixo… Muito alto); o marcador corre de um valor ao outro. `.selo-pontos.cheio` = "+N pontos". |
| `.contexto` (`.hexico`) | Cartão de contexto com ícone em hexágono (empresa contratada, coordenação criada em…). |
| `.cartoes-regua` (`.destaque-borda`, `.linha-num`, `.chip-salto`) | Dois cartões lado a lado com número e régua. |
| `.tabela-faixas` (`.lin.subiu`, `.chip-faixa.baixo/.mediano/.alto`, `.novo`) + `.destaques-col .bloco-num` | Faixa por item, ano a ano; o chip novo vira no lugar. |
| `.conexoes` (`svg .fio`, `.luz` com `--p: path(...)`, `.no-c.acao/.cat`) | Ações → categorias: fios se desenham e pontos de luz correm por eles. |
| `.ciclo-pso` (`.etapa.e1/.e2/.e3`, `.orbita`, `.centro`) | Ciclo de três etapas com ponto de luz em órbita que acende cada uma. |
| `.temas` (`.tema.oportunidade`, `li.baixo`, `.barra-it`, `.acao-tema[data-clique]`) + `.legenda-temas` | Colunas por tema com barras por item e linha do nível Alto (70%). |
| `.empilhadas` (`.lin-e.atual`, `.pilha .pb/.pm/.pa` com `--v`, `--t`) + `.papel-objetivo` | Barras 100% por faixa que se enchem; objetivo estratégico em "papel" que sobe e flutua. |
| `.pso-fim` | "Obrigado." com a grade de pontos respirando. |

### Farmácia Aqui Pertim no desenho do Canva (dia 2, 04/12/2026)

| Componente | Para quê |
|---|---|
| `.eixo-linhas` > `.eixo-linha` (`.faixa-hex` + `i.ligacao` + `.cartao-ic`) | Eixo em faixa azul com hexágono e ícone, ligado por linha pontilhada a um cartão. Colunas em `--faixa` e `--cartao`. Com `.legenda-eixos` embaixo das faixas. |
| `.cartao-ic` (`.solto` para posicionar sozinho) | Cartão claro com ícone numa bola à esquerda e texto (`p`, `h3` opcional). |
| `.cartoes-num` > `.cartao-num` (`.num` + `.rotulo`) | Número grande à esquerda do rótulo, em cartão claro, um por linha. |
| `.foto-num` (`.janela.mini` + `.num-pilha`) | Imagem em janela pequena com números empilhados ao lado. Largura da foto em `--foto`. |
| `.etapas-status` > `.etapa-status.ok/.andamento` | Etapa com ícone, título e estado: check verde ou anel girando (parado no `?estatico` e com movimento reduzido). |
| `.rosca-num` (`circle.arco` com `--p` em %, `.valor`) + `.alerta-linha` | Rosca de proporção que se preenche ao entrar, com o número ao lado; alerta laranja com ícone. Use `.valor`, não `.num`, para o número com `/total`. |
| `.num-ic` | Número grande com ícone e rótulo embaixo. |
| `.podio` (`.p1`, `.p2`, `.p3`, `.pos`, `.cidade`) | 1º colocado alto à esquerda, 2º e 3º empilhados. Para pódio de verdade, use `.podio-deg`. |
| `.celular` (`.tela`, `--giro`) + `.selo-tela` + `.recorte-branco` + `.data-grande` | Celular em CSS; selo em pílula sobre um mockup; imagem de fundo branco que se funde ao slide (`multiply`); data grande com contorno branco. |
| `.slide.farmacia-capa` + `svg.maos-cena` no `.selo-hex` | Capa animada (~3,4 s): duas mãos (gesto do símbolo da Farmácia de Minas) passam cápsulas (`.cai`, `--k`, `--queda`) de uma para a outra, se fecham numa cápsula (`.sobe`) que vira o ícone do selo; o hexágono cresce e o título entra. Estático, edição, impressão e movimento reduzido: só o selo. |

### SUBASS no desenho da gerente (dia 2, 07/12/2026)

| Componente | Para quê |
|---|---|
| `.vd` (`.cheio`, `.laranja`, `.rel`) + `.bolha` | Cartão "vidro" claro (branco → azul-claro, fio fino, sem sombra), posicionado em px. A `.bolha` é o ícone que sai do canto superior esquerdo. |
| `.vd.num-lado` (`--col`) / `.vd.hero` (`.rot`, `.num`, `p`) | Número ao lado do rótulo / número grande de destaque com rótulo em pílula. |
| `.vd.com-barra` (`.barra-cab`, `.corpo`) + `.cal-selo` | Cartão com barra de cabeçalho (data) e selo de calendário (mês + ano). |
| `.cruz` (`.p`, `.l`) | Cruzinha azul-clara (ou laranja) de enfeite, como no Canva da gerente. |
| `.colunas-fn` (`.fn-foto`, `.vd.rel`, `.fn-nums`) | Três colunas: foto que encaixa no topo do cartão; números no rodapé, alinhados entre as colunas. |
| `.etapas-status.vidro` (`.rot-and`) | Etapas em cartão de vidro, bola cheia (laranja quando em andamento) e rótulo do estado. |
| `.podio-deg` (`.p1`, `.p2`, `.p3`, alturas inline) | Pódio de verdade: 2º, 1º e 3º lado a lado, alinhados embaixo. |
| `.recorte` / `.bolha-foto` | Imagem com transparência posicionada em px / foto em círculo com anel branco e fio claro. |
| `.itens-2x2`, `.itens-ic`, `.linha-alerta` | Itens com ícone em 2×2; itens com bolinha de ícone (check/x); alerta laranja numa linha. |
| `.equipe-grupo` (`.cab-grupo`, `.total`) + `.crachas` > `.cracha` | Equipe por grupo, com subtotal e um "crachá" por função (ícone, número, função). |
| `.ad-barras` > `.ad-linha` > `.ad-barra(.depois)` (`--p`, `--n`) + `.ad-legenda` | Antes × depois em barras que crescem; cada linha na própria escala. |
| `.ladrilhos` > `.ladrilho(.largo)` + `.cab-col` | Itens numerados em ladrilhos de vidro, com cabeçalho de coluna. |
| `.pilula-rot` (`.laranja`) | Rótulo em pílula posicionado em px (ex.: "Na imprensa"). |
| `figure.depo` (`.cheio`, `.aspas`, `blockquote`, `figcaption` com `.avatar`) | Depoimento em cartão com aspas, citação em itálico e assinatura. |
| `.desafio-n` | Número grande e claro (01, 02…) no canto de um `.vd`. |
| `.painel .lista li` e `.painel .numeros` | Nos painéis em rodízio: entregas sem degradê/filete à esquerda; número no topo de cada card e detalhe preso embaixo; 5 cards viram 3 + 2 e 7 viram 4 + 3. |

**Sumário e telas do evento (04/12/2026):**

| Recurso | Como usar |
|---|---|
| `data-bloco="SUBRAS"` | No primeiro slide de uma fala (em geral a vinheta): abre um subtítulo no sumário (S ou borda esquerda), que divide as apresentações das subsecretarias. |
| `data-nivel="2"` | Junto de `data-topico`: o tópico entra recuado no sumário (ex.: entrega das medalhas). |
| `.parada-txt h1` | As paradas da SUBVS entram sozinhas no sumário, no nível 2. |
| `.lista-grande` | Números grandes em gradiente com texto ao lado, um por linha (dia 1, Saúde Ambiental). |
| `section.fundo-tela` com `assets/fundos/medalhas.jpg`, `com-a-palavra-os-mineiros.jpg`, `palestra-magna.jpg` | Artes das págs. 3 a 5 do Canva "Fundos evento": entrega das medalhas, abertura de cada vídeo de cidadão e Palestra Magna. Medalhas, mineiros e as telas "em breve" são redesenhadas em vetor e geradas a 2× (3600×2160) por `dados/fundos/telas.mjs` do dia 1: não exporte do Canva, que lá são imagens de baixa resolução. |

| `.foto.moldura` (`.laranja`, `.legenda-foto`) | Foto com moldura branca larga, cantos de 30px e fio claro azul ou laranja; sem sombra. |
| `.ad-barras.grande` | Antes e depois em barras mais grossas, para quando o gráfico é a peça principal do slide. |
| `.vd.hero.topo` | Cartão-número com o número no alto e o texto no pé, para alinhar cartões vizinhos com textos de 1 e 2 linhas. |
| `.itens-ic li > .ic.n` | Bolinha numerada no lugar do ícone (lista de estratégias). |
| `.depo .aspas` com ícone | Use `<span class="ic" data-icone="quote">` dentro da bolinha: o glifo “ não centraliza. |
| `.itens-ic.linhas` | Lista em linhas de mesma altura, com fio claro entre os itens (desafios × estratégias). |
| `.num` com `style="--fs:72px"` | Tamanho próprio de um número. **Não use `font-size` direto num `.num`:** o ajuste automático de números apaga esse estilo e volta ao tamanho padrão. |

### Qualificação SUBRAS (dia 1, 05/12/2026)

| Classe | Uso |
|---|---|
| `.mural-solto` | Fotos soltas posicionadas uma a uma (`left/top/height` inline, giro em `--r`). |
| `video` em `.slide.video` | Entra com leve zoom ao abrir o slide; `data-autoplay` toca sozinho. |
| `.bloco.compacto.legivel` | Bloco com texto maior para slides densos (Ações/Resultados). |
| `.pezinho-evol` > `.pe-etapa` (`.pe-num`, `.pe-barra`, `.pe-pe`, `.pe-data`) | Evolução em degraus (ex.: Teste do Pezinho, 6 → 64 doenças); cada etapa tem cor própria. |
| `.mapa-macro` (inline SVG das macros, `path.alvo`, `.rot-macro`) + `.meta.pequena` | Mapa de MG com uma macro em destaque (laranja → azul). `.neutro` deixa o mapa cinza para pinos. |
| `.pino-cidade` (`.esq`, `.duplo`) + `.logo-inst` + `svg.lacos.ligacoes` | Pinos de cidade no mapa ligados por linha pontilhada a cartões com logo da instituição. A ponta do pino é ajustada com a propriedade `translate` (não `transform`), porque a animação de entrada termina em `transform:none`. |
| `.numeros.faixa-num` | Números em faixa horizontal abaixo de um mapa. |
| `.cartao-fundo` (`.laranja`) | Cartão de fundo atrás de um grupo de números. |
| `table.tabela-alyne` | Tabela de leitos (fonte 26 px, "Novos" com `data-contar`). |
| `.acoes` com `small.acoes-det` | Lista de ações com detalhe em letra menor. |
| `.grade.destaque-grade` | Cartões com borda superior colorida (3 azuis + 3 laranjas). |
| `.aurora-feito` | Grade 3×2 com faixa colorida (ícone + título em destaque) e detalhamento menor e cinza embaixo; alturas iguais. Aurora · O que foi feito? |
| `.slide.fundo-tela.jornada` (`.jornada-titulo` com `.j-leve`/`.j-forte`, `.jornada-livro`) | "Jornada rumo ao SUS ideal": fundo limpo, título em HTML e tablet do livro girado 15,3° que entra pela direita (a rotação fica no `img`, a entrada no wrapper). |
| `.slide.depoimento-cel` | Vídeo vertical num `.aparelho` (celular) centralizado, com título e "Depoimento · **Nome** · Instituição" no subtítulo (RELSP). |
| `.retrato-grande` com `<video>` (em `.boas-vindas`) | Depoimento em vídeo dentro do círculo, no padrão das boas-vindas: sobretítulo "Depoimento", nome grande e cargo. `--foco` (posição do rosto) e `--zoom` no `style` do `.retrato-grande`. Usado em Betim e RELSP. |
| `.num-card.contorno` (+ `.laranja`) | Card de número branco com borda colorida: substitui o card "esmaecido" quando o número é contexto, não destaque. |
| `.num-card.compacto` (+ `.linha`, `.par`, `.g118`/`.g96`/`.g80`) | Card de número com sobretítulo `.de` em caixa alta e rótulo menor (23 px). `.linha` põe número e rótulo lado a lado; `.par` põe dois números no mesmo card. **Tamanho do número por classe** (`g118`, `g96`, `g80`): `font-size` inline no `.num` é apagado pelo ajuste automático de texto. |
| `.grade-livre` | Grade posicionada genérica: colunas, linhas e posição no `style`. Não confundir com `.grade` (itens com bola). |
| `.manchete` (`.ao-vivo`, `h3`, `.linha-fina`, `.marca-dagua`) | Cartão escuro com cara de notícia ("Risco no radar"): selo laranja piscando, manchete grande e linha fina. |
| `.tablet` | Moldura de tablet em pé para capa de boletim ou documento (`img` dentro). |
| `.painel-esq .divisor`, `.painel-esq .nota-alerta`, `.marcos-linha` | Divisor entre dois destaques; nota de alerta com ícone; três marcos (data + texto) em linha. |
| `.quadro .selo-cresc` | Selo azul no cabeçalho do gráfico com a variação ou a meta (tira o número da nota de rodapé). |
| `.colunas-foto.limpa` (+ `.icone-foto`, `b.txt`) | Colunas com foto em versão enxuta: número, uma frase e um detalhe no pé; `.icone-foto` substitui a foto que falta. |
| `audio.som[data-abaixar]` | A música baixa para `data-abaixar-para` (padrão .45) depois de `data-abaixar` segundos no mesmo slide. `data-saida` controla o fade ao sair. |
| `audio.som[data-segue]` | Se o slide anterior já toca o mesmo arquivo, a música continua sem parar na troca (ex.: capa → bloco 1 do Casos de Regional). Vindo de outro slide, começa normalmente. |
| `.slide.tela-grad` | Tela de espera com fundo único (degradê azul) e tudo branco: `.tg-breve`, `.tg-palestra`, `.tg-medalhas`, `.jornada`. No painel 15:3 o degradê atravessa os três quadros e o meio fica só com a logo branca. `data-ala="palco"` repete no meio o fundo do `.palco-ia`. |
| `.raias.tempo` (`--t` nos nós, `--t`/`--dur` + `pathLength="1"` nas setas) | Fluxo em raias contado no tempo: os nós surgem e as setas **se desenham** na ordem do processo, com a ponta aparecendo no fim de cada traço. No modo estático tudo aparece pronto. HPP (dia 1). |
| `[data-anim="do-mapa"]` (`--dx`, `--dy`, `--t`) | Card que sai encolhido de um ponto do mapa e vai para o lugar. HPP · Resultados. |
| `.num-card.plano`, `.num-card.eixo`, `.num-card.por-rede` | Card sem sombra; card de eixo (ícone, título e frase); card de rede (rótulo da rede em cima, número grande). |
| `.cards-2.hier` | Dois cards com título bem maior que o texto (54 px × 28 px). |
| `.colunas-ic.chapado` | Colunas de cor cheia e sem sombra: a coluna sobe de baixo, o ícone salta e os itens entram em sequência. HR · O que ainda precisa ser feito. |
| `.mapa.realce` | Silhueta de MG mais azulada, para quando o mapa é o protagonista. |
| `.pontos-mapa` (`i` com `left/top` em % e `--k`) | Pontinhos sobre o `.mapa`, entram em sequência. HPP · Resultados (168 pontos ilustrativos). |
| `.colunas-ic.chapado.so-titulo` | Colunas cheias só com ícone, número e título grande embaixo (problemas, motivos). Cuidar na Hora Certa. |
| `.niveis` (+ `.seta`) | Três níveis de atenção ou etapas em faixa, cartões claros com ícone e chevron. Diamantina. |
| `.fotos-inteiras` | Fotos posicionadas em px, sem corte (tamanho na proporção de cada foto). |
| `.frentes` (`.frente-a`, `.frente-b`) | Duas frentes de um projeto: painel azul com título e lista em colunas + frase inteira em painel claro. `.frente-a`/`.frente-b` também podem ser usadas soltas (posição absoluta no slide). Doenças Raras. |
| `.linha-anos` + `.ano-circ` + `svg.arvore` (`pathLength="1"`, `--d`) + `.entrega` + `.pilulas-mini` | Linha do tempo em árvore: o ano em círculo grande e setas que descem até cada entrega. Doenças Raras (2 slides). |
| `svg.cresce` | Linha de crescimento que se desenha depois das barras. Teste do Pezinho. |
| `.mapa-macro.fixo`, `.abrangencia`, `.par-colunas` (`.cor`) | Macros-alvo já azuis; número de municípios sob o mapa; duas colunas simétricas. Doenças Raras · Juiz de Fora. |
| `.rotulo-card.secao` + `.par-colunas.sim` (`.tag`) | Rótulo de seção com ícone acima de um par de painéis alinhados ao topo, com etiqueta (ex.: Eixo I/II). DR · Juiz de Fora. |
| `.linha-card ul.maior` | Lista maior no cartão único de uma linha de cuidado. LRR · O que entregamos. |
| `.caixa-ic` (`.cor`, `.ramo-origem`, `.ramo-lista`) | Caixa com ícone e título em destaque; azul com texto; origem e destino de ramificação (com `svg.arvore`). LRR e Aurora. |
| `.linha-card` + `.hub` + `svg.conexoes` | Cards claros com aba azul, ligados por pontilhado a um círculo central com check. LRR · O que já entregamos. |
| `.resultados-linha` (`.rl-card`) | Quatro resultados em colunas iguais, título acima e linha que os liga (a linha se desenha depois dos cartões). LRR · Resultados. |
| `.mapa-macro.vira-verde`, `.meta.pequena.verde`, `img.filme` | Macro que fica laranja e vira verde; valor-alvo verde; tira de fotos recortada, sem moldura. LRR · Noroeste. |
| `.num-card.escada-num` (`.com-ic`) + `img.adesivo` | Números em cartões soltos em escada, com marca ou objeto recortado "colado" na borda do cartão. O contorno branco grosso vem no próprio webp; o CSS só põe um filete azul-claro. Aurora · Filhos de Minas. |
| `.par-colunas.sim.centro` | Par de painéis curtos com conteúdo centrado na vertical e padding simétrico. DR · Capacitações. |
| `data-anim="desenhar"` (`--cx`) | Revela um SVG de linhas a partir de um ponto (clip horizontal); use depois dos cartões no HTML para as linhas entrarem por último. LRR · conexões; TeleMais · equipe. |
| `img.adesivo` (`--rot`) + `data-anim="colar"` | Adesivo com contorno branco no próprio webp, inclinado por `--rot`, que entra "colando" (escala e giro). Aurora. |
| `.onda-trilha.marcos` | Linha do tempo em onda simétrica com ano em pílula laranja, título e texto alternando acima/abaixo. TeleMais · nossa história. |
| `.colunas-mes` (`.a1/.a2/.a3`, `--v`, `--n`) | Colunas mensais com grade, valor acima, meses e faixas de ano; crescem em sequência. TeleMais · evolução. |
| `.barras-trio` + `.leg-mun` (`.cor-ls/.cor-vp/.cor-ct`) | Barras agrupadas por mês, três séries por município, com legenda. TeleMais · teleorientação. |
| `table.tabela-mun` | Tabela com cabeçalho colorido por série, coluna e linha de total em negrito; linhas entram em sequência. TeleMais. |
| `.rosca-mun` (`.arco`, `--p`, `--o`) | Rosca em SVG (`pathLength="100"`) com arcos que se desenham e legenda de percentuais grandes. TeleMais · teleconsulta. |
| `.fluxo-recorte` + `data-anim="surgir"` | Slide da área reproduzido tal qual: a mesma imagem em camadas com `clip-path`, que só esmaecem (sem deslocar) e encaixam. TeleMais · modelo. |
| `.equipe-orig` (`.marca`, `.nome`, `.area`, `img.rosto`, `svg.lig`) | Equipe nas posições do slide da área: marca ao centro, áreas em pílula ligadas a ela e fotos com anel sólido na cor da área. TeleMais · equipe. |
| `.fluxo-recorte .peca` + `data-anim="fluir"` (`--dir`, `--de`, `--ate`, `--d`) | Camadas do slide da área que se revelam "escorrendo" na direção do fluxo, uma depois da outra. TeleMais · modelo. |
| `.org2` (`.oc.chefe/.apoio/.nuc`, `svg.lig`) | Organograma com foto dos coordenadores nos núcleos; ligações se desenham depois do chefe. ATI. |
| `.num-card.centro`, `.num-card.linha` (`.rot-mini`), `.bloco.centro` | Conteúdo centrado na vertical; número grande ao lado do texto. ATI · 33 encontros. |
| `.onda-trilha.marcos.justo` (`.estreito`), `.no.vazio` | Rótulo colado no nó; etapa futura com bolinha vazada e tracejada. ATI · Farmácia Digital, CORE, percurso da Rede. |
| `.cards-3.maiores` (`.degrau`) | Cards com título maior, opcionalmente alinhados (sem escada). ATI. |
| `.destaque.vcentro` | Bloco de número centrado numa altura dada. ATI · RMDS, 673. |
| `.cmp-num` (`.cn-antes`, `.cn-agora`, `svg.cn-seta`), `.cn-foto`, `.cn-texto` | Antes × agora em cartões sobrepostos com foto e texto encaixado (ref.: Modelos Alessa p. 19). ATI · mamografias. |
| `.pontos.encher` | Grade toda esmaecida e os pontos "on" se pintando de laranja em ordem. ATI · 673. |
| `.grade.miuda.tudo` + `.techday` | Grade 3×3 de altura fixa e cartão laranja do compromisso na mesma altura. ATI · Tudo o que fica. |
| Regra sem sombra (fim do `deck.css`) | Cards, blocos, colunas, quadros e `.logo-inst` sem `box-shadow` em todos os decks (regra do Paulo, manual §4). |
| `.dados-capa` (`.hx-fundo`, `.hx-contorno`, `.hx-mini`) | Capa: o contorno do hexágono se desenha, o laranja preenche, o hexágono pequeno encaixa e o ícone sobe; título entra junto (~1,8 s). A-B-SES-Dados. |
| `.trilho-dados` (`.td-rotulos`, `.td-cards`, `.td-ponto`) | Quatro cards ligados por linha; rótulos de grupo com colchete. Sem clique: o ponto corre sozinho pela linha, a seta pisca e cada card acende em laranja quando ele chega (~7 s). A-B-SES-Dados · Como começou. |
| `.estrada-passos` (com `.onda-trilha`) | A faixa escura da trilha se desenha até cada marco (um clique por marco, `data-clique` nos `.no`); `.no.carimbo` entra como carimbo; no fim, a estrada segue até a borda. A-B-SES-Dados · reformulação. |
| `.dados-degraus` | Cards dos degraus sobem um a um, do mais baixo ao mais alto. A-B-SES-Dados · Como está hoje. |
| `.rmds-faixa` + `.prod-dados` (`.pd`, `.pd-ic`) | Faixa larga da rede e, abaixo, produtos com ícone grande em círculo, nome e itens. A-B-SES-Dados · RMDS. |
| `.pouso-alegre` (`.pa-nums` > `.pa-num`, `.pa-res`, `.pa-des`, `.pa-fotos`) | Participação regional: faixa de quatro números em cima; resultados, desafios e duas fotos empilhadas embaixo. |
| `.bloco.res-km` (`.rk-rot`, `.rk-leg`) | Card de resultado com um número em destaque e o restante como lista abaixo de um fio. TeleMais · Uberaba. |
| `.num-card.compacto` (revisto) | Na SUBVS todo card compacto empilha sobretítulo, número (sem quebrar) e legenda, inclusive os `.linha`. |
| `.painel-esq.distribuir` | Painel da esquerda com o conteúdo do topo à base, alinhado aos cards da direita. |
| `.onda-trilha.marcos.justo.fecho-equipe` | Trilha de encerramento com rótulos centrados sob os nós. SUBVS. |
| `.hbarras.painel-graf` | Ranking de barras horizontais dentro de um painel branco, para um personagem se encostar na borda. Vacina Mais Minas · 2021. |
| `.linhas-ic` | Lista de entregas curtas em linhas com ícone, no lugar de cards que seriam só título. Vacina Mais Minas · qualificação. |
| `.bloco.congresso-txt` | Bloco de texto centrado verticalmente, ao lado de uma imagem inteira (`.vmm-foto`). |
| `.fotos-soltas` | Fotos inteiras soltas, levemente giradas (`--r`), com borda branca e sem sombra. Vacina Mais Minas · comunicação. |
| `.colunas-ic.chapado.vmm-frentes` / `.vmm-pilares`, `.bloco.compacto.vmm-base` | Colunas cheias sem sombra com textos legíveis; base com fotos e "como aparece nos resultados". |
| `.entrega-vmm` (`.en-foto`, `.chip`, `.en-num`) | Uma entrega em destaque: foto inteira centrada, número grande e texto. Atenção: `.entrega` (sem sufixo) é outro componente, da árvore de marcos. |
| `.vmm-app-num`, `.vmm-pilulas` | Card de números do app e pílulas de próximos passos. Vacina Mais Minas · aplicativos. |
| `.recorde-linha` | Frase de recorde em laranja com troféu, sem moldura. Vacina Mais Minas · efeito. |
| `.mural-vmm` | Entregas em mural: foto inteira levemente girada (`--r`), moldura branca e fio claro, sem sombra; número grande, rótulo e texto embaixo. Chip opcional na foto. |
| `.info2` | Duas entregas lado a lado, cada uma num aparelho (iPad, console), com título e texto centralizados. |
| `.ze-vivo` (`.zv-corpo`, `.zv-base`, `.zv-braco`, `.zv-olho`) | Zé Gotinha em camadas que respira, pisca e gesticula em loop. Tipos: `zv-aponta`, `zv-mostra`, `zv-lupa`, `zv-aceno`, `zv-anda`, `zv-apoio`, `zv-triste`, `zv-empurra`, `zv-aplauso` (agradece aplausos: mão varrendo a plateia e duas reverências curtas). Movimento sutil, sem pulos (pedido do Paulo). Pivô do braço em `--px`/`--py`. Como gerar: `decks/2026-12-10-encontro-gerencial-dia-1/dados/ze-camadas/`. |
| Zé Gotinha "encostado" | Pose apoiada na seringa, com a parte de baixo da seringa apagada; o card vem **depois** no HTML e cobre o resto, e o antebraço parece apoiado na borda do card. |
| `.empurra-par` | Envolve o Zé que empurra e o card empurrado; o Zé se inclina e os dois avançam um pouco juntos, em loop (sem mexer na animação de entrada do card). |
| `.vd.num-lado > .lado-ic` | Card número-ao-lado com ícone grande no lugar da bolha (o ícone não pode ir dentro de `.num`, que tem o texto reescrito pela contagem). |
| `.slide.limpo` | Tira as sombras dos componentes antigos (`.bloco`, `.num-card`, `.passo-card`, `.ciclo .lin`) e alinha o conteúdo dos blocos pelo topo. |
| `.resultados-27` (`.r27`) | Card laranja largo com três resultados esperados em colunas, cada um com ícone em círculo. |
| `img.fundo-ondas` em `.tela-evento` | Fundo de ondas oficial do evento (`assets/fundos/tela-azul.jpg` ou `tela-laranja.jpg`), com leve "respiro" em loop. Substitui as ondas desenhadas e as bolhas. |
| `.cita-pso` | Frase citada com aspas grandes em laranja (título da frase em azul SES). |
| `.salto-faixas.salto-cx` | Painel com borda do salto entre faixas (de → para, selo de pontos e régua em tons da marca). |
| `.tabela-faixas.com-ic` | Tabela de faixas com coluna de ícone: `.sobe` (seta para cima laranja, linha com fundo claro) e `.mantem` (check azul). |
| `.conexoes-pso` | Ações (laranja) ligadas a categorias (azul) por fios que se desenham e pontos de luz que correm. Nome separado do `svg.conexoes` do dia 1. |
| `.frase-ciclo` | Frase de apoio com fio laranja à esquerda, em telas de evento. |

**Painel 15:3 (LED único do Minascentro, testes de 07/12/2026)** (exemplo vivo: `decks/2026-12-07-testes-15-3/`, gerado por `dados/gerar.mjs`):

| Classe | Uso |
|---|---|
| `data-proporcao="15:3"` + `.slide .slide` (`.t1` / `.t2` / `.t3`, `.largo`) | Um slide 15:3 (5400×1080) com quadros 5:3 dentro: o motor ativa os quadros junto e as cópias do mesmo slide entram juntas. `.largo` = quadro redesenhado em 9:3 (3240 px) no meio. |
| `.ala` (`.t1`/`.t2`/`.t3`, `.b-esq`/`.b-dir`) + `img.logo-ala` | Preenche as sobras do painel, sempre com o logo do evento em branco no centro (`--lx` = posição). Tipos: `.canto-esq` / `.canto-dir` / `.canto-meio` (o branco do slide recua e a onda azul toma a ala, com faixas que se movem devagar; SVG em `molduras/ala-canto-azul-*.svg`), `.desfoque` (mesma imagem espelhada e desfocada; `--zoom` e `--origem` cortam texto e logos da arte), `.escura` (vídeo), `.capa-meio`. |
| `.slide.capa-pan` | Capa panorâmica: degradê, ondas brancas nas pontas e logo do evento em branco. |
| `.slide.cenario` | Divisória do deck de testes, com as guias dos três quadros. |
| `.ala.cor` (`.azul`, `.laranja`, `.sorteio`, `.escura`, `.verde`, `.marinho`, `.clara`) | Campo nas cores do slide com véu de ondas translúcidas (`molduras/veu-ondas.svg`). Variantes B dos testes; não foi a escolhida. |
| `.ala.logo-branco` + `img.logo-ala.completo` | Campo branco com o logo completo (Encontro Gerencial + SES) colorido. É o que o modo painel usa. |
| `.slide .slide.sem-moldura.m-canto` | Quadro de slide branco sem a onda de canto. |

**Modo painel 15:3 (escolhido em 08/12/2026: cenário 4B)**. O deck continua escrito em 5:3; o motor monta o painel ao abrir:

- `<main class="deck" data-proporcao="5:3" data-painel="4b">` e, fora do `<main>`, `<img class="painel-logo" src="../../marca/logos/encontro-ses-2026.webp" alt="" hidden>` (o logo do meio; fica no HTML para o `construir.mjs` embutir).
- Cada slide vira `section.slide.painel-4b`: o slide à esquerda (`.t1`, `data-quadro="orig"`), o campo branco com o logo no meio (`.ala.logo-branco.t2`) e uma cópia à direita (`.t3`, `data-quadro="copia"`, inerte, sem áudio e com vídeo mudo). Cliques, contadores, rodízios (`data-par`) e cronômetros (grupo `painel-N`) andam juntos nas duas cópias.
- `.slide.video` (slide só de vídeo) fica sozinho no centro, em altura cheia (1920 px), com preto em volta. `.slide.embutido` fica no meio, com o campo do logo dos dois lados.
- Nos quadros saem as mini logos (as imagens de `.logos`, que só têm SES e Encontro; `.logo-evento-topo`; `.logos-sorteio`) e as molduras `.m-canto` e `.m-rodape`. Logos que fazem parte de uma arte em imagem ficam.
- **Plano B:** `?5x3` na URL abre o deck como sempre foi (5:3, sem painel). "Salvar" do modo edição grava o deck de volta em 5:3.

**Fala de abertura do Paulo (dia 1, 08/12/2026)** (exemplo vivo: dia 1, slides 3 a 26; roteiro em `dados/fala-abertura-paulo.md`). Linguagem própria, **não** a das telas do evento nem a da PSO:

| Classe | Uso |
|---|---|
| `.slide.fp` | Fundo branco limpo, sem moldura; entradas próprias (frase inteira com leve escala, sem desfoque). |
| `.fl-centro` / `.fl-lado` | Conteúdo centrado no slide / coluna de frase à esquerda. |
| `.fl-frase` (`.g`, `.m`) + `.az` + `.chave` | Frase solta em League Spartan. O gradiente azul vai em cada trecho `.az`, **nunca na frase inteira** (gradiente no pai deixa contorno azul em volta da chave laranja). A palavra-chave "pinta" de laranja da esquerda para a direita depois que a frase entra. |
| `.fp-tit` (`.az`, `.chave`) | Título centrado no topo dos slides com conteúdo (2022, objetivos, entregas, resultados). |
| `.fl-apoio` (`strong` laranja), `.fl-fonte`, `.fl-fio` | Texto de apoio em Nunito; fonte discreta no pé; fio curto azul → laranja que cresce acima da frase. |
| `.fl-num` (`.laranja`), `.fl-par`, `.fl-pilha` | Número gigante em gradiente; número ao lado de um texto de apoio; número e apoio empilhados e centrados (aparece no clique). |
| `.cards-antes` + `.card-antes` | Situação "antes" em quatro cartões cinza iguais, conteúdo centrado (ícone, número, texto), um por clique. |
| `.ent` + `.ent-card.ent-antes/.ent-hoje` (`.sem-foto`, `figure` com `--foco`, `.det`, `.ent-man`) + `.ent-meio .seta` (`b.n`, `.sub`) | Uma entrega por slide: antes (cinza, foto em P&B) → o que fizemos (medalhão redondo laranja entre os cartões, com anel tracejado girando) → hoje (cartão sólido azul com foto, número e manchete; `data-clique="1"`). |
| `.hr-res` (`.antes`/`.depois`) + `.hr5` + `.hr-c.pronto/.quase` (duas faces: `.face.fr` cinza e `.face.vs` colorida; `--k`) | Cinco itens lado a lado em cinza; no clique (`data-passo="1"`) cada cartão gira, um após o outro, e mostra o verso: azul com foto colorida (pronto) ou laranja "quase lá". A frase de cima troca quando o último termina. |
| `.cap` (SVG próprio) + `.cap-qr` (`.vaga` ou `img`) | Cápsula do tempo desenhada, que pousa ao entrar; o QR code fica na janela da frente. |
| `.evol` (`.quatro`) + `.ev-linha` (`.ev-nome`, `.ev-graf`, `.ev-barra.antes/.hoje`, `.selo-ev`) + `.ev-leg` | Antes × hoje em linhas, uma por clique: barra cinza e barra azul que crescem, número que conta. `.ev-graf.texto` = sem barra. |
| `.objetivo-par` + `.objetivo` (`.laranja`, `mark`) | Dois objetivos em cartões sólidos (azul e laranja, texto branco); o `mark` acende no último clique (`.slide[data-passo="N"]`). |
| `.fl-lista` | Frases empilhadas, uma por clique ("mais eficiente", "mais humana"...). |
| `.placar` (`.bandeira` com SVG próprio, `.gols.deles`) | Placar com bandeiras em círculo, nas cores da marca. |
| `.hexa` + `.estrelas` (`.nova`) | "Hexa!" com cinco estrelas cheias e a sexta tracejada, piscando. |
| `.confete` | Confete azul e laranja que cai uma vez (com `data-clique`). |

### P.E. no Território e Obrigado padrão (Encontro Gerencial 2026)
- `<section class="slide pe-territorio">`: abre cada participação regional. Título em League Spartan à esquerda (`.pe-texto`, com `.pe-sub` = URS + projeto) e o mapa de MG à direita (`<div class="mapa-mg pe-mapa">`), com as 16 macros entrando de oeste para leste.
- `.mapa-mg` vazio recebe uma cópia do `<template id="mapa-mg">` que fica no topo do deck (fora do `<main>`); a cópia some ao salvar.
- `<section class="slide obrigado-padrao">` com `.op-centro` (ícone, "Obrigado!", `.op-sub`): fecha cada fala e dá tempo para o próximo apresentador.
- `.etiqueta-pe`: rótulo "P.E. no Território" sem pill, em azul, no título dos slides regionais.

### P.E 2027-2030: oficina de construção (15/12/2026)
(exemplo vivo: `decks/2026-12-17-pe-2027-2030-construcao/`, gerado por `dados/gerar.py`)

| Classe | Uso |
|---|---|
| `.gantt` (`.g-meses`, `.g-corpo`, `.g-camada`, `.g-lin` com `--k`, `.g-nome`, `.g-barra` com `--a`/`--b` em %, `.forte`, `.com`) | Calendário em barras: cada barra cresce da esquerda, uma linha por vez. `.g-faixa` (feriado em hachura; `.rag` = mês pesado em laranja) e `.g-marco` (linha tracejada com data; `.evento` em laranja). As porcentagens saem da janela de datas (ver `dados/gerar.py`). |
| `.kanban-pe` (`.kb-col`, `.com`, `h4`, `.kb-card`) | Quadro de acompanhamento: uma coluna por etapa, cards de entregável. |
| `.agenda-pe` (`.ag`, `.forte`, `.n`, `.tempo`) | Roteiro de oficina em quatro cartões com tempo em pílula. |
| `.blocos.etapa-blocos` | Etapa em três blocos: o que acontece, entregáveis e "em aberto" (laranja). |
| `.blocos.mm-blocos` + `.bloco.aberto-tracejado` | Manter × corrigir, com um terceiro bloco tracejado para a equipe completar. |
| `.destaque.escopo-data`, `.lista-ic.escopo-lista`, `.numeros.pe-2023`, `.fluxo.e7-fluxo`, `.fluxo.com-fluxo` (`.data-com`), `.tabela.riscos-pe`, `.lista-ic.perguntas-pe`, `.op-ic` | Ajustes de tamanho e posição dos componentes existentes para esse deck. |

### P.E 2027-2030: despacho com a alta gestão (18/12/2026)
(exemplo vivo: `decks/2026-12-18-despacho-pe-galbraith/`, gerado por `dados/gerar.py`)

| Classe | Uso |
|---|---|
| `.estrela-g` (`svg` com `.eg-penta` e `.eg-estrela`, `.eg-no` com `--x`/`--y`, `.dir`/`.esq`, `.forte`, `.eg-rot`) | Estrela de Galbraith: pentágono claro, estrela que se desenha ao entrar e cinco nós com rótulo ao lado. As coordenadas dos nós saem do `gerar.py` (centro e raio). |
| `.fluxo-org` (`.fo-card`, `.cor`, `.tracejado`, `.fo-data`, `.fo-seta`, `.fo-par` + `.fo-pilula`) | Fluxo em grade com uma coluna de dois cards em paralelo; card tracejado = etapa que não é da AEST. |
| `.destaque.concurso-dest` + `.lista-ic.concurso-lista` | Frase em card azul à esquerda e argumentos com ícone à direita. |
| `.gantt.ano-2027`, `.gantt.compacto` | Gantt do ano inteiro (rótulo do marco embaixo) e gantt com linhas mais baixas para caber uma faixa. |

### Governança dos projetos · benchmarking SEPLAG (21/12/2026)
(exemplo vivo: `decks/2026-12-21-governanca-projetos-seplag/`)

| Classe | Uso |
|---|---|
| `.gv-cal` (`.gv-cab`, `.gv-sem`, `.gv-dia`, `.gv-ev` com `.fantasma`/`.cancelado` + `.gv-carimbo`/`.chegou`, `.gv-figs` + `svg.gv-boneco.eu/.gab`) + `.gv-agendas` + `.gv-contador` (na `section.gv-tres`) | Calendário de semanas × dias úteis com a mecânica do pitch do Inova: cada evento entra num clique (`data-clique`); no último, as agendas somem e entra o contador "3 semanas". |
| `.gv-vaivem` (`.gv-polo`, `.cor`; `.gv-setas` > `.gv-seta.ida`/`.volta`) | Dois polos com seta de ida (azul) e de volta (laranja), cada uma com rótulo. |
| `.escada.gv-atores` + `.gv-transversal` (`.gv-liga`) | Escada de três degraus e, embaixo, faixa laranja tracejada que atravessa todos (ator transversal), ligada a cada degrau. |
| `.gv-dimensoes` (`.gv-dim`, `.cor`, `.n`) | Três dimensões do assunto em cartões com número-fantasma (antes das divisórias). |
| `.gv-mes4` (`.gv-s4`, `.gv-seta4`, `.gv-reuniao`) | Quatro semanas lado a lado e seta para o evento do mês. |
| `.gv-semana` (`.gv-col`, `.dupla`, `.gv-dias`) + `.gv-retorno` | Colunas por dia com pílula laranja; a última com dois itens; seta tracejada de retorno embaixo, com rótulo. |
| `.gv-mes` (`.gv-formato`, `.cor`, `.gv-alterna`) | Dois formatos que se alternam, com ícone de troca no meio. |
| `.gv-ritmos` (`.gv-r.ano/.mes/.semana`) | Caixas aninhadas (ano › mês › semana), cada uma com rótulo, frase e detalhe. |
| `.gv-funil` (`.gv-camada.c1/.c2/.c3`, `.num`, `.rot`) + `.gv-modelos` (`.gv-mod`) | Funil de verdade: camadas em trapézio que se estreitam, número contando e rótulo dentro; cartões ao lado. |
| `.gv-bagunca` (`.gv-arq` com `left/top/--r`, `.canva`; `.gv-cade`) | Arquivos e telas espalhados e tortos ("antes"), com pílula laranja de alerta. |
| `.gv-telas` (`.gv-tela`, `.cor`) | Grade 3 × 2 de telas do sistema, com a pílula da rotina que cada uma atende. |
| `.gv-perguntas` (`.gv-p`, `.cor`, `.n`) | Três perguntas em cartões com número-fantasma. |
| `.faixa.gv-faixa` | Faixa laranja sem sombra, mais alta que a padrão. |
