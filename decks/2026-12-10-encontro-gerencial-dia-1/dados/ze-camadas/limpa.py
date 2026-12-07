from PIL import Image, ImageDraw, ImageFilter
import numpy as np
from scipy import ndimage as nd
def defringe(rgb, a):
    # rgb float HxWx3, a 0..1 ; spread colors of solid pixels (a>.92) into edge pixels
    solid = a > 0.92
    idx = nd.distance_transform_edt(~solid, return_distances=False, return_indices=True)
    fill = rgb[idx[0], idx[1]]
    edge = (a > 0) & ~solid
    out = rgb.copy(); out[edge] = fill[edge]
    return out
for n in range(11,19):
    s=np.asarray(Image.open(f'ze2/{n}-src.png').convert('RGB')).astype(float)
    a=np.asarray(Image.open(f'ze2/{n}-mask.png')).astype(float)/255
    a[a<0.04]=0
    # tighten soft edge a bit (removes background-tinted rim)
    a=np.clip((a-0.08)/0.84,0,1)
    if n==18:
        cast=np.minimum(s[...,0],s[...,2])-s[...,1]
        k=np.clip(cast,0,None)*0.9
        s[...,0]-=k; s[...,2]-=k
        # warm it slightly like the others
        lum=s.mean(2,keepdims=True); s=s*0.85+lum*np.array([1.02,1.0,0.96])*0.15
    if n==14:
        H=a.shape[0]; y=np.arange(H)[:,None]
        a=a*np.clip((1125-y)/55,0,1)
    rgb=defringe(s,a)
    im=Image.fromarray(np.dstack([np.clip(rgb,0,255),a*255]).astype(np.uint8),'RGBA')
    if n==13:
        W,H=im.size; cx,cy,rx,ry=186,387,75,89
        lens=Image.new('L',im.size,0); ImageDraw.Draw(lens).ellipse([cx-rx,cy-ry,cx+rx,cy+ry],fill=255)
        lens=lens.filter(ImageFilter.GaussianBlur(1.2))
        # glass: pale blue with a diagonal highlight
        yy,xx=np.mgrid[0:H,0:W]
        t=((xx-cx)/rx*0.6+(yy-cy)/ry*0.8)
        glass=np.zeros((H,W,4)); glass[...,0]=214; glass[...,1]=232; glass[...,2]=246
        glass[...,3]=np.clip(70+60*t,40,150)
        hl=np.exp(-(((xx-(cx-25))/22)**2+((yy-(cy-35))/45)**2))
        glass[...,:3]=glass[...,:3]*(1-hl[...,None])+255*hl[...,None]; glass[...,3]=np.maximum(glass[...,3],hl*200)
        L=np.asarray(lens).astype(float)/255
        base=np.asarray(im).astype(float)
        out=base.copy()
        out[...,:3]=base[...,:3]*(1-L[...,None])+glass[...,:3]*L[...,None]
        out[...,3]=base[...,3]*(1-L)+glass[...,3]*L
        im=Image.fromarray(out.astype(np.uint8),'RGBA')
    im.save(f'ze2/{n}-limpo.png'); print(n)
