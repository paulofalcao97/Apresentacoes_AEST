import json,sys,re
from PIL import Image
sys.path.insert(0,'/tmp/claude-0/s/645301506860/scratchpad/ze2'); from specs import SPECS,OLHOS
D='/home/user/Apresentacoes_AEST/decks/2026-12-10-encontro-gerencial-dia-1/'
info=json.load(open('/tmp/claude-0/s/645301506860/scratchpad/ze2/info.json'))
def pele(nome,cx,cy,h):
    im=Image.open(D+f'assets/ze/ze-{nome}-corpo.webp').convert('RGBA'); W,H=im.size
    x=int(cx/100*W); y=int((cy-h*0.95)/100*H)
    px=[im.getpixel((x+dx,y+dy)) for dx in range(-4,5) for dy in range(-3,4)]
    px=[p for p in px if p[3]>200]
    r,g,b=[sum(p[i] for p in px)//len(px) for i in range(3)]
    return '#%02x%02x%02x'%(r,g,b)
def ze(nome, pos, alt, anim='zoom'):
    v=info[nome]; s=SPECS[nome]
    st=f"{pos}; aspect-ratio:{v['w']}/{v['h']}"
    if v.get('piv'): st+=f"; --px:{v['piv'][0]}%; --py:{v['piv'][1]}%"
    h=[f'<div class="ze-vivo zv-{s["tipo"]}" style="{st}" role="img" aria-label="{alt}" data-anim="{anim}"><div class="zv-corpo">',
       f'<img class="zv-base" src="assets/ze/ze-{nome}-corpo.webp" alt="">']
    if v.get('piv'): h.append(f'<img class="zv-braco" src="assets/ze/ze-{nome}-braco.webp" alt="">')
    for i,(cx,cy,w,hh) in enumerate(OLHOS[nome]):
        W,H=w*1.2,hh*1.3
        h.append(f'<i class="zv-olho" style="left:{cx-W/2:.2f}%; top:{cy-H/2:.2f}%; width:{W:.2f}%; height:{H:.2f}%; --pele:{pele(nome,cx,cy,hh)}; --d:{i*0.02:.2f}s"></i>')
    h.append('</div></div>')
    return ''.join(h)
if __name__=='__main__':
    print(ze('lupa','position:absolute; right:130px; top:290px; height:640px','Zé Gotinha com uma lupa'))
