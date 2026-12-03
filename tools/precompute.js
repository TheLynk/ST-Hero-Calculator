// pré-calcul des meilleurs builds avec Node.js (sans navigateur), sur plusieurs cœurs
// usage : node tools/precompute.js <sortie precomp.json> [nombre de cœurs] [--data données.json]
//   sans --data : les données sont téléchargées depuis le Google Sheet (Internet nécessaire), comme la page
//   variable ONLY=Classe1,Classe2 : ne calcule que ces classes
// Même code de calcul que la page (tools/src/core.js) : résultats identiques.
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),os=require('os');
const {Worker,isMainThread,parentPort,workerData}=require('worker_threads');
const SRC=path.join(__dirname,'src');
const rd=n=>fs.readFileSync(path.join(SRC,n),'utf8');
function load(){ // charge sheet.js et core.js dans un contexte isolé
  const cx={console,setTimeout,clearTimeout,fetch};vm.createContext(cx);
  vm.runInContext(rd('sheet.js')+'\n;this.extractSheet=extractSheet;this.enrich=enrich;this.dataVersion=dataVersion;this.sheetVersionOf=sheetVersionOf;this.onlineDate=onlineDate;this.addRecent=addRecent;this.SHEETS=SHEETS;this.SHEET_ID=SHEET_ID;',cx);
  vm.runInContext(rd('core.js')+'\n;this.stcCore=stcCore;',cx);
  return cx;
}
// réglages par défaut de la page (onglet Héros)
const DEF={bAtk:'',bDef:'',bHp:'',sAtk:80,sDef:80,sHp:80,cardLv:3,trans:3,star:true,qual:3,enchTier:16,src:{craft:true,chest:true,premium:true}};
// réglages par défaut de l'équipe théorique et du roster polyvalent (onglet Équipe et quêtes) : niveau 50, légendaire, T14, 40 graines, sans transcendance ni starforge, carte niv. 1
const DEFT={bAtk:'',bDef:'',bHp:'',sAtk:40,sDef:40,sHp:40,cardLv:1,trans:0,star:false,qual:3,enchTier:14,src:{craft:true,chest:true,premium:true}};

if(!isMainThread){ // ----- travailleur : un cœur -----
  const cx=load(),C=cx.stcCore(JSON.parse(workerData.D));
  parentPort.on('message',t=>{
    const ctx=C.makeCtxFrom({...(t.theo?DEFT:DEF),cls:t.cls,lvl:t.lvl,obj:t.obj}),B=C.optimiseBuild(ctx);
    parentPort.postMessage({t,key:C.settingsKeyOf(ctx),build:B?C.packBuild(B):null});
  });
  return;
}
(async()=>{ // ----- programme principal -----
  const args=process.argv.slice(2),di=args.indexOf('--data');
  const dataFile=di>=0?args.splice(di,2)[1]:null;
  const out=args[0]||path.join(SRC,'precomp.json');
  const N=Math.max(1,+args[1]||Math.max(1,os.cpus().length-1));
  const cx=load(),GM=JSON.parse(rd('game.json'));
  let D;
  if(dataFile){D=cx.enrich(JSON.parse(fs.readFileSync(dataFile,'utf8')),GM);console.log('Données :',dataFile)}
  else{ // Google Sheet : même requête que la page (gviz), lue en texte
    const T={};
    for(const [n,h] of cx.SHEETS){
      process.stdout.write('Téléchargement '+n+'… ');
      const url=`https://docs.google.com/spreadsheets/d/${cx.SHEET_ID}/gviz/tq?tqx=out:json;responseHandler:cb&headers=${h}&sheet=${encodeURIComponent(n)}&_=${Date.now()}`;
      const txt=await (await fetch(url)).text(),a=txt.indexOf('cb('),r=JSON.parse(txt.slice(a+3,txt.lastIndexOf(')')));
      if(!r||r.status!=='ok') throw new Error('réponse invalide : '+n);
      T[n]={rows:r.table.rows.map(x=>(x.c||[]).map(c=>c==null?null:(c.v!=null?c.v:(c.f!=null?c.f:null)))),labels:r.table.cols.map(c=>c.label)};
      console.log('ok');
    }
    D=cx.enrich(cx.extractSheet(T,GM),GM);
  }
  // objets récents : date d'une horloge en ligne (comme la page) ; hors ligne, date de l'ordinateur
  const loc=new Date().toISOString().slice(0,10),TD=await cx.onlineDate(loc);
  D=cx.addRecent(D,GM,TD.date);
  console.log('Date du jour          :',TD.date,TD.online?'(horloge en ligne)':'(HORS LIGNE : date de l\'ordinateur)','·',D.items.filter(i=>i.gf).length,'objets récents ajoutés');
  const DV=cx.dataVersion(D),FORMULA=cx.stcCore(JSON.parse(JSON.stringify(D))).FORMULA,version=DV+'-'+FORMULA;
  const sv=D.sheetVersion||'',vOf=k=>(sv.match(new RegExp(k+': v([\\d.]+)'))||[])[1]||'?';
  console.log('Version du pré-calcul :',version,'(données + formule de calcul)');
  console.log('Google Sheet          : v'+vOf('spreadsheet')+' (rempli avec le jeu v'+vOf('client')+')');
  console.log('Fichiers du jeu       : v'+(GM.ver||'?')+' (icônes et noms lus dans le jeu)');
  const ONLY=(process.env.ONLY||'').split(',').filter(Boolean);
  const tasks=[];
  for(const c of D.classes){if(ONLY.length&&!ONLY.includes(c.name)) continue;for(const obj of ['power','threat']) for(const lvl of (c.promoted?[50,100]:[40,50])) tasks.push({cls:c.name,obj,lvl})}
  for(const c of D.classes){if(ONLY.length&&!ONLY.includes(c.name)) continue;if(c.slots&&c.slots.length) tasks.push({cls:c.name,obj:'power',lvl:50,theo:1})} // équipe théorique / roster
  // reprise : résultats déjà calculés pour la même version
  const part=out+'.part';let builds={};
  try{const P=JSON.parse(fs.readFileSync(part,'utf8'));if(P.version===version){builds=P.builds;console.log('Reprise :',Object.keys(builds).length,'builds déjà calculés')}}catch(e){}
  const doneT=new Set(Object.values(builds).map(b=>b._t&&b._t.join('|')).filter(Boolean));
  const todo=tasks.filter(t=>!doneT.has([t.cls,t.obj,t.lvl,t.theo?'T':''].join('|')));
  console.log(`${tasks.length} builds, ${todo.length} à calculer, ${N} cœur(s)`);
  const t0=Date.now();let n=0;const Dj=JSON.stringify(D);
  let W=[];
  await new Promise((ok,ko)=>{
    if(!todo.length) return ok();
    let left=todo.length,next=0;
    W=Array.from({length:Math.min(N,todo.length)},()=>{const w=new Worker(__filename,{workerData:{D:Dj}});
      const feed=()=>{if(next<todo.length) w.postMessage(todo[next++]);else w.terminate()};
      w.on('message',m=>{if(m.build){m.build._t=[m.t.cls,m.t.obj,m.t.lvl,m.t.theo?'T':''];builds[m.key]=m.build}
        n++;const s=(Date.now()-t0)/1000;console.log(`[${n}/${todo.length}] ${m.t.cls} ${m.t.obj} ${m.t.lvl} · ${Math.round(s)} s`);
        fs.writeFileSync(part,JSON.stringify({version,builds}));
        if(--left===0) ok(); else feed()});
      w.on('error',ko);feed();return w});
  });
  const clean={};for(const [k,b] of Object.entries(builds)){const {_t,...r}=b;clean[k]=r}
  fs.writeFileSync(out,JSON.stringify({version,builds:clean}));
  try{fs.unlinkSync(part)}catch(e){}
  console.log('builds',Object.keys(clean).length,'·',Math.round((Date.now()-t0)/1000),'s →',out);
  await Promise.all(W.map(w=>w.terminate())); // ferme le dernier travailleur, sinon Node ne se termine jamais
  process.exit(0);
})().catch(e=>{console.error('ERREUR :',e.message);process.exit(1)});
