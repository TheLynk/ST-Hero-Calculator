# usage : atlas.py <tables du jeu> <miniatures du jeu> <sortie atlas.json> [dossier du Fan Kit]
# images des objets et des classes. Avec le Fan Kit de Kabam : image du Fan Kit si elle existe, sinon image tirée du jeu.
import json,math,sys,os,base64,io,glob
from PIL import Image
gd,thumbs,outjson=sys.argv[1:4]; fan=sys.argv[4] if len(sys.argv)>4 else ''
items=json.load(open(gd+'/004_shortsword.json')); classes=json.load(open(gd+'/027_soldier.json'))
FK={}
if fan:
    for f in glob.glob(f'{fan}/Items/**/*.png',recursive=True)+glob.glob(f'{fan}/Hero Classes/**/*.png',recursive=True): FK.setdefault(os.path.basename(f)[:-4],f)
src={'fan':0,'jeu':0}
def img(k,cell,game=False):
    if k in FK and (not game or not os.path.exists(f'{thumbs}/{k}.png')):
        im=Image.open(FK[k]).convert('RGBA'); b=im.getbbox()
        if b: im=im.crop(b)
        im.thumbnail((cell,cell),Image.LANCZOS); src['fan']+=1; return im
    im=Image.open(f'{thumbs}/{k}.png').convert('RGBA')
    if im.width>cell or im.height>cell: im.thumbnail((cell,cell),Image.LANCZOS)
    src['jeu']+=1; return im
def atlas(keys,cell,cols,game=False):
    rows=math.ceil(len(keys)/cols); A=Image.new('RGBA',(cols*cell,rows*cell),(0,0,0,0)); idx={}
    for i,k in enumerate(keys):
        im=img(k,cell,game); A.paste(im,((i%cols)*cell+(cell-im.width)//2,(i//cols)*cell+(cell-im.height)//2),im); idx[k]=i
    b=io.BytesIO(); A.save(b,'WEBP',quality=80,method=6); return idx,b.getvalue()
ik=[u for u in items if os.path.exists(f'{thumbs}/{u}.png') or u in FK]
ii,ib=atlas(ik,64,40)
# atlas des images du jeu (mêmes positions) : pour la lecture des captures, qui compare avec les icônes du jeu
_,gb=atlas(ik,64,40,True) if fan else (None,None)
cm={}
for c in classes:
    for k in (f'icon_global_class_{c}_128',f'icon_global_class_{c}'):
        if k in FK or os.path.exists(f'{thumbs}/{k}.png'): cm[c]=k;break
ci,cb=atlas(list(cm.values()),48,len(cm))
_,gcb=atlas(list(cm.values()),48,len(cm),True) if fan else (None,None)
json.dump({'items':ii,'itemCols':40,'classes':{c:ci[k] for c,k in cm.items()},
  'itemsImg':'data:image/webp;base64,'+base64.b64encode(ib).decode(),'classesImg':'data:image/webp;base64,'+base64.b64encode(cb).decode(),
  **({'itemsImgGame':'data:image/webp;base64,'+base64.b64encode(gb).decode(),'classesImgGame':'data:image/webp;base64,'+base64.b64encode(gcb).decode()} if fan else {})},open(outjson,'w'))
print(len(ii),len(ib)//1024,'KB',len(cm),len(cb)//1024,'KB','sources',src,[c for c in classes if c not in cm])
