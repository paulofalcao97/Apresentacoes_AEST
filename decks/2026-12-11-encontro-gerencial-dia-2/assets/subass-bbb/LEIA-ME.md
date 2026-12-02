# BBB do Acesso (SUBASS)

Apresentação feita pela própria SUBASS em HTML (arquivo único, imagens e sons embutidos em base64), recebida em 02/12/2026.
Entra no deck do dia 2 como slide `.slide.embutido` (iframe). Mudanças feitas em relação ao original, todas pequenas:

1. **LED 5:3:** palco de 1920 para 1800 px de largura (`#stage`, `fit()`), abertura "Câmeras ligadas" centralizada (`left:-60px`),
   e, no fim do primeiro `<style>`, a caixa de logos, os cards da disputa e a faixa do painel recuados para caber.
2. **Ponte com o deck:** no último slide, avançar manda `{aest:'proximo'}` ao deck; no primeiro, voltar manda `{aest:'anterior'}`;
   o deck manda `{aest:'inicio'}` ao entrar no slide, o que equivale ao primeiro toque na tela de espera deles.

Os controles deles continuam valendo dentro do slide: M tira o som, B ou "." deixa a tela preta, e na Prova do Líder escolhe-se a vencedora clicando no card.
3. **Navegação pelo passador (02/12/2026):** na disputa da Prova do Líder, avançar sem ter clicado numa vencedora segue para o próximo slide
   (a revelação continua disponível pelo clique no card); no Big Fone, avançar pula a espera da locução.
   Dentro dela valem os atalhos do deck: **número + Enter** pula para um slide do deck, **Esc** (ou End) sai para o slide seguinte do deck,
   e mexer o mouse mostra os controles do deck.
