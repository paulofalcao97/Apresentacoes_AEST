import datetime as dt, html
D=dt.date
INI=D(2026,12,14); FIM=D(2027,4,17)
TOT=(FIM-INI).days
def p(d): return round((d-INI).days/TOT*100,2)
LOGOS='<div class="logos"><img class="logo-ses" src="../../marca/logos/ses-2023-2026.png" alt="SES-MG"></div>'
S=[]
def sec(cls,body,top=''): S.append(f'  <section class="slide {cls}"{top}>\n{body}\n    {LOGOS}\n  </section>\n')
def tit(h2,sub=None,etq=None,cls='titulo'):
    e=f'<span class="etiqueta-reg"{etq[1]}><span class="ic" data-icone="{etq[2]}"></span>{etq[0]}</span>' if etq else ''
    s=f'<p class="sub" data-anim>{sub}</p>' if sub else ''
    return f'    <div class="{cls}">{e}<h2 data-anim>{h2}</h2>{s}</div>'
def ul(it): return '<ul>'+''.join(f'<li>{i}</li>' for i in it)+'</ul>'

# 1 capa
S.append(f'''  <section class="slide m-canto" data-topico="Abertura">
    <div class="capa">
      <h1 data-anim="esquerda">P.E 2027-2030<br><span class="b">como vamos construir</span></h1>
      <p class="sub" data-anim><strong>17/12/2026</strong></p>
    </div>
    {LOGOS}
  </section>
''')
# agenda
ags=[('1','O caminho','Visão geral do processo, do escopo até abril e das premissas',' ','20 min'),('2','Etapa por etapa','Uma passada rápida em cada etapa e, depois, mergulho no que está em aberto',' forte','75 min'),('3','Calendário e quadro','Datas que travam e o quadro no Sistema de Governança, aberto ao vivo',' ','15 min'),('4','Encaminhamentos','Decisões de hoje, responsáveis e próximos passos',' ','10 min')]
a=''.join(f'<div class="ag{c.strip() and " "+c.strip()}" data-anim><span class="n">{n}</span><h3>{h}</h3><p>{t}</p><span class="tempo">{m}</span></div>' for n,h,t,c,m in ags)
sec('m-rodape limpo',tit('Roteiro da oficina')+f'\n    <div class="agenda-pe">{a}</div>')
# 2 2023
sec('m-rodape limpo',tit('Números do processo de construção <span class="b">do P.E 2023-2026</span>')+'''
    <div class="numeros pe-2023">
      <div class="num-card azul" data-anim><span class="ic" data-icone="users"></span><span class="num" data-contar>+1.000</span><span class="rotulo">colaboradores nas 5 Conversas de conhecimento</span></div>
      <div class="num-card azul" data-anim><span class="ic" data-icone="flask-conical"></span><span class="num" data-contar>+300</span><span class="rotulo">pessoas nas 15 oficinas do Laboratório</span></div>
      <div class="num-card" data-anim><span class="ic" data-icone="sticky-note"></span><span class="num" data-contar>+2.000</span><span class="rotulo">post-its sistematizados pela AEST</span></div>
      <div class="num-card" data-anim><span class="ic" data-icone="search"></span><span class="num" data-contar>25</span><span class="rotulo">problemas levantados, dos quais o Gabinete priorizou 15</span></div>
    </div>
    <p class="fonte-pe" data-anim>Fonte: Book Estratégico, Processo de Construção do P.E 2023-2026 (AEST/SES-MG, 2023)</p>''')
# 3 manter/corrigir
mant=['Participação de toda a SES, do nível central às regionais','Conversas para nivelar o conhecimento antes de priorizar','Uma oficina por problema, com especialistas e regionais','Resumos de cada oficina e devolutiva para quem participou']
corr=['Indicadores sem dado ou sem responsável pela apuração','Objetivos que não consideravam a capacidade da SES, o ambiente e o tempo','Participação das URS e dos municípios','Cidadão no centro do P.E']
sec('m-canto azul limpo',tit('Lições do P.E 2023-2026 <span class="b">para o novo ciclo</span>')+'''
    <div class="cards-2 mm-cards">
      <div class="card" data-anim><span class="ic hex-ic" data-icone="check"></span><div class="card-cab"><h3>Manter</h3></div><div class="card-corpo">'''+ul(mant)+'''</div></div>
      <div class="card laranja" data-anim><span class="ic hex-ic" data-icone="trending-up"></span><div class="card-cab"><h3>Melhorar</h3></div><div class="card-corpo">'''+ul(corr)+'''</div></div>
    </div>''')
# 4 escopo
esc=[('compass','azul','Identidade','Missão, visão e valores'),('target','claro','Objetivos','O que queremos para a SES e para o SUS'),('gauge','laranja','Indicadores','Em dois níveis, resultado e processo, apurados a cada dois meses'),('flag','verde','Metas 2030','Alinhadas ao PES e ao PPAG')]
cols=''.join(f'<div class="{c}" data-anim><span class="n">{k+1}</span><span class="bola"><span class="ic" data-icone="{i}"></span></span><h3>{h}</h3><p>{t}</p></div>' for k,(i,c,h,t) in enumerate(esc))
sec('m-rodape limpo',tit('Escopo: <span class="b">Mapa Estratégico</span>','O que fica pronto até o evento de lançamento')+f'''
    <div class="colunas-ic chapado escopo-cols">{cols}</div>
    <p class="escopo-pe" data-anim><span class="ic" data-icone="calendar"></span><span>Evento de lançamento na <strong>1ª quinzena de abril de 2027</strong> · a carteira de projetos vem depois</span></p>''')
# 5 premissas (as do P.E 2023-2026, Book Estratégico)
itens=[('megaphone','Conhecido por todos','Um planejamento que não fosse só pró-forma'),
('users','Processo participativo','Colaboradores do nível central e regional ao longo do processo'),
('scale','Assistência e gestão','As duas dimensões com igual relevância'),
('network','Interconexões','Planejamento intersetorial, com colaboração entre as equipes'),
('compass','Diretrizes claras','Orientações consistentes, objetivas e acessíveis'),
('waves','Planejamento em ondas','Quatro anos de gestão, revisados a cada ano')]
g=''.join(f'<div class="item" data-anim><div class="bola"><span class="ic" data-icone="{i}"></span></div><div><h3>{a}</h3><p>{b}</p></div></div>' for i,a,b in itens)
sec('m-canto limpo',tit('Premissas definidas pelo Gabinete <span class="b">para o P.E 2023-2026</span>',cls='titulo longo')+f'''
    <div class="grade c3 premissas-pe">{g}</div>
    <div class="faixa faixa-premissas" data-anim><span class="ic" data-icone="handshake"></span>Novas premissas: com a alta gestão, em 22/12</div>''')
# 6 jornada (onda)
et=[('0','Planejamento','14/12 a 15/01','clipboard-list'),('1','Conversas de conhecimento','18 a 29/01','presentation'),('2','Levantamento de problemas','06/01 a 05/02','search'),('3','Laboratório de objetivos','11/02 a 12/03','flask-conical'),('4','Processamento','18/02 a 19/03','layers'),('5','Percepção estratégica','15 a 19/03','eye'),('6','Consolidação e validação','22/03 a 01/04','map'),('7','Construção da estratégia','depois de abril','route')]
nos=''
for k,(n,nome,per,ic) in enumerate(et):
    t=round(0.115+k*0.111,4); lado='acima' if k%2==0 else 'abaixo'; az=' azul' if n=='7' else ''
    nos+=f'\n      <div class="no menor {lado}{az}" data-t="{t}" data-anim="zoom"><span class="ic" data-icone="{ic}"></span><div class="rot"><span class="ano">Etapa {n}</span><h3>{nome}</h3><p>{per}</p></div></div>'
path="M-40 590 C120 550 260 540 420 560 C580 580 700 640 900 640 C1100 640 1220 560 1400 550 C1580 540 1700 590 1840 600"
sec('m-rodape limpo trilha-estreita',tit('A jornada <span class="b">do P.E 2027-2030</span>')+f'''
    <div class="onda-trilha densa marcos justo jornada-pe">
      <svg viewBox="0 0 1800 1080" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="ot-pe" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1800" y2="0"><stop offset="0" stop-color="#FFA53A"/><stop offset=".55" stop-color="#0AA0E6"/><stop offset="1" stop-color="#0C6BAA"/></linearGradient></defs>
        <path class="halo" stroke="url(#ot-pe)" d="{path}"/>
        <path class="guia" stroke="url(#ot-pe)" d="{path}"/>
      </svg>{nos}
    </div>
    <div class="faixa faixa-com" data-anim><span class="ic" data-icone="megaphone"></span>Comunicação do começo ao fim: cada etapa anunciada antes e com devolutiva depois</div>''')

# etapas
C23={'0':'Etapa preliminar de duas semanas: plano de ação, plano de comunicação e reuniões com os subsecretários',
'1':'5 Conversas em uma semana (13 a 19/01/2023), com mais de 1.000 colaboradores e formulário FOFA ao final',
'2':'25 problemas levantados (16 assistenciais e 9 gerenciais); o Gabinete priorizou 15',
'3':'15 oficinas em duas semanas, com mais de 300 pessoas, mais de 2.000 post-its e a dinâmica passado, presente e futuro',
'4':'Uma semana para consolidar as oficinas em resumos executivos, publicados na intranet e apresentados ao Gabinete',
'5':'Entrevista com o Secretário e o Secretário Adjunto, com cenários e dinâmica de priorização dos objetivos',
'6':'Valores escolhidos pelas equipes, com mais de 570 votos, e validação com o Gabinete e os subsecretários',
'7':'Duas oficinas de World Café com cerca de 50 pessoas; um gestor e compromissos para cada objetivo'}
def faixa23(n): return f'\n    <div class="como-2023" data-anim><span class="c23-rot"><span class="ic" data-icone="history"></span>Como foi no P.E 2023-2026?</span><span class="c23-txt">{C23[n]}</span></div>'
def etapa(n,per,h2,sub,ic,acontece,produtos,aberto=None,cls='m-canto limpo'):
    corpo=faixa23(n)+f'''
    <div class="blocos etapa-blocos">
      <div class="bloco" data-anim><h3><span class="bola"><span class="ic" data-icone="{ic}"></span></span>O que acontece</h3>{ul(acontece)}</div>
      <div class="bloco" data-anim><h3><span class="bola"><span class="ic" data-icone="package-check"></span></span>Produtos</h3>{ul(produtos)}</div>
    </div>'''
    S.append(f'  <section class="slide {cls}" data-topico="Etapa {n}">\n'+tit(h2,sub,(f'Etapa {n} · {per}',' style="background:var(--azul-ses)"','calendar'),cls='titulo longo')+corpo+f'\n    {LOGOS}\n  </section>\n')

etapa('0','14/12 a 15/01','Combinar as regras <span class="b">antes de abrir para a SES</span>','Planejamento','clipboard-list',
 ['Esboço do método no colegiado (15/12)','Premissas com Fábio e Poli (22/12)','Alinhamento com Luiz sobre as regionais','Metodologia no colegiado dos subsecretários (15/01)'],
 ['Premissas registradas','Quadro do P.E no Sistema de Governança','Matriz de riscos'],
 ['Revezamento de fim de ano','Quem responde por cada coluna do quadro','Efeito da posse de 06/01/2027'],'m-canto azul limpo')
etapa('1','18 a 29/01','Nivelar o que sabemos <span class="b">sobre a SES e o SUS</span>','Conversas de conhecimento','presentation',
 ['Encontros presenciais com transmissão e gravação','Formulário ao final de cada Conversa','Temas propostos: balanço do P.E 2023-2026 (SES e SUS), situação de saúde e clima, regionalização, Ouvidoria, desafios dos municípios e visão externa'],
 ['Material resumido de cada Conversa','Gravações disponíveis (29/01)'],
 ['Temas e palestrantes, a fechar até 23/12','Quem traz a visão externa (FJP, UFMG ou ESP)'])
etapa('2','06/01 a 05/02','Do diagnóstico <span class="b">aos problemas prioritários</span>','Levantamento de problemas','search',
 ['Análise de ambiente: política, econômica, demográfica, climática e tecnológica','Coleta de problemas nos formulários, nas áreas, nas regionais e em documentos','Macroproblemas com árvore de causas e consequências'],
 ['Análise de ambiente com tendências e cenários','Lista de problemas priorizada pelo gabinete (05/02)'],
 ['Como alinhar ao novo plano de governo, ao PES e ao PPAG 2028-2031'],'m-canto azul limpo')
etapa('3','11/02 a 12/03','Transformar problemas <span class="b">em objetivos</span>','Laboratório de objetivos estratégicos','flask-conical',
 ['De 15 a 20 oficinas, uma por tema, com especialistas, regionais e inscritos','Cerca de 12 oficinas em fevereiro e o restante até 12/03, antes do pico do RAG','Teste dos dados dos indicadores já na oficina'],
 ['Oficinas realizadas','Resumo de uma página por oficina'],
 [])
etapa('4','18/02 a 19/03','Sistematizar <span class="b">o que as oficinas disseram</span>','Processamento','layers',
 ['Começa junto com as primeiras oficinas','Consolida as contribuições em objetivos','Propõe indicadores de resultado e de processo para cada objetivo'],
 ['Resumos executivos das oficinas','Objetivos sistematizados com proposta de indicadores'],
 ['Como processar de forma rastreável: conversa à parte'],'m-canto azul limpo')
etapa('5','15 a 19/03','A alta gestão <span class="b">prioriza e dá a direção</span>','Percepção estratégica','eye',
 ['Rodada com Fábio e Poli','Rodada com cada subsecretário','Priorização dos objetivos sistematizados'],
 ['Registro das rodadas','Objetivos priorizados'],
 ['Roteiro das rodadas','Semana dividida com o RAG'])
etapa('6','22/03 a 01/04','O mapa estratégico <span class="b">fecha com indicadores e metas</span>','Consolidação e validação','map',
 ['Proposta de missão, visão, valores e objetivos','Arte visual do mapa','Fichas dos indicadores e metas para 2030','Validação com a alta gestão (01/04)'],
 ['Mapa estratégico','Fichas com linha de base, fonte, periodicidade e quem apura','Metas alinhadas ao PES e ao PPAG'],
 ['Repetir a votação dos valores de 2023?','Semana Santa encurta a etapa'],'m-canto azul limpo')
# etapa 7 com fluxo
S.append('  <section class="slide m-canto limpo" data-topico="Etapa 7">\n'+tit('Depois do lançamento, <span class="b">a estratégia ganha corpo</span>','Construção da estratégia · tudo derivado do mapa',('Etapa 7 · depois de abril',' style="background:var(--azul-ses)"','calendar'),cls='titulo longo')+faixa23('7')+'''
    <div class="fluxo e7-fluxo">
      <div class="passo-card laranja" data-anim><span class="bola"><span class="ic" data-icone="briefcase"></span></span><h3>Carteira de projetos</h3><p>Projetos e iniciativas para cada objetivo</p></div><span class="ic seta" data-icone="chevron-right" data-anim></span>
      <div class="passo-card" data-anim><span class="bola"><span class="ic" data-icone="network"></span></span><h3>Estrutura</h3><p>Revisão da estrutura da SES</p></div><span class="ic seta" data-icone="chevron-right" data-anim></span>
      <div class="passo-card" data-anim><span class="bola"><span class="ic" data-icone="workflow"></span></span><h3>Processos</h3><p>Processos que sustentam a estratégia</p></div><span class="ic seta" data-icone="chevron-right" data-anim></span>
      <div class="passo-card" data-anim><span class="bola"><span class="ic" data-icone="user-check"></span></span><h3>Pessoas</h3><p>Alocação das equipes</p></div>
    </div>
    '''+LOGOS+'\n  </section>\n')
# comunicação
sec('m-rodape limpo',tit('Cada etapa é anunciada antes <span class="b">e tem devolutiva depois</span>','Comunicação, frente transversal · uma coluna no quadro, que depois vira quadro próprio')+'''
    <div class="fluxo com-fluxo">
      <div class="passo-card laranja" data-anim><span class="bola"><span class="ic" data-icone="radio"></span></span><h3>Plano de comunicação</h3><p>Canais, frequência, identidade visual e Ascom</p><span class="data-com">até 08/01</span></div><span class="ic seta" data-icone="chevron-right" data-anim></span>
      <div class="passo-card" data-anim><span class="bola"><span class="ic" data-icone="presentation"></span></span><h3>Conversas</h3><p>Anunciar, abrir inscrições e devolver o que saiu</p><span class="data-com">a partir de 18/01</span></div><span class="ic seta" data-icone="chevron-right" data-anim></span>
      <div class="passo-card" data-anim><span class="bola"><span class="ic" data-icone="search"></span></span><h3>Levantamento</h3><p>Anunciar, convidar a contribuir e devolver</p><span class="data-com">a partir de 06/01</span></div><span class="ic seta" data-icone="chevron-right" data-anim></span>
      <div class="passo-card" data-anim><span class="bola"><span class="ic" data-icone="flask-conical"></span></span><h3>Laboratório</h3><p>Anunciar, abrir inscrições e devolver</p><span class="data-com">a partir de 10/02</span></div><span class="ic seta" data-icone="chevron-right" data-anim></span>
      <div class="passo-card" data-anim><span class="bola"><span class="ic" data-icone="eye"></span></span><h3>Percepção e Consolidação</h3><p>Anunciar e devolver</p><span class="data-com">a partir de 15/03</span></div><span class="ic seta" data-icone="chevron-right" data-anim></span>
      <div class="passo-card laranja" data-anim><span class="bola"><span class="ic" data-icone="party-popper"></span></span><h3>Lançamento</h3><p>Espaço, convites, roteiro e materiais</p><span class="data-com">1ª quinzena de abril</span></div>
    </div>''')
# gantt
linhas=[('0 Planejamento',D(2026,12,14),D(2027,1,15),''),('1 Conversas',D(2027,1,18),D(2027,1,29),''),('2 Levantamento',D(2027,1,6),D(2027,2,5),''),('3 Laboratório',D(2027,2,11),D(2027,3,12),' forte'),('4 Processamento',D(2027,2,18),D(2027,3,19),''),('5 Percepção',D(2027,3,15),D(2027,3,19),''),('6 Consolidação',D(2027,3,22),D(2027,4,1),''),('Comunicação',D(2026,12,14),D(2027,4,15),' com')]
meses=[(D(2026,12,14),'dez'),(D(2027,1,1),'jan'),(D(2027,2,1),'fev'),(D(2027,3,1),'mar'),(D(2027,4,1),'abr')]
gl=''
for k,(nome,a,b,c) in enumerate(linhas):
    gl+=f'\n        <div class="g-lin" style="--k:{k}"><span class="g-nome">{nome}</span><div class="g-trilho"><i class="g-barra{c}" style="--a:{p(a)}%; --b:{p(b)}%"><b>{a.strftime("%d/%m")} a {b.strftime("%d/%m")}</b></i></div></div>'
mh=''.join(f'<span style="--a:{p(d)}%">{m}</span>' for d,m in meses)
faixas=f'''<i class="g-faixa" style="--a:{p(D(2027,2,8))}%; --b:{p(D(2027,2,11))}%"><span>Carnaval</span></i><i class="g-faixa rag" style="--a:{p(D(2027,3,1))}%; --b:{p(D(2027,4,1))}%"><span>RAG e contas</span></i><i class="g-faixa" style="--a:{p(D(2027,3,25))}%; --b:{p(D(2027,3,27))}%"><span>Semana Santa</span></i><i class="g-marco" style="--a:{p(D(2027,1,6))}%"><span>Posse 06/01</span></i><i class="g-faixa lanc" style="--a:{p(D(2027,4,1))}%; --b:{p(D(2027,4,16))}%"><span>Lançamento</span></i>'''
sec('m-canto azul limpo',tit('Calendário <span class="b">preliminar</span>','Dezembro de 2026 a abril de 2027')+f'''
    <div class="gantt" data-anim>
      <div class="g-meses">{mh}</div>
      <div class="g-corpo">
        <div class="g-camada">{faixas}</div>{gl}
      </div>
    </div>''')
# obrigado
S.append(f'''  <section class="slide obrigado-padrao" data-topico="Obrigado">
    <div class="op-centro"><h1 data-anim>Obrigado!</h1><p class="op-sub" data-anim>Vamos construir juntos o P.E 2027-2030</p></div>
  </section>
''')
out=f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>P.E 2027-2030 · Como vamos construir (oficina da equipe, 17/12/2026)</title>
<link rel="stylesheet" href="../../marca/tokens.css">
<link rel="stylesheet" href="../../motor/deck.css">
<script src="assets/icones.js"></script>
</head>
<body>
<!-- Gerado a partir do calendário e da EAP preliminares (Claude Doc de 14 e 15/12/2026). Números de 2023: Book Estratégico, Processo de Construção. -->
<main class="deck" data-proporcao="16:9" data-tema="institucional">
{''.join(S)}</main>
<script src="../../motor/deck.js"></script>
</body>
</html>
'''
import sys  # uso: python3 dados/gerar.py index.html
open(sys.argv[1],'w').write(out)
import re
print(sorted(set(re.findall(r'data-icone="([a-z0-9-]+)"',out))))
print(len(S),'slides')
