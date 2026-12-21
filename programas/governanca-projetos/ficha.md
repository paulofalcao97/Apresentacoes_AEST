# Governança dos projetos estratégicos (AEST · Núcleo de Projetos)

**O que é:** o fluxo semanal, mensal e anual com que a AEST leva a informação das entregas estratégicas da área técnica até o Gabinete e devolve a decisão ao gerente como diretriz. Desde 24/04/2026 roda dentro do **Sistema de Governança** (sistema próprio, feito dentro de casa; repositório `Gestao-de-Projetos---SES-MG`).
**Usado em:** benchmarking com a SEPLAG, deck `decks/2026-12-21-governanca-projetos-seplag/` (apresentado no PC; demonstração do sistema ao vivo no lugar de prints). Antes: pitch do Prêmio Inova Minas 2026 (fora deste repositório, ensaio de 25/11/2026).
**Referência de método:** Manual de Gestão de Projetos da SES-MG (AEST), em `Gestao-de-Projetos---SES-MG/context/`.

## Revisão de 21/12/2026 (o que o Paulo e a equipe pediram)

- Títulos sem frase: o título é a seção (**Atores**, **Rotinas**, **Ferramentas**, **Objetivo**, **Números**) e o subtítulo diz o recorte (Semana, Mês, Ano, Antes, Agora). Nada de "frases filosóficas" no estilo do pitch do Inova.
- Depois do objetivo, um slide com as três dimensões e uma divisória para cada uma.
- Núcleo de Projetos aparece como faixa transversal a todos os atores, não como quarta caixa.
- Rotinas: visão geral primeiro, depois semana → quatro semanas e Reunião de Entregas → formatos da reunião → ano.
- Sem linha de "Fonte:" no rodapé dos slides (o período vai no subtítulo dos números).
- O slide 2 reaproveita o calendário do pitch do Inova, com um evento por clique.

## Mensagens-chave

- Objetivo do fluxo: **quem decide recebe a informação certa na hora certa; quem executa recebe de volta uma diretriz clara.**
- "Importante ter o apoio do Gabinete para funcionar!" (frase do Paulo para o patrocínio da alta gestão).
- Antes: três semanas para a informação ir da diretoria ao Gabinete. Com o fluxo: uma semana.
- O que resolve é o fluxo, não a ferramenta: quem precisa de qual informação, em que momento e qual decisão precisa voltar.
- Parceiro da área na entrega: mais que cobrar, ajudar a entregar (sem slide desde a revisão de 21/12; o Paulo fala ao vivo).

## Rotinas (confirmadas pelo Paulo em 21/12/2026)

| Ritmo | O quê |
|---|---|
| Seg · Ter | Reuniões de monitoramento com os gerentes |
| Qua | Checkpoint Semanal e Prévia dos portfólios |
| Qui · Sex | Portfólios com os subsecretários e Despacho com o Gabinete |
| Mês | Reunião de Entregas, alternando: **ampliada** (até o nível de diretor, com gerentes de projeto) e **reduzida** (subsecretários e gerentes de projeto, com o Gabinete) |
| Ano | Revisão e lançamento da carteira (início), balanço de meio de ano e balanço de fim de ano |

Atores, do gerente ao Secretário: gerente de projeto → subsecretário (patrocinador) → Gabinete e Secretário; o Núcleo de Projetos fica ao lado de todos. Diretor e superintendente **não** entram na escada de atores (decisão do Paulo).

## Ferramentas de antes (pitch do Inova)

Planner de projetos estratégicos, `Marcos.xlsx` alimentando um Painel BI, um Canva de portfólio por subsecretaria (SUBRAS, SUBVS, SUBR, SUBGF, SUBASS), Canva da pauta do Gabinete, ficha de abertura em `.docx` e repositório.

## Números já usados

| Número | Recorte | Fonte e data |
|---|---|---|
| 11 projetos estratégicos | ativos | Sistema de Governança (Supabase de produção), consulta de 21/12/2026 |
| 106 marcos acompanhados, 66 concluídos | marcos de projetos ativos, sem os excluídos na repactuação | idem |
| 931 atualizações registradas | atualizações de marcos, 24/04 a 18/12/2026 | idem |
| 537 levadas aos portfólios dos subsecretários; 123 ao despacho com o Gabinete | mesmas atualizações, com `esc_sub` / `esc_gab` | idem |
| 125 encaminhamentos, 86 concluídos | encaminhamentos ligados a atualizações de projetos | idem |
| 29 processos, 265 produtos | Núcleo de Processos (citado como nota) | idem |
| 11 projetos com dossiê próprio | `projeto_dossies` | idem |
| 10 pessoas saíram da AEST em 2025; 8 em 2026 (para cargos em outras áreas do governo) | | Paulo, pitch do Inova (25/11/2026) |

**Atenção:** o pitch do Inova usou "mais de mil atualizações, 11 projetos, 31 processos, 375 entregas, mais de 260 concluídas, mais de 150 encaminhamentos", somando projetos e processos e contando 2 processos depois excluídos. Os números acima são só de projetos; não misture os dois recortes.

Primeira carga do sistema: projetos em 20/04/2026, primeira atualização em 24/04/2026.
