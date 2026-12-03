# Manual de marca das apresentações AEST: rascunho v0

> **Status:** rascunho tirado da análise de 1 modelo e 3 apresentações antigas (nov/2026).
> Tipografia e ícones aprovados em 27/11/2026. Itens marcados **[a confirmar]** dependem de arquivos ou decisões do Paulo.
> Quando um item for aprovado, troque a marca por **[aprovado]**.

## 1. Princípios

1. **O número é o herói.** Todo slide de resultado tem um número grande que se lê do fundo da sala. O texto explica o número, não o contrário.
2. **Um slide, uma mensagem.** O título já é a conclusão ("Agora todo mineiro pode chamar o SAMU!"), não o assunto ("SAMU").
3. **Institucional com calor humano.** Base clara e limpa, cores vivas da SES, fotos de gente real e um jeito mineiro de falar.
4. **Fundo claro por padrão.** Todas as referências usam fundo branco ou quase branco, com a cor nos blocos e nas molduras.

## 2. Cores

Medidas nos arquivos do modelo e das referências. Os nomes são provisórios.

| Token | Hex | Uso observado |
|---|---|---|
| `azul-titulo` | `#0295DE` | Título da capa do modelo (medido no print). |
| `azul-ses` | `#097CC0` | Cor principal do miolo do modelo: títulos, cards, ícones, moldura. |
| `azul-profundo` | `#0C6BAA` | Segunda parte do título ("Tí**tulo**"), gradientes das ondas. |
| `azul-claro` | `#009EE9` | Blocos e gradientes do deck CEAF. |
| `laranja` | `#FF8900` | Variação laranja do modelo; destaques. |
| `laranja-quente` | `#FA921F` → `#FF6006` | Gradiente dos cards de número (Coletiva, CEAF). |
| `verde-ses` | `#5BBC0F` | Onda verde do rodapé; segunda cor de destaque. |
| `verde-escuro` | `#0C6E27` | Gradientes verdes (CEAF). |
| `cinza-texto` | `#606060` | Subtítulo e texto corrido do modelo. |
| `fundo` | `#FFFFFF` / `#F4F9FC` | Fundo de slide; o azul-gelo aparece em painéis. |

**Gradiente da marca SES** (logo ∞ e faixas da Conexão): azul `#12A1D4` → verde `#A9D632` → ocre `#C6A01A`. **[a confirmar com o manual oficial]**

**Cores de programa:** algumas pautas ganham cor própria, como o vermelho do SAMU (`#C60E10` / `#963633`) e o rosa de "Cuidar na Hora Certa". **[decidir se isso vira regra: cor por programa]**

### Contraste no projetor [aprovado pelo Paulo em 02/12/2026]

- Texto **branco pequeno sobre laranja claro some no projetor.** Branco sobre laranja só em título grande e em negrito, ícone e número grande.
- Caixa laranja com texto (cards, números, blocos, passos, faixas, etiquetas): laranja escuro `#C75300` → `#A33F00` (token `--laranja-caixa`; branco sobre `#C75300` = 4,5:1). O laranja claro (`#FF8900`, `#FFA53A`) fica para ondas, círculos de ícone, números soltos sobre fundo branco e detalhes.
- Alternativa para texto menor: texto escuro (`#5C2200` ou `azul-profundo`) sobre laranja bem claro (`#FFF1E3`).

## 3. Tipografia [aprovado]

| Família | Uso | Arquivos |
|---|---|---|
| **League Spartan** | Títulos, números de destaque, rótulos fortes | `marca/fontes/league-spartan/` (variável 100–900, OFL) |
| **Nunito** | Subtítulos, texto corrido, legendas, texto de card | `marca/fontes/nunito/` (variável 200–1000, com itálico, OFL) |

- A capa do modelo usa League Spartan em **CAIXA ALTA**, peso ~700, cor `azul-titulo` `#0295DE`.
- Os títulos de miolo do modelo ficam em caixa normal ("Título"), em League Spartan Bold.
- Números grandes: League Spartan 700–800; a variante fina e elegante (Conexão) usa peso 300.
- Os `@font-face` e a escala de tamanhos estão em `marca/tokens.css`.

Hierarquia (quadro 1920×1080):

| Papel | Tamanho | Família / peso | Cor |
|---|---|---|---|
| Título de capa | 120 px | League Spartan 700, caixa alta | `azul-titulo` |
| Título do slide | 72–80 px | League Spartan 700 | gradiente `--grad-titulo` (`#0295DE` → `#0C6BAA` → `#134F88`), da esquerda para a direita, no título inteiro |
| Subtítulo / fonte | 36 px | Nunito 400 | `cinza-texto` |
| Título de card | 30 px | League Spartan 600 | branco |
| Texto de card | 20–22 px | Nunito 400 | branco 85% |
| Número herói | 120–200 px | League Spartan 800 | cor do bloco |
| **Mínimo absoluto** | 20 px | Nunito | qualquer |

## 4. Elementos gráficos

- **Hexágono duplo:** um hexágono grande e um pequeno encaixados no canto superior esquerdo dos cards. É a assinatura do modelo.
- **Cards arredondados** (raio ~16 px), sólidos em azul ou laranja, com texto branco; ou translúcidos (vidro azul-gelo) sobre ícone circular.
- **Ondas:** duas molduras possíveis.
  - *Onda rodapé:* faixa verde → azul → laranja na base, com um contorno azul fino arredondado delimitando a área de conteúdo.
  - *Ondas de canto:* ondas azul/laranja nos cantos superior direito e inferior esquerdo.
- **Ícones** em círculo sólido azul (ou laranja), com o ícone em branco, ligados por conectores em ângulo (fluxo).
- **Linha do tempo e entregas em onda [aprovado 30/11/2026]:** fita curva laranja → azul (a mesma família das ondas da moldura), com os marcos em círculos sobre ela e os rótulos alternando acima e abaixo. Substitui a linha pontilhada reta. Componente `.onda-trilha` do motor.
- **Mapa de MG** como silhueta ou mapa temático de regiões. É recorrente.
- **Selo "Minas bate recorde!"**: medalha dourada com fita, para recordes.
- **Prints de sistema ou painel vão numa janela de navegador** (`.janela`) [preferência do Paulo, 30/11/2026]. O mockup de monitor (`.monitor`) fica como alternativa. Polaroids para fotos.
- **Faixa de logos** no rodapé: "Tornar real o SUS ideal" · SES ∞ · logo do evento.
- **Fundos das molduras são imagens fixas** (`motor/molduras/fundo-*.webp`), recortadas dos PNGs do modelo do Canva: sempre no tamanho nativo 1920×1080 e centralizadas, **nunca esticadas** [Paulo, 02/12/2026]. No 5:3 perdem 60 px de cada lado. Os logos ficam fora da imagem (HTML).
- **Capa de projeto** [Canva "Capas slides", 02/12/2026]: gradiente laranja (objetivo SES) ou azul (objetivo SUS) com a onda no topo, só o nome do projeto em branco embaixo à esquerda e os logos brancos à direita (`.slide.capa-proj`, `.azul`). Sem área nem apresentador. Nome com a grafia do Canva.

### Alinhamento e texto nas caixas [aprovado pelo Paulo em 02/12/2026]

- **Alinhe à esquerda.** Nada de texto justificado em caixa estreita (abre buracos entre as palavras) nem centralizado em bloco longo. Centralizado só em frase curta de destaque, rótulo de uma linha e tabela de números.
- **Texto centralizado verticalmente** dentro das caixas. Nos cards com hexágono, o título fica no topo e o texto centraliza no espaço que sobra.

### Números [aprovado pelo Paulo em 02/12/2026]

- Dinheiro: **"R$ 49 milhões"**, com espaço depois do R$ e por extenso (milhão/milhões, bilhão/bilhões), nunca "mi" ou "bi". Os espaços são não separáveis: o valor nunca quebra de linha. Se não couber no card, o motor reduz a fonte.
- Tonelada: **"ton"** ("151 ton"), não "t".
- Período: **"jan–out/2026"** (meses abreviados, traço meia-risca, barra e ano com 4 dígitos). Comparação de períodos: "jan–out/2025 × jan–out/2026".
- Dois números comparados têm a **mesma quantidade de casas decimais** ("40,00 → 30,08"; "78,8% → 100,0%").

## 5. Logos

Arquivos em `marca/logos/` (ver o LEIA-ME de lá): SES ∞ 2023–2026 e Encontro Gerencial de Resultados 2026. Faltam "Tornar real o SUS ideal" e Governo de Minas.

Vistos nas referências: SES ∞ (com "2023–2026"), "Tornar real o SUS ideal", Governo de Minas ("Aqui o trem prospera"), SUS, logos de evento ("Encontro Gerencial de resultados", "Conexão Minas-Saúde 2026") e sub-marcas de programa ("SES ∞ OPERA MAIS", "SES ∞ SAMU").

Regras a definir: área de proteção, versões sobre fundo claro e escuro, ordem da faixa de logos.

## 6. Ícones [aprovado]

**Lucide** (licença ISC), em `marca/icones/lucide/`, com cerca de 2.400 SVGs. Para achar um ícone por palavra-chave, use `marca/icones/lucide-tags.json`.

- Os ícones do Lucide são de **traço**. Para chegar perto do estilo sólido do modelo, ponha o ícone **branco dentro de um círculo ou hexágono sólido** `azul-ses` (ou laranja), com traço de 2–2,5 px.
- Ícone solto sobre fundo branco: traço `azul-ses`.
- Não misture ícones de traço com ilustrações 3D no mesmo slide.
- As pranchas de ícones do Canva no modelo são só referência de estilo; não reutilize esses arquivos.

## 7. Imagem e vídeo

- Fotos reais de equipes, pacientes e obras, em recorte circular (Coletiva) ou em janela arredondada.
- Vídeo dentro de card arredondado com legenda embutida (Conexão). Também pode haver um slide inteiro de vídeo ("Imagine um SUS ideal").
- Personagens: Zé Gotinha (vacinação). **[confirmar uso de mascotes]**

## 8. Animação (por tema)

| Tema | Nível | Comportamento |
|---|---|---|
| Institucional | Sutil | Fade e deslize curto, números contando até o valor, elementos em sequência. |
| Evento (`data-tema="evento"`) | Marcado | Entradas que sobem mais e desfocam, trilha em onda que se desenha, nós que aparecem em sequência. Em teste no Encontro Gerencial 2026. |

### Diretriz: todo número se mexe (aprovada pelo Paulo em 01/12/2026, na SUBVS)

Vale para qualquer deck, em qualquer tema. Slide parado com número parado é exceção.

- **Números contam até o valor** ao entrar no slide: `data-contar` em todo `.num`, `.grande` e número de destaque. Não contam: faixas ("3 a 7 dias"), datas e anos, e frases como "0 de 19".
- **Barras crescem:** barra de meta (`.barra-meta`) enche até o valor e o marcador da meta aparece depois; gráfico de barras (`.barras`) sobe uma barra por vez, com o valor surgindo em cima.
- **Elementos entram em sequência** (`data-anim` em cada card, linha e bloco), nunca o slide inteiro de uma vez.
- **Divisórias têm vida:** o número-fantasma sobe e o ícone pulsa de leve (`.frente`, `.circulo-ic`).
- **Dá para ir além:** rodízio de painéis (`.rodizio`) em slide denso, trilha em onda que se desenha. Use quando o conteúdo pedir.
- No modo edição, em `?estatico` e com `prefers-reduced-motion`, tudo aparece pronto.

**[demais regras a definir junto com os temas visuais]**

## 9. Temas visuais (em formação)

| Tema provisório | Origem | Clima |
|---|---|---|
| `encontro-gerencial` | modelo SUBR 2026 | Institucional, azul e laranja, hexágonos, ondas. |
| `balanco-coletiva` | Coletiva 2025 | Imprensa e balanço, caixa alta, números gigantes, cor por pauta, moldura em gradiente. |
| `evento-conexao` | Conexão 2026 | Evento, fundo branco, gradiente SES, número fino e elegante, muito vídeo. |
| `tecnico-proposta` | CEAF Endovenosos | Proposta técnica, blocos de cor chapada, fluxos, tabelas comparativas. |
