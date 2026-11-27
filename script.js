const resources=[
{id:'bethesda-men',name:'Bethesda Mission — Men’s Shelter',address:'611 Reily Street, Harrisburg, PA 17102',phone:'717-257-4442',categories:['shelter','meal','clothing'],type:'Overnight shelter + recovery',audience:'Men',hours:'Emergency shelter; call for intake',cutoff:'Call before arrival',pet:'Ask provider',tags:['ID / intake: call','Meals available'],map:'611 Reily Street Harrisburg PA'},
{id:'bethesda-women',name:'Bethesda Mission — Women & Children',address:'2101 N. Front Street, Harrisburg, PA 17110',phone:'717-257-4442',categories:['shelter','meal','clothing'],type:'Women and children shelter',audience:'Women + children',hours:'Emergency shelter; call for intake',cutoff:'Call for today’s capacity',pet:'Ask provider',tags:['Family intake','Meals available'],map:'2101 N Front Street Harrisburg PA'},
{id:'daily-bread',name:'Downtown Daily Bread',address:'234 S. Street, Harrisburg, PA 17101',phone:'717-238-4717',categories:['meal','clothing','pantry'],type:'Soup kitchen + day shelter',audience:'Open to community',hours:'See official schedule before travel',cutoff:'Call for meal and shower times',pet:'Ask provider',tags:['Meals','Showers','Laundry'],map:'234 South Street Harrisburg PA'},
{id:'shalom',name:'Shalom House',address:'9 S. 15th Street, Harrisburg, PA 17105',phone:'717-232-3482',categories:['shelter','hotline'],type:'Emergency shelter',audience:'Women + children',hours:'Temporary shelter; call intake line',cutoff:'Call for availability',pet:'Ask provider',tags:['Domestic crisis','Case management'],map:'9 S 15th Street Harrisburg PA'},
{id:'interfaith',name:'Catholic Charities — Interfaith Shelter',address:'120 Willow Road, Suite C, Harrisburg, PA 17109',phone:'717-652-8740',categories:['shelter','financial','pantry'],type:'Family emergency assistance',audience:'Homeless families',hours:'Contact for current intake',cutoff:'Call before arrival',pet:'Ask provider',tags:['Families','Housing help'],map:'120 Willow Road Harrisburg PA'},
{id:'st-francis',name:'St. Francis of Assisi Parish',address:'1439 Market Street, Harrisburg, PA 17103',phone:'717-232-4735',categories:['pantry','financial','clothing'],type:'Parish mercy assistance',audience:'Neighbors seeking aid',hours:'Call parish office',cutoff:'Office hours vary',pet:'N/A',tags:['Possible parish support','Verify before travel'],map:'1439 Market Street Harrisburg PA'},
{id:'211',name:'PA 2-1-1 / Capital Area',address:'Call for the nearest available resource',phone:'211',categories:['hotline','shelter','meal','pantry','financial','clothing'],type:'24/7 resource information',audience:'Everyone',hours:'Available 24 hours',cutoff:'No appointment needed',pet:'Ask referral line',tags:['Free + confidential','Multiple languages'],map:'211 PA'}
];

const grid=document.querySelector('#resourceGrid');
const count=document.querySelector('#resultCount');
let active='all';

function card(item){
 const maps=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.map)}`;
 return `<article class="card">
  <div class="card-head"><span class="type-tag">${item.type}</span><span class="open-pill">Call to verify</span></div>
  <h3>${item.name}</h3>
  <p class="address">${item.address}</p>
  <div class="details">
   <div class="detail"><strong>Who is accepted</strong>${item.audience}</div>
   <div class="detail"><strong>Hours / intake</strong>${item.cutoff}</div>
   <div class="detail"><strong>Phone</strong>${item.phone}</div>
   <div class="detail"><strong>Pets</strong>${item.pet}</div>
  </div>
  <div class="card-actions">
   <a class="primary" href="tel:${item.phone.replace(/[^0-9+]/g,'')}">Call now</a>
   <a href="${maps}" target="_blank" rel="noopener">Directions</a>
   <button type="button" onclick="shareCard('${item.id}')">Share / print</button>
  </div>
 </article>`;
}

function render(){
 const term=document.querySelector('#addressInput').value.trim().toLowerCase();
 let filtered=resources.filter(r=>active==='all'||r.categories.includes(active));
 if(term)filtered=filtered.filter(r=>`${r.name} ${r.address} ${r.type}`.toLowerCase().includes(term));
 grid.innerHTML=filtered.length?filtered.map(card).join(''):`<div class="card"><h3>No matching listing</h3><p>Call 2-1-1 for the nearest available resource.</p></div>`;
 count.textContent=`${filtered.length} ${filtered.length===1?'place':'places'}`;
 document.querySelector('#resultsTitle').textContent=active==='all'?'Immediate resources':document.querySelector(`.filter[data-filter="${active}"]`).textContent;
}

document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));button.classList.add('active');active=button.dataset.filter;render()}));
document.querySelector('#addressInput').addEventListener('input',render);

document.querySelector('#locationButton').addEventListener('click',()=>{
 if(!navigator.geolocation){toast('Location is not available in this browser.');return}
 navigator.geolocation.getCurrentPosition(()=>{toast('Location found. Showing Harrisburg-area resources.');document.querySelector('#addressInput').value='Harrisburg';render()},()=>toast('Could not access location. Enter an address or ZIP instead.'),{timeout:8000});
});

window.shareCard=function(id){
 const r=resources.find(x=>x.id===id); const text=`${r.name}\n${r.address}\nPhone: ${r.phone}\n${r.type}\nPlease call first: hours and availability can change.`;
 if(navigator.share){navigator.share({title:r.name,text}).catch(()=>{});}else if(navigator.clipboard){navigator.clipboard.writeText(text).then(()=>toast('Resource details copied.'));}
 window.print;
};

function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),3000)}
render();
