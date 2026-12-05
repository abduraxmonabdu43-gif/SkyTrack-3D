const IC={mtn:'<svg viewBox="0 0 24 24"><path d="m3 20 6-11 4 6 2-3 6 8z"/></svg>',tag:'<svg viewBox="0 0 24 24"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/></svg>',list:'<svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',plane:'<svg viewBox="0 0 24 24"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
plus:'<svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg>',minus:'<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
pause:'<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
play:'<svg viewBox="0 0 24 24"><polygon points="6 3 20 12 6 21"/></svg>',
max:'<svg viewBox="0 0 24 24"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>',
map:'<svg viewBox="0 0 24 24"><path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4zM8 2v16M16 6v16"/></svg>',
globe:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z"/></svg>'};
IC.term='<svg viewBox="0 0 24 24"><path d="m4 17 6-6-6-6M12 19h8"/></svg>';IC.net='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19 5a10 10 0 0 1 0 14M5 19A10 10 0 0 1 5 5"/></svg>';IC.pin='<svg viewBox="0 0 24 24"><path d="M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>';IC.fl='<svg viewBox="0 0 24 24"><path d="M3 12h4l3-8 4 16 3-8h4"/></svg>';
IC.earth='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M5 8c3-1 4 1 6 0s2 3 0 4-3 3-2 6M14 4.5c1 2 3 2 5 3M15 14c2-1 4 0 5 2"/></svg>';IC.cube='<svg viewBox="0 0 24 24"><path d="M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/></svg>';
const $=s=>document.querySelector(s);
const ic=()=>document.querySelectorAll('[data-ic]').forEach(e=>e.innerHTML=IC[e.dataset.ic]);ic();

// ---------- data ----------
const C=[["NYC","New York","JFK",40.64,-73.78],["LON","London","LHR",51.47,-.45],["DXB","Dubai","DXB",25.25,55.36],["TYO","Tokyo","HND",35.55,139.78],["SIN","Singapore","SIN",1.36,103.99],["IST","Istanbul","IST",41.26,28.74],["PAR","Paris","CDG",49.01,2.55],["TAS","Tashkent","TAS",41.26,69.28],["SEL","Seoul","ICN",37.46,126.44],["SYD","Sydney","SYD",-33.95,151.18],["FRA","Frankfurt","FRA",50.03,8.57],["LAX","Los Angeles","LAX",33.94,-118.41],["DEL","Delhi","DEL",28.56,77.1],["SAO","Sao Paulo","GRU",-23.43,-46.47],["JNB","Johannesburg","JNB",-26.14,28.25],["CAI","Cairo","CAI",30.12,31.41]];
const AL=[["SkyTrack Air","STK"],["Orion Airways","ORN"],["Aurora Jet","AUR"],["Nimbus Global","NMB"],["Meridian Air","MRD"],["Zenith Lines","ZNT"],["Emirates","EK"],["Qatar Airways","QR"],["Lufthansa","LH"],["Turkish Airlines","TK"],["Singapore Airlines","SQ"],["Uzbekistan Airways","HY"]];
const MD=["Boeing 777-300ER","Airbus A350-900","Boeing 787-9","Airbus A380-800","Airbus A330-300","Boeing 747-8"];
const LAND=[
[-168,66,-162,70,-140,70,-125,70,-95,72,-82,68,-80,62,-93,58,-85,55,-78,52,-78,60,-68,60,-62,57,-56,52,-66,45,-70,42,-76,36,-81,31,-80,26,-82,28,-85,30,-90,29,-97,27,-97,21,-90,21,-87,21,-88,16,-83,15,-83,10,-78,8,-80,8,-86,12,-92,15,-105,20,-110,24,-113,31,-115,30,-110,23,-117,32,-124,40,-124,48,-130,54,-140,60,-152,59,-165,55,-158,58,-166,62],
[-78,8,-72,12,-62,10,-52,5,-50,0,-35,-5,-39,-14,-41,-22,-48,-26,-58,-38,-65,-41,-68,-52,-72,-54,-75,-48,-73,-37,-71,-18,-76,-14,-81,-5,-80,0,-77,4],
[-17,21,-13,28,-6,35,10,37,20,32,32,31,35,28,43,12,51,12,41,-2,40,-15,35,-24,32,-29,20,-35,15,-27,12,-12,9,0,9,4,0,5,-8,4,-15,10,-17,15],
[-9,37,-9,43,-2,44,-5,48,2,51,8,54,10,58,5,62,15,69,30,71,60,69,80,73,105,78,140,72,170,70,180,66,170,60,155,59,140,55,135,45,128,40,122,38,121,31,122,30,118,22,108,21,106,10,105,9,100,13,100,3,104,1,98,8,92,22,88,22,80,13,77,8,72,20,67,25,57,25,56,18,52,13,43,16,35,28,34,31,36,36,28,36,26,40,24,38,20,40,16,38,12,44,8,41,2,43,-1,37],
[114,-22,122,-18,130,-12,137,-12,142,-11,146,-19,153,-26,150,-37,141,-38,135,-34,129,-32,115,-34],
[-55,60,-45,60,-20,70,-20,82,-60,82,-70,76,-55,66],[-5,50,1,51,0,55,-3,58,-6,56,-4,53],[130,31,135,34,140,36,142,40,141,45,139,40,132,35],[-180,-70,180,-70,180,-90,-180,-90]];

LAND.pop();LAND.push([49,-12,50,-16,48,-22,45,-25,43,-22,44,-17,47,-14],[173,-35,176,-38,178,-38,175,-41,174,-39],[172,-41,174,-41,171,-45,167,-46,168,-44],[95,5,98,4,103,-1,106,-6,103,-5,99,-1,96,3],[109,2,111,1,116,7,119,5,118,1,116,-4,111,-3,109,-1],[105,-6,108,-6.5,114,-7.5,114,-8.5,108,-8,105,-7],[131,-1,138,-2,145,-5,150,-10,143,-9,138,-8,134,-4],[120,18,122,18,124,13,126,8,125,6,122,8,120,14],[-24,64,-19,66,-14,65,-16,63.5,-21,63.5],[-10,52,-6,52,-6,55,-9,54],[-85,22,-80,23,-74,20,-77,20,-82,22],[-80,70,-70,72,-62,67,-65,62,-72,64,-78,65],[52,71,58,76,68,77,60,73],
[-180,-78,-160,-78,-150,-77,-135,-74.5,-120,-74,-105,-74.5,-100,-72,-90,-72.5,-80,-73.5,-72,-71,-68,-68,-62,-64.5,-57,-63.3,-60,-65,-63,-68,-60,-70,-62,-72,-60,-74,-70,-76,-75,-78,-60,-80.5,-45,-79,-35,-77.5,-30,-75,-20,-72,-8,-71,0,-70,15,-70,25,-69.5,35,-69,45,-67.5,55,-66.5,65,-67.5,70,-69,72,-69.5,80,-67.5,95,-66,110,-66.5,120,-67,135,-66,145,-67.5,155,-69,160,-71,165,-76,170,-78,180,-78,180,-90,-180,-90]);
// ---------- earth texture ----------
const W=4096,H=2048,mc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},cv=mc(W,H),nc=mc(W,H),sc=mc(1024,512),cc=mc(2048,1024);
const PX=l=>(l+180)/360*W,PY=l=>(90-l)/180*H;
function lp(x,p,sm){const n=p.length/2,P=i=>[PX(p[(i%n)*2]),PY(p[(i%n)*2+1])];
 if(!sm){P(0);x.moveTo(...P(0));for(let i=1;i<n;i++)x.lineTo(...P(i));x.closePath();return}
 const a=P(0),b=P(1);x.moveTo((a[0]+b[0])/2,(a[1]+b[1])/2);for(let i=1;i<=n;i++){const c=P(i),d=P(i+1);x.quadraticCurveTo(c[0],c[1],(c[0]+d[0])/2,(c[1]+d[1])/2)}x.closePath()}
(function(){const x=cv.getContext('2d'),R=Math.random;let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a3466');g.addColorStop(.5,'#0c5594');g.addColorStop(1,'#0a3466');x.fillStyle=g;x.fillRect(0,0,W,H);
 for(let i=0;i<1400;i++){const px=R()*W,py=R()*H,r=30+R()*120,q=x.createRadialGradient(px,py,0,px,py,r),c=R()<.5?'30,140,200':'4,26,64';q.addColorStop(0,'rgba('+c+',.13)');q.addColorStop(1,'rgba('+c+',0)');x.fillStyle=q;x.fillRect(px-r,py-r,2*r,2*r)}
 const LP=new Path2D(),AP=new Path2D();LAND.forEach((p,i)=>lp(LP,p,i<LAND.length-1));lp(AP,LAND[LAND.length-1],0);
 g=x.createLinearGradient(0,0,0,H*.07);g.addColorStop(0,'rgba(235,246,255,.6)');g.addColorStop(1,'rgba(235,246,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H*.07);
 g=x.createLinearGradient(0,H*.82,0,H);g.addColorStop(0,'rgba(225,242,255,0)');g.addColorStop(1,'rgba(225,242,255,.55)');x.fillStyle=g;x.fillRect(0,H*.82,W,H*.18);
 x.strokeStyle='rgba(225,242,255,.4)';x.lineWidth=50;x.stroke(AP);
 x.lineJoin='round';x.strokeStyle='rgba(60,200,220,.26)';x.lineWidth=36;x.stroke(LP);x.strokeStyle='rgba(100,235,230,.3)';x.lineWidth=14;x.stroke(LP);
 g=x.createLinearGradient(0,0,0,H);[[0,'#f4f8fb'],[.12,'#cdd7d2'],[.2,'#5f8a52'],[.3,'#6b8a4c'],[.37,'#b9a068'],[.46,'#3f8a3c'],[.54,'#3d8a45'],[.62,'#b9a068'],[.7,'#4f8045'],[.8,'#6b8a55'],[.9,'#cdd7d2'],[1,'#fff']].forEach(a=>g.addColorStop(a[0],a[1]));x.fillStyle=g;x.fill(LP);
 x.save();x.clip(LP);for(let i=0;i<5500;i++){const t=R();x.fillStyle=t<.4?'rgba(25,55,22,.11)':t<.7?'rgba(165,135,85,.1)':'rgba(255,255,255,.06)';x.beginPath();x.arc(R()*W,R()*H,8+R()*50,0,7);x.fill()}x.restore();
 x.save();x.clip(AP);g=x.createLinearGradient(0,PY(-64),0,H);g.addColorStop(0,'#cfe6f4');g.addColorStop(.5,'#eef7fc');g.addColorStop(1,'#fff');x.fillStyle=g;x.fillRect(0,0,W,H);
 for(let i=0;i<2600;i++){const px=R()*W,py=H*(.86+R()*.14),l=40+R()*170;x.strokeStyle='rgba('+(R()<.5?'150,195,225,':'255,255,255,')+(.12+R()*.2)+')';x.lineWidth=1+R()*2.5;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+(R()-.5)*60,py-l/2,px+(R()-.5)*140,py-l);x.stroke()}
 for(let i=0;i<500;i++){x.fillStyle='rgba(120,175,215,'+(.05+R()*.08)+')';x.beginPath();x.arc(R()*W,H*(.82+R()*.18),10+R()*40,0,7);x.fill()}
 x.strokeStyle='rgba(180,240,255,.75)';x.lineWidth=22;x.stroke(AP);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=6;x.stroke(AP);x.restore();
 const GP=new Path2D();lp(GP,LAND[5],1);x.save();x.clip(GP);g=x.createRadialGradient(PX(-42),PY(73),10,PX(-42),PY(73),300);g.addColorStop(0,'#fff');g.addColorStop(1,'#d5e8f3');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore();
 [[28,42,29,45,34,46,38,47,41,43,35,42],[47,45,53,47,54,41,53,37,49,37,48,40]].forEach(p=>{const q=new Path2D();lp(q,p,1);x.fillStyle='#0c4d88';x.fill(q);x.strokeStyle='rgba(200,255,245,.4)';x.lineWidth=2;x.stroke(q)});
 x.shadowColor='#7cf5ff';x.shadowBlur=6;x.strokeStyle='rgba(200,255,245,.5)';x.lineWidth=2;x.stroke(LP);x.shadowBlur=0;
 x.strokeStyle='rgba(140,210,255,.07)';x.lineWidth=1;for(let l=-180;l<=180;l+=15){x.beginPath();x.moveTo(PX(l),0);x.lineTo(PX(l),H);x.stroke()}for(let l=-90;l<=90;l+=15){x.beginPath();x.moveTo(0,PY(l));x.lineTo(W,PY(l));x.stroke()}
 C.forEach(c=>{x.fillStyle='#ffd34d';x.shadowColor='#ffd34d';x.shadowBlur=14;x.beginPath();x.arc(PX(c[4]),PY(c[3]),5,0,7);x.fill()});
 const n=nc.getContext('2d');n.fillStyle='#000';n.fillRect(0,0,W,H);
 for(let i=0;i<9000;i++){const px=R()*W,py=H*(.15+R()*.58);if(x.isPointInPath(LP,px,py)){n.fillStyle='rgba(255,200,110,'+(.25+R()*.4)+')';n.fillRect(px,py,2,2)}}
 C.forEach(c=>{for(let i=0;i<140;i++){n.fillStyle='rgba(255,215,130,'+(.3+R()*.6)+')';n.fillRect(PX(c[4])+(R()+R()-1)*50,PY(c[3])+(R()+R()-1)*30,2.5,2.5)}});
 const s2=sc.getContext('2d');s2.fillStyle='#fff';s2.fillRect(0,0,1024,512);s2.setTransform(.25,0,0,.25,0,0);s2.fillStyle='#000';s2.fill(LP);
 const k=cc.getContext('2d');for(let i=0;i<1100;i++){const px=R()*2048,py=R()*1024,r=15+R()*80,q=k.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,'rgba(255,255,255,'+(.07+R()*.12)+')');q.addColorStop(1,'rgba(255,255,255,0)');k.fillStyle=q;k.save();k.translate(px,py);k.scale(1+R()*1.8,1);k.translate(-px,-py);k.fillRect(px-r,py-r,2*r,2*r);k.restore()}})();


const cvR=mc(W,H),ncR=mc(W,H);cvR.getContext('2d').drawImage(cv,0,0);ncR.getContext('2d').drawImage(nc,0,0);
(function(){const x=cv.getContext('2d'),R=Math.random;x.setTransform(1,0,0,1,0,0);x.shadowBlur=0;x.fillStyle='#010503';x.fillRect(0,0,W,H);
 const LP=new Path2D();LAND.forEach((p,i)=>lp(LP,p,i<LAND.length-1));
 x.strokeStyle='rgba(57,255,136,.10)';x.lineWidth=1.2;for(let l=-180;l<=180;l+=10){x.beginPath();x.moveTo(PX(l),0);x.lineTo(PX(l),H);x.stroke()}for(let l=-90;l<=90;l+=10){x.beginPath();x.moveTo(0,PY(l));x.lineTo(W,PY(l));x.stroke()}
 x.fillStyle='rgba(57,255,136,.28)';x.fill(LP);
 x.save();x.clip(LP);for(let gx=0;gx<W;gx+=14)for(let gy=0;gy<H;gy+=14){if(R()<.55){x.fillStyle='rgba(57,255,136,'+(.18+R()*.5)+')';x.fillRect(gx,gy,2.2,2.2)}}x.restore();
 x.lineJoin='round';x.shadowColor='#39ff88';x.shadowBlur=18;x.strokeStyle='rgba(90,255,160,.55)';x.lineWidth=9;x.stroke(LP);x.shadowBlur=6;x.strokeStyle='#b8ffd4';x.lineWidth=3;x.stroke(LP);x.shadowBlur=0;
 C.forEach(c=>{x.fillStyle='#eafff2';x.shadowColor='#39ff88';x.shadowBlur=20;x.beginPath();x.arc(PX(c[4]),PY(c[3]),6,0,7);x.fill()});x.shadowBlur=0;
 const n=nc.getContext('2d');n.fillStyle='#000';n.fillRect(0,0,W,H);n.fillStyle='rgba(30,255,120,.07)';n.fill(LP);
 for(let i=0;i<7000;i++){const px=R()*W,py=H*(.15+R()*.58);if(x.isPointInPath(LP,px,py)){n.fillStyle='rgba(80,255,150,'+(.25+R()*.5)+')';n.fillRect(px,py,2,2)}}
 C.forEach(c=>{for(let i=0;i<140;i++){n.fillStyle='rgba(160,255,200,'+(.3+R()*.6)+')';n.fillRect(PX(c[4])+(R()+R()-1)*50,PY(c[3])+(R()+R()-1)*30,2.5,2.5)}});})();
// ---------- three ----------
const stage=$('#stage'),R=new THREE.WebGLRenderer({antialias:true,alpha:false});R.setPixelRatio(Math.min(devicePixelRatio,2));R.setClearColor(0x03060d);stage.appendChild(R.domElement);
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,300);cam.position.z=3.4;let dist=3.4,tdist=3.4;
S.add(new THREE.AmbientLight(0x9dffc8,.55));const dl=new THREE.DirectionalLight(0xffffff,.9);dl.position.set(5,2,4);dl.userData.k=1;S.add(dl);
const mk=c=>{const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t},tex=mk(cv),nt=mk(nc),st=mk(sc),ct=mk(cc);
const G=new THREE.Group();S.add(G);
const globe=new THREE.Mesh(new THREE.SphereGeometry(1,128,96),new THREE.MeshPhongMaterial({map:tex,specularMap:st,specular:0x1aff80,shininess:30,emissiveMap:nt,emissive:0xffffff,emissiveIntensity:1}));G.add(globe);
const cl=new THREE.Mesh(new THREE.SphereGeometry(1.012,96,64),new THREE.MeshPhongMaterial({map:ct,color:0x39ff88,transparent:true,depthWrite:false,opacity:.12}));G.add(cl);
const atm1=new THREE.Mesh(new THREE.SphereGeometry(1.03,64,48),new THREE.ShaderMaterial({vertexShader:'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',uniforms:{gk:{value:1}},fragmentShader:'uniform float gk;varying vec3 n;void main(){float i=pow(1.-abs(dot(n,vec3(0.,0.,1.))),3.);gl_FragColor=vec4(.1,1.,.5,1.)*i*.9*gk;}',blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));S.add(atm1);
const atm2=new THREE.Mesh(new THREE.SphereGeometry(1.17,64,48),new THREE.ShaderMaterial({vertexShader:'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',uniforms:{gk:{value:1}},fragmentShader:'uniform float gk;varying vec3 n;void main(){float i=pow(max(0.,.72-dot(n,vec3(0.,0.,1.))),3.);gl_FragColor=vec4(.05,1.,.4,1.)*i*1.3*gk;}',side:THREE.BackSide,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));S.add(atm2);
{const p=[];for(let i=0;i<1800;i++){const v=new THREE.Vector3().randomDirection?0:0;const a=Math.random()*6.283,b=Math.acos(2*Math.random()-1),r=60+Math.random()*60;p.push(r*Math.sin(b)*Math.cos(a),r*Math.cos(b),r*Math.sin(b)*Math.sin(a))}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));S.add(new THREE.Points(g,new THREE.PointsMaterial({size:.35,color:0x7dffb0,sizeAttenuation:true})))}

// ---------- realistic Earth mode ----------
const texR=mk(cvR),ntR=mk(ncR);texR.encoding=THREE.sRGBEncoding;
const earthM=new THREE.MeshPhongMaterial({map:texR,specularMap:st,specular:0x7fb6ff,shininess:38,emissiveMap:ntR,emissive:0xffffff,emissiveIntensity:.8,transparent:true,opacity:0,depthWrite:false});
const earth=new THREE.Mesh(new THREE.SphereGeometry(1.0006,128,96),earthM);earth.visible=false;earth.renderOrder=1;G.add(earth);
const atmE=new THREE.Mesh(new THREE.SphereGeometry(1.045,64,48),new THREE.ShaderMaterial({uniforms:{ek:{value:0}},vertexShader:'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float ek;varying vec3 n;void main(){float i=pow(1.-abs(dot(n,vec3(0.,0.,1.))),3.2);gl_FragColor=vec4(.25,.55,1.,1.)*i*1.25*ek;}',blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));atmE.visible=false;S.add(atmE);
const atmE2=new THREE.Mesh(new THREE.SphereGeometry(1.2,64,48),new THREE.ShaderMaterial({uniforms:{ek:{value:0}},vertexShader:'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float ek;varying vec3 n;void main(){float i=pow(max(0.,.72-dot(n,vec3(0.,0.,1.))),3.);gl_FragColor=vec4(.2,.5,1.,1.)*i*1.4*ek;}',side:THREE.BackSide,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));atmE2.visible=false;S.add(atmE2);
let earthOn=false,ek=0;const aL0=new THREE.Color(0x9dffc8),aL1=new THREE.Color(0xb8c8e8),bg0=new THREE.Color(0x03060d),bg1=new THREE.Color(0x00010a),c0=new THREE.Color(0x39ff88),c1=new THREE.Color(0xffffff);
function earthStep(dt){const t=earthOn?1:0;if(Math.abs(ek-t)<.001&&(ek===t))return;ek+=(t-ek)*Math.min(1,dt*3.2);if(Math.abs(ek-t)<.002)ek=t;
 const e=ek*ek*(3-2*ek);earthM.opacity=e;earth.visible=e>0.002;atmE.visible=atmE2.visible=e>0.002;atmE.material.uniforms.ek.value=atmE2.material.uniforms.ek.value=e;
 atm1.material.uniforms.gk.value=atm2.material.uniforms.gk.value=1-e;globe.material.emissiveIntensity=1-e;
 cl.material.color.lerpColors(c0,c1,e);cl.material.opacity=.12+.5*e;S.children.find(o=>o.isAmbientLight).color.lerpColors(aL0,aL1,e);S.children.find(o=>o.isAmbientLight).intensity=.55-.3*e;
 R.setClearColor(new THREE.Color().lerpColors(bg0,bg1,e));earthM.depthWrite=e>.98;document.body.classList.toggle('eOn',ek>.5)}
// Start with the Earth globe visible instead of leaving the viewer in its dark base state.
earthOn=true;ek=0;earthStep(1);$('#be').classList.add('on');
const V=(lat,lon)=>{const a=(lon+180)*Math.PI/180,b=lat*Math.PI/180;return new THREE.Vector3(-Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b))};
const LL=u=>[Math.asin(Math.max(-1,Math.min(1,u.y)))*180/Math.PI,((Math.atan2(u.z,-u.x)*180/Math.PI-180+540)%360)-180];
C.forEach(c=>c.v=V(c[3],c[4]));

// plane shape
const PS=[[0,1],[.1,.35],[.9,-.05],[.9,-.2],[.1,0],[.08,-.65],[.38,-.85],[.38,-.95],[0,-.88],[-.38,-.95],[-.38,-.85],[-.08,-.65],[-.1,0],[-.9,-.2],[-.9,-.05],[-.1,.35]];
const rad=col=>{const c=mc(64,64),g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,col+'1)');r.addColorStop(.4,col+'.35)');r.addColorStop(1,col+'0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)};
const gT=rad('rgba(255,255,255,'),shT=rad('rgba(0,0,0,');
const mkG=c=>new THREE.SpriteMaterial({map:gT,color:c,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:.7}),gN=mkG(0x39ff88),gS=mkG(0x22d3ee);
const mN=new THREE.MeshPhongMaterial({vertexColors:true,emissive:0x0a3d26,shininess:60,side:THREE.DoubleSide}),mS=new THREE.MeshPhongMaterial({vertexColors:true,emissive:0x0e6f86,shininess:60,side:THREE.DoubleSide});
const pg=(()=>{const P=[],add=g=>P.push(g.toNonIndexed());
 add(new THREE.CylinderGeometry(.075,.075,1.5,12));
 const nose=new THREE.ConeGeometry(.075,.4,12);nose.translate(0,.95,0);add(nose);
 const tail=new THREE.ConeGeometry(.075,.5,12);tail.rotateX(Math.PI);tail.translate(0,-.95,0);add(tail);
 for(const q of[1,-1]){const w=new THREE.BoxGeometry(.95,.24,.035);w.translate(q*.55,0,0);w.rotateZ(-q*.5);w.translate(0,.12,-.02);add(w);
  const h=new THREE.BoxGeometry(.4,.14,.03);h.translate(q*.26,0,0);h.rotateZ(-q*.4);h.translate(0,-.8,0);add(h);
  const e=new THREE.CylinderGeometry(.05,.05,.3,8);e.translate(q*.42,.18,-.09);add(e)}
 const fin=new THREE.BoxGeometry(.03,.3,.36);fin.translate(0,-.8,.2);add(fin);
 let n=0;P.forEach(g=>n+=g.attributes.position.count);const pos=new Float32Array(n*3),nor=new Float32Array(n*3);let o=0;
 P.forEach(g=>{pos.set(g.attributes.position.array,o);nor.set(g.attributes.normal.array,o);o+=g.attributes.position.count*3});
 const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.BufferAttribute(pos,3));m.setAttribute('normal',new THREE.BufferAttribute(nor,3));return m})();

const _v=new THREE.Vector3(),_cd=new THREE.Vector3(),_bm=new THREE.Matrix4();let showL=true;
const CL=C.map(c=>{const cn=mc(512,128),k=cn.getContext('2d');k.font='600 46px -apple-system,"SF Pro Display",Inter,system-ui,sans-serif';k.textBaseline='middle';k.lineJoin='round';k.lineWidth=9;k.strokeStyle='rgba(3,12,30,.9)';k.strokeText(c[1],14,66);k.fillStyle='#fff';k.fillText(c[1],14,66);
 const t=new THREE.CanvasTexture(cn);t.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(.32,.08),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.position.set(.17,0,.012);m.renderOrder=6;
 const g=new THREE.Group(),u=c.v,n=new THREE.Vector3(0,1,0).addScaledVector(u,-u.y).normalize(),e=new THREE.Vector3().crossVectors(n,u);_bm.makeBasis(e,n,u);g.quaternion.setFromRotationMatrix(_bm);g.position.copy(u).multiplyScalar(1.004);g.add(m);G.add(g);return{g,m,v:u}});
function cityLabels(){const s=Math.max(.35,Math.min(1.4,(dist-1)/2.4));CL.forEach(c=>{c.g.scale.setScalar(s);_v.copy(c.v).applyQuaternion(G.quaternion);const d=_v.dot(_cd.copy(cam.position).sub(_v).normalize());c.m.material.opacity=Math.max(0,Math.min(1,(d-.08)/.3))*.95})}
// ---------- aircraft models (procedural) ----------
const LV={STK:{n:'SkyTrack Air',b:'#f3f8fc',t:'#0a6e86',s:'#39ff88',x:'#08303f',e:'#22d3ee'},ORN:{n:'Orion Airways',b:'#f4f6fb',t:'#5b2bc4',s:'#a78bfa',x:'#2a1763',e:'#ffffff'},AUR:{n:'Aurora Jet',b:'#f7f4f8',t:'#d62d86',s:'#f59e0b',x:'#7a0f4a',e:'#ffd166'},NMB:{n:'Nimbus Global',b:'#eef3f8',t:'#0b5cad',s:'#38bdf8',x:'#0a2f57',e:'#e0f2fe'},MRD:{n:'Meridian Air',b:'#f8f5f1',t:'#e8620c',s:'#fb923c',x:'#6b2a07',e:'#ffffff'},ZNT:{n:'Zenith Lines',b:'#f2f2f4',t:'#15181f',s:'#facc15',x:'#15181f',e:'#facc15'},
EK:{n:'Emirates',b:'#f6f6f4',t:'#c8102e',s:'#b9975b',x:'#c8102e',e:'#b9975b'},QR:{n:'Qatar Airways',b:'#f4f1f3',t:'#5c0632',s:'#5c0632',x:'#5c0632',e:'#d9d4d8'},LH:{n:'Lufthansa',b:'#f5f7fa',t:'#05164d',s:'#05164d',x:'#05164d',e:'#f9b000'},TK:{n:'Turkish Airlines',b:'#f6f6f6',t:'#d9141f',s:'#d9141f',x:'#1b2a49',e:'#ffffff'},SQ:{n:'Singapore Airlines',b:'#f2f4f8',t:'#1b2a6b',s:'#f0a30a',x:'#1b2a6b',e:'#f0a30a'},HY:{n:'Uzbekistan Airways',b:'#f5f8fb',t:'#0e5aa7',s:'#27b0e8',x:'#0e3f78',e:'#ffffff'}};
Object.keys(LV).forEach(k=>LV[k].c=k);
const FLEET={EK:[0,3],QR:[1,0,2],LH:[1,5,3],TK:[0,4,1],SQ:[1,2,3],HY:[2,4]};
const TY=[
{L:10.1,r:.46,sp:8.9,c0:2.1,c1:.55,sw:2.5,en:2,er:.31,dk:0,wl:0,fn:1.75,ss:3.5,m:{len:73.9,span:64.8,seats:'350–396',rng:'13,649 km',eng:'2× GE90-115B'}},
{L:9.15,r:.43,sp:8.87,c0:1.95,c1:.5,sw:2.2,en:2,er:.27,dk:0,wl:1,fn:1.55,ss:3.2,m:{len:66.8,span:64.8,seats:'300–350',rng:'15,000 km',eng:'2× Trent XWB'}},
{L:8.6,r:.41,sp:8.23,c0:1.85,c1:.5,sw:2.3,en:2,er:.26,dk:0,wl:0,fn:1.45,ss:3,m:{len:62.8,span:60.1,seats:'~290',rng:'14,140 km',eng:'2× GEnx-1B / Trent 1000'}},
{L:9.96,r:.58,sp:10.93,c0:2.7,c1:.65,sw:2.9,en:4,er:.27,dk:2,wl:1,fn:2,ss:4.2,m:{len:72.7,span:79.8,seats:'~525 (double deck)',rng:'15,200 km',eng:'4× Trent 900 / GP7200'}},
{L:8.73,r:.42,sp:8.26,c0:1.95,c1:.5,sw:2,en:2,er:.29,dk:0,wl:1,fn:1.55,ss:3.1,m:{len:63.7,span:60.3,seats:'277–300',rng:'11,750 km',eng:'2× Trent 700 / CF6'}},
{L:10.45,r:.5,sp:9.37,c0:2.3,c1:.6,sw:2.6,en:4,er:.26,dk:1,wl:0,fn:1.9,ss:3.7,m:{len:76.3,span:68.4,seats:'~410',rng:'14,815 km',eng:'4× GEnx-2B67'}}];
const _lt={},_fm={},_mt={};
function liveryTex(V,T){const key=V.c+(T.dk||0);if(_lt[key])return _lt[key];const w=1024,h=4096,c=mc(w,h),x=c.getContext('2d'),EK=V.c==='EK',dk=T.dk||0;
 x.fillStyle=V.b;x.fillRect(0,0,w,h);
 // soft fuselage shading (top light, darker belly)
 let g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(255,255,255,.0)');g.addColorStop(.25,'rgba(255,255,255,.0)');g.addColorStop(.5,'rgba(90,105,125,.34)');g.addColorStop(.75,'rgba(255,255,255,.0)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
 g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(120,135,155,.18)');g.addColorStop(.1,'rgba(120,135,155,0)');g.addColorStop(.9,'rgba(120,135,155,0)');g.addColorStop(1,'rgba(120,135,155,.18)');x.fillStyle=g;x.fillRect(0,0,w,h);
 // tail cone band
 x.fillStyle=EK?'#e9e9e6':V.t;x.fillRect(0,h*.945,w,h*.055);
 // panel seams
 x.strokeStyle='rgba(80,95,115,.16)';x.lineWidth=2;for(let y=h*.1;y<h*.94;y+=h*.045){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}
 // wing-root fairing shading
 x.fillStyle='rgba(120,135,150,.18)';for(const cx of[w*.25,w*.75]){x.beginPath();x.ellipse(cx,h*.5,w*.12,h*.09,0,0,7);x.fill()}
 for(const sg of[1,-1]){const X=f=>sg>0?w*f:w*(1-f);
  // cheatline (airline colour accent running along the cabin)
  if(EK){x.fillStyle='rgba(185,151,91,.9)';x.fillRect(X(.205)-3*sg-3,h*.12,6,h*.8)}
  else{x.fillStyle=V.s;x.fillRect(X(.152)-7,h*.1,14,h*.83);x.fillStyle=V.t;x.fillRect(X(.152)-2+sg*14,h*.12,4,h*.81)}
  // window belts
  const row=(f,y0,y1,step,rw,rh)=>{x.fillStyle='#16222e';for(let y=y0;y<y1;y+=step){x.beginPath();x.ellipse(X(f),y,rw,rh,0,0,7);x.fill();x.fillStyle='rgba(180,215,240,.22)';x.fillRect(X(f)-rw*.5,y-rh*.6,rw*.7,rh*.5);x.fillStyle='#16222e'}};
  row(dk==0?.218:.232,h*.165,h*.86,34,7.5,10.5);
  if(dk==2)row(.17,h*.205,h*.74,34,6.5,9);
  if(dk==1)row(.17,h*.22,h*.5,34,6.5,9);
  // doors
  x.strokeStyle='rgba(60,78,100,.75)';x.lineWidth=3;x.fillStyle='rgba(120,140,160,.1)';
  [.2,.3,.46,.62,.72,.84].forEach(q=>{const dx=X(.232)-26,dy=h*q-44;x.beginPath();x.roundRect?x.roundRect(dx,dy,52,100,12):x.rect(dx,dy,52,100);x.fill();x.stroke()});
  // airline name
  const tx=X(EK?.168:.196);x.save();x.translate(tx,h*(EK?.395:.44));x.rotate(-sg*Math.PI/2);x.textAlign='center';x.textBaseline='middle';
  if(EK){x.font='700 178px Georgia,"Times New Roman",serif';const gr=x.createLinearGradient(-340,-80,340,80);gr.addColorStop(0,'#8a6a2c');gr.addColorStop(.35,'#d9b765');gr.addColorStop(.6,'#a8832f');gr.addColorStop(1,'#e8cd86');x.fillStyle=gr;x.fillText('Emirates',20,0);
   x.font='700 92px "Noto Naskh Arabic","Segoe UI","Arial",sans-serif';x.fillStyle='#b8922f';x.fillText('الإمارات',-480,10);
   x.font='600 36px Inter,Arial,sans-serif';x.fillStyle='#9a7a3a';x.fillText('www.emirates.com',-60,150)}
  else{x.font='800 110px Inter,system-ui,sans-serif';x.fillStyle=V.x;x.fillText(V.n,0,0)}
  x.restore();
  // cockpit windows
  x.fillStyle='#0b141c';x.beginPath();x.moveTo(sg>0?0:w,150);x.lineTo(X(.095),178);x.lineTo(X(.085),262);x.lineTo(sg>0?0:w,290);x.closePath();x.fill();
  x.fillStyle='rgba(150,200,235,.35)';x.fillRect(Math.min(X(.01),X(.08)),196,Math.abs(X(.08)-X(.01)),10);
  // nose reg text
  x.save();x.translate(X(.215),h*.075);x.rotate(-sg*Math.PI/2);x.font='600 30px Inter,Arial,sans-serif';x.textAlign='center';x.fillStyle='#46586c';x.fillText(T.m&&dk==2?'AIRBUS A380-800':'SKYTRACK',0,0);x.restore()}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return _lt[key]=t}
// tail-fin livery (flag swoosh for Emirates, airline emblem for others)
const _tt={};function tailTex(V){if(_tt[V.c])return _tt[V.c];const c=mc(256,256),x=c.getContext('2d');
 if(V.c==='EK'){x.fillStyle='#f4f4f1';x.fillRect(0,0,256,256);const band=(col,a,b)=>{x.fillStyle=col;x.beginPath();x.moveTo(-10,a);x.lineTo(266,a+b);x.lineTo(266,a+b+58);x.lineTo(-10,a+58);x.closePath();x.fill()};
  band('#1f8a3b',-20,-10);band('#d9202c',48,70);band('#15171b',112,60);x.fillStyle='#f4f4f1';x.beginPath();x.moveTo(-10,178);x.lineTo(266,236);x.lineTo(266,266);x.lineTo(-10,266);x.fill()}
 else{x.fillStyle=V.t;x.fillRect(0,0,256,256);x.fillStyle=V.s;x.beginPath();x.moveTo(0,256);x.lineTo(256,60);x.lineTo(256,130);x.lineTo(70,256);x.fill();x.fillStyle=V.e;x.beginPath();x.arc(150,110,34,0,7);x.fill();x.fillStyle=V.t;x.beginPath();x.arc(160,104,34,0,7);x.fill()}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return _tt[V.c]=t}
const lin=c=>new THREE.Color(c).convertSRGBToLinear();
const matOf=(c,r=.45,m=.15)=>_mt[c+r]||(_mt[c+r]=new THREE.MeshStandardMaterial({color:lin(c),roughness:r,metalness:m,side:THREE.DoubleSide}));
const fuMat=(V,T)=>{const k=V.c+(T.dk||0);return _fm[k]||(_fm[k]=new THREE.MeshPhysicalMaterial({map:liveryTex(V,T),roughness:.26,metalness:.12,clearcoat:.85,clearcoatRoughness:.18,side:THREE.DoubleSide}))};
function wingG(len,c0,c1,sw,t,dh){const v=[[0,0,t],[0,-c0,t*.25],[len,-sw,dh+t*.35],[len,-sw-c1,dh+t*.1],[0,0,-t],[0,-c0,-t*.25],[len,-sw,dh-t*.35],[len,-sw-c1,dh-t*.1]],
 i=[0,1,3,0,3,2,4,7,5,4,6,7,0,2,6,0,6,4,1,5,7,1,7,3,2,3,7,2,7,6],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(i.flatMap(k=>v[k]),3));g.computeVertexNormals();return g}
function buildAC(ti,code,hi){const T=TY[ti],V=LV[code],L=T.L,r=T.r,sp=T.sp,P=[],GR=[],eng=[],WG='#cfd8e2';
 const add=(g,col,o={})=>{(o.gr?GR:P).push({g,col,tx:o.tx,bs:o.bs,tl:o.tl});return g};
 const half=(g,x,y,z,col,o)=>{for(const q of[1,-1]){const c=q>0?g.clone():g.clone().scale(-1,1,1);c.translate(q*x,y,z);add(c,col,o)}};
 const N=hi?84:14,pf=[];for(let j=0;j<N;j++){const u=j/(N-1);let k=1;if(u>.9){const w=(u-.9)/.1;k=Math.sqrt(Math.max(0,1-w*w))}else if(u<.2)k=1-.94*Math.pow((.2-u)/.2,1.7);pf.push(new THREE.Vector2(r*k,-L/2+u*L))}
 const fu=new THREE.LatheGeometry(pf,hi?56:8),fp=fu.attributes.position;
 for(let i=0;i<fp.count;i++){const u=(fp.getY(i)+L/2)/L;let dz=0;if(u<.2)dz=r*.34*Math.pow((.2-u)/.2,2);else if(u>.9)dz=-r*.1*Math.pow((u-.9)/.1,2);fp.setZ(i,fp.getZ(i)*(T.dk==2?1.14:1)+dz)}
 add(fu,V.b,{tx:1});
 if(T.dk==1){const h=new THREE.SphereGeometry(1,hi?24:8,hi?16:6);h.scale(r*.6,L*.2,r*.5);h.translate(0,L*.25,r*.78);add(h,V.b)}
 const rx=r*.8,ln=sp/2-rx,yl=L*.16,zw=-r*.55,dh=ln*.07;half(wingG(ln,T.c0,T.c1,T.sw,.075,dh),rx,yl,zw,WG);
 if(T.wl)half(wingG(.62,.55,.2,.3,.03,0).rotateY(-Math.PI/2),sp/2,yl-T.sw,zw+dh,V.t);
 const er=T.er,enl=er*3.4,xs=T.en==2?[sp*.2]:[sp*.17,sp*.33];
 xs.forEach(x=>{const f=(x-rx)/ln,ey=yl-T.sw*f+enl*.15,ez=zw+dh*f-er*1.1;eng.push(new THREE.Vector3(x,ey,ez));
  half(new THREE.CylinderGeometry(er,er*.84,enl,hi?28:8),0,0,0,'#dfe5ec');
  const e=P.splice(-2,2);e.forEach(p=>{p.g.translate(p.g===e[0].g?x:-x,ey,ez);P.push(p)});
  half(new THREE.BoxGeometry(.07,enl*.75,er),x,ey-enl*.05,ez+er*.9,'#c3ccd7');
  if(hi){half(new THREE.CircleGeometry(er*.86,28).rotateX(-Math.PI/2),x,ey+enl/2+.004,ez,'#0b1117');half(new THREE.ConeGeometry(er*.22,er*.5,12),x,ey+enl/2-.02,ez,'#aab4c0');
   half(new THREE.ConeGeometry(er*.42,er*.9,16).rotateX(Math.PI),x,ey-enl/2-er*.3,ez,'#7d8794');half(new THREE.TorusGeometry(er*.93,.025,8,28).rotateX(Math.PI/2),x,ey+enl/2,ez,V.s)}});
 half(wingG(T.ss/2,L*.075,L*.03,L*.055,.035,.1),0,-L*.4,r*.12,WG);
 add(wingG(T.fn,L*.17,L*.07,L*.11,.04,0).rotateY(-Math.PI/2).translate(0,-L*.31,r*.7),V.c==='EK'?'#f4f4f1':V.t);
 if(hi){const c0=L*.17,c1=L*.07,sw=L*.11,Y0=-L*.31,Z0=r*.7,ln=T.fn;for(const q of[1,-1]){const gq=new THREE.BufferGeometry(),X=q*.046;gq.setAttribute('position',new THREE.Float32BufferAttribute([X,Y0,Z0,X,Y0-c0,Z0,X,Y0-sw-c1,Z0+ln,X,Y0-sw,Z0+ln],3));gq.setAttribute('uv',new THREE.Float32BufferAttribute(q>0?[0,0,1,0,1,1,0,1]:[1,0,0,0,0,1,1,1],2));gq.setIndex(q>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]);gq.computeVertexNormals();add(gq,'#fff',{tl:1})}}
 if(hi){for(const q of[1,-1]){const d=new THREE.CircleGeometry(L*.042,28).rotateY(q*Math.PI/2);d.translate(q*.05,-L*.425,r*.7+T.fn*.5);add(d,V.e);
   const s=new THREE.SphereGeometry(.05,10,8);s.translate(q*sp/2,yl-T.sw-T.c1*.5,zw+dh);add(s,q>0?'#22ff66':'#ff3040',{bs:1})}}
 const gz=-(r+.55),wr=.16,gy=yl-T.c0*.55;
 if(hi){const wh=(x,y,z,rr)=>{add(new THREE.CylinderGeometry(rr,rr,.11,16).rotateZ(Math.PI/2).translate(x,y,z),'#14181d',{gr:1});add(new THREE.CylinderGeometry(rr*.5,rr*.5,.12,10).rotateZ(Math.PI/2).translate(x,y,z),'#9aa5b1',{gr:1})},
  strut=(x,y,zt,zb)=>add(new THREE.CylinderGeometry(.045,.05,zt-zb,10).rotateX(Math.PI/2).translate(x,y,(zt+zb)/2),'#aab4c0',{gr:1});
  for(const q of[1,-1]){const x=q*r*1.15;strut(x,gy,-r*.4,gz);add(new THREE.BoxGeometry(.3,.75,.06).translate(x,gy,gz),'#6b7480',{gr:1});for(const dy of[-.3,0,.3])for(const dx of[-.12,.12])wh(x+dx,gy+dy,gz,wr);wh(q*.1,L*.33,gz-.03,.13)}
  strut(0,L*.33,-r*.7,gz-.03)}
 if(hi){const grp=new THREE.Group(),gear=new THREE.Group();
  P.forEach(p=>grp.add(new THREE.Mesh(p.g,p.tl?(_mt['tl'+V.c]||(_mt['tl'+V.c]=new THREE.MeshStandardMaterial({map:tailTex(V),roughness:.35,metalness:.1,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))):p.tx?fuMat(V,T):p.bs?(_mt['b'+p.col]||(_mt['b'+p.col]=new THREE.MeshBasicMaterial({color:lin(p.col)}))):matOf(p.col))));
  GR.forEach(p=>gear.add(new THREE.Mesh(p.g,matOf(p.col,.6,.25))));grp.add(gear);return{grp,gear,fy:gz-wr,gy,eng}}
 const gs=P.map(p=>{const g=p.g.index?p.g.toNonIndexed():p.g,c=new THREE.Color(p.col),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new THREE.BufferAttribute(a,3));return g}),
 cat=k=>{let n=0;gs.forEach(g=>n+=g.attributes[k].array.length);const a=new Float32Array(n);let o=0;gs.forEach(g=>{a.set(g.attributes[k].array,o);o+=g.attributes[k].array.length});return a},m=new THREE.BufferGeometry();
 m.setAttribute('position',new THREE.BufferAttribute(cat('position'),3));m.setAttribute('normal',new THREE.BufferAttribute(cat('normal'),3));m.setAttribute('color',new THREE.BufferAttribute(cat('color'),3));return m}
const _lg={},lowG=(ti,c)=>_lg[ti+c]||(_lg[ti+c]=buildAC(ti,c,false));
// flights
const N=100,TL=16,SCALE=200;let simNow=Date.now(),paused=false,sel=null;
const rnd=n=>Math.floor(Math.random()*n);
function route(f,from){let a=from??rnd(C.length),b;do{b=rnd(C.length);f.om=C[a].v.angleTo(C[b].v)}while(b===a||f.om*6371<1800);f.a=a;f.b=b;f.va=C[a].v;f.vb=C[b].v;f.km=f.om*6371;f.spd=780+Math.random()*130;f.dur=f.km/f.spd;f.p=0;f.dep=simNow;f.hist=[]}
const F=[],meshes=[];
for(let i=0;i<N;i++){const al=AL[i%5==0?6:rnd(AL.length)],fl=FLEET[al[1]],ti=fl?fl[rnd(fl.length)]:rnd(6),f={i,al:al[0],ac:al[1],ti,no:al[1]+(100+rnd(899)),md:MD[ti],pos:new THREE.Vector3(),hdg:0};route(f);f.p=Math.random()*.95;f.dep=simNow-f.p*f.dur*36e5;
 const m=new THREE.Mesh(lowG(f.ti,f.ac),mN);m.scale.setScalar(.0075);m.userData.f=f;const g=new THREE.Sprite(gN);g.scale.setScalar(15);m.add(g);G.add(m);f.mesh=m;F.push(f);meshes.push(m)}
const tp=new Float32Array(N*(TL-1)*6),tc=new Float32Array(N*(TL-1)*6),tg=new THREE.BufferGeometry();
tg.setAttribute('position',new THREE.BufferAttribute(tp,3));tg.setAttribute('color',new THREE.BufferAttribute(tc,3));
G.add(new THREE.LineSegments(tg,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})));
const ARC=40,rp=new Float32Array(N*ARC*6),rcl=new Float32Array(N*ARC*6),rgm=new THREE.BufferGeometry();
rgm.setAttribute('position',new THREE.BufferAttribute(rp,3));rgm.setAttribute('color',new THREE.BufferAttribute(rcl,3));
G.add(new THREE.LineSegments(rgm,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})));
function arcPts(f,n){const a=[],s=Math.sin(f.om);for(let i=0;i<=n;i++){const t=i/n;a.push(f.va.clone().multiplyScalar(Math.sin((1-t)*f.om)/s).addScaledVector(f.vb,Math.sin(t*f.om)/s).normalize().multiplyScalar(1.006+.022*Math.min(1,t/.12,(1-t)/.12)))}return a}
function updRoute(f){const a=arcPts(f,ARC);let o=f.i*ARC*6;for(let k=0;k<ARC;k++)for(let j=0;j<2;j++){const q=a[k+j],fd=.25+.45*(k+j)/ARC;rp[o]=q.x;rp[o+1]=q.y;rp[o+2]=q.z;rcl[o]=.05*fd;rcl[o+1]=.5*fd;rcl[o+2]=.7*fd;o+=3}rgm.attributes.position.needsUpdate=rgm.attributes.color.needsUpdate=true}
F.forEach(updRoute);
const sp=new Float32Array(N*3),sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));G.add(new THREE.Points(sg,new THREE.PointsMaterial({size:.05,map:shT,transparent:true,opacity:.5,depthWrite:false,sizeAttenuation:true})));
const rm=new THREE.ShaderMaterial({uniforms:{t:{value:0}},transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float t;void main(){float p=pow(fract(v.x*6.-t),6.);gl_FragColor=vec4(vec3(.1,.9,1.)*(.55+1.3*p),.85);}'});
const rt=new THREE.Mesh(new THREE.BufferGeometry(),rm);rt.visible=false;G.add(rt);

const _n=new THREE.Vector3(),_e=new THREE.Vector3(),_t=new THREE.Vector3(),_r=new THREE.Vector3(),_m=new THREE.Matrix4(),UP=new THREE.Vector3(0,1,0);
const altOf=f=>38000*Math.min(1,f.p/.12,(1-f.p)/.12);
function place(f){const s=Math.sin(f.om),p=Math.min(f.p,.9995);
 const u=f.va.clone().multiplyScalar(Math.sin((1-p)*f.om)/s).addScaledVector(f.vb,Math.sin(p*f.om)/s).normalize();
 f.u=u;[f.lat,f.lon]=LL(u);const k=Math.min(1,p/.12,(1-p)/.12);f.alt=38000*k;f.kt=(430+f.spd*.06)*(.62+.38*k)*.9;
 f.pos.copy(u).multiplyScalar(1.006+.022*k);f.mesh.position.copy(f.pos);sp[f.i*3]=u.x*1.002;sp[f.i*3+1]=u.y*1.002;sp[f.i*3+2]=u.z*1.002;
 _t.copy(f.vb).addScaledVector(u,-f.vb.dot(u));if(_t.lengthSq()>1e-8){_t.normalize();_r.crossVectors(_t,u);_m.makeBasis(_r,_t,u);f.mesh.quaternion.setFromRotationMatrix(_m);
 _n.copy(UP).addScaledVector(u,-u.y).normalize();_e.crossVectors(_n,u);f.hdg=(Math.atan2(_t.dot(_e),_t.dot(_n))+6.2832)%6.2832}}
F.forEach(place);

function trails(){let o=0;for(const f of F){const h=f.hist;if(!h.length||h[h.length-1].distanceTo(f.pos)>.006){h.push(f.pos.clone());if(h.length>TL-1)h.shift()}
 const pts=h.concat([f.pos]);for(let k=0;k<TL-1;k++){const ok=k<pts.length-1;for(let j=0;j<2;j++){const q=ok?pts[k+j]:pts[0],fd=ok?(k+j)/(pts.length-1):0;tp[o]=q.x;tp[o+1]=q.y;tp[o+2]=q.z;tc[o]=.1*fd;tc[o+1]=.95*fd;tc[o+2]=.55*fd;o+=3}}}
 tg.attributes.position.needsUpdate=true;tg.attributes.color.needsUpdate=true;sg.attributes.position.needsUpdate=true}

// ---------- UI ----------
const fmtT=ms=>new Date(ms).toISOString().slice(11,16)+' UTC',fmtD=h=>Math.floor(h)+'h '+String(Math.round((h%1)*60)).padStart(2,'0')+'m';
const dm=(v,p,n)=>Math.abs(v).toFixed(3)+'° '+(v<0?n:p);
function match(f,q){if(!q)return true;const A=C[f.a],B=C[f.b];return [f.no,f.al,f.md,A[1],A[0],A[2],B[1],B[0],B[2]].join(' ').toLowerCase().includes(q)}
const rows=$('#rows');rows.innerHTML=F.map(f=>`<div class="row" data-i="${f.i}"><span>${f.no}<small><b>${C[f.a][0]}</b> → <b>${C[f.b][0]}</b></small></span><em></em></div>`).join('');
function listUpd(){const q=$('#q').value.trim().toLowerCase();[...rows.children].forEach(r=>{const f=F[r.dataset.i];r.style.display=match(f,q)?'':'none';r.lastChild.textContent=Math.round(f.p*100)+'%';r.style.setProperty('--p',f.p.toFixed(3));r.classList.toggle('sel',f===sel)})}
rows.onclick=e=>{const r=e.target.closest('.row');if(r){select(F[r.dataset.i]);$('#list').classList.remove('open')}};
let follow=false,fy=0,fx=0,focusPt=null;
let prevD=0;const ringS=(()=>{const c=mc(128,128),g=c.getContext('2d');g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(64,64,52,0,7);g.stroke();g.lineWidth=2;g.setLineDash([6,8]);g.beginPath();g.arc(64,64,40,0,7);g.stroke();return new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),color:0x22d3ee,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:.9}))})();
function select(f){typeof rdSync=='function'&&rdSync(f);if(sel){sel.mesh.material=mN;sel.mesh.children[0].material=gN;sel.mesh.remove(ringS)}const was=sel;sel=f;
 if(f){f.mesh.material=mS;f.mesh.children[0].material=gS;f.mesh.add(ringS);if(!was)prevD=tdist;tdist=Math.min(tdist,2.1);follow=true;$('#info').style.display='block';arc(f);showMini(f)}
 else{rt.visible=false;fpHide();$('#info').style.display='none';follow=false;if(prevD){tdist=Math.max(prevD,2.6);prevD=0}hideMini()}
 F.forEach(x=>{x.mesh.visible=!f||x===f;x.mesh.scale.setScalar(x===f?.0085:.0052)});G.children.forEach(o=>{if(o.isLineSegments||o.isPoints)o.visible=!f});listUpd()}
function arc(f){fpBuild(f)}
function info(){const f=sel;if(!f)return;const A=C[f.a],B=C[f.b],arr=f.dep+f.dur*36e5,fl=Math.round(f.alt/100);
 if(f.arcA!==f.a||f.arcB!==f.b){f.arcA=f.a;f.arcB=f.b;arc(f)}
 const H=`<div class="no">${f.no}</div><div style="color:var(--mu);margin-bottom:6px">${f.al}</div>
 <div class="kv"><span>From</span><span>${A[1]} (${A[2]})</span></div><div class="kv"><span>To</span><span>${B[1]} (${B[2]})</span></div>
 <div class="kv"><span>Altitude</span><span>${Math.round(f.alt).toLocaleString()} ft · FL${String(fl).padStart(3,'0')}</span></div>
 <div class="kv"><span>Speed</span><span>${Math.round(f.kt)} kt · ${Math.round(f.kt*1.852)} km/h</span></div>
 <div class="kv"><span>Heading</span><span>${Math.round(f.hdg*180/Math.PI)}°</span></div><div class="kv"><span>Aircraft</span><span>${f.md}</span></div>
 <div class="kv"><span>Position</span><span>${dm(f.lat,'N','S')}<br>${dm(f.lon,'E','W')}</span></div>
 <div class="kv"><span>Departure (sim)</span><span>${fmtT(f.dep)}</span></div><div class="kv"><span>Arrival (sim)</span><span>${fmtT(arr)}</span></div>
 <div class="kv"><span>Distance</span><span>${Math.round(f.km).toLocaleString()} km</span></div><div class="kv"><span>Remaining</span><span>${fmtD((1-f.p)*f.dur)}</span></div>
 <div class="bar"><i style="width:${f.p*100}%"></i></div><div class="kv" style="border:0"><span>Progress</span><span style="color:var(--g)">${(f.p*100).toFixed(1)}%</span></div>`;$('#ib').innerHTML=H;if(shOpen)$('#shi').innerHTML=H}
function focusCity(c){select(null);const v=c.v;fy=Math.atan2(-v.x,v.z);fx=Math.atan2(v.y,Math.hypot(v.x,v.z));focusPt=1;tdist=2.2}
// search
const dd=$('#dd'),qi=$('#q');
qi.oninput=()=>{const q=qi.value.trim().toLowerCase();listUpd();if(!q){dd.style.display='none';return}
 const cs=C.map((c,i)=>i).filter(i=>C[i].slice(0,3).join(' ').toLowerCase().includes(q)).slice(0,4),fs=F.filter(f=>match(f,q)).slice(0,6);
 dd.innerHTML=cs.map(i=>`<div data-c="${i}"><span>📍 ${C[i][1]}</span><small>${C[i][2]}</small></div>`).join('')+fs.map(f=>`<div data-f="${f.i}"><span>✈ ${f.no}</span><small>${C[f.a][0]} → ${C[f.b][0]}</small></div>`).join('')||'<div>No results</div>';dd.style.display='block'};
dd.onclick=e=>{const d=e.target.closest('div');if(!d)return;if(d.dataset.c)focusCity(C[d.dataset.c]);else if(d.dataset.f)select(F[d.dataset.f]);dd.style.display='none'};
// controls
$('#bp').onclick=()=>{paused=!paused;$('#bp').classList.toggle('on',paused);$('#bp').innerHTML=`<span>${IC[paused?'play':'pause']}</span><span>${paused?'Resume':'Pause'}</span>`};
let is2d=false;$('#bv').onclick=()=>{is2d=!is2d;$('#bv').classList.toggle('on',is2d);R.domElement.style.display=is2d?'none':'block';$('#m2').style.display=is2d?'block':'none';$('#bv').innerHTML=`<span>${IC[is2d?'globe':'map']}</span><span>${is2d?'3D Globe':'2D Map'}</span>`;size()};
$('#zi').onclick=()=>shOpen?(TO.rad=clmp(TO.rad*.8)):tdist=Math.max(1.5,tdist-.5);$('#zo').onclick=()=>shOpen?(TO.rad=clmp(TO.rad*1.25)):tdist=Math.min(7,tdist+.5);$('#bh').onclick=()=>shOpen?closeSh():openSh();
$('#bf').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
$('#bl').classList.add('on');$('#bl').onclick=()=>{showL=!showL;$('#bl').classList.toggle('on',showL);CL.forEach(c=>c.g.visible=showL)};
$('#lt').onclick=()=>$('#list').classList.toggle('open');
stage.addEventListener('wheel',e=>{e.preventDefault();tdist=Math.min(7,Math.max(1.5,tdist+e.deltaY*.002))},{passive:false});
// pointer
const ptr=new Map();let moved=0,pd=0;
function drag(el){el.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,e);moved=0;if(ptr.size==2){const[a,b]=[...ptr.values()];pd=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}});
 el.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;
  if(ptr.size==2){ptr.set(e.pointerId,e);const[a,b]=[...ptr.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);tdist=Math.min(7,Math.max(1.5,tdist*pd/d));pd=d;return}
  const dx=e.clientX-p.clientX,dy=e.clientY-p.clientY;moved+=Math.abs(dx)+Math.abs(dy);ptr.set(e.pointerId,e);
  if(!is2d&&moved>4){follow=false;focusPt=null;const k=.0022*dist;G.rotation.y+=dx*k;G.rotation.x=Math.max(-1.3,Math.min(1.3,G.rotation.x+dy*k))}});
 const up=e=>{const was=ptr.size==1&&moved<5;ptr.delete(e.pointerId);if(was&&e.type=='pointerup')pick(e)};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
drag(stage);drag($('#m2'));
const ray=new THREE.Raycaster();
function pick(e){if(pickM(e))return;if(is2d){let b=null,bd=18;F.forEach(f=>{const d=Math.hypot(f.sx-e.clientX,f.sy-e.clientY);if(d<bd){bd=d;b=f}});select(b);return}
 const r=R.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),cam);
 const h=ray.intersectObjects([globe,...meshes.filter(m=>m.visible)],true)[0];if(!h)return select(null);const o=h.object;if(o===globe)return select(null);select((o.userData.f||o.parent.userData.f))}
// sizing
var vo=0;function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h);cam.aspect=w/h;cam.fov=Math.max(45,Math.min(85,2*Math.atan(Math.tan(.384)/(w/h))*57.2958));cam.clearViewOffset();vo=0;cam.updateProjectionMatrix();const m=$('#m2');m.width=w*devicePixelRatio;m.height=h*devicePixelRatio}
addEventListener('resize',size);size();
// 2D
function draw2d(){const m=$('#m2'),x=m.getContext('2d'),d=devicePixelRatio,w=m.width/d,h=m.height/d;x.setTransform(d,0,0,d,0,0);x.fillStyle='#03060d';x.fillRect(0,0,w,h);
 const mw=Math.min(w,h*2),mh=mw/2,ox=(w-mw)/2,oy=(h-mh)/2;x.drawImage(earthOn?cvR:cv,ox,oy,mw,mh);
 if(showL){x.font='600 12px -apple-system,"SF Pro Display",Inter,system-ui,sans-serif';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=4;const pl=[];C.forEach(c=>{const px=ox+(c[4]+180)/360*mw,py=oy+(90-c[3])/180*mh,tw=x.measureText(c[1]).width;for(const o of[[8,0],[-8-tw,0],[8,-13],[8,13],[-8-tw,-13],[-8-tw,13]]){const rx=px+o[0],ry=py+o[1];if(pl.some(r=>rx<r[0]+r[2]&&rx+tw>r[0]&&Math.abs(ry-r[1])<13))continue;pl.push([rx,ry,tw]);x.strokeStyle='rgba(3,10,25,.85)';x.strokeText(c[1],rx,ry);x.fillStyle='#fff';x.fillText(c[1],rx,ry);break}})}
 mtDraw2d(x,ox,oy,mw,mh);routeFx(x,ox,oy,mw,mh,performance.now());F.forEach(f=>{f.sx=ox+(f.lon+180)/360*mw;f.sy=oy+(90-f.lat)/180*mh;if(sel&&f!==sel)return;x.save();x.translate(f.sx,f.sy);x.rotate(f.hdg);const s=f===sel?8:5.5;x.scale(s,s);x.beginPath();PS.forEach((p,i)=>i?x.lineTo(p[0],-p[1]):x.moveTo(p[0],-p[1]));x.closePath();x.fillStyle=f===sel?'#22d3ee':'#39ff88';x.shadowColor=x.fillStyle;x.shadowBlur=8;x.fill();x.restore()})}
const lb=$('#lb'),fe=F.map(f=>{const e=document.createElement('div');e.className='fl';e.textContent=f.no;lb.appendChild(e);return e});
function flabels(w,h){const cap=is2d?45:(dist>5?10:38),ord=F.slice().sort((a,b)=>(b===sel)-(a===sel)||(b.lb?1:0)-(a.lb?1:0)),pl=[];let n=0;
 for(const f of ord){let x,y,ok=true;if(is2d){x=f.sx;y=f.sy}else{_v.copy(f.pos).applyMatrix4(G.matrixWorld);ok=_v.dot(cam.position)>_v.lengthSq()+.03;_v.project(cam);x=(_v.x+1)/2*w;y=(1-_v.y)/2*h}
  f.lb=false;if(ok&&showL&&n<cap&&(!sel||f===sel)&&x>0&&x<w&&y>90&&y<h-100){const bx=x-26,by=y-28;if(f===sel||!pl.some(p=>Math.abs(p[0]-bx)<62&&Math.abs(p[1]-by)<17)){pl.push([bx,by]);f.lb=true;n++;fe[f.i].style.transform='translate3d('+bx+'px,'+by+'px,0)'}}}
 F.forEach(f=>{const e=fe[f.i],d=f.lb?'block':'none';if(e._d!==d){e.style.display=d;e._d=d}if(f===sel!==!!e._s){e._s=f===sel;e.classList.toggle('s',e._s)}})}
// loop
let last=performance.now(),acc=0;const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);last=t;
 if(!paused){simNow+=dt*SCALE*1000;for(const f of F){f.p+=dt*SCALE/(f.dur*3600);if(f.p>=1){route(f,f.b);updRoute(f);if(f===sel)f.arcA=-1}place(f)}trails()}
 if(follow&&sel){const v=sel.u;fy=Math.atan2(-v.x,v.z);fx=Math.atan2(v.y,Math.hypot(v.x,v.z))}
 if(follow||focusPt){G.rotation.y+=wrap(fy-G.rotation.y)*.07;G.rotation.x+=(fx-G.rotation.x)*.07}else if(!ptr.size)G.rotation.y+=dt*.05;
 dist+=(tdist-dist)*.1;cam.position.z=dist;cl.rotation.y+=dt*.006;rm.uniforms.t.value=(t*.0005)%1;
 const tv=sel&&innerWidth<=900&&innerWidth<innerHeight?.27:0;if(Math.abs(tv-vo)>.001){vo+=(tv-vo)*.1;vo>.002?cam.setViewOffset(innerWidth,innerHeight,0,vo*innerHeight,innerWidth,innerHeight):cam.clearViewOffset()}ringS.scale.setScalar(20+3*Math.sin(t*.005));
 fpTick(t,dt);if(shOpen||window.mtOpen){}else if(is2d)draw2d();else{earthStep(dt);cityLabels();R.render(S,cam)}flabels(innerWidth,innerHeight);vLoop(dt);mtTick(t,dt)}
requestAnimationFrame(loop);
setInterval(()=>{$('#clk').innerHTML='<b>'+new Date().toISOString().slice(11,19)+'</b> UTC';$('#cnt').textContent=F.length;$('#cr').textContent=F.filter(f=>f.p>.12&&f.p<.88).length;listUpd()},500);
setInterval(info,250);

$('#be').onclick=()=>{earthOn=!earthOn;$('#be').classList.toggle('on',earthOn)};
// ---------- 3D aircraft viewer / hangar ----------
const PN={full:['Full view','Complete aircraft in airline livery.'],cockpit:['Cockpit','Flight-deck windscreen and nose radome.'],body:['Fuselage','Pressurised cabin tube with window belt, doors and livery.'],wings:['Wings','Swept wing with dihedral and winglet or raked tip.'],engines:['Engines','High-bypass turbofans slung under the wing.'],tail:['Tail','Vertical fin with airline emblem and horizontal stabilisers.'],gear:['Landing gear','Twin-wheel nose gear and six-wheel main bogies.']};
const shS={ti:3,ac:'EK'};let R2,S2,cam2,root,floor,shd,gearG,cur=null,shOpen=false,gearOn=false,autoR=true,idle=0,ro,curPart='full';
const OC={th:2.5,ph:1.15,rad:14,tg:new THREE.Vector3()},TO={th:2.5,ph:1.15,rad:14,tg:new THREE.Vector3()},hv=(x,y,z)=>new THREE.Vector3(x,z,-y),clmp=r=>cur?Math.max(cur.L*.16,Math.min(cur.L*2.8,r)):r,near=(c,t)=>c+Math.atan2(Math.sin(t-c),Math.cos(t-c));
function initV(){if(R2)return;R2=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});R2.outputEncoding=THREE.sRGBEncoding;R2.toneMapping=THREE.ACESFilmicToneMapping;R2.toneMappingExposure=1.15;
 const cv2=R2.domElement;cv2.id='vc';S2=new THREE.Scene();cam2=new THREE.PerspectiveCamera(34,1,.1,200);
 S2.add(new THREE.HemisphereLight(0xdfffee,0x0a1a10,.5));{const pm=new THREE.PMREMGenerator(R2),es=new THREE.Scene(),k=mc(512,256),x=k.getContext('2d'),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#cfe9ff');g.addColorStop(.5,'#3a4a44');g.addColorStop(1,'#020503');x.fillStyle=g;x.fillRect(0,0,512,256);es.add(new THREE.Mesh(new THREE.SphereGeometry(50,32,16),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(k),side:THREE.BackSide})));[[0,30,0,40,2],[-30,10,20,2,30],[30,8,-20,2,30]].forEach(a=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(a[3],a[4]),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}));m.material.color.multiplyScalar(6);m.position.set(a[0],a[1],a[2]);m.lookAt(0,0,0);es.add(m)});S2.environment=pm.fromScene(es,.03).texture;pm.dispose()}[[0xfff1dc,2.4,7,10,6],[0x39ff88,1.8,-8,4,-7],[0xffffff,.6,-5,2,8]].forEach(a=>{const l=new THREE.DirectionalLight(a[0],a[1]);l.position.set(a[2],a[3],a[4]);S2.add(l)});
 const fc=mc(256,256),fx=fc.getContext('2d'),fg=fx.createRadialGradient(128,128,0,128,128,128);fg.addColorStop(0,'rgba(57,255,136,.35)');fg.addColorStop(.55,'rgba(10,80,40,.18)');fg.addColorStop(1,'rgba(0,0,0,0)');fx.fillStyle=fg;fx.fillRect(0,0,256,256);fx.strokeStyle='rgba(120,220,255,.5)';fx.lineWidth=2;[.45,.7,.93].forEach(q=>{fx.beginPath();fx.arc(128,128,128*q,0,7);fx.stroke()});
 floor=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(fc),transparent:true,depthWrite:false}));floor.rotation.x=-Math.PI/2;S2.add(floor);
 shd=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:shT,transparent:true,opacity:.75,depthWrite:false}));shd.rotation.x=-Math.PI/2;S2.add(shd);
 root=new THREE.Group();root.rotation.x=-Math.PI/2;S2.add(root);
 const P=new Map();let pd2=0;
 cv2.addEventListener('pointerdown',e=>{cv2.setPointerCapture(e.pointerId);P.set(e.pointerId,e);idle=0;if(P.size==2){const[a,b]=[...P.values()];pd2=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}});
 cv2.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;idle=0;
  if(P.size==2){P.set(e.pointerId,e);const[a,b]=[...P.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);TO.rad=clmp(TO.rad*pd2/d);pd2=d;return}
  TO.th-=(e.clientX-p.clientX)*.007;TO.ph=Math.max(.12,Math.min(1.75,TO.ph-(e.clientY-p.clientY)*.006));P.set(e.pointerId,e)});
 const up=e=>P.delete(e.pointerId);cv2.addEventListener('pointerup',up);cv2.addEventListener('pointercancel',up);
 cv2.addEventListener('wheel',e=>{e.preventDefault();idle=0;TO.rad=clmp(TO.rad*(1+e.deltaY*.0012))},{passive:false});cv2.addEventListener('dblclick',()=>view('full'));
 ro=new ResizeObserver(fitV);addEventListener('resize',fitV)}
function fitV(){if(!R2||!R2.domElement.parentNode)return;const h=R2.domElement.parentNode,w=h.clientWidth,ht=h.clientHeight;if(!w||!ht)return;R2.setPixelRatio(Math.min(devicePixelRatio||1,shOpen?2:1.6));R2.setSize(w,ht,false);cam2.aspect=w/ht;cam2.updateProjectionMatrix()}
function attach(h){if(R2.domElement.parentNode!==h){h.insertBefore(R2.domElement,h.firstChild);ro.disconnect();ro.observe(h)}fitV()}
function setAC(ti,code){initV();const key=ti+code;if(cur&&cur.key===key){gearG.visible=gearOn;return}
 if(root.children[0]){root.children[0].traverse(m=>m.geometry&&m.geometry.dispose());root.remove(root.children[0])}
 const b=buildAC(ti,code,true);root.add(b.grp);gearG=b.gear;gearG.visible=gearOn;cur=Object.assign({key,ti,code,fy:b.fy,gy:b.gy,eng:b.eng},TY[ti]);
 floor.scale.setScalar(cur.L*2.1);floor.position.y=b.fy-.02;shd.scale.set(cur.L*.5,cur.L*1.05,1);shd.position.y=b.fy}
const defRad=()=>cur.L*Math.max(1.3,1.6/cam2.aspect);
function view(n,snap){if(!cur)return;const{L,r,sp,fn}=cur,e=cur.eng[0],Vw={full:[hv(0,0,-r*.2),2.5,1.15,defRad()],cockpit:[hv(0,L*.44,r*.3),Math.PI*.88,1.35,L*.27],body:[hv(0,0,0),Math.PI/2,1.5,defRad()*.9],wings:[hv(sp*.22,L*.1,0),Math.PI*.68,.75,L*.62],engines:[hv(e.x,e.y,e.z),Math.PI*.85,1.35,L*.28],tail:[hv(0,-L*.39,r+fn*.3),.25,1.2,L*.5],gear:[hv(0,cur.gy,-r-.2),Math.PI*.7,1.45,L*.38]},q=Vw[n];
 curPart=n;TO.tg.copy(q[0]);TO.th=near(OC.th,q[1]);TO.ph=q[2];TO.rad=q[3];if(snap){OC.th=TO.th;OC.ph=TO.ph;OC.rad=TO.rad;OC.tg.copy(TO.tg)}}
function vLoop(dt){if(!R2||!cur)return;const h=R2.domElement.parentNode;if(!h||!h.clientWidth||(!shOpen&&!(sel&&$('#info').style.display=='block')))return;
 idle+=dt;if(autoR&&idle>2)TO.th+=dt*.32;const k=1-Math.pow(.0015,dt);OC.th+=(TO.th-OC.th)*k;OC.ph+=(TO.ph-OC.ph)*k;OC.rad+=(TO.rad-OC.rad)*k;OC.tg.lerp(TO.tg,k);
 cam2.position.set(OC.tg.x+OC.rad*Math.sin(OC.ph)*Math.sin(OC.th),OC.tg.y+OC.rad*Math.cos(OC.ph),OC.tg.z+OC.rad*Math.sin(OC.ph)*Math.cos(OC.th));cam2.lookAt(OC.tg);R2.render(S2,cam2)}
function showMini(f){initV();if(shOpen){shS.ti=f.ti;shS.ac=f.ac;swap();return}setAC(f.ti,f.ac);gearOn=false;gearG.visible=false;attach($('#mini'));$('#mtag').textContent=LV[f.ac].n+' · '+f.md;view('full',true)}
function hideMini(){if(shOpen)closeSh();else if(R2&&R2.domElement.parentNode)R2.domElement.remove()}
function buildSh(){$('#chA').innerHTML=Object.keys(LV).map(k=>`<button class="chip${k==shS.ac?' on':''}" data-a="${k}"><i style="background:${LV[k].t}"></i>${LV[k].n}</button>`).join('');
 $('#chT').innerHTML=TY.map((t,i)=>`<button class="chip${i==shS.ti?' on':''}" data-t="${i}">${MD[i]}</button>`).join('');
 $('#chP').innerHTML=Object.keys(PN).map(k=>`<button class="chip${k==curPart?' on':''}" data-p="${k}">${PN[k][0]}</button>`).join('');
 const m=TY[shS.ti].m;$('#sht').textContent=LV[shS.ac].n+' · '+MD[shS.ti];$('#spec').innerHTML=[['Length',m.len+' m'],['Wingspan',m.span+' m'],['Seats',m.seats],['Range',m.rng],['Engines',m.eng]].map(a=>`<div class="kv"><span>${a[0]}</span><span>${a[1]}</span></div>`).join('')}
function swap(){setAC(shS.ti,shS.ac);buildSh();view('full');$('#pcap').textContent=PN.full[1]}
function openSh(){initV();shOpen=true;if(sel){shS.ti=sel.ti;shS.ac=sel.ac}document.body.classList.add('shOn');const s=$('#sh');s.style.display='block';gearOn=true;setAC(shS.ti,shS.ac);gearG.visible=true;attach($('#shv'));
 view('full',true);OC.rad*=1.8;OC.th+=1.3;OC.ph=.6;buildSh();$('#pcap').textContent=PN.full[1];$('#sGe').classList.add('on');$('#sAu').classList.toggle('on',autoR);$('#bh').classList.add('on');requestAnimationFrame(()=>s.classList.add('on'))}
function closeSh(){if(!shOpen)return;shOpen=false;const s=$('#sh');s.classList.remove('on');document.body.classList.remove('shOn');$('#bh').classList.remove('on');setTimeout(()=>{if(!shOpen)s.style.display='none'},520);
 if(sel){gearOn=false;setAC(sel.ti,sel.ac);attach($('#mini'));view('full',true)}else if(R2.domElement.parentNode)R2.domElement.remove()}
$('#sh').addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-t],[data-p]');if(!b)return;const d=b.dataset;
 if(d.a){shS.ac=d.a;swap()}else if(d.t){shS.ti=+d.t;swap()}else{view(d.p);$('#pcap').textContent=PN[d.p][0]+' — '+PN[d.p][1]+(d.p=='engines'?' '+TY[shS.ti].m.eng+'.':'');if(d.p=='gear'){gearOn=true;gearG.visible=true;$('#sGe').classList.add('on')}buildSh()}});
$('#sAu').onclick=()=>{autoR=!autoR;$('#sAu').classList.toggle('on',autoR)};$('#sGe').onclick=()=>{gearOn=!gearOn;gearG.visible=gearOn;$('#sGe').classList.toggle('on',gearOn)};$('#sRe').onclick=()=>{view('full');buildSh()};$('#sX').onclick=closeSh;
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&shOpen)closeSh()});

/* ===== original script block ===== */

// ---------- aircraft radar ----------
const CTRY={STK:['US','United States'],ORN:['GB','United Kingdom'],AUR:['FR','France'],NMB:['CA','Canada'],MRD:['JP','Japan'],ZNT:['CH','Switzerland'],EK:['AE','United Arab Emirates'],QR:['QA','Qatar'],LH:['DE','Germany'],TK:['TR','Türkiye'],SQ:['SG','Singapore'],HY:['UZ','Uzbekistan']};
const rw=$('#rw'),rc=$('#rc'),rx=rc.getContext('2d'),tip=$('#rtip'),RNG=[2500,5000,10000];let rI=1,rOpen=false,rHover=null,rBl=[],rS=208,rUntil=0;
const rSize=()=>{rS=innerWidth<=900?150:208;const d=Math.min(devicePixelRatio||1,2);rc.width=rc.height=rS*d;if(rOpen)document.body.style.setProperty('--rh',rS+'px')};addEventListener('resize',rSize);rSize();
function rdSync(f){const open=!!f;if(open===rOpen){rHover=null;rTip();return}rOpen=open;rw.classList.toggle('open',open);document.body.style.setProperty('--rh',open?rS+'px':'0px');
 if(open){rw.classList.remove('pop');void rw.offsetWidth;rw.classList.add('pop')}rUntil=performance.now()+1000;rHover=null;rTip()}
$('#rrg').onclick=e=>{e.stopPropagation();rI=(rI+1)%RNG.length;$('#rrg').textContent=RNG[rI]+' km'};
const _u=new THREE.Vector3(),_N=new THREE.Vector3(),_E=new THREE.Vector3(),_D=new THREE.Vector3();
function rPlot(){rBl=[];if(!sel)return;const u=sel.u,rg=RNG[rI];_N.copy(UP).addScaledVector(u,-u.y).normalize();_E.crossVectors(_N,u);
 for(const f of F){if(f===sel||!f.u)continue;const d=Math.acos(Math.max(-1,Math.min(1,u.dot(f.u))))*6371;if(d>rg)continue;
  _D.copy(f.u).addScaledVector(u,-u.dot(f.u));const b=Math.atan2(_D.dot(_E),_D.dot(_N));rBl.push({f,d,b,x:Math.sin(b)*d/rg,y:-Math.cos(b)*d/rg})}}
function rTip(){const f=rHover||sel;if(!f||!rOpen){tip.classList.remove('on');return}const c=CTRY[f.ac]||['--','Unknown'],A=C[f.a],B=C[f.b],isS=f===sel;
 tip.innerHTML=`<div class="tg">${isS?'◉ SELECTED TARGET':'○ NEARBY CONTACT'}</div><div class="h"><span class="cc">${c[0]}</span><span class="cn">${c[1]}</span></div><div class="md">${f.md}</div>
 <div class="r"><span>CALLSIGN</span><b>${f.no}</b></div><div class="r"><span>ROUTE</span><b>${A[2]} → ${B[2]}</b></div><div class="r"><span>ALT</span><b>${Math.round(f.alt).toLocaleString()} ft</b></div><div class="r"><span>SPEED</span><b>${Math.round(f.kt)} kt</b></div><div class="r"><span>HDG</span><b>${Math.round(f.hdg*57.2958)}°</b></div>`;tip.classList.add('on')}
setInterval(()=>{if(rOpen&&sel)rTip()},400);
function rPt(e){const r=rc.getBoundingClientRect(),k=rS/r.width;return[(e.clientX-r.left)*k,(e.clientY-r.top)*k]}
function rNear(e){const[px,py]=rPt(e),R0=rS/2*.9;let b=null,bd=13;for(const p of rBl){const d=Math.hypot(R0+p.x*R0-px+(rS/2-R0),R0+p.y*R0-py+(rS/2-R0));if(d<bd){bd=d;b=p.f}}return b}
rc.addEventListener('pointermove',e=>{const h=rOpen?rNear(e):null;if(h!==rHover){rHover=h;rTip()}rc.style.cursor=h?'pointer':'crosshair'});
rc.addEventListener('pointerleave',()=>{rHover=null;rTip()});
rc.addEventListener('click',e=>{const h=rNear(e);if(h&&h!==sel){select(h)}});
function rDraw(t){const d=rc.width/rS,c=rS/2,R0=c*.9;rx.setTransform(d,0,0,d,0,0);rx.clearRect(0,0,rS,rS);rx.save();rx.translate(c,c);
 rx.lineWidth=1;rx.strokeStyle='rgba(57,255,136,.22)';for(let i=1;i<=3;i++){rx.beginPath();rx.arc(0,0,R0*i/3,0,7);rx.stroke()}
 rx.strokeStyle='rgba(57,255,136,.14)';rx.beginPath();rx.moveTo(-R0,0);rx.lineTo(R0,0);rx.moveTo(0,-R0);rx.lineTo(0,R0);rx.stroke();
 for(let a=0;a<36;a++){const q=a*Math.PI/18,l=a%9?3:7;rx.beginPath();rx.moveTo(Math.sin(q)*R0,-Math.cos(q)*R0);rx.lineTo(Math.sin(q)*(R0-l),-Math.cos(q)*(R0-l));rx.strokeStyle=a%9?'rgba(57,255,136,.35)':'rgba(120,255,180,.8)';rx.stroke()}
 rx.fillStyle='rgba(120,255,180,.85)';rx.font='600 9px ui-monospace,Menlo,monospace';rx.textAlign='center';rx.textBaseline='middle';rx.fillText('N',0,-R0+14);
 const sw=(t*.0016)%(Math.PI*2);rx.save();rx.rotate(sw);const g=rx.createConicGradient?rx.createConicGradient(-Math.PI/2-1.1,0,0):null;
 if(g){g.addColorStop(0,'rgba(57,255,136,0)');g.addColorStop(1,'rgba(57,255,136,.42)');g.addColorStop(1,'rgba(57,255,136,.42)');rx.beginPath();rx.moveTo(0,0);rx.arc(0,0,R0,-Math.PI/2-1.1,-Math.PI/2);rx.closePath();rx.fillStyle=g;rx.fill()}
 rx.strokeStyle='rgba(170,255,205,.95)';rx.lineWidth=1.5;rx.shadowColor='#39ff88';rx.shadowBlur=8;rx.beginPath();rx.moveTo(0,0);rx.lineTo(0,-R0);rx.stroke();rx.restore();
 rx.shadowBlur=0;
 for(const p of rBl){const px=p.x*R0,py=p.y*R0,ang=(p.b+Math.PI*2)%(Math.PI*2),df=((sw-ang)%(Math.PI*2)+Math.PI*2)%(Math.PI*2),a=.35+.65*(1-df/(Math.PI*2)),hv=p.f===rHover;
  rx.save();rx.translate(px,py);rx.rotate(p.f.hdg);rx.shadowColor='#39ff88';rx.shadowBlur=hv?16:9*a;rx.fillStyle=hv?'#eafff2':'rgba(57,255,136,'+a+')';rx.beginPath();PS.forEach((q,i)=>i?rx.lineTo(q[0]*4.2,-q[1]*4.2):rx.moveTo(q[0]*4.2,-q[1]*4.2));rx.closePath();rx.fill();rx.restore();
  if(hv){rx.strokeStyle='#39ff88';rx.lineWidth=1;rx.beginPath();rx.arc(px,py,9,0,7);rx.stroke()}}
 const pu=1+.18*Math.sin(t*.006);rx.shadowColor='#7dffb0';rx.shadowBlur=14;rx.strokeStyle='#bfffd8';rx.lineWidth=1.4;rx.beginPath();rx.arc(0,0,8*pu,0,7);rx.stroke();
 rx.save();rx.rotate(sel.hdg);rx.fillStyle='#eafff2';rx.beginPath();PS.forEach((q,i)=>i?rx.lineTo(q[0]*5.5,-q[1]*5.5):rx.moveTo(q[0]*5.5,-q[1]*5.5));rx.closePath();rx.fill();
 rx.strokeStyle='rgba(190,255,215,.5)';rx.setLineDash([3,3]);rx.beginPath();rx.moveTo(0,-9);rx.lineTo(0,-R0*.55);rx.stroke();rx.restore();rx.restore()}
function rLoop(t){requestAnimationFrame(rLoop);if(!sel||(!rOpen&&t>rUntil))return;rPlot();rDraw(t)}requestAnimationFrame(rLoop);

/* ===== original script block ===== */

(function(){const hk=$('#hk'),hv=$('#hkv'),hi=$('#hki');let tab='sys',open=false,tm,out='';ic();
const pad=(s,n)=>String(s).padEnd(n),ln=f=>'<a data-f="'+f.i+'">'+pad(f.no,7)+'</a>'+pad(C[f.a][2]+'→'+C[f.b][2],10)+pad(f.md.replace('Boeing ','B').replace('Airbus ','A').slice(0,9),10)+pad(Math.round(f.alt/100)*100+'ft',8)+Math.round(f.kt)+'kt';
const T={sys:()=>'<span class="hkw">[ SYSTEM STATUS ]</span>\nUPLINK ........ <span class="hkw">ONLINE</span>\nTRACKED ....... <span class="hkw">'+F.length+'</span> aircraft\nCRUISING ...... <span class="hkw">'+F.filter(f=>f.alt>30000).length+'</span>\nEMIRATES ...... <span class="hkw">'+F.filter(f=>f.ac=='EK').length+'</span>\nNODES ......... <span class="hkw">'+C.length+'</span> airports\n\n<span class="hkd">type "help" for commands</span>',
feed:()=>'<span class="hkw">[ LIVE FEED — click a callsign to lock on ]</span>\n'+F.slice().sort((a,b)=>b.alt-a.alt).slice(0,16).map(ln).join('\n'),
apt:()=>'<span class="hkw">[ AIRPORT NODES — click to focus ]</span>\n'+C.map((c,i)=>'<a data-c="'+i+'">'+c[2]+'</a>  '+pad(c[1],14)+c[3].toFixed(2)+', '+c[4].toFixed(2)).join('\n'),
ek:()=>'<span class="hkw">[ EMIRATES // EK ]</span>\n'+(F.filter(f=>f.ac=='EK').map(ln).join('\n')||'no active flights')};
function render(){hv.innerHTML=T[tab]()+(out?'\n\n'+out:'');}
function go(t){tab=t;out='';document.querySelectorAll('#hkm button').forEach(b=>b.classList.toggle('on',b.dataset.t==t));render();hv.scrollTop=0}
function cmd(v){const[a,...r]=v.trim().split(/\s+/),q=(r[0]||'').toUpperCase();
 if(a=='help')out='commands: help, status, feed, nodes, emirates, track &lt;FLIGHT&gt;, goto &lt;IATA&gt;, clear';
 else if(['status','sys'].includes(a))return go('sys');else if(a=='feed')return go('feed');else if(a=='nodes')return go('apt');else if(a=='emirates')return go('ek');
 else if(a=='track'){const f=F.find(f=>f.no==q);if(f){select(f);out='lock acquired: '+f.no}else out='error: flight not found'}
 else if(a=='goto'){const c=C.find(c=>c[2]==q||c[0]==q);if(c){focusCity(c);out='focus: '+c[1]}else out='error: unknown node'}
 else if(a=='clear')out='';else if(a)out='unknown command: '+a.replace(/</g,'&lt;');render()}
hi.addEventListener('keydown',e=>{if(e.key=='Enter'){cmd(hi.value);hi.value=''}e.stopPropagation()});
$('#hkm').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.t)};
hv.onclick=e=>{const a=e.target.closest('a');if(!a)return;if(a.dataset.f!=null){select(F[a.dataset.f]);out='lock: '+F[a.dataset.f].no}else{focusCity(C[a.dataset.c]);out='focus: '+C[a.dataset.c][1]}render()};
// matrix rain
const rc=$('#hkr'),rx=rc.getContext('2d');let cols=[],rid;function rain(){const w=rc.width=hk.clientWidth,h=rc.height=hk.clientHeight;if(!cols.length||cols.length!=Math.floor(w/12))cols=Array(Math.floor(w/12)).fill(0).map(()=>Math.random()*h/12);rx.fillStyle='rgba(0,6,2,.2)';rx.fillRect(0,0,w,h);rx.fillStyle='#39ff88';rx.font='12px monospace';cols.forEach((y,i)=>{rx.fillText(String.fromCharCode(0x30A0+Math.random()*60),i*12,y*12);cols[i]=y*12>h&&Math.random()>.97?0:y+1});rid=setTimeout(()=>requestAnimationFrame(rain),70)}
window.hkT=function(){open=!open;document.body.classList.toggle('hkOn',open);$('#bk').classList.toggle('on',open);if(open){hk.style.display='flex';requestAnimationFrame(()=>hk.classList.add('on'));go(tab);tm=setInterval(()=>{if(!out&&tab!='apt')render()},1500);rain()}else{hk.classList.remove('on');clearInterval(tm);clearTimeout(rid);setTimeout(()=>{if(!open)hk.style.display='none'},350)}};
$('#bk').onclick=hkT})();

/* ===== original script block ===== */

// ===== A. 3D flight path (hacker globe + realistic Earth) =====
const FP=new THREE.Group();FP.visible=false;G.add(FP);let fpKey='',fpCurve=null;
const fpMat=a=>new THREE.ShaderMaterial({uniforms:{uP:{value:0},t:{value:0},a:{value:a},c1:{value:new THREE.Color(0x39ff88)},c2:{value:new THREE.Color(0xd8ffe8)}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float uP,t,a;uniform vec3 c1,c2;void main(){float fl=step(v.x,uP);float d=fl+(1.-fl)*step(.45,fract(v.x*110.-t*3.));float pu=.7+.3*sin(v.x*60.-t*8.);float e=smoothstep(0.,.03,v.x)*smoothstep(1.,.97,v.x);gl_FragColor=vec4(mix(c1,c2,fl*pu),(fl*.95+(1.-fl)*.45*d)*e*a);}',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});
const fpCore=fpMat(1),fpGlow=fpMat(.28),fpT1=new THREE.Mesh(new THREE.BufferGeometry(),fpCore),fpT2=new THREE.Mesh(new THREE.BufferGeometry(),fpGlow);
const fpGnd=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0x39ff88,transparent:true,opacity:.35,depthWrite:false}));
const NP=40,fpPP=new Float32Array(NP*3),fpPG=new THREE.BufferGeometry();fpPG.setAttribute('position',new THREE.BufferAttribute(fpPP,3));
const fpPart=new THREE.Points(fpPG,new THREE.PointsMaterial({size:.032,map:gT,color:0xd8ffe8,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));fpPart.frustumCulled=false;
const mkSp=(c,sc)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:ringS.material.map,color:c,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));m.scale.setScalar(sc);return m};
const fpDst=mkSp(0x39ff88,.07),fpOrg=mkSp(0x39ff88,.035);FP.add(fpT1,fpT2,fpGnd,fpPart,fpDst,fpOrg);
function fpBuild(f){fpKey=f.i+':'+f.a+':'+f.b;const pts=arcPts(f,120);fpCurve=new THREE.CatmullRomCurve3(pts);
 [fpT1,fpT2].forEach((m,i)=>{m.geometry.dispose();m.geometry=new THREE.TubeGeometry(fpCurve,240,i?.011:.0032,8)});
 fpGnd.geometry.dispose();fpGnd.geometry=new THREE.BufferGeometry().setFromPoints(pts.map(p=>p.clone().normalize().multiplyScalar(1.0015)));
 fpDst.position.copy(f.vb).multiplyScalar(1.012);fpOrg.position.copy(f.va).multiplyScalar(1.012);FP.visible=true}
function fpHide(){FP.visible=false;fpKey='';$('#fpl').style.display='none'}
const _fp=new THREE.Vector3();
function fpTick(t){const L=$('#fpl');if(!sel){if(FP.visible)fpHide();return}
 if(fpKey!==sel.i+':'+sel.a+':'+sel.b)fpBuild(sel);const e=ek>.5,sec=t*.001;
 for(const m of[fpCore,fpGlow]){m.uniforms.uP.value=Math.min(.9995,sel.p);m.uniforms.t.value=sec;m.uniforms.c1.value.setHex(e?0x22d3ee:0x39ff88);m.uniforms.c2.value.setHex(e?0xffffff:0xd8ffe8)}
 fpGnd.material.color.setHex(e?0x22d3ee:0x39ff88);fpDst.material.color.setHex(e?0x22d3ee:0x39ff88);fpOrg.material.color.copy(fpDst.material.color);fpPart.material.color.setHex(e?0xffffff:0xd8ffe8);
 for(let i=0;i<NP;i++){fpCurve.getPointAt((sec*.05+i/NP)%1,_fp);fpPP[i*3]=_fp.x;fpPP[i*3+1]=_fp.y;fpPP[i*3+2]=_fp.z}fpPG.attributes.position.needsUpdate=true;
 fpDst.scale.setScalar(.06+.012*Math.sin(sec*5));
 if(is2d||window.mtOpen){L.style.display='none';return}
 _fp.copy(sel.vb).multiplyScalar(1.02).applyMatrix4(G.matrixWorld);const vis=_fp.dot(cam.position)>_fp.lengthSq()+.02;_fp.project(cam);
 if(!vis){L.style.display='none';return}
 L.style.display='block';L.className='fl s';L.textContent='DEST '+C[sel.b][2]+' · '+Math.round((1-sel.p)*sel.km).toLocaleString()+' km left (sim)';L.style.transform='translate3d('+((_fp.x+1)/2*innerWidth+12)+'px,'+((1-_fp.y)/2*innerHeight-8)+'px,0)'}
// ===== B. 2D map flight path =====
function routeFx(x,ox,oy,mw,mh,tm){const f=sel;if(!f)return;const n=140,sn=Math.sin(f.om),lift=mh*.13*Math.min(1,f.km/9000+.35),P=[],col=earthOn?'#22d3ee':'#39ff88',pale=earthOn?'#ffffff':'#d8ffe8';
 for(let i=0;i<=n;i++){const u=i/n,v=f.va.clone().multiplyScalar(Math.sin((1-u)*f.om)/sn).addScaledVector(f.vb,Math.sin(u*f.om)/sn).normalize(),ll=LL(v),gx=ox+(ll[1]+180)/360*mw,gy=oy+(90-ll[0])/180*mh;P.push({gx,gy,x:gx,y:gy-Math.pow(Math.sin(Math.PI*u),.8)*lift})}
 const cut=i=>i>0&&Math.abs(P[i].gx-P[i-1].gx)>mw/2,tr=(a,b,l)=>{x.beginPath();for(let i=a;i<=b;i++){const X=l?P[i].x:P[i].gx,Y=l?P[i].y:P[i].gy;i==a||cut(i)?x.moveTo(X,Y):x.lineTo(X,Y)}},ip=Math.min(n-1,Math.floor(Math.min(.999,f.p)*n));
 x.save();x.lineCap='round';x.lineJoin='round';
 x.strokeStyle=col;x.globalAlpha=.3;x.lineWidth=1;x.setLineDash([2,5]);tr(0,n,false);x.stroke();x.setLineDash([]);
 x.globalAlpha=.14;x.beginPath();for(let i=4;i<n;i+=8)if(!cut(i)){x.moveTo(P[i].gx,P[i].gy);x.lineTo(P[i].x,P[i].y)}x.stroke();
 x.globalAlpha=.16;x.lineWidth=10;x.shadowColor=col;x.shadowBlur=22;tr(0,n,true);x.stroke();
 x.globalAlpha=.6;x.lineWidth=1.6;x.shadowBlur=8;x.setLineDash([7,6]);x.lineDashOffset=-tm*.02;tr(ip,n,true);x.stroke();x.setLineDash([]);
 x.globalAlpha=1;x.lineWidth=2.8;x.strokeStyle=col;x.shadowBlur=14;tr(0,ip,true);x.stroke();x.lineWidth=1;x.strokeStyle=pale;x.shadowBlur=0;tr(0,ip,true);x.stroke();
 x.fillStyle=pale;x.shadowColor=col;x.shadowBlur=12;for(let k=0;k<26;k++){const i=Math.floor(((tm*.00007+k/26)%1)*n);if(cut(i)||cut(Math.min(n,i+1)))continue;x.globalAlpha=.4+.6*(k%4)/3;x.beginPath();x.arc(P[i].x,P[i].y,1.6+(k%3)*.6,0,7);x.fill()}
 x.globalAlpha=1;const pu=1+.25*Math.sin(tm*.006),A=P[0],B=P[n];x.lineWidth=1.5;x.strokeStyle=col;x.beginPath();x.arc(A.gx,A.gy,4,0,7);x.stroke();x.beginPath();x.arc(B.gx,B.gy,7*pu,0,7);x.stroke();x.beginPath();x.arc(B.gx,B.gy,2.5,0,7);x.fillStyle=col;x.fill();
 x.shadowBlur=0;x.font='600 11px ui-monospace,Menlo,monospace';x.fillStyle=pale;x.textBaseline='middle';x.fillText('DEST '+C[f.b][2]+' · '+Math.round((1-f.p)*f.km).toLocaleString()+' km (sim)',B.gx+12,B.gy-10);x.fillText('ORG '+C[f.a][2],A.gx+8,A.gy+12);
 const q=P[ip],q2=P[ip+1],ang=cut(ip+1)?f.hdg:Math.atan2(q2.x-q.x,-(q2.y-q.y));
 x.strokeStyle=col;x.globalAlpha=.5;x.beginPath();x.moveTo(q.gx,q.gy);x.lineTo(q.x,q.y);x.stroke();x.globalAlpha=1;
 x.save();x.translate(q.x,q.y);x.rotate(ang);x.scale(9,9);x.beginPath();PS.forEach((p,i)=>i?x.lineTo(p[0],-p[1]):x.moveTo(p[0],-p[1]));x.closePath();x.fillStyle=pale;x.shadowColor=col;x.shadowBlur=14;x.fill();x.restore();
 x.shadowBlur=0;x.fillStyle=pale;x.fillText(f.no+' · '+f.lat.toFixed(2)+'°, '+f.lon.toFixed(2)+'°',q.x+14,q.y-14);x.restore()}
// ===== C. Mountain data (summit elevations & coordinates: published survey values; base/width = estimates) =====
const MT=[
{n:'Mount Everest',c:'Nepal / China (Tibet)',e:8848.86,r:'Mahalangur Himal, Himalayas',la:27.9881,lo:86.925,b:5300,w:20,s:2,j:1.1,sl:5600,d:'Earth’s highest mountain above sea level, height from the 2020 Nepal–China joint survey.'},
{n:'K2',c:'Pakistan / China',e:8611,r:'Karakoram',la:35.8825,lo:76.5133,b:4650,w:18,s:7,j:1.3,sl:5200,d:'Second-highest mountain on Earth, a steep pyramid above the Baltoro Glacier.'},
{n:'Kangchenjunga',c:'Nepal / India',e:8586,r:'Kangchenjunga Himal, Himalayas',la:27.7025,lo:88.1475,b:5000,w:24,s:11,j:1,sl:5200,d:'Third-highest mountain, a massif with five summits on the Nepal–Sikkim border.'},
{n:'Lhotse',c:'Nepal / China (Tibet)',e:8516,r:'Mahalangur Himal, Himalayas',la:27.9617,lo:86.9333,b:5300,w:14,s:5,j:1.2,sl:5600,d:'Fourth-highest mountain, linked to Everest by the South Col.'},
{n:'Makalu',c:'Nepal / China (Tibet)',e:8485,r:'Mahalangur Himal, Himalayas',la:27.8897,lo:87.0886,b:4900,w:16,s:13,j:1.2,sl:5500,d:'Fifth-highest mountain, a distinctive four-sided pyramid.'},
{n:'Cho Oyu',c:'Nepal / China (Tibet)',e:8188,r:'Mahalangur Himal, Himalayas',la:28.0942,lo:86.6608,b:5000,w:18,s:17,j:.8,sl:5600,d:'Sixth-highest mountain, with a comparatively gentle northwest face.'},
{n:'Denali',c:'United States (Alaska)',e:6190,r:'Alaska Range',la:63.0692,lo:-151.007,b:700,w:30,s:19,j:.9,sl:1800,d:'Highest peak in North America, with one of the largest base-to-summit rises on land.'},
{n:'Aconcagua',c:'Argentina',e:6961,r:'Andes (Principal Cordillera)',la:-32.6532,lo:-70.0109,b:3500,w:22,s:23,j:.8,sl:4800,d:'Highest mountain outside Asia.'},
{n:'Kilimanjaro',c:'Tanzania',e:5895,r:'Eastern Rift (volcanic massif)',la:-3.0674,lo:37.3556,b:900,w:60,s:29,j:.35,sl:5000,vol:1,d:'Africa’s highest peak, a dormant stratovolcano; Uhuru Peak sits on the Kibo crater rim.'},
{n:'Mont Blanc',c:'France / Italy',e:4805.59,r:'Graian Alps',la:45.8326,lo:6.8652,b:1050,w:20,s:31,j:1.1,sl:2800,d:'Highest mountain in the Alps and Western Europe.'}];
const hs=(i,j,s)=>{const h=Math.sin(i*127.1+j*311.7+s*74.7)*43758.5453;return h-Math.floor(h)},
vn=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return(hs(i,j,s)*(1-a)+hs(i+1,j,s)*a)*(1-b)+(hs(i,j+1,s)*(1-a)+hs(i+1,j+1,s)*a)*b},
fbm=(x,y,s,o,rg)=>{let a=.5,f=1,t=0;for(let k=0;k<o;k++){let n=vn(x*f,y*f,s+k*7);if(rg)n=1-Math.abs(2*n-1);t+=a*n;a*=.5;f*=2.03}return t};
function terr(N,m){const H=new Float32Array(N*N),s=m.s,sat=[];let mx=0,bi=0;for(let k=0;k<5;k++){const a=hs(k,1,s)*6.283,d=.2+hs(k,2,s)*.35;sat.push([Math.cos(a)*d,Math.sin(a)*d,.3+hs(k,3,s)*.35,.07+hs(k,4,s)*.07])}
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/(N-1)*2-1,z=j/(N-1)*2-1,wx=x+.16*(fbm(x*2.5+3,z*2.5,s,3)-.5),wz=z+.16*(fbm(x*2.5,z*2.5+9,s,3)-.5),r=Math.hypot(wx,wz);let p;
  if(m.vol){p=Math.pow(Math.max(0,1-r/.85),1.25);if(r<.1)p-=.12*(1-r/.1);p=Math.max(p,0)*(.8+.4*fbm(wx*4,wz*4,s,4))}
  else{p=Math.exp(-r*r/.075);for(const q of sat)p=Math.max(p,q[2]*Math.exp(-((wx-q[0])**2+(wz-q[1])**2)/q[3]));p=p*(.45+.95*fbm(wx*5,wz*5,s+3,6,1)*m.j)+.1*fbm(wx*2,wz*2,s,4)*Math.exp(-r*r*1.5)}
  const e=Math.max(0,Math.min(1,(1-Math.hypot(x,z))/.25));p*=e*e*(3-2*e);H[j*N+i]=p;if(p>mx){mx=p;bi=j*N+i}}
 for(let k=0;k<H.length;k++)H[k]/=mx;H.peak=bi;return H}
function mtGeo(N,m,sz,rel,gl){const H=terr(N,m),g=new THREE.PlaneGeometry(sz,sz,N-1,N-1);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=new Float32Array(p.count*3);
 for(let k=0;k<p.count;k++)p.setY(k,H[k]*rel);g.computeVertexNormals();const nr=g.attributes.normal;
 for(let k=0;k<p.count;k++){const el=m.b+H[k]*(m.e-m.b),sl=gl?0:1-nr.getY(k),nz=fbm(p.getX(k)*(gl?9:.8),p.getZ(k)*(gl?9:.8),m.s+50,3),
  sn=Math.min(1,Math.max(0,(el-m.sl+(nz-.5)*700)/500))*(1-Math.min(1,Math.max(0,(sl-.12)/.25))),lo=m.vol?[.3,.36,.2]:m.b>2500?[.42,.38,.33]:[.28,.34,.2],
  t=Math.min(1,Math.max(0,(el-m.b)/1200)),rk=.22+.3*nz+.1*Math.sin(el*.03+nz*9);
  let r=lo[0]*(1-t)+rk*t*1.05,q=lo[1]*(1-t)+rk*.95*t,b=lo[2]*(1-t)+rk*.9*t;r+=(.93-r)*sn;q+=(.96-q)*sn;b+=(1-b)*sn;col[k*3]=r;col[k*3+1]=q;col[k*3+2]=b}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));const pk=H.peak;g.userData.pk=[p.getX(pk),p.getZ(pk)];return g}
// globe markers
const MG=new THREE.Group();G.add(MG);let mOn=true;const mLab=[];
MT.forEach(m=>{const u=V(m.la,m.lo),hG=.014+.032*m.e/8849,g=new THREE.Mesh(mtGeo(40,m,.055,hG,true),new THREE.MeshPhongMaterial({vertexColors:true,shininess:6}));
 g.quaternion.setFromUnitVectors(UP,u);g.position.copy(u).multiplyScalar(.999);MG.add(g);
 const pr=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),new THREE.MeshBasicMaterial({visible:false}));pr.position.copy(u).multiplyScalar(1.014);pr.userData.m=m;MG.add(pr);m.px=pr;
 const sp=mkSp(0xffffff,.035);sp.position.copy(u).multiplyScalar(1+hG+.008);MG.add(sp);m.sp=sp;m.u=u;
 const d=document.createElement('div');d.className='mlab';d.textContent='▲ '+m.n+' · '+Math.round(m.e).toLocaleString()+' m';document.body.appendChild(d);mLab.push(d)});
$('#bm').onclick=()=>{mOn=!mOn;$('#bm').classList.toggle('on',mOn);MG.visible=mOn};
function pickM(e){if(window.mtOpen||!mOn)return false;
 if(is2d){let b=null,bd=16;MT.forEach(m=>{const d=Math.hypot(m.sx-e.clientX,m.sy-e.clientY);if(d<bd){bd=d;b=m}});if(b){openMt(b);return true}return false}
 const r=R.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),cam);
 const h=ray.intersectObjects(MT.map(m=>m.px),false)[0];if(!h)return false;const g=ray.intersectObject(globe)[0];if(g&&g.distance<h.distance-.02)return false;openMt(h.object.userData.m);return true}
function mtDraw2d(x,ox,oy,mw,mh){if(!mOn)return;const col=earthOn?'#fff':'#39ff88';x.save();x.font='600 11px -apple-system,Inter,sans-serif';x.textBaseline='middle';
 MT.forEach(m=>{m.sx=ox+(m.lo+180)/360*mw;m.sy=oy+(90-m.la)/180*mh;x.fillStyle=col;x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.moveTo(m.sx,m.sy-8);x.lineTo(m.sx+6,m.sy+3);x.lineTo(m.sx-6,m.sy+3);x.closePath();x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(m.sx,m.sy-8);x.lineTo(m.sx+2.2,m.sy-3.5);x.lineTo(m.sx-2.2,m.sy-3.5);x.fill();
  if(showL&&mw>1000&&m.e>8500&&m.n=='Mount Everest'||showL&&mw>600&&m.e<8300||m.n=='K2'){x.shadowBlur=0;x.fillStyle='#fff';x.fillText(m.n,m.sx+9,m.sy-6)}});x.restore()}
const _mv=new THREE.Vector3();
function mtLabels(){const pl=[];mLab.forEach((d,i)=>{const m=MT[i];let ok=mOn&&!is2d&&!mOpen&&!shOpen&&dist<2.5;if(ok){_mv.copy(m.u).multiplyScalar(1.05).applyMatrix4(G.matrixWorld);ok=_mv.dot(cam.position)>_mv.lengthSq()+.02;_mv.project(cam);
  var X=(_mv.x+1)/2*innerWidth+8,Y=(1-_mv.y)/2*innerHeight-18;ok=ok&&Y>90&&Y<innerHeight-100&&X>0&&X<innerWidth-150&&!pl.some(p=>Math.abs(p[0]-X)<150&&Math.abs(p[1]-Y)<15)}
 if(ok){pl.push([X,Y]);d.style.display='block';d.style.transform='translate3d('+X+'px,'+Y+'px,0)'}else d.style.display='none';
 m.sp.scale.setScalar(.03+.006*Math.sin(performance.now()*.005+i))})}
// ===== D. Full-screen mountain experience =====
let R3,S3,cam3,mG,mOpen=false,mCur=null,M3={th:.8,ph:.5,rad:90},MTo={th:.8,ph:1.1,rad:30},mAuto=true,mIdle=0,mSz=48,mRel=3.5,mTg=new THREE.Vector3(),mCl,mSun;window.mtOpen=false;
function mt3init(){if(R3)return;R3=new THREE.WebGLRenderer({canvas:$('#mtc'),antialias:true});R3.outputEncoding=THREE.sRGBEncoding;R3.toneMapping=THREE.ACESFilmicToneMapping;R3.toneMappingExposure=1.05;R3.shadowMap.enabled=true;R3.shadowMap.type=THREE.PCFSoftShadowMap;
 S3=new THREE.Scene();cam3=new THREE.PerspectiveCamera(38,1,.5,1200);
 const k=mc(16,256),x=k.getContext('2d'),g=x.createLinearGradient(0,0,0,256);[[0,'#16315f'],[.55,'#6fa0d8'],[.85,'#d9e6f2'],[1,'#f3dcc2']].forEach(a=>g.addColorStop(a[0],a[1]));x.fillStyle=g;x.fillRect(0,0,16,256);
 const sk=new THREE.CanvasTexture(k);sk.encoding=THREE.sRGBEncoding;S3.background=sk;S3.fog=new THREE.FogExp2(0xbfd2e6,.006);
 S3.add(new THREE.HemisphereLight(0xcfe3ff,0x4a4036,.8));mSun=new THREE.DirectionalLight(0xfff0dc,2.4);mSun.castShadow=true;mSun.shadow.mapSize.set(2048,2048);mSun.shadow.bias=-.0004;mSun.shadow.normalBias=.06;S3.add(mSun,mSun.target);
 const bc=mc(256,256),bx=bc.getContext('2d');bx.fillStyle='#777';bx.fillRect(0,0,256,256);for(let i=0;i<900;i++){const px=Math.random()*256,py=Math.random()*256,r=2+Math.random()*14,q=bx.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,Math.random()<.5?'rgba(255,255,255,.35)':'rgba(0,0,0,.35)');q.addColorStop(1,'rgba(128,128,128,0)');bx.fillStyle=q;bx.fillRect(px-r,py-r,2*r,2*r)}
 const bt=new THREE.CanvasTexture(bc);bt.wrapS=bt.wrapT=THREE.RepeatWrapping;bt.repeat.set(26,26);mt3init.bt=bt;
 const cc2=mc(256,256),cx=cc2.getContext('2d');for(let i=0;i<70;i++){const px=Math.random()*256,py=Math.random()*256,r=20+Math.random()*40,q=cx.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,'rgba(255,255,255,.5)');q.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=q;cx.fillRect(px-r,py-r,2*r,2*r)}
 const ct2=new THREE.CanvasTexture(cc2);ct2.wrapS=ct2.wrapT=THREE.RepeatWrapping;ct2.repeat.set(4,4);mCl=new THREE.Mesh(new THREE.PlaneGeometry(700,700).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:ct2,transparent:true,opacity:.55,depthWrite:false,fog:false}));S3.add(mCl);
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:0x6a665a,roughness:1}));gr.position.y=-.05;gr.receiveShadow=true;S3.add(gr);
 const c=R3.domElement;let pd=0;const P=new Map();
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);P.set(e.pointerId,e);mIdle=0;if(P.size==2){const[a,b]=[...P.values()];pd=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}});
 c.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;mIdle=0;if(P.size==2){P.set(e.pointerId,e);const[a,b]=[...P.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);MTo.rad=mClamp(MTo.rad*pd/d);pd=d;return}
  MTo.th-=(e.clientX-p.clientX)*.006;MTo.ph=Math.max(.2,Math.min(1.5,MTo.ph-(e.clientY-p.clientY)*.005));P.set(e.pointerId,e)});
 const up=e=>P.delete(e.pointerId);c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);c.addEventListener('wheel',e=>{e.preventDefault();mIdle=0;MTo.rad=mClamp(MTo.rad*(1+e.deltaY*.0012))},{passive:false})}
const mClamp=r=>Math.max(mRel*1.3,Math.min(mSz*1.5,r));
function mtBuild(m){if(mG){mG.traverse(o=>o.geometry&&o.geometry.dispose());S3.remove(mG)}mSz=Math.max(30,m.w*2.4);mRel=(m.e-m.b)/1000;
 const g=mtGeo(230,m,mSz,mRel,false),t=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92,metalness:0,bumpMap:mt3init.bt,bumpScale:2.2}));t.castShadow=t.receiveShadow=true;mG=new THREE.Group();mG.add(t);S3.add(mG);
 const[px,pz]=g.userData.pk;m.pkx=px;m.pkz=pz;mTg.set(0,mRel*.42,0);const h=mSz*.62;Object.assign(mSun.shadow.camera,{left:-h,right:h,top:h,bottom:-h,near:1,far:mSz*4});mSun.shadow.camera.updateProjectionMatrix();
 mSun.position.set(mSz*.9,mSz*.8,mSz*.55);mSun.target.position.set(0,0,0);mCl.position.y=mRel*.3;S3.fog.density=.28/mSz;
 const rest=Math.max(mRel*3.2,m.w*1.6);M3={th:m.s,ph:.4,rad:mSz*2.3};MTo={th:m.s+.9,ph:1.12,rad:rest};mIdle=0;mAuto=true;$('#mAu').classList.add('on');
 const f=v=>v.toLocaleString('en',{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2}),dg=(v,a,b)=>Math.abs(v).toFixed(4)+'° '+(v<0?b:a),tg=(x,y)=>`<span class="tg2 ${y?'tv':'te'}">${y?'VERIFIED':'ESTIMATED'}</span>`,
 row=(a,b,v)=>`<div class="kv"><span>${a}</span><span>${b}${tg(0,v)}</span></div>`;
 $('#mtn').textContent=m.n;$('#mtr').textContent=m.r;
 $('#mtp').innerHTML=`<h4>MOUNTAIN PROFILE</h4><h2>${m.n}</h2><p>${m.d}</p>`+row('Elevation',f(m.e)+' m<br>'+Math.round(m.e*3.28084).toLocaleString()+' ft',1)+row('Country',m.c,1)+row('Range',m.r,1)+row('Coordinates',dg(m.la,'N','S')+'<br>'+dg(m.lo,'E','W'),1)
 +row('Base elevation (model)','≈ '+f(m.b)+' m',0)+row('Relief above base','≈ '+f(Math.round(m.e-m.b))+' m',0)+row('Approx. width','≈ '+m.w+' km',0)+row('Base footprint','≈ '+m.w+' × '+m.w+' km',0)
 +`<p style="font-size:11px">Summit elevation and coordinates are published survey values. Base level, width and footprint are approximations. The 3D terrain is procedurally generated and scaled so the summit matches the true elevation; it is not a survey DEM.</p>`}
function openMt(m){if(mOpen)return;mOpen=true;mCur=m;select(null);const gl=!is2d;
 if(gl){follow=false;const v=V(m.la,m.lo);fy=Math.atan2(-v.x,v.z);fx=Math.atan2(v.y,Math.hypot(v.x,v.z));focusPt=1;tdist=1.45}
 setTimeout(()=>{mt3init();R3.setPixelRatio(Math.min(devicePixelRatio,2));mtBuild(m);const o=$('#mt');o.style.display='block';void o.offsetWidth;window.mtOpen=true;document.body.classList.add('shOn');$('#ctl').style.visibility='hidden';requestAnimationFrame(()=>o.classList.add('on'))},gl?650:0)}
function closeMt(){if(!mOpen)return;$('#mt').classList.remove('on');setTimeout(()=>{$('#mt').style.display='none';mOpen=false;window.mtOpen=false;document.body.classList.remove('shOn');$('#ctl').style.visibility='';focusPt=null;if(!is2d)tdist=2.6},950)}
$('#mX').onclick=closeMt;$('#mAu').onclick=()=>{mAuto=!mAuto;$('#mAu').classList.toggle('on',mAuto)};$('#mRe').onclick=()=>{MTo.rad=Math.max(mRel*3.2,mCur.w*1.6);MTo.ph=1.12;mIdle=0};
addEventListener('keydown',e=>{if(e.key=='Escape')closeMt()});
const _rv=new THREE.Vector3();
function mtTick(t,dt){mtLabels();if(!mOpen||!R3||!window.mtOpen&&!$('#mt').classList.contains('on'))return;
 if(R3.domElement.width!==Math.floor(innerWidth*R3.getPixelRatio())){R3.setSize(innerWidth,innerHeight,false);cam3.aspect=innerWidth/innerHeight;cam3.updateProjectionMatrix()}
 mIdle+=dt;if(mAuto&&mIdle>2.5)MTo.th+=dt*.09;const k=1-Math.pow(.05,dt);M3.th+=(MTo.th-M3.th)*k;M3.ph+=(MTo.ph-M3.ph)*k;M3.rad+=(MTo.rad-M3.rad)*k;mCl.rotation.y+=dt*.004;
 cam3.position.set(mTg.x+M3.rad*Math.sin(M3.ph)*Math.sin(M3.th),mTg.y+M3.rad*Math.cos(M3.ph),mTg.z+M3.rad*Math.sin(M3.ph)*Math.cos(M3.th));cam3.lookAt(mTg);R3.render(S3,cam3);ruler()}
function ruler(){const m=mCur,W=innerWidth,Hh=innerHeight,pw=W>900?348:0,RX=W>900?W-pw-150:W-120,pj=y=>{_rv.set(m.pkx,y,m.pkz).project(cam3);return[(_rv.x+1)/2*W,(1-_rv.y)/2*Hh]},
 top=pj(mRel),bot=pj(0),f=v=>v.toLocaleString('en',{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2});let s=`<defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#4fd8ff"/></linearGradient></defs>`;
 s+=`<g stroke="rgba(255,255,255,.55)" stroke-dasharray="3 4"><line x1="${top[0]}" y1="${top[1]}" x2="${RX}" y2="${top[1]}"/><line x1="${bot[0]}" y1="${bot[1]}" x2="${RX}" y2="${bot[1]}"/></g>`;
 s+=`<line x1="${RX}" y1="${top[1]}" x2="${RX}" y2="${bot[1]}" stroke="url(#rg)" stroke-width="2" style="filter:drop-shadow(0 0 4px #4fd8ff)"/>`;
 for(let e=Math.ceil(m.b/1000)*1000;e<m.e;e+=1000){const y=pj((e-m.b)/1000)[1];s+=`<line x1="${RX-5}" y1="${y}" x2="${RX+5}" y2="${y}" stroke="#bfefff"/><text class="sm" x="${RX-9}" y="${y+3}" text-anchor="end">${e/1000} km</text>`}
 s+=`<g stroke="#fff" stroke-width="2"><line x1="${RX-10}" y1="${top[1]}" x2="${RX+10}" y2="${top[1]}"/><line x1="${RX-10}" y1="${bot[1]}" x2="${RX+10}" y2="${bot[1]}"/></g><circle cx="${top[0]}" cy="${top[1]}" r="4" fill="#fff"/><circle cx="${bot[0]}" cy="${bot[1]}" r="3.5" fill="#4fd8ff"/>`;
 s+=`<text class="sm" x="${RX+14}" y="${top[1]-22}">SUMMIT · ABOVE SEA LEVEL</text><text class="big" x="${RX+14}" y="${top[1]+4}">${f(m.e)} m</text>`;
 s+=`<text x="${RX+14}" y="${bot[1]+4}">BASE ≈ ${f(m.b)} m</text><text class="sm" x="${RX+14}" y="${bot[1]+17}">estimated base level</text>`;
 s+=`<text class="sm" x="${RX+14}" y="${(top[1]+bot[1])/2+3}">↕ ≈ ${f(Math.round(m.e-m.b))} m relief</text>`;$('#mrl').innerHTML=s}

/* ===== original script block ===== */

(function(){
const cl=x=>Math.max(0,Math.min(1,x)),sm=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)},mx=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],nf=(v,d)=>v.toLocaleString('en',{maximumFractionDigits:d==null?2:d});
let sty='re';const CT={value:0},GR=new THREE.Color(0x39ff88),AM=new THREE.Color(0xffc24a),GL=new THREE.Color(0xffd27a);
// ---------- textures ----------
const rk0=(()=>{const c=mc(256,256),x=c.getContext('2d'),im=x.createImageData(256,256);for(let j=0;j<256;j++)for(let i=0;i<256;i++){const a=fbm(i/32,j/32,5,5,0),r=fbm(i/18,j/18,9,4,1),v=.36+.5*a+.3*r*r,k=(cl(v)*255)|0,o=(j*256+i)*4;im.data[o]=im.data[o+1]=im.data[o+2]=k;im.data[o+3]=255}x.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.anisotropy=8;return t})();
const rkG=rk0.clone(),rkB=rk0.clone();rkG.needsUpdate=rkB.needsUpdate=true;rkG.repeat.set(5,5);rkB.repeat.set(28,28);
const gridT=(()=>{const c=mc(256,256),x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,256,256);x.strokeStyle='#39ff88';x.lineWidth=3;x.strokeRect(0,0,256,256);x.strokeStyle='rgba(57,255,136,.35)';x.lineWidth=1;x.beginPath();x.moveTo(128,0);x.lineTo(128,256);x.moveTo(0,128);x.lineTo(256,128);x.stroke();const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(140,140);t.anisotropy=8;return t})();
const skyC=(()=>{const k=mc(16,256),x=k.getContext('2d'),g=x.createLinearGradient(0,0,0,256);[[0,'#000302'],[.6,'#03160c'],[1,'#0a3a22']].forEach(a=>g.addColorStop(a[0],a[1]));x.fillStyle=g;x.fillRect(0,0,16,256);const t=new THREE.CanvasTexture(k);t.encoding=THREE.sRGBEncoding;return t})();
// ---------- cyber material (contours + grid + scan + rim, lit by scene lights) ----------
function cyMat(uK,uG,uH){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.4});
 m.onBeforeCompile=sh=>{sh.uniforms.uT=CT;sh.uniforms.uK={value:uK};sh.uniforms.uG={value:uG};sh.uniforms.uH={value:uH};
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;uniform float uT,uK,uG,uH;').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 {float h=vP.y*uK;float fw=max(fwidth(h),.0001);float cl=(1.-smoothstep(0.,fw*1.4,.5-abs(fract(h)-.5)))*(1.-smoothstep(.25,.5,fw));
 vec2 q=vP.xz*uG;vec2 gw=max(fwidth(q),vec2(.0001));vec2 gd=.5-abs(fract(q)-.5);vec2 gv=1.-smoothstep(vec2(0.),gw*1.2,gd);float gl=max(gv.x,gv.y)*(1.-smoothstep(.25,.5,max(gw.x,gw.y)));
 float hn=clamp(vP.y/uH,0.,1.);float bd=(hn-fract(uT*.1)*1.25+.1)*12.;float band=exp(-bd*bd);
 float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);vec3 G=vec3(.08,1.,.42);
 totalEmissiveRadiance+=G*(cl*(.3+.8*hn)+gl*.1+band*.3+fr*.65);}`)};return m}
// ---------- terrain colouring ----------
function mtCols(g,m,rel,cy,big){const p=g.attributes.position,nr=g.attributes.normal,n=p.count,Q=Math.round(Math.sqrt(n)),o=new Float32Array(n*3),H=new Float32Array(n),sz=Math.abs(p.getX(0))*2,tl=m.sl-900;
 for(let k=0;k<n;k++)H[k]=p.getY(k)/rel;
 for(let k=0;k<n;k++){const i=k%Q,j=(k/Q)|0,h=H[k],c=(H[j*Q+Math.max(0,i-1)]+H[j*Q+Math.min(Q-1,i+1)]+H[Math.max(0,j-1)*Q+i]+H[Math.min(Q-1,j+1)*Q+i])/4-h,cav=Math.max(-.45,Math.min(.45,c*Q*.35));
  if(cy){const q=.8+cav*.9;o[k*3]=.004;o[k*3+1]=(.018+.07*h)*q;o[k*3+2]=(.01+.035*h)*q;continue}
  const u=p.getX(k)/sz+.5,w=p.getZ(k)/sz+.5,n1=fbm(u*26,w*26,m.s+50,4),n2=fbm(u*7,w*7,m.s+90,3),el=m.b+h*(m.e-m.b),sl=1-nr.getY(k),st=.9+.1*Math.sin(el*.035+n1*9);
  let c3=mx(mx([.09,.2,.08],[.24,.32,.13],n2),[.38,.35,.2],sm(tl-300,tl+300,el));
  const rk=mx([.42,.36,.3],[.5,.49,.47],n2).map(v=>v*(.72+.5*n1)*st);c3=mx(c3,rk,sm(tl+200,tl+800,el));
  c3=mx(c3,[.25,.23,.22].map(v=>v*(.8+.4*n1)),sm(.38,.65,sl));
  const sn=sm(0,1,(el-(m.sl+(n1-.5)*650))/450)*(1-sm(.3,.58,sl))*(m.vol?.9:1);c3=mx(c3,[.95,.97,1],sn);
  const q=1+cav*.85;c3=c3.map(v=>{v=Math.min(1,v*q);return big?v*v:v*1.12});o[k*3]=c3[0];o[k*3+1]=c3[1];o[k*3+2]=c3[2]}
 return o}
// ---------- globe mountains ----------
MG.children.filter(o=>o.geometry&&o.geometry.attributes&&o.geometry.attributes.color).forEach(o=>{o.visible=false;o.geometry.dispose()});
MT.forEach(m=>m.du=V(m.la,m.lo));
for(let it=0;it<60;it++)for(let i=0;i<MT.length;i++)for(let j=i+1;j<MT.length;j++){const a=MT[i].du,b=MT[j].du,ang=a.angleTo(b);if(ang<.1){const d=new THREE.Vector3().subVectors(b,a);if(d.lengthSq()<1e-12)d.set(Math.random()-.5,Math.random()-.5,Math.random()-.5);d.normalize();const s=(.1-ang)*.5+.002;a.addScaledVector(d,-s).normalize();b.addScaledVector(d,s).normalize()}}
const SZ=.1,mReal=new THREE.MeshStandardMaterial({vertexColors:true,map:rkG,bumpMap:rkG,bumpScale:.0045,roughness:.95});
function gGeo(m,cy){const g=mtGeo(56,m,SZ,m.hG,true);g.setAttribute('color',new THREE.BufferAttribute(mtCols(g,m,m.hG,cy,false),3));const p=g.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,p.getY(k)+Math.sqrt(Math.max(0,1-x*x-z*z))-1+.0006)}return g}
MT.forEach((m,i)=>{m.hG=.028+.062*m.e/8849;[m.dla,m.dlo]=LL(m.du);m.u=m.du;const q=new THREE.Quaternion().setFromUnitVectors(UP,m.du);
 m.gR=new THREE.Mesh(gGeo(m,false),mReal);m.gC=new THREE.Mesh(gGeo(m,true),cyMat(10/m.hG,10/SZ,m.hG));
 [m.gR,m.gC].forEach(o=>{o.quaternion.copy(q);o.position.copy(m.du);MG.add(o)});
 m.bl=new THREE.Mesh(new THREE.PlaneGeometry(.17,.17).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:shT,transparent:true,opacity:.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.bl.quaternion.copy(q);m.bl.position.copy(m.du).multiplyScalar(1.0008);m.bl.renderOrder=2;MG.add(m.bl);
 const pts=[];for(let k=0;k<72;k++){const a=k/72*6.2832,r=.054;pts.push(new THREE.Vector3(Math.cos(a)*r,Math.sqrt(1-r*r)-1+.001,Math.sin(a)*r))}
 m.rg=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x39ff88,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false}));m.rg.quaternion.copy(q);m.rg.position.copy(m.du);m.rg.renderOrder=12;MG.add(m.rg);
 m.px.position.copy(m.du).multiplyScalar(1+m.hG*.7);m.px.scale.setScalar(2.4);m.sp.position.copy(m.du).multiplyScalar(1+m.hG+.014);m.sp.scale.setScalar(.05);
 mLab[i].innerHTML='<i>▲</i>'+m.n+'<u>'+nf(Math.round(m.e),0)+' m</u>'});
mtLabels=function(){const pl=[],T=performance.now();mLab.forEach((d,i)=>{const m=MT[i];let ok=mOn&&!is2d&&!mOpen&&!shOpen&&dist<3.1,X,Y;
 if(ok){_mv.copy(m.u).multiplyScalar(1+m.hG+.02).applyMatrix4(G.matrixWorld);ok=_mv.dot(cam.position)>_mv.lengthSq()+.02;_mv.project(cam);X=(_mv.x+1)/2*innerWidth+10;Y=(1-_mv.y)/2*innerHeight-26;ok=ok&&Y>90&&Y<innerHeight-100&&X>0&&X<innerWidth-190&&!pl.some(p=>Math.abs(p[0]-X)<175&&Math.abs(p[1]-Y)<26)}
 if(ok){pl.push([X,Y]);d.style.display='block';d.style.transform='translate3d('+X+'px,'+Y+'px,0)'}else d.style.display='none';m.sp.scale.setScalar(.045+.008*Math.sin(T*.005+i))})};
// ---------- 2D map icons ----------
function pill(x,tx,ty,w,cy){x.beginPath();const h=11,r=h;x.moveTo(tx+r,ty-h);x.arcTo(tx+w,ty-h,tx+w,ty+h,r);x.arcTo(tx+w,ty+h,tx,ty+h,r);x.arcTo(tx,ty+h,tx,ty-h,r);x.arcTo(tx,ty-h,tx+w,ty-h,r);x.closePath();x.fillStyle=cy?'rgba(0,10,4,.9)':'rgba(4,12,22,.88)';x.fill();x.strokeStyle=cy?'rgba(57,255,136,.7)':'rgba(255,255,255,.3)';x.lineWidth=1;x.stroke()}
mtDraw2d=function(x,ox,oy,mw,mh){if(!mOn)return;const cy=sty=='cy',pl=[];x.save();x.font='700 12px Inter,system-ui,sans-serif';x.textBaseline='middle';x.lineJoin='round';
 MT.forEach(m=>{const X=m.sx=ox+(m.dlo+180)/360*mw,Y=m.sy=oy+(90-m.dla)/180*mh,s=9+6*m.e/8849;x.save();x.translate(X,Y);
  if(!cy){x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(0,2,s*1.1,s*.28,0,0,7);x.fill();const g=x.createLinearGradient(-s,0,s,0);g.addColorStop(0,'#c4b8a6');g.addColorStop(1,'#4d4439');x.beginPath();x.moveTo(0,-s*1.1);x.lineTo(-s,0);x.lineTo(s,0);x.closePath();x.fillStyle=g;x.fill();x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.moveTo(0,-s*1.1);x.lineTo(s,0);x.lineTo(s*.12,0);x.closePath();x.fill();
   x.fillStyle='#fff';x.beginPath();x.moveTo(0,-s*1.1);x.lineTo(-s*.4,-s*.42);x.lineTo(-s*.18,-s*.52);x.lineTo(0,-s*.36);x.lineTo(s*.2,-s*.52);x.lineTo(s*.4,-s*.42);x.closePath();x.fill();x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=1;x.beginPath();x.moveTo(-s,0);x.lineTo(0,-s*1.1);x.lineTo(s,0);x.stroke()}
  else{x.shadowColor='#39ff88';x.shadowBlur=10;x.beginPath();x.moveTo(0,-s*1.1);x.lineTo(-s,0);x.lineTo(s,0);x.closePath();x.fillStyle='rgba(0,12,5,.92)';x.fill();x.strokeStyle='#39ff88';x.lineWidth=1.6;x.stroke();x.shadowBlur=0;x.lineWidth=1;x.strokeStyle='rgba(57,255,136,.6)';x.beginPath();[.4,.75].forEach(h=>{const w=s*(1-h*s/(1.1*s)/1)*1;const hw=s*(1-h/1.1);x.moveTo(-hw,-h*s);x.lineTo(hw,-h*s)});x.stroke();x.fillStyle='#d9ffe8';x.beginPath();x.arc(0,-s*1.1,2,0,7);x.fill()}
  x.restore();
  if(showL&&(mw>700||m.e>8000)){const tx=m.n+' · '+nf(Math.round(m.e),0)+' m',tw=x.measureText(tx).width+18;let lx=X+s+6;const ly=Y-s*.45;if(lx+tw>ox+mw)lx=X-s-6-tw;if(!pl.some(r=>lx<r[0]+r[2]&&lx+tw>r[0]&&Math.abs(ly-r[1])<24)){pl.push([lx,ly,tw]);pill(x,lx,ly,tw,cy);x.fillStyle=cy?'#d2ffe4':'#fff';x.fillText(tx,lx+9,ly+.5)}}});x.restore()};
// ---------- full-screen mountain scene ----------
let skyR,hemi,gr,grR,grC;const _mi=mt3init;
mt3init=function(){const had=!!R3;_mi();if(had)return;skyR=S3.background;hemi=S3.children.find(o=>o.isHemisphereLight);gr=S3.children.find(o=>o.isMesh&&o.material.isMeshStandardMaterial);grR=gr.material;
 grC=new THREE.MeshStandardMaterial({color:0x010402,roughness:.9,emissive:0x39ff88,emissiveMap:gridT,emissiveIntensity:.5});const s=innerWidth>900?4096:2048;mSun.shadow.mapSize.set(s,s)};
function mtRestyle(){if(!R3||!mG||!mCur)return;const cy=sty=='cy',m=mCur,t=mG.children[0],g=t.geometry,U=g.userData;U.c=U.c||{};const key=cy?'c':'r';if(!U.c[key])U.c[key]=mtCols(g,m,mRel,cy,true);g.setAttribute('color',new THREE.BufferAttribute(U.c[key],3));
 t.userData.mt=t.userData.mt||{};if(!t.userData.mt[key])t.userData.mt[key]=cy?cyMat(14/mRel,14/mSz,mRel):new THREE.MeshStandardMaterial({vertexColors:true,map:rkB,bumpMap:rkB,bumpScale:mSz*.045,roughness:.95});t.material=t.userData.mt[key];
 S3.background=cy?skyC:skyR;S3.fog.color.setHex(cy?0x01110a:0xbfd2e6);S3.fog.density=(cy?.45:.28)/mSz;hemi.color.setHex(cy?0x1aff88:0xcfe3ff);hemi.groundColor.setHex(cy?0x001a0a:0x4a4036);hemi.intensity=cy?.45:.8;
 mSun.color.setHex(cy?0x6dffb0:0xfff0dc);mSun.intensity=cy?1.3:2.4;gr.material=cy?grC:grR;if(!cy)grR.color.setHex(m.b>2500?0x6b6659:0x56603f);mCl.visible=!cy;if(t.userData.d)t.userData.d.visible=cy;R3.toneMappingExposure=cy?1.2:1.05}
const _mb=mtBuild;
mtBuild=function(m){_mb(m);const t=mG.children[0],d=new THREE.Group(),n=600,pp=new Float32Array(n*3);for(let i=0;i<n;i++){pp[i*3]=(Math.random()-.5)*mSz;pp[i*3+1]=Math.random()*mRel*1.5;pp[i*3+2]=(Math.random()-.5)*mSz}
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pp,3));d.add(new THREE.Points(pg,new THREE.PointsMaterial({size:mSz*.012,map:gT,color:0x39ff88,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false})));
 const h=mSz/2,lm=new THREE.LineBasicMaterial({color:0x39ff88,transparent:true,opacity:.8});d.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([[-h,.06,-h],[h,.06,-h],[h,.06,h],[-h,.06,h]].map(a=>new THREE.Vector3(...a))),lm),
  new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(m.pkx,mRel,m.pkz),new THREE.Vector3(m.pkx,mRel*1.55,m.pkz)]),lm));
 const bs=mkSp(0x39ff88,mSz*.05);bs.position.set(m.pkx,mRel*1.55,m.pkz);d.add(bs);mG.add(d);t.userData.d=d;mtRestyle();mtPanel(m)};
// ---------- information panel ----------
const I={up:'<path d="M12 19V5M5 12l7-7 7 7"/>',base:'<path d="M3 20h18M6 20l6-12 6 12"/>',snow:'<path d="M12 2v20M4.9 7l14.2 10M4.9 17 19.1 7"/>',flag:'<path d="M5 22V4M5 4h13l-3 4 3 4H5"/>',pin:'<path d="M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',rng:'<path d="m3 20 6-11 4 6 2-3 6 8z"/>',cmp:'<circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6z"/>',sz:'<path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5"/>'},ic2=k=>'<svg viewBox="0 0 24 24">'+I[k]+'</svg>',FA={'Mount Everest':1953,K2:1954,Kangchenjunga:1955,Lhotse:1956,Makalu:1955,'Cho Oyu':1954,Denali:1913,Aconcagua:1897,Kilimanjaro:1889,'Mont Blanc':1786};
function sil(m){const P=[];let mv=0;for(let i=0;i<=48;i++){const x=i/48*2-1,y=Math.pow(Math.max(0,1-Math.abs(x)*.96),1.5)*(.62+.55*fbm(x*3.2+m.s,1.7,m.s,4,1));P.push([i*2.083,y]);mv=Math.max(mv,y)}
 const d=P.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+(38-p[1]/mv*34).toFixed(1)).join('');return `<svg class="pSil" viewBox="0 0 100 40" preserveAspectRatio="none"><defs><linearGradient id="psg" x1="0" y1="0" x2="0" y2="1"><stop class="s1" offset="0"/><stop class="s2" offset="1"/></linearGradient></defs><path d="${d}L100 40L0 40Z" fill="url(#psg)" opacity=".92"/><path class="l" d="${d}"/></svg>`}
function mtPanel(m){const rk=[...MT].sort((a,b)=>b.e-a.e).indexOf(m)+1,pc=Math.round(m.e/8848.86*100),dg=(v,a,b)=>Math.abs(v).toFixed(4)+'° '+(v<0?b:a),
 cd=(k,l,v,ok,w)=>`<div class="pC${w?' w':''}"><span>${ic2(k)}${l}<em class="${ok?'v':'e'}">${ok?'SURVEY':'EST.'}</em></span><b>${v}</b></div>`;
 $('#mtp').innerHTML=`<div class="pH"><div class="pEy"><i></i>MOUNTAIN PROFILE<em>#${rk} of ${MT.length}</em></div><h2>${m.n}</h2><div class="pSub">${ic2('pin')}${m.c}</div></div>
 <div class="pHero"><div class="pU"><button class="on" data-u="m">m</button><button data-u="ft">ft</button></div><div class="pBig" id="pBig" data-e="${m.e}">${nf(m.e)}<small>m</small></div><div class="pFt">above sea level · <span id="pAlt">${nf(Math.round(m.e*3.28084),0)} ft</span></div>${sil(m)}<div class="pCmp"><i style="width:${pc}%"></i></div><div class="pCm"><span>${pc}% of Everest’s height</span><span>≈ ${nf(Math.round(m.e-m.b),0)} m relief</span></div></div>
 <div class="pGrid">${cd('pin','Country',m.c,1,1)}${cd('rng','Range',m.r,1,1)}${cd('cmp','Coordinates',dg(m.la,'N','S')+' · '+dg(m.lo,'E','W'),1,1)}${cd('flag','First ascent',FA[m.n]||'—',1)}${cd('snow','Snowline','≈ '+nf(m.sl,0)+' m',0)}${cd('base','Base level','≈ '+nf(m.b,0)+' m',0)}${cd('sz','Footprint','≈ '+m.w+' × '+m.w+' km',0)}</div>
 <div class="pT">${m.d}</div><div class="pN">Summit elevation, coordinates, country and first-ascent year are published records. Base level, snowline and footprint are estimates, and the 3D terrain is procedurally generated and scaled to the true summit height — it is not a survey DEM.</div>`}
$('#mtp').addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(!b)return;const v=+$('#pBig').dataset.e,ft=b.dataset.u=='ft';$('#pBig').innerHTML=(ft?nf(Math.round(v*3.28084),0):nf(v))+'<small>'+(ft?'ft':'m')+'</small>';$('#pAlt').textContent=ft?nf(v)+' m':nf(Math.round(v*3.28084),0)+' ft';b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});
// ---------- style switch ----------
$('.mtb').insertAdjacentHTML('afterbegin','<button class="btn" data-sty="re">Natural</button><button class="btn" data-sty="cy">Cyber</button>');
function setSty(s){sty=s;document.body.classList.toggle('cy',s=='cy');const cy=s=='cy';MT.forEach(m=>{m.gR.visible=!cy;m.bl.visible=!cy;m.gC.visible=cy;m.rg.visible=cy;m.sp.material.color.setHex(cy?0x39ff88:0xffffff)});
 document.querySelectorAll('[data-sty]').forEach(b=>b.classList.toggle('on',b.dataset.sty==s));$('#bs').classList.toggle('on',cy);$('#bs span').textContent=cy?'Cyber':'Natural';mtRestyle()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sty]');if(b)setSty(b.dataset.sty)});$('#bs').onclick=()=>setSty(sty=='cy'?'re':'cy');setSty('re');
// ---------- flight routes: visible ribbons on both globes ----------
const RN=ARC+1,rbP=new Float32Array(N*RN*6),rbUV=new Float32Array(N*RN*4),rbPr=new Float32Array(N*RN*2),ix=[];
for(let i=0;i<N;i++)for(let k=0;k<RN;k++){const a=i*RN+k;rbUV[a*4]=rbUV[a*4+2]=k/ARC;rbUV[a*4+1]=0;rbUV[a*4+3]=1;if(k<ARC){const v=a*2;ix.push(v,v+1,v+2,v+1,v+3,v+2)}}
const rbG=new THREE.BufferGeometry();rbG.setAttribute('position',new THREE.BufferAttribute(rbP,3));rbG.setAttribute('uv',new THREE.BufferAttribute(rbUV,2));rbG.setAttribute('pr',new THREE.BufferAttribute(rbPr,1));rbG.setIndex(ix);
const rbM=new THREE.ShaderMaterial({uniforms:{t:{value:0},c:{value:new THREE.Color(0x39ff88)}},transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,
 vertexShader:'attribute float pr;varying vec2 v;varying float p;void main(){v=uv;p=pr;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 v;varying float p;uniform float t;uniform vec3 c;void main(){float e=1.-abs(v.y*2.-1.);float ed=smoothstep(0.,.6,e),core=smoothstep(.7,1.,e);float fl=step(v.x,p);float pu=pow(fract(v.x*7.-t*.6),5.);float br=fl*.3+(1.-fl)*(.6+1.1*pu);float nr=exp(-abs(v.x-p)*30.);vec3 col=c*(br*(.35+.65*ed)+core*.35)+vec3(1.)*nr*core*.5;gl_FragColor=vec4(col,ed);}'});
const rib=new THREE.Mesh(rbG,rbM);rib.frustumCulled=false;rib.renderOrder=12;G.add(rib);
const _a=new THREE.Vector3(),_b=new THREE.Vector3();
function rbUpd(f){const a=arcPts(f,ARC);for(let k=0;k<RN;k++){const pk=a[k];_a.subVectors(a[Math.min(k+1,ARC)],a[Math.max(k-1,0)]).normalize();_b.crossVectors(_a,pk).normalize().multiplyScalar(.0035);const o=(f.i*RN+k)*6;rbP[o]=pk.x+_b.x;rbP[o+1]=pk.y+_b.y;rbP[o+2]=pk.z+_b.z;rbP[o+3]=pk.x-_b.x;rbP[o+4]=pk.y-_b.y;rbP[o+5]=pk.z-_b.z}rbG.attributes.position.needsUpdate=true}
const _ur=updRoute;updRoute=function(f){_ur(f);rbUpd(f)};F.forEach(rbUpd);
G.children.find(o=>o.geometry===rgm).material.visible=false;const trl=G.children.find(o=>o.geometry===tg);trl.renderOrder=12;
trails=function(){let o=0;for(const f of F){const h=f.hist;if(!h.length||h[h.length-1].distanceTo(f.pos)>.006){h.push(f.pos.clone());if(h.length>TL-1)h.shift()}
 const pts=h.concat([f.pos]);for(let k=0;k<TL-1;k++){const ok=k<pts.length-1;for(let j=0;j<2;j++){const q=ok?pts[k+j]:pts[0],fd=ok?(k+j)/(pts.length-1):0;tp[o]=q.x;tp[o+1]=q.y;tp[o+2]=q.z;tc[o]=tc[o+1]=tc[o+2]=fd;o+=3}}}
 tg.attributes.position.needsUpdate=true;tg.attributes.color.needsUpdate=true;sg.attributes.position.needsUpdate=true};
// selected path: always drawn above Earth, thicker, warm colour on Earth
[fpT1,fpT2,fpGnd,fpPart,fpDst,fpOrg].forEach(o=>o.renderOrder=20);
fpBuild=function(f){fpKey=f.i+':'+f.a+':'+f.b;const pts=arcPts(f,120);fpCurve=new THREE.CatmullRomCurve3(pts);[fpT1,fpT2].forEach((m,i)=>{m.geometry.dispose();m.geometry=new THREE.TubeGeometry(fpCurve,240,i?.014:.0045,8)});
 fpGnd.geometry.dispose();fpGnd.geometry=new THREE.BufferGeometry().setFromPoints(pts.map(p=>p.clone().normalize().multiplyScalar(1.0015)));fpDst.position.copy(f.vb).multiplyScalar(1.012);fpOrg.position.copy(f.va).multiplyScalar(1.012);FP.visible=true};
const _ft=fpTick;fpTick=function(t,dt){_ft(t,dt);if(!sel)return;const e=ek>.5,c1=e?0xffb02e:0x39ff88,c2=e?0xfff3d0:0xd8ffe8;for(const m of[fpCore,fpGlow]){m.uniforms.c1.value.setHex(c1);m.uniforms.c2.value.setHex(c2)}
 fpGnd.material.color.setHex(c1);fpDst.material.color.setHex(c1);fpOrg.material.color.setHex(c1);fpPart.material.color.setHex(c2)};
// ---------- aircraft visibility ----------
F.forEach(f=>f.mesh.scale.setScalar(.0095));gN.opacity=.85;
const _sl=select;select=function(f){_sl(f);F.forEach(x=>x.mesh.scale.setScalar(x===f?.0115:.0095))};
// ---------- per-frame hook ----------
const _mt=mtTick;mtTick=function(t,dt){CT.value=t*.001;rbM.uniforms.t.value=t*.001;rbM.uniforms.c.value.lerpColors(GR,AM,ek);rib.visible=!sel;
 for(const f of F){const a=f.i*RN*2,p=Math.min(1,f.p);for(let k=0;k<RN*2;k++)rbPr[a+k]=p}rbG.attributes.pr.needsUpdate=true;trl.material.color.lerpColors(GR,GL,ek);gN.color.lerpColors(GR,AM,ek);
 _mt(t,dt);if(mOpen&&mG&&mG.children[0]&&mG.children[0].userData.d){const d=mG.children[0].userData.d;if(d.visible)d.children[0].rotation.y+=dt*.015}};
})();