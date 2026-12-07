from PIL import Image, ImageDraw, ImageFilter
import numpy as np, json, sys
from scipy import ndimage as nd
sys.path.insert(0,'ze2'); from specs import SPECS
OUT='/home/user/Apresentacoes_AEST/decks/2026-12-10-encontro-gerencial-dia-1/assets/ze/'
info={}
def olhos(im):
    a=np.asarray(im).astype(int); R,G,B,A=a[...,0],a[...,1],a[...,2],a[...,3]
    H=a.shape[0]
    m=(B>R+25)&(R<120)&(A>200); m[int(H*0.42):]=False
    lab,n=nd.label(m); 
    fo=nd.find_objects(lab); objs=[(int((lab==i).sum()),fo[i-1]) for i in range(1,n+1)]
    objs=[o for o in objs if o[0]>40]; objs.sort(key=lambda o:-o[0]); objs=objs[:2]
    res=[]
    for sz,(sy,sx) in objs:
        cy=(sy.start+sy.stop)/2; cx=(sx.start+sx.stop)/2; h=sy.stop-sy.start; w=sx.stop-sx.start
        ew,eh=w*1.55,h*1.45
        # skin sample above the eye
        yy=int(cy-eh*0.95); xx=int(cx)
        pele=a[max(yy-3,0):yy+3, xx-6:xx+6,:3].reshape(-1,3).mean(0)
        res.append(dict(x=cx-ew/2,y=cy-eh/2,w=ew,h=eh,pele='#%02x%02x%02x'%tuple(int(v) for v in pele)))
    return sorted(res,key=lambda e:e['x'])
for nome,s in SPECS.items():
    im=Image.open(f"ze2/{s['n']}-limpo.png").convert('RGBA')
    bb=im.getbbox(); pad=12
    bb=(max(bb[0]-pad,0),max(bb[1]-pad,0),min(bb[2]+pad,im.width),min(bb[3]+pad,im.height))
    if s.get('borracha'):
        Bm=Image.new('L',im.size,0); ImageDraw.Draw(Bm).polygon(s['borracha'],fill=255)
        A=np.asarray(im)[...,3].astype(float)*(1-np.asarray(Bm)/255); im.putalpha(Image.fromarray(A.astype('uint8')))
    im=im.crop(bb); W,H=im.size
    if s.get('sem_pernas'):
        # some com o branco do corpo abaixo de y0 (some de vez em y1), sem tocar nos microfones; caixas em 'poupa' ficam intactas
        y0,y1=s['sem_pernas']; a=np.asarray(im).astype(float); R,G,B=a[...,0],a[...,1],a[...,2]
        mx=np.maximum(np.maximum(R,G),B); mn=np.minimum(np.minimum(R,G),B)
        branco=np.clip((mn-80)/35,0,1)*np.clip((62-(mx-mn))/14,0,1)
        yy=np.arange(H)[:,None]*np.ones((1,W)); rampa=np.clip((yy-y0)/(y1-y0),0,1)
        k=branco*rampa
        xa,xb=s.get('faixa_x',(0,W)); k[:,:xa]=0; k[:,xb:]=0
        for x0,ya,x1,yb in s.get('poupa',[]): k[ya:yb,x0:x1]=0
        a[...,3]*=1-k; im=Image.fromarray(a.clip(0,255).astype('uint8'))
    e=olhos(im)
    d=dict(w=W,h=H,tipo=s['tipo'],olhos=[{k:(round(v/W*100,2) if k in('x','w') else round(v/H*100,2) if k in('y','h') else v) for k,v in o.items()} for o in e])
    if s['arm']:
        poly=[(x-bb[0],y-bb[1]) for x,y in s['arm']]
        P=Image.new('L',(W,H),0); ImageDraw.Draw(P).polygon(poly,fill=255)
        soft=P.filter(ImageFilter.GaussianBlur(5))
        # o corpo perde o braço inteiro, menos um disco no ombro (o braço cobre a junta ao girar)
        px0,py0=s['piv'][0]-bb[0],s['piv'][1]-bb[1]
        J=Image.new('L',(W,H),0); ImageDraw.Draw(J).ellipse([px0-72,py0-72,px0+72,py0+72],fill=255)
        J=J.filter(ImageFilter.GaussianBlur(10))
        hard=Image.fromarray((np.asarray(P).astype(float)*(1-np.asarray(J)/255)).astype('uint8'))
        A=np.asarray(im)[...,3].astype(float)
        arm=im.copy(); arm.putalpha(Image.fromarray((A*np.asarray(soft)/255).astype('uint8')))
        body=im.copy(); body.putalpha(Image.fromarray((A*(1-np.asarray(hard)/255)).astype('uint8')))
        body.save(OUT+f'ze-{nome}-corpo.webp',quality=88); arm.save(OUT+f'ze-{nome}-braco.webp',quality=88)
        px,py=s['piv']; d['piv']=[round((px-bb[0])/W*100,2),round((py-bb[1])/H*100,2)]
    else:
        im.save(OUT+f'ze-{nome}-corpo.webp',quality=88)
    info[nome]=d; print(nome,W,H,len(e),d.get('piv'))
json.dump(info,open('ze2/info.json','w'),indent=1)
