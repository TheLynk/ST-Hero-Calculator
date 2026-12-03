# usage : gamemap.py <dossier des tables du jeu> <atlas.json> <sortie game.json> [version du jeu]
# données du jeu (indépendantes du Google Sheet) : noms FR, images, croissance des stats, familles de compétences
import json,sys,os
gd,atlas,out=sys.argv[1:4]
ver=sys.argv[4] if len(sys.argv)>4 else ''  # version du jeu lue (ex. 26.12.0), affichée dans l'en-tête de l'outil
EN=json.load(open(f'{gd}/loc_en.json'))['texts']; FR=json.load(open(f'{gd}/loc_fr.json'))['texts']
GI=json.load(open(f'{gd}/004_shortsword.json')); S=json.load(open(f'{gd}/008_p_cleave1.json')); G=json.load(open(f'{gd}/027_soldier.json'))
AT=json.load(open(atlas))
MT={'wa':'Axe','wm':'Mace','ws':'Sword','wd':'Dagger'}  # codes de type du jeu → types du Google Sheet
items={}
for u in GI:
    n=EN.get(u+'_name')
    if n and n.strip() not in items:
        e={'uid':u,'fr':FR.get(u+'_name',n)}
        sk=str(GI[u].get('skill') or '')
        if sk.startswith('a_'): e['relic']=1
        if GI[u].get('chest'): e['chest']=GI[u]['chest']  # coffre d'origine (ex. goldcity3)
        if sk in S and S[sk].get('chestSource') and float(S[sk].get('item') or 0):  # relique : +X % de bonus aux objets d'un coffre (Anneau de Midas)
            e['chestBon']=[S[sk]['chestSource'],round(float(S[sk]['item'])*100)]
        if u in AT['items']: e['img']=AT['items'][u]
        mt=[MT[c] for c in str(GI[u].get('multiType') or '').split(',') if c in MT]
        if mt: e['mt']=mt  # objets à deux armes : types d'armes acceptés (ex. Hache + Masse), comme Item.multiType du jeu
        items[n.strip()]=e
# objets récents absents du Google Sheet (le Sheet a du retard sur le jeu) : stats lues dans les fichiers du jeu.
# L'outil les ajoute seul, le jour de leur date de sortie (releaseAt), s'ils manquent encore dans le Sheet.
TYPES={'ws':'Sword','wa':'Axe','wd':'Dagger','wm':'Mace','wp':'Spear','wb':'Bow','wt':'Staff','ww':'Wand','wc':'Crossbow','wg':'Gun','wi':'Instrument','w2':'Dual Wield','wy':'Catalyst','wh':'Scythe',
  'uh':'Herbal Medicine','up':'Potion','us':'Spell','ah':'Heavy Armor','am':'Light Armor','al':'Clothes','hh':'Helmet','hm':'Rogue Hat','hl':'Magician Hat','hk':'Mask','gh':'Gauntlets','gl':'Gloves',
  'bh':'Heavy Footwear','bl':'Light Footwear','xs':'Shield','xq':'Quiver','xc':'Cloak','xi':'Idol','xr':'Ring','xa':'Amulet','xf':'Familiar','fm':'Meal','fd':'Dessert','xx':'Aurasong','xu':'Runestone','xm':'Moonstone'}
SRC={'pack':'premium','chest':'chest'}
def num(v):
    try: return float(v or 0)
    except: return 0.0
def trOf(it):
    # même position que le Sheet (palier 1, 2, 3) : un palier inconnu reste à sa place (None)
    o=[]
    for k in ('supgrade4','supgrade5','supgrade6'):
        v=str(it.get(k) or '');x=None
        if v.startswith('baseStats*'): x={'stat':'BASE','v':round((num(v[10:])-1)*100)}
        elif '+' in v:
            st,a=v.split('+',1)
            if st.upper() in ('ATK','DEF','HP'): x={'stat':st.upper(),'v':round(num(a))}
            elif st.upper() in ('CRIT','EVA'): x={'stat':st.upper(),'v':round(num(a)*100)}
            elif st=='shieldHp': x={'stat':'Mana Shield','v':round(num(a))}
        o.append(x)
    while o and o[-1] is None: o.pop()
    return o
extra=[]
for u,it in GI.items():
    rel=it.get('releaseAt'); n=EN.get(u+'_name')
    if not rel or rel<'2026-09-01' or not n or it.get('type') not in TYPES or str(it.get('skill') or '').startswith('a_'): continue
    ea=str(it.get('elementAffinity') or '');sa=it.get('spiritAffinity')
    extra.append({'name':n.strip(),'type':TYPES[it['type']],'unlock':'','tier':int(it.get('tier') or 0),
      'atk':int(num(it.get('atk'))),'def_':int(num(it.get('def'))),'hp':int(num(it.get('hp'))),'eva':num(it.get('eva')),'crit':num(it.get('crit')),
      'elemAff':', '.join(e.capitalize() for e in ea.split(',')) if ea else None,'spiritAff':EN.get('skill_i_'+sa+'_name') if sa else None,
      'builtElem':None,'builtSpirit':None,'source':SRC.get(it.get('excl'),'craft'),'tr':trOf(it),
      'star':25 if it.get('upgradeShiny5')=='baseStats*1.25' else 0,'rel':rel})
skills={}
for u in S:
    n=EN.get('skill_'+u+'_name')
    if n and n.strip() not in skills: skills[n.strip()]={'fam':S[u]['family'],'fr':FR.get('skill_'+u+'_name',n)}
classes={}
for u,g in G.items():
    classes[u]={'fr':FR.get('class_'+u+'_name'),'icon':AT['classes'].get(u),
      'grow':{k:[g[k],g['max'+k.capitalize()+'40'],g['max'+k.capitalize()+'50'],g['max'+k.capitalize()+'100']] for k in ('hp','atk','def')}}
GM={'items':items,'skills':skills,'classes':classes,
    'alias':{'Samurai':'swordmaster','Grandmaster':'mastermonk','Arch Druid':'archdruid','Spellblade':'redmage','Fateweaver':'timekeeper','Dark Knight':'darkknight','Death Knight':'deathknight'},
    'typeFr':{EN[k]:FR.get(k) for k in EN if k.startswith('item_type_') and FR.get(k)},
    'art':{"Kiku-Ichimonji":"Muramonji's Style","Backfire Hammer":"Bagginbak's Temper","Lone Wolf Cowl":"Savard's Aloofness","Thinkin' Cap":"Central Thinking","Rock Stompers":"Urist's Sturdiness","Torc of Peace":"Myrthee's Left Hook"}}
GM['ver']=ver
GM['extra']=extra
json.dump(GM,open(out,'w'),ensure_ascii=False,separators=(',',':'))
print(len(items),len(extra),'objets récents',len(skills),len(classes),os.path.getsize(out)//1024,'KB')
