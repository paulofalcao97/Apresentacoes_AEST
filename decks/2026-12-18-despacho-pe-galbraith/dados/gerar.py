# Deck do despacho com a Poli (18/12/2026): P.E 2027-2030 e a Estrela de Galbraith.
# Uso: python3 dados/gerar.py index.html   (rodar dentro da pasta do deck)
import datetime as dt, math, sys, re
D=dt.date
LOGOS='<div class="logos"><img class="logo-ses" src="../../marca/logos/ses-2023-2026.png" alt="SES-MG"></div>'
S=[]
def sec(cls,body,top=''): S.append(f'  <section class="slide {cls}"{top}>\n{body}\n    {LOGOS}\n  </section>\n')
def tit(h2,sub=None,cls='titulo'):
    s=f'<p class="sub" data-anim>{sub}</p>' if sub else ''
    return f'    <div class="{cls}"><h2 data-anim>{h2}</h2>{s}</div>'
def ic(n): return f'<span class="ic" data-icone="{n}"></span>'

# 1 capa
S.append(f'''  <section class="slide m-canto" data-topico="Abertura">
    <div class="capa">
      <h1 data-anim="esquerda" class="capa-pe">Planejamento Estratégico<br><span class="b">2027-2030</span></h1>
      <p class="sub capa-processo" data-anim>Processo de construção</p>
      <p class="sub" data-anim><strong>18/12/2026</strong></p>
    </div>
    {LOGOS}
  </section>
''')

# 2 estrela de Galbraith
CX,CY,R=960,615,270
pts=[(round(CX+R*math.cos(math.radians(-90+72*k))),round(CY+R*math.sin(math.radians(-90+72*k)))) for k in range(5)]
estrela=' '.join(f'{x},{y}' for x,y in [pts[i] for i in (0,2,4,1,3)])
penta=' '.join(f'{x},{y}' for x,y in pts)
nos=[('compass','Estratégia','Para onde vamos e o que priorizamos','dir',' forte'),
     ('network','Estrutura','Onde ficam as decisões e como as áreas se organizam','dir',''),
     ('workflow','Processos','Como o trabalho e a informação fluem entre as áreas','dir',''),
     ('award','Recompensas e cargos','O que valorizamos e como distribuímos os cargos','esq',''),
     ('users','Pessoas','Perfis, competências e alocação nas áreas','esq','')]
hn=''.join(f'\n      <div class="eg-no {lado}{c}" style="--x:{x}px; --y:{y}px" data-anim="zoom"><span class="bola">{ic(i)}</span><div class="eg-rot"><h3>{h}</h3><p>{p}</p></div></div>' for (i,h,p,lado,c),(x,y) in zip(nos,pts))
sec('m-rodape limpo',tit('Modelo Estrela <span class="b">de Jay Galbraith</span>')+f'''
    <div class="estrela-g">
      <svg viewBox="0 0 1920 1080" aria-hidden="true">
        <defs><linearGradient id="eg-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0AA0E6"/><stop offset="1" stop-color="#0C6BAA"/></linearGradient></defs>
        <polygon class="eg-penta" points="{penta}" pathLength="1"/>
        <polygon class="eg-estrela" points="{estrela}" pathLength="1"/>
      </svg>{hn}
    </div>''')

# 3 estratégia primeiro
sec('m-canto azul limpo',tit('Proposta <span class="b">de planejamento</span>','A estratégia dá os critérios para desenhar o resto')+f'''
    <div class="fluxo-org">
      <div class="fo-card cor" data-anim><span class="bola">{ic('compass')}</span><h3>Estratégia</h3><p>Mapa Estratégico: identidade, objetivos, indicadores e metas</p><span class="fo-data">até abril</span></div>
      <span class="fo-seta" data-anim>{ic('chevron-right')}</span>
      <div class="fo-par" data-anim>
        <span class="fo-pilula">em paralelo</span>
        <div class="fo-card"><span class="bola">{ic('network')}</span><h3>Estrutura</h3><p>Áreas, níveis de decisão e regionais</p></div>
        <div class="fo-card"><span class="bola">{ic('workflow')}</span><h3>Processos</h3><p>Fluxos que sustentam os objetivos</p></div>
      </div>
      <span class="fo-seta" data-anim>{ic('chevron-right')}</span>
      <div class="fo-card" data-anim><span class="bola">{ic('award')}</span><h3>Cargos e recompensas</h3><p>Cargos onde a estratégia exige e incentivos coerentes com as metas</p></div>
      <span class="fo-seta" data-anim>{ic('chevron-right')}</span>
      <div class="fo-card tracejado" data-anim><span class="bola">{ic('users')}</span><h3>Pessoas</h3><p>Conduzido pela gestão de pessoas, com o P.E como critério</p></div>
    </div>''')

# 5 o ano de 2027
I5,F5=D(2026,12,14),D(2027,9,30); T5=(F5-I5).days
def p5(d): return round((d-I5).days/T5*100,2)
lin5=[('Mapa Estratégico',D(2026,12,14),D(2027,4,15),'','dezembro a abril'),
      ('Carteira de projetos',D(2027,4,16),D(2027,6,30),' forte','abril a junho'),
      ('Estrutura',D(2027,4,16),D(2027,9,30),'','abril a setembro'),
      ('Processos',D(2027,4,16),D(2027,9,30),'','abril a setembro')]
g5=''.join(f'\n        <div class="g-lin" style="--k:{k}"><span class="g-nome">{n}</span><div class="g-trilho"><i class="g-barra{c}" style="--a:{p5(a)}%; --b:{p5(b)}%"><b>{t}</b></i></div></div>' for k,(n,a,b,c,t) in enumerate(lin5))
meses5=[(D(2026,12,14),'dez'),(D(2027,1,1),'jan'),(D(2027,2,1),'fev'),(D(2027,3,1),'mar'),(D(2027,4,1),'abr'),(D(2027,5,1),'mai'),(D(2027,6,1),'jun'),(D(2027,7,1),'jul'),(D(2027,8,1),'ago'),(D(2027,9,1),'set')]
m5=''.join(f'<span style="--a:{p5(d)}%">{m}</span>' for d,m in meses5)
f5=f'<i class="g-marco evento" style="--a:{p5(D(2027,4,15))}%"><span>Lançamento do P.E</span></i>'
sec('m-canto azul limpo',tit('Proposta <span class="b">para discussão</span>')+f'''
    <div class="gantt ano-2027" data-anim>
      <div class="g-meses">{m5}</div>
      <div class="g-corpo">
        <div class="g-camada">{f5}</div>{g5}
      </div>
    </div>''')

# 6 construção até abril
INI,FIM=D(2026,12,14),D(2027,4,17); TOT=(FIM-INI).days
def p(d): return round((d-INI).days/TOT*100,2)
linhas=[('0 Planejamento',D(2026,12,14),D(2027,1,15),'',None),
 ('1 Conversas de conhecimento',D(2027,1,18),D(2027,1,29),'',None),
 ('2 Levantamento de problemas',D(2027,1,6),D(2027,2,5),'',None),
 ('3 Laboratório de objetivos',D(2027,2,11),D(2027,3,12),'',None),
 ('4 Processamento',D(2027,2,18),D(2027,3,19),'',None),
 ('5 Percepção estratégica',D(2027,3,15),D(2027,3,19),'',None),
 ('6 Consolidação e validação',D(2027,3,22),D(2027,4,1),'',None)]
gl=''.join(f'\n        <div class="g-lin" style="--k:{k}"><span class="g-nome">{n}</span><div class="g-trilho"><i class="g-barra{c}" style="--a:{p(a)}%; --b:{p(b)}%"><b>{t or a.strftime("%d/%m")+" a "+b.strftime("%d/%m")}</b></i></div></div>' for k,(n,a,b,c,t) in enumerate(linhas))
meses=[(D(2026,12,14),'dez'),(D(2027,1,1),'jan'),(D(2027,2,1),'fev'),(D(2027,3,1),'mar'),(D(2027,4,1),'abr')]
mh=''.join(f'<span style="--a:{p(d)}%">{m}</span>' for d,m in meses)
faixas=f'''<i class="g-faixa" style="--a:{p(D(2027,2,8))}%; --b:{p(D(2027,2,11))}%"><span>Carnaval</span></i><i class="g-faixa" style="--a:{p(D(2027,3,25))}%; --b:{p(D(2027,3,27))}%"><span>Semana Santa</span></i><i class="g-marco" style="--a:{p(D(2027,1,6))}%"><span>Posse 06/01</span></i><i class="g-faixa lanc" style="--a:{p(D(2027,4,1))}%; --b:{p(D(2027,4,16))}%"><span>Lançamento</span></i>'''
sec('m-rodape limpo',tit('Mapa <span class="b">Estratégico</span>','Calendário preliminar da construção')+f'''
    <div class="gantt compacto nomes-longos" data-anim>
      <div class="g-meses">{mh}</div>
      <div class="g-corpo">
        <div class="g-camada">{faixas}</div>{gl}
      </div>
    </div>
    <div class="faixa faixa-gestao" data-anim>{ic('calendar')}Colegiado de 22/12: apresentação do cronograma, a princípio</div>''')

out=f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>P.E 2027-2030 · Da estratégia à organização (despacho, 18/12/2026)</title>
<link rel="stylesheet" href="../../marca/tokens.css">
<link rel="stylesheet" href="../../motor/deck.css">
<script src="assets/icones.js"></script>
</head>
<body>
<!-- Gerado por dados/gerar.py. Calendário até abril: o validado em 15/12/2026 (deck da oficina de 17/12). Pós-abril: proposta para discussão. -->
<main class="deck" data-proporcao="16:9" data-tema="institucional">
{''.join(S)}</main>
<script src="../../motor/deck.js"></script>
</body>
</html>
'''
open(sys.argv[1],'w').write(out)
print(sorted(set(re.findall(r'data-icone="([a-z0-9-]+)"',out))))
print(len(S),'slides')
