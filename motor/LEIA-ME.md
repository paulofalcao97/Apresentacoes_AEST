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

O padrão é um arquivo único em `dist/<nome>.html`. Vira pasta + `.zip` se houver vídeo, se passar de 25 MB, ou com `--pasta`.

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
- `data-contar` num `.num`: conta até o valor (formato pt-BR, aceita prefixo e sufixo: `+R$ 1,57 bi`).
- `<span class="ic" data-icone="nome-lucide"></span>`: ícone do Lucide (busque em `marca/icones/lucide-tags.json`).

## Catálogo de componentes

| Classe | Uso | Exemplo no deck de teste |
|---|---|---|
| `.m-canto` / `.m-canto.azul` | Moldura B (ondas de canto) | slides 1, 3, 5 |
| `.m-rodape` | Moldura A (onda no rodapé + contorno) | slides 2, 4, 6 |
| `.capa` | Capa e encerramento | 1, 12 |
| `.divisoria` | Divisória de seção com número-fantasma | 3, 8 |
| `.titulo` (`h2` + `.sub`) | Título do slide em duas cores (`.b` = parte escura) | quase todos |
| `.cards-3` / `.cards-2` + `.card` | Cards com hexágono duplo (`.laranja` opcional, `.hex-ic` = ícone no hexágono) | 2, 6 |
| `.passos` + `.passo` (`.parada`) | Linha do tempo ascendente com trilha pontilhada | 4 |
| `.grade.c3` / `.grade.c2.compacta` + `.item` | Itens com ícone em círculo | 5, 9 |
| `.numeros` + `.num-card` (`.azul`) | Números de destaque | 7 |
| `.teclas` + `kbd` | Atalhos de teclado | 10 |
| `.status` + `.st` (`.pendente`, `.andamento`) | Situação com chips | 11 |
| `.faixa` | Mensagem de destaque em pílula laranja | 9 |
| `.logos` + `.logo-slot` | Faixa de logos (espaço reservado até chegarem os oficiais) | todos |

## Pendências conhecidas

- Logos: hoje aparecem como espaço reservado tracejado.
- Ainda faltam componentes de gráfico, mapa, foto e vídeo; eles entram quando o primeiro deck real precisar.
- Só existe o tema `institucional` (animação sutil). O tema de evento, mais cinematográfico, fica para o caso grande.
