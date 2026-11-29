(function(){
'use strict';
var reduce=window.HV&&window.HV.reduce;

/* ---- prima e dopo: un solo gesto d'ingresso, poi decide chi guarda ---- */
var ba=document.getElementById('ba');
if(ba){
  var rng=ba.querySelector('input');
  var set=function(v){ba.style.setProperty('--p',v+'%');};
  var touched=false;
  rng.addEventListener('input',function(){touched=true;set(rng.value);});
  set(50);
  if(!reduce&&'IntersectionObserver' in window){
    var once=new IntersectionObserver(function(es){
      if(!es[0].isIntersecting)return;
      once.disconnect();
      var t0=null,D=2600;
      (function step(t){
        if(touched)return;
        if(t0===null)t0=t;
        var k=Math.min((t-t0)/D,1);
        var v=50+Math.sin(k*Math.PI*2)*40*(1-k*.35);
        rng.value=v;set(v);
        if(k<1)requestAnimationFrame(step);else{rng.value=50;set(50);}
      })(performance.now());
    },{threshold:.6});
    once.observe(ba);
  }
}

/* ---- motion: scelta dell'effetto ---- */
var stage=document.getElementById('stage-motion');
if(stage){
  var mv=stage.querySelector('video');
  var btns=[].slice.call(document.querySelectorAll('.scelta'));
  btns.forEach(function(b){
    b.addEventListener('click',function(){
      btns.forEach(function(x){x.setAttribute('aria-pressed',x===b);});
      stage.classList.toggle('vert',!!b.dataset.vert);
      mv.poster=b.dataset.poster;mv.src=b.dataset.src;mv.load();
      mv.play().catch(function(){});
    });
  });
  mv.setAttribute('data-autoplay','');
  if(window.HV&&window.HV.watch&&!reduce){window.HV.watch(mv);}else{mv.controls=true;}
}

/* ---- tour a clic ---- */
var box=document.getElementById('tour-clic');
if(box){
  var img=document.getElementById('t-img'),vid=document.getElementById('t-vid'),
      hsd=document.getElementById('t-hs'),nome=document.getElementById('t-nome');
  var N={
    A:{n:'Soggiorno',img:'img/tour-A.jpg',hs:[{t:'Verso la sala da pranzo',x:80,y:62,to:'B',clip:'media/tour-A_B.mp4'}]},
    B:{n:'Apertura',img:'img/tour-B.jpg',hs:[{t:'Entra nella sala da pranzo',x:50,y:60,to:'C',clip:'media/tour-B_C.mp4'},{t:'Soggiorno',x:17,y:88,to:'A',clip:'media/tour-B_A.mp4'}]},
    C:{n:'Sala da pranzo',img:'img/tour-C.jpg',hs:[{t:'Torna all’apertura',x:20,y:88,to:'B',clip:'media/tour-C_B.mp4'}]}
  };
  var busy=false;
  var show=function(k){
    img.src=N[k].img;img.alt='Vista: '+N[k].n;vid.style.display='none';nome.textContent=N[k].n;hsd.innerHTML='';
    N[k].hs.forEach(function(h){
      var b=document.createElement('button');
      b.className='hs';b.type='button';b.textContent=h.t;b.setAttribute('aria-label','Vai a: '+h.t);
      b.style.left=h.x+'%';b.style.top=h.y+'%';
      b.addEventListener('click',function(){go(h);});
      hsd.appendChild(b);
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
  Object.keys(N).forEach(function(k){var i=new Image();i.src=N[k].img;});
  show('B');
  /* quando esce dallo schermo, il tour torna alla prima foto */
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){
      es.forEach(function(e){if(!e.isIntersecting&&!busy){vid.pause();show('B');}});
    },{threshold:0}).observe(box);
  }
}
})();
