/* Home Visual · Real Estate: lingua IT/EN, offerta a pacchetti, demo interattive */
(function(){
'use strict';
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ======================= LISTINO (provvisorio) ======================= */
var QTA=[1,3,5];
var SHOW_PRICES=false; /* true = mostra i prezzi sul sito; false = solo nel PDF inviato */
var SERV=[
 {id:'home',  prezzi:[19,35,45],  st:'val'},
 {id:'motion',prezzi:[39,79,99],  st:'val'},
 {id:'tour',  prezzi:[39,79,99],  st:'inv'},
 {id:'tre_d', prezzi:[69,149,199],st:'inv'}
];

/* ======================= TESTI ======================= */
var T={
it:{
 title:'Home Visual | Valorizza i tuoi immobili',
 desc:'Virtual staging, video immobiliari, tour interattivi e assonometrie per agenzie, imprese di costruzione e sviluppatori.',
 nav_aria:'Sezioni',nav_home:'Home',nav_contact:'Contatti',
 hero_eye:'Visual per il Real Estate',
 hero_h1a:'Valorizza i tuoi immobili.',hero_h1b:'Aumenta le tue opportunità di vendita.',
 hero_lead:'Aiutiamo agenzie immobiliari, imprese di costruzione e sviluppatori a vendere attraverso immagini, video ed esperienze interattive che trasformano il potenziale di ogni immobile in qualcosa di visibile.',
 hero_for:'Per agenzie immobiliari, imprese di costruzione e sviluppatori.',
 hero_cta1:'Scopri l\'offerta',hero_cta2:'Primo render gratuito',
 hero_img:'Animazione: una stanza vuota che si arreda',before:'Prima',after:'Dopo',hero_a:'Vuoto',hero_b:'Arredato virtualmente',
 svc_eye:'Servizi',svc_h2a:'Quattro modi',svc_h2b:'per far vedere il potenziale.',
 svc_lead:'Dallo spazio vuoto all\'ambiente da vivere: contenuti pronti per annunci, social e campagne.',
 s1_h:'Trasforma uno spazio vuoto in un ambiente da vivere.',
 s1_p:'Aiuta i potenziali acquirenti a immaginare le possibilità dell\'immobile attraverso immagini arredate e confronti interattivi.',
 s1_n:'Trascina per confrontare prima e dopo.',
 ba_aria:'Confronto prima e dopo',ba_range:'Posizione del cursore: prima e dopo',
 alt_furnished:'Soggiorno arredato',alt_empty:'Lo stesso soggiorno vuoto',
 s2_h:'Gli spazi prendono vita.',
 s2_p:'Gli arredi compaiono progressivamente, trasformando l\'immobile davanti agli occhi di chi guarda. Contenuti dinamici progettati per distinguersi sui social e nelle campagne pubblicitarie.',
 fx_aria:'Effetto',fx1:'Comparsa progressiva',fx2:'Materializzazione',s2_vid:'Video: gli arredi compaiono in una stanza vuota',
 s3_h:'Walkthrough immersivo.',
 s3_p:'Accompagna il potenziale acquirente attraverso gli ambienti. Un\'esperienza visiva che racconta gli spazi, le prospettive e la loro atmosfera.',
 s3_vid:'Video: walkthrough in un appartamento',
 s4_h:'Esplora gli ambienti.',
 s4_p:'Un\'esperienza interattiva che permette di esplorare gli spazi in autonomia, attraverso un semplice link condivisibile con i potenziali acquirenti.',
 s4_n:'Seleziona un punto per esplorare. Demo illustrativa da immagini sintetiche, non ricostruzione 3D né tour fotografico calibrato.',
 tour_aria:'Tour interattivo: scegli un punto per spostarti',
 n_A:'Soggiorno',n_B:'Apertura',n_C:'Sala da pranzo',
 h_AB:'Verso la sala da pranzo',h_BC:'Entra nella sala da pranzo',h_BA:'Soggiorno',h_CB:'Torna all\'apertura',view:'Vista: ',goto:'Vai a: ',
 s5_h:'Assonometrie 3D arredate.',
 s5_p:'Rendi immediatamente comprensibile la distribuzione degli ambienti. Una rappresentazione tridimensionale pensata per valorizzare anche gli immobili ancora in fase di progettazione o costruzione.',
 s5_n:'Esempio illustrativo: geometrie e misure sono indicative. Per una rappresentazione in scala occorrono una planimetria quotata o un modello e una verifica geometrica.',
 alt_axo:'Assonometria senza tetto di un appartamento con soggiorno e sala da pranzo arredati',
 of_eye:'Offerta',of_h2a:'Scegli il pacchetto',of_h2b:'più adatto alla tua commessa.',
 of_lead:'Quattro servizi, tre formati. Più immobili ordini per la stessa commessa, meno costa ciascuno. Il listino completo ti arriva in PDF con il preventivo.',pk_one:'Singolo',pk_pack:'Pacchetto',pk_less:'Costo unitario più basso',pk_pdf:'Prezzo nel listino PDF',
 of_tabs:'Servizi',
 sv_home:'Visual Home',sv_motion:'Visual Motion',sv_tour:'Visual Tour',sv_tre_d:'Visual 3D',
 d_home:'Staging virtuale della foto, prima/dopo e slider verticale interattivo.',
 d_motion:'Staging incluso e reel verticale di 8 secondi con gli arredi che compaiono nella stanza.',
 d_tour:'Sequenza di 8 secondi in camminata a partire da foto già pronte. Staging extra.',
 d_tre_d:'Assonometria dell\'appartamento a partire dalla planimetria.',
 u_home:['render','render'],u_motion:['video','video'],u_tour:['sequenza','sequenze'],u_tre_d:['immobile','immobili'],
 st_val:'In lancio · da validare',st_inv:'In validazione',
 each:'cad.',single:'Singolo',vs:'vs singoli',best:'Più conveniente',
 of_free_h:'Primo render gratuito',of_free_p:'Una foto, una sola volta per agenzia. Nessuna revisione gratuita, nessun video.',
 of_same_h:'Pacchetti per la stessa commessa',of_same_p:'I pacchetti valgono per lo stesso immobile e lo stesso stile. Per il Visual 3D le condizioni sono da definire.',
 of_note:'Una revisione circoscritta è inclusa negli ordini; gli errori nostri si correggono senza costi aggiuntivi. Staging e tour sono rappresentazioni illustrative di ambienti arredati virtualmente.',
 of_cta:'Richiedi il listino e un preventivo',
 how_eye:'Processo',how_h:'Come funziona.',
 how1_h:'Condividi il materiale',how1_p:'Inviaci fotografie, render o planimetrie in base al servizio richiesto.',
 how2_h:'Definiamo il risultato',how2_p:'Valutiamo il materiale e concordiamo il contenuto più adatto al tuo immobile.',
 how3_h:'Ricevi i contenuti',how3_p:'Immagini e video pronti per la tua comunicazione, con personalizzazione concordata.',
 ct_eye:'Contatti',ct_h:'Valorizza il tuo prossimo immobile.',
 ct_p:'Richiedi un preventivo oppure scopri il risultato su una tua fotografia con il primo render gratuito.',
 ct_demo:'Compila il modulo: riceverai subito via email la presentazione con servizi e prezzi.',
 f_name:'Nome e cognome',f_company:'Azienda o studio',f_email:'Email professionale',f_phone:'Telefono',f_opt:'(facoltativo)',
 f_sector:'Settore',f_interest:'Interesse',
 sectors:['Scegli','Agenzia immobiliare','Impresa di costruzione','Sviluppatore immobiliare','Studio di architettura o ingegneria','Altro'],
 interests:['Nessuna preferenza','Preventivo','Primo render gratuito'],
 f_privacy:'Ho letto l\'informativa sulla privacy (testo da redigere prima della pubblicazione).',
 f_send:'Richiedi il preventivo',
 f_err:'Controlla i campi evidenziati: servono nome, azienda, email valida e il consenso all\'informativa.',
 f_ok:'Grazie! Ti abbiamo inviato la presentazione via email: controlla anche la cartella spam.',
f_fail:'Invio non riuscito. Riprova tra poco.',
 foot_note:'Le immagini di staging sono rappresentazioni illustrative di ambienti arredati virtualmente.',
 play:'Riproduci il video',pause:'Metti in pausa il video'
},
en:{
 title:'Home Visual | Showcase your properties',
 desc:'Virtual staging, property videos, interactive tours and 3D axonometric views for real estate agencies, construction companies and developers.',
 nav_aria:'Sections',nav_home:'Home',nav_contact:'Contact',
 hero_eye:'Visuals for Real Estate',
 hero_h1a:'Showcase your properties.',hero_h1b:'Create more selling opportunities.',
 hero_lead:'We help real estate agencies, construction companies and developers sell through images, videos and interactive experiences that make the potential of every property visible.',
 hero_for:'For real estate agencies, construction companies and developers.',
 hero_cta1:'See the offer',hero_cta2:'Free first render',
 hero_img:'Animation: an empty room being furnished',before:'Before',after:'After',hero_a:'Empty',hero_b:'Virtually furnished',
 svc_eye:'Services',svc_h2a:'Four ways',svc_h2b:'to show the potential.',
 svc_lead:'From an empty space to a place to live in: content ready for listings, social media and campaigns.',
 s1_h:'Turn an empty space into a place to live.',
 s1_p:'Help potential buyers picture the possibilities of the property through furnished images and interactive comparisons.',
 s1_n:'Drag to compare before and after.',
 ba_aria:'Before and after comparison',ba_range:'Slider position: before and after',
 alt_furnished:'Furnished living room',alt_empty:'The same living room, empty',
 s2_h:'Spaces come to life.',
 s2_p:'Furniture appears progressively, transforming the property before the viewer\'s eyes. Dynamic content designed to stand out on social media and in advertising campaigns.',
 fx_aria:'Effect',fx1:'Progressive growth',fx2:'Materialization',s2_vid:'Video: furniture appearing in an empty room',
 s3_h:'Immersive walkthrough.',
 s3_p:'Guide the potential buyer through the rooms. A visual experience that conveys the spaces, the perspectives and their atmosphere.',
 s3_vid:'Video: walkthrough of an apartment',
 s4_h:'Explore the rooms.',
 s4_p:'An interactive experience that lets people explore the spaces on their own, through a simple link you can share with potential buyers.',
 s4_n:'Select a point to explore. Illustrative demo built from synthetic images, not a 3D reconstruction or a calibrated photographic tour.',
 tour_aria:'Interactive tour: choose a point to move',
 n_A:'Living room',n_B:'Opening',n_C:'Dining room',
 h_AB:'Towards the dining room',h_BC:'Enter the dining room',h_BA:'Living room',h_CB:'Back to the opening',view:'View: ',goto:'Go to: ',
 s5_h:'Furnished 3D axonometric views.',
 s5_p:'Make the layout of the rooms instantly clear. A three-dimensional representation that also showcases properties still in the design or construction phase.',
 s5_n:'Illustrative example: geometry and measurements are indicative. A scaled representation requires a dimensioned floor plan or a model, plus a geometric check.',
 alt_axo:'Roofless axonometric view of an apartment with furnished living and dining rooms',
 of_eye:'Offer',of_h2a:'Choose the package',of_h2b:'that fits your project.',
 of_lead:'Four services, three sizes. The more properties you order for the same project, the less each one costs. The full price list comes as a PDF with your quote.',pk_one:'Single',pk_pack:'Package',pk_less:'Lower unit cost',pk_pdf:'Price in the PDF list',
 of_tabs:'Services',
 sv_home:'Visual Home',sv_motion:'Visual Motion',sv_tour:'Visual Tour',sv_tre_d:'Visual 3D',
 d_home:'Virtual staging of your photo, before/after and an interactive vertical slider.',
 d_motion:'Staging included, plus an 8-second vertical reel with furniture appearing in the room.',
 d_tour:'An 8-second walking sequence built from ready-made photos. Staging is extra.',
 d_tre_d:'Axonometric view of the apartment, starting from the floor plan.',
 u_home:['render','renders'],u_motion:['video','videos'],u_tour:['sequence','sequences'],u_tre_d:['property','properties'],
 st_val:'Launching · to be validated',st_inv:'In validation',
 each:'each',single:'Single',vs:'vs singles',best:'Best value',
 of_free_h:'Free first render',of_free_p:'One photo, once per agency. No free revisions, no video.',
 of_same_h:'Packages for the same project',of_same_p:'Packages apply to the same property and the same style. Conditions for Visual 3D are still to be defined.',
 of_note:'One limited revision is included in orders; our own errors are corrected at no extra cost. Staging and tours are illustrative representations of virtually furnished rooms.',
 of_cta:'Request the price list and a quote',
 how_eye:'Process',how_h:'How it works.',
 how1_h:'Share your material',how1_p:'Send us photos, renders or floor plans, depending on the service you need.',
 how2_h:'We define the result',how2_p:'We review the material and agree on the content that best suits your property.',
 how3_h:'Receive your content',how3_p:'Images and videos ready for your communication, with agreed customization.',
 ct_eye:'Contact',ct_h:'Showcase your next property.',
 ct_p:'Request a quote, or see the result on one of your own photos with the free first render.',
 ct_demo:'Fill in the form: you will receive our presentation with services and prices by email.',
 f_name:'Full name',f_company:'Company or firm',f_email:'Business email',f_phone:'Phone',f_opt:'(optional)',
 f_sector:'Sector',f_interest:'Interest',
 sectors:['Choose','Real estate agency','Construction company','Property developer','Architecture or engineering firm','Other'],
 interests:['No preference','Quote','Free first render'],
 f_privacy:'I have read the privacy notice (text to be drafted before publication).',
 f_send:'Request a quote',
 f_err:'Please check the highlighted fields: name, company, a valid email and consent to the privacy notice are required.',
 f_ok:'Thank you! We have emailed you our presentation: please check your spam folder too.',
f_fail:'Sending failed. Please try again shortly.',
 foot_note:'Staging images are illustrative representations of virtually furnished rooms.',
 play:'Play video',pause:'Pause video'
}};

/* ======================= LINGUA ======================= */
var lang='it';
try{var q=new URLSearchParams(location.search).get('lang');var s=localStorage.getItem('hv_lang');lang=(q==='en'||q==='it')?q:(s==='en'||s==='it')?s:((navigator.language||'').toLowerCase().indexOf('it')===0?'it':'en');}catch(e){lang='it';}
function t(k){return (T[lang][k]!==undefined?T[lang][k]:T.it[k]);}

var fmt0,fmt2,tabSel=0;
function setFmt(){
  var loc=lang==='it'?'it-IT':'en-GB';
  fmt0=new Intl.NumberFormat(loc,{style:'currency',currency:'EUR',maximumFractionDigits:0});
  fmt2=new Intl.NumberFormat(loc,{style:'currency',currency:'EUR',minimumFractionDigits:2,maximumFractionDigits:2});
}

function applyStatic(){
  document.documentElement.lang=lang;
  document.title=t('title');
  var md=document.querySelector('meta[name=description]');if(md)md.setAttribute('content',t('desc'));
  [].forEach.call(document.querySelectorAll('[data-i18n]'),function(e){e.textContent=t(e.getAttribute('data-i18n'));});
  [].forEach.call(document.querySelectorAll('[data-i18n-aria]'),function(e){e.setAttribute('aria-label',t(e.getAttribute('data-i18n-aria')));});
  [].forEach.call(document.querySelectorAll('[data-i18n-alt]'),function(e){e.setAttribute('alt',t(e.getAttribute('data-i18n-alt')));});
  [].forEach.call(document.querySelectorAll('.lang button'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lang')===lang);});
  /* selettori del modulo */
  fillSelect('f-set',t('sectors'),true);
  fillSelect('f-int',t('interests'),false);
  /* tour: nomi e hotspot */
  if(window.__tourRefresh)window.__tourRefresh();
  /* pulsanti video */
  [].forEach.call(document.querySelectorAll('.vctl'),function(b){var v=b.parentNode.querySelector('video');b.setAttribute('aria-label',v&&v.paused?t('play'):t('pause'));});
  renderOffer();
  var st=document.getElementById('stato');if(st){st.textContent='';st.className='stato';}
}
function fillSelect(id,arr,firstEmpty){
  var s=document.getElementById(id);if(!s)return;
  var cur=s.selectedIndex>0?s.selectedIndex:0;
  s.innerHTML='';
  arr.forEach(function(x,i){var o=document.createElement('option');o.textContent=x;o.value=(firstEmpty&&i===0)?'':x;s.appendChild(o);});
  s.selectedIndex=cur<arr.length?cur:0;
}

/* ======================= OFFERTA ======================= */
function renderOffer(){
  setFmt();
  var tabs=document.getElementById('tabs'),pan=document.getElementById('pannello');
  if(!tabs)return;
  tabs.innerHTML='';
  SERV.forEach(function(s,i){
    var b=document.createElement('button');
    b.type='button';b.className='tab';b.setAttribute('role','tab');
    b.id='tab-'+s.id;b.setAttribute('aria-selected',i===tabSel);b.setAttribute('aria-controls','pannello');
    b.textContent=t('sv_'+s.id);
    b.addEventListener('click',function(){tabSel=i;renderOffer();});
    tabs.appendChild(b);
  });
  var s=SERV[tabSel],pr=s.prezzi,base=pr[0],un=t('u_'+s.id);
  pan.setAttribute('aria-labelledby','tab-'+s.id);
  var h='<div class="svc-d"><p>'+t('d_'+s.id)+'</p><span class="badge">'+t('st_'+s.st)+'</span></div><div class="pk3">';
  QTA.forEach(function(n,i){
    var tot=pr[i],u=tot/n,sc=Math.round((1-tot/(base*n))*100),best=i===QTA.length-1,lab=n+' '+(n===1?un[0]:un[1]);
    if(SHOW_PRICES){
      h+='<div class="pk'+(best?' best':'')+'" role="group" aria-label="'+lab+'">'
        +'<div class="fl">'+(best?t('best'):'')+'</div>'
        +'<div class="q">'+lab+'</div>'
        +'<div class="t">'+fmt0.format(tot)+'</div>'
        +'<div class="u">'+fmt2.format(u)+' '+t('each')+'</div>'
        +'<div class="s">'+(n>1?'\u2212'+sc+'% '+t('vs'):t('single'))+'</div></div>';
    }else{
      h+='<div class="pk'+(best?' best':'')+'" role="group" aria-label="'+lab+'">'
        +'<div class="fl">'+(best?t('best'):'')+'</div>'
        +'<div class="q">'+(n===1?t('pk_one'):t('pk_pack'))+'</div>'
        +'<div class="t">'+n+'</div>'
        +'<div class="u">'+(n===1?un[0]:un[1])+'</div>'
        +'<div class="s">'+(n>1?t('pk_less'):t('pk_pdf'))+'</div></div>';
    }
  });
  pan.innerHTML=h+'</div>';
}

/* ======================= VIDEO ======================= */
var PA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
var PL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
function ctl(v){
  if(v.dataset.ctl)return;v.dataset.ctl='1';
  var host=v.parentNode;
  var b=document.createElement('button');b.type='button';b.className='vctl';
  var upd=function(){var p=v.paused;b.innerHTML=p?PL:PA;b.setAttribute('aria-label',p?t('play'):t('pause'));};
  b.addEventListener('click',function(){if(v.paused){v.dataset.manuale='';v.play().catch(function(){});}else{v.dataset.manuale='1';v.pause();}});
  v.addEventListener('play',upd);v.addEventListener('pause',upd);upd();
  host.appendChild(b);
}
var io=null;
if(!reduce&&'IntersectionObserver' in window){
  io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
    if(e.isIntersecting){if(!v.dataset.manuale)v.play().catch(function(){});}else v.pause();});},{threshold:.35});
}
function watch(v){if(io){ctl(v);io.observe(v);}else v.controls=true;}
[].forEach.call(document.querySelectorAll('video[data-autoplay]'),watch);

/* ======================= PRIMA / DOPO ======================= */
var ba=document.getElementById('ba');
if(ba){
  var rng=ba.querySelector('input'),touched=false;
  var set=function(v){ba.style.setProperty('--p',v+'%');};
  rng.addEventListener('input',function(){touched=true;set(rng.value);});
  set(50);
  if(!reduce&&'IntersectionObserver' in window){
    var once=new IntersectionObserver(function(es){
      if(!es[0].isIntersecting)return;once.disconnect();
      var t0=null,D=2600;
      (function step(ts){
        if(touched)return;if(t0===null)t0=ts;
        var k=Math.min((ts-t0)/D,1),v=50+Math.sin(k*Math.PI*2)*40*(1-k*.35);
        rng.value=v;set(v);
        if(k<1)requestAnimationFrame(step);else{rng.value=50;set(50);}
      })(performance.now());
    },{threshold:.6});
    once.observe(ba);
  }
}

/* ======================= MOTION ======================= */
var stage=document.getElementById('stage-motion');
if(stage){
  var mv=stage.querySelector('video'),btns=[].slice.call(document.querySelectorAll('.scelta'));
  btns.forEach(function(b){b.addEventListener('click',function(){
    btns.forEach(function(x){x.setAttribute('aria-pressed',x===b);});
    mv.poster=b.dataset.poster;mv.src=b.dataset.src;mv.load();mv.play().catch(function(){});
  });});
  mv.setAttribute('data-autoplay','');watch(mv);
}

/* ======================= TOUR A CLIC ======================= */
var box=document.getElementById('tour-clic');
if(box){
  var img=document.getElementById('t-img'),vid=document.getElementById('t-vid'),hsd=document.getElementById('t-hs'),nome=document.getElementById('t-nome');
  var N={
    A:{img:'img/tour-A.jpg',hs:[{k:'h_AB',x:80,y:62,to:'B',clip:'media/tour-A_B.mp4'}]},
    B:{img:'img/tour-B.jpg',hs:[{k:'h_BC',x:50,y:60,to:'C',clip:'media/tour-B_C.mp4'},{k:'h_BA',x:17,y:88,to:'A',clip:'media/tour-B_A.mp4'}]},
    C:{img:'img/tour-C.jpg',hs:[{k:'h_CB',x:22,y:88,to:'B',clip:'media/tour-C_B.mp4'}]}
  };
  var busy=false,cur='B';
  var show=function(k){
    cur=k;img.src=N[k].img;img.alt=t('view')+t('n_'+k);vid.style.display='none';nome.textContent=t('n_'+k);hsd.innerHTML='';
    N[k].hs.forEach(function(h){
      var b=document.createElement('button');b.className='hs';b.type='button';
      b.textContent=t(h.k);b.setAttribute('aria-label',t('goto')+t(h.k));
      b.style.left=h.x+'%';b.style.top=h.y+'%';
      b.addEventListener('click',function(){go(h);});hsd.appendChild(b);
    });
    busy=false;box.classList.remove('occupato');
  };
  var go=function(h){
    if(busy)return;busy=true;box.classList.add('occupato');
    vid.src=h.clip;vid.style.display='block';vid.currentTime=0;
    var done=function(){vid.removeEventListener('ended',done);show(h.to);};
    vid.addEventListener('ended',done);
    vid.play().catch(function(){show(h.to);});
  };
  window.__tourRefresh=function(){if(!busy)show(cur);};
  Object.keys(N).forEach(function(k){var i=new Image();i.src=N[k].img;});
  show('B');
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting&&!busy){vid.pause();show('B');}});},{threshold:0}).observe(box);
  }
}

/* ======================= MODULO (dimostrativo) ======================= */
var f=document.getElementById('modulo');
if(f){
  var st=document.getElementById('stato'),sel=document.getElementById('f-int');
var hp=document.createElement('input');hp.type='text';hp.name='sito_web';hp.tabIndex=-1;hp.autocomplete='off';hp.setAttribute('aria-hidden','true');hp.style.cssText='position:absolute;left:-9999px;width:1px;height:1px;opacity:0';f.appendChild(hp);
  [].forEach.call(document.querySelectorAll('a[data-interesse]'),function(a){
    a.addEventListener('click',function(){sel.selectedIndex=2;});
  });
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var bad=[];
    [].slice.call(f.elements).forEach(function(el){
      if(!el.name)return;
      var ko=false;
      if(el.required)ko=el.type==='checkbox'?!el.checked:!el.value.trim();
      if(!ko&&el.type==='email'&&el.value&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value))ko=true;
      el.setAttribute('aria-invalid',ko?'true':'false');
      if(ko)bad.push(el);
    });
    if(bad.length){st.className='stato err';st.textContent=t('f_err');bad[0].focus();return;}
    var btn=f.querySelector('button[type=submit]');
if(btn&&btn.disabled)return;
if(btn)btn.disabled=true;
var fd=new URLSearchParams();
[].forEach.call(f.elements,function(el){
if(!el.name)return;
if(el.type==='checkbox'){fd.append(el.name,el.checked?'on':'');}else{fd.append(el.name,el.value);}
});
fd.append('lang',lang);fd.append('pagina',location.href);
fetch('https://script.google.com/macros/s/AKfycbyjo2irTQYU3GnHCZhw1qv4KQeccfx7jmONrfFO1eKmi8vCd5kwS4ewgwjIOVwjwJi62w/exec',{method:'POST',mode:'no-cors',body:fd}).then(function(){
st.className='stato demo';st.textContent=t('f_ok');f.reset();if(btn)btn.disabled=false;
}).catch(function(){
st.className='stato err';st.textContent=t('f_fail');if(btn)btn.disabled=false;
});
  });
}

/* ======================= SWITCH LINGUA ======================= */
[].forEach.call(document.querySelectorAll('.lang button'),function(b){
  b.addEventListener('click',function(){
    lang=b.getAttribute('data-lang');
    try{localStorage.setItem('hv_lang',lang);}catch(e){}
    applyStatic();
  });
});
applyStatic();
})();
