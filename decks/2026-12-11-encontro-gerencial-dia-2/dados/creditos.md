
## Fotos e vídeos vindos dos Canvas das áreas (01/12/2026)

Fotos e vídeos dos slides da SUBR e da SUBVS foram extraídos dos próprios Canvas enviados pelas áreas ("SUBR | Encontro Gerencial 2026" e "SUBVS | Encontro Gerencial 2026"), por exportação PPTX/MP4, e comprimidos.

## Regulação 4.0 e Hora do Sorteio (03/12/2026)

- `assets/regulacao/`: fotos, mapa da CORE e gráfico da capa recortados da exportação PNG do Canva "Regulação 4.0" (DAHcn-hH9Rw), enviado pela área. Os dois vídeos da página 13 (depoimento de Ricardo Viana e card da Itatiaia) estão só como imagem parada até chegarem os arquivos.
- `assets/fundos/`: artes das páginas 1 a 4 do Canva "Fundos evento" (DAHcne1Q6qw), feitas para o evento (Começaremos em breve, logo, Hora do Sorteio azul e dourada).

## Farmácia Aqui Pertim no desenho do Canva (04/12/2026)

- `assets/subass/farmacia-pulmao.jpg`, `farmacia-familia.jpg`, `farmacia-hemacias.jpg` (pág. 28), `farmacia-digital-logo.jpg`, `farmacia-digital-icone.jpg` e `farmacia-cereja.jpg` (pág. 30): recortados da exportação PNG do Canva "SUBASS | Encontro Gerencial 2026" (DAHbS8yyJEo), enviado pela área.
- `assets/subass/farmacia-digital-tela-notebook.jpg` e `farmacia-portal-medico-notebook.jpg`: as mesmas imagens de `farmacia-digital-tela.jpg` e `farmacia-portal-medico.jpg`, sem a margem branca.
- Ícones dos cartões: Lucide (`marca/icones/`), não os do Canva.

## Vídeos da Regulação 4.0 (04/12/2026)

`assets/videos/regulacao-manchete-core.mp4` (card da Itatiaia, 21/05/2026) e `regulacao-secretario-nanuque.mp4` (depoimento de Ricardo Viana, secretário municipal de Nanuque): enviados pelo Paulo, reencodados em H.264 (1280×704 e 720×1204, cerca de 0,9 MB cada). Originais em 3880×2136 e 2226×3724.

## Vídeos da SUBGF trocados pelas versões novas (04/12/2026)

- `assets/videos/subgf-01-core.mp4`: "As Bases do Cuidado - CORE MG" (4 min 18 s), enviado pelo Paulo, substitui o CORE anterior (4 min 21 s). Reencodado em H.264 1080p (de 98 MB para 35 MB).
- `assets/videos/subgf-02-hospitais-regionais.mp4`: "SUBGF Hospitais Regionais v.final" (3 min 56 s), enviado pelo Paulo em 11/12/2026, original em HEVC 4K com 416 MB. Mesmas imagens da versão anterior ("Hospitais Regionais ULTIMA VERSAO"), com a trilha remixada: volume médio cerca de 6 dB mais baixo e final do áudio diferente. Reencodado em H.264 1080p (CRF 20, teto de 3 Mbit/s; 83 MB). Capa `.jpg` com o quadro de 3 s.

## SAMU, Teófilo Otoni e músicas (04/12/2026)

- `assets/videos/samu-ana-paula-nonaka.mp4` (1 min 23 s, 854×480, original sem recompressão): entra logo depois do espaço das medalhas da SUBASS.
- `assets/videos/subgf-teofilo-otoni-imagens.mp4` (1 min 07 s): imagens de corte do Hospital Regional de Teófilo Otoni, entre o vídeo dos Hospitais Regionais e o da Rota do Medicamento. O arquivo original pedia "usar somente imagens, sem áudio": a trilha de som foi removida do arquivo e o slide está `muted`.
- `assets/musica-sorteio/`: Christmas Tree Farm e Jingle Bell Rock nos sorteios; All I Want for Christmas Is You no sorteio final dourado. Gravações comerciais, enviadas pelo Paulo.

## Atualização de 04/12/2026 (fim do dia)

- `assets/fundos/medalhas.jpg` e `com-a-palavra-os-mineiros.jpg`: págs. 3 e 4 do Canva "Fundos evento" (DAHcne1Q6qw), recortadas para 5:3.
- `assets/sus-escolha/sistema.jpg`: print do sistema SUS Escolha recortado da pág. 17 do Canva "SUBASS | Encontro Gerencial 2026" (DAHbS8yyJEo).

## Telas de transição em alta (07/12/2026)

- `assets/fundos/comecaremos-em-breve.jpg`, `voltaremos-em-breve.jpg`, `medalhas.jpg` e `com-a-palavra-os-mineiros.jpg` passaram a ter 3600×2160 (2× o quadro) e saem de `dados/fundos/telas.mjs` (no dia 1). Medalhas e mineiros foram redesenhados em vetor (`vinhetas.html`) a partir das págs. 3 e 4 do Canva "Fundos evento" (DAHcne1Q6qw), que lá eram uma imagem só de 1920×1080. Os logos das telas "em breve" vêm da pág. 1 desse Canva exportada em PDF (`logos-evento.svg`).

## SUBASS no desenho da gerente (07/12/2026)

- `assets/subass/farmacia-mao-celular.webp`: mão segurando o celular com a Farmácia Digital, recortada da pág. 44 do Canva da gerente "SUBASS | Encontro Gerencial 2026" (DAHbS8yyJEo), fundo removido. Usada nos slides da Farmácia Digital (tela no notebook e números).
- `assets/videos/subgf-teofilo-otoni-imagens.mp4` continua sem áudio: o arquivo recebido pedia "usar somente imagens" e a trilha foi removida na entrada; para ter som, é preciso o arquivo original de novo.
- `assets/regulacao/core-sala-1.jpg` e `core-sala-2.jpg`: fotos da sala da CORE MG recortadas da pág. 10 do mesmo Canva (exportada em 3840×2160), sem as molduras de navegador que vinham na imagem antiga (`sala-core.jpg`, que deixou de ser usada).
- `assets/sus-escolha/sistema-notebook.jpg`: tela do SUS Escolha (pág. 17 do mesmo Canva, exportada em 3840×2160) montada no notebook da Farmácia Digital (`assets/subass/farmacia-digital-tela-notebook.jpg`). A imagem de origem da tela já é de baixa resolução no Canva; para ficar nítida de verdade, é preciso um print novo do sistema.
- `assets/fundos/tela-azul.jpg` e `tela-laranja.jpg`: fundo de ondas do evento, derivado de `logo-evento.jpg` (logo e logos do rodapé apagados); a versão laranja é uma recoloração. Usados nas telas da Pesquisa de Satisfação.

## Logo SES que vira esfera (08/12/2026)

- `assets/videos/logo-ses-esfera.mp4` (10 s, 1280×720, com som): vídeo "nova logo SES" enviado pelo Paulo. O fundo cinza do estúdio foi clareado para o branco do painel (cada quadro dividido pelo fundo vazio estimado, com o cinza residual fora da esfera levado ao branco); a trilha é a original.
- `assets/videos/logo-ses-esfera-inicio.png`: `marca/logos/ses-2023-2026-grande.png` recortada rente ao desenho, para casar com o primeiro quadro do vídeo.
- `assets/videos/logo-ses-esfera-loop.mp4` (2 s, sem som): quadros finais do vídeo acima (a partir de 7,92 s), com o fim fundido no começo, para os brilhos seguirem em loop em volta da esfera.
- `assets/videos/sergio-arouca.mp4` (e o pôster `.jpg`): vídeo do Sérgio Arouca, enviado pelo Paulo em 09/12/2026 ("1 - ENCONTRO GERENCIAL DE RESULTADOS 2026"), recomprimido em H.264 1080p (48,6 MB, sem a faixa de legenda).
