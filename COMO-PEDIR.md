# Como pedir uma apresentação ao Claude

Abra o Claude Code nesta pasta e peça em linguagem natural. O Claude confere o que falta e pergunta antes de montar.

## O que mandar (quanto mais, menos perguntas)

1. **Objetivo:** o que o público deve sair sabendo ou decidindo.
2. **Público:** governador e secretários, equipe técnica, municípios, imprensa, evento…
3. **Modelo:** qual pasta de `modelos/` usar (ex.: `encontro-gerencial-2026`).
4. **Dados:** anexe a planilha, o Word, o PDF ou os prints, ou cole os números no chat.
5. **Tamanho:** duração da fala ou número aproximado de slides.
6. **Tela:** proporção, se não for 16:9 (telão de evento, por exemplo).
7. **Mídias:** fotos, vídeos e logos de parceiros que devem entrar.
8. **Data e local** da apresentação.

## Exemplo

> Quero uma apresentação do Opera Mais para o Encontro Gerencial de 12/12, para os superintendentes regionais.
> Objetivo: mostrar o resultado de 2026 e pedir foco nas regiões com fila parada.
> Modelo: encontro-gerencial-2026. Uns 10 slides, 15 minutos.
> Dados na planilha anexa (aba "Consolidado"). Fotos na pasta X.

## O que acontece depois

1. O Claude faz **uma rodada de perguntas** sobre lacunas e divergências nos dados e espera a sua resposta.
2. Propõe o **roteiro** (título e mensagem de cada slide) para você aprovar.
3. Monta o deck e entrega em `decks/<data>-<tema>/dist/`.

## Ajustes rápidos sem gastar Claude

Abra o HTML, aperte **E** para entrar no modo edição, clique no texto e altere. Depois clique em **Salvar**: o navegador baixa o arquivo atualizado.

## Atalhos durante a apresentação

| Tecla | Ação |
|---|---|
| → / PageDown / Espaço | Próximo slide |
| ← / PageUp | Slide anterior |
| Home / End | Primeiro / último slide |
| F | Tela cheia |
| E | Liga/desliga modo edição |
