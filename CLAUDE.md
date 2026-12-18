# Apresentações AEST: instruções para o Claude

Este repositório produz **apresentações em HTML** da Assessoria Estratégica (AEST) da SES-MG. São decks de slides navegáveis, apresentados ao vivo e que funcionam **sem internet**.

Leia este arquivo inteiro antes de qualquer pedido de apresentação.

## Mapa do repositório

| Pasta | O que tem | Quem mexe |
|---|---|---|
| `marca/` | Manual de marca (`manual.md`), perfis de tom (`tom.md`), logos, fontes e ícones. É a **fonte da verdade** do design. | Claude, com aprovação do Paulo |
| `modelos/` | Modelos de deck: estruturas e molduras **para seguir**. Cada modelo tem `ficha.md`, `previews/` e `originais/`. | Paulo sobe; Claude documenta |
| `referencias/` | Material **para se inspirar**, não para copiar: apresentações antigas (`apresentacoes/`) e inspirações externas (`inspiracoes/`). Cada uma tem `ficha.md` com o que aproveitar e o que evitar. | Paulo sobe; Claude analisa |
| `dados-base/` | Dados estáveis e reutilizáveis, como as malhas das regiões de saúde de MG. | Paulo |
| `programas/` | Uma pasta por programa (Opera Mais, SAMU, Valora Minas…) com `ficha.md`: contexto, nomes oficiais, mensagens-chave e números já usados (com data e fonte). Começa vazia e cresce. | Claude, a cada deck |
| `motor/` | Código compartilhado dos decks: navegação, escala de tela, modo edição e script de empacotamento. | Claude |
| `decks/` | Uma pasta por apresentação: `AAAA-MM-DD-tema/`. | Claude |

**Modelo ≠ referência.** O modelo é a régua: segue-se a moldura, a hierarquia e os componentes. A referência é repertório: extrai-se ideia, tom e solução visual, sem replicar slide.

## Fluxo de um pedido

1. **Checklist do pedido.** O pedido chega em conversa livre. Confira se tem tudo e pergunte o que faltar, numa única rodada:
   - objetivo da apresentação (o que o público deve sair sabendo ou decidindo);
   - público, que define o perfil de tom em `marca/tom.md`;
   - modelo a usar (pasta em `modelos/`);
   - dados (planilha, texto, Word/PDF, prints);
   - duração ou número aproximado de slides;
   - proporção da tela (padrão 16:9; eventos podem ter outra);
   - mídias disponíveis (fotos, vídeos, logos de parceiros);
   - data e local (vão para capa e encerramento).
2. **Rodada de dados (obrigatória).** Antes de montar, liste lacunas, números divergentes entre fontes, unidades ambíguas, períodos de referência e arredondamentos. Pergunte e **espere a resposta**. Nunca invente nem "complete" número.
3. **Roteiro.** Proponha a sequência de slides (título e mensagem de cada um) e espere o ok.
4. **Montagem.** Crie `decks/AAAA-MM-DD-tema/` com `index.html`, `assets/` e `dados/`. Use os componentes do `motor/` (catálogo em `motor/LEIA-ME.md`) e os tokens de `marca/`. Componente novo entra no `motor/deck.css`, não no deck.
5. **Verificação visual.** Rode `node motor/construir.mjs decks/<deck>`, renderize cada slide com Chrome headless (`?estatico#N`) e confira transbordamento, contraste, alinhamento e números contra a fonte.
6. **Empacotamento.** Gere `dist/`. **Regra: todo deck sai como UM HTML autocontido** (vídeo e som leves também embutidos); é o que vale em ~99% dos casos. Pasta + `.zip` é exceção, só para evento com mídia pesada, e precisa ser pedida (`--pasta` ou `<meta name="aest-entrega" content="pasta">` no deck). Nunca monte deck novo já esperando pasta; se a mídia deixar o HTML grande, comprima antes e pergunte ao Paulo. Ao entregar, diga ao Paulo **qual caminho exato levar** (o `.html` ou a pasta de `dist/`); nunca a pasta-fonte do deck nem o repositório.
7. **Aprendizado.** Atualize `programas/<programa>/ficha.md` com o que foi usado (números com data e fonte, mensagens, mídias). Se surgir padrão visual novo e aprovado, proponha incluí-lo em `marca/manual.md`.

## Decks publicados para acompanhamento

Alguns decks têm uma versão online (Artifact no claude.ai) para as pessoas irem acompanhando. O artefato **não se atualiza sozinho**: é uma cópia do momento da publicação.

| Deck | Link |
|---|---|
| `decks/2026-12-10-encontro-gerencial-dia-1` | https://claude.ai/artifact/9HFPEDan92bka9ayazQmDD |
| `decks/2026-12-11-encontro-gerencial-dia-2` | https://claude.ai/artifact/J23GTxAb4oLvFZ2a4jtAK1 |

**Regra:** toda sessão que mexer num deck desta tabela termina assim:
1. `git pull` (outra sessão pode ter mudado o deck);
2. `node motor/construir.mjs decks/<deck>`;
3. republica `decks/<deck>/dist/<deck>/index.html` com a ferramenta Artifact, passando o **link da tabela em `url`** (sem `url`, cria um artefato novo e o link antigo fica parado). Leia o artefato antes de republicar.

**Página acima de 16 MB** (limite do Artifact; o dia 1 já passou): publique uma cópia com as imagens grandes fora do HTML. Rode `node motor/separar-imagens.mjs decks/<deck>/dist/<deck>/index.html <pasta-no-scratchpad>` e publique `<pasta>/index.html` com `root` = essa pasta e `files` = a lista de `img/*` que o script imprime. O `dist/` e o repositório não mudam.

Publicando só o `index.html`, os vídeos que já estão no artefato continuam lá. Só mande vídeo quando ele for novo ou trocado, e então com uma **cópia abaixo de 15 MB** (limite por arquivo; a publicação inteira tem limite de 64 MB). Gere a cópia com ffmpeg numa pasta temporária, fora do Git, em 720p, H.264 com taxa calculada pela duração (ex.: `-b:v` ≈ 14×8192/segundos − 96 kbps, duas passagens, `-movflags +faststart`). Os originais do repositório continuam sendo os do LED.

**Limite total do artefato: 256 MiB** somando todos os arquivos guardados (o dia 1 já está perto). Arquivos de versões antigas continuam guardados: ao republicar, passe em `remove` as `img/*` que a página nova não usa mais (compare `list_files` com a lista do `separar-imagens`). Vídeo novo para o artefato pode ir numa cópia mais leve (~5 MB), já que é só para acompanhamento. No dia 1, as quatro vinhetas, os vídeos da RELSP e o de Betim já estão no artefato em cópias de ~5 MB; se faltar espaço de novo, os próximos candidatos são os vídeos de ~14 MB (SUBR, SUBRAS, pelas estradas, regionaliza).

O botão "Salvar" do modo edição não funciona no artefato (a página publicada não pode baixar arquivo); isso é esperado.

## Regras técnicas dos decks

- **Offline total.** Nada de CDN, Google Fonts ou link externo. Fontes, imagens, vídeos e scripts ficam locais. Dados ficam embutidos em JS ou JSON inline, porque `fetch` não funciona em `file://`.
- **Alvo:** Chrome e Edge atualizados. Pode usar CSS e JS modernos.
- **Proporção configurável.** O slide é desenhado num quadro fixo (ex.: 1920×1080) e escalado para a tela, com faixas quando a proporção da tela for diferente.
- **Navegação:** setas, PageUp/PageDown (passador de slides), espaço, clique, Home/End e F para tela cheia.
- **Modo edição:** a tecla E liga e desliga a edição de texto no navegador; "Salvar" baixa o HTML atualizado.
- **PDF** só quando pedido: o CSS de impressão gera um slide por página.
- **Animação** segue o tema (ver manual §8). **Diretriz fixa: números contam, barras crescem e elementos entram em sequência** em todo deck. Respeite `prefers-reduced-motion`.
- **Mídia no Git:** comprima na entrada (vídeo H.264 em resolução adequada, foto WebP/JPEG otimizada). Avise antes de qualquer arquivo perto de 100 MB, que é o limite do GitHub.

## Regras de conteúdo

- Imagens: use as que o Paulo mandar. Na falta, use **bancos de imagem livres** (Unsplash, Pexels…), baixe para `assets/` e registre a origem em `dados/creditos.md`. **Nunca** use imagem de IA que possa passar por foto real de entrega ou de pessoa.
- Ícones: use o **Lucide** de `marca/icones/` (ver manual §6). Não reutilize ícones extraídos de exportações do Canva (licença).
- Fontes: **League Spartan** (títulos) + **Nunito** (texto), locais em `marca/fontes/`. Tokens em `marca/tokens.css`.
- Mapas de MG: use as malhas de `dados-base/regioes-saude/`. A tabela oficial município → micro → macro (SES-MG/SUBR, versão 2026) está em `oficial/`; o mapa das macros sai unindo os municípios do proxy IBGE (`gerar-macros-svg.mjs` → `oficial/mg-macros.svg`). MG tem **16 macrorregiões de saúde**; o número de microrregiões vem do arquivo oficial, nunca de memória.
- **Sem sombra projetada** em volta de cards e colunas (em cima, embaixo ou dos lados): o Paulo não gosta. Ver manual §4.
- Números: escreva no padrão brasileiro (1.234,5), com unidade explícita e período de referência.
