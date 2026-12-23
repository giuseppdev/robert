const fs=require('fs'), vm=require('vm'); const ctx={window:{}}; vm.createContext(ctx);
for(const f of ['data/config.js','data/countries.js']) vm.runInContext(fs.readFileSync(require('path').join(__dirname,'..',f),'utf8'),ctx);
const C=ctx.window.CONFIG, CO=ctx.window.GAME_DATA.countries;
const R=6371, rad=x=>x*Math.PI/180;
const dist=(a,b)=>{const dl=rad(b.lat-a.lat),dn=rad(b.lon-a.lon),h=Math.sin(dl/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h));};
const mult=s=>Math.min(C.moltiplicatore.max,1+C.moltiplicatore.incremento*Math.floor(s/C.moltiplicatore.ogniGiuste));
const rnd=n=>Math.floor(Math.random()*n);
function rush(sk){ // sk 0..1
  let left=C.rush.tempo,found=0,score=0,streak=0;
  while(left>0&&found+0<180){
    const p1=Math.max(.12,1-found/12),p3=Math.min(.55,Math.max(0,(found-6)/22)),r=Math.random(),lv=r<p1?1:(r<p1+(1-p1-p3)?2:3);
    const think=(7.5-5*sk)*(lv===1?.7:lv===2?1:1.5)*(0.6+Math.random()*.8);
    left-=think; if(left<=0)break;
    const acc=Math.min(.98,(0.35+0.62*sk)*(lv===1?1.08:lv===2?1:.82));
    if(Math.random()<acc){ score+=Math.round(C.rush.punti*C.rush.livelli[lv-1]*mult(streak)); streak++; found++; left=Math.min(C.rush.tempoMax,left+C.rush.bonus);} else { streak=0; left-=C.rush.penalita+1.7; }
  }
  return {found,score};
}
function game(sk){
  let hearts=C.cuori,fuel=C.carburanteIniziale,score=0,streak=0,stops=0,visited=[],pos={lat:-90,lon:0},last=null,giro=1;
  const g=Math.min(.99,.35+.65*sk), c=Math.min(.99,.2+.7*sk);
  while(hearts>0&&stops<400){
    let pool=CO.filter(x=>!visited.includes(x.id)&&x.id!==last); if(pool.length<3){visited=[];giro++;pool=CO.filter(x=>x.id!==last);}
    pool=pool.map(x=>{const km=dist(pos,x);return{x,km,cost:Math.max(C.consumoMinimo,Math.round(km/C.kmPerCarburante)),bonus:Math.round(km/C.km.perPunto)};}).sort((a,b)=>a.km-b.km);
    if(pool[0].cost>fuel){hearts--;fuel=Math.max(C.carburanteEmergenza,pool[0].cost);continue;}
    const t=Math.floor(pool.length/3),gr=[pool.slice(0,t),pool.slice(t,2*t),pool.slice(2*t)],opts=gr.map(a=>a[rnd(a.length)]);
    const ok=opts.filter(o=>o.cost<=fuel); const o=ok[rnd(ok.length)]||pool[0];
    fuel-=o.cost; const qt=Math.max(C.tempoMinimo,C.tempoDomanda-stops);
    if(Math.random()<C.eventiVolo.probabilita){ if(Math.random()<.5)fuel=Math.max(0,fuel-C.eventiVolo.turbolenza); else fuel=Math.min(C.carburanteMax,fuel+C.eventiVolo.aurora); }
    const tb=()=>Math.round(qt*(.25+Math.random()*.5)*C.bonusTempoPerSecondo);
    if(Math.random()<g){ score+=Math.round((C.puntiGeo+o.bonus+tb())*mult(streak)); streak++; if(streak%C.cuoreOgniGiuste===0&&hearts<C.cuori)hearts++;
      if(Math.random()<c){ score+=Math.round((C.puntiChimica+tb())*mult(streak)); streak++; fuel=Math.min(C.carburanteMax,fuel+C.pienoChimica); if(streak%C.cuoreOgniGiuste===0&&hearts<C.cuori)hearts++; } else streak=0;
    } else { streak=0; hearts--; if(hearts>0&&Math.random()<c){ /* dopo l'errore si prosegue comunque con la chimica? no: atterra e basta */ } }
    visited.push(o.x.id); last=o.x.id; pos={lat:o.x.lat,lon:o.x.lon}; stops++;
  }
  const r=rush(sk); return {score:score+r.score,adv:score,stops,found:r.found,rs:r.score};
}
const N=4000, q=(a,p)=>a[Math.floor(p*(a.length-1))];
console.log('skill  stops(med)  adv(p10/med/p90)  rush found(med)  total(p10/p25/med/p75/p90)');
const all={};
for(const sk of [.2,.4,.55,.7,.85,.95]){
  const rs=[];for(let i=0;i<N;i++)rs.push(game(sk)); all[sk]=rs;
  const f=k=>rs.map(r=>r[k]).sort((a,b)=>a-b);
  console.log(sk.toFixed(2),'  ',q(f('stops'),.5),'  ',[.1,.5,.9].map(p=>q(f('adv'),p)).join('/'),'  ',q(f('found'),.5),'  ',[.1,.25,.5,.75,.9].map(p=>q(f('score'),p)).join('/'));
}
