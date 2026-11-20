/* AlkaraTech — interaction engine (from reference) */
/* ============================================================
   Alkara Tech Studio — interaction engine
   (vanilla JS equivalent of the framer-motion / React behaviors)
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
'use strict';
document.documentElement.classList.add('js-ready');
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Toast ---------- */
var toastEl=$('#toast'),toastMsg=$('#toastMsg'),toastT=null;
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
    if(t==='booking'){resetBooking();openLayer($('#bookingDrawer'))}
    if(t==='scope'){resetScope();openLayer($('#scopeModal'))}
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
  $('#bookDoneMsg').textContent='Calendar invite and receipt for '+selSlot+' are on their way to '+f.bemail.value.trim()+'. Come with your hardest architecture questions — that is what the hour is for.';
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

/* ---------- 3D tilt + glare ---------- */
if(!reduceMotion&&window.matchMedia('(hover:hover)').matches){
  $$('.tilt').forEach(function(card){
    card.addEventListener('mousemove',function(e){
      var r=card.getBoundingClientRect();
      var px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
      var rx=(py-.5)*-6,ry=(px-.5)*7;
      card.style.transform='perspective(900px) rotateX('+rx+'deg) rotateY('+ry+'deg) translateY(-3px)';
      card.style.setProperty('--gx',(px*100)+'%');card.style.setProperty('--gy',(py*100)+'%');
    });
    card.addEventListener('mouseleave',function(){card.style.transform=''});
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
window.addEventListener('scroll',function(){
  var pos=window.scrollY+140,active='';
  secIds.forEach(function(id){var s=document.getElementById(id);if(s&&s.offsetTop<=pos)active=id});
  navAs.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+active)});
},{passive:true});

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
  var newD=dLo+'–'+dHi,newP=fmtMoney(lo)+' – '+fmtMoney(hi);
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
$('#calcSubmit').addEventListener('click',function(){
  var em=$('#calcEmail');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value.trim())){toast('Enter a valid email to receive your blueprint.');em.focus();return}
  var n=feats.filter(function(f){return f.classList.contains('on')}).length;
  $('#calcOkScope').textContent=n+' feature'+(n===1?'':'s');
  $('#calcOk').classList.add('show');
  em.value='';
  toast('Blueprint request received ⚡ Check your inbox in ~5 minutes.');
});

/* ---------- Portfolio case studies ---------- */
var CASES={
  p1:{tag:'B2B SaaS · Lead Intelligence',title:'LeadForge — B2B Lead Intelligence',
    stack:['Next.js','TypeScript','PostgreSQL','Stripe','AWS'],
    intro:'A multi-tenant lead intelligence SaaS for outbound sales teams: AI-powered enrichment, credit-based metering and a real-time scoring dashboard. Built end-to-end in a single 14-day sprint.',
    rows:[['Time to launch','14 days (fixed scope held)'],['Architecture','Next.js App Router + TypeScript, PostgreSQL RLS multi-tenancy, Stripe metered billing'],['API performance','p95 < 180ms across 40+ endpoints'],['Business outcome','2,400 accounts and $18k MRR within the first month of launch'],['Lighthouse','99 Performance / 100 SEO / 100 Accessibility']],
    quote:'We priced three agencies before this. All quoted 4–6 months. This shipped in two weeks and scaled past our first thousand users without a single re-architecture." — GTM lead, LeadForge'},
  p2:{tag:'HealthTech · Practice Management',title:'ClinicSuite — Practice Management',
    stack:['C# .NET 8','React','SQL Server','Azure'],
    intro:'A healthcare group was running eleven clinics on a 2015 PHP monolith that collapsed every Monday peak. We rebuilt it as a typed C#/React platform with a contractual zero-SEO-loss migration.',
    rows:[['Time to launch','21 days full migration (phased, parallel-run)'],['Architecture','C# .NET 8 Web API, React 19 frontend, SQL Server with EF Core'],['SEO protection','Full 301 redirect map — 0% organic traffic loss at cutover'],['Performance','3.2× faster page loads, 62% fewer server errors'],['Business outcome','40,000+ appointments/year across 11 clinics, zero data-loss incidents']],
    quote:'Monday-morning crashes disappeared the week we switched. Staff noticed before patients did." — Operations director, ClinicSuite'},
  p3:{tag:'AI Wrapper · Support Automation',title:'CopilotDesk — AI Support Agent',
    stack:['Next.js','OpenAI','Claude','Pinecone','Resend'],
    intro:'A custom AI support agent trained on company docs, pricing pages and past tickets — with instant calendar booking and CRM sync. Built to prove AI support could actually resolve, not deflect.',
    rows:[['Time to launch','9 days from kickoff to live traffic'],['Architecture','Next.js streaming chat, RAG over Pinecone, GPT-4o + Claude fallback routing'],['Deflection rate','68% of tickets resolved without a human'],['Cost efficiency','<$0.04 average cost per conversation'],['Business outcome','Support headcount plan reduced from 4 hires to 1']],
    quote:'It answers our hardest pricing questions better than our newest hire did in month three." — Founder, CopilotDesk'},
  p4:{tag:'E-commerce · Programmatic SEO',title:'ArtisanDirect — Programmatic Storefront',
    stack:['Next.js','ISR','PHP API','Cloudflare','Stripe'],
    intro:'A marketplace for artisan goods where the growth engine IS the product: a Next.js ISR programmatic SEO system generating and interlinking 98,000 product pages, each individually indexed.',
    rows:[['Time to launch','16 days for platform + engine v1'],['Architecture','Next.js ISR page engine, PHP catalog API, edge-cached templates'],['SEO scale','98,000+ indexed pages, auto-generated sitemaps & internal links'],['Checkout','+41% conversion vs. the old Shopify theme'],['Performance','1.1s LCP on 4G mobile']],
    quote:'Organic revenue compounds every month while we sleep. The SEO engine paid for itself in week five." — Co-founder, ArtisanDirect'},
  p5:{tag:'Fintech · Freelancer Billing',title:'InvoicePilot — Freelancer Billing',
    stack:['Vue.js','TypeScript','Laravel PHP','MySQL','Stripe'],
    intro:'Subscription invoicing for freelancers who hate invoicing: recurring billing, automatic dunning emails and a Vue.js dashboard with real-time payment feeds.',
    rows:[['Time to launch','12 days MVP, then monthly partner sprints'],['Architecture','Vue 3 + TypeScript SPA, Laravel PHP API, MySQL'],['Reliability','99.98% uptime across 12 months'],['Business outcome','900+ paying freelancers, $2.1M invoiced through the platform'],['Billing','Stripe Connect with automated dunning cut failed payments 34%']],
    quote:'Dunning alone recovered a full month of revenue in the first quarter." — Founder, InvoicePilot'},
  p6:{tag:'Logistics · Telematics',title:'FleetLens — Telematics Dashboard',
    stack:['C# .NET','React','SignalR','Redis','TimescaleDB'],
    intro:'Real-time fleet telemetry: 14,000 GPS events per day ingested through hardened C#/.NET webhook pipelines, streamed live to a React operations dashboard with geofencing alerts.',
    rows:[['Time to launch','18 days build + hardening'],['Architecture','C# .NET webhook ingest with idempotency + retry queues, SignalR live streaming'],['Throughput','14,000 events/day at 28ms average processing'],['Reliability','0 missed webhook events since launch (dead-letter queue on standby, never used)'],['Ops impact','Geofence alerts cut unauthorized route usage 22%']],
    quote:'We can finally see the fleet live. Dispatch stopped guessing three weeks in." — Fleet manager, FleetLens'}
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
      '<div style="background:rgba(6,9,18,.6);border:1px solid var(--line);border-radius:14px;padding:6px 16px;margin-bottom:18px">'+rows+'</div>'+
      '<blockquote style="border-left:3px solid var(--cyan);padding:6px 0 6px 16px;color:var(--ink-2);font-size:.88rem;font-style:italic">'+d.quote+'</blockquote>';
    openLayer($('#folioModal'));
  });
});
});
