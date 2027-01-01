(function(){
'use strict';
var COLORS=[
 {n:'Pink',h:330,s:1.3,v:1,dot:'#e88aa9',light:'#f7c6d6',dark:'#b04a78',w:['Love','Kindness','Tenderness','Hope','Joy'],p:'A warm heart that makes everyone feel safe.'},
 {n:'Purple',h:272,s:1.3,v:.97,dot:'#a07cc5',light:'#e3d6f3',dark:'#6b3f8f',w:['Creativity','Imagination','Wonder','Spirit','Magic'],p:'A dreamer who is brave enough to be yourself.'},
 {n:'Blue',h:212,s:1.25,v:1,dot:'#7aa6cf',light:'#d5e4f2',dark:'#2f4a63',w:['Calm','Trust','Loyalty','Peace','Honesty'],p:"The calm in someone else's storm."},
 {n:'Teal',h:178,s:1.2,v:.97,dot:'#6fc1b8',light:'#d2efeb',dark:'#2e7d75',w:['Curiosity','Kindness','Balance','Healing','Calm'],p:'A curious explorer with a kind heart.'},
 {n:'Green',h:128,s:1.1,v:.97,dot:'#8fbf8a',light:'#dcecd8',dark:'#4f7f55',w:['Growth','Nature','Balance','Patience','Harmony'],p:'Patient, grounded and always growing.'},
 {n:'Yellow',h:49,s:2.6,v:1.22,dot:'#f3d36b',light:'#fbefc8',dark:'#a07720',w:['Sunshine','Optimism','Energy','Friendship','Joy'],p:'The one who lights up every room.'},
 {n:'Orange',h:30,s:3.0,v:1.15,dot:'#f2a66b',light:'#fbdcc4',dark:'#b35d22',w:['Warmth','Adventure','Creativity','Fun','Enthusiasm'],p:'Turning every plan into an adventure.'},
 {n:'Red',h:358,s:1.9,v:.93,dot:'#d9675c',light:'#f5cbc6',dark:'#9b2c2c',w:['Courage','Passion','Energy','Love','Confidence'],p:'Brave, bold and big-hearted.'},
 {n:'Midnight',h:222,s:1.4,v:.62,dot:'#4a5a85',light:'#d8dded',dark:'#26304f',w:['Wisdom','Mystery','Dreams','Focus','Strength'],p:'Calm and wise, like a night sky full of stars.'},
 {n:'Royalberry',h:328,dual:[270,352],s:1.6,v:.85,dot:'linear-gradient(135deg,#7a4ab0,#c0392b)',light:'#ecd2e2',dark:'#6e2448',w:['Royal','Bold','Brave','Dreamy','Deep'],p:'The 2027 color trend for purple and red lovers.'}
];
var HEROES=[
 {id:'wilhelmina',name:'Wilhelmina',kind:'the fairy',base:'Pink',c:330,lo:245,hi:366,k:.5,vmin:0,smin:.06,wrap:20,satF:.55,face:[152.2,65.7,23.4,28.8],page:false},
 {id:'sprinkle',name:'Sprinkle',kind:'the unicorn',base:'Pink',c:330,lo:185,hi:372,k:.35,vmin:.3,smin:.13,wrap:60,satF:.6,page:true,zones:[[122,170,22,17],[44,150,14,14],[66,42,14,18],[186,80,16,22],[72,183,18,10]]},
 {id:'hazel',name:'Hazel',kind:'the owl',base:'Purple',c:340,lo:290,hi:372,k:.6,vmin:.3,smin:.08,wrap:60,satF:.7,page:true},
 {id:'sparky',name:'Sparky',kind:'the baby dragon',base:'Green',c:115,lo:66,hi:175,k:.45,vmin:0,smin:.08,wrap:0,satF:1,page:true},
 {id:'beep',name:'Beep',kind:'the little robot',base:'Green',c:145,lo:66,hi:190,k:.45,vmin:.3,smin:.08,wrap:0,satF:1,page:true},
 {id:'cosmo',name:'Cosmo',kind:'the astronaut',base:'Green',c:125,lo:66,hi:178,k:.45,vmin:.3,smin:.08,wrap:0,satF:1,page:true},
 {id:'milo',name:'Milo',kind:'the little wizard',base:'Green',c:90,lo:63,hi:178,k:.45,vmin:.3,smin:.08,wrap:0,satF:1,page:true}
];
var SCENES=[
 {id:'scene-fairy',name:'Wilhelmina',kind:'the fairy with her wand'},
 {id:'scene-picnic',name:'Picnic Day',kind:'Sprinkle and Hazel'},
 {id:'scene-dragon',name:'Castle Flight',kind:'Sparky over the castle'},
 {id:'scene-moon',name:'Moon Walk',kind:'Cosmo on the moon'},
 {id:'scene-garden',name:'Bubble Garden',kind:'Beep and Milo'}
];
var CRAYONS=['#e88aa9','#f4b6c9','#a07cc5','#c9b3e6','#7aa6cf','#2f4a63','#6fc1b8','#8fbf8a','#4f7f55','#f3d36b','#f2a66b','#d9675c','#9b2c2c','#a9825a','#ffffff','#333333'];

var $=function(id){return document.getElementById(id);};
var mode='magic',hero=null,cur=0,sound=true,music=true;
try{sound=localStorage.getItem('cmf_sound')!=='off';music=localStorage.getItem('cmf_music')!=='off';}catch(e){}

/* ---------- sound ---------- */
var ac=null;
function tone(freq,t0,dur,vol){
  if(!sound)return;
  try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)();
    var o=ac.createOscillator(),g=ac.createGain();
    o.type='sine';o.frequency.value=freq;
    var t=ac.currentTime+t0;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.12,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur+.05);
  }catch(e){}
}

function sweep(f0,f1,t0,dur,type,vol,cut){
  if(!sound)return;
  try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)();
    var o=ac.createOscillator(),g=ac.createGain(),fl=ac.createBiquadFilter(),t=ac.currentTime+t0;
    o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
    fl.type='lowpass';fl.frequency.value=cut||2400;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.12,t+.03);g.gain.setValueAtTime(vol||.12,t+dur*.7);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(fl);fl.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur+.05);
  }catch(e){}
}
/* happy: bouncy rising "ta-da" with a little boing */
function happy(){
  sweep(300,620,0,.16,'triangle',.13);
  tone(784,.16,.25,.11);tone(988,.26,.25,.11);tone(1175,.36,.3,.11);tone(1568,.48,.6,.09);
  sweep(900,1800,.5,.25,'sine',.05);
}
/* sad: droopy "wah wah waaah" */
function sad(){
  sweep(392,370,0,.28,'sawtooth',.07,900);
  sweep(370,349,.32,.28,'sawtooth',.07,900);
  sweep(349,262,.64,.7,'sawtooth',.08,800);
}
/* big win: fanfare */
function fanfare(){
  var n=[523,659,784,1047];n.forEach(function(f,i){tone(f,i*.12,.3,.12);});
  tone(784,.55,.2,.1);tone(1047,.7,.9,.13);tone(1319,.7,.9,.08);
  sweep(600,2000,1,.4,'sine',.05);
}
function mood(id,kind){
  var b=$(id);if(!b){return;}
  b.classList.remove('happy','sad');void b.offsetWidth;b.classList.add(kind);
  var e=document.createElement('span');e.className='mood-pop';e.textContent=kind==='happy'?['😄','🥳','😍','🤩'][Math.floor(Math.random()*4)]:['😢','🙁','😮'][Math.floor(Math.random()*3)];
  b.parentNode.style.position='relative';b.parentNode.appendChild(e);setTimeout(function(){e.remove();},1300);
}
function chime(){tone(784,0,.5);tone(988,.08,.5);tone(1319,.16,.7,.09);}
function pop(){tone(520,0,.18,.1);}
function setSoundLabel(){$('soundBtn').textContent=sound?'🔊 Sounds on':'🔈 Sounds off';$('musicBtn').textContent=music?'🎵 Music on':'🎵 Music off';$('musicBtn').classList.toggle('off',!music);$('soundBtn').classList.toggle('off',!sound);}
$('soundBtn').onclick=function(){sound=!sound;try{localStorage.setItem('cmf_sound',sound?'on':'off');}catch(e){}setSoundLabel();pop();};
$('musicBtn').onclick=function(){music=!music;try{localStorage.setItem('cmf_music',music?'on':'off');}catch(e){}setSoundLabel();pop();if(!music){musicStop();}else{musicStart();}};
setSoundLabel();

/* ---------- navigation ---------- */
function show(id){
  var s=document.querySelectorAll('.screen');
  for(var i=0;i<s.length;i++){s[i].classList.toggle('active',s[i].id===id);}
  window.scrollTo(0,0);
}
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-go]');
  if(b&&b.dataset.go==='shapes'&&game&&(b.closest('#find')||b.closest('#puzzle'))){game=null;pop();show('map');buildMap();musicStart();return;}
  if(b){
    if(b.dataset.mode){mode=b.dataset.mode;}
    if(b.dataset.go==='pick'){buildPick();}
    pop();show(b.dataset.go);if(b.dataset.go==='home'||b.dataset.go==='shapes'){musicStart();}else{musicStop();}
  }
  var g=e.target.closest('[data-gate]');
  if(g){openGate(function(){show(g.dataset.gate);});}
});

/* ---------- home ---------- */
HEROES.forEach(function(h){var im=new Image();im.src='heroes/'+h.id+'.webp';im.alt=h.name;$('homeHeroes').appendChild(im);});

function buildPick(){
  var g=$('pickGrid');g.innerHTML='';
  $('pickTitle').textContent=mode==='magic'?'Color Magic':'Coloring Book';
  HEROES.filter(function(h){return mode==='magic'||h.page;}).forEach(function(h){
    var b=document.createElement('button');b.className='pick-card';
    b.innerHTML='<img src="heroes/'+h.id+'.webp" alt=""><b>'+h.name+'</b><small>'+h.kind+'</small>';
    b.onclick=function(){pop();if(mode==='magic'){openMagic(h);}else{openBook(h);}};
    g.appendChild(b);
  });
  if(mode==='book'){
    SCENES.forEach(function(sc){var b=document.createElement('button');b.className='pick-card';
      b.innerHTML='<img src="pages/'+sc.id+'.png" alt="" class="page-thumb"><b>'+sc.name+'</b><small>'+sc.kind+'</small>';
      b.onclick=function(){pop();openBook(sc);};g.appendChild(b);});
    var fb=document.createElement('button');fb.className='pick-card free';
    fb.innerHTML='<div class="free-ic">🎨</div><b>Draw Your Own</b><small>a blank page and hero stickers</small>';
    fb.onclick=function(){pop();openBook(null);};g.insertBefore(fb,g.firstChild);
  }
}

/* ---------- color magic ---------- */
var cv=$('heroCv'),cx=cv.getContext('2d',{willReadFrequently:true}),base=null,HU,S,V,M,cache={};
function openMagic(h){
  hero=h;$('magicTitle').textContent=h.name;show('magic');
  var img=new Image();
  img.onload=function(){
    cv.width=img.naturalWidth;cv.height=img.naturalHeight;
    cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(img,0,0);
    base=cx.getImageData(0,0,cv.width,cv.height);analyse();cache={};
    var bi=0;for(var i=0;i<COLORS.length;i++){if(COLORS[i].n===h.base){bi=i;}}
    pick(bi,true);
  };
  img.src='heroes/'+h.id+'.webp';
}
function analyse(){
  var d=base.data,n=d.length/4,W=cv.width,h=hero;
  HU=new Float32Array(n);S=new Float32Array(n);V=new Float32Array(n);M=new Float32Array(n);
  for(var i=0;i<n;i++){
    var r=d[i*4]/255,g=d[i*4+1]/255,b=d[i*4+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),dd=mx-mn+1e-6,hh;
    if(mx===r){hh=((g-b)/dd)%6;if(hh<0){hh+=6;}}else if(mx===g){hh=(b-r)/dd+2;}else{hh=(r-g)/dd+4;}
    hh*=60;var s=mx>0?dd/(mx+1e-6):0;if(hh<h.wrap){hh+=360;}
    var m=cl((hh-h.lo)/8)*cl((h.hi-hh)/8)*cl((s-h.smin)/.06)*cl((mx-h.vmin)/.1);
    if(d[i*4+3]<10){m=0;}
    if(h.zones&&m>0){var zx=i%W,zy=(i/W)|0;for(var z=0;z<h.zones.length;z++){var Z=h.zones[z],ex=(zx-Z[0])/Z[2],ey=(zy-Z[1])/Z[3];if(ex*ex+ey*ey<1){m=0;break;}}}
    if(h.face){var x=i%W,y=(i/W)|0,fx=(x-h.face[0])/h.face[2],fy=(y-h.face[1])/h.face[3];if(fx*fx+fy*fy<1&&hh>335){m*=.15;}}
    HU[i]=hh;S[i]=s;V[i]=mx;M[i]=m;
  }
}
function cl(x){return x<0?0:(x>1?1:x);}
function render(ci){
  var c=COLORS[ci],h=hero;
  if(c.n===h.base){return base;}
  if(cache[ci]){return cache[ci];}
  var out=cx.createImageData(cv.width,cv.height),o=out.data,d=base.data,n=d.length/4,sm=1+(c.s-1)*h.satF;
  for(var i=0;i<n;i++){
    var j=i*4,m=M[i];o[j+3]=d[j+3];
    if(m<=0){o[j]=d[j];o[j+1]=d[j+1];o[j+2]=d[j+2];continue;}
    var ch=c.h,sm2=1;if(c.dual){var ty=((i/cv.width)|0)/cv.height;ty=ty<.3?0:(ty>.56?1:(ty-.3)/.26);ty=ty*ty*(3-2*ty);ch=c.dual[0]+(c.dual[1]-c.dual[0])*ty;sm2=1.5+ty*.6;}var hh=((ch+(HU[i]-h.c)*h.k)%360+360)%360/60,s=Math.min(1,S[i]*sm*(S[i]>.08?sm2:1)),v=Math.min(1,V[i]*c.v*(sm2>1?.95:1));
    var k=Math.floor(hh),f=hh-k,p=v*(1-s),q=v*(1-s*f),t=v*(1-s*(1-f)),R,G,B;
    switch(k%6){case 0:R=v;G=t;B=p;break;case 1:R=q;G=v;B=p;break;case 2:R=p;G=v;B=t;break;case 3:R=p;G=q;B=v;break;case 4:R=t;G=p;B=v;break;default:R=v;G=p;B=q;}
    o[j]=d[j]*(1-m)+R*255*m;o[j+1]=d[j+1]*(1-m)+G*255*m;o[j+2]=d[j+2]*(1-m)+B*255*m;
  }
  cache[ci]=out;return out;
}
function buildDots(){
  var box=$('dots');box.innerHTML='';
  COLORS.forEach(function(c,i){
    var b=document.createElement('button');b.className='dot';b.style.background=c.dot;b.setAttribute('aria-label',c.n);
    b.onclick=function(){pick(i);};box.appendChild(b);
  });
}
function pick(i,quiet){
  cur=i;var c=COLORS[i];
  cv.style.opacity=.35;
  setTimeout(function(){cx.putImageData(render(i),0,0);cv.style.opacity=1;},150);
  $('cName').textContent=c.dual?('\uD83D\uDC51 Royalberry '+(hero.id==='wilhelmina'?'Fairy':hero.name)):c.n;$('cName').style.color=c.dark;
  var w=$('cWords');w.innerHTML='';
  c.w.forEach(function(t){var b=document.createElement('b');b.textContent=t;b.style.background=c.light;b.style.color=c.dark;w.appendChild(b);});
  $('cPhrase').textContent=c.dual?'A special royal look in purple and red, the color trend of 2027!':c.p;
  var d=$('dots').children;for(var j=0;j<d.length;j++){d[j].classList.toggle('on',j===i);}
  if(!quiet){sparkle(c.n==='Royalberry'?'#b04a78':c.dot);happy();}
}
function sparkle(col){
  var st=$('stage');
  for(var i=0;i<24;i++){
    var s=document.createElement('span');s.className='spark';
    var a=Math.random()*6.283,dd=60+Math.random()*110;
    s.style.left=(45+Math.random()*10)+'%';s.style.top=(40+Math.random()*10)+'%';
    s.style.background=i%3===0?'#f3d36b':col;
    s.style.setProperty('--dx',Math.cos(a)*dd+'px');s.style.setProperty('--dy',Math.sin(a)*dd+'px');
    st.appendChild(s);(function(el){setTimeout(function(){el.remove();},1200);})(s);
  }
}
$('surprise').onclick=function(){var n=Math.floor(Math.random()*COLORS.length);if(n===cur){n=(n+1)%COLORS.length;}pick(n);};
$('magicSave').onclick=function(){
  var o=document.createElement('canvas');o.width=720;o.height=860;var x=o.getContext('2d'),c=COLORS[cur];
  var gr=x.createLinearGradient(0,0,720,860);gr.addColorStop(0,'#fdf3f6');gr.addColorStop(1,c.light);x.fillStyle=gr;x.fillRect(0,0,720,860);
  var s=Math.min(600/cv.width,640/cv.height),w=cv.width*s,h=cv.height*s;x.drawImage(cv,(720-w)/2,40+(640-h)/2,w,h);
  x.fillStyle=c.dark;x.font='36px Georgia';x.textAlign='center';x.fillText('My '+c.n+' '+hero.name,360,760);
  x.font='italic 20px Georgia';x.fillText('Color Magic Friends',360,805);
  savePic(o,hero.id+'-'+c.n.toLowerCase());
};
buildDots();

/* ---------- coloring book ---------- */
var ccv=$('colorCv'),ccx=ccv.getContext('2d',{willReadFrequently:true}),lcv=$('lineCv'),lcx=lcv.getContext('2d'),wall=null,tool='fill',crayon=CRAYONS[0],undo=[];
function openBook(h){
  hero=h||{id:'my-drawing',name:'My Drawing'};$('bookTitle').textContent=h?h.name:'Draw Your Own';show('book');
  ccx.fillStyle='#fff';ccx.fillRect(0,0,600,700);undo=[];
  $('stampRow').hidden=!!h;
  if(!h){wall=new Uint8Array(600*700);lcx.clearRect(0,0,600,700);setTool('brush');say('Draw anything you like!');return;}
  setTool('fill');
  var img=new Image();
  img.onload=function(){
    var t=document.createElement('canvas');t.width=600;t.height=700;var tx=t.getContext('2d');tx.drawImage(img,0,0,600,700);
    var d=tx.getImageData(0,0,600,700),p=d.data;wall=new Uint8Array(600*700);
    for(var i=0;i<600*700;i++){var l=p[i*4];wall[i]=l<150?1:0;p[i*4]=p[i*4+1]=p[i*4+2]=40;p[i*4+3]=l<150?255:Math.max(0,180-l);}
    lcx.clearRect(0,0,600,700);lcx.putImageData(d,0,0);
  };
  img.src='pages/'+h.id+'.png';
}
function buildPalette(){
  var p=$('palette');p.innerHTML='';
  CRAYONS.forEach(function(c,i){
    var b=document.createElement('button');b.className='sw'+(i===0?' on':'');b.style.background=c;b.setAttribute('aria-label','color '+c);
    b.onclick=function(){crayon=c;var all=p.children;for(var j=0;j<all.length;j++){all[j].classList.toggle('on',all[j]===b);}pop();if(tool==='eraser'){setTool('fill');}};
    p.appendChild(b);
  });
}
function setTool(t){tool=t;if(t!=='stamp'){var sr=document.querySelectorAll('.stamp');for(var k=0;k<sr.length;k++){sr[k].classList.remove('on');}}var b=document.querySelectorAll('[data-tool]');for(var i=0;i<b.length;i++){b[i].classList.toggle('on',b[i].dataset.tool===t);}}
document.querySelectorAll('[data-tool]').forEach(function(b){b.onclick=function(){setTool(b.dataset.tool);pop();};});
function pushUndo(){undo.push(ccx.getImageData(0,0,600,700));if(undo.length>15){undo.shift();}}
$('undoBtn').onclick=function(){if(undo.length){ccx.putImageData(undo.pop(),0,0);pop();}};
$('clearBtn').onclick=function(){pushUndo();ccx.fillStyle='#fff';ccx.fillRect(0,0,600,700);pop();};
function pos(e){var r=ccv.getBoundingClientRect();return{x:Math.round((e.clientX-r.left)*600/r.width),y:Math.round((e.clientY-r.top)*700/r.height)};}
function hex(c){return[parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)];}
function fill(x,y){
  if(!wall||x<0||y<0||x>=600||y>=700){return;}
  var start=y*600+x;if(wall[start]){return;}
  pushUndo();
  var img=ccx.getImageData(0,0,600,700),d=img.data,col=hex(crayon),seen=new Uint8Array(600*700),stack=[start],count=0;
  seen[start]=1;
  while(stack.length){
    var i=stack.pop(),px=i%600,py=(i/600)|0;count++;
    d[i*4]=col[0];d[i*4+1]=col[1];d[i*4+2]=col[2];d[i*4+3]=255;
    if(px>0){var a=i-1;if(!seen[a]&&!wall[a]){seen[a]=1;stack.push(a);}}
    if(px<599){var b=i+1;if(!seen[b]&&!wall[b]){seen[b]=1;stack.push(b);}}
    if(py>0){var c=i-600;if(!seen[c]&&!wall[c]){seen[c]=1;stack.push(c);}}
    if(py<699){var e=i+600;if(!seen[e]&&!wall[e]){seen[e]=1;stack.push(e);}}
  }
  // paint 1px under the line edges so no white halos
  for(var k=0;k<600*700;k++){
    if(wall[k]&&!seen[k]){var kx=k%600;if((kx>0&&seen[k-1])||(kx<599&&seen[k+1])||(k>=600&&seen[k-600])||(k<600*699&&seen[k+600])){d[k*4]=col[0];d[k*4+1]=col[1];d[k*4+2]=col[2];}}
  }
  ccx.putImageData(img,0,0);tone(600+Math.random()*300,0,.25,.08);
}
var drawing=false,last=null;
var stampImg=null;
HEROES.forEach(function(h){var b=document.createElement('button');b.className='stamp';b.innerHTML='<img src="heroes/'+h.id+'.webp" alt="'+h.name+'">';
  b.onclick=function(){stampImg=b.querySelector('img');setTool('stamp');var all=$('stampRow').children;for(var j=0;j<all.length;j++){all[j].classList.toggle('on',all[j]===b);}say(h.name+'! Tap the page to add a sticker.');};
  $('stampRow').appendChild(b);});
ccv.addEventListener('pointerdown',function(e){
  e.preventDefault();var p=pos(e);
  if(tool==='fill'){fill(p.x,p.y);return;}
  if(tool==='stamp'&&stampImg){pushUndo();var w=170,hh=w*stampImg.naturalHeight/stampImg.naturalWidth;ccx.drawImage(stampImg,p.x-w/2,p.y-hh/2,w,hh);chime();return;}
  pushUndo();drawing=true;last=p;dot(p);ccv.setPointerCapture(e.pointerId);
});
ccv.addEventListener('pointermove',function(e){if(!drawing){return;}var p=pos(e);line(last,p);last=p;});
['pointerup','pointercancel','pointerleave'].forEach(function(t){ccv.addEventListener(t,function(){drawing=false;});});
function dot(p){ccx.fillStyle=tool==='eraser'?'#fff':crayon;ccx.beginPath();ccx.arc(p.x,p.y,tool==='eraser'?22:14,0,6.283);ccx.fill();}
function line(a,b){ccx.strokeStyle=tool==='eraser'?'#fff':crayon;ccx.lineWidth=tool==='eraser'?44:28;ccx.lineCap='round';ccx.beginPath();ccx.moveTo(a.x,a.y);ccx.lineTo(b.x,b.y);ccx.stroke();}
$('bookSave').onclick=function(){
  var o=document.createElement('canvas');o.width=600;o.height=760;var x=o.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,600,760);x.drawImage(ccv,0,0);x.drawImage(lcv,0,0);
  x.fillStyle='#7a2c56';x.font='italic 22px Georgia';x.textAlign='center';x.fillText('Colored with Color Magic Friends',300,740);
  savePic(o,hero.id+'-coloring');
};
buildPalette();

/* ---------- save ---------- */
function savePic(canvas,name){
  canvas.toBlob(function(blob){
    var file=null;try{file=new File([blob],name+'.png',{type:'image/png'});}catch(e){}
    if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
      navigator.share({files:[file],title:'Color Magic Friends'}).catch(function(){});
    }else{
      var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name+'.png';document.body.appendChild(a);a.click();
      setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1000);
    }
    chime();
  },'image/png');
}

/* ---------- parent gate ---------- */
var gateCb=null;
function openGate(cb){
  gateCb=cb;var a=3+Math.floor(Math.random()*7),b=4+Math.floor(Math.random()*6),ans=a+b;
  $('gateQ').textContent='What is '+a+' + '+b+'?';
  var opts=[ans];while(opts.length<6){var r=ans-5+Math.floor(Math.random()*11);if(r>0&&opts.indexOf(r)<0){opts.push(r);}}
  opts.sort(function(){return Math.random()-.5;});
  var box=$('gateAns');box.innerHTML='';
  opts.forEach(function(o){var bt=document.createElement('button');bt.textContent=o;bt.onclick=function(){$('gate').hidden=true;if(o===ans&&gateCb){gateCb();}};box.appendChild(bt);});
  $('gate').hidden=false;
}
$('gateClose').onclick=function(){$('gate').hidden=true;};

/* ---------- shapes and colors ---------- */
var SHAPES={
 circle:'<circle cx="50" cy="50" r="44"/>',
 square:'<rect x="8" y="8" width="84" height="84" rx="8"/>',
 triangle:'<path d="M50 6 L95 90 L5 90 Z" stroke-linejoin="round"/>',
 star:'<path d="M50 4 L62 37 L97 38 L69 59 L79 94 L50 73 L21 94 L31 59 L3 38 L38 37 Z"/>',
 heart:'<path d="M50 90 C20 68 4 52 4 32 C4 16 16 6 30 6 C40 6 47 12 50 20 C53 12 60 6 70 6 C84 6 96 16 96 32 C96 52 80 68 50 90 Z"/>',
 diamond:'<path d="M50 4 L94 50 L50 96 L6 50 Z"/>',
 oval:'<ellipse cx="50" cy="50" rx="46" ry="32"/>',
 rectangle:'<rect x="4" y="22" width="92" height="56" rx="8"/>'
};
var SCOL=[['red','#e2574c'],['blue','#4a8fd9'],['yellow','#f5c842'],['green','#5cb85c'],['orange','#f39237'],['purple','#9a62c9'],['pink','#f07fae'],['brown','#9b6b43']];
var SNAMES=Object.keys(SHAPES);
function svgShape(sh,col,ghost){
  var inner=SHAPES[sh];
  if(ghost){return '<svg viewBox="0 0 100 100"><g class="ghost" fill="none" stroke="#b9aec4" stroke-width="5" stroke-dasharray="9 7">'+inner+'</g><g class="real" fill="'+col+'" stroke="rgba(0,0,0,.12)" stroke-width="2" opacity="0">'+inner+'</g></svg>';}
  return '<svg viewBox="0 0 100 100"><g fill="'+col+'" stroke="rgba(0,0,0,.12)" stroke-width="2">'+inner+'</g><g fill="#fff" opacity=".25"><ellipse cx="36" cy="30" rx="12" ry="7"/></g></svg>';
}
var voice=null;
var VIDX=null,VBUF=null,vctx=null,vsrc=null,VRAW=null;
fetch('voice-sprite.json').then(function(r){return r.json();}).then(function(j){VIDX=j;}).catch(function(){VIDX={};});
fetch('voice-sprite.mp3').then(function(r){return r.arrayBuffer();}).then(function(b){VRAW=b;vdecode();}).catch(function(){});
function vdecode(){if(!VRAW||VBUF){return;}try{vctx=vctx||new (window.AudioContext||window.webkitAudioContext)();var raw=VRAW;VRAW=null;vctx.decodeAudioData(raw,function(buf){VBUF=buf;},function(){});}catch(e){}}
function vkey(t){return t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');}
function say(t){
  if(!sound){return;}
  var k=vkey(t),seg=VIDX&&VIDX[k];
  if(seg&&VBUF&&vctx){try{if(window.speechSynthesis){speechSynthesis.cancel();}if(vctx.state==='suspended'){vctx.resume();}if(vsrc){try{vsrc.stop();}catch(e){}}vsrc=vctx.createBufferSource();vsrc.buffer=VBUF;vsrc.connect(vctx.destination);vsrc.start(0,seg[0],seg[1]);return;}catch(e){}}
  if(!('speechSynthesis' in window)){return;}
  try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.9;u.pitch=1.15;
    if(!voice){var vs=speechSynthesis.getVoices().filter(function(v){return /^en/.test(v.lang);});voice=vs.find(function(v){return /female|samantha|google us/i.test(v.name);})||vs[0]||null;}
    if(voice){u.voice=voice;}speechSynthesis.speak(u);}catch(e){}
}
var PRAISE=['Great job!','You did it!','Super!','Wonderful!','Yay, well done!','Amazing!','You are a star!'];
var progress={stars:0,stickers:[],level:0};
try{var sv=JSON.parse(localStorage.getItem('cmf_progress')||'null');if(sv){progress=sv;}}catch(e){}
function saveProg(){try{localStorage.setItem('cmf_progress',JSON.stringify(progress));}catch(e){}}
function randHero(){return HEROES[Math.floor(Math.random()*HEROES.length)];}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function drawStars(){var s='';for(var i=0;i<5;i++){s+=i<progress.stars%5?'★':'☆';}$('findStars').textContent=s;$('puzStars').textContent=s;}
function addStar(cb){
  progress.stars++;progress.level++;saveProg();drawStars();
  if(progress.stars%5===0){
    var locked=HEROES.filter(function(h){return progress.stickers.indexOf(h.id)<0;});
    var h=locked.length?locked[Math.floor(Math.random()*locked.length)]:randHero();
    if(progress.stickers.indexOf(h.id)<0){progress.stickers.push(h.id);saveProg();}
    setTimeout(function(){celebrate(h,cb);},700);
  }else{setTimeout(cb,1100);}
}
function confetti(){
  var cols=['#e2574c','#4a8fd9','#f5c842','#5cb85c','#f07fae','#9a62c9'];
  for(var i=0;i<40;i++){var c=document.createElement('span');c.className='confetti';c.style.left=Math.random()*100+'vw';c.style.background=cols[i%cols.length];c.style.animationDuration=(1.6+Math.random()*1.4)+'s';c.style.animationDelay=(Math.random()*.4)+'s';document.body.appendChild(c);(function(el){setTimeout(function(){el.remove();},3500);})(c);}
}
function celebrate(h,cb){
  $('celeImg').hidden=false;$('celeEmoji').hidden=true;$('celeImg').src='heroes/'+h.id+'.webp';$('celeTitle').textContent='5 stars!';
  $('celeText').textContent='You won a '+h.name+' sticker!';
  $('celebrate').hidden=false;confetti();fanfare();say('Hooray! You won a '+h.name+' sticker!');
  $('celeOk').onclick=function(){$('celebrate').hidden=true;pop();if(cb){cb();}};
}
/* menu */
$('menuBuddy').src='heroes/sparky.webp';
document.querySelector('[data-go="shapes"]').addEventListener('click',function(){var h=randHero();$('menuBuddy').src='heroes/'+h.id+'.webp';say("Let's play with shapes and colors!");});
$('goFind').onclick=function(){game=null;pop();musicStop();show('find');drawStars();newFind();};
$('goPuzzle').onclick=function(){game=null;pop();musicStop();show('puzzle');drawStars();newPuzzle();};
$('goStickers').onclick=function(){pop();show('stickers');buildStickers();};
function buildStickers(){
  var g=$('stickerGrid');g.innerHTML='';
  HEROES.forEach(function(h){var d=document.createElement('div');d.className='sticker';
    if(progress.stickers.indexOf(h.id)>=0){d.innerHTML='<img src="heroes/'+h.id+'.webp" alt="'+h.name+'">';d.onclick=function(){say('Hi! I am '+h.name+'!');};}else{d.textContent='?';}
    g.appendChild(d);});
  EXTRA.forEach(function(e){var d=document.createElement('div');d.className='sticker';if(progress.extra&&progress.extra.indexOf(e[1])>=0){d.innerHTML='<span class="ex">'+e[0]+'</span>';}else{d.textContent='?';}g.appendChild(d);});
  var left=5-progress.stars%5;
  $('stickerNote').textContent=progress.stickers.length>=HEROES.length?'You collected all the stickers! You are a superstar!':'Collect '+left+' more star'+(left===1?'':'s')+' to win the next sticker!';
}
/* find it */
var findTarget=null,findLock=false,findText='';
function newFind(cfg){
  findLock=false;var lv=progress.level,n=lv<4?3:(lv<10?4:6),type=lv<3?'color':(lv<6?'shape':'both');
  if(cfg){n=cfg.n;type=cfg.type;}
  var buddy=randHero();$('findBuddy').src='heroes/'+buddy.id+'.webp';$('findBuddy').classList.remove('happy');
  var items=[],used={};
  var tc=SCOL[Math.floor(Math.random()*SCOL.length)],ts=SNAMES[Math.floor(Math.random()*SNAMES.length)];
  findTarget={c:tc[0],s:ts};items.push({c:tc,s:ts});used[tc[0]+ts]=1;
  while(items.length<n){
    var c=SCOL[Math.floor(Math.random()*SCOL.length)],s=SNAMES[Math.floor(Math.random()*SNAMES.length)];
    if(type==='color'&&c[0]===tc[0]){continue;}
    if(type==='shape'&&s===ts){continue;}
    if(type==='both'&&c[0]===tc[0]&&s===ts){continue;}
    if(used[c[0]+s]){continue;}used[c[0]+s]=1;items.push({c:c,s:s});
  }
  shuffle(items);
  if(type==='color'){findText='Find something <b style="color:'+tc[1]+'">'+tc[0]+'</b>!';say('Find something '+tc[0]+'!');}
  else if(type==='shape'){findText='Find the <b>'+ts+'</b>!';say('Find the '+ts+'!');}
  else{findText='Find the <b style="color:'+tc[1]+'">'+tc[0]+' '+ts+'</b>!';say('Find the '+tc[0]+' '+ts+'!');}
  $('findAsk').innerHTML=findText;
  var b=$('findBoard');b.innerHTML='';b.className='board'+(n===6?' n6':'');
  items.forEach(function(it){
    var bt=document.createElement('button');bt.className='shape-btn';bt.innerHTML=svgShape(it.s,it.c[1]);
    bt.onclick=function(){
      if(findLock){return;}
      var ok=type==='color'?it.c[0]===findTarget.c:(type==='shape'?it.s===findTarget.s:(it.c[0]===findTarget.c&&it.s===findTarget.s));
      if(ok){findLock=true;bt.classList.add('right');happy();mood('findBuddy','happy');var pr=PRAISE[Math.floor(Math.random()*PRAISE.length)];$('findAsk').innerHTML=pr+' ⭐';say(pr);roundWin('find');}
      else{bt.classList.remove('wrong');void bt.offsetWidth;bt.classList.add('wrong');sad();mood('findBuddy','sad');setTimeout(function(){say('Oh no! Try again!');},900);}
    };
    b.appendChild(bt);
  });
}
$('sayAgain').onclick=function(){var t=$('findAsk').textContent;say(t);};
/* puzzle */
var placed=0,total=0;
function newPuzzle(cfg){
  placed=0;var buddy=randHero();$('puzBuddy').src='heroes/'+buddy.id+'.webp';$('puzBuddy').classList.remove('happy');
  total=progress.level<6?3:4;if(cfg){total=cfg.total;}
  var shapes=shuffle(SNAMES.slice()).slice(0,total),cols=shuffle(SCOL.slice()).slice(0,total);
  var holes=$('holes'),pieces=$('pieces');holes.innerHTML='';pieces.innerHTML='';
  holes.style.gridTemplateColumns=pieces.style.gridTemplateColumns='repeat('+total+',1fr)';
  shuffle(shapes.map(function(s,i){return i;})).forEach(function(i){
    var h=document.createElement('div');h.className='hole';h.dataset.s=shapes[i];h.innerHTML=svgShape(shapes[i],cols[i][1],true);holes.appendChild(h);
  });
  shuffle(shapes.map(function(s,i){return i;})).forEach(function(i){
    var p=document.createElement('div');p.className='piece';p.dataset.s=shapes[i];p.dataset.c=cols[i][0];p.innerHTML=svgShape(shapes[i],cols[i][1]);
    dragify(p);pieces.appendChild(p);
  });
  say('Drag each shape into its home!');
}
function dragify(p){
  var ghost=null,ox=0,oy=0;
  p.addEventListener('pointerdown',function(e){
    e.preventDefault();var r=p.getBoundingClientRect();ox=e.clientX-r.left;oy=e.clientY-r.top;
    ghost=p.cloneNode(true);ghost.classList.add('drag');ghost.style.width=r.width+'px';ghost.style.height=r.height+'px';
    ghost.style.left=r.left+'px';ghost.style.top=r.top+'px';document.body.appendChild(ghost);p.style.opacity=.3;
    p.setPointerCapture(e.pointerId);tone(500,0,.12,.07);
  });
  p.addEventListener('pointermove',function(e){if(!ghost){return;}ghost.style.left=(e.clientX-ox)+'px';ghost.style.top=(e.clientY-oy)+'px';});
  function end(e){
    if(!ghost){return;}
    var gx=e.clientX,gy=e.clientY,hit=null;
    document.querySelectorAll('.hole:not(.filled)').forEach(function(h){var r=h.getBoundingClientRect();if(gx>r.left-20&&gx<r.right+20&&gy>r.top-20&&gy<r.bottom+20){hit=h;}});
    ghost.remove();ghost=null;p.style.opacity=1;
    if(hit&&hit.dataset.s===p.dataset.s){
      hit.classList.add('filled');var real=hit.querySelector('.real');real.setAttribute('opacity','1');real.setAttribute('fill',p.querySelector('g').getAttribute('fill'));
      p.classList.add('done');placed++;happy();mood('puzBuddy','happy');say(p.dataset.c+' '+p.dataset.s+'!');
      if(placed===total){mood('puzBuddy','happy');setTimeout(function(){var pr=PRAISE[Math.floor(Math.random()*PRAISE.length)];say(pr);roundWin('puz');},900);}
    }else if(hit){sad();mood('puzBuddy','sad');setTimeout(function(){say('Oops! Try another home!');},900);}
  }
  p.addEventListener('pointerup',end);p.addEventListener('pointercancel',end);
}

/* ---------- adventure: levels ---------- */
var WORLDS=[{n:'Flower Meadow',c:'#dff2d8',e:'🌼'},{n:'Rainbow Sky',c:'#e3ecfb',e:'🌈'},{n:'Starry Space',c:'#e4dcf5',e:'🚀'}];
function F(type,n){return{k:'find',type:type,n:n};}
function P(t){return{k:'puz',total:t};}
var LEVELS=[
 [F('color',3),F('color',3),F('color',3),F('color',3),F('color',3)],
 [F('color',4),F('color',4),P(3),F('color',4),F('color',4)],
 [F('shape',3),F('shape',3),P(3),F('shape',3),F('shape',3)],
 [F('color',4),F('shape',4),P(3),F('shape',4),F('color',4)],
 [F('shape',4),F('shape',4),P(4),F('shape',4),F('shape',4)],
 [P(3),F('both',4),P(4),F('both',4),P(4)],
 [F('both',4),F('both',4),P(4),F('both',4),F('both',4)],
 [F('shape',6),F('color',6),P(4),F('shape',6),F('both',4)],
 [P(4),F('both',6),P(4),F('both',6),P(4)],
 [F('both',6),F('both',6),P(4),F('both',6),F('both',6)],
 [F('both',6),P(4),F('both',6),P(4),F('both',6)],
 [F('both',6),P(4),F('both',6),P(4),F('both',6)]
];
var EXTRA=[['👑','Crown'],['🌈','Rainbow'],['🏆','Trophy'],['💖','Heart'],['🦄','Unicorn horn']];
var game=null;
if(!progress.unlocked){progress.unlocked=1;}
if(!progress.done){progress.done=[];}
function buildMap(){
  var m=$('mapPath');m.innerHTML='';
  for(var w=0;w<3;w++){
    var band=document.createElement('div');band.className='world';band.style.background=WORLDS[w].c;
    band.innerHTML='<div class="world-name">'+WORLDS[w].e+' '+WORLDS[w].n+'</div>';
    var row=document.createElement('div');row.className='nodes';
    for(var i=0;i<4;i++){(function(L){
      var b=document.createElement('button');b.className='node';
      var done=progress.done.indexOf(L)>=0,open=L<=progress.unlocked;
      if(done){b.classList.add('done');}
      if(!open){b.classList.add('locked');b.innerHTML='🔒';}
      else{b.innerHTML='<span>'+L+'</span>'+(done?'<i>★</i>':'');}
      if(L===progress.unlocked&&progress.unlocked<=12){b.classList.add('next');var h=document.createElement('img');h.src='heroes/'+HEROES[(L-1)%HEROES.length].id+'.webp';h.className='node-hero';b.appendChild(h);}
      b.onclick=function(){if(!open){tone(220,0,.2,.06);say('Finish level '+(L-1)+' first!');return;}pop();startLevel(L);};
      row.appendChild(b);
    })(w*4+i+1);}
    band.appendChild(row);m.appendChild(band);
  }
  var cnt=progress.done.length;$('mapNote').textContent=cnt>=12?'You finished all 12 levels! You are a Color Magic Champion!':'Level '+progress.unlocked+' is waiting for you!';
  $('champBtn').hidden=cnt<12;
}
function startLevel(L){
  game={level:L,round:0};musicStop();
  say('Level '+L+'! Let us go!');nextRound();
}
function levelDots(){
  var s='Level '+game.level+'  ';for(var i=0;i<5;i++){s+=i<game.round?'●':'○';}
  $('findStars').textContent=s;$('puzStars').textContent=s;
}
function nextRound(){
  var r=LEVELS[game.level-1][game.round];levelDots();
  if(r.k==='find'){show('find');newFind(r);}else{show('puzzle');newPuzzle(r);}
}
function roundWin(kind){
  if(!game){addStar(kind==='find'?newFind:newPuzzle);return;}
  game.round++;levelDots();
  if(game.round<5){setTimeout(nextRound,1200);return;}
  setTimeout(levelComplete,900);
}
function levelComplete(){
  var L=game.level;
  if(progress.done.indexOf(L)<0){progress.done.push(L);}
  if(progress.unlocked<=L){progress.unlocked=L+1;}
  var prize;
  var lockedH=HEROES.filter(function(h){return progress.stickers.indexOf(h.id)<0;});
  if(lockedH.length){prize={img:'heroes/'+lockedH[0].id+'.webp',name:lockedH[0].name};progress.stickers.push(lockedH[0].id);}
  else{if(!progress.extra){progress.extra=[];}var ex=EXTRA.filter(function(e){return progress.extra.indexOf(e[1])<0;})[0];if(ex){progress.extra.push(ex[1]);prize={emoji:ex[0],name:ex[1]};}}
  saveProg();
  var box=$('celebrate');$('celeTitle').textContent='Level '+L+' complete!';
  if(prize&&prize.img){$('celeImg').hidden=false;$('celeEmoji').hidden=true;$('celeImg').src=prize.img;$('celeText').textContent='You won a '+prize.name+' sticker!';}
  else if(prize){$('celeImg').hidden=true;$('celeEmoji').hidden=false;$('celeEmoji').textContent=prize.emoji;$('celeText').textContent='You won a golden '+prize.name+' sticker!';}
  else{$('celeImg').hidden=false;$('celeEmoji').hidden=true;$('celeImg').src='heroes/'+randHero().id+'.webp';$('celeText').textContent='Great playing!';}
  box.hidden=false;confetti();fanfare();say('Hooray! Level '+L+' complete!');
  $('celeOk').onclick=function(){box.hidden=true;pop();
    if(L===12){game=null;showEnding();}else{game=null;show('map');buildMap();musicStart();}};
}
function showEnding(){
  show('ending');musicStop();setTimeout(function(){musicStart(true,false);},1300);confetti();setTimeout(confetti,1500);
  var g=$('endHeroes');g.innerHTML='';HEROES.forEach(function(h){var im=new Image();im.src='heroes/'+h.id+'.webp';g.appendChild(im);});
  say('Congratulations! You are a Color Magic Champion!');
}
$('goMap').onclick=function(){pop();show('map');buildMap();musicStart();};
$('champBtn').onclick=function(){pop();showEnding();};
$('endHome').onclick=function(){pop();show('home');musicStart(true,true);};
$('endAgain').onclick=function(){pop();progress.done=[];progress.unlocked=1;saveProg();show('map');buildMap();musicStart(true,true);};
$('endSave').onclick=function(){
  var o=document.createElement('canvas');o.width=800;o.height=600;var x=o.getContext('2d');
  var gr=x.createLinearGradient(0,0,800,600);gr.addColorStop(0,'#fdeef4');gr.addColorStop(1,'#e8f4ef');x.fillStyle=gr;x.fillRect(0,0,800,600);
  x.strokeStyle='#e0a84e';x.lineWidth=10;x.strokeRect(20,20,760,560);x.lineWidth=2;x.strokeRect(36,36,728,528);
  x.fillStyle='#7a2c56';x.textAlign='center';x.font='italic 28px Georgia';x.fillText('Certificate of Color Magic',400,100);
  x.font='54px Georgia';x.fillStyle='#2f4a63';x.fillText('Color Magic Champion',400,170);
  x.font='22px Georgia';x.fillStyle='#6b5566';x.fillText('for finishing all 12 levels of shapes and colors',400,215);
  var ims=$('endHeroes').querySelectorAll('img'),xx=70;
  for(var i=0;i<ims.length;i++){var im=ims[i],h=150,w=h*im.naturalWidth/im.naturalHeight;if(w>100){w=100;h=w*im.naturalHeight/im.naturalWidth;}x.drawImage(im,xx+(100-w)/2,260+(150-h),w,h);xx+=95;}
  x.font='italic 22px Georgia';x.fillStyle='#7a2c56';x.fillText('Signed by Wilhelmina and friends ★',400,500);
  savePic(o,'color-magic-champion');
};

/* ---------- music: "Little Music Box" (used with the composer's permission) ---------- */
var bgm=null,bgmGain=null,musicOn=false,fadeT=null,MUSIC_VOL=.5;
function bgmInit(){
  if(bgm){return true;}
  try{
    bgm=new Audio('theme.mp3');bgm.preload='auto';bgm.loop=true;
    ac=ac||new (window.AudioContext||window.webkitAudioContext)();
    var src=ac.createMediaElementSource(bgm);bgmGain=ac.createGain();bgmGain.gain.value=0;src.connect(bgmGain);bgmGain.connect(ac.destination);
    return true;
  }catch(e){return !!bgm;}
}
function ramp(to,sec,done){
  if(bgmGain){var t=ac.currentTime;bgmGain.gain.cancelScheduledValues(t);bgmGain.gain.setValueAtTime(bgmGain.gain.value,t);bgmGain.gain.linearRampToValueAtTime(to,t+sec);}
  else if(bgm){bgm.volume=Math.max(0,Math.min(1,to));}
  clearTimeout(fadeT);if(done){fadeT=setTimeout(done,sec*1000+50);}
}
function musicStart(fromStart,loop){
  if(!music){return;}
  if(!bgmInit()){return;}
  try{if(ac.state==='suspended'){ac.resume();}}catch(e){}
  clearTimeout(fadeT);
  bgm.loop=loop!==false;
  if(fromStart){try{bgm.currentTime=0;}catch(e){}}
  if(musicOn&&!fromStart){ramp(MUSIC_VOL,.8);return;}
  musicOn=true;
  var p=bgm.play();if(p&&p.catch){p.catch(function(){musicOn=false;});}
  ramp(MUSIC_VOL,1.5);
}
function musicStop(){
  if(!bgm||!musicOn){return;}
  musicOn=false;ramp(0,1.2,function(){if(!musicOn){bgm.pause();}});
}
document.addEventListener('pointerdown',function first(){var act=document.querySelector('.screen.active');if(act&&(act.id==='home'||act.id==='map'||act.id==='ending')){musicStart();}document.removeEventListener('pointerdown',first);},{once:true});
document.addEventListener('visibilitychange',function(){if(document.hidden){musicStop();}else{var act=document.querySelector('.screen.active');if(act&&(act.id==='home'||act.id==='map'||act.id==='shapes')){musicStart();}}});
drawStars();

$('resetBtn').onclick=function(){if(confirmReset){progress={stars:0,stickers:[],level:0,unlocked:1,done:[],extra:[]};saveProg();drawStars();$('resetBtn').textContent='Progress cleared ✓';confirmReset=false;return;}confirmReset=true;$('resetBtn').textContent='Tap again to clear all stars and stickers';setTimeout(function(){confirmReset=false;$('resetBtn').textContent='Reset game progress';},4000);};
var confirmReset=false;
window.CMF_debug={voice:function(){return [VIDX?Object.keys(VIDX).length:-1,VBUF?VBUF.duration:-1,vsrc?1:0];},music:function(){return bgm?[bgm.paused,Math.round(bgm.currentTime*10)/10,bgmGain?Math.round(bgmGain.gain.value*100)/100:-1,musicOn,bgm.loop]:'none';},ending:function(){showEnding();}};
/* ---------- offline ---------- */
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});}
})();
