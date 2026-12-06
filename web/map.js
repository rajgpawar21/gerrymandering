/* Real-source constituency map. Candidate interfaces are highlighted, not reassigned. */
(function(){
 const map=L.map('map',{preferCanvas:true,scrollWheelZoom:true}).setView([22.5,79],4);
 L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',{attribution:'© OpenStreetMap contributors © CARTO',maxZoom:18}).addTo(map);
 let polygons=null, candidates=null, active='pc';
 const pcUrl='https://raw.githubusercontent.com/yashveeeeeeer/india-geodata/main/data/electoral/parliamentary-constituencies/national/india_pc_2019_simplified.geojson';
 const acBase='https://raw.githubusercontent.com/Marma-Fintech-Organization/india-electoral-boundaries/main/data/states/ka/ac/';
 function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
 function props(f){return f.properties||{};}
 function name(f){const p=props(f);return p.pc_name||p.PC_NAME||p.PC_Name||p.pcName||p.acName||p.AC_NAME||p.NAME||p.name||f.id||'Constituency';}
 function featureStyle(f){return {color:'#6bb9b1',weight:0.8,opacity:.88,fillColor:'#29485b',fillOpacity:.25};}
 function makeCandidates(fc,seed){
   const random=rng(seed), edges=new Map(), lines=[];
   const keyPoint=p=>p[0].toFixed(4)+','+p[1].toFixed(4);
   fc.features.forEach(f=>{
     const g=f.geometry;if(!g)return;
     const polys=g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];
     polys.forEach(poly=>poly.forEach(ring=>{
       for(let i=1;i<ring.length;i++){
         const a=ring[i-1],b=ring[i],ka=keyPoint(a),kb=keyPoint(b),key=ka<kb?ka+'|'+kb:kb+'|'+ka;
         if(!edges.has(key))edges.set(key,{a,b,count:0,source:name(f)});
         edges.get(key).count++;
       }
     }));
   });
   // Only exact shared edges are eligible for this first-pass interface overlay.
   edges.forEach(e=>{if(e.count>1&&random()<Math.max(.006,(+(document.getElementById('prob')?.value||10)/100)*.18)){
           const midLat=(e.a[1]+e.b[1])/2, cos=Math.max(.25,Math.cos(midLat*Math.PI/180));
           const dx=(e.b[0]-e.a[0])*cos,dy=e.b[1]-e.a[1],len=Math.hypot(dx,dy)||1;
           const offset=.006*(random()<.5?-1:1),ox=(-dy/len)*offset/cos,oy=(dx/len)*offset;
           lines.push({type:'Feature',properties:{candidate:true,source:e.source},geometry:{type:'LineString',coordinates:[[e.a[0]+ox,e.a[1]+oy],[e.b[0]+ox,e.b[1]+oy]]}});
         }});
   return {type:'FeatureCollection',features:lines};
 }
 function render(fc,label,seed){
   if(polygons)map.removeLayer(polygons);if(candidates)map.removeLayer(candidates);
   polygons=L.geoJSON(fc,{style:featureStyle,onEachFeature:(f,l)=>l.bindPopup('<b>'+name(f)+'</b><br>'+Object.entries(props(f)).slice(0,8).map(([k,v])=>'<small>'+k+': '+v+'</small>').join('<br>'))}).addTo(map);
   const lineData=makeCandidates(fc,seed);
   candidates=L.geoJSON(lineData,{style:{color:'#f0b45f',weight:3,opacity:.95,dashArray:'5 5'}}).addTo(map);
   if(polygons.getBounds().isValid())map.fitBounds(polygons.getBounds(),{padding:[12,12]});
   document.getElementById('mapcaption').textContent=fc.features.length.toLocaleString()+' constituency features · '+label+' · amber = seeded boundary-shift preview (not reassigned)';
   document.getElementById('maptitle').textContent=label.toUpperCase();
 }
 async function load(){
   const kind=document.getElementById('maplayer').value, seed=+(document.getElementById('seed')?.value||42); active=kind;
   document.getElementById('mapcaption').textContent='Fetching boundary geometry…';
   try{
     if(kind==='pc'){
       const res=await fetch(pcUrl);if(!res.ok)throw Error('Parliamentary GeoJSON unavailable ('+res.status+')');
       const data=await res.json();render(data,'Lok Sabha · DataMeet 2019 / India Geodata',seed);
     }else{
       const nums=Array.from({length:224},(_,i)=>i+1);let feats=[],done=0;
       for(let start=0;start<nums.length;start+=12){
         const batch=await Promise.all(nums.slice(start,start+12).map(async n=>{
           try{const r=await fetch(acBase+n+'.geojson');if(!r.ok)return null;return await r.json();}catch(e){return null;}
         }));
         feats.push(...batch.filter(Boolean).map(x=>x.type==='FeatureCollection'?x.features[0]:x));
         done=Math.min(start+12,224);document.getElementById('mapcaption').textContent='Loading Karnataka Assembly geometry · '+done+'/224 files…';
       }
       if(!feats.length)throw Error('Assembly GeoJSON could not be loaded');
       render({type:'FeatureCollection',features:feats},'Karnataka Assembly · community GeoJSON',seed);
     }
   }catch(e){document.getElementById('mapcaption').textContent='Map load error: '+e.message+' · Try again or switch layer.';}
 }
 document.getElementById('loadmap').addEventListener('click',load);
 document.getElementById('maplayer').addEventListener('change',load);
 window.addEventListener('load',()=>setTimeout(load,250));
 window.refreshCandidateInterfaces=()=>{if(polygons){const fc=polygons.toGeoJSON();render(fc,active==='pc'?'Lok Sabha · DataMeet 2019 / India Geodata':'Karnataka Assembly · community GeoJSON',+(document.getElementById('seed').value||42));}};
})();