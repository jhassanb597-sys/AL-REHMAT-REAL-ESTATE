/* ===== EDIT ME: your contact details ===== */
const WA='923001234567', PHONE='+92 300 1234567';

const TL={house:'House / Bungalow',apartment:'Luxury Apartment / Flat',plot:'Residential Plot',commercial:'Commercial Plaza / Office'};
const AM={house:['Gated community','24/7 security','Backup power','Car porch','Garden / lawn','Gas & water supply'],
 apartment:['Lift','Covered parking','Generator backup','Gym','Security & CCTV','Sea / skyline view'],
 plot:['Boundary wall','Clear title','Wide road access','Utilities nearby','Possession ready','Gated society'],
 commercial:['Main road frontage','Parking','Lift','Backup power','Fiber internet','Security']};
const LOCS=['DHA','DHA Phase 1','DHA Phase 2','DHA Phase 3','DHA Phase 4','DHA Phase 5','DHA Phase 6','DHA Phase 7','DHA Phase 8','Clifton','Bahria Town Karachi','PECHS','Gulshan-e-Iqbal','North Nazimabad','Scheme 33','Shah Faisal Colony','Gulistan-e-Johar'];
/* img: optional real photo URL. Add e.g. img:'photos/dha6.jpg' to any listing to replace the drawn placeholder. */
const P=[
{id:1,t:'500 Sq. Yds. Designer Bungalow',p:'sale',ty:'house',loc:'DHA Phase 6',pr:185e6,bd:6,bt:6,ar:'500 Sq. Yds.',img:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85'},
{id:2,t:'3-Bed Sea-View Apartment',p:'sale',ty:'apartment',loc:'Clifton Block 4',pr:68e6,bd:3,bt:3,ar:'2,400 Sq. Ft.',img:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85'},
{id:3,t:'250 Sq. Yds. Modern House',p:'sale',ty:'house',loc:'Bahria Town Karachi',pr:32e6,bd:4,bt:4,ar:'250 Sq. Yds.',img:'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85'},
{id:4,t:'Commercial Plot, Main Road',p:'sale',ty:'plot',loc:'PECHS Block 6',pr:12e7,bd:0,bt:0,ar:'400 Sq. Yds.',img:'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85'},
{id:5,t:'3-Bed Luxury Apartment',p:'sale',ty:'apartment',loc:'Gulshan-e-Iqbal Block 13',pr:165e5,bd:3,bt:3,ar:'1,850 Sq. Ft.',img:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85'},
{id:6,t:'400 Sq. Yds. Residential Plot',p:'sale',ty:'plot',loc:'Scheme 33',pr:24e6,bd:0,bt:0,ar:'400 Sq. Yds.',img:'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=85'},
{id:7,t:'Corner House with Lawn',p:'rent',ty:'house',loc:'DHA Phase 8',pr:5e5,bd:5,bt:5,ar:'500 Sq. Yds.',img:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85'},
{id:8,t:'Furnished 2-Bed Flat',p:'rent',ty:'apartment',loc:'Clifton Block 5',pr:35e4,bd:2,bt:2,ar:'1,600 Sq. Ft.',img:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85'},
{id:9,t:'Ground-Floor Office Space',p:'rent',ty:'commercial',loc:'Gulistan-e-Johar Block 14',pr:2e5,bd:0,bt:2,ar:'2,200 Sq. Ft.',img:'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85'}];
const SC={sale:[5e6,1e7,2e7,3e7,5e7,8e7,12e7,2e8,35e7,5e8],rent:[25e3,5e4,75e3,1e5,15e4,2e5,3e5,5e5,8e5,1e6]};

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const n2=(n,d)=>+(n).toFixed(d);
const short=n=>n>=1e7?n2(n/1e7,2)+' Cr':n>=1e5?n2(n/1e5,2)+' Lakh':n2(n/1e3,0)+'K';
const fmt=n=>n>=1e7?'PKR '+n2(n/1e7,2)+' Crore':n>=1e5?'PKR '+n2(n/1e5,2)+' Lakh':'PKR '+n.toLocaleString('en-PK');
const waLink=m=>`https://wa.me/${WA}?text=${encodeURIComponent(m)}`;
let pur='sale';

/* Images live in assets/images. Replace any property-N.png/jpg by editing the file name below. */
const art=(ty,i,tag='')=>tag==='hero'?'':`<img src="assets/images/property-${i}.svg" alt="${TL[ty]}" loading="lazy">`;
$('#heroBg').innerHTML='<img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90" alt="Modern luxury home at twilight">';

/* Filters */
const L=$('#loc'),T=$('#typ'),A=$('#pmin'),B=$('#pmax');
L.innerHTML='<option value="">All Karachi</option>'+LOCS.map((l,i)=>`<option value="${l}">${i?l:'DHA (all phases)'}</option>`).join('');
T.innerHTML='<option value="">All types</option>'+Object.entries(TL).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
function lab(){const s=SC[pur];$('#pl').textContent=short(s[+A.value])+' – '+short(s[+B.value])+(pur==='rent'?' / mo':'')}
function render(){
 const s=SC[pur],lo=s[+A.value],hi=s[+B.value];
 const r=P.filter(p=>p.p===pur&&(!L.value||p.loc.startsWith(L.value))&&(!T.value||p.ty===T.value)&&p.pr>=lo&&p.pr<=hi);
 lab();
 $('#cnt').textContent=r.length?`${r.length} ${r.length>1?'properties':'property'} ${pur==='sale'?'for sale':'for rent'} in Karachi`:'';
 $('#grid').innerHTML=r.length?r.map(p=>`<article class="card"><div class="img">${p.img?`<img src="${p.img}" alt="${p.t}" style="width:100%;height:100%;object-fit:cover">`:art(p.ty,p.id)}<span class="badge ${p.p}">${p.p==='sale'?'For Sale':'For Rent'}</span></div>
 <div class="cb"><div class="price">${fmt(p.pr)}${p.p==='rent'?' <small>/ month</small>':''}</div><h3>${p.t}</h3><div class="loc">&#9679; ${p.loc}, Karachi</div>
 <div class="meta">${p.bd?`<span>${p.bd} Bed</span>`:''}${p.bt?`<span>${p.bt} Bath</span>`:''}<span>${p.ar}</span>${p.bd?'':`<span>${TL[p.ty]}</span>`}</div>
 <button class="btn btn-line" data-id="${p.id}">View Details</button></div></article>`).join('')
 :`<div class="empty"><h3>No properties match these filters</h3><p style="margin:8px 0 16px">Widen the price range or choose another area.</p><button class="btn btn-navy" id="rst">Reset filters</button></div>`;
}
function setPur(p){pur=p;$$('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.p===p));A.value=0;B.value=9;render()}
$$('.tabs button').forEach(b=>b.onclick=()=>setPur(b.dataset.p));
$$('a[data-p]').forEach(a=>a.addEventListener('click',()=>{setPur(a.dataset.p);closeMenu()}));
[L,T].forEach(e=>e.onchange=render);
A.oninput=()=>{if(+A.value>+B.value)B.value=A.value;render()};
B.oninput=()=>{if(+B.value<+A.value)A.value=B.value;render()};
$('#go').onclick=()=>{render();$('#listings').scrollIntoView({behavior:'smooth'})};
$('#grid').onclick=e=>{const b=e.target.closest('[data-id]');if(b)details(+b.dataset.id);if(e.target.id==='rst'){L.value=T.value='';setPur(pur)}};

/* Neighborhoods */
const H=[['DHA','DHA',222,'Defence Housing Authority'],['Clifton','Clifton',200,'Seaside living'],['Bahria Town','Bahria Town Karachi',150,'Gated community'],['PECHS','PECHS',270,'Central & established']];
$('#hoods').innerHTML=H.map(([n,v,h,d])=>`<button class="hood" data-v="${v}" style="background:hsl(${h},50%,24%)"><svg viewBox="0 0 240 200" preserveAspectRatio="xMidYMax slice" fill="#fff" opacity=".12"><rect x="20" y="90" width="40" height="110"/><rect x="70" y="50" width="50" height="150"/><rect x="130" y="100" width="45" height="100"/><rect x="185" y="70" width="40" height="130"/></svg><span><h3>${n}</h3><div>${d}</div><em>${P.filter(p=>p.loc.startsWith(v)).length} active listings</em></span></button>`).join('');
$('#hoods').onclick=e=>{const b=e.target.closest('.hood');if(!b)return;L.value=b.dataset.v;T.value='';const has=P.some(p=>p.p===pur&&p.loc.startsWith(L.value));setPur(has?pur:(pur==='sale'?'rent':'sale'));$('#listings').scrollIntoView({behavior:'smooth'})};

/* Modals */
const ov=$('#ov'),md=$('#md');
const show=h=>{md.innerHTML=`<button class="x" aria-label="Close" onclick="hide()">&times;</button>`+h;ov.classList.add('open');document.body.style.overflow='hidden'};
const hide=()=>{ov.classList.remove('open');document.body.style.overflow=''};
ov.onclick=e=>{if(e.target===ov)hide()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){hide();closeMenu()}});

function details(id){
 const p=P.find(x=>x.id===id),msg=`Assalam o Alaikum, I am interested in "${p.t}" in ${p.loc} (Ref AR-${1000+p.id}).`;
 const emi=p.p==='sale'?`<div class="emi"><h4>Installment calculator</h4><div class="row"><div><label for="dp">Down payment %</label><input id="dp" type="number" min="10" max="90" value="30"></div><div><label for="yr2">Years</label><select id="yr2"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></div><div><label for="rt">Markup % / yr</label><input id="rt" type="number" min="1" max="40" step="0.5" value="16"></div></div><div class="out" id="eo"></div><small style="color:var(--mut)">Estimate only. Actual terms depend on your bank.</small></div>`
 :`<div class="emi"><h4>Rental terms</h4><div class="out">Advance + security: <strong>${fmt(p.pr*3)}</strong>Equal to 1 month advance and 2 months security. Negotiable.</div></div>`;
 show(`<div class="dg"><div class="img">${p.img?`<img src="${p.img}" alt="${p.t}" style="width:100%;height:100%;object-fit:cover">`:art(p.ty,p.id,'m')}<span class="badge ${p.p}">${p.p==='sale'?'For Sale':'For Rent'}</span></div>
 <div><h3 style="font-size:26px;line-height:1.2">${p.t}</h3><div class="loc">&#9679; ${p.loc}, Karachi</div><div class="price" style="margin-top:6px">${fmt(p.pr)}${p.p==='rent'?' <small>/ month</small>':''}</div>
 <div class="specs"><div><b>Type</b>${TL[p.ty]}</div><div><b>Area</b>${p.ar}</div><div><b>Bedrooms</b>${p.bd||'N/A'}</div><div><b>Bathrooms</b>${p.bt||'N/A'}</div><div><b>Purpose</b>${p.p==='sale'?'For Sale':'For Rent'}</div><div><b>Reference</b>AR-${1000+p.id}</div></div>
 <b style="font-size:13px">Amenities</b><div class="chips">${AM[p.ty].map(a=>`<span>${a}</span>`).join('')}</div></div></div>
 <div style="padding:0 24px 24px">${emi}<div class="acts"><a class="btn btn-navy" href="tel:+${WA}">Call Agent</a><a class="btn btn-em" target="_blank" rel="noopener" href="${waLink(msg)}">WhatsApp Agent</a></div></div>`);
 if(p.p==='sale'){const calc=()=>{const dp=Math.min(90,Math.max(10,+$('#dp').value||30)),y=+$('#yr2').value,r=(+$('#rt').value||0)/1200,n=y*12,loan=p.pr*(1-dp/100);
  const m=r?loan*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):loan/n;
  $('#eo').innerHTML=`Monthly installment<strong>PKR ${Math.round(m).toLocaleString('en-PK')}</strong>Down payment ${fmt(p.pr*dp/100)} &middot; Financed ${fmt(loan)} &middot; Total payable ${fmt(m*n+p.pr*dp/100)}`};
  ['#dp','#yr2','#rt'].forEach(s=>$(s).oninput=calc);calc()}
}

function listForm(mode){
 const v=mode==='val';
 show(`<form class="fm" id="lf"><h3>${v?'Free Property Valuation':'List Your Property'}</h3><p>${v?'Tell us about your property and we will send a market valuation.':'Share your property details. An agent will call you within one working day.'}</p>
 <div><label for="o1">Full name</label><input id="o1" required></div><div><label for="o2">Mobile / WhatsApp</label><input id="o2" type="tel" required pattern="[0-9+\\s-]{10,16}" placeholder="03XX XXXXXXX"></div>
 <div><label for="o3">I want to</label><select id="o3"><option>Sell</option><option>Rent out</option></select></div><div><label for="o4">Property type</label><select id="o4">${Object.values(TL).map(t=>`<option>${t}</option>`).join('')}</select></div>
 <div><label for="o5">Location</label><select id="o5">${LOCS.slice(1).map(l=>`<option>${l}</option>`).join('')}</select></div><div><label for="o6">Area (Sq. Yds. / Sq. Ft.)</label><input id="o6" required placeholder="e.g. 500 Sq. Yds."></div>
 <div class="w"><label for="o7">${v?'Anything we should know?':'Expected price (PKR) and notes'}</label><textarea id="o7" rows="3"></textarea></div>
 <button class="btn btn-em w">${v?'Request valuation':'Submit property'}</button></form>`);
 $('#lf').onsubmit=e=>{e.preventDefault();const g=i=>$('#o'+i).value,n=g(1);
  const m=`${v?'Valuation request':'New listing'}: ${n}, ${g(2)}. ${g(3)} ${g(4)} in ${g(5)}, ${g(6)}. ${g(7)}`;
  md.innerHTML=`<button class="x" aria-label="Close" onclick="hide()">&times;</button><div class="ok"><div class="tick" style="margin:auto">&#10003;</div><h3>Thank you, ${n.split(' ')[0]}</h3><p>We received your ${v?'valuation request':'property details'}. Want a faster reply? Send it straight to our agent on WhatsApp.</p><br><a class="btn btn-em" target="_blank" rel="noopener" href="${waLink(m)}">Send on WhatsApp</a> <button class="btn btn-line" onclick="hide()">Close</button></div>`}
}
$$('[data-list]').forEach(b=>b.onclick=e=>{e.preventDefault();closeMenu();listForm(b.dataset.list)});

/* Menu, contact links, newsletter */
const closeMenu=()=>{$('#menu').classList.remove('open');$('#burger').setAttribute('aria-expanded','false')};
$('#burger').onclick=()=>{const o=$('#menu').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
$$('#menu a:not([data-list])').forEach(a=>a.addEventListener('click',closeMenu));
const hi=waLink('Assalam o Alaikum, I would like to enquire about properties in Karachi.');
['#waTop','#waFab','#waF'].forEach(s=>$(s).href=hi);
$('#telF').href='tel:+'+WA;$('#telF').textContent=PHONE;$('#yr').textContent=new Date().getFullYear();
$('#nl').onsubmit=e=>{e.preventDefault();$('#nlm').textContent='Subscribed. Watch your inbox for new Karachi listings.';e.target.reset()};
render();