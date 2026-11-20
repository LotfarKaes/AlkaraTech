/* AlkaraTech — interaction engine */
/* ============================================================
   Accessible interactions for the AlkaraTech website
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
'use strict';
document.documentElement.classList.add('js-ready');
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Light / dark theme ---------- */
var THEME_KEY='alkara-theme';
function getTheme(){
  var t=document.documentElement.getAttribute('data-theme');
  return t==='light'?'light':'dark';
}
function setTheme(theme){
  theme=theme==='light'?'light':'dark';
  document.documentElement.setAttribute('data-theme',theme);
  try{localStorage.setItem(THEME_KEY,theme)}catch(e){}
  var meta=$('meta[name="theme-color"]');
  if(meta)meta.setAttribute('content',theme==='light'?'#F3F6FC':'#06080F');
  var next=theme==='light'?'dark':'light';
  var label=next==='light'?'Switch to light mode':'Switch to dark mode';
  $$('[data-theme-toggle]').forEach(function(btn){
    btn.setAttribute('aria-label',label);
    btn.setAttribute('title',next==='light'?'Light mode':'Dark mode');
  });
  var lbl=$('[data-theme-toggle-label]');
  if(lbl)lbl.textContent=theme==='light'?'Dark mode':'Light mode';
}
function toggleTheme(){setTheme(getTheme()==='dark'?'light':'dark')}
$$('[data-theme-toggle]').forEach(function(btn){btn.addEventListener('click',toggleTheme)});
setTheme(getTheme());

/* ---------- Toast ---------- */
var toastEl=$('#toast'),toastMsg=$('#toastMsg'),toastT=null;
if(!toastEl||!toastMsg){
  toastEl=document.createElement('div');
  toastEl.id='toast';
  toastEl.className='toast';
  toastEl.setAttribute('role','status');
  toastEl.setAttribute('aria-live','polite');
  toastEl.innerHTML=
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'+
    '<span id="toastMsg"></span>';
  document.body.appendChild(toastEl);
  toastMsg=$('#toastMsg');
}
function toast(msg){
  toastMsg.textContent=msg;toastEl.classList.add('show');
  clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove('show')},3400);
}

/* ---------- Navbar: scrolled state + hide-on-scroll-down ---------- */
var navbar=$('#navbar'),navEl=$('#navbar')&&$('.nav');
var lastY=window.scrollY;
window.addEventListener('scroll',function(){
  var y=window.scrollY;
  navEl.classList.toggle('scrolled',y>24);
  if(y>lastY&&y>340&&!document.body.classList.contains('modal-open')){navbar.classList.add('hide')}
  else{navbar.classList.remove('hide')}
  lastY=y;
},{passive:true});

/* ---------- Mobile drawer nav ---------- */
var burger=$('#burger'),mnav=$('#mnav');
function closeMnav(){
  mnav.classList.remove('open');burger.classList.remove('open');
  burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open navigation menu');
  document.body.classList.remove('modal-open');
}
if (burger && mnav) {
  burger.addEventListener('click',function(){
    var open=mnav.classList.toggle('open');
    burger.classList.toggle('open',open);
    burger.setAttribute('aria-expanded',open?'true':'false');
    burger.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
    document.body.classList.toggle('modal-open',open);
  });
  $$('.mnav-a, [data-close-mnav]',mnav).forEach(function(a){a.addEventListener('click',closeMnav)});
}

/* ---------- Modal / drawer manager (focus trap + ESC + scroll lock) ---------- */
var lastFocus=null;
function openLayer(el){
  lastFocus=document.activeElement;
  el.classList.add('open');el.setAttribute('aria-hidden','false');
  document.body.classList.add('modal-open');
  var f=el.querySelector('input,select,textarea,button:not(.modal-x)');
  setTimeout(function(){f&&f.focus()},80);
}
function closeLayer(el){
  el.classList.remove('open');el.setAttribute('aria-hidden','true');
  if(!$('.modal.open')&&!$('.drawer.open')&&!(mnav&&mnav.classList.contains('open'))){document.body.classList.remove('modal-open')}
  if(lastFocus){lastFocus.focus()}
}
document.addEventListener('click',function(e){
  var opener=e.target.closest('[data-open]');
  if(opener){e.preventDefault();
    var t=opener.getAttribute('data-open');
    if(t==='booking'){
      var bd=$('#bookingDrawer');
      if(bd){resetBooking();openLayer(bd)}else{toast('Booking is not available on this page.')}
    }
    if(t==='scope'){
      var sm=$('#scopeModal');
      if(sm){resetScope();openLayer(sm)}else{toast('Project scope form is not available on this page.')}
    }
    return;
  }
  if(e.target.closest('[data-close]')){var l=e.target.closest('.modal,.drawer');if(l)closeLayer(l)}
});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){
    $$('.modal.open,.drawer.open').forEach(closeLayer);
    if(mnav&&mnav.classList.contains('open'))closeMnav();
  }
  if(e.key==='Tab'){
    var open=$('.modal.open,.drawer.open');if(!open)return;
    var foci=$$('a[href],button:not([disabled]),input,select,textarea',open).filter(function(el){return el.offsetParent!==null});
    if(!foci.length)return;
    var first=foci[0],last=foci[foci.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
});
/* body scroll lock */
var lockStyle=document.createElement('style');
lockStyle.textContent='.modal-open{overflow:hidden}';
document.head.appendChild(lockStyle);

/* ---------- Scope modal ---------- */
function resetScope(){$('#scopeForm').style.display='';$('#scopeDone').classList.remove('show');$('#scopeFormEl').reset()}
var scopeFormEl=$('#scopeFormEl');
if(scopeFormEl) scopeFormEl.addEventListener('submit',function(e){
  e.preventDefault();
  var f=this;
  if(!f.name.value.trim()||!f.email.value.trim()||!f.idea.value.trim()){toast('Please fill in your name, email and project idea.');return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value)){toast('That email looks off — mind checking it?');f.email.focus();return}
  $('#scopeForm').style.display='none';$('#scopeDone').classList.add('show');
});

/* ---------- Booking drawer ---------- */
var selSlot=null;
$$('#slotGrid .slot:not(.full)').forEach(function(s){
  s.addEventListener('click',function(){
    $$('#slotGrid .slot').forEach(function(x){x.classList.remove('sel')});
    s.classList.add('sel');selSlot=s.textContent.trim();
  });
});
function resetBooking(){
  $('#bookFlow').style.display='';$('#bookDone').style.display='none';
  $$('#slotGrid .slot').forEach(function(x){x.classList.remove('sel')});selSlot=null;
  $('#bookFormEl').reset();
}
var bookFormEl=$('#bookFormEl');
if(bookFormEl) bookFormEl.addEventListener('submit',function(e){
  e.preventDefault();
  var f=this;
  if(!selSlot){toast('Pick a time slot first ⚡');return}
  if(!f.bname.value.trim()||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.bemail.value)){toast('Add your name and a valid email to reserve.');return}
  $('#bookFlow').style.display='none';
  $('#bookDoneMsg').textContent='Your request for '+selSlot+' is ready for '+f.bemail.value.trim()+'. Connect this form to a calendar service before launch to send and confirm the booking.';
  $('#bookDone').style.display='flex';
});

/* ---------- Services tabs ---------- */
var tabBtns=$$('.tab-btn'),panels=$$('.tpanel');
tabBtns.forEach(function(btn){
  btn.addEventListener('click',function(){
    tabBtns.forEach(function(b){b.classList.remove('active');b.setAttribute('aria-selected','false')});
    panels.forEach(function(p){p.classList.remove('active');p.setAttribute('hidden','')});
    btn.classList.add('active');btn.setAttribute('aria-selected','true');
    var panel=$('#'+btn.getAttribute('aria-controls'));
    panel.classList.add('active');panel.removeAttribute('hidden');
  });
});

/* ---------- Scroll reveal (IntersectionObserver) ---------- */
var revealEls=$$('.reveal,.reveal-l,.reveal-r,.reveal-z');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}
    });
  },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  revealEls.forEach(function(el){
    io.observe(el);
    var rect=el.getBoundingClientRect();
    if(rect.top<window.innerHeight*0.92&&rect.bottom>0){el.classList.add('in')}
  });
}else{revealEls.forEach(function(el){el.classList.add('in')})}

/* ---------- Hero counters ---------- */
function animCount(el){
  var target=parseFloat(el.getAttribute('data-count')),suffix=el.getAttribute('data-suffix')||'';
  if(reduceMotion){el.textContent=target+suffix;return}
  var t0=null,dur=1600;
  function step(ts){
    if(!t0)t0=ts;
    var p=Math.min((ts-t0)/dur,1),e=1-Math.pow(1-p,3);
    el.textContent=Math.round(target*e)+suffix;
    if(p<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
var counted=false;
var dashIO=new IntersectionObserver(function(en){
  if(en[0].isIntersecting&&!counted){counted=true;$$('.count').forEach(animCount)}
},{threshold:.3});
if($('#heroDash'))dashIO.observe($('#heroDash'));

/* ---------- Global cursor light + glass tilt / glare ---------- */
if(!reduceMotion&&window.matchMedia('(hover:hover)').matches){
  var root=document.documentElement;
  var spotlight=$('#cursorSpotlight');
  if(!spotlight){
    spotlight=document.createElement('div');
    spotlight.id='cursorSpotlight';
    spotlight.className='cursor-spotlight';
    spotlight.setAttribute('aria-hidden','true');
    document.body.appendChild(spotlight);
  }
  var gridGlow=document.createElement('div');
  gridGlow.className='bg-fx-grid-glow';
  gridGlow.setAttribute('aria-hidden','true');
  document.body.insertBefore(gridGlow,spotlight);
  var glowPending=false,gx=0,gy=0;
  function paintGlow(){
    glowPending=false;
    root.style.setProperty('--mx',gx+'px');
    root.style.setProperty('--my',gy+'px');
  }
  window.addEventListener('mousemove',function(e){
    gx=e.clientX;gy=e.clientY;
    document.body.classList.add('has-pointer');
    if(!glowPending){glowPending=true;requestAnimationFrame(paintGlow)}
  },{passive:true});
  document.documentElement.addEventListener('mouseleave',function(){
    document.body.classList.remove('has-pointer');
  });
  var tiltSel='.tilt, .glass.hover-lift, .price-card.glass, .folio-card, .calc-panel.glass, #heroDash';
  $$(tiltSel).forEach(function(card){
    if(card.classList.contains('magnetic'))return;
    card.classList.add('tilt');
    if(!$('.tilt-glare',card)){
      var glare=document.createElement('div');
      glare.className='tilt-glare';
      glare.setAttribute('aria-hidden','true');
      card.appendChild(glare);
    }
    card.addEventListener('mousemove',function(e){
      var r=card.getBoundingClientRect();
      var px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
      var rx=(py-.5)*-5,ry=(px-.5)*6;
      card.classList.add('is-glare-active');
      card.style.transform='perspective(900px) rotateX('+rx+'deg) rotateY('+ry+'deg) translateY(-4px)';
      card.style.setProperty('--gx',(px*100)+'%');
      card.style.setProperty('--gy',(py*100)+'%');
    });
    card.addEventListener('mouseleave',function(){
      card.classList.remove('is-glare-active');
      card.style.transform='';
    });
  });
}

/* ---------- Magnetic buttons ---------- */
if(!reduceMotion&&window.matchMedia('(hover:hover)').matches){
  $$('.magnetic').forEach(function(b){
    b.addEventListener('mousemove',function(e){
      var r=b.getBoundingClientRect();
      var x=(e.clientX-r.left-r.width/2)*.18,y=(e.clientY-r.top-r.height/2)*.28;
      b.style.transform='translate('+x+'px,'+y+'px)';
    });
    b.addEventListener('mouseleave',function(){b.style.transform=''});
  });
}

/* ---------- Active nav link on scroll ---------- */
var secIds=['services','proof','estimator','pricing','faq'];
var navAs=$$('#navLinks a');
var hasSections=secIds.some(function(id){return !!document.getElementById(id)});
if(hasSections){
  window.addEventListener('scroll',function(){
    var pos=window.scrollY+140,active='';
    secIds.forEach(function(id){var s=document.getElementById(id);if(s&&s.offsetTop<=pos)active=id});
    navAs.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+active)});
  },{passive:true});
}

/* ---------- FAQ accordion ---------- */
$$('.faq').forEach(function(f){
  var q=$('.faq-q',f),a=$('.faq-a',f);
  q.addEventListener('click',function(){
    var isOpen=f.classList.contains('open');
    $$('.faq.open').forEach(function(o){if(o!==f){o.classList.remove('open');$('.faq-a',o).style.maxHeight=null;$('.faq-q',o).setAttribute('aria-expanded','false')}});
    f.classList.toggle('open',!isOpen);
    q.setAttribute('aria-expanded',!isOpen?'true':'false');
    a.style.maxHeight=!isOpen?a.scrollHeight+'px':null;
  });
});

/* ---------- MVP Estimator ---------- */
var BASE_DAYS_LO=3,BASE_DAYS_HI=6,BASE_LO=1100,BASE_HI=1700; /* core foundation */
var feats=$$('#featList .feat');
function fmtMoney(n){return '$'+n.toLocaleString('en-US')}
function recalc(){
  var dLo=BASE_DAYS_LO,dHi=BASE_DAYS_HI,lo=BASE_LO,hi=BASE_HI,n=0;
  feats.forEach(function(f){
    if(f.classList.contains('on')){
      n++;dLo+=parseInt(f.getAttribute('data-days'),10);
      dHi+=parseInt(f.getAttribute('data-days'),10)+1;
      lo+=parseInt(f.getAttribute('data-lo'),10);hi+=parseInt(f.getAttribute('data-hi'),10);
    }
  });
  /* AI-acceleration discount curve: more features → tighter, discounted bundle */
  if(n>=4){lo=Math.round(lo*.9);hi=Math.round(hi*.92)}
  if(n>=6){lo=Math.round(lo*.94);hi=Math.round(hi*.95)}
  var daysEl=$('#estDays'),priceEl=$('#estPrice');
  var prevD=daysEl.dataset.v,prevP=priceEl.dataset.v;
  var newD=dLo+'–'+dHi,newP='[PRICE RANGE]';
  if(prevD!==newD||prevP!==newP){
    daysEl.innerHTML=dLo+'–'+dHi+' <span style="font-size:.42em;color:var(--ink-3)">DAYS</span>';
    priceEl.textContent=newP;
    daysEl.dataset.v=newD;priceEl.dataset.v=newP;
    daysEl.animate?daysEl.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'}):0;
    priceEl.animate?priceEl.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'}):0;
  }
  $('#calcBar').style.width=Math.min(14+dLo*5.2,100)+'%';
  $('#calcFeatNote').textContent=n+' feature'+(n===1?'':'s')+' selected · core SaaS foundation included';
}
feats.forEach(function(f){
  f.addEventListener('click',function(){
    f.classList.toggle('on');
    f.setAttribute('aria-pressed',f.classList.contains('on')?'true':'false');
    recalc();
  });
});
recalc();
var calcSubmit=$('#calcSubmit');
if(calcSubmit) calcSubmit.addEventListener('click',function(){
  var em=$('#calcEmail');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value.trim())){toast('Enter a valid email to request a project review.');em.focus();return}
  var n=feats.filter(function(f){return f.classList.contains('on')}).length;
  $('#calcOkScope').textContent=n+' feature'+(n===1?'':'s');
  $('#calcOk').classList.add('show');
  em.value='';
  toast('Project review request is ready. Connect the form before launch to receive it.');
});

/* ---------- About page contact form ---------- */
var contactForm=$('#contactFormEl');
if(contactForm) contactForm.addEventListener('submit',function(e){
  e.preventDefault();
  var f=this;
  var name=(f.name&&f.name.value||'').trim();
  var email=(f.email&&f.email.value||'').trim();
  var desc=(f.desc&&f.desc.value||'').trim();
  if(!name||!email||!desc){toast('Please fill in your name, email, and a short description.');return}
  if(!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email)){toast('That email looks off — mind checking it?');return}
  toast('Thanks — we received your message. Connect this form before launch to deliver it.');
  try{f.reset()}catch(err){}
});

/* ---------- Illustrative product examples ---------- */
var CASES={
  p1:{tag:'Illustrative concept · B2B SaaS',title:'Example: B2B Lead Intelligence',
    stack:['Next.js','TypeScript','PostgreSQL','Stripe','AWS'],
    intro:'A product concept for sales teams that need one place to research leads, track usage, and review lead quality.',
    rows:[['Core users','Sales and growth teams'],['Possible architecture','Next.js, TypeScript, PostgreSQL, and Stripe'],['Key workflow','Import leads, enrich records, score fit, and export approved contacts'],['Important controls','Team roles, usage limits, audit history, and data-quality checks']],
    note:'Illustrative example only. Final features, technology, cost, and delivery time depend on the approved scope.'},
  p2:{tag:'Illustrative concept · HealthTech',title:'Example: Practice Management',
    stack:['C# .NET 8','React','SQL Server','Azure'],
    intro:'A practice-management concept with appointment booking, patient access, staff tools, and a careful path away from an older system.',
    rows:[['Core users','Patients, practitioners, and operations staff'],['Possible architecture','C#/.NET API, React, SQL Server, and Azure'],['Key workflow','Book appointments, manage schedules, and share approved information'],['Important controls','Role-based access, audit logs, migration checks, and privacy review']],
    note:'Illustrative example only. Healthcare projects require a separate security, privacy, and compliance review.'},
  p3:{tag:'Illustrative concept · AI support',title:'Example: AI Support Assistant',
    stack:['Next.js','OpenAI','Claude','Vector DB','Resend'],
    intro:'An AI assistant concept that answers from approved business content, gathers useful context, and hands complex questions to a person.',
    rows:[['Core users','Website visitors and support teams'],['Possible architecture','Next.js, an approved AI provider, a knowledge store, and CRM integration'],['Key workflow','Ask, find approved information, answer clearly, or request human help'],['Important controls','Source citations, topic limits, privacy rules, and conversation review']],
    note:'Illustrative example only. AI output must be tested, monitored, and limited to approved use cases.'},
  p4:{tag:'Illustrative concept · E-commerce',title:'Example: Programmatic Storefront',
    stack:['Next.js','ISR','PHP API','Cloudflare','Stripe'],
    intro:'An e-commerce concept that turns structured catalogue data into useful product and category pages with consistent quality controls.',
    rows:[['Core users','Buyers, sellers, and catalogue managers'],['Possible architecture','Next.js, a catalogue API, edge caching, and Stripe'],['Key workflow','Manage products, publish useful pages, browse the catalogue, and complete checkout'],['Important controls','Content quality, canonical URLs, stock data, and sitemap management']],
    note:'Illustrative example only. Search performance depends on content quality, competition, authority, and ongoing maintenance.'},
  p5:{tag:'Illustrative concept · Billing',title:'Example: Freelancer Billing',
    stack:['Vue.js','TypeScript','Laravel PHP','MySQL','Stripe'],
    intro:'A billing concept for freelancers who need recurring invoices, payment status, reminders, and a simple client view.',
    rows:[['Core users','Freelancers, small teams, and their clients'],['Possible architecture','Vue, TypeScript, Laravel, MySQL, and Stripe'],['Key workflow','Create an invoice, send it, track payment, and follow up when needed'],['Important controls','Tax settings, payment events, access rules, and reliable email delivery']],
    note:'Illustrative example only. Payment and tax requirements must be reviewed for the countries where the product operates.'},
  p6:{tag:'Illustrative concept · Logistics',title:'Example: Fleet Operations Dashboard',
    stack:['C# .NET','React','SignalR','Redis','TimescaleDB'],
    intro:'A logistics concept that receives vehicle events, presents live activity, and alerts staff when an important rule is triggered.',
    rows:[['Core users','Dispatchers, fleet managers, and support teams'],['Possible architecture','C#/.NET, React, SignalR, Redis, and a time-series database'],['Key workflow','Receive events, validate data, update the live view, and create alerts'],['Important controls','Retries, duplicate protection, access rules, and event history']],
    note:'Illustrative example only. Capacity and performance targets are confirmed after expected data volume is known.'}
};
$$('.folio-card').forEach(function(card){
  card.addEventListener('click',function(){
    var d=CASES[card.getAttribute('data-folio')];if(!d)return;
    var badges=d.stack.map(function(s){return '<span class="badge">'+s+'</span>'}).join(' ');
    var rows=d.rows.map(function(r){
      return '<div class="bs-row" style="padding:8px 0;border-bottom:1px solid var(--line)"><span style="color:var(--ink-3);font-family:var(--font-mono);font-size:.68rem;letter-spacing:.08em;text-transform:uppercase;flex:none;width:130px">'+r[0]+'</span><b style="font-weight:600;font-size:.86rem">'+r[1]+'</b></div>';
    }).join('');
    $('#folioContent').innerHTML=
      '<div class="pill" style="margin-bottom:14px">'+d.tag+'</div>'+
      '<h3 id="folioTitle">'+d.title+'</h3>'+
      '<p style="color:var(--ink-2);font-size:.92rem;margin:10px 0 18px">'+d.intro+'</p>'+
      '<div class="badges" style="margin-bottom:20px">'+badges+'</div>'+
      '<div style="background:var(--feat-bg);border:1px solid var(--line);border-radius:14px;padding:6px 16px;margin-bottom:18px">'+rows+'</div>'+
      '<p style="border-left:3px solid var(--cyan);padding:6px 0 6px 16px;color:var(--ink-2);font-size:.88rem">'+d.note+'</p>';
    openLayer($('#folioModal'));
  });
});
});
