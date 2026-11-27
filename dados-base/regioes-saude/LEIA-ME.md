# Regiões de saúde de MG

## Situação: só proxy (aguardando arquivo oficial)

`proxy-ibge/` guarda dados públicos do IBGE, baixados em 27/11/2026:
- `mg-municipios.geojson`: malha dos 853 municípios (qualidade intermediária). A propriedade `codarea` é o código IBGE de 7 dígitos.
- `mg-contorno.geojson`: contorno do estado, para a silhueta de MG.
- `mg-municipios.json`: lista `{ibge7, ibge6, nome}`. Sistemas do SUS costumam usar o código de 6 dígitos.

**Limitação:** o IBGE não tem as regiões de saúde. As micro e mesorregiões do IBGE **não** são as do PDR, então não devem ser usadas como substituto.

## Quando o arquivo oficial chegar

Ele entra em `oficial/`, com fonte, data e deliberação CIB registradas aqui. Basta uma tabela município (código IBGE) → microrregião → macrorregião de saúde. As malhas de micro e macro são geradas unindo os polígonos dos municípios. MG tem 16 macrorregiões; o número de micros vem do arquivo.
