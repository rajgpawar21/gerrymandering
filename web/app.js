const $=id=>document.getElementById(id);
const RUNS=1000, OPPORTUNITIES=200, START=2026, END=2226;
function mulberry32(seed){return function(){let t=seed+=0x6D2B79F5;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
function percentile(sorted,p){return sorted[Math.min(sorted.length-1,Math.max(0,Math.floor((sorted.length-1)*p)))];}
function simulate(){
 const p0=+$('prob').value/100, turnout=+$('turnout').value/100, approval=+$('approval').value/100, interval=+$('interval').value, target=+$('year').value, seed=+$('seed').value||0;
 const level=$('level').value, threshold=level==='mla'?Math.min(approval,.50):approval;
 const A=+$('factorA').value,B=+$('factorB').value,C=+$('factorC').value;
 const p=Math.max(0,Math.min(1,p0*A*B*C));
 const maxCycles=Math.floor((END-START)/interval), targetCycle=Math.floor((target-START)/interval);
 const snapshots=Array.from({length:maxCycles+1},()=>[]);
 for(let run=0;run<RUNS;run++){
   const random=mulberry32((seed+Math.imul(run+1,0x9E3779B1))>>>0);
   let switched=0;const changed=new Uint8Array(OPPORTUNITIES);
   snapshots[0].push(0);
   for(let cycle=1;cycle<=maxCycles;cycle++){
     for(let cell=0;cell<OPPORTUNITIES;cell++){
       if(!changed[cell] && random()<p && turnout>=+$('turnout').value/100){
         // Conditional support among valid ballots: broad illustrative heterogeneity.
         const support=.35+random()*.65;
         if(support>=threshold){changed[cell]=1;switched++;}
       }
     }
     snapshots[cycle].push(100*switched/OPPORTUNITIES);
   }
 }
 const summary=snapshots[targetCycle].slice().sort((a,b)=>a-b);
 $('median').textContent=percentile(summary,.5).toFixed(1)+'%';
 $('range').textContent=percentile(summary,.1).toFixed(1)+'–'+percentile(summary,.9).toFixed(1)+'%';
 $('threshold').textContent=(threshold*100).toFixed(0)+'%';
 $('thresholddesc').textContent='Valid votes · '+(level==='mp'?'MP':'MLA')+' layer';
 $('runinfo').textContent=RUNS.toLocaleString()+' / '+seed;
 $('probout').textContent=(p0*100).toFixed(0)+'%';$('turnoutout').textContent=(turnout*100).toFixed(0)+'%';
 $('approvalout').textContent=(threshold*100).toFixed(0)+'%';$('intervalout').textContent=interval+' years';
 $('yearout').textContent=START+targetCycle*interval;$('seedout').textContent=seed;
 $('aout').textContent=A.toFixed(2)+'×';$('bout').textContent=B.toFixed(2)+'×';$('cout').textContent=C.toFixed(2)+'×';
 window.__lastSnapshots=snapshots;window.__lastInterval=interval;drawFan(snapshots,interval);
 if(window.refreshCandidateInterfaces)window.refreshCandidateInterfaces();
}
function drawFan(snapshots,interval){
 const canvas=$('fan'),ctx=canvas.getContext('2d'),w=canvas.clientWidth||800,h=220,dpr=window.devicePixelRatio||1;
 canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);ctx.clearRect(0,0,w,h);
 const stats=snapshots.map(arr=>{const s=arr.slice().sort((a,b)=>a-b);return [percentile(s,.1),percentile(s,.5),percentile(s,.9)];});
 const left=42,right=12,top=16,bottom=28,pw=w-left-right,ph=h-top-bottom;
 ctx.strokeStyle='#33445a';ctx.lineWidth=1;ctx.fillStyle='#9aabc0';ctx.font='10px system-ui';
 for(let t=0;t<=100;t+=25){const y=top+ph*(1-t/100);ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(w-right,y);ctx.stroke();ctx.fillText(t+'%',5,y+3);}
 const x=i=>left+pw*i/Math.max(1,stats.length-1),y=v=>top+ph*(1-v/100);
 ctx.beginPath();stats.forEach((s,i)=>i?ctx.lineTo(x(i),y(s[2])):ctx.moveTo(x(i),y(s[2])));for(let i=stats.length-1;i>=0;i--)ctx.lineTo(x(i),y(stats[i][0]));ctx.closePath();ctx.fillStyle='rgba(97,214,196,.16)';ctx.fill();
 ctx.beginPath();stats.forEach((s,i)=>i?ctx.lineTo(x(i),y(s[1])):ctx.moveTo(x(i),y(s[1])));ctx.strokeStyle='#61d6c4';ctx.lineWidth=2;ctx.stroke();
 ctx.fillText('2026',left,h-7);ctx.fillText('2226',w-45,h-7);
}
['prob','turnout','approval','interval','year','level','seed','factorA','factorB','factorC'].forEach(id=>$(id).addEventListener('input',simulate));
$('run').addEventListener('click',simulate);
$('reset').addEventListener('click',()=>{$('prob').value=10;$('turnout').value=50;$('approval').value=75;$('interval').value=10;$('year').value=2026;$('level').value='mp';$('seed').value=42;$('factorA').value=1;$('factorB').value=1;$('factorC').value=1;simulate();});
window.addEventListener('resize',()=>drawFan(window.__lastSnapshots||[[0]],window.__lastInterval||10));
simulate();