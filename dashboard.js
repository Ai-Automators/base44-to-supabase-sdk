const icons = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  car:'<path d="M5 17H3v-5l2-1 2-5h10l2 5 2 1v5h-2M5 17h14M5 17v2m14-2v2M7 11h10M7 14h.01M17 14h.01"/>',
  pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  activity:'<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.9l.06.06-2 3.46-.08-.02a1.7 1.7 0 0 0-1.82.65l-.05.07h-4l-.03-.08A1.7 1.7 0 0 0 10 20.4l-.08.02-2-3.46.06-.06a1.7 1.7 0 0 0 .34-1.9l-.04-.08-3.4-2v-2l3.4-2 .04-.08a1.7 1.7 0 0 0-.34-1.9l-.06-.06 2-3.46.08.02a1.7 1.7 0 0 0 1.82-.65l.05-.07h4l.03.08a1.7 1.7 0 0 0 1.82.65l.08-.02 2 3.46-.06.06a1.7 1.7 0 0 0-.34 1.9l.04.08 3.4 2v2l-3.4 2Z"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  chevron:'<path d="m9 18 6-6-6-6"/>', down:'<path d="m6 9 6 6 6-6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  power:'<path d="M12 2v10M6.4 5.6a8 8 0 1 0 11.2 0"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-3 3 2 2m-5 1 2 2"/>',
  fuel:'<path d="M5 21V4h10v17M3 21h14M8 7h4M15 11h2l2 2v4a2 2 0 0 0 4 0V9l-3-3"/>',
  battery:'<rect x="3" y="6" width="16" height="12" rx="2"/><path d="M22 10v4M7 12h8M11 8v8"/>',
  signal:'<path d="M2 20h3v-4H2zM8 20h3v-8H8zM14 20h3V8h-3zM20 20h2V4h-2z"/>',
  arrow:'<path d="M5 12h14m-5-5 5 5-5 5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  close:'<path d="M18 6 6 18M6 6l12 12"/>',
  filter:'<path d="M4 7h16M7 12h10M10 17h4"/>',
};
const icon = (name, size=20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const vehicles = [
  {id:'camaro', name:'Camaro ZL1', make:'Chevrolet', year:2023, plate:'CAL 2741', engine:'off', alarm:'armed', ignition:'off', fuel:78, battery:94, location:'San Francisco, CA', address:'245 Market Street, San Francisco, CA', image:'car-main.jpg', online:true},
  {id:'mercedes', name:'AMG GT', make:'Mercedes-Benz', year:2022, plate:'GRD 8820', engine:'running', alarm:'armed', ignition:'on', fuel:64, battery:87, location:'Oakland, CA', address:'189 Grand Avenue, Oakland, CA', image:'car-second.jpg', online:true},
  {id:'bmw', name:'M4 Competition', make:'BMW', year:2021, plate:'BMW 9216', engine:'off', alarm:'armed', ignition:'off', fuel:82, battery:91, location:'San Jose, CA', address:'80 South Market Street, San Jose, CA', image:'car-third.jpg', online:true},
];
let selected = vehicles[0].id;
let activeNav = 'Dashboard';
let showAllActivity = false;
let events = [
  {vehicle:'camaro', type:'shield', title:'Alarm armed', detail:'Camaro ZL1 · Security system', time:'10 minutes ago', tone:'green'},
  {vehicle:'mercedes', type:'power', title:'Engine started', detail:'AMG GT · Remote start', time:'32 minutes ago', tone:'blue'},
  {vehicle:'bmw', type:'pin', title:'Vehicle parked', detail:'M4 Competition · San Jose, CA', time:'2 hours ago', tone:'orange'},
  {vehicle:'camaro', type:'lock', title:'Vehicle secured', detail:'Camaro ZL1 · All systems secure', time:'Yesterday', tone:'green'},
];
const nav = [['Dashboard','grid'],['My Vehicles','car'],['Live Tracking','pin'],['Security','shield'],['Activity Log','activity'],['Settings','settings']];
const v = () => vehicles.find(item => item.id === selected);
function render() {
 const car=v();
 document.querySelector('#app').innerHTML = `
 <aside class="sidebar">
   <div class="brand"><div class="brand-mark">${icon('shield',23)}</div><div>motor<span>guard</span><small>CONNECTED VEHICLES</small></div></div>
   <div class="side-label">MAIN MENU</div>
   <nav aria-label="Main navigation">${nav.map(([name,i])=>`<button class="nav-item ${activeNav===name?'active':''}" data-nav="${name}" aria-label="${name}">${icon(i,19)}<span>${name}</span></button>`).join('')}</nav>
   <div class="sidebar-bottom"><div class="help-icon">${icon('shield',20)}</div><strong>Peace of mind,<br>wherever you go.</strong><p>Your vehicles, always within reach.</p><button id="learn-more">Learn more ${icon('arrow',15)}</button></div>
   <div class="side-footer"><div class="avatar">A</div><div><strong>Alex Morgan</strong><small>Personal account</small></div>${icon('down',16)}</div>
 </aside>
 <main class="main">
   <header class="topbar"><div class="breadcrumb">Pages <span>/</span> <strong>${escapeHtml(activeNav)}</strong></div><div class="top-actions"><div class="demo-badge"><span></span> DEMO MODE</div><button class="icon-button search-button" aria-label="Search vehicles">${icon('search',19)}</button><button class="icon-button notification-button" aria-label="View notifications">${icon('bell',19)}<i></i></button><div class="top-divider"></div><div class="avatar top-avatar">A</div><span class="profile-name">Alex Morgan</span>${icon('down',15)}</div></header>
   <div class="content">
    <section class="welcome"><div><div class="eyebrow">YOUR COMMAND CENTER <span>✦</span></div><h1>Good morning, Alex <span>👋</span></h1><p>Here's what's happening with your vehicles today.</p></div><button class="add-button" id="add-vehicle">${icon('plus',18)} Add vehicle</button></section>
    <section class="summary" aria-label="Fleet overview">
      <div class="summary-item"><div class="summary-icon blue">${icon('car')}</div><div><span>Total vehicles</span><strong>${String(vehicles.length).padStart(2,'0')}</strong></div></div>
      <div class="summary-item"><div class="summary-icon green">${icon('signal')}</div><div><span>Vehicles online</span><strong>${String(vehicles.filter(x=>x.online).length).padStart(2,'0')} <em>${vehicles.every(x=>x.online)?'All connected':'Some offline'}</em></strong></div></div>
      <div class="summary-item"><div class="summary-icon purple">${icon('shield')}</div><div><span>Security status</span><strong>${vehicles.filter(x=>x.alarm==='armed').length===vehicles.length?'All secure': 'Needs attention'} <em class="secure-dot" style="color:${vehicles.every(x=>x.alarm==='armed')?'#2daf7d':'#e8a449'}">●</em></strong></div></div>
      <div class="summary-item"><div class="summary-icon orange">${icon('activity')}</div><div><span>Active alerts</span><strong>00 <em class="muted">You're all clear</em></strong></div></div>
    </section>
    <div class="section-heading"><div><h2>Vehicle overview</h2><p>Stay connected to what moves you.</p></div><button class="text-link" data-nav="My Vehicles">View all vehicles ${icon('arrow',16)}</button></div>
    <section class="overview-grid">
      <div class="vehicle-hero" style="background-image:linear-gradient(90deg,rgba(10,20,33,.98) 0%,rgba(10,20,33,.88) 31%,rgba(10,20,33,.1) 100%),linear-gradient(0deg,rgba(10,20,33,.75),transparent 50%),url('./public/images/${car.image}')">
        <div class="hero-top"><span class="hero-label">SELECTED VEHICLE</span><span class="online"><i style="background:${car.online?'#39c68b':'#9aa6b5'}"></i> ${car.online?'Online':'Offline'}</span></div>
        <div class="hero-copy"><div class="hero-kicker">${escapeHtml(car.year)} ${escapeHtml(car.make)}</div><h2>${escapeHtml(car.name)}</h2><div class="plate">${escapeHtml(car.plate)}</div></div>
        <div class="hero-bottom"><div>${icon('pin',16)} ${escapeHtml(car.location)}</div><button id="hero-details">Vehicle details ${icon('arrow',16)}</button></div>
      </div>
      <div class="control-card"><div class="card-heading"><div><h3>Quick controls</h3><p>You're in the driver's seat.</p></div><span class="live-pill">DEMO</span></div>
       <div class="control-grid">
        <button class="control engine" data-action="engine"><span class="control-icon">${icon('power',23)}</span><span><strong>${car.engine==='running'?'Stop engine':'Start engine'}</strong><small>Engine is ${car.engine==='running'?'running':'off'}</small></span>${icon('chevron',16)}</button>
        <button class="control" data-action="alarm"><span class="control-icon">${icon('lock',23)}</span><span><strong>${car.alarm==='armed'?'Disarm alarm':'Arm alarm'}</strong><small>Alarm is ${car.alarm}</small></span>${icon('chevron',16)}</button>
        <button class="control" data-action="ignition"><span class="control-icon">${icon('key',23)}</span><span><strong>Ignition ${car.ignition==='on'?'off':'on'}</strong><small>Ignition is ${car.ignition}</small></span>${icon('chevron',16)}</button>
        <button class="control" data-action="locate"><span class="control-icon">${icon('pin',23)}</span><span><strong>Locate vehicle</strong><small>View current location</small></span>${icon('chevron',16)}</button>
       </div><div class="control-note">${icon('shield',15)} Demo controls only — no commands are sent to a vehicle.</div>
      </div>
    </section>
    <div class="lower-grid">
      <section class="vehicles-section"><div class="section-heading compact"><div><h2>My vehicles <span class="count">${vehicles.length}</span></h2><p>Select a vehicle to view its status.</p></div><button class="round-button" id="next-vehicle" aria-label="Select next vehicle">${icon('arrow',17)}</button></div><div class="vehicle-list">${vehicles.map(item=>`<button class="vehicle-row ${item.id===selected?'selected':''}" data-vehicle="${item.id}"><div class="vehicle-thumb" style="background-image:url('./public/images/${item.image}')"></div><div class="vehicle-info"><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.year)} ${escapeHtml(item.make)}</span><small><i style="background:${item.online?'#39c68b':'#9aa6b5'}"></i> ${item.online?'Online':'Offline'} <b>·</b> ${escapeHtml(item.plate)}</small></div><div class="row-right"><span class="${item.engine==='running'?'running':'off'}">${item.engine==='running'?'Engine on':'Engine off'}</span>${icon('chevron',17)}</div></button>`).join('')}</div></section>
      <section class="activity-section"><div class="section-heading compact"><div><h2>Recent activity</h2><p>A quick look at your latest updates.</p></div><button class="text-link" id="activity-toggle">${showAllActivity?'Show less':'View all'} ${icon('arrow',15)}</button></div><div class="activity-list">${events.slice(0,showAllActivity?events.length:3).map(event=>`<div class="activity-row"><div class="event-icon ${event.tone}">${icon(event.type,18)}</div><div class="event-detail"><strong>${escapeHtml(event.title)}</strong><span>${escapeHtml(event.detail)}</span></div><time>${escapeHtml(event.time)}</time></div>`).join('')}</div></section>
      <section class="location-section" id="location"><div class="section-heading compact"><div><h2>Last known location</h2><p>${escapeHtml(car.name)}</p></div><button class="round-button" id="expand-location" aria-label="Show location details">${icon('arrow',17)}</button></div><div class="map"><div class="map-road road-one"></div><div class="map-road road-two"></div><div class="map-road road-three"></div><div class="map-road road-four"></div><div class="map-water"></div><span class="map-label label-one">DOWNTOWN</span><span class="map-label label-two">SOUTH BEACH</span><div class="map-pin">${icon('car',19)}</div><div class="map-zoom">+<br>−</div></div><div class="location-address"><span class="location-icon">${icon('pin',16)}</span><div><strong>${escapeHtml(car.address)}</strong><small>Last updated just now · Demo location</small></div></div></section>
    </div>
    <footer><span>© 2024 MotorGuard. Made for the road ahead.</span><span>Designed for peace of mind <span class="heart">♥</span></span></footer>
   </div>
 </main><div id="toast" role="status" aria-live="polite"></div><div id="modal-root"></div>`;
 bind();
}
function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('visible');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('visible'),3000)}
function bind(){
 document.querySelectorAll('[data-vehicle]').forEach(el=>el.onclick=()=>{selected=el.dataset.vehicle;render()});
 document.querySelectorAll('[data-nav]').forEach(el=>el.onclick=()=>{activeNav=el.dataset.nav;render(); if(activeNav==='My Vehicles') document.querySelector('.vehicles-section').scrollIntoView({behavior:'smooth',block:'center'}); else if(activeNav==='Activity Log') document.querySelector('.activity-section').scrollIntoView({behavior:'smooth',block:'center'}); else if(activeNav==='Live Tracking') document.querySelector('#location').scrollIntoView({behavior:'smooth',block:'center'}); else if(activeNav==='Security') toast(`Demo security: ${v().name} alarm is ${v().alarm}.`); else if(activeNav==='Settings') toast('Demo mode is active.');});
 document.querySelectorAll('[data-action]').forEach(el=>el.onclick=()=>{const car=v(), action=el.dataset.action;if(action==='locate'){document.querySelector('#location').scrollIntoView({behavior:'smooth',block:'center'});toast(`Showing demo location for ${car.name}`);return} let title, type;if(action==='engine'){car.engine=car.engine==='off'?'running':'off';title=car.engine==='running'?'Engine started':'Engine stopped';type='power'}if(action==='alarm'){car.alarm=car.alarm==='armed'?'disarmed':'armed';title=`Alarm ${car.alarm}`;type='shield'}if(action==='ignition'){car.ignition=car.ignition==='off'?'on':'off';title=`Ignition turned ${car.ignition}`;type='key'}events.unshift({vehicle:car.id,type,title,detail:`${car.name} · Demo control`,time:'Just now',tone:'blue'});render();toast(`${title} in demo mode`)});
 document.querySelector('#next-vehicle').onclick=()=>{selected=vehicles[(vehicles.findIndex(x=>x.id===selected)+1)%vehicles.length].id;render()};
 document.querySelector('#activity-toggle').onclick=()=>{showAllActivity=!showAllActivity;render()};
 document.querySelector('#hero-details').onclick=()=>toast(`${v().name} · Fuel ${v().fuel}% · Battery ${v().battery}%`);
 document.querySelector('#expand-location').onclick=()=>toast(v().address);
 document.querySelector('.notification-button').onclick=()=>toast('No new alerts. Your demo vehicles are all clear.');
 document.querySelector('.search-button').onclick=()=>{document.querySelector('.vehicles-section').scrollIntoView({behavior:'smooth',block:'center'});toast('Select a vehicle from your garage.')};
 document.querySelector('#learn-more').onclick=()=>toast('MotorGuard keeps your vehicle controls and updates in one place.');
 document.querySelector('#add-vehicle').onclick=showAddVehicle;
}
function showAddVehicle(){
 const root=document.querySelector('#modal-root');root.innerHTML=`<div class="modal-backdrop"><form class="modal"><div class="modal-head"><div><h2>Add a vehicle</h2><p>Add a vehicle to your demo garage.</p></div><button type="button" class="icon-button" id="close-modal" aria-label="Close">${icon('close')}</button></div><label>Vehicle name<input name="name" required maxlength="40" placeholder="e.g. My daily driver" /></label><div class="form-row"><label>Make<input name="make" required maxlength="30" placeholder="e.g. Toyota" /></label><label>Year<input name="year" type="number" min="1900" max="2100" required placeholder="2024" /></label></div><label>License plate<input name="plate" required maxlength="20" placeholder="e.g. ABC 1234" /></label><button class="add-button modal-submit" type="submit">Add to garage</button></form></div>`;
 root.querySelector('#close-modal').onclick=()=>root.innerHTML='';root.querySelector('.modal-backdrop').onclick=e=>{if(e.target===e.currentTarget)root.innerHTML=''};
 root.querySelector('form').onsubmit=e=>{e.preventDefault();const data=new FormData(e.currentTarget);const car={id:crypto.randomUUID(),name:data.get('name').trim(),make:data.get('make').trim(),year:data.get('year'),plate:data.get('plate').trim(),engine:'off',alarm:'disarmed',ignition:'off',fuel:0,battery:0,location:'Location unavailable',address:'Location unavailable',image:'car-main.jpg',online:false};if(!car.name||!car.make||!car.plate)return;vehicles.push(car);selected=car.id;render();toast(`${car.name} added to your demo garage`)};
 root.querySelector('input').focus();
}
render();
