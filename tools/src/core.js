// ===== ST Hero Calculator : cœur du calcul (sans page) =====
// Utilisé par la page, par les Web Workers (calcul en parallèle) et par le pré-calcul Node.js (tools/precompute.js).
// stcCore(D) : D = données du Google Sheet enrichies (sheet.js : enrich). Renvoie les fonctions de calcul.
function stcCore(D){
const FORMULA='f21'; // à changer quand une formule de calcul change (invalide les builds stockés)
const ITEM=Object.fromEntries(D.items.map(e=>[e.name,e])), ENCH=Object.fromEntries(D.enchants.map(e=>[e.name,e])), ITEM_TYPES=new Set(D.items.map(i=>i.type));
// un objet va dans un emplacement si son type, ou un de ses types d'armes à deux mains (mt, objets « Dual Wield »), y est accepté (jeu : Item.multiType)
const fitsSlot=(it,types)=>types.includes(it.type)||!!(it.mt&&it.mt.some(t=>types.includes(t)));
const pct = v => v>1?v/100:v; // "30" -> 0.30, 0.3 -> 0.3
function srcOk(s,ctx){const r=ctx&&ctx.src||{craft:true,chest:true,premium:true};return (s==='craft'&&r.craft)||(s==='chest'&&r.chest)||(s==='premium'&&r.premium)}
function maxTierFor(l){const r=D.levels.find(x=>x.level===l);return r?r.maxTier:16}
const affList = a => (a||'').split(',').map(s=>s.trim()).filter(Boolean);
function elemBonus(t,all){const b=t>=12?10:5;return all?b/2:b} // +10 dès T12 (Abysse T12 vérifié sur R1), +5 en dessous (Primaire T9 vérifié)
// stats de base d'un objet : qualité, transcendance (paliers 1 à 3) et starforge
let UPMODE='A', CONDMODE='item', BIMODE=3; // élément intégré = affinité (valeur +10 au T14, stats ×2), vérifié sur un héros réel
function itemBase(it,ctx){
  const q=ctx.q,f={atk:0,def_:0,hp:0,crit:it.crit,eva:it.eva};let pc=0;
  for(let k=0;k<ctx.trans;k++){const u=(it.tr||[])[k];if(!u) continue;
    if(u.stat==='BASE') pc+=u.v; else if(u.stat==='ATK') f.atk+=u.v; else if(u.stat==='DEF') f.def_+=u.v; else if(u.stat==='HP') f.hp+=u.v;
    else if(u.stat==='CRIT') f.crit+=u.v/100; else if(u.stat==='EVA') f.eva+=u.v/100;}
  if(ctx.star&&it.star) pc+=it.star;
  // vérifié sur des objets réels : ((base + bonus fixes) × qualité + enchantements) × (1 + % de base)
  const o={crit:f.crit,eva:f.eva,P:1+pc/100};
  for(const k of ['atk','def_','hp']) o[k]=(it[k]+f[k])*q;
  return o;
}
const ELEM_BY_NAME = Object.fromEntries(D.enchants.filter(e=>e.kind==='element').map(e=>[e.name,e]));
// le Google Sheet ajoute l'élément ou l'esprit intégré (×1,5, plafonné) aux stats de base de l'objet : on revient aux stats du jeu (vérifié sur les 106 stats concernées)
{const EN=Object.fromEntries(D.enchants.map(e=>[e.name,e]));for(const it of D.items){const e=EN[it.builtElem||it.builtSpirit];if(!e||it.sheetBase) continue;it.sheetBase={atk:it.atk,def_:it.def_,hp:it.hp};
  for(const k of ['atk','def_','hp']){const v=it[k],E=e[k]||0;it[k]=v>=3*E?v-1.5*E:v/2}}}

/* ---------- lecture des effets ---------- */
const STATK={Attack:'atkP',Defense:'defP',Health:'hpP','Critical Hit Chance':'crit','Critical Hit Damage':'critD',Evasion:'eva'};
function parseEffect(txt){
  const fx={xp:0,xpToAtk:0,critSet:-1,evaSet:-1,noWeapon:0,atkP:0,defP:0,hpP:0,atk:0,def:0,hp:0,crit:0,critD:0,eva:0,itemP:0,threat:0,thrToAtk:0,shark:0,dino:0,bossA:0,bossD:0,atkPerEl:0,shieldToAtk:0,innateElP:0,selfP:0,cond:[]};
  let last=null;
  for(let c of String(txt||'').split(/[,.]/)){c=c.trim(); let m;
    if(!c) continue;
    if(last && ITEM_TYPES.has(c)){last.types.push(c);continue}
    last=null;
    if(m=c.match(/^\+(\d+)% XP → Attack/)){fx.xpToAtk+=+m[1];continue}
    if(m=c.match(/^\+(\d+)% XP$/)){fx.xp+=+m[1];continue}
    if(m=c.match(/^Critical Hit Chance is set to (\d+)%/)){fx.critSet=+m[1];continue}
    if(m=c.match(/^Evasion is set to (\d+)%/)){fx.evaSet=+m[1];continue}
    if(/^Equipped weapons grant no bonuses/.test(c)){fx.noWeapon=1;continue}
    if(m=c.match(/^\+(\d+)% Attack per point in any Element/)){fx.atkPerEl+=+m[1];continue}
    if(/^Equipped Shield's DEF is added to ATK/.test(c)){fx.shieldToAtk=1;continue}
    if(m=c.match(/^\+(\d+)% extra bonus from equipment with innate elements/)){fx.innateElP+=+m[1];continue}
    if(m=c.match(/^(\d+)% bonus to enchanted item's stats/)){fx.selfP+=+m[1];continue}
    if(m=c.match(/^\+?(\d+)% of total Threat is added as an attack multiplier/i)){fx.thrToAtk+=+m[1];continue}
    if(m=c.match(/^\+(\d+)% (?:bonus from all items|stats) with (.+)$/)){last={types:[m[2].trim()],itemP:+m[1]};fx.cond.push(last);continue}
    if(m=c.match(/^\+(\d+)% bonus from all items$/)){fx.itemP+=+m[1];continue}
    if(m=c.match(/^\+(\d+)% (?:bonus )?(Attack|Defense|Health|Critical Hit Chance|Critical Hit Damage|Evasion) with (.+)$/)){last={types:[m[3].trim()],stat:m[2],v:+m[1]};fx.cond.push(last);continue}
    if(m=c.match(/^\+(\d+)% (?:bonus )?(Attack|Defense|Health|Critical Hit Chance|Critical Hit Damage|Evasion)$/)){fx[STATK[m[2]]]+=+m[1];continue}
    if(m=c.match(/^\+(\d+)% Attack when enemy's HP is below 50%/)){fx.shark+=+m[1];continue}
    if(m=c.match(/^\+(\d+)% Attack on the first round/)){fx.dino+=+m[1];continue}
    if(m=c.match(/^\+(\d+)% Attack against bosses/)){fx.bossA+=+m[1];continue}
    if(m=c.match(/^\+(\d+)% Defense against bosses/)){fx.bossD+=+m[1];continue}
    if(m=c.match(/^\+(\d+) (Attack|Defense|Health|Threat)$/)){fx[{Attack:'atk',Defense:'def',Health:'hp',Threat:'threat'}[m[2]]]+=+m[1];continue}
    (fx.unk=fx.unk||[]).push(c);
  }
  return fx;
}
// résultats gardés en mémoire (appelé des millions de fois pendant la recherche)
const ELIG=new Map();
function eligible(s,cls){let m=ELIG.get(s);if(!m){m=new Map();ELIG.set(s,m)}let r=m.get(cls);if(r===undefined){r=eligible0(s,cls);m.set(cls,r)}return r}
function eligible0(s,cls){
  return s.classes.split(',').map(t=>t.trim()).some(t=>{
    if(t==='All Classes') return true;
    if(t==='All Promoted Classes') return cls.promoted;
    const m=t.match(/^All (Promoted )?(Fighters|Rogues|Spellcasters)$/);
    if(m) return cls.family+'s'===m[2] && (!m[1]||cls.promoted);
    return t===cls.name;
  }) && (!s.promo||cls.promoted);
}
D.skills.forEach(s=>s.fx=parseEffect(s.effect));
const FAMS=[];{let cur=null;for(const s of D.skills){if(s.tier===1||!cur||cur.type!==s.type){cur={type:s.type,tiers:[]};FAMS.push(cur)}cur.tiers.push(s)}}
const BT=new Map();
function bestTier(fam,cls,el){const k=el+'|'+cls.name;let m=BT.get(fam);if(!m){m=new Map();BT.set(fam,m)}let r=m.get(k);if(r===undefined){r=null;for(const s of fam.tiers) if(eligible(s,cls)&&(s.req||0)<=el) r=s;m.set(k,r)}return r}

/* ---------- modèle de stats et puissance ---------- */
function dblFx(f){const o={...f,cond:f.cond.map(c=>({...c,v:c.v&&c.v*2,itemP:c.itemP&&c.itemP*2}))};for(const k in o) if(typeof o[k]==='number'&&k!=='critSet'&&k!=='evaSet') o[k]*=2;return o}
const TK=['xp','xpToAtk','noWeapon','atkP','defP','hpP','atk','def','hp','crit','critD','eva','itemP','threat','thrToAtk','shark','dino','bossA','bossD','atkPerEl','shieldToAtk','innateElP'];
// fast : seulement le score (recherche du meilleur build) ; sans fast : tout le détail (affichage)
function evaluate(ctx,picks,skillFams,fast){
  const {cls}=ctx;
  // carquois : désactivé (aucun bonus) sans arc, arbalète ou fusil ; avec un arc, +30 % de bonus d'objet sur l'arc (q_quiverbowbonus)
  const ranged=picks.some(p=>p.it.type==='Bow'||p.it.type==='Crossbow'||p.it.type==='Gun');
  const off=new Set(picks.filter(p=>p.it.type==='Quiver'&&!ranged));
  const quiv=picks.some(p=>p.it.type==='Quiver'&&!off.has(p));
  const live=picks.filter(p=>!off.has(p));
  let el=0;for(const p of live) el+=p.val;
  const fxs=[];
  const inn=ctx.innate?bestTier(ctx.innate,cls,el):null; if(inn) fxs.push(inn.fx);
  const skills=skillFams.map(f=>bestTier(f,cls,el)).filter(Boolean); for(const s of skills) fxs.push(s.fx);
  for(const p of live){ if(p.sfx) fxs.push(p.it.type==='Idol'?dblFx(p.sfx):p.sfx); if(p.afx) fxs.push(p.afx); } // idole : effet de l'esprit doublé (texte du jeu)
  let critSet=-1,evaSet=-1;for(const f of fxs){if(f.critSet>=0)critSet=f.critSet;if(f.evaSet>=0)evaSet=f.evaSet}
  const T={xp:0,xpToAtk:0,noWeapon:0,atkP:0,defP:0,hpP:0,atk:0,def:0,hp:0,crit:0,critD:0,eva:0,itemP:0,threat:0,thrToAtk:0,shark:0,dino:0,bossA:0,bossD:0,atkPerEl:0,shieldToAtk:0,innateElP:0};
  let anyEl=0;for(const p of live) anyEl+=p.anyVal;
  const conds=[];
  for(const f of fxs){for(let i=0;i<TK.length;i++){const k=TK[i];T[k]+=f[k]} if(f.cond.length) conds.push(...f.cond)}
  const types=new Set(picks.map(p=>p.it.type));
  let ia=0,id=0,ih=0,ie=0,ic=0;const disp=[];
  const chB=[];for(const p of live) if(p.it.chestBon) chB.push(p.it.chestBon); // relique « Tragédie de Midas » : +50 % (anneau) / +25 % (amulette) de bonus aux objets des coffres de la cité d'or, elle-même comprise (code du jeu)
  for(const p of picks){
    if(off.has(p)){disp.push({atk:0,def:0,hp:0,off:1});continue}
    if(T.noWeapon&&p===picks[0]) continue;
    let b=1+T.itemP/100+(p.selfP||0)/100+(quiv&&p.it.type==='Bow'?0.3:0)+chB.reduce((a,c)=>a+(p.it.chest&&p.it.chest.includes(c[0])?c[1]/100:0),0), ba=0,bd=0,bh=0; const bm=p.it.builtElem?1+T.innateElP/100:1; // Sorceguerre : ×1,5 sur tout le bonus (vérifié en jeu)
    for(const c of conds) if(fitsSlot(p.it,c.types)){
      if(c.itemP) b+=c.itemP/100;
      else if(c.stat==='Attack') ba+=c.v/100; else if(c.stat==='Defense') bd+=c.v/100; else if(c.stat==='Health') bh+=c.v/100;
    }
    if(CONDMODE==='mult'){ba=(b)*(ba);bd=b*bd;bh=b*bh}
    if(CONDMODE==='global'){ba=0;bd=0;bh=0}
    if(!fast) disp.push({atk:p.st.atk*(b+ba)*bm,def:p.st.def_*(b+bd)*bm,hp:p.st.hp*(b+bh)*bm});
    ia+=p.st.atk*(b+ba)*bm+(T.shieldToAtk&&p.it.type==='Shield'?p.st.def_*(b+bd)*bm:0); id+=p.st.def_*(b+bd)*bm; ih+=p.st.hp*(b+bh)*bm; ie+=p.eva; ic+=p.crit;
  }
  if(CONDMODE==='global') for(const c of conds) if(!c.itemP&&c.types.some(x=>types.has(x))) T[STATK[c.stat]]+=c.v;
  const threat=cls.threat+T.threat, B=ctx.base, K=ctx.card;
  const atk=(B.atk+ia+T.atk)*(1+(T.atkP+T.atkPerEl*anyEl+T.xpToAtk/100*T.xp)/100)*K*(1+T.thrToAtk/100*threat/100);
  const def=(B.def+id+T.def)*(1+T.defP/100)*K;
  // puissance : bonus conditionnels. Requin ×1/2 et Mundra (boss) ×1/2 : vérifiés sur un Géomancien. Dinosaure (1er tour) ×1/5 : vérifié sur une Sorceguerre (idole) et un Berserker
  const aBr=1+(T.atkP+T.atkPerEl*anyEl+T.xpToAtk/100*T.xp)/100, cAtk=(T.shark/2+T.dino/5+T.bossA/2)/100, atkPw=atk*(aBr+cAtk)/aBr, defPw=def*(1+(T.defP+T.bossD/2)/100)/(1+T.defP/100);
  const hp=(B.hp+ih+T.hp)*(1+T.hpP/100)*K;
  const crit=critSet>=0?critSet:Math.min(100,pct(cls.crit)*100+ic*100+T.crit);
  const cm=cls.critDmg+T.critD/100;
  const eva=evaSet>=0?evaSet:pct(cls.eva)*100+ie*100+T.eva;
  // puissance (ST Central) : voir powerOf
  const pp={n:cls.name,inn,atkPw,defPw,hp,crit,cm,eva,threat,aMod:1+T.atkP/100+cAtk};
  const {power,ap,dp,nEva}=powerOf(pp);
  const nRel=picks.reduce((a,p)=>a+(p.it.relic?1:0),0); // une seule relique par héros (code du jeu : GetCurrentArtifact)
  const score=(ctx.atkOnly? ap : ctx.obj==='threat'? threat*1e9+power : power)-(nRel>1?(nRel-1)*1e15:0); // atkOnly : phase « attaque seule » de la recherche
  if(fast) return {score};
  return {score,power,pp,critSet,evaSet,ap,dp,atk,def,hp,crit,cm,eva,evaShow:eva+nEva,threat,el,anyEl,inn,skills,T,disp,ia,id,ih,aBr,dBr:1+T.defP/100,off:picks.map(p=>off.has(p))};
}

/* ---------- puissance (Character.CalculateRawPower) ; Q : modificateurs de quête (facultatif) ---------- */
function powerOf(P,Q){
  const {n,inn,threat,aMod}=P; let {atkPw,defPw,hp,crit,cm,eva}=P;
  // modificateurs de quête (Character.CalculatePower(ModifiersInfo, QuestData)) : ATQ ×, DEF ×, PV (+, ×), crit +, dégâts crit +, esquive +
  // crit non plafonné à 100 % (Character.CalculateRawPower : ATQ × 0,8 × (1 − crit + crit × dégâts crit), sans limite)
  if(Q){atkPw*=Q.aM*(1+(Q.rab||0)/2);defPw*=Q.dM;hp=(hp+Q.hA)*Q.hM;crit=crit+Q.cB*100;cm+=Q.cmB;eva+=Q.eB*100}
  let ev=eva;
  // Berserker / Jarl : bonus de la compétence innée sous les seuils de PV, comptés à leur multiplicateur moyen (SkillData.GetAverageBuffMultiplier) :
  // (s1−s2)×1 + (s2−s3)×2 + s3×3 ; 75/50/25 % → ×1,5 (vérifié : Berserker Vivy, +40 % ATK → +60 %) ; 80/55/30 % (Jarl, la bête déchaînée) → ×1,65
  const bz=(n==='Berserker'||n==='Jarl')&&inn&&/\+(\d+)% Attack and \+(\d+)% Evasion when HP falls below (\d+)%.*?below (\d+)% HP.*?below (\d+)% HP/i.exec(inn.effect||'');
  const bzM=bz?((+bz[3]-+bz[4])+2*(+bz[4]-+bz[5])+3*+bz[5])/100:0,bzAtk=bz?+bz[1]*bzM/100:0.6,bzEva=bz?+bz[2]*bzM:15;
  if(n==='Berserker'||n==='Jarl') ev=eva+bzEva;
  if(n==='Daimyo') ev=eva+15;
  // Ninja / Sensei : bonus « jusqu'à subir des dégâts » comptés à ×0,5 / ×0,75 (Character.CalculateRawEvasionPower / CalculateCriticalRatePower,
  // SkillData.GetAverageBuffMultiplier, constantes adventurer_ninja/sensei_innate_power_mult) ; vérifié sur Sibyle (Sensei) : 404 746 contre 404 730
  const nb=(n==='Ninja'||n==='Sensei')&&inn&&/\+(\d+)% Evasion and \+(\d+)% Critical Hit Chance until damaged/i.exec(inn.effect||''),nbm=n==='Sensei'?0.75:0.5;
  const nEva=nb?+nb[1]:0,nCrit=nb?+nb[2]:0;
  if(nb) ev=eva+nEva*nbm;
  const e=Math.min(ev,n==='Pathfinder'?78:75)/100,critP=nb?(Q?crit+nCrit*nbm:Math.min(100,crit+nCrit*nbm)):crit;
  let ap=atkPw*(1+critP/100*(cm-1))*0.8;
  if(n==='Berserker'||n==='Jarl') ap*=(aMod+bzAtk)/aMod;
  if(n==='Samurai'||n==='Daimyo') ap+=atkPw*0.15*(cm-1)*0.8;
  if(n==='Dancer'||n==='Acrobat') ap+=atkPw*0.2*Math.min(eva,80)/100*(cm-1);
  if(n==='Conquistador') ap+=atkPw*crit/100*(cm-1)*0.12;
  const dp=threat*hp/(1-e)*0.025+threat*defPw*0.008+hp/(1-e)*5+defPw*1.2;
  // Tisse-Sort (Fateweaver) : « +15 % power bonus » de la compétence innée, compté dans la puissance affichée (vérifié en jeu)
  const pbm=inn&&/\+(\d+)% power bonus/i.exec(inn.effect||'');
  // Chevalier noir / de la mort : « achève tout ennemi sous 10 % de PV » → puissance ×1,10 (vérifié sur R1 : 138 964 = 126 340 × 1,10)
  const exm=inn&&/defeat any enemy below (\d+)% HP/i.exec(inn.effect||'');
  // Chronomancien : 2e essai de la quête → puissance ×1,10 (constante adventurer_chronomancer_innate_power_mult = 0,1 ; vérifié sur Denam : 48 252 × 1,1 = 53 077, jeu 53 074)
  const chm=n==='Chronomancer'&&inn?0.1:0;
  // Seigneur : « protège un allié d'une attaque mortelle » → puissance ×1,05 (constante adventurer_lord_innate_power_mult = 0,05 ;
  // TitansDB : Seigneur niv. 50, 946 200 avec ces stats, soit le calcul sans bonus × 1,05)
  const lom=n==='Lord'&&inn?0.05:0;
  const power=(ap+dp)*(pbm?1+pbm[1]/100:1+chm)*(exm?1+exm[1]/100:1)*(1+lom);
  return {power,ap,dp,nEva};
}

/* ---------- options par emplacement ---------- */
// b domine a : même objet et même élément ; stats, menace, valeur d'élément et chaque effet de l'esprit ≥ ; au moins une valeur > (sinon on garde le premier)
function fxVec(f){if(!f) return null;if(f.cond&&f.cond.length) return null;if((f.critSet??-1)>=0||(f.evaSet??-1)>=0) return null;return f}
function dominates(b,a){
  if(b.val<a.val||b.anyVal<a.anyVal||(b.s.threat||0)<(a.s.threat||0)||(b.selfP||0)<(a.selfP||0)) return false;
  for(const k of ['atk','def_','hp']) if(b.st[k]<a.st[k]-1e-9) return false;
  const fa=a.sfx,fb=b.sfx;
  if(fa||fb){const va=fa?fxVec(fa):{},vb=fb?fxVec(fb):{};if(!va||!vb) return false; // effets conditionnels : pas de comparaison
    for(const k in va) if(typeof va[k]==='number'&&k!=='critSet'&&k!=='evaSet'&&(typeof vb[k]!=='number'||vb[k]<va[k]-1e-9)) return false;
    for(const k in vb) if(typeof vb[k]==='number'&&k!=='critSet'&&k!=='evaSet'&&vb[k]<0) return false}
  // strictement meilleur sur au moins un point, ou identique (le premier de la liste reste)
  let strict=b.val>a.val||b.anyVal>a.anyVal||(b.s.threat||0)>(a.s.threat||0)||(b.selfP||0)>(a.selfP||0)||['atk','def_','hp'].some(k=>b.st[k]>a.st[k]+1e-9);
  if(!strict&&fb){const va=fa||{};for(const k in fb) if(typeof fb[k]==='number'&&k!=='critSet'&&k!=='evaSet'&&fb[k]>(typeof va[k]==='number'?va[k]:0)+1e-9){strict=true;break}}
  if(!strict) return a.s.name>b.s.name; // égalité parfaite : on garde un seul des deux (ordre des noms)
  return true;
}
function buildOptions(ctx){
  const {cls,q,maxT,eT}=ctx;
  const counts=el=>cls.element==='Any'||el===cls.element||(el==='Gold'&&ctx.goldWild);
  const spirits=D.enchants.filter(e=>e.kind==='spirit'&&e.tier<=eT&&e.name!=="Mundra's Spirit"&&srcOk(e.source,ctx));
  spirits.forEach(s=>{s.fxB=s.fxB||parseEffect(s.effect);s.fxP=s.fxP||parseEffect(s.effectPlus)});
  // garder les esprits utiles au combat, plus le meilleur esprit « neutre » (seulement pour ses stats)
  const useful=f=>['atkP','defP','hpP','atk','def','hp','crit','critD','eva','threat','shark','dino','bossA','bossD','selfP'].some(k=>f[k]);
  const neutral=spirits.filter(s=>!useful(s.fxB)&&!useful(s.fxP)).sort((a,b)=>b.tier-a.tier)[0];
  for(let i=spirits.length-1;i>=0;i--){const s=spirits[i];if(!useful(s.fxB)&&!useful(s.fxP)&&s!==neutral) spirits.splice(i,1)}
  const elems=D.enchants.filter(e=>e.kind==='element'&&e.tier<=eT&&srcOk(e.source,ctx));
  const add=(it,e,mult)=>{const o={atk:0,def_:0,hp:0};for(const k of['atk','def_','hp']) if(it[k]>0&&e[k]>0) o[k]=Math.min(e[k]*mult,it[k]*q);return o};
  return cls.slots.map(types=>{
    const opts=[];
    for(const it of D.items){
      if(!fitsSlot(it,types)||it.tier>maxT||!srcOk(it.source,ctx)) continue;
      const aff=affList(it.elemAff);
      // éléments : garder les meilleurs choix distincts
      let ech=[];
      if(it.builtElem){const e=ELEM_BY_NAME[it.builtElem];const v=e?e.value+(BIMODE>=1?elemBonus(e.tier,false):0):0;ech.push({name:it.builtElem+' (intégré)',val:e&&counts(e.element)?v:0,anyVal:v,st:e&&BIMODE>=2?add(it,e,BIMODE===3?2:1):{atk:0,def_:0,hp:0}})}
      else{
        const all=[{name:null,val:0,anyVal:0,st:{atk:0,def_:0,hp:0}}];
        for(const e of elems){const sp=aff.includes(e.element),m=sp||aff.includes('All');const av=e.value+(m?elemBonus(e.tier,!sp):0);all.push({name:e.name,aff:m,val:counts(e.element)?av:0,anyVal:av,st:add(it,e,m?2:1)})}
        const sum=x=>x.st.atk+x.st.def_+x.st.hp*10;
        const byVal=all.slice().sort((a,b)=>b.val-a.val||sum(b)-sum(a));
        const bySt=all.slice().sort((a,b)=>sum(b)-sum(a)||b.val-a.val);
        const byAny=all.slice().sort((a,b)=>b.anyVal-a.anyVal||sum(b)-sum(a));
        ech=[...new Set([byVal[0],bySt[0],byAny[0]])];
      }
      // esprits
      let sch=[];
      if(it.builtSpirit){const s=D.enchants.find(x=>x.name===it.builtSpirit);sch.push({name:it.builtSpirit,threat:0,sfx:s?parseEffect(s.effect):null,st:{atk:0,def_:0,hp:0}})}
      else for(const s of spirits){const plus=it.spiritAff===s.skill;sch.push({name:s.name,plus,threat:plus?s.threatPlus:s.threat,sfx:plus?s.fxP:s.fxB,st:add(it,s,plus?2:1)})}
      if(!sch.length) sch.push({name:null,threat:0,sfx:null,st:{atk:0,def_:0,hp:0}});
      const base=itemBase(it,ctx);
      for(const e of ech){
        // mêmes règles que le mode manuel (affinité ×2/×1,5, limite élément + esprit, esprit intégré)
        const L=sch.map(sp=>makePick(ctx,it.name,it.builtElem?null:e.name,it.builtSpirit?null:sp.name));
        // un esprit « dominé » (stats, menace et effets tous ≤ à ceux d'un autre esprit sur le même objet et le même élément) ne peut pas donner un meilleur build : il est retiré
        for(const a of L) if(!L.some(b=>b!==a&&dominates(b,a))) opts.push(a);
      }
    }
    return opts;
  });
}

/* ---------- recherche ---------- */
function chooseSkills(ctx,picks,greedy){
  const chosen=[];
  for(let k=0;k<ctx.nSlots;k++){
    let best=null;
    for(const f of ctx.fams){ if(chosen.includes(f)) continue;
      const r=evaluate(ctx,picks,[...chosen,f],true);
      if(!best||r.score>best.r.score) best={f,r};
    }
    if(best) chosen.push(best.f);
  }
  if(greedy) return chosen;
  // échanges 1 contre 1 : le choix glouton peut rater une meilleure combinaison
  // (ex. Daimyo niv. 39 : Attaque puissante au lieu de Forme parfaite, +4,4 %)
  let cur=evaluate(ctx,picks,chosen,true).score;
  for(let pass=0;pass<4;pass++){let imp=false;
    for(let i=0;i<chosen.length;i++) for(const f of ctx.fams){ if(chosen.includes(f)) continue;
      const t=chosen.slice();t[i]=f;const sc=evaluate(ctx,picks,t,true).score;if(sc>cur+1e-9){cur=sc;chosen[i]=f;imp=true} }
    if(!imp) break}
  return chosen;
}
function optimise(ctx,opts,start,pairs,maxR=8,greedy=false){
  let picks=start.slice(), skills=chooseSkills(ctx,picks,greedy), cur=evaluate(ctx,picks,skills,true).score;
  const K=12;
  for(let round=0;round<maxR;round++){
    let improved=false;
    // 1) changer un emplacement à la fois
    const tops=[];
    for(let i=0;i<opts.length;i++){
      let bi=picks[i]; const sc=[];
      for(const o of opts[i]){ picks[i]=o; const s=evaluate(ctx,picks,skills,true).score; sc.push([s,o]); if(s>cur+1e-9){cur=s;bi=o;improved=true} }
      picks[i]=bi;
      sc.sort((a,b)=>b[0]-a[0]); tops.push([...new Set(sc.slice(0,K).map(x=>x[1]))]);
    }
    // 2) changer deux emplacements ensemble (sort d'un optimum local)
    if(!improved&&pairs){
      for(let i=0;i<opts.length;i++) for(let j=i+1;j<opts.length;j++){
        const pi=picks[i],pj=picks[j]; let bi=pi,bj=pj;
        for(const a of tops[i]) for(const b of tops[j]){ picks[i]=a;picks[j]=b; const s=evaluate(ctx,picks,skills,true).score; if(s>cur+1e-9){cur=s;bi=a;bj=b;improved=true} }
        picks[i]=bi;picks[j]=bj;
      }
    }
    const ns=chooseSkills(ctx,picks,greedy), sc=evaluate(ctx,picks,ns,true).score;
    if(sc>cur+1e-9){skills=ns;cur=sc;improved=true}
    if(!improved) break;
  }
  if(greedy){const ns=chooseSkills(ctx,picks),sc=evaluate(ctx,picks,ns,true).score;if(sc>cur){skills=ns;cur=sc}}
  return {picks,skills,score:cur};
}

// construit un objet équipé précis (utilisé pour tester un build réel)
// affinité ou intégré : stats ×2 pour un enchantement T14 et plus, ×1,5 en dessous (Abysse T12 : ×1,5, fiche de Ténèbres millénaires), ×1,5 en dessous (vérifié sur Racine de Mornefleche et Décret de Mundra)
// affinité : ×2 seulement si l'enchantement ET l'objet sont au palier 14 ou plus, sinon ×1,5
// (vérifié : Poings en crocs de dragon T13 + Géhenne T14 → +164 DEF ; + Esprit de bahamut T14 → +163 DEF ; Grèves T12 + Géhenne T14 → +164)
const AM=(x,it)=>Math.min(x.tier,it&&it.tier||99)>=14?2:1.5;
// réglages d'un objet du mode manuel / d'un preset : [objet, élément, esprit, qualité, transcendance, starforge]
// transcendance '' = réglage global, '0' à '3' = palier de cet objet ; starforge '' = réglage global, '1' = oui, '0' = non
function gearCtx(ctx,g){const t=g[4],s=g[5];return {...ctx,q:+g[3]||ctx.q,trans:t!=null&&t!==''?+t:ctx.trans,star:s==='1'?true:s==='0'?false:ctx.star}}
function pickOf(ctx,g){const it=ITEM[g[0]];return makePick(gearCtx(ctx,g),g[0],it&&it.builtElem?null:(g[1]||null),it&&it.builtSpirit?null:(g[2]||null))}
const EMPTY_IT={name:'',type:'',tier:0};
function makePick(ctx,itemName,elemName,spiritName){
  if(!itemName){const z={atk:0,def_:0,hp:0};return {it:EMPTY_IT,afx:null,e:{name:null,val:0,anyVal:0,st:z},s:{name:null,threat:0,sfx:null,st:z},val:0,anyVal:0,sfx:null,selfP:0,crit:0,eva:0,st:z,empty:1}} // emplacement vide (mode manuel)
  const {cls,q}=ctx, it=D.items.find(i=>i.name===itemName); if(!it) throw new Error('objet inconnu: '+itemName);
  const counts=el=>cls.element==='Any'||el===cls.element||(el==='Gold'&&ctx.goldWild);
  const add=(e,mult)=>{const o={atk:0,def_:0,hp:0};for(const k of['atk','def_','hp']) if(it[k]>0&&e[k]>0) o[k]=e[k]*mult;return o};
  let e={name:null,val:0,anyVal:0,st:{atk:0,def_:0,hp:0}};
  const en=it.builtElem||elemName;
  if(en){const x=ELEM_BY_NAME[en];const bi=!!it.builtElem;const m=(!bi&&(affList(it.elemAff).includes(x.element)||affList(it.elemAff).includes('All')))||(bi&&BIMODE>=1);
    const sp=bi||affList(it.elemAff).includes(x.element);const av=x.value+(m?elemBonus(x.tier,!sp):0);e={name:en,aff:m&&!bi,val:counts(x.element)?av:0,anyVal:av,st:bi?(BIMODE>=2?add(x,BIMODE===3?AM(x,it):1):{atk:0,def_:0,hp:0}):add(x,m?AM(x,it):(it.builtSpirit?1.5:1))}}
  let s={name:null,threat:0,sfx:null,st:{atk:0,def_:0,hp:0}};
  const sn=it.builtSpirit||spiritName;
  if(sn){const x=D.enchants.find(z=>z.name===sn);const plus=it.spiritAff===x.skill;s={name:sn,plus,threat:plus?x.threatPlus:x.threat,sfx:parseEffect(plus?x.effectPlus:x.effect),st:it.builtSpirit?add(x,AM(x,it)):add(x,plus?AM(x,it):1)}}
  const b=itemBase(it,ctx);
  // élément + esprit : au plus 2 × la stat de base de l'objet (vérifié sur les Sabots du père Fouettard et la Couronne pyroclastique)
  // objet à esprit intégré (Mundra) : élément + esprit au plus égal à la stat de la fiche (base + esprit intégré) — Crâne de Mundra + Oubli : 864 DEF, 97 PV
  for(const k of ['atk','def_','hp']){const cap=it.builtSpirit?b[k]/q+s.st[k]:2*b[k]/q,t=e.st[k]+s.st[k];if(t>cap){const x=t-cap,de=Math.min(x,e.st[k]);e.st={...e.st,[k]:e.st[k]-de};s.st={...s.st,[k]:s.st[k]-(x-de)}}}
  return {it,afx:it.artEffect?parseEffect(it.artEffect):null,e,s,val:e.val,anyVal:e.anyVal,sfx:s.sfx,selfP:(s.sfx&&s.sfx.selfP)||0,crit:b.crit,eva:b.eva,st:{atk:(b.atk+e.st.atk+s.st.atk)*b.P,def_:(b.def_+e.st.def_+s.st.def_)*b.P,hp:(b.hp+e.st.hp+s.st.hp)*b.P}};
}
function packBuild(B){return {g:B.picks.map(p=>[p.it.name,p.e.name?p.e.name.replace(' (intégré)',''):null,p.s.name]),s:B.skills.map(f=>f.tiers[0].name)}}
function unpackBuild(ctx,P){
  const picks=P.g.map(g=>makePick(ctx,...g));
  const skills=P.s.map(n=>FAMS.find(f=>f.tiers[0].name===n)).filter(Boolean);
  return {picks,skills,score:evaluate(ctx,picks,skills).score};
}
// meilleur build d'une classe pour les réglages de ctx (sans affichage) ; null si un emplacement n'a aucun objet
// départs de la recherche : {opts, starts (classés par un passage rapide), full (toujours optimisés en entier)}
function optStarts(ctx){
  const opts=buildOptions(ctx);
  if(opts.some(o=>!o.length)) return null;
  // départs multiples : stats brutes, valeur d'élément max, menace max
  const starts=[
    opts.map(o=>o.reduce((a,b)=>(b.st.atk+b.st.def_+b.st.hp*10>a.st.atk+a.st.def_+a.st.hp*10?b:a))),
    opts.map(o=>o.reduce((a,b)=>(b.val*1e6+b.st.atk+b.st.def_>a.val*1e6+a.st.atk+a.st.def_?b:a))),
    opts.map(o=>o.reduce((a,b)=>(b.s.threat*1e6+b.val*1e3+b.st.def_>a.s.threat*1e6+a.val*1e3+a.st.def_?b:a)))
  ];
  // départs « tout attaque » (ATQ + critique) et « tout défense » : un build mixte reste souvent bloqué d'un côté
  // (ex. Daimyo niv. 100 : build défense 1 068 647 alors qu'un build attaque/critique dépasse 1 200 000 dans le jeu)
  const atkH=o=>o.st.atk*(1+(o.crit||0)*4)+o.val*20, defH=o=>o.st.def_+o.st.hp*10+(o.eva||0)*2e4+o.val*20;
  const atkStart=opts.map(o=>o.reduce((a,b)=>atkH(b)>atkH(a)?b:a)), defStart=opts.map(o=>o.reduce((a,b)=>defH(b)>defH(a)?b:a));
  starts.push(defStart);
  const spNames=[...new Set(opts.flat().map(o=>o.s.name))];
  const rank=n=>{const o=opts.flat().filter(x=>x.s.name===n);return o.length};
  for(const n of spNames.filter(n=>n&&/Leviathan|Tomb|Kraken|Chimera|Behemoth|Eagle|Carbuncle|Krampus|Mammoth|Titan|Bahamut|Griffin|Ouroboros/.test(n)))
    starts.push(opts.map(o=>{const c=o.filter(x=>x.s.name===n);const pool=c.length?c:o;return pool.reduce((a,b)=>(b.st.atk+b.st.def_+b.st.hp*10+b.val*50>a.st.atk+a.st.def_+a.st.hp*10+a.val*50?b:a))}));
  // départs « reliques à bonus de coffre » (Anneau / Amulette de Midas) : la relique + les objets du même coffre ensemble.
  // Un seul changement à la fois ne trouve pas cette paire (la Cloche sans Midas, ou Midas sans la Cloche, sont moins bons).
  const heur=o=>o.st.atk+o.st.def_+o.st.hp*10+o.val*50;
  const chestStarts=[];
  for(let i=0;i<opts.length;i++) for(const rel of [...new Set(opts[i].filter(o=>o.it.chestBon).map(o=>o.it.name))]){
    const src=opts[i].find(o=>o.it.name===rel).it.chestBon[0];
    chestStarts.push(opts.map((o,j)=>{const pool=j===i?o.filter(x=>x.it.name===rel):o.filter(x=>x.it.chest&&x.it.chest.includes(src)&&!x.it.relic);return (pool.length?pool:o.filter(x=>!x.it.relic)).reduce((a,b)=>heur(b)>heur(a)?b:a)}));
  }
  // full : départs toujours optimisés en entier ; « tout attaque » une 2e fois avec le choix glouton des compétences
  // (chemin de recherche différent : ex. Daimyo niv. 100, l'un ou l'autre trouve le meilleur selon les réglages)
  return {opts,starts,full:[{s:atkStart},{s:atkStart,greedy:true}].concat(chestStarts.map(c=>({s:c})))};
}
// finition : changer une compétence et, en même temps, les éléments et esprits des mêmes objets.
// La recherche change les compétences OU les enchantements, jamais les deux ensemble
// (ex. Chevalier de la mort niv. 50 : Tout naturel → Attaque puissante avec d'autres esprits : 1 118 739 → 1 119 983)
function polish(ctx,opts,B){
  const same=opts.map((o,k)=>o.filter(x=>x.it===B.picks[k].it));let top=B;
  for(let i=0;i<B.skills.length;i++) for(const f of ctx.fams){
    if(B.skills.includes(f)) continue;
    const sk=B.skills.slice();sk[i]=f;const picks=B.picks.slice();let cur=evaluate(ctx,picks,sk,true).score;
    for(let r=0;r<2;r++){let imp=false;
      for(let k=0;k<same.length;k++){let bi=picks[k];for(const o of same[k]){picks[k]=o;const v=evaluate(ctx,picks,sk,true).score;if(v>cur+1e-9){cur=v;bi=o;imp=true}}picks[k]=bi}
      if(!imp) break}
    if(cur>top.score+1e-9) top={picks,skills:sk,score:cur};
  }
  if(top===B) return B;
  const r=optimise(ctx,opts,top.picks,true,8);return r.score>top.score?r:top;
}
function optimiseBuild(ctx){
  const S=optStarts(ctx);if(!S) return null;const {opts,starts,full}=S;
  let best=null;
  const quick=starts.map(s=>optimise(ctx,opts,s,false,1)).sort((a,b)=>b.score-a.score);
  // départ « attaque seule » : d'abord le meilleur build pour la part attaque de la puissance (objets + compétences),
  // puis la recherche normale. Sinon la recherche glisse vers un build défense, un pas à la fois
  // (ex. Mercenaire niv. 50 : build défense 750 221 ; build attaque avec Faux de l'Étalon 792 086, comme TitansDB)
  const atk=optimise({...ctx,atkOnly:true},opts,S.full[0].s,false,4);
  for(const q of quick.slice(0,2).map(x=>({s:x.picks})).concat(full,[{s:atk.picks}])){const r=optimise(ctx,opts,q.s,true,8,!!q.greedy);if(!best||r.score>best.score)best=r}
  return polish(ctx,opts,best);
}
// contexte de calcul à partir de réglages simples (page, Web Worker ou Node.js)
// p : {cls (nom), lvl, bAtk, bDef, bHp ('' = estimation), sAtk, sDef, sHp, cardLv, trans, star, qual, enchTier, obj, src:{craft,chest,premium}}
function makeCtxFrom(p){
  const cls=D.classes.find(c=>c.name===p.cls)||D.classes[0], lvl=Math.max(1,Math.min(100,+p.lvl||1));
  const maxT=maxTierFor(lvl);
  let nSlots=cls.skillUnlock.filter(l=>l<=lvl).length; if(cls.promoted&&lvl>=100) nSlots++; // 5e emplacement au Paragon 50
  // stats de base (données du jeu) : niveau 1 → 40 en courbe ((L−1)/39)^1,55 (vérifiée sur 3 héros), 40 → 50 et Paragon 1 → 50 en linéaire ; + graines (+4 ATK, +4 DEF, +1 PV)
  const curve=a=>{const [v1,v40,v50,v100]=a; if(lvl<=40) return v1+(v40-v1)*Math.pow((lvl-1)/39,1.55);
    if(lvl<=50) return v40+(v50-v40)*(lvl-40)/10; return v100? v50+(v100-v50)*(lvl-50)/50 : v50;};
  const est={atk:Math.round(curve(cls.grow.atk)),def:Math.round(curve(cls.grow.def)),hp:Math.round(curve(cls.grow.hp))};
  const num=(v,d)=>v===''||v==null?d:Math.max(0,+v);
  const sd=v=>Math.max(0,Math.min(80,+v||0));
  const base={atk:num(p.bAtk,est.atk)+4*sd(p.sAtk),def:num(p.bDef,est.def)+4*sd(p.sDef),hp:num(p.bHp,est.hp)+sd(p.sHp)};
  const cardLv=+p.cardLv||0, card=[1,1.05,1.10,1.25][cardLv];
  const src=p.src||{craft:true,chest:true,premium:true};
  return {cls,lvl,maxT,base,card,cardLv,src,est,trans:+p.trans||0,star:!!p.star,q:+p.qual||1,eT:+p.enchTier||16,goldWild:false,obj:p.obj||'power',nSlots,
    innate:FAMS.find(f=>f.type==='Innate'&&f.tiers.some(s=>eligible(s,cls))),
    fams:FAMS.filter(f=>f.type==='Hero'&&f.tiers.some(s=>eligible(s,cls)))};
}
// clé d'un résultat stocké (mêmes champs que les versions précédentes : les builds pré-calculés restent valides)
function settingsKeyOf(ctx){return JSON.stringify([ctx.cls.name,ctx.obj,ctx.lvl,ctx.q,ctx.trans,ctx.star,ctx.eT,ctx.goldWild,ctx.src.craft,ctx.src.chest,ctx.src.premium,ctx.base,ctx.card,ctx.cardLv])}
return {fitsSlot,FORMULA,ITEM,srcOk,maxTierFor,affList,elemBonus,itemBase,ELEM_BY_NAME,STATK,parseEffect,eligible,FAMS,bestTier,dblFx,evaluate,powerOf,buildOptions,chooseSkills,optimise,AM,gearCtx,pickOf,EMPTY_IT,makePick,packBuild,unpackBuild,optStarts,optimiseBuild,makeCtxFrom,settingsKeyOf,
  setModes:(u,c,bi)=>{if(u!=null) UPMODE=u;if(c!=null) CONDMODE=c;if(bi!=null) BIMODE=bi},modes:()=>({u:UPMODE,c:CONDMODE,b:BIMODE})};
}
if(typeof module!=='undefined') module.exports={stcCore};
