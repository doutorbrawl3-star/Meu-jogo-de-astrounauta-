// === PWA: INSTALAÇÃO COMO APP (CELULAR & PC) ===
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
let _pwaPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  _pwaPrompt = e;
  const b = document.getElementById('instb');
  if (b) b.style.display = 'inline-flex';
});
window.addEventListener('appinstalled', () => {
  _pwaPrompt = null;
  const b = document.getElementById('instb');
  if (b) b.style.display = 'none';
});
document.addEventListener('DOMContentLoaded', () => {
  const b = document.getElementById('instb');
  if (b) b.addEventListener('click', async () => {
    if (!_pwaPrompt) return;
    _pwaPrompt.prompt();
    await _pwaPrompt.userChoice;
    _pwaPrompt = null;
    b.style.display = 'none';
  });
});

// === v64.13: EDITOR DE HUD, SAVE NA NUVEM, PERFIL + MEDALHAS, WAYPOINT 3D, TUTORIAL & AMIGOS ===
const _wpV=new THREE.Vector3();
let _wp3dSig='',_wp3dOn=false;
function updWaypoint3D(tx,tz,label,distM){
  const el=$('wp3d');if(!el)return;
  if(!playing||paused||takeoff||scoutOn||distM<5){
    if(_wp3dOn){el.style.display='none';_wp3dOn=false}
    return;
  }
  const ty=(curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet!=='kerberos'?0:H(tx,tz))+2.8;
  _wpV.set(tx,ty,tz).project(C);
  let sx=(_wpV.x*.5+.5)*innerWidth,sy=(-_wpV.y*.5+.5)*innerHeight;
  if(_wpV.z>1){sx=innerWidth-sx;sy=innerHeight-48}
  sx=Math.max(58,Math.min(innerWidth-58,sx))|0;
  sy=Math.max(54,Math.min(innerHeight-86,sy))|0;
  if(!_wp3dOn){el.style.display='flex';_wp3dOn=true}
  el.style.transform=`translate3d(${sx}px,${sy}px,0) translate(-50%,-50%)`;
  const sig=(label||'')+'|'+distM;
  if(sig!==_wp3dSig){
    _wp3dSig=sig;
    const shortLbl=String(label||'ALVO').replace(/<[^>]+>/g,'').slice(0,22);
    $('wp3dt').textContent=shortLbl+' · '+distM+'m';
  }
}

// 2. Tutorial Interativo Guiado em 5 Passos Práticos + Quadro de Objetivos da Nave (v64.34)
let qTutStep=0,mCheckMin=false,_mcSig='',_qTutOrigin=null,_qTutSpawnedMob=false,_qTutMobT=0,_qTutLastGlow='';
function clearTutGlows(){
  _qTutLastGlow='';
  ['joy','mnb','craftb','fire','shb','mcheck'].forEach(id=>{const el=$(id);if(el)el.classList.remove('tut-glow')});
}
function _setTutGlows(ids){
  const sig=ids.join(',');
  if(sig===_qTutLastGlow)return;
  clearTutGlows();
  _qTutLastGlow=sig;
  ids.forEach(id=>{const el=$(id);if(el)el.classList.add('tut-glow')});
}
function resetQuickTut(){
  qTutStep=0;
  window._craftedCount=0;
  _qTutOrigin=null;
  _qTutSpawnedMob=false;
  _qTutMobT=0;
  clearTutGlows();
}
function skipQuickTut(){
  tut=3;SV.tutDone=1;saveShop();
  clearTutGlows();
  if($('tutpop'))$('tutpop').style.display='none';
  snd(760,.16,'sine',.1,1240);
  showLog('<b style="color:#55ff99">Tutorial pulado!</b> Explore Kerberos livremente e conserte a <b>Nave Helios-IX</b>!');
  if($('benchui')&&$('benchui').style.display==='flex')renderMenu();
}
function _findNearestReadyVein(){
  if(typeof veins==='undefined'||!veins.length)return null;
  let best=null,bd=1e9;
  for(const v of veins){
    if(v.gr<1)continue;
    const d=Math.hypot(v.g.position.x-pos.x,v.g.position.z-pos.z);
    if(d<bd){bd=d;best=v}
  }
  return best?{x:best.g.position.x,z:best.g.position.z}:null;
}
function _findNearestTutorialShadow(){
  if(typeof enemies==='undefined'||!enemies.length)return null;
  let best=null,bd=1e9;
  for(const e of enemies){
    if(e.userData.dead||e.userData.illus)continue;
    const d=Math.hypot(e.position.x-pos.x,e.position.z-pos.z);
    if(d<bd){bd=d;best=e}
  }
  return best;
}
function getQuickTutTarget(){
  if(!playing||hordeMode||SV.tutDone||takeoff||mp.on||curPlanet!=='kerberos'||inShipCabin||curBunker>=0||DUNG.inDung||TOWER.inTower||inCave||inPulseDim)return null;
  if(qTutStep===0){
    const nv=_findNearestReadyVein();
    return nv?{x:nv.x,z:nv.z,label:'PASSO 1/5 · EXPLORE OS ARREDORES'}:{x:B.x+5,z:B.z+5,label:'PASSO 1/5 · EXPLORE OS ARREDORES'};
  }
  if(qTutStep===1){
    const nv=_findNearestReadyVein();
    return nv?{x:nv.x,z:nv.z,label:'PASSO 2/5 · MINERE ESTE VEIO [M]'}:{x:22,z:6,label:'PASSO 2/5 · MINERE ESTE VEIO [M]'};
  }
  if(qTutStep===2)return {x:B.x,z:B.z,label:'PASSO 3/5 · BANCADA HELIOS-9 [E]'};
  if(qTutStep===3){
    const se=_findNearestTutorialShadow();
    if(se)return {x:se.position.x,z:se.position.z,label:'PASSO 4/5 · ABATA A SOMBRA'};
    return {x:pos.x+Math.sin(curYaw)*14,z:pos.z+Math.cos(curYaw)*14,label:'PASSO 4/5 · DEFENDA-SE DAS SOMBRAS'};
  }
  if(qTutStep===4)return {x:0,z:0,label:'PASSO 5/5 · NAVE HELIOS-IX (3 SISTEMAS)'};
  return null;
}
function toggleMissionCheck(){
  mCheckMin=!mCheckMin;
  if($('mclist'))$('mclist').style.display=mCheckMin?'none':'flex';
  if($('mctog'))$('mctog').textContent=mCheckMin?'▸':'▾';
}
function updMissionCheck(){
  const mc=$('mcheck'),ml=$('mclist');if(!mc||!ml)return;
  if(!playing||paused||hordeMode||takeoff||inShipCabin){mc.style.display='none';return}
  mc.style.display='flex';
  let rows=[];
  if(curPlanet==='kerberos'){
    const aDone=antennas.filter(a=>a.done).length;
    const cDone=crew.filter(c=>c.state>=2).length;
    rows=[
      [reactor.state>=2,'Núcleo do Reator (Nave)'],
      [geyser.state>=2,'Combustível no Gêiser'],
      [aDone>=3,`Alinhar Antenas (${aDone}/3)`],
      [cDone>=2,`Resgatar Equipe (${cDone}/2)`]
    ];
  }else if(curPlanet==='mars'){
    const fr=window.MARS_CELLS?window.MARS_CELLS.filter(c=>c.freed).length:0;
    const gn=window.MARS_GENS?window.MARS_GENS.filter(g=>g.down).length:0;
    rows=[
      [marsStage>=1,'Falar c/ Cmdt. Lyra'],
      [fr>=3,`Libertar Rebeldes (${fr}/3)`],
      [gn>=3,`Sabotar Geradores (${gn}/3)`],
      [vanceDead,'Derrotar Diretor Vance']
    ];
  }else{
    rows=[[false,'Siga a seta dourada da bússola']];
  }
  const sig=curPlanet+rows.map(r=>(r[0]?1:0)+r[1]).join('|');
  if(sig!==_mcSig){
    _mcSig=sig;
    ml.innerHTML=rows.map(([ok,tx])=>`<div class="mc-row ${ok?'ok':''}"><i class="mc-dot"></i><span>${tx}</span></div>`).join('');
  }
}
function updQuickTut(){
  updMissionCheck();
  const box=$('tutpop');if(!box)return;
  const hide=!playing||paused||hordeMode||SV.tutDone||takeoff||cine3d||window._wardOpen||mp.on||curPlanet!=='kerberos';
  if(hide){
    box.style.display='none';
    clearTutGlows();
    return;
  }
  if(!_qTutOrigin)_qTutOrigin={x:pos.x,z:pos.z};

  // Avança automaticamente assim que o jogador faz cada ação real!
  const adv=(nextStep,msg)=>{
    qTutStep=nextStep;
    snd(740,.16,'sine',.1,1180);
    if(msg)showLog(msg);
  };
  if(qTutStep===0){
    const movedD=Math.hypot(pos.x-_qTutOrigin.x,pos.z-_qTutOrigin.z);
    if(movedD>=5.2||mined>0)adv(1,'<b style="color:#55ff99">Ótimo!</b> Agora siga a seta até o <b>Veio brilhante</b> e segure <b>[M] / MINERAR</b>!');
  }
  if(qTutStep===1&&mined>=1){
    adv(2,'<b style="color:#55ff99">Veio minerado!</b> Volte à <b>Bancada Helios-9 [E]</b> na Base e fabrique 1 item ou defesa.');
  }
  if(qTutStep===2&&((window._craftedCount||0)>=1||built.length>=1)){
    adv(3,'<b style="color:#55ff99">Equipamento pronto!</b> Uma Sombra se aproxima — use <b>ATIRAR</b> e <b>ESCUDO</b> para se defender!');
  }
  if(qTutStep===3){
    if(kills>=1){
      adv(4,'<b style="color:#55ff99">Sombra eliminada!</b> Agora vá até a <b>Nave Helios-IX caída</b> para ver os 3 sistemas de fuga!');
    }else{
      const nearSh=_findNearestTutorialShadow();
      const dSh=nearSh?Math.hypot(nearSh.position.x-pos.x,nearSh.position.z-pos.z):999;
      if(dSh>34&&!_qTutSpawnedMob){
        _qTutSpawnedMob=true;
        const ang=Math.atan2(pos.x-B.x,pos.z-B.z)||.4;
        const sx=B.x+Math.sin(ang)*22,sz=B.z+Math.cos(ang)*22;
        const mob=spawnE(20,sx,sz,false,'n');
        if(mob){
          mob.userData.hp=2;mob.userData.maxHp=2;
          burst(sx,H(sx,sz)+1.2,sz,0xc644ff,18,7);
          snd(220,.3,'sawtooth',.1,110);
          showLog('<b style="color:#ff88cc">Sombra detectada!</b> Siga o marcador para testar seu disparo e escudo!');
        }
      }
    }
  }
  if(qTutStep===4&&(Math.hypot(pos.x,pos.z)<10.5||shipDoneCount()>0||antennas.some(a=>a.done))){
    tut=3;SV.tutDone=1;SV.cr=(SV.cr||0)+150;saveShop();
    box.style.display='none';clearTutGlows();
    snd(880,.38,'sine',.14,1580);
    if(typeof updMenuCurrencyBtns==='function')updMenuCurrencyBtns();
    showLog('<b style="color:#55ff99">TUTORIAL CONCLUÍDO! +150 Lúmens!</b> Conserte os 3 sistemas da Nave Helios-IX (<b>Reator, Gêiser e 3 Antenas</b>) para escapar de Kerberos!');
    return;
  }

  const steps=[
    ['PASSO 1/5 · ANDAR & EXPLORAR', touch?'JOYSTICK':'W A S D', 'Mova-se ao redor da Base para testar os controles e a câmera.'],
    ['PASSO 2/5 · MINERAR VEIO',     touch?'MINERAR':'SEGURE [M]', 'Siga a seta até o veio brilhante para coletar recursos de armas e defesas.'],
    ['PASSO 3/5 · BANCADA HELIOS-9', touch?'[E] USAR':'TECLA [E]', 'Vá à Bancada no Domo e fabrique sua 1ª defesa ou equipamento.'],
    ['PASSO 4/5 · COMBATE & ESCUDO', touch?'ATIRAR + ESCUDO':'ESPAÇO + [Q]', 'Abata a Sombra marcada! Use o Escudo para bloquear ataques.'],
    ['PASSO 5/5 · NAVE HELIOS-IX',   'SIGA A SETA', 'Vá até a Nave caída: conserte Reator, Gêiser e 3 Antenas para escapar! (+150 LM)']
  ];
  const st=steps[qTutStep]||steps[0];
  if(box.style.display!=='flex')box.style.display='flex';
  const uiSig=qTutStep+'|'+(touch?1:0);
  if(uiSig!==window._qTutUiSig){
    window._qTutUiSig=uiSig;
    if($('tuttitle'))$('tuttitle').textContent=st[0];
    if($('tutkey'))$('tutkey').textContent=st[1];
    if($('tutdesc'))$('tutdesc').textContent=st[2];
    const dots=$('tutdots');
    if(dots){
      const spans=dots.children;
      for(let i=0;i<spans.length;i++){
        spans[i].className=i<qTutStep?'done':(i===qTutStep?'cur':'');
      }
    }
  }

  // Destaque visual pulsante nos botões certos do HUD!
  if(qTutStep===0)_setTutGlows(touch?['joy']:[]);
  else if(qTutStep===1)_setTutGlows(touch?['mnb']:[]);
  else if(qTutStep===2)_setTutGlows(Math.hypot(pos.x-B.x,pos.z-B.z)<5.5?['craftb']:[]);
  else if(qTutStep===3)_setTutGlows(touch?['fire','shb']:[]);
  else if(qTutStep===4)_setTutGlows(['mcheck']);
}

// 3. Editor de HUD (Arrastar, Tamanho & Opacidade)
const HUD_EDIT_IDS=['joy','fire','run','acts','invbtn'];
let heActive=false,heCurId='fire',heDrag=null;
function applyHudCfg(){
  const cfg=SV.hudCfg||{};
  for(const id of HUD_EDIT_IDS){
    const el=$(id);if(!el)continue;
    const c=cfg[id];
    if(!c){el.style.transform='';el.style.opacity='';continue}
    if(c.x!==undefined){el.style.left=c.x+'px';el.style.right='auto'}
    if(c.y!==undefined){el.style.top=c.y+'px';el.style.bottom='auto'}
    if(c.sc)el.style.transform=`scale(${c.sc})`;
    if(c.op!==undefined)el.style.opacity=c.op;
  }
}
function openHudEditor(){
  closeCraft();paused=true;heActive=true;
  $('hudedit').style.display='flex';
  SV.hudCfg=SV.hudCfg||{};
  for(const id of HUD_EDIT_IDS){
    const el=$(id);if(!el)continue;
    el.style.display=(id==='joy'?'block':'flex');
    el.style.pointerEvents='auto';
    el.classList.add('he-dragging');
  }
  selectHudEl('fire');
}
function selectHudEl(id){
  heCurId=id;
  const c=(SV.hudCfg&&SV.hudCfg[id])||{sc:1,op:1};
  $('hesel').textContent='Editando: '+id.toUpperCase();
  $('hesc').value=c.sc||1;$('hescv').textContent=Math.round((c.sc||1)*100)+'%';
  $('heop').value=c.op||1;$('heopv').textContent=Math.round((c.op||1)*100)+'%';
}
function hudEditSlide(){
  if(!heActive||!heCurId)return;
  SV.hudCfg=SV.hudCfg||{};
  SV.hudCfg[heCurId]=SV.hudCfg[heCurId]||{};
  SV.hudCfg[heCurId].sc=+$('hesc').value;
  SV.hudCfg[heCurId].op=+$('heop').value;
  $('hescv').textContent=Math.round(+$('hesc').value*100)+'%';
  $('heopv').textContent=Math.round(+$('heop').value*100)+'%';
  applyHudCfg();
}
function resetHudCfg(){
  SV.hudCfg={};saveShop();
  for(const id of HUD_EDIT_IDS){
    const el=$(id);if(!el)continue;
    el.style.left='';el.style.right='';el.style.top='';el.style.bottom='';el.style.transform='';el.style.opacity='';
  }
  selectHudEl('fire');snd(520,.12,'sine',.08,360);
}
function closeHudEditor(doSave){
  heActive=false;paused=false;$('hudedit').style.display='none';
  for(const id of HUD_EDIT_IDS){
    const el=$(id);if(!el)continue;
    el.classList.remove('he-dragging');
    if(!touch&&(id==='joy'||id==='fire'||id==='run'))el.style.display='none';
  }
  if(doSave){saveShop();snd(780,.18,'sine',.1,1260);showLog('<b>HUD personalizado salvo!</b>')}
}
document.addEventListener('pointerdown',e=>{
  if(!heActive)return;
  for(const id of HUD_EDIT_IDS){
    const el=$(id);
    if(el&&(e.target===el||el.contains(e.target))){
      e.preventDefault();selectHudEl(id);
      const r=el.getBoundingClientRect();
      heDrag={id,el,ox:e.clientX-r.left,oy:e.clientY-r.top};
      return;
    }
  }
});
document.addEventListener('pointermove',e=>{
  if(!heActive||!heDrag)return;
  e.preventDefault();
  const nx=Math.max(4,Math.min(innerWidth-48,e.clientX-heDrag.ox));
  const ny=Math.max(4,Math.min(innerHeight-48,e.clientY-heDrag.oy));
  SV.hudCfg=SV.hudCfg||{};SV.hudCfg[heDrag.id]=SV.hudCfg[heDrag.id]||{};
  SV.hudCfg[heDrag.id].x=Math.round(nx);SV.hudCfg[heDrag.id].y=Math.round(ny);
  applyHudCfg();
});
document.addEventListener('pointerup',()=>{heDrag=null});

// 4. Conquistas (Medalhas), Save na Nuvem & Lista de Amigos no Perfil
const MEDALS=[
  {id:'m_kill10',t:'br',n:'Caçador Lunar',d:'Elimine 10 Sombras em expedições.',chk:()=>kills>=10,rw:'cr',val:80,lbl:'+80 LM'},
  {id:'m_kill50',t:'ag',n:'Veterano de Kerberos',d:'Elimine 50 Sombras.',chk:()=>kills>=50,rw:'cr',val:200,lbl:'+200 LM'},
  {id:'m_ship',t:'ag',n:'Engenheiro Chefe',d:'Repare os 3 sistemas da Nave Helios-IX.',chk:()=>shipDoneCount()>=3,rw:'ne',val:15,lbl:'+15 NE'},
  {id:'m_tower',t:'au',n:'Conquistador da Torre',d:'Chegue ao Topo (Andar 4) da Torre de Satélite.',chk:()=>TOWER.maxFloor>=4,rw:'ne',val:20,lbl:'+20 NE'},
  {id:'m_dung',t:'ag',n:'Explorador Abissal',d:'Alcance o Andar 3 da Masmorra Subterrânea.',chk:()=>DUNG.maxFloor>=3,rw:'cr',val:180,lbl:'+180 LM'},
  {id:'m_boss',t:'au',n:'Coração de Kerberos',d:'Derrote o Chefe Marek na Cratera.',chk:()=>bossDone,rw:'ne',val:25,lbl:'+25 NE'},
  {id:'m_mars',t:'au',n:'Libertador de Marte',d:'Derrote o Diretor Vance no Ato 2.',chk:()=>vanceDead,rw:'ne',val:30,lbl:'+30 NE'},
  {id:'m_pass5',t:'br',n:'Pioneiro do Passe',d:'Alcance o Nível 5 no Passe Helios.',chk:()=>Math.min(20,1+Math.floor(((SV.pass&&SV.pass.xp)||0)/200))>=5,rw:'cr',val:120,lbl:'+120 LM'}
];
let profTab='ov',cloudMsg='';
function claimMedal(id){
  SV.medals=SV.medals||{};
  const m=MEDALS.find(x=>x.id===id);
  if(!m||SV.medals[id]||!m.chk())return;
  SV.medals[id]=1;
  if(m.rw==='ne')SV.ne=(SV.ne||0)+m.val;else SV.cr=(SV.cr||0)+m.val;
  saveShop();snd(860,.28,'sine',.14,1580);
  if(typeof updOfflineExtractorUI==='function')updOfflineExtractorUI();
  renderProfileModal();
}
async function cloudUploadSave(){
  const pin=($('cpin')?$('cpin').value.trim():'')||'0000';
  const uid=(SV.rkId||'KBR-USER').replace(/[^A-Za-z0-9_-]/g,'');
  cloudMsg='Enviando para a nuvem...';renderProfileModal();
  try{
    const url=getRankCloudUrl()+'/cloud_saves/'+uid+'.json';
    const payload={pin,ts:Date.now(),sv:SV,run:localStorage.getItem('kerbRun')||''};
    const r=await fetch(url,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    if(!r.ok)throw new Error('HTTP '+r.status);
    cloudMsg='Save enviado! Use o ID '+uid+' e PIN '+pin+' em outro aparelho.';
    snd(820,.25,'sine',.12,1440);
  }catch(e){cloudMsg='Erro ao enviar (verifique internet).'}
  renderProfileModal();
}
async function cloudDownloadSave(){
  const uid=(($('cuid')?$('cuid').value.trim():'')||'').replace(/[^A-Za-z0-9_-]/g,'');
  const pin=($('cpin')?$('cpin').value.trim():'')||'0000';
  if(!uid){cloudMsg='Digite o ID da conta que deseja carregar.';renderProfileModal();return}
  cloudMsg='Buscando conta na nuvem...';renderProfileModal();
  try{
    const url=getRankCloudUrl()+'/cloud_saves/'+uid+'.json';
    const r=await fetch(url);const data=await r.json();
    if(!data||!data.sv){cloudMsg='Conta não encontrada na nuvem.';renderProfileModal();return}
    if(String(data.pin||'0000')!==String(pin)){cloudMsg='PIN incorreto para esta conta.';renderProfileModal();return}
    SV=data.sv;localStorage.setItem('kerbS',JSON.stringify(SV));
    if(data.run)localStorage.setItem('kerbRun',data.run);
    cloudMsg='Conta restaurada com sucesso! Recarregando...';renderProfileModal();
    snd(880,.3,'sine',.14,1600);
    setTimeout(()=>location.reload(),900);
  }catch(e){cloudMsg='Erro ao baixar (verifique internet).';renderProfileModal()}
}
function addFriendById(){
  const fid=($('fid_in')?$('fid_in').value.trim().toUpperCase():'');
  const fnm=($('fnm_in')?$('fnm_in').value.trim():'')||'Amigo';
  if(!fid){showLog('Digite o ID do amigo (ex.: KBR-1234).');return}
  SV.friends=SV.friends||[];
  if(!SV.friends.some(f=>f.id===fid))SV.friends.push({id:fid,name:fnm.slice(0,16)});
  saveShop();snd(740,.15,'sine',.1,1200);renderProfileModal();
}
function removeFriend(fid){
  SV.friends=(SV.friends||[]).filter(f=>f.id!==fid);
  saveShop();renderProfileModal();
}
function inviteFriendOnline(fnm){
  $('shop').style.display='none';closeCraft();
  openOnlineLobby();
  showLog(`<b>Convite para ${fnm}:</b> Crie a sala Online e envie o código para jogar juntos!`);
}
function openProfileModal(){
  if(sysOpen)closeCraft();
  renderProfileModal();
  $('shop').style.display='flex';
}
function renderProfileModal(){
  SV.medals=SV.medals||{};SV.friends=SV.friends||[];
  const uid=SV.rkId||('KBR-'+(1000+Math.floor(Math.random()*9000)));
  if(!SV.rkId){SV.rkId=uid;saveShop()}
  const nick=SV.rkName||'Eng. Vega';
  const passLv=Math.min(20,1+Math.floor(((SV.pass&&SV.pass.xp)||0)/200));
  const rh=`<span class="rchip">${IC.cr}${SV.cr||0}<small>LM</small></span><span class="rchip">${IC.ne}${SV.ne||0}<small>NE</small></span>`;
  let body='';
  if(profTab==='ov'){
    body=`<div class="sgrid">
      <div class="scard ok" style="grid-column:1/-1;border-color:#4fd1ff">
        <div class="sh"><b style="font-size:15px;color:#fff">${nick}</b><span class="rk-id">${uid}</span></div>
        <small>Passe Helios: Nv ${passLv}/20 · Abates: ${kills} · Torre: Andar ${TOWER.maxFloor}/4 · Masmorra: Andar ${DUNG.maxFloor}</small>
      </div>
      <div class="scard ok" style="grid-column:1/-1;border-color:#55ff99">
        <b style="color:#55ff99">Save na Nuvem (Firebase)</b>
        <small>Salve sua conta na nuvem para continuar jogando no celular ou tablet sem perder nada.</small>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:4px">
          <input id="cuid" class="binput" placeholder="ID p/ baixar (ex: ${uid})" value="${uid}">
          <input id="cpin" class="binput" placeholder="PIN 4 dígitos (ex: 1234)" maxlength="8" value="1234">
        </div>
        <div style="display:flex;gap:6px;margin-top:4px">
          <button style="flex:1;padding:9px;background:#55ff99;color:#04180c" onclick="cloudUploadSave()">Enviar p/ Nuvem</button>
          <button style="flex:1;padding:9px;background:#4fd1ff;color:#001018" onclick="cloudDownloadSave()">Baixar da Nuvem</button>
        </div>
        ${cloudMsg?`<small style="color:#ffd34a;font-weight:700">${cloudMsg}</small>`:''}
      </div>
    </div>`;
  }else if(profTab==='med'){
    body=`<div class="med-grid">`+MEDALS.map(m=>{
      const done=!!SV.medals[m.id],can=!done&&m.chk();
      const tl=m.t==='au'?'OURO':m.t==='ag'?'PRATA':'BRONZE';
      return `<div class="med-card ${done?'done':can?'ok':''}">
        <div><div class="sh"><b>${m.n}</b><span class="med-tier ${m.t}">${tl}</span></div>
        <small style="color:#9cc2e6;font-size:11px;display:block;margin-top:3px">${m.d}</small></div>
        <button style="width:100%;padding:7px;font-size:11px;background:${done?'#1e3328':can?'#ffd34a':'#1b2636'};color:${done?'#7ee8a3':can?'#140800':'#6f849b'}" ${can?'':'disabled'} onclick="claimMedal('${m.id}')">${done?'RESGATADA ✓':can?'RESGATAR '+m.lbl:'BLOQUEADA ('+m.lbl+')'}</button>
      </div>`;
    }).join('')+`</div>`;
  }else{
    body=`<div class="sgrid">
      <div class="scard ok" style="grid-column:1/-1">
        <b>Adicionar Amigo pelo ID do Ranking</b>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:4px">
          <input id="fid_in" class="binput" placeholder="ID (ex: KBR-4821)">
          <input id="fnm_in" class="binput" placeholder="Apelido do amigo">
        </div>
        <button style="width:100%;padding:8px;margin-top:4px;background:#4fd1ff;color:#001018" onclick="addFriendById()">Salvar Amigo</button>
      </div>`+
      (SV.friends.length?SV.friends.map(f=>`<div class="scard ok">
        <div class="sh"><b>${f.name}</b><span class="rk-id">${f.id}</span></div>
        <div style="display:flex;gap:6px;margin-top:4px">
          <button style="flex:1;padding:7px;font-size:11px;background:#55ff99;color:#04180c" onclick="inviteFriendOnline('${f.name}')">Convidar Online</button>
          <button style="padding:7px 10px;font-size:11px;background:#c93d34;color:#fff" onclick="removeFriend('${f.id}')">X</button>
        </div>
      </div>`).join(''):`<div class="scard" style="grid-column:1/-1"><small>Nenhum amigo salvo ainda. Peça o ID de um amigo da escola para adicionar aqui!</small></div>`)+
    `</div>`;
  }
  $('shop').innerHTML=sysHead('PERFIL & CONTA HELIOS-9',`${nick.toUpperCase()} · ${uid}`,'crew','#4fd1ff',rh,'shopX()')+
  `<div class="sbody">
    <div class="sh-tabs">
      <button class="sh-tab ${profTab==='ov'?'on':''}" onclick="profTab='ov';renderProfileModal()">CONTA &amp; NUVEM</button>
      <button class="sh-tab ${profTab==='med'?'on':''}" onclick="profTab='med';renderProfileModal()">MEDALHAS (${Object.keys(SV.medals).length}/${MEDALS.length})</button>
      <button class="sh-tab ${profTab==='fr'?'on':''}" onclick="profTab='fr';renderProfileModal()">AMIGOS (${SV.friends.length})</button>
    </div>
    ${body}
  </div>`;
}
if($('profb')){$('profb').onclick=openProfileModal;$('profb').addEventListener('touchend',e=>{e.preventDefault();openProfileModal()},{passive:false})}
applyHudCfg();


// === v64.17: METEORO LUNAR (4 TOQUES + RARIDADES), PASSE INFINITO & SELETOR DE KITS ===
SV.titles=SV.titles||[];
SV.kitUse=SV.kitUse||{scrap:0,ammo:0};
SV.pass.metClaimed=SV.pass.metClaimed||0;
function getKitUse(k){
  const stock=(SV.packs&&SV.packs[k])||0;
  SV.kitUse=SV.kitUse||{scrap:0,ammo:0};
  const v=Math.max(0,Math.min(stock,SV.kitUse[k]||0));
  SV.kitUse[k]=v;return v;
}
function chgKitUse(k,delta){
  const stock=(SV.packs&&SV.packs[k])||0;
  SV.kitUse=SV.kitUse||{scrap:0,ammo:0};
  SV.kitUse[k]=Math.max(0,Math.min(stock,(SV.kitUse[k]||0)+delta));
  saveShop();snd(680,.06,'sine',.07,delta>0?960:520);
  renderOvKits();
  if($('shop').style.display==='flex'&&shopTab==='packs')renderShop();
}
function renderOvKits(){
  const box=$('ovkits');if(!box)return;
  const sSt=(SV.packs&&SV.packs.scrap)||0,aSt=(SV.packs&&SV.packs.ammo)||0;
  if(sSt<=0&&aSt<=0){box.style.display='none';return}
  box.style.display='block';
  box.innerHTML=`<div class="kit-sel">
    <span style="font-family:var(--mono);font-size:10px;font-weight:800;color:#8fa6bd;letter-spacing:.8px">KITS P/ PARTIDA:</span>
    ${sSt>0?`<span class="kit-ctl">Sucata (${sSt}): <button onclick="chgKitUse('scrap',-1)">-</button><b style="color:#55ff99">${getKitUse('scrap')}</b><button onclick="chgKitUse('scrap',1)">+</button></span>`:''}
    ${aSt>0?`<span class="kit-ctl">Munição (${aSt}): <button onclick="chgKitUse('ammo',-1)">-</button><b style="color:#ffd34a">${getKitUse('ammo')}</b><button onclick="chgKitUse('ammo',1)">+</button></span>`:''}
  </div>`;
}
SV.metTurbo=!!SV.metTurbo;
let _metQty=1;
const MET_UNIT_PRICE=150,MET_BATCH_MAX=20;

function getFreePassMeteors(){
  const postBase=(PASS_MAX_LV-1)*PASS_XP_PER_LV;
  const extraXp=Math.max(0,(SV.pass.xp||0)-postBase);
  const totalEarned=Math.floor(extraXp/250);
  return Math.max(0,totalEarned-(SV.pass.metClaimed||0))+(SV.bonusMeteors||0)+(SV.freeMet||0);
}
function consumeFreeMeteors(cnt){
  let rem=cnt;
  if((SV.freeMet||0)>0&&rem>0){const u=Math.min(SV.freeMet,rem);SV.freeMet-=u;rem-=u}
  if((SV.bonusMeteors||0)>0&&rem>0){const u=Math.min(SV.bonusMeteors,rem);SV.bonusMeteors-=u;rem-=u}
  if(rem>0){SV.pass.metClaimed=(SV.pass.metClaimed||0)+rem}
}
function getMetMaxBuy(){
  return Math.max(0,Math.min(MET_BATCH_MAX,Math.floor((SV.cr||0)/MET_UNIT_PRICE)));
}
function getMetQty(){
  const mx=Math.max(1,getMetMaxBuy());
  _metQty=Math.max(1,Math.min(mx,_metQty||1));
  return _metQty;
}
function setMetQty(val,isMax){
  const mx=Math.max(1,getMetMaxBuy());
  _metQty=isMax?mx:Math.max(1,Math.min(mx,val));
  snd(660,.05,'sine',.06,900);
  if($('shop')&&$('shop').style.display==='flex'&&shopTab==='meteors')renderShop();
}
function toggleMetTurbo(){
  SV.metTurbo=!SV.metTurbo;saveShop();
  snd(SV.metTurbo?780:460,.08,'sine',.07,SV.metTurbo?1160:320);
  if($('shop')&&$('shop').style.display==='flex'&&shopTab==='meteors')renderShop();
}

const MET_RARS=[
  {id:0,n:'COMUM',col:'#cfdbe8',glow:'#8a9bb0',core:'#b8c6d6',bg:'#232d3b'},
  {id:1,n:'RARO',col:'#4fd1ff',glow:'#22b8ff',core:'#7fe8ff',bg:'#10324d'},
  {id:2,n:'ÉPICO',col:'#c66bff',glow:'#a83cff',core:'#e3b3ff',bg:'#2d144a'},
  {id:3,n:'LENDÁRIO',col:'#ffd34a',glow:'#ff9a2e',core:'#fff0a8',bg:'#4a2e08'},
  {id:4,n:'MÍTICO',col:'#ff3b6b',glow:'#ff2255',core:'#ffe066',bg:'#4d0d24'}
];
function meteorBoxSVG(rarIdx,taps){
  const r=MET_RARS[rarIdx]||MET_RARS[0];
  const cw=1.8+taps*1.2;
  const glowOp=(0.25+rarIdx*0.16+taps*0.1).toFixed(2);
  return `<svg viewBox="0 0 140 140" style="width:128px;height:128px;filter:drop-shadow(0 0 ${10+rarIdx*5}px ${r.glow})">
    <defs>
      <radialGradient id="mg_${rarIdx}_${taps}" cx="45%" cy="42%" r="55%">
        <stop offset="0%" stop-color="${r.core}" stop-opacity="${glowOp}"/>
        <stop offset="55%" stop-color="#2c3545"/>
        <stop offset="100%" stop-color="#141923"/>
      </radialGradient>
    </defs>
    <polygon points="70,12 108,26 126,64 112,106 76,128 34,114 14,76 28,32" fill="url(#mg_${rarIdx}_${taps})" stroke="${r.col}" stroke-width="${2.2+rarIdx*.45}"/>
    <polygon points="44,36 74,26 98,48 86,84 52,92 32,68" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.12)" stroke-width="1"/>
    <circle cx="48" cy="48" r="7" fill="rgba(0,0,0,.35)"/>
    <circle cx="94" cy="82" r="9" fill="rgba(0,0,0,.32)"/>
    <circle cx="62" cy="104" r="5" fill="rgba(0,0,0,.3)"/>
    <path d="M70,16 L66,44 L82,66 L72,96 L76,124" fill="none" stroke="${r.core}" stroke-width="${cw}" stroke-linecap="round"/>
    ${taps>=1?`<path d="M22,74 L52,66 L82,66 L118,58" fill="none" stroke="${r.col}" stroke-width="${cw*.85}" stroke-linecap="round"/>`:''}
    ${taps>=2?`<path d="M36,34 L66,44 L102,32 M38,108 L72,96 L108,100" fill="none" stroke="${r.core}" stroke-width="${cw*.75}" stroke-linecap="round"/>`:''}
    ${taps>=3?`<circle cx="72" cy="68" r="${12+rarIdx*2.5}" fill="${r.core}" opacity=".85"/>`:''}
  </svg>`;
}
function rollMeteorRarity(){
  let rar=0;
  const probs=[0.52,0.34,0.22,0.12];
  for(let t=0;t<4;t++){if(rar<4&&Math.random()<probs[rar])rar++}
  return rar;
}
function playMeteorFanfare(bestRar){
  if(bestRar>=4){
    snd(523,.22,'sine',.14,1046);
    setTimeout(()=>snd(784,.28,'triangle',.15,1568),110);
    setTimeout(()=>snd(1046,.52,'sine',.18,2093),230);
  }else if(bestRar===3){
    snd(660,.22,'sine',.14,1320);
    setTimeout(()=>snd(990,.42,'sine',.16,1780),120);
  }else if(bestRar===2){
    snd(580,.2,'triangle',.13,1160);
    setTimeout(()=>snd(840,.3,'sine',.13,1440),100);
  }else{
    snd(720,.36,'sine',.14,1280);
  }
}

let _metState=null;
function openMeteorChamber(isFree,reqQty){
  let qty=1;
  if(isFree){
    const avail=getFreePassMeteors();
    if(avail<=0)return;
    qty=reqQty?Math.max(1,Math.min(avail,reqQty)):1;
    consumeFreeMeteors(qty);
  }else{
    const mx=getMetMaxBuy();
    if(mx<=0)return;
    qty=reqQty?Math.max(1,Math.min(mx,reqQty)):getMetQty();
    const cost=qty*MET_UNIT_PRICE;
    if((SV.cr||0)<cost)return;
    SV.cr-=cost;
  }
  saveShop();updMenuCurrencyBtns();
  $('metov').style.display='flex';
  // Modo Turbo ligado: pula os 4 toques e revela tudo na hora!
  if(SV.metTurbo){
    const rars=[];
    for(let i=0;i<qty;i++)rars.push(rollMeteorRarity());
    finishMeteorOpening(rars,!!isFree);
    return;
  }
  // 1x clássico (ou lote com 4 toques coletivos se Turbo desligado)
  _metState={rar:0,taps:0,done:false,isFree:!!isFree,qty};
  snd(280,.18,'sine',.1,460);
  renderMeteorChamber(false);
}
function renderMeteorChamber(justUp){
  const st=_metState;if(!st)return;
  const r=MET_RARS[st.rar];
  const pips=[0,1,2,3].map(i=>`<i class="met-pip ${i<st.taps?'on':''}" style="${i<st.taps?`background:${r.col};box-shadow:0 0 10px ${r.glow}`:''}"></i>`).join('');
  const batchTag=st.qty>1?` · LOTE ${st.qty}x`:'';
  $('metov').innerHTML=`<div class="met-stage r${st.rar}">
    <div class="met-flash ${justUp?'on':''}" id="metfl"></div>
    <span style="font-family:var(--mono);font-size:10px;letter-spacing:2px;color:#8fa6bd">CÂMARA DE METEOROS // HELIOS-9${batchTag}</span>
    <span class="met-rar" style="background:${r.bg};color:${r.col};border:1.5px solid ${r.col}">${r.n}</span>
    <div class="met-arena" onclick="tapMeteor()">
      <div class="met-ring1" style="border-color:${r.col}"></div>
      <div class="met-ring2" style="border-color:${r.glow}"></div>
      <div class="met-rock ${st.taps>0?'hit':''}">${meteorBoxSVG(st.rar,st.taps)}</div>
    </div>
    <div class="met-pips">${pips}</div>
    <b style="font-size:14px;color:#eef6ff;letter-spacing:.8px">${st.taps<3?'TOQUE NO METEORO PARA SOBRECARREGAR!':'ÚLTIMO TOQUE — QUEBRAR METEORO!'}</b>
    <small style="color:#9cc2e6;font-size:11.5px">${justUp?`SORTE! Evoluiu para ${r.n}!`:'A cada toque a sorte pode subir a raridade até MÍTICO!'}</small>
    <button style="padding:5px 12px;font-size:10px;background:#162438;color:#7fe8ff;border:1px solid #304b6e" onclick="skipMeteorTaps()">PULAR ANIMAÇÃO »</button>
  </div>`;
  if(justUp)setTimeout(()=>{const f=$('metfl');if(f)f.classList.remove('on')},180);
}
function skipMeteorTaps(){
  const st=_metState;if(!st||st.done)return;
  st.done=true;
  const probs=[0.52,0.34,0.22,0.12];
  for(let t=st.taps;t<4;t++){if(st.rar<4&&Math.random()<probs[st.rar])st.rar++}
  const rars=[st.rar];
  for(let i=1;i<(st.qty||1);i++)rars.push(rollMeteorRarity());
  finishMeteorOpening(rars,st.isFree);
}
function tapMeteor(){
  const st=_metState;if(!st||st.done)return;
  st.taps++;
  let up=false;
  const probs=[0.52,0.34,0.22,0.12];
  if(st.rar<4&&Math.random()<probs[st.rar]){
    st.rar++;up=true;
    snd(520+st.rar*140,.22,'sine',.14,980+st.rar*180);
  }else{
    snd(220+st.taps*75,.12,'triangle',.11,340+st.taps*85);
  }
  if(st.taps>=4){
    st.done=true;
    const rars=[st.rar];
    for(let i=1;i<(st.qty||1);i++)rars.push(rollMeteorRarity());
    finishMeteorOpening(rars,st.isFree);
  }else{
    renderMeteorChamber(up);
  }
}
function finishMeteorOpening(rars,wasFree){
  const results=rars.map(rarIdx=>({rar:rarIdx,...rollMeteorReward(rarIdx)}));
  saveShop();updMenuCurrencyBtns();
  const bestRar=results.reduce((a,b)=>Math.max(a,b.rar),0);
  playMeteorFanfare(bestRar);
  const freeM=getFreePassMeteors(),mxBuy=getMetMaxBuy(),nextQ=getMetQty();
  const nextCost=nextQ*MET_UNIT_PRICE,canBuy=mxBuy>=1;

  if(results.length===1){
    const it=results[0],r=MET_RARS[it.rar];
    $('metov').innerHTML=`<div class="met-stage r${it.rar}">
      <span style="font-family:var(--mono);font-size:10px;letter-spacing:2px;color:#8fa6bd">METEORO ABERTO!${SV.metTurbo?' · TURBO':''}</span>
      <span class="met-rar" style="background:${r.bg};color:${r.col};border:1.5px solid ${r.col}">${r.n}</span>
      <div class="met-arena" style="cursor:default">
        <div class="met-ring1" style="border-color:${r.col}"></div>
        <div class="met-rock boom" style="background:radial-gradient(circle,${r.bg},#090f1a);border-radius:50%;border:2px solid ${r.col}">${it.art}</div>
      </div>
      <b style="font-size:17px;color:${r.col};letter-spacing:.7px">${it.title}</b>
      <small style="color:#d6ecff;font-size:12px;line-height:1.45">${it.desc}</small>
      <div style="display:flex;gap:8px;width:100%;margin-top:6px">
        <button style="flex:1;padding:10px;background:#24344a;color:#dce6f0" onclick="$('metov').style.display='none';if($('shop').style.display==='flex')renderShop()">COLETAR</button>
        ${freeM>=2?`<button style="flex:1;padding:10px;background:#55ff99;color:#04180c" onclick="openMeteorChamber(true,${freeM})">TODOS GRÁTIS (${freeM}x)</button>`:
          freeM===1?`<button style="flex:1;padding:10px;background:#55ff99;color:#04180c" onclick="openMeteorChamber(true,1)">GRÁTIS (1)</button>`:
          `<button style="flex:1;padding:10px;background:${canBuy?'#ffd34a':'#1a222d'};color:${canBuy?'#140a00':'#6f8296'}" ${canBuy?'':'disabled'} onclick="openMeteorChamber(false,${nextQ})">OUTRO ${nextQ}x (${nextCost} LM)</button>`}
      </div>
    </div>`;
    return;
  }

  // Resultado em Lote (Grade Limpa + Soma de Prêmios & Reembolsos de Duplicatas)
  let totLM=0,totNE=0,dupNE=0,dupCnt=0,totXP=0,totKits=0,newUnl=0;
  for(const it of results){
    if(it.kind==='cr')totLM+=it.amt||0;
    else if(it.kind==='ne'){totNE+=it.amt||0;if(it.isDup){dupNE+=it.amt||0;dupCnt++}}
    else if(it.kind==='xp')totXP+=it.amt||0;
    else if(it.kind==='pack_scrap'||it.kind==='pack_ammo')totKits+=it.amt||1;
    else newUnl++;
  }
  const sorted=results.slice().sort((a,b)=>b.rar-a.rar);
  const rBest=MET_RARS[bestRar];
  const sumHtml=[
    totLM>0?`<span class="met-chip lm">${IC.cr}+${totLM} LM</span>`:'',
    totNE>0?`<span class="met-chip ne">${IC.ne}+${totNE} NE${dupCnt>0?` (${dupNE} de ${dupCnt} dup.)`:''}</span>`:'',
    totXP>0?`<span class="met-chip xp">+${totXP} XP Passe</span>`:'',
    totKits>0?`<span class="met-chip">+${totKits} Kit(s)</span>`:'',
    newUnl>0?`<span class="met-chip ok">★ ${newUnl} Novo(s)!</span>`:''
  ].filter(Boolean).join('');

  const cardsHtml=sorted.map(it=>{
    const rr=MET_RARS[it.rar];
    return `<div class="met-item r${it.rar}">
      <span class="met-item-rar" style="background:${rr.bg};color:${rr.col};border:1px solid ${rr.col}">${rr.n}</span>
      <div class="met-item-art">${it.art}</div>
      <b style="color:${it.rar>=2?rr.col:'#f2f8ff'}">${it.title}</b>
      ${it.isDup?`<span class="met-dup">DUPLICATA → NE</span>`:`<small>${it.shortDesc||''}</small>`}
    </div>`;
  }).join('');

  $('metov').innerHTML=`<div class="met-stage met-batch r${bestRar}">
    <div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;flex-wrap:wrap">
      <span style="font-family:var(--mono);font-size:11px;font-weight:900;letter-spacing:1.6px;color:#cfe8ff">LOTE DE ${results.length} METEOROS ABERTO!</span>
      <span class="met-rar" style="background:${rBest.bg};color:${rBest.col};border:1.5px solid ${rBest.col}">MELHOR: ${rBest.n}</span>
    </div>
    <div class="met-sum">${sumHtml}</div>
    <div class="met-grid">${cardsHtml}</div>
    <div style="display:flex;gap:8px;width:100%;margin-top:2px;flex-wrap:wrap">
      <button style="flex:1;min-width:120px;padding:10px;background:#24344a;color:#dce6f0" onclick="$('metov').style.display='none';if($('shop').style.display==='flex')renderShop()">COLETAR TUDO</button>
      ${freeM>=2?`<button style="flex:1;min-width:150px;padding:10px;background:linear-gradient(180deg,#55ff99,#25cc6e);color:#04180c" onclick="openMeteorChamber(true,${freeM})">ABRIR TODOS GRÁTIS (${freeM}x)</button>`:
        freeM===1?`<button style="flex:1;min-width:140px;padding:10px;background:#55ff99;color:#04180c" onclick="openMeteorChamber(true,1)">ABRIR GRÁTIS (1)</button>`:
        `<button style="flex:1;min-width:150px;padding:10px;background:${canBuy?'linear-gradient(180deg,#ffd34a,#d9822b)':'#1a222d'};color:${canBuy?'#140a00':'#6f8296'}" ${canBuy?'':'disabled'} onclick="openMeteorChamber(false,${nextQ})">${IC.cr} ABRIR ${nextQ}x (${nextCost} LM)</button>`}
    </div>
  </div>`;
}
function rollMeteorReward(rarIdx){
  SV.titles=SV.titles||[];SV.packs=SV.packs||{};SV.vsk=SV.vsk||['helios'];
  const grantTitle=(nm,dupNe)=>{
    if(SV.titles.includes(nm)){SV.ne=(SV.ne||0)+dupNe;return {kind:'ne',amt:dupNe,isDup:true,art:IC.ne,title:`+${dupNe} NE`,shortDesc:`Dup: ${nm}`,desc:`Título "${nm}" repetido — convertido em +${dupNe} NE!`}}
    SV.titles.push(nm);SV.title=nm;
    return {kind:'title',amt:1,isDup:false,art:IC.star,title:`Título: ${nm}`,shortDesc:'Novo Título',desc:'Título exclusivo equipado no seu perfil do Ranking!'};
  };
  const grantSkin=(hex,nm,dupNe)=>{
    if(SV.sk.includes(hex)){SV.ne=(SV.ne||0)+dupNe;return {kind:'ne',amt:dupNe,isDup:true,art:IC.ne,title:`+${dupNe} NE`,shortDesc:`Dup: ${nm}`,desc:`Traje "${nm}" repetido — convertido em +${dupNe} NE!`}}
    SV.sk.push(hex);SV.eq=hex;applyEquippedSkin();
    return {kind:'skin',amt:1,isDup:false,art:shopSuitSVG(hex),title:`Traje: ${nm}`,shortDesc:'Novo Traje',desc:'Skin de traje espacial desbloqueada e equipada!'};
  };
  const grantVeh=(id,dupNe)=>{
    const vk=VSK.find(x=>x.id===id);if(!vk){SV.ne=(SV.ne||0)+dupNe;return {kind:'ne',amt:dupNe,isDup:true,art:IC.ne,title:`+${dupNe} NE`,shortDesc:'Reembolso NE',desc:'Núcleos Estelares creditados!'}}
    if(SV.vsk.includes(id)){SV.ne=(SV.ne||0)+dupNe;return {kind:'ne',amt:dupNe,isDup:true,art:IC.ne,title:`+${dupNe} NE`,shortDesc:`Dup: ${vk.name}`,desc:`Pintura "${vk.name}" repetida — convertida em +${dupNe} NE!`}}
    SV.vsk.push(id);SV.veq=id;vehCol=vk.hull;applyVehTheme();
    return {kind:'vskin',amt:1,isDup:false,art:vehSkinSVG(vk),title:`Veículos: ${vk.name}`,shortDesc:'Nova Pintura',desc:'Skin desbloqueada e aplicada no Rover, Mech TITÃ-9 e Hoverbike!'};
  };
  if(rarIdx===4){
    const p=Math.random();
    if(p<.40)return grantVeh('cosmic_star',35);
    if(p<.65)return grantTitle('SENHOR DOS METEOROS',35);
    if(p<.85)return Math.random()<.5?grantSkin('pulse','Espectro da Cratera (3D)',35):grantSkin('#ff2e63','Cósmico Mítico',35);
    SV.ne=(SV.ne||0)+60;
    return {kind:'ne',amt:60,isDup:false,art:IC.ne,title:'+60 NE',shortDesc:'Prêmio Mítico',desc:'Prêmio Mítico Supremo de Núcleos Estelares!'};
  }
  if(rarIdx===3){
    const p=Math.random();
    if(p<.42)return grantVeh(Math.random()<.5?'apollo_nasa':'obsidian_neon',22);
    if(p<.64)return grantTitle('LENDA DE KERBEROS',22);
    if(p<.84){const prem=SK.filter(k=>k[3]==='ne'&&k[0]!=='apollo');const pick=prem[Math.floor(Math.random()*prem.length)];if(pick)return grantSkin(pick[0],pick[1],22)}
    const ne=30+Math.floor(Math.random()*11);SV.ne=(SV.ne||0)+ne;
    return {kind:'ne',amt:ne,isDup:false,art:IC.ne,title:`+${ne} NE`,shortDesc:'Pacote Lendário',desc:'Pacote Lendário de Núcleos Estelares!'};
  }
  if(rarIdx===2){
    const p=Math.random();
    if(p<.40)return grantVeh(Math.random()<.5?'crimson_ops':'solar_gold',14);
    if(p<.62){const rT=['CAÇADOR LUNAR','PILOTO ORBITAL','ESPECTRO DE AÇO'];return grantTitle(rT[Math.floor(Math.random()*rT.length)],14)}
    if(p<.82){const lmSk=SK.filter(k=>k[3]==='cr'&&k[0]!=='#f2f2f2');const pick=lmSk[Math.floor(Math.random()*lmSk.length)];if(pick)return grantSkin(pick[0],pick[1],14)}
    const ne=15+Math.floor(Math.random()*8);SV.ne=(SV.ne||0)+ne;
    return {kind:'ne',amt:ne,isDup:false,art:IC.ne,title:`+${ne} NE`,shortDesc:'Núcleos Épicos',desc:'Núcleos Estelares Épicos adicionados à sua conta!'};
  }
  if(rarIdx===1){
    const p=Math.random();
    if(p<.26)return grantVeh('cryo_azure',10);
    if(p<.52){const ne=8+Math.floor(Math.random()*5);SV.ne=(SV.ne||0)+ne;return {kind:'ne',amt:ne,isDup:false,art:IC.ne,title:`+${ne} NE`,shortDesc:'Núcleos Raros',desc:'Núcleos Estelares Raros extraídos do meteoro!'}}
    if(p<.76){addPassXP(150);return {kind:'xp',amt:150,isDup:false,art:IC.star,title:'+150 XP Passe',shortDesc:'Avanço Passe',desc:'Progresso direto no seu Passe Helios!'}}
    const lm=150+Math.floor(Math.random()*91);SV.cr+=lm;
    return {kind:'cr',amt:lm,isDup:false,art:IC.cr,title:`+${lm} LM`,shortDesc:'Lúmens Raros',desc:'Reserva rara de Lúmens encontrada!'};
  }
  if(Math.random()<.45){
    const k=Math.random()<.5?'scrap':'ammo';
    SV.packs[k]=(SV.packs[k]||0)+1;
    return {kind:k==='scrap'?'pack_scrap':'pack_ammo',amt:1,isDup:false,art:k==='scrap'?IC.scrap:IC.wpn,title:k==='scrap'?'+1 Kit Sucata':'+1 Kit Combate',shortDesc:'Estoque de Kits',desc:'Guardado no seu estoque — escolha quantos levar antes da partida!'};
  }
  const lm=80+Math.floor(Math.random()*51);SV.cr+=lm;
  return {kind:'cr',amt:lm,isDup:false,art:IC.cr,title:`+${lm} LM`,shortDesc:'Lúmens',desc:'Lúmens recuperados do meteoro lunar.'};
}
function renderMeteorsTab(){
  const mxBuy=getMetMaxBuy(),qty=getMetQty(),cost=qty*MET_UNIT_PRICE,canM=mxBuy>=1;
  const freeM=getFreePassMeteors(),turbo=!!SV.metTurbo;
  return `<div class="ssec"><span>Câmara de Meteoros Lunares 2.0</span><span style="opacity:.7">Lote até 20x · Modo Turbo</span></div>
  <div class="sh-feat" style="border-color:#4fd1ff;border-left-color:#c66bff">
    <div class="sh-feat-art" style="border-color:#4fd1ff;background:radial-gradient(circle,#182d4a,#060b14)">${meteorBoxSVG(2,2)}</div>
    <div style="text-align:left">
      <span class="sh-badge" style="background:#1c2d48;color:#7fe8ff;border:1px solid #4fd1ff">COMUM → RARO → ÉPICO → LENDÁRIO → MÍTICO</span>
      <div style="font-size:16px;font-weight:900;color:#eef4fa;letter-spacing:.6px">Meteoro Lunar Misterioso</div>
      <div style="font-size:11.5px;color:#b8cde2;line-height:1.45;margin-top:3px">Abra 1 por vez (4 toques) ou em lote até <b>20x</b>! Dropa Lúmens, Núcleos Estelares, XP do Passe, Kits, Títulos e Skins de Traje &amp; Veículos.</div>
      <div style="margin-top:6px;font-family:var(--mono);font-size:11px;color:#55ff99">✔ Duplicatas viram NE automaticamente (somadas na grade de lote)!</div>
    </div>
    <div class="sh-feat-cta met-ctrl-box">
      <div class="met-qty-row">
        <span style="font-size:10px;color:#8fa6bd;font-weight:800">QTD</span>
        <div style="display:flex;align-items:center;gap:4px">
          <button onclick="setMetQty(${qty-1},false)" ${qty<=1?'disabled':''}>-</button>
          <span class="met-qty-val">${qty}x</span>
          <button onclick="setMetQty(${qty+1},false)" ${qty>=Math.max(1,mxBuy)?'disabled':''}>+</button>
          <button class="maxb" onclick="setMetQty(0,true)" ${mxBuy<=1?'disabled':''}>MÁX</button>
        </div>
      </div>
      <button class="met-turbo-btn ${turbo?'on':''}" onclick="toggleMetTurbo()">
        <span>⚡ MODO TURBO</span>
        <span class="met-turbo-pill">${turbo?'ON':'OFF'}</span>
      </button>
      ${freeM>=2?`<button style="width:100%;padding:10px 12px;background:linear-gradient(180deg,#55ff99,#25cc6e);color:#04180c" onclick="openMeteorChamber(true,${freeM})">ABRIR TODOS GRÁTIS (${freeM}x)</button>`:
        freeM===1?`<button style="width:100%;padding:10px 12px;background:linear-gradient(180deg,#55ff99,#25cc6e);color:#04180c" onclick="openMeteorChamber(true,1)">ABRIR GRÁTIS (1)</button>`:''}
      <button style="width:100%;padding:11px 12px;background:${canM?'linear-gradient(180deg,#ffd34a,#d9822b)':'#1a222d'};color:${canM?'#140a00':'#6f8296'}" ${canM?'':'disabled'} onclick="openMeteorChamber(false,${qty})">${IC.cr} ABRIR ${qty}x (${cost} LM)</button>
    </div>
  </div>
  <div class="ssec"><span>O que pode vir em cada Raridade</span><span style="opacity:.7">Inclui Skins de Veículos!</span></div>
  <div class="sgrid">
    <div class="scard" style="border-color:#9aa8ba"><div><b style="color:#cfdbe8">Comum</b><small>80–130 Lúmens (LM) ou +1 Kit de Suprimentos (Sucata/Munição).</small></div></div>
    <div class="scard" style="border-color:#4fd1ff"><div><b style="color:#4fd1ff">Raro</b><small>150–240 LM, +8–12 NE, +150 XP do Passe ou <b>Veículos: Ciano Criogênico</b>.</small></div></div>
    <div class="scard" style="border-color:#c66bff"><div><b style="color:#c66bff">Épico</b><small>+15–22 NE, Títulos Raros, Skins de Traje ou <b>Veículos: Carmesim Tático / Dourado Solar</b>.</small></div></div>
    <div class="scard" style="border-color:#ffd34a"><div><b style="color:#ffd34a">Lendário</b><small>+30–40 NE, Títulos Lendários, Trajes Premium ou <b>Veículos: Apollo NASA / Obsidiana Neon</b>.</small></div></div>
    <div class="scard" style="border-color:#ff3b6b;grid-column:1/-1"><div><b style="color:#ff5a85">MÍTICO (Supremo)</b><small>+60 NE, Título <b>SENHOR DOS METEOROS</b>, Traje Cósmico ou <b>Veículos: Cósmico Estelar (Exclusivo!)</b>.</small></div></div>
  </div>
  ${(SV.titles&&SV.titles.length)?`<div class="ssec" style="margin-top:6px"><span>Seus Títulos Desbloqueados</span><span style="opacity:.7">${SV.titles.length} títulos</span></div>
  <div class="sgrid">`+SV.titles.map(tt=>{
    const eqT=SV.title===tt;
    return `<div class="scard ${eqT?'dn':'ok'}"><div class="sh"><b style="color:#ffd34a">${tt}</b><span class="btag ${eqT?'dn':'ok'}">${eqT?'ATIVO':'Equipar'}</span></div><button style="width:100%;padding:7px;font-size:11px" ${eqT?'disabled':''} onclick="SV.title='${tt.replace(/'/g,"\\'")}';saveShop();snd(740,.1,'sine',.08,1120);renderShop()">${eqT?IC.chk+' Equipado':'Equipar Título'}</button></div>`;
  }).join('')+`</div>`:''}`;
}
renderOvKits();

// =========================================================================
// === v64.35: EXTRATOR OFFLINE DA ESTAÇÃO HELIOS-9 (ATÉ 12h ACUMULADAS) ===
// =========================================================================
var EXT_MAX_MS = 12 * 3600 * 1000;
var EXT_BASE_RATE = 12;
var EXT_STEP_RATE = 3;
var EXT_MAX_RATE = 45;
var _extUiSig = '';
var _extPopTimer = null;

function getOfflineExtRate(){
  const medProfile = Object.keys(SV.medals || {}).filter(k => SV.medals[k]).length;
  const medAch = Object.keys(SV.ach || {}).filter(k => SV.ach[k]).length;
  const rankActs = Math.max(0, ((SV.rkStats && SV.rkStats.acts) ? SV.rkStats.acts : 1) - 1);
  const runActs = (typeof getCurrentActNum === 'function') ? Math.max(0, getCurrentActNum() - 1) : 0;
  const sagaDone = ((typeof sagaEnding !== 'undefined' && sagaEnding) || (typeof finalBossDead !== 'undefined' && finalBossDead) || (SV.rkStats && SV.rkStats.wins > 0)) ? 1 : 0;
  const actsDone = Math.min(6, Math.max(rankActs, runActs) + sagaDone);
  const totalBonusSteps = medProfile + medAch + actsDone;
  return Math.min(EXT_MAX_RATE || 45, (EXT_BASE_RATE || 12) + totalBonusSteps * (EXT_STEP_RATE || 3));
}

function getOfflineExtState(){
  const now = Date.now();
  if(typeof SV.extLastTs !== 'number' || !Number.isFinite(SV.extLastTs) || SV.extLastTs <= 0){
    SV.extLastTs = now;
    saveShop();
  }else if(SV.extLastTs > now){
    // Proteção contra relógio adiantado/futuro
    SV.extLastTs = now;
    saveShop();
  }
  const maxMs = EXT_MAX_MS || (12 * 3600 * 1000);
  const elapsedMs = Math.max(0, Math.min(maxMs, now - SV.extLastTs));
  const rate = getOfflineExtRate();
  const cap = rate * 12;
  const lm = Math.min(cap, Math.floor((elapsedMs / 3600000) * rate));
  const pct = Math.min(100, (elapsedMs / maxMs) * 100);
  return {lm, cap, rate, pct, elapsedMs, ready: lm >= 10};
}

function updOfflineExtractorUI(force){
  const card = $('extcard');
  if(!card) return;
  const st = getOfflineExtState();
  const sig = `${st.lm}|${st.cap}|${st.rate}|${Math.round(st.pct)}|${st.ready?1:0}`;
  if(!force && sig === _extUiSig) return;
  _extUiSig = sig;
  card.classList.toggle('ready', st.ready);
  if($('ext_rate')) $('ext_rate').textContent = `+${st.rate} LM/h`;
  if($('ext_amt')) $('ext_amt').textContent = st.lm;
  if($('ext_cap')) $('ext_cap').textContent = `/ ${st.cap} LM`;
  if($('ext_fill')) $('ext_fill').style.width = st.pct.toFixed(1) + '%';
  const btn = $('ext_btn');
  if(btn){
    btn.disabled = st.lm < 1;
    btn.classList.toggle('has', st.lm >= 1 && !st.ready);
    btn.classList.toggle('ready', st.ready);
  }
}

function collectOfflineExtractor(){
  const st = getOfflineExtState();
  if(st.lm < 1){
    snd(220, .08, 'sine', .05, 160);
    return;
  }
  SV.cr = (SV.cr || 0) + st.lm;
  SV.extLastTs = Date.now();
  saveShop();
  updMenuCurrencyBtns();
  updOfflineExtractorUI(true);
  snd(760, .14, 'sine', .12, 1280);
  setTimeout(() => snd(1040, .2, 'sine', .1, 1580), 90);
  const pop = $('ext_pop');
  if(pop){
    pop.textContent = `+${st.lm} LM!`;
    pop.classList.add('show');
    clearTimeout(_extPopTimer);
    _extPopTimer = setTimeout(() => pop.classList.remove('show'), 1500);
  }
}

(() => {
  updOfflineExtractorUI(true);
  setInterval(() => {
    if(!playing && $('ov') && $('ov').style.display !== 'none') updOfflineExtractorUI(false);
  }, 15000);
})();



// === v64.18: SKINS DE VEÍCULOS (ROVER, MECH TITÃ-9 & HOVERBIKE) ===
const VSK=[
  {id:'helios',name:'Padrão Helios',rcol:'#cfdbe8',hull:'#d97324',trim:'#263242',neon:'#4fd1ff',em:0x180a00,ei:.12,met:.62,rou:.30,price:0,cur:'cr',desc:'Pintura industrial clássica da Estação Helios-9.'},
  {id:'cryo_azure',name:'Ciano Criogênico',rcol:'#4fd1ff',hull:'#2898d8',trim:'#0d243a',neon:'#66f0ff',em:0x0a3a58,ei:.28,met:.72,rou:.22,price:250,cur:'cr',desc:'Revestimento glacial metálico com neon gelo (ou Meteoro Raro).'},
  {id:'crimson_ops',name:'Carmesim Tático',rcol:'#c66bff',hull:'#b81e28',trim:'#1a1216',neon:'#ff5a40',em:0x42080c,ei:.25,met:.78,rou:.24,price:350,cur:'cr',desc:'Blindagem vermelho-escarlate de assalto (ou Meteoro Épico).'},
  {id:'solar_gold',name:'Dourado Solar',rcol:'#c66bff',hull:'#f5b942',trim:'#3b2208',neon:'#ffd34a',em:0x4a2800,ei:.26,met:.90,rou:.16,price:400,cur:'cr',desc:'Liga dourada espelhada de alta refletividade (ou Meteoro Épico).'},
  {id:'apollo_nasa',name:'Apollo NASA (Beta)',rcol:'#ffd34a',hull:'#eef3f8',trim:'#c92a2a',neon:'#ffc233',em:0x121822,ei:.14,met:.36,rou:.42,price:20,cur:'ne',desc:'Exclusiva Beta até 18/12 — branco espacial com faixas vermelhas.'},
  {id:'obsidian_neon',name:'Obsidiana Neon',rcol:'#ffd34a',hull:'#1a142c',trim:'#2f1b52',neon:'#c66bff',em:0x380b66,ei:.42,met:.85,rou:.18,price:0,cur:'pass',desc:'Furtivo negro-obsidiana do Passe Elite Nv 12 ou Meteoro Lendário.'},
  {id:'cosmic_star',name:'Cósmico Estelar',rcol:'#ff5a85',hull:'#15223a',trim:'#f5b942',neon:'#4fd1ff',em:0x0e2855,ei:.38,met:.88,rou:.16,price:0,cur:'myth',desc:'Pintura Mítica Suprema — exclusiva do Meteoro Mítico!'}
];
SV.vsk=SV.vsk||['helios'];
SV.veq=SV.veq||'helios';
function getEqVehSkin(){return VSK.find(v=>v.id===(SV.veq||'helios'))||VSK[0]}
function vehSkinSVG(vk){
  return `<svg viewBox="0 0 64 44" style="width:54px;height:38px">
    <rect x="8" y="16" width="48" height="14" rx="4" fill="${vk.hull}" stroke="${vk.trim}" stroke-width="2"/>
    <polygon points="16,16 24,8 44,8 50,16" fill="${vk.trim}" stroke="${vk.neon}" stroke-width="1.5"/>
    <rect x="12" y="21" width="40" height="3" rx="1.5" fill="${vk.neon}"/>
    <circle cx="18" cy="32" r="6" fill="#18202c" stroke="${vk.neon}" stroke-width="1.6"/>
    <circle cx="46" cy="32" r="6" fill="#18202c" stroke="${vk.neon}" stroke-width="1.6"/>
  </svg>`;
}
function buyVehSkin(idx){
  const vk=VSK[idx];if(!vk)return;
  SV.vsk=SV.vsk||['helios'];
  if(!SV.vsk.includes(vk.id)){
    if(vk.cur==='pass'||vk.cur==='myth')return;
    if(vk.id==='apollo_nasa'&&!isApolloAvailable())return;
    if(vk.cur==='ne'){if((SV.ne||0)<vk.price)return;SV.ne-=vk.price}
    else{if(SV.cr<vk.price)return;SV.cr-=vk.price}
    SV.vsk.push(vk.id);
    snd(860,.25,'sine',.13,1520);
  }else snd(680,.1,'sine',.09,1020);
  SV.veq=vk.id;vehCol=vk.hull;
  applyVehTheme();saveShop();renderShop();
}


// === v64.19: SISTEMA DE MAESTRIA DE ARMAS (11 ARMAS) & COLEÇÕES ===
const MAST_TIERS=[
  {id:'none',n:'Padrão',req:0,rcol:'#9aa8ba',shot:null},
  {id:'steel',n:'Aço Polido',req:30,rcol:'#cfe8ff',shot:0x7fe8ff,rw:'+100 LM'},
  {id:'gold',n:'Ouro Solar',req:80,rcol:'#ffd34a',shot:0xffd34a,rw:'+10 NE'},
  {id:'dark',n:'Matéria Escura',req:160,rcol:'#c66bff',shot:0xd844ff,rw:'+1 Meteoro'},
  {id:'cosmic',n:'Pulso Cósmico',req:-1,rcol:'#ff66cc',shot:0x4fd1ff,rw:'+30 NE + Título'}
];
SV.wKills=SV.wKills||{};
SV.wCamo=SV.wCamo||{};
SV.wMastClaim=SV.wMastClaim||{};
SV.colClaimed=SV.colClaimed||{};
SV.bonusMeteors=SV.bonusMeteors||0;

function _saveOrigWpnMats(list){
  if(!list)return;
  list.forEach(w=>{
    if(!w)return;
    w.traverse(ch=>{
      if(ch.isMesh&&ch.material&&!ch.userData._origSaved){
        ch.material=ch.material.clone();
        ch.userData._origSaved=1;
        ch.userData.orig={
          col:ch.material.color?ch.material.color.getHex():0xffffff,
          em:ch.material.emissive?ch.material.emissive.getHex():0,
          ei:ch.material.emissiveIntensity||0,
          met:ch.material.metalness!==undefined?ch.material.metalness:.5,
          rou:ch.material.roughness!==undefined?ch.material.roughness:.4,
          isBasic:!!ch.material.isMeshBasicMaterial
        };
      }
    });
  });
}
_saveOrigWpnMats(wpnMeshes);
_saveOrigWpnMats(fpWeapons);

function hasCosmicMastery(){
  let g=0,d=0;
  for(let i=0;i<WP.length;i++){const k=SV.wKills[i]||0;if(k>=80)g++;if(k>=160)d++}
  return g>=5||d>=3;
}
function isCamoUnlocked(wi,cid){
  if(cid==='none')return true;
  if(cid==='cosmic')return hasCosmicMastery();
  const t=MAST_TIERS.find(x=>x.id===cid);
  return t?(SV.wKills[wi]||0)>=t.req:false;
}
function applyCamoToMesh(obj,camoId,tAnim){
  if(!obj)return;
  obj.traverse(ch=>{
    if(!ch.isMesh||!ch.material||!ch.userData.orig)return;
    const o=ch.userData.orig,m=ch.material;
    if(!camoId||camoId==='none'){
      m.color.setHex(o.col);
      if(m.emissive){m.emissive.setHex(o.em);m.emissiveIntensity=o.ei}
      if(m.metalness!==undefined){m.metalness=o.met;m.roughness=o.rou}
      return;
    }
    const isGlow=o.isBasic||o.ei>=.7;
    if(camoId==='steel'){
      if(isGlow){m.color.setHex(0x7fe8ff);if(m.emissive){m.emissive.setHex(0x4fd1ff);m.emissiveIntensity=1.0}}
      else{m.color.setHex(0xdce6f2);if(m.emissive){m.emissive.setHex(0x16283c);m.emissiveIntensity=.14}if(m.metalness!==undefined){m.metalness=.95;m.roughness=.14}}
    }else if(camoId==='gold'){
      if(isGlow){m.color.setHex(0xfff0a8);if(m.emissive){m.emissive.setHex(0xffaa00);m.emissiveIntensity=1.15}}
      else{m.color.setHex(0xf5bd38);if(m.emissive){m.emissive.setHex(0x5c3400);m.emissiveIntensity=.24}if(m.metalness!==undefined){m.metalness=.95;m.roughness=.15}}
    }else if(camoId==='dark'){
      if(isGlow){m.color.setHex(0xe599ff);if(m.emissive){m.emissive.setHex(0xc644ff);m.emissiveIntensity=1.35}}
      else{m.color.setHex(0x180a28);if(m.emissive){m.emissive.setHex(0x7a18cc);m.emissiveIntensity=.52}if(m.metalness!==undefined){m.metalness=.85;m.roughness=.2}}
    }else if(camoId==='cosmic'){
      const h=((tAnim||0)*.22)%1;
      const c1=new THREE.Color().setHSL(h,.9,.55),c2=new THREE.Color().setHSL((h+.18)%1,1,.62);
      if(isGlow){m.color.copy(c2);if(m.emissive){m.emissive.copy(c2);m.emissiveIntensity=1.45}}
      else{m.color.setHex(0x141a32);if(m.emissive){m.emissive.copy(c1);m.emissiveIntensity=.65}if(m.metalness!==undefined){m.metalness=.92;m.roughness=.15}}
    }
  });
}
function applyAllWpnMastery(){
  for(let i=0;i<WP.length;i++){
    const cid=(SV.wCamo&&SV.wCamo[i])||'none';
    applyCamoToMesh(wpnMeshes[i],cid,tm);
    applyCamoToMesh(fpWeapons[i],cid,tm);
  }
}
function updCosmicMastery(tAnim){
  if(SV.wCamo&&SV.wCamo[wpn]==='cosmic'){
    applyCamoToMesh(wpnMeshes[wpn],'cosmic',tAnim);
    applyCamoToMesh(fpWeapons[wpn],'cosmic',tAnim);
  }
}
function equipWpnCamo(wi,cid){
  if(!isCamoUnlocked(wi,cid))return;
  SV.wCamo=SV.wCamo||{};
  SV.wCamo[wi]=cid;
  applyCamoToMesh(wpnMeshes[wi],cid,tm);
  applyCamoToMesh(fpWeapons[wi],cid,tm);
  saveShop();snd(740,.14,'sine',.1,1180);
  if($('shop')&&$('shop').style.display==='flex'&&shopTab==='mastery')renderShop();
}
function addWpnMasteryKill(wi){
  if(wi===undefined||wi<0||wi>=WP.length)return;
  SV.wKills=SV.wKills||{};SV.wMastClaim=SV.wMastClaim||{};
  const nk=(SV.wKills[wi]||0)+1;
  SV.wKills[wi]=nk;
  const checkTier=(tid,req,cb,lbl)=>{
    const key=wi+'_'+tid;
    if(nk>=req&&!SV.wMastClaim[key]){
      SV.wMastClaim[key]=1;cb();
      snd(880,.35,'sine',.14,1580);
      showLog(`<b style="color:#ffd34a">MAESTRIA DESBLOQUEADA!</b> ${WP[wi]} alcançou <b>${lbl}</b>!`);
    }
  };
  checkTier('steel',30,()=>{SV.cr+=100},'Aço Polido (+100 LM)');
  checkTier('gold',80,()=>{SV.ne=(SV.ne||0)+10},'Ouro Solar (+10 NE)');
  checkTier('dark',160,()=>{SV.bonusMeteors=(SV.bonusMeteors||0)+1},'Matéria Escura (+1 Meteoro Grátis!)');
  if(hasCosmicMastery()&&!SV.wMastClaim.cosmic_all){
    SV.wMastClaim.cosmic_all=1;SV.ne=(SV.ne||0)+30;
    SV.titles=SV.titles||[];if(!SV.titles.includes('MESTRE DO ARSENAL'))SV.titles.push('MESTRE DO ARSENAL');
    SV.title='MESTRE DO ARSENAL';
    snd(960,.5,'sine',.16,1760);
    showLog('<b style="color:#ff66cc">PULSO CÓSMICO LIBERADO!</b> Você se tornou <b>MESTRE DO ARSENAL</b> (+30 NE e camuflagem animada em todas as 11 armas)!');
  }
  saveShop();
}

function renderMasteryTab(){
  let gCnt=0,dCnt=0;
  for(let i=0;i<WP.length;i++){const k=SV.wKills[i]||0;if(k>=80)gCnt++;if(k>=160)dCnt++}
  const cosOn=hasCosmicMastery();
  const top=`<div class="sh-feat" style="grid-template-columns:1fr auto;border-color:${cosOn?'#ff66cc':'#4fd1ff'}">
    <div style="text-align:left">
      <span class="sh-badge" style="background:${cosOn?'#ff66cc':'#23344d'};color:${cosOn?'#140418':'#9ff8ff'}">${cosOn?'MESTRE DO ARSENAL LIBERADO':'MAESTRIA SUPREMA · PULSO CÓSMICO'}</span>
      <div style="font-size:15px;font-weight:900;color:#fff">Camuflagem Animada Pulso Cósmico</div>
      <div style="font-size:11px;color:#b2c4d6;margin-top:3px">Conquiste <b>Ouro Solar em 5 armas</b> (${gCnt}/5) ou <b>Matéria Escura em 3 armas</b> (${dCnt}/3) jogando para liberar a camuflagem animada + Título <b>MESTRE DO ARSENAL</b> + 30 NE!</div>
    </div>
    <div style="font-family:var(--mono);font-size:11px;font-weight:900;color:${cosOn?'#55ff99':'#ffd34a'}">${cosOn?'DESBLOQUEADA':'EM PROGRESSO'}</div>
  </div>`;
  const grid=`<div class="ssec"><span>Maestria das 11 Armas (Desbloqueie fazendo abates!)</span><span>30 · 80 · 160 abates</span></div><div class="sgrid">`+
  WP.map((nm,i)=>{
    const k=SV.wKills[i]||0,eq=(SV.wCamo&&SV.wCamo[i])||'none';
    const nxt=k<30?30:k<80?80:160,pct=Math.min(100,Math.round(k/nxt*100));
    const stLbl=k>=160?'MATÉRIA ESCURA':k>=80?'OURO SOLAR':k>=30?'AÇO POLIDO':'INICIANTE';
    return `<div class="scard ${k>=160?'dn':k>=30?'ok':''}">
      <div>
        <div class="sh"><b>${nm}</b><span class="btag ${k>=160?'dn':k>=30?'ok':'lk'}">${k} abates</span></div>
        <small style="color:#9cc2e6">Nível: <b style="color:#ffd34a">${stLbl}</b> · Próxima meta: ${Math.min(k,nxt)}/${nxt}</small>
        <div class="mc-bar"><i style="width:${pct}%"></i></div>
      </div>
      <div class="mc-camos">
        ${MAST_TIERS.map(t=>{
          const unl=isCamoUnlocked(i,t.id),on=eq===t.id;
          return `<button class="mc-btn ${t.id==='cosmic'?'cos':''} ${on?'on':''}" ${unl?'':'disabled'} onclick="equipWpnCamo(${i},'${t.id}')">${t.n}</button>`;
        }).join('')}
      </div>
    </div>`;
  }).join('')+`</div>`;
  return top+grid;
}

// === COLEÇÕES / ÁLBUNS DE SKINS ===
const COLLECTIONS=[
  {
    id:'volcanic',name:'Forja Vulcânica',col:'#ff6622',
    rwDesc:'+2 Meteoros Lunares Grátis + Título SENHOR DA LAVA',
    items:[
      {lbl:'Traje 3D: Guardião de Magma',ok:()=>SV.sk.includes('magma')},
      {lbl:'Veículos: Carmesim Tático',ok:()=>(SV.vsk||[]).includes('crimson_ops')},
      {lbl:'Lança-Chamas: Aço Polido (30 abates)',ok:()=>(SV.wKills[3]||0)>=30},
      {lbl:'Martelo Grav.: Aço Polido (30 abates)',ok:()=>(SV.wKills[7]||0)>=30}
    ],
    claim:()=>{SV.bonusMeteors=(SV.bonusMeteors||0)+2;SV.titles=SV.titles||[];if(!SV.titles.includes('SENHOR DA LAVA'))SV.titles.push('SENHOR DA LAVA');SV.title='SENHOR DA LAVA'}
  },
  {
    id:'cryo',name:'Protocolo Criogênico',col:'#4fd1ff',
    rwDesc:'+25 Núcleos Estelares (NE) + Título ZERO ABSOLUTO',
    items:[
      {lbl:'Traje 3D: Explorador Polar MK-II',ok:()=>SV.sk.includes('cryo')},
      {lbl:'Veículos: Ciano Criogênico',ok:()=>(SV.vsk||[]).includes('cryo_azure')},
      {lbl:'Escopeta: Aço Polido (30 abates)',ok:()=>(SV.wKills[1]||0)>=30},
      {lbl:'Canhão Solar: Aço Polido (30 abates)',ok:()=>(SV.wKills[8]||0)>=30}
    ],
    claim:()=>{SV.ne=(SV.ne||0)+25;SV.titles=SV.titles||[];if(!SV.titles.includes('ZERO ABSOLUTO'))SV.titles.push('ZERO ABSOLUTO');SV.title='ZERO ABSOLUTO'}
  },
  {
    id:'abyss',name:'Abismo do Pulso',col:'#c66bff',
    rwDesc:'+3 Meteoros Lunares Grátis + Título ARAUTO DO PULSO',
    items:[
      {lbl:'Traje 3D: Espectro da Cratera',ok:()=>SV.sk.includes('pulse')},
      {lbl:'Veículos: Obsidiana Neon',ok:()=>(SV.vsk||[]).includes('obsidian_neon')},
      {lbl:'Buraco Negro: Aço Polido (30 abates)',ok:()=>(SV.wKills[6]||0)>=30},
      {lbl:'Canhão Fenda: Aço Polido (30 abates)',ok:()=>(SV.wKills[10]||0)>=30}
    ],
    claim:()=>{SV.bonusMeteors=(SV.bonusMeteors||0)+3;SV.titles=SV.titles||[];if(!SV.titles.includes('ARAUTO DO PULSO'))SV.titles.push('ARAUTO DO PULSO');SV.title='ARAUTO DO PULSO'}
  },
  {
    id:'beta_legends',name:'Lendas da Beta (até 18/12)',col:'#ffd34a',
    rwDesc:'+50 Núcleos Estelares (NE) + Título COLECIONADOR BETA',
    items:[
      {lbl:'Traje 3D: Pioneiro Apollo (NASA)',ok:()=>SV.sk.includes('apollo')},
      {lbl:'Traje 3D: Comandante Estelar',ok:()=>SV.sk.includes('nova')},
      {lbl:'Veículos: Apollo NASA (Beta)',ok:()=>(SV.vsk||[]).includes('apollo_nasa')},
      {lbl:'Todas as 6 Skins de Armas do Passe Beta',ok:()=>(SV.wsk||[]).length>=6}
    ],
    claim:()=>{SV.ne=(SV.ne||0)+50;SV.titles=SV.titles||[];if(!SV.titles.includes('COLECIONADOR BETA'))SV.titles.push('COLECIONADOR BETA');SV.title='COLECIONADOR BETA'}
  }
];
function claimCollection(id){
  const c=COLLECTIONS.find(x=>x.id===id);if(!c||SV.colClaimed[id])return;
  if(!c.items.every(it=>it.ok()))return;
  SV.colClaimed[id]=1;c.claim();
  saveShop();updMenuCurrencyBtns();snd(920,.45,'sine',.16,1720);
  showLog(`<b style="color:${c.col}">COLEÇÃO COMPLETA: ${c.name.toUpperCase()}!</b> Recompensa resgatada: ${c.rwDesc}`);
  renderShop();
}
function renderCollectionsTab(){
  return `<div class="ssec"><span>Álbum de Coleções Helios-9</span><span>Complete conjuntos para ganhar Meteoros, NE & Títulos!</span></div><div class="sgrid">`+
  COLLECTIONS.map(c=>{
    const done=c.items.filter(it=>it.ok()).length,tot=c.items.length,all=done>=tot,cl=!!SV.colClaimed[c.id];
    return `<div class="scard ${cl?'dn':all?'ok':''}" style="border-color:${cl?'#4cd97b':c.col}">
      <div>
        <div class="sh"><b style="color:${c.col}">${c.name}</b><span class="btag ${cl?'dn':all?'ok':'lk'}">${done}/${tot}</span></div>
        <small style="color:#ffd34a;margin-bottom:6px">Prêmio: ${c.rwDesc}</small>
        <div style="display:flex;flex-direction:column;gap:4px">
          ${c.items.map(it=>`<div class="col-item ${it.ok()?'ok':''}"><span>${it.lbl}</span><b>${it.ok()?'OK':'--'}</b></div>`).join('')}
        </div>
      </div>
      <button style="width:100%;padding:9px;font-size:11.5px;background:${cl?'#233040':all?c.col:'#1a222d'};color:${cl?'#8fa3b8':all?'#080c12':'#6f8296'}" ${all&&!cl?'':'disabled'} onclick="claimCollection('${c.id}')">${cl?IC.chk+' Prêmio Resgatado':all?'RESGATAR PRÊMIO DA COLEÇÃO':'Complete os '+tot+' itens acima'}</button>
    </div>`;
  }).join('')+`</div>`;
}
applyAllWpnMastery();
applyEquippedSkin();


// === v64.22: LOBBY 3D INTERATIVO + MODAL DE TECLAS LIMPO (SEM BARRA ATRAPALHANDO) ===
const EXP_META=[
  {nm:'PADRÃO',col:'#4fd1ff',ic:'<svg viewBox="0 0 24 24" fill="currentColor" style="color:#4fd1ff"><circle cx="12" cy="12" r="7"/></svg>'},
  {nm:'ECLIPSE (+50%)',col:'#c66bff',ic:'<svg viewBox="0 0 24 24" fill="currentColor" style="color:#c66bff"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>'},
  {nm:'GRAV. BAIXA (+40%)',col:'#55ff99',ic:'<svg viewBox="0 0 24 24" fill="currentColor" style="color:#55ff99"><path d="M12 2l6 8h-4v10h-4V10H6l6-8z"/></svg>'},
  {nm:'INVASÃO (+75%)',col:'#ff5a4a',ic:'<svg viewBox="0 0 24 24" fill="currentColor" style="color:#ff5a4a"><path d="M12 2L2 20h20L12 2zm-1 6h2v5h-2V8zm0 7h2v2h-2v-2z"/></svg>'}
];
function updModePickUI(){
  const m=EXP_META[expIdx]||EXP_META[0];
  if($('mode_nm'))$('mode_nm').textContent=m.nm;
  if($('mode_ic')){$('mode_ic').innerHTML=m.ic;$('mode_ic').style.borderColor=m.col}
  if($('modepick'))$('modepick').style.borderColor=m.col;
}
function cycleExpMode(){
  expIdx=(expIdx+1)%EXPS.length;
  updModePickUI();
  snd(540+expIdx*90,.09,'sine',.08,820+expIdx*90);
}
function openKeysModal(){
  if($('keysmodal'))$('keysmodal').style.display='flex';
  if(playing&&!paused)paused=true;
  snd(520,.08,'sine',.07,760);
}
function closeKeysModal(){
  if($('keysmodal'))$('keysmodal').style.display='none';
  if(playing&&!sysOpen&&!tmapOpen&&!cardOpen&&$('benchui').style.display!=='flex'&&$('menu').style.display!=='flex')paused=false;
  snd(420,.08,'sine',.06,280);
}
function updPcKeysBar(){
  const kh=$('keyhelpb');
  if(kh)kh.style.display=(!touch&&playing&&!takeoff&&!cine3d)?'inline-flex':'none';
}
(()=>{
  applyEquippedSkin();
  updModePickUI();
  updMenuCurrencyBtns();
  const kh=$('keyhelpb');
  if(kh&&!touch)setInterval(()=>{kh.style.display=(playing&&!takeoff&&!cine3d)?'inline-flex':'none'},500);
})();


// =========================================================================
// === v64.29: BÚSSOLA HORIZONTE + HUD MINIMALISTA + LOBBY 3D + ARMÁRIO 3D ===
// =========================================================================

// 1. MODO HUD MINIMALISTA
function applyMinHud(){
  document.body.classList.toggle('minhud', !!(SV && SV.minHud));
}
function toggleMinHud(){
  SV.minHud = !SV.minHud;
  applyMinHud();
  saveShop();
  snd(SV.minHud ? 760 : 520, .1, 'sine', .08, SV.minHud ? 1080 : 380);
  if(sysOpen && typeof renderPauseUI === 'function') renderPauseUI();
}

// 2. BÚSSOLA DE HORIZONTE NO TOPO (ESTILO APEX / SKYRIM)
let _cmpBuilt = false;
function initHorizonCompass(){
  const tr = $('cmptrack');
  if(!tr || _cmpBuilt) return;
  _cmpBuilt = true;
  // 24 divisões (cada 15° = 30px -> 360° = 720px), repetidas 3x para giro infinito sem corte!
  const labels = ['N','·','·','NE','·','·','E','·','·','SE','·','·','S','·','·','SW','·','·','W','·','·','NW','·','·'];
  let html = '';
  for(let rep=0; rep<3; rep++){
    for(let i=0; i<24; i++){
      const lb = labels[i];
      const cls = lb==='N' ? 'cmp-tk card n' : (lb!=='·' ? 'cmp-tk card' : 'cmp-tk');
      html += `<span class="${cls}">${lb}</span>`;
    }
  }
  tr.innerHTML = html;
}
function updHorizonCompass(tx, tz, label, distM){
  const bar = $('compassbar'), tr = $('cmptrack'), pin = $('cmppin'), lb = $('cmplbl');
  if(!bar) return;
  if(!playing || paused || takeoff || cine3d || window._wardOpen){
    bar.style.display = 'none';
    return;
  }
  initHorizonCompass();
  bar.style.display = 'flex';
  // Direção que a câmera está olhando: fwd = (-sin(yaw), -cos(yaw)); Norte = (0, -1) -> azimute 0..360°
  let deg = ((-yaw * 180 / Math.PI) % 360 + 360) % 360;
  const px = Math.round((720 + deg * 2 + 15) * 2) / 2;
  if(tr && px !== window._cmpPx){ window._cmpPx = px; tr.style.transform = `translate3d(${-px}px,0,0)`; }
  if(tx !== null && tz !== null && pin){
    const dx = tx - pos.x, dz = tz - pos.z;
    let tDeg = (Math.atan2(dx, -dz) * 180 / Math.PI + 360) % 360;
    let diff = ((tDeg - deg + 540) % 360) - 180;
    const clamped = Math.max(-75, Math.min(75, diff));
    const pct = (50 + (clamped / 75) * 44).toFixed(1);
    if(pin.style.display !== 'block') pin.style.display = 'block';
    if(pct !== window._cmpPinPct){ window._cmpPinPct = pct; pin.style.left = pct + '%'; }
    if(lb){
      const lSig = (label || '') + '|' + distM;
      if(lSig !== window._cmpLblSig){
        window._cmpLblSig = lSig;
        const clean = String(label || '').replace(/<[^>]+>/g, '');
        lb.textContent = clean ? `${clean} · ${distM}m` : '';
        lb.style.display = clean ? 'block' : 'none';
      }
    }
  }else{
    if(pin && pin.style.display !== 'none') pin.style.display = 'none';
    if(lb && lb.style.display !== 'none') lb.style.display = 'none';
  }
}

// 3. SISTEMA COMPLETO DE 3 PETS 3D (v64.30 — BIT-9 DRONE, NEBULA GATO ESPACIAL & LAIKA-9 CACHORRO ESPACIAL)
// Texturas procedurais das pelagens + sprite de coração
function _mkPetSpotTex(baseHex, spotHex){
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const x = cv.getContext('2d'); x.fillStyle = baseHex; x.fillRect(0,0,128,128);
  x.fillStyle = spotHex;
  [[18,20,8],[48,15,6],[90,28,10],[110,60,7],[30,65,9],[68,52,7],[98,92,9],[22,105,7],[62,105,10],[114,22,5],[8,78,6]].forEach(([sx,sy,sr])=>{x.beginPath();x.arc(sx,sy,sr,0,6.28);x.fill()});
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function _mkPetTabbyTex(baseHex, stripeHex){
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const x = cv.getContext('2d'); x.fillStyle = baseHex; x.fillRect(0,0,128,128);
  x.fillStyle = stripeHex;
  for(let i=0;i<8;i++) x.fillRect(0, i*16+2, 128, 5);
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const _petTexDalmatian = _mkPetSpotTex('#f2f4f8', '#1b2029');
const _petTexTabbyOr   = _mkPetTabbyTex('#ef8c2e', '#b85312');
const _petTexTabbyGr   = _mkPetTabbyTex('#8997a8', '#465263');
const _petHeartTex = (() => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 64;
  const x = cv.getContext('2d'); x.fillStyle = '#ff5a9d';
  x.beginPath(); x.moveTo(32,54);
  x.bezierCurveTo(10,38,6,18,19,12); x.bezierCurveTo(27,9,32,16,32,20);
  x.bezierCurveTo(32,16,37,9,45,12); x.bezierCurveTo(58,18,54,38,32,54);
  x.fill(); x.strokeStyle = '#ffd6ea'; x.lineWidth = 2.5; x.stroke();
  return new THREE.CanvasTexture(cv);
})();

const PET_CATALOG = {
  drone: {
    id:'drone', name:'Drone BIT-9', short:'BIT-9', role:'Ímã & Mineração',
    desc:'Puxa itens próximos (8,5m→14m) e acelera mineração (+10%→+25%).',
    skins: [
      {id:'helios', name:'Helios Padrão', hex:'#d9822b', body:0x2b394c, acc:0xd9822b, eye:0x4cd97b},
      {id:'gold',   name:'Dourado Solar', hex:'#ffd34a', body:0x241e14, acc:0xffd34a, eye:0xfff2a8},
      {id:'cryo',   name:'Criogênico',    hex:'#4fd1ff', body:0xe4f5ff, acc:0x4fd1ff, eye:0x9ff8ff},
      {id:'crater', name:'Cratera Pulso', hex:'#c66bff', body:0x1b0b2e, acc:0xc66bff, eye:0xff66ff},
      {id:'bio',    name:'Esmeralda Bio', hex:'#55ff99', body:0x102820, acc:0x55ff99, eye:0x9fffe0},
      {id:'crimson',name:'Carmesim Ops',  hex:'#ff3b30', body:0x261216, acc:0xff3b30, eye:0xff9a44}
    ]
  },
  cat: {
    id:'cat', name:'Gato NEBULA', short:'NEBULA', role:'Radar & Velocidade',
    desc:'Revela itens/veios de longe (+40m→+80m), dá +8%→+16% velocidade e se espreguiça na Base!',
    skins: [
      {id:'apollo_cat', name:'Laranja Apollo', hex:'#ef8c2e', fur:0xffffff, tex:_petTexTabbyOr, belly:0xfff1dc, suit:0xf2f5f9, trim:0xd9581e, eye:0x55ff99},
      {id:'cosmic_blk', name:'Preto Cósmico',  hex:'#241b35', fur:0x1a1724, tex:null, belly:0x322b44, suit:0x161229, trim:0xc66bff, eye:0xffd34a},
      {id:'siamese',    name:'Siamês Lunar',   hex:'#d8c2a4', fur:0xe8d9c0, tex:null, belly:0x5a4636, suit:0xe2f4ff, trim:0x4fd1ff, eye:0x4fd1ff},
      {id:'stellar_w',  name:'Branco Estelar', hex:'#eef6ff', fur:0xf4f8ff, tex:null, belly:0xffffff, suit:0x182742, trim:0xf5b942, eye:0x7fe8ff},
      {id:'tabby_ops',  name:'Tigrado Helios', hex:'#8997a8', fur:0xffffff, tex:_petTexTabbyGr, belly:0xdce5f0, suit:0x263142, trim:0xff5a4a, eye:0x55ffdd}
    ]
  },
  dog: {
    id:'dog', name:'Cachorro LAIKA-9', short:'LAIKA-9', role:'Guardião & Cavação',
    desc:'Morde Sombras próximas, late avisando inimigos furtivos e cava Sucata/Munição no solo!',
    skins: [
      {id:'caramelo', name:'Caramelo Espacial', hex:'#d8903c', fur:0xd8903c, tex:null, belly:0xf7dfba, suit:0xf2f5f9, trim:0xd97324, eye:0x4fd1ff},
      {id:'husky',    name:'Husky Lunar',       hex:'#7b90a8', fur:0x6e7e94, tex:null, belly:0xf2f7ff, suit:0x18324c, trim:0x4fd1ff, eye:0x7fe8ff},
      {id:'golden',   name:'Golden Solar',      hex:'#f2be54', fur:0xf2be54, tex:null, belly:0xfff2cc, suit:0x1e2532, trim:0xffd34a, eye:0xffd34a},
      {id:'dalmata',  name:'Dálmata Orbital',   hex:'#eef2f8', fur:0xffffff, tex:_petTexDalmatian, belly:0xffffff, suit:0xf2f5f9, trim:0xc92a2a, eye:0x55ff99},
      {id:'doberman', name:'Doberman Pulso',    hex:'#261c2e', fur:0x1e1a24, tex:null, belly:0xa86432, suit:0x171026, trim:0xc66bff, eye:0xc66bff}
    ]
  }
};
const PET_SKINS = PET_CATALOG.drone.skins;
const PET_HATS = [
  {id:'none',    name:'Sem Chapéu'},
  {id:'antenna', name:'Antena Radar'},
  {id:'crown',   name:'Coroa Estelar'},
  {id:'halo',    name:'Halo Quântico'},
  {id:'visor',   name:'Visor Cyber'}
];

// Estado salvo permanente dos Pets (pronto para o Chat 4 / Loja controlar preços se quiser!)
SV.petType   = SV.petType || 'drone';
SV.petsOwned = Array.isArray(SV.petsOwned) ? SV.petsOwned : ['drone','cat','dog'];
SV.petSkins  = SV.petSkins || {drone:(SV.petSkin||'helios'), cat:'apollo_cat', dog:'caramelo'};
SV.petHats   = SV.petHats  || {drone:(SV.petHat||'none'), cat:'none', dog:'none'};
SV.petAff    = SV.petAff   || {drone:{lv:1,xp:0}, cat:{lv:1,xp:0}, dog:{lv:1,xp:0}};
SV.petMode   = SV.petMode  || 'follow'; // 'follow' | 'base'
SV.petNames  = SV.petNames || {drone:'BIT-9', cat:'NEBULA', dog:'LAIKA-9'};
SV.wardLight = SV.wardLight || 'day';

const _petRt = {
  x: B.x - 1.5, y: B.y, z: B.z + 3.2, yaw: 0,
  actType: '', actT: 0, actDur: 0,
  buffT: 0, petCd: 0,
  skillCd: 0, skillMaxCd: 25,
  vortexT: 0, sonarBoostT: 0, catRushT: 0,
  biteCd: 0, barkCd: 0, digCd: 26, sonarCd: 12,
  baseRoamA: 0, hearts: []
};

function getPetDisplayName(sp){
  const k = PET_CATALOG[sp] ? sp : getActivePetType();
  const raw = (SV.petNames && SV.petNames[k]) ? String(SV.petNames[k]).trim() : '';
  return (raw || PET_CATALOG[k].short).slice(0, 14);
}
function setPetCustomName(sp, rawName){
  const k = PET_CATALOG[sp] ? sp : getActivePetType();
  SV.petNames = SV.petNames || {drone:'BIT-9', cat:'NEBULA', dog:'LAIKA-9'};
  const clean = String(rawName || '').replace(/[<>&"'`]/g, '').trim().slice(0, 14);
  SV.petNames[k] = clean || PET_CATALOG[k].short;
  saveShop();
  applyPetStyle();
  snd(780, .12, 'sine', .09, 1220);
  if(window._wardOpen) renderWardrobe();
  if(sysOpen && $('petcareui')) renderPetCareUI();
}

function isPetOwned(sp){ return (SV.petsOwned || ['drone','cat','dog']).includes(sp); }
function getActivePetType(){ return (typeof PET_CATALOG!=='undefined' && PET_CATALOG[SV.petType]) ? SV.petType : 'drone'; }
function getActivePetShort(){
  if(!petOn) return 'OFF';
  const sp = getActivePetType();
  return getPetDisplayName(sp) + ' Nv' + ((SV.petAff&&SV.petAff[sp]&&SV.petAff[sp].lv)||1);
}
function getPetAff(sp){
  SV.petAff = SV.petAff || {drone:{lv:1,xp:0}, cat:{lv:1,xp:0}, dog:{lv:1,xp:0}};
  return SV.petAff[sp] || (SV.petAff[sp] = {lv:1, xp:0});
}
function getPetBonus(kind){
  if(!petOn || !playing) return kind === 'sense' ? 0 : 1;
  const sp = getActivePetType(), lv = getPetAff(sp).lv, fed = _petRt.buffT > 0;
  if(kind === 'mine' && sp === 'drone') return 1 + (0.10 + (lv-1)*0.0375) * (fed ? 1.5 : 1);
  if(kind === 'spd'  && sp === 'cat')   return (1 + (0.08 + (lv-1)*0.02) * (fed ? 1.35 : 1)) * (_petRt.catRushT > 0 ? 1.25 : 1);
  if(kind === 'sense'&& sp === 'cat')   return Math.round((40 + (lv-1)*10) * (fed ? 1.4 : 1)) + (_petRt.sonarBoostT > 0 ? 60 : 0);
  return kind === 'sense' ? 0 : 1;
}

function playPetVoiceSFX(sp, excited){
  if(sp === 'drone'){
    snd(680, .09, 'sine', .08, 1180);
    setTimeout(() => snd(920, .12, 'triangle', .07, excited ? 1560 : 780), 90);
  }else if(sp === 'cat'){
    snd(740, .14, 'triangle', .08, 1080);
    setTimeout(() => snd(1060, .20, 'sine', .07, 620), 110);
    if(excited) for(let i=0;i<3;i++) setTimeout(() => snd(125+i*8, .05, 'sawtooth', .025, 105), 310 + i*65);
  }else{
    snd(340, .09, 'sawtooth', .08, 190);
    setTimeout(() => snd(430, .11, 'sawtooth', .08, 220), 125);
    if(excited) setTimeout(() => snd(520, .12, 'triangle', .07, 290), 260);
  }
}

function _mkPetHats(yOff, sc){
  const wrap = new THREE.Group(); wrap.position.y = yOff; wrap.scale.setScalar(sc || 1);
  const mM = new THREE.MeshStandardMaterial({color:0xdce6f2, metalness:.75, roughness:.25});
  const mO = new THREE.MeshBasicMaterial({color:0x4cd97b});
  const ant = new THREE.Group(); ant.visible = false;
  const p = new THREE.Mesh(new THREE.CylinderGeometry(.018,.025,.30,6), mM); p.position.y = .14;
  const d = new THREE.Mesh(new THREE.ConeGeometry(.12,.07,10,1,true), mM); d.position.set(0,.25,.03); d.rotation.x = .85;
  const o = new THREE.Mesh(new THREE.SphereGeometry(.05,8,8), mO); o.position.y = .32;
  ant.add(p,d,o); wrap.add(ant);

  const crown = new THREE.Group(); crown.visible = false;
  const mG = new THREE.MeshStandardMaterial({color:0xffd34a, emissive:0x884400, emissiveIntensity:.45, metalness:.9, roughness:.18});
  const cb = new THREE.Mesh(new THREE.TorusGeometry(.17,.034,6,18), mG); cb.rotation.x = Math.PI/2; cb.position.y = .05; crown.add(cb);
  for(let k=0;k<5;k++){const a=k*1.2566,sp=new THREE.Mesh(new THREE.ConeGeometry(.042,.14,4),mG);sp.position.set(Math.cos(a)*.16,.13,Math.sin(a)*.16);crown.add(sp)}
  wrap.add(crown);

  const halo = new THREE.Mesh(new THREE.TorusGeometry(.26,.026,6,24), new THREE.MeshBasicMaterial({color:0x7fe8ff}));
  halo.rotation.x = Math.PI/2; halo.position.y = .22; halo.visible = false; wrap.add(halo);

  const visor = new THREE.Group(); visor.visible = false;
  const vb = new THREE.Mesh(new THREE.TorusGeometry(.36,.032,6,20,Math.PI*.62), new THREE.MeshBasicMaterial({color:0x00ffff, transparent:true, opacity:.85}));
  vb.rotation.set(Math.PI/2, 0, Math.PI*.19); vb.position.set(0,-.25,.05); visor.add(vb); wrap.add(visor);
  return {wrap, hats:{antenna:ant, crown:crown, halo:halo, visor:visor}};
}
function _mkPetAura(rad){
  const g = new THREE.Group(); g.visible = false;
  const r1 = new THREE.Mesh(new THREE.TorusGeometry(rad,.022,6,28), new THREE.MeshBasicMaterial({color:0xffd34a, transparent:true, opacity:.85})); r1.rotation.x = Math.PI/2;
  const r2 = new THREE.Mesh(new THREE.TorusGeometry(rad*.8,.015,6,24), new THREE.MeshBasicMaterial({color:0x4fd1ff, transparent:true, opacity:.75})); r2.rotation.x = Math.PI/2; r2.position.y = .12;
  g.add(r1, r2); return {g, r1, r2};
}
function _mkPetNameplate(yPos){
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64;
  const ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({map:tex, transparent:true, depthTest:false, depthWrite:false}));
  sp.position.set(0, yPos, 0);
  sp.scale.set(1.42, 0.36, 1);
  sp.renderOrder = 6;
  function draw(name, accentHex, lv){
    ctx.clearRect(0, 0, 256, 64);
    const txt = String(name || 'PET').toUpperCase().slice(0, 14) + (lv ? ' · NV' + lv : '');
    ctx.fillStyle = 'rgba(6,13,26,0.84)';
    ctx.strokeStyle = accentHex || '#4fd1ff';
    ctx.lineWidth = 3.5;
    const rx = 10, ry = 10, rw = 236, rh = 44, rr = 14;
    ctx.beginPath();
    ctx.moveTo(rx+rr, ry); ctx.lineTo(rx+rw-rr, ry); ctx.quadraticCurveTo(rx+rw, ry, rx+rw, ry+rr);
    ctx.lineTo(rx+rw, ry+rh-rr); ctx.quadraticCurveTo(rx+rw, ry+rh, rx+rw-rr, ry+rh);
    ctx.lineTo(rx+rr, ry+rh); ctx.quadraticCurveTo(rx, ry+rh, rx, ry+rh-rr);
    ctx.lineTo(rx, ry+rr); ctx.quadraticCurveTo(rx, ry, rx+rr, ry); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.font = 'bold 21px ui-monospace, Consolas, monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#eef8ff';
    ctx.fillText(txt, 128, 33);
    tex.needsUpdate = true;
  }
  return {sp, draw};
}

// Constrói os 3 modelos 3D em um rig unificado na cena S!
const petRig3D = (() => {
  if(typeof petDrone !== 'undefined' && petDrone && petDrone.g) petDrone.g.visible = false;

  // 1) DRONE BIT-9 (Polido 3D)
  const drone = (() => {
    const root = new THREE.Group(), bodyG = new THREE.Group(); bodyG.position.y = 1.45; root.add(bodyG);
    const mB = new THREE.MeshStandardMaterial({color:0x2b394c, metalness:.78, roughness:.26});
    const mA = new THREE.MeshStandardMaterial({color:0xd9822b, emissive:0x441a00, emissiveIntensity:.35, metalness:.65, roughness:.28});
    const mEye = new THREE.MeshBasicMaterial({color:0x4cd97b});
    const mL = new THREE.MeshStandardMaterial({color:0x0b121c, metalness:.9, roughness:.1});
    bodyG.add(new THREE.Mesh(new THREE.OctahedronGeometry(.32, 2), mB));
    bodyG.add(new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.08,16), mA));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.48,.038,6,26), mA); ring.rotation.x = Math.PI/2; bodyG.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(.56,.016,6,26), mEye); ring2.rotation.set(Math.PI/2.3,.3,0); bodyG.add(ring2);
    for(const sx of [-.40,.40]){
      const pod = new THREE.Mesh(new THREE.BoxGeometry(.11,.19,.28), mB); pod.position.set(sx,.02,-.03); bodyG.add(pod);
      const tip = new THREE.Mesh(new THREE.BoxGeometry(.12,.05,.18), mA); tip.position.set(sx,.02,.02); bodyG.add(tip);
    }
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(.15,.17,.11,14), mL); sock.rotation.x = Math.PI/2; sock.position.set(0,.02,.27); bodyG.add(sock);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(.11,10,10), mEye); eye.scale.set(1,1,.6); eye.position.set(0,.02,.31); bodyG.add(eye);
    const thr = new THREE.Mesh(new THREE.ConeGeometry(.12,.26,8), new THREE.MeshBasicMaterial({color:0x4fd1ff, transparent:true, opacity:.65})); thr.rotation.x = Math.PI; thr.position.y = -.43; bodyG.add(thr);
    const hatRig = _mkPetHats(.33, .92); bodyG.add(hatRig.wrap);
    const aura = _mkPetAura(.78); aura.g.position.y = .2; root.add(aura.g);
    const plate = _mkPetNameplate(2.26); root.add(plate.sp);
    root.visible = false; S.add(root);
    return {root, bodyG, ring, ring2, thr, hatRig, aura, plate, applySkin(sk){
      mB.color.setHex(sk.body); mA.color.setHex(sk.acc); mA.emissive.setHex(sk.acc);
      mEye.color.setHex(sk.eye); thr.material.color.setHex(sk.eye);
      if(hatRig.hats.halo) hatRig.hats.halo.material.color.setHex(sk.eye);
    }};
  })();

  // 2) GATO ESPACIAL NEBULA (com coluna articulada em 2 metades para espreguiçar de verdade!)
  const cat = (() => {
    const root = new THREE.Group(), rig = new THREE.Group(); root.add(rig);
    const mFur = new THREE.MeshStandardMaterial({color:0xef8c2e, roughness:.78, metalness:.05});
    const mBel = new THREE.MeshStandardMaterial({color:0xfff1dc, roughness:.82, metalness:.04});
    const mSuit = new THREE.MeshStandardMaterial({color:0xeef3f9, roughness:.35, metalness:.25});
    const mTrim = new THREE.MeshStandardMaterial({color:0xd97324, emissive:0x441a00, emissiveIntensity:.25, roughness:.35, metalness:.45});
    const mBoot = new THREE.MeshStandardMaterial({color:0x232d3b, roughness:.45, metalness:.6});
    const mEye = new THREE.MeshBasicMaterial({color:0x55ffbb});
    const mNose = new THREE.MeshStandardMaterial({color:0xff88aa, roughness:.4});
    const mGlass = new THREE.MeshStandardMaterial({color:0xb8eaff, transparent:true, opacity:.26, roughness:.06, metalness:.25, depthWrite:false});

    const torso = new THREE.Group(); torso.position.set(0,.54,0); rig.add(torso);
    torso.add(new THREE.Mesh(new THREE.SphereGeometry(.235,12,10), mSuit));
    torso.add(new THREE.Mesh(new THREE.TorusGeometry(.242,.036,6,18), mTrim));
    const frontHalf = new THREE.Group(); frontHalf.position.set(0,0,.02); torso.add(frontHalf);
    const fB = new THREE.Mesh(new THREE.CylinderGeometry(.22,.235,.38,12), mSuit); fB.rotation.x = Math.PI/2; fB.position.z = .17; frontHalf.add(fB);
    const ch = new THREE.Mesh(new THREE.SphereGeometry(.23,12,10), mSuit); ch.position.z = .34; frontHalf.add(ch);
    const rearHalf = new THREE.Group(); rearHalf.position.set(0,0,-.02); torso.add(rearHalf);
    const rB = new THREE.Mesh(new THREE.CylinderGeometry(.235,.24,.38,12), mSuit); rB.rotation.x = Math.PI/2; rB.position.z = -.17; rearHalf.add(rB);
    const rp = new THREE.Mesh(new THREE.SphereGeometry(.245,12,10), mSuit); rp.position.z = -.34; rearHalf.add(rp);

    const jp = new THREE.Group(); jp.position.set(0,.25,-.02); torso.add(jp);
    jp.add(new THREE.Mesh(new THREE.BoxGeometry(.32,.12,.34), mBoot));
    const jpFlames = [];
    for(const sx of [-.12,.12]){
      const pd = new THREE.Mesh(new THREE.CylinderGeometry(.065,.075,.32,8), mTrim); pd.rotation.x = Math.PI/2+.18; pd.position.set(sx,.05,-.02); jp.add(pd);
      const fl = new THREE.Mesh(new THREE.ConeGeometry(.06,.28,6), new THREE.MeshBasicMaterial({color:0x4fd1ff, transparent:true, opacity:.75})); fl.rotation.x = -Math.PI/2+.18; fl.position.set(sx,.01,-.28); jp.add(fl);
      jpFlames.push(fl);
    }

    const headG = new THREE.Group(); headG.position.set(0,.25,.40); frontHalf.add(headG);
    const col = new THREE.Mesh(new THREE.TorusGeometry(.25,.048,6,20), mTrim); col.rotation.x = Math.PI/2; col.position.y = -.06; headG.add(col);
    const sku = new THREE.Mesh(new THREE.SphereGeometry(.24,14,12), mFur); sku.scale.set(1.06,.94,.96); sku.position.y = .14; headG.add(sku);
    const muz = new THREE.Mesh(new THREE.SphereGeometry(.11,10,8), mBel); muz.scale.set(1.15,.78,.85); muz.position.set(0,.08,.20); headG.add(muz);
    const nos = new THREE.Mesh(new THREE.ConeGeometry(.032,.035,3), mNose); nos.rotation.x = Math.PI; nos.position.set(0,.11,.28); headG.add(nos);
    const earL = new THREE.Group(); earL.position.set(-.15,.31,.02); earL.rotation.z = .25; headG.add(earL);
    const earR = new THREE.Group(); earR.position.set(.15,.31,.02); earR.rotation.z = -.25; headG.add(earR);
    for(const e of [earL, earR]){
      const o = new THREE.Mesh(new THREE.ConeGeometry(.085,.20,4), mFur); o.position.y = .08; e.add(o);
      const inn = new THREE.Mesh(new THREE.ConeGeometry(.048,.13,4), mNose); inn.position.set(0,.07,.03); e.add(inn);
    }
    for(const sx of [-.095,.095]){
      const ey = new THREE.Mesh(new THREE.SphereGeometry(.052,8,8), mEye); ey.scale.set(1.05,1.15,.65); ey.position.set(sx,.17,.21); headG.add(ey);
      const pp = new THREE.Mesh(new THREE.BoxGeometry(.018,.068,.03), new THREE.MeshBasicMaterial({color:0x070a10})); pp.position.set(sx,.17,.24); headG.add(pp);
    }
    const dome = new THREE.Mesh(new THREE.SphereGeometry(.39,18,14), mGlass); dome.position.y = .18; headG.add(dome);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.39,.014,6,24), new THREE.MeshBasicMaterial({color:0x7fe8ff, transparent:true, opacity:.45})); rim.position.y = .18; headG.add(rim);
    const hatRig = _mkPetHats(.56, 1.0); headG.add(hatRig.wrap);

    const tailG = new THREE.Group(); tailG.position.set(0,.12,-.44); rearHalf.add(tailG);
    const ts1 = new THREE.Mesh(new THREE.CylinderGeometry(.048,.06,.36,7), mFur); ts1.rotation.x = -.85; ts1.position.set(0,.13,-.14); tailG.add(ts1);
    const ts2 = new THREE.Mesh(new THREE.CylinderGeometry(.038,.048,.34,7), mFur); ts2.rotation.x = -.2; ts2.position.set(0,.38,-.26); tailG.add(ts2);
    const tt = new THREE.Mesh(new THREE.SphereGeometry(.055,8,8), mEye); tt.position.set(0,.56,-.28); tailG.add(tt);

    const legs = [];
    [[-.15,.38,.26],[.15,.38,.26],[-.16,.38,-.26],[.16,.38,-.26]].forEach(([lx,ly,lz])=>{
      const lg = new THREE.Group(); lg.position.set(lx,ly,lz); rig.add(lg);
      const up = new THREE.Mesh(new THREE.CylinderGeometry(.072,.062,.30,8), mSuit); up.position.y = -.15; lg.add(up);
      const bt = new THREE.Mesh(new THREE.BoxGeometry(.14,.11,.20), mBoot); bt.position.set(0,-.32,.03); lg.add(bt);
      const sl = new THREE.Mesh(new THREE.BoxGeometry(.15,.035,.21), mTrim); sl.position.set(0,-.37,.03); lg.add(sl);
      legs.push(lg);
    });
    const aura = _mkPetAura(.88); aura.g.position.y = .14; root.add(aura.g);
    const plate = _mkPetNameplate(1.42); root.add(plate.sp);
    rig.scale.setScalar(.84);
    root.visible = false; S.add(root);
    return {root, rig, torso, frontHalf, rearHalf, headG, earL, earR, tailG, legs, jpFlames, hatRig, aura, plate, applySkin(sk){
      mFur.color.setHex(sk.fur); mFur.map = sk.tex || null; mFur.needsUpdate = true;
      mBel.color.setHex(sk.belly); mSuit.color.setHex(sk.suit);
      mTrim.color.setHex(sk.trim); mTrim.emissive.setHex(sk.trim);
      mEye.color.setHex(sk.eye); jpFlames.forEach(f=>f.material.color.setHex(sk.eye));
      if(hatRig.hats.halo) hatRig.hats.halo.material.color.setHex(sk.eye);
    }};
  })();

  // 3) CACHORRO ESPACIAL LAIKA-9
  const dog = (() => {
    const root = new THREE.Group(), rig = new THREE.Group(); root.add(rig);
    const mFur = new THREE.MeshStandardMaterial({color:0xd8903c, roughness:.8, metalness:.04});
    const mBel = new THREE.MeshStandardMaterial({color:0xf6deb8, roughness:.84, metalness:.03});
    const mSuit = new THREE.MeshStandardMaterial({color:0xeef3f9, roughness:.35, metalness:.25});
    const mTrim = new THREE.MeshStandardMaterial({color:0xd97324, emissive:0x441a00, emissiveIntensity:.25, roughness:.35, metalness:.48});
    const mBoot = new THREE.MeshStandardMaterial({color:0x222c3a, roughness:.45, metalness:.62});
    const mNose = new THREE.MeshStandardMaterial({color:0x14161c, roughness:.2, metalness:.2});
    const mEye = new THREE.MeshBasicMaterial({color:0x4fd1ff});
    const mGlass = new THREE.MeshStandardMaterial({color:0xb8eaff, transparent:true, opacity:.25, roughness:.06, metalness:.25, depthWrite:false});

    const torso = new THREE.Group(); torso.position.set(0,.56,0); rig.add(torso);
    const bm = new THREE.Mesh(new THREE.CylinderGeometry(.28,.26,.78,12), mSuit); bm.rotation.x = Math.PI/2; torso.add(bm);
    const ch = new THREE.Mesh(new THREE.SphereGeometry(.29,12,10), mSuit); ch.position.z = .34; torso.add(ch);
    const rp = new THREE.Mesh(new THREE.SphereGeometry(.27,12,10), mSuit); rp.position.z = -.34; torso.add(rp);
    const vs = new THREE.Mesh(new THREE.BoxGeometry(.58,.32,.44), mTrim); vs.position.set(0,.06,.04); torso.add(vs);

    const pk = new THREE.Group(); pk.position.set(0,.28,-.02); torso.add(pk);
    pk.add(new THREE.Mesh(new THREE.BoxGeometry(.38,.18,.38), mBoot));
    for(const sx of [-.14,.14]){const o2=new THREE.Mesh(new THREE.CylinderGeometry(.065,.065,.34,8),mSuit);o2.rotation.x=Math.PI/2;o2.position.set(sx,.06,0);pk.add(o2)}
    const ld = new THREE.Mesh(new THREE.BoxGeometry(.18,.05,.05), mEye); ld.position.set(0,.06,-.20); pk.add(ld);

    const headG = new THREE.Group(); headG.position.set(0,.30,.44); torso.add(headG);
    const col = new THREE.Mesh(new THREE.TorusGeometry(.29,.055,6,20), mTrim); col.rotation.x = Math.PI/2; col.position.y = -.06; headG.add(col);
    const sku = new THREE.Mesh(new THREE.SphereGeometry(.26,14,12), mFur); sku.position.y = .16; headG.add(sku);
    const snt = new THREE.Mesh(new THREE.BoxGeometry(.22,.16,.26), mBel); snt.position.set(0,.10,.22); headG.add(snt);
    const nos = new THREE.Mesh(new THREE.SphereGeometry(.052,8,8), mNose); nos.scale.set(1.15,.85,.8); nos.position.set(0,.15,.35); headG.add(nos);
    const tongue = new THREE.Mesh(new THREE.BoxGeometry(.08,.03,.12), new THREE.MeshStandardMaterial({color:0xff6b96, roughness:.35}));
    tongue.position.set(0,.02,.30); tongue.rotation.x = .35; headG.add(tongue);
    const earL = new THREE.Group(); earL.position.set(-.22,.28,.02); headG.add(earL);
    const earR = new THREE.Group(); earR.position.set(.22,.28,.02); headG.add(earR);
    for(const [e,sgn] of [[earL,-1],[earR,1]]){const fl=new THREE.Mesh(new THREE.BoxGeometry(.10,.24,.15),mFur);fl.position.set(sgn*.04,-.06,0);fl.rotation.z=sgn*.32;e.add(fl)}
    for(const sx of [-.105,.105]){
      const ey = new THREE.Mesh(new THREE.SphereGeometry(.048,8,8), new THREE.MeshBasicMaterial({color:0x12161f})); ey.position.set(sx,.22,.21); headG.add(ey);
      const gl = new THREE.Mesh(new THREE.SphereGeometry(.018,6,6), new THREE.MeshBasicMaterial({color:0xffffff})); gl.position.set(sx+.016,.236,.248); headG.add(gl);
      const br = new THREE.Mesh(new THREE.BoxGeometry(.075,.03,.04), mBel); br.position.set(sx,.29,.21); headG.add(br);
    }
    const dome = new THREE.Mesh(new THREE.SphereGeometry(.44,18,14), mGlass); dome.position.set(0,.18,.05); headG.add(dome);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.44,.015,6,24), new THREE.MeshBasicMaterial({color:0xffd34a, transparent:true, opacity:.45})); rim.position.set(0,.18,.05); headG.add(rim);
    const hatRig = _mkPetHats(.62, 1.08); headG.add(hatRig.wrap);

    const tailG = new THREE.Group(); tailG.position.set(0,.14,-.50); torso.add(tailG);
    tailG.add(new THREE.Mesh(new THREE.TorusGeometry(.08,.025,6,12), mTrim));
    const tm2 = new THREE.Mesh(new THREE.ConeGeometry(.085,.44,7), mFur); tm2.rotation.x = -.68; tm2.position.set(0,.17,-.15); tailG.add(tm2);

    const legs = [];
    [[-.18,.40,.28],[.18,.40,.28],[-.18,.40,-.28],[.18,.40,-.28]].forEach(([lx,ly,lz])=>{
      const lg = new THREE.Group(); lg.position.set(lx,ly,lz); rig.add(lg);
      const up = new THREE.Mesh(new THREE.CylinderGeometry(.085,.072,.30,8), mFur); up.position.y = -.15; lg.add(up);
      const bt = new THREE.Mesh(new THREE.BoxGeometry(.16,.13,.23), mBoot); bt.position.set(0,-.32,.03); lg.add(bt);
      const sl = new THREE.Mesh(new THREE.BoxGeometry(.17,.04,.24), mTrim); sl.position.set(0,-.38,.03); lg.add(sl);
      legs.push(lg);
    });
    const aura = _mkPetAura(.95); aura.g.position.y = .14; root.add(aura.g);
    const plate = _mkPetNameplate(1.52); root.add(plate.sp);
    rig.scale.setScalar(.84);
    root.visible = false; S.add(root);
    return {root, rig, torso, headG, earL, earR, tongue, tailG, legs, hatRig, aura, plate, applySkin(sk){
      mFur.color.setHex(sk.fur); mFur.map = sk.tex || null; mFur.needsUpdate = true;
      mBel.color.setHex(sk.belly); mSuit.color.setHex(sk.suit);
      mTrim.color.setHex(sk.trim); mTrim.emissive.setHex(sk.trim);
      mEye.color.setHex(sk.eye);
      if(hatRig.hats.halo) hatRig.hats.halo.material.color.setHex(sk.eye);
    }};
  })();

  return {drone, cat, dog};
})();

// Cantinho do Pet 3D fixo na Base (Caminha + Tigela de Petiscos + Doca Luminosa do BIT-9!)
const petCorner3D = (() => {
  const cx = B.x + 3.8, cz = B.z + 2.8, cy = H(cx, cz);
  const g = new THREE.Group(); g.position.set(cx, cy, cz);
  const mDeck = new THREE.MeshStandardMaterial({color:0x1b2636, metalness:.55, roughness:.42});
  const mTrim = new THREE.MeshBasicMaterial({color:0x4fd1ff, transparent:true, opacity:.72});
  const mBed  = new THREE.MeshStandardMaterial({color:0x2a4060, roughness:.86, metalness:.06});
  const mCush = new THREE.MeshStandardMaterial({color:0xe8894a, roughness:.92, metalness:.02});
  const mBowl = new THREE.MeshStandardMaterial({color:0xcad6e4, metalness:.78, roughness:.22});
  const mDock = new THREE.MeshStandardMaterial({color:0x152030, metalness:.82, roughness:.26});

  // Tapete / Deck tecnológico do Cantinho
  const matHex = new THREE.Mesh(new THREE.CylinderGeometry(1.78, 1.86, .08, 8), mDeck); matHex.position.y = .04; matHex.receiveShadow = true; g.add(matHex);
  const matRing = new THREE.Mesh(new THREE.TorusGeometry(1.80, .035, 6, 32), mTrim); matRing.rotation.x = Math.PI/2; matRing.position.y = .09; g.add(matRing);

  // 1) Caminha Acolchoada (NEBULA & LAIKA-9)
  const bedG = new THREE.Group(); bedG.position.set(-.82, .08, .02); g.add(bedG);
  const bedBase = new THREE.Mesh(new THREE.CylinderGeometry(.72, .78, .18, 18), mBed); bedBase.position.y = .09; bedG.add(bedBase);
  const bedRim  = new THREE.Mesh(new THREE.TorusGeometry(.64, .14, 10, 24), mBed); bedRim.rotation.x = Math.PI/2; bedRim.position.y = .20; bedG.add(bedRim);
  const cush    = new THREE.Mesh(new THREE.CylinderGeometry(.56, .58, .14, 16), mCush); cush.position.y = .14; bedG.add(cush);

  // 2) Tigelas Duplas (Petiscos + Água Espacial)
  const bowlG = new THREE.Group(); bowlG.position.set(.14, .08, .72); g.add(bowlG);
  const tray = new THREE.Mesh(new THREE.BoxGeometry(.74, .05, .40), mDock); tray.position.y = .025; bowlG.add(tray);
  for(const [bx, fillCol] of [[-.19, 0xd9822b], [.19, 0x4fd1ff]]){
    const bw = new THREE.Mesh(new THREE.CylinderGeometry(.15, .17, .12, 14), mBowl); bw.position.set(bx, .09, 0); bowlG.add(bw);
    const fl = new THREE.Mesh(new THREE.CylinderGeometry(.125, .125, .04, 12), new THREE.MeshBasicMaterial({color:fillCol})); fl.position.set(bx, .135, 0); bowlG.add(fl);
  }

  // 3) Doca de Recarga Luminosa (BIT-9)
  const dockG = new THREE.Group(); dockG.position.set(.88, .08, -.26); g.add(dockG);
  const dPad  = new THREE.Mesh(new THREE.CylinderGeometry(.56, .64, .14, 16), mDock); dPad.position.y = .07; dockG.add(dPad);
  const dRing = new THREE.Mesh(new THREE.TorusGeometry(.52, .04, 6, 24), new THREE.MeshBasicMaterial({color:0x55ff99})); dRing.rotation.x = Math.PI/2; dRing.position.y = .16; dockG.add(dRing);
  const dCore = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .04, 14), new THREE.MeshBasicMaterial({color:0x4fd1ff, transparent:true, opacity:.75})); dCore.position.y = .15; dockG.add(dCore);
  const dPost = new THREE.Mesh(new THREE.BoxGeometry(.14, .88, .14), mDock); dPost.position.set(0, .46, -.44); dockG.add(dPost);
  const dLed  = new THREE.Mesh(new THREE.BoxGeometry(.10, .42, .05), new THREE.MeshBasicMaterial({color:0x55ff99})); dLed.position.set(0, .54, -.36); dockG.add(dLed);

  const sign = (typeof lbl === 'function') ? lbl('CANTINHO DO PET', 0xffd34a) : null;
  if(sign){ sign.position.set(0, 1.85, -.35); g.add(sign); }

  S.add(g);
  return {
    g, sign, dRing, dCore,
    bedPos:  {x: cx - .82, z: cz + .02},
    bowlPos: {x: cx + .14, z: cz + .32},
    dockPos: {x: cx + .88, z: cz - .26}
  };
})();

function spawnPetHearts(x, y, z, cnt){
  for(let i=0;i<(cnt||5);i++){
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({map:_petHeartTex, transparent:true, opacity:1, depthWrite:false}));
    sp.position.set(x+(Math.random()-.5)*.7, y+.9+Math.random()*.4, z+(Math.random()-.5)*.7);
    sp.scale.setScalar(.28+Math.random()*.12);
    S.add(sp);
    _petRt.hearts.push({sp, vx:(Math.random()-.5)*.5, vy:1.2+Math.random()*.6, vz:(Math.random()-.5)*.5, l:1.1, ml:1.1});
  }
}
function updPetHearts(dt){
  for(let i=_petRt.hearts.length-1;i>=0;i--){
    const h = _petRt.hearts[i]; h.l -= dt;
    if(h.l <= 0){ S.remove(h.sp); _petRt.hearts.splice(i,1); continue; }
    h.sp.position.x += h.vx*dt; h.sp.position.y += h.vy*dt; h.sp.position.z += h.vz*dt;
    h.sp.material.opacity = Math.max(0, h.l/h.ml);
  }
}

function addPetAffinityXP(sp, amt){
  const a = getPetAff(sp);
  if(a.lv >= 5){ a.xp = 100; return; }
  a.xp += amt;
  let up = false;
  while(a.lv < 5 && a.xp >= 100){ a.xp -= 100; a.lv++; up = true; }
  if(a.lv >= 5) a.xp = 100;
  saveShop(); applyPetStyle();
  if(up){
    snd(860, .35, 'sine', .14, 1620);
    burst(_petRt.x, _petRt.y + 1.1, _petRt.z, 0xffd34a, 24, 6);
    if(playing) showLog(`<b style="color:#ffd34a">${getPetDisplayName(sp)} subiu para Vínculo Nv ${a.lv}/5!</b>${a.lv>=5?' ✨ Aura Orbital Suprema liberada!':''}`);
  }
}

function triggerPetAction(type){
  const sp = getActivePetType();
  _petRt.actType = type;
  _petRt.actT = 0;
  _petRt.actDur = (type === 'pet' && sp === 'cat') ? 3.2 : (type === 'skill' ? 1.55 : 1.4);
  playPetVoiceSFX(sp, true);
  if(type === 'pet'){
    spawnPetHearts(_petRt.x, _petRt.y, _petRt.z, 6);
    if(_petRt.petCd <= 0){ _petRt.petCd = 8; addPetAffinityXP(sp, 35); }
    if(playing) showLog(`♥ Você fez carinho em <b>${getPetDisplayName(sp)}</b>!${sp==='cat'?' (Espreguiçando feliz!)':''}`);
  }
}

function feedActivePet(freeMode){
  const sp = getActivePetType();
  if(!freeMode && playing){
    let paid = '';
    if((foodInv.ration||0) > 0){ foodInv.ration--; paid = '1 Ração Compacta'; }
    else if(bio > 0){ bio--; paid = '1 Biomassa Lunar'; }
    else{
      const fKey = Object.keys(fishInv||{}).find(k => fishInv[k] > 0);
      if(fKey){ fishInv[fKey]--; paid = '1 Peixe Alienígena'; }
    }
    if(!paid){
      showLog('<b>Sem petisco!</b> Tenha 1 Ração, 1 Biomassa ou 1 Peixe na mochila para alimentar seu Pet.');
      snd(160, .14, 'sawtooth', .08, 100);
      return;
    }
    _petRt.buffT = 180;
    addPetAffinityXP(sp, 45);
    triggerPetAction('feed');
    burst(_petRt.x, _petRt.y + 1.0, _petRt.z, 0xffd34a, 18, 5);
    showLog(`🐟 <b>${getPetDisplayName(sp)} alimentado (${paid})!</b> Habilidade turbinada por <b>3 min</b> (+45 XP Vínculo)!`);
  }else{
    _petRt.buffT = 180;
    addPetAffinityXP(sp, 45);
    triggerPetAction('feed');
    burst(_petRt.x, _petRt.y + 1.0, _petRt.z, 0xffd34a, 16, 4.5);
  }
  if(sysOpen && $('petcareui')) renderPetCareUI();
  if(window._wardOpen) renderWardrobe();
}

function applyPetStyle(){
  if(typeof petDrone !== 'undefined' && petDrone && petDrone.g) petDrone.g.visible = false;
  const active = getActivePetType();
  ['drone','cat','dog'].forEach(sp => {
    const m = petRig3D[sp], cat = PET_CATALOG[sp];
    const skId = (SV.petSkins && SV.petSkins[sp]) || cat.skins[0].id;
    const sk = cat.skins.find(x => x.id === skId) || cat.skins[0];
    m.applySkin(sk);
    const hatId = (SV.petHats && SV.petHats[sp]) || 'none';
    for(const k in m.hatRig.hats) m.hatRig.hats[k].visible = (k === hatId);
    const lv = getPetAff(sp).lv;
    m.aura.g.visible = (lv >= 5);
    if(m.plate) m.plate.draw(getPetDisplayName(sp), sk.hex || '#4fd1ff', lv);
    const hideForVeh = !!(window._wardOpen && window._wardTab === 'veiculos');
    m.root.visible = petOn && !hideForVeh && (sp === active) && (playing || !cine3d);
  });
}

function animatePetRig(sp, dt, isWalk, isBase){
  const m = petRig3D[sp];
  let actP = 0, excited = false;
  if(_petRt.actDur > 0){
    _petRt.actT += dt;
    actP = Math.min(1, _petRt.actT / _petRt.actDur);
    excited = true;
    if(_petRt.actT >= _petRt.actDur){ _petRt.actType = ''; _petRt.actT = 0; _petRt.actDur = 0; }
  }
  if(m.aura.g.visible){ m.aura.r1.rotation.z += dt*1.8; m.aura.r2.rotation.z -= dt*2.4; }

  if(sp === 'drone'){
    m.bodyG.position.y = 1.48 + Math.sin(tm*(isWalk?6.5:3.2))*.14 + (excited && _petRt.actType==='pet' ? Math.sin(actP*Math.PI*3)*.18 : 0);
    m.bodyG.rotation.x = isWalk ? .24 : 0;
    m.bodyG.rotation.y = (petCelebT>0 || (excited && _petRt.actType==='pet')) ? (tm*12) : Math.sin(tm*1.4)*.18;
    m.ring.rotation.z += dt*(excited || petCelebT>0 ? 12 : isWalk ? 6.5 : 2.8);
    m.ring2.rotation.y -= dt*(excited ? 9 : 2.2);
    m.thr.scale.set(1, .8 + Math.sin(tm*24)*.25 + (isWalk?.45:0), 1);
  }else if(sp === 'cat'){
    // Espreguiçada REAL de gato com coluna articulada em 2 fases (ao fazer carinho ou parado/Lobby/Base!)
    let stretchP = -1;
    if(excited && _petRt.actType === 'pet') stretchP = actP;
    else if(!isWalk && !(excited && _petRt.actType === 'skill')){
      const cyc = tm % (playing ? 7.5 : 5.8);
      if(cyc < 3.2) stretchP = cyc / 3.2;
    }
    m.rig.position.set(0, 0, 0); m.rig.rotation.set(0, 0, 0);
    m.torso.position.set(0, .54, 0); m.torso.rotation.set(0, 0, 0); m.torso.scale.set(1, 1, 1);
    m.frontHalf.rotation.set(0, 0, 0); m.rearHalf.rotation.set(0, 0, 0);
    m.headG.rotation.set(0, Math.sin(tm*1.8)*.20, Math.sin(tm*1.2)*.06);
    m.tailG.rotation.set(0, Math.sin(tm*(excited?10:3.2))*.35, 0);
    m.legs[0].position.set(-.15,.38,.26); m.legs[0].scale.set(1,1,1);
    m.legs[1].position.set( .15,.38,.26); m.legs[1].scale.set(1,1,1);
    m.legs[2].position.set(-.16,.38,-.26); m.legs[2].scale.set(1,1,1);
    m.legs[3].position.set( .16,.38,-.26); m.legs[3].scale.set(1,1,1);

    if(stretchP >= 0){
      let s1 = 0, s2 = 0;
      if(stretchP < .58){
        const u = stretchP / .58;
        s1 = u < .22 ? Math.sin((u/.22)*Math.PI*.5) : (u < .74 ? 1.0 : Math.cos(((u-.74)/.26)*Math.PI*.5));
      }else{
        const u = (stretchP - .58) / .42;
        s2 = u < .28 ? Math.sin((u/.28)*Math.PI*.5) : (u < .68 ? 1.0 : Math.cos(((u-.68)/.32)*Math.PI*.5));
      }
      m.torso.rotation.x = .62*s1;
      m.torso.position.y = .54 - .10*s1 + .19*s2;
      m.torso.position.z = -.05*s1;
      m.frontHalf.rotation.x = .14*s1 + .58*s2;
      m.rearHalf.rotation.x  = -.14*s1 - .58*s2;
      m.torso.scale.set(1-.06*s1-.05*s2, 1-.05*s1+.08*s2, 1+.14*s1-.10*s2);
      m.legs[0].rotation.x = m.legs[1].rotation.x = -1.44*s1 + .22*s2;
      m.legs[0].position.set(-.15, .38-.23*s1+.06*s2, .26+.09*s1-.09*s2);
      m.legs[1].position.set( .15, .38-.23*s1+.06*s2, .26+.09*s1-.09*s2);
      m.legs[0].scale.set(1, 1+.28*s1+.14*s2, 1); m.legs[1].scale.set(1, 1+.28*s1+.14*s2, 1);
      m.legs[2].rotation.x = m.legs[3].rotation.x = .22*s1 - .22*s2;
      m.legs[2].position.set(-.16, .38+.10*s1+.06*s2, -.26-.05*s1+.09*s2);
      m.legs[3].position.set( .16, .38+.10*s1+.06*s2, -.26-.05*s1+.09*s2);
      m.legs[2].scale.set(1, 1+.22*s1+.14*s2, 1); m.legs[3].scale.set(1, 1+.22*s1+.14*s2, 1);
      m.headG.rotation.x = -.74*s1 - .34*s2;
      m.earL.rotation.z = .25 + .34*s1 - .10*s2; m.earR.rotation.z = -.25 - .34*s1 + .10*s2;
      m.tailG.rotation.x = .56*s1 + .72*s2;
      m.tailG.rotation.y = Math.sin(tm*26)*.18*s1 + Math.sin(tm*8)*.12*s2;
    }else{
      const hop = isWalk ? Math.abs(Math.sin(tm*11))*.22 : 0;
      const flip = (excited && _petRt.actType==='skill') ? -actP*Math.PI*2 : 0;
      m.rig.position.y = hop + (isBase?-.11:0) + ((excited && _petRt.actType==='skill') ? Math.sin(actP*Math.PI)*.9 : 0);
      m.rig.rotation.x = flip;
      m.torso.rotation.x = isBase ? -.25 : (isWalk ? Math.sin(tm*11)*.06 : Math.sin(tm*2.4)*.03);
      m.earL.rotation.z = .25 + Math.sin(tm*5.2)*.08; m.earR.rotation.z = -.25 - Math.sin(tm*5.2+1)*.08;
      const sw = isWalk ? Math.sin(tm*12)*.72 : 0;
      m.legs[0].rotation.x = isBase ? -.15 : sw; m.legs[1].rotation.x = isBase ? -.15 : -sw;
      m.legs[2].rotation.x = isBase ? -1.05 : -sw; m.legs[3].rotation.x = isBase ? -1.05 : sw;
    }
    m.jpFlames.forEach(f => { const on = isWalk || (excited && _petRt.actType==='skill'); f.visible = on; if(on) f.scale.set(1, .9+Math.sin(tm*28)*.3, 1); });
  }else{
    const hop = (excited && _petRt.actType==='pet') ? Math.abs(Math.sin(actP*Math.PI*4))*.24 : (isWalk ? Math.abs(Math.sin(tm*11))*.10 : 0);
    const lunge = (excited && _petRt.actType==='bite') ? Math.sin(actP*Math.PI)*.55 : 0;
    const isDig = excited && _petRt.actType==='dig';
    m.rig.position.set(0, hop + (isBase?-.12:0), lunge);
    m.torso.rotation.x = isBase ? -.30 : (isDig ? .34 : 0);
    m.headG.rotation.x = isBase ? .22 : (excited && _petRt.actType==='pet' ? -.18 : Math.sin(tm*2.5)*.05);
    m.headG.rotation.y = Math.sin(tm*1.5)*.20;
    m.tongue.scale.z = (excited || isBase) ? (1.2 + Math.sin(tm*16)*.25) : .7;
    m.tailG.rotation.y = Math.sin(tm*(excited?22:isWalk?14:8.5)) * (excited?.78:.48);
    m.earL.rotation.z = Math.sin(tm*(isWalk?14:4))*.12; m.earR.rotation.z = -Math.sin(tm*(isWalk?14:4))*.12;
    const digPaw = isDig ? Math.sin(tm*28)*.85 : 0;
    const sw = isWalk ? Math.sin(tm*11)*.65 : 0;
    m.legs[0].rotation.x = digPaw || (isBase ? -.12 : sw); m.legs[1].rotation.x = -digPaw || (isBase ? -.12 : -sw);
    m.legs[2].rotation.x = isBase ? -1.1 : -sw; m.legs[3].rotation.x = isBase ? -1.1 : sw;
  }
}

function triggerPetActiveSkill(){
  if(!playing || paused || !petOn || scoutOn || takeoff || window._wardOpen) return;
  const sp = getActivePetType(), nm = getPetDisplayName(sp);
  if(_petRt.skillCd > 0){
    snd(180, .09, 'sawtooth', .06, 120);
    showLog(`<b>${nm}:</b> Habilidade recarregando (${Math.ceil(_petRt.skillCd)}s).`);
    return;
  }
  const lv = getPetAff(sp).lv, fed = _petRt.buffT > 0;
  _petRt.skillCd = _petRt.skillMaxCd;
  _petRt.actType = 'skill'; _petRt.actT = 0; _petRt.actDur = 1.55;
  playPetVoiceSFX(sp, true);
  addPetAffinityXP(sp, 12);

  if(sp === 'drone'){
    // VÓRTICE MAGNÉTICO: puxa todos os itens em 30m direto pra Vega!
    _petRt.vortexT = 1.85;
    if(typeof spawnShockwave === 'function') spawnShockwave(pos.x, pos.y + .8, pos.z, 12, 0x4fd1ff, .42);
    burst(_petRt.x, _petRt.y + 1.3, _petRt.z, 0x4fd1ff, 22, 8);
    snd(520, .35, 'sine', .12, 1340);
    showLog(`🛸 <b>${nm} — VÓRTICE MAGNÉTICO!</b> Sugando todos os itens num raio de <b>${fed?38:30}m</b>!`);
  }else if(sp === 'cat'){
    // SONAR FELINO: onda ciano revela veios/itens + Sombras Furtivas + impulso felino!
    _petRt.sonarBoostT = 12;
    _petRt.catRushT = 5.5;
    if(typeof spawnShockwave === 'function') spawnShockwave(_petRt.x, _petRt.y + .5, _petRt.z, 18, 0x55ffdd, .5);
    if(typeof spawnHitRing === 'function') spawnHitRing(_petRt.x, _petRt.y + .4, _petRt.z, 0x7fe8ff, 14, .45);
    burst(_petRt.x, _petRt.y + .8, _petRt.z, 0x55ffdd, 24, 9);
    snd(780, .32, 'triangle', .12, 1480);
    let rev = 0;
    for(const e of enemies){
      if(e.userData.dead) continue;
      if(Math.hypot(e.position.x - pos.x, e.position.z - pos.z) < 48){
        if(e.userData.ty === 'st'){
          rev++;
          e.userData.fz = Math.max(e.userData.fz || 0, 2.6);
          e.traverse(ch => { if(ch.isMesh && ch.material && ch.material.transparent){ ch.material.opacity = .92; } });
          dmgPop(e.position.x, e.position.y + 1.4, e.position.z, 'REVELADA!', '#55ffdd');
        }
      }
    }
    showLog(`🐱 <b>${nm} — SONAR FELINO!</b> Radar +60m, +25% Velocidade${rev>0?` e <b>${rev} Sombra(s) Furtiva(s) revelada(s)</b>`:''}!`);
  }else{
    // INVESTIDA GUARDIÃ: LAIKA-9 avança no inimigo mais próximo, causa dano alto e atordoa 2,5s!
    let tgt = null, bestD = 28;
    for(const e of enemies){
      if(e.userData.dead || e.userData.illus) continue;
      const d = Math.hypot(e.position.x - pos.x, e.position.z - pos.z);
      if(d < bestD){ bestD = d; tgt = e; }
    }
    const baseDmg = (10 + lv * 3.5) * (fed ? 1.4 : 1);
    if(tgt){
      _petRt.x = tgt.position.x - Math.sin(curYaw) * .8;
      _petRt.z = tgt.position.z - Math.cos(curYaw) * .8;
      const ty = tgt.position.y || 0;
      if(typeof spawnShockwave === 'function') spawnShockwave(tgt.position.x, ty + .6, tgt.position.z, 5.5, 0xffd34a, .35);
      burst(tgt.position.x, ty + 1.0, tgt.position.z, 0xffaa33, 24, 9);
      for(const e of enemies){
        if(e.userData.dead) continue;
        const d2 = Math.hypot(e.position.x - tgt.position.x, e.position.z - tgt.position.z);
        if(d2 < 4.6){
          const dv = (e === tgt) ? baseDmg : baseDmg * .55;
          e.userData.hp -= dv; e.userData.fl = 1; e.userData.fz = Math.max(e.userData.fz || 0, 2.5);
          if(typeof mpDamageNetEnemy === 'function') mpDamageNetEnemy(e, dv);
          dmgPop(e.position.x, e.position.y + 1.3, e.position.z, (e===tgt?'INVESTIDA! ':'') + Math.round(dv), '#ffd34a');
          if(e.userData.hp <= 0) killE(e);
        }
      }
      snd(280, .28, 'sawtooth', .14, 110);
      showLog(`🐶 <b>${nm} — INVESTIDA GUARDIÃ!</b> Causou <b>${Math.round(baseDmg)} de dano</b> e atordoou por 2,5s!`);
    }else{
      if(typeof spawnShockwave === 'function') spawnShockwave(_petRt.x, _petRt.y + .5, _petRt.z, 6.5, 0xffd34a, .35);
      burst(_petRt.x, _petRt.y + .9, _petRt.z, 0xffd34a, 18, 7);
      showLog(`🐶 <b>${nm} — LATIDO DE GUARDA!</b> Nenhum inimigo por perto, área segura!`);
    }
  }
}

let _petHudSig='';
function updPetSkillHUD(){
  const show = playing && !paused && petOn && !scoutOn && !takeoff && !window._wardOpen;
  const showE = playing && !paused && !scoutOn && !takeoff && !window._wardOpen && !mp.elim;
  const sp = getActivePetType();
  const cd = Math.max(0, _petRt.skillCd || 0);
  const cdStep = Math.ceil(cd * 4);
  const sig = `${show?1:0}|${showE?1:0}|${sp}|${cdStep}`;
  if(sig === _petHudSig) return;
  _petHudSig = sig;
  const btn = $('petskillb');
  if(btn){
    btn.style.display = show ? 'flex' : 'none';
    if(show){
      const frac = 1 - Math.min(1, cd / (_petRt.skillMaxCd || 25));
      btn.classList.toggle('ready', cd <= 0);
      btn.classList.toggle('cooling', cd > 0);
      if($('ps-ring')) $('ps-ring').style.strokeDashoffset = (176 * (1 - frac)).toFixed(1);
      if($('ps-ico')) $('ps-ico').textContent = sp==='drone' ? '🛸' : sp==='cat' ? '🐱' : '🐶';
      if($('ps-cd')) $('ps-cd').textContent = cd > 0 ? Math.ceil(cd) + 's' : (touch ? 'PET' : '[5]');
    }
  }
  const eb = $('emoteb'), ew = $('emotewheel');
  if(eb){
    eb.style.display = showE ? 'inline-flex' : 'none';
    if(!showE && ew) ew.classList.remove('open');
  }
}

function updLobbyPet(vx, vy, vz, dt){
  const sp = getActivePetType();
  const isVeh = !!(window._wardOpen && window._wardTab === 'veiculos');
  ['drone','cat','dog'].forEach(k => { petRig3D[k].root.visible = petOn && !isVeh && (k === sp); });
  if(petCorner3D){
    petCorner3D.dRing.rotation.z += dt * 2.2;
    if(petCorner3D.sign) petCorner3D.sign.visible = !window._wardOpen && playing;
  }
  updPetHearts(dt);
  if(!petOn || isVeh) return;
  const m = petRig3D[sp];
  const px = vx - 1.12, pz = vz + 0.34, py = H(px, pz);
  _petRt.x = px; _petRt.y = py; _petRt.z = pz;
  m.root.position.set(px, py, pz);
  if(window._wardOpen && window._wardTab === 'pet'){
    if(!window._lbDrag){
      window._wardPetYaw = (window._wardPetYaw || 0) + (window._wardPetVel || 0) * dt;
      window._wardPetVel = (window._wardPetVel || 0) * Math.pow(.04, dt);
    }
    m.root.rotation.y = (window._wardPetYaw || 0) + .22;
  }else{
    m.root.rotation.y = (window._lbYaw||0)*.35 + .28;
  }
  if(m.plate) m.plate.sp.visible = true;
  animatePetRig(sp, dt, false, false);
}

function updPetSystem(dt){
  const sp = getActivePetType();
  if(petCorner3D){
    petCorner3D.dRing.rotation.z += dt * 2.4;
    if(petCorner3D.sign) petCorner3D.sign.visible = playing && curPlanet === 'kerberos' && !window._wardOpen && Math.hypot(pos.x - (B.x+3.8), pos.z - (B.z+2.8)) < 16;
  }
  if(!paused){
    _petRt.skillCd = Math.max(0, (_petRt.skillCd || 0) - dt);
    _petRt.vortexT = Math.max(0, (_petRt.vortexT || 0) - dt);
    _petRt.sonarBoostT = Math.max(0, (_petRt.sonarBoostT || 0) - dt);
    _petRt.catRushT = Math.max(0, (_petRt.catRushT || 0) - dt);
  }
  updPetSkillHUD();
  const vis = playing && petOn && !scoutOn && !mirrorMode && !inShipCabin && !takeoff && !window._wardOpen;
  ['drone','cat','dog'].forEach(k => { petRig3D[k].root.visible = vis && (k === sp); });
  updPetHearts(dt);
  if(!vis) return;
  _petRt.petCd = Math.max(0, _petRt.petCd - dt);
  if(_petRt.buffT > 0) _petRt.buffT = Math.max(0, _petRt.buffT - dt);
  if(petCelebT > 0){ petCelebT -= dt; if(Math.random()<.24) burst(_petRt.x, _petRt.y+1.2, _petRt.z, 0xffd34a, 1, 3); }

  const m = petRig3D[sp], lv = getPetAff(sp).lv, fed = _petRt.buffT > 0;
  const isBase = SV.petMode === 'base' && curPlanet === 'kerberos' && curBunker < 0 && !DUNG.inDung && !TOWER.inTower && !inCave && !inPulseDim;

  // Destino do Pet (Seguir Vega ou Descansar no Cantinho do Pet na Base!)
  let tx, tz;
  if(isBase && petCorner3D){
    if(sp === 'cat'){ tx = petCorner3D.bedPos.x; tz = petCorner3D.bedPos.z; }
    else if(sp === 'dog'){ tx = petCorner3D.bowlPos.x; tz = petCorner3D.bowlPos.z; }
    else{ tx = petCorner3D.dockPos.x; tz = petCorner3D.dockPos.z; }
  }else if(isBase){
    _petRt.baseRoamA += dt * .22;
    tx = B.x + Math.cos(_petRt.baseRoamA) * 3.8;
    tz = B.z + Math.sin(_petRt.baseRoamA) * 3.8;
  }else{
    const ang = curYaw + 2.25;
    tx = pos.x + Math.sin(ang) * 1.95;
    tz = pos.z + Math.cos(ang) * 1.95;
  }

  // Cachorro LAIKA-9: avança para morder Sombra próxima!
  let attackTgt = null;
  if(sp === 'dog' && !paused && !isBase){
    _petRt.biteCd = Math.max(0, _petRt.biteCd - dt);
    _petRt.barkCd = Math.max(0, _petRt.barkCd - dt);
    let bestD = 10.5;
    for(const e of enemies){
      if(e.userData.dead || e.userData.illus) continue;
      const d = Math.hypot(e.position.x - pos.x, e.position.z - pos.z);
      if(e.userData.ty === 'st' && d < 18 && _petRt.barkCd <= 0){
        _petRt.barkCd = 9; playPetVoiceSFX('dog', false);
        showLog(`🐶 <b>${getPetDisplayName('dog')} latiu!</b> Sombra Furtiva detectada por perto!`);
      }
      if(d < bestD){ bestD = d; attackTgt = e; }
    }
    if(attackTgt){ tx = attackTgt.position.x; tz = attackTgt.position.z; }
  }

  const dx = tx - _petRt.x, dz = tz - _petRt.z, dist = Math.hypot(dx, dz);
  if(dist > 28){ _petRt.x = tx; _petRt.z = tz; }
  const spd = attackTgt ? 12.5 : (isBase ? 2.8 : (dist > 6 ? 13 : 6.8));
  const moving = dist > (isBase ? .28 : .65);
  if(moving && !paused){
    _petRt.x += (dx / (dist||1)) * Math.min(dist, spd * dt);
    _petRt.z += (dz / (dist||1)) * Math.min(dist, spd * dt);
    _petRt.yaw = Math.atan2(dx, dz);
  }else if(isBase){
    _petRt.yaw = Math.atan2(pos.x - _petRt.x, pos.z - _petRt.z);
  }else{
    _petRt.yaw = curYaw;
  }
  const flatGround = (curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet!=='kerberos');
  _petRt.y = flatGround ? 0 : H(_petRt.x, _petRt.z);
  const bedLift = (isBase && !moving && sp === 'cat') ? .16 : 0;
  m.root.position.set(_petRt.x, _petRt.y + bedLift, _petRt.z);
  m.root.rotation.y = _petRt.yaw;
  if(m.plate) m.plate.sp.visible = (isBase || Math.hypot(pos.x - _petRt.x, pos.z - _petRt.z) < 10);
  animatePetRig(sp, dt, moving, isBase && !moving);
  if(isBase && !moving && sp === 'drone' && Math.random() < dt * 3){
    burst(_petRt.x, _petRt.y + .45, _petRt.z, 0x55ff99, 1, 2.2);
  }

  if(paused) return;

  // VÓRTICE MAGNÉTICO ativo do BIT-9 (puxa tudo em 30m/38m!)
  if(_petRt.vortexT > 0){
    const vr = fed ? 38 : 30;
    for(const it of items){
      const d = Math.hypot(it.position.x - pos.x, it.position.z - pos.z);
      if(d < vr && d > 1.0){
        const pull = 28 * dt;
        it.position.x += (pos.x - it.position.x)/d * pull;
        it.position.z += (pos.z - it.position.z)/d * pull;
      }
    }
  }

  // HABILIDADE 1 — DRONE BIT-9: Ímã de Coleta (escala com Vínculo e Petisco)
  if(sp === 'drone'){
    const magR = (8.5 + (lv - 1) * 1.4) * (fed ? 1.75 : 1);
    for(const it of items){
      const d = Math.hypot(it.position.x - pos.x, it.position.z - pos.z);
      if(d < magR && d > 1.3){
        const pull = (7.8 + lv * 1.1) * dt;
        it.position.x += (pos.x - it.position.x)/d * pull;
        it.position.z += (pos.z - it.position.z)/d * pull;
      }
    }
  }
  // HABILIDADE 2 — GATO NEBULA: Sonar Felino periódico que marca itens raros próximos
  else if(sp === 'cat'){
    _petRt.sonarCd -= dt;
    if(_petRt.sonarCd <= 0){
      _petRt.sonarCd = fed ? 10 : 16;
      const nearbyRare = items.filter(it => !it.userData.dead && Math.hypot(it.position.x-pos.x, it.position.z-pos.z) < (24 + lv*4)).length;
      if(nearbyRare > 0){
        burst(_petRt.x, _petRt.y + 0.6, _petRt.z, 0x55ffdd, 10, 4.5);
        playPetVoiceSFX('cat', false);
      }
    }
  }
  // HABILIDADE 3 — CACHORRO LAIKA-9: Mordida defensiva + Cavar tesouro lunar!
  else if(sp === 'dog'){
    if(attackTgt && Math.hypot(attackTgt.position.x - _petRt.x, attackTgt.position.z - _petRt.z) < 2.2 && _petRt.biteCd <= 0){
      _petRt.biteCd = fed ? 1.15 : 1.75;
      _petRt.actType = 'bite'; _petRt.actT = 0; _petRt.actDur = .55;
      const bDmg = (2.4 + lv * 0.9) * (fed ? 1.5 : 1);
      attackTgt.userData.hp -= bDmg; attackTgt.userData.fl = 1;
      const kx = attackTgt.position.x - pos.x, kz = attackTgt.position.z - pos.z, kl = Math.hypot(kx, kz) || 1;
      attackTgt.position.x += kx/kl * 2.4; attackTgt.position.z += kz/kl * 2.4;
      playPetVoiceSFX('dog', true);
      burst(attackTgt.position.x, attackTgt.position.y + 0.9, attackTgt.position.z, 0xffaa33, 10, 5);
      dmgPop(attackTgt.position.x, attackTgt.position.y + 1.2, attackTgt.position.z, getPetDisplayName('dog') + '! ' + Math.round(bDmg), '#ffd34a');
      if(attackTgt.userData.hp <= 0) killE(attackTgt);
    }
    if(!isBase && !attackTgt && !moving){
      _petRt.digCd -= dt;
      if(_petRt.digCd <= 0){
        _petRt.digCd = fed ? 22 : 36;
        _petRt.actType = 'dig'; _petRt.actT = 0; _petRt.actDur = 1.4;
        const loot = Math.random() < .25 ? 'cry' : (Math.random() < .5 ? 'ammo' : 'scrap');
        addItem(loot, _petRt.x + Math.sin(_petRt.yaw)*.9, _petRt.z + Math.cos(_petRt.yaw)*.9);
        burst(_petRt.x, _petRt.y + .3, _petRt.z, 0xb8a890, 12, 4);
        playPetVoiceSFX('dog', false);
        showLog(`🦴 <b>${getPetDisplayName('dog')} cavou o solo</b> e achou <b>${loot==='cry'?'1 Cristal':loot==='ammo'?'Munição':'Sucata'}</b>!`);
      }
    }
  }
}

function getNearPetInteract(){
  if(!petOn || !playing || scoutOn || rid || inMech || inHover) return null;
  if(Math.hypot(pos.x - _petRt.x, pos.z - _petRt.z) < 2.8){
    return {act:'petMenu', txt:`[E] INTERAGIR C/ ${getPetDisplayName(getActivePetType())}`};
  }
  return null;
}

function openPetCareUI(){
  openSysUI(renderPetCareUI);
}
function renderPetCareUI(){
  const sp = getActivePetType(), cat = PET_CATALOG[sp], af = getPetAff(sp);
  const buffTxt = _petRt.buffT > 0 ? `BUFF PETISCO: ${Math.ceil(_petRt.buffT)}s` : 'SEM BUFF DE PETISCO';
  $('sysui').innerHTML = sysHead('COMPANHEIRO · ' + getPetDisplayName(sp).toUpperCase(), `${cat.role.toUpperCase()} · VÍNCULO NV ${af.lv}/5 · ${buffTxt}`, 'star', '#ffd34a', '') +
  `<div class="sbody" id="petcareui"><div class="sgrid" style="max-width:680px">
    <div class="scard ok" style="grid-column:1/-1;border-color:#ffd34a">
      <div class="sh"><b style="color:#ffd34a">${getPetDisplayName(sp)} (Vínculo Nv ${af.lv}/5)</b><span class="btag ok">${af.lv>=5?'AURA SUPREMA':af.xp+'/100 XP'}</span></div>
      <small>${cat.desc}</small>
      <div class="dm-progw" style="margin-top:6px"><i style="width:${af.lv>=5?100:af.xp}%"></i></div>
    </div>
    <div class="scard ok">
      <div><b>♥ Fazer Carinho</b><small>${sp==='cat'?'NEBULA se espreguiça todinha e ronrona!':sp==='dog'?'LAIKA-9 pula feliz e abana o rabo!':'BIT-9 faz pirueta holográfica!'} (+35 XP)</small></div>
      <button style="width:100%;padding:10px;background:linear-gradient(180deg,#ff80b5,#d93b7a);color:#240412" onclick="closeCraft();triggerPetAction('pet')">FAZER CARINHO ♥</button>
    </div>
    <div class="scard ok">
      <div><b>🐟 Dar Petisco (Buff 3 min)</b><small>Usa 1 Ração, Biomassa ou Peixe da mochila para turbinar a habilidade do pet (+45 XP).</small></div>
      <button style="width:100%;padding:10px;background:linear-gradient(180deg,#ffd859,#e08b18);color:#210f00" onclick="feedActivePet(false)">DAR PETISCO</button>
    </div>
    <div class="scard">
      <div><b>Comportamento em Expedição</b><small>Escolha se ${cat.short} segue a Eng. Vega ou fica passeando no Domo da Base.</small></div>
      <div style="display:flex;gap:6px;margin-top:4px">
        <button style="flex:1;padding:8px;font-size:11px;background:${SV.petMode==='follow'?'#4cd97b':'#18273d'};color:${SV.petMode==='follow'?'#05160c':'#cfe8ff'}" onclick="SV.petMode='follow';saveShop();renderPetCareUI()">Seguir Vega</button>
        <button style="flex:1;padding:8px;font-size:11px;background:${SV.petMode==='base'?'#c66bff':'#18273d'};color:${SV.petMode==='base'?'#140320':'#cfe8ff'}" onclick="SV.petMode='base';saveShop();renderPetCareUI()">Ficar na Base</button>
      </div>
    </div>
    <div class="scard">
      <div><b>Personalizar &amp; Trocar Espécie</b><small>Troque entre Drone BIT-9, Gato NEBULA e Cachorro LAIKA-9, pelagens e chapéus no Armário 3D.</small></div>
      <div style="display:flex;gap:6px;margin-top:4px">
        <button style="flex:1;padding:8px;font-size:11px;background:#d594ff;color:#140320" onclick="closeCraft();window._wardTab='pet';openWardrobe(true)">Abrir Armário 3D</button>
        <button style="padding:8px 10px;font-size:11px;background:${petOn?'#26374b':'#4cd97b'};color:${petOn?'#dce6f0':'#05160c'}" onclick="togglePet();renderPetCareUI()">${petOn?'Ocultar':'Mostrar'}</button>
      </div>
    </div>
  </div></div>`;
}

function wardSelectPetSpecies(sp){
  if(!PET_CATALOG[sp] || !isPetOwned(sp)) return;
  SV.petType = sp;
  applyPetStyle(); saveShop();
  playPetVoiceSFX(sp, false);
  triggerWardrobeFX();
  renderWardrobe();
}


// 4. LOBBY 3D INTERATIVO (ARRASTAR P/ GIRAR 360° + TOCAR NA VEGA P/ ANIMAÇÃO!)
window._lbYaw = 0; window._lbYawVel = 0; window._lbZoom = 0;
window._lbDrag = false; window._lbEmote = ''; window._lbEmoteT = 0;
window._wardOpen = false; window._wardFromPause = false; window._wardTab = 'trajes';
window._wardWpn = 0;

function triggerVegaLobbyEmote(){
  const emotes = ['wave','salute','helmet','spin'];
  window._lbEmote = emotes[Math.floor(Math.random() * emotes.length)];
  window._lbEmoteT = 1.35;
  snd(640, .12, 'sine', .08, 1080);
  if(typeof A !== 'undefined') burst(A.position.x, A.position.y + 1.35, A.position.z, 0x4fd1ff, 12, 4.2);
}

(() => {
  let dPtr = null, sx = 0, lx = 0, moved = 0;
  function canDrag3D(target){
    if(playing && !window._wardOpen) return false;
    if(cine3d || takeoff || mirrorMode) return false;
    if(!window._wardOpen && $('ov') && $('ov').style.display === 'none') return false;
    if(target && target.closest('button,input,.lb-tile,.lb-prof,.lb-mode,.lb-cont,.lb-play,.wd-panel,.wd-top,#extcard,#ovkits,#shop,#sysui,#keysmodal,#hordepick,#metov')) return false;
    return true;
  }
  window.addEventListener('pointerdown', e => {
    if(!canDrag3D(e.target)) return;
    dPtr = e.pointerId; sx = lx = e.clientX; moved = 0;
    window._lbDrag = true; window._lbYawVel = 0;
  });
  window.addEventListener('pointermove', e => {
    if(dPtr === null || e.pointerId !== dPtr) return;
    const dx = e.clientX - lx; lx = e.clientX;
    moved += Math.abs(dx);
    if(window._wardOpen && window._wardTab === 'pet'){
      window._wardPetYaw = (window._wardPetYaw || 0) + dx * .014;
      window._wardPetVel = dx * .22;
    }else{
      window._lbYaw += dx * .012;
      window._lbYawVel = dx * .22;
    }
  });
  const endD = e => {
    if(dPtr === null || e.pointerId !== dPtr) return;
    dPtr = null; window._lbDrag = false;
    if(moved < 9){
      if(window._wardOpen && window._wardTab === 'veiculos') return;
      if(window._wardOpen && window._wardTab === 'pet'){
        if(petOn) triggerPetAction('pet');
        return;
      }
      // Toque direto na Vega ou no Pet: dispara animação interativa (gato se espreguiça!)
      const nx = e.clientX / innerWidth;
      const onPet = petOn && (window._wardOpen ? (innerWidth > 740 ? nx < .22 : nx < .36 && e.clientY / innerHeight < .5) : (nx > .18 && nx < .42));
      const onVega = window._wardOpen ? (innerWidth > 740 ? nx < .56 : e.clientY / innerHeight < .5) : (nx > .25 && nx < .75);
      if(onPet) triggerPetAction('pet');
      else if(onVega) triggerVegaLobbyEmote();
    }
  };
  window.addEventListener('pointerup', endD);
  window.addEventListener('pointercancel', endD);
})();

// 5. NOVA ABA ARMÁRIO 3D (SEPARADA DA LOJA — TRAJES, CONJUNTOS, ARMAS, VEÍCULOS, ACESSÓRIOS, PET, POSES & 3 LOADOUTS)
const WARD_POSES = [
  {id:'padrao',   name:'Padrão Helios', desc:'Postura equilibrada de exploração.'},
  {id:'combate',  name:'Pronta p/ Combate', desc:'Arma apontada e guarda baixa.'},
  {id:'heroica',  name:'Postura Heroica', desc:'Ombros abertos e presença de comandante.'},
  {id:'relaxada', name:'Relaxada', desc:'Braços soltos em descanso na estação.'},
  {id:'sabre',    name:'Mestre do Sabre', desc:'Guarda elevada exibindo a arma na mão.'}
];
const WARD_SETS = [
  {id:'set_apollo', name:'Conjunto Pioneiro Apollo', col:'#ffd34a', suit:'apollo', wpnSkin:'w0_apollo', veh:'apollo_nasa', pet:'gold', hat:'antenna', pose:'heroica', desc:'Traje NASA + Blaster Apollo-11 + Veículos Apollo + BIT-9 Dourado.'},
  {id:'set_nova',   name:'Conjunto Comandante Estelar', col:'#4fd1ff', suit:'nova', wpnSkin:'w5_nova', veh:'obsidian_neon', pet:'cryo', hat:'crown', pose:'sabre', desc:'Traje Cmdt. Estelar + Sabre Estelar + Veículos Obsidiana + BIT-9 Coroa.'},
  {id:'set_magma',  name:'Conjunto Forja Vulcânica', col:'#ff6622', suit:'magma', wpnSkin:'', veh:'crimson_ops', pet:'crimson', hat:'halo', pose:'combate', desc:'Guardião de Magma + Veículos Carmesim + BIT-9 Carmesim.'},
  {id:'set_cryo',   name:'Conjunto Protocolo Criogênico', col:'#7fe8ff', suit:'cryo', wpnSkin:'', veh:'cryo_azure', pet:'cryo', hat:'halo', pose:'padrao', desc:'Explorador Polar MK-II + Veículos Criogênico + BIT-9 Gelo.'},
  {id:'set_pulse',  name:'Conjunto Abismo do Pulso', col:'#c66bff', suit:'pulse', wpnSkin:'w4_nova', veh:'obsidian_neon', pet:'crater', hat:'halo', pose:'sabre', desc:'Espectro da Cratera + Tesla Galáctico + Veículos Obsidiana + BIT-9 Pulso.'}
];

function triggerWardrobeFX(){
  let fl = $('wardfx');
  if(!fl){
    fl = document.createElement('div');
    fl.id = 'wardfx'; fl.className = 'wd-flash';
    document.body.appendChild(fl);
  }
  fl.classList.add('on');
  setTimeout(() => fl.classList.remove('on'), 60);
  // Som metálico de encaixe + escaneamento holográfico + partículas em volta da Vega!
  snd(320, .08, 'triangle', .1, 680);
  setTimeout(() => snd(960, .14, 'sine', .09, 1480), 45);
  if(typeof A !== 'undefined'){
    burst(A.position.x, A.position.y + 1.15, A.position.z, 0x7fe8ff, 16, 4.8);
    burst(A.position.x, A.position.y + 1.45, A.position.z, 0xd594ff, 10, 3.6);
  }
}

function _ensureWardrobeDOM(){
  let w = $('wardrobe');
  if(!w){
    w = document.createElement('div');
    w.id = 'wardrobe';
    document.body.appendChild(w);
  }
  // Garante CSS do Armário mesmo se style.css estiver em cache antigo!
  if(!$('wardrobe-fallback-css')){
    const cs = getComputedStyle(w);
    if(cs.position !== 'fixed'){
      const st = document.createElement('style');
      st.id = 'wardrobe-fallback-css';
      st.textContent = `
        #wardrobe{position:fixed!important;inset:0!important;z-index:27!important;display:none;pointer-events:none;background:linear-gradient(90deg,rgba(4,8,16,0) 0%,rgba(4,8,16,.14) 48%,rgba(6,11,20,.9) 58%,rgba(6,11,20,.97) 100%)}
        .wd-top{position:fixed;top:10px;left:12px;z-index:2;display:flex;align-items:center;gap:8px;pointer-events:auto}
        .wd-badge{background:rgba(10,18,32,.88);border:1.5px solid rgba(213,148,255,.55);border-radius:10px;padding:6px 12px;display:flex;flex-direction:column}
        .wd-badge b{font-family:monospace;font-size:12px;color:#e5b3ff;letter-spacing:1.4px}
        .wd-badge small{font-family:monospace;font-size:9.5px;color:#9cc2e6}
        .wd-panel{position:fixed;top:0;right:0;bottom:0;width:min(450px,48vw);display:flex;flex-direction:column;pointer-events:auto;background:linear-gradient(175deg,rgba(13,20,34,.96),rgba(7,12,22,.99));border-left:1.5px solid rgba(213,148,255,.4);box-shadow:-12px 0 38px rgba(0,0,0,.75);padding:12px;gap:9px;z-index:3}
        .wd-head{display:flex;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid rgba(255,255,255,.08);padding-bottom:8px}
        .wd-tabs{display:flex;gap:5px;flex-wrap:wrap}
        .wd-tab{flex:1 1 70px;padding:7px 6px!important;font-size:10.5px!important;background:#152033!important;color:#b4cbe2!important;border:1px solid #2b3d57!important}
        .wd-tab.on{background:linear-gradient(180deg,#d594ff,#8e3de6)!important;color:#120321!important;border-color:#f0d6ff!important}
        .wd-body{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:8px}
        .wd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:7px}
        .wd-card{background:#111927;border:1.5px solid #253449;border-radius:8px;padding:9px;display:flex;flex-direction:column;justify-content:space-between;gap:6px;cursor:pointer}
        .wd-card.eq{border-color:#4cd97b;background:linear-gradient(160deg,#12291c,#0e1924)}
        .wd-card b{font-size:12px;color:#eef6ff}.wd-card small{font-size:10.5px;color:#9ab6d1;line-height:1.3}
        .wd-sec{font-family:monospace;font-size:10px;font-weight:900;color:#7fe8ff;letter-spacing:1.2px;text-transform:uppercase;border-bottom:1px solid rgba(79,209,255,.2);padding-bottom:3px;margin-top:4px;display:flex;justify-content:space-between}
        @media(max-width:740px){.wd-panel{top:auto;left:0;right:0;bottom:0;width:100%;height:56vh;border-left:0;border-top:2px solid rgba(213,148,255,.5);border-radius:16px 16px 0 0}.wd-grid{grid-template-columns:1fr 1fr}}
      `;
      document.head.appendChild(st);
    }
  }
  return w;
}
// === VITRINE 3D DO ARMÁRIO: CÂMERA POR ABA, ESTÚDIO DE LUZ (4 MODOS) & VEÍCULOS 3D AO VIVO ===
window._wardVehType = 'rover';
window._wardPetYaw = 0; window._wardPetVel = 0;

const WARD_LIGHTS = [
  {id:'day',      name:'Helios Dia',   sun:0xfff4e2, si:1.35, hemiSky:0x8cb8ff, hemiGnd:0x2a221d, hi:.62, rim:0x4fd1ff, ri:.85,  key:0xfff2dc, ki:.65, fog:0x091326},
  {id:'neon',     name:'Noite Neon',   sun:0x4866bb, si:.42,  hemiSky:0x321c6e, hemiGnd:0x080c1a, hi:.48, rim:0xc66bff, ri:2.4,  key:0x4fd1ff, ki:1.65, fog:0x050816},
  {id:'polar',    name:'Luz Polar',    sun:0xd8f4ff, si:1.25, hemiSky:0x9be6ff, hemiGnd:0x1b344d, hi:.72, rim:0x7fe8ff, ri:1.75, key:0xd8f8ff, ki:1.0,  fog:0x0c2036},
  {id:'volcanic', name:'Vulcânica',    sun:0xff9c5a, si:1.18, hemiSky:0xff7733, hemiGnd:0x2c1109, hi:.58, rim:0xff4a22, ri:2.1,  key:0xffaa44, ki:1.25, fog:0x1c0b08}
];

let _wardSavedLight = null;
const wardStudioLights = (() => {
  const g = new THREE.Group(); g.visible = false;
  const key = new THREE.PointLight(0xffffff, 1.0, 14); key.position.set(1.8, 2.8, 2.8); g.add(key);
  const rim = new THREE.PointLight(0x4fd1ff, 1.4, 14); rim.position.set(-2.2, 2.4, -2.0); g.add(rim);
  S.add(g);
  return {g, key, rim};
})();

const wardVehStage = (() => {
  const root = new THREE.Group(); root.visible = false;
  const mHull = new THREE.MeshStandardMaterial({color:0xd97324, metalness:.68, roughness:.28});
  const mTrim = new THREE.MeshStandardMaterial({color:0x263242, metalness:.75, roughness:.32});
  const mNeon = new THREE.MeshBasicMaterial({color:0x4fd1ff});
  const mTire = new THREE.MeshStandardMaterial({color:0x161c24, roughness:.78, metalness:.25});
  const mGlass = new THREE.MeshStandardMaterial({color:0x7fe8ff, emissive:0x14507a, emissiveIntensity:.55, metalness:.85, roughness:.12});

  // Pedestal giratório holográfico
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.92, .14, 28), mTrim); pad.position.y = .07; root.add(pad);
  const padR = new THREE.Mesh(new THREE.TorusGeometry(1.80, .04, 6, 36), mNeon); padR.rotation.x = Math.PI/2; padR.position.y = .15; root.add(padR);

  // 1) ROVER 3D (Preview)
  const roverG = new THREE.Group(); roverG.position.y = .22; root.add(roverG);
  const rBody = new THREE.Mesh(new THREE.BoxGeometry(1.55, .48, 2.35), mHull); rBody.position.y = .62; roverG.add(rBody);
  const rCab  = new THREE.Mesh(new THREE.BoxGeometry(1.22, .44, 1.05), mGlass); rCab.position.set(0, 1.04, .12); roverG.add(rCab);
  const rRoof = new THREE.Mesh(new THREE.BoxGeometry(1.28, .10, 1.12), mTrim); rRoof.position.set(0, 1.28, .12); roverG.add(rRoof);
  const rBar  = new THREE.Mesh(new THREE.BoxGeometry(1.48, .10, .14), mNeon); rBar.position.set(0, .64, 1.19); roverG.add(rBar);
  const rRack = new THREE.Mesh(new THREE.BoxGeometry(1.15, .36, .72), mTrim); rRack.position.set(0, .96, -.78); roverG.add(rRack);
  for(const sx of [-.92, .92]) for(const sz of [-.82, 0, .82]){
    const wh = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .22, 14), mTire); wh.rotation.z = Math.PI/2; wh.position.set(sx, .32, sz); roverG.add(wh);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .24, 10), mNeon); hub.rotation.z = Math.PI/2; hub.position.set(sx, .32, sz); roverG.add(hub);
  }

  // 2) MECH TITÃ-9 3D (Preview)
  const mechG = new THREE.Group(); mechG.position.y = .18; mechG.scale.setScalar(.72); mechG.visible = false; root.add(mechG);
  for(const sx of [-.65, .65]){
    const leg = new THREE.Mesh(new THREE.BoxGeometry(.42, 1.35, .48), mTrim); leg.position.set(sx, .72, 0); mechG.add(leg);
    const kn  = new THREE.Mesh(new THREE.BoxGeometry(.46, .34, .54), mHull); kn.position.set(sx, .95, .06); mechG.add(kn);
    const ft  = new THREE.Mesh(new THREE.BoxGeometry(.54, .22, .82), mTire); ft.position.set(sx, .12, .12); mechG.add(ft);
  }
  const mTorso = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.28, 1.18), mHull); mTorso.position.set(0, 1.98, 0); mechG.add(mTorso);
  const mVis   = new THREE.Mesh(new THREE.BoxGeometry(1.02, .42, .22), mGlass); mVis.position.set(0, 2.15, .56); mechG.add(mVis);
  const mCore  = new THREE.Mesh(new THREE.OctahedronGeometry(.22, 0), mNeon); mCore.position.set(0, 1.72, .62); mechG.add(mCore);
  for(const sx of [-1.18, 1.18]){
    const sh = new THREE.Mesh(new THREE.BoxGeometry(.58, .66, .88), mHull); sh.position.set(sx, 2.38, 0); mechG.add(sh);
    const gn = new THREE.Mesh(new THREE.CylinderGeometry(.14, .16, 1.25, 10), mTrim); gn.rotation.x = Math.PI/2; gn.position.set(sx, 1.88, .55); mechG.add(gn);
    const tp = new THREE.Mesh(new THREE.TorusGeometry(.16, .035, 6, 14), mNeon); tp.position.set(sx, 1.88, 1.16); mechG.add(tp);
  }

  // 3) HOVERBIKE 3D (Preview)
  const hoverG = new THREE.Group(); hoverG.position.y = .72; hoverG.visible = false; root.add(hoverG);
  const hHull = new THREE.Mesh(new THREE.BoxGeometry(.68, .36, 2.45), mHull); hoverG.add(hHull);
  const hNose = new THREE.Mesh(new THREE.ConeGeometry(.38, 1.05, 6), mHull); hNose.rotation.x = Math.PI/2; hNose.position.set(0, -.02, 1.65); hoverG.add(hNose);
  const hSeat = new THREE.Mesh(new THREE.BoxGeometry(.54, .22, .95), mTrim); hSeat.position.set(0, .24, -.25); hoverG.add(hSeat);
  const hWind = new THREE.Mesh(new THREE.BoxGeometry(.52, .34, .46), mGlass); hWind.position.set(0, .32, .66); hWind.rotation.x = -.45; hoverG.add(hWind);
  for(const sx of [-.42, .42]){
    const wg = new THREE.Mesh(new THREE.BoxGeometry(.26, .10, 1.35), mTrim); wg.position.set(sx, -.08, .12); hoverG.add(wg);
    const st = new THREE.Mesh(new THREE.BoxGeometry(.08, .08, 1.95), mNeon); st.position.set(sx*.92, .02, .12); hoverG.add(st);
  }
  const hThr = new THREE.Mesh(new THREE.ConeGeometry(.26, .62, 10), mNeon); hThr.rotation.x = -Math.PI/2; hThr.position.set(0, 0, -1.48); hoverG.add(hThr);

  S.add(root);
  return {
    root, padR, roverG, mechG, hoverG,
    applySkin(){
      const sk = (typeof getEqVehSkin === 'function') ? getEqVehSkin() : null;
      if(!sk) return;
      mHull.color.set(sk.hull); mHull.emissive.setHex(sk.em || 0); mHull.emissiveIntensity = sk.ei || .12;
      mHull.metalness = sk.met !== undefined ? sk.met : .65; mHull.roughness = sk.rou !== undefined ? sk.rou : .28;
      mTrim.color.set(sk.trim); mNeon.color.set(sk.neon);
    }
  };
})();

function applyWardrobeLighting(){
  if(!window._wardOpen) return;
  const preset = WARD_LIGHTS.find(x => x.id === (SV.wardLight || 'day')) || WARD_LIGHTS[0];
  if(!_wardSavedLight){
    _wardSavedLight = {
      sunCol: sun.color.getHex(), sunI: sun.intensity,
      hemiSky: hemi.color.getHex(), hemiGnd: hemi.groundColor.getHex(), hemiI: hemi.intensity,
      fogCol: S.fog ? S.fog.color.getHex() : null,
      bgCol: S.background ? S.background.getHex() : null
    };
  }
  sun.color.setHex(preset.sun); sun.intensity = preset.si;
  hemi.color.setHex(preset.hemiSky); hemi.groundColor.setHex(preset.hemiGnd); hemi.intensity = preset.hi;
  if(S.fog) S.fog.color.setHex(preset.fog);
  if(S.background) S.background.setHex(preset.fog);
  wardStudioLights.key.color.setHex(preset.key); wardStudioLights.key.intensity = preset.ki;
  wardStudioLights.rim.color.setHex(preset.rim); wardStudioLights.rim.intensity = preset.ri;
  wardStudioLights.g.visible = true;
}
function restoreWardrobeLighting(){
  wardStudioLights.g.visible = false;
  wardStudioLights.key.intensity = 0;
  wardStudioLights.rim.intensity = 0;
  if(_wardSavedLight){
    sun.color.setHex(_wardSavedLight.sunCol); sun.intensity = _wardSavedLight.sunI;
    hemi.color.setHex(_wardSavedLight.hemiSky); hemi.groundColor.setHex(_wardSavedLight.hemiGnd); hemi.intensity = _wardSavedLight.hemiI;
    if(S.fog && _wardSavedLight.fogCol !== null) S.fog.color.setHex(_wardSavedLight.fogCol);
    if(S.background && _wardSavedLight.bgCol !== null) S.background.setHex(_wardSavedLight.bgCol);
    _wardSavedLight = null;
  }
}
function setWardrobeLight(id){
  SV.wardLight = id; saveShop();
  applyWardrobeLighting();
  snd(680, .09, 'sine', .07, 980);
  if(window._wardOpen) renderWardrobe();
}
function setWardrobeVehType(vt){
  window._wardVehType = vt;
  snd(640, .08, 'sine', .07, 920);
  if(window._wardOpen) renderWardrobe();
}

const _wdCamCur = new THREE.Vector3(), _wdLookCur = new THREE.Vector3();
let _wdCamInit = false;
function updWardrobeStage(vx, vy, vz, dt, sway){
  const isPort = innerWidth <= 740;
  const open = !!window._wardOpen;
  const tab = window._wardTab || 'trajes';

  // Vitrine 3D de Veículos (somente quando Armário aberto na aba Veículos)
  const showVeh = open && tab === 'veiculos';
  wardVehStage.root.visible = showVeh;
  if(showVeh){
    wardVehStage.applySkin();
    wardVehStage.root.position.set(vx, vy, vz);
    wardVehStage.root.rotation.y = (window._lbYaw || 0) + tm * .45;
    wardVehStage.padR.rotation.z += dt * 1.8;
    const vt = window._wardVehType || 'rover';
    wardVehStage.roverG.visible = (vt === 'rover');
    wardVehStage.mechG.visible  = (vt === 'mech');
    wardVehStage.hoverG.visible = (vt === 'hover');
    if(vt === 'hover') wardVehStage.hoverG.position.y = .72 + Math.sin(tm * 3.2) * .12;
  }

  // Luzes de estúdio posicionadas relativas ao alvo
  if(open){
    wardStudioLights.g.position.set(vx, vy, vz);
    applyWardrobeLighting();
  }else{
    wardStudioLights.g.visible = false;
  }

  // Alvos de câmera inteligentes por aba!
  let tCamX, tCamY, tCamZ, tLookX, tLookY, tLookZ;
  if(!open){
    const dist = 5.2;
    tCamX = vx + Math.sin(sway) * dist;
    tCamY = vy + 2.05 + Math.sin(tm * .6) * .08;
    tCamZ = vz + Math.cos(sway) * dist;
    tLookX = vx; tLookY = vy + 1.35; tLookZ = vz - .2;
  }else if(tab === 'pet'){
    // Zoom focado direto no Pet ativo (BIT-9 / NEBULA / LAIKA-9)
    const sp = getActivePetType();
    const px = vx - 1.12, pz = vz + 0.34, py = H(px, pz);
    const focusY = (sp === 'drone') ? 1.48 : 0.72;
    const dist = (sp === 'drone') ? (isPort ? 2.55 : 2.35) : (isPort ? 2.35 : 2.15);
    const offX = isPort ? 0 : 0.72;
    tCamX = px + offX;
    tCamY = py + focusY + (isPort ? 0.25 : 0.22);
    tCamZ = pz + dist;
    tLookX = px + offX;
    tLookY = py + focusY - (isPort ? 0.36 : 0.04);
    tLookZ = pz;
  }else if(tab === 'armas'){
    // Zoom na Eng. Vega focado no torso e na arma 3D na mão!
    const dist = isPort ? 2.85 : 2.55;
    const offX = isPort ? 0.15 : 0.88;
    tCamX = vx + offX;
    tCamY = vy + (isPort ? 1.55 : 1.45);
    tCamZ = vz + dist;
    tLookX = vx + offX;
    tLookY = vy + (isPort ? 0.98 : 1.28);
    tLookZ = vz;
  }else if(tab === 'veiculos'){
    // Enquadramento amplo da plataforma giratória de veículos 3D!
    const dist = isPort ? 4.9 : 4.55;
    const offX = isPort ? 0 : 1.35;
    tCamX = vx + offX;
    tCamY = vy + (isPort ? 2.25 : 2.05);
    tCamZ = vz + dist;
    tLookX = vx + offX;
    tLookY = vy + (isPort ? 0.52 : 0.95);
    tLookZ = vz;
  }else{
    // Trajes / Poses & Slots: corpo inteiro da Eng. Vega + Pet ao lado
    const dist = isPort ? 4.15 : 3.65;
    const offX = isPort ? 0 : 1.12;
    tCamX = vx + offX;
    tCamY = vy + (isPort ? 1.98 : 1.72);
    tCamZ = vz + dist;
    tLookX = vx + offX;
    tLookY = vy + (isPort ? 0.82 : 1.20);
    tLookZ = vz - .15;
  }

  if(!_wdCamInit){
    _wdCamCur.set(tCamX, tCamY, tCamZ);
    _wdLookCur.set(tLookX, tLookY, tLookZ);
    _wdCamInit = true;
  }else{
    const k = Math.min(1, 7.5 * dt);
    _wdCamCur.x += (tCamX - _wdCamCur.x) * k;
    _wdCamCur.y += (tCamY - _wdCamCur.y) * k;
    _wdCamCur.z += (tCamZ - _wdCamCur.z) * k;
    _wdLookCur.x += (tLookX - _wdLookCur.x) * k;
    _wdLookCur.y += (tLookY - _wdLookCur.y) * k;
    _wdLookCur.z += (tLookZ - _wdLookCur.z) * k;
  }
  C.position.copy(_wdCamCur);
  C.lookAt(_wdLookCur);
}

// === RODA RÁPIDA DE EMOTES IN-GAME (SOLO & ONLINE CO-OP) ===
let _igEmote = '', _igEmoteT = 0;
function toggleEmoteWheel(){
  if(!playing || paused || scoutOn || takeoff || window._wardOpen) return;
  const ew = $('emotewheel'); if(!ew) return;
  ew.classList.toggle('open');
  snd(620, .07, 'sine', .07, ew.classList.contains('open') ? 960 : 480);
}
function triggerInGameEmote(kind){
  const ew = $('emotewheel'); if(ew) ew.classList.remove('open');
  if(!playing || paused || rid || inMech || scoutOn) return;
  if(kind === 'pet'){
    if(!petOn){ showLog('Ative seu Pet primeiro no Pause ou no Armário 3D!'); return; }
    _petRt.x = pos.x + Math.sin(curYaw + .4) * 1.65;
    _petRt.z = pos.z + Math.cos(curYaw + .4) * 1.65;
    triggerPetAction('pet');
    _igEmote = 'wave'; _igEmoteT = 1.25;
    return;
  }
  const labels = {wave:'ACENANDO! 👋', salute:'CONTINÊNCIA! 🫡', spin:'GIRO HELIOS! ✨', weapon:'PRONTA P/ COMBATE! 🔫'};
  _igEmote = kind;
  _igEmoteT = 1.45;
  snd(kind === 'spin' ? 780 : 640, .14, 'sine', .09, kind === 'spin' ? 1320 : 1020);
  burst(pos.x, pos.y + 1.35, pos.z, kind === 'spin' ? 0xffd34a : 0x4fd1ff, 12, 4.5);
  dmgPop(pos.x, pos.y + 2.25, pos.z, labels[kind] || 'EMOTE!', '#7fe8ff');
  if(typeof mp !== 'undefined' && mp.on && typeof mpSend === 'function'){
    mpSend({t:'emote', kind, txt:labels[kind] || 'EMOTE!', who:mpGetName()});
    if(typeof mpAddChat === 'function') mpAddChat(`<b>${mpGetName()}:</b> ${labels[kind] || 'EMOTE!'}`, 'ok');
  }
}
function updInGameEmote(dt){
  if(_igEmoteT <= 0) return;
  _igEmoteT = Math.max(0, _igEmoteT - dt);
  if(rid || inMech || inHover || firstPerson) return;
  const p = _igEmoteT;
  if(_igEmote === 'wave'){
    armL.rotation.set(-2.5, 0, .35 + Math.sin(tm * 16) * .38);
  }else if(_igEmote === 'salute'){
    armR.rotation.set(-2.22, .35, -.28);
  }else if(_igEmote === 'spin'){
    A.rotation.y += p * 6.2;
    armL.rotation.set(-1.1, 0, .45);
    armR.rotation.set(-1.1, 0, -.45);
  }else if(_igEmote === 'weapon'){
    armR.rotation.set(-1.55, .28, -.16);
    armL.rotation.set(-.52, .32, .16);
  }
}

let _wardLastOpen = 0;
function openWardrobe(fromPause){
  const nowT = Date.now();
  if(nowT - _wardLastOpen < 220 && window._wardOpen) return;
  _wardLastOpen = nowT;
  window._wardOpen = true;
  window._wardFromPause = !!fromPause;
  window._wardWpn = (typeof wpn === 'number') ? wpn : 0;
  _wdCamInit = false;
  if(fromPause) paused = true;
  if($('ov') && !playing) $('ov').style.display = 'none';
  if($('shop')) $('shop').style.display = 'none';
  if($('sysui')) $('sysui').style.display = 'none';
  if($('emotewheel')) $('emotewheel').classList.remove('open');
  document.body.classList.add('in-wardrobe');
  applyWardrobeLighting();
  const w = _ensureWardrobeDOM();
  w.style.display = 'block';
  try{ snd(620, .14, 'sine', .09, 1040); }catch(e){}
  try{
    renderWardrobe();
  }catch(err){
    w.innerHTML = `<div class="wd-panel" style="padding:18px"><b style="color:#ff6b4a">Erro no Armário:</b><small style="color:#fff">${err && err.message ? err.message : err}</small><button class="bclose" onclick="closeWardrobe()">FECHAR</button></div>`;
  }
}
function closeWardrobe(){
  window._wardOpen = false;
  wardVehStage.root.visible = false;
  restoreWardrobeLighting();
  document.body.classList.remove('in-wardrobe');
  const w = $('wardrobe');
  if(w) w.style.display = 'none';
  if(window._wardFromPause){
    window._wardFromPause = false;
    paused = false;
  }else if(!playing && $('ov')){
    $('ov').style.display = 'flex';
  }
  snd(420, .1, 'sine', .07, 260);
  updMenuCurrencyBtns();
}
function wardEquipSuit(id){
  if(!SV.sk.includes(id)) return;
  SV.eq = id;
  applyEquippedSkin();
  saveShop();
  triggerWardrobeFX();
  renderWardrobe();
}
function wardEquipSet(setId){
  const st = WARD_SETS.find(x => x.id === setId); if(!st) return;
  let applied = 0;
  if(SV.sk.includes(st.suit)){ SV.eq = st.suit; applied++; }
  if(st.wpnSkin && (SV.wsk||[]).includes(st.wpnSkin)){
    const wk = WSK.find(x => x.id === st.wpnSkin);
    if(wk){ SV.weq[wk.wpn] = wk.id; window._wardWpn = wk.wpn; applied++; }
  }
  if((SV.vsk||['helios']).includes(st.veh)){ SV.veq = st.veh; applied++; }
  SV.petSkin = st.pet; SV.petHat = st.hat; SV.pose = st.pose; SV.petSkins=SV.petSkins||{}; SV.petHats=SV.petHats||{}; SV.petSkins.drone=st.pet; SV.petHats[getActivePetType()]=st.hat;
  applyEquippedSkin(); applyVehTheme(); applyPetStyle();
  saveShop(); triggerWardrobeFX();
  renderWardrobe();
}
function wardToggleAcc(k){
  SV.acc = SV.acc || {visor:0, cape:0, turbo:0};
  SV.acc[k] = SV.acc[k] ? 0 : 1;
  accState[k] = SV.acc[k];
  applyVegaAcc();
  saveShop(); triggerWardrobeFX();
  renderWardrobe();
}
function wardSetPet(skinId, hatId){
  const sp = getActivePetType();
  SV.petSkins = SV.petSkins || {drone:'helios', cat:'apollo_cat', dog:'caramelo'};
  SV.petHats  = SV.petHats  || {drone:'none', cat:'none', dog:'none'};
  if(skinId){ SV.petSkins[sp] = skinId; if(sp==='drone') SV.petSkin = skinId; }
  if(hatId){ SV.petHats[sp] = hatId; if(sp==='drone') SV.petHat = hatId; }
  applyPetStyle();
  saveShop(); triggerWardrobeFX();
  renderWardrobe();
}
function wardSetPose(poseId){
  SV.pose = poseId;
  saveShop();
  snd(720, .1, 'sine', .08, 1080);
  renderWardrobe();
}
function wardSaveLoadout(slot){
  SV.loadouts = SV.loadouts || [null, null, null];
  const suitObj = SK.find(x => x[0] === SV.eq);
  SV.loadouts[slot] = {
    name: (suitObj ? suitObj[1].split(' ')[0] : 'Custom') + ' #' + (slot+1),
    eq: SV.eq,
    weq: Object.assign({}, SV.weq || {}),
    wCamo: Object.assign({}, SV.wCamo || {}),
    veq: SV.veq || 'helios',
    acc: Object.assign({visor:0,cape:0,turbo:0}, SV.acc || {}),
    petType: getActivePetType(),
    petSkins: Object.assign({}, SV.petSkins || {}),
    petHats: Object.assign({}, SV.petHats || {}),
    petSkin: SV.petSkin || 'helios',
    petHat: SV.petHat || 'none',
    pose: SV.pose || 'padrao',
    title: SV.title || ''
  };
  saveShop(); triggerWardrobeFX();
  renderWardrobe();
}
function wardLoadLoadout(slot){
  const ld = SV.loadouts && SV.loadouts[slot]; if(!ld) return;
  if(SV.sk.includes(ld.eq)) SV.eq = ld.eq;
  SV.weq = Object.assign({}, ld.weq || {});
  SV.wCamo = Object.assign({}, ld.wCamo || {});
  if((SV.vsk||['helios']).includes(ld.veq)) SV.veq = ld.veq;
  SV.acc = Object.assign({visor:0,cape:0,turbo:0}, ld.acc || {});
  Object.assign(accState, SV.acc);
  if(ld.petType && isPetOwned(ld.petType)) SV.petType = ld.petType;
  if(ld.petSkins) SV.petSkins = Object.assign({}, SV.petSkins||{}, ld.petSkins);
  if(ld.petHats) SV.petHats = Object.assign({}, SV.petHats||{}, ld.petHats);
  SV.petSkin = ld.petSkin || 'helios';
  SV.petHat = ld.petHat || 'none';
  SV.pose = ld.pose || 'padrao';
  if(ld.title) SV.title = ld.title;
  applyEquippedSkin(); applyVegaAcc(); applyVehTheme(); applyAllWpnMastery(); applyPetStyle();
  saveShop(); triggerWardrobeFX();
  renderWardrobe();
}

function renderWardrobe(){
  const w = $('wardrobe'); if(!w) return;
  const tab = window._wardTab || 'trajes';
  const tabs = [
    ['trajes','Trajes'],
    ['armas','Armas'],
    ['veiculos','Veículos'],
    ['pet','Acess. & Pet'],
    ['poses','Poses & Slots']
  ];
  let body = '';
  if(tab === 'trajes'){
    const ownedSuits = SK.filter(k => SV.sk.includes(k[0]));
    body += `<div class="wd-sec"><span>Meus Trajes Desbloqueados</span><span>${ownedSuits.length}/${SK.length}</span></div>`;
    body += `<div class="wd-grid">` + ownedSuits.map(k => {
      const eq = SV.eq === k[0];
      return `<div class="wd-card ${eq?'eq':''}" onclick="wardEquipSuit('${k[0]}')">
        <div style="display:flex;gap:9px;align-items:center">
          <div class="shopart" style="width:46px;height:46px;border-color:${k[0].startsWith('#')?k[0]:'#d594ff'}">${shopSuitSVG(k[0])}</div>
          <div style="flex:1;min-width:0"><b>${k[1]}</b><small>${eq?'Equipado na Vega':'Toque p/ vestir'}</small></div>
        </div>
      </div>`;
    }).join('') + `</div>`;
    body += `<div class="wd-sec"><span>Equipar Conjunto Completo (1 Clique)</span><span>Combo</span></div>`;
    body += `<div class="wd-grid">` + WARD_SETS.map(st => {
      const hasMain = SV.sk.includes(st.suit);
      return `<div class="wd-card ${SV.eq===st.suit?'eq':''}" style="border-color:${hasMain?st.col:'#243247'};opacity:${hasMain?1:.55}">
        <div><b style="color:${st.col}">${st.name}</b><small>${st.desc}</small></div>
        <button style="width:100%;padding:7px;font-size:10.5px;background:${hasMain?st.col:'#1a222d'};color:${hasMain?'#090d14':'#6f8296'}" ${hasMain?'':'disabled'} onclick="wardEquipSet('${st.id}')">${hasMain?'EQUIPAR CONJUNTO':'Desbloqueie o Traje na Loja/Passe'}</button>
      </div>`;
    }).join('') + `</div>`;
  }else if(tab === 'armas'){
    const wi = typeof window._wardWpn === 'number' ? window._wardWpn : 0;
    body += `<div class="wd-sec"><span>Arma na Mão da Vega (3D Ao Vivo)</span><span>${WP[wi]}</span></div>`;
    body += `<div style="display:flex;flex-wrap:wrap;gap:5px">` + WP.map((nm, idx) =>
      `<button style="padding:6px 9px;font-size:10.5px;background:${wi===idx?'#4fd1ff':'#142034'};color:${wi===idx?'#001018':'#cfe8ff'}" onclick="window._wardWpn=${idx};if(playing&&have[${idx}])wpn=${idx};triggerWardrobeFX();renderWardrobe()">${nm.split(' ')[0]}</button>`
    ).join('') + `</div>`;
    const wSkins = WSK.filter(x => x.wpn === wi);
    if(wSkins.length){
      body += `<div class="wd-sec"><span>Skins Exclusivas (Passe Beta)</span><span>${WP[wi]}</span></div><div class="wd-grid">`;
      const curSk = getWpnSkin(wi);
      body += `<div class="wd-card ${!curSk?'eq':''}" onclick="SV.weq[${wi}]='';saveShop();triggerWardrobeFX();renderWardrobe()"><b>Modelo Padrão</b><small>Visual original Helios-9</small></div>`;
      for(const sk of wSkins){
        const own = (SV.wsk||[]).includes(sk.id), eq = curSk === sk.id;
        body += `<div class="wd-card ${eq?'eq':''}" style="border-color:${own?sk.col:'#243247'};opacity:${own?1:.55}" onclick="${own?`SV.weq[${wi}]='${sk.id}';saveShop();triggerWardrobeFX();renderWardrobe()`:''}">
          <b style="color:${sk.col}">${sk.name}</b><small>${own?(eq?'Equipada':'Toque p/ equipar'):'Passe Beta Nv '+sk.lv}</small>
        </div>`;
      }
      body += `</div>`;
    }
    body += `<div class="wd-sec"><span>Camuflagens de Maestria (${(SV.wKills&&SV.wKills[wi])||0} abates)</span><span>${WP[wi]}</span></div><div class="wd-grid">`;
    const curCamo = (SV.wCamo && SV.wCamo[wi]) || 'none';
    const camos = MAST_TIERS.map(t => ({id:t.id, name:t.n || t.id, col:t.rcol || '#9ab6d1', req:t.req}));
    for(const cm of camos){
      const unl = isCamoUnlocked(wi, cm.id), eq = curCamo === cm.id;
      body += `<div class="wd-card ${eq?'eq':''}" style="border-color:${unl?cm.col:'#243247'};opacity:${unl?1:.5}" onclick="${unl?`equipWpnCamo(${wi},'${cm.id}');triggerWardrobeFX();renderWardrobe()`:''}">
        <b style="color:${cm.col}">${cm.name}</b><small>${unl?(eq?'Equipada':'Toque p/ aplicar'):(cm.id==='cosmic'?'Desbloqueie todas as armas':'Falta '+Math.max(0,cm.req-((SV.wKills&&SV.wKills[wi])||0))+' abates')}</small>
      </div>`;
    }
    body += `</div>`;
  }else if(tab === 'veiculos'){
    const vt = window._wardVehType || 'rover';
    body += `<div class="wd-sec"><span>Visualizar Modelo 3D ao Vivo</span><span>Arraste p/ girar</span></div>`;
    body += `<div class="wd-vehbar">
      <button class="${vt==='rover'?'on':''}" onclick="setWardrobeVehType('rover')">Rover</button>
      <button class="${vt==='mech'?'on':''}" onclick="setWardrobeVehType('mech')">Mech TITÃ-9</button>
      <button class="${vt==='hover'?'on':''}" onclick="setWardrobeVehType('hover')">Hoverbike</button>
    </div>`;
    const ownList = VSK.filter(v => (SV.vsk||['helios']).includes(v.id));
    body += `<div class="wd-sec"><span>Skins de Veículos (Rover · Mech · Hoverbike)</span><span>${ownList.length}/${VSK.length}</span></div><div class="wd-grid">` +
    ownList.map(vk => {
      const eq = (SV.veq || 'helios') === vk.id;
      return `<div class="wd-card ${eq?'eq':''}" style="border-color:${eq?'#4cd97b':vk.rcol}" onclick="SV.veq='${vk.id}';applyVehTheme();wardVehStage.applySkin();saveShop();triggerWardrobeFX();renderWardrobe()">
        <div style="display:flex;gap:9px;align-items:center">
          <div class="vsk-prev" style="border-color:${vk.neon}">${vehSkinSVG(vk)}</div>
          <div style="flex:1;min-width:0"><b style="color:${vk.rcol}">${vk.name}</b><small>${eq?'Equipado nos 3 veículos':'Toque p/ equipar'}</small></div>
        </div>
      </div>`;
    }).join('') + `</div>`;
  }else if(tab === 'pet'){
    const ac = SV.acc || accState;
    const curSp = getActivePetType(), curCat = PET_CATALOG[curSp], af = getPetAff(curSp);
    const curSk = (SV.petSkins && SV.petSkins[curSp]) || curCat.skins[0].id;
    const curHt = (SV.petHats && SV.petHats[curSp]) || 'none';
    body += `<div class="wd-sec"><span>Companheiro Espacial (3 Espécies)</span><button style="padding:2px 8px;font-size:9.5px;background:${petOn?'#4cd97b':'#263449'};color:${petOn?'#06160c':'#cfe8ff'}" onclick="togglePet();renderWardrobe()">PET: ${petOn?'VISÍVEL':'OCULTO'}</button></div>`;
    body += `<div class="wd-grid" style="grid-template-columns:repeat(3,1fr)">` + ['drone','cat','dog'].map(sp => {
      const ct = PET_CATALOG[sp], own = isPetOwned(sp), eq = curSp === sp;
      const ico = sp==='drone'?'🛸':sp==='cat'?'🐱':'🐶';
      return `<div class="wd-card ${eq?'eq':''}" style="text-align:center;opacity:${own?1:.5}" onclick="${own?`wardSelectPetSpecies('${sp}')`:''}">
        <div style="font-size:20px">${ico}</div>
        <b>${ct.short}</b>
        <small>${own?(eq?'Ativo':'Escolher'):'Loja'}</small>
      </div>`;
    }).join('') + `</div>`;
    const curPetNm = getPetDisplayName(curSp);
    const skillDesc = curSp==='drone' ? 'Ativa [5]: Vórtice Magnético (puxa tudo em 30m)' : curSp==='cat' ? 'Ativa [5]: Sonar Felino (revela Furtivas +25% Vel.)' : 'Ativa [5]: Investida Guardiã (dano alto + atordoa 2,5s)';
    body += `<div class="wd-card eq" style="border-color:#ffd34a">
      <div style="display:flex;justify-content:space-between;align-items:center"><b style="color:#ffd34a">${curPetNm} · Vínculo Nv ${af.lv}/5</b><small style="color:#7effb2">${curCat.role}</small></div>
      <small>${curCat.desc}</small>
      <small style="color:#7fe8ff;font-weight:700">${skillDesc}</small>
      <div class="wd-namebox">
        <input id="petname_in" maxlength="14" value="${curPetNm.replace(/"/g,'')}" placeholder="Batizar pet..." onkeydown="if(event.key==='Enter')setPetCustomName('${curSp}',this.value)">
        <button style="padding:6px 10px;font-size:10px;background:#4fd1ff;color:#001018" onclick="setPetCustomName('${curSp}',$('petname_in')?$('petname_in').value:'')">Batizar</button>
      </div>
      <div style="display:flex;gap:5px;margin-top:4px">
        <button style="flex:1;padding:6px;font-size:10px;background:#ff80b5;color:#240412" onclick="triggerPetAction('pet')">♥ Carinho</button>
        <button style="flex:1;padding:6px;font-size:10px;background:#ffd859;color:#210f00" onclick="feedActivePet(true)">🐟 Petisco</button>
        <button style="flex:1;padding:6px;font-size:10px;background:${SV.petMode==='base'?'#c66bff':'#1a2b42'};color:${SV.petMode==='base'?'#140320':'#cfe8ff'}" onclick="SV.petMode=SV.petMode==='base'?'follow':'base';saveShop();renderWardrobe()">${SV.petMode==='base'?'Cantinho Base':'Modo: Seguir'}</button>
      </div>
    </div>`;
    body += `<div class="wd-sec"><span>Pelagem / Pintura · ${curCat.short}</span><span>${curCat.skins.length} estilos</span></div><div class="wd-grid">` + curCat.skins.map(ps => {
      const eq = curSk === ps.id;
      return `<div class="wd-card ${eq?'eq':''}" style="border-color:${eq?'#4cd97b':ps.hex}" onclick="wardSetPet('${ps.id}',null)">
        <div style="display:flex;align-items:center;gap:8px"><span style="width:16px;height:16px;border-radius:50%;background:${ps.hex};display:inline-block;box-shadow:0 0 8px ${ps.hex}"></span><b>${ps.name}</b></div>
        <small>${eq?'Ativa':'Toque p/ aplicar'}</small>
      </div>`;
    }).join('') + `</div>`;
    body += `<div class="wd-sec"><span>Chapéu no Capacete (${curCat.short})</span><span>3D</span></div><div class="wd-grid">` + PET_HATS.map(ht => {
      const eq = curHt === ht.id;
      return `<div class="wd-card ${eq?'eq':''}" onclick="wardSetPet(null,'${ht.id}')"><b>${ht.name}</b><small>${eq?'Equipado':'Toque p/ vestir'}</small></div>`;
    }).join('') + `</div>`;
    body += `<div class="wd-sec"><span>Acessórios 3D da Eng. Vega</span><span>Grátis</span></div><div class="wd-grid">
      <div class="wd-card ${ac.visor?'eq':''}" onclick="wardToggleAcc('visor')"><b>Viseira Neon Ciano</b><small>${ac.visor?'Ativada':'Toque p/ equipar'}</small></div>
      <div class="wd-card ${ac.cape?'eq':''}" onclick="wardToggleAcc('cape')"><b>Capa Espacial</b><small>${ac.cape?'Ativada':'Toque p/ equipar'}</small></div>
      <div class="wd-card ${ac.turbo?'eq':''}" onclick="wardToggleAcc('turbo')"><b>Mochila Turbo</b><small>${ac.turbo?'Ativada':'Toque p/ equipar'}</small></div>
    </div>`;
  }else{
    body += `<div class="wd-sec"><span>Pose da Vega no Lobby 3D</span><span>Ao Vivo</span></div><div class="wd-grid">` + WARD_POSES.map(ps => {
      const eq = (SV.pose || 'padrao') === ps.id;
      return `<div class="wd-card ${eq?'eq':''}" onclick="wardSetPose('${ps.id}')"><b>${ps.name}</b><small>${ps.desc}</small></div>`;
    }).join('') + `</div>`;
    body += `<div class="wd-sec"><span>3 Slots de Predefinição (Loadouts)</span><span>Troca Rápida</span></div><div class="wd-grid">` + [0,1,2].map(sl => {
      const ld = SV.loadouts && SV.loadouts[sl];
      return `<div class="wd-card ${ld?'eq':''}">
        <div><b>Slot ${sl+1}: ${ld ? ld.name : 'Vazio'}</b><small>${ld ? 'Salvo: Traje + Armas + Veículo + Pet + Pose' : 'Monte seu visual e clique em Salvar'}</small></div>
        <div style="display:flex;gap:5px;margin-top:4px">
          <button style="flex:1;padding:6px;font-size:10px;background:#4fd1ff;color:#001018" onclick="wardSaveLoadout(${sl})">Salvar</button>
          <button style="flex:1;padding:6px;font-size:10px;background:${ld?'#4cd97b':'#1b2533'};color:${ld?'#05160c':'#6f8296'}" ${ld?'':'disabled'} onclick="wardLoadLoadout(${sl})">Vestir</button>
        </div>
      </div>`;
    }).join('') + `</div>`;
    const titles = Array.from(new Set(['', ...(SV.titles||[]), ...(SV.title?[SV.title]:[])]));
    body += `<div class="wd-sec"><span>Título no Ranking</span><span>${SV.title || 'Nenhum'}</span></div><div style="display:flex;flex-wrap:wrap;gap:5px">` + titles.map(tt => {
      const eq = (SV.title || '') === tt;
      return `<button style="padding:6px 10px;font-size:10.5px;background:${eq?'#ffd34a':'#142034'};color:${eq?'#140c00':'#cfe8ff'}" onclick="SV.title='${tt.replace(/'/g,"\\'")}';saveShop();snd(720,.09,'sine',.07,1080);renderWardrobe()">${tt || 'Sem Título'}</button>`;
    }).join('') + `</div>`;
  }

  const curL = SV.wardLight || 'day';
  const tipTxt = tab==='pet' ? 'ARRASTE O PET P/ GIRAR 360° · TOQUE P/ CARINHO'
               : tab==='veiculos' ? 'ARRASTE O VEÍCULO P/ GIRAR 360°'
               : 'ARRASTE A VEGA P/ GIRAR 360° · TOQUE P/ ANIMAR';
  w.innerHTML = `
    <div class="wd-top">
      <div class="wd-badge">
        <b>ARMÁRIO 3D · HELIOS-9</b>
        <small>${tipTxt}</small>
      </div>
      <div class="wd-studio">
        ${WARD_LIGHTS.map(l => `<button class="wd-sbtn ${curL===l.id?'on':''}" onclick="setWardrobeLight('${l.id}')">${l.name}</button>`).join('')}
      </div>
    </div>
    <div class="wd-panel">
      <div class="wd-head">
        <div>
          <b style="font-size:14px;color:#e5b3ff;letter-spacing:1.2px">VESTIÁRIO DA ENG. VEGA</b>
          <div style="font-family:var(--mono);font-size:10px;color:#8cb8dc">CUSTOMIZAÇÃO 3D SEPARADA DA LOJA</div>
        </div>
        <div style="display:flex;gap:6px">
          <button style="padding:7px 10px;font-size:11px;background:#261a0e;color:#ffd34a;border:1px solid #d9822b" onclick="closeWardrobe();renderShop();$('shop').style.display='flex'">LOJA</button>
          <button class="bclose" style="padding:7px 12px" onclick="closeWardrobe()">FECHAR</button>
        </div>
      </div>
      <div class="wd-tabs">${tabs.map(([k,lb]) => `<button class="wd-tab ${tab===k?'on':''}" onclick="window._wardTab='${k}';renderWardrobe()">${lb}</button>`).join('')}</div>
      <div class="wd-body">${body}</div>
    </div>`;
}

// Inicialização v64.31 (conecta botão ARMÁRIO, restaura acessórios/pet/HUD minimalista com proteção de erro)
(() => {
  try{ if(SV.acc) Object.assign(accState, SV.acc); }catch(e){}
  try{ applyVegaAcc(); }catch(e){}
  try{ applyPetStyle(); }catch(e){}
  try{ applyMinHud(); }catch(e){}
  try{ initHorizonCompass(); }catch(e){}
  const wb = $('wardb');
  if(wb){
    wb.onclick = () => openWardrobe(false);
    wb.addEventListener('touchend', e => { e.preventDefault(); openWardrobe(false); }, {passive:false});
  }
})();
