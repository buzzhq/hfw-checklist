
(function(){
var D=window.HFW,W=window.HFW_WAY.way,app=document.getElementById('app');
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function link(u,t){return u?'<a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(t||'source')+'</a>':'';}
function cost(c){return c.map(function(x){return x[1]+'× '+esc(x[0]);}).join(', ');}
var Q='';
function search(ph){return '<div class="bar"><input type="search" id="q" placeholder="'+ph+'" value="'+esc(Q)+'"></div>';}
function has(s){return !Q||String(s).toLowerCase().indexOf(Q.toLowerCase())>=0;}
function collect(){
 var h=search('Filter collectibles…');
 h+='<div class="card"><h3>Legendary weapons &amp; outfits – how to get them</h3><p class="small">From Game8 / Gamer Guides item pages. Burning Shores items are labelled.</p><div class="scroll"><table class="t"><tr><th>Item</th><th>How</th><th></th></tr>';
 D.leg.filter(function(l){return has(l.name+' '+l.how+' '+l.group);}).forEach(function(l){h+='<tr><td><b>'+esc(l.name)+'</b><br><span class="small">'+esc(l.kind)+' · '+esc(l.group)+(l.dlc!=='base'?' · <span class="chip bs">Burning Shores</span>':'')+'</span></td><td>'+esc(l.how)+(l.merchants.length?'<br><span class="small">'+l.merchants.map(function(m){return esc(m.where)+': '+cost(m.cost);}).join(' | ')+'</span>':'')+'</td><td>'+link(l.g8,'Game8')+'</td></tr>';});
 h+='</table></div></div>';
 h+='<div class="card"><h3>Where the big collectibles come from</h3>';
 D.activities.filter(function(a){return has(a.name+' '+a.text);}).forEach(function(a){h+='<h4>'+esc(a.name)+'</h4><p>'+esc(a.text)+'</p><p class="small">'+link(a.src,'Source')+(a.src2?' · '+link(a.src2,'Source 2'):'')+'</p>';});
 h+='</div>';
 h+='<div class="card"><h3>Coils &amp; Weaves</h3><p>'+esc(D.coils.text)+'</p><h4>Coil types (weapons)</h4><ul>'+D.coils.coils.map(function(c){return '<li>'+esc(c)+'</li>';}).join('')+'</ul><h4>Weave types (outfits)</h4><ul>'+D.coils.weaves.map(function(c){return '<li>'+esc(c)+'</li>';}).join('')+'</ul><p class="small">'+link(D.coils.src,'GamingBolt – all coils and weaves')+'. Exact per-rarity values: verify in game.</p></div>';
 h+='<div class="card"><h3>Other weapons &amp; outfits that are not sold by merchants</h3><div class="scroll"><table class="t"><tr><th>Item</th><th>Rarity</th><th>How</th></tr>';
 D.other.filter(function(o){return has(o.name+' '+o.how);}).forEach(function(o){h+='<tr><td>'+esc(o.name)+'<br><span class="small">'+esc(o.group)+'</span></td><td>'+esc(o.rarity)+'</td><td>'+esc(o.how)+' '+link(o.g8,'Game8')+'</td></tr>';});
 h+='</table></div></div>';
 h+='<div class="card"><h3>Gaps</h3><ul><li>Burning Shores outfits ('+D.bsOutfits.map(function(b){return esc(b.name);}).join(', ')+'): no upgrade costs found in the sources used – not in the checklist – <b>verify in game</b>.</li>'+D.excluded.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>';
 return h;}
function hunt(){
 var h=search('Filter machines…')+'<p class="small">'+D.mach.length+' machines. Weak/strong elements and size/type from Game8; sites from VULKK / VGKAMI / Neoseeker. “Key parts” are upgrade parts in this tracker that the machine drops.</p>';
 D.mach.filter(function(m){return has(m.name+' '+m.loc+' '+m.weak.join(' ')+' '+m.parts.map(function(p){return p[0];}).join(' '));}).forEach(function(m){
  h+='<details class="it"><summary><b>'+esc(m.name)+'</b><span class="chip">'+esc(m.size)+'</span><span class="chip">'+esc(m.type)+'</span><span class="cnt">weak: '+esc(m.weak.join(', ')||'–')+'</span></summary><div class="body"><p><b>Strong against:</b> '+esc(m.strong.join(', ')||'–')+'</p>';
  var ss=W[m.name];h+='<p><b>Where to find it:</b></p>'+(ss?'<ul>'+ss.map(function(s){return '<li><b>'+esc(s.area)+'</b> – '+esc(s.text)+'</li>';}).join('')+'</ul><p class="small">'+link(m.locSrc,'Location source')+'</p>':'<p class="small">No named site in the guides I read – check the in-game map / machine catalogue – verify in game.</p>');
  if(m.tip)h+='<p><b>Tip:</b> '+esc(m.tip)+' <span class="small">'+link(m.tipSrc,'source')+'</span></p>';
  h+='<p><b>Key parts for upgrades:</b> '+(m.parts.length?m.parts.map(function(p){return esc(p[0])+' <span class="pill">'+p[1]+' lvls</span>';}).join(', '):'none in this tracker')+'</p><p class="small">'+link(m.g8,'Game8 machine page')+'</p></div></details>';});
 return h;}
function animals(){
 var h='<div class="card"><h3>Animals &amp; wildlife</h3><p>Weapon and outfit upgrades in this tracker use <b>machine parts</b> (see Hunting). Animals give <b>pouch-upgrade</b> and general crafting resources (Game8 resource pages):</p><div class="scroll"><table class="t"><tr><th>Resource</th><th>Rarity</th><th>Where / what</th></tr>';
 D.animals.forEach(function(a){h+='<tr><td>'+esc(a.name)+'</td><td>'+esc(a.rarity)+'</td><td>'+esc(a.how)+' '+link(a.g8,'Game8')+'</td></tr>';});
 return h+'</table></div><p class="small">Exact spawn spots for individual animals are not named in the guides I read – <b>verify in game</b>.</p></div>';}
function merch(){
 var h=search('Filter shops or items…');
 h+='<div class="card"><h3>Special vendors</h3>'+D.merchNotes.map(function(n){return '<p><b>'+esc(n.name)+':</b> '+esc(n.text)+' '+link(n.src,'source')+'</p>';}).join('')+'</div>';
 h+='<div class="card"><h3>Hunting Goods &amp; Stitchers – what sells where</h3><p class="small">Item list per shop from Game8; part costs are on each item in the Checklist. Shop stock can change with story progress – verify in game.</p>';
 D.merchants.filter(function(s){return has(s.shop+' '+s.weapons.join(' ')+' '+s.outfits.join(' '));}).forEach(function(s){h+='<details class="it"><summary><b>'+esc(s.shop)+'</b><span class="cnt">'+(s.weapons.length+s.outfits.length)+' items</span></summary><div class="body">'+(s.weapons.length?'<p><b>Weapons:</b> '+s.weapons.map(esc).join(', ')+'</p>':'')+(s.outfits.length?'<p><b>Outfits:</b> '+s.outfits.map(esc).join(', ')+'</p>':'')+'</div></details>';});
 return h+'<p class="small">'+link(D.refs.g8shops,'Game8 – shops list')+'</p></div>';}
function loadouts(){
 var h='<p class="small">Recommendations come from Game8’s best-weapons and best-armor guides ('+link(D.refs.g8best_w,'weapons')+' · '+link(D.refs.g8best_o,'outfits')+'). Where a guide does not cover an item, the checklist labels the advice a <b>heuristic from rarity tiers</b>. Story levels from '+link(D.refs.g8mq,'Game8 main quests')+'.</p>';
 D.stages.forEach(function(s){h+='<div class="card"><h3>'+esc(s.label)+'</h3><p class="small">'+esc(s.mq)+'</p><p>'+esc(s.note)+'</p><h4>Weapons</h4><p>'+(s.weapons.map(esc).join(' · ')||'–')+'</p><h4>Outfits</h4><p>'+(s.outfits.map(esc).join(' · ')||'–')+'</p></div>';});
 h+='<div class="card"><h3>Machine matchups</h3><p class="small">Weak elements from Game8 machine pages; the weapons are the highest-ranked base-game weapons that fire that element (Game8 picks first, then by rarity, one per weapon class). Tap a machine.</p>';
 D.loadM.forEach(function(m){h+='<details class="it"><summary><b>'+esc(m.machine)+'</b><span class="chip">'+esc(m.size)+'</span><span class="cnt">weak: '+esc(m.weak.join(', ')||'–')+'</span></summary><div class="body"><p><b>Strong against:</b> '+esc(m.strong.join(', ')||'–')+'</p>'+Object.keys(m.picks).map(function(e){return '<p><b>'+esc(e)+':</b> '+m.picks[e].map(esc).join(', ')+'</p>';}).join('')+(m.tip?'<p><b>Tip:</b> '+esc(m.tip)+' <span class="small">'+link(m.tipSrc,'source')+'</span></p>':'')+(m.loc?'<p class="small">Where: '+esc(m.loc)+'</p>':'')+'<p class="small">'+link(m.g8,'Game8 machine page')+'</p></div></details>';});
 h+='</div><div class="card"><h3>By region</h3><p class="small">Built from the sourced machine-site text and shop lists. Machines per region are only those the guides name – gaps are marked.</p>';
 D.regions.forEach(function(r){h+='<details class="it"><summary><b>'+esc(r.label)+'</b></summary><div class="body"><p>'+esc(r.note)+'</p>'+(r.ruins?'<p class="small">'+esc(r.ruins)+'</p>':'')+(r.machines.length?'<p><b>Machines:</b></p><ul>'+r.machines.map(function(m){return '<li>'+esc(m.name)+' ('+esc(m.size)+', weak: '+esc(m.weak.join(', '))+') – '+esc(m.loc)+' '+link(m.g8,'Game8')+'</li>';}).join('')+'</ul>':'<p class="small">'+esc(r.gap)+'</p>')+(r.topWeak.length?'<p><b>Suggested elements:</b> '+r.topWeak.map(function(e){return esc(e)+' ('+r.picks[e].map(esc).join(', ')+')';}).join('; ')+'</p>':'')+(r.shops.length?'<p><b>Shops:</b> '+r.shops.map(function(s){return esc(s.shop);}).join(', ')+'</p>':'')+'</div></details>';});
 return h+'</div>';}
function sources(){var R=D.refs;var names={g8best_w:'Game8 – Best Weapons',g8best_o:'Game8 – Best Armor',g8shops:'Game8 – Shops',g8salv:'Game8 – Salvage Contractors',g8weapons:'Game8 – All Weapons',g8outfits:'Game8 – All Outfits',g8mq:'Game8 – Main Quests',g8green:'Game8 – Greenshine',g8brim:'Game8 – Brimshine',vulkk:'VULKK – machine resources farming',gamefaqs:'GameFAQs – Machine Catalogue',neo:'Neoseeker – Machines',pp_salv:'PowerPyx – Salvage Contractors',gb:'GamingBolt – Coils and Weaves',vgkami:'VGKAMI – Slitherfangs',gg_hg:'Gamer Guides – Hunting Grounds',gg_arena:'Gamer Guides – Arena',gg_camps:'Gamer Guides – Rebel Camps',gg_bb:'Gamer Guides – Black Boxes',gg_apex:'Gamer Guides – Apex machines',gg_salv:'Gamer Guides – Salvage Contracts',gamerant_bs:'GameRant – Burning Shores outfits',simplegamer:'SimpleGamer – Dreadwings',fandom_brim:'Fandom – Brimshine'};
 var h='<div class="card"><h3>Sources</h3><ul>'+Object.keys(names).filter(function(k){return R[k];}).map(function(k){return '<li>'+link(R[k],names[k])+'</li>';}).join('')+'<li>Game8 per-item and per-machine pages are linked on each card.</li></ul></div>';
 h+='<div class="card"><h3>Known gaps / verify in game</h3><ul><li>Fextralife and Fandom could not be fetched, so cross-checks used Game8 and Gamer Guides.</li><li>Where Game8 and Gamer Guides disagree, the level carries a <b>verify</b> chip with the conflict.</li><li>Merchant part stock is not listed by the guides; item prices are.</li><li>Region machine lists are partial (only what the guides name).</li><li>Burning Shores outfits have no upgrade costs here.</li></ul></div>';return h;}
var VIEWS={collect:collect,hunt:hunt,animals:animals,merch:merch,loadouts:loadouts,sources:sources};
function tab(){var t=(location.hash||'#collect').slice(1);return VIEWS[t]?t:'collect';}
function render(){var t=tab();[].forEach.call(document.querySelectorAll('#nav a[data-t]'),function(a){a.classList.toggle('on',a.getAttribute('data-t')===t);});var y=window.scrollY,ae=document.activeElement,id=ae&&ae.id,p=ae&&ae.selectionStart;app.innerHTML=VIEWS[t]();if(id==='q'){var e=document.getElementById('q');if(e){e.focus();try{e.setSelectionRange(p,p);}catch(x){}}}window.scrollTo(0,y);}
window.addEventListener('hashchange',function(){Q='';window.scrollTo(0,0);render();});
app.addEventListener('input',function(e){if(e.target.id==='q'){Q=e.target.value;render();}});
render();
})();
