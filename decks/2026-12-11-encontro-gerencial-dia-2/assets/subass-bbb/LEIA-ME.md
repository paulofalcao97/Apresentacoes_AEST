# BBB do Acesso (SUBASS)

Apresentação feita pela própria SUBASS em HTML (arquivo único, imagens e sons embutidos em base64), recebida em 02/12/2026.
Entra no deck do dia 2 como slide `.slide.embutido` (iframe). Mudanças feitas em relação ao original, todas pequenas:

1. **LED 5:3:** o palco continua 1920×1080, como eles fizeram (a tentativa de estreitar para 1800 cortava partes); a escala deles
   encaixa no LED com faixas finas em cima e embaixo, no azul do fundo (`html,body{background:#06172e}`).
2. **Ponte com o deck:** no último slide, avançar manda `{aest:'proximo'}` ao deck; no primeiro, voltar manda `{aest:'anterior'}`;
   o deck manda `{aest:'inicio'}` ao entrar no slide, o que equivale ao primeiro toque na tela de espera deles.

**Sem tela cheia própria (08/12/2026):** a tela cheia automática e o atalho F deles foram removidos, porque ampliavam a apresentação para fora do quadro do painel 15:3. A tela cheia é só a do deck (F fora deste slide).

Os controles deles continuam valendo dentro do slide: M tira o som, B ou "." deixa a tela preta, e na Prova do Líder escolhe-se a vencedora clicando no card.
3. **Navegação pelo passador (02/12/2026):** na disputa da Prova do Líder, avançar sem ter clicado numa vencedora segue para o próximo slide
   (a revelação continua disponível pelo clique no card); no Big Fone, avançar pula a espera da locução.
   Dentro dela valem os atalhos do deck: **número + Enter** pula para um slide do deck, **Esc** (ou End) sai para o slide seguinte do deck,
   e mexer o mouse mostra os controles do deck.
4. **Revisão de conteúdo (03/12/2026):** a linha do tempo "As Edições" lista as entregas de cada ano; o resultado completo de cada
   entrega virou 2 ou 3 tópicos curtos; o objetivo estratégico ficou só com o código e um nome curto; o SAMU passou a "853 municípios
   (antes, 579)"; títulos das entregas e o rótulo "Objetivo Estratégico" em caixa de título.
