# Números do deck (fonte e consulta)

Fonte: Sistema de Governança, Supabase de produção (projeto "Sistema - Gov-SES-Proj"), consulta de 21/12/2026. Período: 24/04/2026 (primeira atualização) a 18/12/2026 (última).

Recorte: só projetos estratégicos ativos (`projetos.excluido_em is null`).

| Slide | Número | Consulta |
|---|---|---|
| 9 e 14 | 931 atualizações | `atualizacoes` ligadas a `marcos` de projetos ativos |
| 9 | 537 para os subsecretários | idem, `esc_sub = true` |
| 9 | 123 para o Gabinete | idem, `esc_gab = true` |
| 14 | 11 projetos | `projetos` ativos |
| 14 | 106 marcos / 66 concluídos | `marcos` de projetos ativos, `situacao_revisao <> 'excluido'`; concluídos = `status = 'concluido'` |
| 14 | 125 encaminhamentos / 86 concluídos | `encaminhamentos` ligados a essas atualizações; `concluido = true` |
| 14 (nota) | 29 processos / 265 produtos | `processos` ativos e seus `produtos` |
| 13 | 11 dossiês | `projeto_dossies` |
| 13 | 10 e 8 pessoas | informado pelo Paulo (pitch do Inova, 25/11/2026) |
