/* video: partono quando sono visibili, si fermano quando escono; pausa accessibile */
(function(){
'use strict';
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.HV={reduce:reduce};

/* pulsante play/pausa per i video senza controlli */
var PAUSA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
var PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
window.HV.ctl=function(v){
  if(v.dataset.ctl)return;v.dataset.ctl='1';
  var host=v.parentNode;
  if(getComputedStyle(host).position==='static')host.style.position='relative';
  var b=document.createElement('button');
  b.type='button';b.className='vctl';
  var upd=function(){var p=v.paused;b.innerHTML=p?PLAY:PAUSA;b.setAttribute('aria-label',p?'Riproduci il video':'Metti in pausa il video');};
  b.addEventListener('click',function(){
    if(v.paused){v.dataset.manuale='';v.play().catch(function(){});}else{v.dataset.manuale='1';v.pause();}
  });
  v.addEventListener('play',upd);v.addEventListener('pause',upd);upd();
  host.appendChild(b);
};

var vids=[].slice.call(document.querySelectorAll('video[data-autoplay]'));
if(reduce||!('IntersectionObserver' in window)){
  vids.forEach(function(v){v.controls=true;});
  window.HV.watch=function(v){v.controls=true;};
}else{
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      var v=e.target;
      if(e.isIntersecting){if(!v.dataset.manuale)v.play().catch(function(){});}else{v.pause();}
    });
  },{threshold:.35});
  vids.forEach(function(v){window.HV.ctl(v);io.observe(v);});
  window.HV.watch=function(v){window.HV.ctl(v);io.observe(v);};
}

/* ---- modulo catalogo: SOLO dimostrativo, nessun dato salvato o inviato ---- */
var f=document.getElementById('modulo-catalogo');
if(f){
  var st=document.getElementById('stato-modulo');
  var sel=document.getElementById('f-int');
  document.querySelectorAll('a[data-interesse]').forEach(function(a){
    a.addEventListener('click',function(){sel.value=a.getAttribute('data-interesse');});
  });
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var bad=[];
    [].slice.call(f.elements).forEach(function(el){
      if(!el.name)return;
      var ko=false;
      if(el.required){ko=el.type==='checkbox'?!el.checked:!el.value.trim();}
      if(!ko&&el.type==='email'&&el.value&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value))ko=true;
      el.setAttribute('aria-invalid',ko?'true':'false');
      if(ko)bad.push(el);
    });
    if(bad.length){
      st.className='stato err';
      st.textContent='Controlla i campi evidenziati: servono nome, azienda, email valida, settore e il consenso all\'informativa.';
      bad[0].focus();return;
    }
    st.className='stato demo';
    st.textContent='Modulo dimostrativo: la richiesta non è stata inviata e nessun dato è stato salvato. L\'invio del catalogo sarà attivato quando saranno definiti indirizzo e procedura.';
  });
}
})();
