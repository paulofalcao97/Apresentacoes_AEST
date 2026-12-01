# Modelo: Encontro Gerencial de Resultados 2026 (SUBR)

**Origem:** exportação SVG do Canva, recebida em 27/11/2026 ("SUBR Encontro Gerencial 2026").
**Nome no Canva:** "Templates Apresentação da Subsecretaria".
**Conteúdo:** 1 capa, 14 layouts de miolo em duas molduras e 2 pranchas de ícones. Ainda **não há divisória de seção nem encerramento.**

`originais/` guarda os SVGs do Canva, com o texto vetorizado; servem de referência de geometria. `previews/` guarda os PNGs 1920×1080.

## Moldura A: onda no rodapé (`onda-rodape-*`)

Área de conteúdo delimitada por um contorno azul fino de cantos arredondados. Na base, uma onda verde → azul → laranja e a faixa de logos à esquerda ("Tornar real o SUS ideal" · SES · Encontro Gerencial). O logo do evento aparece no canto superior direito.

| Arquivo | Layout | Uso sugerido |
|---|---|---|
| `onda-rodape-01` | Título + fonte + área livre | Gráfico, tabela ou conteúdo livre. |
| `onda-rodape-02` | Título + mockup de monitor | Print de sistema ou painel (Power BI, SIGAF…). |
| `onda-rodape-03` | Linha do tempo: 4 ícones em círculo ligados por pontilhado ascendente | Marcos, etapas, evolução. |
| `onda-rodape-04` | 3 cards com hexágono duplo, alturas escalonadas | 3 eixos, 3 resultados, 3 entregas. |
| `onda-rodape-05` | 2 polaroids + 2 cards | Antes/depois com foto, ou duas frentes. |
| `onda-rodape-06` | Fluxo em árvore: ícone + card de vidro, 1 → 1 → 2 | Processo com bifurcação. |
| `onda-rodape-07` | Card + galeria de 5 fotos | Entregas com fotos (obras, inaugurações). |
| `onda-rodape-08` | Card + 3 janelas de navegador sobrepostas | Sistemas e ferramentas digitais. |

## Capa (`ondas-canto-00-capa`)

Moldura B (ondas de canto). Título em League Spartan, caixa alta, `#0295DE`, alinhado à esquerda e ocupando cerca de 2/3 da largura, em três linhas. Logos SES + Encontro Gerencial no canto inferior direito. Só existe em PNG (1169×651); não há SVG original.

## Moldura B: ondas de canto (`ondas-canto-*`)

Sem contorno. Ondas no canto superior direito e no inferior esquerdo, com logos (SES · Encontro Gerencial) no canto inferior direito. Tem duas variações de cor: **laranja** (01–03) e **azul** (04–06).

| Arquivo | Cor | Layout |
|---|---|---|
| `ondas-canto-01` | laranja | Fluxo em árvore (= A-06) |
| `ondas-canto-02` | laranja | 3 cards hexágono escalonados (= A-04) |
| `ondas-canto-03` | laranja | 2 cards + 3 janelas de navegador |
| `ondas-canto-04` | azul | 2 cards + 3 janelas de navegador |
| `ondas-canto-05` | azul | Fluxo em árvore |
| `ondas-canto-06` | azul | 3 cards hexágono escalonados |

## Pranchas de ícones

`icones-prancha-1/2`: cerca de 110 ícones sólidos azuis de saúde e gestão. São **referência de estilo** (sólido, monocromático, `#097CC0`); não reutilizar os arquivos (licença Canva). Ver `marca/manual.md` §6.

## Hierarquia do título

Título em **gradiente** da esquerda para a direita (`#0295DE` → `#0C6BAA` → `#134F88`, token `--grad-titulo`; corrigido pelo Paulo em 30/11/2026: não são duas cores por palavra) e "Fonte" (subtítulo) em cinza `#606060` logo abaixo. Ao que parece, o subtítulo indica a **fonte dos dados** do slide. [confirmar]

## Como o evento usa o modelo (confirmado em 30/11/2026)

O Canva do evento separa o modelo em dois arquivos:

- **Apresentação da subsecretaria** (fala do subsecretário): usa a **Moldura A**, com onda no rodapé e "Tornar real o SUS ideal". Canva: `DAHb75cVqWo`.
- **Projetos** (5 a 8 min cada): usam a **Moldura B**, com ondas de canto. Canva: `DAHbS2jKxd8`.
  - **Laranja** = projeto de **objetivo SES**.
  - **Azul** = projeto de **objetivo SUS**.

A capa dos projetos é a mesma `ondas-canto-00-capa`, com o nome do projeto em laranja e o ícone do projeto ao lado.

**Projeção no evento:** 2 painéis de LED com a mesma imagem, 1680×1008 px (5:3). Os layouts de 16:9 precisam caber em 1800×1080 no motor: a área útil perde 60 px de cada lado.

## Regras aprovadas no piloto (Inteligência do Gasto, 30/11/2026)

- **Título** em gradiente azul no título inteiro (ver acima), nunca duas cores por palavra.
- **Não numerar entregas** ("Entrega 1", "Entrega 2 de 4"…): era texto do modelo do Canva que ficou nos slides.
- **Slide de entregas** = título com o nome do projeto + período no subtítulo (ex.: "2023–2025") + trilha em onda (`.onda-trilha`).
- **Print de sistema ou painel** em janela de navegador (`.janela`), não em monitor.
- **Capa de projeto** (`.capa.projeto`): selo do objetivo estratégico (ex.: "Objetivo Estratégico SES 6"), nome em laranja, área · apresentador, hexágono com ícone.
- **Ícones do Canva** trocados por Lucide no mesmo estilo (branco em hexágono ou círculo sólido).

## O que falta para o modelo ficar completo

- [x] Capa
- [~] Divisória de seção: desenhada no motor (`.divisoria`), aguardando aprovação
- [~] Números de destaque: `.num-card` no motor, aguardando aprovação
- [ ] Slide de gráfico
- [~] Encerramento: `.capa` com "Obrigado!", aguardando aprovação
