# Regiões de saúde de MG

## Situação: tabela oficial + malha do IBGE

`proxy-ibge/` guarda dados públicos do IBGE, baixados em 27/11/2026:
- `mg-municipios.geojson`: malha dos 853 municípios (qualidade intermediária). A propriedade `codarea` é o código IBGE de 7 dígitos.
- `mg-contorno.geojson`: contorno do estado, para a silhueta de MG.
- `mg-municipios.json`: lista `{ibge7, ibge6, nome}`. Sistemas do SUS costumam usar o código de 6 dígitos.

**Limitação do IBGE:** ele não tem as regiões de saúde, e as micro e mesorregiões do IBGE **não** são as do PDR. As regiões vêm sempre de `oficial/`.

## Oficial (`oficial/`)

- `Planilha-de-Regionalizacao_Versao-2026.xlsx`: planilha original da SES-MG (Subsecretaria de Regionalização, Coordenação de Estudos Assistenciais e Regionalização), versão 2026, recebida em 03/12/2026. Traz município, população (Censo IBGE), Unidade Regional de Saúde, micro e macrorregião.
- `municipios-micro-macro-2026.csv`: a mesma tabela em CSV (`ibge7, ibge6, municipio, populacao, urs, cod_micro, micro, cod_macro, macro`). 853 municípios, **89 microrregiões** e **16 macrorregiões**.
- `mg-macros.svg`: mapa das 16 macros (uma `<path data-macro="slug">` cada, ~29 KB), gerado por `node dados-base/regioes-saude/gerar-macros-svg.mjs` unindo os municípios do proxy IBGE. Para o mapa de micros, o mesmo script serve trocando a coluna.

## Como foi montado

As malhas de micro e macro são geradas unindo os polígonos dos municípios do IBGE pela tabela oficial. A planilha não cita a deliberação CIB de origem; se ela chegar, registre aqui. Quando sair nova versão da planilha, troque os arquivos de `oficial/` e rode o script de novo.
