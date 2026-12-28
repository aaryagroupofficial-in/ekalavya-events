(()=>{const T=THREE,c=document.getElementById('c'),R=new T.WebGLRenderer({canvas:c,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,1.6));R.shadowMap.enabled=true;R.outputEncoding=T.sRGBEncoding;
const S=new T.Scene();S.background=new T.Color(0x0a1c4a);S.fog=new T.Fog(0x0a1c4a,70,190);const C=new T.PerspectiveCamera(55,1,.1,400),V=new T.Group();S.add(V);
S.add(new T.HemisphereLight(0x6f86d6,0x20301a,.65));const d=new T.DirectionalLight(0xffc98a,.45);d.position.set(20,30,15);d.castShadow=true;Object.assign(d.shadow.camera,{left:-40,right:40,top:40,bottom:-40});S.add(d);
const M=(col,o={})=>new T.MeshStandardMaterial({color:col,roughness:.8,...o}),lawn=M(0x2f5a24),white=M(0xf4ead6,{side:T.DoubleSide,emissive:0x3a2a12}),gold=M(0xd9a52e,{metalness:.7,roughness:.35}),glow=M(0xffd58a,{emissive:0xffb347}),water=M(0x123a7a,{metalness:.8,roughness:.15}),stone=M(0xb9a78c);
const parts=[];function add(g,m,x,y,z,p=V){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
const box=(w,h,l,m,x,y,z,p)=>add(new T.BoxGeometry(w,h,l),m,x,y,z,p),cyl=(a,b,h,m,x,y,z,p)=>add(new T.CylinderGeometry(a,b,h,12),m,x,y,z,p),ball=(r,m,x,y,z,p)=>add(new T.SphereGeometry(r,8,6),m,x,y,z,p);
function group(){const g=new T.Group();V.add(g);parts.push(g);return g}
function light(x,y,z,i,r,p){const l=new T.PointLight(0xffb560,i,r);l.position.set(x,y,z);p.add(l)}
box(60,.4,80,lawn,0,-.2,0);box(70,.1,10,M(0x222630),0,-.3,46);
const flowers=[0xf6b7c8,0xffffff,0xc9244a,0xffa62b].map(k=>M(k,{emissive:k,emissiveIntensity:.12}));
function bloom(n,x,y,z,sx,sy,sz,p){const g=new T.IcosahedronGeometry(.22,0);for(let i=0;i<n;i++)add(g,flowers[i%4],x+(Math.random()-.5)*sx,y+(Math.random()-.5)*sy,z+(Math.random()-.5)*sz,p)}
// boundary lamps and palms
const P=group();for(let z=-38;z<=38;z+=6)for(const x of[-28,28]){cyl(.15,.25,4,M(0x6b4a2b),x,2,z,P);for(let a=0;a<6;a++){const f=box(2.2,.05,.5,lawn,x+Math.cos(a)*.9,4,z+Math.sin(a)*.9,P);f.rotation.set(0,-a,-.35)}ball(.18,glow,x*.95,.5,z+3,P)}
// water aisle
const A=group();box(3.4,.1,24,water,0,.05,2,A);for(let z=-9;z<=13;z+=2)for(const x of[-2.3,2.3]){bloom(9,x,.35,z,.9,.5,1.8,A);ball(.12,glow,x*.6,.25,z,A)}
// mandap
const m=group();box(11,.8,9,stone,0,.4,-17,m);for(const x of[-4,4])for(const z of[-20,-14]){cyl(.3,.35,5.5,gold,x,3.5,z,m);bloom(45,x,3.5,z,.8,5,.8,m)}box(9.4,.5,7.4,gold,0,6.4,-17,m);bloom(240,0,6.6,-17,10,1,8,m);cyl(0,2.5,2,gold,0,7.8,-17,m);cyl(.5,.6,.5,gold,0,1.1,-17,m);ball(.3,glow,0,1.6,-17,m);light(0,5,-17,1.6,18,m);
// draped lounge
const t=group();for(let z=-8;z<=16;z+=6){for(const x of[-19,-9]){cyl(.15,.15,5,white,x,2.5,z,t);cyl(.45,.2,3,white,x,1.6,z,t)}if(z<16)for(const x of[-16.5,-11.5]){const r=add(new T.PlaneGeometry(5.3,6,8,1),white,x,5.5,z+3,t),a=r.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,-.8*Math.cos(a.getX(i)/5.3*Math.PI));r.rotation.x=-Math.PI/2;r.scale.z=-1}cyl(.02,.02,1.2,gold,-14,5,z,t);for(let k=0;k<8;k++)ball(.14,glow,-14+Math.cos(k*.785)*.7,4.3,z+Math.sin(k*.785)*.7,t)}
for(let z=-5;z<=13;z+=6){for(const x of[-17,-11]){box(1.2,.6,3,white,x,.5,z,t);box(.3,1.4,3,white,x+(x<-14?-.6:.6),1,z,t)}cyl(.7,.5,.6,gold,-14,.3,z,t);light(-14,3.8,z,.7,10,t)}
// stage and dance floor
const s=group();box(12,1,6,M(0x1a1030),16,.5,-10,s);box(12,6,.4,M(0x2b1650,{emissive:0x1d0c40}),16,4,-13,s);for(let x=11;x<=21;x+=2.5){const a=add(new T.TorusGeometry(1,.12,8,24,Math.PI),gold,x,4.5,-12.7,s);box(.2,3.5,.2,gold,x-1,2.7,-12.7,s);ball(.2,glow,x,7.3,-12.5,s)}
cyl(5.5,5.5,.15,M(0xd8b98a),16,.1,1,s);for(let r=1;r<5.5;r+=1.1){const q=add(new T.TorusGeometry(r,.08,6,48),gold,16,.2,1,s);q.rotation.x=Math.PI/2}light(16,5,-7,1.3,18,s);
// dinner tables
const q=group();for(let x=10;x<=22;x+=6)for(let z=12;z<=24;z+=6){cyl(1.2,1.2,1,white,x,.5,z,q);ball(.15,glow,x,1.3,z,q);for(let k=0;k<6;k++)box(.6,1,.6,gold,x+Math.cos(k*1.047)*1.9,.5,z+Math.sin(k*1.047)*1.9,q)}
// entrance
const e=group();for(const x of[-5,5]){box(1.4,6,1.4,stone,x,3,27,e);bloom(50,x,3.5,27.8,1.4,5,.3,e)}box(11.4,1.2,1.4,stone,0,6.4,27,e);bloom(120,0,6.4,27.8,11,1.4,.4,e);light(0,4,30,1,14,e);
// camera keyframes: position, target
const K=[[0,42,68,0,0,0],[0,4,42,0,3,20],[0,3.2,7,0,3.5,-17],[-14,3,22,-14,2.5,-2],[9,6,13,16,2,-6],[30,24,34,0,0,-2]].map(k=>[new T.Vector3(...k),new T.Vector3(...k.slice(3))]);
const tour=document.querySelector('.tour'),pos=K[0][0].clone(),look=K[0][1].clone();let drag=null,spin=0,p=0;
addEventListener('pointerdown',v=>drag=v.clientX);addEventListener('pointerup',()=>drag=null);addEventListener('pointercancel',()=>drag=null);addEventListener('pointermove',v=>{if(drag!==null){spin+=(v.clientX-drag)*.008;drag=v.clientX}});
function size(){R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.fov=C.aspect<1?75:55;C.updateProjectionMatrix()}addEventListener('resize',size);size();
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
(function loop(){requestAnimationFrame(loop);const h=tour.offsetHeight/6;p=Math.max(0,Math.min(5,scrollY/h));const i=Math.min(4,Math.floor(p)),f=T.MathUtils.smoothstep(p-i,0,1),ease=calm?1:.08;
pos.lerp(K[i][0].clone().lerp(K[i+1][0],f),ease);look.lerp(K[i][1].clone().lerp(K[i+1][1],f),ease);C.position.copy(pos);C.lookAt(look);
V.rotation.y=p>4.6?spin:V.rotation.y*.9;
parts.forEach((g,n)=>{const v=calm?1:Math.min(1,Math.max(.001,performance.now()/500-n*.6));g.scale.y=v});R.render(S,C)})()})();
