(function(){
'use strict';
var host=document.getElementById('scena');
if(!host||!window.THREE){return;}
var T=THREE;
var reduce=window.HV&&window.HV.reduce;
var renderer;
try{renderer=new T.WebGLRenderer({antialias:true,alpha:true});}
catch(e){host.insertAdjacentHTML('beforeend','<p style="position:absolute;right:2rem;top:45%;color:#A9B8C2">Il modello 3D richiede WebGL.</p>');return;}
renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
renderer.localClippingEnabled=true;
host.insertBefore(renderer.domElement,host.firstChild);

var scene=new T.Scene();
var camera=new T.PerspectiveCamera(30,1,.1,300);
scene.add(new T.HemisphereLight(0xdfe8ff,0x1a222b,.9));
var sun=new T.DirectionalLight(0xffffff,.95);sun.position.set(14,26,12);scene.add(sun);
var rim=new T.DirectionalLight(0x6f8cff,.5);rim.position.set(-18,10,-14);scene.add(rim);

var grid=new T.GridHelper(90,45,0x34475a,0x1f2b36);grid.position.y=-.02;scene.add(grid);

var FH=3.2,SL=.3,FLOORS=3;
var layers={struttura:[],involucro:[],impianti:[],arredi:[]};
var floorGroups=[];

function planShape(){
  var s=new T.Shape();
  s.moveTo(-6,-3);s.lineTo(-6,3);s.lineTo(6,3);s.lineTo(6,-8);s.lineTo(2,-8);s.lineTo(2,-3);s.closePath();
  return s;
}
function addEdges(mesh,color,op){
  mesh.add(new T.LineSegments(new T.EdgesGeometry(mesh.geometry,25),new T.LineBasicMaterial({color:color,transparent:op<1,opacity:op})));
}
function slab(h){var g=new T.ExtrudeGeometry(planShape(),{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);return g;}
function box(w,h,d,x,y,z,col){
  var m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:col,roughness:.85}));
  m.position.set(x,y+h/2,z);return m;
}
function pipe(a,b,r,col){
  var A=new T.Vector3(a[0],a[1],a[2]),B=new T.Vector3(b[0],b[1],b[2]);
  var d=B.clone().sub(A),len=d.length();
  var m=new T.Mesh(new T.CylinderGeometry(r,r,len,14),new T.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.25,roughness:.4,metalness:.15}));
  m.position.copy(A.clone().add(B).multiplyScalar(.5));
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
  return m;
}

for(var f=0;f<=FLOORS;f++){
  var fg=new T.Group();floorGroups.push(fg);scene.add(fg);

  var sg=new T.Group();
  var sm=new T.Mesh(slab(SL),new T.MeshStandardMaterial({color:0xb4bcb9,roughness:.95}));
  addEdges(sm,0x0e1216,1);sg.add(sm);
  if(f<FLOORS){
    [[-5.7,-2.7],[-2,-2.7],[2,-2.7],[5.7,-2.7],[-5.7,2.7],[-2,2.7],[2,2.7],[5.7,2.7],[5.7,-7.7],[2.3,-7.7],[3.9,-5.4]].forEach(function(p){
      var c=box(.38,FH-SL,.38,p[0],SL,p[1],0xc9d0cd);addEdges(c,0x0e1216,1);sg.add(c);
    });
  }
  fg.add(sg);layers.struttura.push(sg);
  if(f===FLOORS)continue;

  var eg=new T.Group();
  var g2=new T.ExtrudeGeometry(planShape(),{depth:FH-SL,bevelEnabled:false});g2.rotateX(-Math.PI/2);
  var em=new T.Mesh(g2,new T.MeshStandardMaterial({color:0x6f8cff,transparent:true,opacity:.14,roughness:.2,depthWrite:false}));
  em.position.y=SL;addEdges(em,0x8fa6ff,.9);eg.add(em);
  var part=box(.14,FH-SL,5.2,-1,SL,0,0xdfe5e2);addEdges(part,0x0e1216,1);eg.add(part);
  var part2=box(3.6,FH-SL,.14,4,SL,-3,0xdfe5e2);addEdges(part2,0x0e1216,1);eg.add(part2);
  fg.add(eg);layers.involucro.push(eg);

  var pg=new T.Group();var y=FH-.55;
  pg.add(pipe([-5.5,y,-1.6],[5.5,y,-1.6],.2,0xf0c230));
  pg.add(pipe([-5.5,y-.28,-.9],[5.5,y-.28,-.9],.11,0x2fa36f));
  pg.add(pipe([-5.5,y-.2,1.5],[5.5,y-.2,1.5],.09,0x3fa4e8));
  pg.add(pipe([4,y,-1.6],[4,y,-7.4],.16,0xf0c230));
  pg.add(pipe([3.4,y-.28,-.9],[3.4,y-.28,-7.4],.09,0x2fa36f));
  pg.add(pipe([5.2,SL,.2],[5.2,FH,.2],.14,0xe0584b));
  fg.add(pg);layers.impianti.push(pg);

  var ag=new T.Group();
  ag.add(box(2.4,.75,.95,-3.4,SL,1.6,0xd8cdb8));
  ag.add(box(1.3,.45,.85,-3.4,SL,.1,0xb9a98d));
  ag.add(box(2.1,.5,2.3,4,SL,-6,0xe4ddcc));
  ag.add(box(.5,1.5,1.8,-5.5,SL,-1,0xc2b89f));
  fg.add(ag);layers.arredi.push(ag);
}

/* piano di taglio */
var plane=new T.Plane(new T.Vector3(0,-1,0),1000);
scene.traverse(function(o){
  if(o.material){o.material.clippingPlanes=[plane];}
});

/* scomposizione e taglio */
var ex=0;
function maxY(){return FLOORS*FH+FLOORS*ex*5+SL+.5;}
function applyExplode(){floorGroups.forEach(function(g,i){g.position.y=i*FH+i*ex*5;});}
var rangeEx=document.getElementById('scomponi'),rangeCut=document.getElementById('taglio');
function applyCut(){
  var v=+rangeCut.value;
  plane.constant=v>=99?1000:Math.max(.2,(v/100)*maxY());
}
function refresh(){applyExplode();applyCut();draw();}
rangeEx.addEventListener('input',function(){ex=rangeEx.value/100*.6;refresh();});
rangeCut.addEventListener('input',function(){applyCut();draw();});
[].forEach.call(document.querySelectorAll('.liv'),function(b){
  b.addEventListener('click',function(){
    var on=b.getAttribute('aria-pressed')!=='true';
    b.setAttribute('aria-pressed',on);
    layers[b.dataset.liv].forEach(function(g){g.visible=on;});
    draw();
  });
});

/* camera: trascinando si ruota */
var az=-.75,pol=1.1,rad=46,tgt=new T.Vector3(0,5.2,-1.5),auto=!reduce,dragging=false,lx=0,ly=0;
function place(){
  camera.position.set(tgt.x+rad*Math.sin(pol)*Math.sin(az),tgt.y+rad*Math.cos(pol),tgt.z+rad*Math.sin(pol)*Math.cos(az));
  camera.lookAt(tgt);
}
function size(){
  var w=host.clientWidth,h=host.clientHeight;
  renderer.setSize(w,h,false);camera.aspect=w/h;
  if(w>900){camera.setViewOffset(w,h,-w*.13,h*.07,w,h);}else{camera.clearViewOffset();}
  rad=w<520?72:w<900?58:50;
  camera.updateProjectionMatrix();draw();
}
host.addEventListener('pointerdown',function(e){
  if(e.target.closest('.pannello'))return;
  dragging=true;auto=false;lx=e.clientX;ly=e.clientY;host.setPointerCapture(e.pointerId);
});
host.addEventListener('pointermove',function(e){
  if(!dragging)return;
  az-=(e.clientX-lx)*.008;pol=Math.max(.3,Math.min(1.5,pol-(e.clientY-ly)*.006));
  lx=e.clientX;ly=e.clientY;draw();
});
host.addEventListener('pointerup',function(){dragging=false;});
host.addEventListener('pointercancel',function(){dragging=false;});
host.tabIndex=0;
host.addEventListener('keydown',function(e){
  if(e.key==='ArrowLeft'){az-=.1;auto=false;draw();}
  if(e.key==='ArrowRight'){az+=.1;auto=false;draw();}
});

var visible=false,intro=false;
function draw(){place();renderer.render(scene,camera);}
/* un solo gesto d'ingresso: l'edificio si apre */
function open(){
  if(intro)return;intro=true;
  if(reduce){rangeEx.value=35;ex=.21;refresh();return;}
  var t0=null,D=2200,target=35;
  (function step(t){
    if(t0===null)t0=t;
    var k=Math.min((t-t0)/D,1),e=1-Math.pow(1-k,3);
    var v=target*e;rangeEx.value=v;ex=v/100*.6;applyExplode();applyCut();
    if(k<1)requestAnimationFrame(step);
  })(performance.now());
}
function loop(){
  if(!visible)return;
  if(auto){az+=.003;}
  draw();
  requestAnimationFrame(loop);
}
if('IntersectionObserver' in window){
  new IntersectionObserver(function(es){
    visible=es[0].isIntersecting;
    if(visible){size();open();loop();}
  },{threshold:.1}).observe(host);
}else{visible=true;size();open();loop();}
window.addEventListener('resize',size);
size();
})();
