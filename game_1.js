const $=id=>document.getElementById(id);
function setBoot(pct,txt){
  const b=$('bootbar'),p=$('bootpct'),st=$('bootst');
  if(b)b.style.width=pct+'%';if(p)p.textContent=pct+'%';if(st)st.textContent=txt;
}
(()=>{
  const tips=[
    'Dica: Use o Rover para rebocar o Núcleo do Reator sem perder velocidade.',
    'Dica: Construa a Estufa e o Refeitório na base para preparar pratos com bônus.',
    'Dica: Acima de 35% de Ressonância, use [Z] (PSICO) para soltar um Pulso Psíquico.',
    'Dica: Toque no Minimapa para abrir o Mapa Tático e marcar qualquer ponto no GPS.',
    'Dica: Evolua suas torres e muros com [L] até Mk3 para resistir às invasões.'
  ];
  const el=$('boottip');if(el)el.textContent=tips[Math.floor(Math.random()*tips.length)];
  setBoot(32,'INICIALIZANDO RENDERIZADOR 3D...');
})();
const touch=matchMedia('(pointer:coarse)').matches;
if(touch){
  $('joy').style.display='block';$('run').style.display='flex';$('fire').style.display='flex';
  ['shb','psb','mnb','scanb','jpb','dsb','tacb'].forEach(i=>$(i).style.display='flex');
}

// Biblioteca de ícones SVG (interface 100% vetorial, sem emojis)
const IC={
  part:`<svg class="ic" style="color:#ff9a2e" viewBox="0 0 24 24"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7"/><polyline points="3.3 7 12 12 20.7 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg>`,
  log:`<svg class="ic" style="color:#55ff99" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  scrap:`<svg class="ic" style="color:#b0b4b8" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  cry:`<svg class="ic" style="color:#b06bff" viewBox="0 0 24 24"><polygon points="12 2 19 9 12 22 5 9"/></svg>`,
  steel:`<svg class="ic" style="color:#ffaa66" viewBox="0 0 24 24"><polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5"/></svg>`,
  star:`<svg class="ic fill" style="color:#ffd34a" viewBox="0 0 24 24"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3"/></svg>`,
  wpn:`<svg class="ic" style="color:#4fd1ff" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/></svg>`,
  gren:`<svg class="ic" style="color:#ff8844" viewBox="0 0 24 24"><circle cx="12" cy="14" r="6"/><path d="M12 8V4h3"/></svg>`,
  ice:`<svg class="ic" style="color:#8fd0ff" viewBox="0 0 24 24"><path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20"/></svg>`,
  mine:`<svg class="ic" style="color:#ff5a40" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>`,
  pwr:`<svg class="ic" style="color:#ffd34a" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  jet:`<svg class="ic" style="color:#ffaa44" viewBox="0 0 24 24"><path d="M12 2c3 4 4 8 4 12H8c0-4 1-8 4-12z"/><path d="M9 18l3 4 3-4"/></svg>`,
  rov:`<svg class="ic" style="color:#ff9a2e" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="7" rx="2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>`,
  pulse:`<svg class="ic" style="color:#c66bff" viewBox="0 0 24 24"><polyline points="2 12 6 12 9 4 15 20 18 12 22 12"/></svg>`,
  warn:`<svg class="ic" viewBox="0 0 24 24"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  cr:`<svg class="ic" viewBox="0 0 32 32" style="width:15px;height:15px"><polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="#d9822b" stroke="#ffd34a" stroke-width="2"/><polygon points="16,6 24,10.5 24,21.5 16,26 8,21.5 8,10.5" fill="#9a4e10"/><polygon points="16,9 21,16 16,23 11,16" fill="#fff3c4"/></svg>`,
  ne:`<svg class="ic" viewBox="0 0 32 32" style="width:15px;height:15px"><ellipse cx="16" cy="16" rx="13" ry="5.5" transform="rotate(-30 16 16)" fill="none" stroke="#c66bff" stroke-width="2"/><ellipse cx="16" cy="16" rx="13" ry="5.5" transform="rotate(30 16 16)" fill="none" stroke="#4fd1ff" stroke-width="2"/><polygon points="16,4 23,16 16,28 9,16" fill="#4fd1ff" stroke="#ffffff" stroke-width="1.4"/><polygon points="16,9 19.5,16 16,23 12.5,16" fill="#eefbff"/></svg>`,
  chk:`<svg class="ic" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
  wave:`<svg class="ic" style="color:#55ff99" viewBox="0 0 24 24"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/></svg>`,
  crew:`<svg class="ic" style="color:#55ff99" viewBox="0 0 24 24"><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"/><circle cx="18" cy="9" r="3"/></svg>`,
  map:`<svg class="ic" style="color:#8fd0ff" viewBox="0 0 24 24"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/></svg>`,
  radio:`<svg class="ic" style="color:#ffd34a" viewBox="0 0 24 24"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5M19.1 4.9c3.9 3.9 3.9 10.2 0 14.1M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><circle cx="12" cy="12" r="2"/></svg>`,
  sun:`<svg class="ic" style="color:#ffd34a" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
  moon:`<svg class="ic" style="color:#9cc2ff" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>`,
  bat:`<svg class="ic" style="color:#55ff99" viewBox="0 0 24 24"><rect x="2" y="7" width="18" height="10" rx="2"/><line x1="22" y1="11" x2="22" y2="13"/><line x1="6" y1="11" x2="6" y2="13"/><line x1="10" y1="11" x2="10" y2="13"/></svg>`,
  gps:`<svg class="ic" style="color:#00ffff" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>`,
  drone:`<svg class="ic" style="color:#4fd1ff" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 7l3 3M17 7l-3 3M7 17l3-3M17 17l-3-3"/></svg>`,
  rc:`<svg class="ic" style="color:#55ff99" viewBox="0 0 24 24"><polygon points="12 2 20 8 17 21 7 21 4 8"/><line x1="12" y1="2" x2="12" y2="21"/></svg>`,
  o2:`<svg class="ic" style="color:#4fd1ff" viewBox="0 0 24 24"><rect x="7" y="4" width="10" height="17" rx="4"/><line x1="10" y1="2" x2="14" y2="2"/><line x1="7" y1="10" x2="17" y2="10"/></svg>`,
  med:`<svg class="ic" style="color:#ff5a78" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 8v8M8 12h8"/></svg>`,
  shld:`<svg class="ic" style="color:#4fd1ff" viewBox="0 0 24 24"><path d="M12 2l8 4v6c0 5.5-3.8 9.7-8 11-4.2-1.3-8-5.5-8-11V6l8-4z"/></svg>`,
  base:`<svg class="ic" style="color:#55ff99" viewBox="0 0 24 24"><path d="M3 20h18M5 20v-7a7 7 0 0 1 14 0v7"/><line x1="12" y1="6" x2="12" y2="20"/></svg>`,
  tur:`<svg class="ic" style="color:#ff9a2e" viewBox="0 0 24 24"><rect x="5" y="15" width="14" height="5" rx="1"/><path d="M8 15v-4a4 4 0 0 1 8 0v4"/><line x1="15" y1="10" x2="21" y2="7"/></svg>`,
  flame:`<svg class="ic" style="color:#ff7722" viewBox="0 0 24 24"><path d="M12 2c3 4 6 6.5 6 11a6 6 0 0 1-12 0c0-2.5 1-4.5 2.5-6 0 2 1 3 2.5 3-1-3 0-6 1-8z"/></svg>`,
  saber:`<svg class="ic" style="color:#7fe8ff" viewBox="0 0 24 24"><path d="M19 5L9 15"/><path d="M6 18l3-3"/><path d="M4 20l2-2"/><path d="M7 13l4 4"/></svg>`,
  leaf:`<svg class="ic" style="color:#55ff99" viewBox="0 0 24 24"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  dark:`<svg class="ic" style="color:#d844ff" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4" fill="currentColor"/></svg>`,
  met:`<svg class="ic" style="color:#ff9a2e" viewBox="0 0 24 24"><polygon points="12 2 15 9 22 10 17 15 18 22 12 18 6 22 7 15 2 10 9 9"/></svg>`,
  mech:`<svg class="ic" style="color:#ffd34a" viewBox="0 0 24 24"><rect x="6" y="4" width="12" height="10" rx="2"/><path d="M9 14v6M15 14v6M3 8h3M18 8h3"/></svg>`,
  flask:`<svg class="ic" style="color:#66e0ff" viewBox="0 0 24 24"><path d="M9 3h6M10 3v5.5L4.8 18.2A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.8L14 8.5V3"/><line x1="7" y1="15" x2="17" y2="15"/></svg>`
};

// Expedições (modificadores de replay)
const EXPS=[
  {n:'Padrão',mult:1,dark:0,lowG:0,fastP:0},
  {n:'Eclipse Eterno',mult:1.5,dark:1,lowG:0,fastP:0},
  {n:'Gravidade Baixa',mult:1.4,dark:0,lowG:1,fastP:0},
  {n:'Invasão Contínua',mult:1.75,dark:0,lowG:0,fastP:1}
];
let expIdx=0;
document.querySelectorAll('.expbtn').forEach(b=>b.onclick=()=>{
  expIdx=+b.dataset.exp;
  document.querySelectorAll('.expbtn').forEach(x=>x.classList.toggle('on',+x.dataset.exp===expIdx));
});

// Proteção contra falha de carregamento do Three.js / WebGL no navegador do celular
if(typeof THREE==='undefined'){
  document.body.innerHTML='<div style="padding:24px;color:#fff;font-family:system-ui;text-align:center"><h2>Sem conexão para carregar o motor 3D</h2><p>Conecte-se à internet na primeira abertura ou recarregue a página.</p><button onclick="location.reload()" style="padding:12px 20px;font-size:15px;border-radius:8px;border:0;background:#4fd1ff;font-weight:700">Recarregar</button></div>';
  throw new Error('THREE not loaded');
}
window.onerror=function(msg,u,ln){
  const el=document.getElementById('log');
  if(el){el.style.display='block';el.innerHTML='<b style="color:#ff6b4a">Aviso técnico (L'+ln+'):</b> '+msg}
};
// Renderer, cena, iluminação equilibrada PBR e câmera (v29)
const Rn=new THREE.WebGLRenderer({antialias:!touch,powerPreference:'high-performance'});
let _autoPr=Math.min(devicePixelRatio,touch?1.05:1.45);Rn.setSize(innerWidth,innerHeight);Rn.setPixelRatio(_autoPr);
Rn.toneMapping=THREE.ACESFilmicToneMapping;Rn.toneMappingExposure=1.12;Rn.outputEncoding=THREE.sRGBEncoding;
Rn.shadowMap.enabled=true;Rn.shadowMap.type=THREE.PCFShadowMap;Rn.shadowMap.autoUpdate=false;Rn.shadowMap.needsUpdate=true;
document.body.prepend(Rn.domElement);

const S=new THREE.Scene();S.background=new THREE.Color(0x04060c);
const FOG_BASE=new THREE.Color(0x131724),FOG_NIGHT=new THREE.Color(0x070a14),FOG_PULSE=new THREE.Color(0x6b288a),FOG_ICE=new THREE.Color(0x162f4a),FOG_STORM=new THREE.Color(0x3a2a16),FOG_BLOOD=new THREE.Color(0x4a0b12),FOG_VOLC=new THREE.Color(0x3b1307);
const FOG_MARS=new THREE.Color(0xc96838),FOG_MARS_STORM=new THREE.Color(0xd96424),FOG_CABIN=new THREE.Color(0x081322),FOG_AETHEL=new THREE.Color(0x125a7a),FOG_FENDA=new THREE.Color(0x140826),FOG_EARTH=new THREE.Color(0x183c66);
S.fog=new THREE.Fog(FOG_BASE.getHex(),62,215);
const C=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.08,310);S.add(C);
addEventListener('resize',()=>{Rn.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()});

// Mapa de Reflexos PBR Espacial calibrado (brilho limpo sem estourar!)
const spaceEnv=(()=>{
  try{
    const cv=document.createElement('canvas');cv.width=256;cv.height=128;const x=cv.getContext('2d');
    const g=x.createLinearGradient(0,0,0,128);
    g.addColorStop(0,'#040812');g.addColorStop(.4,'#0d1c36');g.addColorStop(.54,'#1c182c');g.addColorStop(.72,'#100e16');g.addColorStop(1,'#05060a');
    x.fillStyle=g;x.fillRect(0,0,256,128);
    const gs=x.createRadialGradient(190,34,2,190,34,28);gs.addColorStop(0,'rgba(255,240,210,.72)');gs.addColorStop(.4,'rgba(210,175,130,.32)');gs.addColorStop(1,'rgba(0,0,0,0)');
    x.fillStyle=gs;x.fillRect(155,0,70,70);
    const gp=x.createRadialGradient(64,42,3,64,42,36);gp.addColorStop(0,'rgba(90,175,240,.55)');gp.addColorStop(.5,'rgba(45,100,180,.25)');gp.addColorStop(1,'rgba(0,0,0,0)');
    x.fillStyle=gp;x.fillRect(24,0,82,82);
    for(let i=0;i<70;i++){x.fillStyle=`rgba(255,255,255,${.2+Math.random()*.45})`;x.fillRect(Math.random()*256,Math.random()*58,1.5,1.5)}
    const tex=new THREE.CanvasTexture(cv);tex.mapping=THREE.EquirectangularReflectionMapping;
    const pm=new THREE.PMREMGenerator(Rn);pm.compileEquirectangularShader();
    const env=pm.fromEquirectangular(tex).texture;tex.dispose();pm.dispose();return env;
  }catch(e){return null}
})();
if(spaceEnv)S.environment=spaceEnv;

const hemi=new THREE.HemisphereLight(0x8cb8ff,0x241c1a,.56);S.add(hemi);
const sun=new THREE.DirectionalLight(0xfff4e2,1.32);sun.castShadow=true;const smz=touch?512:1024;sun.shadow.mapSize.set(smz,smz);sun.shadow.bias=-.0004;sun.shadow.normalBias=.04;
Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:200});S.add(sun,sun.target);
// Luz de recorte azul cinematográfica vinda do planeta gasoso gigante
const rimL=new THREE.DirectionalLight(0x5cb8ff,.54);rimL.position.set(-110,65,-140);S.add(rimL);
const torch=new THREE.SpotLight(0xd6eeff,1.35,48,.52,.58);S.add(torch,torch.target);
const torchCone=(()=>{
  const g=new THREE.ConeGeometry(2.2,13,14,1,true);g.translate(0,-6.5,0);g.rotateX(Math.PI/2);
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x88d8ff,transparent:true,opacity:.025,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  S.add(m);return m;
})();
const muzzleL=new THREE.PointLight(0x4fd1ff,0,18);S.add(muzzleL);

// Utilitários visuais PBR (Albedo + Bump Maps procedurais gerados 1x)
function regTex(){
  const sz=512,cv=document.createElement('canvas'),bv=document.createElement('canvas');
  cv.width=cv.height=bv.width=bv.height=sz;
  const x=cv.getContext('2d'),bx=bv.getContext('2d');
  x.fillStyle='#b8bcc4';x.fillRect(0,0,sz,sz);
  bx.fillStyle='#808080';bx.fillRect(0,0,sz,sz);
  // Ondulações sutis de poeira lunar + altura no Bump Map
  for(let i=0;i<30;i++){
    const cx=Math.random()*sz,cy=Math.random()*sz,r=30+Math.random()*75,hi=i%2;
    const gr=x.createRadialGradient(cx,cy,4,cx,cy,r);
    gr.addColorStop(0,hi?'rgba(235,240,250,.18)':'rgba(62,68,80,.22)');
    gr.addColorStop(1,'rgba(180,185,195,0)');
    x.fillStyle=gr;x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();
    const bg=bx.createRadialGradient(cx,cy,4,cx,cy,r);
    bg.addColorStop(0,hi?'rgba(215,215,215,.35)':'rgba(45,45,45,.35)');
    bg.addColorStop(1,'rgba(128,128,128,0)');
    bx.fillStyle=bg;bx.beginPath();bx.arc(cx,cy,r,0,6.28);bx.fill();
  }
  // Micro-grãos e poeira mineral
  for(let i=0;i<5200;i++){
    const px=Math.random()*sz,py=Math.random()*sz,g=105+Math.random()*135|0,r=.8+Math.random()*2.2;
    x.fillStyle=`rgba(${g},${g},${g+6},.38)`;x.fillRect(px,py,r,r);
    bx.fillStyle=`rgba(${g},${g},${g},.45)`;bx.fillRect(px,py,r,r);
  }
  // Fissuras sutis no solo
  x.strokeStyle='rgba(42,46,56,.26)';x.lineWidth=1.2;
  bx.strokeStyle='rgba(20,20,20,.6)';bx.lineWidth=1.6;
  for(let i=0;i<18;i++){
    let px=Math.random()*sz,py=Math.random()*sz;
    x.beginPath();x.moveTo(px,py);bx.beginPath();bx.moveTo(px,py);
    for(let k=0;k<5;k++){px+=(Math.random()-.5)*44;py+=(Math.random()-.5)*44;x.lineTo(px,py);bx.lineTo(px,py)}
    x.stroke();bx.stroke();
  }
  // Micro-crateras com sombra interna, borda iluminada e profundidade real
  for(let i=0;i<40;i++){
    const cx=Math.random()*sz,cy=Math.random()*sz,r=5+Math.random()*22;
    const gr=x.createRadialGradient(cx-r*.22,cy-r*.22,r*.1,cx,cy,r);
    gr.addColorStop(0,'rgba(40,44,54,.52)');gr.addColorStop(.72,'rgba(88,92,104,.22)');gr.addColorStop(.92,'rgba(245,248,255,.38)');gr.addColorStop(1,'rgba(180,185,195,0)');
    x.fillStyle=gr;x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();
    const bg=bx.createRadialGradient(cx,cy,r*.1,cx,cy,r);
    bg.addColorStop(0,'rgba(18,18,18,.82)');bg.addColorStop(.78,'rgba(95,95,95,.35)');bg.addColorStop(.93,'rgba(245,245,245,.68)');bg.addColorStop(1,'rgba(128,128,128,0)');
    bx.fillStyle=bg;bx.beginPath();bx.arc(cx,cy,r,0,6.28);bx.fill();
  }
  const map=new THREE.CanvasTexture(cv),bump=new THREE.CanvasTexture(bv);
    const _aniso=Math.min(4,Rn.capabilities.getMaxAnisotropy());for(const t of[map,bump]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(68,68);t.anisotropy=_aniso}
  return {map,bump};
}
const metalPBR=(()=>{
  const sz=256,cv=document.createElement('canvas'),bv=document.createElement('canvas');
  cv.width=cv.height=bv.width=bv.height=sz;
  const x=cv.getContext('2d'),bx=bv.getContext('2d');
  x.fillStyle='#c4cdd8';x.fillRect(0,0,sz,sz);
  bx.fillStyle='#888888';bx.fillRect(0,0,sz,sz);
  // Escovado metálico fino
  for(let i=0;i<600;i++){
    const v=175+Math.random()*45|0,y=Math.random()*sz;
    x.fillStyle=`rgba(${v},${v+4},${v+10},.18)`;x.fillRect(0,y,sz,1);
  }
  // Painéis aeroespaciais + rebites nos cantos
  x.strokeStyle='rgba(30,42,56,.45)';x.lineWidth=2;
  bx.strokeStyle='rgba(15,15,15,.85)';bx.lineWidth=3;
  for(const s of[0,128]){
    x.strokeRect(s+2,2,124,124);x.strokeRect(s+2,130,124,124);
    bx.strokeRect(s+2,2,124,124);bx.strokeRect(s+2,130,124,124);
    for(const ry of[12,116,140,244])for(const rx of[s+12,s+116]){
      x.fillStyle='rgba(40,52,66,.55)';x.beginPath();x.arc(rx,ry,2.5,0,6.28);x.fill();
      bx.fillStyle='#ffffff';bx.beginPath();bx.arc(rx,ry,2.5,0,6.28);bx.fill();
    }
  }
  const map=new THREE.CanvasTexture(cv),bump=new THREE.CanvasTexture(bv);
    const _anisoM=Math.min(4,Rn.capabilities.getMaxAnisotropy());for(const t of[map,bump]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);t.anisotropy=_anisoM}
  return {map,bump};
})();
const suitTex=(()=>{
  const sz=128,cv=document.createElement('canvas');cv.width=cv.height=sz;const x=cv.getContext('2d');
  x.fillStyle='#e8edf2';x.fillRect(0,0,sz,sz);
  x.strokeStyle='rgba(60,78,98,.16)';x.lineWidth=1;
  for(let i=0;i<sz;i+=8){x.beginPath();x.moveTo(i,0);x.lineTo(i,sz);x.moveTo(0,i);x.lineTo(sz,i);x.stroke()}
  x.strokeStyle='rgba(45,60,78,.28)';x.lineWidth=2;x.strokeRect(4,4,120,120);
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);return t;
})();
const domeTex=(()=>{
  const sz=256,cv=document.createElement('canvas');cv.width=cv.height=sz;const x=cv.getContext('2d');
  x.clearRect(0,0,sz,sz);
  x.strokeStyle='rgba(127,232,255,.32)';x.lineWidth=1.8;
  const r=22,dx=r*1.5,dy=r*Math.sqrt(3);
  for(let row=-1;row<10;row++)for(let col=-1;col<10;col++){
    const cx=col*dx,cy=row*dy+(col%2?dy/2:0);
    x.beginPath();for(let k=0;k<6;k++){const a=k*1.0472;const px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r;k?x.lineTo(px,py):x.moveTo(px,py)}x.closePath();x.stroke();
  }
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(6,3);return t;
})();
function lbl(txt,c){
  const C=window.LCx=window.LCx||{};let tx=C[txt];
  if(!tx){const cv=document.createElement('canvas');cv.width=440;cv.height=64;const x=cv.getContext('2d');x.font='bold 24px system-ui';x.textAlign='center';x.lineWidth=6;x.strokeStyle='#000';x.strokeText(txt,220,42);x.fillStyle='#'+c.toString(16).padStart(6,'0');x.fillText(txt,220,42);tx=C[txt]=new THREE.CanvasTexture(cv)}
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,fog:false,depthWrite:false}));s.scale.set(4.8,.7,1);s.onBeforeRender=lblNear;return s;
}
function lblNear(){const m=this.matrixWorld.elements,o=scoutOn?scoutPos:pos,dx=m[12]-o.x,dz=m[14]-o.z,r=scoutOn?120:(res>=35?24:12);this.material.opacity=(dx*dx+dz*dz<r*r)?1:0}
function halo(c,op){
  const C=window.HCx=window.HCx||{};let t=C[c];
  if(!t){const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),g=x.createRadialGradient(32,32,1,32,32,32);const hx='#'+c.toString(16).padStart(6,'0');g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(.26,hx);g.addColorStop(.62,hx+'44');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);t=C[c]=new THREE.CanvasTexture(cv)}
  return new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,opacity:op!==undefined?op:.34,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
}

// Céu cinematográfico, estrelas coloridas, gigante gasoso texturizado, anéis & segunda lua (v28)
const sky=(()=>{
  const g=new THREE.SphereGeometry(285,32,20),p=g.attributes.position,c=[];
  for(let i=0;i<p.count;i++){
    const vy=p.getY(i),vx2=p.getX(i),vz2=p.getZ(i);
    const t=Math.max(0,Math.min(1,vy/210)),k=1-t;
    // Faixa sutil da Via Láctea atravessando o céu
    const mw=Math.max(0,1-Math.abs((vy*.6+vx2*.35-vz2*.25)/95));
    c.push(.025+.36*k*k+mw*.06,.035+.19*k*k+mw*.08,.085+.28*k*k+mw*.14);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false}));m.renderOrder=-1;S.add(m);return m;
})();
{const g=new THREE.BufferGeometry(),p=[],col=[];
 const palette=[[1,1,1],[.75,.9,1],[1,.92,.72],[.82,.75,1]];
 for(let i=0;i<1500;i++){
   const a=Math.random()*6.28,b=Math.random()*1.45,r=255;
   p.push(Math.cos(a)*Math.cos(b)*r,Math.sin(b)*r,Math.sin(a)*Math.cos(b)*r);
   const cc=palette[i%4],br=.55+Math.random()*.45;col.push(cc[0]*br,cc[1]*br,cc[2]*br);
 }
 g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
 S.add(new THREE.Points(g,new THREE.PointsMaterial({vertexColors:true,size:1.45,fog:false})))}
const pl=(()=>{
  const cv=document.createElement('canvas');cv.width=256;cv.height=128;const x=cv.getContext('2d');
  const g=x.createLinearGradient(0,0,0,128);
  g.addColorStop(0,'#172c54');g.addColorStop(.18,'#2c5b9e');g.addColorStop(.32,'#62a8db');g.addColorStop(.45,'#25487d');g.addColorStop(.58,'#4f8cc9');g.addColorStop(.74,'#213b6e');g.addColorStop(1,'#0d1933');
  x.fillStyle=g;x.fillRect(0,0,256,128);
  for(let i=0;i<32;i++){x.fillStyle=i%2?'rgba(160,225,255,.16)':'rgba(15,32,68,.24)';x.fillRect(0,Math.random()*128,256,2+Math.random()*5)}
  // Tempestade atmosférica oval
  const st=x.createRadialGradient(148,54,2,148,54,22);st.addColorStop(0,'rgba(220,248,255,.7)');st.addColorStop(.5,'rgba(110,195,255,.35)');st.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=st;x.beginPath();x.ellipse(148,54,24,10,0,0,6.28);x.fill();
  // Sombra de fase planetária
  const sh=x.createLinearGradient(0,0,256,0);sh.addColorStop(0,'rgba(4,8,18,.82)');sh.addColorStop(.42,'rgba(4,8,18,.15)');sh.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=sh;x.fillRect(0,0,256,128);
  const pTex=new THREE.CanvasTexture(cv);
  const grp=new THREE.Group();grp.position.set(-125,92,-205);
  const sph=new THREE.Mesh(new THREE.SphereGeometry(32,32,24),new THREE.MeshBasicMaterial({map:pTex,fog:false}));grp.add(sph);
  const atm=halo(0x55b8ff);atm.scale.setScalar(92);atm.material.opacity=.42;grp.add(atm);
  // Anéis planetários translúcidos com múltiplas faixas
  const rcv=document.createElement('canvas');rcv.width=256;rcv.height=16;const rx=rcv.getContext('2d');
  const rg2=rx.createLinearGradient(0,0,256,0);
  rg2.addColorStop(0,'rgba(140,185,220,0)');rg2.addColorStop(.15,'rgba(175,210,235,.55)');rg2.addColorStop(.38,'rgba(220,235,248,.82)');
  rg2.addColorStop(.46,'rgba(40,60,90,.08)');rg2.addColorStop(.54,'rgba(195,218,240,.68)');rg2.addColorStop(.82,'rgba(140,180,220,.38)');rg2.addColorStop(1,'rgba(140,185,220,0)');
  rx.fillStyle=rg2;rx.fillRect(0,0,256,16);
  const rTex=new THREE.CanvasTexture(rcv);
  const rGeo=new THREE.RingGeometry(40,66,64);
  const posA=rGeo.attributes.position,uvA=rGeo.attributes.uv;
  for(let i=0;i<posA.count;i++){const d=Math.hypot(posA.getX(i),posA.getY(i));uvA.setXY(i,(d-40)/26,.5)}
  const ringM=new THREE.Mesh(rGeo,new THREE.MeshBasicMaterial({map:rTex,transparent:true,opacity:.82,side:THREE.DoubleSide,fog:false,depthWrite:false}));
  ringM.rotation.x=1.22;ringM.rotation.y=.22;grp.add(ringM);
  // Segunda lua distante no horizonte oposto
  const m2=new THREE.Mesh(new THREE.SphereGeometry(9,16,14),new THREE.MeshBasicMaterial({color:0xb89c88,fog:false}));
  m2.position.set(275,-20,165);grp.add(m2);
  S.add(grp);return grp;
})();
const sunS=halo(0xffe8c0);sunS.scale.setScalar(70);sunS.material.opacity=.45;sunS.position.set(150,140,70);S.add(sunS);
const neb=new THREE.Group();S.add(neb);
[[-120,120,-150,0x6a3aff,170],[150,90,-120,0xff4a8a,130],[10,150,170,0x2a8aff,150],[-160,70,60,0x8a3aff,110]].forEach(([x,y,z,c,s])=>{const h=halo(c);h.material.opacity=.16;h.scale.setScalar(s);h.position.set(x,y,z);neb.add(h)});

// Terreno, Regiões (Zona Congelada, Gravidade Instável, Interior Profundo da Cratera) e colisores
const colliders=[];
const CRT=[[48,-36,11,2.3],[-42,-48,13,2.7],[26,64,10,2.0],[-86,12,15,2.9],[116,18,12,2.2],[-18,128,14,2.6],[-145,-34,15,2.8],[156,-68,16,2.8],[-56,158,14,2.4],[182,-145,16,3.0],[-195,-92,14,2.6],[198,120,15,2.5],[-155,-155,28,7.8]];
const H0=(x,z)=>Math.sin(x*.05)*Math.cos(z*.045)*2.2+Math.sin(x*.14+z*.11)*.6+CRT.reduce((a,c)=>{const d=Math.hypot(x-c[0],z-c[1])/c[2];return a+(d<1?-(1-d*d)*c[3]:d<1.35?(1.35-d)*c[3]*.9:0)},0);
const BYH=H0(12,-6),H=(x,z)=>{const d=Math.hypot(x-12,z+6),f=Math.max(0,Math.min(1,(17-d)/6));return H0(x,z)*(1-f)+BYH*f};
const inFrozen=(x,z)=>z<-92&&x>-55;
const inLowG=(x,z)=>x<-92&&z>18;
const inVolcanic=(x,z)=>z>105&&x>-72&&x<72;
const inShipyard=(x,z)=>x>105&&x<210&&z>-55&&z<65;
const inBioForest=(x,z)=>x>165&&x<345&&z>85&&z<320;
const inObsidian=(x,z)=>x<-165&&x>-345&&z>85&&z<320;
const getBiome=(x,z)=>{
  if(inShipCabin)return 'Cabine da Nave Helios-IX';
  if(curPlanet==='mars')return 'Marte Habitável';
  if(curPlanet==='station')return 'Estação Orbital Helios (Ato 3)';
  if(curPlanet==='aethel')return 'Planeta Oceânico Aethel (Ato 4)';
  if(curPlanet==='fenda')return 'Fenda Estelar — Nave-Mãe Helios (Ato 5)';
  if(curPlanet==='earth')return 'Cidadela da Terra — Final da Saga (Ato 6)';
  if(TOWER.inTower)return 'Torre de Satélite (Andar '+TOWER.floor+'/4)';
  if(inCave)return 'Subsolo Vivo';
  if(Math.hypot(x-12,z+6)<16)return 'Base Helios';
  if(Math.hypot(x+155,z+155)<34)return 'Interior da Cratera';
  if(inBioForest(x,z))return 'Floresta Bioluminescente';
  if(inObsidian(x,z))return 'Cânion de Obsidiana';
  if(inShipyard(x,z))return 'Cemitério de Naves';
  if(inFrozen(x,z))return 'Zona Congelada';
  if(inVolcanic(x,z))return 'Fissura Vulcânica';
  if(inLowG(x,z))return 'Gravidade Instável';
  return 'Planície Lunar';
};

{const _tSeg=touch?104:124;const g=new THREE.PlaneGeometry(1200,1200,_tSeg,_tSeg);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[];
for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),y=H(x,z);p.setY(i,y);
  const v=.5+y*.055+Math.sin(x*.4)*Math.cos(z*.37)*.06,q=Math.sin(x*.03)*Math.cos(z*.025);
  let r=v*(1+q*.25),gr=v*(.9-q*.1),b=v*(.82+q*.3);
  if(inBioForest(x,z)){r*=.38;gr*=1.28;b*=1.38}
  else if(inObsidian(x,z)){r*=.42;gr*=.46;b*=.62}
  else if(inFrozen(x,z)){r*=.82;gr*=1.05;b*=1.35}
  else if(inVolcanic(x,z)){r*=1.22;gr*=.46;b*=.32}
  else if(inLowG(x,z)){r*=1.08;gr*=.82;b*=1.28}
  else if(Math.hypot(x+155,z+155)<34){r*=.92;gr*=.6;b*=1.22}
  col.push(r,gr,b);
}
g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();
const _rt=regTex();setBoot(64,'GERANDO TERRENO E BIOMAS DE KERBEROS...');window.terrainMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.94,metalness:.04,map:_rt.map,bumpMap:_rt.bump,bumpScale:.45});const t=new THREE.Mesh(g,window.terrainMat);t.receiveShadow=true;t.matrixAutoUpdate=false;t.updateMatrix();window.terrainMesh=t;S.add(t)}

// === REFORMA VISUAL DE PEDRAS E ROCHAS (v23): TEXTURA MINERAL, ESCULTURA 3D & BIOMAS ===
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const rp=m=>({x:(rnd()-.5)*2*m,z:(rnd()-.5)*2*m});
const rockTex=(()=>{
  const sz=256,cv=document.createElement('canvas');cv.width=cv.height=sz;const x=cv.getContext('2d');
  x.fillStyle='#969ba6';x.fillRect(0,0,sz,sz);
  for(let i=0;i<22;i++){
    const cx=Math.random()*sz,cy=Math.random()*sz,r=18+Math.random()*54;
    const g=x.createRadialGradient(cx,cy,2,cx,cy,r);
    g.addColorStop(0,i%2?'rgba(235,242,255,.22)':'rgba(28,32,42,.36)');
    g.addColorStop(1,'rgba(120,125,135,0)');
    x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();
  }
  x.strokeStyle='rgba(20,24,32,.42)';x.lineWidth=1.6;
  for(let i=0;i<26;i++){
    let px=Math.random()*sz,py=Math.random()*sz;
    x.beginPath();x.moveTo(px,py);
    for(let k=0;k<4;k++){px+=(Math.random()-.5)*46;py+=(Math.random()-.5)*46;x.lineTo(px,py)}
    x.stroke();
  }
  for(let i=0;i<2600;i++){
    const v=70+Math.random()*165|0,s=1+Math.random()*2;
    x.fillStyle=`rgba(${v},${v},${v+8},.38)`;x.fillRect(Math.random()*sz,Math.random()*sz,s,s);
  }
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);return t;
})();
function makeRockGeo(det,jag,flatBot){
  const g=new THREE.DodecahedronGeometry(1,det||0),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const vx=p.getX(i),vy=p.getY(i),vz=p.getZ(i);
    const n=1+Math.sin(vx*3.7+vy*2.9)*Math.cos(vz*4.1-vx*2.3)*(jag||.26)+Math.sin(vy*6.2+vz*5.1)*.08;
    let ny=vy*n;
    if(flatBot&&ny<-.42)ny=-.42+(ny+.42)*.25;
    p.setXYZ(i,vx*n,ny,vz*n);
  }
  g.computeVertexNormals();return g;
}
const rockGeos=[makeRockGeo(1,.28,true),makeRockGeo(1,.36,true),makeRockGeo(0,.32,false)];
const rockMats={
  plain:new THREE.MeshStandardMaterial({color:0x7c8390,map:rockTex,bumpMap:rockTex,bumpScale:.32,flatShading:true,roughness:.88,metalness:.12}),
  plainDark:new THREE.MeshStandardMaterial({color:0x565c6b,map:rockTex,bumpMap:rockTex,bumpScale:.36,flatShading:true,roughness:.92,metalness:.14}),
  frozen:new THREE.MeshStandardMaterial({color:0x7ec4e8,map:rockTex,bumpMap:rockTex,bumpScale:.24,emissive:0x133858,emissiveIntensity:.35,flatShading:true,roughness:.24,metalness:.32}),
  iceTop:new THREE.MeshStandardMaterial({color:0xc8f4ff,emissive:0x4fd1ff,emissiveIntensity:.48,flatShading:true,roughness:.14,metalness:.38}),
  volc:new THREE.MeshStandardMaterial({color:0x2e2320,map:rockTex,bumpMap:rockTex,bumpScale:.38,emissive:0x421104,emissiveIntensity:.38,flatShading:true,roughness:.82,metalness:.2}),
  lavaVein:new THREE.MeshBasicMaterial({color:0xff6218}),
  lowg:new THREE.MeshStandardMaterial({color:0x635085,map:rockTex,bumpMap:rockTex,bumpScale:.28,emissive:0x35145e,emissiveIntensity:.48,flatShading:true,roughness:.52,metalness:.34}),
  crysPurp:new THREE.MeshStandardMaterial({color:0xc485ff,emissive:0x9435ff,emissiveIntensity:.75,flatShading:true,roughness:.14,metalness:.4}),
  quartz:new THREE.MeshStandardMaterial({color:0xa4e0ff,emissive:0x2a6a98,emissiveIntensity:.38,flatShading:true,roughness:.18,metalness:.35})
};
const floatRocks=[];
for(let i=0;i<145;i++){
  const p=rp(265),s=.65+rnd()*2.25;
  if(Math.hypot(p.x-12,p.z+6)<16||Math.hypot(p.x,p.z)<8||Math.hypot(p.x+155,p.z+155)<34||[[52,-46],[52,46],[-46,52],[-38,-28]].some(([qx,qz])=>Math.hypot(p.x-qx,p.z-qz)<15))continue;
  const low=inLowG(p.x,p.z),frz=inFrozen(p.x,p.z),volc=inVolcanic(p.x,p.z);
  const grp=new THREE.Group();
  const baseMat=low?rockMats.lowg:frz?rockMats.frozen:volc?rockMats.volc:(i%2?rockMats.plain:rockMats.plainDark);
  const mainM=new THREE.Mesh(rockGeos[i%3],baseMat);
  const sx=s*(.9+rnd()*.55),sy=s*(.55+rnd()*.55),sz=s*(.9+rnd()*.55);
  mainM.scale.set(sx,sy,sz);mainM.rotation.set(rnd()*.5,rnd()*6.28,rnd()*.5);
  mainM.castShadow=mainM.receiveShadow=true;grp.add(mainM);
  // Blocos acoplados na base e detalhes minerais por bioma
  const subCnt=s>1.35?2:1;
  for(let k=0;k<subCnt;k++){
    const a=rnd()*6.28,sr=s*(.32+rnd()*.28);
    const sub=new THREE.Mesh(rockGeos[(i+k+1)%3],baseMat);
    sub.scale.set(sr*(.9+rnd()*.4),sr*(.55+rnd()*.4),sr*(.9+rnd()*.4));
    sub.position.set(Math.cos(a)*sx*.68,-sy*.26,Math.sin(a)*sz*.68);
    sub.rotation.set(rnd(),rnd()*6,rnd());sub.castShadow=sub.receiveShadow=true;grp.add(sub);
  }
  if(frz&&s>1.1){
    const spk=new THREE.Mesh(new THREE.ConeGeometry(s*.26,s*1.05,5),rockMats.iceTop);
    spk.position.set((rnd()-.5)*s*.4,sy*.55,(rnd()-.5)*s*.4);spk.rotation.z=(rnd()-.5)*.35;grp.add(spk);
  }else if(volc&&s>1.05){
    const vein=new THREE.Mesh(new THREE.OctahedronGeometry(s*.26,0),rockMats.lavaVein);
    vein.scale.set(1.6,.45,.6);vein.position.set((rnd()-.5)*s*.45,sy*.15,sz*.48);vein.rotation.z=rnd()*3;grp.add(vein);
  }else if(low){
    const core=new THREE.Mesh(new THREE.OctahedronGeometry(s*.36,0),rockMats.crysPurp);
    core.position.y=-sy*.55;grp.add(core);
    const rLow=new THREE.Mesh(new THREE.TorusGeometry(s*1.05,.045,6,18),new THREE.MeshBasicMaterial({color:0xb86bff,transparent:true,opacity:.45}));
    rLow.rotation.x=Math.PI/2;grp.add(rLow);
  }else if(s>1.75&&i%3===0){
    const qz=new THREE.Mesh(new THREE.ConeGeometry(s*.14,s*.55,5),rockMats.quartz);
    qz.position.set(sx*.35,sy*.35,0);qz.rotation.z=-.45;grp.add(qz);
  }
  const by=H(p.x,p.z)+(low?3.8+rnd()*4.8:sy*.36);
  grp.position.set(p.x,by,p.z);S.add(grp);
  if(low)floatRocks.push({m:grp,y:by,ph:rnd()*6.28});
  else{grp.matrixAutoUpdate=false;grp.updateMatrix();colliders.push({x:p.x,z:p.z,r:Math.max(sx,sz)*.92})}
}
// Detalhes 3D no solo com InstancedMesh (pedrinhas esculpidas e cristais coloridos por bioma!)
{
  const pGeo=makeRockGeo(0,.34,true),pMat=new THREE.MeshStandardMaterial({color:0xffffff,map:rockTex,flatShading:true,roughness:.9});
  const pCnt=touch?220:420,peb=new THREE.InstancedMesh(pGeo,pMat,pCnt),dum=new THREE.Object3D(),colTmp=new THREE.Color();
  for(let i=0;i<pCnt;i++){
    const p=rp(260),frz=inFrozen(p.x,p.z),volc=inVolcanic(p.x,p.z),low=inLowG(p.x,p.z);
    dum.position.set(p.x,H(p.x,p.z)+.06,p.z);
    dum.rotation.set(rnd()*1.2,rnd()*6.28,rnd()*1.2);
    dum.scale.set(.16+rnd()*.34,.09+rnd()*.18,.16+rnd()*.34);
    dum.updateMatrix();peb.setMatrixAt(i,dum.matrix);
    colTmp.setHex(frz?0x8cd2f2:volc?0x3a2620:low?0x7b639e:(i%2?0x7d8390:0x5a606d));
    peb.setColorAt(i,colTmp);
  }
  peb.instanceMatrix.needsUpdate=true;if(peb.instanceColor)peb.instanceColor.needsUpdate=true;S.add(peb);
  const cGeo=new THREE.ConeGeometry(.15,.62,5),cMat=new THREE.MeshBasicMaterial({color:0xffffff});
  const cCnt=touch?70:130,shd=new THREE.InstancedMesh(cGeo,cMat,cCnt);
  for(let i=0;i<cCnt;i++){
    const p=rp(250),frz=inFrozen(p.x,p.z),volc=inVolcanic(p.x,p.z);
    dum.position.set(p.x,H(p.x,p.z)+.2,p.z);
    dum.rotation.set((rnd()-.5)*.45,rnd()*6.28,(rnd()-.5)*.45);
    dum.scale.setScalar(.7+rnd()*1.25);
    dum.updateMatrix();shd.setMatrixAt(i,dum.matrix);
    colTmp.setHex(frz?0x7fe8ff:volc?0xff6a1a:0xb06bff);
    shd.setColorAt(i,colTmp);
  }
  shd.instanceMatrix.needsUpdate=true;if(shd.instanceColor)shd.instanceColor.needsUpdate=true;S.add(shd);
}
// === REFORMA VISUAL CONSOLE (v22): CÉU VIVO (AURORAS + METEOROS + NUVENS) & CLIMA 3D ===
const skyLive=new THREE.Group();S.add(skyLive);
const auroras=[];
{
  const aCols=[0x9b44ff,0x4fd1ff,0xff44aa];
  for(let i=0;i<3;i++){
    const ag=new THREE.CylinderGeometry(185+i*12,195+i*12,26+i*6,28,1,true,i*1.9,2.1);
    const am=new THREE.MeshBasicMaterial({color:aCols[i],transparent:true,opacity:.11,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
    const m=new THREE.Mesh(ag,am);m.position.y=68+i*16;m.rotation.z=(i-1)*.08;
    skyLive.add(m);auroras.push({m,am,ph:i*2.1});
  }
}
const skyMeteors=[];
for(let i=0;i<3;i++){
  const geo=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,0),new THREE.Vector3(14,7,0)]);
  const mat=new THREE.LineBasicMaterial({color:0xfff0c8,transparent:true,opacity:0,fog:false});
  const ln=new THREE.Line(geo,mat);skyLive.add(ln);
  skyMeteors.push({ln,mat,t:3+i*4,dur:0,vx:0,vy:0,vz:0});
}
// === v64.9: COMETA SOLSTÍCIO NO CÉU (FICA MAIOR E MAIS BRILHANTE ATÉ 18/12) ===
const solsticeComet=(()=>{
  const g=new THREE.Group();
  const core=new THREE.Mesh(new THREE.SphereGeometry(2.6,14,12),new THREE.MeshBasicMaterial({color:0xe8fbff,fog:false}));
  const glow=halo(0x4fd1ff,.72);glow.scale.setScalar(26);
  const goldGlow=halo(0xffd34a,.45);goldGlow.scale.setScalar(16);
  const tail1=new THREE.Mesh(new THREE.ConeGeometry(4.2,48,12,1,true),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.28,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
  tail1.rotation.z=-Math.PI/2-.22;tail1.position.set(22,5,0);
  const tail2=new THREE.Mesh(new THREE.ConeGeometry(2.2,34,10,1,true),new THREE.MeshBasicMaterial({color:0xffd34a,transparent:true,opacity:.34,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
  tail2.rotation.z=-Math.PI/2-.22;tail2.position.set(16,3.6,0);
  g.add(core,glow,goldGlow,tail1,tail2);
  const daysLeft=Math.max(0,Math.min(18,(new Date('2026-12-18T00:00:00-03:00').getTime()-Date.now())/86400000));
  const prog=1-daysLeft/18; // 0 (longe) -> 1 (dia 18/12)
  const sc=.85+prog*1.55;
  g.scale.setScalar(sc);
  g.position.set(95,88,-165);
  skyLive.add(g);
  return {g,glow,goldGlow,tail1,tail2,baseSc:sc};
})();
const lowClouds=[];
{
  const cTex=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),g=x.createRadialGradient(32,32,4,32,32,32);g.addColorStop(0,'rgba(195,185,175,.28)');g.addColorStop(1,'rgba(195,185,175,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(cv)})();
  for(let i=0;i<6;i++){
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:cTex,transparent:true,opacity:.32,depthWrite:false}));
    sp.scale.set(22+i*4,6.5,1);S.add(sp);
    lowClouds.push({sp,ox:(i-2.5)*14,oz:((i%3)-1)*18,spd:1.6+i*.35});
  }
}
// Clima 3D por Bioma com InstancedMesh (Neve, Brasas Vulcânicas, Esporos da Cratera)
const climCnt=touch?75:145;
const climMat=new THREE.MeshBasicMaterial({color:0xd8f4ff,transparent:true,opacity:.72});
const climMesh=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.09,0),climMat,climCnt);
climMesh.frustumCulled=false;S.add(climMesh);
const climData=Array.from({length:climCnt},()=>({x:(Math.random()-.5)*38,y:Math.random()*16,z:(Math.random()-.5)*38,s:.6+Math.random()*.9,ph:Math.random()*6.28}));
const _climDum=new THREE.Object3D();
function updWeather3D(dt){
  if(!climMesh.visible)return;
  const onM=curPlanet==='mars'&&!inShipCabin;
  const frz=!onM&&inFrozen(pos.x,pos.z),volc=!onM&&inVolcanic(pos.x,pos.z),crt=!onM&&(Math.hypot(pos.x-CR.x,pos.z-CR.z)<32||inPulseDim);
  climMat.color.setHex(onM?0xf49252:frz?0xdcf6ff:volc?0xff6a1a:crt?0xd066ff:0xa8b8cc);
  climMat.opacity=frz?.82:volc?.9:crt?.78:.28;
  const vy=frz?-3.4:volc?3.2:crt?.45:-.65;
  for(let i=0;i<climCnt;i++){
    const d=climData[i];
    d.y+=vy*dt;d.x+=(onM&&marsStormT>0?18:Math.sin(tm*1.4+d.ph)*(frz?1.2:volc?.9:.4))*dt;
    if(d.y<0)d.y=16;if(d.y>16)d.y=0;
    if(d.x>19)d.x=-19;if(d.x<-19)d.x=19;
    if(d.z>19)d.z=-19;if(d.z<-19)d.z=19;
    _climDum.position.set(pos.x+d.x,pos.y+d.y-2,pos.z+d.z);
    _climDum.rotation.set(tm+d.ph,tm*1.3,0);
    _climDum.scale.setScalar(d.s*(volc?1.25:frz?1.1:.7));
    _climDum.updateMatrix();climMesh.setMatrixAt(i,_climDum.matrix);
  }
  climMesh.instanceMatrix.needsUpdate=true;
}
const dust=new THREE.Points((()=>{const g=new THREE.BufferGeometry(),p=[];for(let i=0;i<350;i++)p.push((Math.random()-.5)*60,Math.random()*8,(Math.random()-.5)*60);g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));return g})(),new THREE.PointsMaterial({color:0xb8a890,size:.1,transparent:true,opacity:.3}));S.add(dust);

// Nave Helios-IX (Visual 3D detalhado + painel externo de status + propulsores p/ decolagem!)
const ship=new THREE.Group();
const shipLights=[];
let shipAnim;
{
  const bodyG=new THREE.Group();
  bodyG.rotation.z=1.08;bodyG.position.set(0,2.45,0);
  const sM=(geo,c,em,ei,met,rou)=>{const o=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:c,emissive:em||0,emissiveIntensity:ei||0,metalness:met!==undefined?met:.55,roughness:rou!==undefined?rou:.36}));o.castShadow=true;o.receiveShadow=true;return o};
  const hull=new THREE.Mesh(new THREE.CylinderGeometry(1.75,2.35,6.8,20),new THREE.MeshStandardMaterial({color:0xdce5ef,map:metalPBR.map,bumpMap:metalPBR.bump,bumpScale:.08,metalness:.68,roughness:.28}));hull.castShadow=hull.receiveShadow=true;bodyG.add(hull);
  const band1=sM(new THREE.CylinderGeometry(1.86,1.98,.55,16),0x2a3646);band1.position.y=2.2;bodyG.add(band1);
  const band2=sM(new THREE.CylinderGeometry(2.24,2.38,.65,16),0xd4742c,0x441a00,.2);band2.position.y=-2.4;bodyG.add(band2);
  const nose=sM(new THREE.ConeGeometry(1.75,3.1,16),0xff6b4a,0x441100,.15,.45,.38);nose.position.y=4.95;bodyG.add(nose);
  const tip=sM(new THREE.CylinderGeometry(.06,.16,.8,8),0x99aabb);tip.position.y=6.7;bodyG.add(tip);
  const cock=sM(new THREE.SphereGeometry(1.15,14,12),0x4fd1ff,0x2299dd,.95,.25,.12);cock.scale.set(1.05,1.25,.55);cock.position.set(0,2.35,1.42);bodyG.add(cock);
  const frame=sM(new THREE.BoxGeometry(1.8,.16,1.2),0x243040);frame.position.set(0,1.65,1.25);bodyG.add(frame);
  // Escotilha lateral blindada + aletas radiadoras + farol de proa
  const hatchR=sM(new THREE.TorusGeometry(.55,.08,8,18),0x263240);hatchR.position.set(0,-.2,1.98);bodyG.add(hatchR);
  const hatchIn=sM(new THREE.CylinderGeometry(.48,.48,.12,14),0x3c4d60);hatchIn.rotation.x=Math.PI/2;hatchIn.position.set(0,-.2,1.94);bodyG.add(hatchIn);
  for(const sx of[-1.92,1.92]){const radP=sM(new THREE.BoxGeometry(.12,2.4,.9),0x1c2836,0xd9822b,.22);radP.position.set(sx,.2,0);bodyG.add(radP)}
  const nBcn=new THREE.Mesh(new THREE.SphereGeometry(.16,8,8),new THREE.MeshBasicMaterial({color:0xffaa33}));nBcn.position.y=7.15;bodyG.add(nBcn);
  for(let i=0;i<3;i++){
    const ang=i*2.094+Math.PI/6;
    const wg=new THREE.Group();wg.rotation.y=ang;
    const fin=sM(new THREE.BoxGeometry(2.1,2.6,.22),0x364456);fin.position.set(2.4,-2.1,0);fin.rotation.z=-.38;wg.add(fin);
    const pod=sM(new THREE.CylinderGeometry(.42,.52,2.2,10),0x495666);pod.position.set(2.75,-2.5,0);wg.add(pod);
    const noz=sM(new THREE.CylinderGeometry(.32,.46,.6,10),0x1c222a);noz.position.set(2.75,-3.75,0);wg.add(noz);
    bodyG.add(wg);
  }
  const mainNoz=sM(new THREE.CylinderGeometry(1.25,1.75,1.1,14),0x202730,0,0,.7,.4);mainNoz.position.y=-3.85;bodyG.add(mainNoz);
  const engGlow=new THREE.Mesh(new THREE.CylinderGeometry(1.05,.2,1.6,12),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false}));
  engGlow.position.y=-4.8;bodyG.add(engGlow);
  const flameOuter=new THREE.Mesh(new THREE.ConeGeometry(1.65,7.5,14),new THREE.MeshBasicMaterial({color:0xff7722,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
  flameOuter.rotation.x=Math.PI;flameOuter.position.y=-7.8;bodyG.add(flameOuter);
  const flameInner=new THREE.Mesh(new THREE.ConeGeometry(.95,5.5,12),new THREE.MeshBasicMaterial({color:0xcff8ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
  flameInner.rotation.x=Math.PI;flameInner.position.y=-6.9;bodyG.add(flameInner);
  ship.add(bodyG);

  for(let i=0;i<3;i++){
    const ind=new THREE.Mesh(new THREE.SphereGeometry(.26,10,10),new THREE.MeshBasicMaterial({color:0xff4040}));
    ind.position.set(-1.5+i*1.5,4.15,0);ship.add(ind);shipLights.push(ind);
  }
  const spCv=document.createElement('canvas');spCv.width=256;spCv.height=128;
  const spCtx=spCv.getContext('2d'),spTex=new THREE.CanvasTexture(spCv);
  const spPed=sM(new THREE.BoxGeometry(.35,1.3,.35),0x263240);spPed.position.set(2.5,.65,2.7);ship.add(spPed);
  const spScr=new THREE.Mesh(new THREE.BoxGeometry(1.75,.88,.08),new THREE.MeshBasicMaterial({map:spTex}));
  spScr.position.set(2.5,1.65,2.7);spScr.rotation.y=.55;ship.add(spScr);
  const sL=new THREE.PointLight(0xff6b4a,.9,22);sL.position.set(0,4.5,1);ship.add(sL);
  shipAnim={bodyG,engGlow,flameOuter,flameInner,sL,spCtx,spTex,spPed,spScr,baseY:H(0,0)};
}
ship.position.set(0,H(0,0),0);S.add(ship);colliders.push({x:0,z:0,r:3.4});
function drawShipPanel(){
  if(!shipAnim)return;
  const x=shipAnim.spCtx;
  x.fillStyle='#05101d';x.fillRect(0,0,256,128);
  x.strokeStyle=shipDoneCount()>=3?'#55ff99':'#4fd1ff';x.lineWidth=3;x.strokeRect(4,4,248,120);
  x.fillStyle='#4fd1ff';x.font='bold 14px system-ui';x.fillText('NAVE HELIOS-IX // STATUS',14,24);
  const rows=[
    ['REATOR PRINCIPAL',reactor.state==2],
    ['COMBUSTIVEL (GEISER)',geyser.state==2],
    ['ANTENAS DE RESGATE',antennas.every(a=>a.done)]
  ];
  rows.forEach(([nm,ok],i)=>{
    const y=48+i*24;
    x.fillStyle=ok?'rgba(85,255,153,.16)':'rgba(255,90,64,.14)';x.fillRect(12,y-14,232,19);
    x.fillStyle=ok?'#55ff99':'#ff8a75';x.font='bold 11px monospace';
    x.fillText((ok?'[OK] ':'[--] ')+nm,18,y);
  });
  shipAnim.spTex.needsUpdate=true;
}

// Base + plataforma + bancada
const B={x:12,z:-6};B.y=H(B.x,B.z);
function addDome(l){const d=new THREE.Mesh(new THREE.SphereGeometry(20+6*(l-1),32,16,0,6.283,0,1.5708),new THREE.MeshStandardMaterial({color:0x88d4ff,map:domeTex,transparent:true,opacity:.12,roughness:.12,metalness:.35,side:THREE.DoubleSide,depthWrite:false}));d.position.set(B.x,B.y,B.z);S.add(d)}
let benchAnim,baseAnim;
{const d=new THREE.Mesh(new THREE.SphereGeometry(6,22,12,0,6.283,0,1.5708),new THREE.MeshStandardMaterial({color:0x88ccff,transparent:true,opacity:.16,side:THREE.DoubleSide}));d.position.set(B.x,B.y,B.z);
const r=new THREE.Mesh(new THREE.CylinderGeometry(6.2,6.4,.5,24),new THREE.MeshStandardMaterial({color:0x232d3b,map:metalPBR.map,bumpMap:metalPBR.bump,bumpScale:.04,metalness:.48,roughness:.58}));r.position.set(B.x,B.y,B.z);r.receiveShadow=true;
// Texturas procedurais da Bancada 3D (mesa holográfica + telas de telemetria)
function makeBenchPadTex(){
  const cv=document.createElement('canvas');cv.width=256;cv.height=128;const x=cv.getContext('2d');
  x.fillStyle='#06131f';x.fillRect(0,0,256,128);
  x.strokeStyle='rgba(79,209,255,.22)';x.lineWidth=1;
  for(let i=0;i<=256;i+=16){x.beginPath();x.moveTo(i,0);x.lineTo(i,128);x.stroke()}
  for(let j=0;j<=128;j+=16){x.beginPath();x.moveTo(0,j);x.lineTo(256,j);x.stroke()}
  x.strokeStyle='#55ff99';x.lineWidth=2;x.strokeRect(6,6,244,116);
  x.beginPath();x.arc(128,64,34,0,6.28);x.stroke();
  x.strokeStyle='#4fd1ff';x.beginPath();x.arc(128,64,20,0,6.28);x.stroke();
  x.fillStyle='#55ff99';x.font='bold 11px monospace';x.fillText('HELIOS-9 // FAB-BAY',14,22);
  const t=new THREE.CanvasTexture(cv);return t;
}
function makeBenchScreenTex(){
  const cv=document.createElement('canvas');cv.width=256;cv.height=128;const x=cv.getContext('2d');
  const gr=x.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#082433');gr.addColorStop(1,'#04101a');
  x.fillStyle=gr;x.fillRect(0,0,256,128);
  x.strokeStyle='#55ff99';x.lineWidth=3;x.strokeRect(4,4,248,120);
  x.fillStyle='#55ff99';x.font='bold 14px system-ui';x.fillText('BANCADA HELIOS-9',14,26);
  x.fillStyle='#4fd1ff';x.font='bold 10px monospace';x.fillText('SISTEMA DE FABRICACAO: ONLINE',14,44);
  for(let i=0;i<6;i++){x.fillStyle=i<4?'#55ff99':'#4fd1ff';x.fillRect(14+i*18,60+(i%2)*8,12,38-(i%3)*10)}
  x.strokeStyle='#4fd1ff';x.lineWidth=2;x.beginPath();
  for(let i=0;i<110;i+=6){const px=132+i,py=82+Math.sin(i*.18)*16;i?x.lineTo(px,py):x.moveTo(px,py)}
  x.stroke();
  x.fillStyle='rgba(85,255,153,.2)';x.fillRect(14,106,228,8);x.fillStyle='#55ff99';x.fillRect(14,106,162,8);
  return new THREE.CanvasTexture(cv);
}
const bench3D=new THREE.Group();bench3D.position.set(B.x,B.y,B.z);
const bM=(geo,c,em,ei,met,rou)=>{const o=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:c,emissive:em||0,emissiveIntensity:ei||0,metalness:met!==undefined?met:.58,roughness:rou!==undefined?rou:.36}));o.castShadow=true;o.receiveShadow=true;return o};
// Plataforma octogonal + anel luminoso no piso
const bBase=bM(new THREE.CylinderGeometry(2.15,2.35,.16,8),0x1a2330,0,0,.6,.5);bBase.position.y=.08;bench3D.add(bBase);
const bRing=new THREE.Mesh(new THREE.TorusGeometry(2.02,.045,6,32),new THREE.MeshBasicMaterial({color:0x55ff99,transparent:true,opacity:.75}));bRing.rotation.x=Math.PI/2;bRing.position.y=.18;bench3D.add(bRing);
for(const sx of[-1.18,1.18]){
  const cab=bM(new THREE.BoxGeometry(.68,.92,1.16),0x243242);cab.position.set(sx,.58,0);bench3D.add(cab);
  const strip=new THREE.Mesh(new THREE.BoxGeometry(.05,.62,.06),new THREE.MeshBasicMaterial({color:0x4fd1ff}));strip.position.set(sx*.72,.58,.58);bench3D.add(strip);
}
// Núcleo energético central sob a bancada
const bCore=bM(new THREE.CylinderGeometry(.26,.26,.82,12),0x1a5a7a,0x4fd1ff,.9,.3,.2);bCore.position.set(0,.56,0);bench3D.add(bCore);
for(const cy of[.38,.74]){const cr=bM(new THREE.TorusGeometry(.32,.04,6,16),0x4a5868);cr.rotation.x=Math.PI/2;cr.position.y=cy;bench3D.add(cr)}
// Tampo industrial + grid holográfico
const bTop=bM(new THREE.BoxGeometry(3.15,.16,1.42),0x2d3c4e,0,0,.65,.32);bTop.position.y=1.08;bench3D.add(bTop);
const bRim=bM(new THREE.BoxGeometry(3.22,.05,1.48),0xd4742c,0x552200,.25,.5,.4);bRim.position.y=1.01;bench3D.add(bRim);
const bPad=new THREE.Mesh(new THREE.PlaneGeometry(1.76,.92),new THREE.MeshBasicMaterial({map:makeBenchPadTex()}));bPad.rotation.x=-Math.PI/2;bPad.position.set(0,1.17,.06);bench3D.add(bPad);
// Acessórios laterais (cilindros, caixa de ferramentas e amostra de cristal)
const t1=bM(new THREE.CylinderGeometry(.11,.11,.36,10),0x4fd1ff,0x1a6a8a,.4);t1.position.set(-1.26,1.34,.25);bench3D.add(t1);
const t2=bM(new THREE.CylinderGeometry(.09,.09,.3,10),0xff9a2e,0x663000,.35);t2.position.set(-1.08,1.31,.38);bench3D.add(t2);
const tbox=bM(new THREE.BoxGeometry(.42,.2,.3),0x455264);tbox.position.set(-1.18,1.26,-.24);bench3D.add(tbox);
const smp=bM(new THREE.OctahedronGeometry(.15,0),0xc66bff,0xb06bff,.8,.2,.2);smp.position.set(1.22,1.34,.22);bench3D.add(smp);
// Pórtico traseiro + barra de luz + 3 monitores curvos de telemetria
for(const sx of[-1.36,1.36]){const pil=bM(new THREE.BoxGeometry(.16,1.82,.18),0x364556);pil.position.set(sx,1.98,-.58);bench3D.add(pil)}
const arch=bM(new THREE.BoxGeometry(2.92,.14,.24),0x364556);arch.position.set(0,2.85,-.54);bench3D.add(arch);
const ledBar=new THREE.Mesh(new THREE.BoxGeometry(2.4,.04,.08),new THREE.MeshBasicMaterial({color:0x7affc0}));ledBar.position.set(0,2.76,-.48);bench3D.add(ledBar);
const scrTex=makeBenchScreenTex(),scrMat=new THREE.MeshBasicMaterial({map:scrTex});
const scMain=new THREE.Mesh(new THREE.BoxGeometry(1.52,.64,.05),scrMat);scMain.position.set(0,2.04,-.5);scMain.rotation.x=-.12;bench3D.add(scMain);
const scL=new THREE.Mesh(new THREE.BoxGeometry(.72,.5,.05),scrMat);scL.position.set(-1.08,1.96,-.34);scL.rotation.set(-.12,.42,0);bench3D.add(scL);
const scR=new THREE.Mesh(new THREE.BoxGeometry(.72,.5,.05),scrMat);scR.position.set(1.08,1.96,-.34);scR.rotation.set(-.12,-.42,0);bench3D.add(scR);
// Projetor holográfico central (cone + octaedro + 2 anéis giratórios)
const bCone=new THREE.Mesh(new THREE.ConeGeometry(.56,.78,16,1,true),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.14,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
bCone.rotation.x=Math.PI;bCone.position.set(0,1.56,.06);bench3D.add(bCone);
const bHolo=new THREE.Group();bHolo.position.set(0,1.64,.06);
const bHoloCore=new THREE.Mesh(new THREE.OctahedronGeometry(.26,0),new THREE.MeshBasicMaterial({color:0x55ff99,wireframe:true}));
const bHoloR1=new THREE.Mesh(new THREE.TorusGeometry(.38,.018,6,24),new THREE.MeshBasicMaterial({color:0x4fd1ff}));
const bHoloR2=new THREE.Mesh(new THREE.TorusGeometry(.46,.014,6,24),new THREE.MeshBasicMaterial({color:0x55ff99}));bHoloR2.rotation.x=Math.PI/2;
const bHalo=halo(0x55ff99,.24);bHalo.scale.setScalar(1.4);
bHolo.add(bHoloCore,bHoloR1,bHoloR2,bHalo);bench3D.add(bHolo);
// Braço robótico articulado de solda/fabricação
const bArm=new THREE.Group();bArm.position.set(1.25,2.45,-.45);
const aSeg1=bM(new THREE.BoxGeometry(.1,.58,.1),0x68788a);aSeg1.position.set(-.18,-.22,.22);aSeg1.rotation.set(.55,0,.45);
const aTip=new THREE.Mesh(new THREE.SphereGeometry(.07,8,8),new THREE.MeshBasicMaterial({color:0xffaa33}));aTip.position.set(-.4,-.46,.42);
bArm.add(aSeg1,aTip);bench3D.add(bArm);
const bLbl=lbl('BANCADA HELIOS-9 [E]',0x55ff99);bLbl.position.set(0,3.35,0);bench3D.add(bLbl);
const benchL=new THREE.PointLight(0x55ff99,.68,15);benchL.position.set(B.x,B.y+2.6,B.z);
benchAnim={holo:bHolo,r1:bHoloR1,r2:bHoloR2,ring:bRing,arm:bArm,lbl:bLbl,L:benchL,fx:0};
S.add(d,r,bench3D,benchL);colliders.push({x:B.x,z:B.z,r:1.55});
addDome(1);
const plat=new THREE.Mesh(new THREE.CylinderGeometry(13,13.4,.3,48),new THREE.MeshStandardMaterial({color:0x4a5566,map:metalPBR.map,bumpMap:metalPBR.bump,bumpScale:.06,metalness:.55,roughness:.42}));plat.position.set(B.x,B.y-.1,B.z);plat.receiveShadow=true;S.add(plat);
const baseRings=[],baseLamps=[];
for(const rd of[5,9,12.5]){const t=new THREE.Mesh(new THREE.TorusGeometry(rd,.07,6,56),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.55}));t.rotation.x=Math.PI/2;t.position.set(B.x,B.y+.2,B.z);S.add(t);baseRings.push(t)}
for(let i=0;i<14;i++){const a=i*.449,x=B.x+Math.cos(a)*12.6,z=B.z+Math.sin(a)*12.6,p=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,1.2,6),new THREE.MeshStandardMaterial({color:0x666d78}));p.position.set(x,B.y+.6,z);S.add(p);const l=new THREE.Mesh(new THREE.SphereGeometry(.14,8,8),new THREE.MeshBasicMaterial({color:0xffe9a8}));l.position.set(x,B.y+1.3,z);S.add(l);baseLamps.push(l)}
// Contêineres de Carga Sci-Fi (v64.14 — substituindo caixas lisas)
[[-4,-9,1.55],[5,-9,1.2],[-9,3,1.38]].forEach(([a,b,s],ci)=>{
  const cg=new THREE.Group();cg.position.set(B.x+a,B.y,B.z+b);cg.rotation.y=a;
  const mBody=new THREE.MeshStandardMaterial({color:0x2b3646,map:metalPBR.map,bumpMap:metalPBR.bump,bumpScale:.05,metalness:.62,roughness:.36});
  const mTrim=new THREE.MeshStandardMaterial({color:0x18202b,metalness:.75,roughness:.32});
  const mStripe=new THREE.MeshStandardMaterial({color:ci===1?0x3a8ee6:0xd9822b,emissive:ci===1?0x103055:0x4a2200,emissiveIntensity:.35,metalness:.45,roughness:.38});
  const mLed=new THREE.MeshBasicMaterial({color:ci===1?0x55ff99:0x4fd1ff});
  const main=new THREE.Mesh(new THREE.BoxGeometry(s,s*.82,s*.92),mBody);main.position.y=s*.43;main.castShadow=main.receiveShadow=true;cg.add(main);
  const lid=new THREE.Mesh(new THREE.BoxGeometry(s*1.04,s*.14,s*.96),mTrim);lid.position.y=s*.86;lid.castShadow=true;cg.add(lid);
  const base=new THREE.Mesh(new THREE.BoxGeometry(s*1.04,s*.12,s*.96),mTrim);base.position.y=s*.06;cg.add(base);
  const band=new THREE.Mesh(new THREE.BoxGeometry(s*1.02,s*.16,s*.94),mStripe);band.position.y=s*.46;cg.add(band);
  for(const sx of[-s*.47,s*.47]){
    const rib=new THREE.Mesh(new THREE.BoxGeometry(s*.1,s*.86,s*.98),mTrim);rib.position.set(sx,s*.45,0);cg.add(rib);
  }
  const latch=new THREE.Mesh(new THREE.BoxGeometry(s*.22,s*.24,s*.08),mTrim);latch.position.set(0,s*.46,s*.47);cg.add(latch);
  const led=new THREE.Mesh(new THREE.BoxGeometry(s*.18,s*.06,s*.09),mLed);led.position.set(0,s*.66,s*.47);cg.add(led);
  S.add(cg);
});

// Núcleo Atmosférico da Base (Visual Padrão Bancada + Controle da Estação [E])
const corePos={x:B.x-4.6,z:B.z-2.6};
const coreG=new THREE.Group();coreG.position.set(corePos.x,B.y,corePos.z);
const cPed=bM(new THREE.CylinderGeometry(1.15,1.35,.32,12),0x202c3c);cPed.position.y=.16;coreG.add(cPed);
const cCol=bM(new THREE.CylinderGeometry(.42,.42,3.1,14),0x163854,0x4fd1ff,.95,.25,.2);cCol.position.y=1.75;coreG.add(cCol);
const cCap=bM(new THREE.CylinderGeometry(1.05,.65,.4,12),0x2d3c4e);cCap.position.y=3.45;coreG.add(cCap);
const cR1=new THREE.Mesh(new THREE.TorusGeometry(.88,.05,6,26),new THREE.MeshBasicMaterial({color:0x4fd1ff}));cR1.rotation.x=Math.PI/2;cR1.position.y=1.35;coreG.add(cR1);
const cR2=new THREE.Mesh(new THREE.TorusGeometry(.72,.045,6,24),new THREE.MeshBasicMaterial({color:0x55ff99}));cR2.rotation.x=Math.PI/2;cR2.position.y=2.25;coreG.add(cR2);
const cOrb=new THREE.Mesh(new THREE.IcosahedronGeometry(.36,0),new THREE.MeshBasicMaterial({color:0x9ff8ff,wireframe:true}));cOrb.position.y=4.05;coreG.add(cOrb);
const cLbl=lbl('NÚCLEO DA BASE [E]',0x4fd1ff);cLbl.position.y=4.85;coreG.add(cLbl);
const cLight=new THREE.PointLight(0x4fd1ff,.72,18);cLight.position.set(corePos.x,B.y+3.2,corePos.z);
S.add(coreG,cLight);colliders.push({x:corePos.x,z:corePos.z,r:1.3});

// Eclusa (Airlock) com Portas Automáticas + Letreiro Luminoso Personalizável
const airPos={x:B.x+10.8,z:B.z-5.4};
const airG=new THREE.Group();airG.position.set(airPos.x,B.y,airPos.z);airG.rotation.y=Math.atan2(10.8,-5.4);
for(const sx of[-2.25,2.25]){
  const pil=bM(new THREE.BoxGeometry(.55,3.2,.85),0x2c3848);pil.position.set(sx,1.6,0);airG.add(pil);
  const str=new THREE.Mesh(new THREE.BoxGeometry(.08,2.5,.9),new THREE.MeshBasicMaterial({color:0x4fd1ff}));str.position.set(sx*.88,1.55,0);airG.add(str);baseRings.push(str);
}
const lintel=bM(new THREE.BoxGeometry(5.2,.65,1.05),0x243040);lintel.position.set(0,3.45,0);airG.add(lintel);
const doorL=bM(new THREE.BoxGeometry(1.92,2.95,.24),0x3c4b5e);doorL.position.set(-.98,1.48,0);
const doorR=bM(new THREE.BoxGeometry(1.92,2.95,.24),0x3c4b5e);doorR.position.set(.98,1.48,0);
airG.add(doorL,doorR);
const signCv=document.createElement('canvas');signCv.width=512;signCv.height=96;
const signCtx=signCv.getContext('2d'),signTex=new THREE.CanvasTexture(signCv);
const signM=new THREE.Mesh(new THREE.BoxGeometry(4.3,.78,.12),new THREE.MeshBasicMaterial({map:signTex}));
signM.position.set(0,4.22,.12);airG.add(signM);
S.add(airG);
// Colisão física nos pilares laterais da Eclusa
{const ay=Math.atan2(10.8,-5.4);
 for(const sx of[-2.25,2.25]){
   const wx=airPos.x+Math.cos(ay)*sx,wz=airPos.z-Math.sin(ay)*sx;
   colliders.push({x:wx,z:wz,r:.52});
 }}

// Escudo Energético do Domo (Ativado durante o Modo Alerta Vermelho!)
const domeShield=new THREE.Mesh(
  new THREE.SphereGeometry(1,26,14,0,6.283,0,1.5708),
  new THREE.MeshBasicMaterial({color:0xff3a3a,transparent:true,opacity:.14,wireframe:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false})
);
domeShield.position.set(B.x,B.y,B.z);domeShield.visible=false;S.add(domeShield);
const buildBoundRing=new THREE.Mesh(new THREE.RingGeometry(.985,1,64),new THREE.MeshBasicMaterial({color:0x55ff99,transparent:true,opacity:.32,side:THREE.DoubleSide,depthWrite:false}));
buildBoundRing.rotation.x=-Math.PI/2;buildBoundRing.position.set(B.x,B.y+.15,B.z);buildBoundRing.scale.setScalar(22);S.add(buildBoundRing);
baseAnim={rings:baseRings,lamps:baseLamps,corePos,cCol,cR1,cR2,cOrb,cLbl,cLight,airPos,doorL,doorR,doorOpen:0,signCtx,signTex,shield:domeShield,boundRing:buildBoundRing};}

// Interior da Cratera (arena profunda com pilares de cristal e núcleo pulsante)
const CR={x:-155,z:-155};CR.y=H(CR.x,CR.z);
const crL=new THREE.PointLight(0xaa33ff,1.6,90);crL.position.set(CR.x,CR.y+7,CR.z);S.add(crL);
{const col=new THREE.Mesh(new THREE.CylinderGeometry(7,7,75,24,1,true),new THREE.MeshBasicMaterial({color:0xaa33ff,transparent:true,opacity:.07,side:THREE.DoubleSide,fog:false}));col.position.set(CR.x,CR.y+37,CR.z);S.add(col);
for(let i=0;i<8;i++){const a=i*.785,px=CR.x+Math.cos(a)*19,pz=CR.z+Math.sin(a)*19;const pil=new THREE.Mesh(new THREE.ConeGeometry(1.2,6.5+i%3*2,5),new THREE.MeshStandardMaterial({color:0x4a186a,emissive:0x9b30ff,emissiveIntensity:.35,flatShading:true}));pil.position.set(px,H(px,pz)+2.5,pz);S.add(pil)}}
const crHeart=new THREE.Mesh(new THREE.IcosahedronGeometry(1.8,1),new THREE.MeshStandardMaterial({color:0x3a0858,emissive:0xc644ff,emissiveIntensity:.9,flatShading:true}));
crHeart.position.set(CR.x,CR.y+2.2,CR.z);S.add(crHeart);
const ring=new THREE.Mesh(new THREE.TorusGeometry(1,.12,8,40),new THREE.MeshBasicMaterial({color:0xcc66ff,transparent:true,opacity:0,fog:false}));ring.rotation.x=Math.PI/2;ring.position.set(CR.x,CR.y+.5,CR.z);S.add(ring);

// === BUNKERS SUBTERRÂNEOS DA HELIOS (2 ESCOTILHAS + INTERIOR FECHADO COM 3 DISJUNTORES) ===
const BUNKERS=[
  {id:0,name:'Bunker Alfa',hx:62,hz:34,vx:720,vz:720,vaultOpen:false,sw:[0,0,0]},
  {id:1,name:'Bunker Ômega',hx:-56,hz:48,vx:720,vz:780,vaultOpen:false,sw:[0,0,0]}
];
window._hubGroups=window._hubGroups||{};const bunkerGroup=new THREE.Group();bunkerGroup.visible=false;window._hubGroups.bunkers=bunkerGroup;S.add(bunkerGroup);
const bunkerSwMeshes=[];
const bunkerVaultMeshes=[];
for(const bk of BUNKERS){
  bk.hy=H(bk.hx,bk.hz);
  const hatch=new THREE.Group();hatch.position.set(bk.hx,bk.hy,bk.hz);
  const hRim=new THREE.Mesh(new THREE.CylinderGeometry(1.75,1.95,.28,12),new THREE.MeshStandardMaterial({color:0x2b3848,metalness:.7,roughness:.35}));hRim.position.y=.14;
  const hLid=new THREE.Mesh(new THREE.CylinderGeometry(1.45,1.45,.12,12),new THREE.MeshStandardMaterial({color:0xff9a2e,emissive:0xff5500,emissiveIntensity:.45,metalness:.6}));hLid.position.y=.26;
  const hLbl=lbl(bk.name.toUpperCase()+' [E] DESCER',0xff9a2e);hLbl.position.y=2.3;
  hatch.add(hRim,hLid,hLbl);S.add(hatch);bk.hatchLbl=hLbl;
  colliders.push({x:bk.hx,z:bk.hz,r:1.45});

  // Câmara subterrânea fechada (piso metálico, paredes, 3 disjuntores e Cofre Blindado)
  const room=new THREE.Group();room.position.set(bk.vx,0,bk.vz);
  const floor=new THREE.Mesh(new THREE.BoxGeometry(22,.5,22),new THREE.MeshStandardMaterial({color:0x161f2c,roughness:.75,metalness:.4}));floor.position.y=-.25;floor.receiveShadow=true;room.add(floor);
  const ceil=new THREE.Mesh(new THREE.BoxGeometry(22,.4,22),new THREE.MeshStandardMaterial({color:0x0c121b,roughness:.9}));ceil.position.y=5.2;room.add(ceil);
  const wMat=new THREE.MeshStandardMaterial({color:0x253346,metalness:.5,roughness:.55});
  const wN=new THREE.Mesh(new THREE.BoxGeometry(22,5.4,.6),wMat);wN.position.set(0,2.7,-10.7);
  const wS=new THREE.Mesh(new THREE.BoxGeometry(22,5.4,.6),wMat);wS.position.set(0,2.7,10.7);
  const wW=new THREE.Mesh(new THREE.BoxGeometry(.6,5.4,22),wMat);wW.position.set(-10.7,2.7,0);
  const wE=new THREE.Mesh(new THREE.BoxGeometry(.6,5.4,22),wMat);wE.position.set(10.7,2.7,0);
  room.add(wN,wS,wW,wE);
  // Escada de saída no centro
  const lad=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,5.2,10),new THREE.MeshStandardMaterial({color:0x55ff99,emissive:0x229955,emissiveIntensity:.5}));lad.position.set(0,2.6,0);room.add(lad);
  const bLight=new THREE.PointLight(0xff4a40,1.4,26);bLight.position.set(0,3.8,0);room.add(bLight);bk.light=bLight;

  // 3 Disjuntores
  const swCoords=[[-7.5,0,-7.5],[7.5,1,-7.5],[0,2,-8.2]];
  swCoords.forEach(([sx,si,sz])=>{
    const sg=new THREE.Group();sg.position.set(sx,0,sz);
    const box=new THREE.Mesh(new THREE.BoxGeometry(.9,1.3,.5),new THREE.MeshStandardMaterial({color:0x2c3a4e,metalness:.6}));box.position.y=.65;
    const led=new THREE.Mesh(new THREE.SphereGeometry(.2,8,8),new THREE.MeshBasicMaterial({color:0xff3b3b}));led.position.set(0,1.55,0);
    const slbl=lbl(`DISJUNTOR #${si+1} [E]`,0xff6b4a);slbl.position.y=2.25;
    sg.add(box,led,slbl);room.add(sg);
    bunkerSwMeshes.push({bkId:bk.id,si,x:bk.vx+sx,z:bk.vz+sz,led,lbl:slbl});
  });

  // Cofre Subterrâneo
  const vg=new THREE.Group();vg.position.set(0,0,7.2);
  const vBox=new THREE.Mesh(new THREE.BoxGeometry(2.4,2.1,1.6),new THREE.MeshStandardMaterial({color:0x36465a,metalness:.75,roughness:.28}));vBox.position.y=1.05;
  const vCore=new THREE.Mesh(new THREE.OctahedronGeometry(.55,0),new THREE.MeshBasicMaterial({color:0xffd34a}));vCore.position.set(0,1.25,.88);vCore.visible=false;
  const vLbl=lbl('COFRE BLINDADO [E]',0xffd34a);vLbl.position.y=2.65;
  vg.add(vBox,vCore,vLbl);room.add(vg);
  bunkerVaultMeshes.push({bkId:bk.id,x:bk.vx,z:bk.vz+7.2,vCore,vLbl});
  const elG=new THREE.Group();elG.position.set(-7.5,0,6.6);
  const elPad=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.65,.18,16),new THREE.MeshStandardMaterial({color:0x2b2042,emissive:0x7a22cc,emissiveIntensity:.55}));elPad.position.y=.09;
  const elRing=new THREE.Mesh(new THREE.TorusGeometry(1.35,.07,6,24),new THREE.MeshBasicMaterial({color:0xffd34a}));elRing.rotation.x=Math.PI/2;elRing.position.y=.22;
  const elLbl=lbl('ELEVADOR MASMORRA [E]',0xffd34a);elLbl.position.y=2.35;
  elG.add(elPad,elRing,elLbl);room.add(elG);
  bunkerGroup.add(room);
}

// === MASMORRA SUBTERRÂNEA POR ANDARES (ANDAR 1, 2, 3...) (v35) ===
let mechUp={over:0},vegaSpec='',inCave=false;
// === #9 BIOMA CEMITÉRIO DE NAVES (CARCAÇAS GIGANTES + 3 PORTAS SELADAS CORTÁVEIS) (v36) ===
const SHIP_DOORS=[];
{
  const mHull=new THREE.MeshStandardMaterial({color:0x364252,metalness:.62,roughness:.44});
  const mRust=new THREE.MeshStandardMaterial({color:0x5c3828,metalness:.45,roughness:.68});
  const mDoor=new THREE.MeshStandardMaterial({color:0xff7722,emissive:0x662200,emissiveIntensity:.65,metalness:.7,roughness:.3});
  const wrecks=[[136,14,0.2,'Cargueiro Atlas-4'],[168,42,-0.5,'Cruzador Vespera'],[132,-28,0.8,'Fragata Orion']];
  wrecks.forEach(([wx,wz,ry,nm],idx)=>{
    const wy=H(wx,wz),wg=new THREE.Group();wg.position.set(wx,wy,wz);wg.rotation.y=ry;
    const fl=new THREE.Mesh(new THREE.BoxGeometry(5.2,.3,11),mHull);fl.position.y=.15;wg.add(fl);
    const wL=new THREE.Mesh(new THREE.BoxGeometry(.45,3.4,11),mHull);wL.position.set(-2.4,1.8,0);wg.add(wL);
    const wR=new THREE.Mesh(new THREE.BoxGeometry(.45,3.4,11),mRust);wR.position.set(2.4,1.8,0);wg.add(wR);
    const rf=new THREE.Mesh(new THREE.BoxGeometry(5.2,.35,8.5),mRust);rf.position.set(0,3.55,-1);wg.add(rf);
    const dr=new THREE.Mesh(new THREE.BoxGeometry(4.2,2.9,.35),mDoor);dr.position.set(0,1.65,3.6);wg.add(dr);
    const dlbl=lbl('PORTA SELADA [E] CORTAR (SABRE/LASER)',0xffaa33);dlbl.position.set(0,3.6,3.6);wg.add(dlbl);
    const lgt=new THREE.PointLight(0xff7722,1.4,18);lgt.position.set(0,2.6,0);wg.add(lgt);
    S.add(wg);
    const dx=wx+Math.sin(ry)*3.6,dz=wz+Math.cos(ry)*3.6;
    SHIP_DOORS.push({id:idx,name:nm,x:dx,z:dz,mesh:dr,lbl:dlbl,open:false});
  });
}

// === #10 CAVERNAS E TÚNEIS NATURAIS (CONECTANDO PLANÍCIE, ZONA CONGELADA E FISSURA VULCÂNICA) (v36) ===
const CAVE_HUB={x:-880,z:-880};
const CAVE_PORTS=[
  {id:0,name:'Túnel da Planície',ox:38,oz:6,ix:CAVE_HUB.x,iz:CAVE_HUB.z+36,col:0x4fd1ff},
  {id:1,name:'Túnel da Zona Congelada',ox:22,oz:-126,ix:CAVE_HUB.x+32,iz:CAVE_HUB.z-18,col:0x7fe8ff},
  {id:2,name:'Túnel da Fissura Vulcânica',ox:-18,oz:122,ix:CAVE_HUB.x-32,iz:CAVE_HUB.z-18,col:0xff6622},
  {id:3,name:'Túnel da Floresta Bio',ox:224,oz:186,ix:CAVE_HUB.x+32,iz:CAVE_HUB.z+22,col:0x55ffbb},
  {id:4,name:'Túnel do Cânion Obsidiana',ox:-224,oz:186,ix:CAVE_HUB.x-32,iz:CAVE_HUB.z+22,col:0xc66bff}
];
{
  const cg=new THREE.Group();cg.position.set(CAVE_HUB.x,0,CAVE_HUB.z);
  const cFl=new THREE.Mesh(new THREE.CylinderGeometry(48,48,.6,32),new THREE.MeshStandardMaterial({color:0x141824,roughness:.9}));cFl.position.y=-.3;cFl.receiveShadow=true;cg.add(cFl);
  const cRoof=new THREE.Mesh(new THREE.SphereGeometry(49,24,14,0,6.28,0,1.57),new THREE.MeshStandardMaterial({color:0x0c0e18,side:THREE.BackSide,roughness:.95}));cg.add(cRoof);
  const riv=new THREE.Mesh(new THREE.PlaneGeometry(11,92),new THREE.MeshBasicMaterial({color:0x22e8ff,transparent:true,opacity:.68}));
  riv.rotation.x=-Math.PI/2;riv.position.set(0,.05,0);cg.add(riv);
  const cL=new THREE.PointLight(0x4fd1ff,.45,42);cL.position.set(0,12,0);cg.add(cL);
  const cL2=new THREE.PointLight(0x55ffbb,.42,30);cL2.position.set(22,7,14);cg.add(cL2);
  const cL3=new THREE.PointLight(0xc66bff,.42,30);cL3.position.set(-22,7,-14);cg.add(cL3);
  const mStal=new THREE.MeshStandardMaterial({color:0x2c3448,flatShading:true,roughness:.85});
  const mCryC=new THREE.MeshStandardMaterial({color:0x55ffdd,emissive:0x18a8aa,emissiveIntensity:.85,flatShading:true});
  window.CAVE_STALACTITES=[];
  for(let i=0;i<24;i++){
    const a=i*.262,r=10+(i%4)*8.5,h=3.5+(i%3)*2.2;
    const lx=Math.cos(a)*r,lz=Math.sin(a)*r,ly=16+(i%3)*2.5;
    const st=new THREE.Mesh(new THREE.ConeGeometry(.75,h,5),mStal);
    st.rotation.x=Math.PI;st.position.set(lx,ly,lz);cg.add(st);
    window.CAVE_STALACTITES.push({m:st,wx:CAVE_HUB.x+lx,wz:CAVE_HUB.z+lz,y0:ly,st:'up',t:0,vy:0});
  }
  for(let i=0;i<18;i++){
    const a=i*.349,r=12+(i%3)*9.5;
    if(Math.abs(Math.cos(a)*r)<7)continue;
    const sp=new THREE.Mesh(new THREE.ConeGeometry(.75,3.2+(i%3)*1.2,5),i%2?mCryC:mStal);
    sp.position.set(Math.cos(a)*r,1.6,Math.sin(a)*r);cg.add(sp);
  }
  const mRuin=new THREE.MeshStandardMaterial({color:0x364254,metalness:.5,roughness:.5});
  for(const[rx,rz]of[[-18,12],[-14,16],[-22,16],[-18,20]]){
    const pil=new THREE.Mesh(new THREE.BoxGeometry(1.4,4.8,1.4),mRuin);pil.position.set(rx,2.4,rz);cg.add(pil);
  }
  const alt=new THREE.Mesh(new THREE.OctahedronGeometry(1.1,0),new THREE.MeshBasicMaterial({color:0xffd34a}));alt.position.set(-18,2.2,16);cg.add(alt);
  cg.visible=false;window._hubGroups.cave=cg;S.add(cg);
  for(const cp of CAVE_PORTS){
    const arch=new THREE.Group();arch.position.set(cp.ox,H(cp.ox,cp.oz),cp.oz);
    const rkM=new THREE.Mesh(new THREE.TorusGeometry(2.1,.55,7,14,Math.PI),new THREE.MeshStandardMaterial({color:0x3c3f4c,flatShading:true}));rkM.position.y=.4;arch.add(rkM);
    const gl=new THREE.Mesh(new THREE.CircleGeometry(1.7,14),new THREE.MeshBasicMaterial({color:0x060912,side:THREE.DoubleSide}));gl.position.y=1.2;arch.add(gl);
    const lb=lbl(cp.name.toUpperCase()+' [E] ENTRAR',cp.col);lb.position.y=3.4;arch.add(lb);S.add(arch);

    const ex=new THREE.Group();ex.position.set(cp.ix,0,cp.iz);
    const rg=new THREE.Mesh(new THREE.TorusGeometry(1.6,.12,6,20),new THREE.MeshBasicMaterial({color:cp.col}));rg.position.y=1.8;ex.add(rg);
    const el=lbl('SAÍDA: '+cp.name.toUpperCase()+' [E]',cp.col);el.position.y=3.8;ex.add(el);S.add(ex);
  }
}
function enterCave(cp){
  clearTransientFX();inCave=true;curBunker=-1;DUNG.inDung=false;rid=false;inMech=false;
  pos.set(cp.ix,0,cp.iz);jh=0;jv=0;
  snd(220,.3,'sine',.12,120);
  if(!enemies.some(e=>!e.userData.dead&&e.userData.inCave)){
    for(let k=0;k<3;k++){
      const a=k*2.1,e=spawnE(0,CAVE_HUB.x+Math.cos(a)*6,CAVE_HUB.z+Math.sin(a)*6);
      if(e)e.userData.inCave=1;
    }
  }
  showLog(`<b>Caverna Subterrânea:</b> Túneis naturais ligam a Planície, a Zona Congelada e a Fissura Vulcânica!`);
}
function exitCave(cp){
  clearTransientFX();inCave=false;pos.set(cp.ox,0,cp.oz+2.5);jh=0;jv=0;
  snd(480,.25,'sine',.11,880);
  showLog(`<b>Saída do Túnel:</b> Você emergiu em <b>${cp.name}</b>!`);
}

// === #20 ÁRVORE DE ESPECIALIZAÇÃO DA ENG. VEGA (v36) ===
const VEGA_SPECS=[
  {id:'eng',n:'Engenheira de Campo',col:'#4fd1ff',ic:'base',d:'Torres atiram +35% mais rápido e causam +25% de dano. Rover e Mech gastam 30% menos combustível/energia.'},
  {id:'hunter',n:'Caçadora de Elite',col:'#ffd34a',ic:'wpn',d:'+25% de dano em todas as armas e +25% de chance de Acerto Crítico (2x dano) em qualquer disparo.'},
  {id:'psy',n:'Psíquica Lunar',col:'#c66bff',ic:'pulse',d:'Suprema (ULT) carrega +40% mais rápido. Pulso Psíquico [Z] tem metade do tempo de recarga e +50% dano.'}
];
function setVegaSpec(id){
  vegaSpec=id;snd(760,.25,'sine',.12,1380);
  const sp=VEGA_SPECS.find(x=>x.id===id);
  showLog(`<b>Especialização ativada:</b> ${sp.n}!`);
  if(sysOpen)renderSpecTree();
}
function renderSpecTree(){
  $('sysui').innerHTML=sysHead('ESPECIALIZAÇÃO DA ENG. VEGA','ESCOLHA SEU FOCO DE COMBATE (TROQUE QUANDO QUISER)','star','#ffd34a','')+
  `<div class="sbody"><div class="sgrid">`+
  VEGA_SPECS.map(sp=>{
    const on=vegaSpec===sp.id;
    return `<div class="scard ${on?'dn':'ok'}" style="border-color:${sp.col}">
      <div><div class="sh"><b style="color:${sp.col}">${IC[sp.ic]} ${sp.n}</b><span class="btag ${on?'dn':'ok'}">${on?'ATIVA':'Escolher'}</span></div>
      <small style="margin-top:6px;color:#d6ecff">${sp.d}</small></div>
      <button style="width:100%;padding:9px;background:${on?'#55ff99':sp.col};color:#001418" onclick="setVegaSpec('${sp.id}')">${on?'ESPECIALIZAÇÃO ATIVA':'ATIVAR FOCO'}</button>
    </div>`;
  }).join('')+`</div></div>`;
}

// === NAVE EXPLORÁVEL POR DENTRO (ORBIT_HUB) & MARTE HABITÁVEL REAL (MARS_HUB) (v50) ===
let curPlanet='kerberos',inShipCabin=false,marsAct2=0,marsChoice='';
// Coordenadas isoladas (2400m de distância — impossível ir andando de Kerberos para Marte!)
const ORBIT_HUB={x:2400,z:-2400};
const MARS_HUB={x:-2400,z:2400};
const MARS_NPCS=[
  {id:'lyra',name:'Cmdt. Lyra (Rebeldes)',x:MARS_HUB.x-12,z:MARS_HUB.z+8,col:0x55ff99},
  {id:'kael',name:'Eng. Kael (Loja de Marte)',x:MARS_HUB.x+12,z:MARS_HUB.z+8,col:0xffaa44}
];
const marsAnims={trees:[],devils:[],ships:[],beacons:[],holo:null,radar:null,rivTex:null,marsSky:null,waterSpray:[]};
{
  // 1. Cabine da Nave Helios-IX (Explorável por dentro!)
  const sg=new THREE.Group();sg.position.set(ORBIT_HUB.x,0,ORBIT_HUB.z);
  const sFl=new THREE.Mesh(new THREE.BoxGeometry(14,.5,18),new THREE.MeshStandardMaterial({color:0x1b2636,metalness:.6,roughness:.35}));sFl.position.y=-.25;sFl.receiveShadow=true;sg.add(sFl);
  const sCeil=new THREE.Mesh(new THREE.BoxGeometry(14,.4,18),new THREE.MeshStandardMaterial({color:0x0f1724}));sCeil.position.y=5.4;sg.add(sCeil);
  const mWall=new THREE.MeshStandardMaterial({color:0x26354a,metalness:.55,roughness:.4});
  const wL=new THREE.Mesh(new THREE.BoxGeometry(.5,5.4,18),mWall);wL.position.set(-7,2.7,0);sg.add(wL);
  const wR=new THREE.Mesh(new THREE.BoxGeometry(.5,5.4,18),mWall);wR.position.set(7,2.7,0);sg.add(wR);
  const wB=new THREE.Mesh(new THREE.BoxGeometry(14,5.4,.5),mWall);wB.position.set(0,2.7,9);sg.add(wB);
  const win=new THREE.Mesh(new THREE.PlaneGeometry(12.5,4.2),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.12,side:THREE.DoubleSide}));win.position.set(0,2.8,-8.8);sg.add(win);
  const pKerb=new THREE.Mesh(new THREE.SphereGeometry(2.6,18,16),new THREE.MeshBasicMaterial({color:0x7c8ca8}));pKerb.position.set(-5,3.2,-20);sg.add(pKerb);
  const pMars=new THREE.Mesh(new THREE.SphereGeometry(3.4,18,16),new THREE.MeshBasicMaterial({color:0xe86b3a}));pMars.position.set(5.5,3.5,-22);sg.add(pMars);
  const navB=new THREE.Mesh(new THREE.BoxGeometry(3.2,1.2,1.1),new THREE.MeshStandardMaterial({color:0x162438,emissive:0x1866aa,emissiveIntensity:.6,metalness:.7}));navB.position.set(0,.6,-6.2);sg.add(navB);
  const navL=lbl('PAINEL DE NAVEGAÇÃO [E]',0x4fd1ff);navL.position.set(0,2.4,-6.2);sg.add(navL);
  // Mesa Holográfica Estelar Central + Estante de Troféus 3D dos Chefes na parede esquerda
  const hTab=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.7,.95,12),new THREE.MeshStandardMaterial({color:0x1b2533,metalness:.7,roughness:.3}));hTab.position.set(0,.48,-1.2);sg.add(hTab);
  const hOrb=new THREE.Mesh(new THREE.IcosahedronGeometry(.72,1),new THREE.MeshBasicMaterial({color:0x4fd1ff,wireframe:true}));hOrb.position.set(0,1.75,-1.2);sg.add(hOrb);
  const hRg=new THREE.Mesh(new THREE.TorusGeometry(1.15,.035,6,28),new THREE.MeshBasicMaterial({color:0xd9822b}));hRg.rotation.x=Math.PI/2;hRg.position.set(0,1.75,-1.2);sg.add(hRg);
  window.cabinMapAnim={orb:hOrb,rg:hRg};
  const shelf=new THREE.Mesh(new THREE.BoxGeometry(.9,1.2,9.4),new THREE.MeshStandardMaterial({color:0x1e2836,metalness:.65,roughness:.35}));shelf.position.set(-6.2,.6,.5);sg.add(shelf);
  const trLbl=lbl('SALA DE TROFÉUS 3D',0xf0a14b);trLbl.position.set(-5.8,3.2,.5);sg.add(trLbl);
  window.cabinTrophies=[];
  const tDefs=[
    ['col',0x66e0ff,'Colosso'],['sen',0xff9a2e,'Sentinela'],['esp',0xc66bff,'Espectro'],
    ['tit',0xff5511,'Titã'],['lev',0xffd34a,'Leviatã'],['b',0xd844ff,'Marek'],
    ['vance',0xff3322,'Vance'],['korr',0xd844ff,'Korr'],['kraken',0x33ffd6,'Kraken'],['final',0x4fd1ff,'Ômega']
  ];
  tDefs.forEach(([k,col,nm],idx)=>{
    const tz=-3.6+idx*.92;
    const ped=new THREE.Mesh(new THREE.CylinderGeometry(.24,.28,.18,10),new THREE.MeshStandardMaterial({color:0x2d3a4b,metalness:.7}));ped.position.set(-6.15,1.29,tz);sg.add(ped);
    const stat=new THREE.Mesh(idx%2?new THREE.OctahedronGeometry(.26,0):new THREE.DodecahedronGeometry(.25,0),new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.65,metalness:.75,roughness:.2}));
    stat.position.set(-6.15,1.68,tz);stat.visible=false;sg.add(stat);
    window.cabinTrophies.push({k,m:stat});
  });
  const cabL=new THREE.PointLight(0x4fd1ff,2.2,28);cabL.position.set(0,4.2,0);sg.add(cabL);
  sg.visible=false;window._hubGroups.cabin=sg;S.add(sg);

  // 2. MARTE HABITÁVEL REAL — Textura de solo alaranjado marciano, céu marciano, cânions, rio animado, redemoinhos e naves patrulhando!
  const marsTex=(()=>{
    const cv=document.createElement('canvas');cv.width=cv.height=512;const x=cv.getContext('2d');
    x.fillStyle='#cc5c2c';x.fillRect(0,0,512,512);
    for(let i=0;i<40;i++){
      const cx=Math.random()*512,cy=Math.random()*512,r=22+Math.random()*75;
      const g=x.createRadialGradient(cx,cy,4,cx,cy,r);
      g.addColorStop(0,i%2?'rgba(235,132,68,.38)':'rgba(128,42,16,.42)');
      g.addColorStop(1,'rgba(204,92,44,0)');
      x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,6.28);x.fill();
    }
    for(let i=0;i<3600;i++){
      const v=150+Math.random()*90|0;
      x.fillStyle=`rgba(${v},${Math.round(v*.48)},${Math.round(v*.22)},.32)`;
      x.fillRect(Math.random()*512,Math.random()*512,2,2);
    }
    const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(14,14);return t;
  })();
  const rivTex=(()=>{
    const cv=document.createElement('canvas');cv.width=128;cv.height=256;const x=cv.getContext('2d');
    x.fillStyle='#14b8e6';x.fillRect(0,0,128,256);
    for(let i=0;i<24;i++){
      x.fillStyle=i%2?'rgba(150,248,255,.35)':'rgba(12,110,160,.28)';
      x.fillRect(0,i*11,128,4);
    }
    const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,10);return t;
  })();
  marsAnims.rivTex=rivTex;

  // Domo de céu exclusivo de Marte Habitável (horizonte alaranjado-salmão -> azul celeste terraformado + Fobos & Deimos)
  const mSkyG=new THREE.SphereGeometry(260,28,18),mpA=mSkyG.attributes.position,mcA=[];
  for(let i=0;i<mpA.count;i++){
    const t=Math.max(0,Math.min(1,mpA.getY(i)/180));
    mcA.push(.88*(1-t)+.14*t, .44*(1-t)+.38*t, .22*(1-t)+.68*t);
  }
  mSkyG.setAttribute('color',new THREE.Float32BufferAttribute(mcA,3));
  const marsSky=new THREE.Mesh(mSkyG,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false}));
  marsSky.position.set(MARS_HUB.x,0,MARS_HUB.z);marsSky.visible=false;S.add(marsSky);
  // Luas marcianas Fobos e Deimos no céu de Marte
  const phob=new THREE.Mesh(new THREE.DodecahedronGeometry(7,1),new THREE.MeshBasicMaterial({color:0xd8b89a,fog:false}));phob.position.set(-85,95,-110);marsSky.add(phob);
  const deim=new THREE.Mesh(new THREE.DodecahedronGeometry(3.8,1),new THREE.MeshBasicMaterial({color:0xe8ccb0,fog:false}));deim.position.set(95,78,-90);marsSky.add(deim);
  marsAnims.marsSky=marsSky;

  const mg=new THREE.Group();mg.position.set(MARS_HUB.x,0,MARS_HUB.z);
  const mFl=new THREE.Mesh(new THREE.CylinderGeometry(185,185,.8,56),new THREE.MeshStandardMaterial({color:0xd96834,map:marsTex,roughness:.88,metalness:.05}));
  mFl.position.y=-.4;mFl.receiveShadow=true;mg.add(mFl);
  // Rio azul cristalino animado atravessando o vale marciano (ampliado + Ponte Metálica!)
  const mRiv=new THREE.Mesh(new THREE.PlaneGeometry(16,320),new THREE.MeshBasicMaterial({map:rivTex,transparent:true,opacity:.86}));
  mRiv.rotation.x=-Math.PI/2;mRiv.position.set(22,.08,0);mg.add(mRiv);
  for(const sx of[13.5,30.5]){
    const bank=new THREE.Mesh(new THREE.PlaneGeometry(3.8,320),new THREE.MeshStandardMaterial({color:0x2ea872,roughness:.9}));
    bank.rotation.x=-Math.PI/2;bank.position.set(sx,.04,0);mg.add(bank);
  }
  // 2 Pontes Metálicas cruzando o Rio Marciano
  const mBrdg=new THREE.MeshStandardMaterial({color:0x36465a,metalness:.65,roughness:.35});
  for(const bz of[10,-52]){
    const br=new THREE.Mesh(new THREE.BoxGeometry(22,.35,6.5),mBrdg);br.position.set(22,.22,bz);mg.add(br);
    for(const sz of[-3.1,3.1]){const rl=new THREE.Mesh(new THREE.BoxGeometry(22,.85,.22),new THREE.MeshBasicMaterial({color:0x4fd1ff}));rl.position.set(22,.7,bz+sz);mg.add(rl)}
  }
  // Cânions e Montanhas Vermelhas (Mesas Marcianas) cercando o vale gigante (165m!)
  const mMesa=new THREE.MeshStandardMaterial({color:0xa83e1c,map:marsTex,flatShading:true,roughness:.92});
  const mMesaTop=new THREE.MeshStandardMaterial({color:0xd46a38,flatShading:true,roughness:.88});
  for(let i=0;i<34;i++){
    const a=(i/34)*6.283,r=162+(i%3)*9,h=16+(i%4)*8,w=14+(i%3)*6;
    const ms=new THREE.Mesh(new THREE.CylinderGeometry(w*.62,w,h,7),i%2?mMesa:mMesaTop);
    ms.position.set(Math.cos(a)*r,h/2-.5,Math.sin(a)*r);ms.rotation.y=i*.8;mg.add(ms);
  }
  // Pedras alaranjadas espalhadas pelo solo marciano
  for(let i=0;i<36;i++){
    const a=i*1.17,r=14+((i*23)%72),rx=Math.cos(a)*r,rz=Math.sin(a)*r;
    if(Math.abs(rx-18)<10||Math.hypot(rx,rz-28)<11||Math.hypot(rx,rz-8)<14)continue;
    const rk=new THREE.Mesh(new THREE.DodecahedronGeometry(.8+(i%3)*.55,0),mMesa);
    rk.scale.set(1.2,.65,1.1);rk.position.set(rx,.35,rz);rk.rotation.y=i;mg.add(rk);
  }

  // Plataforma de Pouso + Nave Helios-IX estacionada em Marte!
  const pad=new THREE.Mesh(new THREE.CylinderGeometry(7.2,7.8,.32,24),new THREE.MeshStandardMaterial({color:0x2c3b4e,metalness:.65}));pad.position.set(0,.16,28);mg.add(pad);
  const padRg=new THREE.Mesh(new THREE.TorusGeometry(6.8,.16,6,32),new THREE.MeshBasicMaterial({color:0x55ff99}));padRg.rotation.x=Math.PI/2;padRg.position.set(0,.36,28);mg.add(padRg);
  const shipMars=new THREE.Group();shipMars.position.set(0,3.2,28);
  const smHull=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.9,5.4,14),new THREE.MeshStandardMaterial({color:0xdce5ef,metalness:.65,roughness:.3}));shipMars.add(smHull);
  const smNose=new THREE.Mesh(new THREE.ConeGeometry(1.4,2.4,14),new THREE.MeshStandardMaterial({color:0xff6b4a,metalness:.5}));smNose.position.y=3.9;shipMars.add(smNose);
  const smCock=new THREE.Mesh(new THREE.SphereGeometry(.85,12,10),new THREE.MeshBasicMaterial({color:0x4fd1ff}));smCock.position.set(0,1.6,1.15);shipMars.add(smCock);
  const smFlO=new THREE.Mesh(new THREE.ConeGeometry(1.4,6.2,12),new THREE.MeshBasicMaterial({color:0xff7722,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
  smFlO.rotation.x=Math.PI;smFlO.position.y=-5.6;shipMars.add(smFlO);
  const smFlI=new THREE.Mesh(new THREE.ConeGeometry(.8,4.4,10),new THREE.MeshBasicMaterial({color:0x7fe8ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
  smFlI.rotation.x=Math.PI;smFlI.position.y=-4.9;shipMars.add(smFlI);
  mg.add(shipMars);
  marsAnims.shipMars=shipMars;marsAnims.smFlO=smFlO;marsAnims.smFlI=smFlI;
  const padL=lbl('EMBARCAR NA NAVE HELIOS-IX [E]',0x55ff99);padL.position.set(0,8.2,28);mg.add(padL);

  // Vegetação Marciana Animada (árvores que balançam suavemente ao vento!)
  const mTrk=new THREE.MeshStandardMaterial({color:0x6b3a24,roughness:.85});
  const mLeaf=new THREE.MeshStandardMaterial({color:0x26e896,emissive:0x0c5c3a,emissiveIntensity:.35,flatShading:true});
  for(let i=0;i<30;i++){
    const a=i*.42,r=20+(i%5)*12,tx=Math.cos(a)*r,tz=Math.sin(a)*r;
    if(Math.abs(tx-18)<10||Math.hypot(tx,tz-28)<12||Math.hypot(tx,tz-8)<11)continue;
    const tg=new THREE.Group();tg.position.set(tx,0,tz);
    const tr=new THREE.Mesh(new THREE.CylinderGeometry(.25,.42,3.8,7),mTrk);tr.position.y=1.9;tg.add(tr);
    const lf=new THREE.Mesh(new THREE.DodecahedronGeometry(1.65+(i%3)*.4,0),mLeaf);lf.position.y=4.2;tg.add(lf);
    mg.add(tg);marsAnims.trees.push({g:tg,ph:i*.9});
  }

  // Redemoinhos de Poeira Marciana Animados (Dust Devils!)
  const mDust=new THREE.MeshBasicMaterial({color:0xf28d4b,transparent:true,opacity:.26,side:THREE.DoubleSide,depthWrite:false});
  for(let i=0;i<3;i++){
    const dg=new THREE.Group();
    const c1=new THREE.Mesh(new THREE.ConeGeometry(2.4,9.5,12,1,true),mDust);c1.rotation.x=Math.PI;c1.position.y=4.8;dg.add(c1);
    const c2=new THREE.Mesh(new THREE.TorusGeometry(1.7,.12,6,18),mDust);c2.rotation.x=Math.PI/2;c2.position.y=2.2;dg.add(c2);
    mg.add(dg);marsAnims.devils.push({g:dg,cx:(-35+i*35),cz:(-15+i*18),r:14+i*5,ph:i*2.1});
  }

  // Posto Rebelde Animado (Biodomo + Globo Holográfico de Marte girando + Antena Radar)
  const rDome=new THREE.Mesh(new THREE.SphereGeometry(7.5,18,12,0,6.28,0,1.57),new THREE.MeshStandardMaterial({color:0x55ff99,transparent:true,opacity:.2,side:THREE.DoubleSide}));rDome.position.set(0,0,8);mg.add(rDome);
  const mHolo=new THREE.Mesh(new THREE.IcosahedronGeometry(1.05,1),new THREE.MeshBasicMaterial({color:0xff8844,wireframe:true}));mHolo.position.set(0,2.2,8);mg.add(mHolo);marsAnims.holo=mHolo;
  const rRad=new THREE.Group();rRad.position.set(0,7.8,8);
  const rDish=new THREE.Mesh(new THREE.ConeGeometry(1.1,.55,12,1,true),new THREE.MeshStandardMaterial({color:0xdce8f5,side:THREE.DoubleSide}));rDish.rotation.x=.9;rRad.add(rDish);
  mg.add(rRad);marsAnims.radar=rRad;

  // Base da Empresa Helios ao norte de Marte com torres de alerta piscando
  const mHel=new THREE.MeshStandardMaterial({color:0x242e3d,metalness:.68,roughness:.32});
  for(const[rx,rz]of[[-18,-32],[-6,-40],[6,-34],[-12,-46]]){
    const blkM=new THREE.Mesh(new THREE.BoxGeometry(6,5.2,3.4),mHel);blkM.position.set(rx,2.6,rz);mg.add(blkM);
    const bcn=new THREE.Mesh(new THREE.SphereGeometry(.38,8,8),new THREE.MeshBasicMaterial({color:0xff2a2a}));bcn.position.set(rx,5.6,rz);mg.add(bcn);
    marsAnims.beacons.push(bcn);
  }
  // 2 Naves-Patrulha da Empresa Helios voando em círculos no céu de Marte!
  for(let i=0;i<2;i++){
    const ng=new THREE.Group();
    const nb=new THREE.Mesh(new THREE.ConeGeometry(1.2,4.2,6),new THREE.MeshStandardMaterial({color:0x1b222e,emissive:0xff2211,emissiveIntensity:.35,metalness:.75}));nb.rotation.x=Math.PI/2;ng.add(nb);
    const nw=new THREE.Mesh(new THREE.BoxGeometry(5.6,.18,1.2),new THREE.MeshStandardMaterial({color:0x2b3646}));ng.add(nw);
    const nl=new THREE.Mesh(new THREE.ConeGeometry(3.2,14,12,1,true),new THREE.MeshBasicMaterial({color:0xff3b30,transparent:true,opacity:.14,side:THREE.DoubleSide,depthWrite:false}));nl.position.y=-7.2;ng.add(nl);
    mg.add(ng);marsAnims.ships.push({g:ng,r:28+i*14,h:18+i*5,ph:i*3.14,spd:.48+i*.18});
  }

  const mL=new THREE.PointLight(0xffb470,2.4,155);mL.position.set(0,42,0);mg.add(mL);
  mg.visible=false;window._hubGroups.mars=mg;S.add(mg);
  for(const npc of MARS_NPCS){
    const nm=makeAstronaut(npc.col,0x1e2b3c);
    nm.g.position.set(npc.x,0,npc.z);
    const nl=lbl(npc.name.toUpperCase()+' [E]',npc.col);nl.position.y=2.55;nm.g.add(nl);
    S.add(nm.g);npc.m=nm.g;npc.armR=nm.armR;
  }

  // === CAMPANHA EXPANDIDA DO ATO 2: A REBELIÃO DE MARTE (v52) ===
  // Escudo Gigante Vermelho da Fortaleza do Diretor Vance (cai após sabotar os 3 Geradores!)
  const fShld=new THREE.Mesh(new THREE.SphereGeometry(28,24,14,0,6.28,0,1.57),new THREE.MeshBasicMaterial({color:0xff2a22,transparent:true,opacity:.22,side:THREE.DoubleSide,wireframe:false,depthWrite:false}));
  fShld.position.set(MARS_HUB.x-6,0,MARS_HUB.z-68);S.add(fShld);
  const fShldW=new THREE.Mesh(new THREE.SphereGeometry(28.2,18,10,0,6.28,0,1.57),new THREE.MeshBasicMaterial({color:0xff6b4a,transparent:true,opacity:.35,wireframe:true}));
  fShldW.position.set(MARS_HUB.x-6,0,MARS_HUB.z-68);S.add(fShldW);
  marsAnims.fortShield=fShld;marsAnims.fortShieldW=fShldW;

  // 3 Celas de Rebeldes Capturados (Cap 2.2)
  window.MARS_CELLS=[
    {id:0,name:'Dra. Lin (Médica)',ox:-78,oz:18,freed:false,reward:'Cura total + coordenadas dos Geradores'},
    {id:1,name:'Piloto Tarek (Veículos)',ox:76,oz:16,freed:false,reward:'Ativa Rover Marciano no Posto Rebelde!'},
    {id:2,name:'Hacker Nira (Sistemas)',ox:68,oz:68,freed:false,reward:'Entrega Decodificador do Projeto Lázaro'}
  ];
  for(const cl of window.MARS_CELLS){
    cl.x=MARS_HUB.x+cl.ox;cl.z=MARS_HUB.z+cl.oz;
    const cg=new THREE.Group();cg.position.set(cl.x,0,cl.z);
    const padC=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.8,.25,16),new THREE.MeshStandardMaterial({color:0x2b3646,metalness:.7}));padC.position.y=.12;cg.add(padC);
    const cage=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,3.4,12,1,true),new THREE.MeshBasicMaterial({color:0xff4a40,transparent:true,opacity:.35,wireframe:true}));cage.position.y=1.8;cg.add(cage);
    const pris=makeAstronaut(0x55ff99,0x1a3044);pris.g.position.set(0,.25,0);cg.add(pris.g);
    const clb=lbl('LIBERTAR '+cl.name.toUpperCase()+' [E]',0xffd34a);clb.position.y=4.2;cg.add(clb);
    const clL=new THREE.PointLight(0xff4a40,1.6,18);clL.position.y=3.2;cg.add(clL);
    S.add(cg);cl.g=cg;cl.cage=cage;cl.lbl=clb;cl.light=clL;cl.pris=pris.g;
  }

  // 3 Torres Geradoras do Escudo da Fortaleza (Cap 2.4)
  window.MARS_GENS=[
    {id:0,name:'Gerador Oeste',ox:-92,oz:-44,down:false},
    {id:1,name:'Gerador Leste',ox:88,oz:-48,down:false},
    {id:2,name:'Gerador do Desfiladeiro',ox:12,oz:-112,down:false}
  ];
  for(const gn of window.MARS_GENS){
    gn.x=MARS_HUB.x+gn.ox;gn.z=MARS_HUB.z+gn.oz;
    const gg=new THREE.Group();gg.position.set(gn.x,0,gn.z);
    const baseG=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.8,1.2,10),new THREE.MeshStandardMaterial({color:0x252e3c,metalness:.7}));baseG.position.y=.6;gg.add(baseG);
    const coreG=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,5.5,12),new THREE.MeshStandardMaterial({color:0xff3322,emissive:0xff2200,emissiveIntensity:.9}));coreG.position.y=3.6;gg.add(coreG);
    const rngG=new THREE.Mesh(new THREE.TorusGeometry(2.1,.16,6,22),new THREE.MeshBasicMaterial({color:0xffaa22}));rngG.rotation.x=Math.PI/2;rngG.position.y=4.2;gg.add(rngG);
    const beamG=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,65,8),new THREE.MeshBasicMaterial({color:0xff3322,transparent:true,opacity:.22}));beamG.position.y=34;gg.add(beamG);
    const glb=lbl('SABOTAR '+gn.name.toUpperCase()+' [E]',0xff6b4a);glb.position.y=7.2;gg.add(glb);
    S.add(gg);gn.g=gg;gn.core=coreG;gn.ring=rngG;gn.beam=beamG;gn.lbl=glb;
  }

  // Centro de Dados do Projeto Lázaro (Cap 2.5 — Noroeste da Fortaleza)
  window.MARS_DATA={x:MARS_HUB.x-62,z:MARS_HUB.z-96,state:0,prog:0,spT:0}; // 0=bloqueado/pronto, 1=hackeando, 2=concluído
  {
    const dg=new THREE.Group();dg.position.set(window.MARS_DATA.x,0,window.MARS_DATA.z);
    const bld=new THREE.Mesh(new THREE.BoxGeometry(10,4.8,8),new THREE.MeshStandardMaterial({color:0x1b2636,metalness:.7,roughness:.3}));bld.position.set(0,2.4,-4);dg.add(bld);
    const trm=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.8,1.0),new THREE.MeshStandardMaterial({color:0x0c1e34,emissive:0x00e5ff,emissiveIntensity:.85}));trm.position.set(0,.9,1.2);dg.add(trm);
    const dlb=lbl('TERMINAL PROJETO LÁZARO [E]',0x00ffff);dlb.position.set(0,3.4,1.2);dg.add(dlb);
    const dL=new THREE.PointLight(0x00ffff,2.0,22);dL.position.set(0,3.5,1.5);dg.add(dL);
    S.add(dg);window.MARS_DATA.lbl=dlb;window.MARS_DATA.trm=trm;
  }

  // 5 Registros de Áudio de Marte (História profunda espalhada pelos cânions!)
  window.MARS_LOGS=[
    {id:0,ox:-44,oz:46,got:false,txt:'<b>Áudio de Marte 1/5 — Eng. Kael:</b> Quando chegamos em Marte há 4 anos, a Empresa Helios prometeu um lar livre. Em 6 meses cercaram o norte com torres de vigilância.'},
    {id:1,ox:52,oz:-14,got:false,txt:'<b>Áudio de Marte 2/5 — Dra. Lin:</b> Descobri os planos de voo da nave Helios-IX. O desvio para Kerberos não foi falha — o Diretor Vance inseriu as coordenadas manualmente.'},
    {id:2,ox:-72,oz:-18,got:false,txt:'<b>Áudio de Marte 3/5 — Diretor Vance:</b> "Kerberos era só o teste de campo. A energia do Pulso funciona. Agora o Chanceler Korr exige a chave final em órbita."'},
    {id:3,ox:62,oz:-82,got:false,txt:'<b>Áudio de Marte 4/5 — Hacker Nira:</b> Invadi um satélite da Diretoria. A tecnologia do Projeto Lázaro não é humana — veio de um planeta oceânico chamado <b>AETHEL</b>!'},
    {id:4,ox:-22,oz:-122,got:false,txt:'<b>Áudio de Marte 5/5 — Arquivo Secreto:</b> "Se a Eng. Vega sobreviver a Marte, recuem para a Estação Orbital Helios. O Chanceler Korr assumirá o comando do Ato 3."'}
  ];
  for(const ml of window.MARS_LOGS){
    ml.x=MARS_HUB.x+ml.ox;ml.z=MARS_HUB.z+ml.oz;
    const lg=new THREE.Group();lg.position.set(ml.x,.9,ml.z);
    const pad=new THREE.Mesh(new THREE.OctahedronGeometry(.48,0),new THREE.MeshBasicMaterial({color:0xffd34a,wireframe:true}));lg.add(pad);
    const lb=lbl('ÁUDIO HELIOS ('+(ml.id+1)+'/5) [E]',0xffd34a);lb.position.y=1.6;lg.add(lb);
    S.add(lg);ml.g=lg;
  }
}

// === ATO 3: ESTAÇÃO ORBITAL HELIOS (MAPA 3D FECHADO + 5 CAPÍTULOS + 2 CHEFES) (v53) ===
const STATION_HUB={x:2400,z:2400};
let stStage=0,omegaBoss=null,omegaDead=false,korrBoss=null,korrDead=false,aethelUnlocked=false;
// stStage: 0=Hangar/Corredor, 1=Desativar Núcleo Gravidade Zero (Oeste), 2=Hackear Arquivos Aethel (Leste), 3=Derrotar IA Sentinela Ômega, 4=Derrotar Chanceler Korr (Ponte), 5=Ato 3 Concluído (Aethel Liberado!)
const stAnims={lasers:[],zeroGOrbs:[],bridgeDoor:null,aethelHolo:null,coreRing:null,dataScr:null};
window.ST_LOGS=[
  {id:0,ox:-10,oz:24,got:false,txt:'<b>Arquivo Orbital 1/4 — Eng. Chefe:</b> A Estação Orbital Helios foi construída para canalizar a energia de Kerberos e Marte até o portal da Ponte de Comando.'},
  {id:1,ox:-48,oz:0,got:false,txt:'<b>Arquivo Orbital 2/4 — Setor Gravidade Zero:</b> Os estabilizadores falharam quando trouxemos o primeiro fragmento de Aethel. Tudo flutua aqui dentro.'},
  {id:2,ox:48,oz:0,got:false,txt:'<b>Arquivo Orbital 3/4 — Diretoria Secreta:</b> Aethel não é um planeta vazio. É o berço dos Arquitetos que criaram o Pulso. O Chanceler Korr quer tomar o trono deles.'},
  {id:3,ox:0,oz:-34,got:false,txt:'<b>Arquivo Orbital 4/4 — Chanceler Korr:</b> "Se Vega passar pela Sentinela Ômega, que venha até a Ponte. Ela verá o verdadeiro poder da Armadura Orbital MK-X!"'}
];
{
  const sg=new THREE.Group();sg.position.set(STATION_HUB.x,0,STATION_HUB.z);
  const mFl=new THREE.MeshStandardMaterial({color:0x141d2b,map:metalPBR.map,metalness:.65,roughness:.35});
  const mWall=new THREE.MeshStandardMaterial({color:0x223044,metalness:.6,roughness:.38});
  const mTrim=new THREE.MeshBasicMaterial({color:0x4fd1ff});
  const mRed=new THREE.MeshBasicMaterial({color:0xff2a3a});
  const mPurp=new THREE.MeshBasicMaterial({color:0xc66bff});
  const mGold=new THREE.MeshBasicMaterial({color:0xffd34a});
  const add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);sg.add(o);return o};

  // Piso principal da Estação (formato em cruz gigante: Hangar Sul + Corredor Central + Sala Oeste Gravidade Zero + Sala Leste Arquivos + Ponte Norte!)
  add(new THREE.BoxGeometry(36,.6,130),mFl,0,-.3,0).receiveShadow=true; // Eixo Norte-Sul (-65 a +65)
  add(new THREE.BoxGeometry(126,.6,34),mFl,0,-.3,0).receiveShadow=true; // Eixo Leste-Oeste (-63 a +63)
  // Teto parcial com claraboias panorâmicas vendo o espaço
  add(new THREE.BoxGeometry(36,.4,26),mWall,0,9.5,50);
  add(new THREE.BoxGeometry(36,.4,26),mWall,0,9.5,-50);
  // Paredes externas e faixas neon
  for(const sx of[-18,18]){add(new THREE.BoxGeometry(.8,9.5,48),mWall,sx,4.75,41);add(new THREE.BoxGeometry(.8,9.5,48),mWall,sx,4.75,-41)}
  for(const sz of[-17,17]){add(new THREE.BoxGeometry(46,9.5,.8),mWall,-41,4.75,sz);add(new THREE.BoxGeometry(46,9.5,.8),mWall,41,4.75,sz)}
  add(new THREE.BoxGeometry(36,9.5,.8),mWall,0,4.75,65);
  add(new THREE.BoxGeometry(.8,9.5,34),mWall,-63,4.75,0);
  add(new THREE.BoxGeometry(.8,9.5,34),mWall,63,4.75,0);
  // Janela panorâmica da Ponte de Comando (Norte, z=-65) vendo o planeta oceânico Aethel ao longe!
  const winN=add(new THREE.PlaneGeometry(34,7.5),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.14,side:THREE.DoubleSide}),0,4.8,-64.6);
  const aethelPl=add(new THREE.SphereGeometry(14,24,20),new THREE.MeshBasicMaterial({color:0x18b8e8,fog:false}),0,12,-105);
  const aethelRing=add(new THREE.TorusGeometry(21,.8,6,40),new THREE.MeshBasicMaterial({color:0x55ffdd,transparent:true,opacity:.55,fog:false}),0,12,-105);aethelRing.rotation.x=1.25;

  // Hangar de Atracação (Sul, z=+48): Nave Helios-IX atracada!
  add(new THREE.CylinderGeometry(7,7.5,.25,24),mWall,0,.12,48);
  const hRg=add(new THREE.TorusGeometry(6.8,.15,6,32),new THREE.MeshBasicMaterial({color:0x55ff99}),0,.28,48);hRg.rotation.x=Math.PI/2;
  const stShip=new THREE.Group();stShip.position.set(0,3.0,48);
  stShip.add(new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.9,5.4,14),new THREE.MeshStandardMaterial({color:0xdce5ef,metalness:.65,roughness:.3})));
  const sn=new THREE.Mesh(new THREE.ConeGeometry(1.4,2.4,14),new THREE.MeshStandardMaterial({color:0xff6b4a}));sn.position.y=3.9;stShip.add(sn);
  sg.add(stShip);
  const stShipL=lbl('EMBARCAR NA NAVE HELIOS-IX [E]',0x55ff99);stShipL.position.set(0,7.8,48);sg.add(stShipL);

  // 3 Barreiras de Laser de Segurança no Corredor Sul (z=+30, +24, +18)
  [30,24,18].forEach((lz,idx)=>{
    const lg=new THREE.Group();lg.position.set(0,0,lz);
    const bar1=new THREE.Mesh(new THREE.BoxGeometry(34,.22,.22),mRed);bar1.position.y=1.1;lg.add(bar1);
    const bar2=new THREE.Mesh(new THREE.BoxGeometry(34,.22,.22),mRed);bar2.position.y=2.3;lg.add(bar2);
    sg.add(lg);stAnims.lasers.push({g:lg,z:STATION_HUB.z+lz,ph:idx*1.8,on:true});
  });

  // SETOR OESTE: Câmara de Gravidade Zero (x=-48, z=0) + Núcleo de Gravidade Zero [E]
  const zgCore=add(new THREE.OctahedronGeometry(1.4,1),new THREE.MeshStandardMaterial({color:0x9b44ff,emissive:0xc66bff,emissiveIntensity:1.1}),-52,3.0,0);
  const zgRing=add(new THREE.TorusGeometry(2.6,.14,6,28),mPurp,-52,3.0,0);zgRing.rotation.x=Math.PI/2;
  const zgLbl=lbl('DESATIVAR NÚCLEO GRAV. ZERO [E]',0xc66bff);zgLbl.position.set(-52,5.6,0);sg.add(zgLbl);
  stAnims.coreRing=zgRing;stAnims.zgLbl=zgLbl;stAnims.zgCore=zgCore;
  for(let i=0;i<8;i++){
    const o=add(new THREE.BoxGeometry(1.4,1.4,1.4),mWall,-32-(i%4)*7,2.2+(i%3)*1.8,(i%2?-8:8));
    stAnims.zeroGOrbs.push({m:o,y0:o.position.y,ph:i*1.1});
  }

  // SETOR LESTE: Laboratório de Arquivos da Diretoria (x=+52, z=0) + Cofre de Dados de Aethel [E]
  const dBox=add(new THREE.BoxGeometry(3.2,2.6,1.6),new THREE.MeshStandardMaterial({color:0x102238,emissive:0x00d8ff,emissiveIntensity:.85}),52,1.3,0);
  const dLbl=lbl('HACKEAR ARQUIVOS DE AETHEL [E]',0x00ffff);dLbl.position.set(52,3.8,0);sg.add(dLbl);
  stAnims.dataScr=dBox;stAnims.dLbl=dLbl;

  // Porta Blindada da Ponte de Comando (z=-22) — abre quando Cap 3.2 e 3.3 forem concluídos!
  const bDoor=add(new THREE.BoxGeometry(34,8.5,1.2),new THREE.MeshStandardMaterial({color:0x362228,emissive:0xff2a2a,emissiveIntensity:.55,metalness:.75}),0,4.25,-22);
  const bDoorL=lbl('PONTE DE COMANDO (BLOQUEADA)',0xff4a40);bDoorL.position.set(0,5.2,-20.5);sg.add(bDoorL);
  stAnims.bridgeDoor=bDoor;stAnims.bDoorL=bDoorL;

  // Holograma Gigante de Aethel no centro da Ponte de Comando (z=-52)
  const aHolo=add(new THREE.IcosahedronGeometry(2.2,1),new THREE.MeshBasicMaterial({color:0x22e8ff,wireframe:true}),0,3.2,-52);
  stAnims.aethelHolo=aHolo;

  // Iluminação futurista da estação
  const lS=new THREE.PointLight(0x4fd1ff,2.2,65);lS.position.set(0,7.5,35);sg.add(lS);
  const lC=new THREE.PointLight(0x4fd1ff,2.2,65);lC.position.set(0,7.5,0);sg.add(lC);
  const lW=new THREE.PointLight(0xc66bff,2.2,55);lW.position.set(-45,7.5,0);sg.add(lW);
  const lE=new THREE.PointLight(0x00ffff,2.2,55);lE.position.set(45,7.5,0);sg.add(lE);
  const lN=new THREE.PointLight(0xff4a40,2.4,65);lN.position.set(0,7.5,-48);sg.add(lN);
  sg.visible=false;window._hubGroups.station=sg;S.add(sg);

  // 4 Arquivos de Áudio da Estação
  for(const sl of window.ST_LOGS){
    sl.x=STATION_HUB.x+sl.ox;sl.z=STATION_HUB.z+sl.oz;
    const lg=new THREE.Group();lg.position.set(sl.x,1.0,sl.z);
    lg.add(new THREE.Mesh(new THREE.OctahedronGeometry(.48,0),new THREE.MeshBasicMaterial({color:0x00ffff,wireframe:true})));
    const lb=lbl('ARQUIVO ORBITAL ('+(sl.id+1)+'/4) [E]',0x00ffff);lb.position.y=1.6;lg.add(lb);
    S.add(lg);sl.g=lg;
  }
}
function mkOmegaBoss(){
  const g=new THREE.Group();
  const body=new THREE.Mesh(new THREE.OctahedronGeometry(1.9,1),new THREE.MeshStandardMaterial({color:0x142236,emissive:0x00e5ff,emissiveIntensity:1.1,metalness:.85,roughness:.15}));
  body.position.y=3.2;g.add(body);
  const r1=new THREE.Mesh(new THREE.TorusGeometry(2.9,.18,8,28),new THREE.MeshBasicMaterial({color:0xff3344}));r1.position.y=3.2;g.add(r1);
  const r2=new THREE.Mesh(new THREE.TorusGeometry(3.4,.14,8,28),new THREE.MeshBasicMaterial({color:0x00ffff}));r2.rotation.x=Math.PI/2;r2.position.y=3.2;g.add(r2);
  const oL=new THREE.PointLight(0x00ffff,2.6,28);oL.position.y=3.5;g.add(oL);
  const oHp=Math.round(130*threatMult());
  g.userData={ty:'omega',hp:oHp,maxHp:oHp,cd:0,scd:0,fl:0,ph:0,b:body,r1,r2,aggro:0,onStation:1};
  return g;
}
function mkKorrBoss(){
  const g=new THREE.Group();
  const mArm=new THREE.MeshStandardMaterial({color:0x10141e,metalness:.9,roughness:.18});
  const mGold=new THREE.MeshStandardMaterial({color:0xffd34a,emissive:0xcc7700,emissiveIntensity:.75,metalness:.88,roughness:.18});
  const mPurp=new THREE.MeshBasicMaterial({color:0xd844ff});
  const add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
  const body=add(new THREE.BoxGeometry(1.6,1.9,1.1),mArm,0,2.2,0);
  add(new THREE.BoxGeometry(1.75,.55,1.2),mGold,0,2.8,0);
  add(new THREE.SphereGeometry(.55,14,12),mArm,0,3.55,0);
  add(new THREE.BoxGeometry(.7,.2,.3),mPurp,0,3.6,.48);
  for(const sx of[-1.15,1.15]){
    add(new THREE.BoxGeometry(.55,1.5,.6),mArm,sx,2.2,0);
    add(new THREE.ConeGeometry(.45,1.2,5),mGold,sx,3.2,0);
  }
  for(const sx of[-.45,.45])add(new THREE.BoxGeometry(.48,1.35,.55),mArm,sx,.7,0);
  const shMesh=new THREE.Mesh(new THREE.SphereGeometry(2.6,16,12),new THREE.MeshBasicMaterial({color:0xd844ff,transparent:true,opacity:.26,wireframe:true}));
  shMesh.position.y=2.2;shMesh.visible=false;g.add(shMesh);
  const kL=new THREE.PointLight(0xd844ff,2.8,32);kL.position.set(0,3.5,1);g.add(kL);
  const kHp=Math.round(210*threatMult());
  g.userData={ty:'korr',hp:kHp,maxHp:kHp,cd:0,scd:0,tpCd:4.5,shCd:10,fl:0,ph:0,b:body,shMesh,aggro:0,onStation:1};
  return g;
}
function spawnStationUnit(ox,oz,ty,hpVal){
  const e=mkEnemy(false,ty);e.position.set(STATION_HUB.x+ox,0,STATION_HUB.z+oz);
  const h=hpVal||(ty==='helios'?22:18);
  Object.assign(e.userData,{ty,hp:h,maxHp:h,cd:0,scd:0,fl:0,ph:Math.random()*6,onStation:1});
  S.add(e);enemies.push(e);return e;
}
function spawnStationGuards(){
  [[-6,10,'helios'],[6,10,'hdron'],[-38,4,'helios'],[-44,-6,'hdron'],[38,4,'helios'],[44,-6,'hdron']].forEach(([ox,oz,ty])=>spawnStationUnit(ox,oz,ty));
}
function updStation(dt){
  if(curPlanet!=='station'||inShipCabin)return;
  if(stAnims.coreRing)stAnims.coreRing.rotation.z+=dt*2.2;
  if(stAnims.aethelHolo)stAnims.aethelHolo.rotation.y+=dt*.9;
  for(const o of stAnims.zeroGOrbs){o.m.position.y=o.y0+Math.sin(tm*1.8+o.ph)*.65;o.m.rotation.x+=dt*.5;o.m.rotation.y+=dt*.7}
  for(const sl of window.ST_LOGS)if(!sl.got&&sl.g)sl.g.rotation.y+=dt*2;
  // Barreiras de Laser pulsantes no Corredor Sul (desligam quando stStage >= 2!)
  for(const ls of stAnims.lasers){
    ls.on=(stStage<2)&&(Math.sin(tm*2.1+ls.ph)>-.15);
    ls.g.visible=ls.on;
    if(ls.on&&Math.abs(pos.z-ls.z)<.85&&Math.abs(pos.x-STATION_HUB.x)<17&&jh<2.5){
      hurt(24*dt);
    }
  }
  // Cap 3.1 -> 3.2 automático ao passar do corredor de lasers
  if(stStage===0&&pos.z<STATION_HUB.z+14){
    stStage=1;snd(620,.25,'sine',.12,980);
    showLog('<b>CAP 3.2 — SETOR DE GRAVIDADE ZERO!</b> Vá para o <b>Oeste</b> e desative o <b>Núcleo de Gravidade Zero [E]</b>!');
  }
  // Porta da Ponte de Comando (bloqueia z < STATION_HUB.z - 21 enquanto stStage < 3)
  const doorLocked=stStage<3;
  if(stAnims.bridgeDoor){stAnims.bridgeDoor.visible=doorLocked;stAnims.bDoorL.visible=doorLocked}
  if(doorLocked&&pos.z<STATION_HUB.z-20.2&&Math.abs(pos.x-STATION_HUB.x)<18){
    pos.z=STATION_HUB.z-20.2;
    if(Math.random()<.12)showLog('<b>Ponte de Comando selada!</b> Conclua o Setor Oeste (Grav. Zero) e o Setor Leste (Arquivos de Aethel) primeiro!');
  }
}

// === ATO 4: PLANETA OCEÂNICO AETHEL (ILHAS, PONTES DE LUZ, 3 PORTAIS ESTELARES, SOLON & KRAKEN) (v54) ===
const AETHEL_HUB={x:-2400,z:-2400};
let aethelStage=0,krakenBoss=null,krakenDead=false,fendaUnlocked=false,aethelStormT=18;
// aethelStage: 0=Falar c/ Arquiteto Solon, 1=Reativar 3 Portais Estelares, 2=Receber Lança Estelar c/ Solon, 3=Derrotar Leviatã Oceânico (Kraken), 4=Ato 4 Concluído!
const aethelAnims={oceanTex:null,sky:null,gates:[],crystals:[],solon:null,fendaPortal:null};
window.AETHEL_GATES=[
  {id:0,name:'Portal Estelar Oeste',ox:-72,oz:0,on:false},
  {id:1,name:'Portal Estelar Leste',ox:72,oz:0,on:false},
  {id:2,name:'Portal Estelar Sul',ox:0,oz:72,on:false}
];
window.AETHEL_LOGS=[
  {id:0,ox:-18,oz:16,got:false,txt:'<b>Estela de Aethel 1/4:</b> "Antes dos humanos olharem para as estrelas, os Arquitetos moldaram o Pulso para manter a galáxia viva."'},
  {id:1,ox:-64,oz:-10,got:false,txt:'<b>Estela de Aethel 2/4:</b> "Enviamos uma semente de luz para uma pequena lua cinzenta — Kerberos — para guardar nossas memórias."'},
  {id:2,ox:64,oz:-10,got:false,txt:'<b>Estela de Aethel 3/4:</b> "Os invasores de metal da Empresa Helios corromperam nosso Guardião dos Mares. Apenas uma mente pura pode restaurar os Portais."'},
  {id:3,ox:0,oz:-54,got:false,txt:'<b>Estela de Aethel 4/4:</b> "Além da Fenda Estelar, a frota do Chanceler Korr prepara o salto final rumo à Terra. O Ato 5 decidirá o destino das estrelas!"'}
];
{
  const ocTex=(()=>{
    const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');
    x.fillStyle='#0a6c8e';x.fillRect(0,0,256,256);
    for(let i=0;i<36;i++){
      x.fillStyle=i%2?'rgba(85,255,221,.22)':'rgba(10,50,85,.28)';
      x.fillRect(0,i*8,256,3);
    }
    for(let i=0;i<60;i++){
      x.fillStyle='rgba(160,250,255,.18)';
      x.beginPath();x.arc(Math.random()*256,Math.random()*256,4+Math.random()*14,0,6.28);x.fill();
    }
    const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(22,22);return t;
  })();
  aethelAnims.oceanTex=ocTex;

  // Céu exclusivo de Aethel (horizonte turquesa-ciano -> azul safira espacial + 2 luas com anéis)
  const aSkyG=new THREE.SphereGeometry(265,28,18),apA=aSkyG.attributes.position,acA=[];
  for(let i=0;i<apA.count;i++){
    const t=Math.max(0,Math.min(1,apA.getY(i)/185));
    acA.push(.08*(1-t)+.03*t, .62*(1-t)+.14*t, .78*(1-t)+.38*t);
  }
  aSkyG.setAttribute('color',new THREE.Float32BufferAttribute(acA,3));
  const aSky=new THREE.Mesh(aSkyG,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false}));
  aSky.position.set(AETHEL_HUB.x,0,AETHEL_HUB.z);aSky.visible=false;S.add(aSky);
  const mA1=new THREE.Mesh(new THREE.SphereGeometry(14,20,16),new THREE.MeshBasicMaterial({color:0x66ffee,fog:false}));mA1.position.set(-90,85,-120);aSky.add(mA1);
  const mA1R=new THREE.Mesh(new THREE.TorusGeometry(22,1.2,6,32),new THREE.MeshBasicMaterial({color:0x9ff8ff,transparent:true,opacity:.65,fog:false}));mA1R.rotation.x=1.2;mA1R.position.copy(mA1.position);aSky.add(mA1R);
  aethelAnims.sky=aSky;

  const ag=new THREE.Group();ag.position.set(AETHEL_HUB.x,0,AETHEL_HUB.z);
  // Oceano Infinito de Aethel
  const oc=new THREE.Mesh(new THREE.CylinderGeometry(210,210,.5,48),new THREE.MeshBasicMaterial({map:ocTex,transparent:true,opacity:.92}));
  oc.position.y=-.55;ag.add(oc);

  // 5 Ilhas Antigas de Pedra + Cristais Turquesa
  const mIsl=new THREE.MeshStandardMaterial({color:0x1b3b4c,roughness:.78,metalness:.18});
  const mTop=new THREE.MeshStandardMaterial({color:0x1f6e78,roughness:.85});
  const mBr=new THREE.MeshBasicMaterial({color:0x33ffd6,transparent:true,opacity:.52});
  const mkIsland=(ix,iz,rad)=>{
    const base=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad*1.12,.9,24),mIsl);base.position.set(ix,-.42,iz);base.receiveShadow=true;ag.add(base);
    const top=new THREE.Mesh(new THREE.CylinderGeometry(rad*.92,rad*.95,.12,24),mTop);top.position.set(ix,.02,iz);top.receiveShadow=true;ag.add(top);
  };
  mkIsland(0,0,28);      // Ilha Central (Santuário + Nave)
  mkIsland(-72,0,20);    // Ilha Oeste (Portal Alfa)
  mkIsland(72,0,20);     // Ilha Leste (Portal Beta)
  mkIsland(0,72,20);     // Ilha Sul (Portal Gama)
  mkIsland(0,-72,26);    // Ilha Norte (Altar do Leviatã Oceânico)

  // 4 Pontes de Luz Ciano ligando a Ilha Central às 4 ilhas
  for(const[bx,bz,w,d]of[[-36,0,46,7],[36,0,46,7],[0,36,7,46],[0,-36,7,46]]){
    const br=new THREE.Mesh(new THREE.BoxGeometry(w,.18,d),mBr);br.position.set(bx,.06,bz);ag.add(br);
  }

  // Plataforma da Nave Helios-IX na Ilha Central (z=+18)
  const aPad=new THREE.Mesh(new THREE.CylinderGeometry(6.5,7,.25,24),new THREE.MeshStandardMaterial({color:0x223648,metalness:.65}));aPad.position.set(0,.12,18);ag.add(aPad);
  const aShip=new THREE.Group();aShip.position.set(0,3.1,18);
  aShip.add(new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.9,5.4,14),new THREE.MeshStandardMaterial({color:0xdce5ef,metalness:.65,roughness:.3})));
  const aSn=new THREE.Mesh(new THREE.ConeGeometry(1.4,2.4,14),new THREE.MeshStandardMaterial({color:0xff6b4a}));aSn.position.y=3.9;aShip.add(aSn);
  ag.add(aShip);
  const aShipL=lbl('EMBARCAR NA NAVE HELIOS-IX [E]',0x55ff99);aShipL.position.set(0,7.9,18);ag.add(aShipL);

  // NPC Arquiteto Solon no Templo Central (z=-6)
  const sol=makeAstronaut(0x33ffd6,0xffd34a);
  sol.g.position.set(0,0,-6);
  const solAura=new THREE.Mesh(new THREE.TorusGeometry(1.2,.07,6,24),new THREE.MeshBasicMaterial({color:0xffd34a}));solAura.rotation.x=Math.PI/2;solAura.position.y=.2;sol.g.add(solAura);
  const solL=lbl('ARQUITETO SOLON [E]',0xffd34a);solL.position.y=2.7;sol.g.add(solL);
  ag.add(sol.g);aethelAnims.solon=sol;

  // 3 Portais Estelares nas ilhas Oeste, Leste e Sul
  for(const gt of window.AETHEL_GATES){
    gt.x=AETHEL_HUB.x+gt.ox;gt.z=AETHEL_HUB.z+gt.oz;
    const gg=new THREE.Group();gg.position.set(gt.ox,0,gt.oz);
    const rg=new THREE.Mesh(new THREE.TorusGeometry(4.2,.38,8,32),new THREE.MeshStandardMaterial({color:0x22445a,emissive:0x104466,emissiveIntensity:.6,metalness:.7}));rg.position.y=4.4;gg.add(rg);
    const bm=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,75,8),new THREE.MeshBasicMaterial({color:0x33ffd6,transparent:true,opacity:.26}));bm.position.y=38;bm.visible=false;gg.add(bm);
    const gl=lbl('REATIVAR '+gt.name.toUpperCase()+' [E]',0x33ffd6);gl.position.y=9.4;gg.add(gl);
    ag.add(gg);gt.ring=rg;gt.beam=bm;gt.lbl=gl;
  }

  // Portal Gigante da Fenda Estelar na Ilha Norte (ativa após derrotar o Leviatã Oceânico!)
  const fp=new THREE.Mesh(new THREE.TorusGeometry(6.5,.5,10,36),new THREE.MeshBasicMaterial({color:0xffd34a}));
  fp.position.set(0,6.8,-86);fp.visible=false;ag.add(fp);aethelAnims.fendaPortal=fp;

  // Cristais Flutuantes de Aethel
  const mCryA=new THREE.MeshStandardMaterial({color:0x55ffdd,emissive:0x18ccaa,emissiveIntensity:.85,flatShading:true});
  for(let i=0;i<16;i++){
    const a=i*.392,r=22+(i%3)*3.5;
    const c=new THREE.Mesh(new THREE.OctahedronGeometry(.8+(i%3)*.35,0),mCryA);
    c.position.set(Math.cos(a)*r,2.2+(i%3)*1.4,Math.sin(a)*r);ag.add(c);
    aethelAnims.crystals.push({m:c,y0:c.position.y,ph:i*.8});
  }
  const aL=new THREE.PointLight(0x55ffdd,2.6,180);aL.position.set(0,48,0);ag.add(aL);
  ag.visible=false;window._hubGroups.aethel=ag;S.add(ag);

  for(const al of window.AETHEL_LOGS){
    al.x=AETHEL_HUB.x+al.ox;al.z=AETHEL_HUB.z+al.oz;
    const lg=new THREE.Group();lg.position.set(al.x,1.1,al.z);
    lg.add(new THREE.Mesh(new THREE.OctahedronGeometry(.52,0),new THREE.MeshBasicMaterial({color:0x55ffdd,wireframe:true})));
    const lb=lbl('ESTELA DE AETHEL ('+(al.id+1)+'/4) [E]',0x55ffdd);lb.position.y=1.7;lg.add(lb);
    S.add(lg);al.g=lg;
  }
}
function mkKrakenBoss(){
  const g=new THREE.Group();
  const mBody=new THREE.MeshStandardMaterial({color:0x0a2e46,emissive:0x18b8d8,emissiveIntensity:.75,metalness:.5,roughness:.25});
  const mCor=new THREE.MeshStandardMaterial({color:0x661040,emissive:0xff2266,emissiveIntensity:1.0});
  const body=new THREE.Mesh(new THREE.DodecahedronGeometry(2.8,1),mBody);body.position.y=3.6;g.add(body);
  const eye=new THREE.Mesh(new THREE.SphereGeometry(1.1,14,12),mCor);eye.position.set(0,3.8,2.1);g.add(eye);
  const tents=[];
  for(let i=0;i<6;i++){
    const a=i*1.047,tg=new THREE.Group();tg.position.set(Math.cos(a)*2.8,1.8,Math.sin(a)*2.8);
    const tMesh=new THREE.Mesh(new THREE.ConeGeometry(.55,5.2,7),i%2?mBody:mCor);tMesh.position.y=2.2;tMesh.rotation.z=.35;tg.add(tMesh);
    g.add(tg);tents.push({g:tg,ph:i});
  }
  const kL=new THREE.PointLight(0x33ffd6,3.0,36);kL.position.y=5;g.add(kL);
  const kHp=Math.round(250*threatMult());
  g.userData={ty:'kraken',hp:kHp,maxHp:kHp,cd:0,scd:0,waveCd:4.2,fl:0,ph:0,b:body,tents,aggro:0,onAethel:1};
  return g;
}
function spawnAethelGuards(){
  [[-66,6,'helios'],[-76,-6,'hdron'],[66,6,'helios'],[76,-6,'hdron'],[-6,68,'helios'],[6,76,'hdron']].forEach(([ox,oz,ty])=>{
    const e=mkEnemy(false,ty);e.position.set(AETHEL_HUB.x+ox,0,AETHEL_HUB.z+oz);
    const h=ty==='helios'?26:22;
    Object.assign(e.userData,{ty,hp:h,maxHp:h,cd:0,scd:0,fl:0,ph:Math.random()*6,onAethel:1});
    S.add(e);enemies.push(e);
  });
}
function updAethel(dt){
  if(curPlanet!=='aethel'||inShipCabin)return;
  if(aethelAnims.oceanTex)aethelAnims.oceanTex.offset.y-=dt*.28;
  for(const c of aethelAnims.crystals){c.m.position.y=c.y0+Math.sin(tm*2+c.ph)*.5;c.m.rotation.y+=dt*1.2}
  for(const gt of window.AETHEL_GATES)if(gt.on)gt.ring.rotation.z+=dt*1.8;
  for(const al of window.AETHEL_LOGS)if(!al.got&&al.g)al.g.rotation.y+=dt*1.8;
  if(aethelAnims.fendaPortal&&aethelAnims.fendaPortal.visible)aethelAnims.fendaPortal.rotation.z+=dt*1.4;
  // Tempestade Elétrica periódica no oceano de Aethel
  aethelStormT-=dt;
  if(aethelStormT<=0){
    aethelStormT=14+Math.random()*12;
    const lx=pos.x+(Math.random()-.5)*65,lz=pos.z+(Math.random()-.5)*65;
    spawnTracer(lx,46,lz,lx,0,lz,0x55ffdd,true);snd(140,.28,'sawtooth',.12,48);
  }
}
function renderAethelSolon(){
  const gOn=window.AETHEL_GATES.filter(x=>x.on).length;
  const stTxt=[
    '"Bem-vinda a Aethel, Eng. Vega. Eu sou Solon, o último Arquiteto. O Chanceler Korr corrompeu nosso Guardião Oceânico. Reative os 3 Portais Estelares nas ilhas Oeste, Leste e Sul!"',
    `"Faltam ${3-gOn} Portais Estelares para restaurar a energia de Aethel! Atravesse as pontes de luz ciano e derrote as tropas da Helios."`,
    '"Os 3 Portais brilham novamente! Como recompensa dos Arquitetos, receba a 10ª Arma Cósmica: a LANÇA ESTELAR DE AETHEL! Use-a para libertar o Leviatã Oceânico na Ilha Norte!"',
    '"O Leviatã Oceânico despertou na Ilha Norte! Use a Lança Estelar para quebrar a corrupção da Helios!"',
    '"Você salvou Aethel e abriu a Fenda Estelar! A frota do Chanceler Korr está cruzando a Fenda rumo à Terra — prepare-se para o Ato 5: Batalha na Fenda Estelar!"'
  ][Math.min(4,aethelStage)];
  $('sysui').innerHTML=sysHead('ARQUITETO SOLON — SANTUÁRIO DE AETHEL',`ATO 4 · PORTAIS ESTELARES: ${gOn}/3`,'star','#55ffdd','')+
  `<div class="sbody"><div class="sgrid" style="max-width:660px">
    <div class="scard ok" style="grid-column:1/-1;border-color:#55ffdd">
      <b style="color:#ffd34a">O Último Arquiteto de Aethel</b>
      <small style="font-size:12.5px;color:#e6f4ff;margin-top:6px">${stTxt}</small>
    </div>
    ${aethelStage===0?`<div class="scard ok" style="grid-column:1/-1"><button style="width:100%;padding:11px;background:linear-gradient(180deg,#55ffdd,#18a8aa);color:#001818" onclick="aethelStage=1;closeCraft();snd(780,.25,'sine',.12,1380);showLog('<b>CAP 4.2 INICIADO!</b> Atravesse as pontes de luz e reative os <b>3 Portais Estelares</b>!')">ACEITAR MISSÃO DOS ARQUITETOS »</button></div>`:''}
    ${aethelStage===2?`<div class="scard ok" style="grid-column:1/-1;border-color:#ffd34a"><button style="width:100%;padding:11px;background:linear-gradient(180deg,#ffd34a,#ff9a2e);color:#140800" onclick="have[9]=1;wpn=9;aethelStage=3;if(!krakenBoss&&!krakenDead){krakenBoss=mkKrakenBoss();krakenBoss.position.set(AETHEL_HUB.x,0,AETHEL_HUB.z-72);S.add(krakenBoss);enemies.push(krakenBoss)}closeCraft();snd(880,.4,'sine',.15,1680);showLog('<b>10ª ARMA RECEBIDA: LANÇA ESTELAR DE AETHEL!</b> <b>CAP 4.4:</b> Vá à <b>Ilha Norte</b> enfrentar o <b>LEVIATÃ OCEÂNICO</b>!')">RECEBER LANÇA ESTELAR DE AETHEL (10ª ARMA) »</button></div>`:''}
  </div></div>`;
}

// === ATO 5: BATALHA NA FENDA ESTELAR — NAVE-MÃE "SOBERANA HELIOS" (4 CAPÍTULOS + 2 CHEFES + 11ª ARMA) (v55) ===
const FENDA_HUB={x:0,z:-2400};
let fendaStage=0,fendaWave=0,fendaWaveCd=0,vexBoss=null,vexDead=false,korr2Boss=null,korr2Dead=false,earthUnlocked=false;
// fendaStage: 0=Sabotar 3 Núcleos de Escudo da Fenda, 1=Contra-Ataque da Frota (2 Ondas), 2=Derrotar Almirante Vex, 3=Derrotar Chanceler Korr (Forma Cósmica), 4=Ato 5 Concluído!
const fendaAnims={sky:null,vortex:null,rocks:[],shield:null,earthPortal:null};
window.FENDA_CORES=[
  {id:0,name:'Núcleo de Escudo Alfa (Oeste)',ox:-68,oz:-8,down:false},
  {id:1,name:'Núcleo de Escudo Beta (Leste)',ox:68,oz:-8,down:false},
  {id:2,name:'Núcleo de Escudo Gama (Sul)',ox:0,oz:58,down:false}
];
window.FENDA_LOGS=[
  {id:0,ox:-22,oz:16,got:false,txt:'<b>Transmissão da Fenda 1/4 — Frota Rebelde:</b> "Vega! Estamos segurando os cruzadores lá fora, mas a Nave-Mãe Soberana Helios está carregando o salto para a Terra!"'},
  {id:1,ox:-62,oz:-18,got:false,txt:'<b>Transmissão da Fenda 2/4 — Almirante Vex:</b> "Os 3 Núcleos de Escudo mantêm a Nave-Mãe invulnerável. Nenhuma nave rebelde passa por mim."'},
  {id:2,ox:62,oz:-18,got:false,txt:'<b>Transmissão da Fenda 3/4 — Arquiteto Solon:</b> "Cuidado, Vega! Korr absorveu o cristal de Aethel diretamente na armadura. Ele está se transformando em algo além de humano."'},
  {id:3,ox:0,oz:-46,got:false,txt:'<b>Transmissão da Fenda 4/4 — Alerta da Terra:</b> "A Fenda Estelar está se abrindo na órbita da Terra! O Ato 6 será a batalha final pelo nosso planeta!"'}
];
{
  // Céu exclusivo da Fenda Estelar (Vórtice Cósmico Roxo-Dourado no espaço profundo)
  const fSkyG=new THREE.SphereGeometry(270,28,18),fpA=fSkyG.attributes.position,fcA=[];
  for(let i=0;i<fpA.count;i++){
    const t=Math.max(0,Math.min(1,(fpA.getY(i)+120)/300));
    fcA.push(.18*(1-t)+.04*t, .04*(1-t)+.02*t, .32*(1-t)+.12*t);
  }
  fSkyG.setAttribute('color',new THREE.Float32BufferAttribute(fcA,3));
  const fSky=new THREE.Mesh(fSkyG,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false}));
  fSky.position.set(FENDA_HUB.x,0,FENDA_HUB.z);fSky.visible=false;S.add(fSky);
  // Vórtice Gigante da Fenda no horizonte Norte
  const vorG=new THREE.Group();vorG.position.set(0,32,-145);
  vorG.add(new THREE.Mesh(new THREE.TorusGeometry(42,3.5,10,48),new THREE.MeshBasicMaterial({color:0xd844ff,transparent:true,opacity:.72,fog:false})));
  vorG.add(new THREE.Mesh(new THREE.TorusGeometry(28,2.2,10,40),new THREE.MeshBasicMaterial({color:0xffd34a,transparent:true,opacity:.82,fog:false})));
  vorG.add(new THREE.Mesh(new THREE.CircleGeometry(24,32),new THREE.MeshBasicMaterial({color:0x0a0218,fog:false})));
  fSky.add(vorG);fendaAnims.sky=fSky;fendaAnims.vortex=vorG;

  const fg=new THREE.Group();fg.position.set(FENDA_HUB.x,0,FENDA_HUB.z);
  const mDeck=new THREE.MeshStandardMaterial({color:0x1b1e2e,map:metalPBR.map,metalness:.75,roughness:.3});
  const mGold=new THREE.MeshBasicMaterial({color:0xffd34a,transparent:true,opacity:.55});
  const mPurp=new THREE.MeshStandardMaterial({color:0x2b1442,emissive:0x7a22cc,emissiveIntensity:.65,metalness:.6});

  // Plataforma Principal de Desembarque (Centro) + Deck da Nave-Mãe Soberana Helios (Norte) + 3 Asteroides dos Núcleos!
  const mkPlat=(px,pz,rad)=>{
    const p=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad*1.1,.9,12),mDeck);p.position.set(px,-.45,pz);p.receiveShadow=true;fg.add(p);
    const rg=new THREE.Mesh(new THREE.TorusGeometry(rad*.96,.18,6,24),new THREE.MeshBasicMaterial({color:0xd844ff}));rg.rotation.x=Math.PI/2;rg.position.set(px,.05,pz);fg.add(rg);
  };
  mkPlat(0,0,24);      // Deck Central (Nave Helios-IX)
  mkPlat(-68,-8,17);   // Asteroide Oeste (Núcleo Alfa)
  mkPlat(68,-8,17);    // Asteroide Leste (Núcleo Beta)
  mkPlat(0,58,17);     // Asteroide Sul (Núcleo Gama)
  mkPlat(0,-70,28);    // Ponte Externa da Nave-Mãe Soberana Helios (Norte!)

  // 4 Pontes de Energia Douradas ligando os setores no espaço
  for(const[bx,bz,w,d]of[[-34,-4,48,7],[34,-4,48,7],[0,29,7,40],[0,-35,9,46]]){
    const br=new THREE.Mesh(new THREE.BoxGeometry(w,.18,d),mGold);br.position.set(bx,.05,bz);fg.add(br);
  }

  // Nave Helios-IX estacionada no Deck Central (z=+14)
  const fShip=new THREE.Group();fShip.position.set(0,3.1,14);
  fShip.add(new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.9,5.4,14),new THREE.MeshStandardMaterial({color:0xdce5ef,metalness:.65,roughness:.3})));
  const fSn=new THREE.Mesh(new THREE.ConeGeometry(1.4,2.4,14),new THREE.MeshStandardMaterial({color:0xff6b4a}));fSn.position.y=3.9;fShip.add(fSn);
  fg.add(fShip);
  const fShipL=lbl('EMBARCAR NA NAVE HELIOS-IX [E]',0x55ff99);fShipL.position.set(0,7.9,14);fg.add(fShipL);

  // Escudo da Nave-Mãe (Norte) — cai após sabotar os 3 Núcleos!
  const fSh=new THREE.Mesh(new THREE.SphereGeometry(29,20,12,0,6.28,0,1.57),new THREE.MeshBasicMaterial({color:0xd844ff,transparent:true,opacity:.24,wireframe:true}));
  fSh.position.set(0,0,-70);fg.add(fSh);fendaAnims.shield=fSh;

  // 3 Núcleos de Escudo da Fenda
  for(const cr of window.FENDA_CORES){
    cr.x=FENDA_HUB.x+cr.ox;cr.z=FENDA_HUB.z+cr.oz;
    const cg=new THREE.Group();cg.position.set(cr.ox,0,cr.oz);
    const pil=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.8,5.5,10),mPurp);pil.position.y=2.75;cg.add(pil);
    const orb=new THREE.Mesh(new THREE.OctahedronGeometry(1.35,0),new THREE.MeshBasicMaterial({color:0xffd34a}));orb.position.y=6.4;cg.add(orb);
    const cl=lbl('SABOTAR '+cr.name.toUpperCase()+' [E]',0xffd34a);cl.position.y=8.8;cg.add(cl);
    fg.add(cg);cr.orb=orb;cr.lbl=cl;cr.pil=pil;
  }

  // Portal da Terra (Ato 6) — aparece após derrotar Chanceler Korr (Forma Cósmica)
  const ep=new THREE.Mesh(new THREE.TorusGeometry(7,.55,10,36),new THREE.MeshBasicMaterial({color:0x4fd1ff}));
  ep.position.set(0,7.2,-90);ep.visible=false;fg.add(ep);fendaAnims.earthPortal=ep;

  // Asteroides flutuando ao redor no espaço
  const mAst=new THREE.MeshStandardMaterial({color:0x362a48,flatShading:true,roughness:.9});
  for(let i=0;i<22;i++){
    const a=i*.285,r=82+(i%4)*16;
    const rk=new THREE.Mesh(new THREE.DodecahedronGeometry(2.2+(i%3)*1.6,0),mAst);
    rk.position.set(Math.cos(a)*r,-6+(i%5)*5,Math.sin(a)*r);fg.add(rk);
    fendaAnims.rocks.push({m:rk,ph:i*.7});
  }
  const fL1=new THREE.PointLight(0xd844ff,2.6,180);fL1.position.set(0,45,0);fg.add(fL1);
  const fL2=new THREE.PointLight(0xffd34a,2.2,120);fL2.position.set(0,28,-70);fg.add(fL2);
  fg.visible=false;window._hubGroups.fenda=fg;S.add(fg);

  for(const fl of window.FENDA_LOGS){
    fl.x=FENDA_HUB.x+fl.ox;fl.z=FENDA_HUB.z+fl.oz;
    const lg=new THREE.Group();lg.position.set(fl.x,1.1,fl.z);
    lg.add(new THREE.Mesh(new THREE.OctahedronGeometry(.5,0),new THREE.MeshBasicMaterial({color:0xffd34a,wireframe:true})));
    const lb=lbl('TRANSMISSÃO ('+(fl.id+1)+'/4) [E]',0xffd34a);lb.position.y=1.7;lg.add(lb);
    S.add(lg);fl.g=lg;
  }
}
function spawnFendaUnit(ox,oz,ty,hpVal){
  const e=mkEnemy(false,ty);e.position.set(FENDA_HUB.x+ox,0,FENDA_HUB.z+oz);
  const h=hpVal||(ty==='helios'?28:24);
  Object.assign(e.userData,{ty,hp:h,maxHp:h,cd:0,scd:0,fl:0,ph:Math.random()*6,onFenda:1});
  S.add(e);enemies.push(e);return e;
}
function spawnFendaGuards(){
  [[-64,-4,'helios'],[-72,-12,'hdron'],[64,-4,'helios'],[72,-12,'hdron'],[-5,54,'helios'],[5,62,'hdron']].forEach(([ox,oz,ty])=>spawnFendaUnit(ox,oz,ty));
}
function startFendaWave(w){
  fendaWave=w;fendaWaveCd=0;
  const cnt=5+w*2;
  for(let i=0;i<cnt;i++){
    const a=(i/cnt)*6.283,r=22+Math.random()*8;
    const e=spawnFendaUnit(Math.cos(a)*r,Math.sin(a)*r,i%2?'helios':'hdron',24+w*4);
    e.userData.fendaRaid=1;
  }
  snd(140,.5,'sawtooth',.18,75);
  showLog(`<b style="color:#ff4a40">CONTRA-ATAQUE DA FROTA — ONDA ${w}/2!</b> Elimine os esquadrões de elite no Deck Central!`);
}
function mkVexBoss(){
  const g=new THREE.Group();
  const mArm=new THREE.MeshStandardMaterial({color:0x1b2434,metalness:.85,roughness:.2});
  const mRed=new THREE.MeshStandardMaterial({color:0xff3344,emissive:0xaa1122,emissiveIntensity:.85});
  const body=new THREE.Mesh(new THREE.BoxGeometry(2.0,2.2,1.6),mArm);body.position.y=2.2;g.add(body);
  const vis=new THREE.Mesh(new THREE.BoxGeometry(1.3,.35,.3),mRed);vis.position.set(0,2.7,.82);g.add(vis);
  const rg=new THREE.Mesh(new THREE.TorusGeometry(2.4,.14,6,24),new THREE.MeshBasicMaterial({color:0xff4444}));rg.rotation.x=Math.PI/2;rg.position.y=2.2;g.add(rg);
  const vL=new THREE.PointLight(0xff3344,2.4,28);vL.position.y=3.5;g.add(vL);
  const hpV=Math.round(180*threatMult());
  g.userData={ty:'vex',hp:hpV,maxHp:hpV,cd:0,scd:0,fl:0,ph:0,b:body,aggro:0,onFenda:1};
  return g;
}
function mkKorrCosmicBoss(){
  const g=new THREE.Group();
  const mCore=new THREE.MeshStandardMaterial({color:0x160628,emissive:0xd844ff,emissiveIntensity:1.1,metalness:.9,roughness:.12});
  const mGold=new THREE.MeshStandardMaterial({color:0xffd34a,emissive:0xffaa00,emissiveIntensity:.95,metalness:.9});
  const body=new THREE.Mesh(new THREE.OctahedronGeometry(2.1,1),mCore);body.position.y=3.2;g.add(body);
  const r1=new THREE.Mesh(new THREE.TorusGeometry(3.4,.2,8,32),mGold);r1.position.y=3.2;g.add(r1);
  const r2=new THREE.Mesh(new THREE.TorusGeometry(4.1,.16,8,32),new THREE.MeshBasicMaterial({color:0x55ffdd}));r2.rotation.x=Math.PI/2;r2.position.y=3.2;g.add(r2);
  const kL=new THREE.PointLight(0xd844ff,3.4,42);kL.position.y=4.5;g.add(kL);
  const hpK=Math.round(300*threatMult());
  g.userData={ty:'korr2',hp:hpK,maxHp:hpK,cd:0,scd:0,tpCd:4.2,orbCd:5.0,fl:0,ph:0,b:body,r1,r2,aggro:0,onFenda:1};
  return g;
}
function updFenda(dt){
  if(curPlanet!=='fenda'||inShipCabin)return;
  if(fendaAnims.vortex)fendaAnims.vortex.rotation.z+=dt*.55;
  for(const r of fendaAnims.rocks)r.m.rotation.y+=dt*.25;
  for(const cr of window.FENDA_CORES)if(!cr.down&&cr.orb)cr.orb.rotation.y+=dt*2.4;
  for(const fl of window.FENDA_LOGS)if(!fl.got&&fl.g)fl.g.rotation.y+=dt*2;
  if(fendaAnims.earthPortal&&fendaAnims.earthPortal.visible)fendaAnims.earthPortal.rotation.z+=dt*1.5;
  const shUp=fendaStage<2;
  if(fendaAnims.shield){fendaAnims.shield.visible=shUp;if(shUp)fendaAnims.shield.rotation.y+=dt*.45}
  if(shUp){
    const df=Math.hypot(pos.x-FENDA_HUB.x,pos.z-(FENDA_HUB.z-70))||1;
    if(df<30){pos.x=FENDA_HUB.x+(pos.x-FENDA_HUB.x)/df*30.4;pos.z=(FENDA_HUB.z-70)+(pos.z-(FENDA_HUB.z-70))/df*30.4}
  }
  if(fendaStage===1){
    const raiders=enemies.filter(e=>!e.userData.dead&&e.userData.fendaRaid).length;
    $('evbar').style.display='block';
    $('evtxt').textContent=`CONTRA-ATAQUE DA FROTA · ONDA ${fendaWave}/2 · INIMIGOS: ${raiders}`;
    $('evf').style.width=(fendaWave/2*100)+'%';
    if(raiders===0){
      if(fendaWave<2){fendaWaveCd+=dt;if(fendaWaveCd>2.8)startFendaWave(2)}
      else{
        $('evbar').style.display='none';fendaStage=2;
        if(!vexBoss&&!vexDead){vexBoss=mkVexBoss();vexBoss.position.set(FENDA_HUB.x,0,FENDA_HUB.z-56);S.add(vexBoss);enemies.push(vexBoss)}
        snd(860,.4,'sine',.15,1580);
        showLog('<b style="color:#55ff99">ESCUDO DA NAVE-MÃE DERRUBADO!</b> <b>CAP 5.3:</b> Avance ao Norte e derrote o <b>ALMIRANTE VEX</b>!');
      }
    }
  }
}

// === ATO 6: O DESTINO DA TERRA — FINAL DA SAGA (CIDADELA ORBITAL DA TERRA + 3 CANHÕES + CHEFE FINAL + 3 FINAIS) (v56) ===
const EARTH_HUB={x:0,z:2400};
let earthStage=0,finalBoss=null,finalBossDead=false,sagaEnding='';
// earthStage: 0=Falar c/ Cmdt. Elena, 1=Reativar 3 Canhões de Defesa, 2=Derrotar Núcleo Helios-Ômega (3 Fases), 3=Escolher Final da Saga, 4=Saga Concluída!
const earthAnims={sky:null,earthPlanet:null,shield:null,altar:null,elena:null};
window.EARTH_CANNONS=[
  {id:0,name:'Canhão Orbital Oeste',ox:-64,oz:0,on:false},
  {id:1,name:'Canhão Orbital Leste',ox:64,oz:0,on:false},
  {id:2,name:'Canhão Orbital Central',ox:0,oz:-28,on:false}
];
window.EARTH_LOGS=[
  {id:0,ox:-16,oz:24,got:false,txt:'<b>Registro da Terra 1/4 — Cmdt. Elena:</b> "Quando a Fenda se abriu sobre a Terra, pensamos que era o fim. Então captamos o sinal da Helios-IX... você voltou, Vega!"'},
  {id:1,ox:-58,oz:12,got:false,txt:'<b>Registro da Terra 2/4 — Defesa Global:</b> "Os 3 Canhões Orbitais foram sabotados antes do ataque. Reative-os para quebrar o escudo do Núcleo Helios-Ômega!"'},
  {id:2,ox:58,oz:12,got:false,txt:'<b>Registro da Terra 3/4 — Dra. Anselmo (Rádio):</b> "Vega! Marte, Kerberos e os Arquitetos de Aethel estão todos conectados ao nosso sinal. Você não está lutando sozinha!"'},
  {id:3,ox:0,oz:-54,got:false,txt:'<b>Registro da Terra 4/4 — Núcleo Helios-Ômega:</b> "O Projeto Lázaro atingiu a massa crítica. Derrote o Núcleo e decida o futuro de toda a humanidade!"'}
];
{
  // Céu exclusivo da Órbita da Terra (Azul profundo + Planeta Terra Gigante com continentes e nuvens!)
  const eSkyG=new THREE.SphereGeometry(270,28,18),epA=eSkyG.attributes.position,ecA=[];
  for(let i=0;i<epA.count;i++){
    const t=Math.max(0,Math.min(1,(epA.getY(i)+90)/260));
    ecA.push(.08*(1-t)+.02*t, .34*(1-t)+.08*t, .68*(1-t)+.22*t);
  }
  eSkyG.setAttribute('color',new THREE.Float32BufferAttribute(ecA,3));
  const eSky=new THREE.Mesh(eSkyG,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false}));
  eSky.position.set(EARTH_HUB.x,0,EARTH_HUB.z);eSky.visible=false;S.add(eSky);

  // Planeta Terra 3D gigante no horizonte Norte!
  const eCv=document.createElement('canvas');eCv.width=256;eCv.height=128;const ex=eCv.getContext('2d');
  ex.fillStyle='#0d5ea8';ex.fillRect(0,0,256,128);
  ex.fillStyle='#289e5c';
  for(const[cx,cy,rx,ry]of[[55,48,26,18],[125,42,32,22],[195,58,28,18],[90,88,20,14],[170,92,22,12]]){
    ex.beginPath();ex.ellipse(cx,cy,rx,ry,0,0,6.28);ex.fill();
  }
  ex.fillStyle='rgba(255,255,255,.55)';
  for(let i=0;i<18;i++)ex.fillRect((i*37)%240,(i*19)%115,28+(i%3)*14,5);
  const ePl=new THREE.Mesh(new THREE.SphereGeometry(38,28,22),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(eCv),fog:false}));
  ePl.position.set(0,36,-155);eSky.add(ePl);
  const eAtm=new THREE.Mesh(new THREE.SphereGeometry(40.5,24,18),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.22,fog:false}));
  eAtm.position.copy(ePl.position);eSky.add(eAtm);
  earthAnims.sky=eSky;earthAnims.earthPlanet=ePl;

  const eg=new THREE.Group();eg.position.set(EARTH_HUB.x,0,EARTH_HUB.z);
  const mDeck=new THREE.MeshStandardMaterial({color:0x1b2b42,map:metalPBR.map,metalness:.68,roughness:.3});
  const mTrim=new THREE.MeshBasicMaterial({color:0x4fd1ff});
  const mBr=new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.5});

  // Cidadela Flutuante de Defesa da Terra (Pátio Sul + Bastiões Oeste/Leste + Plataforma Central + Arena Norte)
  const mkBastion=(px,pz,rad)=>{
    const p=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad*1.08,.9,20),mDeck);p.position.set(px,-.45,pz);p.receiveShadow=true;eg.add(p);
    const rg=new THREE.Mesh(new THREE.TorusGeometry(rad*.96,.18,6,32),mTrim);rg.rotation.x=Math.PI/2;rg.position.set(px,.05,pz);eg.add(rg);
  };
  mkBastion(0,32,24);   // Pátio Sul (Nave Helios-IX + Cmdt. Elena)
  mkBastion(-64,0,18);  // Bastião Oeste (Canhão 1)
  mkBastion(64,0,18);   // Bastião Leste (Canhão 2)
  mkBastion(0,-28,18);  // Bastião Central (Canhão 3)
  mkBastion(0,-76,28);  // Arena Norte (Núcleo Helios-Ômega + Altar do Destino)

  // Pontes de Luz Azul ligando todos os bastiões
  for(const[bx,bz,w,d]of[[0,2,8,58],[-32,16,58,7],[32,16,58,7],[0,-52,9,36]]){
    const br=new THREE.Mesh(new THREE.BoxGeometry(w,.18,d),mBr);br.position.set(bx,.05,bz);eg.add(br);
  }

  // Nave Helios-IX pousada no Pátio Sul (z=+44)
  const eShip=new THREE.Group();eShip.position.set(0,3.1,44);
  eShip.add(new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.9,5.4,14),new THREE.MeshStandardMaterial({color:0xdce5ef,metalness:.65,roughness:.3})));
  const eSn=new THREE.Mesh(new THREE.ConeGeometry(1.4,2.4,14),new THREE.MeshStandardMaterial({color:0xff6b4a}));eSn.position.y=3.9;eShip.add(eSn);
  eg.add(eShip);
  const eShipL=lbl('EMBARCAR NA NAVE HELIOS-IX [E]',0x55ff99);eShipL.position.set(0,7.9,44);eg.add(eShipL);

  // NPC Comandante Elena (Defesa da Terra) no Pátio Sul (z=+24)
  const el=makeAstronaut(0x4fd1ff,0xffd34a);
  el.g.position.set(0,0,24);
  const elL=lbl('CMDT. ELENA (TERRA) [E]',0x4fd1ff);elL.position.y=2.7;el.g.add(elL);
  eg.add(el.g);earthAnims.elena=el;

  // 3 Canhões de Defesa Planetária
  for(const cn of window.EARTH_CANNONS){
    cn.x=EARTH_HUB.x+cn.ox;cn.z=EARTH_HUB.z+cn.oz;
    const cg=new THREE.Group();cg.position.set(cn.ox,0,cn.oz);
    const base=new THREE.Mesh(new THREE.CylinderGeometry(2.0,2.5,2.2,12),new THREE.MeshStandardMaterial({color:0x22364d,metalness:.75}));base.position.y=1.1;cg.add(base);
    const bar=new THREE.Mesh(new THREE.CylinderGeometry(.45,.6,6.5,10),new THREE.MeshStandardMaterial({color:0x36506e,emissive:0x104488,emissiveIntensity:.6,metalness:.8}));bar.position.set(0,4.2,-1.2);bar.rotation.x=-.65;cg.add(bar);
    const bm=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,75,8),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.28}));bm.position.y=38;bm.visible=false;cg.add(bm);
    const cl=lbl('REATIVAR '+cn.name.toUpperCase()+' [E]',0x4fd1ff);cl.position.y=7.6;cg.add(cl);
    eg.add(cg);cn.bar=bar;cn.beam=bm;cn.lbl=cl;
  }

  // Escudo da Arena Norte (cai após ativar os 3 Canhões!)
  const eSh=new THREE.Mesh(new THREE.SphereGeometry(29,20,12,0,6.28,0,1.57),new THREE.MeshBasicMaterial({color:0xff4a40,transparent:true,opacity:.22,wireframe:true}));
  eSh.position.set(0,0,-76);eg.add(eSh);earthAnims.shield=eSh;

  // Altar do Destino da Terra (aparece após derrotar o Chefe Final!)
  const altG=new THREE.Group();altG.position.set(0,0,-88);altG.visible=false;
  const altOrb=new THREE.Mesh(new THREE.IcosahedronGeometry(1.6,1),new THREE.MeshBasicMaterial({color:0xffd34a,wireframe:true}));altOrb.position.y=3.2;altG.add(altOrb);
  const altL=lbl('DECIDIR O DESTINO DA TERRA [E]',0xffd34a);altL.position.y=5.8;altG.add(altL);
  eg.add(altG);earthAnims.altar=altG;earthAnims.altOrb=altOrb;

  const eL1=new THREE.PointLight(0x4fd1ff,2.6,180);eL1.position.set(0,46,20);eg.add(eL1);
  const eL2=new THREE.PointLight(0xffd34a,2.4,130);eL2.position.set(0,32,-76);eg.add(eL2);
  eg.visible=false;window._hubGroups.earth=eg;S.add(eg);

  for(const elg of window.EARTH_LOGS){
    elg.x=EARTH_HUB.x+elg.ox;elg.z=EARTH_HUB.z+elg.oz;
    const lg=new THREE.Group();lg.position.set(elg.x,1.1,elg.z);
    lg.add(new THREE.Mesh(new THREE.OctahedronGeometry(.5,0),new THREE.MeshBasicMaterial({color:0x4fd1ff,wireframe:true})));
    const lb=lbl('REGISTRO TERRA ('+(elg.id+1)+'/4) [E]',0x4fd1ff);lb.position.y=1.7;lg.add(lb);
    S.add(lg);elg.g=lg;
  }
}
function spawnEarthGuards(){
  [[-58,4,'helios'],[-68,-6,'hdron'],[58,4,'helios'],[68,-6,'hdron'],[-6,-24,'helios'],[6,-32,'hdron']].forEach(([ox,oz,ty])=>{
    const e=mkEnemy(false,ty);e.position.set(EARTH_HUB.x+ox,0,EARTH_HUB.z+oz);
    const h=ty==='helios'?32:26;
    Object.assign(e.userData,{ty,hp:h,maxHp:h,cd:0,scd:0,fl:0,ph:Math.random()*6,onEarth:1});
    S.add(e);enemies.push(e);
  });
}
function mkFinalBoss(){
  const g=new THREE.Group();
  const mCore=new THREE.MeshStandardMaterial({color:0x1a0414,emissive:0xff2244,emissiveIntensity:1.2,metalness:.92,roughness:.12});
  const mGold=new THREE.MeshStandardMaterial({color:0xffd34a,emissive:0xff8800,emissiveIntensity:.95,metalness:.9});
  const body=new THREE.Mesh(new THREE.IcosahedronGeometry(2.8,1),mCore);body.position.y=4.0;g.add(body);
  const r1=new THREE.Mesh(new THREE.TorusGeometry(4.2,.24,8,36),mGold);r1.position.y=4.0;g.add(r1);
  const r2=new THREE.Mesh(new THREE.TorusGeometry(5.2,.18,8,36),new THREE.MeshBasicMaterial({color:0x00ffff}));r2.rotation.x=Math.PI/2;r2.position.y=4.0;g.add(r2);
  const r3=new THREE.Mesh(new THREE.TorusGeometry(6.0,.14,8,36),new THREE.MeshBasicMaterial({color:0xd844ff}));r3.rotation.y=Math.PI/2;r3.position.y=4.0;g.add(r3);
  const fL=new THREE.PointLight(0xff2244,3.6,48);fL.position.y=5;g.add(fL);
  const hpF=Math.round(420*threatMult());
  g.userData={ty:'finalBoss',hp:hpF,maxHp:hpF,cd:0,scd:0,orbCd:4.2,waveCd:6.5,fl:0,ph:0,b:body,r1,r2,r3,aggro:0,onEarth:1};
  return g;
}
function updEarth(dt){
  if(curPlanet!=='earth'||inShipCabin)return;
  if(earthAnims.earthPlanet)earthAnims.earthPlanet.rotation.y+=dt*.05;
  if(earthAnims.altOrb)earthAnims.altOrb.rotation.y+=dt*1.5;
  for(const elg of window.EARTH_LOGS)if(!elg.got&&elg.g)elg.g.rotation.y+=dt*2;
  const shUp=earthStage<2;
  if(earthAnims.shield){earthAnims.shield.visible=shUp;if(shUp)earthAnims.shield.rotation.y+=dt*.4}
  if(shUp){
    const df=Math.hypot(pos.x-EARTH_HUB.x,pos.z-(EARTH_HUB.z-76))||1;
    if(df<30){pos.x=EARTH_HUB.x+(pos.x-EARTH_HUB.x)/df*30.4;pos.z=(EARTH_HUB.z-76)+(pos.z-(EARTH_HUB.z-76))/df*30.4}
  }
}
function pickSagaEnding(code){
  sagaEnding=code;earthStage=4;bonusCr+=3000;SV.cr+=3000;saveShop();
  if(code==='ascend')dmg=+(dmg*2).toFixed(2);
  if(code==='seal'){hp=100;o2=maxO2;en=100;ult=100}
  closeCraft();snd(880,.7,'sine',.18,1760);burst(pos.x,pos.y+2,pos.z,0xffd34a,70,18);
  const msg=code==='alliance'
    ?'<b style="color:#55ff99">FINAL DA SAGA — ALIANÇA DAS ESTRELAS!</b> Terra, Marte, Kerberos e Aethel se uniram em paz sob sua liderança! +3.000 créditos! Parabéns por zerar todos os 6 Atos de KERBEROS!'
    :code==='ascend'
    ?'<b style="color:#d844ff">FINAL DA SAGA — ASCENSÃO DO PULSO!</b> Você absorveu o poder de Aethel e se tornou a Guardiã Cósmica da Terra (Dano x2 permanente + 3.000 créditos)! Parabéns por zerar os 6 Atos!'
    :'<b style="color:#4fd1ff">FINAL DA SAGA — A FENDA SELADA!</b> A Fenda Estelar foi fechada para sempre e a Terra está segura! +3.000 créditos! Parabéns por zerar todos os 6 Atos de KERBEROS!';
  showLog(msg);
}
function renderEarthElena(){
  const cOn=window.EARTH_CANNONS.filter(x=>x.on).length;
  const txt=[
    '"Eng. Vega! A Cidadela Orbital está sob ataque total. O Núcleo Helios-Ômega está drenando a órbita da Terra! Reative os 3 Canhões Orbitais (Oeste, Leste e Central) para derrubar o escudo dele!"',
    `"Faltam ${3-cOn} Canhões Orbitais para derrubar o escudo do Núcleo Helios-Ômega! Siga a bússola azul."`,
    '"Os 3 Canhões estão disparando! O escudo da Arena Norte caiu — avance e destrua o NÚCLEO HELIOS-ÔMEGA para salvar a Terra!"',
    '"Você conseguiu, Vega!! O Núcleo Helios-Ômega foi destruído! Agora escolha o destino final da Terra e de toda a galáxia:"',
    '"A saga de Kerberos entrou para a história! Você pode continuar explorando livremente todos os 6 mundos com suas 11 armas."'
  ][Math.min(4,earthStage)];
  $('sysui').innerHTML=sysHead('CMDT. ELENA — DEFESA DA TERRA (ATO 6)',`FINAL DA SAGA · CANHÕES ORBITAIS: ${cOn}/3`,'star','#4fd1ff','')+
  `<div class="sbody"><div class="sgrid" style="max-width:680px">
    <div class="scard ok" style="grid-column:1/-1;border-color:#4fd1ff">
      <b style="color:#ffd34a">O Destino da Terra</b>
      <small style="font-size:12.5px;color:#e6f4ff;margin-top:6px">${txt}</small>
    </div>
    ${earthStage===0?`<div class="scard ok" style="grid-column:1/-1"><button style="width:100%;padding:11px;background:linear-gradient(180deg,#4fd1ff,#2b88d9);color:#001018" onclick="earthStage=1;closeCraft();snd(780,.25,'sine',.12,1380);showLog('<b>CAP 6.2 INICIADO!</b> Reative os <b>3 Canhões de Defesa Planetária</b>!')">INICIAR DEFESA DA TERRA »</button></div>`:''}
    ${(earthStage===3||finalBossDead)&&!sagaEnding?`
    <div class="scard ok" style="border-color:#55ff99">
      <div><b style="color:#55ff99">Final A: Aliança das Estrelas</b><small>Unir Terra, Marte, Kerberos e Aethel em paz eterna (+3.000 cr).</small></div>
      <button style="width:100%;padding:9px;background:#55ff99;color:#001810" onclick="pickSagaEnding('alliance')">ESCOLHER ALIANÇA</button>
    </div>
    <div class="scard ok" style="border-color:#d844ff">
      <div><b style="color:#d844ff">Final B: Ascensão do Pulso</b><small>Absorver o Pulso de Aethel para proteger a galáxia (Dano x2 + 3.000 cr).</small></div>
      <button style="width:100%;padding:9px;background:#d844ff;color:#140320" onclick="pickSagaEnding('ascend')">ESCOLHER ASCENSÃO</button>
    </div>
    <div class="scard ok" style="grid-column:1/-1;border-color:#4fd1ff">
      <div><b style="color:#4fd1ff">Final C: Selar a Fenda para Sempre</b><small>Fechar a Fenda Estelar definitivamente para proteger a Terra (+3.000 cr).</small></div>
      <button style="width:100%;padding:9px;background:#4fd1ff;color:#001018" onclick="pickSagaEnding('seal')">SELAR A FENDA</button>
    </div>`:''}
  </div></div>`;
}
function updMarsAnims(dt){
  if(curPlanet!=='mars'||inShipCabin)return;
  if(marsAnims.rivTex)marsAnims.rivTex.offset.y-=dt*.45;
  if(marsAnims.holo){marsAnims.holo.rotation.y+=dt*1.1;marsAnims.holo.position.y=2.2+Math.sin(tm*2.5)*.22}
  if(marsAnims.radar)marsAnims.radar.rotation.y+=dt*1.4;
  for(const tr of marsAnims.trees)tr.g.rotation.z=Math.sin(tm*1.8+tr.ph)*.055;
  for(const dv of marsAnims.devils){
    dv.ph+=dt*.35;
    dv.g.position.set(dv.cx+Math.cos(dv.ph)*dv.r,0,dv.cz+Math.sin(dv.ph)*dv.r);
    dv.g.rotation.y+=dt*6.5;
  }
  for(const sp of marsAnims.ships){
    sp.ph+=dt*sp.spd;
    const sx=Math.cos(sp.ph)*sp.r,sz=-22+Math.sin(sp.ph)*sp.r;
    sp.g.position.set(sx,sp.h,sz);
    sp.g.rotation.y=-sp.ph;
  }
  for(let i=0;i<marsAnims.beacons.length;i++){
    marsAnims.beacons[i].visible=((Math.floor(tm*3)+i)%2)===0;
  }
  for(const npc of MARS_NPCS)if(npc.m&&npc.armR){
    const d=Math.hypot(pos.x-npc.x,pos.z-npc.z);
    npc.m.rotation.y=Math.atan2(pos.x-npc.x,pos.z-npc.z);
    npc.armR.rotation.x=d<10?(-2.2+Math.sin(tm*8)*.35):0;
  }
}
function updCabinTrophies(){
  if(!window.cabinTrophies)return;
  const won={col:colossoDead,sen:senDead,esp:espDead,tit:titanDead,lev:leviDead,b:bossDone,vance:vanceDead,korr:korrDead||korr2Dead,kraken:krakenDead,final:finalBossDead};
  for(const t of window.cabinTrophies)t.m.visible=!!won[t.k];
}
function clearTransientFX(){
  for(const b of bul)S.remove(b.m);bul.length=0;
  for(const b of eb)S.remove(b.m);eb.length=0;
  for(const f of flames){f.sp.visible=false;flamePool.push(f.sp)}flames.length=0;
  for(const s of smokes){s.sp.visible=false;smokePool.push(s.sp)}smokes.length=0;
}
function enterShipCabin(){
  clearTransientFX();updCabinTrophies();
  inShipCabin=true;curBunker=-1;DUNG.inDung=false;inCave=false;inPulseDim=false;rid=false;inMech=false;inHover=false;
  pos.set(ORBIT_HUB.x,0,ORBIT_HUB.z+3);jh=0;jv=0;
  snd(420,.35,'sine',.14,980);
  showLog('<b>Cabine da Nave Helios-IX!</b> Ande até o <b>Painel de Navegação [E]</b> para viajar entre Kerberos e Marte Habitável!');
}
let marsStage=0,marsDefWave=0,marsDefCd=0,korrathBoss=null,korrathDead=false;
// marsStage: 0=Falar c/ Lyra, 1=Resgatar 3 Rebeldes, 2=Defender Posto (3 ondas), 3=Sabotar 3 Geradores, 4=Korrath + Hackear Terminal Lázaro, 5=Derrotar Diretor Vance, 6=Voltar à Lyra / Final Ato 2
function isActUnlocked(dest){
  if(dest==='kerberos'||admUnlocked)return true;
  if(dest==='mars')return shipDoneCount()>=3||bossDone;
  if(dest==='station')return vanceDead||marsStage>=6;
  if(dest==='aethel')return aethelUnlocked||korrDead||stStage>=5;
  if(dest==='fenda')return fendaUnlocked||krakenDead||aethelStage>=4;
  if(dest==='earth')return earthUnlocked||korr2Dead||fendaStage>=4;
  return false;
}
function travelToPlanet(dest){
  if(!isActUnlocked(dest)){
    snd(150,.18,'sawtooth',.1,90);
    showLog('<b>Destino bloqueado!</b> Conclua o Ato anterior para liberar esta viagem.');
    return;
  }
  closeCraft();
  playTravelCutscene(dest,()=>{
    clearTransientFX();inShipCabin=false;curPlanet=dest;
    if(dest==='mars'){
      pos.set(MARS_HUB.x,0,MARS_HUB.z+21);jh=0;jv=0;
      if(!enemies.some(e=>!e.userData.dead&&e.userData.onMars))spawnHeliosMarsSquad();
      snd(520,.5,'sine',.15,1200);
      showLog(marsStage===0?'<b>ATO 2 — A REBELIÃO DE MARTE!</b> Fale com a <b>Cmdt. Lyra</b> no Biodomo Rebelde para iniciar a campanha!':'<b>Pouso em Marte Habitável!</b> Siga a bússola para continuar o Ato 2.');
    }else if(dest==='station'){
      pos.set(STATION_HUB.x,0,STATION_HUB.z+38);jh=0;jv=0;
      if(!enemies.some(e=>!e.userData.dead&&e.userData.onStation))spawnStationGuards();
      snd(520,.5,'sine',.15,1200);
      showLog('<b>ATO 3 — ESTAÇÃO ORBITAL HELIOS!</b> Atravesse os lasers de segurança, desative o Núcleo Oeste e invada os Arquivos da Diretoria!');
    }else if(dest==='aethel'){
      pos.set(AETHEL_HUB.x,0,AETHEL_HUB.z+10);jh=0;jv=0;
      if(!enemies.some(e=>!e.userData.dead&&e.userData.onAethel))spawnAethelGuards();
      snd(640,.5,'sine',.15,1420);
      showLog('<b>ATO 4 — PLANETA OCEÂNICO AETHEL!</b> Fale com o <b>Arquiteto Solon</b> no Santuário Central!');
    }else if(dest==='fenda'){
      pos.set(FENDA_HUB.x,0,FENDA_HUB.z+6);jh=0;jv=0;
      if(!enemies.some(e=>!e.userData.dead&&e.userData.onFenda))spawnFendaGuards();
      snd(580,.55,'sawtooth',.16,1320);
      showLog('<b>ATO 5 — BATALHA NA FENDA ESTELAR!</b> Sabote os <b>3 Núcleos de Escudo</b> nos asteroides para derrubar a barreira da Nave-Mãe Soberana Helios!');
    }else if(dest==='earth'){
      pos.set(EARTH_HUB.x,0,EARTH_HUB.z+36);jh=0;jv=0;
      if(!enemies.some(e=>!e.userData.dead&&e.userData.onEarth))spawnEarthGuards();
      snd(720,.55,'sine',.16,1580);
      showLog('<b>ATO 6 — O DESTINO DA TERRA (FINAL DA SAGA)!</b> Fale com a <b>Cmdt. Elena</b> no Pátio Sul da Cidadela Orbital!');
    }else{
      pos.set(4,0,6);jh=0;jv=0;
      snd(480,.4,'sine',.14,880);
      showLog('<b>Retorno a Kerberos!</b> Nave pousada com segurança.');
    }
  });
}
function mkKorrathBoss(){
  const g=new THREE.Group();
  const mArm=new THREE.MeshStandardMaterial({color:0x1b2230,metalness:.8,roughness:.25});
  const mOr=new THREE.MeshStandardMaterial({color:0xff7722,emissive:0xaa3300,emissiveIntensity:.75,metalness:.65});
  const mCy=new THREE.MeshBasicMaterial({color:0x00ffff});
  const add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
  const body=add(new THREE.BoxGeometry(2.2,1.6,2.2),mArm,0,1.7,0);
  add(new THREE.BoxGeometry(1.7,.65,.35),mOr,0,2.05,1.15);
  add(new THREE.BoxGeometry(1.2,.2,.14),mCy,0,2.15,1.35);
  for(const sx of[-1.35,1.35])for(const sz of[-.9,.9])add(new THREE.BoxGeometry(.45,1.5,.45),mArm,sx,.75,sz);
  for(const sx of[-1.4,1.4]){const c=add(new THREE.CylinderGeometry(.14,.16,1.6,8),mOr,sx,1.9,.95);c.rotation.x=Math.PI/2}
  const kL=new THREE.PointLight(0xff7722,2.2,24);kL.position.set(0,3.2,0);g.add(kL);
  const kHp=Math.round(95*threatMult());
  g.userData={ty:'korrath',hp:kHp,maxHp:kHp,cd:0,scd:0,fl:0,ph:0,b:body,aggro:0,onMars:1};
  return g;
}
let marsIron=0,marsRuby=0,vanceBoss=null,vanceDead=false;
let marsStormT=0,marsStormWarn=0,marsStormCd=52,marsStormSndT=0,marsMissiles=[];
function mkVanceMecha(){
  const g=new THREE.Group();
  const mBlk=new THREE.MeshStandardMaterial({color:0x171c26,metalness:.82,roughness:.24});
  const mRed=new THREE.MeshStandardMaterial({color:0xcc1e24,emissive:0x660808,emissiveIntensity:.65,metalness:.68,roughness:.28});
  const mGlw=new THREE.MeshBasicMaterial({color:0xff3322});
  const mGold=new THREE.MeshStandardMaterial({color:0xffb833,emissive:0xaa5500,emissiveIntensity:.6,metalness:.85,roughness:.2});
  const add=(geo,m,x,y,z,rx,ry,rz)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;o.castShadow=true;g.add(o);return o};
  // Pernas colossais
  for(const sx of[-1.15,1.15]){
    add(new THREE.BoxGeometry(.75,1.8,.88),mBlk,sx,.95,0);
    add(new THREE.BoxGeometry(.82,.35,.95),mRed,sx,1.1,.06);
    add(new THREE.BoxGeometry(.96,.38,1.35),mBlk,sx,.2,.18);
  }
  // Torso Colosso Helios + Visor Vermelho
  const body=add(new THREE.BoxGeometry(2.7,2.1,1.95),mBlk,0,2.85,0);
  add(new THREE.BoxGeometry(2.3,.9,.45),mRed,0,3.15,.92);
  add(new THREE.BoxGeometry(1.55,.32,.18),mGlw,0,3.35,1.14);
  add(new THREE.BoxGeometry(1.1,.75,1.1),mBlk,0,4.25,0);
  add(new THREE.BoxGeometry(.92,.22,.22),mGlw,0,4.3,.52);
  // Lançadores de Mísseis nos ombros + Canhão Solar no braço
  for(const sx of[-1.85,1.85]){
    add(new THREE.BoxGeometry(1.05,1.15,1.45),mRed,sx,3.85,-.08);
    for(const ry of[3.65,4.08])add(new THREE.CylinderGeometry(.16,.16,.5,8),mGold,sx,ry,.68,Math.PI/2);
    add(new THREE.BoxGeometry(.65,1.65,.75),mBlk,sx*1.08,2.45,.2);
    add(new THREE.CylinderGeometry(.18,.22,1.9,10),mRed,sx*1.08,2.15,1.25,Math.PI/2);
  }
  // Escudo de Energia Rotativo
  const shMesh=new THREE.Mesh(new THREE.SphereGeometry(3.35,18,14),new THREE.MeshBasicMaterial({color:0xff4422,transparent:true,opacity:.26,wireframe:true}));
  shMesh.position.y=2.5;shMesh.visible=false;g.add(shMesh);
  const vL=new THREE.PointLight(0xff3322,2.6,30);vL.position.set(0,3.8,1.5);g.add(vL);
  const vHp=Math.round(165*threatMult());
  g.userData={ty:'vance',hp:vHp,maxHp:vHp,cd:0,scd:0,misCd:4.5,shCd:9,shT:0,fl:0,ph:0,b:body,shMesh,aggro:0,onMars:1};
  return g;
}
function spawnMarsUnit(ox,oz,ty,hpVal){
  const e=mkEnemy(false,ty);e.position.set(MARS_HUB.x+ox,0,MARS_HUB.z+oz);
  const h=hpVal||(ty==='helios'?18:14);
  Object.assign(e.userData,{ty,hp:h,maxHp:h,cd:0,scd:0,fl:0,ph:Math.random()*6,onMars:1});
  S.add(e);enemies.push(e);return e;
}
function spawnHeliosMarsSquad(){
  // Guardas nos 3 Acampamentos de Prisioneiros
  [[-74,14,'helios'],[-82,22,'hdron'],[72,12,'helios'],[80,20,'hdron'],[64,64,'helios'],[72,72,'hdron']].forEach(([ox,oz,ty])=>spawnMarsUnit(ox,oz,ty));
  // Guardas nos 3 Geradores de Escudo
  [[-88,-40,'helios'],[-96,-48,'hdron'],[84,-44,'helios'],[92,-52,'hdron'],[8,-106,'helios'],[18,-114,'hdron']].forEach(([ox,oz,ty])=>spawnMarsUnit(ox,oz,ty,22));
}
function startMarsDefWave(w){
  marsDefWave=w;marsDefCd=0;
  const cnt=4+w*2;
  for(let i=0;i<cnt;i++){
    const a=(i/cnt)*6.283,r=42+Math.random()*14;
    const e=spawnMarsUnit(Math.cos(a)*r,8+Math.sin(a)*r,i%2?'helios':'hdron',16+w*3);
    e.userData.marsRaid=1;
  }
  snd(140,.55,'sawtooth',.18,80);
  showLog(`<b style="color:#ff4a40">DEFESA DO POSTO REBELDE — ONDA ${w}/3!</b> ${cnt} tropas da Empresa Helios estão invadindo o Biodomo!`);
}
function updMarsCampaign(dt){
  if(curPlanet!=='mars'||inShipCabin)return;
  // Animar celas, geradores, escudo da fortaleza e áudios
  for(const cl of window.MARS_CELLS)if(!cl.freed&&cl.cage)cl.cage.rotation.y+=dt*1.8;
  for(const gn of window.MARS_GENS)if(!gn.down&&gn.ring)gn.ring.rotation.z+=dt*2.4;
  for(const ml of window.MARS_LOGS)if(!ml.got&&ml.g)ml.g.rotation.y+=dt*2.1;
  const shieldUp=marsStage<4;
  if(marsAnims.fortShield){marsAnims.fortShield.visible=shieldUp;marsAnims.fortShieldW.visible=shieldUp;if(shieldUp)marsAnims.fortShieldW.rotation.y+=dt*.4}
  // Empurrar jogador para fora da Fortaleza Norte enquanto o Escudo Gigante estiver de pé
  if(shieldUp){
    const fx2=MARS_HUB.x-6,fz2=MARS_HUB.z-68,df=Math.hypot(pos.x-fx2,pos.z-fz2)||1;
    if(df<29.5){pos.x=fx2+(pos.x-fx2)/df*29.8;pos.z=fz2+(pos.z-fz2)/df*29.8;if(Math.random()<.12)showLog('<b>Barreira da Fortaleza ativa!</b> Sabote os 3 Geradores de Escudo no Capítulo 2.4!')}
  }
  // Capítulo 2.3: Defesa de 3 Ondas no Posto Rebelde
  if(marsStage===2){
    const raiders=enemies.filter(e=>!e.userData.dead&&e.userData.marsRaid).length;
    $('evbar').style.display='block';
    $('evtxt').textContent=`DEFESA DO POSTO REBELDE · ONDA ${marsDefWave}/3 · INIMIGOS: ${raiders}`;
    $('evf').style.width=(marsDefWave/3*100)+'%';
    if(raiders===0){
      if(marsDefWave<3){
        marsDefCd+=dt;
        if(marsDefCd>3.2)startMarsDefWave(marsDefWave+1);
      }else{
        $('evbar').style.display='none';
        marsStage=3;bonusCr+=120;
        snd(840,.4,'sine',.14,1520);
        showLog('<b style="color:#55ff99">POSTO REBELDE SALVO! (CAP 2.4 LIBERADO)</b> Agora sabote os <b>3 Geradores de Escudo</b> nos cânions para derrubar a barreira da Fortaleza do Diretor Vance!');
      }
    }
  }
  // Capítulo 2.5: Hack do Terminal do Projeto Lázaro (20s segurando posição!)
  if(marsStage===4&&window.MARS_DATA.state===1){
    const md=window.MARS_DATA,dM=Math.hypot(pos.x-md.x,pos.z-md.z);
    $('evbar').style.display='block';
    $('evtxt').textContent=`BAIXANDO ARQUIVOS PROJETO LÁZARO: ${Math.round(md.prog/20*100)}%`+(dM>18?' (VOLTE AO TERMINAL!)':'');
    $('evf').style.width=(md.prog/20*100)+'%';
    if(dM<=18){
      md.prog+=dt;md.spT-=dt;
      if(md.spT<=0){md.spT=6.5;spawnMarsUnit(-54,-82,'helios',20);spawnMarsUnit(-70,-82,'hdron',16)}
      if(md.prog>=20){
        md.state=2;md.lbl.visible=false;$('evbar').style.display='none';
        marsStage=5;
        if(!vanceBoss&&!vanceDead){
          vanceBoss=mkVanceMecha();
          vanceBoss.position.set(MARS_HUB.x-6,0,MARS_HUB.z-68);
          S.add(vanceBoss);enemies.push(vanceBoss);
        }
        snd(880,.45,'sine',.15,1640);
        showLog('<b style="color:#00ffff">ARQUIVOS ROUBADOS! REVIRAVOLTA:</b> A Helios roubou o Projeto Lázaro do planeta <b>AETHEL</b>! <b>CAP 2.6:</b> O <b>Diretor Vance</b> desceu na Fortaleza Norte — derrote-o!');
      }
    }
  }
}
function triggerMarsSandstorm(){
  marsStormWarn=6;marsStormT=0;marsStormCd=75;
  snd(180,.55,'sawtooth',.14,90);
  showLog('<b style="color:#ff9a2e">ALERTA METEOROLÓGICO DE MARTE!</b> Tempestade de Areia Marciana chegando em 6s! Abrigue-se no <b>Biodomo Rebelde</b> ou na <b>Nave</b>!');
}
function updMarsStorm(dt){
  const onM=curPlanet==='mars'&&!inShipCabin;
  if(!onM){marsStormWarn=0;marsStormT=0;return}
  if(marsStormWarn>0){
    marsStormWarn-=dt;
    if(marsStormWarn<=0){
      marsStormT=24;
      sndNoise(.85,480,.22);
      showLog('<b style="color:#ff6b4a">TEMPESTADE DE AREIA MARCIANA ATIVA!</b> Visibilidade reduzida — proteja-se dentro do <b>Biodomo Rebelde</b>!');
    }
  }else if(marsStormT>0){
    marsStormT-=dt;
    marsStormSndT-=dt;
    if(marsStormSndT<=0){marsStormSndT=1.4;sndNoise(.9,360,.14)}
    const inShelter=Math.hypot(pos.x-MARS_HUB.x,pos.z-(MARS_HUB.z+8))<9.5;
    if(!inShelter&&!admGod){
      hp=Math.max(1,hp-2.5*dt);
      shake=Math.max(shake,.05);
    }
    if(marsStormT<=0)showLog('<b style="color:#55ff99">Tempestade de Areia dissipada!</b> Céu de Marte limpo novamente.');
  }else{
    marsStormCd-=dt;
    if(marsStormCd<=0)triggerMarsSandstorm();
  }
  // Mísseis teleguiados/área do Diretor Vance
  let mw=0;
  for(let i=0;i<marsMissiles.length;i++){
    const m=marsMissiles[i];m.t+=dt;
    const p=Math.min(1,m.t/m.dur);
    const mx=m.x0+(m.tx-m.x0)*p,mz=m.z0+(m.tz-m.z0)*p;
    const my=m.y0*(1-p)+Math.sin(p*Math.PI)*11;
    m.mesh.position.set(mx,my,mz);
    if(Math.random()<.65)firePlume(mx,my,mz,0,0,.45,.22);
    if(p>=1){
      S.remove(m.mesh);
      sndBoomHeavy(false);burst(m.tx,1,m.tz,0xff6622,26,11);spawnShockwave(m.tx,.8,m.tz,5.5,0xff5511,.35);addScorch(m.tx,m.tz,4.5);
      if(Math.hypot(pos.x-m.tx,pos.z-m.tz)<5.5)hurt(18);
      continue;
    }
    marsMissiles[mw++]=m;
  }
  marsMissiles.length=mw;
}
function craftSolarCannon(){
  if(have[8])return;
  if(marsIron<4||marsRuby<3){showLog('Precisa de <b>4 Ferro Marciano</b> e <b>3 Cristal Rubi</b> dos cânions de Marte!');return}
  marsIron-=4;marsRuby-=3;have[8]=1;wpn=8;lastWpnBar='';
  snd(880,.35,'sine',.15,1640);burst(pos.x,pos.y+1.4,pos.z,0xffaa22,30,10);
  showLog('<b>9ª ARMA FORJADA: CANHÃO SOLAR MARCIANO!</b> Dispara esferas solares explosivas + Suprema <b>CHAMADO SOLAR</b>!');
  if(sysOpen)renderMarsKael();
}
function renderShipNav(){
  const acts=[
    {id:'kerberos',title:'Lua Kerberos (Ato 1)',col:'#4fd1ff',tag:'Base Principal',btn:'POUSAR EM KERBEROS',bg:'#4fd1ff',fg:'#001018',full:false,
     desc:'Sua estação Helios-9, Floresta Bioluminescente, Cânion de Obsidiana, Subsolo Vivo e a Cratera.',req:''},
    {id:'mars',title:'Marte Habitável (Ato 2)',col:'#ff9a2e',tag:'2º Planeta',btn:'VIAJAR PARA MARTE HABITÁVEL',bg:'linear-gradient(180deg,#ff9a2e,#e05a1e)',fg:'#140800',full:false,
     desc:'Planeta terraformado com solo alaranjado, cânions, rios limpos, Tempestades de Areia, Ferro/Rubi Marciano e o Chefe Diretor Vance!',req:'Conclua o Ato 1 (conserte os 3 sistemas da nave em Kerberos)'},
    {id:'station',title:'Estação Orbital Helios (Ato 3)',col:'#c66bff',tag:'Invasão Orbital',btn:'INVADIR ESTAÇÃO ORBITAL HELIOS (ATO 3)',bg:'linear-gradient(180deg,#c66bff,#7a22cc)',fg:'#fff',full:true,
     desc:'Quartel-general espacial da Empresa Helios: corredor de lasers, Setor de Gravidade Zero, Arquivos secretos de Aethel, IA Sentinela Ômega e o <b>Chanceler Korr</b>!',req:'Conclua o Ato 2 (derrote o Diretor Vance em Marte Habitável)'},
    {id:'aethel',title:'Planeta Oceânico Aethel (Ato 4)',col:'#55ffdd',tag:'Mundo dos Arquitetos',btn:'VIAJAR PARA PLANETA AETHEL (ATO 4)',bg:'linear-gradient(180deg,#55ffdd,#18a8aa)',fg:'#001818',full:true,
     desc:'Planeta oceânico com 5 ilhas conectadas por pontes de luz, Arquiteto Solon, 3 Portais Estelares, 10ª Arma Cósmica e o <b>Leviatã Oceânico</b>!',req:'Conclua o Ato 3 (derrote o Chanceler Korr na Estação Orbital)'},
    {id:'fenda',title:'Fenda Estelar — Nave-Mãe Helios (Ato 5)',col:'#ffd34a',tag:'Batalha Espacial',btn:'ENTRAR NA FENDA ESTELAR (ATO 5)',bg:'linear-gradient(180deg,#ffd34a,#d844ff)',fg:'#140320',full:true,
     desc:'Invasão à Nave-Mãe Soberana Helios no meio do vórtice cósmico: 3 Núcleos de Escudo, Almirante Vex, <b>Chanceler Korr (Forma Cósmica)</b> e a <b>11ª Arma</b>!',req:'Conclua o Ato 4 (derrote o Leviatã Oceânico em Aethel)'},
    {id:'earth',title:'Cidadela da Terra — Final da Saga (Ato 6)',col:'#4fd1ff',tag:'Grande Final',btn:'DEFENDER A TERRA (ATO 6 — FINAL)',bg:'linear-gradient(180deg,#4fd1ff,#55ff99)',fg:'#001418',full:true,
     desc:'Defenda a órbita da Terra, reative os 3 Canhões Planetários, enfrente o <b>Núcleo Helios-Ômega (3 Fases)</b> e escolha 1 dos <b>3 Finais da Saga</b>!',req:'Conclua o Ato 5 (derrote o Chanceler Korr Cósmico na Fenda Estelar)'}
  ];
  const cards=acts.map(a=>{
    const unl=isActUnlocked(a.id);
    return `<div class="scard ${unl?'ok':''}" style="${a.full?'grid-column:1/-1;':''}border-color:${unl?a.col:'#2e3a48'};opacity:${unl?1:.72}">
      <div><div class="sh"><b style="color:${unl?a.col:'#8fa3b8'}">${a.title}</b><span class="btag ${unl?'ok':'lk'}">${unl?a.tag:'BLOQUEADO'}</span></div>
      <small>${a.desc}</small>
      ${unl?'':`<small style="color:#ff9b87;margin-top:4px;font-weight:700">Requisito: ${a.req}</small>`}</div>
      <button style="width:100%;padding:10px;background:${unl?a.bg:'#1a222d'};color:${unl?a.fg:'#6f8296'}" ${unl?'':'disabled'} onclick="travelToPlanet('${a.id}')">${unl?a.btn:'BLOQUEADO — CONCLUA O ATO ANTERIOR'}</button>
    </div>`;
  }).join('');
  $('sysui').innerHTML=sysHead('PAINEL DE NAVEGAÇÃO — HELIOS-IX','PROGRESSÃO POR ATOS · CONCLUA CADA ATO PARA LIBERAR O PRÓXIMO','jet','#4fd1ff','')+
  `<div class="sbody"><div class="sgrid" style="max-width:620px">${cards}</div></div>`;
}
function renderMarsLyra(){
  const freed=window.MARS_CELLS.filter(c=>c.freed).length;
  const gDown=window.MARS_GENS.filter(g=>g.down).length;
  const logsGot=window.MARS_LOGS.filter(l=>l.got).length;
  const chTitle=[
    'Cap 2.1 — Chegada ao Posto Rebelde',
    `Cap 2.2 — Resgate nos Cânions (${freed}/3 Rebeldes)`,
    `Cap 2.3 — Defesa do Posto Rebelde (Onda ${marsDefWave}/3)`,
    `Cap 2.4 — Sabotagem da Barreira (${gDown}/3 Geradores)`,
    'Cap 2.5 — Centro de Dados & Mini-Chefe Korrath',
    'Cap 2.6 — Confronto Final: Diretor Vance',
    'Ato 2 Concluído — Escolha o Destino de Marte!'
  ][Math.min(6,marsStage)];
  const speech=[
    '"Vega! Ainda bem que você sobreviveu a Kerberos. A Empresa Helios cercou Marte, prendeu 3 dos nossos cientistas e ergueu uma Barreira na Fortaleza Norte. Comece libertando os 3 Rebeldes nos cânions!"',
    `"Faltam ${3-freed} rebeldes nas celas dos cânions! Siga a seta amarela da bússola. O Piloto Tarek até consegue liberar um Rover Marciano para você!"`,
    '"Alerta vermelho! A Helios está atacando o Biodomo em retaliação! Segure as 3 ondas de invasores comigo!"',
    `"O Posto resistiu! Agora sabote os 3 Geradores de Escudo nos cânions (${gDown}/3) para derrubar a barreira vermelha da Fortaleza Norte."`,
    '"A barreira caiu! Invada o Centro de Dados a Noroeste, derrote o Comandante Korrath e baixe os arquivos secretos do Projeto Lázaro!"',
    '"Incrível... a Helios roubou o Projeto Lázaro de um planeta chamado Aethel! O Diretor Vance está furioso na Fortaleza Norte — acabe com o Mecha Colosso dele!"',
    '"Você venceu o Diretor Vance e libertou Marte! O Chanceler Korr fugiu para a Estação Orbital Helios (Ato 3). Antes de partirmos, decida o futuro de Marte:"'
  ][Math.min(6,marsStage)];
  $('sysui').innerHTML=sysHead('CMDT. LYRA — RESISTÊNCIA MARCIANA',chTitle.toUpperCase(),'crew','#55ff99',`<span class="rchip">${IC.log}${logsGot}/5<small>ÁUDIOS</small></span>`)+
  `<div class="sbody"><div class="sgrid" style="max-width:680px">
    <div class="scard ok" style="grid-column:1/-1">
      <b style="color:#55ff99">${chTitle}</b>
      <small style="font-size:12.5px;color:#e6f4ff;margin-top:6px">${speech}</small>
    </div>
    ${marsStage===0?`<div class="scard ok" style="grid-column:1/-1"><button style="width:100%;padding:11px;background:linear-gradient(180deg,#55ff99,#25cc6e);color:#001810" onclick="marsStage=1;closeCraft();snd(780,.25,'sine',.12,1320);showLog('<b>CAPÍTULO 2.2 INICIADO!</b> Siga a bússola para libertar os 3 Rebeldes capturados nos cânions de Marte!')">ACEITAR MISSÃO — INICIAR OPERAÇÃO REBELIÃO »</button></div>`:''}
    ${(marsStage>=6||vanceDead)?`
    <div class="scard ok" style="border-color:#4fd1ff">
      <div><b>Final Ato 2-A: Expor a Helios para a Terra</b><small>Transmitir os arquivos secretos de Aethel e libertar Marte e Kerberos do controle da empresa.</small></div>
      <button style="width:100%;padding:9px;background:#4fd1ff;color:#001018" onclick="marsChoice='expose';bonusCr+=500;SV.cr+=500;saveShop();closeCraft();showLog('<b>ATO 2 CONCLUÍDO!</b> Você expôs a Empresa Helios para a Terra! +500 créditos! Próxima parada da saga: <b>Ato 3 — Estação Orbital Helios</b>!')">TRANSMITIR PROVAS (+500 cr)</button>
    </div>
    <div class="scard ok" style="border-color:#c66bff">
      <div><b>Final Ato 2-B: Assumir o Projeto Lázaro</b><small>Tomar o controle da tecnologia da Helios para reconstruir Marte e preparar a invasão à Estação Orbital.</small></div>
      <button style="width:100%;padding:9px;background:#c66bff;color:#140320" onclick="marsChoice='seize';bonusCr+=500;SV.cr+=500;saveShop();closeCraft();showLog('<b>ATO 2 CONCLUÍDO!</b> Sua equipe assumiu o Projeto Lázaro em Marte! +500 créditos! Próxima parada: <b>Ato 3 — Estação Orbital Helios</b>!')">ASSUMIR PROJETO (+500 cr)</button>
    </div>`:''}
  </div></div>`;
}
function renderMarsKael(){
  const rh=`<span class="rchip">${IC.cr}${SV.cr}<small>CR</small></span><span class="rchip">${IC.steel}${marsIron}<small>FE-M</small></span><span class="rchip">${IC.cry}${marsRuby}<small>RUBI</small></span>`;
  const canSolar=!have[8]&&marsIron>=4&&marsRuby>=3;
  $('sysui').innerHTML=sysHead('ENG. KAEL — OFICINA REBELDE DE MARTE','FORJA EXCLUSIVA COM MINÉRIOS MARCIANOS','wpn','#ffaa44',rh)+
  `<div class="sbody"><div class="sgrid" style="max-width:680px">
    <div class="scard ${have[8]?'dn':canSolar?'ok':''}" style="grid-column:1/-1;border-color:#ff9a2e">
      <div><div class="sh"><b style="color:#ffd34a">9ª Arma: Canhão Solar Marciano</b><span class="btag ${have[8]?'dn':canSolar?'ok':'lk'}">${have[8]?'FORJADA':'4 Ferro-M + 3 Rubi'}</span></div>
      <small>Arma lendária exclusiva de Marte! Dispara esferas solares explosivas que incendeiam tudo em 6m + Suprema <b>CHAMADO SOLAR</b> (chuva de meteoros solares)!</small></div>
      <button style="width:100%;padding:10px;background:${have[8]?'#4fd1ff':canSolar?'linear-gradient(180deg,#ffd34a,#ff7722)':'#1b283d'};color:${have[8]||canSolar?'#140800':'#6c85a3'}" ${canSolar?'':'disabled'} onclick="craftSolarCannon()">${have[8]?'CANHÃO SOLAR EQUIPADO NA MOCHILA':'FORJAR CANHÃO SOLAR MARCIANO'}</button>
    </div>
    <div class="scard ok"><div><b>Sobrecarga Marciana (+25% Dano)</b><small>Ajuste rebelde em todas as suas armas!</small></div><button style="width:100%;padding:9px" ${SV.cr>=100?'':'disabled'} onclick="SV.cr-=100;dmg=+(dmg*1.25).toFixed(2);saveShop();snd(860,.2,'sine',.12,1400);showLog('<b>+25% Dano aplicado em Marte!</b>');renderMarsKael()">Comprar (100 cr)</button></div>
    <div class="scard ok"><div><b>Kit Rebelde Completo</b><small>Enche 100% Vida, O₂, Fome, Energia + 60 Munição!</small></div><button style="width:100%;padding:9px;background:#55ff99;color:#001810" ${SV.cr>=50?'':'disabled'} onclick="SV.cr-=50;hp=100;o2=maxO2;temp=100;en=100;ammo+=60;saveShop();snd(780,.2,'sine',.11,1320);showLog('<b>Kit Rebelde aplicado!</b>');renderMarsKael()">Comprar (50 cr)</button></div>
  </div></div>`;
}

// === CUTSCENES 3D REAIS NO MOTOR DO JOGO (IGUAL À DECOLAGEM FINAL!) (v51) ===
let cine3d=null;
const CINE_HUD_IDS=['hud','mm','psb','invbtn','acts','goal','joy','run','fire','ctxacts','mcheck','keyhelpb','tutpop','petskillb','emoteb','emotewheel'];
function setCineHud(show){
  for(const id of CINE_HUD_IDS){
    const el=$(id);if(!el)continue;
    if(!show)el.style.display='none';
    else{
      if(id==='hud'||id==='mm'||id==='goal'||id==='acts'||id==='ctxacts')el.style.display='';
      else if(id==='invbtn')el.style.display='flex';
      else if(touch&&(id==='joy'||id==='run'||id==='fire'||id==='psb'))el.style.display=(id==='joy'?'block':'flex');
    }
  }
}
const CINE_INTRO_TXT=[
  ['KERBEROS · ALERTA CRÍTICO','TEMPESTADE DA CRATERA','Raios roxos disparados da Cratera atingiram os motores da Nave Helios-IX!'],
  ['QUEDA DE EMERGÊNCIA','PRESOS EM KERBEROS','A nave caiu, a tripulação se espalhou e Sombras cercam a superfície. Sobreviva!'],
  ['SOBREVIVÊNCIA · RECURSOS','MINERE OS VEIOS [M]','Estes veios brilhantes de Ferro e Cristal dão recursos para armas e defesas.'],
  ['ABRIGO · BASE HELIOS-9','PROTEJA-SE NA BASE','Recarregue O₂ no Domo e use a Bancada [E] para fabricar armas, muros e torres.'],
  ['OBJETIVO PRINCIPAL','CONSERTE A NAVE E ESCAPE','Repare o Reator, o Gêiser e as 3 Antenas da Helios-IX para decolar de Kerberos!']
];
function openIntroBrief(){
  paused=true;
  if($('introcard'))$('introcard').style.display='flex';
}
function closeIntroBrief(){
  if($('introcard'))$('introcard').style.display='none';
  paused=false;
  snd(720,.18,'sine',.1,1180);
}
function playOpeningCutscene(){
  setCineHud(false);A.visible=false;
  if($('splash3d'))$('splash3d').style.display='none';
  if(shipAnim){shipAnim.spPed.visible=false;shipAnim.spScr.visible=false}
  if($('csSkipTut'))$('csSkipTut').style.display=SV&&SV.tutDone?'none':'inline-flex';
  // Escolhe um veio real próximo à Base para mostrar na Cena 3
  let introVein={x:22,z:6};
  if(typeof veins!=='undefined'&&veins.length){
    let bv=null,bd=1e9;
    for(const v of veins){const d=Math.hypot(v.g.position.x-B.x,v.g.position.z-B.z);if(d<bd){bd=d;bv=v}}
    if(bv)introVein={x:bv.g.position.x,z:bv.g.position.z,v:bv};
  }
  cine3d={
    mode:'intro',t:0,dur:17.5,lastSc:-1,crashed:false,introVein,
    onDone:()=>{
      ship.position.set(0,shipAnim.baseY,0);
      shipAnim.bodyG.rotation.set(0,0,1.08);
      shipAnim.flameOuter.material.opacity=0;shipAnim.flameInner.material.opacity=0;
      shipAnim.sL.color.setHex(0xff6b4a);shipAnim.sL.intensity=.9;
      if($('csFlash'))$('csFlash').style.opacity=0;
      if($('csSkipTut'))$('csSkipTut').style.display='none';
      if(shipAnim){shipAnim.spPed.visible=true;shipAnim.spScr.visible=true}
      A.visible=true;setCineHud(true);
      playing=true;drone();
      if(typeof updPcKeysBar==='function')updPcKeysBar();
      if(typeof resetQuickTut==='function'&&!(SV&&SV.tutDone))resetQuickTut();
      if(SV&&SV.tutDone)showLog(`<b>Expedição iniciada!</b> Siga a seta dourada para consertar a <b>Nave Helios-IX</b>.`);
    }
  };
  $('cutscene').style.display='block';
}
function playTravelCutscene(dest,onDone){
  setCineHud(false);A.visible=false;paused=true;
  cine3d={
    mode:dest==='mars'?'toMars':'toKerberos',t:0,dur:5.4,lastSc:-1,
    onDone:()=>{
      ship.position.set(0,shipAnim.baseY,0);shipAnim.bodyG.rotation.set(0,0,1.08);
      shipAnim.flameOuter.material.opacity=0;shipAnim.flameInner.material.opacity=0;
      if(marsAnims.shipMars){marsAnims.shipMars.position.set(0,3.2,28);marsAnims.smFlO.material.opacity=0;marsAnims.smFlI.material.opacity=0}
      A.visible=true;setCineHud(true);paused=false;
      if(onDone)onDone();
    }
  };
  $('cutscene').style.display='block';
}
function endCutscene(){
  if(!cine3d){$('cutscene').style.display='none';return}
  const cb=cine3d.onDone;cine3d=null;
  $('cutscene').style.display='none';
  if($('csFlash'))$('csFlash').style.opacity=0;
  if(cb)cb();
}
function updCine3D(dt){
  if(!cine3d)return false;
  cine3d.t+=dt;updP(dt);updTracers(dt);updCombatFX(dt);
  const t=cine3d.t,dur=cine3d.dur;
  $('csProg').style.width=Math.min(100,(t/dur)*100)+'%';
  if(t>=dur){endCutscene();return true}

  if(cine3d.mode==='intro'){
    const sc=Math.min(4,Math.floor(t/3.5)),lt=(t%3.5)/3.5;
    if(sc!==cine3d.lastSc){
      cine3d.lastSc=sc;const [b,ti,tx]=CINE_INTRO_TXT[sc];
      $('csBadge').textContent=b;$('csTitle').textContent=ti;$('csText').textContent=tx;
      if(sc===0){snd(160,.8,'sine',.14,240);snd(95,.9,'sawtooth',.16,52)}
      else if(sc===1){sndBoomHeavy(true)}
      else snd(360,.7,'sine',.12,680);
    }
    sky.visible=true;pl.visible=true;if(marsAnims.marsSky)marsAnims.marsSky.visible=false;
    sky.position.set(C.position.x,0,C.position.z);
    sunS.position.set(C.position.x+150,140,C.position.z+70);
    neb.position.set(C.position.x,0,C.position.z);
    sun.position.set(48,54,32);sun.target.position.set(6,0,-3);
    if(sc===0){
      // Cena 1: Raios roxos disparados da direção da Cratera atingem os motores da Nave Helios-IX!
      const sx=-24+lt*28,sy=34-lt*14,sz=-10+lt*12;
      ship.position.set(sx,sy,sz);shipAnim.bodyG.rotation.set(Math.sin(t*12)*.30,t*1.9,-1.3+lt*1.8);
      shipAnim.flameOuter.material.opacity=.9;shipAnim.flameInner.material.opacity=.95;
      shipAnim.sL.color.setHex(0xc644ff);shipAnim.sL.intensity=2.8;
      if(Math.random()<.30){
        const crDirX=CR.x-sx,crDirZ=CR.z-sz,crL2=Math.hypot(crDirX,crDirZ)||1;
        const bx=sx+(crDirX/crL2)*34+(Math.random()-.5)*10,bz=sz+(crDirZ/crL2)*34+(Math.random()-.5)*10;
        spawnTracer(bx,sy+24,bz,sx,sy+1.4,sz,0xd844ff,true);
        spawnTracer(bx+2,sy+26,bz-2,sx-.8,sy+.8,sz-.8,0x7fe8ff,true);
        burst(sx,sy+1.5,sz,0xd844ff,10,9);burst(sx,sy+1.2,sz,0xff7722,9,8);
        snd(135,.16,'sawtooth',.12,48);
      }
      if(Math.random()<.72)firePlume(sx,sy+1.5,sz,(Math.random()-.5)*3.5,(Math.random()-.5)*3.5,1.0,.35);
      const sk0=.35;
      C.position.set(sx+14+(Math.random()-.5)*sk0,sy+4.5+(Math.random()-.5)*sk0,sz+16);C.lookAt(sx,sy+2,sz);
    }else if(sc===1){
      // Cena 2: Queda final em Kerberos com explosão, fumaça e choque roxo da tempestade
      const fall=Math.min(1,lt*1.4),sx=(1-fall)*4,sy=shipAnim.baseY+(1-fall)*18,sz=(1-fall)*2;
      ship.position.set(sx,sy,sz);shipAnim.bodyG.rotation.set(0,0,1.08+(1-fall)*.6);
      shipAnim.flameOuter.material.opacity=Math.max(0,.85-fall*.85);shipAnim.flameInner.material.opacity=Math.max(0,.85-fall*.85);
      shipAnim.sL.color.setHex(0xff6b4a);shipAnim.sL.intensity=1.4;
      if(fall<.95&&Math.random()<.7)firePlume(sx,sy+1,sz,(Math.random()-.5)*4,(Math.random()-.5)*4,.95,.36);
      if(fall>=.96&&!cine3d.crashed){
        cine3d.crashed=true;
        if(typeof spawnShockwave==='function')spawnShockwave(0,shipAnim.baseY+.8,0,16,0xd844ff,.55);
        burst(0,shipAnim.baseY+1.2,0,0xff9a2e,28,13);burst(0,shipAnim.baseY+.6,0,0xc8b8a4,22,10);
        if($('csFlash')){$('csFlash').style.opacity=.32;setTimeout(()=>{if($('csFlash'))$('csFlash').style.opacity=0},170)}
      }
      const shk=fall>.85?Math.max(0,.7-(lt-.6)*1.6):.22;
      C.position.set(14+(Math.random()-.5)*shk,shipAnim.baseY+5.5+(Math.random()-.5)*shk,17);C.lookAt(0,sy+2,0);
    }else if(sc===2){
      // Cena 3: Close-up real no Veio brilhante mais próximo da Base!
      ship.position.set(0,shipAnim.baseY,0);shipAnim.bodyG.rotation.set(0,0,1.08);
      shipAnim.flameOuter.material.opacity=0;shipAnim.flameInner.material.opacity=0;
      shipAnim.sL.color.setHex(0xff6b4a);shipAnim.sL.intensity=.9;
      const iv=cine3d.introVein||{x:22,z:6};
      const vx=iv.x,vz=iv.z,vy=H(vx,vz),ang=.5+lt*1.4;
      if(Math.random()<.28)burst(vx,vy+1.0,vz,0xffd34a,2,3.2);
      C.position.set(vx+Math.sin(ang)*7.2,vy+3.3,vz+Math.cos(ang)*7.2);
      C.lookAt(vx,vy+1.0,vz);
    }else if(sc===3){
      // Cena 4: Sobrevoo focado na Base Helios-9 e na Bancada [E]
      ship.position.set(0,shipAnim.baseY,0);shipAnim.bodyG.rotation.set(0,0,1.08);
      shipAnim.flameOuter.material.opacity=0;shipAnim.flameInner.material.opacity=0;
      shipAnim.sL.color.setHex(0xff6b4a);shipAnim.sL.intensity=.9;
      const ang=lt*1.2;
      C.position.set(B.x+Math.sin(ang)*14,B.y+5.8,B.z+Math.cos(ang)*14);
      C.lookAt(B.x,B.y+1.8,B.z);
    }else{
      // Cena 5: Sobrevoo limpo da Nave Helios-IX caída (objetivo: consertar os 3 sistemas!)
      ship.position.set(0,shipAnim.baseY,0);shipAnim.bodyG.rotation.set(0,0,1.08);
      shipAnim.flameOuter.material.opacity=0;shipAnim.flameInner.material.opacity=0;
      shipAnim.sL.color.setHex(0xff6b4a);shipAnim.sL.intensity=.9;
      const ang=.4+lt*1.1;
      C.position.set(Math.sin(ang)*15,shipAnim.baseY+4.5+lt*3.5,Math.cos(ang)*15);
      C.lookAt(0,shipAnim.baseY+2.2,0);
    }
    return true;
  }

  // Viagem 3D Interplanetária (toMars / toKerberos)
  const toM=cine3d.mode==='toMars';
  if(t<2.5){
    if(cine3d.lastSc!==0){
      cine3d.lastSc=0;
      $('csBadge').textContent=toM?'DECOLAGEM · LUA KERBEROS':'DECOLAGEM · MARTE HABITÁVEL';
      $('csTitle').textContent=toM?'IGNIÇÃO MÁXIMA — RUMO A MARTE':'RETORNANDO PARA LUA KERBEROS';
      $('csText').textContent=toM?'Propulsores em potência total! Deixando a órbita de Kerberos...':'Decolando da plataforma rebelde de Marte Habitável...';
      snd(65,2.4,'sawtooth',.24,260);
    }
    const lift=Math.max(0,t-.55);
    if(toM){
      sky.visible=true;pl.visible=true;if(marsAnims.marsSky)marsAnims.marsSky.visible=false;S.fog.color.copy(FOG_BASE);
      shipAnim.bodyG.rotation.z+=(0-shipAnim.bodyG.rotation.z)*Math.min(1,3*dt);
      shipAnim.flameOuter.material.opacity=.88;shipAnim.flameInner.material.opacity=.95;
      ship.position.set(0,shipAnim.baseY+lift*lift*16,0);
      if(Math.random()<.85)firePlume((Math.random()-.5)*1.5,ship.position.y+.4,(Math.random()-.5)*1.5,(Math.random()-.5)*5,(Math.random()-.5)*5);
      const sk=.32;C.position.set(13+(Math.random()-.5)*sk,shipAnim.baseY+4.5,16+(Math.random()-.5)*sk);
      C.lookAt(0,ship.position.y+2.5,0);
    }else{
      sky.visible=false;pl.visible=false;if(marsAnims.marsSky){marsAnims.marsSky.visible=true;marsAnims.marsSky.position.set(MARS_HUB.x,0,MARS_HUB.z)}
      S.fog.color.copy(FOG_MARS);updMarsAnims(dt);
      const sy=3.2+lift*lift*16;marsAnims.shipMars.position.set(0,sy,28);
      marsAnims.smFlO.material.opacity=.88;marsAnims.smFlI.material.opacity=.95;
      if(Math.random()<.85)firePlume(MARS_HUB.x,sy-1.5,MARS_HUB.z+28,(Math.random()-.5)*4,(Math.random()-.5)*4);
      C.position.set(MARS_HUB.x+14,6,MARS_HUB.z+44);C.lookAt(MARS_HUB.x,sy+2,MARS_HUB.z+28);
    }
  }else{
    if(cine3d.lastSc!==1){
      cine3d.lastSc=1;
      $('csBadge').textContent=toM?'REENTRADA ATMOSFÉRICA · ATO II':'POUSO AUTOMÁTICO · ESTAÇÃO HELIOS-9';
      $('csTitle').textContent=toM?'POUSANDO EM MARTE HABITÁVEL':'CHEGADA EM KERBEROS';
      $('csText').textContent=toM?'Retropropulsores ligados! Aproximação final no Posto Rebelde marciano...':'Estabilizando pouso na plataforma da Lua Kerberos...';
      snd(240,2.2,'sine',.18,85);
    }
    const p=Math.min(1,(t-2.5)/2.6),ease=1-Math.pow(1-p,3);
    if(toM){
      sky.visible=false;pl.visible=false;if(marsAnims.marsSky){marsAnims.marsSky.visible=true;marsAnims.marsSky.position.set(MARS_HUB.x,0,MARS_HUB.z)}
      S.fog.color.copy(FOG_MARS);hemi.color.setHex(0xffb884);hemi.groundColor.setHex(0x6e2b14);sun.color.setHex(0xffd2a0);sun.intensity=1.25;
      updMarsAnims(dt);
      const sy=42*(1-ease)+3.2;marsAnims.shipMars.position.set(0,sy,28);
      marsAnims.smFlO.material.opacity=(1-p)*.85;marsAnims.smFlI.material.opacity=(1-p)*.95;
      if(p<.92&&Math.random()<.75)firePlume(MARS_HUB.x,sy-2,MARS_HUB.z+28,(Math.random()-.5)*3,(Math.random()-.5)*3);
      if(p>.75&&Math.random()<.6)burst(MARS_HUB.x+(Math.random()-.5)*4,.6,MARS_HUB.z+28+(Math.random()-.5)*4,0xe0783c,2,7);
      C.position.set(MARS_HUB.x+16-p*4,5.5+(1-p)*4,MARS_HUB.z+44-p*4);C.lookAt(MARS_HUB.x,sy+1.5,MARS_HUB.z+28);
    }else{
      sky.visible=true;pl.visible=true;if(marsAnims.marsSky)marsAnims.marsSky.visible=false;
      S.fog.color.copy(FOG_BASE);
      const sy=shipAnim.baseY+36*(1-ease);ship.position.set(0,sy,0);shipAnim.bodyG.rotation.z=p*1.08;
      shipAnim.flameOuter.material.opacity=(1-p)*.8;shipAnim.flameInner.material.opacity=(1-p)*.9;
      C.position.set(14,shipAnim.baseY+5,17);C.lookAt(0,sy+2,0);
    }
  }
  return true;
}
const DUNG={x:780,z:780,inDung:false,floor:0,cleared:false,chestOpen:false,traps:[],maxFloor:0};
{
  const dg=new THREE.Group();dg.position.set(DUNG.x,0,DUNG.z);
  const fl=new THREE.Mesh(new THREE.BoxGeometry(28,.5,28),new THREE.MeshStandardMaterial({color:0x131624,roughness:.8,metalness:.35}));fl.position.y=-.25;fl.receiveShadow=true;dg.add(fl);
  const cl=new THREE.Mesh(new THREE.BoxGeometry(28,.4,28),new THREE.MeshStandardMaterial({color:0x090b14,roughness:.9}));cl.position.y=6.2;dg.add(cl);
  const wm=new THREE.MeshStandardMaterial({color:0x221b38,emissive:0x140a24,emissiveIntensity:.4,metalness:.5,roughness:.5});
  for(const[w,d,px,pz]of[[28,.6,0,-13.7],[28,.6,0,13.7],[.6,28,-13.7,0],[.6,28,13.7,0]]){
    const wl=new THREE.Mesh(new THREE.BoxGeometry(w,6.4,d),wm);wl.position.set(px,3.2,pz);dg.add(wl);
  }
  for(const[tx,tz,ph]of[[-5.5,-5.5,0],[5.5,-5.5,1.6],[-5.5,5.5,3.2],[5.5,5.5,4.8]]){
    const tm2=new THREE.MeshBasicMaterial({color:0xff3b30,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false});
    const pad=new THREE.Mesh(new THREE.CircleGeometry(2.3,20),tm2);pad.rotation.x=-Math.PI/2;pad.position.set(tx,.06,tz);dg.add(pad);
    DUNG.traps.push({x:DUNG.x+tx,z:DUNG.z+tz,mat:tm2,ph,on:false});
  }
  const evP=new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.85,.2,16),new THREE.MeshStandardMaterial({color:0x1b3648,emissive:0x4fd1ff,emissiveIntensity:.6}));evP.position.set(0,.1,10.5);dg.add(evP);
  const evL=lbl('ELEVADOR [E] PRÓX. ANDAR / SAIR',0x4fd1ff);evL.position.set(0,2.5,10.5);dg.add(evL);DUNG.evL=evL;
  const cBox=new THREE.Mesh(new THREE.BoxGeometry(2.4,1.6,1.5),new THREE.MeshStandardMaterial({color:0x3c2c16,metalness:.75,roughness:.25}));cBox.position.set(0,.8,-10.2);dg.add(cBox);
  const cOrb=new THREE.Mesh(new THREE.OctahedronGeometry(.58,0),new THREE.MeshBasicMaterial({color:0xffd34a}));cOrb.position.set(0,2.05,-10.2);cOrb.visible=false;dg.add(cOrb);DUNG.cOrb=cOrb;
  const cLbl=lbl('COFRE LENDÁRIO [E]',0xffd34a);cLbl.position.set(0,3.1,-10.2);dg.add(cLbl);DUNG.cLbl=cLbl;
  const dL=new THREE.PointLight(0xb044ff,2.2,36);dL.position.set(0,4.8,0);dg.add(dL);DUNG.light=dL;
  dg.visible=false;window._hubGroups.dung=dg;S.add(dg);
}
function enterDungeonFloor(flNum){
  if(!DUNG.inDung&&curBunker<0)savedOutPos={x:pos.x,z:pos.z};
  curBunker=-1;DUNG.inDung=true;DUNG.floor=flNum;DUNG.cleared=false;DUNG.chestOpen=false;
  DUNG.cOrb.visible=false;DUNG.light.color.setHex(0xc644ff);
  pos.set(DUNG.x,0,DUNG.z+9.2);jh=0;jv=0;rid=false;inMech=false;
  enemies=enemies.filter(e=>{if(e.userData.inDung){S.remove(e);return false}return true});
  const cnt=4+flNum*2;
  for(let i=0;i<cnt;i++){
    const a=(i/cnt)*6.28,r=4+Math.random()*6.5;
    const e=spawnE(0,DUNG.x+Math.cos(a)*r,DUNG.z-2+Math.sin(a)*r);
    if(e){e.userData.inDung=1;e.userData.hp=Math.round(e.userData.hp*(1+flNum*.22));e.userData.maxHp=e.userData.hp}
  }
  if(flNum%3===0){
    const bossD=mkEnemy(false,'br');
    const bhp=Math.round((28+flNum*12)*threatMult());
    Object.assign(bossD.userData,{hp:bhp,maxHp:bhp,inDung:1});
    bossD.scale.setScalar(2.1);bossD.position.set(DUNG.x,0,DUNG.z-4);
    S.add(bossD);enemies.push(bossD);
  }
  snd(180,.4,'sawtooth',.14,90);
  showLog(`<b>MASMORRA SUBTERRÂNEA — ANDAR ${flNum}!</b> Elimine todas as Sombras e desvie das armadilhas para destrancar o Cofre Lendário!`);
}
function exitDungeon(){
  DUNG.inDung=false;
  enemies=enemies.filter(e=>{if(e.userData.inDung){S.remove(e);return false}return true});
  if(savedOutPos)pos.set(savedOutPos.x,0,savedOutPos.z);else pos.set(B.x,0,B.z+4);
  jh=0;jv=0;snd(480,.3,'sine',.12,920);
  showLog('<b>Elevador concluído!</b> Você retornou à superfície de Kerberos.');
}
function renderDungeonElev(){
  const nxt=DUNG.floor+1;
  $('sysui').innerHTML=sysHead('ELEVADOR DA MASMORRA',`ANDAR ATUAL: ${DUNG.floor} · RECORDE: ANDAR ${DUNG.maxFloor}`,'map','#ffd34a','')+
  `<div class="sbody"><div class="sgrid" style="max-width:560px">
    <div class="scard ${DUNG.cleared?'ok':''}">
      <div><b>Descer para o Andar ${nxt}</b><small>${DUNG.cleared?'Andar limpo! Desça para enfrentar ondas mais fortes e saques melhores.':'Elimine todas as Sombras deste andar primeiro para liberar a descida.'}</small></div>
      <button style="width:100%;padding:10px;background:#c66bff;color:#140320" ${DUNG.cleared?'':'disabled'} onclick="closeCraft();enterDungeonFloor(${nxt})">DESCER AO ANDAR ${nxt}</button>
    </div>
    <div class="scard ok">
      <div><b>Voltar à Superfície</b><small>Retorne com todo o saque conquistado até agora.</small></div>
      <button style="width:100%;padding:10px;background:#55ff99;color:#001810" onclick="closeCraft();exitDungeon()">SUBIR À SUPERFÍCIE</button>
    </div>
  </div></div>`;
}

// === v64.11: TORRE DE SATÉLITE CAÍDA (ESTRUTURA VERTICAL 4 ANDARES + MINI-CHEFE GUARDIÃO DE SINAL MK-IV) ===
const TOWER={hx:-72,hz:-168,vx:-760,vz:-760,inTower:false,floor:0,cleared:false,chestOpen:false,traps:[],maxFloor:0,boss:null,pillars:[],ceil:null,beacons:[]};
{
  TOWER.hy=H(TOWER.hx,TOWER.hz);
  // Exterior 3D gigante no mapa de Kerberos (torre inclinada com antenas, anéis e luzes de alerta)
  const ext=new THREE.Group();ext.position.set(TOWER.hx,TOWER.hy,TOWER.hz);
  const mSteel=new THREE.MeshStandardMaterial({color:0x324052,map:metalPBR.map,metalness:.72,roughness:.32});
  const mDark=new THREE.MeshStandardMaterial({color:0x1b2330,metalness:.65,roughness:.4});
  const mWarn=new THREE.MeshBasicMaterial({color:0xff4a40});
  const mCy=new THREE.MeshBasicMaterial({color:0x4fd1ff});
  const shaft=new THREE.Group();shaft.rotation.z=-.24;shaft.rotation.x=.14;
  const col=new THREE.Mesh(new THREE.CylinderGeometry(2.6,3.8,24,10),mSteel);col.position.y=11;col.castShadow=true;shaft.add(col);
  for(const ry of[4,10,16,21]){
    const rg=new THREE.Mesh(new THREE.TorusGeometry(3.4-ry*.04,.22,6,20),mDark);rg.rotation.x=Math.PI/2;rg.position.y=ry;shaft.add(rg);
  }
  for(let i=0;i<3;i++){
    const a=i*2.094;
    const dish=new THREE.Mesh(new THREE.ConeGeometry(1.8,.9,10,1,true),mSteel);
    dish.position.set(Math.cos(a)*3.5,19,Math.sin(a)*3.5);dish.rotation.z=1.1;dish.rotation.y=a;shaft.add(dish);
  }
  const topAnt=new THREE.Mesh(new THREE.CylinderGeometry(.12,.28,8,8),mDark);topAnt.position.y=26.5;shaft.add(topAnt);
  const topBcn=new THREE.Mesh(new THREE.SphereGeometry(.45,10,10),mWarn);topBcn.position.y=30.5;shaft.add(topBcn);TOWER.beacons.push(topBcn);
  ext.add(shaft);
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,75,8),new THREE.MeshBasicMaterial({color:0xff6b4a,transparent:true,opacity:.18,fog:false}));
  beam.position.set(4.5,38,-2.5);ext.add(beam);
  const gate=new THREE.Mesh(new THREE.BoxGeometry(3.2,3.4,1.2),mDark);gate.position.set(0,1.7,3.8);ext.add(gate);
  const gateGlow=new THREE.Mesh(new THREE.BoxGeometry(2.2,2.6,.2),mCy);gateGlow.position.set(0,1.6,4.45);ext.add(gateGlow);
  const tLbl=lbl('TORRE DE SATÉLITE CAÍDA [E] ENTRAR',0xff6b4a);tLbl.position.set(0,5.2,4.2);ext.add(tLbl);
  const tL=new THREE.PointLight(0xff5a40,2.0,28);tL.position.set(0,5.5,4.5);ext.add(tL);
  S.add(ext);colliders.push({x:TOWER.hx,z:TOWER.hz,r:3.6});

  // Interior da Torre (arena adaptável para os 4 andares — Andar 4 abre o teto!)
  const tg=new THREE.Group();tg.position.set(TOWER.vx,0,TOWER.vz);
  const fl=new THREE.Mesh(new THREE.BoxGeometry(28,.5,28),new THREE.MeshStandardMaterial({color:0x16202e,map:metalPBR.map,roughness:.65,metalness:.5}));fl.position.y=-.25;fl.receiveShadow=true;tg.add(fl);
  const cl=new THREE.Mesh(new THREE.BoxGeometry(28,.4,28),new THREE.MeshStandardMaterial({color:0x0b1018,roughness:.9}));cl.position.y=6.8;tg.add(cl);TOWER.ceil=cl;
  const wm=new THREE.MeshStandardMaterial({color:0x243244,metalness:.6,roughness:.42});
  for(const[w,d,px,pz]of[[28,.6,0,-13.7],[28,.6,0,13.7],[.6,28,-13.7,0],[.6,28,13.7,0]]){
    const wl=new THREE.Mesh(new THREE.BoxGeometry(w,6.8,d),wm);wl.position.set(px,3.4,pz);tg.add(wl);
  }
  for(const[px,pz]of[[-5.5,-4.5],[5.5,-4.5],[-5.5,4.5],[5.5,4.5]]){
    const pil=new THREE.Mesh(new THREE.BoxGeometry(1.6,5.2,1.6),mDark);pil.position.set(px,2.6,pz);tg.add(pil);TOWER.pillars.push(pil);
  }
  for(const[tx,tz,ph]of[[-6.2,0,0],[6.2,0,1.5],[0,-5.5,3.1],[0,4.5,4.6]]){
    const tm2=new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false});
    const pad=new THREE.Mesh(new THREE.CircleGeometry(2.5,20),tm2);pad.rotation.x=-Math.PI/2;pad.position.set(tx,.07,tz);tg.add(pad);
    TOWER.traps.push({x:TOWER.vx+tx,z:TOWER.vz+tz,mat:tm2,ph,on:false});
  }
  const evP=new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.85,.2,16),new THREE.MeshStandardMaterial({color:0x1b3648,emissive:0x4fd1ff,emissiveIntensity:.7}));evP.position.set(0,.1,10.5);tg.add(evP);
  const evL=lbl('ELEVADOR DA TORRE [E]',0x4fd1ff);evL.position.set(0,2.6,10.5);tg.add(evL);TOWER.evL=evL;
  const cBox=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.7,1.6),new THREE.MeshStandardMaterial({color:0x2b3c54,metalness:.8,roughness:.22}));cBox.position.set(0,.85,-10.2);tg.add(cBox);
  const cOrb=new THREE.Mesh(new THREE.OctahedronGeometry(.62,0),new THREE.MeshBasicMaterial({color:0xffd34a}));cOrb.position.set(0,2.2,-10.2);cOrb.visible=false;tg.add(cOrb);TOWER.cOrb=cOrb;
  const cLbl=lbl('BAÚ ORBITAL DO TOPO [E]',0xffd34a);cLbl.position.set(0,3.3,-10.2);cLbl.visible=false;tg.add(cLbl);TOWER.cLbl=cLbl;
  const tInL=new THREE.PointLight(0x4fd1ff,2.2,38);tInL.position.set(0,5.2,0);tg.add(tInL);TOWER.light=tInL;
  tg.visible=false;window._hubGroups.towerIn=tg;S.add(tg);
}
function mkSignalGuardian(){
  const g=new THREE.Group();
  const mArm=new THREE.MeshStandardMaterial({color:0x1b283b,metalness:.88,roughness:.18});
  const mOr=new THREE.MeshStandardMaterial({color:0xff6b4a,emissive:0xcc2200,emissiveIntensity:.85,metalness:.75});
  const mCy=new THREE.MeshBasicMaterial({color:0x4fd1ff});
  const body=new THREE.Mesh(new THREE.BoxGeometry(2.1,2.4,1.6),mArm);body.position.y=2.3;body.castShadow=true;g.add(body);
  const vis=new THREE.Mesh(new THREE.BoxGeometry(1.4,.35,.32),mCy);vis.position.set(0,2.8,.84);g.add(vis);
  const shR=new THREE.Mesh(new THREE.TorusGeometry(2.8,.16,8,28),mOr);shR.rotation.x=Math.PI/2;shR.position.y=2.3;g.add(shR);
  const ant=new THREE.Mesh(new THREE.CylinderGeometry(.1,.18,2.2,8),mArm);ant.position.set(0,4.4,0);g.add(ant);
  const antOrb=new THREE.Mesh(new THREE.SphereGeometry(.38,10,10),mCy);antOrb.position.set(0,5.6,0);g.add(antOrb);
  const lgt=new THREE.PointLight(0xff5a40,2.6,30);lgt.position.set(0,3.8,1);g.add(lgt);
  const hpV=Math.round(145*threatMult());
  g.userData={ty:'sigGuard',hp:hpV,maxHp:hpV,cd:0,scd:0,fl:0,ph:0,b:body,shR,aggro:1,inTower:1};
  return g;
}
function enterTowerFloor(flNum){
  clearTransientFX();
  if(!TOWER.inTower&&curBunker<0&&!DUNG.inDung)savedOutPos={x:pos.x,z:pos.z};
  curBunker=-1;DUNG.inDung=false;inCave=false;inPulseDim=false;rid=false;inMech=false;inHover=false;
  TOWER.inTower=true;TOWER.floor=flNum;TOWER.cleared=false;TOWER.chestOpen=false;TOWER.boss=null;
  TOWER.cOrb.visible=false;TOWER.cLbl.visible=false;
  TOWER.ceil.visible=(flNum<4); // Andar 4 (Topo) é a céu aberto!
  TOWER.pillars.forEach(p=>p.visible=(flNum===2||flNum===3));
  TOWER.light.color.setHex(flNum===4?0xffd34a:flNum===3?0x4fd1ff:0xff6b4a);
  pos.set(TOWER.vx,0,TOWER.vz+9.2);jh=0;jv=0;
  enemies=enemies.filter(e=>{if(e.userData.inTower){S.remove(e);return false}return true});
  if(flNum===1){
    for(let i=0;i<4;i++){const a=i*1.57,e=spawnE(0,TOWER.vx+Math.cos(a)*6.5,TOWER.vz-2+Math.sin(a)*5);if(e)e.userData.inTower=1}
    showLog('<b>TORRE DE SATÉLITE — ANDAR 1/4 (Saguão de Carga):</b> Elimine as Sombras para liberar o elevador!');
  }else if(flNum===2){
    for(let i=0;i<5;i++){const a=i*1.256,e=spawnE(i%2?1:0,TOWER.vx+Math.cos(a)*7.5,TOWER.vz-2+Math.sin(a)*6);if(e)e.userData.inTower=1}
    showLog('<b>TORRE DE SATÉLITE — ANDAR 2/4 (Sala de Servidores):</b> Use os pilares como cobertura!');
  }else if(flNum===3){
    for(let i=0;i<6;i++){const a=i*1.047,e=spawnE(i%2?1:0,TOWER.vx+Math.cos(a)*8,TOWER.vz-2+Math.sin(a)*6.5);if(e){e.userData.inTower=1;e.userData.hp=Math.round(e.userData.hp*1.2);e.userData.maxHp=e.userData.hp}}
    showLog('<b>TORRE DE SATÉLITE — ANDAR 3/4 (Núcleo de Energia):</b> Cuidado com as armadilhas elétricas no chão!');
  }else{
    const b=mkSignalGuardian();b.position.set(TOWER.vx,0,TOWER.vz-4.5);S.add(b);enemies.push(b);TOWER.boss=b;
    for(let i=0;i<2;i++){const e=spawnE(1,TOWER.vx+(i?-7:7),TOWER.vz-3);if(e)e.userData.inTower=1}
    snd(120,.6,'sawtooth',.2,55);
    showLog('<b style="color:#ffd34a">TOPO DA TORRE (4/4 — CÉU ABERTO)!</b> Derrote o Mini-Chefe <b>GUARDIÃO DE SINAL MK-IV</b> pelo Baú Orbital!');
  }
  snd(340,.3,'sine',.12,680);
}
function exitTower(){
  clearTransientFX();TOWER.inTower=false;TOWER.boss=null;
  enemies=enemies.filter(e=>{if(e.userData.inTower){S.remove(e);return false}return true});
  if(savedOutPos)pos.set(savedOutPos.x,0,savedOutPos.z);else pos.set(TOWER.hx,0,TOWER.hz+6.5);
  jh=0;jv=0;snd(480,.28,'sine',.12,920);
  showLog('<b>Descida concluída!</b> Você saiu da Torre de Satélite Caída.');
}
function renderTowerElev(){
  const nxt=TOWER.floor+1,hasNext=TOWER.floor<4;
  $('sysui').innerHTML=sysHead('ELEVADOR — TORRE DE SATÉLITE',`ANDAR ${TOWER.floor}/4 · RECORDE: ANDAR ${TOWER.maxFloor}/4`,'radio','#4fd1ff','')+
  `<div class="sbody"><div class="sgrid" style="max-width:560px">
    ${hasNext?`<div class="scard ${TOWER.cleared?'ok':''}">
      <div><b>Subir para o Andar ${nxt}/4</b><small>${TOWER.cleared?'Andar limpo! Suba para o próximo nível da Torre.':'Elimine todas as ameaças deste andar primeiro.'}</small></div>
      <button style="width:100%;padding:10px;background:#4fd1ff;color:#001018" ${TOWER.cleared?'':'disabled'} onclick="closeCraft();enterTowerFloor(${nxt})">SUBIR AO ANDAR ${nxt}</button>
    </div>`:`<div class="scard ok"><div><b>Topo da Torre (4/4)</b><small>${TOWER.cleared?'Guardião derrotado! Abra o Baú Orbital antes de sair.':'Derrote o Guardião de Sinal MK-IV para destrancar o Baú Orbital!'}</small></div></div>`}
    <div class="scard ok">
      <div><b>Sair para Kerberos</b><small>Voltar à superfície de Kerberos com todo o seu saque.</small></div>
      <button style="width:100%;padding:10px;background:#55ff99;color:#001810" onclick="closeCraft();exitTower()">SAIR DA TORRE</button>
    </div>
  </div></div>`;
}

function renderGarage(){
  const rh=`<span class="rchip">${IC.scrap}${totScrap()}<small>SUC</small></span><span class="rchip">${IC.cry}${totCrys()}<small>CRI</small></span><span class="rchip">${IC.steel}${steel}<small>AÇO</small></span><span class="rchip">${IC.ice}${iceShard}<small>GELO</small></span>`;
  const mods=[
    ['iceCan','Rover: Canhão de Gelo','Torreta do Rover dispara estilhaços criogênicos que congelam Sombras!',!!rvUp.iceCan,!!rover&&!rvUp.iceCan&&totScrap()>=12&&totCrys()>=2&&iceShard>=2,'12 Suc + 2 Cri + 2 Gelo'],
    ['rvArm','Rover: Blindagem Reativa','-40% dano recebido no Rover e 2x dano ao atropelar Sombras!',!!rvUp.armor,!!rover&&!rvUp.armor&&totScrap()>=10&&steel>=4,'10 Suc + 4 Aço'],
    ['mechOv','Mech TITÃ-9: Canhões Sobrecarga','+35% dano e cadência nos canhões gêmeos do Exoesqueleto!',!!mechUp.over,!!mech&&!mechUp.over&&totScrap()>=14&&totCrys()>=3&&steel>=4,'14 Suc + 3 Cri + 4 Aço']
  ];
  $('sysui').innerHTML=sysHead('GARAGEM / OFICINA DE VEÍCULOS','MANUTENÇÃO AUTOMÁTICA & MÓDULOS ESPECIAIS','rov','#ffd34a',rh)+
  `<div class="sbody">
    <div style="display:flex;gap:8px;width:min(96vw,820px);flex-wrap:wrap">
      <button style="flex:1;padding:10px;background:#4fd1ff;color:#001018" ${rover?'':'disabled'} onclick="parkVehicleGarage('rover')">Estacionar & Encher Rover</button>
      <button style="flex:1;padding:10px;background:#ffd34a;color:#140c00" ${mech?'':'disabled'} onclick="parkVehicleGarage('mech')">Estacionar & Revisar Mech</button>
      <button style="flex:1;padding:10px;background:#33ffd6;color:#001818" ${hover?'':'disabled'} onclick="parkVehicleGarage('hover')">Estacionar & Recarregar Hoverbike</button>
    </div>
    <div class="ssec"><span>Módulos Especiais de Oficina</span><span>Instalação permanente</span></div>
    <div class="sgrid">`+
    mods.map(([id,nm,ds,dn,ok,cs])=>`<div class="scard ${dn?'dn':ok?'ok':''}">
      <div><div class="sh"><b>${nm}</b><span class="btag ${dn?'dn':ok?'ok':'lk'}">${dn?'Instalado':cs}</span></div><small>${ds}</small></div>
      <button style="width:100%;padding:8px;font-size:12px" ${ok?'':'disabled'} onclick="buyGarageMod('${id}')">${dn?'Instalado':'Instalar Módulo'}</button>
    </div>`).join('')+`</div></div>`;
}
function parkVehicleGarage(kind){
  const gB=built.find(b=>b.t==='garage');if(!gB)return;
  if(kind==='rover'&&rover){
    rid=false;autoRover=false;
    const p=gymWorldPt(gB,-2.1,.2,.2);
    rover.position.set(p.x,H(p.x,p.z),p.z);rover.rotation.y=gB.r||0;
    fuel=maxFuel;snd(740,.2,'sine',.11,1220);burst(p.x,H(p.x,p.z)+1.2,p.z,0x55ff99,18,6);
    showLog('<b>Rover estacionado na Garagem!</b> Tanque 100% cheio e chassi revisado.');
  }else if(kind==='mech'&&mech){
    inMech=false;
    const p=gymWorldPt(gB,2.1,.2,.2);
    mech.position.set(p.x,H(p.x,p.z),p.z);mech.rotation.y=gB.r||0;
    en=100;hp=Math.min(100,hp+25);snd(740,.2,'sine',.11,1220);burst(p.x,H(p.x,p.z)+1.5,p.z,0xffd34a,18,6);
    showLog('<b>Mech TITÃ-9 estacionado na Garagem!</b> Servomotores recalibrados!');
  }else if(kind==='hover'&&hover){
    inHover=false;
    const p=gymWorldPt(gB,0,.2,.8);
    hover.position.set(p.x,H(p.x,p.z)+.65,p.z);hover.rotation.y=gB.r||0;
    en=100;snd(780,.2,'sine',.11,1320);burst(p.x,H(p.x,p.z)+1.2,p.z,0x00ffff,18,6);
    showLog('<b>Hoverbike estacionada na Garagem!</b> Propulsores gravitacionais recarregados!');
  }
  if(sysOpen)renderGarage();
}
function buyGarageMod(id){
  if(id==='iceCan'&&rover&&!rvUp.iceCan&&totScrap()>=12&&totCrys()>=2&&iceShard>=2){
    spendScrap(12);spendCrys(2);iceShard-=2;rvUp.iceCan=1;rvUp.tur=1;updRoverVis();
    snd(820,.25,'sine',.12,1450);showLog('<b>Canhão de Gelo instalado no Rover!</b> A torreta agora congela Sombras!');
  }else if(id==='rvArm'&&rover&&!rvUp.armor&&totScrap()>=10&&steel>=4){
    spendScrap(10);steel-=4;rvUp.armor=1;
    snd(780,.25,'sine',.12,1350);showLog('<b>Blindagem Reativa instalada no Rover!</b> -40% dano e 2x impacto ao atropelar!');
  }else if(id==='mechOv'&&mech&&!mechUp.over&&totScrap()>=14&&totCrys()>=3&&steel>=4){
    spendScrap(14);spendCrys(3);steel-=4;mechUp.over=1;
    snd(860,.28,'sine',.13,1520);showLog('<b>Canhões de Sobrecarga instalados no Mech TITÃ-9!</b> +35% dano e cadência!');
  }
  if(sysOpen)renderGarage();
}


// Função auxiliar para montar astronautas (Vega + NPCs Dra. Anselmo e Téc. Okafor)
function makeAstronaut(suitHex,stripeHex){
  const g=new THREE.Group(),swap=[];
  const matW=new THREE.MeshStandardMaterial({color:suitHex,map:suitTex,bumpMap:suitTex,bumpScale:.025,roughness:.36,metalness:.24});
  const matD=new THREE.MeshStandardMaterial({color:0x242c38,roughness:.52,metalness:.58});
  const matG=new THREE.MeshStandardMaterial({color:0x738498,map:metalPBR.map,roughness:.34,metalness:.68});
  const matS=new THREE.MeshStandardMaterial({color:stripeHex,roughness:.35,metalness:.32});
  const matCy=new THREE.MeshBasicMaterial({color:0x4fd1ff});
  const addM=(geo,m,x,y,z,p,sw)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;(p||g).add(o);if(sw)swap.push(o);return o};
  const piv=(x,y)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);return p};
  // Tronco blindado + peitoral sci-fi + painel luminoso + cinto
  addM(new THREE.BoxGeometry(.64,.72,.4),matW,0,1.06,0);
  addM(new THREE.BoxGeometry(.54,.36,.12),matG,0,1.16,.2,0,1);
  addM(new THREE.BoxGeometry(.26,.14,.04),matD,0,1.18,.26,0,1);
  addM(new THREE.BoxGeometry(.14,.05,.04),matCy,-.03,1.2,.28,0,1);
  addM(new THREE.BoxGeometry(.05,.05,.04),new THREE.MeshBasicMaterial({color:0x55ff99}),.08,1.2,.28,0,1);
  addM(new THREE.BoxGeometry(.68,.12,.46),matS,0,.74,0,0,1);
  addM(new THREE.BoxGeometry(.16,.14,.1),matD,0,.74,.22,0,1);
  // Mochila PLSS (2 cilindros de O₂ + antena de rádio + propulsores de jetpack)
  addM(new THREE.BoxGeometry(.48,.66,.24),matG,0,1.08,-.3,0,1);
  addM(new THREE.BoxGeometry(.52,.1,.26),matS,0,1.24,-.3,0,1);
  for(const sx of[-.22,.22]){
    addM(new THREE.CylinderGeometry(.085,.085,.56,10),matW,sx,1.06,-.36,0,1);
    addM(new THREE.CylinderGeometry(.065,.09,.14,8),matD,sx,.74,-.34,0,1);
  }
  addM(new THREE.CylinderGeometry(.014,.02,.46,6),matG,.22,1.62,-.36,0,1);
  addM(new THREE.SphereGeometry(.038,8,8),new THREE.MeshBasicMaterial({color:0x55ff99}),.22,1.86,-.36,0,1);
  // Anel do pescoço + Capacete arredondado + Viseira dourada reflexiva + Lanterna lateral
  addM(new THREE.CylinderGeometry(.24,.28,.12,14),matD,0,1.44,0,0,1);
  addM(new THREE.SphereGeometry(.34,18,16),matW,0,1.72,0,0,1);
  const vis=addM(new THREE.SphereGeometry(.28,18,16),new THREE.MeshStandardMaterial({color:0xdca432,emissive:0x382000,emissiveIntensity:.25,metalness:.96,roughness:.06}),0,1.72,.14,0,1);vis.scale.set(1.02,.88,.72);
  addM(new THREE.BoxGeometry(.08,.08,.16),matD,.32,1.78,.06,0,1);
  addM(new THREE.SphereGeometry(.035,8,8),new THREE.MeshBasicMaterial({color:0xd6f4ff}),.32,1.78,.15,0,1);
  // Pernas articuladas com joelheiras e botas espaciais
  const legL=piv(-.17,.7),legR=piv(.17,.7),armL=piv(-.46,1.36),armR=piv(.46,1.36);
  for(const lg of[legL,legR]){
    addM(new THREE.CylinderGeometry(.11,.1,.58,10),matW,0,-.3,0,lg);
    addM(new THREE.BoxGeometry(.19,.13,.22),matD,0,-.34,.05,lg,1);
    addM(new THREE.BoxGeometry(.22,.16,.34),matD,0,-.62,.05,lg,1);
    addM(new THREE.BoxGeometry(.24,.06,.36),matS,0,-.68,.05,lg,1);
  }
  // Detalhes EVA industriais: alças do peitoral, viseira solar, mangueira O2 e relógio tático no punho
  for(const sx of[-.22,.22]){
    addM(new THREE.BoxGeometry(.09,.62,.44),matD,sx,1.08,0,0,1);
    addM(new THREE.BoxGeometry(.05,.24,.06),matS,sx,1.22,.22,0,1);
    addM(new THREE.BoxGeometry(.07,.07,.16),matD,sx*1.45,1.76,.08,0,1);
    addM(new THREE.SphereGeometry(.032,8,8),new THREE.MeshBasicMaterial({color:0xfff1cc}),sx*1.45,1.76,.17,0,1);
  }
  // Aba anti-reflexo no topo do capacete + colar de vedação metálico
  const brow=addM(new THREE.BoxGeometry(.44,.06,.24),matD,0,1.93,.18,0,1);brow.rotation.x=.22;
  addM(new THREE.TorusGeometry(.27,.032,6,18),matG,0,1.46,0,0,1).rotation.x=Math.PI/2;
  // Mangueira lateral de O2 ligando a mochila PLSS ao peitoral
  const hose=addM(new THREE.TorusGeometry(.22,.026,6,14,Math.PI),matD,-.34,1.12,-.08,0,1);hose.rotation.y=Math.PI/2;
  // Braços com ombreiras blindadas, punho tático c/ tela verde no braço esquerdo e luvas articuladas
  for(const ar of[armL,armR]){
    addM(new THREE.SphereGeometry(.145,10,10),matS,0,.02,0,ar,1);
    addM(new THREE.BoxGeometry(.2,.09,.22),matG,0,.08,0,ar,1);
    addM(new THREE.CylinderGeometry(.088,.078,.48,10),matW,0,-.26,0,ar);
    addM(new THREE.BoxGeometry(.155,.11,.155),matD,0,-.28,0,ar,1);
    addM(new THREE.CylinderGeometry(.082,.082,.06,8),matG,0,-.45,0,ar,1);
    addM(new THREE.SphereGeometry(.092,8,8),matD,0,-.54,0,ar);
  }
  // Display de pulso EVA no braço esquerdo
  addM(new THREE.BoxGeometry(.11,.13,.04),matD,0,-.42,.085,armL,1);
  addM(new THREE.BoxGeometry(.075,.085,.045),new THREE.MeshBasicMaterial({color:0x4cd97b}),0,-.42,.09,armL,1);
  return {g,matW,legL,legR,armL,armR,swap};
}
const plAstro=makeAstronaut(0xf2f2f2,0xe8761f);
const A=plAstro.g,W=plAstro.matW,legL=plAstro.legL,legR=plAstro.legR,armL=plAstro.armL,armR=plAstro.armR;
let physStr=0,physStam=0,physAgi=0,bodyFat=0,fatigue=0,physArms=0,physLegs=0,physCore=0,fitMode=false;
let physXp={str:0,stam:0,agi:0};
let gymWeights={w20:1,w60:0,w120:0,w250:0},gymSelW='w20';
let gymBonus={jump:0,climb:0,enReg:0};
// Camadas 3D de Evolução Física da Eng. Vega (Nv 4-6: Blindagem | Nv 7-10: Exoesqueleto Leve + Aura)
const vegaArmorParts=[],vegaExoParts=[];
{
  const mArm=new THREE.MeshStandardMaterial({color:0x2b3c52,metalness:.78,roughness:.24});
  const mGlow=new THREE.MeshStandardMaterial({color:0x4fd1ff,emissive:0x22aaff,emissiveIntensity:.85,metalness:.5,roughness:.2});
  const mExo=new THREE.MeshStandardMaterial({color:0xffd34a,emissive:0xff8800,emissiveIntensity:.6,metalness:.82,roughness:.2});
  const addP=(arr,geo,mat,x,y,z,par,rx,ry,rz)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;o.visible=false;(par||A).add(o);arr.push(o);return o};
  // Nv 4-6: Peitoral reforçado + Ombreiras blindadas
  addP(vegaArmorParts,new THREE.BoxGeometry(.72,.44,.22),mArm,0,1.16,.18,A);
  addP(vegaArmorParts,new THREE.BoxGeometry(.52,.07,.24),mGlow,0,1.28,.19,A);
  for(const ar of[armL,armR]){
    addP(vegaArmorParts,new THREE.BoxGeometry(.24,.22,.28),mArm,0,.06,0,ar);
    addP(vegaArmorParts,new THREE.BoxGeometry(.26,.06,.3),mGlow,0,.15,0,ar);
  }
  // Nv 7-10: Exoesqueleto leve nos braços e pernas + anéis energéticos
  for(const ar of[armL,armR]){
    addP(vegaExoParts,new THREE.CylinderGeometry(.032,.032,.52,6),mExo,.12,-.28,0,ar);
    addP(vegaExoParts,new THREE.TorusGeometry(.11,.022,6,14),mGlow,0,-.45,0,ar,Math.PI/2);
  }
  for(const lg of[legL,legR]){
    addP(vegaExoParts,new THREE.CylinderGeometry(.036,.036,.62,6),mExo,.14,-.32,0,lg);
    addP(vegaExoParts,new THREE.TorusGeometry(.13,.024,6,14),mGlow,0,-.48,0,lg,Math.PI/2);
  }
  addP(vegaExoParts,new THREE.TorusGeometry(.52,.028,6,20),mExo,0,1.12,-.34,A);
}
function physNeedXp(lv){return 100+lv*45}
function getPhysLv(){return Math.min(10,1+Math.floor((physStr+physStam+physAgi)/3))}
function gainPhysXp(stat,amt){
  let cur=stat==='str'?physStr:stat==='stam'?physStam:physAgi;
  if(cur>=10)return 0;
  physXp[stat]=(physXp[stat]||0)+amt;
  let ups=0;
  while(cur<10&&physXp[stat]>=physNeedXp(cur)){
    physXp[stat]-=physNeedXp(cur);
    cur++;ups++;
    if(stat==='stam')maxO2+=8;
  }
  if(stat==='str')physStr=cur;else if(stat==='stam')physStam=cur;else physAgi=cur;
  return ups;
}
// Partes 3D modulares do corpo da Eng. Vega (Pança, Tanquinho 6-pack, Bíceps e Coxas!)
const vegaBelly=new THREE.Mesh(new THREE.SphereGeometry(.34,14,12),W);
vegaBelly.position.set(0,.92,.14);vegaBelly.visible=false;A.add(vegaBelly);
const vegaAbs=new THREE.Group();vegaAbs.position.set(0,.96,.215);vegaAbs.visible=false;
{const mAb=new THREE.MeshStandardMaterial({color:0xdce6f2,roughness:.35,metalness:.25});
 for(let r=0;r<3;r++)for(const sx of[-.085,.085]){
   const pad=new THREE.Mesh(new THREE.BoxGeometry(.13,.095,.05),mAb);
   pad.position.set(sx,.12-r*.115,0);vegaAbs.add(pad);
 }}
A.add(vegaAbs);
const vegaBiceps=[],vegaQuads=[];
for(const ar of[armL,armR]){
  const bi=new THREE.Mesh(new THREE.SphereGeometry(.11,10,10),W);bi.scale.set(1,1.35,1);bi.position.set(0,-.18,.04);bi.visible=false;ar.add(bi);vegaBiceps.push(bi);
}
for(const lg of[legL,legR]){
  const qd=new THREE.Mesh(new THREE.SphereGeometry(.14,10,10),W);qd.scale.set(1,1.55,1.05);qd.position.set(0,-.24,.03);qd.visible=false;lg.add(qd);vegaQuads.push(qd);
}
function applyVegaPhysique(){
  const lv=getPhysLv(),fat=Math.min(1,bodyFat/100);
  const armF=Math.min(1,physArms/10),legF=Math.min(1,physLegs/10),coreF=Math.min(1,physCore/10);
  const fitBoost=fitMode?1.18:1;
  const sx=1+armF*.18+fat*.22,sz=1+coreF*.08+fat*.18;
  A.scale.set(sx,1+(legF+armF)*.03-fat*.02,sz);
  const armSc=1+armF*.42*fitBoost+fat*.08;
  armL.scale.set(armSc,1,armSc);armR.scale.set(armSc,1,armSc);
  const legSc=1+legF*.42*fitBoost+fat*.1;
  legL.scale.set(legSc,1,legSc);legR.scale.set(legSc,1,legSc);
  vegaBiceps.forEach(b=>{b.visible=physArms>=1;b.scale.set(.85+armF*.65,1.2+armF*.4,.85+armF*.65)});
  vegaQuads.forEach(q=>{q.visible=physLegs>=1;q.scale.set(.85+legF*.65,1.35+legF*.4,.9+legF*.6)});
  vegaBelly.visible=bodyFat>=18;
  if(vegaBelly.visible){const bf=(bodyFat-15)/85;vegaBelly.scale.set(.75+bf*.85,.68+bf*.65,.55+bf*1.05)}
  vegaAbs.visible=physCore>=2&&bodyFat<30;
  if(vegaAbs.visible)vegaAbs.scale.setScalar(.85+coreF*.35);
  const _isCustomSkin=SV&&['apollo','nova','magma','cryo','pulse'].includes(SV.eq);
  vegaArmorParts.forEach(p=>p.visible=!_isCustomSkin&&!fitMode&&lv>=4);
  vegaExoParts.forEach(p=>p.visible=!_isCustomSkin&&!fitMode&&lv>=7);
  if(typeof applyVegaAcc==='function')applyVegaAcc();
}
// === ACESSÓRIOS 3D DO VESTIÁRIO (VISEIRA NEON, CAPA ESPACIAL, MOCHILA TURBINADA) (v40) ===
let accState={visor:0,cape:0,turbo:0},mirrorMode=false,mirrorAng=0,hover=null,inHover=false;
const accMeshes={};
{
  const mNeon=new THREE.MeshBasicMaterial({color:0x00ffff});
  const visRim=new THREE.Mesh(new THREE.TorusGeometry(.24,.028,6,18),mNeon);
  visRim.position.set(0,1.72,.26);visRim.scale.set(1.1,.72,1);visRim.visible=false;A.add(visRim);accMeshes.visor=visRim;

  const cape=new THREE.Mesh(new THREE.BoxGeometry(.72,1.08,.05),new THREE.MeshStandardMaterial({color:0x4fd1ff,emissive:0x104066,emissiveIntensity:.45,roughness:.4}));
  cape.position.set(0,.88,-.42);cape.rotation.x=.16;cape.visible=false;A.add(cape);accMeshes.cape=cape;

  const turboG=new THREE.Group();turboG.visible=false;
  const mTb=new THREE.MeshStandardMaterial({color:0xff9a2e,emissive:0x662200,emissiveIntensity:.45,metalness:.7,roughness:.25});
  for(const sx of[-.34,.34]){
    const pod=new THREE.Mesh(new THREE.CylinderGeometry(.11,.14,.74,10),mTb);pod.position.set(sx,1.12,-.38);turboG.add(pod);
    const glw=new THREE.Mesh(new THREE.ConeGeometry(.11,.36,8),new THREE.MeshBasicMaterial({color:0x4fd1ff}));glw.rotation.x=Math.PI;glw.position.set(sx,.62,-.38);turboG.add(glw);
  }
  A.add(turboG);accMeshes.turbo=turboG;
}
// === MODELAGEM 3D EXCLUSIVA: TRAJE PIONEIRO APOLLO (NASA A7L / EMU) (v63) ===
const apolloParts=[];
{
  const mW=new THREE.MeshStandardMaterial({color:0xf2f5f9,map:suitTex,roughness:.5,metalness:.06,side:THREE.DoubleSide});
  const mRib=new THREE.MeshStandardMaterial({color:0xc9d2dc,roughness:.68,metalness:.08});
  const mRed=new THREE.MeshStandardMaterial({color:0xc92a2a,roughness:.38,metalness:.14});
  const mBlue=new THREE.MeshStandardMaterial({color:0x1b4f9c,roughness:.38,metalness:.2});
  const mDark=new THREE.MeshStandardMaterial({color:0x232b36,roughness:.5,metalness:.55});
  const mGold=new THREE.MeshStandardMaterial({color:0xffc233,emissive:0x553000,emissiveIntensity:.22,metalness:.96,roughness:.05,side:THREE.DoubleSide});
  const mBub=new THREE.MeshStandardMaterial({color:0x88ccff,transparent:true,opacity:.28,roughness:.08,metalness:.2});
  const addAp=(geo,mat,x,y,z,par,rx,ry,rz)=>{
    const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);
    if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;
    o.castShadow=true;o.visible=false;(par||A).add(o);apolloParts.push(o);return o;
  };
  // Capacete LEVA com abertura frontal exata em +Z (phi = PI/2) + Viseira Solar Dourada em +Z
  addAp(new THREE.SphereGeometry(.35,24,18,Math.PI*.84,Math.PI*1.32,0,Math.PI),mW,0,1.72,0,A);
  addAp(new THREE.SphereGeometry(.32,18,14),mBub,0,1.72,0,A);
  addAp(new THREE.SphereGeometry(.365,24,16,Math.PI*.14,Math.PI*.72,Math.PI*.20,Math.PI*.56),mGold,0,1.72,.01,A);
  addAp(new THREE.BoxGeometry(.09,.06,.44),mRed,0,2.06,-.02,A);
  addAp(new THREE.BoxGeometry(.46,.05,.18),mDark,0,1.98,.22,A,.2);
  addAp(new THREE.TorusGeometry(.29,.042,8,22),mRed,0,1.45,0,A,Math.PI/2);
  // Módulo peitoral DCM da NASA (mostrador, botões e conectores azul/vermelho)
  addAp(new THREE.BoxGeometry(.44,.32,.16),mW,0,1.16,.24,A);
  addAp(new THREE.BoxGeometry(.36,.11,.04),mDark,0,1.22,.32,A);
  addAp(new THREE.BoxGeometry(.065,.055,.04),mRed,-.10,1.08,.32,A);
  addAp(new THREE.BoxGeometry(.065,.055,.04),mBlue,0,1.08,.32,A);
  addAp(new THREE.BoxGeometry(.065,.055,.04),new THREE.MeshBasicMaterial({color:0x4cd97b}),.10,1.08,.32,A);
  addAp(new THREE.CylinderGeometry(.042,.042,.09,10),mBlue,-.18,.93,.22,A,Math.PI/2);
  addAp(new THREE.CylinderGeometry(.042,.042,.09,10),mRed,.18,.93,.22,A,Math.PI/2);
  // Cinto branco Apollo com fivela cinza-chumbo
  addAp(new THREE.BoxGeometry(.67,.11,.44),mRib,0,.74,0,A);
  addAp(new THREE.BoxGeometry(.16,.13,.1),mDark,0,.74,.22,A);
  // Mochila PLSS branca + OPS superior + antenas
  addAp(new THREE.BoxGeometry(.56,.72,.30),mW,0,1.10,-.35,A);
  addAp(new THREE.BoxGeometry(.58,.08,.32),mRed,0,1.36,-.35,A);
  addAp(new THREE.BoxGeometry(.50,.22,.26),mW,0,1.58,-.35,A);
  addAp(new THREE.CylinderGeometry(.014,.02,.52,6),mDark,-.20,1.90,-.40,A);
  addAp(new THREE.CylinderGeometry(.014,.02,.40,6),mDark,.20,1.84,-.40,A);
  // Ombros brancos + faixas vermelhas/azuis + juntas sanfonadas + anéis de pulso (azul esq / vermelho dir)
  for(const [ar,ringMat] of [[armL,mBlue],[armR,mRed]]){
    addAp(new THREE.SphereGeometry(.14,12,10),mW,0,.02,0,ar);
    addAp(new THREE.CylinderGeometry(.112,.112,.065,12),mRed,0,-.09,0,ar);
    addAp(new THREE.CylinderGeometry(.104,.104,.045,12),mBlue,0,-.15,0,ar);
    for(const ry of[-.24,-.29,-.34])addAp(new THREE.TorusGeometry(.094,.02,6,14),mRib,0,ry,0,ar,Math.PI/2);
    addAp(new THREE.TorusGeometry(.090,.024,6,14),ringMat,0,-.44,0,ar,Math.PI/2);
  }
  // Juntas sanfonadas nos joelhos e botas lunares robustas
  for(const lg of[legL,legR]){
    for(const ry of[-.28,-.34,-.40])addAp(new THREE.TorusGeometry(.125,.022,6,14),mRib,0,ry,0,lg,Math.PI/2);
    addAp(new THREE.BoxGeometry(.25,.16,.38),mRib,0,-.62,.05,lg);
    addAp(new THREE.BoxGeometry(.26,.06,.40),mDark,0,-.70,.05,lg);
  }
}
// === MODELAGEM 3D EXCLUSIVA: COMANDANTE ESTELAR (PASSE ELITE NV 20) (v64) ===
const novaParts=[],novaAnim={ring:null,core:null,cape:null};
{
  const mNavy=new THREE.MeshStandardMaterial({color:0x15223a,map:metalPBR.map,roughness:.32,metalness:.72,side:THREE.DoubleSide});
  const mSlate=new THREE.MeshStandardMaterial({color:0x223352,roughness:.36,metalness:.68});
  const mGold=new THREE.MeshStandardMaterial({color:0xf5b942,emissive:0x663a00,emissiveIntensity:.28,metalness:.92,roughness:.14});
  const mCyan=new THREE.MeshStandardMaterial({color:0x4fd1ff,emissive:0x22b8ff,emissiveIntensity:.95,metalness:.3,roughness:.12,side:THREE.DoubleSide});
  const mPurp=new THREE.MeshBasicMaterial({color:0xc66bff});
  const mCape=new THREE.MeshStandardMaterial({color:0x121e36,emissive:0x0a1a38,emissiveIntensity:.35,roughness:.48,metalness:.25,side:THREE.DoubleSide});
  const addNv=(geo,mat,x,y,z,par,rx,ry,rz)=>{
    const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);
    if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;
    o.castShadow=true;o.visible=false;(par||A).add(o);novaParts.push(o);return o;
  };
  // Capacete de Comandante Estelar (abertura frontal +Z + viseira holográfica ciano + crista dourada + aletas laterais)
  addNv(new THREE.SphereGeometry(.345,24,18,Math.PI*.84,Math.PI*1.32,0,Math.PI),mNavy,0,1.72,0,A);
  addNv(new THREE.SphereGeometry(.355,24,16,Math.PI*.14,Math.PI*.72,Math.PI*.20,Math.PI*.56),mCyan,0,1.72,.01,A);
  addNv(new THREE.BoxGeometry(.07,.14,.46),mGold,0,2.08,-.04,A,-.12);
  addNv(new THREE.BoxGeometry(.44,.045,.16),mGold,0,1.98,.22,A,.2);
  for(const sx of[-.34,.34]){
    addNv(new THREE.BoxGeometry(.05,.18,.24),mGold,sx,1.76,-.06,A,.25);
    addNv(new THREE.BoxGeometry(.03,.12,.14),mCyan,sx*1.04,1.76,-.02,A,.25);
  }
  addNv(new THREE.TorusGeometry(.28,.042,8,22),mGold,0,1.45,0,A,Math.PI/2);
  // Peitoral Blindado de Comandante + Núcleo Estelar Ciano/Violeta + Cinto Dourado
  addNv(new THREE.BoxGeometry(.66,.46,.22),mSlate,0,1.15,.16,A);
  addNv(new THREE.BoxGeometry(.54,.10,.25),mGold,0,1.34,.17,A);
  novaAnim.core=addNv(new THREE.OctahedronGeometry(.11,0),mCyan,0,1.16,.28,A);
  addNv(new THREE.TorusGeometry(.14,.022,6,18),mGold,0,1.16,.27,A);
  addNv(new THREE.BoxGeometry(.68,.12,.45),mGold,0,.74,0,A);
  addNv(new THREE.BoxGeometry(.16,.14,.10),mCyan,0,.74,.22,A);
  // Jetpack Estelar Alado + Anel Orbital Holográfico Giratório + Capa de Comandante
  addNv(new THREE.BoxGeometry(.50,.66,.26),mNavy,0,1.10,-.32,A);
  for(const sx of[-.30,.30]){
    addNv(new THREE.BoxGeometry(.26,.14,.08),mGold,sx*1.35,1.32,-.36,A,0,0,sx>0?-.32:.32);
    addNv(new THREE.CylinderGeometry(.08,.11,.56,10),mSlate,sx,1.04,-.38,A);
    addNv(new THREE.ConeGeometry(.09,.28,8),mCyan,sx,.64,-.38,A,Math.PI);
  }
  novaAnim.ring=addNv(new THREE.TorusGeometry(.42,.024,6,24),mPurp,0,1.22,-.48,A);
  const capeGrp=new THREE.Group();capeGrp.position.set(0,1.36,-.34);capeGrp.visible=false;A.add(capeGrp);novaParts.push(capeGrp);
  const cMain=new THREE.Mesh(new THREE.BoxGeometry(.72,1.12,.04),mCape);cMain.position.set(0,-.56,-.06);cMain.rotation.x=.16;capeGrp.add(cMain);
  const cTrim=new THREE.Mesh(new THREE.BoxGeometry(.74,.08,.05),mGold);cTrim.position.set(0,-1.08,-.14);cTrim.rotation.x=.16;capeGrp.add(cTrim);
  novaAnim.cape=capeGrp;
  // Ombreiras Blindadas Aladas + Braceletes Energéticos nos Braços
  for(const [ar,sgn] of [[armL,-1],[armR,1]]){
    addNv(new THREE.BoxGeometry(.26,.20,.30),mNavy,sgn*.03,.05,0,ar,0,0,-sgn*.22);
    addNv(new THREE.BoxGeometry(.28,.06,.32),mGold,sgn*.04,.14,0,ar,0,0,-sgn*.22);
    addNv(new THREE.BoxGeometry(.18,.04,.24),mCyan,sgn*.05,.04,0,ar,0,0,-sgn*.22);
    addNv(new THREE.CylinderGeometry(.098,.092,.18,10),mSlate,0,-.36,0,ar);
    addNv(new THREE.TorusGeometry(.098,.022,6,14),mGold,0,-.44,0,ar,Math.PI/2);
    addNv(new THREE.TorusGeometry(.095,.018,6,14),mCyan,0,-.28,0,ar,Math.PI/2);
  }
  // Caneleiras Blindadas, Joelheiras Douradas e Botas Estelares
  for(const lg of[legL,legR]){
    addNv(new THREE.BoxGeometry(.20,.15,.24),mGold,0,-.34,.05,lg);
    addNv(new THREE.BoxGeometry(.23,.18,.36),mNavy,0,-.62,.05,lg);
    addNv(new THREE.BoxGeometry(.25,.05,.38),mCyan,0,-.69,.05,lg);
  }
}
// === MODELAGEM 3D EXCLUSIVA: 3 TRAJES DE COLEÇÃO (MAGMA, CRYO, PULSE) (v64.19) ===
const colSuitSets={magma:[],cryo:[],pulse:[]};
const colSuitAnim={magmaRing:null,cryoCrystals:[],pulseHalo:null,pulseCore:null};
{
  const addCS=(arr,geo,mat,x,y,z,par,rx,ry,rz)=>{
    const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);
    if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;
    o.castShadow=true;o.visible=false;(par||A).add(o);arr.push(o);return o;
  };
  // 1. Guardião de Magma (Forja Vulcânica)
  const mBas=new THREE.MeshStandardMaterial({color:0x1b1516,map:metalPBR.map,roughness:.55,metalness:.62,side:THREE.DoubleSide});
  const mLava=new THREE.MeshStandardMaterial({color:0xff6611,emissive:0xff4400,emissiveIntensity:1.15,roughness:.2,metalness:.3,side:THREE.DoubleSide});
  const mEmb=new THREE.MeshBasicMaterial({color:0xffbb33});
  addCS(colSuitSets.magma,new THREE.SphereGeometry(.35,20,16,Math.PI*.84,Math.PI*1.32,0,Math.PI),mBas,0,1.72,0,A);
  addCS(colSuitSets.magma,new THREE.SphereGeometry(.36,20,14,Math.PI*.14,Math.PI*.72,Math.PI*.20,Math.PI*.56),mLava,0,1.72,.01,A);
  for(const sx of[-.22,.22])addCS(colSuitSets.magma,new THREE.ConeGeometry(.075,.28,5),mLava,sx,2.04,.02,A,-.18,0,sx>0?-.32:.32);
  addCS(colSuitSets.magma,new THREE.TorusGeometry(.28,.045,8,20),mLava,0,1.45,0,A,Math.PI/2);
  addCS(colSuitSets.magma,new THREE.BoxGeometry(.68,.48,.24),mBas,0,1.15,.16,A);
  addCS(colSuitSets.magma,new THREE.OctahedronGeometry(.14,0),mEmb,0,1.16,.29,A);
  addCS(colSuitSets.magma,new THREE.BoxGeometry(.56,.06,.26),mLava,0,1.32,.17,A);
  addCS(colSuitSets.magma,new THREE.BoxGeometry(.50,.06,.26),mLava,0,.98,.17,A);
  addCS(colSuitSets.magma,new THREE.BoxGeometry(.70,.12,.46),mLava,0,.74,0,A);
  addCS(colSuitSets.magma,new THREE.BoxGeometry(.54,.72,.28),mBas,0,1.10,-.33,A);
  for(const ry of[1.26,1.08,.90])addCS(colSuitSets.magma,new THREE.BoxGeometry(.36,.07,.32),mLava,0,ry,-.35,A);
  colSuitAnim.magmaRing=addCS(colSuitSets.magma,new THREE.TorusGeometry(.44,.025,6,22),mEmb,0,1.12,-.50,A);
  for(const [ar,sgn] of [[armL,-1],[armR,1]]){
    addCS(colSuitSets.magma,new THREE.BoxGeometry(.26,.22,.30),mBas,sgn*.03,.05,0,ar,0,0,-sgn*.2);
    addCS(colSuitSets.magma,new THREE.ConeGeometry(.09,.26,5),mLava,sgn*.12,.18,0,ar,0,0,-sgn*.55);
    addCS(colSuitSets.magma,new THREE.TorusGeometry(.096,.024,6,14),mLava,0,-.42,0,ar,Math.PI/2);
  }
  for(const lg of[legL,legR]){
    addCS(colSuitSets.magma,new THREE.BoxGeometry(.21,.16,.24),mLava,0,-.34,.05,lg);
    addCS(colSuitSets.magma,new THREE.BoxGeometry(.24,.18,.38),mBas,0,-.62,.05,lg);
    addCS(colSuitSets.magma,new THREE.BoxGeometry(.26,.06,.40),mEmb,0,-.70,.05,lg);
  }
  // 2. Explorador Polar MK-II (Protocolo Criogênico)
  const mIceW=new THREE.MeshStandardMaterial({color:0xeaf6ff,map:suitTex,roughness:.32,metalness:.25,side:THREE.DoubleSide});
  const mIceB=new THREE.MeshStandardMaterial({color:0x1b6ea8,roughness:.28,metalness:.68});
  const mIceG=new THREE.MeshStandardMaterial({color:0x7fe8ff,emissive:0x22ccff,emissiveIntensity:1.0,roughness:.12,metalness:.4,side:THREE.DoubleSide});
  addCS(colSuitSets.cryo,new THREE.SphereGeometry(.35,22,16,Math.PI*.84,Math.PI*1.32,0,Math.PI),mIceW,0,1.72,0,A);
  addCS(colSuitSets.cryo,new THREE.SphereGeometry(.36,22,14,Math.PI*.14,Math.PI*.72,Math.PI*.20,Math.PI*.56),mIceG,0,1.72,.01,A);
  addCS(colSuitSets.cryo,new THREE.TorusGeometry(.36,.055,8,22),mIceB,0,1.72,.08,A);
  addCS(colSuitSets.cryo,new THREE.TorusGeometry(.29,.048,8,22),mIceG,0,1.45,0,A,Math.PI/2);
  addCS(colSuitSets.cryo,new THREE.BoxGeometry(.68,.48,.24),mIceW,0,1.15,.16,A);
  addCS(colSuitSets.cryo,new THREE.BoxGeometry(.42,.18,.26),mIceB,0,1.18,.18,A);
  addCS(colSuitSets.cryo,new THREE.BoxGeometry(.28,.08,.28),mIceG,0,1.18,.19,A);
  addCS(colSuitSets.cryo,new THREE.BoxGeometry(.70,.12,.46),mIceB,0,.74,0,A);
  addCS(colSuitSets.cryo,new THREE.BoxGeometry(.50,.66,.26),mIceB,0,1.10,-.32,A);
  for(const sx of[-.22,.22]){
    addCS(colSuitSets.cryo,new THREE.CylinderGeometry(.095,.095,.62,12),mIceG,sx,1.10,-.42,A);
    addCS(colSuitSets.cryo,new THREE.CylinderGeometry(.11,.11,.08,12),mIceW,sx,1.34,-.42,A);
    addCS(colSuitSets.cryo,new THREE.CylinderGeometry(.11,.11,.08,12),mIceW,sx,.86,-.42,A);
  }
  for(const [ar,sgn] of [[armL,-1],[armR,1]]){
    addCS(colSuitSets.cryo,new THREE.BoxGeometry(.25,.20,.28),mIceB,sgn*.03,.05,0,ar);
    const cr=addCS(colSuitSets.cryo,new THREE.OctahedronGeometry(.11,0),mIceG,sgn*.08,.20,0,ar);
    colSuitAnim.cryoCrystals.push(cr);
    addCS(colSuitSets.cryo,new THREE.TorusGeometry(.095,.022,6,14),mIceG,0,-.43,0,ar,Math.PI/2);
  }
  for(const lg of[legL,legR]){
    addCS(colSuitSets.cryo,new THREE.BoxGeometry(.21,.16,.24),mIceB,0,-.34,.05,lg);
    addCS(colSuitSets.cryo,new THREE.BoxGeometry(.24,.18,.38),mIceW,0,-.62,.05,lg);
    addCS(colSuitSets.cryo,new THREE.BoxGeometry(.26,.06,.40),mIceG,0,-.70,.05,lg);
  }
  // 3. Espectro da Cratera (Abismo do Pulso)
  const mVoid=new THREE.MeshStandardMaterial({color:0x160a26,map:metalPBR.map,roughness:.28,metalness:.82,side:THREE.DoubleSide});
  const mPul=new THREE.MeshStandardMaterial({color:0xd844ff,emissive:0xb822ff,emissiveIntensity:1.2,roughness:.12,metalness:.35,side:THREE.DoubleSide});
  const mPulB=new THREE.MeshBasicMaterial({color:0xeeb0ff});
  addCS(colSuitSets.pulse,new THREE.SphereGeometry(.345,22,16,Math.PI*.84,Math.PI*1.32,0,Math.PI),mVoid,0,1.72,0,A);
  addCS(colSuitSets.pulse,new THREE.SphereGeometry(.355,22,14,Math.PI*.14,Math.PI*.72,Math.PI*.20,Math.PI*.56),mPul,0,1.72,.01,A);
  addCS(colSuitSets.pulse,new THREE.BoxGeometry(.05,.18,.46),mPulB,0,2.08,-.04,A,-.14);
  addCS(colSuitSets.pulse,new THREE.TorusGeometry(.28,.042,8,22),mPul,0,1.45,0,A,Math.PI/2);
  addCS(colSuitSets.pulse,new THREE.BoxGeometry(.66,.46,.22),mVoid,0,1.15,.16,A);
  colSuitAnim.pulseCore=addCS(colSuitSets.pulse,new THREE.OctahedronGeometry(.13,0),mPulB,0,1.16,.28,A);
  addCS(colSuitSets.pulse,new THREE.TorusGeometry(.16,.02,6,18),mPul,0,1.16,.27,A);
  addCS(colSuitSets.pulse,new THREE.BoxGeometry(.68,.12,.45),mPul,0,.74,0,A);
  addCS(colSuitSets.pulse,new THREE.BoxGeometry(.48,.66,.26),mVoid,0,1.10,-.32,A);
  const pHalo=new THREE.Group();pHalo.position.set(0,1.38,-.52);pHalo.visible=false;A.add(pHalo);colSuitSets.pulse.push(pHalo);
  pHalo.add(new THREE.Mesh(new THREE.TorusGeometry(.52,.03,6,28),mPulB));
  pHalo.add(new THREE.Mesh(new THREE.TorusGeometry(.36,.02,6,22),mPul));
  colSuitAnim.pulseHalo=pHalo;
  for(const [ar,sgn] of [[armL,-1],[armR,1]]){
    addCS(colSuitSets.pulse,new THREE.BoxGeometry(.25,.20,.28),mVoid,sgn*.03,.05,0,ar,0,0,-sgn*.25);
    addCS(colSuitSets.pulse,new THREE.ConeGeometry(.07,.32,5),mPul,sgn*.08,.22,0,ar,0,0,-sgn*.45);
    addCS(colSuitSets.pulse,new THREE.TorusGeometry(.095,.022,6,14),mPulB,0,-.42,0,ar,Math.PI/2);
  }
  for(const lg of[legL,legR]){
    addCS(colSuitSets.pulse,new THREE.BoxGeometry(.20,.15,.24),mPul,0,-.34,.05,lg);
    addCS(colSuitSets.pulse,new THREE.BoxGeometry(.23,.18,.36),mVoid,0,-.62,.05,lg);
    addCS(colSuitSets.pulse,new THREE.BoxGeometry(.25,.05,.38),mPulB,0,-.69,.05,lg);
  }
}
function applyEquippedSkin(){
  const eq=(SV&&SV.eq)||'#f2f2f2';
  const isApollo=(eq==='apollo'),isNova=(eq==='nova'),isMagma=(eq==='magma'),isCryo=(eq==='cryo'),isPulse=(eq==='pulse');
  const isCustom=isApollo||isNova||isMagma||isCryo||isPulse;
  if(W){
    if(isApollo)W.color.set('#f2f5f9');
    else if(isNova)W.color.set('#15223a');
    else if(isMagma)W.color.set('#1e1616');
    else if(isCryo)W.color.set('#e8f6ff');
    else if(isPulse)W.color.set('#180b28');
    else W.color.set(eq);
  }
  if(plAstro&&plAstro.swap)plAstro.swap.forEach(p=>p.visible=!isCustom);
  apolloParts.forEach(p=>p.visible=isApollo);
  novaParts.forEach(p=>p.visible=isNova);
  Object.entries(colSuitSets).forEach(([k,arr])=>arr.forEach(p=>p.visible=(k===eq)));
  if(isCustom){vegaArmorParts.forEach(p=>p.visible=false);vegaExoParts.forEach(p=>p.visible=false)}
  if(typeof applyVegaAcc==='function')applyVegaAcc();
}
function applyVegaAcc(){
  const a=(typeof SV!=='undefined'&&SV.acc)?SV.acc:accState;
  if(accMeshes.visor)accMeshes.visor.visible=!!(accState.visor||a.visor);
  if(accMeshes.cape)accMeshes.cape.visible=!!(accState.cape||a.cape);
  if(accMeshes.turbo)accMeshes.turbo.visible=!!(accState.turbo||a.turbo);
}
const MIRROR_STAGE={x:820,z:-820};
let mirrorSaved=null;
{
  const mg=new THREE.Group();mg.position.set(MIRROR_STAGE.x,0,MIRROR_STAGE.z);
  const fl=new THREE.Mesh(new THREE.CylinderGeometry(5.5,6,.3,32),new THREE.MeshStandardMaterial({color:0x142032,metalness:.55,roughness:.38}));fl.position.y=-.15;fl.receiveShadow=true;mg.add(fl);
  const rg=new THREE.Mesh(new THREE.TorusGeometry(3.2,.06,6,36),new THREE.MeshBasicMaterial({color:0x55ff99}));rg.rotation.x=Math.PI/2;rg.position.y=.04;mg.add(rg);
  const rg2=new THREE.Mesh(new THREE.TorusGeometry(4.8,.05,6,36),new THREE.MeshBasicMaterial({color:0x4fd1ff}));rg2.rotation.x=Math.PI/2;rg2.position.y=.04;mg.add(rg2);
  const l1=new THREE.PointLight(0xffffff,1.5,18);l1.position.set(3,4,4);mg.add(l1);
  const l2=new THREE.PointLight(0x4fd1ff,1.2,18);l2.position.set(-3,3,-3);mg.add(l2);
  mg.visible=false;window._hubGroups.mirror=mg;S.add(mg);
}
function openMirror(){
  closeCraft();paused=true;mirrorMode=true;firstPerson=false;rid=false;inMech=false;inHover=false;
  mirrorSaved={x:pos.x,z:pos.z,ry:A.rotation.y};
  pos.set(MIRROR_STAGE.x,0,MIRROR_STAGE.z);A.position.set(MIRROR_STAGE.x,0,MIRROR_STAGE.z);A.rotation.set(0,0,0);
  mirrorAng=.35;
  camPos.set(MIRROR_STAGE.x+Math.sin(mirrorAng)*3.1,1.4,MIRROR_STAGE.z+Math.cos(mirrorAng)*3.1);
  $('mirrorov').style.display='flex';renderMirrorUI();
  snd(620,.15,'sine',.09,980);
}
function closeMirror(){
  mirrorMode=false;paused=false;$('mirrorov').style.display='none';
  if(mirrorSaved){pos.set(mirrorSaved.x,0,mirrorSaved.z);A.rotation.y=mirrorSaved.ry;mirrorSaved=null}
  snd(420,.12,'sine',.08,280);
}
function toggleAcc(k){accState[k]=accState[k]?0:1;applyVegaAcc();snd(740,.08,'sine',.07,1080);renderMirrorUI()}
function renderMirrorUI(){
  if(!mirrorMode)return;
  const cols=[['#f2f2f2','Branco'],['#4fd1ff','Azul'],['#ff5a8a','Rosa'],['#222831','Preto'],['#ffd34a','Ouro'],['#b44cff','Violeta']];
  $('mirrorov').innerHTML=`<div class="gymbox" style="max-width:460px;border-color:#55ff99">
    <div style="display:flex;justify-content:space-between;width:100%;align-items:center">
      <b style="color:#55ff99;letter-spacing:1.4px;font-size:12.5px">ESPELHO / VESTIÁRIO 360°</b>
      <button style="padding:5px 10px;font-size:11px;background:${fitMode?'#55ff99':'#1b2e48'};color:${fitMode?'#001810':'#cfe8ff'}" onclick="fitMode=!fitMode;applyVegaPhysique();renderMirrorUI()">Fitness: ${fitMode?'ON':'OFF'}</button>
    </div>
    <small style="color:#9cc2e6;font-size:11px">Braços Nv ${physArms} · Pernas Nv ${physLegs} · Core Nv ${physCore} · Pança: ${Math.round(bodyFat)}%</small>
    <div style="display:flex;gap:6px;width:100%">
      <button style="flex:1;padding:8px;font-size:11.5px;background:#1b2e48;color:#cfe8ff" onclick="mirrorAng-=.7">⟲ Girar Esq.</button>
      <button style="flex:1;padding:8px;font-size:11.5px;background:#1b2e48;color:#cfe8ff" onclick="mirrorAng+=.7">Girar Dir. ⟳</button>
    </div>
    <div style="display:flex;gap:5px;width:100%">
      <button style="flex:1;padding:7px;font-size:10.5px;background:${accState.visor?'#00ffff':'#13243d'};color:${accState.visor?'#001418':'#cfe8ff'}" onclick="toggleAcc('visor')">Viseira Neon</button>
      <button style="flex:1;padding:7px;font-size:10.5px;background:${accState.cape?'#4fd1ff':'#13243d'};color:${accState.cape?'#001418':'#cfe8ff'}" onclick="toggleAcc('cape')">Capa Espacial</button>
      <button style="flex:1;padding:7px;font-size:10.5px;background:${accState.turbo?'#ff9a2e':'#13243d'};color:${accState.turbo?'#140800':'#cfe8ff'}" onclick="toggleAcc('turbo')">Mochila Turbo</button>
    </div>
    <div style="display:flex;gap:4px;width:100%">${cols.map(([c,n])=>`<button style="flex:1;padding:6px 2px;font-size:10px;background:${c};color:${c=='#222831'?'#fff':'#001018'}" onclick="W.color.set('${c}')">${n}</button>`).join('')}</div>
    <button style="width:100%;padding:9px;background:#ff5a40;color:#fff" onclick="closeMirror()">SAIR DO VESTIÁRIO</button>
  </div>`;
}
const jetFlames=[];
{const jfM=new THREE.MeshBasicMaterial({color:0x5fd8ff,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false});
 for(const sx of[-.22,.22]){
   const fl=new THREE.Mesh(new THREE.ConeGeometry(.09,.65,8),jfM);fl.rotation.x=Math.PI;fl.position.set(sx,.36,-.34);fl.visible=false;A.add(fl);jetFlames.push(fl);
 }}
// === MODELOS 3D ÚNICOS PARA TODAS AS 7 ARMAS (v20) ===
const wpnMeshes=[];
let wpnAnim={pilot:null,teslaOrb:null,bhRing:null,recoil:0};
{
  const wM=(geo,c,em,ei,met,rou)=>{const o=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:c,emissive:em||0,emissiveIntensity:ei||0,metalness:met!==undefined?met:.65,roughness:rou!==undefined?rou:.32}));o.castShadow=true;return o};
  // 0: Blaster (pistola de plasma compacta com mira ciano e célula lateral)
  const g0=new THREE.Group();g0.position.set(0,-.55,.26);
  g0.add(wM(new THREE.BoxGeometry(.13,.15,.46),0x263342));
  const b0=wM(new THREE.CylinderGeometry(.042,.048,.34,8),0x161f2b,0x4fd1ff,.55);b0.rotation.x=Math.PI/2;b0.position.set(0,.02,.32);g0.add(b0);
  const c0=wM(new THREE.BoxGeometry(.16,.06,.22),0x4fd1ff,0x4fd1ff,1.0);c0.position.set(0,.03,.05);g0.add(c0);
  const s0=wM(new THREE.BoxGeometry(.05,.05,.1),0x7fe8ff,0x4fd1ff,.9);s0.position.set(0,.1,.08);g0.add(s0);
  armR.add(g0);wpnMeshes.push(g0);

  // 1: Escopeta de Plasma (cano duplo largo + guarda-mão laranja + câmara incandescente)
  const g1=new THREE.Group();g1.position.set(0,-.55,.28);g1.visible=false;
  g1.add(wM(new THREE.BoxGeometry(.22,.16,.5),0x2a323d));
  const pump1=wM(new THREE.BoxGeometry(.24,.11,.28),0xd96b20,0x552200,.35);pump1.position.set(0,-.04,.22);g1.add(pump1);
  for(const sx of[-.06,.06]){
    const br=wM(new THREE.CylinderGeometry(.046,.05,.52,8),0x19202a);br.rotation.x=Math.PI/2;br.position.set(sx,.04,.38);g1.add(br);
  }
  const core1=wM(new THREE.BoxGeometry(.18,.07,.24),0xffaa33,0xff6a00,1.1);core1.position.set(0,.08,.04);g1.add(core1);
  armR.add(g1);wpnMeshes.push(g1);

  // 2: Rifle de Precisão (cano comprido + luneta telescópica com lente ciano + coronha)
  const g2=new THREE.Group();g2.position.set(0,-.55,.32);g2.visible=false;
  g2.add(wM(new THREE.BoxGeometry(.12,.14,.58),0x222c38));
  const stk2=wM(new THREE.BoxGeometry(.1,.16,.3),0x1a222c);stk2.position.set(0,-.02,-.34);g2.add(stk2);
  const br2=wM(new THREE.CylinderGeometry(.028,.036,.88,8),0x364456);br2.rotation.x=Math.PI/2;br2.position.set(0,.03,.64);g2.add(br2);
  const muz2=wM(new THREE.BoxGeometry(.07,.07,.14),0x151b24,0x4fd1ff,.7);muz2.position.set(0,.03,1.06);g2.add(muz2);
  const sc2=wM(new THREE.CylinderGeometry(.044,.048,.38,8),0x161e28);sc2.rotation.x=Math.PI/2;sc2.position.set(0,.14,.14);g2.add(sc2);
  const ln2=new THREE.Mesh(new THREE.CylinderGeometry(.038,.038,.03,8),new THREE.MeshBasicMaterial({color:0x7fe8ff}));ln2.rotation.x=Math.PI/2;ln2.position.set(0,.14,.34);g2.add(ln2);
  armR.add(g2);wpnMeshes.push(g2);

  // 3: Lança-Chamas (tubo grosso + 2 tanques de combustível vermelhos/laranjas + chama-piloto na ponta!)
  const g3=new THREE.Group();g3.position.set(0,-.55,.3);g3.visible=false;
  g3.add(wM(new THREE.BoxGeometry(.18,.16,.52),0x2c343e));
  const tub3=wM(new THREE.CylinderGeometry(.068,.075,.64,10),0x4a525c);tub3.rotation.x=Math.PI/2;tub3.position.set(0,.02,.46);g3.add(tub3);
  const noz3=wM(new THREE.CylinderGeometry(.095,.07,.16,10),0x242830,0xff4400,.4);noz3.rotation.x=Math.PI/2;noz3.position.set(0,.02,.8);g3.add(noz3);
  for(const sx of[-.14,.14]){
    const tk=wM(new THREE.CylinderGeometry(.075,.075,.42,10),0xd9381e,0x551100,.35);tk.rotation.x=Math.PI/2;tk.position.set(sx,-.06,.08);g3.add(tk);
    const bd=wM(new THREE.CylinderGeometry(.08,.08,.07,10),0xffaa22,0x884400,.4);bd.rotation.x=Math.PI/2;bd.position.set(sx,-.06,.08);g3.add(bd);
  }
  const pilot=new THREE.Mesh(new THREE.ConeGeometry(.055,.18,8),new THREE.MeshBasicMaterial({color:0xffaa22,transparent:true,opacity:.92,blending:THREE.AdditiveBlending,depthWrite:false}));
  pilot.position.set(0,.12,.86);g3.add(pilot);wpnAnim.pilot=pilot;
  armR.add(g3);wpnMeshes.push(g3);

  // 4: Canhão Tesla (haste condutora + 3 bobinas energéticas + esfera elétrica pulsando)
  const g4=new THREE.Group();g4.position.set(0,-.55,.3);g4.visible=false;
  g4.add(wM(new THREE.BoxGeometry(.16,.16,.44),0x202c3c));
  const rod4=wM(new THREE.CylinderGeometry(.032,.04,.72,8),0x7c8a9a);rod4.rotation.x=Math.PI/2;rod4.position.set(0,.02,.48);g4.add(rod4);
  for(let ci=0;ci<3;ci++){
    const coil=new THREE.Mesh(new THREE.TorusGeometry(.11-ci*.012,.024,6,16),new THREE.MeshBasicMaterial({color:0x4fd1ff}));
    coil.position.set(0,.02,.32+ci*.18);g4.add(coil);
  }
  const orb4=new THREE.Mesh(new THREE.OctahedronGeometry(.11,1),new THREE.MeshBasicMaterial({color:0xcff8ff}));
  orb4.position.set(0,.02,.88);g4.add(orb4);wpnAnim.teslaOrb=orb4;
  armR.add(g4);wpnMeshes.push(g4);

  // 5: Sabre de Plasma (6ª arma)
  const saberMesh=new THREE.Group();saberMesh.position.set(0,-.56,.26);saberMesh.visible=false;
  const sHilt=new THREE.Mesh(new THREE.CylinderGeometry(.048,.052,.32,8),new THREE.MeshStandardMaterial({color:0x2a3442,metalness:.8,roughness:.25}));sHilt.rotation.x=Math.PI/2;
  const sBlade=new THREE.Mesh(new THREE.CylinderGeometry(.032,.042,1.65,8),new THREE.MeshBasicMaterial({color:0xe8fbff}));sBlade.rotation.x=Math.PI/2;sBlade.position.z=.98;
  const sGlow=new THREE.Mesh(new THREE.CylinderGeometry(.085,.1,1.72,8),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false}));sGlow.rotation.x=Math.PI/2;sGlow.position.z=.98;
  saberMesh.add(sHilt,sBlade,sGlow);armR.add(saberMesh);wpnMeshes.push(saberMesh);

  // 6: Canhão de Buraco Negro (garras magnéticas + núcleo negro + anel roxo giratório)
  const g6=new THREE.Group();g6.position.set(0,-.55,.3);g6.visible=false;
  g6.add(wM(new THREE.BoxGeometry(.22,.2,.5),0x1a1228,0x441066,.4));
  for(let k=0;k<3;k++){
    const a=k*2.094;
    const claw=wM(new THREE.BoxGeometry(.045,.045,.46),0x36244d,0xc644ff,.55);
    claw.position.set(Math.cos(a)*.12,Math.sin(a)*.12,.45);g6.add(claw);
  }
  const bhC=new THREE.Mesh(new THREE.SphereGeometry(.1,10,10),new THREE.MeshBasicMaterial({color:0x05000a}));bhC.position.set(0,0,.68);g6.add(bhC);
  const bhR=new THREE.Mesh(new THREE.TorusGeometry(.16,.024,6,18),new THREE.MeshBasicMaterial({color:0xd844ff}));bhR.position.set(0,0,.68);g6.add(bhR);wpnAnim.bhRing=bhR;
  armR.add(g6);wpnMeshes.push(g6);

  // 7: Martelo Gravitacional PRO (visual sci-fi pesado com núcleo giratório e placas de impacto!)
  const g7=new THREE.Group();g7.position.set(0,-.56,.26);g7.visible=false;
  const hGrip=wM(new THREE.CylinderGeometry(.055,.06,.45,8),0x1a222d);hGrip.rotation.x=Math.PI/2;hGrip.position.z=.15;g7.add(hGrip);
  const hShaft=wM(new THREE.CylinderGeometry(.042,.048,1.55,10),0x4a5d73,0x102840,.3,.78,.22);hShaft.rotation.x=Math.PI/2;hShaft.position.z=.82;g7.add(hShaft);
  for(const rz of[.45,.78,1.1]){const hr=new THREE.Mesh(new THREE.TorusGeometry(.062,.016,6,14),new THREE.MeshBasicMaterial({color:0xc66bff}));hr.position.z=rz;g7.add(hr)}
  const hCollar=wM(new THREE.CylinderGeometry(.11,.08,.22,8),0x263242,0xffaa22,.4);hCollar.rotation.x=Math.PI/2;hCollar.position.z=1.32;g7.add(hCollar);
  const hHead=wM(new THREE.BoxGeometry(.62,.38,.42),0x1d2634,0x441066,.45,.82,.2);hHead.position.set(0,0,1.58);g7.add(hHead);
  for(const sx of[-.34,.34]){
    const face=wM(new THREE.BoxGeometry(.09,.44,.46),0x36465a,0xffaa22,.5,.85,.18);face.position.set(sx,0,1.58);g7.add(face);
    const pad=new THREE.Mesh(new THREE.BoxGeometry(.04,.32,.34),new THREE.MeshBasicMaterial({color:0xffd34a}));pad.position.set(sx*1.12,0,1.58);g7.add(pad);
  }
  const hCore=new THREE.Mesh(new THREE.OctahedronGeometry(.22,0),new THREE.MeshBasicMaterial({color:0xd844ff}));hCore.position.set(0,0,1.58);g7.add(hCore);
  const hRing=new THREE.Mesh(new THREE.TorusGeometry(.34,.028,6,20),new THREE.MeshBasicMaterial({color:0xffd34a}));hRing.rotation.y=Math.PI/2;hRing.position.set(0,0,1.58);g7.add(hRing);
  wpnAnim.hmRing=hRing;wpnAnim.hmCore=hCore;
  armR.add(g7);wpnMeshes.push(g7);

  // 8: Canhão Solar Marciano (9ª Arma Exclusiva de Marte!)
  const g8=new THREE.Group();g8.position.set(0,-.55,.32);g8.visible=false;
  g8.add(wM(new THREE.BoxGeometry(.24,.22,.56),0x3b1810,0x661a00,.45,.75,.25));
  const br8=wM(new THREE.CylinderGeometry(.085,.105,.78,10),0xc8481c,0xff5500,.55,.8,.2);br8.rotation.x=Math.PI/2;br8.position.set(0,.02,.52);g8.add(br8);
  for(let ci=0;ci<3;ci++){
    const sr=new THREE.Mesh(new THREE.TorusGeometry(.14-ci*.012,.024,6,18),new THREE.MeshBasicMaterial({color:ci%2?0xff3344:0xffd34a}));
    sr.position.set(0,.02,.32+ci*.2);g8.add(sr);
  }
  const sOrb8=new THREE.Mesh(new THREE.OctahedronGeometry(.13,1),new THREE.MeshBasicMaterial({color:0xffee66}));
  sOrb8.position.set(0,.02,.96);g8.add(sOrb8);wpnAnim.solarOrb=sOrb8;
  armR.add(g8);wpnMeshes.push(g8);

  // 9: Lança Estelar de Aethel (10ª Arma Cósmica!)
  const g9=new THREE.Group();g9.position.set(0,-.55,.32);g9.visible=false;
  const st9=wM(new THREE.CylinderGeometry(.035,.045,1.65,10),0xffd34a,0x885500,.5,.85,.2);st9.rotation.x=Math.PI/2;st9.position.z=.65;g9.add(st9);
  const tip9=wM(new THREE.ConeGeometry(.14,.55,6),0x55ffdd,0x22ffee,1.2,.4,.1);tip9.rotation.x=Math.PI/2;tip9.position.z=1.65;g9.add(tip9);
  const rg9=new THREE.Mesh(new THREE.TorusGeometry(.19,.025,6,18),new THREE.MeshBasicMaterial({color:0x55ffdd}));rg9.position.z=1.35;g9.add(rg9);
  armR.add(g9);wpnMeshes.push(g9);

  // 10: Canhão da Fenda Estelar (11ª Arma Suprema do Ato 5!)
  const g10=new THREE.Group();g10.position.set(0,-.55,.32);g10.visible=false;
  g10.add(wM(new THREE.BoxGeometry(.26,.24,.62),0x160628,0x7a22cc,.6,.85,.2));
  const br10=wM(new THREE.CylinderGeometry(.09,.12,.85,10),0x2a1044,0xd844ff,.75,.85,.15);br10.rotation.x=Math.PI/2;br10.position.set(0,.02,.56);g10.add(br10);
  const rg10=new THREE.Mesh(new THREE.TorusGeometry(.18,.03,6,20),new THREE.MeshBasicMaterial({color:0xffd34a}));rg10.position.set(0,.02,1.02);g10.add(rg10);
  armR.add(g10);wpnMeshes.push(g10);
}
const slashArc=new THREE.Mesh(new THREE.RingGeometry(1.1,3.5,20,1,-1.15,2.3),new THREE.MeshBasicMaterial({color:0x7fe8ff,transparent:true,opacity:0,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
slashArc.rotation.x=-Math.PI/2;slashArc.visible=false;S.add(slashArc);
const levAuraMesh=new THREE.Mesh(new THREE.TorusGeometry(.72,.04,6,22),new THREE.MeshBasicMaterial({color:0xffd34a,transparent:true,opacity:.65}));levAuraMesh.rotation.x=Math.PI/2;levAuraMesh.position.y=.9;levAuraMesh.visible=false;A.add(levAuraMesh);
S.add(A);
// === VIEWMODEL 3D DE ARMAS EM 1ª PESSOA (ACOPLADO À CÂMERA C) (v28) ===
const fpRig=new THREE.Group();fpRig.position.set(.34,-.30,-.56);fpRig.visible=false;C.add(fpRig);
const fpWeapons=[];
{
  const fpGlove=new THREE.Mesh(new THREE.BoxGeometry(.11,.10,.34),new THREE.MeshStandardMaterial({color:0x222a36,metalness:.55,roughness:.45}));
  fpGlove.position.set(.04,-.12,.14);fpRig.add(fpGlove);
  const fpSleeve=new THREE.Mesh(new THREE.CylinderGeometry(.065,.075,.28,10),new THREE.MeshStandardMaterial({color:0xe8edf2,map:suitTex,roughness:.36,metalness:.24}));
  fpSleeve.rotation.x=Math.PI/2;fpSleeve.position.set(.06,-.14,.36);fpRig.add(fpSleeve);
  for(let wi=0;wi<wpnMeshes.length;wi++){
    const cl=wpnMeshes[wi].clone(true);
    cl.position.set(0,0,0);cl.rotation.set(0,Math.PI,0);cl.scale.setScalar(wi===5?.55:.82);
    cl.visible=(wi===0);fpRig.add(cl);fpWeapons.push(cl);
  }
}
// === SKINS 3D EXCLUSIVAS DE ARMAS DO PASSE BETA (ATÉ 18/12) (v64.6) ===
const wpnSkinMeshes={},fpSkinMeshes={},wskAnim={novaRing:null,novaRingFp:null,teslaOrb:null,teslaOrbFp:null};
{
  const mkM=(geo,c,em,ei,met,rou)=>{const o=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:c,emissive:em||0,emissiveIntensity:ei||0,metalness:met!==undefined?met:.62,roughness:rou!==undefined?rou:.3}));o.castShadow=true;return o};
  const buildSkin=(id)=>{
    const g=new THREE.Group();
    if(id==='w0_apollo'){
      g.position.set(0,-.55,.26);
      g.add(mkM(new THREE.BoxGeometry(.14,.16,.48),0xf2f5f9,0,0,.22,.42));
      const b=mkM(new THREE.CylinderGeometry(.044,.05,.36,10),0xd9581e,0x551800,.25,.4,.36);b.rotation.x=Math.PI/2;b.position.set(0,.02,.34);g.add(b);
      const rg=mkM(new THREE.TorusGeometry(.058,.015,6,16),0xffc233,0xaa6600,.6,.85,.18);rg.position.set(0,.02,.5);g.add(rg);
      const cell=mkM(new THREE.BoxGeometry(.16,.055,.22),0xffd34a,0xffaa00,.95,.3,.2);cell.position.set(0,.03,.04);g.add(cell);
      const sight=mkM(new THREE.BoxGeometry(.05,.06,.12),0x1d2530,0xffd34a,.5);sight.position.set(0,.11,.08);g.add(sight);
    }else if(id==='w2_apollo'){
      g.position.set(0,-.55,.32);
      g.add(mkM(new THREE.BoxGeometry(.13,.15,.6),0xf2f5f9,0,0,.24,.4));
      const stk=mkM(new THREE.BoxGeometry(.1,.16,.3),0x232b36);stk.position.set(0,-.02,-.34);g.add(stk);
      const br=mkM(new THREE.CylinderGeometry(.03,.038,.92,10),0xe6edf5,0,0,.45,.32);br.rotation.x=Math.PI/2;br.position.set(0,.03,.66);g.add(br);
      for(const bz of[.4,.72]){const bd=mkM(new THREE.CylinderGeometry(.044,.044,.06,10),0xd9581e,0x441200,.2);bd.rotation.x=Math.PI/2;bd.position.set(0,.03,bz);g.add(bd)}
      const muz=mkM(new THREE.BoxGeometry(.08,.08,.14),0xffc233,0x995500,.55,.88,.18);muz.position.set(0,.03,1.1);g.add(muz);
      const sc=mkM(new THREE.CylinderGeometry(.046,.05,.4,10),0xffc233,0x553000,.3,.88,.18);sc.rotation.x=Math.PI/2;sc.position.set(0,.15,.14);g.add(sc);
      const ln=new THREE.Mesh(new THREE.CylinderGeometry(.038,.038,.03,10),new THREE.MeshBasicMaterial({color:0xfff3b0}));ln.rotation.x=Math.PI/2;ln.position.set(0,.15,.35);g.add(ln);
    }else if(id==='w5_apollo'){
      g.position.set(0,-.56,.26);
      const hilt=mkM(new THREE.CylinderGeometry(.052,.056,.34,10),0xe8edf2,0,0,.4,.36);hilt.rotation.x=Math.PI/2;g.add(hilt);
      const ringR=mkM(new THREE.TorusGeometry(.064,.018,6,16),0xc92a2a,0x440808,.25,.5,.35);ringR.position.z=.14;g.add(ringR);
      const blade=new THREE.Mesh(new THREE.CylinderGeometry(.034,.044,1.68,10),new THREE.MeshBasicMaterial({color:0xfff5c0}));blade.rotation.x=Math.PI/2;blade.position.z=1.0;g.add(blade);
      const glow=new THREE.Mesh(new THREE.CylinderGeometry(.092,.11,1.76,10),new THREE.MeshBasicMaterial({color:0xffb822,transparent:true,opacity:.48,blending:THREE.AdditiveBlending,depthWrite:false}));glow.rotation.x=Math.PI/2;glow.position.z=1.0;g.add(glow);
    }else if(id==='w1_nova'){
      g.position.set(0,-.55,.28);
      g.add(mkM(new THREE.BoxGeometry(.24,.17,.52),0x15223a,0x0a1630,.3,.72,.26));
      const pump=mkM(new THREE.BoxGeometry(.26,.1,.28),0xf5b942,0x663a00,.3,.88,.18);pump.position.set(0,-.04,.22);g.add(pump);
      for(const sx of[-.065,.065]){
        const br=mkM(new THREE.CylinderGeometry(.048,.052,.54,10),0x223352,0x102848,.3,.75,.22);br.rotation.x=Math.PI/2;br.position.set(sx,.04,.38);g.add(br);
        const tip=mkM(new THREE.TorusGeometry(.052,.012,6,14),0xf5b942,0x884400,.5,.9,.16);tip.position.set(sx,.04,.64);g.add(tip);
      }
      const core=mkM(new THREE.BoxGeometry(.18,.075,.26),0x4fd1ff,0x22b8ff,1.1,.3,.15);core.position.set(0,.09,.04);g.add(core);
    }else if(id==='w4_nova'){
      g.position.set(0,-.55,.3);
      g.add(mkM(new THREE.BoxGeometry(.18,.17,.46),0x15223a,0x140a30,.35,.76,.24));
      const rod=mkM(new THREE.CylinderGeometry(.034,.042,.74,10),0xf5b942,0x663a00,.35,.88,.18);rod.rotation.x=Math.PI/2;rod.position.set(0,.02,.48);g.add(rod);
      for(let ci=0;ci<3;ci++){
        const coil=new THREE.Mesh(new THREE.TorusGeometry(.115-ci*.012,.024,6,18),new THREE.MeshBasicMaterial({color:ci===1?0x4fd1ff:0xf5b942}));
        coil.position.set(0,.02,.32+ci*.18);g.add(coil);
      }
      const orb=new THREE.Mesh(new THREE.OctahedronGeometry(.12,1),new THREE.MeshBasicMaterial({color:0xd877ff}));
      orb.position.set(0,.02,.88);orb.name='novaOrb';g.add(orb);
    }else if(id==='w5_nova'){
      g.position.set(0,-.56,.26);
      const hilt=mkM(new THREE.CylinderGeometry(.05,.056,.34,10),0x15223a,0,0,.78,.24);hilt.rotation.x=Math.PI/2;g.add(hilt);
      const guard=new THREE.Mesh(new THREE.TorusGeometry(.16,.02,6,20),new THREE.MeshBasicMaterial({color:0xf5b942}));guard.position.z=.18;guard.name='novaRing';g.add(guard);
      const blade=new THREE.Mesh(new THREE.CylinderGeometry(.034,.044,1.7,10),new THREE.MeshBasicMaterial({color:0x9ff8ff}));blade.rotation.x=Math.PI/2;blade.position.z=1.02;g.add(blade);
      const glow=new THREE.Mesh(new THREE.CylinderGeometry(.095,.115,1.78,10),new THREE.MeshBasicMaterial({color:0xc66bff,transparent:true,opacity:.52,blending:THREE.AdditiveBlending,depthWrite:false}));glow.rotation.x=Math.PI/2;glow.position.z=1.02;g.add(glow);
    }
    g.visible=false;
    return g;
  };
  ['w0_apollo','w2_apollo','w5_apollo','w1_nova','w4_nova','w5_nova'].forEach(id=>{
    const m3=buildSkin(id);armR.add(m3);wpnSkinMeshes[id]=m3;
    const m1=m3.clone(true);m1.position.set(0,0,0);m1.rotation.set(0,Math.PI,0);m1.scale.setScalar(id.startsWith('w5')?0.55:0.82);m1.visible=false;
    fpRig.add(m1);fpSkinMeshes[id]=m1;
    if(id==='w5_nova'){wskAnim.novaRing=m3.getObjectByName('novaRing');wskAnim.novaRingFp=m1.getObjectByName('novaRing')}
    if(id==='w4_nova'){wskAnim.teslaOrb=m3.getObjectByName('novaOrb');wskAnim.teslaOrbFp=m1.getObjectByName('novaOrb')}
  });
}

// 1. TRIPULAÇÃO RESGATÁVEL & ESQUADRÃO DE COMBATE (Dra. Anselmo e Téc. Okafor)
const crew=[
  {id:'anselmo',name:'Dra. Anselmo',role:'Medicina / O₂',x:-108,z:86,col:0x4fd1ff,state:0,actT:0,cd:0,ang:0}, // 0=resgatar, 1=levando p/ base, 2=patrulha base, 3=esquadrão
  {id:'okafor',name:'Téc. Okafor',role:'Engenharia / Munição',x:106,z:98,col:0xffaa44,state:0,actT:0,cd:0,ang:3.14}
];
for(const c of crew){
  const m=makeAstronaut(c.col,0x223344);
  c.m=m.g;c.legL=m.legL;c.legR=m.legR;c.armR=m.armR;
  const cg=new THREE.Mesh(new THREE.BoxGeometry(.1,.12,.52),new THREE.MeshStandardMaterial({color:0x1b2430,emissive:c.col,emissiveIntensity:.65}));
  cg.position.set(0,-.52,.28);m.armR.add(cg);
  c.m.position.set(c.x,H(c.x,c.z),c.z);
  const s=lbl(c.name.toUpperCase()+' [E] RESGATAR',0x55ff99);s.position.y=2.55;c.m.add(s);c.s=s;
  const h=halo(0x55ff99);h.scale.setScalar(2.4);h.position.y=1.4;c.m.add(h);c.h=h;
  S.add(c.m);
}

// 2. SISTEMAS DE ENGENHARIA DA NAVE (Reator + Gêiser de Combustível + 3 Antenas)
// 2a. Núcleo do Reator (rebocável com Rover ou lento a pé)
const reactor={x:116,z:-134,state:0}; // 0=chão, 1=carregando/rebocando, 2=instalado
{const g=new THREE.Group();
const core=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,1.3,12),new THREE.MeshStandardMaterial({color:0xff9a2e,emissive:0xff6a00,emissiveIntensity:.5,metalness:.6,roughness:.3}));core.position.y=.75;core.castShadow=true;
const rg1=new THREE.Mesh(new THREE.TorusGeometry(.75,.07,6,20),new THREE.MeshBasicMaterial({color:0xffd34a}));rg1.rotation.x=Math.PI/2;rg1.position.y=.75;
const ray=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,65,8),new THREE.MeshBasicMaterial({color:0xff9a2e,transparent:true,opacity:.18,fog:false}));ray.position.y=32;
const s=lbl('NÚCLEO DO REATOR [E]',0xff9a2e);s.position.y=2.2;
g.add(core,rg1,ray,s);g.position.set(reactor.x,H(reactor.x,reactor.z),reactor.z);S.add(g);
reactor.g=g;reactor.ray=ray;reactor.s=s;}

// 2b. Gêiser de Combustível (defender 45s enquanto extrai)
const geyser={x:-66,z:-86,state:0,prog:0,spT:0}; // 0=parado, 1=extraindo, 2=completo
{const g=new THREE.Group();
const vent=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.8,.8,12),new THREE.MeshStandardMaterial({color:0x364450,flatShading:true}));vent.position.y=.4;
const glow=new THREE.Mesh(new THREE.CylinderGeometry(.65,.8,2.2,10,1,true),new THREE.MeshBasicMaterial({color:0x55ff99,transparent:true,opacity:.38,side:THREE.DoubleSide}));glow.position.y=1.2;
const ray=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,60,8),new THREE.MeshBasicMaterial({color:0x55ff99,transparent:true,opacity:.15,fog:false}));ray.position.y=30;
const s=lbl('GÊISER DE COMBUSTÍVEL [E]',0x55ff99);s.position.y=2.8;
const L=new THREE.PointLight(0x55ff99,1.5,18);L.position.y=2.2;
g.add(vent,glow,ray,s,L);g.position.set(geyser.x,H(geyser.x,geyser.z),geyser.z);S.add(g);
geyser.g=g;geyser.ray=ray;geyser.s=s;}

// 2c. 3 Antenas de Comunicação para Alinhar
const antennas=[{x:84,z:66,done:0},{x:-94,z:42,done:0},{x:74,z:-78,done:0}];
for(const a of antennas){
  const g=new THREE.Group();
  const mast=new THREE.Mesh(new THREE.CylinderGeometry(.18,.32,4.5,8),new THREE.MeshStandardMaterial({color:0x606c7a,metalness:.6}));mast.position.y=2.25;mast.castShadow=true;
  const dish=new THREE.Mesh(new THREE.ConeGeometry(1.15,.6,12,1,true),new THREE.MeshStandardMaterial({color:0xdce8f5,side:THREE.DoubleSide,metalness:.5}));dish.position.set(0,4.5,0);dish.rotation.x=.9;
  const led=new THREE.Mesh(new THREE.SphereGeometry(.22,8,8),new THREE.MeshBasicMaterial({color:0xff9a2e}));led.position.y=5.1;
  const ray=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,55,8),new THREE.MeshBasicMaterial({color:0xff9a2e,transparent:true,opacity:.14,fog:false}));ray.position.y=30;
  const s=lbl('ANTENA [E] ALINHAR',0xff9a2e);s.position.y=5.8;
  g.add(mast,dish,led,ray,s);g.position.set(a.x,H(a.x,a.z),a.z);S.add(g);
  a.g=g;a.dish=dish;a.led=led;a.ray=ray;a.s=s;
}

// Ninhos da Cratera (destrutíveis)
const nests=[];
function spawnNests(){
  [[ -132,-132 ],[ -174,-138 ],[ -138,-174 ]].forEach(([nx,nz])=>{
    const g=new THREE.Group();
    const mound=new THREE.Mesh(new THREE.DodecahedronGeometry(1.5),new THREE.MeshStandardMaterial({color:0x2b0b38,emissive:0x8a20cc,emissiveIntensity:.55,flatShading:true}));mound.position.y=.9;mound.scale.set(1.2,.8,1.2);
    const spire=new THREE.Mesh(new THREE.ConeGeometry(.55,2.6,6),new THREE.MeshStandardMaterial({color:0xb044ff,emissive:0xc66bff,emissiveIntensity:.7}));spire.position.y=1.7;
    const s=lbl('NINHO DA CRATERA',0xc66bff);s.position.y=3.4;
    g.add(mound,spire,s);g.position.set(nx,H(nx,nz),nz);S.add(g);
    nests.push({x:nx,z:nz,g,hp:22,maxHp:22,cd:8,dead:0});
  });
}
spawnNests();

// Itens 3D detalhados
const ITM={
  o2:[0x4fd1ff,'OXIGÊNIO'],
  log:[0x55ff99,'DIÁRIO'],
  scrap:[0xb0b4b8,'SUCATA'],
  ammo:[0xffd34a,'MUNIÇÃO'],
  cry:[0xb06bff,'CRISTAL'],
  key:[0x44ffee,'CHAVE DA CRATERA'],
  met:[0xff7722,'METEORITO'],
  dark:[0xd844ff,'MATÉRIA ESCURA'],
  spore:[0x33ffd6,'ESPORO LUMINOSO'],
  obsidian:[0x6e44ff,'FRAG. OBSIDIANA'],
  solarGlass:[0x9ff8ff,'VIDRO SOLAR'],
  pearl:[0x44ffee,'PÉROLA ABISSAL'],
  buriedRelic:[0xffd34a,'RELÍQUIA SOTERRADA'],
  seedBio:[0x55ffbb,'SEMENTE BIOLUMINESCENTE'],
  seedObs:[0xa8eeff,'MUDA CRISTAL SOLAR'],
  seedCav:[0x22e8ff,'ESPORO ABISSAL'],
  marsIron:[0xff7b33,'FERRO MARCIANO'],
  marsRuby:[0xff2255,'CRISTAL RUBI']
};
let items=[],n0=0;
function buildItemMesh(t){
  const g=new THREE.Group(),c=ITM[t][0];
  const mat=new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:t=='scrap'||t=='ammo'?.08:.3,metalness:.55,roughness:.35});
  const dark=new THREE.MeshStandardMaterial({color:0x243040,metalness:.7,roughness:.3});
  if(t=='o2'){
    const tank=new THREE.Mesh(new THREE.CylinderGeometry(.26,.26,.82,12),mat);
    const cap=new THREE.Mesh(new THREE.SphereGeometry(.26,12,8),dark);cap.position.y=.41;
    const band=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.12,12),dark);band.position.y=-.15;
    g.add(tank,cap,band);
  }else if(t=='log'){
    const pad=new THREE.Mesh(new THREE.BoxGeometry(.55,.7,.08),dark);pad.rotation.x=-.25;
    const scr=new THREE.Mesh(new THREE.BoxGeometry(.44,.56,.09),mat);scr.rotation.x=-.25;
    const rg2=new THREE.Mesh(new THREE.TorusGeometry(.48,.03,6,24),new THREE.MeshBasicMaterial({color:c}));rg2.rotation.x=1.2;
    g.add(pad,scr,rg2);
  }else if(t=='scrap'){
    const p1=new THREE.Mesh(new THREE.BoxGeometry(.55,.12,.38),mat);p1.rotation.set(.3,.4,.2);
    const p2=new THREE.Mesh(new THREE.TorusGeometry(.22,.06,6,12),dark);p2.position.set(.12,.14,0);
    g.add(p1,p2);
  }else if(t=='ammo'){
    const box=new THREE.Mesh(new THREE.BoxGeometry(.64,.36,.4),dark);
    const stripe=new THREE.Mesh(new THREE.BoxGeometry(.66,.1,.42),mat);
    g.add(box,stripe);
  }else if(t=='cry'){
    for(let i=0;i<3;i++){const sp=new THREE.Mesh(new THREE.ConeGeometry(.18-i*.03,.75-i*.15,5),mat);sp.position.set((i-1)*.18,0,(i%2-.5)*.14);sp.rotation.z=(i-1)*.25;g.add(sp)}
  }else if(t=='met'){
    const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.42,0),mat);g.add(rock);
  }else if(t=='dark'){
    const orb=new THREE.Mesh(new THREE.SphereGeometry(.34,12,12),new THREE.MeshBasicMaterial({color:0x090014}));
    const rgD=new THREE.Mesh(new THREE.TorusGeometry(.5,.05,6,20),new THREE.MeshBasicMaterial({color:0xd844ff}));rgD.rotation.x=1.1;g.add(orb,rgD);
  }else if(t=='spore'||t=='pearl'||t=='seedBio'||t=='seedCav'){
    const sp=new THREE.Mesh(new THREE.SphereGeometry(.32,12,12),mat);
    const rgS=new THREE.Mesh(new THREE.TorusGeometry(.46,.04,6,18),new THREE.MeshBasicMaterial({color:c}));rgS.rotation.x=Math.PI/2;g.add(sp,rgS);
  }else if(t=='obsidian'||t=='solarGlass'||t=='seedObs'){
    const oct=new THREE.Mesh(new THREE.OctahedronGeometry(.38,0),mat);g.add(oct);
  }else{
    const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(.26,.08,36,8),mat);
    const ringK=new THREE.Mesh(new THREE.TorusGeometry(.44,.03,6,24),new THREE.MeshBasicMaterial({color:0xffd34a}));
    g.add(knot,ringK);
  }
  return g;
}
function addItem(t,x,z){
  const m=buildItemMesh(t);
  const y=H(x,z)+.9;m.position.set(x,y,z);m.userData={t,y,i:n0++};
  if(t=='o2'||t=='log'||t=='key'){const h=halo(ITM[t][0]);h.material.opacity=.45;h.scale.setScalar(1.6);m.add(h)}
  const s=lbl(ITM[t][1],ITM[t][0]);s.position.y=1.45;m.add(s);m.userData.s=s;
  S.add(m);items.push(m);
}
const spawnN=(t,n,m)=>{for(let i=0;i<n;i++){const p=rp(m);addItem(t,p.x,p.z)}};
spawnN('o2',34,195);spawnN('log',14,190);spawnN('scrap',42,195);spawnN('ammo',20,195);

const LOC=[{x:118,z:108},{x:-122,z:102},{x:116,z:-142}];
const stM=new THREE.MeshStandardMaterial({color:0x6a6e74,flatShading:true});
const blk=(w,h,d,x,z,m,ry)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m||stM);o.position.set(x,H(x,z)+h/2,z);o.rotation.y=ry||0;o.castShadow=o.receiveShadow=true;S.add(o);return o};
[[-8,-6,12,4],[7,-7,8,3],[-7,8,10,2.5],[9,6,6,5]].forEach(([a,b,w,h])=>{blk(w,h,1,118+a,108+b,0,a*.2);colliders.push({x:118+a,z:108+b,r:2.2})});
{blk(1.4,2,.6,118,108,new THREE.MeshStandardMaterial({color:0x223344,emissive:0x3aa0ff,emissiveIntensity:.8}));const l=new THREE.PointLight(0x3aa0ff,1.2,14);l.position.set(118,H(118,108)+3,108);S.add(l)}
for(let i=0;i<10;i++){const a=i*.63,x=-122+Math.cos(a)*9,z=102+Math.sin(a)*9,c=new THREE.Mesh(new THREE.ConeGeometry(.9+i%3*.3,3+i%4,5),new THREE.MeshStandardMaterial({color:0xb06bff,emissive:0xb06bff,emissiveIntensity:.25}));c.position.set(x,H(x,z)+1.5,z);S.add(c)}
{const l=new THREE.PointLight(0xb06bff,2,30);l.position.set(-122,H(-122,102)+4,102);S.add(l)}
[[-3,0],[3,2],[0,-3],[2,4],[-4,3]].forEach(([a,b])=>addItem('cry',-122+a,102+b));
{const w=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.8,9,10),new THREE.MeshStandardMaterial({color:0x8a8f96,flatShading:true}));w.rotation.z=1.4;w.rotation.y=.6;w.position.set(116,H(116,-142)+2,-142);w.castShadow=true;S.add(w);colliders.push({x:116,z:-142,r:3.5})}
[[3,2,'ammo'],[-3,2,'ammo'],[4,-3,'o2'],[-4,-3,'o2'],[0,5,'scrap'],[2,-5,'scrap'],[-2,4,'scrap'],[6,0,'ammo']].forEach(([a,b,t])=>addItem(t,116+a,-142+b));
// v48: As 3 Chaves da Cratera agora são protegidas pelos 3 Guardiões (Colosso, Sentinela e Espectro)!
addItem('cry',CAVE_HUB.x+4,CAVE_HUB.z);addItem('cry',CAVE_HUB.x-4,CAVE_HUB.z);addItem('met',CAVE_HUB.x,CAVE_HUB.z-4);
// === NOVOS PONTOS DE INTERESSE DO MAPA (v16): OBSERVATÓRIO, SONDA CAÍDA & 3 OBELISCOS ===
const POIS_V16=[
  {name:'Observatório Lunar',x:-26,z:-152,col:'#4fd1ff'},
  {name:'Sonda Orbital Caída',x:166,z:-34,col:'#ffd34a'}
];
// Observatório Lunar (domo rachado + telescópio gigante)
{const ox=-26,oz=-152,oy=H(ox,oz),og=new THREE.Group();og.position.set(ox,oy,oz);
 const obBase=new THREE.Mesh(new THREE.CylinderGeometry(4.6,5.1,2.2,14),new THREE.MeshStandardMaterial({color:0x2b3646,roughness:.7}));obBase.position.y=1.1;obBase.castShadow=true;og.add(obBase);
 const obDome=new THREE.Mesh(new THREE.SphereGeometry(4.4,16,10,0,5.2,0,1.45),new THREE.MeshStandardMaterial({color:0x4a5e75,side:THREE.DoubleSide,metalness:.5,roughness:.4}));obDome.position.y=2.2;og.add(obDome);
 const scope=new THREE.Mesh(new THREE.CylinderGeometry(.55,.72,5.6,12),new THREE.MeshStandardMaterial({color:0xdce8f5,emissive:0x4fd1ff,emissiveIntensity:.2,metalness:.7}));scope.position.set(0,4.2,1.2);scope.rotation.x=-.75;og.add(scope);
 const oL=new THREE.PointLight(0x4fd1ff,1.5,24);oL.position.set(0,4.5,0);og.add(oL);
 const oLbl=lbl('OBSERVATÓRIO HELIOS',0x4fd1ff);oLbl.position.y=7.2;og.add(oLbl);
 S.add(og);colliders.push({x:ox,z:oz,r:4.5});
 [[5,2,'log'],[-5,3,'cry'],[4,-5,'ammo'],[-4,-4,'o2'],[6,0,'scrap']].forEach(([a,b,t])=>addItem(t,ox+a,oz+b));
}
// Sonda Orbital Caída (satélite com painéis solares quebrados)
{const sx=166,sz=-34,sy=H(sx,sz),sg=new THREE.Group();sg.position.set(sx,sy,sz);
 const sCore=new THREE.Mesh(new THREE.OctahedronGeometry(1.6,1),new THREE.MeshStandardMaterial({color:0xc89a2c,metalness:.75,roughness:.3}));sCore.position.y=1.3;sCore.castShadow=true;sg.add(sCore);
 for(const dir of[-1,1]){const wing=new THREE.Mesh(new THREE.BoxGeometry(3.8,.1,1.4),new THREE.MeshStandardMaterial({color:0x1b3a70,emissive:0x102a55,emissiveIntensity:.4}));wing.position.set(dir*3.2,1.1,0);wing.rotation.z=dir*.38;sg.add(wing)}
 const sL=new THREE.PointLight(0xffd34a,1.4,20);sL.position.y=2.8;sg.add(sL);
 const sLbl=lbl('SONDA ORBITAL CAÍDA',0xffd34a);sLbl.position.y=4.2;sg.add(sLbl);
 S.add(sg);colliders.push({x:sx,z:sz,r:2.1});
 [[3,3,'log'],[-3,2,'scrap'],[3,-3,'ammo'],[0,4,'cry']].forEach(([a,b,t])=>addItem(t,sx+a,sz+b));
}
// 3 Obeliscos Antigos da Ressonância (escaneáveis com [E] para revelar história antiga)
const OBELISKS=[
  {id:0,name:'Obelisco do Norte',x:96,z:-176,scanned:false,lore:'<b>Obelisco I — O Primeiro Eco:</b> Símbolos anteriores à humanidade descrevem Kerberos como uma "semente adormecida" lançada para guardar memórias de mundos extintos.'},
  {id:1,name:'Obelisco da Anomalia',x:-162,z:76,scanned:false,lore:'<b>Obelisco II — A Falha Gravitacional:</b> A gravidade ao redor se curva em espiral. As inscrições alertam: "Quem perfura a casca acorda o sonho, mas o sonho não sabe distinguir amigos de invasores."'},
  {id:2,name:'Obelisco do Abismo',x:48,z:172,scanned:false,lore:'<b>Obelisco III — O Pacto do Pulso:</b> O pulso de 22 segundos não é um ataque — é um farol. Marek não foi destruído pela cratera; ele tentou responder ao chamado sozinho.'}
];
for(const ob of OBELISKS){
  const og=new THREE.Group();og.position.set(ob.x,H(ob.x,ob.z),ob.z);
  const mon=new THREE.Mesh(new THREE.BoxGeometry(1.1,5.2,1.1),new THREE.MeshStandardMaterial({color:0x1a1228,emissive:0x7a22cc,emissiveIntensity:.55,metalness:.6,roughness:.25}));mon.position.y=2.6;mon.castShadow=true;og.add(mon);
  const ringO=new THREE.Mesh(new THREE.TorusGeometry(1.45,.07,6,24),new THREE.MeshBasicMaterial({color:0xc66bff}));ringO.rotation.x=Math.PI/2;ringO.position.y=3.4;og.add(ringO);
  const oLbl=lbl(ob.name.toUpperCase()+' [E] ESCANEAR',0xc66bff);oLbl.position.y=6.1;og.add(oLbl);
  S.add(og);colliders.push({x:ob.x,z:ob.z,r:1.1});
  ob.g=og;ob.ring=ringO;ob.lbl=oLbl;
}

// === 1. DIMENSÃO DO PULSO (FENDA + ARENA ESPELHADA + CHEFE ECO DE VEGA) (v18) ===
const PULSE_RIFT={x:-102,z:-102,vx:-760,vz:760};
{const rx=PULSE_RIFT.x,rz=PULSE_RIFT.z,ry=H(rx,rz);
 const rg3=new THREE.Group();rg3.position.set(rx,ry,rz);
 const rOut=new THREE.Mesh(new THREE.TorusGeometry(2.1,.16,8,32),new THREE.MeshBasicMaterial({color:0xd844ff}));rOut.position.y=2.3;
 const rIn=new THREE.Mesh(new THREE.CircleGeometry(1.9,24),new THREE.MeshBasicMaterial({color:0x1b0430,transparent:true,opacity:.78,side:THREE.DoubleSide}));rIn.position.y=2.3;
 const rL=new THREE.PointLight(0xd844ff,2.2,26);rL.position.y=2.6;
 const rLbl=lbl('FENDA DO PULSO [E] ENTRAR',0xd844ff);rLbl.position.y=4.9;
 rg3.add(rOut,rIn,rL,rLbl);S.add(rg3);PULSE_RIFT.ring=rOut;
 // Arena Espelhada
 const ar=new THREE.Group();ar.position.set(PULSE_RIFT.vx,0,PULSE_RIFT.vz);
 const fl=new THREE.Mesh(new THREE.CylinderGeometry(28,28,.6,32),new THREE.MeshStandardMaterial({color:0x140624,emissive:0x2b0a4d,emissiveIntensity:.5,roughness:.5}));fl.position.y=-.3;ar.add(fl);
 const arRing=new THREE.Mesh(new THREE.TorusGeometry(26,.25,8,48),new THREE.MeshBasicMaterial({color:0xd844ff}));arRing.rotation.x=Math.PI/2;arRing.position.y=.2;ar.add(arRing);
 for(let i=0;i<8;i++){const a=i*.785;const plP=new THREE.Mesh(new THREE.ConeGeometry(1.1,6.5,5),new THREE.MeshStandardMaterial({color:0x2b0848,emissive:0xc644ff,emissiveIntensity:.7}));plP.position.set(Math.cos(a)*20,3.2,Math.sin(a)*20);ar.add(plP)}
 const exP=new THREE.Mesh(new THREE.TorusGeometry(1.6,.12,8,24),new THREE.MeshBasicMaterial({color:0x55ff99}));exP.position.set(0,2,18);ar.add(exP);
 const exLbl=lbl('PORTAL DE SAÍDA [E]',0x55ff99);exLbl.position.set(0,4.2,18);ar.add(exLbl);
 const arL=new THREE.PointLight(0xd844ff,2.4,60);arL.position.set(0,12,0);ar.add(arL);
 ar.visible=false;window._hubGroups.pulseArena=ar;S.add(ar);
 // Matéria Escura e cristais garantidos na Dimensão do Pulso
 addItem('dark',PULSE_RIFT.vx+10,PULSE_RIFT.vz-4);
 addItem('cry',PULSE_RIFT.vx-10,PULSE_RIFT.vz-4);
 addItem('cry',PULSE_RIFT.vx+6,PULSE_RIFT.vz+8);
}

// === 3. NAVE MERCANTE "HORIZONTE" (v18) ===
const MERCH={x:B.x+20,z:B.z+12,y:60};
{const mg=new THREE.Group();
 const mHull=new THREE.Mesh(new THREE.CylinderGeometry(2.6,3.2,2.4,12),new THREE.MeshStandardMaterial({color:0x2a3b4e,metalness:.7,roughness:.3}));mHull.position.y=1.6;mHull.castShadow=true;
 const mBand=new THREE.Mesh(new THREE.CylinderGeometry(3.3,3.3,.4,12),new THREE.MeshBasicMaterial({color:0xffd34a}));mBand.position.y=1.6;
 const mDome=new THREE.Mesh(new THREE.SphereGeometry(2.2,14,10,0,6.28,0,1.57),new THREE.MeshStandardMaterial({color:0x4fd1ff,emissive:0x1b6ca8,emissiveIntensity:.7}));mDome.position.y=2.8;
 const mThr=new THREE.Mesh(new THREE.ConeGeometry(1.8,4.2,12),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));mThr.rotation.x=Math.PI;mThr.position.y=-1.4;
 const mLbl=lbl('NAVE MERCANTE HORIZONTE [E]',0xffd34a);mLbl.position.y=5.6;
 const mL=new THREE.PointLight(0xffd34a,1.8,28);mL.position.y=4;
 mg.add(mHull,mBand,mDome,mThr,mLbl,mL);mg.position.set(MERCH.x,60,MERCH.z);mg.visible=false;S.add(mg);
 MERCH.g=mg;MERCH.thr=mThr;MERCH.lbl=mLbl;
}


// === NOVO BIOMA: FISSURA VULCÂNICA (RIOS DE LAVA & GÊISERES DE FOGO) (v20) ===
const LAVA_POOLS=[{x:0,z:136,rx:11,rz:6},{x:-28,z:162,rx:9.5,rz:7},{x:24,z:178,rx:10.5,rz:6.5}];
const FIRE_GEYSERS=[{x:-36,z:128,ph:0},{x:32,z:132,ph:1.8},{x:-24,z:192,ph:3.5},{x:28,z:158,ph:5.1}];
const lavaMats=[];
for(const lp of LAVA_POOLS){
  const lMat=new THREE.MeshBasicMaterial({color:0xff4d0a,transparent:true,opacity:.92});
  const pool=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.14,18),lMat);
  pool.scale.set(lp.rx,1,lp.rz);pool.position.set(lp.x,H(lp.x,lp.z)+.12,lp.z);
  S.add(pool);lavaMats.push(lMat);
  const glowL=new THREE.PointLight(0xff5511,1.8,26);glowL.position.set(lp.x,H(lp.x,lp.z)+2.8,lp.z);S.add(glowL);
}
for(const fg of FIRE_GEYSERS){
  const gy=H(fg.x,fg.z),gg=new THREE.Group();gg.position.set(fg.x,gy,fg.z);
  const cone=new THREE.Mesh(new THREE.CylinderGeometry(.9,1.7,.9,10),new THREE.MeshStandardMaterial({color:0x2b1814,emissive:0x661a00,emissiveIntensity:.5,flatShading:true}));cone.position.y=.45;
  const jet=new THREE.Mesh(new THREE.ConeGeometry(1.15,7.5,10,1,true),new THREE.MeshBasicMaterial({color:0xff7722,transparent:true,opacity:.65,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  jet.rotation.x=Math.PI;jet.position.y=4.2;jet.visible=false;
  gg.add(cone,jet);S.add(gg);fg.jet=jet;fg.active=false;
}
[[-42,142,'cry'],[38,146,'scrap'],[-8,126,'ammo'],[12,196,'cry'],[-36,184,'scrap'],[36,186,'o2']].forEach(([x,z,t])=>addItem(t,x,z));

[[118,96],[-124,94],[108,-132],[-102,-106]].forEach(([a,b])=>addItem('log',a,b));
const N0=n0;

const veins=[],RZ=[{x:-74,z:78,r:18},{x:84,z:-62,r:18}];
function mkVein(t,x,z){
  const g=new THREE.Group();g.position.set(x,H(x,z),z);
  const col=t=='ferro'?0xffaa66:t=='plant'?0x3affb0:t=='spore'?0x33ffd6:t=='obs'?0x6e44ff:t=='glass'?0x9ff8ff:t=='mIron'?0xff7722:t=='mRuby'?0xff2255:0xb06bff;
  // Base rochosa esculpida (v24)
  const rBase=new THREE.Mesh(rockGeos[0],rockMats.plainDark);
  rBase.scale.set(1.15,.55,1.15);rBase.position.y=.22;rBase.castShadow=rBase.receiveShadow=true;g.add(rBase);
  const ores=[];
  if(t=='ferro'){
    const mIron=new THREE.MeshStandardMaterial({color:0x8c7060,map:rockTex,emissive:0xff6611,emissiveIntensity:.55,metalness:.68,roughness:.35,flatShading:true});
    const core=new THREE.Mesh(rockGeos[1],mIron);core.scale.set(.85,.82,.85);core.position.y=.78;core.castShadow=true;g.add(core);
    for(let i=0;i<5;i++){
      const a=i*1.256;
      const nug=new THREE.Mesh(new THREE.OctahedronGeometry(.26,0),new THREE.MeshStandardMaterial({color:0xffbb77,emissive:0xff5500,emissiveIntensity:.85,metalness:.8,roughness:.2}));
      nug.position.set(Math.cos(a)*.62,.65+(i%2)*.28,Math.sin(a)*.62);nug.rotation.set(i,a,0);g.add(nug);ores.push(nug);
    }
  }else if(t=='plant'){
    const mStem=new THREE.MeshStandardMaterial({color:0x1b7a52,emissive:0x105538,emissiveIntensity:.55,roughness:.4});
    const mBulb=new THREE.MeshStandardMaterial({color:0x55ffbb,emissive:0x3affb0,emissiveIntensity:.95,roughness:.2});
    for(let i=0;i<5;i++){
      const a=i*1.256,h=.95+(i%3)*.32;
      const st=new THREE.Mesh(new THREE.CylinderGeometry(.07,.13,h,6),mStem);
      st.position.set(Math.cos(a)*.42,h*.5+.15,Math.sin(a)*.42);st.rotation.set(Math.sin(a)*.25,0,-Math.cos(a)*.25);g.add(st);
      const bl=new THREE.Mesh(new THREE.OctahedronGeometry(.22,0),mBulb);
      bl.position.set(Math.cos(a)*.56,h+.22,Math.sin(a)*.56);g.add(bl);ores.push(bl);
    }
  }else{
    const mCry=new THREE.MeshStandardMaterial({color:0xc988ff,emissive:0x9b30ff,emissiveIntensity:.75,metalness:.25,roughness:.18,flatShading:true});
    for(let i=0;i<5;i++){
      const a=i*1.256,rad=i===0?0:.48,h=i===0?2.15:1.25+(i%2)*.4;
      const c=new THREE.Mesh(new THREE.ConeGeometry(i===0?.36:.24,h,5),mCry);
      c.position.set(Math.cos(a)*rad,h*.5+.12,Math.sin(a)*rad);c.rotation.set(Math.sin(a)*.22,a,-Math.cos(a)*.22);c.castShadow=true;g.add(c);ores.push(c);
    }
  }
  const pRing=new THREE.Mesh(new THREE.RingGeometry(1.15,1.42,24),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));
  pRing.rotation.x=-Math.PI/2;pRing.position.y=.1;g.add(pRing);
  const s=lbl(t=='ferro'?'VEIO DE FERRO [M]':t=='plant'?'PLANTA DE CRISTAL [M]':t=='spore'?'COLÔNIA DE ESPOROS [M]':t=='obs'?'VEIO DE OBSIDIANA [M]':t=='glass'?'CRISTAL DE VIDRO SOLAR [M]':t=='mIron'?'FERRO MARCIANO [M]':t=='mRuby'?'CRISTAL RUBI [M]':'VEIO DE CRISTAL [M]',col);s.position.y=3.1;g.add(s);S.add(g);
  const mhp=t=='plant'?.8:2.5;
  veins.push({t,g,hp:mhp,maxHp:mhp,gr:1,s,pRing,col,ores});
}
for(const z of RZ){
  const c=new THREE.Mesh(new THREE.CylinderGeometry(z.r,z.r,10,24,1,true),new THREE.MeshBasicMaterial({color:0x66ff44,transparent:true,opacity:.05,side:THREE.DoubleSide,fog:false}));c.position.set(z.x,H(z.x,z.z)+5,z.z);S.add(c);
  const l=new THREE.PointLight(0x66ff44,1.6,34);l.position.set(z.x,H(z.x,z.z)+4,z.z);S.add(l);
  for(let i=0;i<3;i++){const a=i*2.1;mkVein('cristal',z.x+Math.cos(a)*6,z.z+Math.sin(a)*6)}
}
mkVein('ferro',22,6);mkVein('cristal',16,12);
for(let i=0;i<14;i++){const p=rp(215);mkVein('ferro',p.x,p.z)}
for(let i=0;i<14;i++){const p=rp(215);mkVein('cristal',p.x,p.z)}
for(let i=0;i<14;i++){const p=rp(215);mkVein('plant',p.x,p.z)}
// === BIOMA NOVO 1: FLORESTA BIOLUMINESCENTE (TRAMPOLINS, BAÚS SUSPENSOS, NUVENS DE ESPOROS) (v45) ===
const BIO_BOUNCE=[],BIO_CHESTS=[],BIO_CLOUDS=[];
{
  const mStem=new THREE.MeshStandardMaterial({color:0x1b3b4b,emissive:0x0a2838,emissiveIntensity:.4,roughness:.6});
  const mCap1=new THREE.MeshStandardMaterial({color:0x33ffd6,emissive:0x10ccaa,emissiveIntensity:.85,roughness:.25});
  const mCap2=new THREE.MeshStandardMaterial({color:0x55aaff,emissive:0x1866ee,emissiveIntensity:.85,roughness:.25});
  const mCap3=new THREE.MeshStandardMaterial({color:0xb855ff,emissive:0x7722cc,emissiveIntensity:.85,roughness:.25});
  const mBounce=new THREE.MeshStandardMaterial({color:0x55ff99,emissive:0x22ee77,emissiveIntensity:1.1,roughness:.2});
  const caps=[mCap1,mCap2,mCap3];
  for(let i=0;i<34;i++){
    const mx=176+(i*43)%154,mz=98+((i*67)%205),my=H(mx,mz);
    const h=3.8+(i%4)*1.9,r=1.8+(i%3)*1.1;
    const mg=new THREE.Group();mg.position.set(mx,my,mz);
    const st=new THREE.Mesh(new THREE.CylinderGeometry(.32,.52,h,8),mStem);st.position.y=h/2;st.castShadow=true;mg.add(st);
    const cap=new THREE.Mesh(new THREE.SphereGeometry(r,14,10,0,6.28,0,1.45),caps[i%3]);cap.scale.y=.52;cap.position.y=h;mg.add(cap);
    if(i%4===0){const gl=new THREE.PointLight(i%3===0?0x33ffd6:0x55aaff,1.4,24);gl.position.y=h+.8;mg.add(gl)}
    S.add(mg);colliders.push({x:mx,z:mz,r:.55});
  }
  // 5 Cogumelos Trampolim (pule em cima para voar até os Baús Suspensos!)
  [[192,138],[236,188],[278,242],[214,254],[294,154]].forEach(([bx,bz],idx)=>{
    const by=H(bx,bz),bg=new THREE.Group();bg.position.set(bx,by,bz);
    const st=new THREE.Mesh(new THREE.CylinderGeometry(.55,.8,1.5,10),mStem);st.position.y=.75;bg.add(st);
    const cp=new THREE.Mesh(new THREE.CylinderGeometry(2.1,1.8,.55,14),mBounce);cp.position.y=1.65;bg.add(cp);
    const rg=new THREE.Mesh(new THREE.TorusGeometry(2.2,.08,6,22),new THREE.MeshBasicMaterial({color:0x9fffe8}));rg.rotation.x=Math.PI/2;rg.position.y=1.9;bg.add(rg);
    const lb=lbl('COGUMELO TRAMPOLIM',0x55ff99);lb.position.y=2.9;bg.add(lb);
    S.add(bg);BIO_BOUNCE.push({x:bx,z:bz,y:by+1.8,m:cp});
    // 3 Baús Suspensos em plataformas elevadas ao lado dos 3 primeiros trampolins
    if(idx<3){
      const px=bx+6.5,pz=bz+3.5,py=H(px,pz)+9.5;
      const pg=new THREE.Group();pg.position.set(px,py,pz);
      const plat=new THREE.Mesh(new THREE.CylinderGeometry(3.2,2.6,.45,14),mCap1);pg.add(plat);
      const box=new THREE.Mesh(new THREE.BoxGeometry(1.5,1.0,1.1),new THREE.MeshStandardMaterial({color:0xffd34a,emissive:0xff8800,emissiveIntensity:.7,metalness:.6}));box.position.y=.75;pg.add(box);
      const cl=lbl('BAÚ SUSPENSO [E]',0xffd34a);cl.position.y=2.2;pg.add(cl);
      S.add(pg);BIO_CHESTS.push({x:px,z:pz,y:py,open:false,box,lbl:cl});
    }
  });
  // Nuvens de Esporos (O2 = recarrega oxigênio | slow = gás lento)
  [[210,156,'o2'],[266,196,'o2'],[232,232,'slow'],[286,192,'slow'],[196,218,'slow']].forEach(([cx,cz,kind])=>{
    const cy=H(cx,cz),col=kind==='o2'?0x33ffd6:0xc6ff33;
    const cl=new THREE.Mesh(new THREE.SphereGeometry(5.2,12,10),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.14,depthWrite:false}));
    cl.scale.y=.42;cl.position.set(cx,cy+1.6,cz);S.add(cl);
    BIO_CLOUDS.push({x:cx,z:cz,r:5.2,kind,m:cl});
  });
  // Veios exclusivos de Esporo Luminoso + itens exclusivos (sem genéricos!)
  [[202,126],[258,154],[292,226],[218,262],[248,284]].forEach(([vx,vz])=>mkVein('spore',vx,vz));
  [[196,144,'spore'],[242,202,'spore'],[276,132,'spore'],[302,256,'spore'],[226,184,'seedBio']].forEach(([ix,iz,t])=>addItem(t,ix,iz));
}

// === BIOMA NOVO 2: CÂNION DE OBSIDIANA / DESERTO DE VIDRO (ARCOS, REFLETORES, VENTO DE VIDRO) (v45) ===
const OBS_ARCHES=[{x:-208,z:134,r:9.5},{x:-268,z:206,r:9.5},{x:-222,z:264,r:9.5}];
const GLASS_CRYSTALS=[];
{
  const mObs=new THREE.MeshStandardMaterial({color:0x161822,metalness:.65,roughness:.28,flatShading:true});
  const mGlass=new THREE.MeshStandardMaterial({color:0xa8eeff,emissive:0x226688,emissiveIntensity:.55,metalness:.92,roughness:.08,transparent:true,opacity:.82,flatShading:true});
  [[-208,134,.3],[-268,206,-.4],[-222,264,.8]].forEach(([ax,az,ry])=>{
    const ag=new THREE.Group();ag.position.set(ax,H(ax,az),az);ag.rotation.y=ry;
    const arch=new THREE.Mesh(new THREE.TorusGeometry(9.5,1.8,7,18,Math.PI),mObs);arch.castShadow=true;ag.add(arch);
    const shL=lbl('ABRIGO: ARCO DE OBSIDIANA',0xc66bff);shL.position.y=10.2;ag.add(shL);
    S.add(ag);
  });
  for(let i=0;i<30;i++){
    const ox=-176-((i*47)%154),oz=98+((i*67)%205),oy=H(ox,oz);
    const isG=i%2===0,h=isG?(2.8+(i%3)*1.8):(5.5+(i%4)*2.5);
    const m=new THREE.Mesh(isG?new THREE.OctahedronGeometry(1.1+(i%3)*.4,0):new THREE.BoxGeometry(2.6,h,2.2),isG?mGlass:mObs);
    m.position.set(ox,oy+h/2,oz);m.rotation.y=i*.7;m.castShadow=true;S.add(m);
    if(!isG)colliders.push({x:ox,z:oz,r:1.7});
    else GLASS_CRYSTALS.push({x:ox,z:oz,y:oy+h/2,r:2.0,m});
  }
  // Veios exclusivos de Obsidiana e Vidro Solar + itens exclusivos
  [[-196,144,'obs'],[-254,186,'glass'],[-290,242,'obs'],[-212,252,'glass'],[-244,224,'obs']].forEach(([vx,vz,t])=>mkVein(t,vx,vz));
  [[-202,158,'obsidian'],[-272,216,'solarGlass'],[-246,126,'obsidian'],[-298,268,'solarGlass'],[-226,196,'seedObs']].forEach(([ix,iz,t])=>addItem(t,ix,iz));
  // Recursos exclusivos no Subsolo Vivo (Pérolas Abissais no rio, Relíquia Soterrada nas ruínas, Esporo Abissal)
  [[CAVE_HUB.x+16,CAVE_HUB.z+8,'obs'],[CAVE_HUB.x-16,CAVE_HUB.z-8,'glass'],[CAVE_HUB.x+14,CAVE_HUB.z-16,'spore']].forEach(([vx,vz,t])=>{
    mkVein(t,vx,vz);veins[veins.length-1].g.position.y=0;
  });
  [[CAVE_HUB.x,CAVE_HUB.z-14,'pearl'],[CAVE_HUB.x+1.5,CAVE_HUB.z+2,'pearl'],[CAVE_HUB.x-1.5,CAVE_HUB.z+18,'pearl'],[CAVE_HUB.x-18,CAVE_HUB.z+16,'buriedRelic'],[CAVE_HUB.x-14,CAVE_HUB.z+12,'seedCav']].forEach(([ix,iz,t])=>{
    addItem(t,ix,iz);items[items.length-1].position.y=.9;items[items.length-1].userData.y=.9;
  });
  // Veios e cristais exclusivos de Marte Habitável (Ferro Marciano + Cristal Rubi!)
  [[MARS_HUB.x-28,MARS_HUB.z+14,'mIron'],[MARS_HUB.x-42,MARS_HUB.z-8,'mRuby'],[MARS_HUB.x+36,MARS_HUB.z+16,'mIron'],[MARS_HUB.x+42,MARS_HUB.z-14,'mRuby'],[MARS_HUB.x-32,MARS_HUB.z-34,'mIron'],[MARS_HUB.x+28,MARS_HUB.z-36,'mRuby']].forEach(([vx,vz,t])=>{
    mkVein(t,vx,vz);veins[veins.length-1].g.position.y=0;
  });
  [[MARS_HUB.x-22,MARS_HUB.z+18,'marsIron'],[MARS_HUB.x+32,MARS_HUB.z+22,'marsIron'],[MARS_HUB.x-36,MARS_HUB.z-2,'marsRuby'],[MARS_HUB.x+34,MARS_HUB.z-4,'marsRuby'],[MARS_HUB.x-24,MARS_HUB.z-22,'marsIron'],[MARS_HUB.x+14,MARS_HUB.z-28,'marsRuby']].forEach(([ix,iz,t])=>{
    addItem(t,ix,iz);items[items.length-1].position.y=.9;items[items.length-1].userData.y=.9;
  });
}

// === SCANNER CIENTÍFICO & 8 DESCOBERTAS ESCANEÁVEIS (v44) ===
const SCAN_POIS=[
  {id:'bio1',n:'Cogumelo-Mãe Ancestral',bio:'Floresta Bioluminescente',x:242,z:162,y:null,col:0x33ffd6,done:0,d:'Um fungo colossal que converte radiação lunar em luz fria e oxigênio puro.'},
  {id:'bio2',n:'Fóssil de Criatura Lunar',bio:'Floresta Bioluminescente',x:284,z:236,y:null,col:0x55ffbb,done:0,d:'Ossada mineralizada de um ser antigo que viveu antes de Kerberos congelar.'},
  {id:'bio3',n:'Altar de Esporos',bio:'Floresta Bioluminescente',x:198,z:268,y:null,col:0xb855ff,done:0,d:'Formação natural que libera esporos energéticos usados em reatores biológicos.'},
  {id:'obs1',n:'Arco de Obsidiana',bio:'Cânion de Obsidiana',x:-208,z:134,y:null,col:0xc66bff,done:0,d:'Rocha vulcânica vitrificada de densidade extrema — ideal para blindagem e lâminas.'},
  {id:'obs2',n:'Monólito de Vidro Solar',bio:'Cânion de Obsidiana',x:-270,z:210,y:null,col:0x7fe8ff,done:0,d:'Cristal natural que concentra a luz das estrelas em feixes de energia pura.'},
  {id:'obs3',n:'Sonda Antiga Soterrada',bio:'Cânion de Obsidiana',x:-226,z:272,y:null,col:0xffd34a,done:0,d:'Sonda de reconhecimento anterior à missão Helios-9 com projetos secretos.'},
  {id:'cav1',n:'Rio Subterrâneo Luminescente',bio:'Subsolo Vivo',x:CAVE_HUB.x,z:CAVE_HUB.z+6,y:0,col:0x22e8ff,done:0,d:'Água mineral subterrânea carregada de microrganismos bioluminescentes.'},
  {id:'cav2',n:'Ruína Soterrada do Subsolo',bio:'Subsolo Vivo',x:CAVE_HUB.x-18,z:CAVE_HUB.z+16,y:0,col:0xffd34a,done:0,d:'Estrutura subterrânea construída séculos antes da chegada humana.'}
];
for(const sp of SCAN_POIS){
  const sy=sp.y!==null?sp.y:H(sp.x,sp.z),g=new THREE.Group();g.position.set(sp.x,sy,sp.z);
  const orb=new THREE.Mesh(new THREE.OctahedronGeometry(.65,0),new THREE.MeshBasicMaterial({color:sp.col,wireframe:true}));orb.position.y=1.8;g.add(orb);
  const rg=new THREE.Mesh(new THREE.TorusGeometry(1.1,.05,6,22),new THREE.MeshBasicMaterial({color:sp.col}));rg.rotation.x=Math.PI/2;rg.position.y=.25;g.add(rg);
  const lb=lbl('[SCAN / U] '+sp.n.toUpperCase(),sp.col);lb.position.y=3.1;g.add(lb);
  S.add(g);sp.g=g;sp.orb=orb;sp.rg=rg;sp.lbl=lb;
}
let scanH=false,scanProg=0,scanTgt=null,scanUnl={boots:0,bioRec:0,obsCore:0};
let spore=0,obsidian=0,solarGlass=0,pearl=0,buriedRelic=0,sporeBomb=0,mirrorShield=0,obsHammer=0;
let seeds={bio:0,obs:0,cav:0},ghPlanted={bio:0,obs:0,cav:0};
let glassWindT=0,glassWindWarn=0,glassWindCd=32;
const scanCount=()=>SCAN_POIS.filter(p=>p.done).length;
const scannerMesh=new THREE.Group();scannerMesh.position.set(0,-.52,.22);scannerMesh.visible=false;
{
  const sBody=new THREE.Mesh(new THREE.BoxGeometry(.18,.12,.34),new THREE.MeshStandardMaterial({color:0x1b2b3e,metalness:.75,roughness:.25}));
  const sScr=new THREE.Mesh(new THREE.BoxGeometry(.14,.04,.16),new THREE.MeshBasicMaterial({color:0x00ffff}));sScr.position.set(0,.07,.02);
  const sCone=new THREE.Mesh(new THREE.ConeGeometry(1.4,4.2,14,1,true),new THREE.MeshBasicMaterial({color:0x00ffff,transparent:true,opacity:.26,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  sCone.rotation.x=-Math.PI/2;sCone.position.set(0,0,2.25);
  scannerMesh.add(sBody,sScr,sCone);scannerMesh.userData={cone:sCone};
  armL.add(scannerMesh);
}

// História e textos
const LOGS=[
  "<b>Diário 1 – Cmdt. Marek:</b> Chegamos a Kerberos. Os sensores detectam um pulso sob a crosta, a cada 22 segundos. Como um batimento.",
  "<b>Diário 2 – Dra. Anselmo:</b> As amostras de rocha estão quentes. Pedi que ninguém descesse à cratera. Ainda estou viva perto da caverna de cristais!",
  "<b>Diário 3 – Téc. Okafor:</b> Marek desceu sozinho. Voltou repetindo números: 7, 3, 1, 9. Montei abrigo nas ruínas Helios-9 — me resgate se ouvir isto!",
  "<b>Diário 4 – Dra. Anselmo:</b> A Ressonância da lua afeta a mente: dá percepção sobrenatural, mas acima de 65% cria alucinações.",
  "<b>Diário 5 – Okafor:</b> As Sombras atacam os muros da base e os ninhos da cratera continuam produzindo mais delas.",
  "<b>Diário 6 – Anselmo:</b> O núcleo do reator da nave caiu perto da Nave Abandonada. Leve o Rover para rebocá-lo sem perder velocidade.",
  "<b>Registro – Diretoria Helios:</b> A missão confidencial era descobrir por que o pulso começou quando perfuramos o veio da cratera.",
  "<b>Registro – Dra. Anselmo:</b> O gêiser de gás a noroeste da cratera pode reabastecer a nave, mas o barulho da bomba atrai Sombras.",
  "<b>Registro – Okafor:</b> Alinhar as 3 antenas de comunicação restabelece o sinal de resgate com a Terra.",
  "<b>Registro – Cmdt. Marek (distorcido):</b> Eu desci. Não é uma criatura, é um chamado. Se a sua Ressonância for forte o bastante, você vai entender.",
  "<b>Registro – Vega (você):</b> Posso consertar a nave, salvar a tripulação ou encarar o coração da lua. Cada escolha tem peso.",
  "<b>Diário 7 – Eng. Vega (você):</b> A lua não está morta. Ela está esperando. Mas desta vez nós estamos prontos.",
  "<b>Registro 13 – Observatório Helios:</b> Detectamos três obeliscos que não constavam nos mapas orbitais. Eles emitem a mesma frequência de 22s da cratera.",
  "<b>Registro 14 – Sonda Orbital #4:</b> A transmissão de emergência foi bloqueada pela própria Diretoria Helios antes da queda. Eles sabiam o que havia aqui.",
  "<b>Registro 15 – Dra. Anselmo:</b> Os guardiões de cada bioma — o Colosso, a Sentinela e o Espectro — parecem proteger relíquias que estabilizam o traje.",
  "<b>Registro 16 – Téc. Okafor:</b> Os bunkers subterrâneos Alfa e Ômega ainda têm cofres selados com aço lunar. Só precisamos religar os 3 disjuntores lá embaixo.",
  "<b>Registro 17 – Cmdt. Marek (antes da queda):</b> Se alguém ler isto, não deixe a Diretoria explorar a cratera. Decolem com a equipe ou silenciem o núcleo.",
  "<b>Registro 18 – Arquivo Secreto Helios-9:</b> Projeto LÁZARO: usar a Ressonância de Kerberos como fonte de energia infinita. Custo estimado em vidas: aceitável."
];
const DSC=[
  [118,108,20,'<b>Estação Helios-9:</b> ruínas da base de pesquisa. O terminal pisca (senha no Diário 3) e o Téc. Okafor está abrigado por perto!'],
  [-122,102,20,'<b>Caverna de Cristais (Gravidade Instável):</b> saltos gigantes e cristais vibrantes. A Dra. Anselmo enviou sinal desta área!'],
  [116,-142,18,'<b>Nave Abandonada (Zona Congelada):</b> o frio aqui é extremo. O <b>Núcleo do Reator</b> caiu ao lado dos destroços.'],
  [-155,-155,34,'<b>Interior da Cratera:</b> ninhos pulsantes cercam o coração da lua. Destruí-los enfraquece o chamado.'],
  [-26,-152,18,'<b>Observatório Lunar:</b> o telescópio ainda aponta para os obeliscos antigos. Há registros e cristais espalhados aqui.'],
  [166,-34,18,'<b>Sonda Orbital Caída:</b> destroços de um satélite da Helios-9 com dados confidenciais sobre o bloqueio do sinal.'],
  [0,152,32,'<b>Fissura Vulcânica:</b> calor extremo, rios de lava e gêiseres de fogo! O <b>Titã de Magma</b> guarda o <b>Núcleo Solar</b> nesta região.']
];
const RAD=['<b>Rádio (estática):</b> …vega… você me ouve?…','<b>Rádio:</b> …o pulso está acelerando…','<b>Voz desconhecida:</b> Fique. Aqui você nunca mais fica sozinha.','<b>Rádio (Marek?):</b> …a Ressonância te conecta a mim…','<b>Rádio (Dra. Anselmo):</b> Vega! Olhe para o céu… aquele Cometa azul e dourado está se aproximando rápido demais de Kerberos!','<b>Rádio (Téc. Okafor):</b> Detectei 3 assinaturas térmicas gigantes na órbita criogênica… algo grande chega no dia 18/12!','<b>Rádio (Sinal Desconhecido):</b> …PROTOCOLO SOLSTÍCIO… satélite criogênico em rota de colisão…'];
const KEYM=['<b>Chave 1/3:</b> Gravada com símbolos. O cristal pulsa quente.','<b>Chave 2/3:</b> Sussurros em coro repetem o seu nome.','<b>Chave 3/3:</b> As três chaves se alinham. Desça ao fundo da cratera!'];
const TIPS=['O terminal das ruínas usa a senha 7319. O Téc. Okafor também está lá esperando resgate!','A Dra. Anselmo está perto da caverna a noroeste. Na base, ela restaura vida, O₂ e limpa Ressonância.','O Canhão Tesla (bancada) salta entre 3 Sombras de uma vez.','Acima de 35% de Ressonância, pressione Z (ou PSICO) para soltar um Pulso Psíquico!','Com 70%+ de Ressonância ao derrotar o Marek, você desbloqueia o 4º final secreto.','Na Zona Congelada (norte), use o Traje Térmico ou o Rover aquecido.'];

// Estado do jogo
let _netSync=false;
const pvpBenches=[],mpPings=[],mpDrops=[],mpOutposts=[];
const PVP_SPAWNS=[
  {n:'Posto Alfa (Nordeste)',x:52,z:-46,col:0x4fd1ff},
  {n:'Posto Beta (Sudeste)',x:52,z:46,col:0x55ff99},
  {n:'Posto Gama (Sudoeste)',x:-46,z:52,col:0xffd34a},
  {n:'Posto Ômega (Noroeste)',x:-38,z:-28,col:0xc66bff}
];
const mp={
  on:false,isHost:false,mode:'coop',code:'',myId:'',name:'',
  peer:null,conns:{},peers:{},started:false,
  elim:false,downed:false,downT:0,specIdx:0,
  syncT:0,eSyncT:0,pvpKills:0,dmgDealt:0,startCount:1,status:'Pronto para conectar',
  mySlot:0,myBase:null,gunnerOf:null,pvpZoneR:118,pvpZoneMesh:null,nextEid:1,emoteT:0
};
let logsFound=0,o2=100,en=100,hp=100,scrap=20,ammo=55,dmg=1,playing=false,paused=false,gT=0,pulseT=0,ringT=9,fcd=0,shake=0;
let enemies=[],bul=[],eb=[],temp=100,crys=1,wpn=0,gren=4,shOn=false,shH=false,maxO2=100,spdM=1,built=[],got=new Set(),have=[1,0,0,0,0,0,0,0,0,0,0],solved=false,kp='';
let sk={a:0,r:0,s:0},skp=0,kills=0,ice=0,arm=1,thr=1,rover=null,rid=false,fuel=150,maxFuel=150,vol=.7,sens=1,pt=[],dying=[],gpP=[],gpB=[],gpm=0,mt=0,mi=0;
let baseLv=1,rs=[0,0,0],stash={s:0,c:0},bmode=null,brot=0,pw=[2,0],pc=0,gx=0,gz=0;
let steel=0,radS=0,mineH=false,jetH=false,jh=0,jv=0,jl=0,jf=100,inRad=false;
let tab=0,qi=0,mined=0,rt=90,ri=0,lastB=0,dashT=false,vx=0,vz=0,tvx=0,tvz=0,dcd=0;
let deathMsg=null,tut=3,hudSig='',hudBio='',hudSys='',resShowT=0,bioShowT=0,sysShowT=0;
let stage=0,keys3=0,boss=null,bossDone=false,fx=0,fz=-1,curYaw=0,coyote=0,jBuf=0,dashInv=0,landDip=0,yawV=0,pitV=0,hudT=0,mmT=0,lastObj='',fpsF=0,fpsT=0,lastSunX=999,lastSunZ=999;
const camPos=new THREE.Vector3(6,5,13),camLook=new THREE.Vector3(6,1.4,6),_camTmp=new THREE.Vector3();
let mineCnt=1,bcnCnt=1,mines=[],beacons=[],tpCd=0,hordeMode=false,hordeAuto=false,hordeWaveActive=false,hordeWave=0,baseAlert=0,stepT=0,jetSndT=0,rovSndT=0,trkT=0;
let res=0,psyCd=0,psyUses=0,nestsDead=0,hallucT=12,bonusCr=0;
let evTimer=55,activeEv=null,stormWarn=0,stormT=0,dropPod=null,blackBox=null,bbBeep=0;
let dayT=0,isNight=false,batChg=0,batMax=0,gps=null,tmapOpen=false,cardOpen=false,chillT=0;
let rk={ric:0,vamp:0,drn:0,cryo:0,ovr:0,gho:0,shd:0,mag:0},nextCardK=5,cardStep=7,orbDrones=[];
let rvUp={bump:0,tur:0,turb:0,tank:0},colosso=null,colossoDead=false,slashT=0,slashDir=1,sysOpen=false,takeoff=null;
let bio=0,tonT=0,tonA=0,tonR=0,buffT=0,buffA=0,buffR=0,tonUses=0,lastTon='';
let iceShard=0,spice=0,nectar=0;
let foodInv={ration:1,soup:0,shake:0,stew:0,feast:0,bar:0,broth:0,burger:0,pizza:0,salad:0,coffee:0,noodle:0,smoothie:0};
let foodBuffT=0,foodBuffKind='',train2xT=0,benchSeated=false,seatX=0,seatZ=0;
let crewQuests={anselmo:0,okafor:0};
let gymMini=null,inNoJetZone=false,inHeavyGrav=false,cliffClimbing=false;
let hasScout=false,scoutOn=false,scoutMesh=null,scoutPos=new THREE.Vector3(6,18,6);
let relics={ice:0,bal:0,grav:0,solar:0},sen=null,senDead=false,esp=null,espDead=false,titan=null,titanDead=false,dblJ=0,tacOpen=false,hpBarT=0;
let baseName='HELIOS-9',baseCol='#4fd1ff',vehCol='#d97324',ultMul=1,jetMul=1,mineMul=1,mechRecoil=0,mechRecL=0,mechRecR=0,mechSide=1,mechStompT=0,redAlert=false,redAlertT=0,redAlertCd=0;
let firstPerson=false,autoRover=false,rvMag=0,curBunker=-1,savedOutPos=null,savedOutYaw=0;
let mech=null,inMech=false,meteorOre=0,meteorT=0,meteorSp=0,meteors=[],infAmmoT=0,orbCd=0,orbBeam=null,orbBeamT=0;
let darkMatter=0,bloodT=0,blackHoles=[],inPulseDim=false,ecoBoss=null,ecoDead=false,ecoAura=false,robots=[],merchT=45,merchStay=0,merchState=0;
let bossIntro=null,bossSeen={col:0,sen:0,esp:0,eco:0,b:0,tit:0,lev:0,vance:0,korrath:0,omega:0,korr:0,kraken:0,vex:0,korr2:0,finalBoss:0},lastWpnBar='';
let ult=0,timeFreezeT=0,chipsOwned={homing:0,explosive:0,vamp:0,triple:0},wpnChip=['','','','','','','','','','',''],chipSelWpn=0;
let leviatan=null,leviDead=false,leviArmor=false;
const totScrap=()=>scrap+stash.s,totCrys=()=>crys+stash.c;
function spendScrap(n){const a=Math.min(scrap,n);scrap-=a;stash.s=Math.max(0,stash.s-(n-a))}
function spendCrys(n){const a=Math.min(crys,n);crys-=a;stash.c=Math.max(0,stash.c-(n-a))}
function drawBaseSign(){
  if(!baseAnim)return;
  const x=baseAnim.signCtx,col=redAlert?'#ff4a40':baseCol;
  x.fillStyle='#05101e';x.fillRect(0,0,512,96);
  x.strokeStyle=col;x.lineWidth=4;x.strokeRect(4,4,504,88);
  x.fillStyle=col;x.font='bold 38px system-ui';x.textAlign='center';x.textBaseline='middle';
  x.fillText((redAlert?'ALERTA // ':'ESTAÇÃO ')+(baseName||'HELIOS-9').toUpperCase().slice(0,16),256,50);
  baseAnim.signTex.needsUpdate=true;
}
function applyBaseTheme(){
  if(!baseAnim)return;
  const hex=parseInt((redAlert?'#ff3530':baseCol).slice(1),16);
  baseAnim.rings.forEach(r=>r.material.color.setHex(hex));
  baseAnim.cR1.material.color.setHex(hex);
  baseAnim.cCol.material.emissive.setHex(hex);
  baseAnim.cLight.color.setHex(hex);
  drawBaseSign();
}
const TM={x:118,z:108},pos=new THREE.Vector3(6,0,6);

const shipDoneCount=()=>(reactor.state==2?1:0)+(geyser.state==2?1:0)+(antennas.every(a=>a.done)?1:0);
const crewSavedCount=()=>crew.filter(c=>c.state>=2).length;
drawShipPanel();applyBaseTheme();

// Áudio
let AC;
function snd(f,d,t,v,f2){try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type=t||'square';o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime((v||.08)*vol,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(n+d)}catch(e){}}

let noiseBuf=null;
function getNoiseBuf(){
  if(noiseBuf||!AC)return noiseBuf;
  const len=AC.sampleRate*.6,buf=AC.createBuffer(1,len,AC.sampleRate),data=buf.getChannelData(0);
  for(let i=0;i<len;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/len,1.5);
  return noiseBuf=buf;
}
function sndNoise(dur,freq,v){
  try{
    AC=AC||new AudioContext();
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),n=AC.currentTime;
    s.buffer=getNoiseBuf();f.type='lowpass';f.frequency.setValueAtTime(freq||900,n);f.frequency.exponentialRampToValueAtTime(90,n+dur);
    g.gain.setValueAtTime((v||.18)*vol,n);g.gain.exponentialRampToValueAtTime(.001,n+dur);
    s.connect(f);f.connect(g);g.connect(AC.destination);s.start(n);s.stop(n+dur);
  }catch(e){}
}
function sndBoomHeavy(big){
  snd(big?58:78,big?.75:.5,'sawtooth',big?.28:.2,22);
  snd(big?42:55,big?.65:.4,'sine',big?.32:.22,18);
  sndNoise(big?.55:.38,big?1200:850,big?.26:.18);
}
function triggerBossIntro(key,targetObj,name,sub){
  if(bossSeen[key]||takeoff||!targetObj)return;
  bossSeen[key]=1;
  bossIntro={t:0,dur:2.4,obj:targetObj};
  $('biname').textContent=name;$('bisub').textContent=sub;
  $('bintro').style.display='flex';
  snd(52,.9,'sawtooth',.24,30);sndNoise(.45,500,.16);
}
function selWpn(i){
  if(!have[i])return;
  wpn=i;snd(620,.05,'sine',.05,860);lastWpnBar='';
}


// === SISTEMA DE SUPREMA (ULTIMATE) POR ARMA (v22) ===
const CHIPS_DEF=[
  {id:'homing',n:'Chip Teleguiado',ic:'gps',c:12,cr:2,st:0,bio:0,d:'Seus disparos fazem curva no ar perseguindo automaticamente as Sombras próximas.'},
  {id:'explosive',n:'Chip Explosivo',ic:'flame',c:14,cr:2,st:2,bio:0,d:'Cada impacto gera uma explosão em área que causa dano extra e deixa marca de queimadura.'},
  {id:'vamp',n:'Chip Vampiro',ic:'med',c:10,cr:2,st:0,bio:2,d:'Rouba +3 de vida a cada acerto ou corte, mantendo Vega viva no meio das hordas.'},
  {id:'triple',n:'Chip Tiro Triplo',ic:'wpn',c:16,cr:3,st:4,bio:0,d:'Adiciona +2 tiros em leque (ou +2 saltos no Tesla, +2 chamas no Lança-Chamas e alcance ampliado no Sabre).'}
];
function chipLabel(id){return id=='homing'?'Teleg.':id=='explosive'?'Explos.':id=='vamp'?'Vampiro':id=='triple'?'Triplo':''}
function craftChip(id){
  const ch=CHIPS_DEF.find(x=>x.id===id);if(!ch||chipsOwned[id])return;
  if(totScrap()<ch.c||totCrys()<ch.cr||steel<ch.st||bio<ch.bio)return;
  spendScrap(ch.c);spendCrys(ch.cr);steel-=ch.st;bio-=ch.bio;
  chipsOwned[id]=1;wpnChip[chipSelWpn]=id;
  snd(740,.2,'sine',.11,1380);benchToast(`Forjado e equipado: ${ch.n} em ${WP[chipSelWpn]}!`);renderMenu();
}
function equipChip(id){
  if(!chipsOwned[id])return;
  wpnChip[chipSelWpn]=(wpnChip[chipSelWpn]===id)?'':id;
  snd(620,.08,'sine',.07,980);
  benchToast(wpnChip[chipSelWpn]?`${chipLabel(id)} equipado em ${WP[chipSelWpn]}!`:`Chip removido de ${WP[chipSelWpn]}.`);
  renderMenu();
}
function triggerUlt(){
  if(!playing||paused||scoutOn||takeoff||ult<100)return;
  ult=0;shake=Math.max(shake,.65);
  const baseD=dmg*(1+.25*rk.ovr)*(rs[1]?1.25:1);
  if(wpn==10){
    sndBoomHeavy(true);snd(720,.9,'sawtooth',.24,95);
    spawnShockwave(pos.x,pos.y+1.4,pos.z,26,0xd844ff,.6);
    burst(pos.x,pos.y+1.6,pos.z,0xffd34a,60,18);
    const dv=55*baseD;
    for(const e of enemies)if(!e.userData.dead&&Math.hypot(e.position.x-pos.x,e.position.z-pos.z)<26){
      spawnTracer(pos.x,pos.y+1.6,pos.z,e.position.x,e.position.y+1.6,e.position.z,0xffd34a,true);
      e.userData.hp-=dv;e.userData.fz=3.5;e.userData.fl=1;
      dmgPop(e.position.x,e.position.y+1.5,e.position.z,'FENDA! '+Math.round(dv),'#ffd34a');
      if(e.userData.hp<=0)killE(e);
    }
    hitLeviatanArea(pos.x,pos.z,26,dv);mpHitArea(pos.x,pos.z,26,dv);
    showLog('<b>SUPREMA — COLAPSO DA FENDA!</b> O espaço-tempo rasgou e obliterou todos os inimigos em 26m!');
    return;
  }
  if(wpn==9){
    sndBoomHeavy(true);snd(640,.8,'sine',.22,180);
    spawnShockwave(pos.x,pos.y+1.2,pos.z,20,0x55ffdd,.5);
    burst(pos.x,pos.y+1.5,pos.z,0x55ffdd,50,16);
    const dv=42*baseD;
    for(const e of enemies)if(!e.userData.dead&&Math.hypot(e.position.x-pos.x,e.position.z-pos.z)<22){
      spawnTracer(pos.x,pos.y+1.5,pos.z,e.position.x,e.position.y+1.5,e.position.z,0x55ffdd,true);
      e.userData.hp-=dv;e.userData.fz=3;e.userData.fl=1;
      dmgPop(e.position.x,e.position.y+1.4,e.position.z,'ESTELAR! '+Math.round(dv),'#55ffdd');
      if(e.userData.hp<=0)killE(e);
    }
    hitLeviatanArea(pos.x,pos.z,22,dv);mpHitArea(pos.x,pos.z,22,dv);
    showLog('<b>SUPREMA — SUPERNOVA DE AETHEL!</b> Energia cósmica dos Arquitetos pulverizou a área!');
    return;
  }
  if(wpn==8){
    // Canhão Solar Marciano: CHAMADO SOLAR (5 Meteoros Solares do Céu!)
    sndBoomHeavy(true);snd(520,.7,'sine',.2,110);
    const dv=34*baseD;
    for(let k=0;k<5;k++){
      const a=k*1.256,rad=k===0?0:8.5;
      const tx=pos.x+fx*12+Math.cos(a)*rad,tz=pos.z+fz*12+Math.sin(a)*rad;
      const ty=(curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet==='mars'||curPlanet==='station'||curPlanet==='aethel'||curPlanet==='fenda'||curPlanet==='earth'?0:H(tx,tz));
      spawnTracer(tx,ty+44,tz,tx,ty+.6,tz,0xffaa22,false);
      spawnShockwave(tx,ty+1,tz,8.5,0xff5511,.42);
      burst(tx,ty+1.2,tz,0xffd34a,22,12);addScorch(tx,tz,5.5);
      for(const e of enemies)if(!e.userData.dead&&Math.hypot(e.position.x-tx,e.position.z-tz)<9){
        e.userData.hp-=dv;e.userData.burn=6;e.userData.fl=1;
        dmgPop(e.position.x,e.position.y+1.2,e.position.z,'SOLAR! '+Math.round(dv),'#ffd34a');
        if(e.userData.hp<=0)killE(e);
      }
      hitLeviatanArea(tx,tz,9,dv);mpHitArea(tx,tz,9,dv);
    }
    showLog('<b>SUPREMA — CHAMADO SOLAR!</b> 5 meteoros solares devastaram a área!');
    return;
  }
  if(wpn==7){
    // Martelo Gravitacional: TERREMOTO GRAVITACIONAL 360°
    sndBoomHeavy(true);snd(90,.6,'sawtooth',.24,30);
    spawnShockwave(pos.x,pos.y+1,pos.z,16,0xc66bff,.45);
    burst(pos.x,pos.y+1.2,pos.z,0xffd34a,40,14);
    addScorch(pos.x,pos.z,8);
    const dv=26*baseD*(1+physStr*.2+physArms*.15);
    for(const e of enemies)if(!e.userData.dead){
      const dx=e.position.x-pos.x,dz=e.position.z-pos.z,d=Math.hypot(dx,dz)||1;
      if(d<16){
        e.userData.hp-=dv;e.userData.fl=1;e.userData.fz=2.5;
        e.position.x+=dx/d*12;e.position.z+=dz/d*12;
        dmgPop(e.position.x,e.position.y+1,e.position.z,'TERREMOTO! '+Math.round(dv),'#ffd34a');
        if(e.userData.hp<=0)killE(e);
      }
    }
    hitLeviatanArea(pos.x,pos.z,16,dv);mpHitArea(pos.x,pos.z,16,dv);
    showLog('<b>SUPREMA — TERREMOTO GRAVITACIONAL!</b> Onda de choque colossal arremessou tudo em 360°!');
    return;
  }
  if(wpn==5){
    // Sabre de Plasma: CORTE DIMENSIONAL
    timeFreezeT=2.6;
    snd(220,.4,'sine',.22,1200);sndNoise(.35,2400,.18);
    burst(pos.x,pos.y+1.2,pos.z,0x7fe8ff,36,14);
    for(let k=0;k<4;k++){
      const ringS=new THREE.Mesh(new THREE.RingGeometry(2+k*2.5,2.5+k*2.5,28),new THREE.MeshBasicMaterial({color:0x7fe8ff,transparent:true,opacity:.85,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
      ringS.rotation.x=-Math.PI/2;ringS.position.set(pos.x,pos.y+1.1+k*.15,pos.z);S.add(ringS);
      setTimeout(()=>{S.remove(ringS);ringS.geometry.dispose();ringS.material.dispose()},320+k*70);
    }
    for(const b of eb)b.l=0;
    const dv=24*baseD;
    for(const e of enemies)if(!e.userData.dead&&Math.hypot(e.position.x-pos.x,e.position.z-pos.z)<15){
      e.userData.hp-=dv;e.userData.fl=1;dmgPop(e.position.x,e.position.y+1,e.position.z,'CORTE! '+Math.round(dv),'#7fe8ff');
      if(e.userData.hp<=0)killE(e);
    }
    hitLeviatanArea(pos.x,pos.z,16,dv);mpHitArea(pos.x,pos.z,15,dv);
    showLog('<b>SUPREMA — CORTE DIMENSIONAL!</b> O tempo congelou por 2.6s e tudo em volta foi fatiado!');
  }else if(wpn==4){
    // Canhão Tesla: TEMPESTADE ORBITAL
    sndBoomHeavy(true);snd(820,.5,'sawtooth',.16,180);
    const dv=22*baseD;let hits=0;
    for(const e of enemies)if(!e.userData.dead&&Math.hypot(e.position.x-pos.x,e.position.z-pos.z)<42&&hits<16){
      hits++;
      spawnTracer(e.position.x,e.position.y+38,e.position.z,e.position.x,e.position.y+1,e.position.z,0x9ff8ff,true);
      burst(e.position.x,e.position.y+1,e.position.z,0x7fe8ff,14,8);
      addScorch(e.position.x,e.position.z,2.4);
      e.userData.hp-=dv;e.userData.fz=3.5;e.userData.fl=1;
      dmgPop(e.position.x,e.position.y+1,e.position.z,'RAIO! '+Math.round(dv),'#00ffff');
      if(e.userData.hp<=0)killE(e);
    }
    if(leviatan&&!leviDead&&leviatan.state==='leap'){
      const lh=leviatan.segs[0].m.position;
      spawnTracer(lh.x,lh.y+40,lh.z,lh.x,lh.y,lh.z,0x9ff8ff,true);
      dmgLeviatan(dv*1.5,lh.x,lh.y,lh.z,true);
    }
    showLog('<b>SUPREMA — TEMPESTADE ORBITAL!</b> Raios gigantes caíram do céu em todas as Sombras!');
  }else if(wpn==6){
    // Canhão de Buraco Negro: SUPERNOVA
    snd(52,.9,'sine',.3,22);sndNoise(.6,700,.22);
    const bhG=new THREE.Group();
    const bhCore=new THREE.Mesh(new THREE.SphereGeometry(1.4,16,16),new THREE.MeshBasicMaterial({color:0x05000a}));
    const bhRing=new THREE.Mesh(new THREE.TorusGeometry(2.3,.22,8,28),new THREE.MeshBasicMaterial({color:0xff44ff}));bhRing.rotation.x=Math.PI/2;
    bhG.add(bhCore,bhRing);bhG.position.set(pos.x+fx*8,pos.y+2.2,pos.z+fz*8);S.add(bhG);
    blackHoles.push({g:bhG,ring:bhRing,x:pos.x+fx*8,z:pos.z+fz*8,vx:fx*4,vz:fz*4,t:4.0,supernova:1});
    showLog('<b>SUPREMA — SUPERNOVA!</b> Singularidade colossal sugando o campo de batalha por 4s!');
  }else if(wpn==3){
    // Lança-Chamas: ANEL DE MAGMA
    sndBoomHeavy(true);
    spawnShockwave(pos.x,pos.y+1,pos.z,18,0xff5500,.45);
    for(let i=0;i<24;i++){const a=i*.2618;firePlume(pos.x+Math.cos(a)*2,pos.y+1.1,pos.z+Math.sin(a)*2,Math.cos(a)*16,Math.sin(a)*16)}
    addScorch(pos.x,pos.z,7.5);
    const dv=20*baseD;
    for(const e of enemies)if(!e.userData.dead&&Math.hypot(e.position.x-pos.x,e.position.z-pos.z)<18){
      e.userData.hp-=dv;e.userData.burn=8;e.userData.fl=1;dmgPop(e.position.x,e.position.y+1,e.position.z,'MAGMA! '+Math.round(dv),'#ff6611');
      if(e.userData.hp<=0)killE(e);
    }
    hitLeviatanArea(pos.x,pos.z,18,dv);mpHitArea(pos.x,pos.z,18,dv);
    showLog('<b>SUPREMA — ANEL DE MAGMA!</b> Explosão de fogo em 360° incendiando todas as Sombras!');
  }else if(wpn==2){
    // Rifle: DISPARO RAILGUN ORBITAL
    sndBoomHeavy(true);
    const ex=pos.x+fx*55,ez=pos.z+fz*55;
    spawnTracer(pos.x+fx,pos.y+1.2,pos.z+fz,ex,pos.y+1.2,ez,0x00ffff,false);
    const dv=32*baseD;
    for(const e of enemies)if(!e.userData.dead){
      const rx=e.position.x-pos.x,rz=e.position.z-pos.z,proj=rx*fx+rz*fz,perp=Math.abs(rx*fz-rz*fx);
      if(proj>0&&proj<55&&perp<3.6){e.userData.hp-=dv;e.userData.fl=1;dmgPop(e.position.x,e.position.y+1,e.position.z,'RAILGUN! '+Math.round(dv),'#00ffff');if(e.userData.hp<=0)killE(e)}
    }
    if(leviatan&&!leviDead&&leviatan.state==='leap'){
      for(const seg of leviatan.segs){
        const rx=seg.m.position.x-pos.x,rz=seg.m.position.z-pos.z,proj=rx*fx+rz*fz,perp=Math.abs(rx*fz-rz*fx);
        if(proj>0&&proj<55&&perp<4.2){dmgLeviatan(dv,seg.m.position.x,seg.m.position.y,seg.m.position.z,seg.isCore);break}
      }
    }
    showLog('<b>SUPREMA — RAILGUN ORBITAL!</b> Feixe perfurante colossal atravessou tudo à frente!');
  }else{
    // Blaster / Escopeta: RAJADA HIPER-PLASMA 360°
    sndBoomHeavy(false);
    const cnt=wpn==1?18:24;
    for(let i=0;i<cnt;i++){
      const a=wpn==1?(Math.atan2(fx,fz)+(i-9)*.09):(i*(6.283/cnt));
      const dx=Math.sin(a),dz=Math.cos(a),m=makeShot(wpn==1?'pellet':'rail',dx,dz);
      m.position.set(pos.x+dx,pos.y+1.2,pos.z+dz);
      bul.push({m,vx:dx*58,vz:dz*58,l:1.1,d:7*baseD,col:wpn==1?0xffaa33:0x4fd1ff,ric:1,expl:wpn==1?1:0,homing:1});
    }
    showLog(wpn==1?'<b>SUPREMA — CHUVA INCANDESCENTE!</b>':'<b>SUPREMA — HIPER-PLASMA 360°!</b>');
  }
}

// === MOTOR MUSICAL ORIGINAL DE KERBEROS (4 CAMADAS + 6 FAIXAS) (v25) ===
let mVol=.65,radMode='auto',radTrack=0,curTrack=0,droneG=null,musBus=null,musDel=null,musDelG=null;
const TRACKS=[
  {id:0,n:'Refúgio Helios-9',tag:'Base',bpm:88,col:'#55ff99',d:'Melodia calma e futurista para organizar e construir a estação.'},
  {id:1,n:'Horizonte Lunar',tag:'Exploração',bpm:96,col:'#4fd1ff',d:'Clima espacial misterioso enquanto você explora os biomas de Kerberos.'},
  {id:2,n:'Pulso das Sombras',tag:'Combate',bpm:126,col:'#ff9a2e',d:'Synthwave tenso com baixo acelerado e bateria eletrônica para batalhas.'},
  {id:3,n:'Fúria da Cratera',tag:'Chefe / Alerta',bpm:142,col:'#ff4a40',d:'Tema épico e pesado para Guardiões, Leviatã, Marek e Alerta Vermelho.'},
  {id:4,n:'Silêncio do Vácuo',tag:'Ambiente',bpm:60,col:'#9cc2e6',d:'Desliga a melodia e deixa apenas o som profundo do espaço e os efeitos.'},
  {id:5,n:'Baile Lunar (Tamborzão)',tag:'Secreta / Rover',bpm:130,col:'#ffd34a',d:'Batidão espacial com tamborzão e grave forte — perfeito para dirigir o Rover!'}
];
const _NF=m=>440*Math.pow(2,(m-69)/12);
function initMusBus(){
  if(!AC||musBus)return;
  musBus=AC.createGain();musBus.gain.value=mVol;musBus.connect(AC.destination);
  musDel=AC.createDelay(.6);musDel.delayTime.value=.28;
  musDelG=AC.createGain();musDelG.gain.value=.24;
  musDel.connect(musDelG);musDelG.connect(musDel);musDelG.connect(musBus);
}
function drone(){
  try{
    AC=AC||new AudioContext();if(AC.state==='suspended')AC.resume();
    initMusBus();
    if(droneG)return;
    const o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();
    o.type='sine';o.frequency.value=55;f.type='lowpass';f.frequency.value=110;
    g.gain.value=0;
    o.connect(f);f.connect(g);g.connect(AC.destination);
    o.start();droneG=g;
  }catch(e){}
}
function mNote(midi,dur,type,gain,useEcho,filtHz){
  if(!AC||!musBus||mVol<=.001)return;
  const n=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
  o.type=type||'triangle';o.frequency.setValueAtTime(_NF(midi),n);
  g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(gain,n+.012);
  g.gain.exponentialRampToValueAtTime(.0008,n+dur);
  if(filtHz){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=filtHz;o.connect(f);f.connect(g)}
  else o.connect(g);
  g.connect(musBus);if(useEcho&&musDel)g.connect(musDel);
  o.start(n);o.stop(n+dur+.02);
}
function mKick(punch,volK){
  if(!AC||!musBus||mVol<=.001)return;
  const n=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
  o.type='sine';o.frequency.setValueAtTime(punch||135,n);o.frequency.exponentialRampToValueAtTime(38,n+.13);
  g.gain.setValueAtTime(volK||.28,n);g.gain.exponentialRampToValueAtTime(.001,n+.18);
  o.connect(g);g.connect(musBus);o.start(n);o.stop(n+.2);
}
function mSnare(volS,tone){
  if(!AC||!musBus||mVol<=.001)return;
  const n=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
  s.buffer=getNoiseBuf();if(!s.buffer)return;
  f.type='bandpass';f.frequency.value=tone||1700;
  g.gain.setValueAtTime(volS||.12,n);g.gain.exponentialRampToValueAtTime(.001,n+.11);
  s.connect(f);f.connect(g);g.connect(musBus);s.start(n);s.stop(n+.12);
}
function mTom(freq,volT){
  if(!AC||!musBus||mVol<=.001)return;
  const n=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
  o.type='triangle';o.frequency.setValueAtTime(freq,n);o.frequency.exponentialRampToValueAtTime(freq*.52,n+.11);
  g.gain.setValueAtTime(volT||.22,n);g.gain.exponentialRampToValueAtTime(.001,n+.13);
  o.connect(g);g.connect(musBus);o.start(n);o.stop(n+.14);
}
function getAutoTrack(){
  const bossAct=!!(boss||redAlert||inPulseDim||(leviatan&&leviatan.aggro)||(colosso&&colosso.userData.aggro)||(sen&&sen.userData.aggro)||(esp&&esp.userData.aggro)||(titan&&titan.userData.aggro));
  if(bossAct)return 3;
  if(hordeMode||enemies.some(e=>!e.userData.dead&&Math.hypot(e.position.x-pos.x,e.position.z-pos.z)<26))return 2;
  if(nearB())return 0;
  return 1;
}
function updEqUI(energy){
  const eq=document.getElementById('eqwrap');if(!eq)return;
  const bars=eq.children;
  for(let i=0;i<bars.length;i++){
    const h=curTrack===4||mVol<=.01?3:Math.max(4,Math.min(26,Math.round((energy||.5)*(8+Math.random()*18))));
    bars[i].style.height=h+'px';
  }
}
function mus(dt){
  if(!playing||!AC)return;
  if(!musBus)initMusBus();
  const inRadioUI=!!document.getElementById('eqwrap');
  if(musBus)musBus.gain.value=mVol*((paused&&!inRadioUI)?.55:1);
  if(droneG)droneG.gain.value=(curTrack===4?.018*vol:0);
  const tgt=radMode==='manual'?radTrack:getAutoTrack();
  if(tgt!==curTrack){curTrack=tgt;mi=0;mt=0}
  if(curTrack===4){updEqUI(0);return}
  mt-=dt;if(mt>0)return;
  const tr=TRACKS[curTrack],stepDur=60/tr.bpm/4,st=mi++%16;
  mt=stepDur;
  let eqE=.35;
  if(curTrack===0){
    // 0: Refúgio Helios-9 (Base — acordes suaves + sinos)
    const ch=[[57,60,64,67],[53,57,60,64],[55,59,62,67],[52,55,59,64]][(mi>>4)%4];
    if(st===0){ch.forEach(n=>mNote(n,stepDur*14,'sine',.032,true,900));mNote(ch[0]-12,stepDur*14,'sine',.06,false,300);eqE=.55}
    const mel=[0,-1,2,-1,3,-1,1,-1,2,-1,0,-1,-1,3,-1,-1][st];
    if(mel>=0){mNote(ch[mel%ch.length]+12,stepDur*3.5,'triangle',.045,true,1800);eqE=.65}
  }else if(curTrack===1){
    // 1: Horizonte Lunar (Exploração — pads misteriosos + arpejo espacial)
    const roots=[45,41,43,40],r=roots[(mi>>4)%4];
    if(st===0){mNote(r,stepDur*15,'sine',.075,false,260);mNote(r+12,stepDur*14,'triangle',.028,true,700);mNote(r+19,stepDur*14,'sine',.022,true,900);eqE=.5}
    const arp=[0,7,12,15,12,7,-1,10,0,7,14,12,-1,7,3,-1][st];
    if(arp>=0){mNote(r+12+arp,stepDur*2.6,'triangle',.038,true,1600);eqE=.6}
    if(st%8===0)mKick(95,.09);
  }else if(curTrack===2){
    // 2: Pulso das Sombras (Combate — Synthwave tenso)
    const roots=[45,45,41,43],r=roots[(mi>>4)%4];
    if(st%2===0){mNote(r,stepDur*1.7,'sawtooth',.068,false,420);eqE=.7}
    if(st===0||st===6||st===8||st===14){mKick(145,.22);eqE=.9}
    if(st===4||st===12){mSnare(.11,1800);eqE=.85}
    if(st%2===1)mSnare(.025,6500);
    const ld=[12,-1,15,12,19,-1,17,15,12,-1,15,19,22,-1,19,15][st];
    if(ld>=0)mNote(r+12+ld,stepDur*1.8,'square',.034,true,1500);
  }else if(curTrack===3){
    // 3: Fúria da Cratera (Chefes & Alerta Vermelho — pesado e épico)
    const roots=[40,41,43,38],r=roots[(mi>>4)%4];
    mNote(r+(st%2?12:0),stepDur*1.2,'sawtooth',.075,false,520);
    if(st%4===0||st===14){mKick(165,.28);eqE=1}
    if(st===4||st===12){mSnare(.15,1500);eqE=.95}
    if(st%2===1)mSnare(.035,7000);
    const ld=[0,3,7,12,15,12,7,3,0,6,12,15,18,15,12,6][st];
    mNote(r+12+ld,stepDur*1.3,'sawtooth',.038,true,2100);
  }else if(curTrack===5){
    // 5: Baile Lunar (Tamborzão — batidão espacial 130 BPM!)
    // Padrão clássico de tamborzão (bumbo + surdo/tom sincopado)
    if(st===0||st===6||st===8||st===14){mKick(150,.32);eqE=1}
    if(st===3||st===11){mTom(165,.26);eqE=.9}
    if(st===4||st===12){mTom(125,.24);mSnare(.11,1600);eqE=.95}
    if(st===10||st===15){mTom(210,.16)}
    if(st%2===0)mSnare(.025,7500);
    const bRoots=[38,38,41,43],r=bRoots[(mi>>4)%4];
    if(st===0||st===6||st===10){mNote(r,stepDur*3.2,'sine',.14,false,220)}
    const hook=[12,-1,12,15,-1,17,15,-1,12,-1,19,17,-1,15,12,-1][st];
    if(hook>=0)mNote(r+24+hook,stepDur*1.7,'triangle',.052,true,2400);
  }
  updEqUI(eqE);
}
function setMusVol(v){mVol=+v;SV.mVol=mVol;const inR=!!document.getElementById('eqwrap');if(musBus)musBus.gain.value=mVol*((paused&&!inR)?.55:1);saveShop()}
function setSfxVol(v){vol=+v;SV.vol=vol;saveShop()}
function setRadioMode(m){radMode=m;SV.radMode=m;saveShop();snd(680,.08,'sine',.06,960);if(sysOpen)renderRadio()}
function selectTrack(id){radMode='manual';radTrack=id;curTrack=id;mi=0;mt=0;SV.radMode='manual';SV.radTrack=id;saveShop();snd(720,.08,'sine',.07,1100);if(sysOpen)renderRadio()}
function nextTrackQuick(){
  const nxt=((radMode==='manual'?radTrack:curTrack)+1)%TRACKS.length;
  selectTrack(nxt);
  showLog(`<b>Rádio Helios-9:</b> ${TRACKS[nxt].n} (${TRACKS[nxt].tag})`);
}
function openRadioQuick(){
  if(!playing||cardOpen||takeoff)return;
  if(sysOpen){closeCraft();return}
  openSysUI(renderRadio);
}

// Partículas com Object Pooling (zero vazamento de memória e sem travadinhas)
const pG=new THREE.SphereGeometry(.13,5,5),pMats={},ptPool=[];
let maxPt=touch?65:120;
const getPMat=c=>pMats[c]||(pMats[c]=new THREE.MeshBasicMaterial({color:c}));
function getPMesh(mat){
  let m=ptPool.pop();
  if(m){m.material=mat;m.visible=true;return m}
  m=new THREE.Mesh(pG,mat);S.add(m);return m;
}
function burst(x,y,z,c,n,sp){
  const mat=getPMat(c);
  const cnt=Math.min(n,Math.max(0,maxPt-pt.length));
  for(let i=0;i<cnt;i++){
    const m=getPMesh(mat);m.position.set(x,y,z);m.scale.setScalar(1);
    const a=Math.random()*6.28,s=(sp||5)*(.4+Math.random());
    pt.push({m,vx:Math.cos(a)*s,vy:2+Math.random()*4,vz:Math.sin(a)*s,l:.45+Math.random()*.35,ml:.8,g:1,grow:0});
  }
}
// === SISTEMA DE CHAMAS VOLUMÉTRICAS DO LANÇA-CHAMAS (POOLED, 60FPS) (v30) ===
const flameTex=(()=>{
  const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d');
  const g=x.createRadialGradient(32,34,2,32,32,30);
  g.addColorStop(0,'rgba(255,255,240,1)');
  g.addColorStop(.26,'rgba(255,220,100,.92)');
  g.addColorStop(.58,'rgba(255,95,18,.52)');
  g.addColorStop(.84,'rgba(175,24,4,.16)');
  g.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=g;x.fillRect(0,0,64,64);
  // Lóbulos orgânicos de fogo para quebrar o formato redondo
  for(let i=0;i<5;i++){
    const a=i*1.256,cx=32+Math.cos(a)*8,cy=30+Math.sin(a)*8;
    const g2=x.createRadialGradient(cx,cy,1,cx,cy,14);
    g2.addColorStop(0,'rgba(255,180,60,.45)');g2.addColorStop(1,'rgba(255,80,10,0)');
    x.fillStyle=g2;x.beginPath();x.arc(cx,cy,14,0,6.28);x.fill();
  }
  return new THREE.CanvasTexture(cv);
})();
const smokeTex=(()=>{
  const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d');
  const g=x.createRadialGradient(32,32,4,32,32,30);
  g.addColorStop(0,'rgba(32,26,24,.48)');g.addColorStop(.55,'rgba(26,20,18,.22)');g.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=g;x.fillRect(0,0,64,64);
  return new THREE.CanvasTexture(cv);
})();
const flamePool=[],flames=[],smokePool=[],smokes=[];
const flameJet=(()=>{
  const g=new THREE.Group();
  const cOut=new THREE.ConeGeometry(1.18,6.8,12,1,true);cOut.translate(0,-3.4,0);cOut.rotateX(-Math.PI/2);
  const mOut=new THREE.MeshBasicMaterial({color:0xff6614,transparent:true,opacity:0,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false});
  const cMid=new THREE.ConeGeometry(.58,4.6,10,1,true);cMid.translate(0,-2.3,0);cMid.rotateX(-Math.PI/2);
  const mMid=new THREE.MeshBasicMaterial({color:0xffdd66,transparent:true,opacity:0,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false});
  const cIn=new THREE.ConeGeometry(.24,1.9,8,1,true);cIn.translate(0,-.95,0);cIn.rotateX(-Math.PI/2);
  const mIn=new THREE.MeshBasicMaterial({color:0x99eeff,transparent:true,opacity:0,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false});
  const o1=new THREE.Mesh(cOut,mOut),o2=new THREE.Mesh(cMid,mMid),o3=new THREE.Mesh(cIn,mIn);
  g.add(o1,o2,o3);g.visible=false;S.add(g);
  return {g,mOut,mMid,mIn,o1,o2,t:0};
})();
function firePlume(x,y,z,vx,vz,sc,life){
  const cap=SV.q=='ultra'?16:touch?44:72;
  if(flames.length>=cap)return;
  let sp=flamePool.pop();
  if(!sp){
    sp=new THREE.Sprite(new THREE.SpriteMaterial({map:flameTex,color:0xfff2a8,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));
    S.add(sp);
  }else{sp.visible=true;sp.material.color.setHex(0xfff2a8);sp.material.opacity=.9}
  const s0=(sc||.62)*(.85+Math.random()*.35),ml=life||(.34+Math.random()*.16);
  sp.position.set(x,y,z);sp.scale.setScalar(s0);sp.material.rotation=Math.random()*6.28;
  flames.push({sp,vx,vy:.55+Math.random()*1.45,vz,l:ml,ml,s0,s1:s0*(2.8+Math.random()*.9),rot:(Math.random()-.5)*6.5,sw:(Math.random()-.5)*2.4});
  // Faísca incandescente e fio de fumaça escura na ponta do jato
  if(SV.q!='ultra'&&Math.random()<.32&&pt.length<maxPt){
    const m=getPMesh(getPMat(Math.random()<.5?0xffee77:0xff7722));
    m.position.set(x,y,z);m.scale.setScalar(.55);
    pt.push({m,vx:vx*1.15+(Math.random()-.5)*3,vy:1.6+Math.random()*2.8,vz:vz*1.15+(Math.random()-.5)*3,l:.32+Math.random()*.22,ml:.54,g:1,grow:0});
  }
  if(SV.q!='ultra'&&smokes.length<(touch?14:26)&&Math.random()<.26){
    let sm=smokePool.pop();
    if(!sm){sm=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeTex,transparent:true,opacity:.32,depthWrite:false}));S.add(sm)}
    else{sm.visible=true;sm.material.opacity=.32;sm.material.color.setHex(0xffffff)}
    sm.position.set(x+vx*.14,y+.18,z+vz*.14);sm.scale.setScalar(s0*1.1);
    smokes.push({sp:sm,vx:vx*.45,vy:1.8+Math.random()*1.2,vz:vz*.45,l:.52,ml:.52,s0:s0*1.1,s1:s0*3.4});
  }
}
function updFlames(dt){
  if(flameJet.t>0){
    flameJet.t=Math.max(0,flameJet.t-dt);
    const k=Math.min(1,flameJet.t/.13),flk=.88+Math.sin(tm*58)*.12;
    flameJet.mOut.opacity=.34*k*flk;flameJet.mMid.opacity=.52*k*flk;flameJet.mIn.opacity=.62*k;
    flameJet.o1.rotation.z+=dt*9;flameJet.o2.rotation.z-=dt*14;
    flameJet.g.scale.set(.92+Math.random()*.16,.92+Math.random()*.16,.88+Math.random()*.22);
    if(flameJet.t<=0)flameJet.g.visible=false;
  }
  let fw=0;
  for(let i=0;i<flames.length;i++){
    const f=flames[i];f.l-=dt;
    if(f.l<=0){f.sp.visible=false;flamePool.push(f.sp);continue}
    const p=1-f.l/f.ml;
    f.vx*=(1-dt*1.9);f.vz*=(1-dt*1.9);f.vy+=dt*3.2;
    f.sp.position.x+=f.vx*dt+Math.sin(tm*16+f.sw)*dt*.75;
    f.sp.position.y+=f.vy*dt;
    f.sp.position.z+=f.vz*dt+Math.cos(tm*16+f.sw)*dt*.75;
    f.sp.scale.setScalar(f.s0+(f.s1-f.s0)*Math.pow(p,.75));
    f.sp.material.rotation+=f.rot*dt;
    // Transição real de temperatura da chama: branco-amarelo -> laranja vivo -> vermelho brasa
    if(p<.25)f.sp.material.color.setRGB(1,.96-p*.6,.72-p*2.4);
    else if(p<.65)f.sp.material.color.setRGB(1,.81-(p-.25)*1.25,.12);
    else f.sp.material.color.setRGB(.95-(p-.65)*1.2,.31-(p-.65)*.65,.04);
    f.sp.material.opacity=Math.min(.92,(1-p)*(p<.15?p/.15:1.15));
    flames[fw++]=f;
  }
  flames.length=fw;
  let sw=0;
  for(let i=0;i<smokes.length;i++){
    const s=smokes[i];s.l-=dt;
    if(s.l<=0){s.sp.visible=false;smokePool.push(s.sp);continue}
    const p=1-s.l/s.ml;
    s.sp.position.x+=s.vx*dt;s.sp.position.y+=s.vy*dt;s.sp.position.z+=s.vz*dt;
    s.sp.scale.setScalar(s.s0+(s.s1-s.s0)*p);
    s.sp.material.opacity=.32*(1-p);
    smokes[sw++]=s;
  }
  smokes.length=sw;
}
function updP(dt){
  updFlames(dt);
  let w=0;
  for(let i=0;i<pt.length;i++){
    const p=pt[i];p.l-=dt;
    if(p.l<=0){p.m.visible=false;ptPool.push(p.m);continue}
    if(p.g)p.vy-=9*dt;
    p.m.position.x+=p.vx*dt;p.m.position.y+=p.vy*dt;p.m.position.z+=p.vz*dt;
    const r=Math.max(.01,p.l/p.ml);
    p.m.scale.setScalar(p.grow?(1+(1-r)*p.grow)*r:r);
    pt[w++]=p;
  }
  pt.length=w;
  let dw=0;
  for(let i=0;i<dying.length;i++){
    const d=dying[i];d.t-=dt;d.e.scale.multiplyScalar(1-dt*3);d.e.rotation.z+=dt*8;
    if(d.t<=0)S.remove(d.e);else dying[dw++]=d;
  }
  dying.length=dw;
}

const trkG=new THREE.PlaneGeometry(.24,.42);trkG.rotateX(-Math.PI/2);
const trkM=new THREE.MeshBasicMaterial({color:0x1b1714,transparent:true,opacity:.32,depthWrite:false});
const tracks=[];let trkSide=1;
function addTrack(x,z,ry,isTire){
  let m;if(tracks.length>=120)m=tracks.shift();else{m=new THREE.Mesh(trkG,trkM);S.add(m)}
  m.position.set(x,H(x,z)+.04,z);m.rotation.y=ry;m.scale.set(isTire?1.35:1,1,isTire?2.1:1);tracks.push(m);
}

// === DESTRUIÇÃO NO CHÃO (CRATERAS/QUEIMADURAS) & FÍSICA DE DESTROÇOS (v22) ===
const scorchTex=(()=>{
  const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d');
  const g=x.createRadialGradient(64,64,6,64,64,60);
  g.addColorStop(0,'rgba(12,8,6,.92)');g.addColorStop(.45,'rgba(45,22,12,.72)');g.addColorStop(.75,'rgba(110,45,15,.28)');g.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=g;x.fillRect(0,0,128,128);
  return new THREE.CanvasTexture(cv);
})();
const scorchG=new THREE.PlaneGeometry(1,1);scorchG.rotateX(-Math.PI/2);
const scorches=[];
function addScorch(x,z,rad){
  if(SV.q=='ultra')return;
  let s;
  if(scorches.length>=22){s=scorches.shift()}
  else{
    const m=new THREE.Mesh(scorchG,new THREE.MeshBasicMaterial({map:scorchTex,transparent:true,opacity:.85,depthWrite:false}));
    S.add(m);s={m,l:18,ml:18};
  }
  s.m.position.set(x,(curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet==='mars'||curPlanet==='station'||curPlanet==='aethel'||curPlanet==='fenda'||curPlanet==='earth'?0:H(x,z))+.06,z);
  s.m.rotation.y=Math.random()*6.28;
  s.m.scale.setScalar((rad||3.5)*1.7);
  s.m.material.opacity=.85;s.m.visible=true;s.l=s.ml=18;
  scorches.push(s);
}
const debG=new THREE.TetrahedronGeometry(.26,0),debPool=[],debris=[];
function spawnDebris(x,y,z,col,cnt){
  if(SV.q=='ultra')return;
  const mat=getPMat(col||0x8833cc),n=Math.min(cnt||6,touch?5:9);
  for(let i=0;i<n;i++){
    if(debris.length>=36)break;
    let m=debPool.pop();
    if(!m){m=new THREE.Mesh(debG,mat);S.add(m)}else{m.material=mat;m.visible=true}
    m.position.set(x,y,z);m.scale.setScalar(.7+Math.random()*.9);
    const a=Math.random()*6.28,sp=3.5+Math.random()*7;
    debris.push({m,vx:Math.cos(a)*sp,vy:4.5+Math.random()*5.5,vz:Math.sin(a)*sp,rx:Math.random()*9,ry:Math.random()*9,l:1.5+Math.random()*.6,ml:2.1});
  }
}
function updScorchDebris(dt){
  for(const s of scorches){
    if(s.l<=0)continue;s.l-=dt;
    if(s.l<4)s.m.material.opacity=Math.max(0,(s.l/4)*.85);
    if(s.l<=0)s.m.visible=false;
  }
  let w=0;
  for(let i=0;i<debris.length;i++){
    const d=debris[i];d.l-=dt;
    if(d.l<=0){d.m.visible=false;debPool.push(d.m);continue}
    d.vy-=16*dt;
    d.m.position.x+=d.vx*dt;d.m.position.y+=d.vy*dt;d.m.position.z+=d.vz*dt;
    d.m.rotation.x+=d.rx*dt;d.m.rotation.y+=d.ry*dt;
    const gy=(curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet==='mars'||curPlanet==='station'||curPlanet==='aethel'||curPlanet==='fenda'||curPlanet==='earth'?0:H(d.m.position.x,d.m.position.z))+.15;
    if(d.m.position.y<gy){d.m.position.y=gy;d.vy=Math.abs(d.vy)*.42;d.vx*=.72;d.vz*=.72}
    if(d.l<.45)d.m.scale.setScalar(Math.max(.01,d.l/.45));
    debris[w++]=d;
  }
  debris.length=w;
}
// === AVISOS TÁTICOS NO CHÃO (TELEGRAPHS v24) ===
const teleOuterG=new THREE.RingGeometry(.88,1,32);teleOuterG.rotateX(-Math.PI/2);
const teleInnerG=new THREE.CircleGeometry(1,32);teleInnerG.rotateX(-Math.PI/2);
const telegraphs=[];
function spawnTelegraph(x,z,rad,dur,col){
  if(telegraphs.length>=14){const old=telegraphs.shift();S.remove(old.g);old.mo.dispose();old.mi.dispose()}
  const g=new THREE.Group();g.position.set(x,(curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet==='mars'||curPlanet==='station'||curPlanet==='aethel'||curPlanet==='fenda'||curPlanet==='earth'?0:H(x,z))+.1,z);
  const mo=new THREE.MeshBasicMaterial({color:col||0xff3b30,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false});
  const mi=new THREE.MeshBasicMaterial({color:col||0xff3b30,transparent:true,opacity:.26,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false});
  const outM=new THREE.Mesh(teleOuterG,mo);outM.scale.setScalar(rad);
  const inM=new THREE.Mesh(teleInnerG,mi);inM.scale.setScalar(.05);
  g.add(outM,inM);S.add(g);
  telegraphs.push({g,inM,mo,mi,rad,t:0,dur:dur||1.2});
}
function updTelegraphs(dt){
  let w=0;
  for(let i=0;i<telegraphs.length;i++){
    const tl=telegraphs[i];tl.t+=dt;
    if(tl.t>=tl.dur){S.remove(tl.g);tl.mo.dispose();tl.mi.dispose();continue}
    const p=tl.t/tl.dur;
    tl.inM.scale.setScalar(Math.max(.05,p*tl.rad));
    const pulse=p>.72?(.6+Math.sin(tm*38)*.4):1;
    tl.mo.opacity=.88*pulse;tl.mi.opacity=(.14+p*.28)*pulse;
    telegraphs[w++]=tl;
  }
  telegraphs.length=w;
}
const dmgs=[];const _pv=new THREE.Vector3();
const dmgPool=[];
function getDmgEl(){
  if(dmgPool.length)return dmgPool.pop();
  const el=document.createElement('div');el.className='dpop';el.style.display='none';$('dmgs').appendChild(el);return el;
}
function dmgPop(x,y,z,val,col){
  if(dmgs.length>=24){const old=dmgs.shift();old.el.style.display='none';dmgPool.push(old.el)}
  const el=getDmgEl();
  el.textContent=(typeof val==='string'?val:(val%1===0?val:val.toFixed(1)));
  el.style.color=col||'#ffd34a';
  dmgs.push({el,x:x+(Math.random()-.5)*.4,y:y+1.4,z:z+(Math.random()-.5)*.4,l:.7,ml:.7});
}
function updDmgs(dt){
  let w=0;
  for(let i=0;i<dmgs.length;i++){
    const d=dmgs[i];d.l-=dt;d.y+=1.6*dt;
    if(d.l<=0){d.el.style.display='none';dmgPool.push(d.el);continue}
    _pv.set(d.x,d.y,d.z).project(C);
    if(_pv.z>1){d.el.style.display='none'}
    else{
      d.el.style.display='block';
      const _dx=((_pv.x*.5+.5)*innerWidth)|0,_dy=((-_pv.y*.5+.5)*innerHeight)|0;
      d.el.style.transform=`translate3d(${_dx}px,${_dy}px,0) translate(-50%,-50%)`;
      d.el.style.opacity=Math.max(0,d.l/d.ml);
    }
    dmgs[w++]=d;
  }
  dmgs.length=w;
}
const hpPool=[];
function updHpBars(){
  let idx=0;
  const showBar=(wx,wy,wz,pct,isStr)=>{
    if(idx>=16)return;
    _pv.set(wx,wy,wz).project(C);
    if(_pv.z>1||_pv.x<-1.1||_pv.x>1.1||_pv.y<-1.1||_pv.y>1.1)return;
    let b=hpPool[idx];
    if(!b){const d=document.createElement('div');d.className='hpb';const f=document.createElement('i');d.appendChild(f);$('hpbars').appendChild(d);b=hpPool[idx]={d,f}}
    b.d.style.display='block';
    b.d.className=isStr?'hpb str':'hpb';
    const _bx=((_pv.x*.5+.5)*innerWidth)|0,_by=((-_pv.y*.5+.5)*innerHeight)|0;
    b.d.style.transform=`translate3d(${_bx}px,${_by}px,0) translate(-50%,-50%)`;
    b.f.style.width=Math.max(2,Math.min(100,pct))+'%';
    idx++;
  };
  for(const e of enemies){
    const u=e.userData;
    if(!u.dead&&!u.illus&&u.maxHp&&u.hp<u.maxHp&&u.ty!='b'&&u.ty!='col'&&u.ty!='sen'&&u.ty!='esp'){
      if(Math.hypot(e.position.x-pos.x,e.position.z-pos.z)<32)showBar(e.position.x,e.position.y+2.25,e.position.z,u.hp/u.maxHp*100,false);
    }
  }
  for(const n of nests)if(!n.dead&&n.hp<n.maxHp&&Math.hypot(n.x-pos.x,n.z-pos.z)<32)showBar(n.x,H(n.x,n.z)+2.8,n.z,n.hp/n.maxHp*100,false);
  for(const b of built)if(b.hp<b.maxHp&&Math.hypot(b.x-pos.x,b.z-pos.z)<24)showBar(b.x,H(b.x,b.z)+2.2,b.z,b.hp/b.maxHp*100,true);
  for(let j=idx;j<hpPool.length;j++)hpPool[j].d.style.display='none';
}

// Projéteis 3D cinematográficos + Anéis de Impacto + Flash na Boca + Hitmarker (v29)
const boltG=new THREE.CylinderGeometry(.042,.028,1.55,6);boltG.rotateX(Math.PI/2);
const glowG=new THREE.CylinderGeometry(.13,.04,2.25,6);glowG.rotateX(Math.PI/2);
const tipG=new THREE.SphereGeometry(.095,6,6);
const shardG=new THREE.OctahedronGeometry(.22,0);shardG.scale(.62,.62,2.4);
const orbG=new THREE.SphereGeometry(.22,8,8);
const ringFxG=new THREE.RingGeometry(.45,.72,18);
const mFlashG=new THREE.PlaneGeometry(.95,.95);
const bMats={};
const getBMat=(c,op)=>bMats[c+'_'+op]||(bMats[c+'_'+op]=new THREE.MeshBasicMaterial({color:c,transparent:op<1,opacity:op,blending:op<1?THREE.AdditiveBlending:THREE.NormalBlending,depthWrite:op>=1,side:THREE.DoubleSide}));
function makeShot(kind,dx,dz){
  const g=new THREE.Group();
  if(kind=='ice'){
    g.add(new THREE.Mesh(shardG,getBMat(0xd8f8ff,1)),new THREE.Mesh(glowG,getBMat(0x4fd1ff,.36)));
  }else if(kind=='laser'){
    const core=new THREE.Mesh(boltG,getBMat(0xffffff,1)),gl=new THREE.Mesh(glowG,getBMat(0xff2a55,.48));gl.position.z=-.25;
    g.add(core,gl);g.scale.set(1.1,1.1,2.6);
  }else if(kind=='pellet'){
    const core=new THREE.Mesh(boltG,getBMat(0xfff4b8,1)),gl=new THREE.Mesh(glowG,getBMat(0xff8818,.48)),tp=new THREE.Mesh(tipG,getBMat(0xffffff,1));
    tp.position.z=.55;gl.position.z=-.2;g.add(core,gl,tp);g.scale.set(.95,.95,.82);
  }else if(kind=='rail'){
    const core=new THREE.Mesh(boltG,getBMat(0xffffff,1)),gl=new THREE.Mesh(glowG,getBMat(0x00e5ff,.52)),tp=new THREE.Mesh(tipG,getBMat(0xbff8ff,1));
    tp.position.z=.72;gl.position.z=-.35;g.add(core,gl,tp);g.scale.set(1.35,1.35,3.4);
  }else if(kind=='enemy'){
    const o=new THREE.Mesh(orbG,getBMat(0xff6030,1)),rg=new THREE.Mesh(ringFxG,getBMat(0xc644ff,.55));
    rg.scale.setScalar(.55);g.add(o,rg);
  }else{
    const core=new THREE.Mesh(boltG,getBMat(0xffffff,1)),gl=new THREE.Mesh(glowG,getBMat(0x4fd1ff,.48)),tp=new THREE.Mesh(tipG,getBMat(0xbff8ff,1));
    tp.position.z=.65;gl.position.z=-.28;g.add(core,gl,tp);g.scale.set(1.05,1.05,1.25);
  }
  g.rotation.y=Math.atan2(dx,dz);S.add(g);return g;
}
// Pool de Anéis de Impacto 3D & Flashes de Boca (zero alocação extra por frame!)
const hitRings=[],hitRingPool=[];
function spawnHitRing(x,y,z,col,maxS,dur){
  if(SV.q=='ultra'||hitRings.length>=22)return;
  let m=hitRingPool.pop();
  if(!m){m=new THREE.Mesh(ringFxG,new THREE.MeshBasicMaterial({color:col||0x4fd1ff,transparent:true,opacity:.85,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));S.add(m)}
  else{m.material.color.setHex(col||0x4fd1ff);m.material.opacity=.85;m.visible=true}
  m.position.set(x,y,z);m.scale.setScalar(.25);m.lookAt(C.position);
  hitRings.push({m,t:0,dur:dur||.22,maxS:maxS||2.2});
  if(SV.q!='ultra'&&pt.length<maxPt-4)burst(x,y,z,col||0x7fe8ff,3,6.5);
}
const muzFlash=(()=>{
  const g=new THREE.Group();
  const mat=new THREE.MeshBasicMaterial({color:0x7fe8ff,transparent:true,opacity:0,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false});
  const p1=new THREE.Mesh(mFlashG,mat),p2=new THREE.Mesh(mFlashG,mat);p2.rotation.y=Math.PI/2;
  const p3=new THREE.Mesh(mFlashG,mat);p3.rotation.x=Math.PI/2;
  g.add(p1,p2,p3);g.visible=false;S.add(g);
  return {g,mat,t:0};
})();
function spawnMuzzleFX(x,y,z,col,sc){
  muzFlash.g.position.set(x,y,z);muzFlash.g.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);
  muzFlash.g.scale.setScalar((sc||.72)*1.2);muzFlash.mat.color.setHex(col||0x9ff4ff);
  muzFlash.mat.opacity=.96;muzFlash.g.visible=true;muzFlash.t=.085;
  muzzleL.color.setHex(col||0x7fe8ff);muzzleL.intensity=3.4;muzzleL.position.set(x,y,z);
}
let hitMkT=0;
function flashHitmarker(mode){
  const el=$('hitmk');if(!el)return;
  el.className='show'+(mode==='kill'?' kill':mode==='crit'?' crit':'');
  clearTimeout(hitMkT);hitMkT=setTimeout(()=>el.className='',mode==='kill'?220:130);
}
// === SISTEMA DE EFEITOS VISUAIS DE ARMAS v31 (ANÉIS DIRECIONAIS, RAIOS, CRISTAIS, RASTROS) ===
const vfxList=[];
const dirRingG=new THREE.RingGeometry(.38,.56,18);
const coneWaveG=new THREE.ConeGeometry(.75,1.65,12,1,true);coneWaveG.translate(0,-.82,0);coneWaveG.rotateX(-Math.PI/2);
const shockSphG=new THREE.SphereGeometry(1,14,12);
const shockTorG=new THREE.TorusGeometry(1,.14,8,28);shockTorG.rotateX(Math.PI/2);
const iceSpikeG=new THREE.ConeGeometry(.32,2.1,5);iceSpikeG.translate(0,1.05,0);
const saberTrailG=new THREE.RingGeometry(1.15,3.45,18,1,-1.1,2.2);saberTrailG.rotateX(-Math.PI/2);

const dirRingPool=[],shockPool=[];
function spawnDirRing(x,y,z,dx,dz,col,maxS,dur){
  if(SV.q=='ultra'||vfxList.length>=38)return;
  let m=dirRingPool.pop();
  if(!m){
    const mat=new THREE.MeshBasicMaterial({color:col||0x4fd1ff,transparent:true,opacity:.88,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false});
    m=new THREE.Mesh(dirRingG,mat);S.add(m);
  }else{m.material.color.setHex(col||0x4fd1ff);m.material.opacity=.88;m.visible=true}
  m.position.set(x,y,z);m.lookAt(x+dx*5,y,z+dz*5);m.scale.setScalar(.22);
  vfxList.push({m,mat:m.material,t:0,dur:dur||.22,s0:.22,s1:maxS||1.6,op:.88,kind:'ring',pool:dirRingPool});
}
function spawnShotWave(x,y,z,dx,dz,col,maxS){
  if(SV.q=='ultra'||vfxList.length>=38)return;
  const mat=new THREE.MeshBasicMaterial({color:col||0xffaa33,transparent:true,opacity:.68,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false});
  const m=new THREE.Mesh(coneWaveG,mat);
  m.position.set(x,y,z);m.lookAt(x+dx*6,y,z+dz*6);m.scale.setScalar(.35);S.add(m);
  vfxList.push({m,mat,t:0,dur:.17,s0:.35,s1:maxS||2.3,op:.68,kind:'ring'});
}
function spawnShockwave(x,y,z,rad,col,dur){
  if(vfxList.length>=42)return;
  let m=shockPool.pop();
  if(!m){
    const mat=new THREE.MeshBasicMaterial({color:col||0xffaa33,transparent:true,opacity:.58,blending:THREE.AdditiveBlending,depthWrite:false});
    m=new THREE.Mesh(shockSphG,mat);S.add(m);
  }else{m.material.color.setHex(col||0xffaa33);m.material.opacity=.58;m.visible=true}
  m.position.set(x,y,z);m.scale.setScalar(.4);
  vfxList.push({m,mat:m.material,t:0,dur:dur||.28,s0:.4,s1:rad||5,op:.58,kind:'ring',pool:shockPool});
  if(SV.q!='ultra'){
    const mt=new THREE.MeshBasicMaterial({color:col||0xffdd66,transparent:true,opacity:.82,blending:THREE.AdditiveBlending,depthWrite:false});
    const t=new THREE.Mesh(shockTorG,mt);t.position.set(x,y-.6,z);t.scale.setScalar(.5);S.add(t);
    vfxList.push({m:t,mat:mt,t:0,dur:(dur||.28)*1.35,s0:.5,s1:(rad||5)*1.18,op:.82,kind:'ring'});
  }
}
function spawnIceSpikes(x,z,rad){
  const gy=(curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet==='mars'||curPlanet==='station'||curPlanet==='aethel'||curPlanet==='fenda'||curPlanet==='earth'?0:H(x,z));
  spawnShockwave(x,gy+.7,z,rad*.9,0x7fe8ff,.34);
  const cnt=SV.q=='ultra'?4:touch?7:10;
  for(let i=0;i<cnt;i++){
    const a=(i/cnt)*6.283+(Math.random()-.5)*.35,r=(.3+Math.random()*.68)*rad;
    const sx=x+Math.cos(a)*r,sz=z+Math.sin(a)*r,sy=(curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet==='mars'||curPlanet==='station'||curPlanet==='aethel'||curPlanet==='fenda'||curPlanet==='earth'?0:H(sx,sz));
    const mat=new THREE.MeshStandardMaterial({color:0xbef4ff,emissive:0x4fd1ff,emissiveIntensity:.75,transparent:true,opacity:.86,roughness:.15,metalness:.3,flatShading:true});
    const m=new THREE.Mesh(iceSpikeG,mat);
    m.position.set(sx,sy-.3,sz);m.rotation.set((Math.random()-.5)*.45,Math.random()*6.28,(Math.random()-.5)*.45);
    const hSc=.65+Math.random()*.95;m.scale.set(hSc*.8,.08,hSc*.8);S.add(m);
    vfxList.push({m,mat,t:0,dur:1.5+Math.random()*.45,s0:.08,s1:hSc,op:.86,kind:'ice'});
  }
  if(SV.q!='ultra'){
    for(let i=0;i<(touch?5:9);i++){
      if(smokes.length>=(touch?16:30))break;
      let sm=smokePool.pop();
      if(!sm){sm=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeTex,transparent:true,opacity:.4,depthWrite:false}));S.add(sm)}
      else{sm.visible=true;sm.material.opacity=.4}
      sm.material.color.setHex(0xa8ecff);
      const a=Math.random()*6.28,r=Math.random()*rad*.7;
      sm.position.set(x+Math.cos(a)*r,gy+.6,z+Math.sin(a)*r);sm.scale.setScalar(1.4);
      smokes.push({sp:sm,vx:Math.cos(a)*1.4,vy:1.1+Math.random()*.8,vz:Math.sin(a)*1.4,l:.95,ml:.95,s0:1.4,s1:4.2});
    }
  }
}
function spawnTeslaBranch(x1,y1,z1,x2,y2,z2){
  spawnTracer(x1,y1,z1,x2,y2,z2,0x00ffff,true);
  spawnTracer(x1,y1,z1,x2,y2,z2,0xffffff,true);
  if(SV.q=='ultra')return;
  const brs=touch?2:3;
  for(let i=0;i<brs;i++){
    const f=.25+Math.random()*.55;
    const mx=x1+(x2-x1)*f,my=y1+(y2-y1)*f,mz=z1+(z2-z1)*f;
    const ex=mx+(Math.random()-.5)*4.2,ey=Math.max((curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet==='mars'||curPlanet==='station'||curPlanet==='aethel'||curPlanet==='fenda'||curPlanet==='earth'?0:H(mx,mz))+.1,my+(Math.random()-.65)*2.4),ez=mz+(Math.random()-.5)*4.2;
    spawnTracer(mx,my,mz,ex,ey,ez,i%2?0x9ff8ff:0x4fd1ff,true);
  }
  const gy=(curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet==='mars'||curPlanet==='station'||curPlanet==='aethel'||curPlanet==='fenda'||curPlanet==='earth'?0:H(x2,z2))+.12;
  spawnHitRing(x2,gy,z2,0x4fd1ff,1.6,.24);
}
function spawnSaberTrail(x,y,z,rotZ,col){
  if(SV.q=='ultra'||vfxList.length>=40)return;
  const mat=new THREE.MeshBasicMaterial({color:col||0x7fe8ff,transparent:true,opacity:.52,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false});
  const m=new THREE.Mesh(saberTrailG,mat);
  m.position.set(x,y,z);m.rotation.z=rotZ;S.add(m);
  vfxList.push({m,mat,t:0,dur:.2,s0:1,s1:1.14,op:.52,kind:'trail'});
}
function updCombatFX(dt){
  if(muzFlash.t>0){
    muzFlash.t-=dt;muzFlash.mat.opacity=Math.max(0,(muzFlash.t/.075)*.85);
    muzFlash.g.scale.multiplyScalar(1+dt*4);
    if(muzFlash.t<=0)muzFlash.g.visible=false;
  }
  let w=0;
  for(let i=0;i<hitRings.length;i++){
    const hr=hitRings[i];hr.t+=dt;
    if(hr.t>=hr.dur){hr.m.visible=false;hitRingPool.push(hr.m);continue}
    const p=hr.t/hr.dur;
    hr.m.scale.setScalar(.25+p*hr.maxS);
    hr.m.material.opacity=(1-p)*.82;
    hr.m.lookAt(C.position);
    hitRings[w++]=hr;
  }
  hitRings.length=w;
  let vw=0;
  for(let i=0;i<vfxList.length;i++){
    const v=vfxList[i];v.t+=dt;
    if(v.t>=v.dur){if(v.pool){v.m.visible=false;v.pool.push(v.m)}else{S.remove(v.m);v.mat.dispose()}continue}
    const p=v.t/v.dur;
    if(v.kind==='ice'){
      const rise=Math.min(1,p*5.5);
      v.m.scale.y=v.s0+(v.s1-v.s0)*rise;
      v.mat.opacity=p>.68?v.op*(1-(p-.68)/.32):v.op;
    }else{
      v.m.scale.setScalar(v.s0+(v.s1-v.s0)*Math.pow(p,.7));
      v.mat.opacity=v.op*(1-p);
    }
    vfxList[vw++]=v;
  }
  vfxList.length=vw;
}

const tracers=[];
function spawnTracer(x1,y1,z1,x2,y2,z2,col,jagged){
  const pts=[];
  if(jagged){
    for(let i=0;i<=5;i++){
      const t=i/5,j=(i>0&&i<5)?.45:0;
      pts.push(new THREE.Vector3(x1+(x2-x1)*t+(Math.random()-.5)*j,y1+(y2-y1)*t+(Math.random()-.5)*j,z1+(z2-z1)*t+(Math.random()-.5)*j));
    }
  }else pts.push(new THREE.Vector3(x1,y1,z1),new THREE.Vector3(x2,y2,z2));
  const geo=new THREE.BufferGeometry().setFromPoints(pts);
  const mat=new THREE.LineBasicMaterial({color:col||0x7fe8ff,transparent:true,opacity:.95});
  const ln=new THREE.Line(geo,mat);S.add(ln);
  tracers.push({ln,geo,mat,l:.2});
}
function updTracers(dt){
  for(const t of tracers){t.l-=dt;t.mat.opacity=Math.max(0,t.l/.2);if(t.l<=0){S.remove(t.ln);t.geo.dispose();t.mat.dispose()}}
  while(tracers.length&&tracers[0].l<=0)tracers.shift();
}

// 5 Armas (incluindo Canhão Tesla em cadeia!)
const WP=['Blaster','Escopeta','Rifle','Lança-chamas','Canhão Tesla','Sabre de Plasma','Buraco Negro','Martelo Gravitacional','Canhão Solar','Lança Estelar','Canhão da Fenda'];
const WPS=[
  {cd:.26,am:1,n:1,sp:48,l:1.05,d:1,sprd:0},
  {cd:.8,am:2,n:6,sp:40,l:.36,d:1,sprd:.35},
  {cd:1.1,am:3,n:1,sp:95,l:1.4,d:6,sprd:0},
  {cd:.09,am:0,en:3.2,n:1,sp:18,l:.45,d:.65,sprd:.4},
  {cd:.48,am:0,en:9,n:1,sp:0,l:0,d:2.4,sprd:0},
  {cd:.3,am:0,en:0,n:1,sp:0,l:0,d:3.4,sprd:0},
  {cd:1.6,am:0,en:28,n:1,sp:16,l:2.6,d:5,sprd:0},
  {cd:.62,am:0,en:0,n:1,sp:0,l:0,d:5.2,sprd:0},
  {cd:.72,am:0,en:14,n:1,sp:38,l:1.5,d:9.5,sprd:0},
  {cd:.42,am:0,en:8,n:1,sp:62,l:1.4,d:11.5,sprd:0},
  {cd:.52,am:0,en:10,n:1,sp:55,l:1.5,d:15,sprd:0}
];
const shM=new THREE.Mesh(new THREE.SphereGeometry(1.3,16,16),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.22}));shM.visible=false;S.add(shM);
const beam=new THREE.Group();
const beamCoreMat=new THREE.MeshBasicMaterial({color:0xffffff});
const beamGlowMat=new THREE.MeshBasicMaterial({color:0xffaa44,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false});
{const gC=new THREE.CylinderGeometry(.038,.038,1,6);gC.rotateX(Math.PI/2);const gO=new THREE.CylinderGeometry(.12,.12,1,8);gO.rotateX(Math.PI/2);
 beam.add(new THREE.Mesh(gC,beamCoreMat),new THREE.Mesh(gO,beamGlowMat));beam.visible=false;S.add(beam);}
const laserG=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]);
const laserLine=new THREE.Line(laserG,new THREE.LineBasicMaterial({color:0xff3a5a,transparent:true,opacity:.55}));laserLine.visible=false;S.add(laserLine);

const PW={tower:1,laser:1,icet:1,lamp:1,fence:1,gh:1,portal:2,rpad:1,hangar:1,orbital:2,canteen:1,gym:2,garage:2,aquarium:2},bR=()=>22+6*(baseLv-1)+(rs[2]?4:0);
const COST={gen:[10,0],tower:[12,0],wall:[3,0],gh:[14,0],solar:[8,0],lamp:[5,0],alarm:[5,0],laser:[16,1],icet:[14,1],fence:[6,0],gate:[5,0],chest:[8,0],work:[14,1],radio:[10,1],lab:[16,2],extr:[20,1],bed:[12,0],portal:[25,2],bat:[10,1],rpad:[12,0],hangar:[16,1],orbital:[24,3],canteen:[14,1],gym:[16,1],garage:[18,2],aquarium:[16,3]};
const SHP={wall:45,gate:50,fence:35,tower:30,laser:35,icet:35,gen:25,gh:25,solar:20,lamp:15,alarm:15,chest:30,work:30,radio:25,lab:35,extr:30,bed:25,portal:40,bat:30,rpad:35,hangar:38,orbital:50,canteen:42,gym:45,garage:60,aquarium:55};
const ghost=new THREE.Group();ghost.visible=false;
const ghostMat=new THREE.MeshBasicMaterial({color:0x55ff99,transparent:true,opacity:.42,wireframe:false});
const ghostBox=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),ghostMat);ghostBox.position.y=.5;
const ghostRingMat=new THREE.MeshBasicMaterial({color:0x55ff99,transparent:true,opacity:.55,side:THREE.DoubleSide,depthWrite:false});
const ghostRing=new THREE.Mesh(new THREE.RingGeometry(.94,1,36),ghostRingMat);ghostRing.rotation.x=-Math.PI/2;ghostRing.position.y=.08;
ghost.add(ghostBox,ghostRing);S.add(ghost);
const SRANGE={tower:26,laser:32,icet:26,gen:7,gh:8,rpad:5.2,lamp:14,alarm:32,fence:2.4,hangar:22,orbital:12};
function canPlaceAt(x,z){
  const bx=(mp.on&&mp.mode==='pvp'&&mp.myBase)?mp.myBase.x:B.x;
  const bz=(mp.on&&mp.mode==='pvp'&&mp.myBase)?mp.myBase.z:B.z;
  const rad=(mp.on&&mp.mode==='pvp'&&mp.myBase)?19:bR()+1.5;
  if(Math.hypot(x-bx,z-bz)>rad)return false;
  if(built.some(b=>Math.hypot(b.x-x,b.z-z)<1.65))return false;
  if(colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+.9))return false;
  return true;
}
const nearB=()=>curBunker<0&&((mp.on&&mp.mode==='pvp'&&mp.myBase)?Math.hypot(pos.x-mp.myBase.x,pos.z-mp.myBase.z)<18:(Math.hypot(pos.x-B.x,pos.z-B.z)<bR()||pvpBenches.some(pb=>Math.hypot(pos.x-pb.x,pos.z-pb.z)<5.5)));
const nearS=t=>built.some(b=>b.t==t&&Math.hypot(pos.x-b.x,pos.z-b.z)<(t=='gym'?6.6:t=='canteen'||t=='garage'||t=='aquarium'?5.8:3.5));
const nearest=()=>{let r=null,bd=3.6;for(const b of built){const d=Math.hypot(pos.x-b.x,pos.z-b.z);if(d<bd){bd=d;r=b}}return r};
const nearestDmg=()=>{let r=null,bd=4;for(const b of built)if(b.hp<b.maxHp){const d=Math.hypot(pos.x-b.x,pos.z-b.z);if(d<bd){bd=d;r=b}}return r};

// Estruturas e Torres 3D articuladas
const UPGRADABLE=new Set(['solar','tower','laser','icet','bat','extr','wall','fence','gh','hangar']);
function applyStructLv(b){
  if(b.lvMesh){b.m.remove(b.lvMesh);b.lvMesh=null}
  const lv=b.lv||1;
  b.m.scale.setScalar(lv>=3?1.18:lv==2?1.08:1);
  if(lv<=1)return;
  const g=new THREE.Group(),col=lv>=3?0xffd34a:0x4fd1ff;
  const mArm=new THREE.MeshStandardMaterial({color:0x2b3646,metalness:.72,roughness:.28});
  const mGlow=new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.75,metalness:.5,roughness:.25});
  const mShld=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.26,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false});
  const add=(geo,m,x,y,z,rx,ry,rz)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;o.castShadow=true;g.add(o);return o};

  if(b.t=='tower'||b.t=='laser'||b.t=='icet'){
    // Blindagem lateral reforçada + 2 canos extras + antena de mira
    for(const sx of[-.56,.56]){
      add(new THREE.BoxGeometry(.22,.62,.92),mArm,sx,1.22,0);
      add(new THREE.CylinderGeometry(.055,.065,.95,8),mGlow,sx*.72,1.22,.56,Math.PI/2);
    }
    add(new THREE.CylinderGeometry(.03,.04,.65,6),mArm,-.35,1.88,-.25);
    add(new THREE.SphereGeometry(.09,8,8),mGlow,-.35,2.24,-.25);
    if(lv>=3){
      // Escudo frontal de energia + 2 canos superiores + coroa dourada
      add(new THREE.BoxGeometry(1.55,.78,.08),mShld,0,1.42,.72);
      for(const sx of[-.26,.26])add(new THREE.CylinderGeometry(.045,.055,1.05,8),mGlow,sx,1.62,.48,Math.PI/2);
      add(new THREE.OctahedronGeometry(.22,0),mGlow,0,2.15,0);
    }
  }else if(b.t=='wall'||b.t=='fence'){
    // Pilares blindados laterais + topo energizado
    for(const sx of[-1.25,1.25])add(new THREE.BoxGeometry(.34,1.95,.75),mArm,sx,.98,0);
    add(new THREE.BoxGeometry(2.6,.12,.22),mGlow,0,1.72,0);
    if(lv>=3){
      // Barreira energética translúcida elevada + emissores de choque
      add(new THREE.BoxGeometry(2.55,.88,.1),mShld,0,2.22,0);
      for(const sx of[-1.25,1.25])add(new THREE.ConeGeometry(.18,.5,5),mGlow,sx,2.22,0);
    }
  }else if(b.t=='solar'){
    for(const sx of[-.95,.95]){
      add(new THREE.CylinderGeometry(.18,.22,.92,10),mArm,sx,.48,-.38);
      add(new THREE.CylinderGeometry(.20,.20,.14,10),mGlow,sx,.78,-.38);
    }
    add(new THREE.TorusGeometry(1.18,.045,6,24),mGlow,0,.34,0,Math.PI/2);
    if(lv>=3){
      add(new THREE.CylinderGeometry(.08,.12,.68,8),mArm,0,2.42,0);
      add(new THREE.OctahedronGeometry(.24,0),mGlow,0,2.88,0);
    }
  }else if(b.t=='bat'||b.t=='extr'||b.t=='gh'||b.t=='hangar'){
    // Módulos extras laterais + torres de condensador
    for(const sx of[-.95,.95]){
      add(new THREE.CylinderGeometry(.24,.28,1.35,10),mArm,sx,.68,0);
      add(new THREE.CylinderGeometry(.27,.27,.18,10),mGlow,sx,1.15,0);
    }
    if(lv>=3){
      add(new THREE.CylinderGeometry(.12,.16,1.1,8),mArm,0,2.2,0);
      add(new THREE.OctahedronGeometry(.28,0),mGlow,0,2.95,0);
    }
  }else{
    add(new THREE.BoxGeometry(.3,.9,.3),mArm,-.85,.45,0);
    add(new THREE.BoxGeometry(.3,.9,.3),mArm,.85,.45,0);
  }
  b.m.add(g);b.lvMesh=g;
}
function nearestUpgradable(){
  let r=null,bd=4;
  for(const b of built)if(UPGRADABLE.has(b.t)&&(b.lv||1)<3){const d=Math.hypot(pos.x-b.x,pos.z-b.z);if(d<bd){bd=d;r=b}}
  return r;
}
function upgradeNear(){
  if(!playing||paused)return;
  const b=nearestUpgradable();if(!b)return;
  const nxt=(b.lv||1)+1,scCost=nxt==2?8:14,crCost=nxt==2?1:2;
  if(totScrap()<scCost||totCrys()<crCost){showLog(`Evoluir p/ <b>Mk${nxt}</b> requer <b>${scCost} sucata</b> e <b>${crCost} cristal</b> (mochila + baú).`);return}
  spendScrap(scCost);spendCrys(crCost);
  b.lv=nxt;
  const baseHp=SHP[b.t]||25;
  b.maxHp=Math.round(baseHp*(nxt==2?1.5:2.15));
  b.hp=b.maxHp;
  applyStructLv(b);
  burst(b.x,H(b.x,b.z)+1.2,b.z,nxt==3?0xffd34a:0x4fd1ff,20,7);
  snd(620,.18,'sine',.11,nxt==3?1450:1100);
  showLog(`<b>Estrutura evoluída para Mk${nxt}!</b> Mais vida, eficiência e visual reforçado.`);
  if(mp.on&&mp.mode==='coop')mpSend({t:'upg',x:b.x,z:b.z,lv:nxt,who:mpGetName()});
}
const _structMats={};
function getStructMat(c,em){const k=c+'_'+(em||0);return _structMats[k]||(_structMats[k]=new THREE.MeshStandardMaterial({color:c,map:metalPBR.map,emissive:em||0,emissiveIntensity:.32,metalness:.58,roughness:.38}))}
let _solarCellMat=null,_gymScreenTex=null,_aqConsoleTex=null;
function getSolarCellMat(){
  if(_solarCellMat)return _solarCellMat;
  const sz=256,cv=document.createElement('canvas');cv.width=cv.height=sz;const x=cv.getContext('2d');
  const gr=x.createLinearGradient(0,0,sz,sz);gr.addColorStop(0,'#0c2a64');gr.addColorStop(.5,'#154396');gr.addColorStop(1,'#092152');
  x.fillStyle=gr;x.fillRect(0,0,sz,sz);
  x.strokeStyle='rgba(120,210,255,.52)';x.lineWidth=2;
  for(let i=0;i<=sz;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,sz);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(sz,i);x.stroke()}
  x.strokeStyle='rgba(200,240,255,.22)';x.lineWidth=1;
  for(let i=8;i<sz;i+=8){x.beginPath();x.moveTo(i,0);x.lineTo(i,sz);x.stroke()}
  x.fillStyle='rgba(79,209,255,.35)';
  for(let ix=32;ix<sz;ix+=64)for(let iy=32;iy<sz;iy+=64){x.beginPath();x.moveTo(ix,iy-4);x.lineTo(ix+4,iy);x.lineTo(ix,iy+4);x.lineTo(ix-4,iy);x.closePath();x.fill()}
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;
  return _solarCellMat=new THREE.MeshStandardMaterial({color:0xffffff,map:t,emissive:0x104499,emissiveIntensity:.55,metalness:.45,roughness:.18});
}
function getGymScreenTex(){
  if(_gymScreenTex)return _gymScreenTex;
  const cv=document.createElement('canvas');cv.width=512;cv.height=192;const x=cv.getContext('2d');
  const gr=x.createLinearGradient(0,0,0,192);gr.addColorStop(0,'#081d34');gr.addColorStop(1,'#050e1c');
  x.fillStyle=gr;x.fillRect(0,0,512,192);
  x.strokeStyle='#4fd1ff';x.lineWidth=4;x.strokeRect(6,6,500,180);
  x.fillStyle='#4fd1ff';x.font='bold 24px system-ui';x.fillText('ACADEMIA GRAVITACIONAL // HELIOS-9',22,40);
  x.fillStyle='#c66bff';x.font='bold 15px monospace';x.fillText('GRAVIDADE ARTIFICIAL: 1.45G  |  BIOMETRIA: ATIVA',22,66);
  x.strokeStyle='#55ff99';x.lineWidth=3;x.beginPath();
  for(let i=0;i<260;i+=4){const px=24+i,py=124+Math.sin(i*.11)*22+(i%44===0?-26:0);i?x.lineTo(px,py):x.moveTo(px,py)}
  x.stroke();
  const cols=['#4fd1ff','#55ff99','#ffd34a','#c66bff','#ff7744'];
  for(let i=0;i<5;i++){const bh=28+(i%3)*22+14;x.fillStyle=cols[i];x.fillRect(310+i*36,158-bh,24,bh)}
  return _gymScreenTex=new THREE.CanvasTexture(cv);
}
function getAqConsoleTex(){
  if(_aqConsoleTex)return _aqConsoleTex;
  const cv=document.createElement('canvas');cv.width=256;cv.height=128;const x=cv.getContext('2d');
  x.fillStyle='#051a28';x.fillRect(0,0,256,128);
  x.strokeStyle='#2ee8ff';x.lineWidth=3;x.strokeRect(4,4,248,120);
  x.fillStyle='#2ee8ff';x.font='bold 14px system-ui';x.fillText('BIOSFERA AQUÁTICA · HELIOS',14,25);
  x.fillStyle='#55ffbb';x.font='bold 11px monospace';x.fillText('O2 DISSOLVIDO: 98.4% | TEMP: 14°C',14,46);
  x.fillStyle='#ff88c2';x.fillText('SISTEMA BIOMARINHO: ATIVO',14,66);
  x.strokeStyle='#2ee8ff';x.lineWidth=2;x.beginPath();
  for(let i=0;i<224;i+=8){const px=16+i,py=96+Math.sin(i*.08)*12;i?x.lineTo(px,py):x.moveTo(px,py)}
  x.stroke();
  return _aqConsoleTex=new THREE.CanvasTexture(cv);
}
const _scrTexCache={};
function getStructScrTex(key){
  if(_scrTexCache[key])return _scrTexCache[key];
  const isRad=key==='radio';
  const cv=document.createElement('canvas');cv.width=isRad?256:512;cv.height=isRad?128:192;const x=cv.getContext('2d');
  if(isRad){
    x.fillStyle='#061824';x.fillRect(0,0,256,128);
    x.strokeStyle='#55ff99';x.lineWidth=3;x.strokeRect(4,4,248,120);
    x.fillStyle='#55ff99';x.font='bold 14px system-ui';x.fillText('RÁDIO HELIOS-9 // TX',14,25);
    x.fillStyle='#4fd1ff';x.font='bold 11px monospace';x.fillText('FREQ: 142.8 MHz  |  ON AIR',14,44);
    const cols=['#55ff99','#4fd1ff','#ffd34a','#55ff99','#4fd1ff','#c66bff','#55ff99','#ffd34a'];
    for(let i=0;i<8;i++){const h=22+(i*17)%42;x.fillStyle=cols[i];x.fillRect(18+i*28,112-h,18,h)}
    return _scrTexCache[key]=new THREE.CanvasTexture(cv);
  }
  const cfgs={
    canteen:['REFEITÓRIO HELIOS-9 // MENU','NUTRIÇÃO & SINTETIZADOR ATIVO','#ffaa44'],
    garage:['OFICINA DE FROTA // DIAGNÓSTICO','ELEVADOR HIDRÁULICO & CARGA ONLINE','#ffd34a'],
    lab:['LAB QUÂNTICO // ANÁLISE CRATERA','RESSONÂNCIA ESTÁVEL · AMOSTRA ATIVA','#c66bff'],
    bed:['CÁPSULA DE REPOUSO // SINAIS VITAIS','O2: 100% · FADIGA: 0% · SONO REM','#4fd1ff']
  }[key];
  const gr=x.createLinearGradient(0,0,0,192);gr.addColorStop(0,'#081b2e');gr.addColorStop(1,'#040c18');
  x.fillStyle=gr;x.fillRect(0,0,512,192);
  x.strokeStyle=cfgs[2];x.lineWidth=4;x.strokeRect(6,6,500,180);
  x.fillStyle=cfgs[2];x.font='bold 24px system-ui';x.fillText(cfgs[0],20,40);
  x.fillStyle='#b8d8f8';x.font='bold 14px monospace';x.fillText(cfgs[1],20,66);
  if(key==='canteen'){
    const its=['SOPA ÁRTICA','ENSOPADO VULC.','PROTEÍNA 2X','PIZZA LUNAR'],cls=['#4fd1ff','#ff7722','#55ff99','#ffd34a'];
    its.forEach((it,i)=>{const bx=20+(i%2)*240,by=86+Math.floor(i/2)*46;x.fillStyle='rgba(255,255,255,.06)';x.fillRect(bx,by,224,36);x.fillStyle=cls[i];x.fillRect(bx,by,6,36);x.fillStyle='#eef6ff';x.font='bold 14px monospace';x.fillText(it,bx+16,by+23)});
  }else if(key==='garage'){
    x.strokeStyle='#ffd34a';x.lineWidth=3;x.strokeRect(24,84,190,82);
    x.fillStyle='#55ff99';x.font='bold 14px monospace';
    x.fillText('ROVER MK-III: 100%',36,112);x.fillText('MECH TITÃ-9 : 100%',36,136);x.fillText('HOVERBIKE   : 100%',36,160);
    for(let i=0;i<6;i++){x.fillStyle=i%2?'#4fd1ff':'#ffd34a';const h=28+((i*23)%60);x.fillRect(248+i*38,166-h,24,h)}
  }else if(key==='lab'){
    x.strokeStyle='#c66bff';x.lineWidth=3;x.beginPath();for(let i=0;i<300;i+=6){const px=22+i,py=128+Math.sin(i*.08)*26;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
    x.strokeStyle='#4fd1ff';x.beginPath();for(let i=0;i<300;i+=6){const px=22+i,py=128+Math.cos(i*.08)*26;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
    x.strokeStyle='#ffd34a';x.lineWidth=3;x.strokeRect(344,82,140,86);x.fillStyle='#c66bff';x.font='bold 15px monospace';x.fillText('CRISTAL 99%',360,130);
  }else{
    x.strokeStyle='#55ff99';x.lineWidth=3;x.beginPath();for(let i=0;i<460;i+=5){const px=24+i,py=128+Math.sin(i*.09)*18+(i%60===0?-28:0);i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
  }
  return _scrTexCache[key]=new THREE.CanvasTexture(cv);
}
function place(t,x,z,r,hpOverride,lvOverride){
  if(t=='heat')return;
  const g=new THREE.Group();g.position.set(x,H(x,z),z);g.rotation.y=r||0;
  const M=(geo,c,em,y,p)=>{const o=new THREE.Mesh(geo,getStructMat(c,em));o.castShadow=!touch;o.position.y=y;(p||g).add(o);return o};
  const Bx=(w,h,d,c,em,y,p)=>M(new THREE.BoxGeometry(w,h,d),c,em,y,p);
  const Cy=(a,b,h,c,em,y,p)=>M(new THREE.CylinderGeometry(a,b,h,10),c,em,y,p);
  let L=null,head=null,spin=null,spin2=null,drill=null,bagG=null,solarHead=null,bikeWheel=null,bubbles=null,kelps=null,radar=null,siren=null;

  if(t=='wall'){
    // Barreira Balística MK-III (v64.28)
    Bx(2.85,.28,1.08,0x1b2430,0,.14);
    Bx(2.56,1.38,.64,0x3a495c,0,.94);
    const frontW=Bx(2.42,1.12,.22,0x2c3a4c,0,.84);frontW.position.z=.34;frontW.rotation.x=-.14;
    for(const sx of[-1.24,1.24]){
      Bx(.38,1.68,.92,0x243142,0,.92).position.x=sx;
      Bx(.42,.12,.96,0xd9822b,0x552200,1.52).position.x=sx;
      Bx(.10,.95,.96,0x4fd1ff,0x22ccff,.92).position.x=sx;
    }
    Bx(2.64,.16,.76,0xd9822b,0x552200,1.64);
    Bx(2.2,.08,.12,0x4fd1ff,0x22ccff,1.78);
  }
  else if(t=='fence'){
    // Barreira de Arco Voltaico MK-III (v64.28)
    for(const sx of[-1.24,1.24]){
      Cy(.24,.34,.26,0x192330,0,.13).position.x=sx;
      Bx(.26,1.65,.26,0x2d3c4e,0,.96).position.x=sx;
      Bx(.32,.10,.32,0xd9822b,0x552200,.34).position.x=sx;
      for(const y of[.62,1.12,1.58]){const rf=M(new THREE.TorusGeometry(.22,.038,6,16),0x4fd1ff,0x22ccff,y);rf.position.x=sx;rf.rotation.x=Math.PI/2}
      M(new THREE.OctahedronGeometry(.20,0),0x9ff8ff,0x22ccff,1.98).position.x=sx;
    }
    for(const y of[.62,1.12,1.58])Bx(2.38,.065,.065,0xcff8ff,0x4fd1ff,y);
    const curtain=new THREE.Mesh(new THREE.PlaneGeometry(2.35,1.26),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.20,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
    curtain.position.y=1.10;g.add(curtain);
    L=halo(0x4fd1ff,.18);L.scale.setScalar(2.4);L.position.y=1.2;g.add(L);
  }
  else if(t=='gate'){
    // Pórtico de Segurança MK-III (v64.28)
    for(const sx of[-1.32,1.32]){
      Bx(.48,.24,.88,0x182230,0,.12).position.x=sx;
      Bx(.36,2.25,.64,0x2d3c4e,0,1.22).position.x=sx;
      Bx(.40,.14,.68,0xd9822b,0x552200,.42).position.x=sx;
      Bx(.10,1.72,.68,0x55ff99,0x22ee77,1.26).position.x=sx*.88;
      Bx(.32,1.88,.18,0x3c4d62,0,1.10).position.set(sx*.78,1.10,0);
    }
    Bx(3.18,.34,.78,0x222f40,0,2.38);
    Bx(2.96,.10,.82,0xd9822b,0x552200,2.56);
    Bx(1.65,.14,.16,0x55ff99,0x22ee77,2.38).position.z=.36;
    Bx(1.65,.14,.16,0x55ff99,0x22ee77,2.38).position.z=-.36;
    const sensor=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.0),new THREE.MeshBasicMaterial({color:0x55ff99,transparent:true,opacity:.11,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
    sensor.position.y=1.12;g.add(sensor);
  }
  else if(t=='gen'){
    // Purificador Atmosférico de O₂ MK-III (v64.28)
    Cy(.98,1.18,.24,0x1a2432,0,.12);
    M(new THREE.TorusGeometry(1.02,.042,6,24),0x4fd1ff,0x1ea8ff,.26).rotation.x=Math.PI/2;
    for(let k=0;k<4;k++){
      const a=k*1.5708+.7854,ca=Math.cos(a),sa=Math.sin(a);
      const ft=Bx(.30,.12,.36,0x161f2b,0,.06);ft.position.set(ca*1.05,.06,sa*1.05);ft.rotation.y=-a;
      const hz=Bx(.22,.05,.20,0xd9822b,0x552200,.14);hz.position.set(ca*1.05,.14,sa*1.05);hz.rotation.y=-a;
    }
    const tube=new THREE.Mesh(new THREE.CylinderGeometry(.46,.46,1.38,16),new THREE.MeshStandardMaterial({color:0x4fd1ff,emissive:0x1088cc,emissiveIntensity:.55,transparent:true,opacity:.36,roughness:.12}));
    tube.position.y=1.02;g.add(tube);
    Cy(.18,.18,1.32,0x8ef4ff,0x22ccff,1.02);
    for(const y of[.52,1.02,1.52])M(new THREE.TorusGeometry(.50,.038,6,20),0x2d3e52,0,y).rotation.x=Math.PI/2;
    bubbles=[];
    const mBubO=new THREE.MeshBasicMaterial({color:0xd8fbff,transparent:true,opacity:.8});
    for(let bi=0;bi<7;bi++){
      const bm=new THREE.Mesh(new THREE.SphereGeometry(.05+(bi%3)*.018,6,6),mBubO);
      const a=bi*.95;bm.position.set(Math.cos(a)*.24,.5+bi*.18,Math.sin(a)*.24);
      g.add(bm);bubbles.push({m:bm,bx:Math.cos(a)*.24,bz:Math.sin(a)*.24,ph:bi*.45,yMin:.45,ySpan:1.12,amp:.05});
    }
    for(const sx of[-.74,.74]){
      Cy(.20,.22,1.16,0x254866,0,.92).position.set(sx,.92,0);
      Cy(.22,.22,.14,0x4fd1ff,0x22ccff,1.22).position.set(sx,1.22,0);
      Cy(.22,.22,.12,0x55ff99,0x22ee77,.62).position.set(sx,.62,0);
      Cy(.23,.23,.12,0x18222e,0,1.52).position.set(sx,1.52,0);
    }
    Bx(.42,.48,.16,0x1e2c3e,0,.84).position.set(0,.84,.54);
    Bx(.30,.18,.04,0x55ff99,0x22ee77,.92).position.set(0,.92,.62);
    Cy(.56,.62,.20,0x28384c,0,1.80);
    spin=new THREE.Group();spin.position.y=2.04;g.add(spin);
    Cy(.14,.14,.14,0x55ff99,0x22ee77,0,spin);
    for(let k=0;k<4;k++){const bl=Bx(.78,.04,.16,0x7fe8ff,0x22ccff,0,spin);bl.rotation.y=k*0.7854;bl.rotation.x=.28}
    L=halo(0x4fd1ff,.22);L.scale.setScalar(2.4);L.position.y=1.45;g.add(L);
  }
  else if(t=='gh'){
    // Biodomo Hidropônico MK-III (v64.28)
    Cy(1.48,1.68,.30,0x1d2938,0,.15);
    M(new THREE.TorusGeometry(1.52,.05,6,28),0x55ff99,0x22ee77,.32).rotation.x=Math.PI/2;
    for(let k=0;k<4;k++){
      const a=k*1.5708+.7854,ca=Math.cos(a),sa=Math.sin(a);
      const ft=Bx(.32,.14,.38,0x17202c,0,.07);ft.position.set(ca*1.62,.07,sa*1.62);ft.rotation.y=-a;
      const hz=Bx(.22,.05,.20,0xd9822b,0x552200,.16);hz.position.set(ca*1.62,.16,sa*1.62);hz.rotation.y=-a;
      M(new THREE.TorusGeometry(1.42,.055,6,18,Math.PI),0x36485e,0,.32).rotation.y=a;
    }
    Cy(1.22,1.28,.22,0x2c221c,0,.40);
    Cy(.78,.84,.28,0x263830,0,.64);
    for(let k=0;k<6;k++){
      const a=k*1.047,ca=Math.cos(a),sa=Math.sin(a);
      Cy(.06,.10,.46,0x1f8a52,0x0c4428,.74).position.set(ca*.88,.74,sa*.88);
      M(new THREE.DodecahedronGeometry(.22,0),0x48f098,0x18cc66,.96).position.set(ca*.88,.96,sa*.88);
      if(k%2===0)M(new THREE.OctahedronGeometry(.14,0),0x4fd1ff,0x22ccff,1.12).position.set(ca*.46,1.12,sa*.46);
    }
    Cy(.12,.16,1.15,0x344a60,0,.92);
    spin=new THREE.Group();spin.position.y=1.42;g.add(spin);
    M(new THREE.TorusGeometry(.56,.04,6,22),0x9fffe0,0x44ffaa,0,spin).rotation.x=Math.PI/2;
    M(new THREE.OctahedronGeometry(.18,0),0x55ff99,0x22ee77,.12,spin);
    const dome=new THREE.Mesh(new THREE.SphereGeometry(1.38,22,12,0,6.283,0,1.57),new THREE.MeshStandardMaterial({color:0x77ffbb,emissive:0x104430,emissiveIntensity:.35,transparent:true,opacity:.26,roughness:.08,metalness:.2,side:THREE.DoubleSide,depthWrite:false}));
    dome.position.y=.32;g.add(dome);
    Cy(.24,.24,.88,0x243648,0,.62).position.set(1.56,.62,0);
    Cy(.26,.26,.24,0x55ff99,0x22ee77,.78).position.set(1.56,.78,0);
    L=halo(0x55ff99,.22);L.scale.setScalar(3.2);L.position.y=1.15;g.add(L);
  }
  else if(t=='solar'){
    // Helióstato Solar MK-III (v64.27): base octogonal c/ 4 sapatas, acumuladores laterais, pistão dourado e 3 asas fotovoltaicas rastreadoras
    Cy(1.06,1.28,.24,0x1b2432,0,.12);
    Cy(.84,.94,.16,0x2a374a,0,.32);
    M(new THREE.TorusGeometry(1.1,.042,6,24),0x4fd1ff,0x1ea8ff,.27).rotation.x=Math.PI/2;
    for(let k=0;k<4;k++){
      const a=k*1.5708+.7854,ca=Math.cos(a),sa=Math.sin(a);
      const ft=Bx(.34,.14,.42,0x18202c,0,.07);ft.position.set(ca*1.12,.07,sa*1.12);ft.rotation.y=-a;
      const hz=Bx(.24,.05,.24,0xd9822b,0x662c00,.15);hz.position.set(ca*1.12,.15,sa*1.12);hz.rotation.y=-a;
    }
    Bx(.72,.52,.64,0x233042,0,.62).position.set(0,.62,-.28);
    Bx(.48,.16,.06,0x55ff99,0x22ee77,.68).position.set(0,.68,-.61);
    for(const sx of[-.54,.54]){
      Cy(.18,.20,.64,0x2d3c50,0,.66).position.set(sx,.66,.12);
      Cy(.20,.20,.10,0x55ff99,0x22ee77,.82).position.set(sx,.82,.12);
      Cy(.20,.20,.08,0x4fd1ff,0x22bbff,.52).position.set(sx,.52,.12);
    }
    Cy(.22,.30,1.22,0x37465a,0,1.02);
    M(new THREE.TorusGeometry(.30,.04,6,18),0xffd34a,0xaa6600,1.52).rotation.x=Math.PI/2;
    const pist=Cy(.065,.065,.88,0xd98a22,0x552200,1.16);pist.position.set(0,1.16,.34);pist.rotation.x=-.42;
    solarHead=new THREE.Group();solarHead.position.set(0,1.76,0);g.add(solarHead);
    Cy(.36,.32,.26,0x222f40,0,0,solarHead);
    const arrG=new THREE.Group();arrG.position.set(0,.22,0);arrG.rotation.x=-.48;solarHead.add(arrG);
    const cMat=getSolarCellMat();
    Bx(2.05,.10,1.88,0x253244,0,0,arrG);
    const mainP=new THREE.Mesh(new THREE.BoxGeometry(1.88,.04,1.72),cMat);mainP.position.y=.06;mainP.castShadow=!touch;arrG.add(mainP);
    Bx(2.10,.05,.07,0x4fd1ff,0x22ccff,.06,arrG).position.z=.94;
    Bx(2.10,.05,.07,0x4fd1ff,0x22ccff,.06,arrG).position.z=-.94;
    for(const sgn of[-1,1]){
      const wg=new THREE.Group();wg.position.set(sgn*1.08,0,0);wg.rotation.z=-sgn*.16;arrG.add(wg);
      Bx(1.02,.08,1.62,0x2b3a4e,0,0,wg).position.x=sgn*.52;
      const wp=new THREE.Mesh(new THREE.BoxGeometry(.88,.04,1.46),cMat);wp.position.set(sgn*.52,.05,0);wp.castShadow=!touch;wg.add(wp);
      Bx(.14,.12,.32,0xd9822b,0x552200,0,wg).position.set(0,0,-.52);
      Bx(.14,.12,.32,0xd9822b,0x552200,0,wg).position.set(0,0,.52);
      Bx(.05,.05,1.64,0x55ff99,0x22ee77,.05,wg).position.x=sgn*1.02;
    }
    Cy(.22,.28,.16,0x1c2736,0,.12,arrG);
    M(new THREE.TorusGeometry(.24,.032,6,18),0xffd34a,0xff9a2e,.18,arrG).rotation.x=Math.PI/2;
    M(new THREE.OctahedronGeometry(.14,0),0xfff4a8,0xffaa00,.34,arrG);
    L=halo(0xffd34a,.22);L.scale.setScalar(2.4);L.position.set(0,2.35,0);g.add(L);
  }
  else if(t=='lamp'){
    // Torre Holofote Tático MK-III (v64.28)
    Cy(.66,.86,.24,0x1a2330,0,.12);
    Cy(.48,.56,.16,0x2b384a,0,.30);
    M(new THREE.TorusGeometry(.70,.038,6,22),0x4fd1ff,0x1ea8ff,.25).rotation.x=Math.PI/2;
    for(let k=0;k<4;k++){
      const a=k*1.5708+.7854,ca=Math.cos(a),sa=Math.sin(a);
      const ft=Bx(.24,.12,.30,0x171f2a,0,.06);ft.position.set(ca*.78,.06,sa*.78);ft.rotation.y=-a;
      const hz=Bx(.18,.04,.16,0xd9822b,0x552200,.13);hz.position.set(ca*.78,.13,sa*.78);hz.rotation.y=-a;
    }
    Bx(.42,.66,.38,0x253345,0,.64).position.set(.34,.64,0);
    Bx(.10,.44,.14,0x55ff99,0x22ee77,.66).position.set(.56,.66,0);
    Cy(.14,.22,2.15,0x3c4d62,0,1.38);
    Cy(.10,.14,2.05,0x5a6d82,0,3.25);
    for(const y of[1.45,2.45,3.45])M(new THREE.TorusGeometry(.24,.032,6,16),0x4fd1ff,0x22bbff,y).rotation.x=Math.PI/2;
    Cy(.36,.42,.22,0x202c3c,0,4.28);
    Bx(.96,.16,.96,0x2d3c50,0,4.42);
    Cy(.12,.14,.32,0xffd34a,0xff9a2e,4.64);
    for(let k=0;k<4;k++){
      const a=k*1.5708,ca=Math.cos(a),sa=Math.sin(a);
      const lg=new THREE.Group();lg.position.set(ca*.52,4.34,sa*.52);lg.rotation.y=-a;
      const housing=Bx(.24,.28,.44,0x1b2533,0,0,lg);housing.rotation.z=-.48;
      const lens=Bx(.06,.22,.36,0xfff6d2,0xffe699,0,lg);lens.position.set(.11,-.05,0);lens.rotation.z=-.48;
      const lbm=new THREE.Mesh(new THREE.ConeGeometry(.95,3.6,10,1,true),new THREE.MeshBasicMaterial({color:0xfff2c2,transparent:true,opacity:.09,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
      lbm.position.set(1.15,-1.75,0);lbm.rotation.z=.46;lg.add(lbm);g.add(lg);
    }
    L=halo(0xfff2cc,.32);L.scale.setScalar(4.2);L.position.y=4.45;g.add(L);
  }
  else if(t=='alarm'){
    // Torre Radar de Alerta MK-III (v64.28)
    Cy(.78,.98,.24,0x1a2330,0,.12);
    Cy(.58,.68,.16,0x2a3648,0,.30);
    M(new THREE.TorusGeometry(.82,.04,6,22),0xff3b30,0xff1111,.26).rotation.x=Math.PI/2;
    for(let k=0;k<4;k++){
      const a=k*1.5708+.7854,ca=Math.cos(a),sa=Math.sin(a);
      const ft=Bx(.26,.12,.34,0x161e2a,0,.06);ft.position.set(ca*.90,.06,sa*.90);ft.rotation.y=-a;
      const hz=Bx(.20,.05,.18,0xffaa22,0x663000,.14);hz.position.set(ca*.90,.14,sa*.90);hz.rotation.y=-a;
    }
    Bx(.58,.62,.48,0x243242,0,.64);
    Bx(.38,.18,.06,0xff4433,0xff1111,.72).position.z=.25;
    Cy(.14,.22,2.15,0x3b4b60,0,1.62);
    for(const y of[1.25,1.85,2.35])M(new THREE.TorusGeometry(.32,.032,6,18),0xff3b30,0xcc1111,y).rotation.x=Math.PI/2;
    Cy(.42,.48,.16,0x222e3e,0,2.68);
    radar=new THREE.Group();radar.position.y=3.02;g.add(radar);
    Cy(.22,.24,.44,0x2a384a,0,-.06,radar);
    const rDish=new THREE.Mesh(new THREE.ConeGeometry(.62,.32,12,1,true),new THREE.MeshStandardMaterial({color:0xdce8f5,emissive:0xff4433,emissiveIntensity:.35,metalness:.6,roughness:.32,side:THREE.DoubleSide}));
    rDish.rotation.x=-1.15;rDish.position.set(0,.16,.28);radar.add(rDish);
    const rFeed=Cy(.03,.03,.38,0xffaa22,0x883300,.16,radar);rFeed.rotation.x=Math.PI/2-.35;rFeed.position.set(0,.18,.44);
    siren=new THREE.Group();siren.position.y=3.48;g.add(siren);
    M(new THREE.CylinderGeometry(.24,.26,.34,12),0xff2a2a,0xff1111,0,siren);
    Cy(.28,.28,.08,0x1d2634,0,.20,siren);
    for(const sgn of[-1,1]){
      const cone=new THREE.Mesh(new THREE.ConeGeometry(.42,1.65,10,1,true),new THREE.MeshBasicMaterial({color:0xff3322,transparent:true,opacity:.24,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
      cone.rotation.z=sgn*Math.PI/2;cone.position.x=sgn*.95;siren.add(cone);
    }
    L=halo(0xff3322,.26);L.scale.setScalar(2.5);L.position.y=3.5;g.add(L);
  }
  else if(t=='chest'){
    // Cofre Blindado Helios MK-III (v64.28)
    Bx(1.98,.18,1.32,0x17202c,0,.09);
    Bx(1.82,.96,1.14,0x2c3a4c,0,.64);
    Bx(1.90,.20,1.22,0x1e2938,0,1.14);
    Bx(1.86,.18,1.18,0xd9822b,0x552200,.68);
    for(const sx of[-.76,-.26,.26,.76])Bx(.14,1.08,1.24,0x1c2532,0,.68).position.x=sx;
    Bx(.54,.44,.14,0x16202e,0,.68).position.z=.58;
    Bx(.34,.18,.04,0x4fd1ff,0x22ccff,.74).position.z=.65;
    Bx(.34,.08,.04,0xffd34a,0xff9a2e,.54).position.z=.65;
    for(const sx of[-.98,.98])Bx(.10,.36,.52,0xffaa22,0x663000,.72).position.x=sx;
    Bx(1.22,.06,.16,0x55ff99,0x22ee77,1.27);
  }
  else if(t=='work'){
    // Forja Molecular & Refinaria MK-III (v64.28)
    Bx(2.65,.20,1.56,0x192330,0,.10);
    Bx(2.44,.92,1.32,0x2b394a,0,.64);
    Bx(2.50,.08,1.38,0xd9822b,0x552200,1.12);
    Cy(.36,.42,.92,0x252f3d,0,1.56).position.set(-.82,1.56,-.08);
    Cy(.26,.26,.54,0xff7722,0xff4400,1.56).position.set(-.82,1.56,-.08);
    const frW=M(new THREE.TorusGeometry(.40,.045,6,18),0xffaa22,0xff6600,1.56);frW.position.set(-.82,1.56,-.08);frW.rotation.x=Math.PI/2;
    Cy(.14,.20,.58,0x3c4b5e,0,2.24).position.set(-.82,2.24,-.08);
    for(const sx of[-.95,1.05])Bx(.16,1.42,.18,0x37475a,0,1.82).position.set(sx,1.82,-.56);
    Bx(2.24,.16,.24,0x37475a,0,2.52).position.set(.05,2.52,-.56);
    Bx(1.65,.05,.08,0xffaa33,0xff6600,2.42).position.set(.05,2.42,-.50);
    const arm1=Bx(.10,.62,.10,0x687b90,0,2.16);arm1.position.set(.68,2.16,-.28);arm1.rotation.set(.52,0,.28);
    M(new THREE.SphereGeometry(.08,8,8),0xffd34a,0xff8800,1.82).position.set(.56,1.82,-.02);
    Bx(.54,.12,.36,0x5c6e84,0,1.22).position.set(.28,1.22,.14);
    spin=M(new THREE.OctahedronGeometry(.22,0),0xc66bff,0x9933ff,1.48);spin.position.set(.28,1.48,.14);
    L=halo(0xff8822,.22);L.scale.setScalar(2.4);L.position.set(-.82,1.65,0);g.add(L);
  }
  else if(t=='radio'){
    // Estação de Comunicações & Rádio MK-III (v64.28)
    Bx(1.88,.24,1.52,0x1a2330,0,.12);
    Bx(1.56,.16,1.24,0x2a374a,0,.32);
    M(new THREE.TorusGeometry(.96,.04,6,24),0x55ff99,0x22ee77,.27).rotation.x=Math.PI/2;
    Bx(1.26,.94,.76,0x233042,0,.84).position.z=-.10;
    const scrR=new THREE.Mesh(new THREE.BoxGeometry(.98,.48,.06),new THREE.MeshBasicMaterial({map:getStructScrTex('radio')}));
    scrR.position.set(0,.98,.30);scrR.rotation.x=-.14;g.add(scrR);
    Bx(1.06,.06,.10,0x55ff99,0x22ee77,1.25).position.z=.29;
    for(const sx of[-.78,.78]){
      Bx(.28,.84,.58,0x1d2838,0,.80).position.set(sx,.80,-.04);
      const spk=Cy(.11,.11,.08,0x4fd1ff,0x22ccff,.96);spk.rotation.x=Math.PI/2;spk.position.set(sx,.96,.25);
      const spk2=Cy(.12,.12,.08,0x55ff99,0x22ee77,.62);spk2.rotation.x=Math.PI/2;spk2.position.set(sx,.62,.25);
    }
    Cy(.12,.18,2.65,0x45566c,0,2.45).position.z=-.32;
    for(let k=0;k<3;k++){const a=k*2.0943;Cy(.035,.045,2.45,0x647890,0,2.38).position.set(Math.cos(a)*.24,2.38,-.32+Math.sin(a)*.24)}
    for(const y of[1.85,2.55,3.25]){const rr=M(new THREE.TorusGeometry(.30,.032,6,18),y===2.55?0x55ff99:0x4fd1ff,y===2.55?0x22ee77:0x1ea8ff,y);rr.position.z=-.32;rr.rotation.x=Math.PI/2}
    spin=new THREE.Group();spin.position.set(0,3.82,-.32);g.add(spin);
    const d1=new THREE.Mesh(new THREE.ConeGeometry(.48,.24,12,1,true),new THREE.MeshStandardMaterial({color:0xdce8f5,emissive:0x4fd1ff,emissiveIntensity:.35,metalness:.6,roughness:.32,side:THREE.DoubleSide}));
    d1.rotation.x=-1.1;d1.position.set(0,0,.22);spin.add(d1);
    M(new THREE.SphereGeometry(.14,10,8),0x55ff99,0x22ee77,.36,spin);
    M(new THREE.TorusGeometry(.42,.025,6,20),0x55ff99,0x22ee77,.36,spin).rotation.x=Math.PI/2;
    L=halo(0x55ff99,.22);L.scale.setScalar(2.4);L.position.set(0,4.15,-.32);g.add(L);
  }
  else if(t=='lab'){
    // Estação de Pesquisa Quântica MK-III (v64.28)
    Bx(2.58,.20,1.62,0x182230,0,.10);
    Bx(2.38,.92,1.36,0x223044,0,.64);
    Bx(2.44,.08,1.42,0xc66bff,0x8822dd,1.12);
    Bx(2.24,1.18,.14,0x16202e,0,1.76).position.z=-.62;
    const scrL=new THREE.Mesh(new THREE.BoxGeometry(1.96,.88,.06),new THREE.MeshBasicMaterial({map:getStructScrTex('lab')}));
    scrL.position.set(0,1.78,-.53);g.add(scrL);
    for(const[tx,col]of[[-.88,0x55ff99],[-.64,0x4fd1ff]]){
      Cy(.09,.09,.56,col,col,1.44).position.set(tx,1.44,.22);
      Cy(.11,.11,.08,0x1c2836,0,1.72).position.set(tx,1.72,.22);
    }
    Bx(.34,.44,.32,0x2c3d52,0,1.38).position.set(.82,1.38,.18);
    Cy(.06,.08,.36,0x7fe8ff,0x22ccff,1.68).position.set(.82,1.68,.18);
    Cy(.38,.44,.16,0x28183c,0,1.24).position.z=.12;
    spin=new THREE.Group();spin.position.set(0,1.82,.12);g.add(spin);
    M(new THREE.OctahedronGeometry(.34,0),0xe6a8ff,0xb844ff,0,spin);
    M(new THREE.TorusGeometry(.52,.038,6,22),0xc66bff,0x9933ff,0,spin).rotation.x=Math.PI/2;
    spin2=M(new THREE.TorusGeometry(.42,.028,6,18),0x4fd1ff,0x22ccff,1.82);spin2.position.z=.12;spin2.rotation.set(.6,.3,0);
    L=halo(0xc66bff,.24);L.scale.setScalar(2.6);L.position.set(0,1.82,.12);g.add(L);
  }
  else if(t=='extr'){
    // Extrator Sísmico MK-III (v64.26): plataforma c/ 4 sapatas hidráulicas, torre derrick 4 pilares, broca helicoidal giratória e silo de minério
    Cy(1.16,1.38,.32,0x242f3e,0,.16);
    Cy(.62,.68,.38,0x131922,0,.20);
    M(new THREE.TorusGeometry(1.16,.052,6,26),0x55ff99,0x22ee77,.34).rotation.x=Math.PI/2;
    M(new THREE.TorusGeometry(.62,.048,6,20),0xd9822b,0x552200,.39).rotation.x=Math.PI/2;
    for(let k=0;k<4;k++){
      const a=k*1.5708+.7854,ca=Math.cos(a),sa=Math.sin(a);
      const st=Bx(.24,.34,.68,0x354356,0,.24);st.position.set(ca*1.12,.24,sa*1.12);st.rotation.y=-a;
      const ft=Bx(.38,.12,.38,0x18202c,0,.06);ft.position.set(ca*1.38,.06,sa*1.38);ft.rotation.y=-a;
      const hz=Bx(.28,.06,.18,0xffaa22,0x663300,.14);hz.position.set(ca*1.38,.14,sa*1.38);hz.rotation.y=-a;
      const leg=Bx(.14,2.24,.14,0x58687c,0,1.32);leg.position.set(ca*.68,1.32,sa*.68);leg.rotation.set(-sa*.18,0,ca*.18);
    }
    const midR=M(new THREE.TorusGeometry(.66,.045,6,4),0x36465a,0,1.46);midR.rotation.set(Math.PI/2,0,.7854);
    Cy(.72,.82,.38,0x2b384a,0,2.34);
    Cy(.46,.56,.24,0xd9822b,0x441a00,2.60);
    M(new THREE.TorusGeometry(.76,.04,6,20),0x55ff99,0x22ee77,2.36).rotation.x=Math.PI/2;
    Cy(.12,.16,.24,0x1d2634,0,2.80);
    M(new THREE.SphereGeometry(.13,10,8),0xffaa22,0xff7700,2.98);
    // Broca helicoidal articulada (sobe/desce e gira!)
    drill=new THREE.Group();drill.position.y=1.16;g.add(drill);
    Cy(.16,.16,1.85,0x3d4f64,0,.15,drill);
    Cy(.34,.04,1.25,0x2a8a5a,0x55ff99,-.22,drill);
    [-.55,-.28,-.01,.26].forEach((fy,fi)=>{
      const fl=M(new THREE.TorusGeometry(.16+fi*.07,.048,6,14),0x8ef5c2,0x44ee88,fy,drill);
      fl.rotation.set(Math.PI/2+.24,fi*.7,0);
    });
    // Silo coletor lateral c/ minérios + cilindro pressurizado + barra de status
    Bx(.66,.76,.72,0x283546,0,.68).position.set(.94,.68,0);
    Bx(.72,.10,.78,0x45566c,0,1.06).position.set(.94,1.06,0);
    M(new THREE.OctahedronGeometry(.18,0),0xb06bff,0x9933ff,1.16).position.set(.86,1.16,-.12);
    M(new THREE.OctahedronGeometry(.15,0),0x55ff99,0x22dd77,1.14).position.set(1.04,1.14,.14);
    const pipe=Cy(.09,.09,.62,0x627388,0,.84);pipe.position.set(.56,.84,0);pipe.rotation.z=Math.PI/2-.35;
    Cy(.22,.22,.92,0x36475c,0,.78).position.set(-.92,.78,0);
    Cy(.24,.24,.12,0xd9822b,0x552200,1.12).position.set(-.92,1.12,0);
    Cy(.24,.24,.12,0xd9822b,0x552200,.48).position.set(-.92,.48,0);
    Bx(.08,.58,.12,0x55ff99,0x22ee77,.80).position.set(-.92,.80,.22);
  }
  else if(t=='bed'){
    // Cápsula Criogênica de Repouso MK-III (v64.28)
    Bx(2.45,.20,1.38,0x182332,0,.10);
    Bx(2.26,.34,1.18,0x28384c,0,.36);
    Bx(2.34,.06,1.24,0x4fd1ff,0x22bbff,.24);
    Bx(1.98,.18,.94,0xdceeff,0x185588,.62);
    Bx(.42,.14,.84,0xe8f6ff,0x4fd1ff,.74).position.set(-.72,.74,0);
    const canopy=new THREE.Mesh(new THREE.CylinderGeometry(.56,.56,1.55,16,1,true,0,Math.PI),new THREE.MeshStandardMaterial({color:0x66e0ff,emissive:0x106699,emissiveIntensity:.45,transparent:true,opacity:.32,roughness:.08,metalness:.2,side:THREE.DoubleSide,depthWrite:false}));
    canopy.rotation.z=Math.PI/2;canopy.rotation.x=-Math.PI/2;canopy.position.set(-.22,.62,0);g.add(canopy);
    for(const ax of[-.98,-.22,.54]){const ar=M(new THREE.TorusGeometry(.57,.045,6,18,Math.PI),0x364a62,0,.62);ar.rotation.y=Math.PI/2;ar.position.x=ax}
    Bx(.34,1.28,1.14,0x1e2c3e,0,.84).position.set(-1.12,.84,0);
    const vScr=new THREE.Mesh(new THREE.BoxGeometry(.06,.48,.78),new THREE.MeshBasicMaterial({map:getStructScrTex('bed')}));
    vScr.position.set(-.94,1.18,0);g.add(vScr);
    for(const sz of[-.34,.34]){
      Cy(.12,.12,.82,0x4fd1ff,0x22ccff,.86).position.set(-1.34,.86,sz);
      Cy(.14,.14,.10,0x55ff99,0x22ee77,1.18).position.set(-1.34,1.18,sz);
    }
    L=halo(0x4fd1ff,.20);L.scale.setScalar(2.2);L.position.y=1.1;g.add(L);
  }
  else if(t=='portal'){
    // Portal Quântico Helios MK-III (v64.28)
    Cy(1.65,1.92,.24,0x162234,0,.12);
    Cy(1.36,1.48,.14,0x22364e,0,.30);
    M(new THREE.TorusGeometry(1.52,.05,6,32),0x4fd1ff,0x22ccff,.28).rotation.x=Math.PI/2;
    for(const sx of[-1.36,1.36]){
      Bx(.38,2.45,.52,0x26384e,0,1.42).position.x=sx;
      Bx(.44,.14,.58,0xd9822b,0x552200,.52).position.x=sx;
      Bx(.10,1.85,.56,0x4fd1ff,0x22ccff,1.42).position.x=sx*.88;
    }
    M(new THREE.TorusGeometry(1.26,.14,8,36),0x2b3e56,0,1.62);
    for(let k=0;k<6;k++){const a=k*1.0472,ch=Bx(.20,.14,.22,0xffd34a,0xff9a2e,1.62+Math.sin(a)*1.26);ch.position.x=Math.cos(a)*1.26;ch.rotation.z=a}
    spin=M(new THREE.TorusGeometry(1.08,.075,8,32),0x4fd1ff,0x22ccff,1.62);
    spin2=M(new THREE.TorusGeometry(.88,.045,6,26),0xc66bff,0x9933ff,1.62);
    const innerP=new THREE.Mesh(new THREE.CircleGeometry(1.02,28),new THREE.MeshBasicMaterial({color:0x22ccff,transparent:true,opacity:.34,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
    innerP.position.y=1.62;g.add(innerP);
    M(new THREE.OctahedronGeometry(.22,0),0x9ff8ff,0x4fd1ff,3.06);
    L=halo(0x4fd1ff,.28);L.scale.setScalar(3.6);L.position.y=1.62;g.add(L);
  }
  else if(t=='bat'){
    // Banco de Baterias Criogênicas MK-III (v64.26): base transformadora, 4 células verdes blindadas, 2 capacitores laterais e núcleo magnético giratório
    Bx(1.82,.24,1.82,0x1b2432,0,.12);
    Bx(1.48,.18,1.48,0x2a374a,0,.33);
    M(new THREE.TorusGeometry(.86,.042,6,24),0x4fd1ff,0x22b8ff,.43).rotation.x=Math.PI/2;
    for(const sx of[-.82,.82])for(const sz of[-.82,.82]){
      Bx(.28,.34,.28,0x364558,0,.18).position.set(sx,.18,sz);
      Bx(.22,.06,.22,0xd9822b,0x441a00,.36).position.set(sx,.36,sz);
    }
    Cy(.44,.48,1.56,0x142230,0,1.18);
    for(const y of[.62,.96,1.30,1.64]){
      Cy(.50,.50,.18,0x55ff99,0x22ee77,y);
      M(new THREE.TorusGeometry(.54,.028,6,20),0x4fd1ff,0x22b8ff,y+.11).rotation.x=Math.PI/2;
    }
    for(let k=0;k<4;k++){
      const a=k*1.5708+.7854;
      const rib=Bx(.13,1.58,.18,0x3d4d62,0,1.18);rib.position.set(Math.cos(a)*.56,1.18,Math.sin(a)*.56);rib.rotation.y=-a;
    }
    Bx(.44,.56,.16,0x222f40,0,.92).position.set(0,.92,.62);
    Bx(.32,.18,.04,0x4fd1ff,0x22ccff,1.04).position.set(0,1.04,.70);
    Bx(.32,.08,.04,0x55ff99,0x22ee77,.82).position.set(0,.82,.70);
    for(const sx of[-.78,.78]){
      Cy(.24,.26,1.16,0x263547,0,.98).position.set(sx,.98,0);
      Cy(.27,.27,.14,0x4fd1ff,0x22bbff,1.24).position.set(sx,1.24,0);
      Cy(.27,.27,.14,0x55ff99,0x22ee77,.74).position.set(sx,.74,0);
      Cy(.28,.28,.12,0x1b2432,0,1.56).position.set(sx,1.56,0);
      const bus=Cy(.065,.065,.52,0xffaa22,0x773300,1.74);bus.position.set(sx*.75,1.74,0);bus.rotation.z=sx*.95;
    }
    Cy(.62,.68,.22,0x2c3b4e,0,1.98);
    spin=new THREE.Group();spin.position.y=2.38;g.add(spin);
    M(new THREE.TorusGeometry(.56,.05,6,22),0x4fd1ff,0x22ccff,0,spin).rotation.x=Math.PI/2;
    const r2=M(new THREE.TorusGeometry(.42,.035,6,18),0x55ff99,0x22ee77,0,spin);r2.rotation.set(.55,.4,0);
    M(new THREE.OctahedronGeometry(.26,0),0x9fffe8,0x4fd1ff,0,spin);
    L=halo(0x4fd1ff,.22);L.scale.setScalar(2.8);L.position.y=2.25;g.add(L);
  }
  else if(t=='rpad'){
    // Deck Indutivo Rover MK-III (v64.28)
    Cy(2.85,3.15,.22,0x182230,0,.11);
    Cy(2.45,2.55,.10,0x223042,0,.26);
    M(new THREE.TorusGeometry(2.68,.07,6,34),0x55ff99,0x22ee77,.28).rotation.x=Math.PI/2;
    for(const rz of[-1.15,0,1.15])Bx(2.2,.04,.14,0x4fd1ff,0x22ccff,.33).position.z=rz;
    for(const rx of[-1.15,1.15])Bx(.14,.04,2.4,0x55ff99,0x22ee77,.33).position.x=rx;
    spin=M(new THREE.TorusGeometry(1.65,.055,6,28),0x4fd1ff,0x22ccff,.34);spin.rotation.x=Math.PI/2;
    spin2=M(new THREE.TorusGeometry(1.05,.045,6,22),0x55ff99,0x22ee77,.35);spin2.rotation.x=Math.PI/2;
    for(let k=0;k<4;k++){
      const a=k*1.5708+.7854,ca=Math.cos(a),sa=Math.sin(a);
      const pil=Bx(.34,1.38,.34,0x2c3b4e,0,.78);pil.position.set(ca*2.55,.78,sa*2.55);pil.rotation.y=-a;
      Bx(.40,.14,.40,0xd9822b,0x552200,.36).position.set(ca*2.55,.36,sa*2.55);
      Bx(.14,.72,.38,0x55ff99,0x22ee77,.92).position.set(ca*2.55,.92,sa*2.55);
      M(new THREE.SphereGeometry(.16,8,6),0x55ff99,0x22ee77,1.56).position.set(ca*2.55,1.56,sa*2.55);
    }
    Bx(.92,1.18,.44,0x202d3e,0,.78).position.set(0,.78,-2.72);
    Bx(.72,.44,.06,0x55ff99,0x22ee77,1.02).position.set(0,1.02,-2.48);
    L=halo(0x55ff99,.24);L.scale.setScalar(3.6);L.position.y=1.0;g.add(L);
  }
  else if(t=='hangar'){
    // Baia Automatizada de Drones MK-III (v64.28)
    Bx(3.25,.24,2.85,0x192332,0,.12);
    Bx(3.34,.06,2.94,0xd9822b,0x552200,.26);
    Bx(2.65,.05,2.25,0x142234,0,.30);
    spin=M(new THREE.TorusGeometry(.92,.055,6,24),0x4fd1ff,0x22ccff,.34);spin.rotation.x=Math.PI/2;
    M(new THREE.TorusGeometry(.52,.035,6,18),0x55ff99,0x22ee77,.35).rotation.x=Math.PI/2;
    for(const sx of[-1.45,1.45]){
      Bx(.32,1.95,2.45,0x2a384c,0,1.22).position.x=sx;
      Bx(.38,.16,2.52,0xd9822b,0x552200,.42).position.x=sx;
      Bx(.08,1.35,2.15,0x4fd1ff,0x22ccff,1.25).position.x=sx*.88;
    }
    Bx(3.22,.24,2.52,0x1d2b3e,0,2.26);
    Bx(2.4,.08,1.8,0x4fd1ff,0x22ccff,2.40);
    Bx(2.7,1.85,.22,0x1a2636,0,1.18).position.z=-1.18;
    Bx(1.6,.68,.12,0x102840,0x4fd1ff,1.25).position.z=-1.04;
    for(const sx of[-1.1,1.1]){
      Cy(.04,.06,.75,0x7a8c9e,0,2.75).position.set(sx,2.75,-.92);
      M(new THREE.SphereGeometry(.09,8,6),0x55ff99,0x22ee77,3.16).position.set(sx,3.16,-.92);
    }
    L=halo(0x4fd1ff,.24);L.scale.setScalar(3.0);L.position.y=1.5;g.add(L);
  }
  else if(t=='orbital'){
    // Torre Orbital de Íons MK-III (v64.28)
    Cy(1.64,1.98,.34,0x16202e,0,.17);
    Cy(1.36,1.52,.22,0x243448,0,.44);
    M(new THREE.TorusGeometry(1.70,.06,6,30),0x00ffff,0x00aaff,.36).rotation.x=Math.PI/2;
    for(let k=0;k<4;k++){
      const a=k*1.5708+.7854,ca=Math.cos(a),sa=Math.sin(a);
      const st=Bx(.30,1.25,.76,0x2b3d52,0,.78);st.position.set(ca*1.32,.78,sa*1.32);st.rotation.y=-a;st.rotation.z=.22*ca;
      const ft=Bx(.46,.18,.52,0x141e2c,0,.09);ft.position.set(ca*1.74,.09,sa*1.74);ft.rotation.y=-a;
      const hz=Bx(.34,.07,.28,0xffaa22,0x663000,.20);hz.position.set(ca*1.74,.20,sa*1.74);hz.rotation.y=-a;
    }
    Cy(.42,.56,2.55,0x00e5ff,0x00aaff,1.72);
    for(let k=0;k<4;k++){const a=k*1.5708,rib=Bx(.18,2.25,.32,0x2d3f54,0,1.65);rib.position.set(Math.cos(a)*.68,1.65,Math.sin(a)*.68);rib.rotation.y=-a}
    for(const y of[1.05,1.58,2.12,2.62]){
      M(new THREE.TorusGeometry(.82,.055,6,22),0x364a62,0,y).rotation.x=Math.PI/2;
      M(new THREE.TorusGeometry(.64,.038,6,18),0x00ffff,0x00ccff,y).rotation.x=Math.PI/2;
    }
    const dishO=new THREE.Mesh(new THREE.ConeGeometry(1.78,1.12,16,1,true),new THREE.MeshStandardMaterial({color:0xdce8f5,emissive:0x1a6699,emissiveIntensity:.35,metalness:.6,roughness:.32,side:THREE.DoubleSide}));
    dishO.rotation.x=Math.PI;dishO.position.y=3.38;g.add(dishO);
    M(new THREE.TorusGeometry(1.78,.075,6,30),0x00ffff,0x00ccff,3.94).rotation.x=Math.PI/2;
    for(let k=0;k<3;k++){const a=k*2.0943,ca=Math.cos(a),sa=Math.sin(a),arm=Bx(.10,1.55,.10,0x4a607a,0,3.98);arm.position.set(ca*.88,3.98,sa*.88);arm.rotation.set(sa*.52,0,-ca*.52)}
    M(new THREE.OctahedronGeometry(.36,0),0xffffff,0x00ffff,4.48);
    const beamUp=new THREE.Mesh(new THREE.CylinderGeometry(.08,.22,2.6,10,1,true),new THREE.MeshBasicMaterial({color:0x00ffff,transparent:true,opacity:.26,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
    beamUp.position.y=5.65;g.add(beamUp);
    spin=new THREE.Group();spin.position.y=2.85;g.add(spin);
    M(new THREE.TorusGeometry(1.42,.075,6,26),0x00ffff,0x00ccff,0,spin).rotation.x=Math.PI/2;
    spin2=M(new THREE.TorusGeometry(1.16,.045,6,22),0xffd34a,0xff9a2e,4.42);spin2.rotation.set(.45,.2,0);
    L=halo(0x00ffff,.30);L.scale.setScalar(4.0);L.position.y=4.4;g.add(L);
  }
  else if(t=='canteen'){
    // Pavilhão Gastronômico Helios MK-III (v64.28 — 7.2m x 5.4m, claraboia real, cardápio holográfico e 2 mesas detalhadas)
    Bx(7.5,1.5,5.7,0x121822,0,-.62);
    Bx(7.35,.24,5.55,0x192332,0,.12);
    Bx(7.48,.07,5.68,0xd9822b,0x552200,.26);
    Bx(6.85,.06,5.05,0x131d2b,0,.31);
    Bx(5.8,.03,2.55,0x1c2c3e,0,.355).position.set(0,.355,.92);
    Bx(6.2,.03,1.85,0x222938,0,.355).position.set(0,.355,-1.55);
    for(const sx of[-3.42,0,3.42])for(const sz of[-2.52,2.52])if(!(sx===0&&sz>0)){
      Bx(.30,3.28,.30,0x28384c,0,1.80).position.set(sx,1.80,sz);
      Bx(.38,.16,.38,0xd9822b,0x552200,.48).position.set(sx,.48,sz);
      Bx(.08,2.25,.34,0xffaa44,0xff7722,1.85).position.set(sx,1.85,sz);
    }
    Bx(7.35,.20,.95,0x182434,0,3.48).position.z=-2.25;
    Bx(7.35,.20,.95,0x182434,0,3.48).position.z=2.25;
    Bx(1.0,.20,3.6,0x182434,0,3.48).position.x=-3.18;
    Bx(1.0,.20,3.6,0x182434,0,3.48).position.x=3.18;
    for(const rx of[-1.6,1.6])Bx(.16,.16,3.7,0x2e3f54,0,3.42).position.x=rx;
    const cGlass=new THREE.Mesh(new THREE.BoxGeometry(5.3,.07,3.5),new THREE.MeshStandardMaterial({color:0x66ccff,emissive:0x104466,emissiveIntensity:.35,transparent:true,opacity:.20,roughness:.1}));
    cGlass.position.y=3.54;g.add(cGlass);
    Bx(6.6,.07,.10,0xffaa44,0xff7722,3.34).position.z=-1.82;
    Bx(6.6,.07,.10,0xffaa44,0xff7722,3.34).position.z=1.82;
    Bx(6.6,2.45,.18,0x14202e,0,1.52).position.z=-2.50;
    const menuM=new THREE.Mesh(new THREE.BoxGeometry(3.4,1.25,.08),new THREE.MeshBasicMaterial({map:getStructScrTex('canteen')}));
    menuM.position.set(-.5,2.22,-2.35);g.add(menuM);
    Bx(4.1,.34,.96,0x2a394c,0,3.02).position.set(-.5,3.02,-1.75);
    Bx(4.6,1.02,.98,0x243345,0,.74).position.set(-.5,.74,-1.75);
    Bx(4.68,.08,1.04,0x4fd1ff,0x2299dd,1.28).position.set(-.5,1.28,-1.75);
    for(const[px,c1,c2]of[[-1.85,0xff7722,0xff4400],[-.65,0x66e0ff,0x2299dd],[.55,0x55ff99,0x22aa55]]){
      Cy(.30,.33,.36,c1,c2,1.50).position.set(px,1.50,-1.75);
      const prC=M(new THREE.TorusGeometry(.32,.03,6,18),0x1a2430,0,1.66);prC.position.set(px,1.66,-1.75);prC.rotation.x=Math.PI/2;
    }
    Bx(.52,.58,.46,0x1d2836,0,1.60).position.set(1.42,1.60,-1.80);
    Cy(.12,.12,.22,0xffd34a,0xff8800,1.56).position.set(1.42,1.56,-1.52);
    Bx(1.32,2.35,.98,0x2a3b4e,0,1.42).position.set(2.58,1.42,-1.78);
    const fDoor=new THREE.Mesh(new THREE.BoxGeometry(1.08,1.95,.08),new THREE.MeshStandardMaterial({color:0x66e0ff,emissive:0x1888cc,emissiveIntensity:.55,transparent:true,opacity:.48,roughness:.08}));
    fDoor.position.set(2.58,1.46,-1.28);g.add(fDoor);
    for(const fy of[.88,1.38,1.88])Bx(.96,.05,.65,0x9ff8ff,0x4fd1ff,fy).position.set(2.58,fy,-1.62);
    for(const mx of[-1.65,1.65]){
      Bx(2.48,.12,1.28,0x34465c,0,.98).position.set(mx,.98,.88);
      Bx(2.52,.05,1.32,0xffaa44,0x884400,.92).position.set(mx,.92,.88);
      for(const lx of[-.95,.95])Bx(.16,.66,.92,0x1f2d3e,0,.64).position.set(mx+lx,.64,.88);
      for(const bz of[.02,1.74]){
        Bx(2.26,.12,.40,0x485b72,0,.58).position.set(mx,.58,bz);
        Bx(2.14,.06,.32,0xd9822b,0x441a00,.66).position.set(mx,.66,bz);
      }
      for(const[px,pc]of[[-.75,0x38bdf8],[0,0xff7722],[.75,0x55ff99]]){
        Cy(.24,.18,.07,0xe2edf8,pc,1.08).position.set(mx+px,1.08,.88);
        Cy(.07,.06,.14,0x4fd1ff,0x22bbff,1.11).position.set(mx+px+.24,1.11,.62);
      }
      Cy(.08,.12,.26,0x223042,0,1.18).position.set(mx,1.18,.88);
      M(new THREE.SphereGeometry(.10,8,6),0xffe699,0xffaa22,1.34).position.set(mx,1.34,.88);
    }
    const cTag=lbl('REFEITÓRIO HELIOS-9 [E]',0xffaa44);cTag.position.y=4.05;g.add(cTag);
    L=halo(0xffaa44,.28);L.scale.setScalar(5.0);L.position.y=2.5;g.add(L);
  }
  else if(t=='gym'){
    // CENTRO ATLÉTICO GRAVITACIONAL MK-III (v64.27 — 10.0m x 7.5m, telão biométrico, claraboia real e 7 aparelhos detalhados!)
    Bx(10.4,1.6,7.9,0x111720,0,-.64);
    Bx(10.2,.24,7.7,0x18212e,0,.12);
    Bx(10.36,.07,7.86,0xd9822b,0x552200,.26);
    Bx(9.6,.06,7.1,0x111a26,0,.31);
    Bx(2.6,.03,5.8,0x18283a,0,.355).position.set(-3.35,.355,0);
    Bx(3.0,.03,5.8,0x1d1c32,0,.355).position.set(0,.355,0);
    Bx(2.6,.03,5.8,0x142b2a,0,.355).position.set(3.35,.355,0);
    M(new THREE.TorusGeometry(1.45,.055,6,36),0x4fd1ff,0x22b8ff,.38).rotation.x=Math.PI/2;
    M(new THREE.TorusGeometry(1.12,.03,6,32),0xc66bff,0x9933ff,.39).rotation.x=Math.PI/2;
    for(const sx of[-4.85,0,4.85])for(const sz of[-3.55,3.55])if(!(sx===0&&sz>0)){
      Bx(.36,3.85,.36,0x263547,0,2.05).position.set(sx,2.05,sz);
      Bx(.46,.32,.46,0x1a2330,0,.42).position.set(sx,.42,sz);
      Bx(.42,.14,.42,0xd9822b,0x552200,.62).position.set(sx,.62,sz);
      Bx(.08,2.6,.40,0x4fd1ff,0x22ccff,2.15).position.set(sx,2.15,sz);
      Bx(.44,.36,.44,0x2d3e54,0,3.82).position.set(sx,3.82,sz);
    }
    Bx(10.2,.22,1.15,0x182434,0,4.04).position.z=-3.15;
    Bx(10.2,.22,1.15,0x182434,0,4.04).position.z=3.15;
    Bx(1.25,.22,5.4,0x182434,0,4.04).position.x=-4.48;
    Bx(1.25,.22,5.4,0x182434,0,4.04).position.x=4.48;
    for(const rx of[-2.4,0,2.4])Bx(.18,.18,5.5,0x2e3f54,0,3.98).position.x=rx;
    const skyGlass=new THREE.Mesh(new THREE.BoxGeometry(7.7,.07,5.2),new THREE.MeshStandardMaterial({color:0x55ccff,emissive:0x104470,emissiveIntensity:.35,transparent:true,opacity:.20,roughness:.1}));
    skyGlass.position.y=4.10;g.add(skyGlass);
    Bx(9.4,.07,.10,0x4fd1ff,0x22ccff,3.90).position.z=-2.65;
    Bx(9.4,.07,.10,0xc66bff,0x9933ff,3.90).position.z=2.65;
    M(new THREE.TorusGeometry(1.1,.05,6,28),0x4fd1ff,0x22ccff,3.86).rotation.x=Math.PI/2;
    Bx(9.4,2.65,.20,0x141f2e,0,1.62).position.z=-3.55;
    Bx(9.2,.10,.26,0x2c3e52,0,2.95).position.z=-3.52;
    const screenM=new THREE.Mesh(new THREE.BoxGeometry(4.4,1.65,.10),new THREE.MeshBasicMaterial({map:getGymScreenTex()}));
    screenM.position.set(0,2.15,-3.38);g.add(screenM);
    Bx(4.56,.08,.16,0x4fd1ff,0x22ccff,3.02).position.set(0,3.02,-3.38);
    Bx(4.56,.08,.16,0x4fd1ff,0x22ccff,1.28).position.set(0,1.28,-3.38);
    Bx(.14,2.25,3.5,0x1d2b3c,0,1.65).position.set(-4.68,1.65,0);
    const mirGlass=new THREE.Mesh(new THREE.BoxGeometry(.06,1.95,3.15),new THREE.MeshStandardMaterial({color:0x88e8ff,emissive:0x144c6e,emissiveIntensity:.45,metalness:.92,roughness:.06}));
    mirGlass.position.set(-4.58,1.65,0);g.add(mirGlass);
    Bx(.08,.08,3.25,0x4fd1ff,0x22ccff,2.70).position.set(-4.60,2.70,0);
    // 1. ESTEIRA GRAVITACIONAL PRO
    Bx(1.52,.26,2.72,0x243345,0,.46).position.set(-3.4,.46,-1.2);
    Bx(1.58,.08,2.78,0x4fd1ff,0x22bbff,.38).position.set(-3.4,.38,-1.2);
    Bx(1.12,.06,2.35,0x0c1b29,0,.62).position.set(-3.4,.62,-1.2);
    for(const bz of[-.85,-.45,-.05,.35,.75])Bx(.98,.03,.12,0x4fd1ff,0x22ccff,.66).position.set(-3.4,.66,-1.2+bz);
    for(const rx of[-4.06,-2.74]){
      Bx(.10,1.18,.12,0x3c4f64,0,1.12).position.set(rx,1.12,-2.28);
      const rail=Bx(.09,.09,1.35,0x64788e,0,1.35);rail.position.set(rx,1.35,-1.68);rail.rotation.x=.14;
    }
    const cons=Bx(1.38,.66,.26,0x202d3e,0,1.56);cons.position.set(-3.4,1.56,-2.32);cons.rotation.x=-.35;
    const consS=Bx(1.10,.42,.08,0x55ff99,0x22ee77,1.62);consS.position.set(-3.4,1.62,-2.18);consS.rotation.x=-.35;
    // 2. SUPINO MAGNÉTICO
    Bx(.52,.36,1.85,0x222f40,0,.54).position.set(0,.54,-.85);
    Bx(.72,.14,2.08,0xd96b20,0x441800,.78).position.set(0,.78,-.85);
    Bx(.58,.06,1.86,0x243242,0,.86).position.set(0,.86,-.85);
    for(const px of[-.96,.96]){
      Bx(.20,1.85,.28,0x34465b,0,1.22).position.set(px,1.22,-1.7);
      Bx(.28,.16,.34,0x4fd1ff,0x22ccff,1.68).position.set(px,1.68,-1.7);
      Bx(.26,.12,.32,0xc66bff,0x9933ff,.92).position.set(px,.92,-1.7);
    }
    const barG=new THREE.Group();barG.position.set(0,1.68,-1.7);
    const rod=new THREE.Mesh(new THREE.CylinderGeometry(.048,.048,2.75,12),new THREE.MeshStandardMaterial({color:0xeef6ff,metalness:.92,roughness:.14}));rod.rotation.z=Math.PI/2;barG.add(rod);
    for(const sgn of[-1,1])for(const[off,rad,col]of[[.92,.44,0xc66bff],[1.06,.36,0x4fd1ff],[1.19,.28,0x55ff99]]){
      const disc=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,.10,16),new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.8,metalness:.55,roughness:.25}));
      disc.rotation.z=Math.PI/2;disc.position.x=sgn*off;barG.add(disc);
    }
    g.add(barG);spin=barG;
    // 3. SACO DE IMPACTO CINÉTICO ARTICULADO
    Bx(.34,.18,.64,0x202c3c,0,.44).position.set(4.15,.44,-1.6);
    Bx(.22,2.85,.22,0x3a4c62,0,1.76).position.set(4.15,1.76,-1.6);
    Bx(1.12,.18,.22,0x3a4c62,0,3.12).position.set(3.72,3.12,-1.6);
    const brace=Bx(.65,.12,.14,0xd9822b,0x552200,2.84);brace.position.set(3.92,2.84,-1.6);brace.rotation.z=.75;
    bagG=new THREE.Group();bagG.position.set(3.3,3.04,-1.6);g.add(bagG);
    Cy(.045,.045,.52,0x99aabb,0,-.26,bagG);
    Cy(.42,.40,1.52,0xc83a22,0x441000,-1.18,bagG);
    Cy(.44,.44,.14,0xffd34a,0xff9900,-.95,bagG);
    Cy(.44,.44,.14,0xffd34a,0xff9900,-1.42,bagG);
    M(new THREE.TorusGeometry(.44,.032,6,18),0xff6622,0xff3300,-1.18,bagG).rotation.x=Math.PI/2;
    // 4. AGACHAMENTO HIDRÁULICO (Gaiola de Força)
    Bx(1.95,.08,1.55,0x222f40,0,.39).position.set(-3.3,.39,1.85);
    for(const px of[-4.08,-2.52]){
      for(const pz of[1.45,2.25])Bx(.16,2.45,.16,0x37495e,0,1.58).position.set(px,1.58,pz);
      Bx(.20,.14,.92,0xff9a2e,0x663000,1.45).position.set(px,1.45,1.85);
      Bx(.20,.16,.92,0x2b3b4e,0,2.78).position.set(px,2.78,1.85);
    }
    Bx(1.75,.14,.18,0x4fd1ff,0x22bbff,2.78).position.set(-3.3,2.78,1.45);
    const sqBar=Cy(.042,.042,2.15,0xeef6ff,0,1.76);sqBar.rotation.z=Math.PI/2;sqBar.position.set(-3.3,1.76,1.85);
    for(const sx of[-4.24,-2.36]){const plS=Cy(.34,.34,.12,0xff9a2e,0xff6600,1.76);plS.rotation.z=Math.PI/2;plS.position.set(sx,1.76,1.85)}
    // 5. BARRA FIXA ESPACIAL + TATAME
    Bx(2.55,.12,1.9,0x1c2838,0,.40).position.set(0,.40,2.05);
    Bx(2.42,.04,1.76,0x25394f,0,.47).position.set(0,.47,2.05);
    for(const px of[-1.02,1.02]){
      Bx(.18,2.65,.18,0x37495e,0,1.72).position.set(px,1.72,2.05);
      Bx(.24,.18,.68,0x222f40,0,.52).position.set(px,.52,2.05);
    }
    const puBar=Cy(.048,.048,2.18,0x55ff99,0x22ee77,2.92);puBar.rotation.z=Math.PI/2;puBar.position.set(0,2.92,2.05);
    for(const gx2 of[-.58,.58]){const gp=Cy(.065,.065,.24,0x1a222d,0,2.92);gp.rotation.z=Math.PI/2;gp.position.set(gx2,2.92,2.05)}
    // 6. BICICLETA GRAVITACIONAL (com roda giratória!)
    Bx(.62,.20,1.52,0x223042,0,.45).position.set(3.2,.45,1.65);
    bikeWheel=new THREE.Group();bikeWheel.position.set(3.2,.86,1.18);g.add(bikeWheel);
    Cy(.40,.40,.10,0x1e3c5c,0x104477,0,bikeWheel).rotation.z=Math.PI/2;
    M(new THREE.TorusGeometry(.38,.035,6,20),0x4fd1ff,0x22ccff,0,bikeWheel).rotation.y=Math.PI/2;
    Bx(.14,.74,.14,0x4a5d73,0,.92).position.set(3.2,.92,2.08);
    Bx(.38,.12,.42,0xd96b20,0x441800,1.32).position.set(3.2,1.32,2.08);
    const stemB=Bx(.12,.82,.14,0x3a4d62,0,1.02);stemB.position.set(3.2,1.02,1.28);stemB.rotation.x=-.22;
    Bx(.72,.08,.14,0x9ff8ff,0x4fd1ff,1.42).position.set(3.2,1.42,1.18);
    Bx(.36,.22,.06,0x55ff99,0x22ee77,1.54).position.set(3.2,1.54,1.16);
    // 7. CÂMARA DE CRIOTERAPIA + CILINDROS DE NITROGÊNIO
    Cy(.72,.78,.22,0x1f3044,0x104466,.46).position.set(4.2,.46,2.55);
    const crRg=M(new THREE.TorusGeometry(.70,.04,6,22),0x4fd1ff,0x22ccff,.58);crRg.position.set(4.2,.58,2.55);crRg.rotation.x=Math.PI/2;
    const cryoTube=new THREE.Mesh(new THREE.CylinderGeometry(.58,.58,2.18,18,1,true),new THREE.MeshStandardMaterial({color:0x7fe8ff,emissive:0x22bbff,emissiveIntensity:.6,transparent:true,opacity:.32,side:THREE.DoubleSide}));
    cryoTube.position.set(4.2,1.66,2.55);g.add(cryoTube);
    Cy(.72,.68,.24,0x203246,0x4fd1ff,2.84).position.set(4.2,2.84,2.55);
    for(const nx of[3.65,4.75]){
      Cy(.14,.14,1.45,0x68d4f4,0x1888bb,1.25).position.set(nx,1.25,2.98);
      Cy(.16,.16,.12,0x1c2836,0,1.82).position.set(nx,1.82,2.98);
    }
    // Estante de Halteres Reais + Estação de Hidratação
    Bx(2.0,.88,.48,0x243242,0,.78).position.set(-1.9,.78,-2.92);
    for(let di=0;di<4;di++){
      const dx=-2.58+di*.45,rD=.10+di*.02;
      const barD=Cy(.03,.03,.38,0xdce8f5,0,1.26);barD.rotation.x=Math.PI/2;barD.position.set(dx,1.26,-2.92);
      for(const dz of[-.14,.14]){const wt=Cy(rD,rD,.09,0x1b2430,di===3?0xc66bff:0x4fd1ff,1.26);wt.rotation.x=Math.PI/2;wt.position.set(dx,1.26,-2.92+dz)}
    }
    Bx(.62,1.55,.52,0x243446,0,1.12).position.set(2.55,1.12,-3.02);
    Cy(.22,.22,.56,0x4fd1ff,0x22ccff,2.12).position.set(2.55,2.12,-3.02);
    const gTag=lbl('ACADEMIA GRAVITACIONAL [E]',0x4fd1ff);gTag.position.y=4.65;g.add(gTag);
    L=halo(0x4fd1ff,.30);L.scale.setScalar(6.0);L.position.y=2.8;g.add(L);
  }
  else if(t=='garage'){
    // PAVILHÃO OFICINA DE FROTA MK-III (v64.28 — 8.4m x 6.2m, 2 elevadores hidráulicos, claraboia e tela de diagnóstico)
    Bx(8.7,1.5,6.5,0x12171f,0,-.62);
    Bx(8.55,.24,6.35,0x17202c,0,.12);
    Bx(8.70,.07,6.50,0xd9822b,0x552200,.26);
    Bx(8.0,.06,5.8,0x121b27,0,.31);
    for(const bx of[-2.1,2.1]){
      Bx(3.25,.05,4.65,0x1f2c3c,0,.35).position.set(bx,.35,.22);
      for(const sx of[-1.35,1.35])Bx(.24,.09,4.2,0x34465c,0,.40).position.set(bx+sx,.40,.22);
      Bx(3.26,.05,.14,0xffd34a,0x885500,.39).position.set(bx,.39,2.48);
      Bx(3.26,.05,.14,0x4fd1ff,0x1888cc,.39).position.set(bx,.39,-2.04);
    }
    for(const sx of[-4.02,4.02])for(const sz of[-2.92,0,2.92]){
      Bx(.34,3.92,.34,0x29384a,0,2.10).position.set(sx,2.10,sz);
      Bx(.42,.18,.42,0xd9822b,0x552200,.52).position.set(sx,.52,sz);
      Bx(.08,2.6,.38,sz>0?0xffaa33:0x4fd1ff,sz>0?0xff6a00:0x22bbff,2.15).position.set(sx,2.15,sz);
    }
    Bx(8.5,.22,1.1,0x192535,0,4.10).position.z=-2.55;
    Bx(8.5,.22,1.1,0x192535,0,4.10).position.z=2.55;
    Bx(1.1,.22,4.1,0x192535,0,4.10).position.x=-3.70;
    Bx(1.1,.22,4.1,0x192535,0,4.10).position.x=3.70;
    const gSky=new THREE.Mesh(new THREE.BoxGeometry(6.4,.07,4.1),new THREE.MeshStandardMaterial({color:0x66ccff,emissive:0x104466,emissiveIntensity:.32,transparent:true,opacity:.18}));
    gSky.position.y=4.16;g.add(gSky);
    Bx(7.8,.08,.12,0xffaa33,0xff6a00,3.96).position.z=2.05;
    Bx(7.8,.08,.12,0x4fd1ff,0x22bbff,3.96).position.z=-2.05;
    Bx(7.9,2.85,.20,0x151f2d,0,1.70).position.z=-2.98;
    const dScr=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.25,.08),new THREE.MeshBasicMaterial({map:getStructScrTex('garage')}));
    dScr.position.set(0,2.22,-2.82);g.add(dScr);
    for(const bx of[-2.35,2.35]){
      Bx(2.15,1.08,.78,0x263547,0,.84).position.set(bx,.84,-2.48);
      Bx(2.20,.08,.82,0xd9822b,0x552200,1.40).position.set(bx,1.40,-2.48);
      Bx(1.75,.12,.06,0x4fd1ff,0x22ccff,1.18).position.set(bx,1.18,-2.08);
    }
    Bx(7.85,.24,.28,0xd98a22,0x552200,3.62).position.z=.22;
    Bx(.92,.30,.68,0x243040,0,3.44).position.set(0,3.44,.22);
    Cy(.045,.045,1.15,0x8a98a8,0,2.82).position.set(0,2.82,.22);
    M(new THREE.TorusGeometry(.22,.05,6,14),0xffaa22,0x884400,2.20).position.set(0,2.20,.22);
    spin=M(new THREE.TorusGeometry(1.05,.055,6,24),0xffd34a,0xff8800,3.32);spin.rotation.x=Math.PI/2;
    for(let wi=0;wi<3;wi++){
      const wt=M(new THREE.TorusGeometry(.36,.16,8,16),0x1a1e24,0,.64);wt.position.set(-3.55,.64,-1.8+wi*.75);wt.rotation.y=Math.PI/2;
    }
    for(const[cz,cc]of[[-2.1,0xd94826],[-1.45,0x2a88c8],[-.80,0x55ff99]]){
      Cy(.20,.20,1.32,cc,0,.96).position.set(3.52,.96,cz);
      Cy(.22,.22,.10,0x1a222e,0,1.52).position.set(3.52,1.52,cz);
    }
    for(let si=-3;si<=3;si++)Bx(.66,.05,.26,si%2?0xd98a22:0x1b2129,0,.35).position.set(si*1.08,.35,2.92);
    const grTag=lbl('GARAGEM / OFICINA [E]',0xffd34a);grTag.position.y=4.68;g.add(grTag);
    L=halo(0xffaa33,.30);L.scale.setScalar(5.4);L.position.y=2.8;g.add(L);
  }
  else if(t=='aquarium'){
    // PAVILHÃO AQUÁRIO ABISSAL MK-III (v64.27 — deck observatório, console biomarinho, cilindros de filtragem, coroa rotativa, arco de rocha, algas e bolhas!)
    Bx(8.2,1.5,5.6,0x101824,0,-.62);
    Bx(8.0,.24,5.4,0x14202e,0,.12);
    Bx(8.16,.07,5.56,0x2ee8ff,0x1288aa,.26);
    Bx(7.2,.14,4.6,0x1b2c3e,0,.34);
    Bx(6.75,.16,4.15,0x0c2838,0x061b28,.44);
    Bx(2.4,.12,.48,0x3a4d64,0,.62).position.set(-1.3,.62,2.52);
    for(const bx of[-2.25,-.35])Bx(.14,.36,.38,0x1f2d3e,0,.40).position.set(bx,.40,2.52);
    Bx(.95,.92,.45,0x1e2c3e,0,.70).position.set(1.85,.70,2.46);
    const conS=new THREE.Mesh(new THREE.BoxGeometry(.82,.44,.06),new THREE.MeshBasicMaterial({map:getAqConsoleTex()}));
    conS.position.set(1.85,1.20,2.54);conS.rotation.x=-.42;g.add(conS);
    for(const sx of[-3.52,3.52])for(const sz of[-2.22,2.22]){
      Bx(.38,3.28,.38,0x243448,0,1.98).position.set(sx,1.98,sz);
      Bx(.46,.24,.46,0x17212e,0,.52).position.set(sx,.52,sz);
      Bx(.44,.12,.44,0xd9822b,0x552200,.72).position.set(sx,.72,sz);
      Bx(.08,2.45,.42,0x2ee8ff,0x18b8e0,2.0).position.set(sx,2.0,sz);
    }
    for(const sx of[-3.76,3.76]){
      Cy(.24,.26,2.1,0x22364c,0,1.52).position.set(sx,1.52,0);
      Cy(.27,.27,.14,0x2ee8ff,0x18b8e0,1.95).position.set(sx,1.95,0);
      Cy(.27,.27,.14,0x55ffbb,0x18cc88,1.12).position.set(sx,1.12,0);
      Cy(.28,.28,.16,0x172230,0,2.58).position.set(sx,2.58,0);
    }
    const tankGlass=new THREE.Mesh(new THREE.BoxGeometry(6.85,2.92,4.25),new THREE.MeshStandardMaterial({color:0x1594c4,emissive:0x06344f,emissiveIntensity:.32,transparent:true,opacity:.17,roughness:.06,metalness:.25,depthWrite:false}));
    tankGlass.position.y=1.96;g.add(tankGlass);
    const waterTop=new THREE.Mesh(new THREE.PlaneGeometry(6.72,4.12),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.26,side:THREE.DoubleSide,depthWrite:false}));
    waterTop.rotation.x=-Math.PI/2;waterTop.position.y=3.32;g.add(waterTop);
    Bx(7.45,.28,4.85,0x19283a,0,3.56);
    Bx(7.58,.08,4.98,0x2ee8ff,0x18b8e0,3.72);
    Bx(6.4,.08,3.8,0x66f0ff,0x22ccff,3.40);
    Cy(.95,1.15,.36,0x223346,0,3.90);
    spin=new THREE.Group();spin.position.y=4.22;g.add(spin);
    M(new THREE.TorusGeometry(1.12,.06,6,28),0x2ee8ff,0x18ccff,0,spin).rotation.x=Math.PI/2;
    M(new THREE.OctahedronGeometry(.26,0),0x9ffff5,0x2ee8ff,.14,spin);
    const mRockAq=new THREE.MeshStandardMaterial({color:0x23303d,roughness:.88,flatShading:true});
    const mCoralPink=new THREE.MeshStandardMaterial({color:0xff5ea8,emissive:0xb81a66,emissiveIntensity:.72,flatShading:true});
    const mCoralTeal=new THREE.MeshStandardMaterial({color:0x2ee8c8,emissive:0x0e9980,emissiveIntensity:.72,flatShading:true});
    const mCoralGold=new THREE.MeshStandardMaterial({color:0xffb844,emissive:0xb86600,emissiveIntensity:.68,flatShading:true});
    const mKelp=new THREE.MeshStandardMaterial({color:0x26d98a,emissive:0x0c7a4a,emissiveIntensity:.55,roughness:.4});
    const arch=new THREE.Mesh(new THREE.TorusGeometry(1.05,.26,6,14,Math.PI),mRockAq);arch.position.set(0,.52,-.15);arch.rotation.y=.25;g.add(arch);
    M(new THREE.OctahedronGeometry(.32,0),0x55ffdd,0x22eecc,.86);
    const cMats=[mCoralPink,mCoralTeal,mCoralGold];
    for(let ci=0;ci<8;ci++){
      const cx=-2.55+ci*.73,cz=(ci%2?-1.15:1.05)*(ci===3||ci===4?.5:1);
      const rk=new THREE.Mesh(new THREE.DodecahedronGeometry(.30+(ci%3)*.10,0),mRockAq);rk.scale.set(1.3,.58,1.1);rk.position.set(cx,.58,cz);g.add(rk);
      const cm=cMats[ci%3];
      for(let br=-1;br<=1;br++){
        const stem=new THREE.Mesh(new THREE.CylinderGeometry(.045,.10,.62+(ci%3)*.18,6),cm);
        stem.position.set(cx+br*.16,.86,cz+br*.08);stem.rotation.z=-br*.36;g.add(stem);
        const tip=new THREE.Mesh(new THREE.SphereGeometry(.09,6,6),cm);
        tip.position.set(cx+br*.26,1.16+(ci%3)*.07,cz+br*.12);g.add(tip);
      }
    }
    kelps=[];
    for(const[kx,kz]of[[-2.7,-1.3],[-2.4,1.2],[2.6,-1.2],[2.4,1.3],[-1.6,-1.4],[1.8,1.1]]){
      const kg=new THREE.Group();kg.position.set(kx,.54,kz);
      for(let s=0;s<3;s++){const lf=new THREE.Mesh(new THREE.BoxGeometry(.12,.58,.04),mKelp);lf.position.set((s%2?-.05:.05),s*.52+.28,0);lf.rotation.z=(s%2?.12:-.12);kg.add(lf)}
      g.add(kg);kelps.push({g:kg,ph:kx*1.3+kz});
    }
    bubbles=[];
    const mBub=new THREE.MeshBasicMaterial({color:0xb8f8ff,transparent:true,opacity:.68});
    for(const[ax,az]of[[-1.85,-.25],[1.95,.35]]){
      Cy(.24,.28,.12,0x2c3e52,0x2ee8ff,.56).position.set(ax,.56,az);
      for(let bi=0;bi<6;bi++){
        const bm2=new THREE.Mesh(new THREE.SphereGeometry(.055+(bi%3)*.022,6,6),mBub);
        bm2.position.set(ax,.7+bi*.42,az);g.add(bm2);bubbles.push({m:bm2,bx:ax,bz:az,ph:bi*1.1+ax});
      }
    }
    const aqTag=lbl('AQUÁRIO GIGANTE [E]',0x2ee8ff);aqTag.position.y=4.85;g.add(aqTag);
    L=halo(0x2ee8ff,.18);L.scale.setScalar(4.4);L.position.y=2.2;g.add(L);
    setTimeout(()=>syncAquariumFish(),0);
  }
  else if(t=='tower'){
    // Torreta Balística Pesada MK-III (v64.28): 4 stabilizing legs, tambor lateral, pod 4 mísseis, escudo angular e canos pesados
    Cy(1.06,1.32,.26,0x19222f,0,.13);
    Cy(.84,.96,.18,0x293547,0,.34);
    M(new THREE.TorusGeometry(1.10,.048,6,26),0xff9a2e,0xcc5500,.29).rotation.x=Math.PI/2;
    for(let k=0;k<4;k++){
      const a=k*1.5708+.7854,ca=Math.cos(a),sa=Math.sin(a);
      const st=Bx(.24,.56,.68,0x303e52,0,.32);st.position.set(ca*.94,.32,sa*.94);st.rotation.y=-a;
      const ft=Bx(.36,.14,.42,0x171f2a,0,.07);ft.position.set(ca*1.20,.07,sa*1.20);ft.rotation.y=-a;
      const hz=Bx(.26,.06,.24,0xffaa22,0x663000,.16);hz.position.set(ca*1.20,.16,sa*1.20);hz.rotation.y=-a;
    }
    Cy(.54,.68,.66,0x354356,0,.72);
    M(new THREE.TorusGeometry(.62,.04,6,20),0x4fd1ff,0x1ea8ff,.68).rotation.x=Math.PI/2;
    Cy(.62,.62,.14,0xd9822b,0x552200,1.08);
    head=new THREE.Group();head.position.y=1.52;g.add(head);
    Bx(1.04,.58,1.22,0x263446,0,0,head).position.z=-.06;
    Bx(.82,.18,1.04,0x3d4e64,0,.36,head).position.z=-.12;
    Bx(1.10,.18,.92,0x19222e,0,-.24,head).position.z=-.04;
    const shF=Bx(1.24,.56,.10,0x1e2938,0,.04,head);shF.position.z=.58;shF.rotation.x=-.16;
    Bx(1.12,.06,.12,0xff9a2e,0xcc5500,.26,head).position.z=.56;
    Bx(.42,.28,.48,0x1b2636,0,.52,head).position.set(-.18,.52,.04);
    const lensT=Cy(.09,.09,.12,0x7fe8ff,0x22ccff,.52,head);lensT.rotation.x=Math.PI/2;lensT.position.set(-.18,.52,.30);
    Cy(.022,.032,.52,0x7a8b9e,0,.64,head).position.set(.32,.64,-.42);
    M(new THREE.SphereGeometry(.055,8,6),0x55ff99,0x22ee77,.92,head).position.set(.32,.92,-.42);
    const drum=Cy(.28,.28,.46,0x232e3c,0,-.02,head);drum.rotation.z=Math.PI/2;drum.position.set(-.72,-.02,-.08);
    const drRg=M(new THREE.TorusGeometry(.29,.03,6,16),0xffaa22,0x663000,-.02,head);drRg.position.set(-.72,-.02,-.08);drRg.rotation.y=Math.PI/2;
    Bx(.34,.38,.56,0x2c3a4c,0,.14,head).position.set(.68,.14,-.04);
    for(const my of[.06,.22])for(const mx of[.61,.75]){
      const mpT=Cy(.055,.055,.16,0xff5533,0xcc2200,my,head);mpT.rotation.x=Math.PI/2;mpT.position.set(mx,my,.24);
    }
    for(const sx of[-.26,.26]){
      const jk=Cy(.12,.14,.64,0x2b384a,0,-.02,head);jk.rotation.x=Math.PI/2;jk.position.set(sx,-.02,.78);
      const br=Cy(.068,.078,1.42,0x19222e,0x4fd1ff,-.02,head);br.rotation.x=Math.PI/2;br.position.set(sx,-.02,1.08);
      for(const rz of[1.12,1.42])M(new THREE.TorusGeometry(.095,.022,6,14),0x4fd1ff,0x22ccff,-.02,head).position.set(sx,-.02,rz);
      const mz=Cy(.10,.095,.18,0x3d4d62,0xff8822,-.02,head);mz.rotation.x=Math.PI/2;mz.position.set(sx,-.02,1.78);
    }
  }
  else if(t=='laser'){
    // Torre Laser Prisma MK-III (v64.26): base octogonal c/ 4 estabilizadores hidráulicos, pylon c/ núcleo rubi, cabeça stealth, ótica e anel focalizador giratório
    Cy(1.02,1.28,.26,0x1a222e,0,.13);
    Cy(.86,.98,.18,0x2a3648,0,.35);
    M(new THREE.TorusGeometry(1.08,.048,6,24),0xff3b4a,0xff1e2d,.29).rotation.x=Math.PI/2;
    for(let k=0;k<4;k++){
      const a=k*1.5708+.7854,ca=Math.cos(a),sa=Math.sin(a);
      const st=Bx(.22,.56,.62,0x2f3c4e,0,.34);st.position.set(ca*.94,.34,sa*.94);st.rotation.y=-a;
      const ft=Bx(.34,.14,.42,0x18202b,0,.07);ft.position.set(ca*1.18,.07,sa*1.18);ft.rotation.y=-a;
      const hz=Bx(.24,.06,.26,0xd9822b,0x552200,.16);hz.position.set(ca*1.18,.16,sa*1.18);hz.rotation.y=-a;
    }
    Cy(.22,.26,1.28,0xff4455,0xff1122,1.04);
    for(let k=0;k<4;k++){
      const a=k*1.5708;
      const rb=Bx(.14,1.18,.26,0x344256,0,1.02);rb.position.set(Math.cos(a)*.42,1.02,Math.sin(a)*.42);rb.rotation.y=-a;
    }
    for(const y of[.66,1.04,1.42]){
      M(new THREE.TorusGeometry(.48,.046,6,20),0x45556a,0,y).rotation.x=Math.PI/2;
      M(new THREE.TorusGeometry(.34,.032,6,16),0xff4455,0xff1a2b,y).rotation.x=Math.PI/2;
    }
    Cy(.56,.62,.16,0x222c3c,0,1.56);
    Cy(.46,.46,.10,0xd9822b,0x441a00,1.66);
    head=new THREE.Group();head.position.y=1.94;g.add(head);
    Bx(.84,.52,1.24,0x253244,0,0,head).position.z=-.05;
    Bx(.66,.18,1.04,0x3b4b60,0,.32,head).position.z=-.10;
    Bx(.92,.18,.88,0x19222e,0,-.22,head).position.z=-.02;
    Bx(.74,.44,.42,0x1c2533,0,.04,head).position.z=-.76;
    for(const sx of[-.22,.22]){
      Cy(.10,.10,.42,0xff4455,0xff1122,.12,head).position.set(sx,.12,-.88);
      Bx(.12,.34,.92,0x344358,0,.02,head).position.set(sx*2.25,.02,.05);
      Bx(.06,.12,.76,0xff3b4a,0xff1122,.04,head).position.set(sx*2.48,.04,.10);
    }
    Bx(.34,.22,.44,0x1e2938,0,.48,head).position.set(-.22,.48,-.02);
    const lens=Cy(.08,.08,.12,0x7fe8ff,0x22ccff,.48,head);lens.rotation.x=Math.PI/2;lens.position.set(-.22,.48,.22);
    Cy(.025,.035,.48,0x6c7d92,0,.62,head).position.set(.26,.62,-.34);
    M(new THREE.SphereGeometry(.06,8,6),0xff4455,0xff1122,.88,head).position.set(.26,.88,-.34);
    const bBase=Cy(.17,.22,.68,0x2e3b4e,0,-.02,head);bBase.rotation.x=Math.PI/2;bBase.position.set(0,-.02,.72);
    const lBr=Cy(.095,.13,1.12,0xdceeff,0xff2238,-.02,head);lBr.rotation.x=Math.PI/2;lBr.position.set(0,-.02,1.06);
    for(const sx of[-.28,.28]){
      Bx(.08,.10,1.18,0x3d4d64,0,-.02,head).position.set(sx,-.02,.94);
      Bx(.04,.05,.95,0xff4455,0xff1a2b,-.02,head).position.set(sx*1.12,-.02,.98);
    }
    spin=new THREE.Group();spin.position.set(0,-.02,1.18);head.add(spin);
    M(new THREE.TorusGeometry(.32,.055,8,22),0xff4a5a,0xff1a2b,0,spin);
    const fr2=M(new THREE.TorusGeometry(.22,.035,6,18),0xffd34a,0xff9a2e,0,spin);fr2.position.z=.26;
    for(let k=0;k<3;k++){const a=k*2.094;const spk=Bx(.05,.12,.08,0xffd34a,0xff9a2e,0,spin);spk.position.set(Math.cos(a)*.32,Math.sin(a)*.32,0);spk.rotation.z=a}
    M(new THREE.SphereGeometry(.11,10,8),0xffffff,0xff3344,-.02,head).position.set(0,-.02,1.62);
  }
  else{
    // Torre Criogênica Glacial MK-III (v64.28): 3 tanques de nitrogênio líquido, bobinas, gaiola glacial e cristal c/ 2 anéis orbitais
    Cy(1.04,1.28,.26,0x162436,0,.13);
    Cy(.82,.94,.16,0x22364d,0,.34);
    M(new THREE.TorusGeometry(1.08,.048,6,26),0x7fe8ff,0x22ccff,.29).rotation.x=Math.PI/2;
    for(let k=0;k<4;k++){
      const a=k*1.5708+.7854,ca=Math.cos(a),sa=Math.sin(a);
      const st=Bx(.22,.52,.60,0x294058,0,.32);st.position.set(ca*.92,.32,sa*.92);st.rotation.y=-a;
      const ft=Bx(.34,.14,.38,0x14202e,0,.07);ft.position.set(ca*1.16,.07,sa*1.16);ft.rotation.y=-a;
      const ic=Bx(.20,.06,.20,0x7fe8ff,0x22ccff,.16);ic.position.set(ca*1.16,.16,sa*1.16);ic.rotation.y=-a;
    }
    Cy(.36,.44,1.32,0x1d3852,0x105588,1.02);
    for(let k=0;k<3;k++){
      const a=k*2.0943,ca=Math.cos(a),sa=Math.sin(a);
      Cy(.20,.20,1.08,0x8ef2ff,0x22bbff,.96).position.set(ca*.66,.96,sa*.66);
      Cy(.23,.23,.12,0x1e2c3e,0,1.42).position.set(ca*.66,1.42,sa*.66);
      Cy(.23,.23,.12,0x1e2c3e,0,.52).position.set(ca*.66,.52,sa*.66);
      const pipe=Cy(.05,.05,.46,0x4a6680,0,1.52);pipe.position.set(ca*.42,1.52,sa*.42);pipe.rotation.z=ca*.85;pipe.rotation.x=-sa*.85;
    }
    for(const y of[.68,1.04,1.40])M(new THREE.TorusGeometry(.54,.045,6,22),0x7fe8ff,0x22ccff,y).rotation.x=Math.PI/2;
    Cy(.60,.68,.18,0x20344c,0,1.72);
    head=new THREE.Group();head.position.y=2.34;g.add(head);
    for(let k=0;k<4;k++){
      const a=k*1.5708+.7854,ca=Math.cos(a),sa=Math.sin(a);
      const prg=Bx(.09,.96,.12,0x3c5470,0,-.04,head);prg.position.set(ca*.56,-.04,sa*.56);prg.rotation.y=-a;
      M(new THREE.ConeGeometry(.09,.28,5),0x9ff8ff,0x22ddff,.54,head).position.set(ca*.56,.54,sa*.56);
    }
    spin=new THREE.Group();head.add(spin);
    M(new THREE.OctahedronGeometry(.44,0),0xe0fbff,0x4fd1ff,0,spin);
    M(new THREE.TorusGeometry(.64,.045,6,24),0x7fe8ff,0x22ccff,0,spin).rotation.x=Math.PI/2;
    spin2=M(new THREE.TorusGeometry(.52,.032,6,20),0xcff8ff,0x4fd1ff,0,head);spin2.rotation.set(.6,.3,0);
    L=halo(0x7fe8ff,.24);L.scale.setScalar(3.0);L.position.y=2.34;g.add(L);
  }
  const lv=lvOverride||1,mhp=Math.round((SHP[t]||25)*(lv==2?1.5:lv>=3?2.15:1));
  const drones=[];
  if(t=='hangar'){
    for(let i=0;i<2;i++){
      const dg=new THREE.Group();
      const db=new THREE.Mesh(new THREE.OctahedronGeometry(.22,0),new THREE.MeshStandardMaterial({color:0xdce8f5,emissive:0x4fd1ff,emissiveIntensity:.8}));
      const dr=new THREE.Mesh(new THREE.TorusGeometry(.32,.03,6,14),new THREE.MeshBasicMaterial({color:0x55ff99}));dr.rotation.x=Math.PI/2;
      dg.add(db,dr);dg.position.set(x+(i?-.6:.6),H(x,z)+.6,z);S.add(dg);
      drones.push({g:dg,homeX:x+(i?-.6:.6),homeZ:z,acc:0});
    }
  }
  S.add(g);
  const obj={t,x,z,r:r||0,m:g,cd:0,L,head,spin,spin2,drill,bagG,solarHead,bikeWheel,bubbles,kelps,radar,siren,hp:hpOverride||mhp,maxHp:mhp,lv,drones};
  applyStructLv(obj);
  built.push(obj);
  if(!_netSync&&mp.on&&mp.mode==='coop')mpSend({t:'build',st:t,x,z,r:r||0});
}

function repairNear(){
  const b=nearestDmg();if(!b)return;
  if(totScrap()<2){showLog('Precisa de <b>2 sucata</b> para reparar.');return}
  spendScrap(2);b.hp=Math.min(b.maxHp,b.hp+20);
  burst(b.x,H(b.x,b.z)+1,b.z,0x55ff99,10,4);snd(650,.15,'sine',.09,950);
  showLog(`Estrutura reparada (${Math.round(b.hp/b.maxHp*100)}%).`);
}
function applyObsHammer(){
  if(!obsHammer||!wpnMeshes[7]||wpnMeshes[7].userData.obsDone)return;
  wpnMeshes[7].userData.obsDone=1;
  const mSpk=new THREE.MeshStandardMaterial({color:0x1b0b2e,emissive:0x9933ff,emissiveIntensity:1.1,metalness:.85,roughness:.18});
  for(const sy of[-.26,.26])for(const sx of[-.22,.22]){
    const spk=new THREE.Mesh(new THREE.ConeGeometry(.08,.34,5),mSpk);
    spk.position.set(sx,sy,1.58);spk.rotation.x=sy>0?0:Math.PI;wpnMeshes[7].add(spk);
  }
  if(wpnAnim.hmRing)wpnAnim.hmRing.material.color.setHex(0xb844ff);
}
function throwSporeBomb(){
  if(!playing||paused||scoutOn)return;
  if(sporeBomb<=0){showLog('Sem Bombas de Esporos! Crie na Bancada com Esporos Luminosos da Floresta.');return}
  sporeBomb--;
  const tx=pos.x+fx*11,tz=pos.z+fz*11,ty=(curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet==='mars'||curPlanet==='station'||curPlanet==='aethel'||curPlanet==='fenda'||curPlanet==='earth'?0:H(tx,tz))+1;
  spawnShockwave(tx,ty,tz,9.5,0x33ffd6,.42);
  burst(tx,ty,tz,0x33ffd6,30,10);snd(480,.35,'sine',.14,220);
  let cnt=0;
  for(const e of enemies)if(!e.userData.dead&&Math.hypot(e.position.x-tx,e.position.z-tz)<10){
    e.userData.confuse=10;e.userData.fl=1;cnt++;
    dmgPop(e.position.x,e.position.y+1.4,e.position.z,'CONFUSA!','#33ffd6');
  }
  showLog(`<b>BOMBA DE ESPOROS!</b> ${cnt} Sombras ficaram confusas e estão brigando entre si por 10s!`);
}
function plantBiomeSeed(k){
  if(ghPlanted[k]||seeds[k]<=0)return;
  seeds[k]--;ghPlanted[k]=1;
  snd(760,.25,'sine',.12,1320);
  showLog('<b>Cultivo plantado na Estufa!</b> Sua base agora gera esse recurso exclusivo automaticamente!');
  if(sysOpen)renderGreenhouse();
}
function renderGreenhouse(){
  const rows=[
    ['bio','Plantação Bioluminescente','Semente Bioluminescente (Floresta)','Gera +1 Esporo Luminoso a cada ciclo da Estufa','#33ffd6'],
    ['obs','Cristalizador Solar','Muda de Cristal Solar (Cânion)','Gera +1 Vidro Solar a cada ciclo da Estufa','#9ff8ff'],
    ['cav','Tanque de Pérolas Abissais','Esporo Abissal (Subsolo Vivo)','Gera +1 Pérola Abissal a cada ciclo da Estufa','#44ffee']
  ];
  const rh=`<span class="rchip">${IC.leaf}${spore}<small>ESP</small></span><span class="rchip">${IC.ice}${solarGlass}<small>VID</small></span><span class="rchip">${IC.o2}${pearl}<small>PÉR</small></span>`;
  $('sysui').innerHTML=sysHead('ESTUFA DE CULTIVO BIOMA-BASE','TRAZER A NATUREZA PARA A BASE · PRODUÇÃO AUTOMÁTICA','leaf','#55ff99',rh)+
  `<div class="sbody"><div class="sgrid">`+
  rows.map(([k,nm,req,ds,col])=>{
    const pl=!!ghPlanted[k],has=seeds[k]>0;
    return `<div class="scard ${pl?'dn':has?'ok':''}" style="border-color:${col}88">
      <div><div class="sh"><b style="color:${col}">${nm}</b><span class="btag ${pl?'dn':has?'ok':'lk'}">${pl?'Plantado':has?'1 Muda':'Sem Muda'}</span></div>
      <small>${ds}</small><small style="color:#ffd34a;margin-top:4px">Origem: ${req}</small></div>
      <button style="width:100%;padding:9px;background:${pl?'#4fd1ff':has?'#55ff99':'#1b283d'};color:${pl||has?'#001418':'#6c85a3'}" ${(!pl&&has)?'':'disabled'} onclick="plantBiomeSeed('${k}')">${pl?'GERANDO NA BASE':has?'PLANTAR NA ESTUFA':'COLETE A MUDA NO BIOMA'}</button>
    </div>`;
  }).join('')+`</div></div>`;
}
// === PESCARIA ALIENÍGENA & AQUÁRIO GIGANTE (v46) ===
let hasRod=false,fishInv={lumina:0,enguia:0,medusa:0,salamandra:0,carpa:0,leviBaby:0};
let tankFish=[];
let fishState=null;
const FISH_SPECIES=[
  {id:'lumina',n:'Peixe-Lanterna Abissal',loc:'cave',rar:'Comum',col:0x33ffd6,hex:'#33ffd6',fome:32,d:'Brilha em ciano no rio subterrâneo. Restaura +32 Fome e +25 O₂.',eff:()=>{o2=Math.min(maxO2,o2+25)}},
  {id:'enguia',n:'Enguia Voltaica',loc:'cave',rar:'Rara',col:0x4fd1ff,hex:'#4fd1ff',fome:38,d:'Conduz eletricidade pura. Restaura +38 Fome e enche 100% Energia.',eff:()=>{en=100}},
  {id:'medusa',n:'Medusa Astral',loc:'cave',rar:'Épica',col:0xd844ff,hex:'#d844ff',fome:45,d:'Criatura translúcida do abismo. Restaura +45 Fome e +40% Suprema (ULT).',eff:()=>{ult=Math.min(100,ult+40)}},
  {id:'salamandra',n:'Salamandra de Magma',loc:'lava',rar:'Comum',col:0xff7722,hex:'#ff7722',fome:35,d:'Nada na lava fervente. Restaura +35 Fome e aquece 100% do traje.',eff:()=>{temp=100;buffT=Math.max(buffT,25)}},
  {id:'carpa',n:'Carpa Obsidiana',loc:'lava',rar:'Rara',col:0xffaa22,hex:'#ffaa22',fome:42,d:'Escamas vulcânicas duras. Restaura +42 Fome e +30 Vida.',eff:()=>{hp=Math.min(100,hp+30)}},
  {id:'leviBaby',n:'Mini-Leviatã Ígneo',loc:'lava',rar:'Lendária',col:0xffd34a,hex:'#ffd34a',fome:60,d:'Filhote lendário das profundezas vulcânicas! +60 Fome, +50 Vida e +100% Suprema!',eff:()=>{hp=Math.min(100,hp+50);ult=100}}
];
const rodMesh=new THREE.Group();rodMesh.position.set(0,-.52,.22);rodMesh.visible=false;
{
  const rHandle=new THREE.Mesh(new THREE.CylinderGeometry(.045,.055,.42,8),new THREE.MeshStandardMaterial({color:0x1b2636,metalness:.75}));rHandle.rotation.x=Math.PI/2;rHandle.position.z=.15;
  const rShaft=new THREE.Mesh(new THREE.CylinderGeometry(.015,.038,2.35,8),new THREE.MeshStandardMaterial({color:0x4fd1ff,emissive:0x1888cc,emissiveIntensity:.7,metalness:.8}));rShaft.rotation.x=Math.PI/2-.28;rShaft.position.set(0,.32,1.25);
  const rTip=new THREE.Mesh(new THREE.SphereGeometry(.065,8,8),new THREE.MeshBasicMaterial({color:0x00ffff}));rTip.position.set(0,.65,2.35);
  rodMesh.add(rHandle,rShaft,rTip);armR.add(rodMesh);
}
const bobberMesh=new THREE.Group();bobberMesh.visible=false;
{
  const bOrb=new THREE.Mesh(new THREE.SphereGeometry(.24,10,10),new THREE.MeshBasicMaterial({color:0x00ffff}));
  const bRing=new THREE.Mesh(new THREE.TorusGeometry(.48,.045,6,20),new THREE.MeshBasicMaterial({color:0xffd34a}));bRing.rotation.x=Math.PI/2;
  bobberMesh.add(bOrb,bRing);S.add(bobberMesh);
}
function getFishSpot(){
  if(inCave&&Math.abs(pos.x-CAVE_HUB.x)<10.5)return 'cave';
  if(!inCave&&curBunker<0&&!DUNG.inDung&&!inPulseDim){
    for(const lp of LAVA_POOLS)if(Math.hypot((pos.x-lp.x)/(lp.rx+4.5),(pos.z-lp.z)/(lp.rz+4.5))<=1)return 'lava';
  }
  return null;
}
function startFishing(){
  if(!playing||paused||scoutOn||rid||inMech||inHover)return;
  if(fishState){fishAction();return}
  if(!hasRod){showLog('Fabrique a <b>Vara Magnética / Plasma</b> na Bancada (aba Veículos) primeiro!');return}
  const spot=getFishSpot();
  if(!spot){showLog('Vá até a beira do <b>Rio Luminescente (Subsolo Vivo)</b> ou de um <b>Rio de Lava (Fissura Vulcânica)</b> para pescar!');return}
  const bx=pos.x+fx*4.2,bz=pos.z+fz*4.2,by=spot==='cave'?.18:(H(bx,bz)+.25);
  bobberMesh.position.set(bx,by,bz);bobberMesh.visible=true;
  const pool=FISH_SPECIES.filter(s=>s.loc===spot);
  const r=Math.random(),spec=r<.55?pool[0]:r<.88?pool[1]:pool[2];
  fishState={spot,bx,by,bz,t:0,biteAt:1.5+Math.random()*2.0,hooked:false,cur:50,dir:1,prog:35,spec};
  $('fishov').style.display='flex';renderFishUI();
  snd(520,.18,'sine',.1,880);
}
function cancelFishing(){
  fishState=null;bobberMesh.visible=false;rodMesh.visible=false;$('fishov').style.display='none';
}
function fishAction(){
  if(!fishState)return;
  if(!fishState.hooked){
    if(fishState.t>=fishState.biteAt){
      fishState.hooked=true;snd(780,.2,'sine',.14,1320);renderFishUI();
    }else{
      showLog('Puxou cedo demais! Espere a boia afundar e brilhar.');cancelFishing();
    }
    return;
  }
  if(fishState.cur>=34&&fishState.cur<=66){
    fishState.prog=Math.min(100,fishState.prog+24);
    snd(680+fishState.prog*4,.09,'sine',.11,1100);
    burst(fishState.bx,fishState.by+.4,fishState.bz,fishState.spec.col,10,5);
    if(fishState.prog>=100){
      const sp=fishState.spec;
      fishInv[sp.id]=(fishInv[sp.id]||0)+1;
      bonusCr+=35;
      snd(880,.35,'sine',.15,1640);burst(fishState.bx,fishState.by+.8,fishState.bz,sp.col,26,9);
      showLog(`<b>FISGOU: ${sp.n} (${sp.rar})!</b> Cozinhe no <b>Refeitório</b> ou coloque no <b>Aquário Gigante</b> da Base!`);
      cancelFishing();
    }
  }else{
    fishState.prog=Math.max(0,fishState.prog-14);
    snd(180,.14,'sawtooth',.1,90);
  }
}
function renderFishUI(){
  if(!fishState)return;
  const biting=!fishState.hooked&&fishState.t>=fishState.biteAt;
  $('fishov').innerHTML=`<div class="gymbox" style="border-color:${fishState.spec.hex}">
    <b style="color:${fishState.spec.hex};letter-spacing:1.4px;font-size:13px">${fishState.hooked?'FISGADO! PUXE NA ZONA VERDE!':biting?'MORDEU A ISCA! APERTE PUXAR AGORA!':'AGUARDANDO FISGADA...'}</b>
    <small style="color:#cfe8ff;font-size:11px">${fishState.hooked?fishState.spec.n+' ('+fishState.spec.rar+')':'Observando a boia magnética...'}</small>
    ${fishState.hooked?`<div class="gymtrack"><div class="gymzone" style="left:34%;width:32%"></div><div class="gymcur" id="fishcur" style="left:${fishState.cur}%"></div></div>
    <div class="bar" style="width:100%;height:8px;border-color:#55ff99"><i id="fishprog" style="width:${fishState.prog}%;background:#55ff99"></i></div>`:''}
    <div style="display:flex;gap:8px;width:100%">
      <button style="flex:2;padding:11px;font-size:13px;background:${biting||fishState.hooked?'#55ff99':'#1b2e48'};color:${biting||fishState.hooked?'#001810':'#9cc2e6'}" onclick="fishAction()">${fishState.hooked?'PUXAR LINHA!':biting?'FISGAR AGORA!':'AGUARDE...'}</button>
      <button style="flex:1;padding:11px;font-size:12px;background:#ff5a40;color:#fff" onclick="cancelFishing()">SAIR</button>
    </div>
  </div>`;
}
const aqFishMeshes=[];
function syncAquariumFish(){
  while(aqFishMeshes.length>0)S.remove(aqFishMeshes.pop().g);
  const aqB=built.find(b=>b.t==='aquarium');
  if(!aqB)return;
  tankFish.forEach((fid,idx)=>{
    const sp=FISH_SPECIES.find(x=>x.id===fid);if(!sp)return;
    const fg=new THREE.Group();
    const mBody=new THREE.MeshStandardMaterial({color:sp.col,emissive:sp.col,emissiveIntensity:.65,roughness:.22,metalness:.15});
    const mFin=new THREE.MeshStandardMaterial({color:0xffffff,emissive:sp.col,emissiveIntensity:.45,transparent:true,opacity:.85});
    const body=new THREE.Mesh(new THREE.SphereGeometry(.26,10,8),mBody);body.scale.set(.75,1.05,1.95);
    const tail=new THREE.Mesh(new THREE.ConeGeometry(.26,.48,4),mFin);tail.rotation.x=-Math.PI/2;tail.position.z=-.58;
    const dorsal=new THREE.Mesh(new THREE.ConeGeometry(.12,.32,4),mFin);dorsal.position.set(0,.26,-.05);dorsal.rotation.x=-.35;
    const mEye=new THREE.MeshBasicMaterial({color:0x05080d});
    const eL=new THREE.Mesh(new THREE.SphereGeometry(.055,6,6),mEye);eL.position.set(.15,.06,.34);
    const eR=eL.clone();eR.position.x=-.15;
    fg.add(body,tail,dorsal,eL,eR);fg.scale.setScalar(1.15);S.add(fg);
    aqFishMeshes.push({g:fg,tail,aqB,ph:idx*1.7,spd:.95+(idx%3)*.3,radX:2.1-(idx%2)*.45,radZ:1.15-(idx%3)*.22,hOff:1.15+(idx%4)*.38});
  });
}
function addFishToAquarium(id){
  if((fishInv[id]||0)<=0||tankFish.length>=10)return;
  fishInv[id]--;tankFish.push(id);syncAquariumFish();
  snd(780,.22,'sine',.12,1380);
  if(sysOpen)renderAquarium();
}
function renderAquarium(){
  const rh=`<span class="rchip">${IC.o2}${tankFish.length}/10<small>NO TANQUE</small></span>`;
  const invCards=FISH_SPECIES.map(sp=>{
    const cnt=fishInv[sp.id]||0;
    return `<div class="scard ${cnt>0?'ok':''}" style="border-color:${sp.hex}88">
      <div><div class="sh"><b style="color:${sp.hex}">${sp.n}</b><span class="btag ${cnt>0?'ok':'lk'}">Mochila: ${cnt}</span></div>
      <small>Raridade: ${sp.rar} · ${sp.d}</small></div>
      <button style="width:100%;padding:8px;background:${cnt>0&&tankFish.length<10?'#4fd1ff':'#1b283d'};color:${cnt>0&&tankFish.length<10?'#001418':'#6c85a3'}" ${cnt>0&&tankFish.length<10?'':'disabled'} onclick="addFishToAquarium('${sp.id}')">SOLTAR NO AQUÁRIO</button>
    </div>`;
  }).join('');
  $('sysui').innerHTML=sysHead('AQUÁRIO GIGANTE HELIOS-9',`CRIATURAS EXIBIDAS: ${tankFish.length}/10 · ILUMINAÇÃO BIOMARINHA`,'o2','#4fd1ff',rh)+
  `<div class="sbody"><div class="ssec"><span>Criaturas Pescadas na Mochila</span><span>Solte até 10 no tanque</span></div><div class="sgrid">${invCards}</div></div>`;
}
function cookAlienFish(id){
  if((fishInv[id]||0)<=0)return;
  const sp=FISH_SPECIES.find(x=>x.id===id);if(!sp)return;
  fishInv[id]--;
  temp=Math.min(100,temp+sp.fome);
  if(sp.eff)sp.eff();
  snd(740,.25,'sine',.12,1280);
  showLog(`<b>Prato Exótico Preparado: ${sp.n} Grelhado!</b> +${sp.fome} Fome e bônus especial ativado!`);
  if(sysOpen)renderCanteen();
}
function plantMine(){
  if(!playing||paused)return;if(mineCnt<=0){showLog('Sem minas. Crie na bancada (aba Itens).');return}
  mineCnt--;const x=pos.x,z=pos.z,g=new THREE.Group();g.position.set(x,H(x,z),z);
  const d=new THREE.Mesh(new THREE.CylinderGeometry(.45,.5,.14,12),new THREE.MeshStandardMaterial({color:0x333840}));d.position.y=.07;
  const led=new THREE.Mesh(new THREE.SphereGeometry(.1,8,8),new THREE.MeshBasicMaterial({color:0xff3030}));led.position.y=.18;
  g.add(d,led);S.add(g);mines.push({x,z,g,led,arm:.8});snd(520,.1,'sine',.08,780);showLog(`<b>Mina Terrestre plantada [C]!</b> (${mineCnt} restantes)`);
}
function plantBeacon(){
  if(!playing||paused)return;if(bcnCnt<=0){showLog('Sem sinalizadores. Crie na bancada (aba Itens).');return}
  bcnCnt--;const x=pos.x,z=pos.z,g=new THREE.Group();g.position.set(x,H(x,z),z);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(.25,.35,.6,8),new THREE.MeshStandardMaterial({color:0x334455,emissive:0x4fd1ff,emissiveIntensity:.5}));base.position.y=.3;
  const ray=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,55,8),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.22,fog:false}));ray.position.y=27.5;
  const s=lbl('SINALIZADOR #'+(beacons.length+1),0x4fd1ff);s.position.y=2.2;
  g.add(base,ray,s);S.add(g);beacons.push({x,z,g});snd(740,.18,'sine',.09,1100);
  showLog('<b>Sinalizador plantado!</b> Marcado no mapa e visível à distância.');
}
function usePortal(){
  if(!playing||paused)return;const p=built.find(b=>b.t=='portal');
  if(!p){showLog('Construa um <b>Portal de Retorno</b> na base (nível 3).');return}
  if(tpCd>0){showLog(`Portal recarregando (${Math.ceil(tpCd)}s).`);return}
  if(en<15){showLog('Precisa de 15 de energia para teleportar.');return}
  en-=15;tpCd=15;rid=false;burst(pos.x,pos.y+1,pos.z,0x4fd1ff,22,7);
  pos.x=p.x;pos.z=p.z+1.8;jh=0;jv=0;burst(pos.x,H(pos.x,pos.z)+1,pos.z,0x4fd1ff,22,7);
  snd(420,.35,'sine',.14,1200);showLog('<b>Teleporte concluído!</b> Você retornou à base.');
}

// 3. PULSO PSÍQUICO (poder da Ressonância!)
function psyPulse(){
  if(!playing||paused)return;
  if(res<35){showLog('Requer pelo menos <b>35% de Ressonância</b> para usar o Pulso Psíquico.');return}
  if(psyCd>0){showLog(`Pulso Psíquico recarregando (${Math.ceil(psyCd)}s).`);return}
  res=Math.max(0,res-15);psyCd=vegaSpec==='psy'?3:6;psyUses++;checkContracts();
  snd(240,.55,'sine',.2,820);burst(pos.x,pos.y+1,pos.z,0xc66bff,34,11);
  spawnShockwave(pos.x,pos.y+1,pos.z,14,0xd077ff,.38);
  for(const e of enemies){
    const dx=e.position.x-pos.x,dz=e.position.z-pos.z,d=Math.hypot(dx,dz)||1;
    if(d<14){
      const dv=5*dmg*(vegaSpec==='psy'?1.5:1);e.userData.hp-=dv;e.userData.fz=2.2;e.userData.fl=1;
      e.position.x+=dx/d*5;e.position.z+=dz/d*5;
      dmgPop(e.position.x,e.position.y,e.position.z,dv,'#e3b3ff');
      if(e.userData.hp<=0)killE(e);
    }
  }
  mpHitArea(pos.x,pos.z,14,5*dmg,{frost:1});
}

function mkRover(){
  const g=new THREE.Group();
  const M=(geo,c,x,y,z,p,em,ei,met,rou)=>{
    const o=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({
      color:c,emissive:em||0,emissiveIntensity:ei||0,
      metalness:met!==undefined?met:.52,roughness:rou!==undefined?rou:.36
    }));
    o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;(p||g).add(o);return o;
  };
  const body=new THREE.Group();g.add(body);
  // Chassi inferior blindado + carenagem laranja Helios + painéis laterais técnicos
  M(new THREE.BoxGeometry(2.05,.32,3.45),0x1d2530,0,.62,0,body,0,0,.72,.45);
  const rHull1=M(new THREE.BoxGeometry(2.24,.46,3.25),vehCol,0,.96,0,body,0x180a00,.12,.62,.28);rHull1.material.map=metalPBR.map;rHull1.material.bumpMap=metalPBR.bump;rHull1.material.bumpScale=.05;
  M(new THREE.BoxGeometry(2.3,.12,2.85),0x263242,0,.84,0,body,0,0,.65,.4);
  // Capô frontal inclinado + grade dianteira + faróis base
  const hood=M(new THREE.BoxGeometry(1.92,.28,1.15),vehCol,0,1.16,1.12,body,0x180a00,.12,.4,.36);hood.rotation.x=.22;
  M(new THREE.BoxGeometry(1.5,.22,.12),0x1a222c,0,.92,1.65,body,0,0,.7,.4);
  for(const sx of[-.74,.74]){
    M(new THREE.BoxGeometry(.32,.14,.1),0x9ff8ff,sx,1.02,1.66,body,0x4fd1ff,1.2,.2,.2);
    // Para-lamas blindados sobre as rodas
    for(const sz of[-1.12,1.12])M(new THREE.BoxGeometry(.52,.1,.95),0x2c3848,sx*1.68,1.08,sz,body,0,0,.6,.4);
    // Lanternas traseiras vermelhas
    M(new THREE.BoxGeometry(.34,.14,.1),0xff3a30,sx,.98,-1.66,body,0xff2211,1.1,.2,.2);
  }
  // Cabine panorâmica com viseira dourado-ciano reflexiva + gaiola de proteção (roll-cage)
  M(new THREE.BoxGeometry(1.66,.58,1.35),0x233040,0,1.42,-.1,body,0,0,.65,.32);
  const wind=M(new THREE.BoxGeometry(1.52,.44,.82),0x3db8e8,0,1.46,.34,body,0x186a94,.75,.85,.12);wind.rotation.x=-.35;
  for(const sx of[-.78,.78]){
    M(new THREE.BoxGeometry(.09,.56,.82),0x3db8e8,sx,1.44,-.06,body,0x186a94,.55,.85,.14);
    const barF=M(new THREE.CylinderGeometry(.045,.045,.72,6),0x4f5e70,sx*.98,1.48,.58,body);barF.rotation.x=-.42;
    const barB=M(new THREE.CylinderGeometry(.045,.045,.72,6),0x4f5e70,sx*.98,1.48,-.78,body);barB.rotation.x=.32;
  }
  M(new THREE.BoxGeometry(1.68,.09,1.22),0x2d3b4c,0,1.74,-.12,body,0,0,.6,.35);
  // Barra de luzes LED no teto + rack de carga + caixa de suprimentos amarrada
  M(new THREE.BoxGeometry(1.18,.09,.14),0x222c38,0,1.82,.42,body,0,0,.7,.35);
  for(let li=-2;li<=2;li++)M(new THREE.BoxGeometry(.16,.06,.06),0xfff0cc,li*.22,1.82,.49,body,0xffdd99,1.3,.1,.1);
  M(new THREE.BoxGeometry(1.48,.06,1.02),0x364354,0,1.81,-.2,body,0,0,.65,.4);
  M(new THREE.BoxGeometry(.72,.28,.54),0x7a5c32,0,1.98,-.3,body,0,0,.2,.85);
  // Quebra-mato tubular frontal (bull-bar) + placa protetora inferior (skid plate)
  M(new THREE.BoxGeometry(1.88,.12,.14),0x2a3442,0,.78,1.84,body,0,0,.78,.32);
  M(new THREE.BoxGeometry(1.52,.1,.12),0x364354,0,1.04,1.78,body,0,0,.75,.35);
  for(const sx of[-.62,.62])M(new THREE.BoxGeometry(.1,.38,.12),0x2a3442,sx,.92,1.8,body,0,0,.75,.35);
  const skid=M(new THREE.BoxGeometry(1.45,.08,.62),0x5c6978,0,.52,1.52,body,0,0,.72,.38);skid.rotation.x=-.42;
  // Estepe traseiro + gancho de reboque + 2 galões auxiliares na traseira
  const spare=M(new THREE.TorusGeometry(.32,.13,8,14),0x171b22,0,1.06,-1.74,body,0,0,.1,.92);spare.rotation.y=0;
  M(new THREE.CylinderGeometry(.18,.18,.14,10),0x7c8c9e,0,1.06,-1.74,body,0,0,.75,.28).rotation.x=Math.PI/2;
  M(new THREE.TorusGeometry(.11,.035,6,12),0xd98a22,0,.64,-1.78,body,0x441a00,.25,.7,.35);
  // Painel solar traseiro + antena radar giratória
  const solP=M(new THREE.BoxGeometry(1.6,.07,.95),0x163872,0,1.32,-1.28,body,0x0d2858,.55,.55,.25);solP.rotation.x=-.26;
  const radar=new THREE.Group();radar.position.set(-.58,1.8,-.56);body.add(radar);
  M(new THREE.CylinderGeometry(.04,.06,.34,6),0x6c7c8e,0,.16,0,radar);
  const dish=M(new THREE.ConeGeometry(.34,.18,10,1,true),0xdce8f5,0,.38,.08,radar,0x4fd1ff,.25,.5,.3);dish.rotation.x=1.05;
  M(new THREE.SphereGeometry(.06,6,6),0x55ff99,0,.4,.2,radar,0x55ff99,1.1);

  // Suspensão Rocker-Bogie + 4 Rodas Off-Road articuladas com garras de tração e esterçamento!
  const wheels=[],steers=[];
  const mTire=new THREE.MeshStandardMaterial({color:0x171a20,roughness:.92,metalness:.1});
  const mTread=new THREE.MeshStandardMaterial({color:0x2b313c,roughness:.85,metalness:.25});
  const mRim=new THREE.MeshStandardMaterial({color:0x8898aa,metalness:.75,roughness:.25});
  const mHub=new THREE.MeshBasicMaterial({color:0x4fd1ff});
  for(const[wx,wz,isFront]of[[-1.32,-1.12,0],[1.32,-1.12,0],[-1.32,1.12,1],[1.32,1.12,1]]){
    // Braço de suspensão + mola laranja
    const arm=M(new THREE.BoxGeometry(.48,.12,.14),0x3c4a5c,wx*.76,.62,wz,body,0,0,.7,.35);arm.rotation.z=wx>0?-.24:.24;
    M(new THREE.CylinderGeometry(.07,.07,.38,6),0xff8822,wx*.86,.78,wz,body,0x552200,.25);
    const piv=new THREE.Group();piv.position.set(wx,.54,wz);g.add(piv);
    const wGrp=new THREE.Group();piv.add(wGrp);
    const tire=new THREE.Mesh(new THREE.CylinderGeometry(.54,.54,.44,14),mTire);tire.rotation.z=Math.PI/2;tire.castShadow=true;wGrp.add(tire);
    const rim=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.47,10),mRim);rim.rotation.z=Math.PI/2;wGrp.add(rim);
    const hub=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.49,8),mHub);hub.rotation.z=Math.PI/2;wGrp.add(hub);
    for(let ti=0;ti<6;ti++){
      const ta=ti*1.0472;
      const lug=new THREE.Mesh(new THREE.BoxGeometry(.46,.08,.13),mTread);
      lug.position.set(0,Math.cos(ta)*.53,Math.sin(ta)*.53);lug.rotation.x=ta;wGrp.add(lug);
    }
    wheels.push(wGrp);
    if(isFront)steers.push(piv);
  }

  // Para-choque blindado (upgrade)
  const bmp=new THREE.Group();bmp.visible=false;
  M(new THREE.BoxGeometry(2.58,.46,.4),0x2d3744,0,.68,1.92,bmp,0,0,.75,.32);
  M(new THREE.BoxGeometry(2.64,.13,.44),0xffd34a,0,.84,1.94,bmp,0x664400,.35,.4,.3);
  for(const sx of[-.98,-.34,.34,.98]){const sp=M(new THREE.ConeGeometry(.15,.58,5),0xd4dee8,sx,.64,2.28,bmp,0,0,.8,.22);sp.rotation.x=Math.PI/2}
  body.add(bmp);

  // Torreta de teto (upgrade)
  const tur=new THREE.Group();tur.position.set(0,1.9,-.12);tur.visible=false;
  M(new THREE.CylinderGeometry(.34,.42,.18,10),0x364454,0,-.06,0,tur);
  M(new THREE.BoxGeometry(.58,.34,.72),0x4d5b6c,0,.1,0,tur);
  M(new THREE.BoxGeometry(.22,.14,.18),0xff3a30,0,.32,.14,tur,0xff2211,1.1);
  for(const sx of[-.14,.14]){
    const br=M(new THREE.CylinderGeometry(.052,.062,.98,8),0x1d2530,sx,.09,.62,tur,0x4fd1ff,.4);br.rotation.x=Math.PI/2;
  }
  body.add(tur);

  // Faróis duplos com feixe luminoso + turbinas de plasma (upgrade)
  const hlt=new THREE.Group();hlt.visible=false;
  const turboFlames=[];
  const beamMat=new THREE.MeshBasicMaterial({color:0x88dcff,transparent:true,opacity:.048,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const flameMat=new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false});
  for(const sx of[-.74,.74]){
    const h=halo(0x9fe4ff,.3);h.scale.setScalar(1.25);h.position.set(sx,1.02,1.82);hlt.add(h);
    const cone=new THREE.Mesh(new THREE.ConeGeometry(1.45,7.2,12,1,true),beamMat);
    cone.rotation.x=-Math.PI/2;cone.position.set(sx,.88,5.3);hlt.add(cone);
    M(new THREE.CylinderGeometry(.17,.22,.46,10),0x233040,sx,.82,-1.88,hlt,0x103854,.5).rotation.x=Math.PI/2;
    const fl=new THREE.Mesh(new THREE.ConeGeometry(.16,.95,8),flameMat);
    fl.rotation.x=-Math.PI/2;fl.position.set(sx,.82,-2.45);fl.visible=false;hlt.add(fl);turboFlames.push(fl);
  }
  body.add(hlt);

  // Tanques auxiliares de combustível (Mk2 / Mk3)
  const tnk=new THREE.Group();tnk.visible=false;
  const tnkMats=[];
  for(const sx of[-1.24,1.24]){
    const cy=new THREE.Mesh(new THREE.CylinderGeometry(.23,.23,1.38,10),new THREE.MeshStandardMaterial({color:0x2b8ac6,emissive:0x104a78,emissiveIntensity:.55,metalness:.55,roughness:.28}));
    cy.rotation.x=Math.PI/2;cy.position.set(sx,1.12,-.36);cy.castShadow=true;tnk.add(cy);tnkMats.push(cy.material);
    for(const rz of[-.75,.02]){const rgT=M(new THREE.TorusGeometry(.25,.035,6,14),0x2c3644,sx,1.12,rz,tnk);rgT.rotation.y=0}
  }
  body.add(tnk);

  g.userData={body,wheels,steers,radar,turboFlames,bmp,tur,hlt,tnk,tnkMats,hullMats:[rHull1.material,hood.material],tcd:0};
  g.position.set(pos.x+fx*4,H(pos.x+fx*4,pos.z+fz*4),pos.z+fz*4);S.add(g);rover=g;applyVehTheme();
  maxFuel=rvUp.tank>=2?400:rvUp.tank>=1?250:150;fuel=maxFuel;
  updRoverVis();
}
function updRoverVis(){
  if(!rover||!rover.userData)return;
  rover.userData.bmp.visible=!!rvUp.bump;
  rover.userData.tur.visible=!!rvUp.tur;
  rover.userData.hlt.visible=!!rvUp.turb;
  if(rover.userData.tnk){
    rover.userData.tnk.visible=(rvUp.tank||0)>=1;
    const isMk3=(rvUp.tank||0)>=2;
    rover.userData.tnkMats.forEach(m=>{m.color.setHex(isMk3?0x55ff99:0x2b8ac6);m.emissive.setHex(isMk3?0x22aa66:0x104a78);m.emissiveIntensity=isMk3?.85:.45});
  }
}

// === DRONE BATEDOR (VOO LIVRE DE RECONHECIMENTO) ===
function mkScoutDrone(){
  if(scoutMesh)return;
  const g=new THREE.Group();
  const body=new THREE.Mesh(new THREE.OctahedronGeometry(.42,1),new THREE.MeshStandardMaterial({color:0xdce8f5,emissive:0x00ffff,emissiveIntensity:.45,metalness:.6,roughness:.25}));
  body.scale.set(1.2,.55,1.2);g.add(body);
  const rotors=[];
  for(const[rx,rz]of[[-.65,-.65],[.65,-.65],[-.65,.65],[.65,.65]]){
    const arm=new THREE.Mesh(new THREE.BoxGeometry(.75,.07,.09),new THREE.MeshStandardMaterial({color:0x364556}));
    arm.position.set(rx*.5,0,rz*.5);arm.rotation.y=Math.atan2(rx,rz);g.add(arm);
    const rg2=new THREE.Mesh(new THREE.TorusGeometry(.26,.03,6,16),new THREE.MeshBasicMaterial({color:0x00ffff}));
    rg2.rotation.x=Math.PI/2;rg2.position.set(rx,.06,rz);g.add(rg2);rotors.push(rg2);
  }
  const scanCone=new THREE.Mesh(new THREE.ConeGeometry(4.5,15,18,1,true),new THREE.MeshBasicMaterial({color:0x00ffff,transparent:true,opacity:.09,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  scanCone.position.y=-7.6;g.add(scanCone);
  g.visible=false;g.userData={rotors};S.add(g);scoutMesh=g;
}
function toggleScout(){
  if(!playing||paused||cardOpen||takeoff||!hasScout)return;
  if(!scoutMesh)mkScoutDrone();
  if(scoutOn){
    scoutOn=false;scoutMesh.visible=false;$('dronehud').style.display='none';
    if(touch)$('fire').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>';
    snd(420,.16,'sine',.09,280);
    showLog('<b>Câmera do Drone encerrada.</b> Retornando à visão da Eng. Vega.');
    return;
  }
  scoutOn=true;autoRover=false;rid=false;fireH=false;
  scoutPos.set(pos.x,H(pos.x,pos.z)+8.5,pos.z);
  scoutMesh.position.copy(scoutPos);scoutMesh.visible=false;
  pitch=Math.max(.18,Math.min(.65,pitch));
  $('dronehud').style.display='block';
  if(touch)$('fire').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.4" fill="currentColor"/></svg>';
  snd(520,.2,'sine',.1,980);
  showLog('<b>Visão pela Câmera do Drone!</b> Arraste a tela para olhar, mova com WASD/Joystick e aperte <b>[F] / GPS</b> para marcar.');
}
function scoutMarkGPS(){
  if(!scoutOn)return;
  gps={x:scoutPos.x,z:scoutPos.z};
  burst(gps.x,H(gps.x,gps.z)+1.2,gps.z,0x00ffff,22,8);
  snd(820,.18,'sine',.11,1320);
  showLog(`<b>GPS aéreo marcado!</b> (${Math.round(gps.x)}, ${Math.round(gps.z)}) — ${getBiome(gps.x,gps.z)}`);
}

// === TÔNICOS DE BIOMASSA LUNAR ===
function useTonic(k){
  if(!playing||paused||takeoff)return;
  if(k=='T'){
    if(tonT<=0)return;tonT--;buffT=45;temp=100;tonUses++;
    burst(pos.x,pos.y+1.2,pos.z,0x66e0ff,20,6);snd(580,.22,'sine',.11,1050);
    showLog('<b>Soro Térmico ativado (45s)!</b> Imunidade total ao frio extremo e à noite.');
  }else if(k=='A'){
    if(tonA<=0)return;tonA--;buffA=20;en=100;jf=100;tonUses++;
    burst(pos.x,pos.y+1.2,pos.z,0xffd34a,24,7);snd(640,.24,'sawtooth',.09,1300);
    showLog('<b>Adrenalina Neural ativada (20s)!</b> +35% velocidade e energia infinita!');
  }else if(k=='R'){
    if(tonR<=0)return;tonR--;buffR=25;tonUses++;
    burst(pos.x,pos.y+1.2,pos.z,0x55ff99,24,7);snd(520,.25,'sine',.11,960);
    showLog('<b>Nano-Reparo ativado (25s)!</b> Regeneração rápida de vida e reparo automático da base!');
  }
  checkContracts();
}

function callRoverAuto(){
  if(!playing||paused||!rover||rid||scoutOn)return;
  if(fuel<=2){showLog('Rover sem combustível suficiente para viagem automática.');return}
  autoRover=!autoRover;
  snd(autoRover?760:420,.16,'sine',.1,autoRover?1180:280);
  showLog(autoRover?'<b>Rover em piloto automático!</b> Ele ligou os faróis e está indo até você.':'<b>Piloto automático do Rover cancelado.</b>');
}
function toggleFirstPerson(){
  if(!playing||paused||scoutOn)return;
  firstPerson=!firstPerson;
  snd(firstPerson?780:520,.12,'sine',.08,firstPerson?1080:380);
  showLog(firstPerson?'<b>Modo 1ª Pessoa ativado</b> (Visor do capacete Helios-9).':'<b>Câmera em 3ª Pessoa restaurada.</b>');
}


// === EXOESQUELETO MECH "TITÃ-9" (v17) ===
function mkMech(){
  if(mech)return;
  const g=new THREE.Group();
  const hullMats=[];
  const M=(geo,c,em,x,y,z,p,paint,ei)=>{
    const mat=new THREE.MeshStandardMaterial({color:paint?vehCol:c,emissive:em||0,emissiveIntensity:ei||(em?.65:0),metalness:.68,roughness:.28});
    if(paint)hullMats.push(mat);
    const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;(p||g).add(o);return o;
  };
  // Pernas hidráulicas articuladas (coxa, joelho com pistão, canela blindada e pés largos)
  const legL=new THREE.Group();legL.position.set(-.68,1.62,0);g.add(legL);
  const legR=new THREE.Group();legR.position.set(.68,1.62,0);g.add(legR);
  for(const lg of[legL,legR]){
    M(new THREE.BoxGeometry(.46,.68,.54),0x2b3646,0,0,-.34,0,lg);
    M(new THREE.BoxGeometry(.5,.24,.58),0,0,0,-.34,.04,lg,true);
    const knee=M(new THREE.CylinderGeometry(.22,.22,.54,10),0x5a6878,0,0,-.72,.08,lg);knee.rotation.z=Math.PI/2;
    M(new THREE.CylinderGeometry(.07,.07,.52,6),0xffb347,0x442200,0,-.45,-.28,lg);
    M(new THREE.BoxGeometry(.52,.72,.6),0x222c38,0,0,-1.12,.04,lg);
    M(new THREE.BoxGeometry(.42,.38,.12),0,0,0,-1.08,.34,lg,true);
    M(new THREE.BoxGeometry(.66,.26,.98),0x181f28,0,0,-1.5,.16,lg);
    M(new THREE.BoxGeometry(.22,.12,.3),0xffd34a,0x553300,0,-1.54,.62,lg);
  }
  // Pélvis e Torso Blindado (v24)
  const torso=new THREE.Group();torso.position.y=1.68;g.add(torso);
  M(new THREE.BoxGeometry(1.42,.42,1.02),0x243040,0,0,0,0,torso);
  M(new THREE.BoxGeometry(1.88,1.38,1.44),0x2c3a4c,0,0,.85,0,torso);
  M(new THREE.BoxGeometry(1.96,.34,1.5),0,0,0,1.46,0,torso,true);
  // Peitoral angular + cabine de vidro reflexiva com visor interno brilhante
  const chest=M(new THREE.BoxGeometry(1.48,.68,.46),0,0,0,.62,.72,torso,true);chest.rotation.x=-.14;
  M(new THREE.BoxGeometry(1.18,.56,.34),0x162436,0,0,1.05,.68,torso);
  M(new THREE.BoxGeometry(1.04,.42,.22),0x4fd1ff,0x22aaff,0,1.06,.79,torso,false,1.15);
  M(new THREE.BoxGeometry(.85,.1,.08),0xdff8ff,0x7fe8ff,0,1.08,.91,torso,false,1.4);
  // Gaiola de proteção blindada (roll-cage) ao redor da cabine + placas reativas frontais + sensores no ombro
  for(const sx of[-.66,.66]){
    const cgBar=M(new THREE.CylinderGeometry(.045,.045,.78,6),0x48586b,0,sx,1.04,.94,torso);cgBar.rotation.x=.12;
  }
  M(new THREE.BoxGeometry(1.38,.08,.12),0x48586b,0,0,1.42,.92,torso);
  M(new THREE.BoxGeometry(1.38,.08,.12),0x48586b,0,0,.68,.96,torso);
  // Grelhas de exaustão do reator nas costas
  for(const ry of[.82,1.05,1.28])M(new THREE.BoxGeometry(.82,.1,.14),0xff7722,0xff4400,0,ry,-.78,torso,false,.85);
  // Pod de mísseis/radar no ombro esquerdo + antena de comando no direito
  M(new THREE.BoxGeometry(.46,.42,.56),0x2a3544,0,-.72,1.82,-.14,torso);
  for(const mx of[-.82,-.62])for(const my of[1.74,1.9])M(new THREE.CylinderGeometry(.055,.055,.16,8),0xd94826,0x551100,mx,my,.16,torso).rotation.x=Math.PI/2;
  M(new THREE.CylinderGeometry(.03,.05,.68,6),0x7c8c9e,0,.62,1.92,-.32,torso);
  M(new THREE.SphereGeometry(.09,8,8),0x55ff99,0x55ff99,.62,2.26,-.32,torso,false,1.2);
  // Propulsores dorsais + chamas (acendem ao andar rápido / Pisão Sísmico!)
  const thrFlames=[];
  const mFlame=new THREE.MeshBasicMaterial({color:0xffaa33,transparent:true,opacity:.88,blending:THREE.AdditiveBlending,depthWrite:false});
  for(const sx of[-.52,.52]){
    M(new THREE.BoxGeometry(.44,.88,.5),0x1e2836,0,sx,.98,-.88,torso);
    M(new THREE.CylinderGeometry(.18,.26,.34,10),0x151c26,0x4fd1ff,sx,.48,-.92,torso,false,.4);
    const fl=new THREE.Mesh(new THREE.ConeGeometry(.22,1.15,8),mFlame);
    fl.rotation.x=Math.PI;fl.position.set(sx,-.18,-.92);fl.visible=false;torso.add(fl);thrFlames.push(fl);
  }
  // Ombreiras pesadas + Canhões Gêmeos de Plasma com recuo!
  const cannons=[];
  for(const sx of[-1.3,1.3]){
    const sh=M(new THREE.BoxGeometry(.64,.52,.98),0,0,sx,1.36,0,torso,true);sh.rotation.z=sx>0?-.18:.18;
    M(new THREE.BoxGeometry(.52,.14,.84),0xffd34a,0x553300,sx*1.04,1.62,0,torso);
    const armG=new THREE.Group();armG.position.set(sx,.88,.18);torso.add(armG);
    M(new THREE.BoxGeometry(.44,.48,.82),0x2a3646,0,0,0,0,armG);
    const bar1=M(new THREE.CylinderGeometry(.095,.115,1.48,8),0x1a222e,0x4fd1ff,-.09,.06,.92,armG,false,.45);bar1.rotation.x=Math.PI/2;
    const bar2=M(new THREE.CylinderGeometry(.095,.115,1.48,8),0x1a222e,0x4fd1ff,.09,-.06,.92,armG,false,.45);bar2.rotation.x=Math.PI/2;
    M(new THREE.TorusGeometry(.18,.035,6,14),0xffd34a,0xff8800,0,0,1.42,armG,false,.9);
    cannons.push(armG);
  }
  g.userData={legL,legR,torso,cannons,thrFlames,hullMats};
  g.position.set(pos.x+fx*4,H(pos.x+fx*4,pos.z+fz*4),pos.z+fz*4);
  S.add(g);mech=g;applyVehTheme();
}
function toggleMech(){
  if(!mech||!playing||paused||scoutOn)return;
  if(inMech){
    inMech=false;pos.x+=fx*3.2;pos.z+=fz*3.2;
    snd(340,.18,'sine',.09,220);showLog('Você desembarcou do <b>Mech TITÃ-9</b>.');
  }else if(Math.hypot(pos.x-mech.position.x,pos.z-mech.position.z)<4.8){
    rid=false;inMech=true;pos.x=mech.position.x;pos.z=mech.position.z;
    snd(220,.25,'sawtooth',.12,520);showLog('<b>MECH TITÃ-9 ONLINE!</b> Canhões gêmeos ativos · [B]/IMPULSO = <b>Pisão Sísmico</b>!');
  }
}

// === CANHÃO DE ÍONS ORBITAL (v17) ===
function fireOrbital(fromDrone){
  if(!playing||paused&&!tmapOpen)return;
  const orb=built.find(b=>b.t=='orbital');
  if(!orb){showLog('Construa o <b>Canhão Orbital</b> na base (Nível 3).');return}
  if(orbCd>0){showLog(`Canhão Orbital recarregando (${Math.ceil(orbCd)}s).`);return}
  const tx=fromDrone&&scoutOn?scoutPos.x:(gps?gps.x:pos.x+fx*18);
  const tz=fromDrone&&scoutOn?scoutPos.z:(gps?gps.z:pos.z+fz*18);
  if(batChg>=30)batChg-=30;
  else if(en>=40)en-=40;
  else{showLog('Precisa de <b>30% de Bateria</b> na base ou <b>40 de Energia</b> para disparo orbital.');return}
  orbCd=45;
  if(!orbBeam){
    const og=new THREE.Group();
    const core=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,110,16),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.92,blending:THREE.AdditiveBlending,depthWrite:false}));core.position.y=55;
    const glow=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.4,110,16),new THREE.MeshBasicMaterial({color:0x00ffff,transparent:true,opacity:.38,blending:THREE.AdditiveBlending,depthWrite:false}));glow.position.y=55;
    og.add(core,glow);S.add(og);orbBeam=og;
  }
  const ty=H(tx,tz);
  orbBeam.position.set(tx,ty,tz);orbBeam.visible=true;orbBeamT=2.1;spawnTelegraph(tx,tz,12,1.6,0x00ffff);
  shake=Math.max(shake,.7);
  sndBoomHeavy(true);snd(540,.7,'sine',.18,110);
  burst(tx,ty+1.5,tz,0x00ffff,45,16);
  boom(tx,tz,12,45,0);
  showLog('<b>IMPACTO ORBITAL CONFIRMADO!</b> Área de 12m vaporizada pelo Canhão de Íons!');
}


// === CHEFE SECRETO: ECO DE VEGA (v18) ===
function spawnEcoVega(){
  if(ecoBoss||ecoDead)return;
  const m=makeAstronaut(0x160524,0xd844ff);
  const g=m.g;
  const sB=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,1.7,8),new THREE.MeshBasicMaterial({color:0xd844ff}));sB.rotation.x=Math.PI/2;sB.position.set(0,-.55,1.1);m.armR.add(sB);
  const aura=new THREE.Mesh(new THREE.TorusGeometry(1.1,.06,6,24),new THREE.MeshBasicMaterial({color:0xd844ff}));aura.rotation.x=Math.PI/2;aura.position.y=.3;g.add(aura);
  g.scale.setScalar(1.35);
  g.position.set(PULSE_RIFT.vx,0,PULSE_RIFT.vz-10);
  const eHp=Math.round(85*threatMult());g.userData={ty:'eco',hp:eHp,maxHp:eHp,cd:0,scd:0,sc:2.6,chg:0,fl:0,ph:0,b:g.children[0],rng:aura,aggro:1};
  S.add(g);enemies.push(g);ecoBoss=g;
}

// === MINI-MECHS AUTÔNOMOS (ESQUADRÃO / BASE) (v18) ===
// === MERCADO ORBITAL HORIZONTE (v18) ===
function merchTrade(t){
  if(t==0&&totScrap()>=10){spendScrap(10);steel+=5;snd(760,.15,'sine',.1,1200)}
  else if(t==2&&totScrap()>=12&&totCrys()>=1){spendScrap(12);spendCrys(1);meteorOre++;snd(820,.18,'sine',.1,1350)}
  else if(t==3&&totCrys()>=3){spendCrys(3);darkMatter++;snd(820,.2,'sine',.1,1400)}
  else if(t==4&&totScrap()>=6){spendScrap(6);ammo+=40;snd(720,.12,'sine',.1,1100)}
  else if(t==5&&totScrap()>=8){spendScrap(8);tonT++;tonA++;tonR++;snd(780,.18,'sine',.1,1280)}
  else{snd(140,.15,'sawtooth',.08,80);return}
  renderMerchant();
}
function renderMerchant(){
  const rh=`<span class="rchip">${IC.scrap}${totScrap()}<small>SUC</small></span><span class="rchip">${IC.cry}${totCrys()}<small>CRI</small></span><span class="rchip">${IC.met}${meteorOre}<small>MET</small></span><span class="rchip">${IC.dark}${darkMatter}<small>MAT</small></span>`;
  const offers=[
    [0,'+5 Aço Lunar','Troque sucata por aço forjado','10 Sucata',totScrap()>=10],
    [2,'+1 Fragmento de Meteorito','Minério raro para Armas Mk4','12 Suc + 1 Cri',totScrap()>=12&&totCrys()>=1],
    [3,'+1 Matéria Escura','Usada no Canhão de Buraco Negro','3 Cristais',totCrys()>=3],
    [4,'+40 Munição de Plasma','Pacote tático de combate','6 Sucata',totScrap()>=6],
    [5,'Kit 3 Tônicos (Soro+Adren+Nano)','1 de cada tônico lunar','8 Sucata',totScrap()>=8]
  ];
  $('sysui').innerHTML=sysHead('NAVE MERCANTE HORIZONTE',`DECOLA EM ${Math.ceil(merchStay)}s · COMÉRCIO ORBITAL EXCLUSIVO`,'cr','#ffd34a',rh)+
  `<div class="sbody"><div class="sgrid">`+
  offers.map(([id,nm,ds,cs,ok])=>`<div class="scard ${ok?'ok':''}">
    <div><div class="sh"><b>${nm}</b><span class="btag ${ok?'ok':'lk'}">${cs}</span></div><small>${ds}</small></div>
    <button style="width:100%;padding:8px;font-size:12px" ${ok?'':'disabled'} onclick="merchTrade(${id})">TROCAR</button>
  </div>`).join('')+`</div></div>`;
}

function toggleR(){if(!rover||!playing||paused)return;if(rid){rid=false;if(!touch){pos.x-=fz*3.2;pos.z+=fx*3.2}}else if(!inMech&&fuel>0&&Math.hypot(pos.x-rover.position.x,pos.z-rover.position.z)<4)rid=true}
function mkHover(){
  if(hover)return;
  const g=new THREE.Group();
  const mHull=new THREE.MeshStandardMaterial({color:0x1b283b,metalness:.78,roughness:.22});
  const mTrim=new THREE.MeshStandardMaterial({color:0xff8822,emissive:0x552200,emissiveIntensity:.3,metalness:.6,roughness:.28});
  const mDark=new THREE.MeshStandardMaterial({color:0x111822,metalness:.6,roughness:.45});
  const mGlass=new THREE.MeshStandardMaterial({color:0x4fd1ff,emissive:0x1888cc,emissiveIntensity:.75,transparent:true,opacity:.68,metalness:.9,roughness:.1});
  const mNeon=new THREE.MeshBasicMaterial({color:0x00ffff});
  const mFlame=new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false});
  const add=(geo,mat,x,y,z,rx,ry,rz)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;o.castShadow=true;g.add(o);return o};

  add(new THREE.BoxGeometry(.76,.32,2.55),mHull,0,.78,0);
  add(new THREE.BoxGeometry(.54,.24,1.35),mTrim,0,.92,.55,-.14);
  add(new THREE.ConeGeometry(.38,1.15,6),mHull,0,.76,1.8,Math.PI/2);
  add(new THREE.BoxGeometry(.48,.06,1.1),mNeon,0,.78,1.45);
  add(new THREE.BoxGeometry(.64,.42,.08),mGlass,0,1.22,.82,-.58);
  add(new THREE.CylinderGeometry(.032,.032,.96,8),mDark,0,1.18,.58,0,0,Math.PI/2);
  for(const sx of[-.48,.48])add(new THREE.CylinderGeometry(.045,.045,.18,8),mNeon,sx,1.18,.58,0,0,Math.PI/2);
  add(new THREE.BoxGeometry(.52,.16,.92),mDark,0,.98,-.32);
  add(new THREE.BoxGeometry(.46,.32,.14),mTrim,0,1.12,-.78,-.28);
  for(const sx of[-.66,.66]){
    add(new THREE.BoxGeometry(.58,.1,1.45),mHull,sx,.72,-.15,0,0,sx>0?-.18:.18);
    add(new THREE.BoxGeometry(.62,.04,1.2),mNeon,sx,.76,-.15,0,0,sx>0?-.18:.18);
  }
  const flames=[];
  for(const sx of[-.3,.3]){
    add(new THREE.CylinderGeometry(.16,.2,.68,10),mDark,sx,.82,-1.35,Math.PI/2);
    const fl=new THREE.Mesh(new THREE.ConeGeometry(.16,.95,8),mFlame);
    fl.rotation.x=-Math.PI/2;fl.position.set(sx,.82,-2.05);g.add(fl);flames.push(fl);
  }
  const rings=[];
  for(const sz of[-.82,.92]){
    const rg=new THREE.Mesh(new THREE.TorusGeometry(.42,.05,6,20),mNeon);
    rg.rotation.x=Math.PI/2;rg.position.set(0,.46,sz);g.add(rg);rings.push(rg);
  }
  // Detalhes industriais da Hoverbike: faróis duplos, aletas estabilizadoras, entradas de ar e console de guidão
  for(const sx of[-.22,.22]){
    add(new THREE.BoxGeometry(.12,.08,.12),new THREE.MeshBasicMaterial({color:0xfff1cc}),sx,.84,2.12);
    add(new THREE.BoxGeometry(.12,.38,.55),mTrim,sx*3.2,.88,-.98,0,0,sx>0?-.32:.32);
    add(new THREE.BoxGeometry(.16,.18,.68),mDark,sx*2.3,.78,.42);
  }
  add(new THREE.BoxGeometry(.34,.14,.14),mDark,0,1.22,.64,-.3);
  add(new THREE.BoxGeometry(.26,.08,.04),new THREE.MeshBasicMaterial({color:0x4cd97b}),0,1.24,.58,-.3);
  const hL=new THREE.PointLight(0x00ffff,1.8,18);hL.position.set(0,.65,0);g.add(hL);
  g.userData={flames,rings,hullMats:[mHull],trimMats:[mTrim],neonMats:[mNeon,mGlass],hL};
  g.position.set(pos.x+fx*3.5,H(pos.x+fx*3.5,pos.z+fz*3.5)+.35,pos.z+fz*3.5);
  S.add(g);hover=g;applyVehTheme();
}
function toggleHover(){
  if(!hover||!playing||paused||scoutOn)return;
  if(inHover){inHover=false;pos.x+=fx*2.6;pos.z+=fz*2.6;jh=0;snd(380,.14,'sine',.09,220);showLog('Você desceu da <b>Moto Hover Lunar</b>.')}
  else if(Math.hypot(pos.x-hover.position.x,pos.z-hover.position.z)<4.2){
    rid=false;inMech=false;inHover=true;pos.x=hover.position.x;pos.z=hover.position.z;
    snd(520,.2,'sine',.11,1120);showLog('<b>MOTO HOVER LUNAR ATIVA!</b> Flutua sobre lava e crateras · Shift = Turbo · [J]/PULAR = Salto!');
  }
}
// === ROBÔ AJUDANTE (sistema único): 'e' acompanha e coleta; 'g' guarda a base e segue o Esquadrão ===
const nextRole=()=>robots.some(r=>r.role=='e')?'g':'e';
function mkRobot(role){
  if(robots.length>=3)return;
  role=role||nextRole();
  const g=new THREE.Group();
  if(role=='e'){
    const M=(geo,c,y)=>{const o=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:c,emissive:0x4fd1ff,emissiveIntensity:.35,metalness:.5}));o.position.y=y;o.castShadow=true;g.add(o)};
    M(new THREE.CylinderGeometry(.35,.28,.55,10),0xd4742c,.6);M(new THREE.SphereGeometry(.26,12,12),0xdce8f5,1.1);
    g.position.set(pos.x+2,H(pos.x+2,pos.z),pos.z);S.add(g);robots.push({role,g,cd:0});
  }else{
    const M=(geo,c,em,x,y,z)=>{const o=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:c,emissive:em||0,emissiveIntensity:em?.6:0,metalness:.65,roughness:.3}));o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
    M(new THREE.BoxGeometry(.9,.85,.7),0x364456,0,0,1.2,0);
    M(new THREE.BoxGeometry(.6,.32,.3),0x55ff99,0x22cc66,0,1.3,.32);
    M(new THREE.CylinderGeometry(.12,.14,.8,6),0x222c38,0,-.32,.4,0);
    M(new THREE.CylinderGeometry(.12,.14,.8,6),0x222c38,0,.32,.4,0);
    for(const sx of[-.65,.65]){const br=M(new THREE.CylinderGeometry(.07,.08,.85,6),0x1b2430,0x4fd1ff,sx,1.2,.45);br.rotation.x=Math.PI/2}
    const n=robots.filter(r=>r.role=='g').length,mx=B.x+(n?-5:5),mz=B.z-4;
    g.position.set(mx,H(mx,mz),mz);S.add(g);robots.push({role,g,x:mx,z:mz,cd:0,ang:n*3.14});
  }
}

// Receitas da Bancada
const mkE=(n,t,L,d,ic,bp)=>({n,c:COST[t][0],cr:COST[t][1],reqBase:L>1?L:0,cat:3,ic:ic||'base',bp:bp||'base',desc:d,f:()=>bm(t)});
const REC=[
  // === ABA 0: SUPRIMENTOS ===
  {n:'Recarga de O₂ (+50)',c:4,cat:0,ic:'o2',bp:'o2',desc:'Repõe 50 unidades de oxigênio imediatamente nos tanques do traje.',stat:()=>`O₂ atual: ${Math.round(o2)}/${maxO2}`,f:()=>o2=Math.min(maxO2,o2+50)},
  {n:'Tanque de O₂ Grande (Cheio)',c:8,cat:0,ic:'o2',bp:'o2',desc:'Pressurização total: enche 100% do seu reservatório de oxigênio.',stat:()=>`O₂ atual: ${Math.round(o2)}/${maxO2}`,f:()=>o2=maxO2},
  {n:'Munição (+15)',c:3,cat:0,ic:'wpn',bp:'ammo',desc:'Cartuchos de plasma compatíveis com Blaster, Escopeta e Rifle.',stat:()=>`Munição atual: ${ammo}`,f:()=>ammo+=15},
  {n:'Kit Médico (+50 Vida)',c:3,cat:0,ic:'med',bp:'med',desc:'Sela ferimentos do traje e restaura 50 pontos de integridade vital.',stat:()=>`Vida atual: ${Math.round(hp)}/100`,f:()=>hp=Math.min(100,hp+50)},
  {n:'Estabilizador Neural (-35% RES)',c:4,cat:0,ic:'pulse',bp:'med',desc:'Acalma a mente da Eng. Vega e reduz a Ressonância da lua em 35%.',stat:()=>`Ressonância atual: ${Math.round(res)}%`,f:()=>{res=Math.max(0,res-35)}},
  {n:'Granadas Explosivas x3',c:4,cat:0,ic:'gren',bp:'gren',desc:'Explosivo de impacto em área. Excelente contra grupos de Sombras e Ninhos.',stat:()=>`Granadas: ${gren}`,f:()=>gren+=3},
  {n:'Granadas de Gelo x3',c:5,cat:0,ic:'ice',bp:'gren',desc:'Congela Sombras em um raio de 7m, reduzindo drasticamente a velocidade.',stat:()=>`Granadas de gelo: ${ice}`,f:()=>ice+=3},
  {n:'Minas de Proximidade x3',c:5,cat:0,ic:'mine',bp:'gren',desc:'Plante ao redor da base com [C]. Explodem quando Sombras se aproximam.',stat:()=>`Minas: ${mineCnt}`,f:()=>mineCnt+=3},
  {n:'Sinalizador Luminoso x2',c:4,cat:0,ic:'gps',bp:'base',desc:'Marca pontos importantes com feixe azul no céu e ícone no Mapa Tático.',stat:()=>`Sinalizadores: ${bcnCnt}`,f:()=>bcnCnt+=2},
  {n:'Combustível do Rover (+120)',c:4,reqRov:1,cat:0,ic:'rov',bp:'ammo',desc:'Recarrega rapidamente +120 de combustível nos tanques do Rover.',stat:()=>rover?`Combustível: ${Math.round(fuel)}/${maxFuel}`:'Construa o Rover primeiro',f:()=>fuel=Math.min(maxFuel,fuel+120)},
  {n:'Núcleo de Munição Infinita (60s)',c:0,met:1,cat:0,ic:'met',bp:'ammo',desc:'Fragmento de Meteorito: 60 segundos de munição infinita em todas as armas!',stat:()=>infAmmoT>0?`Ativo: ${Math.ceil(infAmmoT)}s`:`Meteoritos: ${meteorOre}`,f:()=>{infAmmoT=60;showLog('<b>Munição Infinita ativada por 60s!</b>')}},
  {n:'Soro Térmico (45s Imune ao Frio)',c:2,bio:2,cat:0,ic:'flask',bp:'tonic',desc:'Tônico da Estufa: trava temperatura em 100% e dá imunidade total ao frio por 45s. Tecla [7].',stat:()=>`No inventário: ${tonT}`,f:()=>tonT++},
  {n:'Adrenalina Neural (20s Turbo/EN ∞)',c:2,bio:2,cat:0,ic:'pwr',bp:'tonic',desc:'Tônico da Estufa: +35% velocidade e energia infinita (correr, escudo, jetpack, turbo) por 20s. Tecla [8].',stat:()=>`No inventário: ${tonA}`,f:()=>tonA++},
  {n:'Nano-Reparo (25s Cura + Base)',c:3,bio:2,cat:0,ic:'leaf',bp:'tonic',desc:'Tônico da Estufa: regenera +6 vida/s e conserta estruturas da base próximas por 25s. Tecla [9].',stat:()=>`No inventário: ${tonR}`,f:()=>tonR++},

  // === ABA 1: ARMAS ===
  {n:'Blaster Mk2 (Dano x2)',c:8,cat:1,ic:'wpn',bp:'wpn',desc:'Aprimora o capacitor do Blaster, da Escopeta e do Rifle, dobrando o dano base.',own:()=>dmg>1,f:()=>dmg=2},
  {n:'Blaster Mk4 Lendário (Dano x4)',c:0,st:6,met:2,cat:1,ic:'met',bp:'wpn',desc:'Forjado com Fragmentos de Meteorito: poder máximo de fogo em todas as armas!',own:()=>dmg>3,f:()=>dmg=4},
  {n:'Blaster Mk3 (Dano x3)',c:0,st:6,cr:2,cat:1,ic:'wpn',bp:'wpn',desc:'Núcleo de aço lunar e cristais: potência máxima de plasma.',own:()=>dmg>2,f:()=>dmg=3},
  {n:'Escopeta de Plasma',c:10,cat:1,ic:'wpn',bp:'wpn',desc:'Dispara 6 feixes incandescentes em cone. Devastadora a curta distância.',own:()=>have[1],f:()=>{have[1]=1;wpn=1}},
  {n:'Rifle de Precisão',c:14,cr:1,cat:1,ic:'wpn',bp:'wpn',desc:'Tiro perfurante de altíssimo dano com feixe traçador instantâneo.',own:()=>have[2],f:()=>{have[2]=1;wpn=2}},
  {n:'Lança-Chamas',c:12,cr:1,cat:1,ic:'flame',bp:'wpn',desc:'Usa energia do traje em vez de munição para queimar hordas de perto.',own:()=>have[3],f:()=>{have[3]=1;wpn=3}},
  {n:'Canhão Tesla',c:16,cr:2,cat:1,ic:'pwr',bp:'wpn',desc:'Dispara arcos elétricos que saltam entre até 3 Sombras e causam lentidão.',own:()=>have[4],f:()=>{have[4]=1;wpn=4}},
  {n:'Canhão de Buraco Negro (7ª Arma)',c:14,dk:2,cat:1,ic:'dark',bp:'wpn',desc:'Dispara uma singularidade que suga todas as Sombras para o centro e explode tudo!',own:()=>have[6],f:()=>{have[6]=1;wpn=6}},
  {n:'Sabre de Plasma (6ª Arma)',c:12,cr:2,cat:1,ic:'saber',bp:'saber',desc:'Lâmina corpo a corpo sem munição. Corta grupos de Sombras e rebate tiros inimigos!',own:()=>have[5],f:()=>{have[5]=1;wpn=5}},
  {n:'Martelo Gravitacional (8ª Arma)',c:14,cr:2,st:4,cat:1,ic:'mech',bp:'tool',desc:'Arma pesada que escala com sua Força da Academia! Quanto mais forte você for, mais longe arremessa as Sombras!',own:()=>have[7],f:()=>{have[7]=1;wpn=7}},
  {n:'Vara Magnética / Plasma (Pescaria)',c:8,cr:1,cat:4,ic:'gps',bp:'tool',desc:'Permite pescar criaturas bioluminescentes no Rio do Subsolo Vivo e peixes de magma na Fissura Vulcânica! Use [P] ou botão PESCAR.',own:()=>hasRod,f:()=>{hasRod=1;showLog('<b>Vara Magnética/Plasma fabricada!</b> Vá até o Rio do Subsolo Vivo ou aos rios de lava da Fissura Vulcânica e aperte <b>PESCAR</b>!')}},
  {n:'Upgrade: Martelo de Obsidiana',c:0,ob:4,sg:2,cat:1,ic:'dark',bp:'tool',desc:'Craft exclusivo do Cânion! Espinhos de Obsidiana no Martelo: +60% dano e onda sísmica gigante!',own:()=>obsHammer||!have[7],f:()=>{obsHammer=1;applyObsHammer();showLog('<b>MARTELO DE OBSIDIANA FORJADO!</b> +60% dano e choque sísmico expandido!')}},
  {n:'Bomba de Esporos x3 (Floresta)',c:2,sp:3,cat:0,ic:'leaf',bp:'gren',desc:'Craft exclusivo da Floresta! Confunde Sombras por 10s fazendo-as brigarem entre si! Use no menu TÁTICO ou [X].',stat:()=>`Bombas de Esporos: ${sporeBomb}`,f:()=>sporeBomb+=3},
  {n:'Escudo Espelhado (Cânion)',c:0,ob:3,sg:3,cat:2,ic:'shld',bp:'suit',desc:'Craft exclusivo do Cânion! Seu Escudo [Q] agora reflete tiros inimigos direto de volta para quem atirou!',own:()=>mirrorShield,f:()=>{mirrorShield=1;showLog('<b>ESCUDO ESPELHADO INSTALADO!</b> Ative o Escudo [Q] para devolver tiros inimigos!')}},
  {n:'Elixir Abissal (Subsolo)',c:0,pr:2,sp:1,cat:0,ic:'o2',bp:'tonic',desc:'Craft exclusivo do Subsolo Vivo! Enche 100% Vida, O₂, Energia e Suprema (ULT)!',f:()=>{hp=100;o2=maxO2;en=100;ult=100;showLog('<b>ELIXIR ABISSAL CONSUMIDO!</b> Vida, O₂, Energia e Suprema em 100%!')}},
  {n:'Lanterna Melhorada',c:6,cr:1,cat:1,ic:'sun',bp:'wpn',desc:'Aumenta alcance e brilho do capacete. Vital à noite e contra Sombras Furtivas.',own:()=>torch.distance>55,f:()=>{torch.distance=78;torch.intensity=1.85}},

  // === ABA 2: TRAJE & HABILIDADES ===
  {n:'Traje: +25 O₂ Máximo',c:0,cr:2,cat:2,ic:'o2',bp:'suit',desc:'Expande permanentemente a capacidade dos tanques de oxigênio do traje.',stat:()=>`O₂ máximo: ${maxO2}`,f:()=>maxO2+=25},
  {n:'Traje: +15% Velocidade',c:0,cr:2,cat:2,ic:'jet',bp:'suit',desc:'Servomotores reforçados nas pernas para correr e explorar mais rápido.',stat:()=>`Velocidade: ${Math.round(spdM*100)}%`,f:()=>spdM+=.15},
  {n:'Botas de Vidro Lunar (2+ Scans)',c:10,cr:2,cat:2,ic:'jet',bp:'suit',desc:'Receita exclusiva do Scanner Científico! +25% velocidade permanente e saltos mais altos.',own:()=>scanUnl.boots||scanCount()<2,stat:()=>`Descobertas escaneadas: ${scanCount()}/2`,f:()=>{scanUnl.boots=1;spdM+=.25}},
  {n:'Reator Bioluminescente (4+ Scans)',c:12,bio:4,cat:2,ic:'leaf',bp:'suit',desc:'Receita exclusiva do Scanner Científico! Regenera Energia e O₂ automaticamente mesmo longe da base.',own:()=>scanUnl.bioRec||scanCount()<4,stat:()=>`Descobertas escaneadas: ${scanCount()}/4`,f:()=>{scanUnl.bioRec=1}},
  {n:'Núcleo de Obsidiana (6+ Scans)',c:14,cr:3,st:4,cat:1,ic:'dark',bp:'wpn',desc:'Receita exclusiva do Scanner Científico! Aumenta em +40% o dano de todas as armas!',own:()=>scanUnl.obsCore||scanCount()<6,stat:()=>`Descobertas escaneadas: ${scanCount()}/6`,f:()=>{scanUnl.obsCore=1;dmg=+(dmg*1.4).toFixed(2)}},
  {n:'Traje Térmico',c:8,cr:1,cat:2,ic:'ice',bp:'suit',desc:'Reduz em 65% a perda de calor. Essencial na Zona Congelada e à noite.',own:()=>thr<1,f:()=>thr=.35},
  {n:'Traje Anti-Radiação',c:6,st:3,cat:2,ic:'warn',bp:'suit',desc:'Blindagem contra radiação das zonas verdes brilhantes pelo mapa.',own:()=>radS,f:()=>radS=1},
  {n:'Armadura Tática (-35% Dano)',c:12,cr:1,cat:2,ic:'shld',bp:'suit',desc:'Placas compostas que absorvem 35% de todo o dano recebido.',own:()=>arm<1,f:()=>arm=.65},
  {n:'Armadura Reforçada (-55% Dano)',c:0,st:8,cat:2,ic:'shld',bp:'suit',desc:'Chapas de aço lunar forjadas para resistir ao Marek e ao Colosso Gélido.',own:()=>arm<.5,f:()=>arm=.45},
  {get n(){return 'Habilidade: Mira '+sk.a+'/3'},c:0,pt:1,cat:2,ic:'star',bp:'suit',desc:'Aumenta o alcance da mira automática e +20% de dano por nível.',own:()=>sk.a>=3,f:()=>sk.a++},
  {get n(){return 'Habilidade: Recarga '+sk.r+'/3'},c:0,pt:1,cat:2,ic:'star',bp:'suit',desc:'Aumenta a cadência de tiro de todas as armas em 20% por nível.',own:()=>sk.r>=3,f:()=>sk.r++},
  {get n(){return 'Habilidade: Escudo '+sk.s+'/3'},c:0,pt:1,cat:2,ic:'star',bp:'suit',desc:'Reduz o consumo de energia e aumenta a absorção do escudo [Q].',own:()=>sk.s>=3,f:()=>sk.s++},

  // === ABA 3: BASE & DEFESAS ===
  {n:'Expandir Base: Nível 2',c:20,cat:3,ic:'base',bp:'base',desc:'Amplia o domo seguro da base e desbloqueia Oficina, Estufa e Torres Avançadas.',own:()=>baseLv>=2,f:()=>{baseLv=2;addDome(2);mpSyncCoopProg('expandiu a Base para Nível 2!')}},
  {n:'Expandir Base: Nível 3',c:40,cr:2,reqBase:2,cat:3,ic:'base',bp:'base',desc:'Domo máximo da estação. Desbloqueia Laboratório e Portal de Retorno.',own:()=>baseLv>=3,f:()=>{baseLv=3;addDome(3);mpSyncCoopProg('expandiu a Base para Nível 3!')}},
  {n:'Reparar Todas Estruturas',c:3,cat:3,ic:'scrap',bp:'tool',desc:'Restaura 100% da vida de todos os muros, cercas e torres da base de uma vez.',stat:()=>`Estruturas ativas: ${built.length}`,f:()=>{built.forEach(b=>b.hp=b.maxHp);if(mp.on&&mp.mode==='coop')mpSend({t:'repAll',who:mpGetName()})}},
  mkE('Painel Solar','solar',1,'Gera +2 energia durante o dia (+3 com pesquisa). Carrega Baterias.','sun','base'),
  mkE('Bateria da Base','bat',1,'Armazena energia solar durante o dia e mantém a base ligada à noite.','bat','base'),
  mkE('Gerador de O₂','gen',1,'Recarrega lentamente o oxigênio do seu traje quando estiver próximo.','o2','base'),
  mkE('Estufa Produtiva (O₂ + Biomassa)','gh',2,'Recarrega O₂ rápido e gera Biomassa Lunar a cada 12s para fabricar Tônicos!','leaf','base'),
  mkE('Plataforma de Recarga (Rover)','rpad',1,'Recarrega automaticamente o tanque do Rover estacionado em cima (requer energia).','rov','rover'),
  mkE('Hangar de Drones de Reparo','hangar',1,'Lança 2 drones de solda que voam e consertam estruturas danificadas automaticamente!','drone','bot'),
  mkE('Holofote','lamp',1,'Ilumina a área ao redor e revela Sombras Furtivas à noite.','sun','base'),
  mkE('Alarme Perimetral','alarm',1,'Dispara alerta sonoro quando Sombras se aproximam da base.','warn','base'),
  mkE('Torre Automática','tower',1,'Torre blindada de cano duplo que dispara plasma automaticamente.','tur','tower'),
  mkE('Torre Laser','laser',2,'Alcance longo e alta cadência com feixes laser de alto dano.','tur','tower'),
  mkE('Torre de Gelo','icet',2,'Dispara estilhaços criogênicos que desaceleram invasores.','ice','tower'),
  mkE('Muro Blindado','wall',1,'Barreira física resistente para bloquear e atrasar ondas de Sombras.','shld','base'),
  mkE('Cerca Elétrica','fence',1,'Bloqueia Sombras e causa dano elétrico contínuo ao contato.','pwr','base'),
  mkE('Portão','gate',1,'Permite sua passagem rápida enquanto segura as Sombras fora da base.','base','base'),
  mkE('Baú de Armazenamento','chest',1,'Guarde sucata e cristais extras com segurança na base.','part','base'),
  mkE('Oficina','work',2,'Permite refinar cristais e converter sucata em cristais.','scrap','base'),
  mkE('Rádio Musical & Comunicações','radio',1,'Toca as 6 trilhas sonoras originais de Kerberos (com equalizador) e capta dicas táticas.','radio','base'),
  mkE('Laboratório','lab',3,'Desbloqueia pesquisas avançadas de painéis, balística e isolamento.','cry','base'),
  mkE('Canhão Orbital de Íons','orbital',3,'Dispara um raio orbital gigante do céu no seu GPS ou Câmera do Drone [0]!','gps','tower'),
  mkE('Portal de Retorno','portal',3,'Permite teleportar de qualquer lugar de volta para a base [K].','gps','base'),
  mkE('Refeitório Helios-9 (Módulo Grande)','canteen',1,'Cozinha espacial com mesa comunitária: prepare 7 pratos diferentes, mate a Fome e receba missões da tripulação!','flask','canteen'),
  mkE('Aquário Gigante (Módulo Panorâmico)','aquarium',2,'Tanque panorâmico iluminado (7.8m x 5.2m) para exibir suas criaturas pescadas no Subsolo e na Fissura Vulcânica!','o2','base'),
  mkE('Academia Gravitacional (Módulo Gigante)','gym',1,'10m × 7.5m com 7 aparelhos, cargas de 20kg a 250kg, níveis 1–10 com evolução visual 3D e Câmara de Crioterapia!','mech','gym'),
  mkE('Garagem / Oficina de Veículos (Módulo Grande)','garage',1,'Estacione o Rover e o Mech para recarregar/consertar e instalar Canhão de Gelo, Blindagem Reativa e Sobrecarga!','rov','rover'),
  mkE('Extrator Automático','extr',1,'Perfura o solo lunar e gera sucata e cristais automaticamente.','steel','base'),
  mkE('Cápsula de Sono','bed',1,'Restaura vida, energia e reduz Ressonância ao usar [E].','med','base'),
  {n:'Converter: 8 Sucata → 1 Cristal',c:8,reqWork:1,cat:3,ic:'cry',bp:'tool',desc:'Sintetiza 1 Cristal energético a partir de sucata na Oficina.',stat:()=>`Cristais: ${crys}`,f:()=>crys++},
  {n:'Mover Estrutura Próxima',c:0,cat:3,ic:'map',bp:'tool',desc:'Reposiciona a estrutura mais próxima da sua posição atual.',f:()=>moveN()},
  {n:'Vender Estrutura Próxima',c:0,cat:3,ic:'scrap',bp:'tool',desc:'Desmonta a estrutura mais próxima e devolve parte dos materiais.',f:()=>sellN()},

  // === ABA 4: ROVER & ROBÔ ===
  {n:'Exoesqueleto Mech TITÃ-9',c:20,cr:7,st:8,reqBase:3,cat:4,ic:'mech',bp:'suit',desc:'Robô bípede blindado com canhões gêmeos e Pisão Sísmico [B]!',own:()=>mech,f:()=>mkMech()},
  {n:'Rover Lunar',c:15,cr:2,cat:4,ic:'rov',bp:'rover',desc:'Veículo rápido, aquecido contra o frio, carrega tripulação e reboca o Reator.',own:()=>rover,f:()=>mkRover()},
  {n:'Moto Hover Lunar (Hoverbike)',c:12,cr:2,st:2,cat:4,ic:'jet',bp:'rover',desc:'Flutua sobre lava e crateras, muito mais rápida que o Rover e dá saltos altos com [J]/PULAR!',own:()=>hover,f:()=>mkHover()},
  {n:'Rover: Para-Choque Blindado',c:10,reqRov:1,cat:4,ic:'shld',bp:'rover',desc:'Instala espinhos frontais: atropele e arremesse Sombras em alta velocidade!',own:()=>rvUp.bump,f:()=>{rvUp.bump=1;updRoverVis()}},
  {n:'Rover: Torreta de Teto',c:14,cr:1,reqRov:1,cat:4,ic:'tur',bp:'rover',desc:'Torreta automática montada no teto do Rover que atira enquanto você dirige.',own:()=>rvUp.tur,f:()=>{rvUp.tur=1;updRoverVis()}},
  {n:'Rover: Faróis Duplos + Turbo',c:10,cr:1,reqRov:1,cat:4,ic:'jet',bp:'rover',desc:'Segure Shift/CORRER dirigindo para ativar Nitro com rastro de plasma!',own:()=>rvUp.turb,f:()=>{rvUp.turb=1;updRoverVis()}},
  {n:'Rover: Tanque Expandido Mk2 (250)',c:8,cr:1,reqRov:1,cat:4,ic:'rov',bp:'rover',desc:'Instala tanques laterais pressurizados: aumenta capacidade de 150 para 250 e enche o tanque!',own:()=>rvUp.tank>=1,f:()=>{rvUp.tank=1;maxFuel=250;fuel=maxFuel;updRoverVis()}},
  {n:'Rover: Super Tanque Mk3 (400)',c:14,cr:2,st:4,reqRov:1,reqTank:1,cat:4,ic:'bat',bp:'rover',desc:'Células criogênicas de alta autonomia: capacidade 400 e -30% no consumo de combustível!',own:()=>rvUp.tank>=2,f:()=>{rvUp.tank=2;maxFuel=400;fuel=maxFuel;updRoverVis()}},
  {n:'Rover: Coletor Magnético',c:10,cr:1,reqRov:1,cat:4,ic:'scrap',bp:'rover',desc:'Puxa sucata, munição e cristais do chão automaticamente enquanto o Rover passa por perto!',own:()=>rvMag,f:()=>rvMag=1},
  {n:'Drone Batedor (Voo Livre)',c:8,cat:4,ic:'drone',bp:'bot',desc:'Pilote um drone aéreo com [N] ou botão DRONE para explorar sem gastar O₂ e marcar GPS pelo ar!',own:()=>hasScout,f:()=>{hasScout=1;mkScoutDrone()}},
  {n:'Robô Ajudante (máx. 3)',get c(){return nextRole()=='e'?20:16},cr:2,get st(){return nextRole()=='e'?0:4},get reqBase(){return nextRole()=='e'?0:3},cat:4,ic:'drone',bp:'bot',desc:'O 1º robô acompanha você, coleta sucata/cristais e atira. O 2º e o 3º (Base Nv 3) guardam a base ou seguem o Esquadrão atirando.',own:()=>robots.length>=3,stat:()=>`Ativos: ${robots.length}/3`,f:()=>mkRobot()}
];

const TB=[
  {n:'Suprimentos',ic:'o2'},
  {n:'Armas',ic:'wpn'},
  {n:'Traje',ic:'shld'},
  {n:'Base',ic:'base'},
  {n:'Veículos',ic:'rov'},
  {n:'Chips',ic:'pwr'}
];
let benchOpen=false,benchOnlyOk=false,selRec=0,bpFlash=0,bToastT=0;

function recStatus(r){
  const dn=!!(r.own&&r.own());
  const miss=[];
  if(r.reqBase&&baseLv<r.reqBase)miss.push('Base Nível '+r.reqBase);
  if(r.reqWork&&!built.some(b=>b.t=='work'))miss.push('Construa uma Oficina');
  if(r.reqRov&&!rover)miss.push('Construa o Rover');
  if(r.reqTank&&(rvUp.tank||0)<r.reqTank)miss.push('Instale o Tanque Mk2 primeiro');
  const ok=!dn&&!miss.length&&totScrap()>=(r.c||0)&&totCrys()>=(r.cr||0)&&steel>=(r.st||0)&&bio>=(r.bio||0)&&meteorOre>=(r.met||0)&&darkMatter>=(r.dk||0)&&spore>=(r.sp||0)&&obsidian>=(r.ob||0)&&solarGlass>=(r.sg||0)&&pearl>=(r.pr||0)&&skp>=(r.pt||0);
  return {dn,ok,miss};
}

function benchToast(msg){
  const el=$('btoast');el.innerHTML=msg;el.style.display='block';
  clearTimeout(bToastT);bToastT=setTimeout(()=>el.style.display='none',2600);
}
function toggleBenchFilter(){benchOnlyOk=!benchOnlyOk;renderMenu()}
function selectRec(i){selRec=i;renderMenu();snd(520,.04,'sine',.035,660)}

// === TUTORIAL: libera os sistemas aos poucos (só em expedição nova) ===
const TUT=[
  {goal:'Pegue 3 itens ou abata 3 Sombras',ok:()=>got.size>=3||kills>=3,gain:'abas <b>Armas</b> e <b>Traje</b> na bancada'+(touch?' e botão <b>TÁTICO</b>':'')},
  {goal:'Abata 8 Sombras ou resgate 1 tripulante',ok:()=>kills>=8||crewSavedCount()>=1||shipDoneCount()>=1,gain:'aba <b>Base</b> (construções)'},
  {goal:'Construa 1 estrutura ou conclua 1 sistema da nave',ok:()=>built.length>=1||shipDoneCount()>=1||kills>=20,gain:'abas <b>Veículos</b> e <b>Chips</b>. Tutorial concluído!'}
];
const TAB_STEP=[0,0,0,0,0,0];
const tabOpen=()=>true;
function tutDone(){tut=3;SV.tutDone=1;saveShop();if(typeof clearTutGlows==='function')clearTutGlows();if($('tutpop'))$('tutpop').style.display='none'}
function tutTick(){
  // Tutorial agora é 100% guiado pelos 5 passos práticos (updQuickTut) com Bancada toda liberada!
  if(SV&&SV.tutDone&&tut<3)tut=3;
}
function tutSkip(){if(typeof skipQuickTut==='function')skipQuickTut();else tutDone();if(sysOpen)renderPauseUI()}
function tutLocked(){benchToast(`Bloqueado. Agora: <b>${TUT[tut].goal}</b> (ou Pausa &gt; Pular Tutorial)`)}
function hudBar(id,on){const el=$(id);if(!el)return;const b=el.parentNode;if(b&&b.previousElementSibling)b.style.display=b.previousElementSibling.style.display=on?'':'none'}
function hudButtons(inCombat){
  const sw=(id,on,d)=>$(id).style.display=on?(d===undefined?'flex':d):'none';
  sw('shb',shH||inCombat||meteorT>0);
  const _tutMine=!(SV&&SV.tutDone)&&typeof qTutStep==='number'&&qTutStep===1;
  const _tutFight=!(SV&&SV.tutDone)&&typeof qTutStep==='number'&&qTutStep===3;
  if(_tutFight)sw('shb',true);
  sw('mnb',mineH||_tutMine||veins.some(v=>v.gr>=1&&Math.hypot(v.g.position.x-pos.x,v.g.position.z-pos.z)<7));
  sw('fishb',hasRod&&(!!fishState||!!getFishSpot()));
  sw('tacb',true);
  // itens da gaveta tática ('' devolve o estilo padrão)
  sw('psyb',res>=35,'');sw('grb',gren+ice>0,'');sw('spbb',sporeBomb>0,'');sw('mneb',mineCnt>0,'');sw('bcnb',bcnCnt>0,'');
  sw('callrov',!!rover,'');sw('orbb',built.some(b=>b.t=='orbital'),'');sw('rab',built.length>0,'');
}

function renderMenu(){
  if(!tabOpen(tab)){tab=0;selRec=REC.findIndex(r=>r.cat===0)}
  $('bmeta').textContent=`BASE NV ${baseLv}/3 · ENERGIA ${pw[1]}/${pw[0]} · ${built.length} ESTRUTURAS`;
  $('bres').innerHTML=
    `<span class="rchip" title="Sucata (Mochila + Baú)">${IC.scrap}${totScrap()}<small>SUC</small></span>`+
    `<span class="rchip" title="Cristais (Mochila + Baú)">${IC.cry}${totCrys()}<small>CRI</small></span>`+
    `<span class="rchip" title="Aço Lunar">${IC.steel}${steel}<small>AÇO</small></span>`+
    `<span class="rchip" title="Biomassa Lunar (Estufa/Plantas)">${IC.leaf}${bio}<small>BIO</small></span>`+
    `<span class="rchip" title="Fragmentos de Meteorito">${IC.met}${meteorOre}<small>MET</small></span>`+
    `<span class="rchip" title="Matéria Escura">${IC.dark}${darkMatter}<small>MAT</small></span>`+
    `<span class="rchip" title="Esporo Luminoso (Floresta)">${IC.leaf}${spore}<small>ESP</small></span>`+
    `<span class="rchip" title="Obsidiana (Cânion)">${IC.dark}${obsidian}<small>OBS</small></span>`+
    `<span class="rchip" title="Vidro Solar (Cânion)">${IC.ice}${solarGlass}<small>VID</small></span>`+
    `<span class="rchip" title="Pérola Abissal (Subsolo)">${IC.o2}${pearl}<small>PÉR</small></span>`+
    `<span class="rchip" title="Pontos de Habilidade">${IC.star}${skp}<small>PTS</small></span>`;

  $('btabs').innerHTML=TB.map((t,i)=>{
    if(!tabOpen(i))return `<button class="btab" style="opacity:.45" onclick="tutLocked()">${t.n} 🔒</button>`;
    const cnt=REC.filter(r=>r.cat===i&&recStatus(r).ok).length;
    return `<button class="btab ${i===tab?'on':''}" onclick="tab=${i};selRec=REC.findIndex(r=>r.cat===${i});renderMenu()">${IC[t.ic]} ${t.n}${cnt?`<span class="bdg">${cnt}</span>`:''}</button>`;
  }).join('')+(!SV.tutDone?`<button class="btab" style="background:#ffd34a;color:#140c00;border-color:#fff0a8;font-weight:900" onclick="skipQuickTut()">PULAR TUTORIAL</button>`:'');
  $('bflt').classList.toggle('on',benchOnlyOk);

  if(tab===5){
    $('bflt').style.display='none';
    const wBtns=WP.map((nm,wi)=>have[wi]?`<button class="cwbtn ${wi===chipSelWpn?'on':''}" onclick="chipSelWpn=${wi};renderMenu()">${nm}${wpnChip[wi]?`<span class="ctag">${chipLabel(wpnChip[wi])}</span>`:''}</button>`:'').join('');
    $('blist').innerHTML=`<div class="cwpns">${wBtns}</div>`+CHIPS_DEF.map(ch=>{
      const own=!!chipsOwned[ch.id],eq=wpnChip[chipSelWpn]===ch.id;
      const canForge=!own&&totScrap()>=ch.c&&totCrys()>=ch.cr&&steel>=ch.st&&bio>=ch.bio;
      const costHtml=(ch.c?`<span class="cchip ${totScrap()>=ch.c?'':'miss'}">${IC.scrap}${ch.c}</span>`:'')+(ch.cr?`<span class="cchip ${totCrys()>=ch.cr?'':'miss'}">${IC.cry}${ch.cr}</span>`:'')+(ch.st?`<span class="cchip ${steel>=ch.st?'':'miss'}">${IC.steel}${ch.st}</span>`:'')+(ch.bio?`<span class="cchip ${bio>=ch.bio?'':'miss'}">${IC.leaf}${ch.bio}</span>`:'');
      return `<div class="bcard ${eq?'sel':own?'ok':canForge?'ok':''}">
        <div class="bc-h"><div class="bc-ic">${IC[ch.ic]}</div><div class="bc-t"><b>${ch.n}</b><small>${ch.d}</small></div></div>
        <div class="bc-f"><div class="ccost">${own?'<span class="cchip info">Desbloqueado</span>':costHtml}</div>
        <button style="padding:6px 10px;font-size:11px;background:${eq?'#ff6b4a':own?'#55ff99':canForge?'#4fd1ff':'#1b283d'};color:${eq||own||canForge?'#001418':'#6c85a3'}" ${own||canForge?'':'disabled'} onclick="${own?`equipChip('${ch.id}')`:`craftChip('${ch.id}')`}">${eq?'Remover':own?'Equipar':'Forjar'}</button></div>
      </div>`;
    }).join('');
    const curCh=CHIPS_DEF.find(x=>x.id===wpnChip[chipSelWpn]);
    $('bdet').innerHTML=`<div class="bpbox"><canvas id="bpcv" width="320" height="160"></canvas><span class="bpbadge">FORJA DE CHIPS</span></div>
      <h3 class="bd-name">${WP[chipSelWpn]}</h3>
      <p class="bd-desc">${curCh?`<b>Chip Equipado: ${curCh.n}</b><br>${curCh.d}`:'Nenhum chip equipado nesta arma. Forje um chip ao lado e clique em <b>Equipar</b> — você pode trocar livremente entre suas 7 armas!'}</p>
      <div class="bd-stat">Chips forjados: ${Object.values(chipsOwned).filter(Boolean).length}/4</div>`;
    drawBlueprint();
    return;
  }
  $('bflt').style.display='';
    let list=REC.map((r,i)=>[r,i,recStatus(r)]).filter(([r,,st])=>r.cat===tab&&(!benchOnlyOk||st.ok));
  if(list.length&&!list.some(([,i])=>i===selRec))selRec=list[0][1];

  $('blist').innerHTML=list.length?list.map(([r,i,st])=>{
    const chips=[];
    if(r.c)chips.push(`<span class="cchip ${totScrap()>=r.c?'':'miss'}">${IC.scrap}${r.c}</span>`);
    if(r.cr)chips.push(`<span class="cchip ${totCrys()>=r.cr?'':'miss'}">${IC.cry}${r.cr}</span>`);
    if(r.st)chips.push(`<span class="cchip ${steel>=r.st?'':'miss'}">${IC.steel}${r.st}</span>`);
    if(r.bio)chips.push(`<span class="cchip ${bio>=r.bio?'':'miss'}">${IC.leaf}${r.bio}</span>`);
    if(r.met)chips.push(`<span class="cchip ${meteorOre>=r.met?'':'miss'}">${IC.met}${r.met}</span>`);
    if(r.dk)chips.push(`<span class="cchip ${darkMatter>=r.dk?'':'miss'}">${IC.dark}${r.dk}</span>`);
    if(r.sp)chips.push(`<span class="cchip ${spore>=r.sp?'':'miss'}">${IC.leaf}${r.sp}</span>`);
    if(r.ob)chips.push(`<span class="cchip ${obsidian>=r.ob?'':'miss'}">${IC.dark}${r.ob}</span>`);
    if(r.sg)chips.push(`<span class="cchip ${solarGlass>=r.sg?'':'miss'}">${IC.ice}${r.sg}</span>`);
    if(r.pr)chips.push(`<span class="cchip ${pearl>=r.pr?'':'miss'}">${IC.o2}${r.pr}</span>`);
    if(r.pt)chips.push(`<span class="cchip ${skp>=r.pt?'':'miss'}">${IC.star}${r.pt}</span>`);
    if(!chips.length)chips.push(`<span class="cchip info">Ação</span>`);
    const tag=st.dn?`<span class="btag dn">OK</span>`:st.ok?`<span class="btag ok">Criar</span>`:`<span class="btag lk">${st.miss.length?'Bloq.':'Falta'}</span>`;
    return `<div class="bcard ${st.dn?'dn':st.ok?'ok':''} ${i===selRec?'sel':''}" onclick="selectRec(${i})">
      <div class="bc-h">
        <div class="bc-ic">${IC[r.ic]||IC.part}</div>
        <div class="bc-t"><b>${r.n}</b><small>${r.desc}</small></div>
      </div>
      <div class="bc-f"><div class="ccost">${chips.join('')}</div>${tag}</div>
    </div>`;
  }).join(''):`<div style="grid-column:1/-1;text-align:center;padding:28px 12px;opacity:.7;font-size:13px">Nenhum item fabricável nesta aba no momento. Desative o filtro "Só disponíveis" para ver todos os projetos.</div>`;

  // Painel de Inspeção & Holograma (direita)
  const r=REC[selRec]||REC[0],st=recStatus(r);
  const reqRows=[];
  if(r.reqBase)reqRows.push([baseLv>=r.reqBase,`Base Nível ${r.reqBase}`,`Atual: Nv ${baseLv}`]);
  if(r.reqWork)reqRows.push([built.some(b=>b.t=='work'),'Estrutura: Oficina',built.some(b=>b.t=='work')?'Construída':'Falta construir']);
  if(r.reqRov)reqRows.push([!!rover,'Veículo: Rover',rover?'Construído':'Falta construir']);
  if(r.reqTank)reqRows.push([(rvUp.tank||0)>=r.reqTank,'Rover: Tanque Mk2',(rvUp.tank||0)>=r.reqTank?'Instalado':'Falta instalar']);
  if(r.c)reqRows.push([totScrap()>=r.c,`${IC.scrap} Sucata`,`${totScrap()} / ${r.c}`]);
  if(r.cr)reqRows.push([totCrys()>=r.cr,`${IC.cry} Cristais`,`${totCrys()} / ${r.cr}`]);
  if(r.st)reqRows.push([steel>=r.st,`${IC.steel} Aço Lunar`,`${steel} / ${r.st}`]);
  if(r.bio)reqRows.push([bio>=r.bio,`${IC.leaf} Biomassa Lunar`,`${bio} / ${r.bio}`]);
  if(r.met)reqRows.push([meteorOre>=r.met,`${IC.met} Meteorito`,`${meteorOre} / ${r.met}`]);
  if(r.dk)reqRows.push([darkMatter>=r.dk,`${IC.dark} Matéria Escura`,`${darkMatter} / ${r.dk}`]);
  if(r.sp)reqRows.push([spore>=r.sp,`${IC.leaf} Esporo Luminoso`,`${spore} / ${r.sp}`]);
  if(r.ob)reqRows.push([obsidian>=r.ob,`${IC.dark} Frag. Obsidiana`,`${obsidian} / ${r.ob}`]);
  if(r.sg)reqRows.push([solarGlass>=r.sg,`${IC.ice} Vidro Solar`,`${solarGlass} / ${r.sg}`]);
  if(r.pr)reqRows.push([pearl>=r.pr,`${IC.o2} Pérola Abissal`,`${pearl} / ${r.pr}`]);
  if(r.pt)reqRows.push([skp>=r.pt,`${IC.star} Pontos de Habilidade`,`${skp} / ${r.pt}`]);

  const btnTxt=st.dn?'PROJETO JÁ ADQUIRIDO':st.ok?(r.c||r.cr||r.st||r.pt?'FABRICAR PROJETO':'EXECUTAR AÇÃO'):(st.miss[0]||'RECURSOS INSUFICIENTES');
  $('bdet').innerHTML=`
    <div class="bpbox">
      <canvas id="bpcv" width="320" height="160"></canvas>
      <span class="bpbadge">${st.dn?'INSTALADO':st.ok?'PRONTO P/ FABRICAR':'BLOQUEADO'}</span>
    </div>
    <h3 class="bd-name">${r.n}</h3>
    <p class="bd-desc">${r.desc}</p>
    ${r.stat?`<div class="bd-stat">${r.stat()}</div>`:''}
    <div class="bd-reqs">${reqRows.map(([ok,l,v])=>`<div class="bd-req ${ok?'ok':'miss'}"><span>${l}</span><b>${v}</b></div>`).join('')||'<div class="bd-req ok"><span>Sem custo de materiais</span><b>Livre</b></div>'}</div>
    <button class="bfab" ${st.ok?'':'disabled'} onclick="craft(${selRec})">${st.ok?IC.chk:''} ${btnTxt}</button>`;
  drawBlueprint();
}

function rr(x,px,py,pw,ph,r){x.beginPath();x.moveTo(px+r,py);x.lineTo(px+pw-r,py);x.quadraticCurveTo(px+pw,py,px+pw,py+r);x.lineTo(px+pw,py+ph-r);x.quadraticCurveTo(px+pw,py+ph,px+pw-r,py+ph);x.lineTo(px+r,py+ph);x.quadraticCurveTo(px,py+ph,px,py+ph-r);x.lineTo(px,py+r);x.quadraticCurveTo(px,py,px+r,py);x.closePath()}
function drawBlueprint(){
  const cv=$('bpcv');if(!cv||!benchOpen)return;
  const x=cv.getContext('2d'),w=cv.width,h=cv.height,cx=w/2,cy=h/2+4;
  const r=REC[selRec]||REC[0],st=recStatus(r),bp=r.bp||'base';
  const mainCol=st.dn?'#4fd1ff':st.ok?'#55ff99':'#ff7a5a';
  x.clearRect(0,0,w,h);
  // Grade técnica
  x.strokeStyle='rgba(79,209,255,.1)';x.lineWidth=1;
  for(let i=0;i<=w;i+=20){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}
  for(let j=0;j<=h;j+=20){x.beginPath();x.moveTo(0,j);x.lineTo(w,j);x.stroke()}
  // Anel de telemetria rotativo
  x.save();x.translate(cx,cy);
  x.strokeStyle='rgba(79,209,255,.22)';x.lineWidth=1.2;
  x.beginPath();x.arc(0,0,54,0,6.28);x.stroke();
  x.save();x.rotate(tm*.7);x.setLineDash([12,8]);x.strokeStyle=mainCol;x.globalAlpha=.45;
  x.beginPath();x.arc(0,0,46,0,6.28);x.stroke();x.restore();
  // Desenho esquemático animado do item
  const bob=Math.sin(tm*3)*3,tilt=Math.sin(tm*1.8)*.16;
  x.translate(0,bob);x.scale(1-Math.abs(tilt)*.15,1);
  x.strokeStyle=mainCol;x.fillStyle=st.ok?'rgba(85,255,153,.14)':st.dn?'rgba(79,209,255,.14)':'rgba(255,122,90,.12)';
  x.lineWidth=2;
  if(bp=='saber'){
    x.save();x.rotate(-.55);
    rr(x,-38,-5,24,10,3);x.fill();x.stroke();
    x.beginPath();x.rect(-14,-7,5,14);x.stroke();
    x.fillStyle='rgba(200,248,255,.32)';rr(x,-9,-4,56,8,4);x.fill();x.stroke();
    x.beginPath();x.moveTo(-6,0);x.lineTo(44,0);x.strokeStyle='#ffffff';x.stroke();
    x.restore();
  }else if(bp=='wpn'){
    rr(x,-42,-10,58,18,4);x.fill();x.stroke();
    x.beginPath();x.rect(16,-7,28,7);x.stroke();
    x.beginPath();x.moveTo(-26,8);x.lineTo(-34,26);x.lineTo(-18,26);x.lineTo(-12,8);x.closePath();x.fill();x.stroke();
    x.beginPath();x.moveTo(-10,-10);x.lineTo(8,-18);x.lineTo(22,-10);x.stroke();
  }else if(bp=='rover'){
    rr(x,-42,-8,84,20,5);x.fill();x.stroke();
    x.beginPath();x.moveTo(-22,-8);x.lineTo(-12,-24);x.lineTo(16,-24);x.lineTo(26,-8);x.closePath();x.fill();x.stroke();
    for(const wx of[-28,28]){x.beginPath();x.arc(wx,16,12,0,6.28);x.fill();x.stroke();x.beginPath();x.arc(wx,16,4,0,6.28);x.stroke()}
  }else if(bp=='tower'){
    x.beginPath();x.moveTo(-26,28);x.lineTo(-18,8);x.lineTo(18,8);x.lineTo(26,28);x.closePath();x.fill();x.stroke();
    rr(x,-18,-16,36,24,4);x.fill();x.stroke();
    x.beginPath();x.rect(18,-10,26,5);x.rect(18,-1,26,5);x.stroke();
  }else if(bp=='suit'){
    x.beginPath();x.arc(0,-20,16,0,6.28);x.fill();x.stroke();
    rr(x,-9,-25,18,9,4);x.stroke();
    rr(x,-20,-2,40,32,6);x.fill();x.stroke();
    x.beginPath();x.moveTo(-8,8);x.lineTo(8,8);x.moveTo(0,2);x.lineTo(0,16);x.stroke();
  }else if(bp=='o2'){
    for(const sx of[-11,11]){rr(x,sx-8,-22,16,46,7);x.fill();x.stroke()}
    x.beginPath();x.moveTo(-11,-22);x.lineTo(-11,-28);x.lineTo(11,-28);x.lineTo(11,-22);x.stroke();
  }else if(bp=='gren'){
    x.beginPath();x.arc(0,5,22,0,6.28);x.fill();x.stroke();
    x.beginPath();x.rect(-7,-25,14,9);x.stroke();
    x.beginPath();x.moveTo(-18,5);x.lineTo(18,5);x.moveTo(0,-12);x.lineTo(0,22);x.stroke();
  }else if(bp=='ammo'){
    rr(x,-30,-16,60,36,4);x.fill();x.stroke();
    x.beginPath();x.moveTo(-30,-4);x.lineTo(30,-4);x.stroke();
    for(const sx of[-12,0,12]){x.beginPath();x.rect(sx-3,3,6,11);x.stroke()}
  }else if(bp=='tonic'){
    x.beginPath();x.moveTo(-7,-26);x.lineTo(7,-26);x.lineTo(7,-12);x.lineTo(22,18);x.quadraticCurveTo(24,26,14,26);x.lineTo(-14,26);x.quadraticCurveTo(-24,26,-22,18);x.lineTo(-7,-12);x.closePath();x.fill();x.stroke();
    x.beginPath();x.moveTo(-15,8);x.lineTo(15,8);x.moveTo(-11,-26);x.lineTo(11,-26);x.stroke();
  }else if(bp=='med'){
    rr(x,-28,-20,56,40,6);x.fill();x.stroke();
    x.beginPath();x.rect(-5,-12,10,24);x.rect(-12,-5,24,10);x.stroke();
  }else if(bp=='bot'){
    x.beginPath();x.arc(0,-14,14,0,6.28);x.fill();x.stroke();
    x.beginPath();x.moveTo(-18,2);x.lineTo(18,2);x.lineTo(12,24);x.lineTo(-12,24);x.closePath();x.fill();x.stroke();
    x.beginPath();x.arc(0,-14,5,0,6.28);x.stroke();
  }else if(bp=='tool'){
    x.beginPath();x.moveTo(0,-28);x.lineTo(24,0);x.lineTo(0,28);x.lineTo(-24,0);x.closePath();x.fill();x.stroke();
    x.beginPath();x.moveTo(0,-16);x.lineTo(12,0);x.lineTo(0,16);x.lineTo(-12,0);x.closePath();x.stroke();
  }else if(bp=='canteen'){
    x.beginPath();x.arc(0,6,24,0,Math.PI);x.closePath();x.fill();x.stroke();
    x.beginPath();x.moveTo(-28,6);x.lineTo(28,6);x.moveTo(-14,30);x.lineTo(14,30);x.stroke();
    x.beginPath();x.moveTo(-8,-6);x.quadraticCurveTo(-4,-14,-8,-20);x.moveTo(6,-6);x.quadraticCurveTo(10,-14,6,-20);x.stroke();
  }else if(bp=='gym'){
    x.beginPath();x.moveTo(-34,0);x.lineTo(34,0);x.stroke();
    rr(x,-38,-14,8,28,2);x.fill();x.stroke();
    rr(x,30,-14,8,28,2);x.fill();x.stroke();
    rr(x,-28,-10,6,20,2);x.fill();x.stroke();
    rr(x,22,-10,6,20,2);x.fill();x.stroke();
  }else{
    x.beginPath();x.arc(0,16,34,Math.PI,0);x.closePath();x.fill();x.stroke();
    x.beginPath();x.moveTo(-40,16);x.lineTo(40,16);x.moveTo(0,-18);x.lineTo(0,16);x.stroke();
    x.beginPath();x.arc(0,16,18,Math.PI,0);x.stroke();
  }
  x.restore();
  // Linha de scan holográfica
  const sy=(tm*55)%h;
  x.fillStyle='rgba(85,255,153,.14)';x.fillRect(0,sy,w,3);
  if(bpFlash>0){
    x.fillStyle=`rgba(85,255,153,${bpFlash*.45})`;x.fillRect(0,0,w,h);
    bpFlash=Math.max(0,bpFlash-.06);
  }
}

function craft(i){
  const r=REC[i],st=recStatus(r);
  if(!st.ok)return;
  spendScrap(r.c||0);spendCrys(r.cr||0);steel-=r.st||0;bio-=r.bio||0;meteorOre-=r.met||0;darkMatter-=r.dk||0;spore-=r.sp||0;obsidian-=r.ob||0;solarGlass-=r.sg||0;pearl-=r.pr||0;skp-=r.pt||0;
  r.f();
  window._craftedCount=(window._craftedCount||0)+1;
  bpFlash=1;benchAnim.fx=1.1;
  burst(B.x,B.y+1.65,B.z,0x55ff99,18,6);
  snd(520,.09,'sine',.09,780);setTimeout(()=>snd(880,.14,'sine',.08,1320),75);
  if(benchOpen){benchToast(`Fabricado: ${r.n}`);renderMenu()}
}
new MutationObserver(()=>{$('mx').style.display=$('menu').style.display=='flex'?'block':'none'}).observe($('menu'),{attributes:true,attributeFilter:['style']});

// Interação contextual [E] (Tripulação, Reator, Gêiser, Antenas, Estruturas, Bancada)
function getInteract(){
  if(paused)return {act:'close',txt:'Fechar'};
  if(mp.on&&mp.mode==='coop'&&!mp.downed){
    for(const p of Object.values(mp.peers))if(p.downed&&!p.elim&&Math.hypot(pos.x-p.x,pos.z-p.z)<4.8)return {act:'revive',pid:p.id,pname:p.name,txt:`[E] REANIMAR ${p.name.toUpperCase()}`};
    if(mp.gunnerOf)return {act:'gunnerOff',txt:'[E] SAIR DA TORRETA DO ROVER'};
    for(const p of Object.values(mp.peers))if(p.rid&&!p.elim&&Math.hypot(pos.x-p.x,pos.z-p.z)<4.5)return {act:'gunnerOn',pid:p.id,pname:p.name,txt:`[E] TORRETA DO ROVER (${p.name.toUpperCase()})`};
  }
  for(const c of crew){
    const d=Math.hypot(pos.x-c.x,pos.z-c.z);
    if(c.state==0&&d<4.2)return {act:'crew',c,txt:`[E] RESGATAR ${c.name.toUpperCase()}`};
    if(c.state==2&&d<3.4)return {act:'squadOn',c,txt:`[E] CHAMAR ${c.name.split(' ')[1].toUpperCase()} (ESQUADRÃO)`};
    if(c.state==3&&d<3.4)return {act:'squadOff',c,txt:`[E] ${c.name.split(' ')[1].toUpperCase()}: PATRULHAR BASE`};
  }
  if(!hordeMode&&bossDone&&Math.hypot(pos.x-CR.x,pos.z-CR.z)<22)return {act:'ending',txt:'[E] DECIDIR O FINAL'};
  if(!hordeMode&&reactor.state==0&&Math.hypot(pos.x-reactor.x,pos.z-reactor.z)<4)return {act:'reactor',txt:rid?'[E] ENGATAR REATOR':'[E] CARREGAR REATOR'};
  if(!hordeMode&&geyser.state==0&&Math.hypot(pos.x-geyser.x,pos.z-geyser.z)<4.5)return {act:'geyser',txt:'[E] LIGAR BOMBA DE COMBUSTÍVEL'};
  if(!hordeMode)for(const a of antennas)if(!a.done&&Math.hypot(pos.x-a.x,pos.z-a.z)<4.2)return {act:'ant',a,txt:'[E] ALINHAR ANTENA'};
  if(nearS('portal')&&gps)return {act:'portalGps',txt:'[E] TELEPORTAR P/ GPS'};
  if(nearS('chest'))return {act:'chest',txt:'[E] BAÚ'};
  if(nearS('gh'))return {act:'gh',txt:'[E] ESTUFA DE CULTIVO'};
  if(nearS('aquarium'))return {act:'aquarium',txt:'[E] AQUÁRIO GIGANTE'};
  for(const bc of BIO_CHESTS)if(!bc.open&&Math.hypot(pos.x-bc.x,pos.z-bc.z)<3.2&&Math.abs(pos.y-bc.y)<3.8)return {act:'bioChest',bc,txt:'[E] ABRIR BAÚ SUSPENSO'};
  if(nearS('bed'))return {act:'bed',txt:'[E] DESCANSAR'};
  if(nearS('radio'))return {act:'radio',txt:'[E] RÁDIO / MÚSICA'};
  if(benchSeated)return {act:'standUp',txt:'[E] LEVANTAR DA MESA'};
  if(nearS('canteen'))return {act:'canteen',txt:'[E] REFEITÓRIO HELIOS-9'};
  if(nearS('gym'))return {act:'gym',txt:'[E] ACADEMIA GRAVITACIONAL'};
  if(nearS('garage'))return {act:'garage',txt:'[E] GARAGEM / OFICINA'};
  if(nearS('lab'))return {act:'lab',txt:'[E] LABORATÓRIO'};
  if(!solved&&Math.hypot(pos.x-TM.x,pos.z-TM.z)<4)return {act:'term',txt:'[E] TERMINAL HELIOS-9'};
  if(inShipCabin){
    if(Math.hypot(pos.x-ORBIT_HUB.x,pos.z-(ORBIT_HUB.z-6.2))<3.6)return {act:'shipNav',txt:'[E] PAINEL DE NAVEGAÇÃO (KERBEROS / MARTE)'};
    return null;
  }
  if(curPlanet==='mars'){
    if(Math.hypot(pos.x-MARS_HUB.x,pos.z-(MARS_HUB.z+28))<6.5)return {act:'shipEmbark',txt:'[E] EMBARCAR NA NAVE HELIOS-IX'};
    if(Math.hypot(pos.x-MARS_NPCS[0].x,pos.z-MARS_NPCS[0].z)<3.6)return {act:'marsLyra',txt:'[E] FALAR COM CMDT. LYRA'};
    if(Math.hypot(pos.x-MARS_NPCS[1].x,pos.z-MARS_NPCS[1].z)<3.6)return {act:'marsKael',txt:'[E] LOJA REBELDE (ENG. KAEL)'};
    for(const cl of window.MARS_CELLS)if(!cl.freed&&Math.hypot(pos.x-cl.x,pos.z-cl.z)<4.2)return {act:'marsCell',cl,txt:`[E] LIBERTAR ${cl.name.toUpperCase()}`};
    for(const gn of window.MARS_GENS)if(!gn.down&&Math.hypot(pos.x-gn.x,pos.z-gn.z)<4.8)return {act:'marsGen',gn,txt:`[E] SABOTAR ${gn.name.toUpperCase()}`};
    if(window.MARS_DATA.state===0&&Math.hypot(pos.x-window.MARS_DATA.x,pos.z-window.MARS_DATA.z)<4.5)return {act:'marsData',txt:'[E] HACKEAR TERMINAL PROJETO LÁZARO'};
    for(const ml of window.MARS_LOGS)if(!ml.got&&Math.hypot(pos.x-ml.x,pos.z-ml.z)<3.6)return {act:'marsLog',ml,txt:`[E] OUVIR ÁUDIO (${ml.id+1}/5)`};
    if(!touch&&rover&&fuel>0&&Math.hypot(pos.x-rover.position.x,pos.z-rover.position.z)<3.2)return {act:'vehR',txt:rid?'[E] SAIR DO ROVER':'[E] DIRIGIR ROVER'};
    return null;
  }
  if(curPlanet==='station'){
    if(Math.hypot(pos.x-STATION_HUB.x,pos.z-(STATION_HUB.z+48))<7.5)return {act:'shipEmbark',txt:'[E] EMBARCAR NA NAVE HELIOS-IX'};
    if(stStage<2&&Math.hypot(pos.x-(STATION_HUB.x-52),pos.z-STATION_HUB.z)<5.2)return {act:'stZeroG',txt:'[E] DESATIVAR NÚCLEO GRAVIDADE ZERO'};
    if(stStage===2&&Math.hypot(pos.x-(STATION_HUB.x+52),pos.z-STATION_HUB.z)<5.2)return {act:'stArchives',txt:'[E] HACKEAR ARQUIVOS DE AETHEL'};
    for(const sl of window.ST_LOGS)if(!sl.got&&Math.hypot(pos.x-sl.x,pos.z-sl.z)<3.8)return {act:'stLog',sl,txt:`[E] LER ARQUIVO ORBITAL (${sl.id+1}/4)`};
    return null;
  }
  if(curPlanet==='aethel'){
    if(Math.hypot(pos.x-AETHEL_HUB.x,pos.z-(AETHEL_HUB.z+18))<7.5)return {act:'shipEmbark',txt:'[E] EMBARCAR NA NAVE HELIOS-IX'};
    if(Math.hypot(pos.x-AETHEL_HUB.x,pos.z-(AETHEL_HUB.z-6))<4.2)return {act:'aethelSolon',txt:'[E] FALAR COM ARQUITETO SOLON'};
    for(const gt of window.AETHEL_GATES)if(!gt.on&&Math.hypot(pos.x-gt.x,pos.z-gt.z)<5.5)return {act:'aethelGate',gt,txt:`[E] REATIVAR ${gt.name.toUpperCase()}`};
    for(const al of window.AETHEL_LOGS)if(!al.got&&Math.hypot(pos.x-al.x,pos.z-al.z)<3.8)return {act:'aethelLog',al,txt:`[E] LER ESTELA DE AETHEL (${al.id+1}/4)`};
    return null;
  }
  if(curPlanet==='fenda'){
    if(Math.hypot(pos.x-FENDA_HUB.x,pos.z-(FENDA_HUB.z+14))<7.5)return {act:'shipEmbark',txt:'[E] EMBARCAR NA NAVE HELIOS-IX'};
    for(const cr of window.FENDA_CORES)if(!cr.down&&Math.hypot(pos.x-cr.x,pos.z-cr.z)<5.5)return {act:'fendaCore',cr,txt:`[E] SABOTAR ${cr.name.toUpperCase()}`};
    for(const fl of window.FENDA_LOGS)if(!fl.got&&Math.hypot(pos.x-fl.x,pos.z-fl.z)<3.8)return {act:'fendaLog',fl,txt:`[E] OUVIR TRANSMISSÃO (${fl.id+1}/4)`};
    return null;
  }
  if(curPlanet==='earth'){
    if(Math.hypot(pos.x-EARTH_HUB.x,pos.z-(EARTH_HUB.z+44))<7.5)return {act:'shipEmbark',txt:'[E] EMBARCAR NA NAVE HELIOS-IX'};
    if(Math.hypot(pos.x-EARTH_HUB.x,pos.z-(EARTH_HUB.z+24))<4.4)return {act:'earthElena',txt:'[E] FALAR COM CMDT. ELENA'};
    if(earthStage===3&&Math.hypot(pos.x-EARTH_HUB.x,pos.z-(EARTH_HUB.z-88))<5.5)return {act:'earthElena',txt:'[E] DECIDIR O DESTINO DA TERRA'};
    for(const cn of window.EARTH_CANNONS)if(!cn.on&&Math.hypot(pos.x-cn.x,pos.z-cn.z)<5.5)return {act:'earthCannon',cn,txt:`[E] REATIVAR ${cn.name.toUpperCase()}`};
    for(const elg of window.EARTH_LOGS)if(!elg.got&&Math.hypot(pos.x-elg.x,pos.z-elg.z)<3.8)return {act:'earthLog',elg,txt:`[E] LER REGISTRO DA TERRA (${elg.id+1}/4)`};
    return null;
  }
  if((shipDoneCount()>=3||bossDone)&&Math.hypot(pos.x,pos.z)<5.5)return {act:'shipEmbark',txt:'[E] EMBARCAR NA NAVE (VIAJAR P/ MARTE)'};
    if(inCave){
    for(const cp of CAVE_PORTS)if(Math.hypot(pos.x-cp.ix,pos.z-cp.iz)<3.4)return {act:'caveOut',cp,txt:`[E] SAIR PARA ${cp.name.toUpperCase()}`};
    return null;
  }
  if(DUNG.inDung){
    if(Math.hypot(pos.x-DUNG.x,pos.z-(DUNG.z+10.5))<3.2)return {act:'dungElev',txt:'[E] ELEVADOR DA MASMORRA'};
    if(DUNG.cleared&&!DUNG.chestOpen&&Math.hypot(pos.x-DUNG.x,pos.z-(DUNG.z-10.2))<3.4)return {act:'dungChest',txt:'[E] ABRIR COFRE LENDÁRIO'};
    return null;
  }
  if(TOWER.inTower){
    if(Math.hypot(pos.x-TOWER.vx,pos.z-(TOWER.vz+10.5))<3.2)return {act:'towerElev',txt:'[E] ELEVADOR DA TORRE'};
    if(TOWER.floor===4&&TOWER.cleared&&!TOWER.chestOpen&&Math.hypot(pos.x-TOWER.vx,pos.z-(TOWER.vz-10.2))<3.5)return {act:'towerChest',txt:'[E] ABRIR BAÚ ORBITAL DO TOPO'};
    return null;
  }
  if(curPlanet==='kerberos'&&!inShipCabin&&curBunker<0&&!inCave&&!inPulseDim&&Math.hypot(pos.x-TOWER.hx,pos.z-(TOWER.hz+4.2))<4.2)return {act:'towerEnter',txt:'[E] ENTRAR NA TORRE DE SATÉLITE'};
  if(curBunker>=0){
    const bk=BUNKERS[curBunker];
    if(Math.hypot(pos.x-bk.vx,pos.z-bk.vz)<2.6)return {act:'bunkerOut',bk,txt:'[E] SUBIR PARA A SUPERFÍCIE'};
    if(Math.hypot(pos.x-(bk.vx-7.5),pos.z-(bk.vz+6.6))<3.0)return {act:'dungEnter',txt:'[E] DESCER À MASMORRA (ANDAR 1)'};
    for(const sw of bunkerSwMeshes)if(sw.bkId==bk.id&&!bk.sw[sw.si]&&Math.hypot(pos.x-sw.x,pos.z-sw.z)<2.6)return {act:'bunkerSw',bk,sw,txt:`[E] LIGAR DISJUNTOR #${sw.si+1}`};
    const vt=bunkerVaultMeshes.find(v=>v.bkId==bk.id);
    if(vt&&bk.sw.every(Boolean)&&!bk.vaultOpen&&Math.hypot(pos.x-vt.x,pos.z-vt.z)<3.0)return {act:'bunkerVault',bk,vt,txt:'[E] ABRIR COFRE SUBTERRÂNEO'};
  }else{
    for(const bk of BUNKERS)if(Math.hypot(pos.x-bk.hx,pos.z-bk.hz)<3.2)return {act:'bunkerIn',bk,txt:`[E] DESCER PARA ${bk.name.toUpperCase()}`};
    for(const sd of SHIP_DOORS)if(!sd.open&&Math.hypot(pos.x-sd.x,pos.z-sd.z)<3.6)return {act:'shipDoor',sd,txt:`[E] CORTAR PORTA (${sd.name.toUpperCase()})`};
    for(const cp of CAVE_PORTS)if(Math.hypot(pos.x-cp.ox,pos.z-cp.oz)<3.2)return {act:'caveIn',cp,txt:`[E] ENTRAR NO ${cp.name.toUpperCase()}`};
    for(const ob of OBELISKS)if(!ob.scanned&&Math.hypot(pos.x-ob.x,pos.z-ob.z)<3.5)return {act:'obelisk',ob,txt:`[E] ESCANEAR ${ob.name.toUpperCase()}`};
    if(inPulseDim){
      if(Math.hypot(pos.x-PULSE_RIFT.vx,pos.z-(PULSE_RIFT.vz+18))<3.6)return {act:'pulseOut',txt:'[E] SAIR DA DIMENSÃO DO PULSO'};
    }else{
      if(Math.hypot(pos.x-PULSE_RIFT.x,pos.z-PULSE_RIFT.z)<3.8)return {act:'pulseIn',txt:'[E] ENTRAR NA DIMENSÃO DO PULSO'};
      if(merchState==2&&Math.hypot(pos.x-MERCH.x,pos.z-MERCH.z)<5.5)return {act:'merch',txt:'[E] MERCADO HORIZONTE'};
    }
  }
  if(baseAnim&&Math.hypot(pos.x-baseAnim.corePos.x,pos.z-baseAnim.corePos.z)<3.1)return {act:'core',txt:'[E] NÚCLEO DA BASE'};
  if(!scoutOn){
    if(inHover)return {act:'vehH',txt:'[E] SAIR DA HOVERBIKE'};
    if(hover&&Math.hypot(pos.x-hover.position.x,pos.z-hover.position.z)<4.2)return {act:'vehH',txt:'[E] MONTAR HOVERBIKE'};
  }
  if(!touch&&!scoutOn){
    if(inMech)return {act:'vehM',txt:'[E] SAIR DO MECH'};
    if(rid)return {act:'vehR',txt:'[E] SAIR DO ROVER'};
    if(mech&&Math.hypot(pos.x-mech.position.x,pos.z-mech.position.z)<2.8)return {act:'vehM',txt:'[E] PILOTAR MECH'};
    if(rover&&fuel>0&&Math.hypot(pos.x-rover.position.x,pos.z-rover.position.z)<2.8)return {act:'vehR',txt:'[E] DIRIGIR ROVER'};
  }
  if(typeof getNearPetInteract==='function'){const _pi=getNearPetInteract();if(_pi)return _pi;}
  if(nearB())return {act:'bench',txt:'[E] BANCADA'};
  return null;
}

function openSysUI(renderFn){
  paused=true;sysOpen=true;fireH=false;jx=jy=0;
  renderFn();$('sysui').style.display='flex';snd(460,.1,'sine',.06,720);
}
function toggleCraft(){
  if(!playing||cardOpen||takeoff)return;
  if(paused){closeCraft();return}
  const it=getInteract();if(!it)return;
  if(it.act==='revive'){mpSend({t:'revive',to:it.pid,by:mp.name});snd(780,.3,'sine',.14,1420);mpAddChat(`Você reanimou ${it.pname}!`,'ok')}
  else if(it.act==='gunnerOn'){mp.gunnerOf=it.pid;rid=false;inMech=false;snd(620,.15,'sine',.1,980);showLog(`<b>Você subiu na torreta do Rover de ${it.pname}!</b> Atire à vontade enquanto ele dirige!`)}
  else if(it.act==='gunnerOff'){mp.gunnerOf=null;pos.x+=2.8;jh=0;snd(420,.14,'sine',.09,280);showLog('Você desceu da torreta do Rover.')}
  else if(it.act==='ending')ending();
  else if(it.act==='vehR')toggleR();
  else if(it.act==='vehM')toggleMech();
  else if(it.act==='vehH')toggleHover();
  else if(it.act==='petMenu'){if(typeof openPetCareUI==='function')openPetCareUI();return}
  else if(it.act==='crew'){
    it.c.state=1;it.c.s.visible=false;it.c.h.visible=false;
    snd(680,.25,'sine',.12,1100);
    showLog(`<b>${it.c.name}:</b> Graças a Deus, Vega! Leve-me até o domo da base ${rover?'(posso ir no Rover com você)':''}!`);
  }else if(it.act==='squadOn'){
    it.c.state=3;snd(720,.18,'sine',.1,1180);
    showLog(`<b>${it.c.name}:</b> Com você, Vega! Modo <b>Esquadrão de Combate</b> ativado.`);
  }else if(it.act==='squadOff'){
    it.c.state=2;snd(520,.16,'sine',.09,380);
    showLog(`<b>${it.c.name}:</b> Entendido! Voltando para patrulhar e defender a base.`);
  }else if(it.act==='reactor'){
    reactor.state=1;reactor.ray.visible=false;reactor.s.visible=false;
    snd(320,.25,'sine',.12,520);
    showLog(rid?'<b>Núcleo engatado no Rover!</b> Leve-o até a Nave.':'<b>Núcleo do Reator carregado!</b> Pesado a pé — leve até a Nave (ou use o Rover).');
  }else if(it.act==='geyser'){
    geyser.state=1;geyser.prog=0;geyser.spT=1;
    snd(220,.4,'sawtooth',.14,420);
    showLog('<b>Extração iniciada!</b> Fique perto do Gêiser por 90s e proteja a bomba das Sombras!');
  }else if(it.act==='ant'){
    it.a.done=1;it.a.led.material.color.setHex(0x55ff99);it.a.ray.material.color.setHex(0x55ff99);it.a.s.visible=false;
    snd(780,.35,'sine',.12,1400);
    const dn=antennas.filter(x=>x.done).length;
    showLog(`<b>Antena sincronizada (${dn}/3)!</b>${dn==3?' Todas as antenas alinhadas com a Terra!':''}`);
    updShipStatus();
  }else if(it.act==='portalGps'){
    if(tpCd>0){showLog(`Portal recarregando (${Math.ceil(tpCd)}s).`);return}
    if(en<15){showLog('Precisa de 15 de energia para teleportar.');return}
    en-=15;tpCd=15;rid=false;burst(pos.x,pos.y+1,pos.z,0x4fd1ff,22,7);
    pos.x=gps.x;pos.z=gps.z;jh=0;jv=0;burst(pos.x,H(pos.x,pos.z)+1,pos.z,0x4fd1ff,22,7);
    snd(420,.35,'sine',.14,1200);showLog('<b>Teleporte de ida concluído!</b> Você foi enviado para o marcador GPS.');
  }else if(it.act==='chest')openSysUI(renderChest);
  else if(it.act==='gh')openSysUI(renderGreenhouse);
  else if(it.act==='aquarium')openSysUI(renderAquarium);
  else if(it.act==='bioChest'){
    it.bc.open=true;it.bc.box.visible=false;it.bc.lbl.visible=false;
    spore+=4;seeds.bio++;crys+=2;bonusCr+=60;
    snd(880,.35,'sine',.14,1580);burst(it.bc.x,it.bc.y+1,it.bc.z,0x33ffd6,28,10);
    showLog('<b>BAÚ SUSPENSO DA FLORESTA ABERTO!</b> +4 Esporos Luminosos, +1 Semente Bioluminescente, +2 Cristais e +60 cr!');
  }
  else if(it.act==='bed'){hp=100;temp=100;en=100;fatigue=0;res=Math.max(0,res-25);snd(500,.4,'sine');showLog('Você descansou: vida, energia, fadiga muscular (0%) e mente restauradas!')}
  else if(it.act==='radio')openSysUI(renderRadio);
  else if(it.act==='standUp'){benchSeated=false;showLog('Você se levantou da mesa.')}
  else if(it.act==='canteen')openSysUI(renderCanteen);
  else if(it.act==='gym')openSysUI(renderGym);
  else if(it.act==='garage')openSysUI(renderGarage);
  else if(it.act==='caveIn')enterCave(it.cp);
  else if(it.act==='shipEmbark')enterShipCabin();
  else if(it.act==='shipNav')openSysUI(renderShipNav);
  else if(it.act==='marsLyra')openSysUI(renderMarsLyra);
  else if(it.act==='marsKael')openSysUI(renderMarsKael);
  else if(it.act==='marsCell'){
    const cl=it.cl;cl.freed=true;cl.cage.visible=false;cl.lbl.visible=false;cl.light.color.setHex(0x55ff99);cl.pris.visible=false;
    if(marsStage<1)marsStage=1;
    bonusCr+=50;
    snd(820,.3,'sine',.14,1480);burst(cl.x,1.6,cl.z,0x55ff99,26,9);
    if(cl.id===0){hp=100;o2=maxO2;showLog('<b>Dra. Lin libertada!</b> Vida e O₂ 100% restaurados! Ela marcou os 3 Geradores de Escudo.');}
    else if(cl.id===1){
      if(!rover)mkRover();
      rover.position.set(MARS_HUB.x-8,0,MARS_HUB.z+16);fuel=maxFuel;
      showLog('<b>Piloto Tarek libertado!</b> Ele preparou seu <b>Rover Marciano</b> (tanque cheio!) no Posto Rebelde!');
    }else{showLog('<b>Hacker Nira libertada!</b> Ela entregou o <b>Decodificador Lázaro</b> para o Centro de Dados!');}
    const totF=window.MARS_CELLS.filter(x=>x.freed).length;
    if(totF>=3&&marsStage<2){
      marsStage=2;setTimeout(()=>startMarsDefWave(1),2400);
      showLog('<b style="color:#ff9a2e">3/3 REBELDES RESGATADOS!</b> Retorne ao <b>Biodomo Rebelde</b> — a Empresa Helios está lançando um ataque de retaliação (3 ondas)!');
    }
  }else if(it.act==='marsGen'){
    const gn=it.gn;gn.down=true;gn.core.material.emissive.setHex(0x222222);gn.core.material.color.setHex(0x222222);gn.beam.visible=false;gn.ring.visible=false;gn.lbl.visible=false;
    marsIron+=2;marsRuby+=2;bonusCr+=60;
    sndBoomHeavy(false);burst(gn.x,2.5,gn.z,0xff7722,32,12);spawnShockwave(gn.x,1.5,gn.z,9,0xffaa22,.4);
    const dn=window.MARS_GENS.filter(x=>x.down).length;
    if(dn>=3){
      if(marsStage<4)marsStage=4;
      if(!korrathBoss&&!korrathDead){
        korrathBoss=mkKorrathBoss();
        korrathBoss.position.set(window.MARS_DATA.x+2,0,window.MARS_DATA.z+8);
        S.add(korrathBoss);enemies.push(korrathBoss);
      }
      sndBoomHeavy(true);
      showLog('<b style="color:#55ff99">3/3 GERADORES SABOTADOS! A BARREIRA DA FORTALEZA CAIU!</b> Invada o <b>Centro de Dados (Noroeste)</b> e derrote o <b>Comandante Korrath</b>!');
    }else showLog(`<b>${gn.name} sabotado (${dn}/3)!</b> +2 Ferro Marciano e +2 Cristal Rubi!`);
  }else if(it.act==='marsData'){
    if(marsStage<4){showLog('Derrube os <b>3 Geradores de Escudo</b> primeiro para desbloquear o Terminal!');return}
    if(korrathBoss&&!korrathDead){showLog('Derrote o <b>Comandante Korrath</b> antes de hackear o Terminal!');return}
    window.MARS_DATA.state=1;window.MARS_DATA.prog=0;window.MARS_DATA.spT=2;
    snd(520,.3,'sine',.14,1080);
    showLog('<b>DOWNLOAD INICIADO (20s)!</b> Fique perto do Terminal do Projeto Lázaro e segure os reforços da Helios!');
  }else if(it.act==='marsLog'){
    it.ml.got=true;it.ml.g.visible=false;bonusCr+=40;SV.cr+=40;saveShop();
    snd(740,.22,'sine',.12,1280);showLog(it.ml.txt+' (+40 cr)');
  }else if(it.act==='stZeroG'){
    stStage=2;stAnims.zgLbl.visible=false;stAnims.zgCore.material.emissive.setHex(0x222222);
    sndBoomHeavy(false);burst(STATION_HUB.x-52,3,STATION_HUB.z,0xc66bff,36,12);
    showLog('<b style="color:#55ff99">NÚCLEO DE GRAVIDADE ZERO DESATIVADO!</b> Lasers do corredor desligados! <b>CAP 3.3:</b> Vá para o <b>Setor Leste</b> e hackeie os <b>Arquivos de Aethel [E]</b>!');
  }else if(it.act==='stArchives'){
    stStage=3;stAnims.dLbl.visible=false;stAnims.dataScr.material.emissive.setHex(0x55ff99);
    if(!omegaBoss&&!omegaDead){
      omegaBoss=mkOmegaBoss();omegaBoss.position.set(STATION_HUB.x,0,STATION_HUB.z-32);
      S.add(omegaBoss);enemies.push(omegaBoss);
    }
    snd(860,.4,'sine',.14,1580);burst(STATION_HUB.x+52,2,STATION_HUB.z,0x00ffff,30,10);
    showLog('<b style="color:#00ffff">REVIRAVOLTA REVELADA!</b> A Helios roubou o Projeto Lázaro do planeta oceânico <b>AETHEL</b>! A <b>Ponte de Comando (Norte)</b> abriu — mas a <b>IA SENTINELA ÔMEGA</b> bloqueia a entrada!');
  }else if(it.act==='stLog'){
    it.sl.got=true;it.sl.g.visible=false;bonusCr+=50;SV.cr+=50;saveShop();
    snd(760,.22,'sine',.12,1340);showLog(it.sl.txt+' (+50 cr)');
  }else if(it.act==='aethelSolon'){
    openSysUI(renderAethelSolon);
  }else if(it.act==='aethelGate'){
    const gt=it.gt;gt.on=true;gt.beam.visible=true;gt.lbl.visible=false;gt.ring.material.emissive.setHex(0x33ffd6);
    if(aethelStage<1)aethelStage=1;
    bonusCr+=150;snd(820,.35,'sine',.14,1580);burst(gt.x,4,gt.z,0x55ffdd,36,12);
    const cnt=window.AETHEL_GATES.filter(x=>x.on).length;
    if(cnt>=3){
      aethelStage=2;
      showLog('<b style="color:#55ffdd">3/3 PORTAIS ESTELARES REATIVADOS!</b> Volte ao <b>Arquiteto Solon</b> na Ilha Central para receber a <b>10ª Arma Cósmica (Lança Estelar)</b>!');
    }else showLog(`<b>${gt.name} reativado (${cnt}/3)!</b> +150 créditos!`);
  }else if(it.act==='aethelLog'){
    it.al.got=true;it.al.g.visible=false;bonusCr+=60;SV.cr+=60;saveShop();
    snd(780,.22,'sine',.12,1380);showLog(it.al.txt+' (+60 cr)');
  }else if(it.act==='fendaCore'){
    const cr=it.cr;cr.down=true;cr.orb.visible=false;cr.lbl.visible=false;cr.pil.material.emissive.setHex(0x222222);
    bonusCr+=200;sndBoomHeavy(false);burst(cr.x,5,cr.z,0xffd34a,38,14);spawnShockwave(cr.x,2,cr.z,10,0xd844ff,.4);
    const dn=window.FENDA_CORES.filter(x=>x.down).length;
    if(dn>=3&&fendaStage===0){
      fendaStage=1;setTimeout(()=>startFendaWave(1),2200);
      showLog('<b style="color:#ff9a2e">3/3 NÚCLEOS SABOTADOS!</b> Volte ao Deck Central — a frota Helios está lançando um <b>Contra-Ataque (2 Ondas)</b>!');
    }else showLog(`<b>${cr.name} destruído (${dn}/3)!</b> +200 créditos!`);
  }else if(it.act==='fendaLog'){
    it.fl.got=true;it.fl.g.visible=false;bonusCr+=75;SV.cr+=75;saveShop();
    snd(800,.22,'sine',.12,1420);showLog(it.fl.txt+' (+75 cr)');
  }else if(it.act==='earthElena'){
    openSysUI(renderEarthElena);
  }else if(it.act==='earthCannon'){
    const cn=it.cn;cn.on=true;cn.beam.visible=true;cn.lbl.visible=false;cn.bar.material.emissive.setHex(0x55ff99);
    if(earthStage<1)earthStage=1;
    bonusCr+=250;snd(840,.35,'sine',.15,1640);burst(cn.x,5,cn.z,0x4fd1ff,38,14);
    const cnt=window.EARTH_CANNONS.filter(x=>x.on).length;
    if(cnt>=3){
      earthStage=2;
      if(!finalBoss&&!finalBossDead){finalBoss=mkFinalBoss();finalBoss.position.set(EARTH_HUB.x,0,EARTH_HUB.z-76);S.add(finalBoss);enemies.push(finalBoss)}
      showLog('<b style="color:#55ff99">3/3 CANHÕES ORBITAIS ATIVADOS!</b> O escudo da Arena Norte caiu! <b>CAP 6.3:</b> Enfrente o <b>NÚCLEO HELIOS-ÔMEGA</b>!');
    }else showLog(`<b>${cn.name} reativado (${cnt}/3)!</b> +250 créditos!`);
  }else if(it.act==='earthLog'){
    it.elg.got=true;it.elg.g.visible=false;bonusCr+=100;SV.cr+=100;saveShop();
    snd(820,.22,'sine',.12,1480);showLog(it.elg.txt+' (+100 cr)');
  }
  else if(it.act==='caveOut')exitCave(it.cp);
  else if(it.act==='shipDoor'){
    if(!have[5]&&!have[3]&&en<25){showLog('Precisa do <b>Sabre de Plasma</b>, <b>Lança-Chamas</b> ou <b>25 Energia</b> para cortar a porta selada!');return}
    if(!have[5]&&!have[3])en-=25;
    it.sd.open=true;it.sd.mesh.visible=false;it.sd.lbl.visible=false;
    steel+=5;crys+=3;meteorOre++;ammo+=30;bonusCr+=45;
    snd(520,.35,'sawtooth',.14,140);burst(it.sd.x,H(it.sd.x,it.sd.z)+1.5,it.sd.z,0xffaa33,28,9);
    showLog(`<b>${it.sd.name} aberta!</b> Compartimento saqueado: +5 Aço Lunar, +3 Cristais, +1 Meteorito e +30 munição!`);
  }
  else if(it.act==='towerEnter')enterTowerFloor(1);
  else if(it.act==='towerElev')openSysUI(renderTowerElev);
  else if(it.act==='towerChest'){
    TOWER.chestOpen=true;TOWER.cOrb.visible=false;TOWER.cLbl.visible=false;
    SV.cr+=250;SV.ne=(SV.ne||0)+15;addPassXP(180,0);steel+=6;darkMatter++;dmg=+(dmg*1.15).toFixed(2);saveShop();updMenuCurrencyBtns();
    snd(920,.5,'sine',.16,1720);burst(TOWER.vx,1.6,TOWER.vz-10.2,0xffd34a,42,12);
    showLog('<b style="color:#ffd34a">BAÚ ORBITAL DO TOPO!</b> +250 LM · +15 NE · +180 XP Passe · +6 Aço · +1 Matéria Escura · +15% Dano!');
  }
  else if(it.act==='dungEnter')enterDungeonFloor(1);
  else if(it.act==='dungElev')openSysUI(renderDungeonElev);
  else if(it.act==='dungChest'){
    DUNG.chestOpen=true;DUNG.cOrb.visible=false;
    const fl=DUNG.floor;
    steel+=3+fl*2;crys+=2+fl;bonusCr+=40+fl*25;ammo+=25;
    if(fl>=2)meteorOre++;if(fl>=3)darkMatter++;
    snd(880,.45,'sine',.15,1600);burst(DUNG.x,1.5,DUNG.z-10.2,0xffd34a,32,10);
    showLog(`<b>COFRE LENDÁRIO (ANDAR ${fl})!</b> +${3+fl*2} Aço, +${2+fl} Cristais, +${40+fl*25} cr${fl>=2?', +1 Meteorito':''}${fl>=3?', +1 Matéria Escura':''}!`);
  }
  else if(it.act==='lab')openSysUI(renderLab);
  else if(it.act==='term'){kp='';openSysUI(renderKeys)}
  else if(it.act==='core')openSysUI(renderBaseCore)
  else if(it.act==='bunkerIn'){
    savedOutPos={x:pos.x,z:pos.z};savedOutYaw=yaw;curBunker=it.bk.id;
    pos.set(it.bk.vx,0,it.bk.vz+2.2);jh=0;jv=0;
    snd(240,.35,'sawtooth',.12,90);
    showLog(`<b>${it.bk.name}:</b> Religue os <b>3 disjuntores</b> no escuro para destrancar o Cofre Blindado!`);
  }else if(it.act==='bunkerOut'){
    const bk=it.bk;curBunker=-1;
    if(savedOutPos){pos.set(savedOutPos.x,0,savedOutPos.z);yaw=savedOutYaw}
    else pos.set(bk.hx+2.2,0,bk.hz);
    jh=0;jv=0;snd(480,.3,'sine',.11,880);
    showLog('Você retornou à superfície de Kerberos.');
  }else if(it.act==='bunkerSw'){
    it.bk.sw[it.sw.si]=1;it.sw.led.material.color.setHex(0x55ff99);it.sw.lbl.visible=false;
    const dn=it.bk.sw.filter(Boolean).length;
    snd(660,.2,'sine',.11,1240);burst(it.sw.x,1.5,it.sw.z,0x55ff99,14,5);
    if(dn>=3){
      it.bk.light.color.setHex(0x55ff99);it.bk.light.intensity=2.4;
      const vt=bunkerVaultMeshes.find(v=>v.bkId==it.bk.id);
      if(vt){vt.vCore.visible=true;vt.vLbl.textContent='COFRE DESTRANCADO [E]'}
      showLog('<b>3/3 Disjuntores ligados!</b> Energia restaurada no bunker — abra o <b>Cofre Blindado</b>!');
    }else showLog(`<b>Disjuntor ${dn}/3 ligado!</b> Continue procurando os disjuntores na sala.`);
  }else if(it.act==='bunkerVault'){
    it.bk.vaultOpen=true;it.vt.vCore.visible=false;it.vt.vLbl.visible=false;
    steel+=6;crys+=7;ammo+=25;bonusCr+=35;
    snd(840,.4,'sine',.14,1560);burst(it.vt.x,1.3,it.vt.z,0xffd34a,28,9);
    showLog('<b>COFRE SUBTERRÂNEO SAQUEADO!</b> +6 aço lunar, +7 cristais, +25 munição e +35 créditos!');
  }else if(it.act==='obelisk'){
    it.ob.scanned=true;it.ob.lbl.visible=false;it.ob.ring.material.color.setHex(0x55ff99);
    crys+=2;bonusCr+=25;res=Math.min(100,res+8);
    burst(it.ob.x,H(it.ob.x,it.ob.z)+3.2,it.ob.z,0xc66bff,26,9);snd(780,.35,'sine',.13,1480);
    const cnt=OBELISKS.filter(o=>o.scanned).length;
    if(cnt>=3){skp++;bonusCr+=50;showLog(it.ob.lore+'<br><b style="color:#55ff99">3/3 OBELISCOS DECIFRADOS!</b> +1 Ponto de Habilidade e +50 créditos!')}
    else showLog(it.ob.lore+` (${cnt}/3 — salvo no Arquivo Helios-9)`);
  }else if(it.act==='pulseIn'){
    savedOutPos={x:pos.x,z:pos.z};savedOutYaw=yaw;inPulseDim=true;rid=false;inMech=false;
    pos.set(PULSE_RIFT.vx,0,PULSE_RIFT.vz+14);jh=0;jv=0;
    snd(180,.5,'sine',.18,620);spawnEcoVega();
    showLog('<b>DIMENSÃO DO PULSO:</b> Gravidade alterada! O <b>Eco de Vega</b> aguarda no centro da arena!');if(ecoBoss)triggerBossIntro('eco',ecoBoss,'ECO DE VEGA','SOMBRA ESPELHADA DO PULSO');
  }else if(it.act==='pulseOut'){
    inPulseDim=false;if(savedOutPos){pos.set(savedOutPos.x,0,savedOutPos.z);yaw=savedOutYaw}else pos.set(PULSE_RIFT.x+3,0,PULSE_RIFT.z);
    jh=0;jv=0;snd(620,.35,'sine',.14,240);
    if(!boss)$('bossbar').style.display='none';
    showLog('Você retornou à superfície de Kerberos.');
  }else if(it.act==='merch'){
    openSysUI(renderMerchant);
  }
  else if(it.act==='bench'){paused=true;benchOpen=true;renderMenu();$('benchui').style.display='flex';fireH=false;jx=jy=0;snd(440,.12,'sine',.07,740)}
}
function updShipStatus(){
  shipLights[0].material.color.setHex(reactor.state==2?0x55ff99:0xff4040);
  shipLights[1].material.color.setHex(geyser.state==2?0x55ff99:0xff4040);
  shipLights[2].material.color.setHex(antennas.every(a=>a.done)?0x55ff99:0xff4040);
  if(shipAnim){
    const ready=shipDoneCount()>=3;
    shipAnim.sL.color.setHex(ready?0x55ff99:0xff6b4a);
    shipAnim.engGlow.material.opacity=ready?.55:.22;
    drawShipPanel();
  }
  if(!_netSync&&mp.on&&mp.mode==='coop')mpSend({t:'ship',rSt:reactor.state,gSt:geyser.state,antD:antennas.map(a=>a.done)});
  checkContracts();
}
function closeCraft(){paused=false;benchOpen=false;sysOpen=false;$('menu').style.display='none';$('benchui').style.display='none';$('sysui').style.display='none';$('tacdrawer').classList.remove('open');tacOpen=false}
function setQual(q){
  SV.q=q;saveShop();
  const ult=q=='ultra',low=q=='low'||ult,hi=q=='high';
  _autoPr=Math.min(devicePixelRatio,ult?.72:low?.85:hi?(touch?1.2:1.5):1.05);Rn.setPixelRatio(_autoPr);
  Rn.shadowMap.enabled=!low;sun.castShadow=!low;Rn.shadowMap.autoUpdate=false;if(!low)Rn.shadowMap.needsUpdate=true;
  S.environment=ult?null:spaceEnv;
  if(window.terrainMat)window.terrainMat.bumpScale=ult?0:low?.18:hi?.48:.34;
  rimL.intensity=ult?0:low?.16:.30;
  torchCone.visible=!low;
  maxPt=ult?18:low?36:hi?115:68;
  dust.visible=!low;neb.visible=!ult;skyLive.visible=!ult;climMesh.visible=!ult;lowClouds.forEach(c=>c.sp.visible=!low);
  if(sysOpen)renderPauseUI();
}
function cmdSquadAll(toSquad){
  let cnt=0;
  for(const c of crew)if(c.state>=2){c.state=toSquad?3:2;cnt++}
  if(!cnt){showLog('Resgate a Dra. Anselmo ou o Téc. Okafor primeiro.');return}
  snd(toSquad?740:500,.16,'sine',.1,toSquad?1180:360);
  showLog(toSquad?'<b>Esquadrão convocado!</b> Tripulantes vindo para sua posição.':'<b>Base em alerta!</b> Tripulantes retornando para patrulhar o domo.');
  if(sysOpen)renderPauseUI();
}
function toggleSquadQuick(){
  const anySq=crew.some(c=>c.state==3);
  cmdSquadAll(!anySq);
}
function renderPauseUI(){
  const qb=(k,l)=>`<button style="flex:1;padding:8px;font-size:12px;background:${SV.q==k?'#55ff99':'#13243d'};color:${SV.q==k?'#001810':'#cfe8ff'}" onclick="setQual('${k}')">${l}</button>`;
  const savedCrew=crew.filter(c=>c.state>=2);
  const relList=[
    relics.ice?'Coração Criogênico (Frio + Gelo)':null,
    relics.bal?'Núcleo Balístico (+Cadência/Dano)':null,
    relics.grav?'Estabilizador Gravitacional (Salto Duplo)':null,
    relics.solar?'Núcleo Solar (Dano de Fogo Contínuo + Imune ao Calor)':null,
    leviArmor?'Armadura Leviatã (-70% Dano Recebido)':null
  ].filter(Boolean);
  $('sysui').innerHTML=sysHead('SISTEMA PAUSADO',`EXPEDIÇÃO ${EXPS[expIdx].n.toUpperCase()} · ${kills} ABATES`,'chk','#55ff99','')+
  `<div class="sbody">
    <div style="display:flex;gap:8px;width:min(96vw,820px);flex-wrap:wrap">
      <button style="flex:1;padding:9px;background:#d594ff;color:#140320" onclick="closeCraft();if(typeof openWardrobe==='function')openWardrobe(true)">Armário 3D</button>
      <button style="flex:1;padding:9px;background:${SV.minHud?'#55ff99':'#1c2e48'};color:${SV.minHud?'#001810':'#cfe8ff'}" onclick="if(typeof toggleMinHud==='function')toggleMinHud()">HUD Minimalista: ${SV.minHud?'ON':'OFF'}</button>
      <button style="flex:1;padding:9px;background:#4fd1ff;color:#001018" onclick="openHudEditor()">Editor de HUD</button>
      <button style="flex:1;padding:9px;background:#ffd34a;color:#140800" onclick="openProfileModal()">Perfil</button>
      <button style="flex:1;padding:9px;background:#55ff99;color:#001810" onclick="closeCraft();openKeysModal()">Controles</button>
    </div>
  <div class="sgrid">
    <div class="scard ok">
      <div><b>${IC.crew} Comando do Esquadrão</b><small>${savedCrew.length?savedCrew.map(c=>`${c.name}: ${c.state==3?'Esquadrão':'Base'}`).join(' · '):'Nenhum tripulante resgatado ainda'}</small></div>
      <div style="display:flex;gap:6px;margin-top:4px">
        <button style="flex:1;padding:8px;font-size:11.5px;background:#55ff99" ${savedCrew.length?'':'disabled'} onclick="cmdSquadAll(true)">Seguir Vega</button>
        <button style="flex:1;padding:8px;font-size:11.5px;background:#1a2d48;color:#cfe8ff" ${savedCrew.length?'':'disabled'} onclick="cmdSquadAll(false)">Patrulhar Base</button>
      </div>
    </div>
    <div class="scard ${relList.length?'dn':''}">
      <div><b>${IC.star} Relíquias de Guardiões</b><small>${relList.length?relList.join(' · '):'Derrote os guardiões dos biomas para obter relíquias'}</small></div>
      <div style="display:flex;gap:6px;margin-top:4px"><button style="flex:1;padding:8px;font-size:11.5px;background:#ffd34a;color:#140c00" onclick="renderSpecTree()">Especialização</button><button style="flex:1;padding:8px;font-size:11.5px;background:#4fd1ff;color:#001018" onclick="renderArchive()">Arquivo</button><button style="flex:1;padding:8px;font-size:11.5px;background:#1a2d48;color:#cfe8ff" onclick="fs()">Tela Cheia</button></div>
      <div style="display:flex;gap:6px;margin-top:6px"><button style="flex:1;padding:8px;font-size:11px;background:#d9822b;color:#120b03" onclick="renderAchievements()">Conquistas</button><button style="flex:1;padding:8px;font-size:11px;background:#314969;color:#9ff8ff" onclick="closeCraft();renderPass();$('shop').style.display='flex'">Passe Nv ${getPassLv()}</button><button style="flex:1;padding:8px;font-size:11px;background:${petOn?'#4cd97b':'#1a2d48'};color:${petOn?'#08190e':'#cfe8ff'}" onclick="if(typeof openPetCareUI==='function'){closeCraft();openPetCareUI()}else togglePet()">Pet: ${typeof getActivePetShort==='function'?getActivePetShort():(petOn?'ON':'OFF')}</button><button style="flex:1;padding:8px;font-size:11px;background:#26364a;color:#dce6f0" onclick="togglePhotoMode()">Modo Foto</button></div>
    </div>
    <div class="scard">
      <div class="sh"><b>Áudio e Rádio</b><button style="padding:4px 9px;font-size:11px;background:#ffd34a;color:#140c00" onclick="renderRadio()">${IC.radio} Abrir Rádio</button></div>
      <label style="font-size:11.5px;display:flex;flex-direction:column;gap:3px">Música: ${Math.round(mVol*100)}%<input type="range" min="0" max="1" step=".05" value="${mVol}" oninput="setMusVol(this.value)"></label>
      <label style="font-size:11.5px;display:flex;flex-direction:column;gap:3px">Efeitos: ${Math.round(vol*100)}%<input type="range" min="0" max="1" step=".05" value="${vol}" oninput="setSfxVol(this.value)"></label>
      <label style="font-size:11.5px;display:flex;flex-direction:column;gap:3px">Sensibilidade: ${sens.toFixed(1)}<input type="range" min=".3" max="2" step=".1" value="${sens}" oninput="sens=+this.value"></label>
      <label style="font-size:11.5px;display:flex;flex-direction:column;gap:3px">Tamanho Botões: ${Math.round((SV.btnScale||1)*100)}%<input type="range" min=".8" max="1.25" step=".05" value="${SV.btnScale||1}" oninput="applyBtnScale(this.value)"></label>
    </div>
    <div class="scard">
      <div><b>Qualidade Gráfica (FPS)</b><small>Ajuste sombras e partículas para seu aparelho</small></div>
      <div style="display:flex;gap:6px;margin-top:4px">${qb('ultra','Ultra 60FPS')}${qb('low','Baixa')}${qb('med','Média')}${qb('high','Alta')}</div>
      <div style="display:flex;gap:5px;margin-top:6px">${[['#f2f2f2','Branco'],['#ff9a2e','Laranja'],['#4fd1ff','Azul'],['#9aff7a','Verde']].map(c=>`<button style="background:${c[0]};color:#001018;padding:6px 4px;font-size:11px;flex:1" onclick="W.color.set('${c[0]}')">${c[1]}</button>`).join('')}</div>
    </div>
  </div>
  ${!hordeMode&&tut<3?'<button style="padding:10px 14px;font-size:12px;background:#ffd34a;color:#140c00" onclick="tutSkip()">PULAR TUTORIAL (liberar tudo)</button>':''}
  <div style="display:flex;flex-wrap:wrap;gap:8px;width:min(96vw,460px)">
    <button style="flex:2 1 180px;padding:12px;font-size:13px;background:linear-gradient(180deg,#55ff99,#25cc6e);color:#001810" onclick="save();closeCraft()">${IC.chk} SALVAR E CONTINUAR</button>
    <button style="flex:1 1 110px;padding:12px;font-size:12px;background:#1a2d48;color:#7fe8ff;border:1px solid #4fd1ff" onclick="exportSaveCode()">COPIAR SAVE</button>
    <button style="padding:12px 14px;font-size:12px;background:#1b122b;color:#c66bff;border:1px solid #c66bff" onclick="openAdminGate()">ADM</button>
    <button style="flex:1 1 100%;padding:12px;font-size:12.5px;background:#c93d34;color:#fff" onclick="returnToMenu()">${hordeMode||mp.on?'SAIR PARA O MENU PRINCIPAL':'SALVAR E VOLTAR AO MENU PRINCIPAL'}</button>
  </div>
  </div>`;
}
function togglePause(){
  if(!playing||cardOpen||takeoff)return;
  if(paused){closeCraft();return}
  openSysUI(renderPauseUI);
}
function returnToMenu(){
  if(!hordeMode&&!mp.on)save();
  saveShop();
  try{sessionStorage.setItem('kerb_skip_boot','1')}catch(e){}
  location.reload();
}
