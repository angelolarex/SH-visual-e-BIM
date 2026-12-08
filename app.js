/* Home Visual · Real Estate: lingua IT/EN/SQ, offerta a pacchetti, demo interattive */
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
 x_home:'Immagini e Virtual Staging',x_motion:'Video di trasformazione',x_tour:'Video di esplorazione degli ambienti',x_tre_d:'Planimetrie tridimensionali arredate',
 x_qta:'Pacchetti da 1, 3 o 5',x_prem_k:'Soluzione completa',x_prem_p:'Immagini, video, tour e 3D in un unico pacchetto coordinato.',x_cta_h:'Tariffe chiare. Pacchetti flessibili.',x_cta_p:'Ricevi il documento completo con tutti i servizi, i prezzi e le condizioni di acquisto.',
 title:'Home Visual | Valorizza i tuoi immobili',
 desc:'Virtual staging, video immobiliari, tour interattivi e assonometrie per agenzie, imprese di costruzione e progettisti.',
 nav_aria:'Sezioni',nav_home:'Home',nav_contact:'Contatti',
 hero_eye:'Visual per il Real Estate',
 hero_h1a:'Valorizza i tuoi immobili.',hero_h1b:'Aumenta le tue opportunità di vendita.',
 hero_lead:'Aiutiamo agenzie immobiliari, imprese di costruzione e progettisti a vendere attraverso immagini, video ed esperienze interattive che trasformano il potenziale di ogni immobile in qualcosa di visibile.',
 hero_for:'Per agenzie immobiliari, imprese di costruzione e progettisti.',
 hero_cta1:'Scopri l\'offerta',hero_cta2:'Ricevi il listino prezzi',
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
 of_eye:'Servizi e pacchetti',of_h2a:'Scegli come valorizzare',of_h2b:'i tuoi spazi.',
 of_lead:'Immagini, video e rappresentazioni 3D. Acquista singoli contenuti, scegli un pacchetto o combina più servizi per una presentazione completa.',pk_one:'Singolo',pk_pack:'Pacchetto',pk_less:'Costo unitario più basso',pk_pdf:'Prezzo nel listino PDF',
 of_tabs:'Servizi',
 sv_home:'Visual Home',sv_motion:'Visual Motion',sv_tour:'Visual Tour',sv_tre_d:'Visual 3D',
 d_home:'Staging virtuale della foto, prima/dopo e slider verticale interattivo.',
 d_motion:'Staging incluso e reel verticale di 8 secondi con gli arredi che compaiono nella stanza.',
 d_tour:'Sequenza di 8 secondi in camminata a partire da foto già pronte. Staging extra.',
 d_tre_d:'Assonometria dell\'appartamento a partire dalla planimetria.',
 u_home:['render','render'],u_motion:['video','video'],u_tour:['sequenza','sequenze'],u_tre_d:['immobile','immobili'],
 st_val:'In lancio · da validare',st_inv:'In validazione',
 each:'cad.',single:'Singolo',vs:'vs singoli',best:'Più conveniente',
 of_same_h:'Condizioni chiare',of_same_p:'Una revisione circoscritta è inclusa negli ordini; i nostri errori si correggono senza costi. Visual Home, Motion e Tour: pacchetti per lo stesso immobile e lo stesso stile.',
 of_note:'Per esigenze specifiche e progetti personalizzati, contattaci. Staging e tour sono rappresentazioni illustrative di ambienti arredati virtualmente.',
 of_cta:'Ricevi il listino prezzi',
 how_eye:'Processo',how_h:'Come funziona.',
 how1_h:'Condividi il materiale',how1_p:'Inviaci fotografie, render o planimetrie in base al servizio richiesto.',
 how2_h:'Definiamo il risultato',how2_p:'Valutiamo il materiale e concordiamo il contenuto più adatto al tuo immobile.',
 how3_h:'Ricevi i contenuti',how3_p:'Immagini e video pronti per la tua comunicazione, con personalizzazione concordata.',
 promo_close:'Chiudi',ct_eye:'Contatti',ct_h:'Valorizza il tuo prossimo immobile.',
 ct_p:'Ricevi il listino prezzi via email, oppure raccontaci il tuo progetto.',
 ct_demo:'Compila il modulo: riceverai subito via email il documento con servizi, pacchetti e tariffe.',
 f_name:'Nome e cognome',f_company:'Azienda o studio',f_email:'Email',f_phone:'Telefono',f_opt:'(facoltativo)',
 f_sector:'Settore',
 sectors:['Scegli','Agenzia immobiliare','Impresa di costruzione','Progettista o studio di architettura/ingegneria','Altro'],
 
 f_privacy:'Ho letto l\'informativa sulla privacy.',f_privacy_a:'Leggi',foot_priv:'Informativa privacy',
 f_send:'Ricevi il listino prezzi',
 f_err:'Controlla i campi evidenziati: servono nome, azienda, email valida e il consenso all\'informativa.',
 f_ok:'Grazie! Ti abbiamo inviato il listino via email: controlla anche la cartella spam.',
f_fail:'Invio non riuscito. Riprova tra poco.',
 svc_cta_h:'Vuoi vedere i tuoi immobili così?',
 svc_cta:'Ricevi il tuo listino prezzi',
 foot_co:'Angelo Larecchiuta · ditta individuale · NIPT M62221010C · Rruga Jorgo Plaku, nr. 1, Shkalla B, B20/B, Tirana, Albania',
 foot_note:'Le immagini di staging sono rappresentazioni illustrative di ambienti arredati virtualmente.',
 play:'Riproduci il video',pause:'Metti in pausa il video'
},
en:{
 x_home:'Images and Virtual Staging',x_motion:'Transformation videos',x_tour:'Room exploration videos',x_tre_d:'Furnished 3D floor plans',
 x_qta:'Packs of 1, 3 or 5',x_prem_k:'Complete solution',x_prem_p:'Images, videos, tour and 3D in one coordinated package.',x_cta_h:'Clear rates. Flexible packages.',x_cta_p:'Get the full document with all services, prices and terms of purchase.',
 title:'Home Visual | Showcase your properties',
 desc:'Virtual staging, property videos, interactive tours and 3D axonometric views for real estate agencies, construction companies and designers.',
 nav_aria:'Sections',nav_home:'Home',nav_contact:'Contact',
 hero_eye:'Visuals for Real Estate',
 hero_h1a:'Showcase your properties.',hero_h1b:'Create more selling opportunities.',
 hero_lead:'We help real estate agencies, construction companies and designers sell through images, videos and interactive experiences that make the potential of every property visible.',
 hero_for:'For real estate agencies, construction companies and designers.',
 hero_cta1:'See the offer',hero_cta2:'Get the price list',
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
 of_eye:'Services and packages',of_h2a:'Choose how to showcase',of_h2b:'your spaces.',
 of_lead:'Images, videos and 3D representations. Buy single items, choose a package or combine several services for a complete presentation.',pk_one:'Single',pk_pack:'Package',pk_less:'Lower unit cost',pk_pdf:'Price in the PDF list',
 of_tabs:'Services',
 sv_home:'Visual Home',sv_motion:'Visual Motion',sv_tour:'Visual Tour',sv_tre_d:'Visual 3D',
 d_home:'Virtual staging of your photo, before/after and an interactive vertical slider.',
 d_motion:'Staging included, plus an 8-second vertical reel with furniture appearing in the room.',
 d_tour:'An 8-second walking sequence built from ready-made photos. Staging is extra.',
 d_tre_d:'Axonometric view of the apartment, starting from the floor plan.',
 u_home:['render','renders'],u_motion:['video','videos'],u_tour:['sequence','sequences'],u_tre_d:['property','properties'],
 st_val:'Launching · to be validated',st_inv:'In validation',
 each:'each',single:'Single',vs:'vs singles',best:'Best value',
 of_same_h:'Clear terms',of_same_p:'One limited revision is included in orders; our own errors are corrected at no cost. Visual Home, Motion and Tour: packages apply to the same property and the same style.',
 of_note:'For specific needs and custom projects, contact us. Staging and tours are illustrative representations of virtually furnished rooms.',
 of_cta:'Get the price list',
 how_eye:'Process',how_h:'How it works.',
 how1_h:'Share your material',how1_p:'Send us photos, renders or floor plans, depending on the service you need.',
 how2_h:'We define the result',how2_p:'We review the material and agree on the content that best suits your property.',
 how3_h:'Receive your content',how3_p:'Images and videos ready for your communication, with agreed customization.',
 promo_close:'Close',ct_eye:'Contact',ct_h:'Showcase your next property.',
 ct_p:'Get the price list by email, or tell us about your project.',
 ct_demo:'Fill in the form: you will immediately receive our services, packages and rates by email.',
 f_name:'Full name',f_company:'Company or firm',f_email:'Email',f_phone:'Phone',f_opt:'(optional)',
 f_sector:'Sector',
 sectors:['Choose','Real estate agency','Construction company','Designer, architecture or engineering firm','Other'],
 
 f_privacy:'I have read the privacy notice.',f_privacy_a:'Read it',foot_priv:'Privacy notice',
 f_send:'Get the price list',
 f_err:'Please check the highlighted fields: name, company, a valid email and consent to the privacy notice are required.',
 f_ok:'Thank you! We have emailed you the price list: please check your spam folder too.',
f_fail:'Sending failed. Please try again shortly.',
 svc_cta_h:'Want to see your properties like this?',
 svc_cta:'Get your price list',
 foot_co:'Angelo Larecchiuta · sole proprietorship · Tax ID (NIPT) M62221010C · Rruga Jorgo Plaku, nr. 1, Shkalla B, B20/B, Tirana, Albania',
 foot_note:'Staging images are illustrative representations of virtually furnished rooms.',
 play:'Play video',pause:'Pause video'
},
sq:{
 x_home:'Imazhe dhe Virtual Staging',x_motion:'Video transformimi',x_tour:'Video për eksplorimin e ambienteve',x_tre_d:'Planimetri tredimensionale të mobiluara',
 x_qta:'Paketa me 1, 3 ose 5',x_prem_k:'Zgjidhje e plotë',x_prem_p:'Imazhe, video, tur dhe 3D në një paketë të vetme e të koordinuar.',x_cta_h:'Tarifa të qarta. Paketa fleksibël.',x_cta_p:'Merrni dokumentin e plotë me të gjitha shërbimet, çmimet dhe kushtet e blerjes.',
 title:'Home Visual | Vlerësoni pronat tuaja',
 desc:'Virtual staging, video për prona, ture interaktive dhe pamje aksonometrike për agjenci imobiliare, kompani ndërtimi dhe projektues.',
 nav_aria:'Seksionet',nav_home:'Kreu',nav_contact:'Kontakt',
 hero_eye:'Vizualizime për pasuritë e paluajtshme',
 hero_h1a:'Vlerësoni pronat tuaja.',hero_h1b:'Rritni mundësitë e shitjes.',
 hero_lead:'Ndihmojmë agjencitë imobiliare, kompanitë e ndërtimit dhe projektuesit të shesin përmes imazheve, videove dhe përvojave interaktive që e bëjnë të dukshëm potencialin e çdo prone.',
 hero_for:'Për agjenci imobiliare, kompani ndërtimi dhe projektues.',
 hero_cta1:'Shikoni ofertën',hero_cta2:'Merrni listën e çmimeve',
 hero_img:'Animacion: një dhomë bosh që mobilohet',before:'Para',after:'Pas',hero_a:'Bosh',hero_b:'Mobiluar virtualisht',
 svc_eye:'Shërbimet',svc_h2a:'Katër mënyra',svc_h2b:'për të treguar potencialin.',
 svc_lead:'Nga hapësira bosh te ambienti për t\'u jetuar: përmbajtje gati për njoftime, rrjete sociale dhe fushata.',
 s1_h:'Ktheni një hapësirë bosh në një ambient për t\'u jetuar.',
 s1_p:'Ndihmoni blerësit e mundshëm të imagjinojnë mundësitë e pronës përmes imazheve të mobiluara dhe krahasimeve interaktive.',
 s1_n:'Tërhiqni për të krahasuar para dhe pas.',
 ba_aria:'Krahasim para dhe pas',ba_range:'Pozicioni i rrëshqitësit: para dhe pas',
 alt_furnished:'Dhomë ndenjeje e mobiluar',alt_empty:'E njëjta dhomë ndenjeje, bosh',
 s2_h:'Hapësirat marrin jetë.',
 s2_p:'Mobiliet shfaqen gradualisht, duke e transformuar pronën para syve të shikuesit. Përmbajtje dinamike të projektuara për të rënë në sy në rrjetet sociale dhe në fushatat reklamuese.',
 fx_aria:'Efekti',fx1:'Shfaqje graduale',fx2:'Materializim',s2_vid:'Video: mobiliet shfaqen në një dhomë bosh',
 s3_h:'Shëtitje virtuale përfshirëse.',
 s3_p:'Shoqëroni blerësin e mundshëm nëpër ambiente. Një përvojë vizuale që tregon hapësirat, perspektivat dhe atmosferën e tyre.',
 s3_vid:'Video: shëtitje në një apartament',
 s4_h:'Eksploroni ambientet.',
 s4_p:'Një përvojë interaktive që lejon eksplorimin e hapësirave në mënyrë të pavarur, përmes një linku të thjeshtë që ndahet me blerësit e mundshëm.',
 s4_n:'Zgjidhni një pikë për të eksploruar. Demonstrim ilustrues nga imazhe sintetike, jo rindërtim 3D dhe jo tur fotografik i kalibruar.',
 tour_aria:'Tur interaktiv: zgjidhni një pikë për të lëvizur',
 n_A:'Dhoma e ndenjes',n_B:'Hapja',n_C:'Dhoma e ngrënies',
 h_AB:'Drejt dhomës së ngrënies',h_BC:'Hyni në dhomën e ngrënies',h_BA:'Dhoma e ndenjes',h_CB:'Kthehuni te hapja',view:'Pamja: ',goto:'Shkoni te: ',
 s5_h:'Pamje aksonometrike 3D të mobiluara.',
 s5_p:'Bëni menjëherë të kuptueshme shpërndarjen e ambienteve. Një paraqitje tredimensionale e menduar për të vlerësuar edhe pronat që janë ende në fazë projektimi ose ndërtimi.',
 s5_n:'Shembull ilustrues: gjeometritë dhe përmasat janë orientuese. Për një paraqitje në shkallë nevojitet një planimetri me përmasa ose një model dhe një verifikim gjeometrik.',
 alt_axo:'Pamje aksonometrike pa çati e një apartamenti me dhomë ndenjeje dhe dhomë ngrënieje të mobiluara',
 of_eye:'Shërbimet dhe paketat',of_h2a:'Zgjidhni si të vlerësoni',of_h2b:'hapësirat tuaja.',
 of_lead:'Imazhe, video dhe paraqitje 3D. Blini përmbajtje të veçanta, zgjidhni një paketë ose kombinoni disa shërbime për një prezantim të plotë.',pk_one:'Veçmas',pk_pack:'Paketë',pk_less:'Kosto më e ulët për njësi',pk_pdf:'Çmimi në listën PDF',
 of_tabs:'Shërbimet',
 sv_home:'Visual Home',sv_motion:'Visual Motion',sv_tour:'Visual Tour',sv_tre_d:'Visual 3D',
 d_home:'Virtual staging i fotos suaj, para/pas dhe rrëshqitës vertikal interaktiv.',
 d_motion:'Staging i përfshirë dhe reel vertikal 8 sekonda me mobiliet që shfaqen në dhomë.',
 d_tour:'Sekuencë 8 sekonda në ecje, nga foto të gatshme. Staging me pagesë shtesë.',
 d_tre_d:'Pamje aksonometrike e apartamentit, duke u nisur nga planimetria.',
 u_home:['render','rendera'],u_motion:['video','video'],u_tour:['sekuencë','sekuenca'],u_tre_d:['pronë','prona'],
 st_val:'Në lançim · për t\'u vlerësuar',st_inv:'Në vlerësim',
 each:'secila',single:'Veçmas',vs:'kundrejt blerjes veçmas',best:'Më e leverdishme',
 of_same_h:'Kushte të qarta',of_same_p:'Në porosi përfshihet një rishikim i kufizuar; gabimet tona korrigjohen pa kosto. Visual Home, Motion dhe Tour: paketat vlejnë për të njëjtën pronë dhe të njëjtin stil.',
 of_note:'Për nevoja specifike dhe projekte të personalizuara, na kontaktoni. Staging dhe turet janë paraqitje ilustruese të ambienteve të mobiluara virtualisht.',
 of_cta:'Merrni listën e çmimeve',
 how_eye:'Procesi',how_h:'Si funksionon.',
 how1_h:'Ndani materialin',how1_p:'Na dërgoni fotografi, rendera ose planimetri, sipas shërbimit të kërkuar.',
 how2_h:'Përcaktojmë rezultatin',how2_p:'Vlerësojmë materialin dhe biem dakord për përmbajtjen më të përshtatshme për pronën tuaj.',
 how3_h:'Merrni përmbajtjet',how3_p:'Imazhe dhe video gati për komunikimin tuaj, me personalizimin e rënë dakord.',
 promo_close:'Mbyll',ct_eye:'Kontakt',ct_h:'Vlerësoni pronën tuaj të radhës.',
 ct_p:'Merrni listën e çmimeve me email, ose na tregoni për projektin tuaj.',
 ct_demo:'Plotësoni formularin: do të merrni menjëherë me email dokumentin me shërbimet, paketat dhe tarifat.',
 f_name:'Emri dhe mbiemri',f_company:'Kompania ose studioja',f_email:'Email',f_phone:'Telefoni',f_opt:'(opsionale)',
 f_sector:'Sektori',
 sectors:['Zgjidhni','Agjenci imobiliare','Kompani ndërtimi','Projektues ose studio arkitekture/inxhinierie','Tjetër'],
 f_privacy:'Kam lexuar njoftimin e privatësisë.',f_privacy_a:'Lexoje',foot_priv:'Njoftimi i privatësisë',
 f_send:'Merrni listën e çmimeve',
 f_err:'Kontrolloni fushat e shënuara: nevojiten emri, kompania, një email i vlefshëm dhe pranimi i njoftimit të privatësisë.',
 f_ok:'Faleminderit! Ju dërguam me email listën e çmimeve: kontrolloni edhe dosjen spam.',
 f_fail:'Dërgimi dështoi. Provoni përsëri pas pak.',
 svc_cta_h:'Doni t’i shihni pronat tuaja kështu?',
 svc_cta:'Merrni listën tuaj të çmimeve',
 foot_co:'Angelo Larecchiuta · person fizik · NIPT M62221010C · Rruga Jorgo Plaku, nr. 1, Shkalla B, B20/B, Tiranë, Shqipëri',
 foot_note:'Imazhet e staging janë paraqitje ilustruese të ambienteve të mobiluara virtualisht.',
 play:'Luaj videon',pause:'Ndalo videon'
}};

/* ======================= LINGUA ======================= */
var lang='it';
try{var ok=function(x){return x==='it'||x==='en'||x==='sq';};var q=new URLSearchParams(location.search).get('lang');var s=localStorage.getItem('hv_lang');var n=(navigator.language||'').toLowerCase().slice(0,2);lang=ok(q)?q:ok(s)?s:ok(n)?n:'en';}catch(e){lang='it';}
function t(k){return (T[lang][k]!==undefined?T[lang][k]:T.it[k]);}


function applyStatic(){
  document.documentElement.lang=lang;
  document.title=t('title');
  var md=document.querySelector('meta[name=description]');if(md)md.setAttribute('content',t('desc'));
  [].forEach.call(document.querySelectorAll('[data-i18n]'),function(e){e.textContent=t(e.getAttribute('data-i18n'));});
  [].forEach.call(document.querySelectorAll('a[data-priv]'),function(e){e.href='privacy.html?lang='+lang;});
  [].forEach.call(document.querySelectorAll('[data-i18n-ph]'),function(e){e.placeholder=t(e.getAttribute('data-i18n-ph'));});
  [].forEach.call(document.querySelectorAll('[data-i18n-aria]'),function(e){e.setAttribute('aria-label',t(e.getAttribute('data-i18n-aria')));});
  [].forEach.call(document.querySelectorAll('[data-i18n-alt]'),function(e){e.setAttribute('alt',t(e.getAttribute('data-i18n-alt')));});
  [].forEach.call(document.querySelectorAll('.lang button'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lang')===lang);});
  /* selettori del modulo */
  fillSelect('f-set',t('sectors'),true);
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
  var el=document.getElementById('elenco');if(!el)return;
  el.innerHTML=SERV.map(function(s){
    return '<li><div><h3>'+t('sv_'+s.id)+'</h3><p>'+t('x_'+s.id)+'</p></div><div class="el-d"><span>'+t('x_qta')+'</span>'+'</div></li>';
  }).join('');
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
  var st=document.getElementById('stato');
var hp=document.createElement('input');hp.type='text';hp.name='sito_web';hp.tabIndex=-1;hp.autocomplete='off';hp.setAttribute('aria-hidden','true');hp.style.cssText='position:absolute;left:-9999px;width:1px;height:1px;opacity:0';f.appendChild(hp);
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
var pag=new URL(location.href);pag.searchParams.set('lang',lang);
fd.append('lang',lang);fd.append('pdf_lang',pdfLang());fd.append('pagina',pag.href);
fetch('https://script.google.com/macros/s/AKfycbyjo2irTQYU3GnHCZhw1qv4KQeccfx7jmONrfFO1eKmi8vCd5kwS4ewgwjIOVwjwJi62w/exec',{method:'POST',mode:'no-cors',body:fd}).then(function(){
st.className='stato demo';st.textContent=t('f_ok');if(!hp.value&&window.hvLead)window.hvLead();f.reset();if(btn)btn.disabled=false;
}).catch(function(){
st.className='stato err';st.textContent=t('f_fail');if(btn)btn.disabled=false;
});
  });
}

/* ======================= LINGUA DEL LISTINO PER PAESE =======================
   Il Paese si ricava dal fuso orario del dispositivo (nessun servizio esterno, nessun indirizzo IP):
   Italia -> italiano, Albania -> albanese, resto del mondo -> inglese. Senza fuso orario vale la lingua del sito. */
function pdfLang(){
  var z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||'';}catch(e){}
  if(z==='Europe/Rome'||z==='Europe/San_Marino'||z==='Europe/Vatican')return 'it';
  if(z==='Europe/Tirane')return 'sq';
  return z?'en':lang;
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

/* ======================= HERO: parte quando la pagina si vede ======================= */
(function(){
  var done=false;
  function go(){
    if(done)return;
    if(document.visibilityState!=='visible'){document.addEventListener('visibilitychange',go,{once:true});return;}
    done=true;
    requestAnimationFrame(function(){requestAnimationFrame(function(){document.documentElement.classList.remove('hv-wait');});});
  }
  var fr=(document.fonts&&document.fonts.ready)?document.fonts.ready:Promise.resolve();
  fr.then(go,go);setTimeout(go,1200);
})();
})();

// Riquadro promo: sale dal basso dopo il primo scorrimento
(function(){
  var box=document.getElementById('promo');if(!box)return;
  var chiuso=false;try{chiuso=sessionStorage.getItem('hv_promo')==='no';}catch(e){}
  if(chiuso)return;
  var zone=[document.querySelector('.invito'),document.getElementById('contatti'),document.querySelector('footer.piede')];
  function aggiorna(){
    if(chiuso)return;
    var h=window.innerHeight;
    var coperto=zone.some(function(z){if(!z)return false;var r=z.getBoundingClientRect();return r.top<h*0.85&&r.bottom>0;});
    box.classList.toggle('su',window.scrollY>160&&!coperto);
  }
  document.getElementById('promo-x').addEventListener('click',function(){
    chiuso=true;box.classList.remove('su');try{sessionStorage.setItem('hv_promo','no');}catch(e){}
  });
  // i dati scritti nel riquadro passano al modulo completo, che fa controlli e invio
  var mini=document.getElementById('promo-form'),main=document.getElementById('modulo');
  mini.addEventListener('submit',function(e){
    e.preventDefault();
    var pc=window.matchMedia('(min-width:821px)').matches,manca=null;
    ['nome','azienda','email','privacy'].forEach(function(n){
      var el=mini.elements[n];if(!pc&&n!=='email')return;
      var ko=n==='privacy'?!el.checked:!el.value.trim();
      if(n==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim()))ko=true;
      el.setAttribute('aria-invalid',ko?'true':'false');if(ko&&!manca)manca=el;
    });
    if(manca){manca.focus();return;}
    ['nome','azienda','email'].forEach(function(n){var v=mini.elements[n].value.trim();if(v)main.elements[n].value=v;});
    if(pc)main.elements.privacy.checked=true;
    document.getElementById('contatti').scrollIntoView({behavior:'smooth'});
    if(pc)main.requestSubmit();
    else setTimeout(function(){var x=main.elements.nome.value?main.elements.azienda:main.elements.nome;x.focus({preventScroll:true});},700);
  });
  window.addEventListener('scroll',aggiorna,{passive:true});
  window.addEventListener('resize',aggiorna);
  aggiorna();
})();

// Consenso e pixel Meta "Home Visual": il pixel si carica solo dopo "Accetta"
(function(){
  var ID='1923423868835719',KEY='hv_consenso',caricato=false;
  var T={
    it:['Usiamo il pixel di Meta per misurare le nostre pubblicit\u00e0. Si attiva solo se accetti.','Accetta','Rifiuta','Informativa','Preferenze cookie'],
    en:['We use the Meta pixel to measure our ads. It is activated only if you accept.','Accept','Reject','Privacy notice','Cookie settings'],
    sq:['P\u00ebrdorim pikselin e Meta-s p\u00ebr t\u00eb matur reklamat tona. Aktivizohet vet\u00ebm n\u00ebse e pranoni.','Prano','Refuzo','Privat\u00ebsia','Cil\u00ebsimet e cookies']
  };
  function lg(){var l=(document.documentElement.lang||'it').slice(0,2);return T[l]?l:'it';}
  function leggi(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  function scrivi(v){try{localStorage.setItem(KEY,v);}catch(e){}}
  function carica(){
    if(caricato){window.fbq('consent','grant');return;}
    caricato=true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init',ID);window.fbq('track','PageView');
  }
  window.hvLead=function(){if(leggi()==='si'&&window.fbq)window.fbq('track','Lead');};
  var box=document.createElement('div');box.className='cookie';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-label','Cookie');
  box.innerHTML='<p><span></span> <a href="privacy.html" target="_blank" rel="noopener"></a></p><div><button type="button" data-c="si"></button><button type="button" data-c="no"></button></div>';
  document.body.appendChild(box);
  var piede=document.querySelector('footer.piede .ditta'),pref=document.createElement('button');
  pref.type='button';pref.className='cookie-pref';
  if(piede){piede.appendChild(document.createTextNode(' \u00b7 '));piede.appendChild(pref);}
  function testi(){
    var l=lg(),x=T[l];
    box.querySelector('span').textContent=x[0];
    box.querySelector('[data-c="si"]').textContent=x[1];
    box.querySelector('[data-c="no"]').textContent=x[2];
    var a=box.querySelector('a');a.textContent=x[3];a.href='privacy.html?lang='+l+'#'+l;
    pref.textContent=x[4];
  }
  testi();
  new MutationObserver(testi).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  box.addEventListener('click',function(e){
    var v=e.target.getAttribute&&e.target.getAttribute('data-c');if(!v)return;
    scrivi(v);box.hidden=true;
    if(v==='si')carica();else if(window.fbq)window.fbq('consent','revoke');
  });
  pref.addEventListener('click',function(){box.hidden=false;});
  if(leggi()==='si')carica();else if(leggi()!=='no')box.hidden=false;
})();
