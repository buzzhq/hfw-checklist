
(function(){
var D=window.HFW,W=window.HFW_WAY.way;
var KEY='hfw.v1';
var S={ticks:{},owned:{},level:{},prog:'',f:{q:'',inc:false,own:false,kind:'',noCommon:true}};
try{var raw=localStorage.getItem(KEY);if(raw){var o=JSON.parse(raw);for(var k in o)S[k]=o[k];if(!S.f)S.f={q:'',inc:false,own:false,kind:'',noCommon:true};}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function rc(r){return String(r||'').replace(/\s/g,'');}
var items=D.items,byId={};items.forEach(function(i){byId[i.id]=i;});
var COMMON={'Metal Shards':1,'Braided Wire':1,'Sturdy Hardplate':1};
// usage index
var usedBy={};
items.forEach(function(it){it.levels.forEach(function(l){l.mats.forEach(function(m){(usedBy[m[0]]=usedBy[m[0]]||[]).push({id:it.id,rank:l.rank,q:m[1]});});});});
function tk(id,r,n){return id+'|'+r+'|'+n;}
function lvlDone(it,r){return (S.level[it.id]||0)>=r;}
function matDone(it,r,n){return lvlDone(it,r)||!!S.ticks[tk(it.id,r,n)];}
function lvlComplete(it,l){if(lvlDone(it,l.rank))return true;return l.mats.every(function(m){return !!S.ticks[tk(it.id,l.rank,m[0])];});}
function itemProgress(it){var d=0;it.levels.forEach(function(l){if(lvlComplete(it,l))d++;});return d;}
var open={grp:{},it:{},way:{},sh:{},wh:{}};
var ST=['early','mid','late','post'];
function fit(it){if(!S.prog)return '';var p=ST.indexOf(S.prog),s=ST.indexOf(it.stage);if(s<p-1)return '<span class="chip skip" title="Heuristic from rarity/stage">may be outgrown</span>';if(s>p+1)return '<span class="chip" title="Heuristic from rarity/stage">later-game gear</span>';return '<span class="chip worth" title="Heuristic from rarity/stage">fits now</span>';}
function link(u,t){return u?'<a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(t||'source')+'</a>':'';}
function machNames(n){var m=D.mats[n];if(!m)return [];var out=[];if(m.machine&&W[m.machine])return [m.machine];(m.droppers||[]).forEach(function(d){var c=d.replace(/ \(Apex only\)/,'');if(out.indexOf(c)<0)out.push(c);});if(!out.length&&m.machine)out.push(m.machine);return out;}
function machInfo(name){for(var i=0;i<D.mach.length;i++)if(D.mach[i].name.toLowerCase()===name.toLowerCase())return D.mach[i];return null;}
function wayCard(n){
 var m=D.mats[n]||{},ub=usedBy[n]||[];var h='<div class="way"><h5>'+esc(n)+' <span class="small">· '+esc(m.cat||'')+(m.rarity?' · '+esc(m.rarity):'')+'</span></h5>';
 if(COMMON[n]){h+='<p>Common drop from almost every machine and from crates/chests; no single spot needed.</p>';}
 else if(/^Greenshine|^Brimshine/.test(n)){h+='<p>Fixed world pickups (not dropped by machines). '+link(m.g8,'See the map on Game8')+'.</p>';}
 else{
  var ms=machNames(n);
  if(ms.length){h+='<p><b>Drops from:</b> '+ms.map(function(x){var mi=machInfo(x);return esc(x)+(mi?' <span class="small">('+esc(mi.size)+' · '+esc(mi.type)+')</span>':'');}).join(', ')+'</p>';}
  var shown=0;
  ms.slice(0,4).forEach(function(x){var ss=W[x];if(!ss)return;shown++;h+='<p><b>Where to go – '+esc(x)+':</b></p><ul>'+ss.map(function(s){return '<li><b>'+esc(s.area)+'</b> – '+esc(s.text)+'</li>';}).join('')+'</ul>';var mi=machInfo(x);if(mi&&mi.tip)h+='<p class="small">Tip: '+esc(mi.tip)+' '+link(mi.tipSrc,'source')+'</p>';});
  if(!shown){h+='<p class="small">No named hunting site for this machine in the guides I read – check the Hunting tab / in-game map – <b>verify in game</b>.</p>';}
  if(ms.length>4)h+='<p class="small">…and '+(ms.length-4)+' more machines drop it.</p>';
  if(/^Apex /.test(n))h+='<p class="small">Apex variants spawn mostly at night (PowerPyx). Apex hearts also come from Salvage Contract rewards where noted.</p>';
  if(m.how)h+='<p class="small">'+esc(m.how)+'</p>';
 }
 if(m.salv)h+='<p><b>Also:</b> '+esc(m.salv)+'</p>';
 if(m.pay&&m.pay.length){h+='<p><b>Needed to trade at merchants (cost):</b></p><ul>'+m.pay.slice(0,6).map(function(p){return '<li>'+esc(p.item)+' – '+esc(p.where)+': '+p.cost.map(function(c){return c[1]+'× '+esc(c[0]);}).join(', ')+'</li>';}).join('')+'</ul>';}
 else if(!COMMON[n]){h+='<p class="small">Merchant trade price for this part: no merchant listed in Game8 trade costs – <b>verify in game</b>.</p>';}
 h+='<p class="small">Used in '+ub.length+' upgrade level'+(ub.length==1?'':'s')+'. '+link(m.g8,'Game8 page')+'</p></div>';return h;}
function matRow(it,l,m,first){var n=m[0],q=m[1],k=tk(it.id,l.rank,n),done=matDone(it,l.rank,n),lock=lvlDone(it,l.rank);var cnt=(usedBy[n]||[]).length;
 var wk=k,isOpen=open.way[wk];
 var h='<div class="mat'+(done?' t':'')+(first?' first':'')+'"><label class="ck"><input type="checkbox" class="tick" data-k="'+esc(k)+'"'+(done?' checked':'')+(lock?' disabled':'')+'></label><button class="nm" data-w="'+esc(wk)+'"><span class="q">'+q+'×</span> <span class="n">'+esc(n)+'</span>'+(cnt>1?' <span class="used">Used in '+cnt+' upgrades</span>':'')+' <span class="small">'+(isOpen?'▴':'▾ where?')+'</span></button></div>';
 if(isOpen)h+=wayCard(n);return h;}
function itemBody(it){
 var a=it.advice,h='<div class="body">';
 h+='<div class="ownrow"><label class="tog"><input type="checkbox" class="ownbox" data-id="'+it.id+'"'+(S.owned[it.id]?' checked':'')+'> I own this</label><select class="lv" data-id="'+it.id+'" aria-label="Upgrade level reached">';
 for(var i=0;i<=it.maxrank;i++)h+='<option value="'+i+'"'+((S.level[it.id]||0)==i?' selected':'')+'>'+(i===0?'Level reached: none':'Level reached: '+i)+'</option>';
 h+='</select></div>';
 h+='<div class="advice '+a.verdict+'"><b>'+esc(a.label)+'</b><br>'+esc(a.note)+'<div class="small">Basis: '+esc(a.basis)+' '+link(a.ref,'source')+'</div></div>';
 h+='<p class="small">'+(it.dlc==='base'?'Base game':'Burning Shores DLC')+' · '+esc(it.group)+' · '+esc(it.rarity)+' · How to get: '+esc(it.acq.how||'see Game8')+(it.acq.merchants&&it.acq.merchants.length?' ('+it.acq.merchants.map(function(m){return esc(m.where)+': '+m.cost.map(function(c){return c[1]+'× '+esc(c[0]);}).join(', ');}).join(' | ')+')':'')+' · '+link(it.g8,'Game8')+(it.gg?' · '+link(it.gg,'Gamer Guides'):'')+'</p>';
 if(it.flags&&it.flags.length)h+='<p class="small"><span class="chip ver">verify in game</span> '+it.flags.map(esc).join(' ')+'</p>';
 if(it.elements&&it.elements.length)h+='<p class="small">Ammo elements: '+it.elements.map(esc).join(', ')+'</p>';
 it.levels.forEach(function(l){var done=lvlDone(it,l.rank);h+='<div class="lvl'+(done?' done':'')+'"><h4>Level '+l.rank+(lvlComplete(it,l)?' ✓':'')+(l.verify&&l.verify.length?' <span class="chip ver">verify</span>':'')+'<button class="b lvlbtn" data-id="'+it.id+'" data-r="'+l.rank+'">'+(done?'Undo upgrade':'Mark upgraded')+'</button></h4>';
  l.mats.forEach(function(m,ix){h+=matRow(it,l,m,ix===0);});
  if(l.verify&&l.verify.length)h+='<p class="small">'+l.verify.map(esc).join('<br>')+'</p>';h+='</div>';});
 return h+'</div>';}
function match(it){var f=S.f,q=(f.q||'').toLowerCase().trim();
 if(f.kind&&it.kind!==f.kind)return false;
 if(f.own&&!S.owned[it.id])return false;
 if(f.inc&&itemProgress(it)>=it.levels.length)return false;
 if(q){var t=(it.name+' '+it.group+' '+it.rarity+' '+(it.dlc!=='base'?'burning shores':'')).toLowerCase();if(t.indexOf(q)<0){var hit=false;it.levels.forEach(function(l){l.mats.forEach(function(m){if(m[0].toLowerCase().indexOf(q)>=0)hit=true;});});if(!hit)return false;}}
 return true;}
function bar(){var f=S.f;return '<div class="bar"><input type="search" id="q" placeholder="Search weapon, outfit or material…" value="'+esc(f.q)+'">'+
 '<label class="tog"><input type="checkbox" id="finc"'+(f.inc?' checked':'')+'> Only incomplete</label><label class="tog"><input type="checkbox" id="fown"'+(f.own?' checked':'')+'> Only items I own</label>'+
 '<select id="fkind"><option value="">Weapons + outfits</option><option value="weapon"'+(f.kind==='weapon'?' selected':'')+'>Weapons only</option><option value="outfit"'+(f.kind==='outfit'?' selected':'')+'>Outfits only</option></select>'+
 '<select id="fprog"><option value="">My story progress: not set</option>'+D.stages.map(function(s){return '<option value="'+s.id+'"'+(S.prog===s.id?' selected':'')+'>'+esc(s.label)+' ('+esc(s.mq)+')</option>';}).join('')+'</select></div>';}
function vChecklist(){
 var h=bar();var groups={};var order=[];
 items.forEach(function(it){if(!match(it))return;var g=(it.kind==='weapon'?'Weapons – ':'Outfits – ')+it.group;if(!groups[g]){groups[g]=[];order.push(g);}groups[g].push(it);});
 var qa=(S.f.q||'').trim().length>0;
 if(!order.length)h+='<div class="empty">Nothing matches these filters.</div>';
 order.forEach(function(g){var arr=groups[g];var done=arr.filter(function(i){return itemProgress(i)>=i.levels.length;}).length;
  h+='<details class="grp" data-g="'+esc(g)+'"'+((open.grp[g]||qa)?' open':'')+'><summary>'+esc(g)+'<span class="cnt">'+arr.length+' · '+done+' done</span></summary>';
  arr.forEach(function(it){var p=itemProgress(it),isOpen=open.it[it.id];
   h+='<details class="it" data-i="'+it.id+'"'+(isOpen?' open':'')+'><summary><span>'+esc(it.name)+'</span> <span class="chip '+rc(it.rarity)+'">'+esc(it.rarity)+'</span>'+(it.dlc!=='base'?'<span class="chip bs">Burning Shores</span>':'')+(S.owned[it.id]?'<span class="chip own">owned</span>':'')+'<span class="chip '+it.advice.verdict+'">'+(it.advice.verdict==='worth'?'worth it':it.advice.verdict==='skip'?'skip?':'situational')+'</span>'+fit(it)+(it.flags&&it.flags.length?'<span class="chip ver">verify</span>':'')+'<span class="cnt">L'+p+'/'+it.levels.length+'</span></summary><div class="slot" data-i="'+it.id+'">'+(isOpen?itemBody(it):'')+'</div></details>';});
  h+='</details>';});
 return h;}
function remainingNeed(onlyOwned){var need={};items.forEach(function(it){if(onlyOwned&&!S.owned[it.id])return;it.levels.forEach(function(l){if(lvlDone(it,l.rank))return;l.mats.forEach(function(m){var d=!!S.ticks[tk(it.id,l.rank,m[0])];var o=need[m[0]]||(need[m[0]]={tot:0,rem:0,uses:[]});o.tot+=m[1];if(!d)o.rem+=m[1];o.uses.push({it:it,rank:l.rank,q:m[1],done:d});});});});return need;}
function vShared(){
 var f=S.f;var need=remainingNeed(f.own);var q=(f.q||'').toLowerCase().trim();
 var names=Object.keys(need).filter(function(n){if(f.noCommon&&COMMON[n])return false;if(q&&n.toLowerCase().indexOf(q)<0)return false;if(f.inc&&need[n].rem===0)return false;return true;});
 names.sort(function(a,b){return (usedBy[b]||[]).length-(usedBy[a]||[]).length||a.localeCompare(b);});
 var h='<div class="bar"><input type="search" id="q" placeholder="Filter materials…" value="'+esc(f.q)+'"><label class="tog"><input type="checkbox" id="finc"'+(f.inc?' checked':'')+'> Only still needed</label><label class="tog"><input type="checkbox" id="fown"'+(f.own?' checked':'')+'> Only items I own</label><label class="tog"><input type="checkbox" id="fnc"'+(f.noCommon?' checked':'')+'> Hide Metal Shards / Wire</label></div>';
 h+='<p class="small">Sorted by how many upgrade levels use the material. Totals count levels not yet reached and not yet ticked. Tap a row for where to find it and which upgrades need it.</p>';
 names.forEach(function(n){var o=need[n],cnt=(usedBy[n]||[]).length,isOpen=open.sh[n];
  h+='<details class="it" data-s="'+esc(n)+'"'+(isOpen?' open':'')+'><summary><span>'+esc(n)+'</span><span class="used">Used in '+cnt+' upgrades</span><span class="cnt">need '+o.rem+' / '+o.tot+'</span></summary><div class="slot" data-s="'+esc(n)+'">'+(isOpen?shBody(n,o):'')+'</div></details>';});
 if(!names.length)h+='<div class="empty">Nothing to show.</div>';return h;}
function shBody(n,o){var h='<div class="body">'+wayCard(n)+'<p class="small"><b>Upgrades that use it</b></p>';
 o.uses.sort(function(a,b){return a.it.name.localeCompare(b.it.name)||a.rank-b.rank;}).forEach(function(u){h+='<div class="mat'+(u.done?' t':'')+'"><span class="q" style="width:46px;text-align:center">'+u.q+'×</span><span class="nm n" style="min-height:44px;cursor:default">'+esc(u.it.name)+' · L'+u.rank+(u.done?' ✓':'')+(u.it.dlc!=='base'?' · BS':'')+'</span></div>';});return h+'</div>';}
function areaOf(n){var res=[];if(COMMON[n])return [{a:'Everywhere (common drops)',m:null}];if(/^Greenshine|^Brimshine/.test(n))return [{a:'World pickups (Greenshine / Brimshine)',m:null}];machNames(n).forEach(function(x){var ss=W[x];if(!ss){res.push({a:'Location not named in the guides – verify in game',m:x});return;}ss.forEach(function(s){res.push({a:s.area,m:x,t:s.text});});});if(!res.length)res.push({a:'Location not named in the guides – verify in game',m:null});return res;}
function vWhere(){
 var f=S.f;var need=remainingNeed(f.own);var q=(f.q||'').toLowerCase().trim();var A={};
 Object.keys(need).forEach(function(n){var o=need[n];if(o.rem<=0)return;if(q&&n.toLowerCase().indexOf(q)<0)return;
  areaOf(n).forEach(function(x){var a=A[x.a]||(A[x.a]={machines:{},mats:{}});if(x.m){var mm=a.machines[x.m]||(a.machines[x.m]={sites:[],mats:{}});if(x.t&&mm.sites.indexOf(x.t)<0)mm.sites.push(x.t);mm.mats[n]=o.rem;}else a.mats[n]=o.rem;});});
 var names=Object.keys(A).sort(function(a,b){function sc(k){return Object.keys(A[k].mats).length+Object.keys(A[k].machines).reduce(function(s,m){return s+Object.keys(A[k].machines[m].mats).length;},0);}var pa=/Everywhere|World|Location not/.test(a),pb=/Everywhere|World|Location not/.test(b);if(pa!==pb)return pa?1:-1;return sc(b)-sc(a);});
 var h='<div class="bar"><input type="search" id="q" placeholder="Filter by material…" value="'+esc(f.q)+'"><label class="tog"><input type="checkbox" id="fown"'+(f.own?' checked':'')+'> Only items I own</label></div><p class="small">Materials you still need, grouped by the named place where the machine that drops them is found. Sites come from VULKK / VGKAMI / Neoseeker text; the number is how many you still need. Tap an area to open it.</p>';
 names.forEach(function(a){var o=A[a],isOpen=open.wh[a];var total=Object.keys(o.mats).length;Object.keys(o.machines).forEach(function(m){total+=Object.keys(o.machines[m].mats).length;});
  h+='<details class="grp" data-a="'+esc(a)+'"'+(isOpen?' open':'')+'><summary>'+esc(a)+'<span class="cnt">'+total+' parts</span></summary><div class="body">';
  Object.keys(o.machines).sort().forEach(function(m){var mm=o.machines[m],mi=machInfo(m);h+='<div class="way"><h5>'+esc(m)+(mi?' <span class="small">('+esc(mi.size)+' · weak: '+esc(mi.weak.join(', '))+')</span>':'')+'</h5>'+(mm.sites.length?'<p>'+mm.sites.map(esc).join('<br>')+'</p>':'<p class="small">No site named in the guides – verify in game.</p>')+'<ul>'+Object.keys(mm.mats).sort().map(function(n){return '<li>'+esc(n)+' <b>×'+mm.mats[n]+'</b> needed</li>';}).join('')+'</ul>'+(mi&&mi.tip?'<p class="small">Tip: '+esc(mi.tip)+'</p>':'')+'</div>';});
  if(Object.keys(o.mats).length)h+='<div class="way"><ul>'+Object.keys(o.mats).sort().map(function(n){return '<li>'+esc(n)+' <b>×'+o.mats[n]+'</b> needed</li>';}).join('')+'</ul></div>';
  h+='</div></details>';});
 if(!names.length)h+='<div class="empty">Nothing left to find – or nothing matches.</div>';return h;}
var app=document.getElementById('app');
function tab(){var t=(location.hash||'#checklist').slice(1);return ['checklist','shared','where'].indexOf(t)<0?'checklist':t;}
function render(){var y=window.scrollY,t=tab();
 [].forEach.call(document.querySelectorAll('#nav a[data-t]'),function(a){a.classList.toggle('on',a.getAttribute('data-t')===t);});
 var ae=document.activeElement,aid=ae&&ae.id,pos=ae&&ae.selectionStart;
 app.innerHTML=t==='shared'?vShared():t==='where'?vWhere():vChecklist();
 if(aid==='q'){var e=document.getElementById('q');if(e){e.focus();try{e.setSelectionRange(pos,pos);}catch(x){}}}
 window.scrollTo(0,y);}
window.addEventListener('hashchange',function(){window.scrollTo(0,0);render();});
app.addEventListener('toggle',function(e){var d=e.target;if(!d||d.tagName!=='DETAILS')return;
 if(d.dataset.i){open.it[d.dataset.i]=d.open;var s=d.querySelector('.slot');if(d.open&&s&&!s.innerHTML)s.innerHTML=itemBody(byId[d.dataset.i]);}
 else if(d.dataset.g){open.grp[d.dataset.g]=d.open;}
 else if(d.dataset.s){open.sh[d.dataset.s]=d.open;var s2=d.querySelector('.slot');if(d.open&&s2&&!s2.innerHTML)s2.innerHTML=shBody(d.dataset.s,remainingNeed(S.f.own)[d.dataset.s]||{uses:[]});}
 else if(d.dataset.a){open.wh[d.dataset.a]=d.open;}},true);
app.addEventListener('change',function(e){var t=e.target,c=t.classList;
 if(c.contains('tick')){var k=t.dataset.k;if(t.checked)S.ticks[k]=1;else delete S.ticks[k];save();render();}
 else if(c.contains("ownbox")){S.owned[t.dataset.id]=t.checked;if(!t.checked)delete S.owned[t.dataset.id];save();render();}
 else if(c.contains('lv')){var v=parseInt(t.value,10);if(v>0){S.level[t.dataset.id]=v;S.owned[t.dataset.id]=true;}else delete S.level[t.dataset.id];save();render();}
 else if(t.id==='finc'){S.f.inc=t.checked;save();render();}
 else if(t.id==='fown'){S.f.own=t.checked;save();render();}
 else if(t.id==='fnc'){S.f.noCommon=t.checked;save();render();}
 else if(t.id==='fkind'){S.f.kind=t.value;save();render();}
 else if(t.id==='fprog'){S.prog=t.value;save();render();}});
app.addEventListener('input',function(e){if(e.target.id==='q'){S.f.q=e.target.value;save();render();}});
app.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 if(b.classList.contains('nm')&&b.dataset.w){var k=b.dataset.w;open.way[k]=!open.way[k];render();}
 else if(b.classList.contains('lvlbtn')){var id=b.dataset.id,r=parseInt(b.dataset.r,10);if((S.level[id]||0)>=r){if(r-1>0)S.level[id]=r-1;else delete S.level[id];}else{S.level[id]=r;S.owned[id]=true;}save();render();}});
// defaults (empty by default)
try{fetch('defaults.json',{cache:'no-store'}).then(function(r){return r.json();}).then(function(d){var ch=false;var o=d.owned||{},l=d.level||{};Object.keys(o).forEach(function(k){if(!(k in S.owned)&&byId[k]){S.owned[k]=!!o[k];ch=true;}});Object.keys(l).forEach(function(k){if(!(k in S.level)&&byId[k]){S.level[k]=l[k];S.owned[k]=true;ch=true;}});if(ch){save();render();}}).catch(function(){});}catch(e){}
render();
})();
