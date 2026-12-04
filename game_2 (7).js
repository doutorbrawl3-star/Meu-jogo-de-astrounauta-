// === PAINEL DE ADM (MODO TESTE SECRETO — CÓDIGO 7749) (v49) ===
let admUnlocked=false,admGod=false,admPin='';
const ADM_CODE='7749';
function openAdminGate(){
  if(admUnlocked){renderAdminPanel();return}
  admPin='';renderAdminGate();
}
function renderAdminGate(){
  $('sysui').innerHTML=sysHead('ACESSO RESTRITO — ADM','DIGITE O CÓDIGO SECRETO DE ADMINISTRADOR','warn','#c66bff','')+
  `<div class="sbody" style="justify-content:center">
    <div class="kbox" style="border-color:#c66bff">
      <div style="font-size:11.5px;color:#e3b3ff;letter-spacing:1px">CÓDIGO SECRETO DE ADM (4 DÍGITOS)</div>
      <div class="kdisp" style="color:#c66bff;border-color:#c66bff">${(admPin+'----').slice(0,4)}</div>
      <div class="kpad">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button onclick="admKey(${n})">${n}</button>`).join('')}</div>
      <button style="width:100%;background:#1a2b42;color:#9cc2e6;font-size:12px" onclick="admPin='';renderAdminGate()">Limpar</button>
    </div>
  </div>`;
}
function admKey(n){
  admPin+=n;snd(620,.05,'sine',.05,820);
  if(admPin.length>=4){
    if(admPin===ADM_CODE){
      admUnlocked=true;snd(880,.35,'sine',.14,1580);
      renderAdminPanel();return;
    }
    admPin='';snd(120,.3,'sawtooth');
  }
  renderAdminGate();
}
function admGiveBasic(){
  scrap+=999;crys+=999;steel+=999;bio+=999;meteorOre+=99;darkMatter+=99;ammo+=999;gren+=50;ice+=50;mineCnt+=50;skp+=20;
  SV.cr+=5000;saveShop();
  snd(820,.25,'sine',.12,1420);
  showLog('<b>[ADM]</b> +999 Sucata, Munição, Cristais, Aço, Bio, +99 Meteorito/Matéria Escura e +5000 Créditos!');
  renderAdminPanel();
}
function admGiveBiomes(){
  spore+=99;obsidian+=99;solarGlass+=99;pearl+=99;buriedRelic+=10;sporeBomb+=20;
  seeds.bio+=5;seeds.obs+=5;seeds.cav+=5;
  iceShard+=50;spice+=50;nectar+=50;marsIron+=50;marsRuby+=50;
  for(const k of Object.keys(fishInv))fishInv[k]+=5;
  snd(820,.25,'sine',.12,1420);
  showLog('<b>[ADM]</b> +99 Esporos, Obsidiana, Vidro Solar, Pérolas, Sementes e Peixes adicionados!');
  renderAdminPanel();
}
function admUnlockAll(){
  tutDone();
  have=[1,1,1,1,1,1,1,1,1,1,1];dmg=4;obsHammer=1;applyObsHammer();mirrorShield=1;hasRod=1;hasScout=1;mkScoutDrone();
  arm=.3;thr=.35;radS=1;maxO2=200;o2=200;
  if(baseLv<2){baseLv=2;addDome(2)}if(baseLv<3){baseLv=3;addDome(3)}
  if(!rover)mkRover();if(!hover)mkHover();if(!mech)mkMech();
  rvUp={bump:1,tur:1,turb:1,tank:2,iceCan:1,armor:1};maxFuel=400;fuel=400;updRoverVis();
  snd(900,.35,'sine',.14,1600);
  showLog('<b>[ADM]</b> Todas as 8 Armas (Dano x4), Vara de Pesca, Drone, Rover, Hoverbike, Mech e Base Nv 3 liberados!');
  renderAdminPanel();
}
function admUnlockShipMars(){
  reactor.state=2;geyser.state=2;antennas.forEach(a=>a.done=1);updShipStatus();
  keys3=3;
  snd(880,.3,'sine',.14,1500);
  showLog('<b>[ADM]</b> Nave 100% consertada (3/3) e 3/3 Chaves da Cratera liberadas! Já pode embarcar na Nave para Marte!');
  renderAdminPanel();
}
function admFullStatus(){
  hp=100;o2=maxO2;en=100;temp=100;ult=100;fatigue=0;res=0;
  snd(760,.2,'sine',.12,1300);
  showLog('<b>[ADM]</b> Vida, O₂, Fome, Energia e Suprema em 100%!');
  renderAdminPanel();
}
function admTp(dest){
  closeCraft();inShipCabin=false;curBunker=-1;DUNG.inDung=false;inPulseDim=false;rid=false;inMech=false;inHover=false;
  if(dest==='base'){curPlanet='kerberos';inCave=false;pos.set(B.x,0,B.z+4)}
  else if(dest==='bio'){curPlanet='kerberos';inCave=false;pos.set(140,0,104)}
  else if(dest==='obs'){curPlanet='kerberos';inCave=false;pos.set(-136,0,104)}
  else if(dest==='cave'){curPlanet='kerberos';inCave=true;pos.set(CAVE_HUB.x,0,CAVE_HUB.z+12)}
  else if(dest==='ship'){enterShipCabin();return}
  else if(dest==='mars'){travelToPlanet('mars');return}
  else if(dest==='station'){travelToPlanet('station');return}
  else if(dest==='aethel'){travelToPlanet('aethel');return}
  else if(dest==='fenda'){travelToPlanet('fenda');return}
  else if(dest==='earth'){travelToPlanet('earth');return}
  jh=0;jv=0;snd(620,.25,'sine',.12,1180);
  showLog('<b>[ADM]</b> Teleporte concluído!');
}
function renderAdminPanel(){
  $('sysui').innerHTML=sysHead('PAINEL DE ADM · MODO TESTE','Acesso liberado para testar todas as novidades sem precisar zerar','star','#c66bff','')+
  `<div class="sbody"><div class="sgrid" style="max-width:780px">
    <div class="scard ok">
      <div><b>Recursos & Munição (+999)</b><small>Sucata, Munição, Cristais, Aço, Bio, Meteorito, Matéria Escura e +5000 Créditos.</small></div>
      <button style="width:100%;padding:9px;background:#55ff99;color:#001810" onclick="admGiveBasic()">PEGAR +999 RECURSOS</button>
    </div>
    <div class="scard ok" style="border-color:#33ffd6">
      <div><b>Recursos dos Biomas & Peixes (+99)</b><small>Esporos, Obsidiana, Vidro Solar, Pérolas, Sementes da Estufa e todas as espécies de peixes.</small></div>
      <button style="width:100%;padding:9px;background:#33ffd6;color:#001810" onclick="admGiveBiomes()">PEGAR ITENS DE BIOMA</button>
    </div>
    <div class="scard ok" style="border-color:#ffd34a">
      <div><b>Arsenal, Veículos & Base Nv 3</b><small>Libera as 8 armas (Dano x4), Vara de Pesca, Drone, Rover, Hoverbike, Mech e pula tutorial.</small></div>
      <button style="width:100%;padding:9px;background:#ffd34a;color:#140c00" onclick="admUnlockAll()">LIBERAR TUDO</button>
    </div>
    <div class="scard ok" style="border-color:#ff9a2e">
      <div><b>Nave Consertada + 3/3 Chaves</b><small>Conclui Reator, Gêiser, 3 Antenas e dá as 3 Chaves da Cratera para testar Nave e Marte.</small></div>
      <button style="width:100%;padding:9px;background:#ff9a2e;color:#140800" onclick="admUnlockShipMars()">CONCLUIR NAVE + CHAVES</button>
    </div>
    <div class="scard ok" style="border-color:#c66bff">
      <div><b>Sobrevivência & Modo Deus</b><small>Imortalidade (zero dano) ou restaurar 100% Vida, O₂, Fome, Energia e Suprema.</small></div>
      <div style="display:flex;gap:6px;margin-top:4px">
        <button style="flex:1;padding:9px;background:${admGod?'#55ff99':'#1b2e48'};color:${admGod?'#001810':'#cfe8ff'}" onclick="admGod=!admGod;renderAdminPanel()">Imortal: ${admGod?'ON':'OFF'}</button>
        <button style="flex:1;padding:9px;background:#4fd1ff;color:#001018" onclick="admFullStatus()">Tudo 100%</button>
      </div>
    </div>
    <div class="scard" style="grid-column:1/-1;border-color:#4fd1ff">
      <div><b>Teleporte Rápido de Teste</b><small>Vá direto para qualquer bioma novo, para a Cabine da Nave ou para Marte Habitável</small></div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">
        <button style="flex:1;min-width:110px;padding:8px;font-size:11.5px;background:#55ff99;color:#001810" onclick="admTp('base')">Base Helios</button>
        <button style="flex:1;min-width:110px;padding:8px;font-size:11.5px;background:#33ffd6;color:#001810" onclick="admTp('bio')">Floresta Bio</button>
        <button style="flex:1;min-width:110px;padding:8px;font-size:11.5px;background:#c66bff;color:#140320" onclick="admTp('obs')">Cânion Obsidiana</button>
        <button style="flex:1;min-width:110px;padding:8px;font-size:11.5px;background:#4fd1ff;color:#001018" onclick="admTp('cave')">Subsolo Vivo</button>
        <button style="flex:1;min-width:110px;padding:8px;font-size:11.5px;background:#ffd34a;color:#140c00" onclick="admTp('ship')">Cabine da Nave</button>
        <button style="flex:1;min-width:110px;padding:8px;font-size:11.5px;background:#ff6b4a;color:#fff" onclick="admTp('mars')">Marte Habitável</button>
        <button style="flex:1;min-width:110px;padding:8px;font-size:11.5px;background:#9b44ff;color:#fff" onclick="admTp('station')">Estação Orbital (Ato 3)</button>
        <button style="flex:1;min-width:110px;padding:8px;font-size:11.5px;background:#18a8aa;color:#fff" onclick="admTp('aethel')">Planeta Aethel (Ato 4)</button>
        <button style="flex:1;min-width:110px;padding:8px;font-size:11.5px;background:#d844ff;color:#fff" onclick="admTp('fenda')">Fenda Estelar (Ato 5)</button>
        <button style="flex:1;min-width:110px;padding:8px;font-size:11.5px;background:#0099ff;color:#fff" onclick="admTp('earth')">Terra (Ato 6 Final)</button>
        <button style="flex:1;min-width:110px;padding:8px;font-size:11.5px;background:#ff9a2e;color:#140800" onclick="closeCraft();if(curPlanet==='mars')triggerMarsSandstorm();else showLog('Vá para Marte primeiro!')">Tempestade Areia</button>
      </div>
    </div>
  </div></div>`;
}
function fs(){try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}}
const B_NAMES={gen:'Gerador de O₂',tower:'Torre Automática',wall:'Muro Blindado',gh:'Estufa Hidropônica',solar:'Painel Solar',lamp:'Poste de Luz',alarm:'Radar de Alerta',laser:'Torre Laser',icet:'Torre Criogênica',fence:'Cerca Elétrica',gate:'Portão Blindado',chest:'Baú de Armazém',work:'Oficina de Drones',radio:'Estação de Rádio',lab:'Laboratório',extr:'Extrator de Recursos',bed:'Cabine de Descanso',portal:'Portal da Base',bat:'Banco de Baterias',rpad:'Plataforma Rover',hangar:'Hangar de Drones',orbital:'Canhão Orbital',canteen:'Refeitório',gym:'Academia Lunar',garage:'Garagem de Veículos',aquarium:'Aquário Espacial'};
let bCursorMode=0,bAimX=0,bAimZ=0;
const _bRay=new THREE.Raycaster(),_bNdc=new THREE.Vector2(),_bPln=new THREE.Plane(new THREE.Vector3(0,1,0),0),_bHit=new THREE.Vector3();
function raycastBuildGround(cx,cy){
  if(!bmode)return false;
  const bx=(mp.on&&mp.mode==='pvp'&&mp.myBase)?mp.myBase.x:B.x;
  const bz=(mp.on&&mp.mode==='pvp'&&mp.myBase)?mp.myBase.z:B.z;
  _bPln.constant=-H(bx,bz);
  _bNdc.set((cx/innerWidth)*2-1,-(cy/innerHeight)*2+1);
  _bRay.setFromCamera(_bNdc,C);
  if(!_bRay.ray.intersectPlane(_bPln,_bHit))return false;
  let rx=_bHit.x,rz=_bHit.z;
  const maxR=((mp.on&&mp.mode==='pvp'&&mp.myBase)?19:bR()+1.5)+3;
  const dd=Math.hypot(rx-bx,rz-bz);
  if(dd>maxR&&dd>.01){rx=bx+(rx-bx)/dd*maxR;rz=bz+(rz-bz)/dd*maxR}
  bAimX=rx;bAimZ=rz;bCursorMode=1;
  return true;
}
function bm(t,orig){
  bmode={t,orig};bCursorMode=0;bAimX=pos.x+fx*4;bAimZ=pos.z+fz*4;
  closeCraft();
  if($('bb_nm'))$('bb_nm').textContent='CONSTRUIR: '+(B_NAMES[t]||t).toUpperCase();
  if($('bb_tip'))$('bb_tip').textContent=touch?'Toque no chão para posicionar e aperte CONSTRUIR (OK)!':'Aponte com o mouse (ou Setas ↑↓←→) e clique no chão para construir!';
  if($('buildbar'))$('buildbar').style.display='flex';
  showLog(touch?'<b>Modo Construção:</b> Toque no chão onde quer colocar e aperte <b>CONSTRUIR (OK)</b>!':'<b>Modo Construção:</b> Aponte com o <b>mouse</b> (ou <b>Setas ↑↓←→</b>) e <b>clique no chão</b> para construir! Botão direito/R gira.');
}
function bConfirm(){
  if(!bmode)return;
  if(!canPlaceAt(gx,gz)){snd(140,.2,'sawtooth',.1,80);showLog('<b>Local bloqueado!</b> Mova para um ponto <b>VERDE</b> dentro do domo da base e longe de obstáculos.');return}
  place(bmode.t,gx,gz,brot);bmode=null;bCursorMode=0;
  if($('buildbar'))$('buildbar').style.display='none';
  snd(520,.14,'sine',.1,880);
}
function bCancel(){
  if(!bmode)return;
  const t=bmode.t,o=bmode.orig;
  if(o)place(t,o.x,o.z,o.r);else{const c=COST[t]||[0,0];scrap+=c[0];crys+=c[1]}
  bmode=null;bCursorMode=0;
  if($('buildbar'))$('buildbar').style.display='none';
  snd(300,.1,'sine',.07,200);
}
function sellN(){const b=nearest();if(!b)return;const c=COST[b.t]||[0,0];scrap+=c[0]>>1;crys+=c[1]>>1;if(b.drones)b.drones.forEach(d=>S.remove(d.g));S.remove(b.m);built=built.filter(x=>x!==b);snd(300,.15,'sine')}
function moveN(){const b=nearest();if(!b||bmode)return;if(b.drones)b.drones.forEach(d=>S.remove(d.g));S.remove(b.m);built=built.filter(x=>x!==b);bm(b.t,{x:b.x,z:b.z,r:b.r})}
function sysHead(title,sub,icKey,col,resHtml,closeFn){
  return `<div class="btop" style="border-bottom-color:${col}55">
    <div class="btitle">
      <div class="bico" style="color:${col};border-color:${col}88;background:${col}20">${IC[icKey]||IC.part}</div>
      <div><h2 style="color:${col}">${title}</h2><small>${sub}</small></div>
    </div>
    <div class="bres">${resHtml||''}</div>
    <button class="bclose" onclick="${closeFn||'closeCraft()'}">
      <svg class="ic" style="width:14px;height:14px;stroke:#001018;stroke-width:2.6" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
      FECHAR
    </button>
  </div>`;
}

function toggleRedAlert(){
  if(!playing)return;
  if(redAlert){
    redAlert=false;redAlertT=0;applyBaseTheme();
    snd(420,.25,'sine',.09,240);
    showLog('<b>Alerta Vermelho desativado.</b> Sistemas da base em modo padrão.');
    if(sysOpen)renderBaseCore();
    return;
  }
  if(batChg>=10){
    redAlert=true;redAlertT=0;applyBaseTheme();
    snd(620,.32,'sawtooth',.14,940);
    showLog('<b>ALERTA VERMELHO ATIVADO!</b> Drenando Baterias: Escudo do Domo ativo, Torres 2x mais rápidas e Cercas sobrecarregadas!');
  }else if(redAlertCd<=0){
    redAlert=true;redAlertT=18;redAlertCd=45;applyBaseTheme();
    snd(620,.32,'sawtooth',.14,940);
    showLog('<b>ALERTA VERMELHO (CAPACITOR 18s)!</b> Escudo do Domo ativo e Torres em 2x! Construa Baterias para durar mais.');
  }else{
    showLog(`Sem carga nas Baterias! Capacitor de emergência recarregando (${Math.ceil(redAlertCd)}s).`);
    return;
  }
  if(sysOpen)renderBaseCore();
}
function applyVehTheme(){
  const sk=(typeof getEqVehSkin==='function')?getEqVehSkin():null;
  const col=sk?sk.hull:vehCol,em=sk?sk.em:0x180a00,ei=sk?sk.ei:.12,met=sk?sk.met:.65,rou=sk?sk.rou:.28;
  const paint=(arr)=>{
    if(!arr)return;
    arr.forEach(m=>{
      m.color.set(col);
      if(m.emissive)m.emissive.setHex(em);
      if(m.emissiveIntensity!==undefined)m.emissiveIntensity=ei;
      if(m.metalness!==undefined)m.metalness=met;
      if(m.roughness!==undefined)m.roughness=rou;
    });
  };
  if(rover&&rover.userData)paint(rover.userData.hullMats);
  if(mech&&mech.userData)paint(mech.userData.hullMats);
  if(hover&&hover.userData){
    paint(hover.userData.hullMats);
    if(sk&&hover.userData.trimMats)hover.userData.trimMats.forEach(m=>m.color.set(sk.trim));
    if(sk&&hover.userData.neonMats)hover.userData.neonMats.forEach(m=>m.color.set(sk.neon));
    if(sk&&hover.userData.hL)hover.userData.hL.color.set(sk.neon);
  }
}
function setVehCol(hex){vehCol=hex;applyVehTheme();snd(720,.09,'sine',.07,1040);if(sysOpen)renderBaseCore()}
function setBaseCol(hex){baseCol=hex;applyBaseTheme();snd(680,.08,'sine',.06,920);if(sysOpen)renderBaseCore()}
function setBaseName(v){baseName=(v||'HELIOS-9').slice(0,16);drawBaseSign()}
function repairAllBase(){
  const dmgList=built.filter(b=>b.hp<b.maxHp);
  if(!dmgList.length){showLog('Todas as estruturas já estão em 100%!');return}
  if(totScrap()<3){showLog('Precisa de 3 sucata (mochila + baú) para reparo geral.');return}
  spendScrap(3);dmgList.forEach(b=>b.hp=b.maxHp);
  snd(760,.25,'sine',.11,1220);showLog('<b>Reparo geral concluído!</b> Todas as estruturas restauradas.');
  if(sysOpen)renderBaseCore();
}
function renderBaseCore(){
  const cols=[['#4fd1ff','Ciano Helios'],['#55ff99','Verde Bio'],['#ff9a2e','Laranja Marte'],['#c66bff','Roxo Cratera'],['#ffd34a','Dourado Solar']];
  const dmgCnt=built.filter(b=>b.hp<b.maxHp).length;
  const hngCnt=built.filter(b=>b.t=='hangar').length;
  const rh=`<span class="rchip">${IC.scrap}${totScrap()}<small>SUC</small></span><span class="rchip">${IC.cry}${totCrys()}<small>CRI</small></span>`;
  $('sysui').innerHTML=sysHead('NÚCLEO ATMOSFÉRICO DA BASE',`ESTAÇÃO ${(baseName||'HELIOS-9').toUpperCase()} · CLIMA INTERNO ${pw[0]>=pw[1]?'ATIVO':'SEM ENERGIA'}`,'base',redAlert?'#ff4a40':baseCol,rh)+
  `<div class="sbody"><div class="sgrid">
    <div class="scard ${redAlert?'ok':''}" style="border-color:${redAlert?'#ff4a40':'rgba(255,90,64,.4)'}">
      <div><div class="sh"><b>${IC.warn} Modo Alerta Vermelho</b><span class="btag ${redAlert?'lk':'ok'}">${redAlert?'ATIVO':batChg>=10?'Bateria OK':redAlertCd>0?Math.ceil(redAlertCd)+'s':'Pronto'}</span></div>
      <small>Ativa Escudo do Domo (bloqueia tiros inimigos), Torres 2x mais rápidas e Cercas 2.5x mais fortes!</small></div>
      <button style="width:100%;background:${redAlert?'#ff4a40':'linear-gradient(180deg,#ff6b4a,#d93b25)'};color:#fff;padding:9px" onclick="toggleRedAlert()">${redAlert?'DESATIVAR ALERTA VERMELHO':'ATIVAR ALERTA VERMELHO [O]'}</button>
    </div>
    <div class="scard ok">
      <div><div class="sh"><b>${IC.base} Central Logística</b><span class="btag dn">Nv ${baseLv}/3</span></div>
      <small>Energia: ${pw[1]}/${pw[0]} · Baterias: ${batMax?Math.round(batChg)+'/'+batMax:'0'} · Hangares: ${hngCnt} · Baú integrado: ${stash.s} suc / ${stash.c} cri</small></div>
      <button style="width:100%;background:#55ff99;color:#001810;padding:8px" ${dmgCnt?'':'disabled'} onclick="repairAllBase()">${dmgCnt?'Reparar '+dmgCnt+' Estruturas (3 suc)':'Base 100% Íntegra'}</button>
    </div>
    <div class="scard" style="grid-column:1/-1">
      <div><b>Personalização da Estação</b><small>Altere o nome no letreiro luminoso da Eclusa e a cor dos neons do domo</small></div>
      <input class="binput" maxlength="16" value="${(baseName||'HELIOS-9').replace(/"/g,'')}" oninput="setBaseName(this.value)" placeholder="Nome da Estação">
      <div class="swatches">${cols.map(([c,nm])=>`<button class="sw ${baseCol===c?'on':''}" title="${nm}" style="background:${c};color:${c}" onclick="setBaseCol('${c}')"></button>`).join('')}</div>
    </div>
    <div class="scard" style="grid-column:1/-1">
      <div><b>${IC.rov} Oficina de Pintura — Rover & Mech TITÃ-9</b><small>Escolha a cor da blindagem dos seus veículos (salvo automaticamente)</small></div>
      <div class="swatches">${[['#d97324','Laranja Helios'],['#38a8e8','Azul Gelo'],['#242b36','Preto Furtivo'],['#3cb868','Verde Tático'],['#e5b32a','Dourado Orbital'],['#d93434','Carmesim']].map(([c,nm])=>`<button class="sw ${vehCol===c?'on':''}" title="${nm}" style="background:${c};color:${c}" onclick="setVehCol('${c}')"></button>`).join('')}</div>
    </div>
  </div></div>`;
}

function renderKeys(){
  $('sysui').innerHTML=sysHead('TERMINAL HELIOS-9','ACESSO CRIPTOGRAFADO · DICA NO DIÁRIO 3','map','#4fd1ff','')+
  `<div class="sbody" style="justify-content:center">
    <div class="kbox">
      <div style="font-size:11.5px;color:#8cb8dc;letter-spacing:1px">DIGITE O CÓDIGO DE 4 DÍGITOS</div>
      <div class="kdisp">${(kp+'----').slice(0,4)}</div>
      <div class="kpad">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button onclick="kpad(${n})">${n}</button>`).join('')}</div>
      <button style="width:100%;background:#1a2b42;color:#9cc2e6;font-size:12px" onclick="kp='';renderKeys()">Limpar código</button>
    </div>
  </div>`;
}
function kpad(n){kp+=n;snd(620,.05,'sine',.05,820);if(kp.length>=4){if(kp==='7319'){solved=true;scrap+=12;crys+=2;ammo+=20;snd(800,.4,'sine',.1,1600);closeCraft();showLog('<b>Terminal:</b> Acesso liberado. Compartimento aberto: +12 sucata, +2 cristais, +20 munição.');return}kp='';snd(120,.3,'sawtooth')}renderKeys()}
function renderChest(){
  const rh=`<span class="rchip">${IC.scrap}${totScrap()}<small>SUC</small></span><span class="rchip">${IC.cry}${totCrys()}<small>CRI</small></span>`;
  $('sysui').innerHTML=sysHead('BAÚ DE ARMAZENAMENTO','COFRE BLINDADO DA ESTAÇÃO','part','#ffd34a',rh)+
  `<div class="sbody"><div class="sgrid" style="max-width:560px">
    <div class="scard ok"><div><b>No Baú</b><small>Recursos guardados em segurança</small></div><div class="bres" style="margin-top:4px"><span class="rchip">${IC.scrap}${stash.s}<small>SUC</small></span><span class="rchip">${IC.cry}${stash.c}<small>CRI</small></span></div></div>
    <div class="scard"><div><b>Sucata</b><small>Transferir entre mochila e baú</small></div><div style="display:flex;gap:6px;margin-top:4px"><button style="flex:1;padding:8px" onclick="chs(1,0)">Guardar 5</button><button style="flex:1;padding:8px;background:#55ff99" onclick="chs(-1,0)">Retirar 5</button></div></div>
    <div class="scard"><div><b>Cristais</b><small>Transferir entre mochila e baú</small></div><div style="display:flex;gap:6px;margin-top:4px"><button style="flex:1;padding:8px" onclick="chs(0,1)">Guardar 1</button><button style="flex:1;padding:8px;background:#c66bff;color:#140320" onclick="chs(0,-1)">Retirar 1</button></div></div>
  </div></div>`;
}
function chs(s,c){if(s){const n=Math.min(5,s>0?scrap:stash.s)*s;scrap-=n;stash.s+=n}if(c){const n=(c>0?crys:stash.c)>0?c:0;crys-=n;stash.c+=n}snd(560,.07,'sine',.05,720);mpSyncCoopProg();renderChest()}
function renderRadio(){
  const sq=crew.filter(c=>c.state==3).length,tr=TRACKS[curTrack]||TRACKS[0];
  const eqBars=Array.from({length:10},()=>'<i class="eqb"></i>').join('');
  $('sysui').innerHTML=sysHead('RÁDIO & TRILHA SONORA HELIOS-9',`TOCANDO: ${tr.n.toUpperCase()} (${radMode==='auto'?'AUTOMÁTICO':'MANUAL'})`,'radio','#ffd34a','')+
  `<div class="sbody"><div class="sgrid" style="max-width:740px">
    <div class="scard ok" style="grid-column:1/-1;border-color:${tr.col}88">
      <div class="sh">
        <div><b style="color:${tr.col};font-size:14px">${IC.radio} ${tr.n}</b><small>${tr.d}</small></div>
        <div class="eqwrap" id="eqwrap">${eqBars}</div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">
        <button style="flex:1;padding:8px;font-size:11.5px;background:${radMode==='auto'?'#55ff99':'#13243d'};color:${radMode==='auto'?'#001810':'#cfe8ff'}" onclick="setRadioMode('auto')">Modo Automático</button>
        <button style="flex:1;padding:8px;font-size:11.5px;background:${radMode==='manual'?'#4fd1ff':'#13243d'};color:${radMode==='manual'?'#001018':'#cfe8ff'}" onclick="setRadioMode('manual')">Modo Manual</button>
        <button style="flex:1;padding:8px;font-size:11.5px;background:#ffd34a;color:#140c00" onclick="nextTrackQuick()">Próxima Faixa »</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px">
        <label style="font-size:11.5px;display:flex;flex-direction:column;gap:3px">Volume da Música: ${Math.round(mVol*100)}%<input type="range" min="0" max="1" step=".05" value="${mVol}" oninput="setMusVol(this.value)"></label>
        <label style="font-size:11.5px;display:flex;flex-direction:column;gap:3px">Volume dos Efeitos: ${Math.round(vol*100)}%<input type="range" min="0" max="1" step=".05" value="${vol}" oninput="setSfxVol(this.value)"></label>
      </div>
    </div>
    <div style="grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:7px">
      ${TRACKS.map(t=>`<div class="trcard ${curTrack===t.id?'on':''}" onclick="selectTrack(${t.id})">
        <div><b style="color:${t.col}">${t.n}</b><small>${t.tag} · ${t.bpm} BPM</small></div>
        <span class="btag ${curTrack===t.id?'ok':'dn'}">${curTrack===t.id?'No Ar':'Tocar'}</span>
      </div>`).join('')}
    </div>
    <div class="scard" style="grid-column:1/-1"><b>Transmissão Tática Captada</b><small style="font-size:12.5px;color:#e6f4ff;margin-top:4px">${TIPS[(kills+logsFound+shipDoneCount())%TIPS.length]}</small></div>
    <div class="scard"><b>Energia da Base</b><small>${pw[1]}/${pw[0]} em uso · ${batMax?'Bateria '+Math.round(batChg/batMax*100)+'%':'Sem bateria'}</small></div>
    <div class="scard"><b>Tripulação & Nave</b><small>${crewSavedCount()}/2 resgatados (${sq} esquadrão) · Nave ${shipDoneCount()}/3</small></div>
  </div></div>`;
}
const RS=[
  ['Painéis Eficientes','Aumenta a geração de cada Painel Solar para +3 de energia durante o dia.',10,1,'sun'],
  ['Balística Avançada','Aumenta em +25% o dano de todas as armas de fogo, Tesla e Sabre de Plasma.',12,2,'wpn'],
  ['Isolamento Térmico','Expande o raio aquecido e protegido do domo da base em +3 metros.',8,1,'shld']
];
function renderLab(){
  const rh=`<span class="rchip">${IC.scrap}${totScrap()}<small>SUC</small></span><span class="rchip">${IC.cry}${totCrys()}<small>CRI</small></span>`;
  $('sysui').innerHTML=sysHead('LABORATÓRIO DE PESQUISA','MELHORIAS CIENTÍFICAS PERMANENTES DA PARTIDA','cry','#c66bff',rh)+
  `<div class="sbody"><div class="sgrid">`+
  RS.map((r,i)=>{
    const dn=!!rs[i],ok=!dn&&totScrap()>=r[2]&&totCrys()>=r[3];
    return `<div class="scard ${dn?'dn':ok?'ok':''}">
      <div><div class="sh"><b>${IC[r[4]]} ${r[0]}</b><span class="btag ${dn?'dn':ok?'ok':'lk'}">${dn?'Pesquisado':ok?'Disponível':'Falta'}</span></div><small>${r[1]}</small></div>
      <div class="bc-f"><div class="ccost"><span class="cchip ${totScrap()>=r[2]?'':'miss'}">${IC.scrap}${r[2]}</span><span class="cchip ${totCrys()>=r[3]?'':'miss'}">${IC.cry}${r[3]}</span></div>
      <button style="padding:7px 12px;font-size:12px" ${ok?'':'disabled'} onclick="rsr(${i})">${dn?IC.chk+' Concluído':'Pesquisar'}</button></div>
    </div>`;
  }).join('')+`</div></div>`;
}

const BESTIARY=[
  {n:'Sombra Comum',t:'Invasor Padrão',hp:'2–4',col:'#b06bff',d:'Avança em linha reta contra você e contra os muros da base.',wk:'Qualquer arma. Torres automáticas seguram grupos facilmente.'},
  {n:'Sombra Corredora',t:'Veloz / Flanqueadora',hp:'1–2',col:'#ff88cc',d:'Rápida e agressiva, tenta cercar a Eng. Vega em espaços abertos.',wk:'Escopeta de Plasma, Lança-Chamas ou Sabre de Plasma.'},
  {n:'Sombra Kamikaze',t:'Explosiva',hp:'6–8',col:'#ff5a30',d:'Brilha em laranja e explode ao encostar em você ou nas estruturas da base.',wk:'Mantenha distância! Use Rifle de Precisão ou Torre de Gelo para travá-la.'},
  {n:'Sombra Atiradora',t:'Longo Alcance',hp:'2–4',col:'#ffaa33',d:'Mantém distância média e dispara esferas de energia em sua direção.',wk:'Rebata os tiros com o Sabre de Plasma ou use Escudo [Q] / Impulso [B].'},
  {n:'Sombra Furtiva',t:'Camuflada',hp:'3–5',col:'#4fd1ff',d:'Quase invisível no escuro e durante a noite lunar.',wk:'Lanterna Melhorada, Holofotes na base e Canhão Tesla (mira automática).'},
  {n:'Sombra Invocadora',t:'Suporte / Escudo',hp:'5–8',col:'#e388ff',d:'Projeta feixes roxos que curam e blindam aliadas próximas, além de invocar Corredoras.',wk:'Elimine primeiro com Rifle de Precisão ou Pulso Psíquico [Z].'},
  {n:'Sombra Bruta',t:'Tanque Blindado',hp:'14+',col:'#ff2e4c',d:'Colosso com escudo frontal de obsidiana que reduz em 65% o dano pela frente e golpeia o chão.',wk:'Flanqueie pelas costas, use Impulso [B] para passar atrás ou acerte com explosivos/Tesla.'},
  {n:'Sombra Ácida',t:'Cuspidora Tóxica',hp:'5–7',col:'#55ff33',d:'Cospe glóbulos corrosivos que deixam poças ácidas no solo causando dano contínuo e lentidão.',wk:'Mantenha-se em movimento e evite pisar nas poças verdes brilhantes.'},
  {n:'Colosso Gélido',t:'Guardião — Zona Congelada',hp:'48',col:'#66e0ff',d:'Dispara anéis de estilhaços de gelo que congelam sua movimentação.',wk:'Traje Térmico/Soro Térmico + Rover Blindado ou Canhão Tesla. Dropa Coração Criogênico.'},
  {n:'Sentinela Corrompida',t:'Guardião — Ruínas Helios-9',hp:'44',col:'#ff6b4a',d:'Unidade de defesa da Helios tomada pelo pulso. Dispara rajadas laser triplas.',wk:'Rebata os lasers com o Sabre de Plasma ou ataque de longe com Rifle. Dropa Núcleo Balístico.'},
  {n:'Espectro Gravitacional',t:'Guardião — Gravidade Instável',hp:'42',col:'#c66bff',d:'Cria pulsos gravitacionais que lançam você no ar e dispara orbes em anel.',wk:'Use Jetpack [J] para controlar quedas e Canhão Tesla. Dropa Estabilizador Gravitacional.'},
  {n:'Titã de Magma',t:'Guardião — Fissura Vulcânica',hp:'54',col:'#ff6611',d:'Colosso de lava que dispara anéis flamejantes no meio de rios de magma e gêiseres.',wk:'Soro Térmico/Traje Térmico + Torre/Granada de Gelo + Canhão Tesla. Dropa Núcleo Solar.'},
  {n:'Leviatã de Kerberos',t:'Colosso Subterrâneo — 12 Segmentos',hp:'160+',col:'#ffd34a',d:'Serpente mecânico-cristalina gigante que mergulha sob o solo e salta em arco engolindo tudo.',wk:'Desvie dos mergulhos e atire nos 3 núcleos ciano brilhantes ao longo do corpo (1.6x crítico). Dropa a Armadura Leviatã (-70% dano).'},
  {n:'Marek — Coração de Kerberos',t:'Chefe Final — Cratera',hp:'70',col:'#ff2a2a',d:'Comandante fundido ao pulso lunar. Na Fase 2 (<50% vida) acelera ataques e invoca Sombras.',wk:'Destrua os 3 Ninhos antes, use Armadura Reforçada e leve Esquadrão + Tônicos.'}
];
let arcTab=0;
function openArchive(){
  if(!playing||cardOpen||takeoff)return;
  if(sysOpen){closeCraft();return}
  openSysUI(renderArchive);
}
function renderArchive(){
  const obFound=OBELISKS.filter(o=>o.scanned).length;
  const rh=`<span class="rchip">${IC.log}${Math.min(logsFound,LOGS.length)}/${LOGS.length}<small>DIÁRIOS</small></span><span class="rchip">${IC.cry}${obFound}/3<small>OBELISCOS</small></span>`;
  const tabsHtml=`<div style="display:flex;gap:8px;width:min(96vw,820px)">
    <button style="flex:1;padding:9px;background:${arcTab==0?'#55ff99':'#13243d'};color:${arcTab==0?'#001810':'#cfe8ff'}" onclick="arcTab=0;renderArchive()">${IC.log} Diários & Obeliscos (${Math.min(logsFound,LOGS.length)+obFound}/${LOGS.length+3})</button>
    <button style="flex:1;padding:9px;background:${arcTab==1?'#c66bff':'#13243d'};color:${arcTab==1?'#140320':'#cfe8ff'}" onclick="arcTab=1;renderArchive()">${IC.warn} Bestiário (${BESTIARY.length})</button>
    <button style="flex:1;padding:9px;background:${arcTab==2?'#00ffff':'#13243d'};color:${arcTab==2?'#001418':'#cfe8ff'}" onclick="arcTab=2;renderArchive()">${IC.gps} Catálogo (${scanCount()}/${SCAN_POIS.length})</button>
  </div>`;
  let content='';
  if(arcTab==0){
    const obCards=OBELISKS.map(o=>`<div class="scard ${o.scanned?'dn':''}">
      <div><div class="sh"><b style="color:#c66bff">${o.name}</b><span class="btag ${o.scanned?'dn':'lk'}">${o.scanned?'Escaneado':'Bloqueado'}</span></div>
      <small style="font-size:12px;color:${o.scanned?'#e6f4ff':'#6f8aa8'};margin-top:4px">${o.scanned?o.lore:'Encontre este Obelisco no mapa e aperte [E] para decifrar as inscrições antigas.'}</small></div>
    </div>`).join('');
    const logCards=LOGS.map((txt,i)=>{
      const unl=i<logsFound;
      return `<div class="scard ${unl?'ok':''}">
        <div><div class="sh"><b>Registro #${i+1}</b><span class="btag ${unl?'ok':'lk'}">${unl?'Lido':'???'}</span></div>
        <small style="font-size:12px;color:${unl?'#d6ecff':'#647d99'};margin-top:4px">${unl?txt:'Diário ainda não encontrado. Explore a superfície, o Observatório e a Sonda Caída.'}</small></div>
      </div>`;
    }).join('');
    content=`<div class="ssec"><span>Obeliscos Antigos</span><span>${obFound}/3</span></div><div class="sgrid">${obCards}</div><div class="ssec"><span>Diários da Missão Helios-9</span><span>${Math.min(logsFound,LOGS.length)}/${LOGS.length}</span></div><div class="sgrid">${logCards}</div>`;
  }else if(arcTab==2){
    content=`<div class="ssec"><span>Catálogo Científico de Kerberos (Desbloqueia Receitas na Bancada)</span><span>${scanCount()}/${SCAN_POIS.length}</span></div><div class="sgrid">`+
      SCAN_POIS.map(p=>`<div class="scard ${p.done?'dn':''}" style="border-color:${p.done?'#00ffff':'#223552'}">
        <div><div class="sh"><b style="color:${p.done?'#00ffff':'#9cc2e6'}">${p.done?p.n:'??? (Não Escaneado)'}</b><span class="btag ${p.done?'dn':'lk'}">${p.bio}</span></div>
        <small style="margin-top:5px;color:${p.done?'#e6f4ff':'#68829e'}">${p.done?p.d:'Explore '+p.bio+' e segure [U] / SCAN perto da anomalia para escanear.'}</small></div>
      </div>`).join('')+`</div>`;
  }else{
    content=`<div class="ssec"><span>Ameaças de Kerberos & Pontos Fracos</span><span>${BESTIARY.length} registros</span></div><div class="sgrid">`+
      BESTIARY.map(b=>`<div class="scard ok" style="border-color:${b.col}66">
        <div>
          <div class="sh"><b style="color:${b.col}">${b.n}</b><span class="btag dn">HP ${b.hp}</span></div>
          <small style="color:#7fe8ff;font-weight:700">${b.t}</small>
          <small style="margin-top:4px;color:#d6ecff">${b.d}</small>
          <div style="margin-top:6px;padding:6px 8px;border-radius:6px;background:rgba(85,255,153,.1);border:1px solid rgba(85,255,153,.28);font-size:11px;color:#8affba"><b>Ponto Fraco:</b> ${b.wk}</div>
        </div>
      </div>`).join('')+`</div>`;
  }
  $('sysui').innerHTML=sysHead('ARQUIVO HELIOS-9','DIÁRIOS SALVOS, OBELISCOS & BESTIÁRIO LUNAR','log','#55ff99',rh)+`<div class="sbody">${tabsHtml}${content}</div>`;
}

function rsr(i){const r=RS[i];if(rs[i]||totScrap()<r[2]||totCrys()<r[3])return;spendScrap(r[2]);spendCrys(r[3]);rs[i]=1;snd(700,.2,'sine',.1,1150);mpSyncCoopProg('concluiu pesquisa: '+r[0]+'!');renderLab()}


// === 1. CARTAS DE UPGRADE POR NÍVEL (ROGUELIKE) & DRONES ORBITAIS ===
const CARDS=[
  {id:'ric',n:'Tiros Ricochete',d:'Seus disparos quicam para outra Sombra próxima (+1 ricochete).',ic:'wpn',max:2},
  {id:'vamp',n:'Vampirismo Neural',d:'Cada abate restaura +4 de vida e +8 de energia.',ic:'pulse',max:3},
  {id:'drn',n:'Drone Orbital',d:'Invoca um mini-drone que orbita Vega e atira nas Sombras.',ic:'drone',max:2},
  {id:'cryo',n:'Explosão Criogênica',d:'Sombras abatidas explodem em gelo, congelando vizinhas.',ic:'ice',max:2},
  {id:'ovr',n:'Sobrecarga de Plasma',d:'+25% de dano em todas as suas armas e poderes.',ic:'pwr',max:3},
  {id:'gho',n:'Passos Fantasma',d:'+12% de velocidade e recarga do Impulso mais rápida.',ic:'jet',max:3},
  {id:'shd',n:'Escudo Reativo',d:'Receber dano solta onda de choque e reduz o dano em 12%.',ic:'warn',max:2},
  {id:'mag',n:'Ímã de Coleta',d:'+50% alcance de coleta e mais munição nos abates.',ic:'scrap',max:2}
];
function syncOrbDrones(){
  while(orbDrones.length<rk.drn){
    const g=new THREE.Group();
    const core=new THREE.Mesh(new THREE.OctahedronGeometry(.24,0),new THREE.MeshStandardMaterial({color:0x4fd1ff,emissive:0x4fd1ff,emissiveIntensity:.8}));
    const rgd=new THREE.Mesh(new THREE.TorusGeometry(.36,.03,6,18),new THREE.MeshBasicMaterial({color:0x9ff4ff}));rgd.rotation.x=Math.PI/2;
    g.add(core,rgd);S.add(g);
    orbDrones.push({g,cd:.5,ph:orbDrones.length*3.14});
  }
}
function openCardDraft(reason){
  const avail=CARDS.filter(c=>(rk[c.id]||0)<c.max);
  if(!avail.length)return;
  const picks=[];const pool=[...avail];
  while(picks.length<3&&pool.length){picks.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])}
  paused=true;cardOpen=true;fireH=false;jx=jy=0;
  $('csub').textContent=reason||'Escolha uma melhoria permanente para esta partida';
  $('cgrid').innerHTML=picks.map(c=>`<div class="ucard" onclick="pickCard('${c.id}')"><div class="uic">${IC[c.ic]||IC.star}</div><b>${c.n}</b><span class="ulv">Nv ${(rk[c.id]||0)+1}/${c.max}</span><small>${c.d}</small></div>`).join('');
  $('cards').style.display='flex';
  snd(660,.25,'sine',.12,1120);
}
function pickCard(id){
  rk[id]=(rk[id]||0)+1;
  if(id=='drn')syncOrbDrones();
  cardOpen=false;paused=false;$('cards').style.display='none';
  const c=CARDS.find(x=>x.id===id);
  snd(840,.22,'sine',.12,1400);
  if(c)showLog(`<b>Carta equipada:</b> ${c.n} (Nv ${rk[id]})!`);
}

// === CONQUISTAS & TÍTULOS + PET COMPANHEIRO BIT-9 + CONTROLES + MODO FOTO (v58) ===
const ACH_LIST=[
  {id:'boss1',n:'Caçador de Guardiões',t:'CAÇADOR',cr:150,d:'Derrote qualquer Chefe ou Guardião.',chk:()=>colossoDead||senDead||espDead||titanDead||leviDead||bossDone||vanceDead||korrDead||krakenDead||finalBossDead},
  {id:'kills50',n:'Exterminador Lunar',t:'VETERANO',cr:150,d:'Alcance 50 abates em uma expedição.',chk:()=>kills>=50},
  {id:'fish3',n:'Mestre Pescador',t:'PESCADOR',cr:150,d:'Capture 3 criaturas alienígenas (mochila ou aquário).',chk:()=>(Object.values(fishInv).reduce((a,b)=>a+b,0)+tankFish.length)>=3},
  {id:'gym5',n:'Rei da Academia',t:'ATLETA',cr:150,d:'Atinja Nível Físico 5 na Academia Gravitacional.',chk:()=>getPhysLv()>=5},
  {id:'horde5',n:'Lenda da Horda',t:'LENDA',cr:200,d:'Sobreviva até a Onda 5 no Modo Horda.',chk:()=>hordeWave>=5||(SV.rkStats&&SV.rkStats.horde>=5)},
  {id:'build10',n:'Arquiteto Helios',t:'ARQUITETO',cr:150,d:'Construa 10 estruturas na sua Base.',chk:()=>built.length>=10},
  {id:'scan4',n:'Cientista Chefe',t:'CIENTISTA',cr:150,d:'Escaneie 4 descobertas científicas nos biomas.',chk:()=>scanCount()>=4},
  {id:'rich1k',n:'Magnata Espacial',t:'MAGNATA',cr:200,d:'Acumule 1.000 Créditos ou mais.',chk:()=>(SV.cr||0)>=1000}
];
function checkAchievements(){
  SV.ach=SV.ach||{};
  let unlockedNew=false;
  for(const a of ACH_LIST){
    if(!SV.ach[a.id]&&a.chk()){
      SV.ach[a.id]=1;SV.cr=(SV.cr||0)+a.cr;unlockedNew=true;
      if(!SV.title)SV.title=a.t;
      snd(880,.35,'sine',.14,1640);
      showLog(`<b style="color:#ffd34a">CONQUISTA DESBLOQUEADA: ${a.n}!</b> +${a.cr} créditos · Título <b>[${a.t}]</b> liberado!`);
    }
  }
  if(unlockedNew){saveShop();syncMyRank(false)}
}
function equipAchTitle(t){
  SV.title=t;saveShop();syncMyRank(false);snd(720,.1,'sine',.08,1100);
  if(sysOpen)renderAchievements();
}
function renderAchievements(){
  checkAchievements();
  SV.ach=SV.ach||{};
  const doneCnt=ACH_LIST.filter(a=>SV.ach[a.id]).length;
  const rh=`<span class="rchip">${IC.star}${doneCnt}/${ACH_LIST.length}<small>MEDALHAS</small></span><span class="rchip" style="color:#f0a14b">${SV.title||'SEM TÍTULO'}<small>TÍTULO</small></span>`;
  $('sysui').innerHTML=sysHead('CONQUISTAS & TÍTULOS NO RANKING','DESBLOQUEIE MEDALHAS PARA GANHAR CRÉDITOS E EXIBIR SEU TÍTULO','star','#f0a14b',rh)+
  `<div class="sbody"><div class="sgrid">`+
  ACH_LIST.map(a=>{
    const ok=!!SV.ach[a.id],eq=SV.title===a.t;
    return `<div class="scard ${eq?'dn':ok?'ok':''}">
      <div><div class="sh"><b>${a.n}</b><span class="btag ${ok?'ok':'lk'}">${ok?'+'+a.cr+' CR':'Bloqueada'}</span></div>
      <small>${a.d}</small><small style="color:#f0a14b;margin-top:4px">Título: [${a.t}]</small></div>
      <button style="width:100%;padding:8px" ${ok?'':'disabled'} onclick="equipAchTitle('${a.t}')">${eq?'TÍTULO ATIVO':ok?'USAR NO RANKING':'BLOQUEADO'}</button>
    </div>`;
  }).join('')+`</div></div>`;
}

// === PET / DRONE COMPANHEIRO "BIT-9" (PERSONALIZÁVEL NO ARMÁRIO 3D — v64.29) ===
let petOn=true,petCelebT=0;
const petDrone=(()=>{
  const g=new THREE.Group();
  const mB=new THREE.MeshStandardMaterial({color:0x2a3646,metalness:.75,roughness:.28});
  const mA=new THREE.MeshStandardMaterial({color:0xd9822b,emissive:0x441a00,emissiveIntensity:.35,metalness:.55,roughness:.32});
  const mEye=new THREE.MeshBasicMaterial({color:0x4cd97b});
  const body=new THREE.Mesh(new THREE.OctahedronGeometry(.26,1),mB);g.add(body);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.36,.035,6,18),mA);ring.rotation.x=Math.PI/2;g.add(ring);
  const eye=new THREE.Mesh(new THREE.SphereGeometry(.09,8,8),mEye);eye.position.set(0,.02,.22);g.add(eye);
  // 3 Chapéus/Acessórios 3D trocáveis no Armário
  const hatAnt=new THREE.Group();hatAnt.visible=false;
  const aPole=new THREE.Mesh(new THREE.CylinderGeometry(.016,.022,.28,6),mA);aPole.position.y=.36;
  const aOrb=new THREE.Mesh(new THREE.SphereGeometry(.06,8,8),mEye);aOrb.position.y=.52;
  hatAnt.add(aPole,aOrb);g.add(hatAnt);
  const hatCrown=new THREE.Group();hatCrown.visible=false;
  const cMat=new THREE.MeshStandardMaterial({color:0xffd34a,emissive:0x884400,emissiveIntensity:.5,metalness:.9,roughness:.18});
  const cBase=new THREE.Mesh(new THREE.TorusGeometry(.16,.032,6,16),cMat);cBase.rotation.x=Math.PI/2;cBase.position.y=.27;hatCrown.add(cBase);
  for(let k=0;k<4;k++){const a=k*1.5708,sp=new THREE.Mesh(new THREE.ConeGeometry(.045,.13,4),cMat);sp.position.set(Math.cos(a)*.15,.35,Math.sin(a)*.15);hatCrown.add(sp)}
  g.add(hatCrown);
  const hatHalo=new THREE.Mesh(new THREE.TorusGeometry(.24,.026,6,20),new THREE.MeshBasicMaterial({color:0x7fe8ff}));
  hatHalo.rotation.x=Math.PI/2;hatHalo.position.y=.42;hatHalo.visible=false;g.add(hatHalo);
  g.position.set(7,2.4,7);S.add(g);
  return {g,body,ring,eye,mB,mA,mEye,hats:{antenna:hatAnt,crown:hatCrown,halo:hatHalo}};
})();
function togglePet(){petOn=!petOn;SV.petOn=petOn;if(typeof applyPetStyle==='function')applyPetStyle();else petDrone.g.visible=petOn;saveShop();if(sysOpen)renderPauseUI()}
function updPetDrone(dt){
  if(typeof updPetSystem==='function'){updPetSystem(dt);return}
  petDrone.g.visible=playing&&petOn&&!scoutOn&&!mirrorMode;
  if(!petDrone.g.visible)return;
  const ang=curYaw+2.35;
  const tx=pos.x+Math.sin(ang)*1.65,tz=pos.z+Math.cos(ang)*1.65,ty=pos.y+1.95+Math.sin(tm*3.8)*.16;
  petDrone.g.position.x+=(tx-petDrone.g.position.x)*Math.min(1,5.5*dt);
  petDrone.g.position.y+=(ty-petDrone.g.position.y)*Math.min(1,5.5*dt);
  petDrone.g.position.z+=(tz-petDrone.g.position.z)*Math.min(1,5.5*dt);
  petDrone.ring.rotation.z+=dt*(petCelebT>0?12:3);
  if(petCelebT>0){
    petCelebT-=dt;
    petDrone.g.rotation.y+=dt*14;
    if(Math.random()<.28)burst(petDrone.g.position.x,petDrone.g.position.y,petDrone.g.position.z,0x4cd97b,1,3);
  }else petDrone.g.rotation.y=curYaw;
  // Auto-ímã suave de itens próximos (até 8.5m)
  if(!paused){
    for(const it of items){
      const d=Math.hypot(it.position.x-pos.x,it.position.z-pos.z);
      if(d<8.5&&d>1.4){
        const spd=7.5*dt;
        it.position.x+=(pos.x-it.position.x)/d*spd;
        it.position.z+=(pos.z-it.position.z)/d*spd;
      }
    }
  }
}

// === AJUSTE DE TAMANHO DOS BOTÕES MOBILE/TABLET ===
function applyBtnScale(sc){
  sc=Math.max(.8,Math.min(1.25,+sc||1));
  SV.btnScale=sc;
  const ids=['joy','run','fire','acts','tacdrawer','ultb'];
  for(const id of ids){
    const el=$(id);if(!el)continue;
    el.style.transformOrigin=(id==='joy')?'left bottom':(id==='acts'||id==='tacdrawer')?'right top':'right bottom';
    el.style.transform=`scale(${sc})`;
  }
  saveShop();
}
setTimeout(()=>applyBtnScale(SV.btnScale||1),120);

// === MODO FOTO (CÂMERA LIVRE + ESCONDE HUD) ===
let photoMode=false;
function togglePhotoMode(){
  if(!playing||takeoff||cine3d)return;
  photoMode=!photoMode;
  if(photoMode){
    closeCraft();paused=true;setCineHud(false);
    $('photobar').style.display='flex';
    snd(680,.12,'sine',.08,1040);
  }else{
    paused=false;setCineHud(true);
    $('photobar').style.display='none';
    snd(480,.1,'sine',.07,320);
  }
}

function updOrbDrones(dt){
  if(!playing||paused||!orbDrones.length)return;
  for(const d of orbDrones){
    const a=tm*2.6+d.ph;
    const tx=pos.x+Math.cos(a)*2.1,tz=pos.z+Math.sin(a)*2.1,ty=pos.y+1.85+Math.sin(tm*4+d.ph)*.18;
    d.g.position.set(tx,ty,tz);d.g.rotation.y+=dt*3;
    d.cd-=dt;
    if(d.cd<=0){
      let tg=null,bd=22;
      for(const e of enemies)if(!e.userData.dead){const dist=Math.hypot(e.position.x-tx,e.position.z-tz);if(dist<bd){bd=dist;tg=e}}
      if(tg){
        d.cd=.72;const dx=tg.position.x-tx,dz=tg.position.z-tz,l=Math.hypot(dx,dz)||1;
        const m=makeShot('plasma',dx,dz);m.position.set(tx,ty,tz);
        bul.push({m,vx:dx/l*52,vz:dz/l*52,l:.6,d:1.1*(1+.25*rk.ovr)*(relics.bal?1.15:1),col:0x4fd1ff,ric:rk.ric});
      }
    }
  }
}

// === 3. MAPA TÁTICO INTERATIVO & GPS ===
const tmc=$('tmc').getContext('2d');
function toggleTMap(){
  if(!playing||cardOpen||takeoff)return;
  if(tmapOpen){tmapOpen=false;paused=false;$('tmap').style.display='none';return}
  closeCraft();tmapOpen=true;paused=true;fireH=false;jx=jy=0;
  $('tmap').style.display='flex';drawTMap();
}
function clearGPS(){gps=null;if(tmapOpen)drawTMap();showLog('Marcador GPS removido.')}
function drawTMap(){
  const W2=320,H2=320,sc=W2/720; // cobre -360..360 em X e Z (Mapa Expandido!)
  const tx=x=>W2/2+x*sc,tz=z=>H2/2+z*sc;
  tmc.fillStyle='#060c18';tmc.fillRect(0,0,W2,H2);
  // Biomas coloridos
  tmc.fillStyle='rgba(79,180,255,.16)';tmc.fillRect(tx(-55),0,W2-tx(-55),tz(-92)); // Zona Congelada
  tmc.fillStyle='rgba(176,107,255,.15)';tmc.fillRect(0,tz(18),tx(-92),H2-tz(18)); // Gravidade Instável
  tmc.fillStyle='rgba(255,85,20,.22)';tmc.fillRect(tx(-72),tz(105),tx(72)-tx(-72),H2-tz(105)); // Fissura Vulcânica
  tmc.fillStyle='rgba(255,160,65,.14)';tmc.fillRect(tx(105),tz(-55),tx(210)-tx(105),tz(65)-tz(-55)); // Cemitério de Naves
  tmc.fillStyle='rgba(51,255,214,.20)';tmc.fillRect(tx(165),tz(85),tx(345)-tx(165),tz(320)-tz(85)); // Floresta Bio
  tmc.fillStyle='rgba(140,100,255,.18)';tmc.fillRect(tx(-345),tz(85),tx(-165)-tx(-345),tz(320)-tz(85)); // Cânion Obsidiana
  tmc.fillStyle='rgba(170,51,255,.22)';tmc.beginPath();tmc.arc(tx(CR.x),tz(CR.z),34*sc,0,6.28);tmc.fill(); // Cratera
  tmc.fillStyle='rgba(85,255,153,.14)';tmc.beginPath();tmc.arc(tx(B.x),tz(B.z),20*sc,0,6.28);tmc.fill(); // Base
  // Grade sutil
  tmc.strokeStyle='rgba(79,209,255,.08)';tmc.lineWidth=1;
  for(let i=-300;i<=300;i+=60){tmc.beginPath();tmc.moveTo(tx(i),0);tmc.lineTo(tx(i),H2);tmc.stroke();tmc.beginPath();tmc.moveTo(0,tz(i));tmc.lineTo(W2,tz(i));tmc.stroke()}
  // Nomes das regiões
  tmc.font='bold 8.5px system-ui';tmc.fillStyle='rgba(170,220,255,.65)';
  tmc.fillText('ZONA CONGELADA',tx(45),tz(-245));
  tmc.fillText('GRAV. INSTÁVEL',tx(-185),tz(52));
  tmc.fillText('CRATERA',tx(-205),tz(-205));
  tmc.fillText('BASE',tx(B.x-16),tz(B.z-24));
  tmc.fillStyle='rgba(255,150,90,.82)';tmc.fillText('FISSURA VULCÂNICA',tx(-66),tz(250));
  tmc.fillStyle='rgba(255,190,110,.82)';tmc.fillText('CEMITÉRIO',tx(116),tz(-6));
  tmc.fillStyle='rgba(85,255,220,.9)';tmc.fillText('FLORESTA BIO',tx(185),tz(235));
  tmc.fillStyle='rgba(198,150,255,.9)';tmc.fillText('CÂNION OBSID.',tx(-335),tz(235));
  const dot=(x,z,c,r,txt)=>{tmc.fillStyle=c;tmc.beginPath();tmc.arc(tx(x),tz(z),r,0,6.28);tmc.fill();if(txt){tmc.font='bold 9px system-ui';tmc.fillStyle=c;tmc.fillText(txt,tx(x)+r+3,tz(z)+3)}};
  for(const z of RZ){tmc.fillStyle='rgba(102,255,68,.18)';tmc.beginPath();tmc.arc(tx(z.x),tz(z.z),z.r*sc,0,6.28);tmc.fill()}
  dot(B.x,B.z,'#55ff99',5,'Base');dot(0,0,'#fff',4,'Nave');dot(CR.x,CR.z,'#c66bff',6,'Cratera');dot(TOWER.hx,TOWER.hz,'#ff6b4a',4.5,'Torre');
  for(const p of LOC)dot(p.x,p.z,'#ffd34a',3.5);
  for(const p of POIS_V16)dot(p.x,p.z,p.col,4.2,p.name.split(' ')[0]);
  for(const ob of OBELISKS)dot(ob.x,ob.z,ob.scanned?'#55ff99':'#c66bff',4,ob.scanned?'':'Obel');
  for(const bc of beacons)dot(bc.x,bc.z,'#00ffff',4,'Sinal');
  for(const c of crew)if(c.state!=2)dot(c.x,c.z,'#55ff99',4.5,c.name.split(' ')[1]);
  if(!hordeMode){
    if(reactor.state<2)dot(reactor.x,reactor.z,'#ff9a2e',4.5,'Reator');
    if(geyser.state<2)dot(geyser.x,geyser.z,'#55ff99',4.5,'Gêiser');
    for(const a of antennas)if(!a.done)dot(a.x,a.z,'#ff9a2e',3.5,'Ant');
    if(dropPod)dot(dropPod.x,dropPod.z,'#ffd34a',5,'SOS');
  }
  for(const n of nests)if(!n.dead)dot(n.x,n.z,'#d066ff',4);
  if(colosso&&!colossoDead)dot(colosso.position.x,colosso.position.z,'#66e0ff',6,'Colosso');if(sen&&!senDead)dot(sen.position.x,sen.position.z,'#ff6b4a',6,'Sentinela');if(esp&&!espDead)dot(esp.position.x,esp.position.z,'#d877ff',6,'Espectro');if(titan&&!titanDead)dot(titan.position.x,titan.position.z,'#ff6611',6,'Titã');if(leviatan&&!leviDead)dot(leviatan.hx,leviatan.hz,'#ffd34a',6.5,'Leviatã');
  for(const e of enemies)if(!e.userData.illus)dot(e.position.x,e.position.z,'#ff3b3b',2.5);
  if(gps){
    tmc.strokeStyle='#00ffff';tmc.lineWidth=2;tmc.beginPath();tmc.arc(tx(gps.x),tz(gps.z),7,0,6.28);tmc.stroke();
    dot(gps.x,gps.z,'#00ffff',3,'GPS');
  }
  if(scoutOn)dot(scoutPos.x,scoutPos.z,'#00ffff',4,'Drone');
  for(const pg of mpPings)dot(pg.x,pg.z,'#ffd34a',5,'PING');
  if(mp.on&&mp.mode==='pvp'){
    tmc.strokeStyle='#d844ff';tmc.lineWidth=2;tmc.beginPath();tmc.arc(tx(0),tz(0),mp.pvpZoneR*sc,0,6.28);tmc.stroke();
    for(const op of mpOutposts)if(!op.dead)dot(op.x,op.z,'#'+op.col.toString(16).padStart(6,'0'),4.5,'P'+(op.slot+1));
  }
  if(mp.on)for(const p of Object.values(mp.peers))if(!p.elim)dot(p.x,p.z,mp.mode==='pvp'?'#ff4a40':'#55ff99',5,p.name);
  // Jogador
  tmc.fillStyle='#4fd1ff';tmc.beginPath();tmc.arc(tx(pos.x),tz(pos.z),5,0,6.28);tmc.fill();
  tmc.strokeStyle='#fff';tmc.lineWidth=1.5;tmc.stroke();
}
$('mm').addEventListener('pointerdown',e=>{e.stopPropagation();toggleTMap()});
$('tmc').addEventListener('pointerdown',e=>{
  const r=$('tmc').getBoundingClientRect();
  const nx=(e.clientX-r.left)/r.width,nz=(e.clientY-r.top)/r.height;
  gps={x:(nx-.5)*720,z:(nz-.5)*720};
  snd(780,.12,'sine',.09,1100);drawTMap();
  showLog('<b>GPS marcado!</b> A seta da bússola agora guia você até o destino.');
});

// === TEXTURAS PROCEDURAIS & MODELOS 3D REFORMULADOS DOS CHEFES (v64.24) ===
const BOSS_MAGMA_TEX=(()=>{
  const cv=document.createElement('canvas'),ev=document.createElement('canvas');
  cv.width=cv.height=ev.width=ev.height=256;
  const x=cv.getContext('2d'),ex=ev.getContext('2d');
  x.fillStyle='#241917';x.fillRect(0,0,256,256);
  ex.fillStyle='#000000';ex.fillRect(0,0,256,256);
  for(let i=0;i<1100;i++){const v=22+Math.random()*38|0;x.fillStyle=`rgb(${v+8},${v},${v})`;x.fillRect(Math.random()*256,Math.random()*256,3,3)}
  for(let i=0;i<20;i++){
    let px=Math.random()*256,py=Math.random()*256;
    x.strokeStyle='#ff5511';x.lineWidth=3.5;ex.strokeStyle='#ff6611';ex.lineWidth=4.5;
    x.beginPath();ex.beginPath();x.moveTo(px,py);ex.moveTo(px,py);
    for(let k=0;k<5;k++){px+=(Math.random()-.5)*68;py+=(Math.random()-.5)*68;x.lineTo(px,py);ex.lineTo(px,py)}
    x.stroke();ex.stroke();
    x.strokeStyle='#ffdd66';x.lineWidth=1.2;ex.strokeStyle='#ffee88';ex.lineWidth=1.6;
    x.stroke();ex.stroke();
  }
  const map=new THREE.CanvasTexture(cv),em=new THREE.CanvasTexture(ev);
  map.wrapS=map.wrapT=em.wrapS=em.wrapT=THREE.RepeatWrapping;
  return {map,em};
})();
const BOSS_ICE_TEX=(()=>{
  const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');
  const g=x.createLinearGradient(0,0,256,256);g.addColorStop(0,'#4ab8eb');g.addColorStop(.5,'#8ce8ff');g.addColorStop(1,'#297cb8');
  x.fillStyle=g;x.fillRect(0,0,256,256);
  x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1.8;
  for(let i=0;i<24;i++){let px=Math.random()*256,py=Math.random()*256;x.beginPath();x.moveTo(px,py);for(let k=0;k<3;k++){px+=(Math.random()-.5)*70;py+=(Math.random()-.5)*70;x.lineTo(px,py)}x.stroke()}
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;
})();
const BOSS_ARMOR_TEX=(()=>{
  const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');
  x.fillStyle='#2a3444';x.fillRect(0,0,256,256);
  x.strokeStyle='#151c26';x.lineWidth=3;
  for(let i=0;i<256;i+=64){x.strokeRect(i+2,2,60,124);x.strokeRect(i+2,130,60,122)}
  x.fillStyle='#d9822b';x.fillRect(0,224,256,28);
  x.fillStyle='#181c22';
  for(let i=-32;i<280;i+=24){x.beginPath();x.moveTo(i,224);x.lineTo(i+12,224);x.lineTo(i+26,252);x.lineTo(i+14,252);x.closePath();x.fill()}
  x.strokeStyle='#ff2233';x.lineWidth=2.5;
  for(let i=0;i<9;i++){let px=Math.random()*256,py=Math.random()*210;x.beginPath();x.moveTo(px,py);for(let k=0;k<4;k++){px+=(Math.random()-.5)*55;py+=(Math.random()-.5)*55;x.lineTo(px,py)}x.stroke()}
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;
})();
const BOSS_STEEL_TEX=(()=>{
  const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');
  x.fillStyle='#2a3444';x.fillRect(0,0,256,256);
  x.strokeStyle='#151c26';x.lineWidth=3;
  for(let i=0;i<256;i+=64){x.strokeRect(i+2,2,60,124);x.strokeRect(i+2,130,60,122)}
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;
})();
function mkBossRock(r,det,jag){
  const g=new THREE.DodecahedronGeometry(r,det||1),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const vx=p.getX(i),vy=p.getY(i),vz=p.getZ(i);
    const n=1+Math.sin(vx*3.8+vy*2.7)*Math.cos(vz*4.2-vx*2.1)*(jag||.22);
    p.setXYZ(i,vx*n,vy*n,vz*n);
  }
  g.computeVertexNormals();return g;
}

// === 5. MINI-CHEFE DE BIOMA: COLOSSO GÉLIDO (ZONA CONGELADA) — REDESIGN 3D ===
function spawnColosso(){
  if(colosso||colossoDead||hordeMode)return;
  const g=new THREE.Group();
  const mIce=new THREE.MeshStandardMaterial({color:0x66ccff,map:BOSS_ICE_TEX,emissive:0x1b6ca8,emissiveIntensity:.55,roughness:.18,metalness:.35,flatShading:true});
  const mCry=new THREE.MeshStandardMaterial({color:0xc8f8ff,emissive:0x38d8ff,emissiveIntensity:1.1,roughness:.08,metalness:.42,transparent:true,opacity:.9,flatShading:true});
  const mSteel=new THREE.MeshStandardMaterial({color:0x1b2d42,metalness:.75,roughness:.3});
  const mEye=new THREE.MeshBasicMaterial({color:0xe8ffff});
  const add=(geo,m,x,y,z,par,rx,ry,rz)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;o.castShadow=true;(par||g).add(o);return o};

  for(const sx of[-1.08,1.08]){
    add(new THREE.CylinderGeometry(.52,.72,1.65,6),mIce,sx,.85,0);
    add(new THREE.BoxGeometry(.88,.4,1.28),mSteel,sx,.2,.14);
    add(new THREE.ConeGeometry(.24,.82,5),mCry,sx*1.25,1.2,.22,g,.25,0,-sx*.3);
  }
  add(new THREE.CylinderGeometry(1.25,1.02,.78,8),mSteel,0,1.8,0);

  const upper=new THREE.Group();upper.position.set(0,2.2,0);g.add(upper);
  const torso=add(mkBossRock(1.55,1,.18),mIce,0,1.25,0,upper);torso.scale.set(1.25,1.15,.92);
  const core=add(new THREE.OctahedronGeometry(.72,0),mCry,0,1.3,1.02,upper);
  add(new THREE.TorusGeometry(.88,.08,6,20),mSteel,0,1.3,.98,upper);
  for(const sx of[-1.78,1.78]){
    add(new THREE.ConeGeometry(.58,1.85,5),mCry,sx,2.25,0,upper,0,0,-sx*.42);
    add(new THREE.ConeGeometry(.38,1.35,5),mIce,sx*.82,2.45,-.35,upper,-.28,0,-sx*.25);
  }
  for(let i=0;i<3;i++)add(new THREE.ConeGeometry(.38-.05*i,1.8-.2*i,5),mCry,0,2.35-i*.45,-1.25,upper,-.55);

  const head=new THREE.Group();head.position.set(0,2.72,.3);upper.add(head);
  add(new THREE.DodecahedronGeometry(.68,0),mSteel,0,.2,0,head);
  for(const sx of[-.35,0,.35])add(new THREE.ConeGeometry(.18,sx===0?.95:.75,5),mCry,sx,.82,-.05,head,-.15,0,-sx*.55);
  for(const ex of[-.24,.24])add(new THREE.BoxGeometry(.22,.1,.14),mEye,ex,.26,.6,head);

  const armL=new THREE.Group();armL.position.set(-2.22,1.8,.1);upper.add(armL);
  add(new THREE.CylinderGeometry(.46,.38,1.45,6),mIce,0,-.68,0,armL);
  add(new THREE.BoxGeometry(.92,.98,.92),mSteel,-.15,-1.78,.28,armL);
  for(const cx of[-.3,0,.3])add(new THREE.ConeGeometry(.14,.75,4),mCry,-.15+cx,-2.45,.55,armL,.4);

  const armR=new THREE.Group();armR.position.set(2.22,1.8,.1);upper.add(armR);
  add(new THREE.CylinderGeometry(.48,.42,1.45,6),mIce,0,-.68,0,armR);
  add(new THREE.BoxGeometry(.95,.95,.95),mSteel,.15,-1.65,.22,armR);
  const hm=new THREE.Group();hm.position.set(.22,-2.15,.55);hm.rotation.x=Math.PI/2-.25;armR.add(hm);
  add(new THREE.CylinderGeometry(.14,.16,3.4,8),mSteel,0,0,0,hm);
  add(new THREE.CylinderGeometry(.72,.72,1.95,6),mCry,0,1.45,0,hm,0,0,Math.PI/2);
  for(const hx of[-1.1,1.1])add(new THREE.ConeGeometry(.58,.72,6),mCry,hx,1.45,0,hm,0,0,-Math.sign(hx)*Math.PI/2);

  const shards=new THREE.Group();shards.position.y=2.2;g.add(shards);
  for(let i=0;i<6;i++){const a=i*1.047;add(new THREE.OctahedronGeometry(.28,0),mCry,Math.cos(a)*2.85,Math.sin(i)*.7,Math.sin(a)*2.85,shards)}

  g.scale.setScalar(.92);
  const cx=48,cz=-152;
  g.position.set(cx,H(cx,cz),cz);
  g.userData={ty:'col',hp:48,maxHp:48,cd:0,scd:0,sc:3.8,chg:0,fl:0,ph:0,b:torso,bossAnim:{upper,armL,armR,core,shards},homeX:cx,homeZ:cz,aggro:0};
  g.userData.homeX=g.position.x;g.userData.homeZ=g.position.z;S.add(g);enemies.push(g);colosso=g;
}
spawnColosso();

// Guardião das Ruínas Helios-9: Sentinela Corrompida — REDESIGN 3D
function spawnSentinela(){
  if(sen||senDead||hordeMode)return;
  const g=new THREE.Group();
  const mHull=new THREE.MeshStandardMaterial({color:0x2b3646,map:BOSS_ARMOR_TEX,emissive:0xff2200,emissiveIntensity:.25,metalness:.78,roughness:.3});
  const mDark=new THREE.MeshStandardMaterial({color:0x161c26,metalness:.85,roughness:.32});
  const mRed=new THREE.MeshStandardMaterial({color:0xff3322,emissive:0xff1a0a,emissiveIntensity:1.5,roughness:.2});
  const mEye=new THREE.MeshBasicMaterial({color:0xff5544});
  const add=(geo,m,x,y,z,par,rx,ry,rz)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;o.castShadow=true;(par||g).add(o);return o};

  const bodyG=new THREE.Group();bodyG.position.y=1.35;g.add(bodyG);
  add(new THREE.CylinderGeometry(1.35,1.05,.65,12),mDark,0,0,0,bodyG);
  const thrRing=add(new THREE.TorusGeometry(1.48,.12,6,28),mRed,0,-.22,0,bodyG,Math.PI/2);
  const thrJet=add(new THREE.ConeGeometry(.95,1.4,12),new THREE.MeshBasicMaterial({color:0xff5522,transparent:true,opacity:.48,blending:THREE.AdditiveBlending,depthWrite:false}),0,-.95,0,bodyG,Math.PI);

  const chassis=add(new THREE.BoxGeometry(2.45,1.65,1.75),mHull,0,1.15,0,bodyG);
  add(new THREE.BoxGeometry(2.65,.42,1.9),mDark,0,1.95,0,bodyG);
  add(new THREE.CylinderGeometry(.48,.48,.22,12),mRed,0,1.15,.88,bodyG,Math.PI/2);
  for(let i=0;i<3;i++)add(new THREE.ConeGeometry(.24,.95+i*.25,5),mRed,-1.05-i*.15,2.25+i*.15,-.2,bodyG,.2,0,.35+i*.15);

  const head=new THREE.Group();head.position.set(0,2.55,.08);bodyG.add(head);
  add(new THREE.CylinderGeometry(.82,.98,.78,10),mHull,0,0,0,head);
  add(new THREE.BoxGeometry(1.25,.32,.52),mDark,0,.04,.62,head);
  const eye=add(new THREE.SphereGeometry(.18,10,10),mEye,0,.04,.88,head);
  const radar=new THREE.Group();radar.position.set(.58,.68,-.35);head.add(radar);
  add(new THREE.CylinderGeometry(.06,.08,.7,6),mDark,0,.25,0,radar);
  add(new THREE.ConeGeometry(.55,.32,10,1,true),mHull,0,.62,.1,radar,.9);

  const armR=new THREE.Group();armR.position.set(1.75,1.35,.15);bodyG.add(armR);
  add(new THREE.BoxGeometry(.75,.82,1.25),mDark,0,0,0,armR);
  for(const sx of[-.2,.2]){
    add(new THREE.CylinderGeometry(.12,.14,1.95,8),mHull,sx,0,1.15,armR,Math.PI/2);
    add(new THREE.CylinderGeometry(.15,.15,.22,8),mRed,sx,0,2.1,armR,Math.PI/2);
  }
  const armL=new THREE.Group();armL.position.set(-1.75,1.35,.15);bodyG.add(armL);
  add(new THREE.BoxGeometry(.88,.92,1.35),mHull,0,0,.1,armL);
  for(const mx of[-.22,.22])for(const my of[-.22,.22])add(new THREE.CylinderGeometry(.14,.14,.35,8),mRed,mx,my,.8,armL,Math.PI/2);

  g.scale.setScalar(.92);
  const sx=126,sz=96;
  g.position.set(sx,H(sx,sz),sz);
  g.userData={ty:'sen',hp:44,maxHp:44,cd:0,scd:0,sc:3.2,chg:0,fl:0,ph:1.2,b:chassis,rng:thrRing,bossAnim:{bodyG,head,eye,radar,armR,armL,thrJet},aggro:0};
  g.userData.homeX=g.position.x;g.userData.homeZ=g.position.z;S.add(g);enemies.push(g);sen=g;
}
spawnSentinela();

// Guardião da Gravidade Instável: Espectro Gravitacional — REDESIGN 3D
function spawnEspectro(){
  if(esp||espDead||hordeMode)return;
  const g=new THREE.Group();
  const mVoid=new THREE.MeshStandardMaterial({color:0x140624,emissive:0xb044ff,emissiveIntensity:.65,metalness:.78,roughness:.22,flatShading:true});
  const mPurp=new THREE.MeshStandardMaterial({color:0xc66bff,emissive:0x9b30ff,emissiveIntensity:1.3,roughness:.15});
  const mCyan=new THREE.MeshBasicMaterial({color:0x55f0ff});
  const mBlk=new THREE.MeshBasicMaterial({color:0x020006});
  const add=(geo,m,x,y,z,par,rx,ry,rz)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;o.castShadow=true;(par||g).add(o);return o};

  const bodyG=new THREE.Group();bodyG.position.y=2.65;g.add(bodyG);
  add(new THREE.SphereGeometry(.82,16,14),mBlk,0,0,0,bodyG);
  const accR=add(new THREE.TorusGeometry(1.08,.07,6,28),mCyan,0,0,0,bodyG,1.1);
  for(let i=0;i<6;i++){
    const a=i*1.047;
    add(new THREE.ConeGeometry(.42,2.15,4),mVoid,Math.cos(a)*1.02,-1.15,Math.sin(a)*1.02,bodyG,Math.PI+Math.sin(a)*.18,a,-Math.cos(a)*.18);
  }
  const head=new THREE.Group();head.position.set(0,1.72,.08);bodyG.add(head);
  const mask=add(new THREE.OctahedronGeometry(.66,0),mVoid,0,0,0,head);
  add(new THREE.ConeGeometry(.18,.95,4),mPurp,-.45,.62,-.1,head,-.2,0,.35);
  add(new THREE.ConeGeometry(.18,.95,4),mPurp,.45,.62,-.1,head,-.2,0,-.35);
  add(new THREE.SphereGeometry(.11,8,8),mCyan,-.22,.05,.52,head);
  add(new THREE.SphereGeometry(.11,8,8),mCyan,.22,.05,.52,head);
  add(new THREE.SphereGeometry(.12,8,8),new THREE.MeshBasicMaterial({color:0xffd34a}),0,.26,.54,head);

  const r1=add(new THREE.TorusGeometry(1.95,.07,6,32),mCyan,0,0,0,bodyG,1.1);
  const r2=add(new THREE.TorusGeometry(2.38,.06,6,32),mPurp,0,0,0,bodyG,0,1.1);
  const r3=add(new THREE.TorusGeometry(2.75,.045,6,32),new THREE.MeshBasicMaterial({color:0xffd34a}),0,0,0,bodyG,.6,.8);

  const handL=new THREE.Group();handL.position.set(-2.25,.35,.65);bodyG.add(handL);
  const handR=new THREE.Group();handR.position.set(2.25,.35,.65);bodyG.add(handR);
  for(const [hd] of [[handL],[handR]]){
    add(new THREE.OctahedronGeometry(.45,0),mVoid,0,0,0,hd);
    for(const f of[-.24,0,.24])add(new THREE.ConeGeometry(.09,.82,4),mCyan,f,-.18,.52,hd,1.35,f*.4);
  }
  const rocks=new THREE.Group();bodyG.add(rocks);
  const mRk=new THREE.MeshStandardMaterial({color:0x4b3a66,flatShading:true,roughness:.85});
  for(let i=0;i<6;i++){const a=i*1.047;add(new THREE.DodecahedronGeometry(.26+(i%2)*.1,0),mRk,Math.cos(a)*3.15,(i%3-1)*.8,Math.sin(a)*3.15,rocks)}

  g.scale.setScalar(.92);
  const ex=-134,ez=96;
  g.position.set(ex,H(ex,ez),ez);
  g.userData={ty:'esp',hp:42,maxHp:42,cd:0,scd:0,sc:4.0,chg:0,fl:0,ph:2.4,b:mask,r1,r2,bossAnim:{bodyG,r3,accR,handL,handR,rocks},aggro:0};
  g.userData.homeX=g.position.x;g.userData.homeZ=g.position.z;S.add(g);enemies.push(g);esp=g;
}
spawnEspectro();

// Guardião da Fissura Vulcânica: Titã de Magma — REDESIGN 3D
function spawnTitan(){
  if(titan||titanDead||hordeMode)return;
  const g=new THREE.Group();
  const mBas=new THREE.MeshStandardMaterial({color:0x2b1d1b,map:BOSS_MAGMA_TEX.map,emissive:0xff4400,emissiveMap:BOSS_MAGMA_TEX.em,emissiveIntensity:1.15,roughness:.72,metalness:.25,flatShading:true});
  const mObs=new THREE.MeshStandardMaterial({color:0x181316,roughness:.45,metalness:.62,flatShading:true});
  const mLava=new THREE.MeshStandardMaterial({color:0xff7711,emissive:0xff4400,emissiveIntensity:1.6,roughness:.2,metalness:.1});
  const mHot=new THREE.MeshBasicMaterial({color:0xffee88});
  const add=(geo,m,x,y,z,par,rx,ry,rz)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;o.castShadow=true;(par||g).add(o);return o};

  for(const sx of[-1.15,1.15]){
    add(new THREE.CylinderGeometry(.56,.78,1.55,7),mBas,sx,.82,0);
    add(new THREE.BoxGeometry(.95,.42,1.35),mObs,sx,.22,.16);
    add(new THREE.BoxGeometry(.65,.22,.22),mLava,sx,.88,.54);
    add(new THREE.ConeGeometry(.24,.7,5),mObs,sx*1.32,1.25,-.1,g,0,0,-sx*.35);
  }
  add(new THREE.CylinderGeometry(1.35,1.1,.85,8),mObs,0,1.8,0);
  add(new THREE.TorusGeometry(1.38,.12,6,20),mLava,0,1.92,0,g,Math.PI/2);

  const upper=new THREE.Group();upper.position.set(0,2.25,0);g.add(upper);
  const torso=add(mkBossRock(1.65,1,.2),mBas,0,1.25,0,upper);torso.scale.set(1.22,1.12,.92);
  const core=add(new THREE.OctahedronGeometry(.78,1),mLava,0,1.28,1.08,upper);
  const coreIn=add(new THREE.OctahedronGeometry(.44,0),mHot,0,1.28,1.28,upper);
  for(const ry of[.78,1.28,1.78]){
    for(const sx of[-1,1])add(new THREE.BoxGeometry(.82,.18,.34),mObs,sx*.82,ry,1.18,upper,0,sx*-.28,sx*.22);
  }
  for(const sx of[-1.85,1.85]){
    add(new THREE.CylinderGeometry(.52,.98,1.55,7),mBas,sx,2.25,-.05,upper,0,0,-sx*.28);
    add(new THREE.CylinderGeometry(.42,.42,.18,10),mHot,sx*1.12,2.95,-.05,upper,0,0,-sx*.28);
    add(new THREE.ConeGeometry(.38,1.45,5),mObs,sx*1.28,2.65,-.45,upper,-.35,0,-sx*.5);
  }
  for(let i=0;i<4;i++)add(new THREE.ConeGeometry(.32-.04*i,1.4-.15*i,5),i%2?mLava:mObs,0,2.35-i*.42,-1.35-i*.05,upper,-.65);

  const head=new THREE.Group();head.position.set(0,2.78,.42);upper.add(head);
  add(mkBossRock(.78,1,.18),mObs,0,.22,0,head);
  add(new THREE.BoxGeometry(.72,.26,.55),mLava,0,-.12,.38,head);
  for(const ex of[-.26,.26]){
    add(new THREE.BoxGeometry(.22,.11,.14),mHot,ex,.32,.66,head,0,0,-ex*.4);
    add(new THREE.ConeGeometry(.18,1.15,5),mObs,ex*2.1,.72,-.05,head,-.22,0,-ex*1.4);
  }
  add(new THREE.ConeGeometry(.24,.88,5),mLava,0,.95,-.1,head,-.2);

  const armL=new THREE.Group();armL.position.set(-2.35,1.85,.1);upper.add(armL);
  const armR=new THREE.Group();armR.position.set(2.35,1.85,.1);upper.add(armR);
  for(const [ar,sgn] of [[armL,-1],[armR,1]]){
    add(new THREE.CylinderGeometry(.52,.44,1.55,7),mBas,0,-.72,0,ar,0,0,sgn*.12);
    add(mkBossRock(.78,1,.22),mObs,sgn*.18,-1.78,.28,ar);
    add(new THREE.BoxGeometry(1.15,1.08,1.15),mBas,sgn*.22,-2.48,.42,ar);
    add(new THREE.BoxGeometry(1.22,.32,1.22),mLava,sgn*.22,-2.65,.42,ar);
    for(const kx of[-.36,0,.36])add(new THREE.ConeGeometry(.18,.48,4),mHot,sgn*.22+kx,-2.95,.85,ar,Math.PI/2);
  }

  const aura=new THREE.Group();aura.position.y=.48;g.add(aura);
  add(new THREE.TorusGeometry(2.65,.09,6,32),mLava,0,0,0,aura,Math.PI/2);
  for(let i=0;i<8;i++){const a=i*.785;add(new THREE.DodecahedronGeometry(.26,0),i%2?mLava:mObs,Math.cos(a)*2.65,.12,Math.sin(a)*2.65,aura)}
  const tL=new THREE.PointLight(0xff5511,2.2,24);tL.position.y=3.2;g.add(tL);

  g.scale.setScalar(.92);
  const tx=-10,tz=184;
  g.position.set(tx,H(tx,tz),tz);
  g.userData={ty:'tit',hp:54,maxHp:54,cd:0,scd:0,sc:3.4,chg:0,fl:0,ph:0,b:torso,bossAnim:{upper,armL,armR,core,coreIn,aura,mLava},aggro:0};
  g.userData.homeX=g.position.x;g.userData.homeZ=g.position.z;S.add(g);enemies.push(g);titan=g;
}
spawnTitan();

// === CHEFE GIGANTE SEGMENTADO: LEVIATÃ DE KERBEROS (12 SEGMENTOS) — REDESIGN 3D ===
const LEV_HOME={x:-178,z:-24};
function spawnLeviatan(){
  if(leviatan||leviDead||hordeMode)return;
  const segs=[],jaws=[],coreRings=[];
  const mArm=new THREE.MeshStandardMaterial({color:0x1b2638,map:BOSS_STEEL_TEX,emissive:0x0a1c30,emissiveIntensity:.35,metalness:.82,roughness:.25,flatShading:true});
  const mDark=new THREE.MeshStandardMaterial({color:0x0f1520,metalness:.75,roughness:.38});
  const mCore=new THREE.MeshStandardMaterial({color:0x33f0ff,emissive:0x00d8ff,emissiveIntensity:1.5,metalness:.25,roughness:.12});
  const mGold=new THREE.MeshStandardMaterial({color:0xf5b030,emissive:0x7a3a00,emissiveIntensity:.55,metalness:.9,roughness:.18});
  const mEye=new THREE.MeshBasicMaterial({color:0xff2a38});
  for(let i=0;i<12;i++){
    const g=new THREE.Group();
    const sc=i===0?1.32:i===11?.68:1.14-Math.abs(i-3)*.048;
    const isCore=(i===2||i===5||i===8);
    if(i===0){
      const cranium=new THREE.Mesh(new THREE.CylinderGeometry(.95,1.38,2.1,8),mArm);cranium.rotation.x=Math.PI/2;cranium.castShadow=true;g.add(cranium);
      const hood=new THREE.Mesh(new THREE.BoxGeometry(1.65,.55,1.85),mDark);hood.position.set(0,.78,-.1);hood.rotation.x=.18;g.add(hood);
      const crest=new THREE.Mesh(new THREE.ConeGeometry(.38,1.55,5),mGold);crest.position.set(0,1.25,-.45);crest.rotation.x=-.65;g.add(crest);
      const throat=new THREE.Mesh(new THREE.SphereGeometry(.75,12,10),mCore);throat.position.set(0,0,.85);g.add(throat);
      const mawR=new THREE.Mesh(new THREE.TorusGeometry(.92,.1,6,18),mGold);mawR.position.set(0,0,1.02);g.add(mawR);
      for(const sx of[-1,1]){
        const e1=new THREE.Mesh(new THREE.BoxGeometry(.32,.14,.22),mEye);e1.position.set(sx*.75,.48,.78);e1.rotation.y=sx*.35;g.add(e1);
        const e2=new THREE.Mesh(new THREE.BoxGeometry(.22,.1,.18),mEye);e2.position.set(sx*.92,.22,.42);e2.rotation.y=sx*.5;g.add(e2);
      }
      for(const [jx,jy] of [[-1,0],[1,0],[0,1],[0,-1]]){
        const jp=new THREE.Group();jp.position.set(jx*.88,jy*.82,.95);
        const b1=new THREE.Mesh(new THREE.BoxGeometry(.34,.34,1.25),mArm);b1.position.set(0,0,.55);jp.add(b1);
        const fang=new THREE.Mesh(new THREE.ConeGeometry(.24,1.25,5),mGold);fang.rotation.x=Math.PI/2;fang.position.set(-jx*.16,-jy*.16,1.45);fang.rotation.z=jx*.25;jp.add(fang);
        g.add(jp);jaws.push({g:jp,jx,jy});
      }
    }else if(i===11){
      const tl=new THREE.Mesh(new THREE.ConeGeometry(.72,2.6,6),mArm);tl.rotation.x=-Math.PI/2;tl.position.z=-.8;g.add(tl);
      for(const sx of[-.35,.35]){const pr=new THREE.Mesh(new THREE.ConeGeometry(.18,1.5,5),mGold);pr.rotation.x=-Math.PI/2;pr.position.set(sx,0,-2.0);g.add(pr)}
      const orbT=new THREE.Mesh(new THREE.OctahedronGeometry(.36,0),mCore);orbT.position.set(0,0,-2.1);g.add(orbT);
    }else{
      const bd=new THREE.Mesh(new THREE.CylinderGeometry(.92*sc,1.06*sc,1.45,10),isCore?mCore:mArm);bd.rotation.x=Math.PI/2;bd.castShadow=true;g.add(bd);
      const collar=new THREE.Mesh(new THREE.TorusGeometry(1.08*sc,.14,6,18),isCore?mGold:mDark);g.add(collar);
      if(isCore){
        const rOrb=new THREE.Mesh(new THREE.TorusGeometry(1.48*sc,.08,6,24),mGold);g.add(rOrb);coreRings.push(rOrb);
        const cL=new THREE.PointLight(0x4fd1ff,1.6,18);g.add(cL);
      }
      const dorsal=new THREE.Mesh(new THREE.ConeGeometry(.26*sc,1.15*sc,5),isCore?mGold:mDark);dorsal.position.set(0,1.18*sc,-.15);dorsal.rotation.x=-.45;g.add(dorsal);
      for(const sx of[-1,1]){const fin=new THREE.Mesh(new THREE.BoxGeometry(.85*sc,.14,.72*sc),mGold);fin.position.set(sx*1.12*sc,-.05,0);fin.rotation.z=-sx*.38;g.add(fin)}
    }
    g.position.set(LEV_HOME.x,H(LEV_HOME.x,LEV_HOME.z)-6,LEV_HOME.z-i*1.6);
    S.add(g);segs.push({m:g,isCore,fl:0});
  }
  const hist=[];for(let k=0;k<72;k++)hist.push(new THREE.Vector3(LEV_HOME.x,H(LEV_HOME.x,LEV_HOME.z)-6,LEV_HOME.z-k*.28));
  leviatan={segs,jaws,coreRings,hist,hp:160,maxHp:160,aggro:0,state:'burrow',t:2.5,sx:LEV_HOME.x,sz:LEV_HOME.z,tx:LEV_HOME.x,tz:LEV_HOME.z,hx:LEV_HOME.x,hy:H(LEV_HOME.x,LEV_HOME.z)-5,hz:LEV_HOME.z,cd:0};
}
spawnLeviatan();
function spawnBiomeCreatures(){
  if(hordeMode)return;
  // 4 Mímicos de Cogumelo na Floresta Bioluminescente
  [[218,148],[266,182],[242,256],[298,208]].forEach(([x,z])=>{
    const e=mkEnemy(false,'mimic');e.position.set(x,H(x,z),z);
    Object.assign(e.userData,{ty:'mimic',hp:16,maxHp:16,cd:0,scd:0,fl:0,ph:Math.random()*6,awake:0});
    S.add(e);enemies.push(e);
  });
  // 3 Golens de Vidro no Cânion de Obsidiana (ficam dormentes no cânion até você entrar lá!)
  [[-212,162],[-258,204],[-228,254]].forEach(([x,z])=>{
    const e=mkEnemy(false,'glass');e.position.set(x,H(x,z),z);
    Object.assign(e.userData,{ty:'glass',hp:26,maxHp:26,cd:0,scd:0,fl:0,ph:Math.random()*6,homeX:x,homeZ:z,awake:0});
    S.add(e);enemies.push(e);
  });
  // 4 Lurkers do Teto no Subsolo Vivo
  [[CAVE_HUB.x+14,CAVE_HUB.z+12],[CAVE_HUB.x-14,CAVE_HUB.z+12],[CAVE_HUB.x+12,CAVE_HUB.z-14],[CAVE_HUB.x-12,CAVE_HUB.z-14]].forEach(([x,z])=>{
    const e=mkEnemy(false,'lurker');e.position.set(x,11,z);
    Object.assign(e.userData,{ty:'lurker',hp:14,maxHp:14,cd:0,scd:0,fl:0,ph:Math.random()*6,inCave:1,perched:1});
    S.add(e);enemies.push(e);
  });
}
spawnBiomeCreatures();

function dmgLeviatan(dv,hx,hy,hz,isCore){
  if(!leviatan||leviDead)return;
  const finalD=dv*(isCore?1.6:1);
  leviatan.hp-=finalD;ult=Math.min(100,ult+1.4*ultMul*(vegaSpec==='psy'?1.4:1));
  burst(hx,hy,hz,isCore?0x00ffff:0xffaa33,8,5);
  dmgPop(hx,hy+.6,hz,(isCore?'CRÍTICO! ':'')+Math.round(finalD),isCore?'#00ffff':'#ffd34a');
  snd(isCore?1150:780,.04,'triangle',.045,520);
  if(leviatan.hp<=0){
    leviDead=true;leviArmor=true;arm=Math.min(arm,.3);
    if(levAuraMesh)levAuraMesh.visible=true;
    steel+=10;crys+=4;meteorOre++;bonusCr+=90;
    for(const seg of leviatan.segs){
      burst(seg.m.position.x,seg.m.position.y,seg.m.position.z,0x4fd1ff,8,9);
      spawnDebris(seg.m.position.x,Math.max(H(seg.m.position.x,seg.m.position.z)+1,seg.m.position.y),seg.m.position.z,seg.isCore?0x00ffff:0xffaa22,4);
      S.remove(seg.m);
    }
    leviatan=null;if(!boss)$('bossbar').style.display='none';
    sndBoomHeavy(true);shake=.75;
    showLog('<b>LEVIATÃ DE KERBEROS DERROTADO!</b> Você desbloqueou a <b>ARMADURA LEVIATÃ</b> (-70% de dano + aura cristalina) +10 aço, +4 cristais, +1 meteorito e +90 cr!');
    checkContracts();
  }
}
function hitLeviatanArea(x,z,rad,dv){
  if(!leviatan||leviDead||leviatan.state!=='leap')return;
  for(const seg of leviatan.segs){
    const p=seg.m.position;
    if(p.y>H(p.x,p.z)-1.2&&Math.hypot(p.x-x,p.z-z)<rad+2){
      dmgLeviatan(dv,p.x,p.y,p.z,seg.isCore);return;
    }
  }
}
function updLeviatan(dt){
  if(!leviatan||leviDead||hordeMode)return;
  const L=leviatan,dP=Math.hypot(pos.x-L.hx,pos.z-L.hz),dHome=Math.hypot(pos.x-LEV_HOME.x,pos.z-LEV_HOME.z);
  if(!L.aggro&&(dHome<34||dP<30)){
    L.aggro=1;const nhp=Math.round(160*threatMult());L.hp=L.maxHp=nhp;
    L.state='leap';L.t=0;L.sx=L.hx;L.sz=L.hz;L.tx=pos.x+(Math.random()-.5)*8;L.tz=pos.z+(Math.random()-.5)*8;
    triggerBossIntro('lev',L.segs[0].m,'LEVIATÃ DE KERBEROS','COLOSSO SUBTERRÂNEO DE 12 SEGMENTOS');
  }
  if(!L.aggro)return;
  if(timeFreezeT>0)return;
  L.cd=Math.max(0,L.cd-dt);
  if(L.state==='burrow'){
    L.t-=dt;
    const dx=pos.x-L.hx,dz=pos.z-L.hz,dl=Math.hypot(dx,dz)||1;
    L.hx+=dx/dl*13*dt;L.hz+=dz/dl*13*dt;L.hy=H(L.hx,L.hz)-3.8;
    if(dl<24)shake=Math.max(shake,.16);
    if(Math.random()<.45){burst(L.hx,H(L.hx,L.hz)+.3,L.hz,0xb8a890,2,4);if(Math.random()<.2)addScorch(L.hx,L.hz,1.8)}
    if(L.t<=.85&&!L.warned){L.warned=1;spawnTelegraph(L.hx,L.hz,5.2,.85,0xffd34a)}
    if(L.t<=0){L.warned=0;
      L.state='leap';L.t=0;L.sx=L.hx;L.sz=L.hz;
      const ang=Math.atan2(pos.x-L.hx,pos.z-L.hz);
      L.tx=L.hx+Math.sin(ang)*26;L.tz=L.hz+Math.cos(ang)*26;
      sndBoomHeavy(true);addScorch(L.sx,L.sz,4.2);spawnDebris(L.sx,H(L.sx,L.sz)+.8,L.sz,0x8a7a6a,8);shake=Math.max(shake,.45);spawnTelegraph(L.tx,L.tz,7.0,3.2,0xff3b30);
    }
  }else if(L.state==='leap'){
    L.t+=dt;const dur=3.2,p=Math.min(1,L.t/dur);
    L.hx=L.sx+(L.tx-L.sx)*p;L.hz=L.sz+(L.tz-L.sz)*p;
    L.hy=H(L.hx,L.hz)+Math.sin(p*Math.PI)*15-2.6;
    if(p>=1){
      L.state='burrow';L.t=2.8;
      sndBoomHeavy(false);addScorch(L.tx,L.tz,4.5);spawnDebris(L.tx,H(L.tx,L.tz)+.8,L.tz,0x8a7a6a,8);shake=Math.max(shake,.4);
      if(Math.hypot(pos.x-L.tx,pos.z-L.tz)<7)hurt(16);
    }
  }
  // Atualiza histórico da cabeça e posiciona os 12 segmentos articulados
  const _lv=L.hist.length>72?L.hist.pop():new THREE.Vector3();_lv.set(L.hx,L.hy,L.hz);L.hist.unshift(_lv);
  if(L.hist.length>75)L.hist.pop();
  for(let i=0;i<L.segs.length;i++){
    const idx=Math.min(L.hist.length-1,i*4),curP=L.hist[idx],nxtP=L.hist[Math.max(0,idx-2)];
    const sm=L.segs[i].m;sm.position.copy(curP);
    if(curP.distanceTo(nxtP)>.05)sm.lookAt(nxtP);
    if(L.state==='leap'&&curP.y>H(curP.x,curP.z)-.8&&L.cd<=0&&Math.hypot(pos.x-curP.x,pos.z-curP.z)<2.6&&Math.abs(pos.y+1-curP.y)<3.2){
      L.cd=.9;hurt(14);
    }
  }
  if(L.jaws){const op=(L.state==='leap'?.52:.14)+Math.sin(tm*5)*.1;for(const j of L.jaws){j.g.rotation.y=j.jx*op;j.g.rotation.x=-j.jy*op}}
  if(L.coreRings)L.coreRings.forEach((r,ri)=>{r.rotation.z+=dt*(ri%2?2.8:-2.8)});
}



// Loja, Contratos Permanentes e Save
let SV;try{SV=JSON.parse(localStorage.getItem('kerbS'))}catch(e){}
SV=SV||{cr:0,ne:15,up:{},sk:['#f2f2f2'],eq:'#f2f2f2',ct:{},pass:{xp:0,elite:false,f:{},e:{}},packs:{},q:touch?'med':'high'};petOn=SV.petOn!==false;SV.up=SV.up||{};SV.sk=SV.sk||['#f2f2f2'];SV.ct=SV.ct||{};if(SV.ne===undefined)SV.ne=15;SV.pass=SV.pass||{xp:0,elite:false,f:{},e:{}};SV.pass.f=SV.pass.f||{};SV.pass.e=SV.pass.e||{};SV.packs=SV.packs||{};SV.wsk=Array.isArray(SV.wsk)?SV.wsk:[];SV.weq=SV.weq||{};SV.q=SV.q||(touch?'med':'high');
SV.daily=SV.daily||{ymd:'',streak:0,lastClaimYmd:'',rerolls:1,rerollYmd:'',boxClaimed:false,ids:[],prog:{}};
let firstMatch2x=false;
if(!SV.uid){const _c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let _id='KBR-';for(let i=0;i<6;i++)_id+=_c[Math.floor(Math.random()*_c.length)];SV.uid=_id;}
if(SV.beta===undefined)SV.beta=true;
SV.rkStats=SV.rkStats||{cr:SV.cr||0,kills:0,horde:0,acts:1,wins:0};
SV.rankBoard=Array.isArray(SV.rankBoard)?SV.rankBoard:[];if(SV.mVol!==undefined)mVol=SV.mVol;if(SV.vol!==undefined)vol=SV.vol;if(SV.radMode)radMode=SV.radMode;if(SV.radTrack!==undefined)radTrack=SV.radTrack;
const SH=[['o2','Tanque reforçado','+20 O₂ máximo',60,3],['am','Mochila de munição','+20 munição inicial',40,3],['gr','Granadeiro','+1 granada inicial',50,3],['sc','Kit de sucata','+10 sucata inicial',30,3],['sp','Botas de impulso','+5% velocidade',80,3],['ar','Traje acolchoado','-5% de dano',90,3],['ul','Carregador Supremo','+25% carga da Suprema (ULT)',70,3],['jt','Turbinas do Jetpack','+20% autonomia e recarga do voo',65,3],['mn','Broca de Alta Potência','+25% mineração e recurso bônus',55,3]];
const SK=[
  ['#f2f2f2','Branco Clássico',0,'cr','Traje padrão da Estação Helios-9.'],
  ['apollo','Pioneiro Apollo (NASA)',60,'ne','Modelagem 3D exclusiva estilo NASA (capacete LEVA, viseira dourada e mochila PLSS). Disponível até 18/12!'],
  ['nova','Comandante Estelar',0,'pass','Traje lendário exclusivo do Nível 20 do Passe Elite Helios.'],
  ['#4fd1ff','Azul Gelo',100,'cr','Pintura térmica de exploração polar.'],
  ['#ff5a8a','Rosa Neon',120,'cr','Revestimento de alta visibilidade.'],
  ['#222831','Preto Furtivo',150,'cr','Acabamento tático de carbono escuro.'],
  ['#ffd34a','Dourado Solar',20,'ne','Blindagem folheada a ouro espacial.'],
  ['#ff5522','Obsidiana Magma',25,'ne','Pintura vulcânica resistente ao calor.'],
  ['#c8d8e8','Cromado Orbital',30,'ne','Liga espelhada de alta reflexão.'],
  ['#b44cff','Pulso Violeta',35,'ne','Revestimento infundido pela Cratera.'],
  ['magma','Guardião de Magma (3D)',30,'ne','Modelagem 3D exclusiva da Coleção Forja Vulcânica (núcleo de lava e chifres incandescentes).'],
  ['cryo','Explorador Polar MK-II (3D)',30,'ne','Modelagem 3D exclusiva da Coleção Protocolo Criogênico (cilindros de gelo e cristais).'],
  ['pulse','Espectro da Cratera (3D)',40,'ne','Modelagem 3D exclusiva da Coleção Abismo do Pulso (halo orbital violeta nas costas).']
];
const APOLLO_DEADLINE=new Date('2026-12-18T23:59:59');
const isApolloAvailable=()=>new Date()<=APOLLO_DEADLINE||SV.sk.includes('apollo');
const WSK=[
  {id:'w0_apollo',wpn:0,lv:3,name:'Blaster Apollo-11',line:'Pioneiro Apollo',col:'#ffd34a',desc:'Visual NASA branco e laranja. Dispara feixes branco-dourados com faíscas de ignição.'},
  {id:'w2_apollo',wpn:2,lv:6,name:'Rifle Orbital Saturno',line:'Pioneiro Apollo',col:'#ff9a2e',desc:'Cano longo branco com luneta dourada. Dispara raio de telemetria dourado com anéis orbitais.'},
  {id:'w5_apollo',wpn:5,lv:9,name:'Sabre Solar Apollo',line:'Pioneiro Apollo',col:'#ffc233',desc:'Lâmina solar dourada reflexiva. Solta onda solar crescente no 3º golpe consecutivo!'},
  {id:'w1_nova',wpn:1,lv:12,name:'Escopeta Supernova',line:'Comandante Estelar',col:'#4fd1ff',desc:'Cano duplo azul-marinho e ouro. Rajada estelar ciano e dourada em cone.'},
  {id:'w4_nova',wpn:4,lv:15,name:'Canhão Tesla Galáctico',line:'Comandante Estelar',col:'#c66bff',desc:'Bobinas douradas e núcleo violeta. Raios ciano e violeta com brilho de constelação.'},
  {id:'w5_nova',wpn:5,lv:18,name:'Sabre Estelar',line:'Comandante Estelar',col:'#c66bff',desc:'Lâmina ciano-violeta com anel orbital flutuante na guarda. Onda cósmica no 3º golpe!'}
];
const getWpnSkin=w=>((SV&&SV.weq&&SV.weq[w])||'');
function equipWpnSkin(id){
  const sk=WSK.find(x=>x.id===id);if(!sk||!SV.wsk.includes(id))return;
  SV.weq[sk.wpn]=(SV.weq[sk.wpn]===id)?'':id;
  saveShop();snd(780,.14,'sine',.09,1320);renderShop();
}
let saberCombo=0;
const PASS_MAX_LV=20,PASS_XP_PER_LV=100,PASS_ELITE_COST=80;
const PASS_TIERS=Array.from({length:PASS_MAX_LV},(_,idx)=>{
  const lv=idx+1;
  const wskItem=WSK.find(x=>x.lv===lv);
  const free=wskItem?{t:'wskin',v:wskItem.id,lbl:'Arma: '+wskItem.name,col:wskItem.col}
    :lv===20?{t:'title',v:'PIONEIRO S1',lbl:'Título: PIONEIRO S1'}
    :lv%5===0?{t:'ne',v:10+lv/2,lbl:`+${10+lv/2} NE`}
    :{t:'cr',v:60+lv*15,lbl:`+${60+lv*15} LM`};
  const elite=lv===20?{t:'skin',v:'nova',lbl:'Skin: Cmdt. Estelar'}
    :lv===12?{t:'vskin',v:'obsidian_neon',lbl:'Veículos: Obsidiana Neon'}
    :lv===10?{t:'ne',v:35,lbl:'+35 NE'}
    :lv%4===0?{t:'ne',v:15,lbl:'+15 NE'}
    :lv%2===0?{t:'cr',v:140+lv*20,lbl:`+${140+lv*20} LM`}
    :{t:'pack',v:lv%3===0?'ammo':'scrap',lbl:lv%3===0?'Kit Munição (+40)':'Kit Sucata (+20)'};
  return {lv,free,elite};
});
function getPassLv(){return Math.min(PASS_MAX_LV,1+Math.floor((SV.pass.xp||0)/PASS_XP_PER_LV))}
function addPassXP(amt,neBonus){
  if(!amt&&!neBonus)return;
  const prevLv=getPassLv();
  const mult2x=(firstMatch2x&&amt)?2:1;
  SV.pass.xp=(SV.pass.xp||0)+(amt||0)*mult2x;
  if(neBonus)SV.ne=(SV.ne||0)+neBonus;
  saveShop();
  const newLv=getPassLv();
  if(newLv>prevLv&&playing){
    snd(820,.3,'sine',.12,1480);
    showLog(`<b style="color:#4fd1ff">PASSE HELIOS NÍVEL ${newLv}!</b> Nova recompensa pronta para resgate!`);
  }
}
const CONTRACTS=[
  ['crew','Resgate Total','Resgate a Dra. Anselmo e o Téc. Okafor para a base',150,()=>crewSavedCount()>=2],
  ['ship','Engenheira Chefe','Complete os 3 sistemas da nave (Reator, Gêiser e Antenas)',150,()=>shipDoneCount()>=3],
  ['nests','Extermínio','Destrua os 3 Ninhos da Cratera',120,()=>nestsDead>=3],
  ['psy','Mente Desperta','Use o Pulso Psíquico 5 vezes',100,()=>psyUses>=5],
  ['h10','Sobrevivente da Horda','Alcance a Onda 10 no Modo Horda',200,()=>hordeMode&&hordeWave>=10],
  ['col','Caçadora de Gelo','Derrote o mini-chefe Colosso Gélido na Zona Congelada',160,()=>colossoDead],
  ['bio','Botânica Lunar','Use 3 Tônicos de Biomassa em expedições',120,()=>tonUses>=3],
  ['sen','Curto-Circuito','Derrote a Sentinela Helios Corrompida nas Ruínas Helios-9',160,()=>senDead],
  ['esp','Gravidade Zero','Derrote o Espectro Gravitacional na Gravidade Instável',160,()=>espDead],
  ['tit','Caçadora de Magma','Derrote o Titã de Magma na Fissura Vulcânica',180,()=>titanDead],
  ['lev','Caçadora de Leviatãs','Derrote o Leviatã de Kerberos de 12 segmentos',220,()=>leviDead],
  ['exp','Exploradora de Elite','Complete uma Expedição com modificador (Eclipse/Gravidade/Invasão)',250,()=>false]
];

const DAILY_POOL=[
  {id:'dm_k15',n:'Caça às Sombras',d:'Abata 15 inimigos ou Sombras',goal:15,cr:120,ne:5,xp:110,stat:'kills'},
  {id:'dm_k35',n:'Extermínio em Massa',d:'Abata 35 inimigos ou Sombras',goal:35,cr:220,ne:10,xp:180,stat:'kills'},
  {id:'dm_min12',n:'Mineradora da Helios',d:'Minere 12 veios de recursos',goal:12,cr:130,ne:5,xp:110,stat:'mined'},
  {id:'dm_min25',n:'Escavadora Profunda',d:'Minere 25 veios de recursos',goal:25,cr:230,ne:10,xp:180,stat:'mined'},
  {id:'dm_psy3',n:'Eco da Cratera',d:'Ative o Pulso Psíquico [Z] 3 vezes',goal:3,cr:140,ne:6,xp:120,stat:'psy'},
  {id:'dm_ton2',n:'Laboratório Ativo',d:'Use 2 Tônicos ou pratos com bônus',goal:2,cr:120,ne:5,xp:100,stat:'tons'},
  {id:'dm_wave5',n:'Resistência na Horda',d:'Alcance a Onda 5 no Modo Horda',goal:5,cr:180,ne:8,xp:150,stat:'horde'},
  {id:'dm_boss1',n:'Caçadora de Chefes',d:'Derrote 1 Chefe ou Guardião',goal:1,cr:200,ne:10,xp:160,stat:'boss'}
];
const LOGIN_REWARDS=[
  {day:1,lbl:'+150 LM',cr:150,ne:0,xp:0,title:''},
  {day:2,lbl:'+180 LM',cr:180,ne:0,xp:60,title:''},
  {day:3,lbl:'+10 NE',cr:100,ne:10,xp:80,title:''},
  {day:4,lbl:'+250 LM',cr:250,ne:0,xp:100,title:''},
  {day:5,lbl:'+200 XP',cr:150,ne:8,xp:200,title:''},
  {day:6,lbl:'+20 NE',cr:200,ne:20,xp:120,title:''},
  {day:7,lbl:'35 NE + TÍTULO',cr:350,ne:35,xp:250,title:'PIONEIRO DIÁRIO'}
];
function getYmdNow(){
  const d=new Date();
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function pick3DailyIds(seedStr,excludeArr){
  let h=2166136261;
  for(let i=0;i<seedStr.length;i++){h^=seedStr.charCodeAt(i);h=Math.imul(h,16777619)}
  const pool=DAILY_POOL.filter(x=>!(excludeArr||[]).includes(x.id));
  const srcList=pool.length>=3?pool:DAILY_POOL.slice();
  const out=[];
  while(out.length<3&&srcList.length){
    h=(Math.imul(h,1664525)+1013904223)>>>0;
    const idx=h%srcList.length;
    out.push(srcList.splice(idx,1)[0].id);
  }
  return out;
}
function ensureDailyState(){
  const ymd=getYmdNow();
  const dm=SV.daily;
  if(dm.ymd!==ymd){
    if(dm.ymd&&dm.lastClaimYmd!==dm.ymd){
      const prev=new Date(ymd+'T12:00:00');prev.setDate(prev.getDate()-1);
      const yest=prev.getFullYear()+'-'+String(prev.getMonth()+1).padStart(2,'0')+'-'+String(prev.getDate()).padStart(2,'0');
      if(dm.lastClaimYmd!==yest)dm.streak=0;
    }
    dm.ymd=ymd;
    dm.ids=pick3DailyIds(ymd+'_'+((dm.streak||0)+1),[]);
    dm.prog={};
    dm.boxClaimed=false;
    firstMatch2x=true;
    if(dm.rerollYmd!==ymd){dm.rerolls=1;dm.rerollYmd=ymd}
    saveShop();
  }
  if(!Array.isArray(dm.ids)||dm.ids.length!==3){dm.ids=pick3DailyIds(ymd,[]);dm.prog=dm.prog||{}}
}
function getDailyStatVal(stat){
  if(stat==='kills')return kills||0;
  if(stat==='mined')return mined||0;
  if(stat==='psy')return psyUses||0;
  if(stat==='tons')return tonUses||0;
  if(stat==='horde')return hordeWave||0;
  if(stat==='boss')return (bossDone?1:0)+(colossoDead?1:0)+(senDead?1:0)+(espDead?1:0)+(titanDead?1:0)+(leviDead?1:0)+(vanceDead?1:0)+(korrDead||korr2Dead?1:0)+(krakenDead?1:0)+(finalBossDead?1:0);
  return 0;
}
function syncDailyProgress(){
  ensureDailyState();
  const dm=SV.daily;let changed=false;
  for(const id of dm.ids){
    const def=DAILY_POOL.find(x=>x.id===id);if(!def)continue;
    const cur=Math.min(def.goal,getDailyStatVal(def.stat));
    if((dm.prog[id]||0)<cur){dm.prog[id]=cur;changed=true}
  }
  if(changed)saveShop();
}
function getUnclaimedPassCount(){
  const lv=getPassLv(),elite=!!SV.pass.elite;let n=0;
  for(const t of PASS_TIERS){
    if(t.lv<=lv){
      if(!SV.pass.f[t.lv])n++;
      if(elite&&!SV.pass.e[t.lv])n++;
    }
  }
  return n;
}
function getUnclaimedDailyCount(){
  ensureDailyState();
  const dm=SV.daily,ymd=getYmdNow();let n=0;
  if(dm.lastClaimYmd!==ymd&&(dm.streak||0)<7)n++;
  let doneCnt=0;
  for(const id of dm.ids){
    const def=DAILY_POOL.find(x=>x.id===id);if(!def)continue;
    const done=(dm.prog[id]||0)>=def.goal;
    if(done)doneCnt++;
    if(done&&!dm.prog[id+'_cl'])n++;
  }
  if(doneCnt>=3&&!dm.boxClaimed)n++;
  return n;
}
function updMenuBadges(){
  const pb=$('passb_bdg');
  if(pb){
    const pc=getUnclaimedPassCount();
    pb.style.display=pc>0?'inline-flex':'none';
    pb.textContent=pc>0?pc:'';
  }
  const db=$('dailyb_bdg');
  if(db){
    const dc=getUnclaimedDailyCount();
    db.style.display=dc>0?'inline-flex':'none';
    db.textContent=dc>0?dc:'';
  }
}
function saveShop(){try{localStorage.setItem('kerbS',JSON.stringify(SV))}catch(e){}}
function checkContracts(wonExp){
  syncDailyProgress();updMenuBadges();
  let changed=false;
  for(const c of CONTRACTS){
    if(SV.ct[c[0]])continue;
    if((c[0]==='exp'&&wonExp&&expIdx>0)||c[4]()){
      SV.ct[c[0]]=1;SV.cr+=c[3];SV.ne=(SV.ne||0)+10;addPassXP(120,0);changed=true;
      showLog(`<b>CONTRATO CONCLUÍDO:</b> ${c[1]} · <span style="color:#ffd34a">+${c[3]} LM</span> · <span style="color:#4fd1ff">+10 NE</span> · +120 XP Passe!`);
      snd(880,.35,'sine',.14,1500);
    }
  }
  if(changed){saveShop();updMenuCurrencyBtns()}
}
function earn(w){
  const mult=hordeMode?1:EXPS[expIdx].mult;
  const s=Math.floor((kills*5+shipDoneCount()*60+crewSavedCount()*45+logsFound*20+stage*150+nestsDead*30+hordeWave*40+gT/10+(w?300:0)+bonusCr)*mult);
  const neGain=Math.max(2,Math.floor((shipDoneCount()*4+nestsDead*2+stage*8+(w?25:0)+kills*.25)*mult));
  const xpGain=Math.floor(40+kills*6+shipDoneCount()*45+(w?180:0));
  SV.cr+=s;addPassXP(xpGain,neGain);saveShop();return s;
}


// === MOTOR MULTIPLAYER ONLINE (CO-OP & PVP ELIMINAÇÃO 1 VIDA — ATÉ 4 JOGADORES) (v27) ===

function mpGenCode(){
  const ch='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s='';for(let i=0;i<4;i++)s+=ch[Math.floor(Math.random()*ch.length)];
  return s;
}
function mpGetName(){
  return (mp.name||SV.pname||'Vega').trim().slice(0,14)||'Vega';
}
function mpSetName(v){
  mp.name=(v||'').slice(0,14);
  SV.pname=mp.name;saveShop();
}
function mpAddChat(txt,cls){
  const el=document.createElement('div');
  el.className='mpmsg'+(cls?' '+cls:'');
  el.innerHTML=txt;
  $('mpchat').appendChild(el);
  $('mpchat').style.display='flex';
  while($('mpchat').children.length>5)$('mpchat').firstChild.remove();
  setTimeout(()=>{el.remove();if(!$('mpchat').children.length)$('mpchat').style.display='none'},7500);
}
function mpSpawnPing3D(x,z,who,colHex){
  const col=colHex||0xffd34a,g=new THREE.Group();
  const ray=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,55,8),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.4,fog:false}));ray.position.y=27.5;
  const rgP=new THREE.Mesh(new THREE.RingGeometry(1.1,1.6,24),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false}));rgP.rotation.x=-Math.PI/2;rgP.position.y=.12;
  const lb=lbl('PING: '+who.toUpperCase(),col);lb.position.y=3.2;
  g.add(ray,rgP,lb);g.position.set(x,H(x,z),z);S.add(g);
  mpPings.push({g,x,z,t:11});
  snd(920,.14,'sine',.09,1380);
}
function mpSendPing(){
  if(!mp.on||mp.elim||mp.downed)return;
  const x=pos.x,z=pos.z;
  mpSpawnPing3D(x,z,mpGetName(),mp.mode==='pvp'?0xff6b4a:0xffd34a);
  mpSend({t:'ping',x,z,who:mpGetName()});
  mpAddChat(`<b>${mpGetName()}</b> marcou uma posição no mapa!`,'ok');
}
function mpQuickChat(msg){
  if(!mp.on)return;
  mpSend({t:'chat',who:mpGetName(),msg});
  mpAddChat(`<b>${mpGetName()}:</b> ${msg}`);
}
function mpCreateRemoteMesh(p){
  if(p.m)S.remove(p.m);
  const colHex=parseInt((p.col||'#4fd1ff').slice(1),16)||0x4fd1ff;
  const m=makeAstronaut(colHex,mp.mode==='pvp'?0xff3b30:0x55ff99);
  const lbCol=mp.mode==='pvp'?0xff6b4a:0x55ff99;
  const tag=lbl(p.name||'Astronauta',lbCol);tag.position.y=2.55;m.g.add(tag);
  const sos=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,38,8),new THREE.MeshBasicMaterial({color:0xff4a40,transparent:true,opacity:.35,fog:false}));
  sos.position.y=19;sos.visible=false;m.g.add(sos);
  const gun=new THREE.Mesh(new THREE.BoxGeometry(.12,.14,.55),new THREE.MeshStandardMaterial({color:0x1f2b3a,emissive:lbCol,emissiveIntensity:.7}));
  gun.position.set(0,-.52,.28);m.armR.add(gun);
  const rVisor=new THREE.Mesh(new THREE.TorusGeometry(.24,.028,6,18),new THREE.MeshBasicMaterial({color:0x00ffff}));rVisor.position.set(0,1.72,.26);rVisor.scale.set(1.1,.72,1);rVisor.visible=false;m.g.add(rVisor);
  const rCape=new THREE.Mesh(new THREE.BoxGeometry(.72,1.08,.05),new THREE.MeshStandardMaterial({color:0x4fd1ff,emissive:0x104066,emissiveIntensity:.45}));rCape.position.set(0,.88,-.42);rCape.rotation.x=.16;rCape.visible=false;m.g.add(rCape);
  const rBelly=new THREE.Mesh(new THREE.SphereGeometry(.34,12,10),m.matW);rBelly.position.set(0,.92,.14);rBelly.visible=false;m.g.add(rBelly);
  // Veículos remotos visíveis para o amigo (Rover, Mech e Hoverbike)
  const remRover=new THREE.Group();remRover.visible=false;
  const rrB=new THREE.Mesh(new THREE.BoxGeometry(2.2,.6,3.2),new THREE.MeshStandardMaterial({color:0xd97324,metalness:.55,roughness:.35}));rrB.position.y=.9;remRover.add(rrB);
  const rrC=new THREE.Mesh(new THREE.BoxGeometry(1.6,.55,1.3),new THREE.MeshStandardMaterial({color:0x3db8e8,emissive:0x186a94,emissiveIntensity:.6}));rrC.position.set(0,1.4,-.1);remRover.add(rrC);
  S.add(remRover);
  const remMech=new THREE.Group();remMech.visible=false;
  const rmB=new THREE.Mesh(new THREE.BoxGeometry(1.8,2.2,1.4),new THREE.MeshStandardMaterial({color:0xd97324,metalness:.65,roughness:.3}));rmB.position.y=2.2;remMech.add(rmB);
  S.add(remMech);
  const remHover=new THREE.Group();remHover.visible=false;
  const rhB=new THREE.Mesh(new THREE.BoxGeometry(.8,.35,2.5),new THREE.MeshStandardMaterial({color:0x1b283b,emissive:0x00ffff,emissiveIntensity:.4}));rhB.position.y=.85;remHover.add(rhB);
  S.add(remHover);
  m.g.position.set(p.x||12,H(p.x||12,p.z||-6),p.z||-6);
  S.add(m.g);
  p.m=m.g;p.legL=m.legL;p.legR=m.legR;p.armL=m.armL;p.armR=m.armR;p.sos=sos;p.tag=tag;
  p.rVisor=rVisor;p.rCape=rCape;p.rBelly=rBelly;p.remRover=remRover;p.remMech=remMech;p.remHover=remHover;
}
function mpRemovePeer(id){
  const p=mp.peers[id];
  if(p){
    if(p.m)S.remove(p.m);
    mpAddChat(`<b>${p.name}</b> saiu da sala.`,'pvp');
    delete mp.peers[id];
  }
  if(mp.conns[id]){try{mp.conns[id].close()}catch(e){}delete mp.conns[id]}
  if(mp.isHost){mpBroadcastRoster();if(mp.started&&mp.mode==='pvp')mpCheckPvpWinner()}
  if(sysOpen&&$('mplobby'))renderOnlineLobby();
}
function mpSend(data,exceptId){
  if(!mp.on)return;
  data.from=mp.myId;
  if(mp.isHost){
    for(const[id,c]of Object.entries(mp.conns))if(id!==exceptId&&c&&c.open)try{c.send(data)}catch(e){}
  }else{
    const hc=mp.conns.host;
    if(hc&&hc.open)try{hc.send(data)}catch(e){}
  }
}
function mpRosterPayload(){
  const arr=[{id:mp.myId,name:mpGetName(),col:SV.eq||'#f2f2f2',elim:mp.elim,downed:mp.downed,kills:mp.pvpKills,host:true}];
  for(const p of Object.values(mp.peers))arr.push({id:p.id,name:p.name,col:p.col,elim:!!p.elim,downed:!!p.downed,kills:p.kills||0,host:false});
  return arr;
}
function mpBroadcastRoster(){
  if(!mp.isHost)return;
  mpSend({t:'roster',mode:mp.mode,list:mpRosterPayload()});
}
function mpSyncCoopProg(msg){
  if(!mp.on||mp.mode!=='coop'||_netSync)return;
  mpSend({t:'coopProg',baseLv,rs,stash,keys3,msg:msg?`<b>${mpGetName()}</b> ${msg}`:''});
}
function openScoreboard(){
  if(!mp.on)return;
  openSysUI(renderScoreboard);
}
function renderScoreboard(){
  const rows=[{name:mpGetName()+' (Você)',col:SV.eq||'#4fd1ff',elim:mp.elim,downed:mp.downed,kills:mp.mode==='pvp'?mp.pvpKills:kills,dmg:Math.round(mp.dmgDealt),dist:0}];
  for(const p of Object.values(mp.peers)){
    rows.push({name:p.name,col:p.col||'#55ff99',elim:!!p.elim,downed:!!p.downed,kills:p.kills||0,dmg:Math.round(p.dmg||0),dist:Math.round(Math.hypot(p.x-pos.x,p.z-pos.z))});
  }
  const zoneInfo=mp.mode==='pvp'?`ZONA SEGURA: ${Math.round(mp.pvpZoneR)}m · POSTOS: ${mpOutposts.filter(o=>!o.dead).length}/4`:`BASE NV ${baseLv}/3 · BAÚ: ${stash.s} SUC / ${stash.c} CRI`;
  $('sysui').innerHTML=sysHead('PLACAR AO VIVO — SALA '+mp.code,zoneInfo,'crew','#55ff99','')+
  `<div class="sbody"><div class="sgrid" style="max-width:720px">`+
  rows.map(r=>`<div class="scard ${r.elim?'':'ok'}">
    <div class="sh"><div style="display:flex;align-items:center;gap:8px"><span class="mpdot" style="background:${r.col}"></span><b>${r.name}</b></div>
    <span class="btag ${r.elim?'lk':r.downed?'lk':'ok'}">${r.elim?'ELIMINADO':r.downed?'CAÍDO':'VIVO'}</span></div>
    <small style="margin-top:6px;color:#d6ecff">Abates: <b>${r.kills}</b> · Dano: <b>${r.dmg}</b> · Distância: <b>${r.dist}m</b></small>
  </div>`).join('')+`</div></div>`;
}
function mpHighFive(){
  if(!mp.on||mp.elim||mp.downed)return;
  let nearP=null;
  for(const p of Object.values(mp.peers))if(!p.elim&&Math.hypot(p.x-pos.x,p.z-pos.z)<6.5){nearP=p;break}
  if(!nearP){showLog('Chegue perto do seu parceiro para dar um <b>High-Five!</b>');return}
  hp=Math.min(100,hp+15);en=Math.min(100,en+25);
  burst((pos.x+nearP.x)/2,pos.y+1.6,(pos.z+nearP.z)/2,0xffd34a,24,8);
  snd(780,.2,'sine',.12,1420);
  mpSend({t:'h5',by:mpGetName()});
  mpAddChat(`<b>${mpGetName()}</b> deu um High-Five em <b>${nearP.name}</b>! (+15 Vida, +25 Energia)`,'ok');
}
function openCoopDrop(){
  if(!mp.on||mp.mode!=='coop'||mp.elim||mp.downed)return;
  openSysUI(renderCoopDrop);
}
function renderCoopDrop(){
  const opts=[
    ['ammo','Jogar +15 Munição','Você tem: '+ammo,ammo>=15,'#ffd34a'],
    ['o2','Jogar Cilindro de O₂ (+30)','Você tem: '+Math.round(o2)+' O₂',o2>=35,'#4fd1ff'],
    ['med','Jogar Kit Médico (+30 Vida)','Custa 3 Sucata (Você: '+totScrap()+')',totScrap()>=3,'#ff5a78'],
    ['scrap','Jogar +5 Sucata','Você tem: '+scrap,scrap>=5,'#b0b4b8']
  ];
  $('sysui').innerHTML=sysHead('TROCA RÁPIDA DE ITENS (CO-OP)','JOGUE SUPRIMENTOS NO CHÃO PARA SEUS ALIADOS','part','#4fd1ff','')+
  `<div class="sbody"><div class="sgrid" style="max-width:640px">`+
  opts.map(([k,nm,sb,ok,col])=>`<div class="scard ${ok?'ok':''}">
    <div><b style="color:${col}">${nm}</b><small>${sb}</small></div>
    <button style="width:100%;padding:9px;background:${col};color:#001018" ${ok?'':'disabled'} onclick="mpDropItem('${k}')">JOGAR NO CHÃO</button>
  </div>`).join('')+`</div></div>`;
}
function mpDropItem(kind){
  if(kind==='ammo'&&ammo>=15)ammo-=15;
  else if(kind==='o2'&&o2>=35)o2-=30;
  else if(kind==='med'&&totScrap()>=3)spendScrap(3);
  else if(kind==='scrap'&&scrap>=5)scrap-=5;
  else return;
  const x=pos.x+fx*2.2,z=pos.z+fz*2.2,id='dr_'+Date.now()+'_'+Math.floor(Math.random()*999);
  mpSpawnDrop3D(id,kind,x,z,mpGetName());
  mpSend({t:'drop',id,kind,x,z,who:mpGetName()});
  mpAddChat(`Você jogou <b>${kind.toUpperCase()}</b> no chão!`,'ok');
  closeCraft();
}
function mpSpawnDrop3D(id,kind,x,z,who){
  const col=kind==='ammo'?0xffd34a:kind==='o2'?0x4fd1ff:kind==='med'?0xff5a78:0xb0b4b8;
  const g=new THREE.Group();
  const box=new THREE.Mesh(new THREE.BoxGeometry(.65,.45,.65),new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.55,metalness:.5}));
  box.position.y=.45;
  const lb=lbl((kind==='ammo'?'MUNIÇÃO +15':kind==='o2'?'O₂ +30':kind==='med'?'KIT MÉDICO':'SUCATA +5')+' ('+who+')',col);
  lb.position.y=1.45;g.add(box,lb);g.position.set(x,H(x,z),z);S.add(g);
  mpDrops.push({id,kind,x,z,g,t:60});
  snd(640,.12,'sine',.08,920);
}
function mpSendEmote(kind,txt){
  if(!mp.on||mp.elim)return;
  mp.emoteT=3.2;
  dmgPop(pos.x,pos.y+2.2,pos.z,txt,kind==='cheer'?'#55ff99':'#ffd34a');
  snd(kind==='cheer'?880:660,.16,'sine',.09,kind==='cheer'?1320:880);
  mpSend({t:'emote',kind,txt,who:mpGetName()});
  mpAddChat(`<b>${mpGetName()}:</b> ${txt}`,'ok');
}
function mpSendSignal(kind,txt){
  if(!mp.on||mp.elim)return;
  const col=kind==='boss'?0xc66bff:0xff6b4a;
  mpSpawnPing3D(pos.x,pos.z,txt,col);
  mpSend({t:'ping',x:pos.x,z:pos.z,who:txt,col});
  mpAddChat(`<b>${mpGetName()} [ALERTA]:</b> ${txt}`,kind==='boss'?'pvp':'ok');
}
function mpSpawnPvpBenches(){
  if(mpOutposts.length)return;
  const mPlat=new THREE.MeshStandardMaterial({color:0x364456,metalness:.55,roughness:.42});
  const mCoreBase=new THREE.MeshStandardMaterial({color:0x222e3d,metalness:.7,roughness:.3});
  for(let i=0;i<PVP_SPAWNS.length;i++){
    const sp=PVP_SPAWNS[i],py=H(sp.x,sp.z),g=new THREE.Group();
    g.position.set(sp.x,py,sp.z);
    // Plataforma plana + Mini-Domo iluminado igual para TODOS os 4 jogadores!
    const plat=new THREE.Mesh(new THREE.CylinderGeometry(9.5,10.2,.35,28),mPlat);plat.position.y=.12;plat.receiveShadow=true;g.add(plat);
    const dome=new THREE.Mesh(new THREE.SphereGeometry(10.5,24,12,0,6.283,0,1.57),new THREE.MeshStandardMaterial({color:sp.col,transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false}));g.add(dome);
    const ringO=new THREE.Mesh(new THREE.TorusGeometry(9.2,.09,6,36),new THREE.MeshBasicMaterial({color:sp.col}));ringO.rotation.x=Math.PI/2;ringO.position.y=.32;g.add(ringO);
    // Bancada Portátil do Posto
    const bx=sp.x+3.4,bz=sp.z-2.2;
    const tb=new THREE.Mesh(new THREE.BoxGeometry(2.4,.95,1.2),new THREE.MeshStandardMaterial({color:0x2a384a,metalness:.6,roughness:.35}));tb.position.set(3.4,.65,-2.2);tb.castShadow=true;g.add(tb);
    const hl=new THREE.Mesh(new THREE.OctahedronGeometry(.28,0),new THREE.MeshBasicMaterial({color:sp.col,wireframe:true}));hl.position.set(3.4,1.65,-2.2);g.add(hl);
    const lbB=lbl('BANCADA DO POSTO [E]',sp.col);lbB.position.set(3.4,2.55,-2.2);g.add(lbB);
    // Núcleo Destrutível do Posto (120 HP)
    const cx=sp.x-3.4,cz=sp.z-2.2;
    const cPed=new THREE.Mesh(new THREE.CylinderGeometry(.95,1.15,.5,10),mCoreBase);cPed.position.set(-3.4,.4,-2.2);g.add(cPed);
    const cCry=new THREE.Mesh(new THREE.OctahedronGeometry(.85,0),new THREE.MeshStandardMaterial({color:sp.col,emissive:sp.col,emissiveIntensity:1.1,metalness:.3,roughness:.2}));cCry.position.set(-3.4,1.75,-2.2);g.add(cCry);
    const lbC=lbl('NÚCLEO '+sp.n.split(' ')[1].toUpperCase()+' (120 HP)',sp.col);lbC.position.set(-3.4,3.15,-2.2);g.add(lbC);
    const lt=new THREE.PointLight(sp.col,1.6,22);lt.position.set(0,4.5,0);g.add(lt);
    S.add(g);
    pvpBenches.push({x:bx,z:bz,g,hl});
    mpOutposts.push({slot:i,name:sp.n,x:sp.x,z:sp.z,cx,cz,hp:120,maxHp:120,dead:false,dome,cCry,lbC,col:sp.col});
  }
  // Cilindro 3D da Tempestade de Pulso (Zona Segura que fecha no PvP)
  if(!mp.pvpZoneMesh){
    const zm=new THREE.Mesh(new THREE.CylinderGeometry(1,1,42,48,1,true),new THREE.MeshBasicMaterial({color:0xd844ff,transparent:true,opacity:.22,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
    zm.position.set(0,18,0);zm.scale.set(118,1,118);S.add(zm);mp.pvpZoneMesh=zm;
  }
}
function mpDamageOutpostCore(op,dv){
  if(!op||op.dead||op.slot===mp.mySlot)return;
  const dmgV=Math.max(4,Math.round(dv*3.5));
  op.hp=Math.max(0,op.hp-dmgV);
  mp.dmgDealt+=dmgV;
  burst(op.cx,H(op.cx,op.cz)+1.7,op.cz,op.col,12,7);
  dmgPop(op.cx,H(op.cx,op.cz)+2.2,op.cz,'NÚCLEO -'+dmgV,'#ffd34a');
  mpSend({t:'coreDmg',slot:op.slot,d:dmgV,who:mpGetName()});
  if(op.hp<=0)mpBreakOutpostCore(op,mpGetName());
}
function mpBreakOutpostCore(op,who){
  if(!op||op.dead)return;
  op.dead=true;op.hp=0;op.dome.visible=false;op.cCry.visible=false;op.lbC.visible=false;
  burst(op.cx,H(op.cx,op.cz)+2,op.cz,0xff4a40,36,12);sndBoomHeavy(true);
  mpAddChat(`<b>${who}</b> destruiu o Núcleo do <b>${op.name}</b>! Escudo do posto desativado!`,'pvp');
  if(who===mpGetName())bonusCr+=100;
}
function mpDamageNetEnemy(e,dv){
  if(!e||!e.userData||e.userData.dead)return;
  mp.dmgDealt+=dv;
  if(mp.on&&mp.mode==='coop'&&!mp.isHost&&e.userData.netId){
    mpSend({t:'eDmg',id:e.userData.netId,d:dv,by:mpGetName()});
  }
}
function mpStartMatch(slotIdx,mode,roster){
  mp.mode=mode;mp.started=true;mp.elim=false;mp.downed=false;mp.downT=0;mp.pvpKills=0;
  mp.startCount=Math.max(1,(roster?roster.length:Object.keys(mp.peers).length+1));
  if(roster){
    for(const r of roster){
      if(r.id===mp.myId)continue;
      if(!mp.peers[r.id])mp.peers[r.id]={id:r.id,name:r.name,col:r.col,x:12,y:0,z:-6,ry:0,hp:100,elim:false,downed:false,kills:0};
      else{mp.peers[r.id].name=r.name;mp.peers[r.id].col=r.col;mp.peers[r.id].elim=false;mp.peers[r.id].downed=false}
      mpCreateRemoteMesh(mp.peers[r.id]);
    }
  }else{
    for(const p of Object.values(mp.peers))mpCreateRemoteMesh(p);
  }
  closeCraft();
  applyShop();tut=3;hordeMode=false;expIdx=0;
  applyEquippedSkin();
  mp.mySlot=slotIdx%PVP_SPAWNS.length;mp.gunnerOf=null;mp.dmgDealt=0;mp.pvpZoneR=118;
  if($('mpdropb'))$('mpdropb').style.display=mp.mode==='coop'?'inline-flex':'none';
  if(mp.mode==='pvp'){
    mpSpawnPvpBenches();
    const sp=PVP_SPAWNS[mp.mySlot];
    mp.myBase={x:sp.x,z:sp.z};
    pos.set(sp.x,0,sp.z+3.2);
    scrap+=30;crys+=5;steel+=6;ammo+=50;gren+=2;o2=maxO2;hp=100;en=100;
    showLog(`<b>PVP — CAÇADA LUNAR!</b> Você nasceu no <b>${sp.n}</b> (com Domo, Bancada e Núcleo). A Tempestade de Pulso vai fechar a arena! <b>1 vida!</b>`);
  }else{
    mp.myBase=null;
    if(!mp.isHost){enemies.forEach(e=>S.remove(e));enemies=[]}
    pos.set(B.x+(slotIdx-1.5)*2.4,0,B.z+4);
    showLog(`<b>CO-OP HELIOS-9 INICIADO!</b> Melhorias, Baú e Inimigos 100% sincronizados! Use <b>DROPAR</b> para dividir itens e <b>[E]</b> na torreta do Rover aliado!`);
  }
  if($('splash3d'))$('splash3d').style.display='none';$('ov').style.display='none';
  $('mpbar').style.display='flex';
  playing=true;drone();
  mpAddChat(mp.mode==='pvp'?'<b>CAÇADA LUNAR:</b> Sobreviva e elimine os rivais! (1 vida)':'<b>ESQUADRÃO ONLINE:</b> Todos no mesmo time!',mp.mode==='pvp'?'pvp':'ok');
}
function mpHostStart(){
  if(!mp.isHost||!mp.on)return;
  const roster=mpRosterPayload();
  const ids=roster.map(r=>r.id);
  ids.forEach((id,idx)=>{
    if(id===mp.myId)return;
    const c=mp.conns[id];
    if(c&&c.open)try{c.send({t:'start',mode:mp.mode,slot:idx,roster})}catch(e){}
  });
  mpStartMatch(0,mp.mode,roster);
}
function mpAliveList(){
  const arr=[];
  if(!mp.elim)arr.push({id:mp.myId,name:mpGetName(),self:true,kills:mp.pvpKills});
  for(const p of Object.values(mp.peers))if(!p.elim)arr.push({id:p.id,name:p.name,self:false,p,kills:p.kills||0});
  return arr;
}
function mpCheckPvpWinner(){
  if(!mp.on||!mp.started||mp.mode!=='pvp')return;
  const alive=mpAliveList();
  if(mp.startCount>=2&&alive.length<=1){
    const w=alive[0];
    const msg=w?`<b>${w.name}</b> venceu a Caçada Lunar como último astronauta vivo!`:'Todos os astronautas foram eliminados!';
    if(mp.isHost)mpSend({t:'pvpWin',winnerId:w?w.id:'',winnerName:w?w.name:'',msg});
    mpFinishPvp(w?w.id:'',msg);
  }else if(mp.startCount===1&&alive.length===0){
    mpFinishPvp('','Você foi eliminado na Caçada Lunar (1 vida).');
  }
}
function mpFinishPvp(winnerId,msg){
  if(!playing)return;
  const iWon=winnerId===mp.myId;
  window.ET=iWon?'CAMPEÃO DA CAÇADA!':'ELIMINADO';
  $('specbar').style.display='none';$('mpbar').style.display='none';
  const bns=iWon?200:60;SV.cr+=bns;saveShop();
  playing=false;closeCraft();$('bossbar').style.display='none';$('evbar').style.display='none';$('invbtn').style.display='none';
  $('ov').style.display='flex';
  $('ov').innerHTML=`<div class="ovcard"><h1>${window.ET}</h1><p>${msg}<br><br>Abates PvP: <b>${mp.pvpKills}</b> · <b style="color:#ffd34a">+${bns} créditos</b></p><button onclick="location.reload()">VOLTAR AO MENU</button></div>`;
}
function mpTriggerElim(reason,killerName){
  if(mp.elim)return;
  mp.elim=true;hp=0;rid=false;inMech=false;fireH=false;mineH=false;
  A.visible=false;laserLine.visible=false;shM.visible=false;
  burst(pos.x,pos.y+1.2,pos.z,0xff4a40,36,12);sndBoomHeavy(true);
  const kTxt=killerName?`<b>${mpGetName()}</b> foi eliminado por <b>${killerName}</b>!`:`<b>${mpGetName()}</b> foi eliminado (${reason})!`;
  mpAddChat(kTxt,'pvp');
  mpSend({t:'elim',id:mp.myId,who:mpGetName(),killer:killerName||'',reason});
  $('specbar').style.display='flex';$('mpbar').style.display='none';
  if(touch)['joy','run','fire','acts','tacdrawer','ultb'].forEach(i=>{const e=$(i);if(e)e.style.display='none'});
  mpNextSpec();
  if(mp.isHost||mp.startCount===1)mpCheckPvpWinner();
}
function mpNextSpec(){
  const alive=mpAliveList().filter(x=>!x.self);
  if(!alive.length){$('spectxt').textContent='VOCÊ FOI ELIMINADO';$('specsub').textContent='Aguardando desfecho da partida...';return}
  mp.specIdx=(mp.specIdx+1)%alive.length;
  const cur=alive[mp.specIdx];
  $('spectxt').textContent='ELIMINADO · ASSISTINDO '+cur.name.toUpperCase();
  $('specsub').textContent=`Sobreviventes restantes: ${alive.length}/${mp.startCount}`;
}
function mpHitArea(x,z,rad,dv,opts){
  if(!mp.on||mp.mode!=='pvp'||mp.elim)return;
  for(const p of Object.values(mp.peers)){
    if(p.elim)continue;
    if(Math.hypot(p.x-x,p.z-z)<rad){
      const dmgVal=Math.max(2,Math.round(dv*2.2));
      mpSend({t:'pvpHit',to:p.id,d:dmgVal,who:mpGetName(),fromId:mp.myId,frost:opts&&opts.frost?1:0});
      burst(p.x,(p.y||0)+1.1,p.z,0xff4a40,10,5);
      dmgPop(p.x,(p.y||0)+1.2,p.z,'-'+dmgVal,'#ff6b4a');
    }
  }
}
function mpHandleMsg(d,conn){
  if(!d||!d.t)return;
  // Host relays peer messages to all other peers
  if(mp.isHost&&d.t!=='join'&&d.t!=='roster'&&d.t!=='start'){
    for(const[id,c]of Object.entries(mp.conns))if(id!==d.from&&c&&c.open)try{c.send(d)}catch(e){}
  }
  if(d.t==='rankSync'&&d.ent){upsertRankEntry(d.ent);saveShop();return}
  if(d.t==='join'&&mp.isHost){
    if(Object.keys(mp.peers).length>=3){try{conn.send({t:'full'})}catch(e){}return}
    const id=d.from;
    mp.conns[id]=conn;
    mp.peers[id]={id,name:(d.name||'Astronauta').slice(0,14),col:d.col||'#4fd1ff',x:12,y:0,z:-6,ry:0,hp:100,elim:false,downed:false,kills:0};
    mpBroadcastRoster();
    if(mp.started){
      mpCreateRemoteMesh(mp.peers[id]);
      const slot=Object.keys(mp.peers).length;
      try{conn.send({t:'start',mode:mp.mode,slot,roster:mpRosterPayload()})}catch(e){}
      if(mp.mode==='coop')built.forEach(b=>{try{conn.send({t:'build',st:b.t,x:b.x,z:b.z,r:b.r})}catch(e){}});
      if(mp.mode==='coop')try{conn.send({t:'coopProg',baseLv,rs,stash})}catch(e){}
    }
    mpAddChat(`<b>${mp.peers[id].name}</b> entrou na sala!`,'ok');
    if(sysOpen&&$('mplobby'))renderOnlineLobby();
  }else if(d.t==='full'){
    mp.status='Sala cheia (máximo 4 jogadores).';if(sysOpen&&$('mplobby'))renderOnlineLobby();
  }else if(d.t==='roster'&&!mp.isHost){
    mp.mode=d.mode;
    const seen=new Set();
    for(const r of d.list){
      if(r.id===mp.myId)continue;
      seen.add(r.id);
      if(!mp.peers[r.id])mp.peers[r.id]={id:r.id,name:r.name,col:r.col,x:12,y:0,z:-6,ry:0,hp:100,elim:r.elim,downed:r.downed,kills:r.kills||0};
      else Object.assign(mp.peers[r.id],{name:r.name,col:r.col,elim:r.elim,downed:r.downed,kills:r.kills||0});
    }
    for(const id of Object.keys(mp.peers))if(!seen.has(id))mpRemovePeer(id);
    if(sysOpen&&$('mplobby'))renderOnlineLobby();
  }else if(d.t==='start'&&!mp.isHost){
    mpStartMatch(d.slot||1,d.mode,d.roster);
  }else if(d.t==='st'){
    const p=mp.peers[d.from];if(!p)return;
    p.tx=d.x;p.ty=d.y;p.tz=d.z;p.try=d.ry;p.hp=d.hp;p.mv=d.mv;p.downed=!!d.dn;p.elim=!!d.el;p.rid=!!d.rd;p.mc=!!d.mc;p.hv=!!d.hv;p.pa=d.pa||0;p.pl=d.pl||0;p.bf=d.bf||0;p.vs=!!d.vs;p.cp=!!d.cp;if(d.kl!==undefined)p.kills=d.kl;if(d.dg!==undefined)p.dmg=d.dg;
    if(!p.m&&mp.started)mpCreateRemoteMesh(p);
  }else if(d.t==='shot'){
    const p=mp.peers[d.from];if(!p||!mp.started)return;
    spawnTracer(d.x1,d.y1,d.z1,d.x2,d.y2,d.z2,d.col||0x4fd1ff,!!d.jag);
    burst(d.x1,d.y1,d.z1,d.col||0x4fd1ff,3,3);
  }else if(d.t==='pvpHit'&&d.to===mp.myId&&mp.mode==='pvp'&&!mp.elim){
    window._lastPvpKiller=d.who;window._lastPvpKillerId=d.fromId;
    if(d.frost)chillT=2.2;
    hurt(d.d||8);
  }else if(d.t==='elim'){
    const p=mp.peers[d.id];
    if(p){p.elim=true;if(p.m)p.m.visible=false;burst(p.x||0,(p.y||0)+1,p.z||0,0xff4a40,28,10)}
    if(d.killer&&d.killer===mpGetName())mp.pvpKills++;
    mpAddChat(d.killer?`<b>${d.who}</b> foi eliminado por <b>${d.killer}</b>!`:`<b>${d.who}</b> foi eliminado!`,'pvp');
    if(mp.elim)mpNextSpec();
    if(mp.isHost)mpCheckPvpWinner();
  }else if(d.t==='pvpWin'){
    mpFinishPvp(d.winnerId,d.msg);
  }else if(d.t==='revive'&&d.to===mp.myId&&mp.downed){
    mp.downed=false;mp.downT=0;hp=60;o2=Math.max(o2,50);dashInv=2.5;
    $('downbar').style.display='none';snd(840,.35,'sine',.14,1500);
    mpAddChat(`<b>${d.by}</b> reanimou você!`,'ok');
  }else if(d.t==='h5'){
    hp=Math.min(100,hp+15);en=Math.min(100,en+25);
    burst(pos.x,pos.y+1.6,pos.z,0xffd34a,22,7);snd(780,.2,'sine',.12,1420);
    mpAddChat(`<b>${d.by}</b> deu um High-Five em você! (+15 Vida, +25 Energia)`,'ok');
    }else if(d.t==='ping'){
    mpSpawnPing3D(d.x,d.z,d.who,d.col||(mp.mode==='pvp'?0xff6b4a:0xffd34a));
    mpAddChat(`<b>${d.who}</b> marcou um ponto no mapa!`,'ok');
  }else if(d.t==='chat'){
    mpAddChat(`<b>${d.who}:</b> ${d.msg}`);
  }else if(d.t==='build'&&mp.mode==='coop'){
    if(!built.some(b=>b.t===d.st&&Math.hypot(b.x-d.x,b.z-d.z)<1)){
      _netSync=true;place(d.st,d.x,d.z,d.r||0);_netSync=false;
    }
  }else if(d.t==='coopProg'&&mp.mode==='coop'){
    _netSync=true;
    if(d.baseLv&&d.baseLv>baseLv){for(let l=baseLv+1;l<=d.baseLv;l++)addDome(l);baseLv=d.baseLv}
    if(Array.isArray(d.rs))d.rs.forEach((v,i)=>{if(v)rs[i]=1});
    if(d.stash){stash.s=d.stash.s;stash.c=d.stash.c}
    if(d.keys3&&d.keys3>keys3){keys3=d.keys3;showLog(`<b>Chave da Cratera sincronizada (${keys3}/3)!</b>`)}
    if(d.msg)mpAddChat(d.msg,'ok');
    _netSync=false;
  }else if(d.t==='repAll'&&mp.mode==='coop'){
    built.forEach(b=>b.hp=b.maxHp);mpAddChat(`<b>${d.who}</b> reparou todas as estruturas da base!`,'ok');
  }else if(d.t==='upg'&&mp.mode==='coop'){
    const b=built.find(x=>Math.hypot(x.x-d.x,x.z-d.z)<1.2);
    if(b&&(b.lv||1)<d.lv){b.lv=d.lv;b.maxHp=Math.round((SHP[b.t]||25)*(d.lv==2?1.5:2.15));b.hp=b.maxHp;applyStructLv(b);mpAddChat(`<b>${d.who}</b> evoluiu uma estrutura para Mk${d.lv}!`,'ok')}
  }else if(d.t==='eSync'&&mp.mode==='coop'&&!mp.isHost){
    const seen=new Set();
    for(const ed of (d.list||[])){
      seen.add(ed.id);
      let e=enemies.find(x=>x.userData.netId===ed.id);
      if(!e){
        _netSync=true;e=mkEnemy(false,ed.ty||'n',!!ed.el);_netSync=false;
        e.userData.netId=ed.id;e.userData.hp=ed.hp;e.userData.maxHp=ed.mhp;
        e.position.set(ed.x,H(ed.x,ed.z),ed.z);S.add(e);enemies.push(e);
      }
      e.userData.tx=ed.x;e.userData.tz=ed.z;e.userData.hp=ed.hp;e.userData.maxHp=ed.mhp;
    }
    enemies=enemies.filter(e=>{if(e.userData.netId&&!seen.has(e.userData.netId)){S.remove(e);return false}return true});
  }else if(d.t==='eDmg'&&mp.mode==='coop'&&mp.isHost){
    const e=enemies.find(x=>!x.userData.dead&&x.userData.netId===d.id);
    if(e){
      e.userData.hp-=d.d;e.userData.fl=1;
      dmgPop(e.position.x,e.position.y+1,e.position.z,Math.round(d.d),'#7fe8ff');
      if(e.userData.hp<=0)killE(e);
    }
  }else if(d.t==='drop'){
    mpSpawnDrop3D(d.id,d.kind,d.x,d.z,d.who);
  }else if(d.t==='dropTake'){
    const idx=mpDrops.findIndex(x=>x.id===d.id);
    if(idx>=0){S.remove(mpDrops[idx].g);mpDrops.splice(idx,1)}
  }else if(d.t==='emote'){
    const p=mp.peers[d.from];
    if(p)dmgPop(p.x,(p.y||0)+2.3,p.z,d.txt,d.kind==='cheer'?'#55ff99':'#ffd34a');
    mpAddChat(`<b>${d.who}:</b> ${d.txt}`,'ok');
  }else if(d.t==='coreDmg'&&mp.mode==='pvp'){
    const op=mpOutposts[d.slot];
    if(op&&!op.dead){op.hp=Math.max(0,op.hp-d.d);if(op.hp<=0)mpBreakOutpostCore(op,d.who)}
  }else if(d.t==='vehHit'&&d.to===mp.myId&&mp.mode==='pvp'&&rid){
    fuel=Math.max(0,fuel-28);hurt(d.d||10);
    if(fuel<=0){rid=false;burst(pos.x,pos.y+1,pos.z,0xff6622,28,10);sndBoomHeavy(false);showLog('<b>Seu Rover foi avariado em combate!</b>')}
  }else if(d.t==='ship'&&mp.mode==='coop'){
    _netSync=true;
    if(d.rSt>reactor.state){reactor.state=d.rSt;if(reactor.state>=2){reactor.g.visible=false;reactor.ray.visible=false;reactor.s.visible=false}}
    if(d.gSt>geyser.state){geyser.state=d.gSt;if(geyser.state>=2){geyser.ray.visible=false;geyser.s.visible=false}}
    if(Array.isArray(d.antD))d.antD.forEach((v,i)=>{if(v&&antennas[i]&&!antennas[i].done){antennas[i].done=1;antennas[i].led.material.color.setHex(0x55ff99);antennas[i].ray.material.color.setHex(0x55ff99);antennas[i].s.visible=false}});
    updShipStatus();_netSync=false;
  }
}
function mpHostCreate(mode){
  if(typeof Peer==='undefined'){mp.status='Sem conexão para carregar rede PeerJS (verifique sua internet).';renderOnlineLobby();return}
  mpClosePeer();
  mp.mode=mode||mp.mode||'coop';mp.isHost=true;mp.on=true;mp.code=mpGenCode();
  mp.status='Abrindo sala '+mp.code+'...';renderOnlineLobby();
  const p=new Peer('kerb27-'+mp.code);mp.peer=p;
  p.on('open',id=>{mp.myId=id;mp.status='Sala aberta! Passe o código para seus amigos entrarem.';renderOnlineLobby()});
  p.on('connection',conn=>{
    conn.on('data',d=>mpHandleMsg(d,conn));
    conn.on('close',()=>{for(const[k,v]of Object.entries(mp.conns))if(v===conn)mpRemovePeer(k)});
  });
  p.on('error',err=>{mp.status='Erro na sala: '+(err.type||err.message);renderOnlineLobby()});
}
function mpJoinRoom(){
  if(typeof Peer==='undefined'){mp.status='Sem conexão para carregar rede PeerJS (verifique sua internet).';renderOnlineLobby();return}
  const inp=document.getElementById('mpcodein');
  const code=(inp?inp.value:'').trim().toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(code.length!==4){mp.status='Digite um código válido de 4 caracteres.';renderOnlineLobby();return}
  mpClosePeer();
  mp.isHost=false;mp.on=true;mp.code=code;mp.status='Conectando à sala '+code+'...';renderOnlineLobby();
  const p=new Peer();mp.peer=p;
  p.on('open',id=>{
    mp.myId=id;
    const conn=p.connect('kerb27-'+code,{reliable:true});
    mp.conns.host=conn;
    conn.on('open',()=>{
      mp.status='Conectado! Aguardando o Host iniciar a partida...';
      conn.send({t:'join',from:id,name:mpGetName(),col:SV.eq||'#f2f2f2'});
      renderOnlineLobby();
    });
    conn.on('data',d=>mpHandleMsg(d,conn));
    conn.on('close',()=>{mp.status='Desconectado da sala.';if(!mp.started)renderOnlineLobby();else mpAddChat('Conexão com o Host perdida.','pvp')});
  });
  p.on('error',err=>{mp.status='Não foi possível entrar na sala '+code+' ('+(err.type||'erro')+').';renderOnlineLobby()});
}
function mpClosePeer(){
  try{if(mp.peer)mp.peer.destroy()}catch(e){}
  for(const p of Object.values(mp.peers))if(p.m)S.remove(p.m);
  mp.peer=null;mp.conns={};mp.peers={};mp.on=false;mp.started=false;mp.code='';
}
function openOnlineLobby(){
  mp.name=SV.pname||'';
  $('sysui').style.display='flex';sysOpen=true;
  renderOnlineLobby();
}
function closeOnlineLobby(){
  if(!mp.started)mpClosePeer();
  $('sysui').style.display='none';sysOpen=false;
}
function renderOnlineLobby(){
  const roster=mp.on?mpRosterPayload():[];
  const slots=Array.from({length:4},(_,i)=>{
    const r=roster[i];
    if(!r)return `<div class="mpslot"><span class="mpdot" style="background:#1c293d"></span><div><b style="font-size:12px;opacity:.5">Vaga ${i+1}</b><small>Aguardando jogador...</small></div></div>`;
    return `<div class="mpslot ${mp.mode==='pvp'?'pvp':'on'}"><span class="mpdot" style="background:${r.col}"></span><div><b style="font-size:12px">${r.name}${r.host?' (Host)':''}</b><small>${mp.mode==='pvp'?'Caçada Lunar (1 vida)':'Esquadrão Helios-9'}</small></div></div>`;
  }).join('');
  $('sysui').innerHTML=sysHead('MODO ONLINE — SALA MULTIPLAYER','ATÉ 4 JOGADORES · CO-OP OU PVP ELIMINAÇÃO (1 VIDA)','crew','#4fd1ff','','closeOnlineLobby()')+
  `<div class="sbody" id="mplobby"><div class="sgrid" style="max-width:720px">
    <div class="scard ok" style="grid-column:1/-1">
      <b>Seu Nome de Astronauta</b>
      <small>Escolha qualquer nome — ele aparecerá sobre o seu capacete para os outros jogadores</small>
      <input class="binput" maxlength="14" value="${(mp.name||SV.pname||'').replace(/"/g,'')}" oninput="mpSetName(this.value)" placeholder="Digite seu nome (ex: Vega, Pedro, Lucas...)">
    </div>
    ${!mp.on?`
    <div class="scard ok">
      <div><b>Criar Nova Sala (Host)</b><small>Escolha o modo e envie o código de 4 letras para até 3 amigos</small></div>
      <div style="display:flex;gap:6px;margin-top:4px">
        <button style="flex:1;padding:9px;font-size:12px;background:${mp.mode==='coop'?'#55ff99':'#13243d'};color:${mp.mode==='coop'?'#001810':'#cfe8ff'}" onclick="mp.mode='coop';renderOnlineLobby()">Co-op (Time)</button>
        <button style="flex:1;padding:9px;font-size:12px;background:${mp.mode==='pvp'?'#ff5a40':'#13243d'};color:#fff" onclick="mp.mode='pvp';renderOnlineLobby()">PvP (1 Vida)</button>
      </div>
      <small style="color:#ffd34a">${mp.mode==='pvp'?'<b>PvP Caçada Lunar:</b> Cada um nasce em um canto com Bancada Portátil. Morreu 1 vez, perdeu!':'<b>Co-op:</b> Mesmo time, base e nave compartilhadas + sistema de reanimar amigos.'}</small>
      <button style="width:100%;padding:11px;background:linear-gradient(180deg,#55ff99,#25cc6e);color:#001810" onclick="mpHostCreate(mp.mode)">CRIAR SALA ONLINE</button>
    </div>
    <div class="scard">
      <div><b>Entrar em uma Sala</b><small>Digite o código de 4 letras gerado pelo Host</small></div>
      <input class="binput" id="mpcodein" maxlength="4" style="text-transform:uppercase;text-align:center;font-size:20px;letter-spacing:8px" placeholder="XXXX">
      <button style="width:100%;padding:11px;background:#4fd1ff;color:#001018" onclick="mpJoinRoom()">ENTRAR NA SALA</button>
    </div>`:`
    <div class="scard ok" style="grid-column:1/-1;text-align:center;align-items:center">
      <div style="font-size:11px;letter-spacing:1.4px;color:#7fe8ff;font-weight:800">CÓDIGO DA SALA · MODO ${mp.mode==='pvp'?'PVP CAÇADA LUNAR (1 VIDA)':'CO-OP (MESMO TIME)'}</div>
      <div class="mpcode">${mp.code}</div>
      <div class="mproster">${slots}</div>
      <div style="display:flex;gap:8px;width:100%;margin-top:4px">
        ${mp.isHost?`<button style="flex:2;padding:12px;font-size:13.5px;background:linear-gradient(180deg,#55ff99,#25cc6e);color:#001810" onclick="mpHostStart()">INICIAR PARTIDA (${roster.length}/4)</button>`:'<div style="flex:2;padding:10px;font-size:12px;color:#ffd34a">Aguardando o Host iniciar a partida...</div>'}
        <button style="flex:1;padding:12px;font-size:12px;background:#ff5a40;color:#fff" onclick="mpClosePeer();renderOnlineLobby()">Sair</button>
      </div>
    </div>`}
    <div class="scard" style="grid-column:1/-1;padding:8px 12px"><small style="color:#8fd0ff"><b>Status da Rede:</b> ${mp.status}</small></div>
  </div></div>`;
}
function updMultiplayer(dt){
  // Atualiza Pings 3D
  let pw2=0;
  for(let i=0;i<mpPings.length;i++){
    const pg=mpPings[i];pg.t-=dt;
    if(pg.t<=0){S.remove(pg.g);continue}
    pg.g.rotation.y+=dt*2;mpPings[pw2++]=pg;
  }
  mpPings.length=pw2;
  for(const pb of pvpBenches)if(pb.hl)pb.hl.rotation.y+=dt*2.4;
  if(!mp.on||!mp.started)return;
  // Estado CAÍDO (Co-op revive timer)
  if(mp.downed&&!mp.elim){
    mp.downT-=dt;
    $('downbar').style.display='flex';
    $('downtxt').textContent=`Aguardando parceiro reanimar [E] (${Math.max(0,Math.ceil(mp.downT))}s)`;
    if(mp.downT<=0){
      mp.downed=false;$('downbar').style.display='none';
      deathMsg='Ninguém chegou a tempo de reanimar você.';
    }
  }else $('downbar').style.display='none';
  // Envia posição e estado ~18 vezes por segundo
  mp.syncT-=dt;
  if(mp.syncT<=0){
    mp.syncT=.055;
    mpSend({t:'st',x:+pos.x.toFixed(2),y:+pos.y.toFixed(2),z:+pos.z.toFixed(2),ry:+curYaw.toFixed(2),hp:Math.round(hp),mv:Math.hypot(vx,vz)>.4?1:0,dn:mp.downed?1:0,el:mp.elim?1:0,rd:rid?1:0,mc:inMech?1:0,hv:inHover?1:0,pa:physArms,pl:physLegs,bf:Math.round(bodyFat),vs:accState.visor?1:0,cp:accState.cape?1:0,kl:mp.mode==='pvp'?mp.pvpKills:kills,dg:Math.round(mp.dmgDealt)});
  }
  // Interpola os astronautas remotos suavemente
  for(const p of Object.values(mp.peers)){
    if(!p.m)continue;
    p.m.visible=!p.elim;
    if(p.elim)continue;
    const tx=p.tx!==undefined?p.tx:p.x,ty=p.ty!==undefined?p.ty:p.y,tz=p.tz!==undefined?p.tz:p.z;
    p.x+=(tx-p.x)*Math.min(1,14*dt);p.y+=(ty-p.y)*Math.min(1,14*dt);p.z+=(tz-p.z)*Math.min(1,14*dt);
    p.m.position.set(p.x,p.y,p.z);
    if(p.try!==undefined)p.m.rotation.y=p.try;
    p.m.rotation.x=p.downed?-1.15:0;
    if(p.sos)p.sos.visible=!!p.downed;
    const sw=p.mv&&!p.downed?Math.sin(tm*11)*.6:0;
    if(p.legL){p.legL.rotation.x=sw;p.legR.rotation.x=-sw}
    const armSc=1+Math.min(1,(p.pa||0)/10)*.42,legSc=1+Math.min(1,(p.pl||0)/10)*.42,fat=Math.min(1,(p.bf||0)/100);
    p.m.scale.set(1+fat*.22,1,1+fat*.18);
    if(p.armL){p.armL.scale.set(armSc,1,armSc);p.armR.scale.set(armSc,1,armSc)}
    if(p.legL){p.legL.scale.set(legSc,1,legSc);p.legR.scale.set(legSc,1,legSc)}
    if(p.rBelly)p.rBelly.visible=(p.bf||0)>=18;
    if(p.rVisor)p.rVisor.visible=!!p.vs;
    if(p.rCape)p.rCape.visible=!!p.cp;
    if(p.remRover){p.remRover.visible=!!p.rid&&!p.elim;if(p.rid){p.remRover.position.set(p.x,p.y,p.z);p.remRover.rotation.y=p.try||0}}
    if(p.remMech){p.remMech.visible=!!p.mc&&!p.elim;if(p.mc){p.remMech.position.set(p.x,p.y,p.z);p.remMech.rotation.y=p.try||0}}
    if(p.remHover){p.remHover.visible=!!p.hv&&!p.elim;if(p.hv){p.remHover.position.set(p.x,p.y,p.z);p.remHover.rotation.y=p.try||0}}
  }
  // Co-op: Host sincroniza lista de inimigos; Clientes interpolam suavemente
  if(mp.mode==='coop'){
    if(mp.isHost){
      mp.eSyncT-=dt;
      if(mp.eSyncT<=0){
        mp.eSyncT=.16;
        const list=[];
        for(const e of enemies)if(!e.userData.dead&&!e.userData.illus&&e.userData.netId){
          list.push({id:e.userData.netId,ty:e.userData.ty,x:+e.position.x.toFixed(1),z:+e.position.z.toFixed(1),hp:+e.userData.hp.toFixed(1),mhp:e.userData.maxHp||4,el:e.userData.isElite?1:0});
        }
        mpSend({t:'eSync',list});
      }
    }else{
      for(const e of enemies)if(!e.userData.dead&&e.userData.tx!==undefined){
        e.position.x+=(e.userData.tx-e.position.x)*Math.min(1,10*dt);
        e.position.z+=(e.userData.tz-e.position.z)*Math.min(1,10*dt);
      }
    }
    // 2 Jogadores no mesmo Rover (Artileiro na Torreta!)
    if(mp.gunnerOf){
      const drv=mp.peers[mp.gunnerOf];
      if(!drv||drv.elim||!drv.rid){mp.gunnerOf=null;showLog('Você desceu da torreta do Rover.')}
      else{pos.x=drv.x;pos.z=drv.z;jh=1.65;jv=0}
    }
  }
  // PvP: Tempestade de Pulso (Zona Segura que fecha) + Rotação dos Núcleos
  if(mp.mode==='pvp'&&!mp.elim){
    mp.pvpZoneR=Math.max(16,mp.pvpZoneR-dt*.42);
    if(mp.pvpZoneMesh)mp.pvpZoneMesh.scale.set(mp.pvpZoneR,1,mp.pvpZoneR);
    if(Math.hypot(pos.x,pos.z)>mp.pvpZoneR){
      hurt(4.5*dt);
      $('psyfx').style.opacity=.45;
    }
    for(const op of mpOutposts)if(!op.dead)op.cCry.rotation.y+=dt*2.2;
  }
  // Coleta de itens dropados no Co-op
  for(let i=mpDrops.length-1;i>=0;i--){
    const dr=mpDrops[i];dr.t-=dt;dr.g.rotation.y+=dt*2;
    if(dr.t<=0){S.remove(dr.g);mpDrops.splice(i,1);continue}
    if(!mp.elim&&!mp.downed&&Math.hypot(pos.x-dr.x,pos.z-dr.z)<2.2){
      if(dr.kind==='ammo')ammo+=15;
      else if(dr.kind==='o2')o2=Math.min(maxO2,o2+30);
      else if(dr.kind==='med')hp=Math.min(100,hp+30);
      else if(dr.kind==='scrap')scrap+=5;
      snd(820,.15,'sine',.1,1320);burst(dr.x,H(dr.x,dr.z)+.6,dr.z,0x55ff99,12,5);
      showLog(`<b>Suprimento coletado:</b> ${dr.kind.toUpperCase()}!`);
      mpSend({t:'dropTake',id:dr.id});
      S.remove(dr.g);mpDrops.splice(i,1);
    }
  }
}


// === SISTEMA DE ALIMENTAÇÃO, REFEITÓRIO & ACADEMIA GRAVITACIONAL (v32) ===
const FOODS=[
  {id:'ration',n:'Ração Compacta',art:'fRation',fome:35,en:8,hp:5,res:0,fat:4,buff:'',bDur:0,cBio:2,cIce:0,cSpc:0,cNec:0,cScr:0,d:'Bloco nutritivo selado. Leve na mochila para matar a fome em expedições longas.'},
  {id:'soup',n:'Sopa Hidratante Ártica',art:'fSoup',fome:50,en:15,hp:12,res:0,fat:3,buff:'o2save',bDur:150,cBio:2,cIce:1,cSpc:0,cNec:0,cScr:0,d:'Caldo azul com cristais de gelo puro: +50 Fome, +25 O₂ e reduz gasto de O₂ por 2m30s.'},
  {id:'bar',n:'Barra Energética de Cristal',art:'fBar',fome:30,en:45,hp:0,res:0,fat:2,buff:'regen',bDur:120,cBio:1,cIce:0,cSpc:0,cNec:1,cScr:0,d:'Barra cristalina leve: enche energia na hora e acelera regeneração de vigor por 2 min.'},
  {id:'shake',n:'Proteína Hipercalórica',art:'fShake',fome:60,en:25,hp:10,res:0,fat:10,buff:'train2x',bDur:180,cBio:3,cIce:0,cSpc:0,cNec:0,cScr:1,d:'Dose concentrada Helios: dobra o ganho de Força e Fôlego na Academia por 3 min!'},
  {id:'broth',n:'Caldo Calmante da Cratera',art:'fBroth',fome:45,en:15,hp:15,res:-30,fat:3,buff:'psi',bDur:150,cBio:2,cIce:1,cSpc:0,cNec:1,cScr:0,d:'Infusão lilás que acalma a mente (-30% Ressonância) e fortalece o Pulso Psíquico.'},
  {id:'stew',n:'Ensopado Vulcânico Picante',art:'fStew',fome:75,en:30,hp:20,res:0,fat:9,buff:'melee',bDur:180,cBio:2,cIce:0,cSpc:1,cNec:0,cScr:0,d:'Prato quente da Fissura: +35% dano físico, no Sabre e no arremesso de Sombras por 3 min!'},
  {id:'feast',n:'Banquete da Tripulação',art:'fFeast',fome:100,en:60,hp:50,res:-15,fat:14,buff:'squad',bDur:240,cBio:3,cIce:1,cSpc:1,cNec:1,cScr:0,d:'Refeição completa para toda a equipe: restaura 100% da Fome e turbina o Esquadrão por 4 min!'},
  {id:'burger',n:'Hambúrguer Sintético',art:'fBurger',fome:65,en:20,hp:15,res:0,fat:24,buff:'',bDur:0,cBio:1,cIce:0,cSpc:0,cNec:0,cScr:1,d:'Suculento e super calórico! Enche muita Fome, mas comer vários faz crescer a pança 3D!'},
  {id:'pizza',n:'Pizza Espacial',art:'fPizza',fome:80,en:25,hp:20,res:-5,fat:30,buff:'',bDur:0,cBio:2,cIce:0,cSpc:0,cNec:0,cScr:1,d:'Fatia gigante de queijo lunar! Mata quase toda a fome e aumenta bastante a pança se não treinar cardio!'},
  {id:'salad',n:'Salada Hidropônica',art:'fSalad',fome:40,en:20,hp:15,res:0,fat:-28,buff:'o2save',bDur:120,cBio:1,cIce:0,cSpc:0,cNec:0,cScr:0,d:'Leve e nutritiva: queima -28% de gordura/pança na hora e ajuda a definir o tanquinho!'},
  {id:'coffee',n:'Café Gravitacional',art:'fCoffee',fome:15,en:45,hp:0,res:0,fat:-5,buff:'regen',bDur:120,cBio:1,cIce:0,cSpc:0,cNec:0,cScr:0,d:'Dose forte de cafeína orbital: tira -50% da fadiga muscular na hora e turbina sua energia!'},
  {id:'noodle',n:'Macarrão de Magma',art:'fNoodle',fome:60,en:30,hp:18,res:0,fat:12,buff:'melee',bDur:150,cBio:2,cIce:0,cSpc:0,cNec:0,cScr:1,d:'Prato apimentado fácil de fazer: +35% dano físico e no Sabre por 2m30s.'},
  {id:'smoothie',n:'Vitamina de Cristal',art:'fSmoothie',fome:45,en:35,hp:20,res:-10,fat:4,buff:'train2x',bDur:150,cBio:2,cIce:0,cSpc:0,cNec:0,cScr:0,d:'Vitamina doce da Estufa: dobra o ganho de XP na Academia por 2m30s sem precisar de ingredientes raros!'}
];
function eatFood(id,fromTable){
  const f=FOODS.find(x=>x.id===id);if(!f)return;
  if(!fromTable){
    if((foodInv[id]||0)<=0)return;
    foodInv[id]--;
  }
  const overEat=Math.max(0,(temp+f.fome)-100);
  temp=Math.min(100,temp+f.fome);
  en=Math.min(100,en+f.en);
  hp=Math.min(100,hp+f.hp);
  if(f.id==='soup')o2=Math.min(maxO2,o2+25);
  if(f.res)res=Math.max(0,res+f.res);
  const fatRec=f.id==='feast'?100:f.id==='shake'?65:f.id==='stew'||f.id==='coffee'?55:f.id==='soup'?40:20;
  fatigue=Math.max(0,fatigue-fatRec);
  if(f.fat<0)bodyFat=Math.max(0,bodyFat+f.fat);
  else bodyFat=Math.min(100,bodyFat+(overEat>10?f.fat*1.35:f.fat*.85));
  applyVegaPhysique();
  if(f.buff){
    if(f.buff==='train2x')train2xT=f.bDur;
    else{foodBuffKind=f.buff;foodBuffT=f.bDur}
  }
  snd(640,.14,'sine',.09,980);
  burst(pos.x,pos.y+1.3,pos.z,0xffaa44,12,4);
  showLog(`<b>Refeição: ${f.n}!</b> +${f.fome} Fome${f.buff?' · Bônus ativo por '+Math.round(f.bDur/60)+' min!':''}`);
}
let gardenCd=0;
function harvestGarden(){
  if(gardenCd>0){showLog(`Horta recarregando (${Math.ceil(gardenCd)}s).`);return}
  bio+=4;gardenCd=25;
  snd(760,.18,'sine',.1,1240);
  showLog('<b>Horta Hidropônica colhida!</b> +4 Biomassa Lunar para cozinhar no Refeitório.');
  if(sysOpen)renderCanteen();
}
let dartsSt=null;
function startDartsMini(){
  dartsSt={throws:3,score:0,pos:0,dir:1,iv:null};
  renderDartsUI();
  dartsSt.iv=setInterval(()=>{
    if(!dartsSt||!sysOpen){clearInterval(dartsSt?.iv);return}
    dartsSt.pos+=dartsSt.dir*.045;
    if(dartsSt.pos>=1){dartsSt.pos=1;dartsSt.dir=-1}else if(dartsSt.pos<=0){dartsSt.pos=0;dartsSt.dir=1}
    const el=$('dartcur');if(el)el.style.left=(dartsSt.pos*100)+'%';
  },22);
}
function throwDart(){
  if(!dartsSt||dartsSt.throws<=0)return;
  const dist=Math.abs(dartsSt.pos-.5);
  const pts=dist<.08?30:dist<.2?15:5;
  dartsSt.score+=pts;dartsSt.throws--;
  snd(pts===30?1050:pts===15?740:380,.15,'sine',.1,pts===30?1520:520);
  if(dartsSt.throws<=0){
    clearInterval(dartsSt.iv);
    const prize=dartsSt.score;SV.cr+=prize;saveShop();
    showLog(`<b>Dardos Espaciais:</b> Você fez <b>${dartsSt.score} pts</b> contra o Téc. Okafor e ganhou <b style="color:#ffd34a">+${prize} créditos</b>!`);
    dartsSt=null;renderCanteen();return;
  }
  renderDartsUI();
}
function renderDartsUI(){
  if(!dartsSt)return;
  $('sysui').innerHTML=sysHead('DARDOS ESPACIAIS — REFEITÓRIO','DESAFIO DE FOLGA CONTRA TÉC. OKAFOR E DRA. ANSELMO','star','#c66bff','')+
  `<div class="sbody" style="justify-content:center"><div class="gymbox" style="border-color:#c66bff">
    <b style="color:#ffd34a;font-size:14px">Dardos Restantes: ${dartsSt.throws} · Pontos: ${dartsSt.score}</b>
    <small style="color:#cfe8ff">Acerte o centro verde para <b>+30 cr</b> por dardo!</small>
    <div class="gymtrack"><div class="gymzone" style="left:42%;width:16%"></div><div class="gymcur" id="dartcur" style="left:${dartsSt.pos*100}%"></div></div>
    <div style="display:flex;gap:8px;width:100%">
      <button style="flex:2;padding:13px;background:#55ff99;color:#001810;font-size:13.5px" onclick="throwDart()">LANÇAR DARDO!</button>
      <button style="flex:1;padding:13px;background:#ff5a40;color:#fff" onclick="clearInterval(dartsSt?.iv);dartsSt=null;renderCanteen()">Voltar</button>
    </div>
  </div></div>`;
}
function triggerMeteorLoot(){
  meteorT=28;meteorSp=1;
  for(let i=0;i<5;i++){
    const a=Math.random()*6.28,r=18+Math.random()*28,mx=B.x+Math.cos(a)*r,mz=B.z+Math.sin(a)*r;
    addItem(i%2===0?'met':'cry',mx,mz);
    burst(mx,H(mx,mz)+2,mz,0xff9a2e,18,9);
  }
  sndBoomHeavy(false);
  showLog('<b>CHUVA DE METEOROS COM SAQUE!</b> Fragmentos de Meteorito e Cristais caíram ao redor da base — assista do domo e colete!');
}
function cookFood(id,eatNow,qty){
  const n=qty||1,f=FOODS.find(x=>x.id===id);if(!f)return;
  if(bio<f.cBio*n||iceShard<f.cIce*n||spice<f.cSpc*n||nectar<f.cNec*n||totScrap()<f.cScr*n)return;
  bio-=f.cBio*n;iceShard-=f.cIce*n;spice-=f.cSpc*n;nectar-=f.cNec*n;if(f.cScr)spendScrap(f.cScr*n);
  if(eatNow)eatFood(id,true);
  else{foodInv[id]=(foodInv[id]||0)+n;snd(720,.12,'sine',.08,1120);showLog(`<b>${f.n} x${n}</b> empacotada na Mochila!`)}
  if(sysOpen)renderCanteen();
}
function crewQuestAction(who){
  if(who==='anselmo'){
    if(crewQuests.anselmo===0){crewQuests.anselmo=1;gps={x:-26,z:-152};snd(720,.2,'sine',.1,1150);showLog('<b>Missão da Dra. Anselmo:</b> Busque <b>2 Gelo Puro</b> e <b>1 Néctar de Cristal</b> (marcamos o Observatório/Norte no GPS).');}
    else if(crewQuests.anselmo===1&&iceShard>=2&&nectar>=1){
      iceShard-=2;nectar-=1;crewQuests.anselmo=2;maxO2+=30;o2=maxO2;foodInv.soup+=2;foodInv.broth+=1;bonusCr+=80;
      snd(860,.35,'sine',.14,1480);showLog('<b>Dra. Anselmo:</b> Perfeito! Sintetizei filtros melhores (+30 O₂ Máx) e preparei 2 Sopas Árticas + 1 Caldo!');
    }
  }else if(who==='okafor'){
    if(crewQuests.okafor===0){crewQuests.okafor=1;gps={x:0,z:145};snd(720,.2,'sine',.1,1150);showLog('<b>Missão do Téc. Okafor:</b> Traga <b>1 Especiaria Vulcânica</b> (Fissura Vulcânica, sul) e <b>6 Sucata</b> para calibrar o sintetizador!');}
    else if(crewQuests.okafor===1&&spice>=1&&totScrap()>=6){
      spice-=1;spendScrap(6);crewQuests.okafor=2;dmg=Math.max(dmg,2);foodInv.stew+=2;foodInv.shake+=1;bonusCr+=80;
      snd(860,.35,'sine',.14,1480);showLog('<b>Téc. Okafor:</b> Sensacional! Reforcei seu capacitor de armas e preparei 2 Ensopados Vulcânicos + 1 Proteína!');
    }
  }
  if(sysOpen)renderCanteen();
}
function sitAtCanteen(){
  const b=built.find(x=>x.t==='canteen');if(!b)return;
  benchSeated=true;seatX=b.x-1.65;seatZ=b.z+.88;
  pos.set(seatX,H(seatX,seatZ),seatZ);vx=vz=0;
  closeCraft();
  showLog('<b>Sentada à mesa do Refeitório!</b> Aperte <b>[E]</b> ou mova-se para levantar.');
}
function renderCanteen(){
  const rh=`<span class="rchip">${IC.leaf}${bio}<small>BIO</small></span><span class="rchip">${IC.ice}${iceShard}<small>GELO</small></span><span class="rchip">${IC.flame}${spice}<small>ESP.</small></span><span class="rchip">${IC.cry}${nectar}<small>NÉCTAR</small></span>`;
  const ansReady=crewQuests.anselmo===1&&iceShard>=2&&nectar>=1;
  const okaReady=crewQuests.okafor===1&&spice>=1&&totScrap()>=6;
  const qCards=`
    <div class="scard ${ansReady?'ok':crewQuests.anselmo===2?'dn':''}">
      <div><div class="sh"><b>Dra. Anselmo (Mesa)</b><span class="btag ${crewQuests.anselmo===2?'dn':ansReady?'ok':'lk'}">${crewQuests.anselmo===2?'Concluída':crewQuests.anselmo===0?'Nova Missão':ansReady?'Entregar':'Em curso'}</span></div>
      <small>${crewQuests.anselmo===0?'Pedir missão de pesquisa nutricional (+30 O₂ Máx e pratos especiais).':crewQuests.anselmo===1?'Entregar 2 Gelo Puro + 1 Néctar de Cristal.':'Recompensa entregue! Dra. Anselmo está na mesa.'}</small></div>
      ${crewQuests.anselmo<2?`<button style="width:100%;padding:7px;font-size:11.5px;background:#4fd1ff" ${crewQuests.anselmo===1&&!ansReady?'disabled':''} onclick="crewQuestAction('anselmo')">${crewQuests.anselmo===0?'Aceitar Missão':'Entregar Ingredientes'}</button>`:''}
    </div>
    <div class="scard ${okaReady?'ok':crewQuests.okafor===2?'dn':''}">
      <div><div class="sh"><b>Téc. Okafor (Mesa)</b><span class="btag ${crewQuests.okafor===2?'dn':okaReady?'ok':'lk'}">${crewQuests.okafor===2?'Concluída':crewQuests.okafor===0?'Nova Missão':okaReady?'Entregar':'Em curso'}</span></div>
      <small>${crewQuests.okafor===0?'Pedir missão de engenharia culinária (upgrade de armas + ensopados).':crewQuests.okafor===1?'Entregar 1 Especiaria Vulcânica + 6 Sucata.':'Recompensa entregue! Téc. Okafor está na mesa.'}</small></div>
      ${crewQuests.okafor<2?`<button style="width:100%;padding:7px;font-size:11.5px;background:#ffaa44" ${crewQuests.okafor===1&&!okaReady?'disabled':''} onclick="crewQuestAction('okafor')">${crewQuests.okafor===0?'Aceitar Missão':'Entregar Materiais'}</button>`:''}
    </div>`;
  const cards=FOODS.map(f=>{
    const ok=bio>=f.cBio&&iceShard>=f.cIce&&spice>=f.cSpc&&nectar>=f.cNec&&totScrap()>=f.cScr;
    const ing=[];
    if(f.cBio)ing.push(`${f.cBio} Bio`);if(f.cIce)ing.push(`${f.cIce} Gelo`);if(f.cSpc)ing.push(`${f.cSpc} Esp.`);if(f.cNec)ing.push(`${f.cNec} Néctar`);if(f.cScr)ing.push(`${f.cScr} Suc`);
    return `<div class="scard ${ok?'ok':''}">
      <div style="display:flex;gap:9px;align-items:center">
        <div class="foodsvg">${ITEM_ART[f.art]||ITEM_ART.bio}</div>
        <div style="flex:1;min-width:0"><div class="sh"><b>${f.n}</b><span class="btag ok">+${f.fome} Fome</span></div><small>${f.d}</small><small style="color:#ffd34a;margin-top:3px">Receita: ${ing.join(' + ')} · Mochila: ${foodInv[f.id]||0}</small></div>
      </div>
      <div style="display:flex;gap:6px;margin-top:4px">
        <button style="flex:1;padding:7px;font-size:11px;background:#55ff99;color:#001810" ${ok?'':'disabled'} onclick="cookFood('${f.id}',true,1)">Comer</button>
        <button style="flex:1;padding:7px;font-size:11px;background:#4fd1ff;color:#001018" ${ok?'':'disabled'} onclick="cookFood('${f.id}',false,1)">+1 Mochila</button>
        <button style="padding:7px 9px;font-size:11px;background:#ffd34a;color:#140c00" ${bio>=f.cBio*3&&iceShard>=f.cIce*3&&spice>=f.cSpc*3&&nectar>=f.cNec*3&&totScrap()>=f.cScr*3?'':'disabled'} onclick="cookFood('${f.id}',false,3)">x3</button>
      </div>
    </div>`;
  }).join('');
  $('sysui').innerHTML=sysHead('REFEITÓRIO HELIOS-9',`FOME: ${Math.round(temp)}% · FORMA FÍSICA: ${bodyFat>55?'PESADA':getPhysLv()>=3?'ATLÉTICA':'EQUILIBRADA'}`,'flask','#ffaa44',rh)+
  `<div class="sbody">
    <div style="display:flex;gap:8px;width:min(96vw,820px)">
      <button style="flex:1;padding:9px;background:#ffaa44;color:#1a0c00" onclick="sitAtCanteen()">Sentar na Mesa Comunitária</button>
      <button style="flex:1;padding:9px;background:#55ff99;color:#001810" ${gardenCd>0?'disabled':''} onclick="harvestGarden()">${gardenCd>0?'Horta pronta em '+Math.ceil(gardenCd)+'s':'Colher Horta (+4 Bio)'}</button>
      <button style="flex:1;padding:9px;background:#c66bff;color:#140320" onclick="startDartsMini()">Dardos c/ Okafor (+Cr)</button>
      <button style="flex:1;padding:9px;background:#4fd1ff;color:#001018" onclick="closeCraft();triggerMeteorLoot()">Ver Chuva de Meteoros</button>
    </div>
    <div class="ssec"><span>Tripulação & Missões Pessoais</span><span>${crewSavedCount()}/2 na base</span></div>
    <div class="sgrid">${qCards}</div>
    <div class="ssec"><span>Cozinha Exótica — Criaturas Pescadas</span><span>Peixes na Mochila: ${Object.values(fishInv).reduce((a,b)=>a+b,0)}</span></div>
    <div class="sgrid">${FISH_SPECIES.map(sp=>{const c=fishInv[sp.id]||0;return `<div class="scard ${c>0?'ok':''}" style="border-color:${sp.hex}66"><div><div class="sh"><b style="color:${sp.hex}">${sp.n}</b><span class="btag ${c>0?'ok':'lk'}">x${c}</span></div><small>${sp.d}</small></div><button style="width:100%;padding:7px;font-size:11.5px;background:#ffaa44;color:#140800" ${c>0?'':'disabled'} onclick="cookAlienFish('${sp.id}')">Grelhar e Comer (+${sp.fome} Fome)</button></div>`}).join('')}</div>
    <div class="ssec"><span>Cardápio do Sintetizador</span><span>13 receitas exclusivas</span></div>
    <div class="foodgrid">${cards}</div>
  </div>`;
}

// === ACADEMIA GRAVITACIONAL v35 (NÍVEIS 1–10, CARGAS COM PREÇO, 7 APARELHOS, FADIGA & 3 MECÂNICAS) ===
const GYM_WEIGHTS=[
  {id:'w20',n:'20 kg (Leve)',mult:1,reps:4,zw:.34,spd:.85,fat:12,costTxt:'Grátis',can:()=>true,buy:()=>{}},
  {id:'w60',n:'60 kg (Médio)',mult:2,reps:5,zw:.26,spd:1.08,fat:22,costTxt:'8 Sucata',can:()=>totScrap()>=8,buy:()=>{spendScrap(8)}},
  {id:'w120',n:'120 kg (Pesado)',mult:4,reps:6,zw:.20,spd:1.28,fat:34,costTxt:'4 Aço Lunar',can:()=>steel>=4,buy:()=>{steel-=4}},
  {id:'w250',n:'250 kg (Gravitacional)',mult:8,reps:6,zw:.15,spd:1.48,fat:48,costTxt:'2 Cri + 1 Mat. Escura',can:()=>totCrys()>=2&&darkMatter>=1,buy:()=>{spendCrys(2);darkMatter-=1}}
];
function unlockGymWeight(id){
  const w=GYM_WEIGHTS.find(x=>x.id===id);if(!w||gymWeights[id]||!w.can())return;
  w.buy();gymWeights[id]=1;gymSelW=id;
  snd(780,.2,'sine',.12,1350);showLog(`<b>Carga desbloqueada:</b> ${w.n} (${w.mult}x XP)!`);
  if(sysOpen)renderGym();
}
function useCryoChamber(){
  if(fatigue<=0){showLog('Você já está sem fadiga muscular (0%)!');return}
  if(iceShard>=1){iceShard--;fatigue=0}
  else if(en>=20){en-=20;fatigue=0}
  else{showLog('Precisa de <b>1 Gelo Puro</b> ou <b>20 Energia</b> para ativar a Crioterapia.');return}
  snd(640,.3,'sine',.12,1280);burst(pos.x,pos.y+1.2,pos.z,0x7fe8ff,26,8);
  showLog('<b>Câmara de Crioterapia concluída!</b> Fadiga muscular zerada (0%) — pronto para cargas pesadas!');
  if(sysOpen)renderGym();
}
function renderGym(){
  const lv=getPhysLv(),formTxt=bodyFat>55?'Pesada (Queime na Esteira!)':lv>=7?'Exoesqueleto Leve (Áuge)':lv>=4?'Blindagem Atlética':'Padrão';
  const rh=`<span class="rchip" style="color:#ffaa44">${Math.round(temp)}%<small>FOME</small></span><span class="rchip" style="color:${fatigue>=75?'#ff5a40':'#7fe8ff'}">${Math.round(fatigue)}%<small>FADIGA</small></span><span class="rchip" style="color:#55ff99">NV ${lv}/10<small>FÍSICO</small></span>`;
  const wBtns=GYM_WEIGHTS.map(w=>{
    const own=!!gymWeights[w.id],sel=gymSelW===w.id,can=w.can();
    if(own)return `<button style="flex:1 1 130px;padding:8px;font-size:11.5px;background:${sel?'#55ff99':'#13243d'};color:${sel?'#001810':'#cfe8ff'};border:1.5px solid ${sel?'#7affb3':'#2a4264'}" onclick="gymSelW='${w.id}';renderGym()"><b>${w.n}</b><br><small style="opacity:.8">${w.mult}x XP · ${w.reps} reps</small></button>`;
    return `<button style="flex:1 1 130px;padding:8px;font-size:11px;background:#1a2234;color:${can?'#ffd34a':'#6d83a0'};border:1.5px dashed ${can?'#ffd34a':'#344763'}" ${can?'':'disabled'} onclick="unlockGymWeight('${w.id}')">Desbloquear ${w.n}<br>${w.costTxt}</button>`;
  }).join('');
  const xpBar=(st,val)=>`Nv ${val}/10 (${val>=10?'MÁX':Math.round((physXp[st]||0)/physNeedXp(val)*100)+'% XP'})`;
  const curW=GYM_WEIGHTS.find(x=>x.id===gymSelW)||GYM_WEIGHTS[0];
  const tired=fatigue>=75;
  $('sysui').innerHTML=sysHead('ACADEMIA GRAVITACIONAL HELIOS-9',`FORMA: ${formTxt.toUpperCase()} ${train2xT>0?'· PROTEÍNA 2X ATIVO!':''}`,'mech','#4fd1ff',rh)+
  `<div class="sbody">
    <div class="scard ${tired?'':'ok'}" style="width:min(96vw,820px);border-color:${tired?'#ff5a40':'rgba(79,209,255,.45)'}">
      <div class="sh"><b>Escolha a Carga / Dificuldade (${curW.n})</b><span class="btag ${tired?'lk':'ok'}">${tired?'Fadiga Alta! Coma Proteína ou use Crioterapia':'Fadiga: '+Math.round(fatigue)+'%'}</span></div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">${wBtns}</div>
    </div>
    <div class="sgrid">
      <div class="scard ok">
        <div><div class="sh"><b>Supino Magnético</b><span class="btag dn">${xpBar('str',physStr)}</span></div>
        <small><b>Precisão:</b> acerte a barra na zona verde (${curW.reps} reps). Erro perde 1 rep! Dá Força + arremesso.</small></div>
        <button style="width:100%;padding:9px" onclick="startGymMini('str')">Treinar Supino</button>
      </div>
      <div class="scard ok">
        <div><div class="sh"><b>Esteira Gravitacional</b><span class="btag dn">${xpBar('stam',physStam)}</span></div>
        <small><b>Segurar/Soltar:</b> mantenha o ritmo dentro da zona verde! Queima gordura e sobe Fôlego/O₂.</small></div>
        <button style="width:100%;padding:9px;background:#55ff99;color:#001810" onclick="startGymMini('stam')">Correr na Esteira</button>
      </div>
      <div class="scard ok">
        <div><div class="sh"><b>Saco de Impacto</b><span class="btag dn">${xpBar('agi',physAgi)}</span></div>
        <small><b>Reflexo Esq/Dir:</b> acerte o lado iluminado rápido! Sobe Agilidade e velocidade.</small></div>
        <button style="width:100%;padding:9px;background:#ffd34a;color:#140c00" onclick="startGymMini('agi')">Treinar Saco</button>
      </div>
      <div class="scard ok">
        <div><div class="sh"><b>Agachamento Hidráulico</b><span class="btag dn">Pulo +${gymBonus.jump*10}%</span></div>
        <small><b>Precisão:</b> fortalece pernas (+altura do pulo e -dano de queda) e dá XP de Força + Agilidade.</small></div>
        <button style="width:100%;padding:9px;background:#ff9a2e;color:#180c00" onclick="startGymMini('squat')">Treinar Agachamento</button>
      </div>
      <div class="scard ok">
        <div><div class="sh"><b>Barra Fixa Espacial</b><span class="btag dn">Escalada +${gymBonus.climb*15}%</span></div>
        <small><b>Precisão:</b> melhora escalada em penhascos sem Jetpack e dá XP de Força + Fôlego.</small></div>
        <button style="width:100%;padding:9px;background:#4fd1ff;color:#001018" onclick="startGymMini('pullup')">Treinar Barra Fixa</button>
      </div>
      <div class="scard ok">
        <div><div class="sh"><b>Bicicleta Gravitacional</b><span class="btag dn">EN +${gymBonus.enReg*12}%</span></div>
        <small><b>Segurar/Soltar:</b> acelera a regeneração de energia do traje e dá XP de Fôlego + Agilidade.</small></div>
        <button style="width:100%;padding:9px;background:#c66bff;color:#140320" onclick="startGymMini('bike')">Pedalar Bicicleta</button>
      </div>
      <div class="scard ok" style="grid-column:1/-1;border-color:#55ff99">
        <div class="sh"><b>Treino Livre — Calistenia (Sem Aparelho)</b>
          <div style="display:flex;gap:5px"><button style="padding:5px 10px;font-size:11px;background:#ffd34a;color:#140c00" onclick="openMirror()">Espelho 360°</button><button style="padding:5px 10px;font-size:11px;background:${fitMode?'#55ff99':'#1b2e48'};color:${fitMode?'#001810':'#cfe8ff'}" onclick="fitMode=!fitMode;applyVegaPhysique();renderGym()">Fitness: ${fitMode?'ON':'OFF'}</button></div>
        </div>
        <small>Braços Nv <b>${physArms}</b> · Pernas Nv <b>${physLegs}</b> · Abdômen Nv <b>${physCore}</b> · Gordura/Pança: <b>${Math.round(bodyFat)}%</b> ${physCore>=2&&bodyFat<30?'· <b style="color:#55ff99">TANQUINHO ATIVO!</b>':''}</small>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:6px;margin-top:6px">
          <button style="padding:9px;background:#4fd1ff;color:#001018" onclick="startGymMini('pushup')">Flexão (Braços)</button>
          <button style="padding:9px;background:#55ff99;color:#001810" onclick="startGymMini('jacks')">Polichinelo (Secar)</button>
          <button style="padding:9px;background:#c66bff;color:#140320" onclick="startGymMini('plank')">Prancha (Tanquinho)</button>
          <button style="padding:9px;background:#ffd34a;color:#140c00" onclick="startGymMini('situp')">Abdominal (Core)</button>
        </div>
      </div>
      <div class="scard ${fatigue>0?'ok':''}" style="grid-column:1/-1;border-color:#7fe8ff">
        <div class="sh"><b>Câmara de Crioterapia (Recuperação Muscular)</b><span class="btag dn">Fadiga: ${Math.round(fatigue)}%</span></div>
        <small>Remove 100% da fadiga muscular instantaneamente para liberar treinos pesados (custo: 1 Gelo Puro ou 20 Energia). Você também recupera comendo Proteína/Ensopado no Refeitório ou dormindo na Cápsula!</small>
        <button style="width:100%;padding:9px;background:#7fe8ff;color:#001824" ${fatigue>0?'':'disabled'} onclick="useCryoChamber()">ATIVAR CRIOTERAPIA (-100% FADIGA)</button>
      </div>
    </div>
    <div class="scard" style="width:min(96vw,820px)">
      <b>Evolução Visual 3D & Bônus (Físico Nível ${lv}/10):</b>
      <small>• <b>Nv 4+:</b> Ombreiras Blindadas + Peitoral Reforçado (${lv>=4?'ATIVADO!':'Falta '+(4-lv)+' nv'}) · <b>Nv 7+:</b> Exoesqueleto Leve + Rastro Luminoso (${lv>=7?'ATIVADO!':'Falta '+(7-lv)+' nv'})<br>
      • Escalada sem Jetpack: <b>${physStam>=1?'Destravada':'Treine Esteira/Barra Fixa'}</b> · Arremessar Sombras [Shift+H]: <b>${physStr>=1?'Força '+physStr:'Treine Supino'}</b> · Recuo: <b>-${Math.min(75,physStr*8)}%</b></small>
    </div>
  </div>`;
}
function gymWorldPt(b,lx,ly,lz){
  const r=b.r||0,c=Math.cos(r),s=Math.sin(r);
  return {x:b.x+lx*c+lz*s,y:H(b.x,b.z)+ly,z:b.z-lx*s+lz*c};
}
function startGymMini(kind){
  if(temp<18){showLog('<b>Fome alta!</b> Coma no Refeitório antes de treinar.');return}
  if(en<18){showLog('<b>Energia baixa!</b> Recupere vigor antes de treinar.');return}
  const isCal=(kind==='pushup'||kind==='jacks'||kind==='plank'||kind==='situp');
  const w=isCal?GYM_WEIGHTS[0]:(GYM_WEIGHTS.find(x=>x.id===gymSelW)||GYM_WEIGHTS[0]);
  if(!isCal&&fatigue>=75&&w.id!=='w20'){showLog('<b>Fadiga Muscular alta!</b> Coma no Refeitório, durma ou use a <b>Crioterapia</b> antes de levantar cargas pesadas.');return}
  let gymB=null,bd=99;
  for(const b of built)if(b.t==='gym'){const d=Math.hypot(pos.x-b.x,pos.z-b.z);if(d<bd){bd=d;gymB=b}}
  closeCraft();paused=true;rid=false;inMech=false;
  const mode=(kind==='stam'||kind==='bike'||kind==='plank')?'hold':(kind==='agi')?'lr':'timing';
  const titles={str:'SUPINO MAGNÉTICO',stam:'ESTEIRA GRAVITACIONAL',agi:'SACO DE IMPACTO',squat:'AGACHAMENTO HIDRÁULICO',pullup:'BARRA FIXA ESPACIAL',bike:'BICICLETA GRAVITACIONAL',pushup:'FLEXÃO DE BRAÇO',jacks:'POLICHINELO',plank:'PRANCHA ABDOMINAL',situp:'ABDOMINAL'};
  gymMini={
    kind,mode,w,pos:mode==='hold'?.2:0,dir:1,spd:w.spd,reps:0,need:w.reps,holdNeed:4.2+w.mult*.45,holdProg:0,holding:false,
    targetSide:Math.random()<.5?-1:1,zStart:.35,zWidth:w.zw,title:`${titles[kind]} · ${w.n}`,b:gymB,t:0,pulse:0,side:1,
    savedX:pos.x,savedZ:pos.z,savedFp:firstPerson
  };
  firstPerson=false;
  $('gymov').style.display='flex';
  renderGymMini();
}
function renderGymMini(){
  if(!gymMini)return;
  const g=gymMini;
  let ctrlHtml='',progTxt='';
  if(g.mode==='hold'){
    progTxt=`Ritmo na Zona Verde: <b id="gymprog">${Math.min(100,Math.round(g.holdProg/g.holdNeed*100))}%</b>`;
    ctrlHtml=`<button style="flex:2;padding:14px;background:linear-gradient(180deg,#55ff99,#25cc6e);color:#001810;font-size:13.5px;touch-action:manipulation" onpointerdown="if(gymMini)gymMini.holding=true" onpointerup="if(gymMini)gymMini.holding=false" onpointerleave="if(gymMini)gymMini.holding=false" onpointercancel="if(gymMini)gymMini.holding=false">SEGURE PARA ACELERAR [ESPAÇO]</button>`;
  }else if(g.mode==='lr'){
    progTxt=`Combos Certos: <b>${g.reps}/${g.need}</b> · Acerte o lado: <b style="color:#55ff99">${g.targetSide<0?'ESQUERDA':'DIREITA'}</b>`;
    ctrlHtml=`<button style="flex:1;padding:14px;background:${g.targetSide<0?'#55ff99':'#1b2d47'};color:${g.targetSide<0?'#001810':'#cfe8ff'};font-size:13.5px;touch-action:manipulation" onclick="hitGymMini(-1)">ESQUERDA [A]</button>
              <button style="flex:1;padding:14px;background:${g.targetSide>0?'#55ff99':'#1b2d47'};color:${g.targetSide>0?'#001810':'#cfe8ff'};font-size:13.5px;touch-action:manipulation" onclick="hitGymMini(1)">DIREITA [D]</button>`;
  }else{
    progTxt=`Repetições: <b>${g.reps}/${g.need}</b> <small style="opacity:.75">(Erro = -1 rep!)</small>`;
    ctrlHtml=`<button style="flex:2;padding:14px;background:linear-gradient(180deg,#55ff99,#25cc6e);color:#001810;font-size:14px;touch-action:manipulation" onclick="hitGymMini(0)">FORÇA! [ESPAÇO / TOQUE]</button>`;
  }
  $('gymov').innerHTML=`<div class="gymbox">
    <b style="color:#4fd1ff;letter-spacing:1.2px;font-size:12px">${g.title}</b>
    <div style="font-size:12px;color:#ffd34a">${progTxt}</div>
    ${g.mode!=='lr'?`<div class="gymtrack"><div style="position:absolute;top:0;bottom:0;background:rgba(255,211,74,.22);left:${Math.max(0,(g.zStart-.09)*100)}%;width:${Math.min(100,(g.zWidth+.18)*100)}%"></div><div class="gymzone" style="left:${g.zStart*100}%;width:${g.zWidth*100}%"></div><div class="gymcur" id="gymcur" style="left:${g.pos*100}%"></div></div>`:''}
    <div style="display:flex;gap:8px;width:100%">
      ${ctrlHtml}
      <button style="flex:.7;padding:12px;background:#ff5a40;color:#fff" onclick="endGymMini(false)">Sair</button>
    </div>
  </div>`;
}
function hitGymMini(sidePick){
  if(!gymMini||gymMini.mode==='hold')return;
  const g=gymMini;
  let hit=false;
  if(g.mode==='lr'){
    hit=(sidePick===g.targetSide);
    if(hit){g.side=sidePick;g.targetSide=Math.random()<.5?-1:1}
  }else{
    hit=g.pos>=g.zStart&&g.pos<=(g.zStart+g.zWidth);
  }
  const nearHit=(g.mode==='timing'&&!hit&&g.pos>=(g.zStart-.09)&&g.pos<=(g.zStart+g.zWidth+.09));
  if(hit||nearHit){
    if(hit){g.reps++;g.spd+=.07;g.zStart=.14+Math.random()*(.72-g.zWidth);g.pulse=1}
    else{g.pulse=.5}
    if(g.w.id==='w250'&&hit)shake=Math.max(shake,.18);
    const fxCol=nearHit?0xffd34a:g.kind==='str'||g.kind==='squat'?0xc66bff:g.kind==='pullup'?0x55ff99:0xffaa33;
    snd(nearHit?480:g.kind==='agi'?240:720,.14,'sine',.12,nearHit?580:g.kind==='agi'?110:1240);
    burst(A.position.x,A.position.y+1.25,A.position.z,fxCol,nearHit?8:16,6.5);
    if(g.reps>=g.need){endGymMini(true);return}
    renderGymMini();
  }else{
    g.reps=Math.max(0,g.reps-1);
    en=Math.max(5,en-4);shake=Math.max(shake,.18);
    snd(130,.2,'sawtooth',.1,65);
    renderGymMini();
  }
}
function endGymMini(ok){
  const gm=gymMini;gymMini=null;$('gymov').style.display='none';paused=false;
  A.rotation.order='XYZ';A.rotation.set(0,0,0);legL.rotation.x=legR.rotation.x=legL.rotation.z=legR.rotation.z=armL.rotation.x=armR.rotation.x=armL.rotation.z=armR.rotation.z=0;
  if(gm){
    pos.x=gm.savedX;pos.z=gm.savedZ;firstPerson=!!gm.savedFp;
    if(gm.b&&gm.b.bagG)gm.b.bagG.rotation.x=0;
  }
  if(!ok||!gm)return;
  const w=gm.w,fatPen=fatigue>=75?.5:1,protMult=train2xT>0?2:1;
  const xpGain=Math.round(55*w.mult*protMult*fatPen);
  temp=Math.max(5,temp-14);en=Math.max(5,en-16);
  fatigue=Math.min(100,fatigue+w.fat);
  bodyFat=Math.max(0,bodyFat-(gm.kind==='jacks'?32:gm.kind==='stam'||gm.kind==='bike'?24:14));
  let ups=0;
  if(gm.kind==='str'||gm.kind==='pushup'){ups+=gainPhysXp('str',xpGain);physArms=Math.min(10,physArms+1)}
  else if(gm.kind==='stam'){ups+=gainPhysXp('stam',xpGain);physLegs=Math.min(10,physLegs+1)}
  else if(gm.kind==='agi'){ups+=gainPhysXp('agi',xpGain);physArms=Math.min(10,physArms+1)}
  else if(gm.kind==='squat'){ups+=gainPhysXp('str',Math.round(xpGain*.6))+gainPhysXp('agi',Math.round(xpGain*.6));gymBonus.jump=Math.min(5,gymBonus.jump+1);physLegs=Math.min(10,physLegs+2)}
  else if(gm.kind==='pullup'){ups+=gainPhysXp('str',Math.round(xpGain*.6))+gainPhysXp('stam',Math.round(xpGain*.6));gymBonus.climb=Math.min(5,gymBonus.climb+1);physArms=Math.min(10,physArms+1)}
  else if(gm.kind==='bike'){ups+=gainPhysXp('stam',Math.round(xpGain*.6))+gainPhysXp('agi',Math.round(xpGain*.6));gymBonus.enReg=Math.min(5,gymBonus.enReg+1);physLegs=Math.min(10,physLegs+1)}
  else if(gm.kind==='jacks'){ups+=gainPhysXp('agi',Math.round(xpGain*.7))+gainPhysXp('stam',Math.round(xpGain*.5));physLegs=Math.min(10,physLegs+1)}
  else if(gm.kind==='plank'||gm.kind==='situp'){ups+=gainPhysXp('stam',Math.round(xpGain*.6))+gainPhysXp('agi',Math.round(xpGain*.5));physCore=Math.min(10,physCore+2)}
  applyVegaPhysique();
  snd(840,.32,'sine',.14,1520);burst(pos.x,pos.y+1.4,pos.z,0x4fd1ff,26,8);
  showLog(`<b>Treino Concluído (+${xpGain} XP)!</b>${ups?' <span style="color:#55ff99">SUBIU DE NÍVEL!</span>':''} Físico Nv <b>${getPhysLv()}/10</b> · Fadiga: ${Math.round(fatigue)}%`);
}
// === AGARRAR E ARREMESSAR SOMBRAS (MECÂNICA DE FORÇA FÍSICA) ===
function grabThrowShadow(){
  if(!playing||paused||rid||inMech||scoutOn)return;
  if(physStr<1){showLog('Treine <b>Força</b> no Supino Magnético da Academia para agarrar e arremessar Sombras!');return}
  let tg=null,bd=4.2;
  for(const e of enemies)if(!e.userData.dead&&e.userData.ty!='b'&&e.userData.ty!='col'&&e.userData.ty!='sen'&&e.userData.ty!='esp'&&e.userData.ty!='tit'){
    const d=Math.hypot(e.position.x-pos.x,e.position.z-pos.z);if(d<bd){bd=d;tg=e}
  }
  if(!tg){showLog('Chegue perto de uma Sombra para agarrar e arremessar!');return}
  if(en<12&&buffA<=0){showLog('Energia insuficiente para o arremesso.');return}
  if(buffA<=0)en-=12;
  const tx=tg.position.x+fx*(10+physStr*2),tz=tg.position.z+fz*(10+physStr*2);
  const pwr=(6+physStr*3)*dmg*(foodBuffKind==='melee'?1.35:1);
  tg.position.set(tx,H(tx,tz),tz);tg.userData.hp-=pwr;tg.userData.fz=2.5;tg.userData.fl=1;
  snd(220,.25,'sawtooth',.14,520);burst(tx,H(tx,tz)+1,tz,0xffaa33,20,8);
  dmgPop(tx,H(tx,tz)+1.2,tz,'ARREMESSO! '+Math.round(pwr),'#ffd34a');
  if(tg.userData.hp<=0)killE(tg);
  for(const e2 of enemies)if(e2!==tg&&!e2.userData.dead&&Math.hypot(e2.position.x-tx,e2.position.z-tz)<4.2){
    e2.userData.hp-=pwr*.75;e2.userData.fz=2;dmgPop(e2.position.x,e2.position.y+1,e2.position.z,'IMPACTO!','#ff9a2e');
    if(e2.userData.hp<=0)killE(e2);
  }
}

// === DESENHOS DETALHADOS DE ITENS & INVENTÁRIO VISUAL HELIOS-9 (v26) ===
const ITEM_ART={
  w0:`<svg viewBox="0 0 64 64"><defs><linearGradient id="gw0" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4fd1ff"/><stop offset="100%" stop-color="#1b4f78"/></linearGradient></defs><rect x="10" y="22" width="34" height="13" rx="3" fill="#263547" stroke="#4fd1ff" stroke-width="2"/><rect x="44" y="24" width="12" height="8" rx="2" fill="#16202e" stroke="#7fe8ff" stroke-width="1.5"/><rect x="18" y="25" width="16" height="5" rx="2" fill="url(#gw0)"/><path d="M16 35 L12 50 L21 50 L24 35 Z" fill="#1d2836" stroke="#4fd1ff" stroke-width="1.5"/><circle cx="56" cy="28" r="3" fill="#7fe8ff"/></svg>`,
  w1:`<svg viewBox="0 0 64 64"><rect x="8" y="21" width="32" height="14" rx="3" fill="#2a3440" stroke="#ff9a2e" stroke-width="2"/><rect x="40" y="22" width="16" height="5" rx="1.5" fill="#1a222c" stroke="#ffaa44" stroke-width="1.5"/><rect x="40" y="29" width="16" height="5" rx="1.5" fill="#1a222c" stroke="#ffaa44" stroke-width="1.5"/><rect x="24" y="34" width="15" height="5" rx="2" fill="#d96b20"/><path d="M12 35 L7 49 L16 49 L20 35 Z" fill="#1d2530" stroke="#ff9a2e" stroke-width="1.5"/></svg>`,
  w2:`<svg viewBox="0 0 64 64"><rect x="6" y="26" width="34" height="9" rx="2" fill="#222e3c" stroke="#4fd1ff" stroke-width="1.8"/><rect x="40" y="28" width="20" height="4" rx="1" fill="#3a4b60" stroke="#7fe8ff" stroke-width="1.4"/><rect x="18" y="18" width="18" height="6" rx="2" fill="#15202e" stroke="#7fe8ff" stroke-width="1.6"/><circle cx="36" cy="21" r="2.5" fill="#7fe8ff"/><path d="M11 35 L7 48 L15 48 L18 35 Z" fill="#1a2430" stroke="#4fd1ff" stroke-width="1.5"/></svg>`,
  w3:`<svg viewBox="0 0 64 64"><rect x="10" y="22" width="32" height="13" rx="3" fill="#2f3742" stroke="#ff6a1a" stroke-width="2"/><rect x="42" y="24" width="10" height="9" rx="2" fill="#1e242c" stroke="#ff9a2e" stroke-width="1.5"/><rect x="16" y="35" width="20" height="10" rx="4" fill="#d9381e" stroke="#ffaa33" stroke-width="1.6"/><path d="M53 28 Q60 20 62 28 Q60 36 53 28 Z" fill="#ffdd44" stroke="#ff5500" stroke-width="1.5"/></svg>`,
  w4:`<svg viewBox="0 0 64 64"><rect x="10" y="23" width="26" height="13" rx="3" fill="#1f2d40" stroke="#00ffff" stroke-width="2"/><line x1="36" y1="29" x2="52" y2="29" stroke="#7fe8ff" stroke-width="3"/><ellipse cx="41" cy="29" rx="2.5" ry="7" fill="none" stroke="#00ffff" stroke-width="2"/><ellipse cx="47" cy="29" rx="2.5" ry="6" fill="none" stroke="#00ffff" stroke-width="2"/><circle cx="55" cy="29" r="5" fill="#cff8ff" stroke="#00ffff" stroke-width="2"/><path d="M15 36 L11 49 L19 49 L22 36 Z" fill="#182436" stroke="#00ffff" stroke-width="1.5"/></svg>`,
  w5:`<svg viewBox="0 0 64 64"><g transform="rotate(-38 32 32)"><rect x="8" y="28" width="16" height="8" rx="2" fill="#283444" stroke="#7fe8ff" stroke-width="1.8"/><rect x="23" y="26" width="4" height="12" rx="1" fill="#ffd34a"/><rect x="27" y="29" width="31" height="6" rx="3" fill="#e8fbff" stroke="#4fd1ff" stroke-width="2"/><line x1="29" y1="32" x2="56" y2="32" stroke="#ffffff" stroke-width="2"/></g></svg>`,
  w7:`<svg viewBox="0 0 64 64"><g transform="rotate(-35 32 32)"><rect x="29" y="18" width="6" height="36" rx="2" fill="#526478" stroke="#9ab0c8" stroke-width="1.5"/><rect x="14" y="10" width="36" height="16" rx="4" fill="#252c38" stroke="#c66bff" stroke-width="2.4"/><rect x="20" y="14" width="24" height="8" rx="2" fill="#ffd34a"/></g></svg>`,
  w8:`<svg viewBox="0 0 64 64"><rect x="7" y="21" width="30" height="16" rx="4" fill="#3a1c12" stroke="#ff7722" stroke-width="2"/><rect x="37" y="24" width="14" height="10" rx="2" fill="#26120c" stroke="#ffaa33" stroke-width="1.8"/><circle cx="53" cy="29" r="7" fill="#ffd34a" stroke="#ff5500" stroke-width="2.2"/><circle cx="53" cy="29" r="3" fill="#fff6cc"/><line x1="15" y1="25" x2="30" y2="25" stroke="#ffaa33" stroke-width="2"/><line x1="15" y1="33" x2="30" y2="33" stroke="#ff5500" stroke-width="2"/><path d="M13 37 L9 50 L18 50 L21 37 Z" fill="#2a1610" stroke="#ff7722" stroke-width="1.5"/></svg>`,
  w9:`<svg viewBox="0 0 64 64"><g transform="rotate(-40 32 32)"><rect x="29.5" y="18" width="5" height="38" rx="2" fill="#d9a432" stroke="#ffe699" stroke-width="1.2"/><polygon points="32,3 41,20 32,16 23,20" fill="#55ffdd" stroke="#c8fff5" stroke-width="1.8"/><circle cx="32" cy="22" r="5" fill="none" stroke="#ffd34a" stroke-width="2"/><circle cx="32" cy="22" r="2" fill="#55ffdd"/></g></svg>`,
  w10:`<svg viewBox="0 0 64 64"><rect x="6" y="20" width="28" height="18" rx="4" fill="#180a29" stroke="#d844ff" stroke-width="2"/><path d="M34 22 L46 18 L46 40 L34 36 Z" fill="#291245" stroke="#ffd34a" stroke-width="1.8"/><ellipse cx="52" cy="29" rx="7" ry="12" fill="#090212" stroke="#d844ff" stroke-width="2.2"/><ellipse cx="52" cy="29" rx="3.5" ry="7" fill="none" stroke="#ffd34a" stroke-width="1.6"/><circle cx="52" cy="29" r="2.2" fill="#55ffdd"/><path d="M12 38 L8 50 L17 50 L20 38 Z" fill="#140822" stroke="#d844ff" stroke-width="1.5"/></svg>`,
  w6:`<svg viewBox="0 0 64 64"><rect x="9" y="22" width="28" height="15" rx="4" fill="#1b122b" stroke="#d844ff" stroke-width="2"/><path d="M37 22 L48 19 M37 37 L48 40" stroke="#c66bff" stroke-width="2.5" stroke-linecap="round"/><circle cx="50" cy="29.5" r="7" fill="#070010" stroke="#ff55ff" stroke-width="2.2"/><ellipse cx="50" cy="29.5" rx="11" ry="4" fill="none" stroke="#e388ff" stroke-width="1.5"/></svg>`,
  o2:`<svg viewBox="0 0 64 64"><rect x="17" y="16" width="12" height="36" rx="6" fill="#1d6fa3" stroke="#4fd1ff" stroke-width="2"/><rect x="35" y="16" width="12" height="36" rx="6" fill="#1d6fa3" stroke="#4fd1ff" stroke-width="2"/><path d="M23 16 V11 H41 V16" fill="none" stroke="#9fe8ff" stroke-width="2.5"/><text x="32" y="38" font-size="11" font-weight="900" fill="#fff" text-anchor="middle">O2</text></svg>`,
  med:`<svg viewBox="0 0 64 64"><rect x="12" y="16" width="40" height="34" rx="6" fill="#243244" stroke="#ff5a78" stroke-width="2.2"/><path d="M25 16 V12 H39 V16" fill="none" stroke="#ff8fa3" stroke-width="2.5"/><rect x="29" y="24" width="6" height="18" rx="1.5" fill="#ff5a78"/><rect x="23" y="30" width="18" height="6" rx="1.5" fill="#ff5a78"/></svg>`,
  tonT:`<svg viewBox="0 0 64 64"><path d="M27 12 H37 V21 L47 45 Q49 51 42 51 H22 Q15 51 17 45 L27 21 Z" fill="#143d59" stroke="#66e0ff" stroke-width="2.2"/><path d="M20 38 H44 L46 46 Q47 49 42 49 H22 Q17 49 18 46 Z" fill="#4fd1ff"/><line x1="25" y1="12" x2="39" y2="12" stroke="#bff4ff" stroke-width="3"/></svg>`,
  tonA:`<svg viewBox="0 0 64 64"><path d="M27 12 H37 V21 L47 45 Q49 51 42 51 H22 Q15 51 17 45 L27 21 Z" fill="#47330d" stroke="#ffd34a" stroke-width="2.2"/><path d="M20 38 H44 L46 46 Q47 49 42 49 H22 Q17 49 18 46 Z" fill="#ffaa22"/><polygon points="33 25 27 35 32 35 30 44 38 33 33 33" fill="#fff3b0"/></svg>`,
  tonR:`<svg viewBox="0 0 64 64"><path d="M27 12 H37 V21 L47 45 Q49 51 42 51 H22 Q15 51 17 45 L27 21 Z" fill="#103d29" stroke="#55ff99" stroke-width="2.2"/><path d="M20 38 H44 L46 46 Q47 49 42 49 H22 Q17 49 18 46 Z" fill="#2bd979"/><path d="M32 27 V41 M25 34 H39" stroke="#eafff3" stroke-width="3" stroke-linecap="round"/></svg>`,
  gren:`<svg viewBox="0 0 64 64"><circle cx="32" cy="36" r="16" fill="#2a3542" stroke="#ff8844" stroke-width="2.2"/><rect x="27" y="14" width="10" height="7" rx="2" fill="#4d5b6e" stroke="#ffaa55" stroke-width="1.5"/><path d="M37 16 H44 V22" fill="none" stroke="#ffd34a" stroke-width="2"/><line x1="18" y1="36" x2="46" y2="36" stroke="#ff6b4a" stroke-width="2"/><line x1="32" y1="22" x2="32" y2="50" stroke="#ff6b4a" stroke-width="2"/></svg>`,
  iceG:`<svg viewBox="0 0 64 64"><circle cx="32" cy="36" r="16" fill="#183852" stroke="#7fe8ff" stroke-width="2.2"/><rect x="27" y="14" width="10" height="7" rx="2" fill="#3b5e7a" stroke="#bff4ff" stroke-width="1.5"/><path d="M32 25 V47 M22 36 H42 M25 29 L39 43 M39 29 L25 43" stroke="#bff4ff" stroke-width="2" stroke-linecap="round"/></svg>`,
  mine:`<svg viewBox="0 0 64 64"><ellipse cx="32" cy="38" rx="20" ry="10" fill="#283240" stroke="#ff5a40" stroke-width="2.2"/><circle cx="32" cy="34" r="6" fill="#ff3a30" stroke="#ffd34a" stroke-width="1.5"/><line x1="14" y1="30" x2="19" y2="33" stroke="#ff8844" stroke-width="2.2"/><line x1="50" y1="30" x2="45" y2="33" stroke="#ff8844" stroke-width="2.2"/></svg>`,
  bcn:`<svg viewBox="0 0 64 64"><rect x="24" y="38" width="16" height="14" rx="3" fill="#253548" stroke="#4fd1ff" stroke-width="2"/><line x1="32" y1="12" x2="32" y2="38" stroke="#7fe8ff" stroke-width="3"/><circle cx="32" cy="14" r="5" fill="#00ffff"/><path d="M21 20 Q32 10 43 20" fill="none" stroke="#4fd1ff" stroke-width="2"/></svg>`,
  scrap:`<svg viewBox="0 0 64 64"><polygon points="14,26 30,16 48,24 44,44 22,48 12,38" fill="#46505e" stroke="#b8c4d4" stroke-width="2"/><circle cx="32" cy="32" r="7" fill="#1f2733" stroke="#9aa8ba" stroke-width="2"/><line x1="20" y1="22" x2="42" y2="42" stroke="#7c8a9c" stroke-width="2"/></svg>`,
  cry:`<svg viewBox="0 0 64 64"><polygon points="32,10 46,26 36,54 24,54 18,28" fill="#7a2cbf" stroke="#e0aaff" stroke-width="2.2"/><polygon points="32,10 38,28 32,52 26,28" fill="#c77dff" opacity=".75"/></svg>`,
  steel:`<svg viewBox="0 0 64 64"><polygon points="14,34 32,22 50,30 50,40 32,50 14,42" fill="#5e6b7c" stroke="#ffaa66" stroke-width="2"/><polygon points="14,34 32,42 50,30 32,22" fill="#8898ad" stroke="#ffd399" stroke-width="1.5"/></svg>`,
  bio:`<svg viewBox="0 0 64 64"><path d="M18 46 C18 24 34 14 48 14 C48 30 38 46 18 46 Z" fill="#1f8a5b" stroke="#55ff99" stroke-width="2.2"/><path d="M18 46 L42 22" stroke="#a8ffd0" stroke-width="2" stroke-linecap="round"/></svg>`,
  met:`<svg viewBox="0 0 64 64"><polygon points="32,11 49,21 52,40 36,52 17,46 14,25" fill="#472318" stroke="#ff7722" stroke-width="2.2"/><circle cx="28" cy="29" r="4" fill="#ffaa33"/><circle cx="40" cy="37" r="3" fill="#ff5500"/></svg>`,
  dark:`<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="14" fill="#090014" stroke="#d844ff" stroke-width="2.5"/><ellipse cx="32" cy="32" rx="23" ry="8" transform="rotate(-22 32 32)" fill="none" stroke="#e388ff" stroke-width="2"/></svg>`,
  key:`<svg viewBox="0 0 64 64"><circle cx="22" cy="26" r="10" fill="none" stroke="#44ffee" stroke-width="3"/><line x1="31" y1="30" x2="50" y2="46" stroke="#44ffee" stroke-width="3" stroke-linecap="round"/><line x1="42" y1="39" x2="47" y2="34" stroke="#ffd34a" stroke-width="3"/><line x1="47" y1="44" x2="52" y2="39" stroke="#ffd34a" stroke-width="3"/></svg>`,
  arm:`<svg viewBox="0 0 64 64"><path d="M18 16 L32 11 L46 16 L49 32 L42 50 H22 L15 32 Z" fill="#2b3d54" stroke="#4fd1ff" stroke-width="2.2"/><path d="M24 22 H40 L37 36 H27 Z" fill="#4fd1ff" opacity=".45"/></svg>`,
  suit:`<svg viewBox="0 0 64 64"><circle cx="32" cy="22" r="11" fill="#2c3e54" stroke="#66e0ff" stroke-width="2"/><rect x="25" y="18" width="14" height="7" rx="3" fill="#ffd34a"/><path d="M18 50 L21 34 H43 L46 50 Z" fill="#243447" stroke="#55ff99" stroke-width="2"/></svg>`,
  jet:`<svg viewBox="0 0 64 64"><rect x="20" y="14" width="10" height="30" rx="4" fill="#3a4c63" stroke="#ffaa44" stroke-width="2"/><rect x="34" y="14" width="10" height="30" rx="4" fill="#3a4c63" stroke="#ffaa44" stroke-width="2"/><polygon points="22,44 25,54 28,44" fill="#ff7722"/><polygon points="36,44 39,54 42,44" fill="#ff7722"/></svg>`,
  fBurger:`<svg viewBox="0 0 64 64"><path d="M12 28 Q32 10 52 28 Z" fill="#e69a44" stroke="#7a4212" stroke-width="2"/><rect x="10" y="29" width="44" height="5" rx="2" fill="#44cc55"/><rect x="11" y="34" width="42" height="7" rx="3" fill="#6b2c16"/><rect x="12" y="41" width="40" height="8" rx="4" fill="#d98a38"/></svg>`,
  fPizza:`<svg viewBox="0 0 64 64"><polygon points="32,10 54,52 10,52" fill="#ffd34a" stroke="#c47a1b" stroke-width="2.5"/><path d="M10 52 Q32 58 54 52" stroke="#c47a1b" stroke-width="6" fill="none"/><circle cx="32" cy="30" r="4" fill="#e03a2b"/><circle cx="24" cy="43" r="4" fill="#e03a2b"/><circle cx="40" cy="42" r="4" fill="#e03a2b"/></svg>`,
  fSalad:`<svg viewBox="0 0 64 64"><path d="M12 32 H52 L46 50 H18 Z" fill="#2b3d52" stroke="#55ff99" stroke-width="2"/><circle cx="24" cy="28" r="8" fill="#38d977"/><circle cx="38" cy="27" r="9" fill="#22aa55"/><circle cx="31" cy="24" r="6" fill="#ff5a40"/></svg>`,
  fCoffee:`<svg viewBox="0 0 64 64"><rect x="16" y="22" width="26" height="28" rx="4" fill="#2a3646" stroke="#c89055" stroke-width="2.2"/><path d="M42 28 H49 Q52 28 52 34 Q52 40 49 40 H42" fill="none" stroke="#c89055" stroke-width="3"/><path d="M24 16 Q26 11 24 8 M32 16 Q34 11 32 8" stroke="#9ff8ff" stroke-width="2" fill="none"/></svg>`,
  fNoodle:`<svg viewBox="0 0 64 64"><path d="M12 30 H52 L46 50 H18 Z" fill="#36221c" stroke="#ff6622" stroke-width="2.2"/><path d="M16 28 Q24 22 32 28 Q40 22 48 28" stroke="#ffd34a" stroke-width="3.5" fill="none"/><line x1="20" y1="12" x2="48" y2="24" stroke="#dce8f5" stroke-width="2.5"/></svg>`,
  fSmoothie:`<svg viewBox="0 0 64 64"><polygon points="20,18 44,18 40,52 24,52" fill="#c66bff" stroke="#7fe8ff" stroke-width="2.2"/><line x1="36" y1="8" x2="32" y2="24" stroke="#55ff99" stroke-width="3"/></svg>`,
  fRation:`<svg viewBox="0 0 64 64"><rect x="12" y="18" width="40" height="28" rx="5" fill="#364252" stroke="#9ab0c8" stroke-width="2.2"/><rect x="12" y="28" width="40" height="8" fill="#2bd979"/><line x1="20" y1="22" x2="44" y2="22" stroke="#dce8f5" stroke-width="2"/></svg>`,
  fSoup:`<svg viewBox="0 0 64 64"><path d="M12 28 H52 L47 46 Q45 50 32 50 Q19 50 17 46 Z" fill="#243548" stroke="#66e0ff" stroke-width="2.2"/><ellipse cx="32" cy="28" rx="20" ry="6" fill="#38bdf8"/><rect x="24" y="25" width="6" height="5" rx="1" fill="#e0f7ff"/><rect x="35" y="26" width="5" height="4" rx="1" fill="#e0f7ff"/></svg>`,
  fBar:`<svg viewBox="0 0 64 64"><g transform="rotate(-24 32 32)"><rect x="10" y="23" width="44" height="18" rx="4" fill="#2b1e4a" stroke="#4fd1ff" stroke-width="2.2"/><polygon points="24,27 28,32 24,37 20,32" fill="#7fe8ff"/><polygon points="38,27 42,32 38,37 34,32" fill="#c66bff"/></g></svg>`,
  fShake:`<svg viewBox="0 0 64 64"><rect x="21" y="18" width="22" height="34" rx="5" fill="#283648" stroke="#ffaa44" stroke-width="2.2"/><rect x="19" y="13" width="26" height="6" rx="2" fill="#ff8822"/><rect x="25" y="26" width="14" height="18" rx="2" fill="#ffaa33" opacity=".85"/></svg>`,
  fBroth:`<svg viewBox="0 0 64 64"><path d="M13 29 H51 L46 46 Q44 50 32 50 Q20 50 18 46 Z" fill="#28183c" stroke="#c66bff" stroke-width="2.2"/><ellipse cx="32" cy="29" rx="19" ry="5.5" fill="#a855f7"/><path d="M25 20 Q28 14 25 10 M38 20 Q41 14 38 10" fill="none" stroke="#e9d5ff" stroke-width="2" stroke-linecap="round"/></svg>`,
  fStew:`<svg viewBox="0 0 64 64"><path d="M11 28 H53 L48 46 Q46 50 32 50 Q18 50 16 46 Z" fill="#3a1c14" stroke="#ff6a1a" stroke-width="2.2"/><ellipse cx="32" cy="28" rx="21" ry="6" fill="#ea580c"/><circle cx="26" cy="28" r="3" fill="#ffd34a"/><circle cx="37" cy="27" r="2.5" fill="#ffedd5"/></svg>`,
  fFeast:`<svg viewBox="0 0 64 64"><rect x="8" y="34" width="48" height="10" rx="4" fill="#3a4a5e" stroke="#ffd34a" stroke-width="2.2"/><circle cx="22" cy="28" r="7" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/><circle cx="34" cy="26" r="8" fill="#ff7722" stroke="#ffd34a" stroke-width="1.5"/><circle cx="45" cy="29" r="6" fill="#55ff99" stroke="#fff" stroke-width="1.5"/></svg>`
};
function vegaPaperDollSVG(suitCol){
  const isAp=(suitCol==='apollo'),sc=isAp?'#eef2f7':suitCol==='nova'?'#1f3458':(suitCol||'#f2f2f2');
  const wCol=['#4fd1ff','#ffaa33','#7fe8ff','#ff6a1a','#00ffff','#e8fbff','#d844ff'][wpn]||'#4fd1ff';
  return `<svg viewBox="0 0 140 190" style="width:128px;height:172px">
    <defs><radialGradient id="vglow" cx="50%" cy="45%" r="50%"><stop offset="0%" stop-color="#4fd1ff" stop-opacity=".28"/><stop offset="100%" stop-color="#4fd1ff" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="70" cy="96" rx="52" ry="74" fill="url(#vglow)"/>
    <!-- Mochila PLSS -->
    <rect x="46" y="54" width="48" height="44" rx="7" fill="#3b4c63" stroke="#4fd1ff" stroke-width="1.5"/>
    <line x1="88" y1="34" x2="88" y2="54" stroke="#8cb8dc" stroke-width="2.5"/>
    <circle cx="88" cy="32" r="3" fill="#55ff99"/>
    <!-- Pernas e Botas -->
    <rect x="52" y="106" width="14" height="48" rx="5" fill="${sc}" stroke="#243244" stroke-width="2"/>
    <rect x="74" y="106" width="14" height="48" rx="5" fill="${sc}" stroke="#243244" stroke-width="2"/>
    <rect x="49" y="148" width="18" height="12" rx="4" fill="#263344" stroke="#ff9a2e" stroke-width="1.6"/>
    <rect x="73" y="148" width="18" height="12" rx="4" fill="#263344" stroke="#ff9a2e" stroke-width="1.6"/>
    <!-- Tronco e Peitoral -->
    <rect x="48" y="56" width="44" height="52" rx="9" fill="${sc}" stroke="#243244" stroke-width="2.2"/>
    <rect x="54" y="64" width="32" height="22" rx="4" fill="#2b3b4e" stroke="#4fd1ff" stroke-width="1.4"/>
    <rect x="61" y="69" width="18" height="7" rx="2" fill="#0c192b"/>
    <circle cx="66" cy="72.5" r="2" fill="#4fd1ff"/>
    <circle cx="74" cy="72.5" r="2" fill="#55ff99"/>
    <rect x="48" y="96" width="44" height="8" rx="2" fill="#e8761f"/>
    <!-- Braços -->
    <rect x="33" y="60" width="13" height="42" rx="6" fill="${sc}" stroke="#243244" stroke-width="2"/>
    <rect x="94" y="60" width="13" height="42" rx="6" fill="${sc}" stroke="#243244" stroke-width="2"/>
    <circle cx="39.5" cy="62" r="7" fill="#e8761f"/>
    <circle cx="100.5" cy="62" r="7" fill="#e8761f"/>
    <!-- Arma Equipada na mão direita -->
    <rect x="92" y="88" width="26" height="9" rx="3" fill="#1e2a3a" stroke="${wCol}" stroke-width="2"/>
    <circle cx="118" cy="92.5" r="3" fill="${wCol}"/>
    <!-- Capacete e Viseira Dourada -->
    <circle cx="70" cy="34" r="21" fill="${sc}" stroke="#243244" stroke-width="2.2"/>
    <ellipse cx="70" cy="35" rx="15" ry="12" fill="#d99b26" stroke="#fff3b0" stroke-width="1.4"/>
    <ellipse cx="65" cy="31" rx="6" ry="3" fill="#ffffff" opacity=".45"/>
    <ellipse cx="70" cy="166" rx="34" ry="6" fill="rgba(79,209,255,.25)"/>
  </svg>`;
}

let invSelId='w0';
function getInventoryItems(){
  const list=[];
  const wData=[
    {id:'w0',wi:0,n:'Blaster de Plasma',art:'w0',rar:'common',cat:'Arma',d:'Pistola de plasma confiável com cadência equilibrada.',stat:`Dano: ${(1*dmg*(1+.2*sk.a)*(rs[1]?1.25:1)).toFixed(1)} · Munição: ${infAmmoT>0?'∞':ammo}`},
    {id:'w1',wi:1,n:'Escopeta de Plasma',art:'w1',rar:'rare',cat:'Arma',d:'Dispara 6 feixes em leque. Devastadora de perto.',stat:`Dano: ${(6*dmg*(1+.2*sk.a)).toFixed(1)} (6x) · Custo: 2 mun`},
    {id:'w2',wi:2,n:'Rifle de Precisão',art:'w2',rar:'epic',cat:'Arma',d:'Feixe perfurante de longa distância e altíssimo impacto.',stat:`Dano: ${(6*dmg*(1+.2*sk.a)).toFixed(1)} · Custo: 3 mun`},
    {id:'w3',wi:3,n:'Lança-Chamas',art:'w3',rar:'epic',cat:'Arma',d:'Queima grupos de Sombras usando energia do traje.',stat:`Dano contínuo de fogo · Usa Energia`},
    {id:'w4',wi:4,n:'Canhão Tesla',art:'w4',rar:'epic',cat:'Arma',d:'Arco elétrico que salta entre até 3 Sombras e paralisa.',stat:`Dano em cadeia (3 alvos) · Usa Energia`},
    {id:'w5',wi:5,n:'Sabre de Plasma',art:'w5',rar:'leg',cat:'Arma',d:'Lâmina corpo a corpo infinita que corta inimigos e rebate tiros!',stat:`Dano: ${(3.4*dmg*(1+.2*sk.a)).toFixed(1)} · Sem munição`},
    {id:'w6',wi:6,n:'Canhão de Buraco Negro',art:'w6',rar:'leg',cat:'Arma',d:'Lança uma singularidade que suga todas as Sombras e explode!',stat:`Dano em área colossal · Usa Energia`},
    {id:'w7',wi:7,n:'Martelo Gravitacional',art:'w7',rar:'leg',cat:'Arma',d:'Arma pesada que escala com sua Força e Braços da Academia e arremessa Sombras!',stat:`Dano: ${(5.2*dmg*(1+physStr*.22+physArms*.18)).toFixed(1)} · Sem munição`},
    {id:'w8',wi:8,n:'Canhão Solar Marciano',art:'w8',rar:'leg',cat:'Arma',d:'9ª Arma exclusiva de Marte! Lança esferas solares explosivas que incendeiam grupos inteiros.',stat:`Dano: ${(9.5*dmg*(1+.2*sk.a)).toFixed(1)} (Área) · Usa Energia`},
    {id:'w9',wi:9,n:'Lança Estelar de Aethel',art:'w9',rar:'leg',cat:'Arma',d:'10ª Arma Cósmica dos Arquitetos! Dispara feixes estelares perfurantes + Suprema Supernova de Aethel.',stat:`Dano: ${(11.5*dmg*(1+.2*sk.a)).toFixed(1)} (Perfurante) · Usa Energia`},
    {id:'w10',wi:10,n:'Canhão da Fenda Estelar',art:'w10',rar:'leg',cat:'Arma',d:'11ª Arma Suprema do Ato 5! Dispara feixes cósmicos teleguiados, perfurantes e explosivos + Suprema Colapso da Fenda!',stat:`Dano: ${(15*dmg*(1+.2*sk.a)).toFixed(1)} (Cósmico) · Usa Energia`}
  ];
  for(const w of wData)if(have[w.wi])list.push({...w,qty:1,eq:wpn===w.wi,act:'equip'});
  if(gren>0)list.push({id:'gren',n:'Granada Explosiva',art:'gren',rar:'rare',cat:'Explosivo',qty:gren,d:'Explosão em área de 5m. Use com [G] ou botão GRANADA.',stat:'Dano: 6 em área',act:'useGren'});
  if(ice>0)list.push({id:'iceG',n:'Granada de Gelo',art:'iceG',rar:'rare',cat:'Explosivo',qty:ice,d:'Congela Sombras em um raio de 7m por 5 segundos.',stat:'Congelamento: 5s',act:'useIce'});
  if(mineCnt>0)list.push({id:'mine',n:'Mina de Proximidade',art:'mine',rar:'rare',cat:'Defesa',qty:mineCnt,d:'Armadilha explosiva para proteger o perímetro da base.',stat:'Dano: 9 ao detonar',act:'useMine'});
  if(bcnCnt>0)list.push({id:'bcn',n:'Sinalizador GPS',art:'bcn',rar:'common',cat:'Tático',qty:bcnCnt,d:'Planta um farol luminoso marcado no Mapa Tático.',stat:'Alcance: Mapa inteiro',act:'useBcn'});
  if(tonT>0)list.push({id:'tonT',n:'Soro Térmico',art:'tonT',rar:'rare',cat:'Tônico',qty:tonT,d:'Restaura 100% da temperatura e dá imunidade ao frio por 45s.',stat:'Duração: 45s',act:'useTonT'});
  if(tonA>0)list.push({id:'tonA',n:'Adrenalina Neural',art:'tonA',rar:'epic',cat:'Tônico',qty:tonA,d:'+35% de velocidade e energia infinita por 20s.',stat:'Duração: 20s',act:'useTonA'});
  if(tonR>0)list.push({id:'tonR',n:'Nano-Reparo',art:'tonR',rar:'epic',cat:'Tônico',qty:tonR,d:'Regenera vida e repara estruturas próximas da base por 25s.',stat:'Duração: 25s',act:'useTonR'});
  for(const f of FOODS){const q=foodInv[f.id]||0;if(q>0)list.push({id:'food_'+f.id,fid:f.id,n:f.n,art:f.art,rar:f.id==='feast'?'leg':f.id==='stew'||f.id==='broth'?'epic':'rare',cat:'Alimento',qty:q,d:f.d,stat:`+${f.fome} Fome · +${f.en} Energia`,act:'eatFood'})}
  if(iceShard>0)list.push({id:'iceSh',n:'Gelo Puro',art:'iceG',rar:'rare',cat:'Ingrediente',qty:iceShard,d:'Colhido na Zona Congelada. Usado em Sopas e Caldos no Refeitório.',stat:'Ingrediente Culinário'});
  if(spice>0)list.push({id:'spice',n:'Especiaria Vulcânica',art:'flame',rar:'epic',cat:'Ingrediente',qty:spice,d:'Colhida na Fissura Vulcânica. Usada no Ensopado e Banquete.',stat:'Ingrediente Culinário'});
  if(nectar>0)list.push({id:'nectar',n:'Néctar de Cristal',art:'cry',rar:'epic',cat:'Ingrediente',qty:nectar,d:'Extraído na Cratera/Gravidade Instável para receitas avançadas.',stat:'Ingrediente Culinário'});
  if(totScrap()>0)list.push({id:'scrap',n:'Sucata Espacial',art:'scrap',rar:'common',cat:'Recurso',qty:totScrap(),d:'Material básico de fabricação e reparo na Bancada Helios-9.',stat:`Mochila: ${scrap} · Baú: ${stash.s}`});
  if(totCrys()>0)list.push({id:'cry',n:'Cristal de Kerberos',art:'cry',rar:'rare',cat:'Recurso',qty:totCrys(),d:'Cristal energético usado em armas avançadas, torres e melhorias.',stat:`Mochila: ${crys} · Baú: ${stash.c}`});
  if(steel>0)list.push({id:'steel',n:'Aço Lunar Forjado',art:'steel',rar:'rare',cat:'Recurso',qty:steel,d:'Liga metálica extraída de veios de ferro para blindagens.',stat:'Uso: Armaduras e Mk3/Mk4'});
  if(bio>0)list.push({id:'bio',n:'Biomassa Lunar',art:'bio',rar:'rare',cat:'Recurso',qty:bio,d:'Colhida de plantas cristalinas e da Estufa para sintetizar Tônicos.',stat:'Uso: Tônicos e Chips'});
  if(meteorOre>0)list.push({id:'met',n:'Fragmento de Meteorito',art:'met',rar:'leg',cat:'Recurso Raro',qty:meteorOre,d:'Minério meteórico raro para forjar Blaster Mk4 ou Munição Infinita.',stat:'Raridade: Lendária'});
  if(darkMatter>0)list.push({id:'dark',n:'Matéria Escura',art:'dark',rar:'leg',cat:'Recurso Raro',qty:darkMatter,d:'Substância anômala da Dimensão do Pulso e Eclipses.',stat:'Uso: Canhão de Buraco Negro'});
  if(keys3>0)list.push({id:'key',n:'Chave da Cratera',art:'key',rar:'leg',cat:'Missão',qty:keys3,d:'Chave cristalina que sela o acesso ao coração da cratera.',stat:`Progresso: ${keys3}/3 chaves`});
  return list;
}
function invAction(id){
  const list=getInventoryItems(),it=list.find(x=>x.id===id);if(!it)return;
  if(it.act==='equip'){
    wpn=it.wi;snd(680,.1,'sine',.09,1080);
    renderInventory();
    showLog(`<b>Arma equipada:</b> ${it.n}`);
  }else if(it.act==='useGren'){closeCraft();throwG()}
  else if(it.act==='useIce'){closeCraft();throwI()}
  else if(it.act==='useMine'){closeCraft();plantMine()}
  else if(it.act==='useBcn'){closeCraft();plantBeacon()}
  else if(it.act==='useTonT'){useTonic('T');renderInventory()}
  else if(it.act==='useTonA'){useTonic('A');renderInventory()}
  else if(it.act==='useTonR'){useTonic('R');renderInventory()}
  else if(it.act==='eatFood'){eatFood(it.fid,false);renderInventory()}
}
function openInventory(){
  if(!playing||cardOpen||takeoff)return;
  if(sysOpen){closeCraft();return}
  openSysUI(renderInventory);
}
let invCat='all';
function renderInventory(){
  const allList=getInventoryItems();
  const catMatch=(it)=>{
    if(invCat==='all')return true;
    if(invCat==='wpn')return it.act==='equip'||it.cat==='Arma';
    if(invCat==='use')return it.cat==='Explosivo'||it.cat==='Tônico'||it.cat==='Comida'||it.cat==='Consumível'||(it.act&&it.act!=='equip');
    if(invCat==='res')return it.cat==='Recurso'||it.cat==='Minério'||it.cat==='Peixe';
    if(invCat==='rel')return it.cat==='Relíquia'||it.rar==='leg'||it.rar==='epic';
    return true;
  };
  const list=allList.filter(catMatch);
  if(!list.some(x=>x.id===invSelId))invSelId=list[0]?list[0].id:(allList[0]?allList[0].id:'w0');
  const sel=list.find(x=>x.id===invSelId)||allList.find(x=>x.id===invSelId)||allList[0];
  const defPct=Math.round((1-arm*(1-.12*rk.shd))*100);
  const dmgTot=(dmg*(1+.2*sk.a)*(rs[1]?1.25:1)*(1+.25*rk.ovr)*(relics.bal?1.15:1)).toFixed(1);
  const spdTot=Math.round(spdM*(1+.12*rk.gho)*(ecoAura?1.2:1)*100);
  const rh=`<span class="rchip" style="color:#ffd34a">${IC.cr}${SV.cr}<small>LM</small></span><span class="rchip" style="color:#7fe8ff">${IC.ne}${SV.ne||0}<small>NE</small></span><span class="rchip">${IC.wpn}${WP[wpn]}<small>EM USO</small></span>`;
  const invTabsHtml=[['all','Tudo'],['wpn','Armas'],['use','Itens'],['res','Recursos'],['rel','Raros']].map(([k,lb])=>`<button class="invtab ${invCat===k?'on':''}" onclick="invCat='${k}';renderInventory()">${lb}</button>`).join('');

  const gridHtml=list.length?list.map(it=>{
    const rarCls=it.rar==='leg'?'rar-leg':it.rar==='epic'?'rar-epic':'';
    return `<div class="islot ${it.id===invSelId?'sel':''} ${it.eq?'eq':''} ${rarCls}" onclick="if(invSelId==='${it.id}'){invAction('${it.id}');}else{invSelId='${it.id}';snd(520,.04,'sine',.035,700);renderInventory();}">
      ${it.eq?'<span class="ieq">ATIVO</span>':''}
      ${ITEM_ART[it.art]||ITEM_ART.scrap}
      <span class="inm">${it.n}</span>
      ${it.qty>1||it.cat==='Recurso'||it.cat==='Explosivo'||it.cat==='Tônico'?`<span class="iqty">x${it.qty}</span>`:''}
    </div>`;
  }).join(''):'<div style="grid-column:1/-1;padding:18px;text-align:center;color:#7e92a6;font-family:var(--mono);font-size:11px">NENHUM ITEM NESTA CATEGORIA</div>';

  const armName=leviArmor?'Armadura Leviatã':arm<.5?'Arm. Reforçada':arm<1?'Arm. Tática':'Traje Padrão';
  const envName=relics.solar?'Núcleo Solar':relics.ice?'Coração Gélido':thr<1?'Traje Térmico':radS?'Anti-Radiação':'Padrão';
  const mobName=relics.grav?'Salto Duplo':ecoAura?'Aura do Eco':'Jetpack Mk1';

  let actBtn='';
  if(sel){
    if(sel.act==='equip'){
      actBtn=sel.eq
        ?`<button class="bfab" disabled>${IC.chk} ARMA EQUIPADA</button>`
        :`<button class="bfab" onclick="invAction('${sel.id}')">${IC.wpn} EQUIPAR ARMA</button>`;
    }else if(sel.act){
      actBtn=`<button class="bfab" style="background:linear-gradient(180deg,#ffd34a,#ff9a2e)" onclick="invAction('${sel.id}')">${IC.chk} USAR ITEM</button>`;
    }
  }

  $('sysui').innerHTML=sysHead('INVENTÁRIO & EQUIPAMENTOS','ENG. VEGA · SELECIONE UMA ARMA PARA EQUIPAR OU ITEM PARA USAR','part','#ffd34a',rh)+
  `<div class="sbody"><div class="invwrap">
    <div class="invpanel inv-bag">
      <div class="invsec"><span>Compartimento EVA</span><span>${list.length}/${allList.length} itens</span></div>
      <div class="invtabs">${invTabsHtml}</div>
      <div class="invgrid">${gridHtml}</div>
    </div>
    <div class="invpanel inv-vega">
      <div class="invsec"><span>Eng. Vega</span><span>Nível ${threatLv()}</span></div>
      <div class="vegastage">
        <div class="eqcol">
          <div class="eqslot on" onclick="invSelId='w${wpn}';renderInventory()">${ITEM_ART['w'+wpn]}<small>${WP[wpn].split(' ')[0]}</small></div>
          <div class="eqslot ${arm<1?'on':''}">${ITEM_ART.arm}<small>${armName}</small></div>
        </div>
        <div class="vfigure">${vegaPaperDollSVG(SV.eq)}</div>
        <div class="eqcol">
          <div class="eqslot ${thr<1||radS||relics.ice||relics.solar?'on':''}">${ITEM_ART.suit}<small>${envName}</small></div>
          <div class="eqslot ${relics.grav||ecoAura?'on':''}">${ITEM_ART.jet}<small>${mobName}</small></div>
        </div>
      </div>
      <div class="vstats">
        <div class="vstat"><div class="vstat-row"><span>VIDA</span><b style="color:#e86470">${Math.round(hp)}/100</b></div><div class="vstat-bar"><i style="width:${Math.min(100,hp)}%;background:#e86470"></i></div></div>
        <div class="vstat"><div class="vstat-row"><span>O₂</span><b style="color:#78b8d6">${Math.round(o2)}/${maxO2}</b></div><div class="vstat-bar"><i style="width:${Math.min(100,o2/maxO2*100)}%;background:#78b8d6"></i></div></div>
        <div class="vstat"><div class="vstat-row"><span>POTÊNCIA</span><b style="color:#f0a14b">x${dmgTot}</b></div><div class="vstat-bar"><i style="width:${Math.min(100,dmgTot*25)}%;background:#f0a14b"></i></div></div>
        <div class="vstat"><div class="vstat-row"><span>DEFESA</span><b style="color:#4cd97b">${defPct}%</b></div><div class="vstat-bar"><i style="width:${Math.min(100,defPct)}%;background:#4cd97b"></i></div></div>
        <div class="vstat"><div class="vstat-row"><span>VELOC.</span><b style="color:#9fc6de">${spdTot}%</b></div><div class="vstat-bar"><i style="width:${Math.min(100,spdTot/1.6)}%;background:#9fc6de"></i></div></div>
        <div class="vstat"><div class="vstat-row"><span>MUNIÇÃO</span><b style="color:#e89b32">${infAmmoT>0?'∞':ammo}</b></div><div class="vstat-bar"><i style="width:${infAmmoT>0?100:Math.min(100,ammo)}%;background:#e89b32"></i></div></div>
      </div>
    </div>
    <div class="invpanel inv-insp" style="display:flex;flex-direction:column">
      <div class="invsec"><span>Inspeção do Item</span><span>${sel?sel.cat:''}</span></div>
      ${sel?`
        <div class="iprev">${ITEM_ART[sel.art]||ITEM_ART.scrap}</div>
        <h3 class="bd-name">${sel.n}</h3>
        <p class="bd-desc" style="margin:6px 0">${sel.d}</p>
        <div class="bd-stat" style="margin-bottom:10px">${sel.stat}</div>
        ${actBtn}
      `:''}
    </div>
  </div></div>`;
}

let shopTab='feat';
function shopSuitSVG(col){
  if(col==='magma'||col==='cryo'||col==='pulse'){
    const p=col==='magma'?{b:'#1b1516',a:'#ff5511',g:'#ffbb33'}:col==='cryo'?{b:'#e8f6ff',a:'#1b6ea8',g:'#7fe8ff'}:{b:'#160a26',a:'#b822ff',g:'#eeb0ff'};
    return `<svg viewBox="0 0 80 96">
      <circle cx="40" cy="48" r="26" fill="none" stroke="${p.g}" stroke-width="2" stroke-dasharray="6 4" opacity=".6"/>
      <rect x="20" y="30" width="40" height="36" rx="6" fill="${p.b}" stroke="${p.a}" stroke-width="2"/>
      <circle cx="40" cy="21" r="13" fill="${p.b}" stroke="${p.a}" stroke-width="2"/>
      <ellipse cx="40" cy="21" rx="9" ry="6.5" fill="${p.g}"/>
      <polygon points="40,40 46,48 40,56 34,48" fill="${p.g}"/>
      <rect x="13" y="38" width="9" height="24" rx="4" fill="${p.b}" stroke="${p.a}" stroke-width="1.8"/>
      <rect x="58" y="38" width="9" height="24" rx="4" fill="${p.b}" stroke="${p.a}" stroke-width="1.8"/>
      <rect x="27" y="66" width="11" height="22" rx="4" fill="${p.b}" stroke="${p.a}" stroke-width="1.8"/>
      <rect x="42" y="66" width="11" height="22" rx="4" fill="${p.b}" stroke="${p.a}" stroke-width="1.8"/>
    </svg>`;
  }
  if(col==='apollo'){
    return `<svg viewBox="0 0 80 96">
      <rect x="18" y="28" width="44" height="36" rx="5" fill="#dfe5ec" stroke="#2a3646" stroke-width="2"/>
      <rect x="20" y="30" width="40" height="5" fill="#c92a2a"/>
      <circle cx="40" cy="21" r="13" fill="#f0f3f7" stroke="#243244" stroke-width="2"/>
      <rect x="37" y="7" width="6" height="5" rx="1" fill="#c92a2a"/>
      <ellipse cx="40" cy="21" rx="9" ry="7" fill="#ffc233" stroke="#8a5600" stroke-width="1.4"/>
      <ellipse cx="37" cy="18" rx="3" ry="2" fill="#fff7d6" opacity=".7"/>
      <rect x="24" y="36" width="32" height="30" rx="6" fill="#f0f3f7" stroke="#243244" stroke-width="2"/>
      <rect x="30" y="40" width="20" height="14" rx="2.5" fill="#e2e8f0" stroke="#36465a" stroke-width="1.4"/>
      <rect x="33" y="42" width="14" height="5" rx="1" fill="#1b2430"/>
      <circle cx="34" cy="51" r="1.8" fill="#c92a2a"/><circle cx="40" cy="51" r="1.8" fill="#1b4f9c"/><circle cx="46" cy="51" r="1.8" fill="#4cd97b"/>
      <rect x="13" y="39" width="10" height="24" rx="4" fill="#f0f3f7" stroke="#243244" stroke-width="1.8"/>
      <rect x="57" y="39" width="10" height="24" rx="4" fill="#f0f3f7" stroke="#243244" stroke-width="1.8"/>
      <rect x="13" y="43" width="10" height="3.5" fill="#c92a2a"/><rect x="57" y="43" width="10" height="3.5" fill="#c92a2a"/>
      <rect x="13" y="57" width="10" height="3" fill="#1b4f9c"/><rect x="57" y="57" width="10" height="3" fill="#c92a2a"/>
      <rect x="26" y="66" width="12" height="22" rx="4" fill="#e8edf3" stroke="#243244" stroke-width="1.8"/>
      <rect x="42" y="66" width="12" height="22" rx="4" fill="#e8edf3" stroke="#243244" stroke-width="1.8"/>
      <rect x="25" y="84" width="14" height="6" rx="2" fill="#3a4554"/><rect x="41" y="84" width="14" height="6" rx="2" fill="#3a4554"/>
    </svg>`;
  }
  if(col==='nova'){
    return `<svg viewBox="0 0 80 96">
      <polygon points="18,34 62,34 68,86 12,86" fill="#101b30" stroke="#f5b942" stroke-width="1.6"/>
      <circle cx="40" cy="44" r="22" fill="none" stroke="#c66bff" stroke-width="1.6" stroke-dasharray="4 3" opacity=".8"/>
      <circle cx="40" cy="21" r="13" fill="#15223a" stroke="#f5b942" stroke-width="2"/>
      <polygon points="40,4 44,12 36,12" fill="#f5b942"/>
      <ellipse cx="40" cy="21" rx="9" ry="6.5" fill="#4fd1ff" stroke="#ffffff" stroke-width="1.2"/>
      <rect x="24" y="36" width="32" height="29" rx="5" fill="#1c2d4a" stroke="#f5b942" stroke-width="1.8"/>
      <polygon points="40,42 46,49 40,56 34,49" fill="#4fd1ff" stroke="#f5b942" stroke-width="1.2"/>
      <rect x="24" y="59" width="32" height="5" fill="#f5b942"/>
      <rect x="11" y="36" width="12" height="8" rx="2" fill="#15223a" stroke="#f5b942" stroke-width="1.5"/>
      <rect x="57" y="36" width="12" height="8" rx="2" fill="#15223a" stroke="#f5b942" stroke-width="1.5"/>
      <rect x="13" y="44" width="9" height="19" rx="3" fill="#15223a" stroke="#4fd1ff" stroke-width="1.2"/>
      <rect x="58" y="44" width="9" height="19" rx="3" fill="#15223a" stroke="#4fd1ff" stroke-width="1.2"/>
      <rect x="26" y="65" width="12" height="22" rx="4" fill="#15223a" stroke="#f5b942" stroke-width="1.4"/>
      <rect x="42" y="65" width="12" height="22" rx="4" fill="#15223a" stroke="#f5b942" stroke-width="1.4"/>
      <rect x="25" y="84" width="14" height="5" rx="2" fill="#4fd1ff"/><rect x="41" y="84" width="14" height="5" rx="2" fill="#4fd1ff"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 64 64"><circle cx="32" cy="18" r="10" fill="${col}" stroke="#243244" stroke-width="2"/><ellipse cx="32" cy="18" rx="7" ry="5" fill="#d99b26"/><rect x="21" y="29" width="22" height="24" rx="5" fill="${col}" stroke="#243244" stroke-width="2"/><rect x="25" y="34" width="14" height="8" rx="2" fill="#2b3b4e"/></svg>`;
}
function curChipsHtml(){
  return `<span class="rchip" style="border-color:rgba(255,211,74,.45);color:#ffd34a">${IC.cr}${SV.cr}<small>LM</small></span>`+
         `<span class="rchip" style="border-color:rgba(79,209,255,.5);color:#7fe8ff">${IC.ne}${SV.ne||0}<small>NE</small></span>`;
}
function updMenuCurrencyBtns(){
  updMenuBadges();
  if($('shopb_sub'))$('shopb_sub').textContent=`${SV.cr} LM`;
  if($('passb_sub'))$('passb_sub').textContent=`NV ${getPassLv()}`;
  if($('lb_cr'))$('lb_cr').textContent=SV.cr||0;
  if($('lb_ne'))$('lb_ne').textContent=SV.ne||0;
  if($('lb_nick'))$('lb_nick').textContent=(SV.nick||'Eng. Vega').slice(0,14);
  if(typeof renderOvKits==='function')renderOvKits();
}
function getDailySeed(){
  const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
}
function renderShop(){
  const shArt={o2:'o2',am:'w0',gr:'gren',sc:'scrap',sp:'jet',ar:'arm',ul:'w6',jt:'jet',mn:'steel'};
  const tabs=[['feat','Destaque'],['up','Melhorias'],['skins','Skins & Veículos'],['mastery','Maestria'],['collections','Coleções'],['meteors','Meteoros'],['packs','Pacotes & Troca']];
  const tabHtml=`<div class="sh-tabs">${tabs.map(([k,lb])=>`<button class="sh-tab ${shopTab===k?'on':''}" onclick="shopTab='${k}';renderShop()">${lb}</button>`).join('')}<button class="sh-tab" style="background:#26143d;border-color:#d594ff;color:#f0d6ff" onclick="shopX();if(typeof openWardrobe==='function')openWardrobe()">ARMÁRIO 3D</button><button class="sh-tab" style="background:#1c2a42;border-color:#4fd1ff;color:#9ff8ff" onclick="renderPass()">${IC.ne} PASSE (Nv ${getPassLv()})</button></div>`;
  let body='';
  if(shopTab==='feat'){
    const apIdx=SK.findIndex(x=>x[0]==='apollo');
    const ap=SK[apIdx],apOwn=SV.sk.includes('apollo'),apEq=SV.eq==='apollo',apAvail=isApolloAvailable();
    const apOk=apOwn||(apAvail&&(SV.ne||0)>=ap[2]);
    const featBanner=`<div class="sh-feat">
      <div class="sh-feat-art">${shopSuitSVG('apollo')}</div>
      <div style="text-align:left">
        <span class="sh-badge">EXCLUSIVO PRÉ-EVENTO · ATÉ 18/12</span>
        <div style="font-size:16px;font-weight:900;color:#eef4fa;letter-spacing:.6px">${ap[1]}</div>
        <div style="font-size:11.5px;color:#b2c4d6;line-height:1.4;margin-top:3px">${ap[4]}</div>
        <div style="margin-top:6px;font-family:var(--mono);font-size:11px;color:#7fe8ff">${apOwn?'✔ Já está no seu armário permanente!':apAvail?`Preço especial: ${IC.ne} <b>${ap[2]} Núcleos Estelares</b>`:'Oferta encerrada (após 18/12)'}</div>
      </div>
      <div class="sh-feat-cta">
        <button style="width:100%;padding:11px 16px;background:${apEq?'#233040':apOwn?'#4cd97b':'#d9822b'};color:${apEq?'#8fa3b8':'#0c1208'}" ${apOk&&!apEq?'':'disabled'} onclick="skin(${apIdx})">${apEq?IC.chk+' EQUIPADO':apOwn?'EQUIPAR TRAJE':apAvail?IC.ne+' '+ap[2]+' NE':'INDISPONÍVEL'}</button>
      </div>
    </div>`;
    // 3 Ofertas Rotativas do Dia (25% OFF)
    const sd=getDailySeed(),i1=sd%SH.length,i2=(sd+3)%SH.length;
    const skPool=SK.map((k,j)=>({k,j})).filter(o=>o.k[0]!=='#f2f2f2'&&o.k[0]!=='apollo'&&o.k[0]!=='nova');
    const skPick=skPool[sd%skPool.length];
    const mkUpOffer=(idx)=>{
      const s=SH[idx],l=SV.up[s[0]]||0,fullC=s[3]*(l+1),c=Math.max(10,Math.floor(fullC*.75)),mx=l>=s[4],ok=!mx&&SV.cr>=c;
      return `<div class="scard ${mx?'dn':ok?'ok':''}">
        <div><span class="sh-badge disc">-25% HOJE</span><div class="sh"><b>${s[1]}</b><span class="btag ${mx?'dn':ok?'ok':'lk'}">Nv ${l}/${s[4]}</span></div><small>${s[2]}</small></div>
        <button style="width:100%;padding:8px;font-size:11.5px" ${ok?'':'disabled'} onclick="buy(${idx},${c})">${mx?IC.chk+' Nível Máximo':IC.cr+' '+c+' LM (era '+fullC+')'}</button>
      </div>`;
    };
    const skO=skPick.k,skOwn=SV.sk.includes(skO[0]),skEq=SV.eq===skO[0],skDisc=Math.max(5,Math.floor(skO[2]*.75));
    const skOk=skOwn||(skO[3]==='ne'?(SV.ne||0)>=skDisc:SV.cr>=skDisc);
    body=featBanner+`<div class="ssec"><span>Ofertas do Dia (-25%)</span><span style="opacity:.7">Renova todo dia</span></div><div class="sgrid">`+
      mkUpOffer(i1)+mkUpOffer(i2)+
      `<div class="scard ${skEq?'dn':skOwn?'ok':''}">
        <div><span class="sh-badge disc">-25% HOJE</span><div style="display:flex;gap:8px;align-items:center;margin-top:4px"><div class="shopart" style="width:44px;height:44px;border-color:${skO[0]}">${shopSuitSVG(skO[0])}</div><div><b>${skO[1]}</b><small>${skO[4]}</small></div></div></div>
        <button style="width:100%;padding:8px;font-size:11.5px" ${skOk&&!skEq?'':'disabled'} onclick="skin(${skPick.j},${skDisc})">${skEq?IC.chk+' Equipado':skOwn?'Equipar Skin':(skO[3]==='ne'?IC.ne+' '+skDisc+' NE':IC.cr+' '+skDisc+' LM')}</button>
      </div></div>`;
  }else if(shopTab==='up'){
    body=`<div class="ssec"><span>Melhorias Permanentes do Traje</span><span style="opacity:.7">Pago com Lúmens (LM)</span></div><div class="sgrid">`+
    SH.map((s,i)=>{
      const l=SV.up[s[0]]||0,c=s[3]*(l+1),mx=l>=s[4],ok=!mx&&SV.cr>=c;
      const pips=Array.from({length:s[4]},(_,k)=>`<i class="pip ${k<l?'on':''}"></i>`).join('');
      return `<div class="scard ${mx?'dn':ok?'ok':''}">
        <div style="display:flex;gap:10px;align-items:center">
          <div class="shopart">${ITEM_ART[shArt[s[0]]||'suit']}</div>
          <div style="flex:1;min-width:0"><div class="sh"><b>${s[1]}</b><span class="btag ${mx?'dn':ok?'ok':'lk'}">Nv ${l}/${s[4]}</span></div><small>${s[2]}</small><div class="pips">${pips}</div></div>
        </div>
        <button style="width:100%;padding:8px;font-size:12px;margin-top:2px" ${ok?'':'disabled'} onclick="buy(${i})">${mx?IC.chk+' Nível Máximo':IC.cr+' Comprar ('+c+' LM)'}</button>
      </div>`;
    }).join('')+`</div>`;
  }else if(shopTab==='skins'){
    body=`<div class="ssec"><span>Skins do Traje Espacial</span><span style="opacity:.7">${SV.sk.length}/${SK.length} desbloqueadas</span></div><div class="sgrid">`+
    SK.map((k,j)=>{
      if(k[0]==='apollo'&&!isApolloAvailable())return '';
      const own=SV.sk.includes(k[0]),eq=SV.eq===k[0],curType=k[3]||'cr';
      const isPassOnly=curType==='pass';
      const ok=own||(!isPassOnly&&(curType==='ne'?(SV.ne||0)>=k[2]:SV.cr>=k[2]));
      const priceTag=eq?'Em uso':own?'Sua':isPassOnly?'Passe Nv 20':(k[2]+(curType==='ne'?' NE':' LM'));
      return `<div class="scard ${eq?'dn':own?'ok':''}" style="${k[0]==='apollo'?'border-color:#d9822b':''}">
        <div style="display:flex;gap:10px;align-items:center">
          <div class="shopart" style="border-color:${k[0].startsWith('#')?k[0]:'#d9822b'}">${shopSuitSVG(k[0])}</div>
          <div style="flex:1;min-width:0"><div class="sh"><b>${k[1]}</b><span class="btag ${eq?'dn':own?'ok':'lk'}">${priceTag}</span></div><small>${k[4]||'Visual exclusivo para a Eng. Vega.'}</small></div>
        </div>
        <button style="width:100%;padding:8px;font-size:12px" ${ok&&!eq?'':'disabled'} onclick="skin(${j})">${eq?IC.chk+' Equipado':own?'Equipar Skin':isPassOnly?'Exclusivo Passe Elite Nv 20':(curType==='ne'?IC.ne:IC.cr)+' Desbloquear ('+k[2]+(curType==='ne'?' NE)':' LM)')}</button>
      </div>`;
    }).join('')+`</div>
    <div class="ssec" style="margin-top:14px"><span>Skins de Armas Exclusivas (Passe Beta · até 18/12)</span><span style="opacity:.7">${(SV.wsk||[]).length}/${WSK.length} desbloqueadas</span></div>
    <div class="sgrid">`+
    WSK.map(sk=>{
      const own=(SV.wsk||[]).includes(sk.id),eq=getWpnSkin(sk.wpn)===sk.id;
      return `<div class="scard ${eq?'dn':own?'ok':''}" style="border-color:${own?sk.col:'#263344'}">
        <div>
          <div class="sh"><b style="color:${sk.col}">${IC.wpn} ${sk.name}</b><span class="btag ${eq?'dn':own?'ok':'lk'}">${eq?'Equipada':own?'Sua':'Passe Nv '+sk.lv}</span></div>
          <small style="color:#8fa3b8;font-family:var(--mono);font-size:10px;margin-top:2px">${sk.line.toUpperCase()} · ${WP[sk.wpn]}</small>
          <small>${sk.desc}</small>
        </div>
        <button style="width:100%;padding:8px;font-size:11.5px;background:${eq?'#233040':own?sk.col:'#1a222d'};color:${eq?'#8fa3b8':own?'#081018':'#6f8296'}" ${own?'':'disabled'} onclick="equipWpnSkin('${sk.id}')">${eq?IC.chk+' Equipada (clique p/ padrão)':own?'Equipar Skin na Arma':'Desbloqueie no Passe Beta Nv '+sk.lv}</button>
      </div>`;
    }).join('')+`</div>
    <div class="ssec" style="margin-top:14px"><span>Skins de Veículos (Rover · Mech TITÃ-9 · Hoverbike)</span><span style="opacity:.7">${(SV.vsk||['helios']).length}/${VSK.length} desbloqueadas</span></div>
    <div class="sgrid">`+
    VSK.map((vk,vi)=>{
      SV.vsk=SV.vsk||['helios'];
      const own=SV.vsk.includes(vk.id),eq=(SV.veq||'helios')===vk.id;
      const isPass=vk.cur==='pass',isMyth=vk.cur==='myth';
      const apBlocked=(vk.id==='apollo_nasa'&&!isApolloAvailable());
      const ok=own||(!isPass&&!isMyth&&!apBlocked&&(vk.cur==='ne'?(SV.ne||0)>=vk.price:SV.cr>=vk.price));
      const tag=eq?'Equipada':own?'Sua':isPass?'Passe Elite Nv 12':isMyth?'Meteoro Mítico':apBlocked?'Encerrada':(vk.price+(vk.cur==='ne'?' NE':' LM'));
      return `<div class="scard ${eq?'dn':own?'ok':''}" style="border-color:${eq?'#4cd97b':own?vk.rcol:'#263344'}">
        <div style="display:flex;gap:10px;align-items:center">
          <div class="vsk-prev" style="border-color:${vk.neon}">${vehSkinSVG(vk)}</div>
          <div style="flex:1;min-width:0">
            <div class="sh"><b style="color:${vk.rcol}">${vk.name}</b><span class="btag ${eq?'dn':own?'ok':'lk'}">${tag}</span></div>
            <small>${vk.desc}</small>
          </div>
        </div>
        <button style="width:100%;padding:8px;font-size:11.5px;background:${eq?'#233040':own?'#4cd97b':(isPass||isMyth||apBlocked)?'#1a222d':'#d9822b'};color:${eq?'#8fa3b8':(isPass||isMyth||apBlocked)?'#6f8296':'#0c1208'}" ${ok&&!eq?'':'disabled'} onclick="buyVehSkin(${vi})">${eq?IC.chk+' Equipada nos 3 Veículos':own?'Equipar nos Veículos':isPass?'Passe Elite Nv 12 ou Meteoro':isMyth?'Exclusiva do Meteoro Mítico':apBlocked?'Indisponível (após 18/12)':(vk.cur==='ne'?IC.ne:IC.cr)+' Desbloquear ('+vk.price+(vk.cur==='ne'?' NE)':' LM)')}</button>
      </div>`;
    }).join('')+`</div>`;
  }else if(shopTab==='mastery'){
    body=renderMasteryTab();
  }else if(shopTab==='collections'){
    body=renderCollectionsTab();
  }else if(shopTab==='meteors'){
    const canM=SV.cr>=150;
    const freeM=getFreePassMeteors();
    body=`<div class="ssec"><span>Câmara de Meteoros Lunares</span><span style="opacity:.7">4 Toques · Evolução por Sorte</span></div>
    <div class="sh-feat" style="border-color:#4fd1ff;border-left-color:#c66bff">
      <div class="sh-feat-art" style="border-color:#4fd1ff;background:radial-gradient(circle,#182d4a,#060b14)">${meteorBoxSVG(2,2)}</div>
      <div style="text-align:left">
        <span class="sh-badge" style="background:#1c2d48;color:#7fe8ff;border:1px solid #4fd1ff">COMUM → RARO → ÉPICO → LENDÁRIO → MÍTICO</span>
        <div style="font-size:16px;font-weight:900;color:#eef4fa;letter-spacing:.6px">Meteoro Lunar Misterioso</div>
        <div style="font-size:11.5px;color:#b8cde2;line-height:1.45;margin-top:3px">Toque 4 vezes para sobrecarregar a rocha lunar! A cada toque a sorte pode subir a raridade até <b>MÍTICO</b>. Dropa Lúmens, Núcleos Estelares, XP do Passe, Kits, Títulos e Skins!</div>
        <div style="margin-top:6px;font-family:var(--mono);font-size:11px;color:#55ff99">✔ Proteção contra duplicatas: itens repetidos viram Núcleos Estelares (NE)!</div>
      </div>
      <div class="sh-feat-cta" style="display:flex;flex-direction:column;gap:6px">
        ${freeM>0?`<button style="width:100%;padding:11px 14px;background:linear-gradient(180deg,#55ff99,#25cc6e);color:#04180c" onclick="openMeteorChamber(true)">ABRIR GRÁTIS (${freeM})</button>`:''}
        <button style="width:100%;padding:11px 14px;background:${canM?'linear-gradient(180deg,#ffd34a,#d9822b)':'#1a222d'};color:${canM?'#140a00':'#6f8296'}" ${canM?'':'disabled'} onclick="openMeteorChamber(false)">${IC.cr} ABRIR (150 LM)</button>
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
      return `<div class="scard ${eqT?'dn':'ok'}"><div class="sh"><b style="color:#ffd34a">${tt}</b><span class="btag ${eqT?'dn':'ok'}">${eqT?'ATIVO':'Equipar'}</span></div><button style="width:100%;padding:7px;font-size:11px" ${eqT?'disabled':''} onclick="SV.title='${tt.replace(/'/g,"\'")}';saveShop();snd(740,.1,'sine',.08,1120);renderShop()">${eqT?IC.chk+' Equipado':'Equipar Título'}</button></div>`;
    }).join('')+`</div>`:''}`;
  }else{
    const c1=SV.cr>=500,c2=SV.cr>=2000;
    body=`<div class="ssec"><span>Conversor Orbital (Lúmens → Núcleos Estelares)</span><span style="opacity:.7">Câmbio instantâneo</span></div>
    <div class="sgrid">
      <div class="scard ${c1?'ok':''}">
        <div><div class="sh"><b>${IC.ne} +10 Núcleos Estelares</b><span class="btag ${c1?'ok':'lk'}">500 LM</span></div><small>Converta Lúmens acumulados em Núcleos Estelares para skins raras e o Passe Elite.</small></div>
        <button style="width:100%;padding:9px" ${c1?'':'disabled'} onclick="convertLM(500,10)">${IC.cr} Trocar 500 LM → 10 NE</button>
      </div>
      <div class="scard ${c2?'ok':''}">
        <div><span class="sh-badge disc">+5 NE BÔNUS</span><div class="sh"><b>${IC.ne} +45 Núcleos Estelares</b><span class="btag ${c2?'ok':'lk'}">2.000 LM</span></div><small>Pacote econômico de conversão para acelerar seu Passe Elite ou liberar o Traje NASA.</small></div>
        <button style="width:100%;padding:9px" ${c2?'':'disabled'} onclick="convertLM(2000,45)">${IC.cr} Trocar 2.000 LM → 45 NE</button>
      </div>
    </div>
    <div class="ssec"><span>Kits de Próxima Expedição</span><span style="opacity:.7">Usados ao iniciar/continuar</span></div>
    <div class="sgrid">
      <div class="scard ${SV.cr>=80?'ok':''}">
        <div><div class="sh"><b>Kit Suprimentos (+25 Sucata)</b><span class="btag ok">Estoque: ${SV.packs.scrap||0}</span></div><small>Escolha abaixo quantos kits levar na próxima partida (não gasta tudo sem querer!).</small>
        <div class="kit-ctl" style="margin-top:6px"><span>Usar na partida:</span><button onclick="chgKitUse('scrap',-1)">-</button><b style="min-width:18px;text-align:center;color:#55ff99">${getKitUse('scrap')}</b><button onclick="chgKitUse('scrap',1)">+</button></div></div>
        <button style="width:100%;padding:8px" ${SV.cr>=80?'':'disabled'} onclick="buyPack('scrap',80)">${IC.cr} Comprar (80 LM)</button>
      </div>
      <div class="scard ${SV.cr>=90?'ok':''}">
        <div><div class="sh"><b>Kit Combate (+40 Munição + 2 Granadas)</b><span class="btag ok">Estoque: ${SV.packs.ammo||0}</span></div><small>Escolha abaixo quantos kits levar na próxima partida.</small>
        <div class="kit-ctl" style="margin-top:6px"><span>Usar na partida:</span><button onclick="chgKitUse('ammo',-1)">-</button><b style="min-width:18px;text-align:center;color:#ffd34a">${getKitUse('ammo')}</b><button onclick="chgKitUse('ammo',1)">+</button></div></div>
        <button style="width:100%;padding:8px" ${SV.cr>=90?'':'disabled'} onclick="buyPack('ammo',90)">${IC.cr} Comprar (90 LM)</button>
      </div>
    </div>`;
  }
  $('shop').innerHTML=sysHead('LOJA DA ESTAÇÃO HELIOS-9','LÚMENS (LM) & NÚCLEOS ESTELARES (NE)','cr','#f0a14b',curChipsHtml(),'shopX()')+
  `<div class="sbody">${tabHtml}${body}</div>`;
}
function convertLM(cost,gain){
  if(SV.cr<cost)return;
  SV.cr-=cost;SV.ne=(SV.ne||0)+gain;saveShop();snd(780,.2,'sine',.12,1420);renderShop();
}
function buyPack(kind,cost){
  if(SV.cr<cost)return;
  SV.cr-=cost;
  if(playing){
    if(kind==='scrap')scrap+=25;else{ammo+=40;gren+=2}
    showLog(kind==='scrap'?'<b>Kit Suprimentos entregue!</b> +25 sucata.':'<b>Kit Combate entregue!</b> +40 munição e +2 granadas.');
  }else{
    SV.packs[kind]=(SV.packs[kind]||0)+1;
  }
  saveShop();snd(720,.16,'sine',.1,1180);renderShop();
}
function renderPass(){
  const lv=getPassLv(),xpInLv=(SV.pass.xp||0)%PASS_XP_PER_LV,xpPct=lv>=PASS_MAX_LV?100:Math.round(xpInLv/PASS_XP_PER_LV*100);
  const elite=!!SV.pass.elite;
  let unClaimed=0;
  for(const t of PASS_TIERS){
    if(t.lv<=lv){
      if(!SV.pass.f[t.lv])unClaimed++;
      if(elite&&!SV.pass.e[t.lv])unClaimed++;
    }
  }
  const head=`<div class="pass-head">
    <div style="flex:1 1 220px;text-align:left">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <b style="font-size:15px;color:#eef4fa;letter-spacing:1px">PASSE BETA (ATÉ 18/12) · NÍVEL ${lv}/${PASS_MAX_LV}</b>
        <span class="sh-badge ${elite?'':'ne'}">${elite?'ELITE ATIVO':'6 SKINS DE ARMA GRÁTIS (NV 3–18)'}</span>
      </div>
      <div style="font-family:var(--mono);font-size:10.5px;color:#9bb0c4;margin-top:3px">${lv>=PASS_MAX_LV?'NÍVEL MÁXIMO ALCANÇADO!':`XP do Nível: ${xpInLv}/${PASS_XP_PER_LV} · Ganhe XP abatendo Sombras, Chefes e Contratos`}</div>
      <div class="pass-bar"><i style="width:${xpPct}%"></i></div>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      ${unClaimed>0?`<button style="padding:10px 14px;background:#4cd97b;color:#06160c" onclick="claimAllPass()">RESGATAR TUDO (${unClaimed})</button>`:''}
      ${!elite?`<button style="padding:10px 14px;background:linear-gradient(180deg,#4fd1ff,#2b88d9);color:#001018" ${(SV.ne||0)>=PASS_ELITE_COST?'':'disabled'} onclick="unlockElitePass()">${IC.ne} ATIVAR ELITE (${PASS_ELITE_COST} NE)</button>`:''}
      <button style="padding:10px 12px;background:#1e2938;color:#dce6f0" onclick="renderShop()">VOLTAR À LOJA</button>
    </div>
  </div>`;
  const grid=PASS_TIERS.map(t=>{
    const unl=t.lv<=lv,fCl=!!SV.pass.f[t.lv],eCl=!!SV.pass.e[t.lv];
    return `<div class="pass-tier ${unl?'unl':''} ${t.lv===lv?'cur':''}">
      <div class="pt-lv"><span>NÍVEL ${t.lv}</span><span style="color:${unl?'#4cd97b':'#6c7e93'}">${unl?'LIBERADO':'BLOQ.'}</span></div>
      <div class="pt-row ${fCl?'claimed':''}" style="${t.free.t==='wskin'?`border-color:${t.free.col};background:linear-gradient(180deg,rgba(24,34,54,.95),rgba(14,20,30,.98))`:''}">
        <span class="pt-tag" style="${t.free.t==='wskin'?`color:${t.free.col}`:''}">${t.free.t==='wskin'?'★ Skin Exclusiva Beta':'Gratuito'}</span>
        <b style="color:${t.free.t==='wskin'?t.free.col:'#eef4fa'}">${t.free.lbl}</b>
        <button class="pt-btn" style="background:${fCl?'#1a2430':unl?'#4cd97b':'#1a2430'};color:${fCl?'#6f8296':unl?'#06160c':'#6f8296'}" ${unl&&!fCl?'':'disabled'} onclick="claimPass(${t.lv},'f')">${fCl?'RESGATADO':unl?'RESGATAR':'TRAVADO'}</button>
      </div>
      <div class="pt-row elite ${eCl?'claimed':''}">
        <span class="pt-tag">Elite</span>
        <b style="color:#ffe699">${t.elite.lbl}</b>
        <button class="pt-btn" style="background:${eCl?'#1a2430':(unl&&elite)?'#d9822b':'#1a2430'};color:${eCl?'#6f8296':(unl&&elite)?'#120b03':'#6f8296'}" ${unl&&elite&&!eCl?'':'disabled'} onclick="claimPass(${t.lv},'e')">${eCl?'RESGATADO':!elite?'ELITE':unl?'RESGATAR':'TRAVADO'}</button>
      </div>
    </div>`;
  }).join('');
  const postBase=(PASS_MAX_LV-1)*PASS_XP_PER_LV;
  const extraXp=Math.max(0,(SV.pass.xp||0)-postBase);
  const extraStep=extraXp%250,extraPct=Math.round(extraStep/250*100);
  const freeMets=getFreePassMeteors();
  const infBox=`<div class="pass-head" style="border-top-color:#c66bff;background:linear-gradient(135deg,#151c2e,#1d1430)">
    <div style="flex:1 1 240px;text-align:left">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <b style="font-size:14px;color:#e5b3ff;letter-spacing:1px">RECOMPENSA INFINITA (PÓS-NÍVEL 20)</b>
        <span class="sh-badge" style="background:#341652;color:#e5b3ff;border:1px solid #c66bff">A CADA 250 XP = 1 METEORO</span>
      </div>
      <div style="font-family:var(--mono);font-size:10.5px;color:#b8cde2;margin-top:3px">${lv>=PASS_MAX_LV?`Progresso do próximo Meteoro: ${extraStep}/250 XP · Disponíveis: ${freeMets}`:'Alcance o Nível 20 do Passe para liberar Meteoros Lunares infinitos a cada 250 XP!'}</div>
      <div class="pass-bar"><i style="width:${lv>=PASS_MAX_LV?extraPct:0}%;background:linear-gradient(90deg,#c66bff,#ffd34a)"></i></div>
    </div>
    <button style="padding:10px 14px;background:${freeMets>0?'linear-gradient(180deg,#55ff99,#25cc6e)':'#1a222d'};color:${freeMets>0?'#04180c':'#6f8296'}" ${freeMets>0?'':'disabled'} onclick="openMeteorChamber(true)">${freeMets>0?`ABRIR METEORO GRÁTIS (${freeMets})`:'METEORO EXTRA (0)'}</button>
  </div>`;
  $('shop').innerHTML=sysHead('PASSE HELIOS — TEMPORADA 1','20 NÍVEIS DE RECOMPENSAS · JOGUE PARA EVOLUIR','ne','#4fd1ff',curChipsHtml(),'shopX()')+
  `<div class="sbody">${head}${infBox}<div class="pass-grid">${grid}</div></div>`;
}
function applyPassReward(rw){
  if(rw.t==='cr')SV.cr+=rw.v;
  else if(rw.t==='ne')SV.ne=(SV.ne||0)+rw.v;
  else if(rw.t==='skin'){if(!SV.sk.includes(rw.v))SV.sk.push(rw.v);SV.eq=rw.v;applyEquippedSkin()}
  else if(rw.t==='wskin'){if(!SV.wsk.includes(rw.v))SV.wsk.push(rw.v);const sk=WSK.find(x=>x.id===rw.v);if(sk)SV.weq[sk.wpn]=sk.id;}
  else if(rw.t==='vskin'){SV.vsk=SV.vsk||['helios'];if(!SV.vsk.includes(rw.v))SV.vsk.push(rw.v);SV.veq=rw.v;applyVehTheme()}
  else if(rw.t==='title'){SV.titles=SV.titles||[];if(!SV.titles.includes(rw.v))SV.titles.push(rw.v);SV.title=rw.v}
  else if(rw.t==='pack'){SV.packs[rw.v]=(SV.packs[rw.v]||0)+1}
}
function claimPass(lv,track){
  if(lv>getPassLv())return;
  if(track==='e'&&!SV.pass.elite)return;
  const map=track==='e'?SV.pass.e:SV.pass.f;
  if(map[lv])return;
  const tier=PASS_TIERS[lv-1];
  applyPassReward(track==='e'?tier.elite:tier.free);
  map[lv]=1;saveShop();snd(860,.2,'sine',.12,1500);renderPass();
}
function claimAllPass(){
  const lv=getPassLv(),elite=!!SV.pass.elite;let cnt=0;
  for(const t of PASS_TIERS){
    if(t.lv<=lv){
      if(!SV.pass.f[t.lv]){applyPassReward(t.free);SV.pass.f[t.lv]=1;cnt++}
      if(elite&&!SV.pass.e[t.lv]){applyPassReward(t.elite);SV.pass.e[t.lv]=1;cnt++}
    }
  }
  if(cnt){saveShop();snd(920,.3,'sine',.14,1620);renderPass()}
}
function unlockElitePass(){
  if(SV.pass.elite||(SV.ne||0)<PASS_ELITE_COST)return;
  SV.ne-=PASS_ELITE_COST;SV.pass.elite=true;saveShop();
  snd(880,.35,'sine',.15,1680);renderPass();
}
function claimLoginStreak(){
  ensureDailyState();
  const dm=SV.daily,ymd=getYmdNow();
  if(dm.lastClaimYmd===ymd||(dm.streak||0)>=7)return;
  const idx=dm.streak||0;
  const rw=LOGIN_REWARDS[idx];
  dm.streak=idx+1;dm.lastClaimYmd=ymd;
  SV.cr+=rw.cr;
  if(rw.ne)SV.ne=(SV.ne||0)+rw.ne;
  if(rw.xp)addPassXP(rw.xp,0);
  if(rw.title)SV.title=rw.title;
  saveShop();updMenuBadges();snd(880,.3,'sine',.14,1540);renderDailyHub();
}
function claimDailyMission(id){
  ensureDailyState();
  const dm=SV.daily,def=DAILY_POOL.find(x=>x.id===id);if(!def)return;
  if((dm.prog[id]||0)<def.goal||dm.prog[id+'_cl'])return;
  dm.prog[id+'_cl']=1;
  SV.cr+=def.cr;SV.ne=(SV.ne||0)+def.ne;addPassXP(def.xp,0);
  saveShop();updMenuBadges();snd(860,.25,'sine',.13,1480);renderDailyHub();
}
function rerollDailyMission(id){
  ensureDailyState();
  const dm=SV.daily;
  if((dm.rerolls||0)<=0)return;
  const idx=dm.ids.indexOf(id);if(!idx<0)return;
  const others=dm.ids.filter(x=>x!==id);
  const cand=DAILY_POOL.filter(x=>!others.includes(x.id)&&x.id!==id);
  if(!cand.length)return;
  const pick=cand[Math.floor(Math.random()*cand.length)];
  dm.ids[idx]=pick.id;
  delete dm.prog[id];delete dm.prog[id+'_cl'];
  dm.rerolls--;
  const cur=Math.min(pick.goal,getDailyStatVal(pick.stat));
  if(cur>0)dm.prog[pick.id]=cur;
  saveShop();updMenuBadges();snd(680,.15,'sine',.1,1080);renderDailyHub();
}
function claimDailyBox(){
  ensureDailyState();
  const dm=SV.daily;
  const doneCnt=dm.ids.filter(id=>{const d=DAILY_POOL.find(x=>x.id===id);return d&&(dm.prog[id]||0)>=d.goal}).length;
  if(doneCnt<3||dm.boxClaimed)return;
  dm.boxClaimed=true;SV.ne=(SV.ne||0)+15;addPassXP(150,0);
  saveShop();updMenuBadges();snd(940,.4,'sine',.16,1720);renderDailyHub();
}
function renderDailyHub(){
  syncDailyProgress();
  const dm=SV.daily,ymd=getYmdNow();
  const canLogin=dm.lastClaimYmd!==ymd&&(dm.streak||0)<7;
  const streakDays=LOGIN_REWARDS.map(r=>{
    const done=r.day<=(dm.streak||0);
    const isCur=!done&&r.day===(dm.streak||0)+1;
    return `<div class="dm-day ${done?'done':isCur?'cur':''}"><b>DIA ${r.day}</b><small>${done?'OK':r.lbl}</small></div>`;
  }).join('');
  const loginBox=`<div class="dm-box">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <div><b style="color:#ffd34a;font-family:var(--mono);font-size:12px">SEQUÊNCIA DE LOGIN · DIA ${dm.streak||0}/7</b><small style="display:block;color:#9bb0c4;font-size:10.5px">Entre todo dia para acumular bônus até o Dia 7</small></div>
      <button style="padding:8px 13px;background:${canLogin?'#4cd97b':'#1b2533'};color:${canLogin?'#06160c':'#6f8296'}" ${canLogin?'':'disabled'} onclick="claimLoginStreak()">${canLogin?'RESGATAR HOJE':'RESGATADO HOJE'}</button>
    </div>
    <div class="dm-streak">${streakDays}</div>
  </div>`;

  let doneCnt=0;
  const cards=dm.ids.map(id=>{
    const def=DAILY_POOL.find(x=>x.id===id)||DAILY_POOL[0];
    const cur=Math.min(def.goal,dm.prog[id]||0);
    const isDone=cur>=def.goal;
    const isCl=!!dm.prog[id+'_cl'];
    if(isDone)doneCnt++;
    const pct=Math.round(cur/def.goal*100);
    return `<div class="scard ${isCl?'dn':isDone?'ok':''}">
      <div>
        <div class="sh"><b>${def.n}</b><span class="btag ${isCl?'dn':isDone?'ok':'lk'}">${isCl?'Resgatado':cur+'/'+def.goal}</span></div>
        <small>${def.d}</small>
        <div class="dm-progw"><i style="width:${pct}%"></i></div>
        <small style="margin-top:6px;color:#ffd34a;font-family:var(--mono)">+${def.cr} LM · +${def.ne} NE · +${def.xp} XP</small>
      </div>
      <div style="display:flex;gap:6px;margin-top:4px">
        <button style="flex:1;padding:8px;font-size:11px;background:${isCl?'#1b2533':isDone?'#4cd97b':'#1b2533'};color:${isCl?'#6f8296':isDone?'#06160c':'#6f8296'}" ${isDone&&!isCl?'':'disabled'} onclick="claimDailyMission('${def.id}')">${isCl?'COLETADO':isDone?'RESGATAR':'EM ANDAMENTO'}</button>
        ${!isDone&&!isCl?`<button style="padding:8px 10px;font-size:10.5px;background:#26374b;color:#dce6f0" ${(dm.rerolls||0)>0?'':'disabled'} onclick="rerollDailyMission('${def.id}')">TROCAR (${dm.rerolls||0})</button>`:''}
      </div>
    </div>`;
  }).join('');

  const bonusBox=`<div class="dm-box" style="border-top-color:#4cd97b">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <div>
        <b style="color:#4cd97b;font-family:var(--mono);font-size:12px">CÁPSULA BÔNUS DIÁRIA (${doneCnt}/3 MISSÕES)</b>
        <small style="display:block;color:#9bb0c4;font-size:10.5px">Conclua as 3 missões de hoje para ganhar +15 NE e +150 XP do Passe${firstMatch2x?' · <span style="color:#ffd34a">1ª PARTIDA DO DIA: XP x2 ATIVO!</span>':''}</small>
      </div>
      <button style="padding:8px 14px;background:${dm.boxClaimed?'#1b2533':doneCnt>=3?'#ffd34a':'#1b2533'};color:${dm.boxClaimed?'#6f8296':doneCnt>=3?'#120b03':'#6f8296'}" ${doneCnt>=3&&!dm.boxClaimed?'':'disabled'} onclick="claimDailyBox()">${dm.boxClaimed?'BÔNUS COLETADO':doneCnt>=3?'ABRIR CÁPSULA':'FALTA '+(3-doneCnt)}</button>
    </div>
  </div>`;

  $('shop').innerHTML=sysHead('MISSÕES & LOGIN DIÁRIO','RENOVA TODO DIA · UP O PASSE ATÉ 18/12','star','#4cd97b',curChipsHtml(),'shopX()')+
  `<div class="sbody">${loginBox}${bonusBox}<div class="sgrid">${cards}</div></div>`;
}

function renderContracts(){
  const doneCnt=CONTRACTS.filter(c=>SV.ct[c[0]]).length;
  $('shop').innerHTML=sysHead('CONTRATOS DA HELIOS',`DESAFIOS PERMANENTES · ${doneCnt}/${CONTRACTS.length} CONCLUÍDOS`,'star','#c66bff',curChipsHtml(),'shopX()')+
  `<div class="sbody"><div class="sgrid">`+
  CONTRACTS.map(c=>{
    const dn=!!SV.ct[c[0]];
    return `<div class="scard ${dn?'dn':'ok'}">
      <div><div class="sh"><b>${c[1]}</b><span class="btag ${dn?'dn':'ok'}">${dn?'Pago':'+'+c[3]+' LM'}</span></div><small>${c[2]}</small></div>
      <div style="font-size:11px;color:${dn?'#55ff99':'#9cc2e6'}">${dn?IC.chk+' Recompensa já creditada na sua conta':IC.cr+' +'+c[3]+' LM · '+IC.ne+' +10 NE · +120 XP Passe'}</div>
    </div>`;
  }).join('')+`</div></div>`;
}
function buy(i,customCost){const s=SH[i],l=SV.up[s[0]]||0,c=customCost!==undefined?customCost:s[3]*(l+1);if(l>=s[4]||SV.cr<c)return;SV.cr-=c;SV.up[s[0]]=l+1;saveShop();snd(740,.16,'sine',.1,1220);renderShop()}
function skin(j,customCost){
  const k=SK[j],curType=k[3]||'cr',cost=customCost!==undefined?customCost:k[2];
  if(!SV.sk.includes(k[0])){
    if(curType==='pass')return;
    if(curType==='ne'){if((SV.ne||0)<cost)return;SV.ne-=cost}
    else{if(SV.cr<cost)return;SV.cr-=cost}
    SV.sk.push(k[0]);
  }
  SV.eq=k[0];applyEquippedSkin();saveShop();snd(780,.2,'sine',.12,1380);renderShop();
}
function shopX(){$('shop').style.display='none';updMenuCurrencyBtns()}
function applyShopPassives(){const u=SV.up;ultMul=1+.25*(u.ul||0);jetMul=1+.2*(u.jt||0);mineMul=1+.25*(u.mn||0)}
function applyShop(){
  const u=SV.up;maxO2=100+20*(u.o2||0);o2=maxO2;ammo+=20*(u.am||0);gren+=(u.gr||0);scrap+=10*(u.sc||0);spdM=1+.05*(u.sp||0);arm=1-.05*(u.ar||0);
  const useS=getKitUse('scrap'),useA=getKitUse('ammo');
  if(useS>0){scrap+=25*useS;SV.packs.scrap=Math.max(0,(SV.packs.scrap||0)-useS);SV.kitUse.scrap=Math.min(SV.kitUse.scrap||0,SV.packs.scrap);saveShop()}
  if(useA>0){ammo+=40*useA;gren+=2*useA;SV.packs.ammo=Math.max(0,(SV.packs.ammo||0)-useA);SV.kitUse.ammo=Math.min(SV.kitUse.ammo||0,SV.packs.ammo);saveShop()}
  applyShopPassives();applyEquippedSkin();
}
setQual(SV.q);updMenuCurrencyBtns();
$('shopb').onclick=()=>{renderShop();$('shop').style.display='flex'};
if($('passb')){$('passb').onclick=()=>{renderPass();$('shop').style.display='flex'};$('passb').addEventListener('touchend',e=>{e.preventDefault();$('passb').onclick()},{passive:false})}
$('ctrb').onclick=()=>{renderContracts();$('shop').style.display='flex'};
if($('dailyb')){$('dailyb').onclick=()=>{renderDailyHub();$('shop').style.display='flex'};$('dailyb').addEventListener('touchend',e=>{e.preventDefault();renderDailyHub();$('shop').style.display='flex'},{passive:false})}
ensureDailyState();updMenuBadges();
// === v64.5: PRÉVIA / SPOILER DA OPERAÇÃO SOLSTÍCIO (18/12) + CONTADOR & TELEMETRIA BETA ===
const SOLSTICE_DATE=new Date('2026-12-18T00:00:00-03:00').getTime();
let evTimerId=null;
function getSolsticeCountdown(){
  const diff=Math.max(0,SOLSTICE_DATE-Date.now());
  const d=Math.floor(diff/86400000);
  const h=Math.floor((diff%86400000)/3600000);
  const m=Math.floor((diff%3600000)/60000);
  const s=Math.floor((diff%60000)/1000);
  return {diff,d,h,m,s,pad:n=>String(n).padStart(2,'0')};
}
function updSolsticeCountdown(){
  const c=getSolsticeCountdown();
  const mini=$('evcdmini');
  if(mini){
    mini.textContent=c.diff>0?`${c.d}d ${c.pad(c.h)}h`:'AO VIVO!';
  }
  const td=$('ev_d'),th=$('ev_h'),tm=$('ev_m'),ts=$('ev_s');
  if(td){
    td.textContent=c.pad(c.d);
    th.textContent=c.pad(c.h);
    tm.textContent=c.pad(c.m);
    ts.textContent=c.pad(c.s);
  }
}
function renderEventTeaser(){
  const c=getSolsticeCountdown();
  const rh=`<span class="rchip" style="border-color:rgba(79,209,255,.5);color:#7fe8ff">${IC.ice}18/12<small>ESTREIA</small></span>`;
  const bpSvg=`<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="48" stroke="#4fd1ff" stroke-opacity=".28" stroke-dasharray="5 4" stroke-width="1.5"/>
    <circle cx="60" cy="60" r="34" stroke="#ffd34a" stroke-opacity=".35" stroke-width="1.2"/>
    <rect x="22" y="50" width="54" height="22" rx="4" fill="#182a40" stroke="#4fd1ff" stroke-width="2"/>
    <rect x="74" y="46" width="24" height="30" rx="5" fill="#1e354f" stroke="#ffd34a" stroke-width="2"/>
    <rect x="34" y="42" width="28" height="38" rx="6" fill="#0f2238" stroke="#7fe8ff" stroke-width="1.8"/>
    <rect x="41" y="50" width="14" height="14" rx="2" fill="#e63946" stroke="#ffd34a" stroke-width="1.5"/>
    <line x1="48" y1="50" x2="48" y2="64" stroke="#ffd34a" stroke-width="2"/>
    <line x1="41" y1="57" x2="55" y2="57" stroke="#ffd34a" stroke-width="2"/>
    <path d="M26 72 L20 88 L32 88 L36 72" fill="#1b2b3e" stroke="#4fd1ff" stroke-width="1.8"/>
    <path d="M58 72 L62 84 L72 84 L68 72" fill="#1b2b3e" stroke="#4fd1ff" stroke-width="1.8"/>
    <circle cx="96" cy="30" r="3" fill="#ffd34a"/>
    <path d="M96 22 V38 M88 30 H104" stroke="#ffd34a" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="24" cy="30" r="2.2" fill="#7fe8ff"/>
    <circle cx="100" cy="90" r="2" fill="#55ff99"/>
  </svg>`;
  $('shop').innerHTML=sysHead('OPERAÇÃO SOLSTÍCIO','EVENTO DE FIM DE ANO · 18/12 A 05/01','ice','#4fd1ff',rh,'shopX()')+
  `<div class="sbody"><div class="ev-wrap">
    <div class="ev-hero">
      <span class="ev-hero-tag">TRANSMISSÃO INTERCEPTADA // KERBEROS</span>
      <h3>OPERAÇÃO SOLSTÍCIO</h3>
      <p>Uma frente criogênica rara está entrando na órbita da Lua Kerberos. A Estação Helios-9 vai mudar completamente a partir de <b>18 de dezembro</b> — com desafios temporários e recompensas que <b>nunca mais voltam</b> depois do evento.</p>
      <div class="ev-timer">
        <div class="ev-tbox"><b id="ev_d">${c.pad(c.d)}</b><small>Dias</small></div>
        <div class="ev-tbox"><b id="ev_h">${c.pad(c.h)}</b><small>Horas</small></div>
        <div class="ev-tbox"><b id="ev_m">${c.pad(c.m)}</b><small>Min</small></div>
        <div class="ev-tbox"><b id="ev_s">${c.pad(c.s)}</b><small>Seg</small></div>
      </div>
    </div>

    <div class="ev-spoiler">
      <div class="ev-bp">${bpSvg}</div>
      <div class="ev-sp-body">
        <span class="ev-sp-badge">SPOILER REVELADO #01 // PROTÓTIPO K-12</span>
        <h4>12ª Arma Exclusiva: Lançador de Presentes</h4>
        <p>Nosso primeiro vazamento oficial do evento: um lançador festivo de alto impacto com munição especial. Diferente de itens temporários, quem cumprir o desafio secreto do evento desbloqueia esta arma <b>para sempre na conta</b>.</p>
        <span class="ev-sp-note">EXCLUSIVA DO EVENTO · PERMANENTE PARA QUEM CONQUISTAR</span>
      </div>
    </div>

    <div class="ev-spoiler" style="border-color:#4fd1ff;border-left-color:#55ff99">
      <div class="ev-bp">
        <svg viewBox="0 0 120 120" fill="none">
          <path d="M18 74 Q42 86 98 66 L106 54 Q66 64 24 60 Z" fill="#c9382e" stroke="#ffd34a" stroke-width="2.2"/>
          <path d="M22 82 Q55 94 104 72" stroke="#4fd1ff" stroke-width="3" stroke-linecap="round"/>
          <rect x="40" y="42" width="16" height="16" rx="2" fill="#ffd34a" stroke="#fff" stroke-width="1.5"/>
          <rect x="60" y="38" width="14" height="18" rx="2" fill="#4fd1ff" stroke="#fff" stroke-width="1.5"/>
          <circle cx="96" cy="34" r="6" fill="#55ffdd" opacity=".85"/>
          <path d="M88 34 H104 M96 26 V42" stroke="#06141e" stroke-width="1.8"/>
          <path d="M10 66 L24 64 M8 74 L20 72" stroke="#7fe8ff" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="ev-sp-body">
        <span class="ev-sp-badge" style="background:#55ff99;color:#05180d">SPOILER REVELADO #02 // CÉU &amp; RADAR</span>
        <h4>Trenó Orbital + 3 Assinaturas Colossais</h4>
        <p>Durante a Operação Solstício, um <b>Cargueiro Trenó Orbital</b> vai cruzar o céu de Kerberos soltando presentes com paraquedas luminosos — enquanto <b>3 Chefes Criogênicos gigantes</b> e uma nova área congelada despertam no mapa.</p>
        <span class="ev-sp-note" style="color:#7fe8ff;border-color:rgba(79,209,255,.45)">EVENTO DINÂMICO NO CÉU + HISTÓRIA COM CUTSCENE 3D</span>
      </div>
    </div>

    <div class="ev-locked-grid">
      <div class="ev-lock" style="border-color:rgba(85,255,153,.4)">
        <div class="ev-lock-top"><span class="ev-lock-id">ARQUIVO 02</span><span class="ev-lock-tag" style="background:rgba(85,255,153,.16);color:#55ff99;border-color:rgba(85,255,153,.4)">REVELADO</span></div>
        <b>Trenó Orbital &amp; 3 Chefes</b>
        <small>Confirmado acima! Prepare seu Rover para correr atrás dos drops no gelo a partir de 18/12.</small>
      </div>
      <div class="ev-lock">
        <div class="ev-lock-top"><span class="ev-lock-id">ARQUIVO 03</span><span class="ev-lock-tag">CONFIDENCIAL</span></div>
        <b>Novos Trajes 3D Limitados</b>
        <small>Modelagens exclusivas do Solstício em fase final na oficina orbital. Revelação em breve...</small>
      </div>
      <div class="ev-lock">
        <div class="ev-lock-top"><span class="ev-lock-id">ARQUIVO 04</span><span class="ev-lock-tag">CONFIDENCIAL</span></div>
        <b>Surpresa de 25/12 e 31/12</b>
        <small>Presente especial na Árvore da Base e contagem regressiva automática no céu na virada do ano...</small>
      </div>
    </div>

    <div class="ev-foot-note">
      <b>Dica do Beta:</b> Já jogue agora para evoluir sua base, juntar <b>Lúmens</b> e subir no <b>Passe Helios</b> — todo o seu progresso continua salvo quando o evento abrir em <b>18/12</b>!
    </div>
  </div></div>`;
  updSolsticeCountdown();
}
const openEventTeaser=(e)=>{
  if(e&&e.cancelable)e.preventDefault();
  snd(740,.14,'sine',.09,1180);
  renderEventTeaser();
  $('shop').style.display='flex';
};
if($('evstrip'))$('evstrip').onclick=openEventTeaser;
if($('evb'))$('evb').onclick=openEventTeaser;
updSolsticeCountdown();
evTimerId=setInterval(updSolsticeCountdown,1000);
// === SISTEMA DE RANKING v57 (APELIDO + ID AUTOMÁTICO ÚNICO + CRÉDITOS) ===
const RANK_CLOUD_URL='https://kerberos-rank-default-rtdb.firebaseio.com';
let rkTab='cr',rkCloudList=[],rkCloudMsg='';
function getRankCloudUrl(){return (RANK_CLOUD_URL||SV.rankUrl||'').replace(/\/+$/,'')}
function getCurrentActNum(){
  if(sagaEnding||finalBossDead)return 6;
  if(curPlanet==='earth'||earthUnlocked)return 6;
  if(curPlanet==='fenda'||fendaUnlocked)return 5;
  if(curPlanet==='aethel'||aethelUnlocked)return 4;
  if(curPlanet==='station'||vanceDead)return 3;
  if(curPlanet==='mars'||marsAct2)return 2;
  return 1;
}
function getMyRankEntry(){
  const st=SV.rkStats||(SV.rkStats={cr:0,kills:0,horde:0,acts:1,wins:0});
  st.cr=Math.max(st.cr||0,SV.cr||0);
  st.kills=Math.max(st.kills||0,kills||0);
  st.horde=Math.max(st.horde||0,hordeWave||0);
  st.acts=Math.max(st.acts||1,getCurrentActNum());
  return {
    uid:SV.uid,
    name:mpGetName(),
    beta:!!SV.beta,
    title:SV.title||'',
    cr:st.cr,
    kills:st.kills,
    horde:st.horde,
    acts:st.acts,
    wins:st.wins||0,
    ts:Date.now()
  };
}
function upsertRankEntry(ent){
  if(!ent||!ent.uid)return;
  SV.rankBoard=SV.rankBoard||[];
  const idx=SV.rankBoard.findIndex(x=>x.uid===ent.uid);
  if(idx>=0){
    const prev=SV.rankBoard[idx];
    SV.rankBoard[idx]={
      uid:ent.uid,
      name:(ent.name||prev.name||'Vega').slice(0,14),
      beta:!!(ent.beta||prev.beta),
      cr:Math.max(prev.cr||0,ent.cr||0),
      kills:Math.max(prev.kills||0,ent.kills||0),
      horde:Math.max(prev.horde||0,ent.horde||0),
      acts:Math.max(prev.acts||1,ent.acts||1),
      wins:Math.max(prev.wins||0,ent.wins||0),
      ts:Math.max(prev.ts||0,ent.ts||Date.now())
    };
  }else{
    SV.rankBoard.push(ent);
  }
  if(SV.rankBoard.length>100){
    SV.rankBoard.sort((a,b)=>(b.cr||0)-(a.cr||0));
    SV.rankBoard.length=100;
  }
}
function syncMyRank(pushCloud){
  const me=getMyRankEntry();
  upsertRankEntry(me);
  saveShop();
  if(mp.on)try{mpSend({t:'rankSync',ent:me})}catch(e){}
  const url=getRankCloudUrl();
  if(pushCloud&&url){
    fetch(url+'/kerberos_rank/'+encodeURIComponent(me.uid)+'.json',{
      method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(me)
    }).then(()=>fetchCloudRank()).catch(()=>{});
  }
}
function fetchCloudRank(){
  const url=getRankCloudUrl();
  if(!url){rkCloudList=[];rkCloudMsg='';return}
  rkCloudMsg='Sincronizando nuvem...';
  fetch(url+'/kerberos_rank.json')
    .then(r=>r.json())
    .then(data=>{
      rkCloudList=data?Object.values(data).filter(x=>x&&x.uid):[];
      rkCloudList.forEach(upsertRankEntry);
      saveShop();
      rkCloudMsg=`Global conectado (${rkCloudList.length} jogadores)`;
      if($('shop').style.display==='flex'&&window._rkOpen)renderRanking();
    })
    .catch(()=>{rkCloudMsg='Nuvem offline (exibindo tabela local)';if($('shop').style.display==='flex'&&window._rkOpen)renderRanking()});
}
function rkSaveNick(){
  const inp=$('rknick');if(!inp)return;
  const v=inp.value.trim().slice(0,14);
  if(!v){alert('Digite um apelido!');return}
  mpSetName(v);syncMyRank(true);
  snd(760,.16,'sine',.1,1240);
  renderRanking();
}
function rkCopyCode(){
  syncMyRank(false);
  const me=getMyRankEntry();
  const code='KBRK1:'+btoa(unescape(encodeURIComponent(JSON.stringify(me))));
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(code).then(()=>alert('Código de Rank copiado! Envie no WhatsApp ou Discord para aparecer na tabela dos seus amigos.')).catch(()=>prompt('Copie seu Código de Rank:',code));
  }else prompt('Copie seu Código de Rank:',code);
}
function rkImportCode(){
  const raw=prompt('Cole o Código de Rank de um amigo (começa com KBRK1:):');
  if(!raw||!raw.trim().startsWith('KBRK1:'))return;
  try{
    const obj=JSON.parse(decodeURIComponent(escape(atob(raw.trim().slice(6)))));
    if(!obj||!obj.uid||!obj.name)throw 0;
    upsertRankEntry(obj);saveShop();snd(780,.2,'sine',.11,1320);
    renderRanking();
  }catch(e){alert('Código de Rank inválido!')}
}
function renderRanking(){
  window._rkOpen=true;
  syncMyRank(false);
  const me=getMyRankEntry();
  const map=new Map();
  (SV.rankBoard||[]).forEach(x=>map.set(x.uid,x));
  rkCloudList.forEach(x=>map.set(x.uid,x));
  const list=[...map.values()].sort((a,b)=>{
    if(rkTab==='kills')return (b.kills||0)-(a.kills||0)||(b.cr||0)-(a.cr||0);
    if(rkTab==='horde')return (b.horde||0)-(a.horde||0)||(b.cr||0)-(a.cr||0);
    if(rkTab==='acts')return (b.acts||1)-(a.acts||1)||(b.cr||0)-(a.cr||0);
    return (b.cr||0)-(a.cr||0)||(b.kills||0)-(a.kills||0);
  });
  const myPos=list.findIndex(x=>x.uid===me.uid)+1;
  const url=getRankCloudUrl();
  const rh=`<span class="rchip" style="border-color:rgba(255,211,74,.45);color:#ffd34a">${IC.cr}${me.cr}<small>CRÉDITOS</small></span><span class="rchip" style="color:#55ff99">#${myPos||1}<small>POSIÇÃO</small></span>`;
  const rows=list.slice(0,50).map((p,i)=>{
    const posCls=i===0?'rk-p1':i===1?'rk-p2':i===2?'rk-p3':'';
    const isMe=p.uid===me.uid;
    const safeName=String(p.name||'Vega').replace(/[<>&"]/g,'');
    const safeUid=String(p.uid||'').replace(/[<>&"]/g,'');
    return `<tr class="${isMe?'me':''}">
      <td class="rk-pos ${posCls}">#${i+1}</td>
      <td>${safeName} ${p.title?`<span class="rk-title">${String(p.title).replace(/[<>&"]/g,'')}</span>`:''} ${p.beta?'<span class="rk-beta">BETA</span>':''}<div style="font-size:9.5px;opacity:.62;font-family:monospace">${safeUid}</div></td>
      <td style="color:#ffd34a;font-weight:800">${p.cr||0}</td>
      <td>${p.kills||0}</td>
      <td>Onda ${p.horde||0}</td>
      <td style="color:#4fd1ff">Ato ${p.acts||1}/6</td>
    </tr>`;
  }).join('');
  $('shop').innerHTML=sysHead('RANKING HELIOS-9',url?(rkCloudMsg||'TABELA GLOBAL EM TEMPO REAL'):'APELIDO + ID ÚNICO · LOCAL + SALA ONLINE','star','#4fd1ff',rh,'window._rkOpen=false;shopX()')+
  `<div class="sbody">
    <div class="rk-top">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span class="rk-id">ID: ${me.uid}</span>
        ${me.beta?'<span class="rk-beta">PIONEIRO BETA</span>':''}
        <input id="rknick" class="binput" style="width:155px;padding:6px 9px;font-size:12px" maxlength="14" value="${String(me.name).replace(/"/g,'')}" placeholder="Seu Apelido">
        <button style="padding:7px 11px;font-size:11.5px;background:#55ff99;color:#001810" onclick="rkSaveNick()">Salvar Nick</button>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button style="padding:7px 10px;font-size:11px;background:#1b2e48;color:#cfe8ff" onclick="rkCopyCode()">Copiar meu Código</button>
        <button style="padding:7px 10px;font-size:11px;background:#1b2e48;color:#cfe8ff" onclick="rkImportCode()">+ Amigo (Código)</button>
      </div>
    </div>
    <div class="rk-tabs">
      <button class="${rkTab==='cr'?'on':''}" onclick="rkTab='cr';renderRanking()">Top Créditos</button>
      <button class="${rkTab==='kills'?'on':''}" onclick="rkTab='kills';renderRanking()">Top Abates</button>
      <button class="${rkTab==='horde'?'on':''}" onclick="rkTab='horde';renderRanking()">Top Horda</button>
      <button class="${rkTab==='acts'?'on':''}" onclick="rkTab='acts';renderRanking()">Progresso (Atos)</button>
    </div>
    <div class="rk-wrap"><table class="rk-tbl">
      <thead><tr><th style="text-align:center">#</th><th>Jogador / ID Único</th><th>Créditos</th><th>Abates</th><th>Horda</th><th>Saga</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <div style="font-size:11px;color:#8cb8dc;max-width:820px;text-align:center;line-height:1.4">
      Seu <b>ID Único (${me.uid})</b> é gerado automaticamente e salvo neste aparelho. Ao jogar <b>Online</b> com amigos, os placares sincronizam sozinhos — ou troque códigos pelo WhatsApp/Discord!
    </div>
  </div>`;
}
$('rankb').onclick=()=>{renderRanking();$('shop').style.display='flex';if(getRankCloudUrl()){syncMyRank(true);fetchCloudRank()}};
(function pingBetaVisit(){
  try{
    if(sessionStorage.getItem('kerb_v645_ping'))return;
    sessionStorage.setItem('kerb_v645_ping','1');
    const url=getRankCloudUrl();if(!url)return;
    const me=getMyRankEntry();
    fetch(url+'/kerberos_visits/'+encodeURIComponent(me.uid)+'.json',{
      method:'PUT',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({uid:me.uid,name:me.name,ts:Date.now(),dev:touch?'mobile':'pc',ver:'v64.34'})
    }).catch(()=>{});
  }catch(e){}
})();
$('onlineb').onclick=openOnlineLobby;$('onlineb').addEventListener('touchend',e=>{e.preventDefault();openOnlineLobby()},{passive:false});

function applyExpedition(){
  const ex=EXPS[expIdx];
  if(ex.dark){sun.intensity=.12;hemi.intensity=.22;sunS.visible=false;torch.distance=Math.max(torch.distance,62);torch.intensity=2.4}
}
const startNewExp=(e)=>{
  if(e&&e.cancelable)e.preventDefault();
  if(playing)return;
  try{
    if(!window.CONT){applyShop();tut=3;if(typeof resetQuickTut==='function')resetQuickTut()}else applyShopPassives();
    applyExpedition();
    applyEquippedSkin();
    try{syncMyRank(true)}catch(e){}
    if($('splash3d'))$('splash3d').style.display='none';$('ov').style.display='none';
    if(!window.CONT&&!mp.on){playOpeningCutscene();return}
    playing=true;drone();
    showLog(`<b>Expedição ${EXPS[expIdx].n}:</b> Conserte os 3 sistemas da nave e derrote os <b>3 Guardiões das Chaves</b>!`);
  }catch(err){
    if($('splash3d'))$('splash3d').style.display='none';$('ov').style.display='none';
    playing=true;
    showLog('<b style="color:#ff6b4a">Erro ao iniciar:</b> '+err.message);
  }
};
$('go').onclick=startNewExp;
$('go').addEventListener('touchend',startNewExp,{passive:false});
const openHordeSetup=(e)=>{
  if(e&&e.cancelable)e.preventDefault();
  if(playing)return;
  if($('hordepick'))$('hordepick').style.display='flex';
  snd(520,.09,'sine',.07,780);
};
function launchHorde(isAuto){
  if(playing)return;
  if($('hordepick'))$('hordepick').style.display='none';
  hordeMode=true;hordeAuto=!!isAuto;hordeWaveActive=false;hordeWave=0;pulseT=0;_hbSig='';
  tut=3;expIdx=0;applyShop();applyEquippedSkin();
  if(colosso){S.remove(colosso);enemies=enemies.filter(e=>e!==colosso);colosso=null}
  if(sen){S.remove(sen);enemies=enemies.filter(e=>e!==sen);sen=null}
  if(esp){S.remove(esp);enemies=enemies.filter(e=>e!==esp);esp=null}
  if(titan){S.remove(titan);enemies=enemies.filter(e=>e!==titan);titan=null}
  if(leviatan){leviatan.segs.forEach(s=>S.remove(s.m));leviatan=null}
  baseLv=2;addDome(2);scrap+=36;crys+=3;ammo+=60;gren+=2;mineCnt+=3;
  place('solar',B.x-5,B.z-4,0);place('tower',B.x-7,B.z+2,0);place('wall',B.x-9,B.z-1,Math.PI/2);
  pos.set(B.x,0,B.z+3);try{syncMyRank(true)}catch(e){}
  if($('splash3d'))$('splash3d').style.display='none';
  $('ov').style.display='none';playing=true;drone();
  if(typeof updPcKeysBar==='function')updPcKeysBar();
  updHordeBar(true);
  if(hordeAuto){
    showLog('<b>MODO HORDA AUTOMÁTICO!</b> As ondas chegarão sozinhas a cada 25s — você pode pausar para Manual lá em cima!');
    setTimeout(()=>{if(playing&&hordeMode&&hordeAuto&&hordeWave===0)spawnHordeWave()},2500);
  }else{
    showLog('<b>MODO HORDA — PREPARAÇÃO MANUAL!</b> Construa sua base com calma na <b>Bancada [E]</b> e aperte <b>▶ INICIAR ONDA 1</b> lá em cima quando estiver pronto!');
  }
}
function toggleHordeAuto(){
  if(!hordeMode)return;
  hordeAuto=!hordeAuto;pulseT=0;
  snd(hordeAuto?680:440,.12,'sine',.09,hordeAuto?980:320);
  showLog(hordeAuto?'<b>Horda: MODO AUTOMÁTICO ativado!</b> Próxima onda chegará sozinha pelo cronômetro.':'<b>Horda: MODO MANUAL ativado!</b> As próximas ondas só começam quando você clicar em <b>▶ INICIAR ONDA</b>!');
  updHordeBar(true);
}
function callNextHordeManual(){
  if(!playing||!hordeMode)return;
  if(paused){closeCraft();paused=false}
  pulseT=0;spawnHordeWave();updHordeBar(true);
}
let _hbSig='';
function updHordeBar(force){
  const bar=$('hordebar');if(!bar)return;
  if(!hordeMode||!playing||paused){if(_hbSig!=='off'){bar.style.display='none';_hbSig='off'}return}
  const alive=enemies.filter(e=>!e.userData.dead&&!e.userData.illus).length;
  if(hordeWaveActive&&alive===0){
    hordeWaveActive=false;
    if(!hordeAuto){
      snd(740,.28,'sine',.12,1260);
      showLog(`<b style="color:#55ff99">ONDA ${hordeWave} CONCLUÍDA!</b> Prepare sua base com calma e aperte <b>▶ INICIAR ONDA ${hordeWave+1}</b> quando estiver pronto!`);
    }
  }
  const nxt=hordeWave+1;
  const rem=Math.max(1,Math.ceil(25-pulseT));
  const sig=hordeAuto?`A|${hordeWave}|${alive}|${rem}`:`M|${hordeWave}|${alive}|${hordeWaveActive?1:0}`;
  if(!force&&sig===_hbSig)return;
  _hbSig=sig;
  bar.style.display='flex';
  if(!hordeAuto){
    if(!hordeWaveActive){
      bar.innerHTML=`<span class="hb-st" style="color:#55ff99">PREPARAÇÃO · BASE SEGURA</span>
        <button class="hb-go" onclick="callNextHordeManual()">▶ INICIAR ONDA ${nxt}</button>
        <button class="hb-mode" onclick="toggleHordeAuto()">AUTO: OFF</button>`;
    }else{
      bar.innerHTML=`<span class="hb-st" style="color:#ffd34a">ONDA ${hordeWave} · RESTAM ${alive}</span>
        <button class="hb-go rush" onclick="callNextHordeManual()">+ CHAMAR ONDA ${nxt}</button>
        <button class="hb-mode" onclick="toggleHordeAuto()">AUTO: OFF</button>`;
    }
  }else{
    bar.innerHTML=`<span class="hb-st" style="color:#ff9a85">AUTO · ONDA ${hordeWave} (${alive} vivos) · PRÓX: ${rem}s</span>
      <button class="hb-go rush" onclick="callNextHordeManual()">▶ CHAMAR JÁ</button>
      <button class="hb-mode on" onclick="toggleHordeAuto()">AUTO: ON</button>`;
  }
}
$('hordeb').onclick=openHordeSetup;
$('hordeb').addEventListener('touchend',openHordeSetup,{passive:false});

function exportSaveCode(){
  save();
  try{
    const raw=localStorage.getItem('kerb9');
    if(!raw){showLog('Inicie uma expedição primeiro para gerar um código de save.');return}
    const b64=btoa(unescape(encodeURIComponent(raw)));
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(b64).catch(()=>{});
    prompt('Copie este Código de Save (funciona em qualquer versão do arquivo):',b64);
  }catch(e){showLog('Não foi possível exportar o código.')}
}
function importSaveCode(){
  const inp=prompt('Cole aqui o Código de Save copiado da versão anterior:');
  if(!inp)return;
  try{
    const json=decodeURIComponent(escape(atob(inp.trim())));
    const parsed=JSON.parse(json);
    if(!parsed||typeof parsed!=='object')throw new Error('Inválido');
    sv=parsed;
    try{localStorage.setItem('kerb9',json)}catch(e){}
    $('cont').style.display='inline-flex';
    $('cont').onclick();
  }catch(e){alert('Código de save inválido. Verifique se copiou o texto inteiro.')}
}
if($('impb')){$('impb').onclick=importSaveCode;$('impb').addEventListener('touchend',e=>{e.preventDefault();importSaveCode()},{passive:false})}
function save(){
  if(hordeMode||mp.on)return;
  try{localStorage.setItem('kerb9',JSON.stringify({
    o2,hp,scrap,ammo,dmg,logsFound,crys,maxO2,spdM,gren,mineCnt,bcnCnt,have,wpn,solved,baseLv,rs,stash,steel,radS,qi,mined,stage,keys3,bossDone,sk,skp,ice,arm,thr,kills,res,expIdx,nestsDead,
    rk,nextCardK,cardStep,rvUp,dayT,batChg,colossoDead,senDead,espDead,titanDead,leviDead,leviArmor,chipsOwned,wpnChip,ult,relics,hasRov:!!rover,hasMech:!!mech,meteorOre,darkMatter,ecoDead,ecoAura,robots:robots.map(r=>r.role),tut,fuel,maxFuel,bio,tonT,tonA,tonR,hasScout,tonUses,baseName,baseCol,vehCol,rvMag,bunkers:BUNKERS.map(b=>[b.vaultOpen?1:0,b.sw]),obs:OBELISKS.map(o=>o.scanned?1:0),
    rx:reactor.x,rz:reactor.z,rSt:reactor.state,gSt:geyser.state,antD:antennas.map(a=>a.done),
    crw:crew.map(c=>[c.state,c.x,c.z]),nst:nests.map(n=>[n.hp,n.dead]),
    temp,iceShard,spice,nectar,foodInv,physStr,physStam,physAgi,physXp,bodyFat,fatigue,physArms,physLegs,physCore,fitMode,accState,hasHover:!!hover,scanDone:SCAN_POIS.map(p=>p.done?1:0),scanUnl,spore,obsidian,solarGlass,pearl,buriedRelic,sporeBomb,mirrorShield,obsHammer,seeds,ghPlanted,hasRod,fishInv,tankFish,gymWeights,gymSelW,gymBonus,mechUp,vegaSpec,dungMax:DUNG.maxFloor,crewQuests,
    marsStage,vanceDead,marsIron,marsRuby,stStage,korrDead,aethelUnlocked,aethelStage,krakenDead,fendaUnlocked,fendaStage,korr2Dead,earthUnlocked,earthStage,finalBossDead,sagaEnding,x:pos.x,z:pos.z,got:[...got].filter(i=>i<N0),built:built.map(b=>[b.t,b.x,b.z,b.r,b.hp,b.lv||1])
  }))}catch(e){}
}
setInterval(()=>{if(playing&&!paused&&!hordeMode)save()},8000);
let sv=null;try{sv=JSON.parse(localStorage.getItem('kerb9'))}catch(e){}
if(sv){$('cont').style.display='inline-flex';$('cont').addEventListener('touchend',e=>{e.preventDefault();$('cont').onclick()},{passive:false})}
$('cont').onclick=()=>{
  try{
    if(!sv||typeof sv!=='object')throw new Error('Save inválido');
    ({o2=100,hp=100,scrap=8,ammo=35,dmg=1,logsFound=0,crys=0,maxO2=100,spdM=1,gren=3,mineCnt=1,bcnCnt=1,have=[1,0,0,0,0,0,0],wpn=0,solved=false,sk=sk,skp=skp,ice=ice,arm=arm,thr=thr,kills=kills,baseLv=baseLv,rs=rs,stash=stash,steel=steel,radS=radS,qi=qi,mined=mined,stage=stage,keys3=keys3,bossDone=bossDone,res=0,expIdx=0,nestsDead=0,rk=rk,nextCardK=5,cardStep=7,rvUp=rvUp,dayT=0,batChg=0,colossoDead=false,senDead=false,espDead=false,titanDead=false,leviDead=false,leviArmor=false,chipsOwned={homing:0,explosive:0,vamp:0,triple:0},wpnChip=['','','','','','',''],ult=0,relics={ice:0,bal:0,grav:0,solar:0},fuel=150,maxFuel=150,bio=0,tonT=0,tonA=0,tonR=0,hasScout=false,tonUses=0,baseName='HELIOS-9',baseCol='#4fd1ff',vehCol='#d97324',rvMag=0,meteorOre=0,darkMatter=0,ecoDead=false,ecoAura=false}=sv);
    sk=sk||{a:0,r:0,s:0};rs=Array.isArray(rs)?rs:[0,0,0];stash=stash||{s:0,c:0};
    rk=Object.assign({ric:0,vamp:0,drn:0,cryo:0,ovr:0,gho:0,shd:0,mag:0},rk||{});
    rvUp=Object.assign({bump:0,tur:0,turb:0,tank:0},rvUp||{});
    chipsOwned=Object.assign({homing:0,explosive:0,vamp:0,triple:0},chipsOwned||{});
    if(!Array.isArray(wpnChip))wpnChip=['','','','','','',''];
    while(wpnChip.length<7)wpnChip.push('');
    relics=Object.assign({ice:0,bal:0,grav:0,solar:0},relics||{});
    ({marsStage=0,vanceDead=false,marsIron=0,marsRuby=0,stStage=0,korrDead=false,aethelUnlocked=false,aethelStage=0,krakenDead=false,fendaUnlocked=false,fendaStage=0,korr2Dead=false,earthUnlocked=false,earthStage=0,finalBossDead=false,sagaEnding=''}=sv);
    if(!Array.isArray(have))have=[1,0,0,0,0,0,0];
    while(have.length<7)have.push(0);
    if(!have[wpn])wpn=0;
    applyBaseTheme();
    if(sv.bunkers)sv.bunkers.forEach(([vo,sw],bi)=>{const bk=BUNKERS[bi];if(bk){bk.vaultOpen=!!vo;bk.sw=sw||[0,0,0];if(bk.sw.every(Boolean)){bk.light.color.setHex(0x55ff99);bk.light.intensity=2.4}if(vo){const vt=bunkerVaultMeshes.find(x=>x.bkId==bk.id);if(vt){vt.vCore.visible=false;vt.vLbl.visible=false}}bunkerSwMeshes.filter(s=>s.bkId==bk.id&&bk.sw[s.si]).forEach(s=>{s.led.material.color.setHex(0x55ff99);s.lbl.visible=false})}});
    if(sv.obs)sv.obs.forEach((sc,oi)=>{if(sc&&OBELISKS[oi]){OBELISKS[oi].scanned=true;OBELISKS[oi].lbl.visible=false;OBELISKS[oi].ring.material.color.setHex(0x55ff99)}});
    if(!rvUp.tank)rvUp.tank=0;maxFuel=rvUp.tank>=2?400:rvUp.tank>=1?250:150;fuel=Math.min(maxFuel,fuel||maxFuel);
    pos.x=Number.isFinite(sv.x)?sv.x:6;pos.z=Number.isFinite(sv.z)?sv.z:6;
    got=new Set(Array.isArray(sv.got)?sv.got:[]);
    items=items.filter(m=>{const k=got.has(m.userData.i);if(k)S.remove(m);return!k});
    if(sv.temp!==undefined)temp=sv.temp;
    iceShard=sv.iceShard||0;spice=sv.spice||0;nectar=sv.nectar||0;
    if(sv.foodInv)Object.assign(foodInv,sv.foodInv);
    physStr=sv.physStr||0;physArms=sv.physArms||0;physLegs=sv.physLegs||0;physCore=sv.physCore||0;fitMode=!!sv.fitMode;if(sv.accState)accState=Object.assign(accState,sv.accState);if(sv.hasHover)mkHover();if(sv.scanDone)sv.scanDone.forEach((v,i)=>{if(v&&SCAN_POIS[i]){SCAN_POIS[i].done=1;SCAN_POIS[i].orb.visible=false;SCAN_POIS[i].lbl.visible=false;SCAN_POIS[i].rg.material.color.setHex(0x55ff99)}});if(sv.scanUnl)scanUnl=Object.assign(scanUnl,sv.scanUnl);spore=sv.spore||0;obsidian=sv.obsidian||0;solarGlass=sv.solarGlass||0;pearl=sv.pearl||0;buriedRelic=sv.buriedRelic||0;sporeBomb=sv.sporeBomb||0;mirrorShield=sv.mirrorShield||0;obsHammer=sv.obsHammer||0;if(obsHammer)applyObsHammer();if(sv.seeds)seeds=Object.assign(seeds,sv.seeds);if(sv.ghPlanted)ghPlanted=Object.assign(ghPlanted,sv.ghPlanted);hasRod=!!sv.hasRod;if(sv.fishInv)fishInv=Object.assign(fishInv,sv.fishInv);if(Array.isArray(sv.tankFish)){tankFish=sv.tankFish;syncAquariumFish()}physStam=sv.physStam||0;physAgi=sv.physAgi||0;bodyFat=sv.bodyFat||0;fatigue=sv.fatigue||0;gymSelW=sv.gymSelW||'w20';
    if(sv.physXp)Object.assign(physXp,sv.physXp);if(sv.gymWeights)Object.assign(gymWeights,sv.gymWeights);if(sv.gymBonus)Object.assign(gymBonus,sv.gymBonus);if(sv.mechUp)Object.assign(mechUp,sv.mechUp);if(sv.dungMax)DUNG.maxFloor=sv.dungMax;if(sv.vegaSpec)vegaSpec=sv.vegaSpec;
    if(sv.crewQuests)Object.assign(crewQuests,sv.crewQuests);
    applyVegaPhysique();
    if(Array.isArray(sv.built))sv.built.forEach(b=>place(...b));syncAquariumFish();
    for(let i=2;i<=baseLv;i++)addDome(i);
    if(sv.hasRov&&!rover)mkRover();updRoverVis();
    if(sv.hasMech&&!mech)mkMech();applyVehTheme();
    if(Array.isArray(sv.robots))sv.robots.forEach(r=>mkRobot(r));
    else{if(sv.hasBot)mkRobot('e');for(let i=0;i<(sv.mmCnt||0);i++)mkRobot('g')}
    if(sv.rc>0)crys+=sv.rc*2;
    tut=Number.isInteger(sv.tut)?sv.tut:3;
    if(hasScout)mkScoutDrone();
    syncOrbDrones();
    if(colossoDead&&colosso){S.remove(colosso);enemies=enemies.filter(e=>e!==colosso);colosso=null}
    if(senDead&&sen){S.remove(sen);enemies=enemies.filter(e=>e!==sen);sen=null}
    if(espDead&&esp){S.remove(esp);enemies=enemies.filter(e=>e!==esp);esp=null}
    if(titanDead&&titan){S.remove(titan);enemies=enemies.filter(e=>e!==titan);titan=null}
    if(leviDead&&leviatan){leviatan.segs.forEach(s=>S.remove(s.m));leviatan=null}
    if(leviArmor&&levAuraMesh)levAuraMesh.visible=true;
    if(sv.rSt!==undefined){reactor.state=sv.rSt;reactor.x=sv.rx;reactor.z=sv.rz;reactor.g.position.set(reactor.x,H(reactor.x,reactor.z),reactor.z);if(reactor.state>0){reactor.ray.visible=false;reactor.s.visible=false}if(reactor.state==2)reactor.g.visible=false}
    if(sv.gSt!==undefined){geyser.state=sv.gSt;if(geyser.state==2){geyser.ray.visible=false;geyser.s.visible=false}}
    if(sv.antD)sv.antD.forEach((d,i)=>{if(d&&antennas[i]){antennas[i].done=1;antennas[i].led.material.color.setHex(0x55ff99);antennas[i].ray.material.color.setHex(0x55ff99);antennas[i].s.visible=false}});
    if(sv.crw)sv.crw.forEach(([st,cx,cz],i)=>{if(crew[i]){crew[i].state=st;crew[i].x=cx;crew[i].z=cz;crew[i].m.position.set(cx,H(cx,cz),cz);if(st>0){crew[i].s.visible=false;crew[i].h.visible=false}}});
    if(sv.nst)sv.nst.forEach(([nhp,nd],i)=>{if(nests[i]){nests[i].hp=nhp;nests[i].dead=nd;if(nd)S.remove(nests[i].g)}});
    updShipStatus();window.CONT=1;startNewExp();
  }catch(err){
    try{localStorage.removeItem('kerb9')}catch(e){}
    window.CONT=0;$('cont').style.display='none';
    alert('Save antigo incompatível foi limpo. Toque em INICIAR EXPEDIÇÃO para entrar!');
  }
};
let logT=0;function showLog(t){const l=$('log');l.innerHTML=t;l.style.display='block';clearTimeout(logT);logT=setTimeout(()=>l.style.display='none',7000)}
function end(msg,win){
  if(!playing)return;
  if(!win&&admGod){hp=100;o2=maxO2;temp=100;en=100;return;}
  if(!win&&mp.on&&mp.mode==='pvp'){mpTriggerElim(msg,window._lastPvpKiller||'');window._lastPvpKiller='';return}
  if(!win&&mp.on&&mp.mode==='coop'&&Object.keys(mp.peers).length>0&&!mp.downed){
    mp.downed=true;mp.downT=25;hp=1;rid=false;inMech=false;fireH=false;
    snd(180,.5,'sawtooth',.16,70);
    mpAddChat(`<b>${mpGetName()} caiu!</b> Corra para reanimar com [E]!`,'pvp');
    mpSend({t:'chat',who:'SOS',msg:`${mpGetName()} caiu! Reanime em 25s!`});
    return;
  }
  // Campanha: morrer não apaga o save. O renascimento acontece no fim do quadro.
  if(!win&&!hordeMode){if(!deathMsg)deathMsg=msg;hp=Math.max(hp,1);return}
  if(!hordeMode)try{localStorage.removeItem('kerb9')}catch(e){}
  if(win)checkContracts(true);
  const cr=earn(win);
  if(win&&SV.rkStats)SV.rkStats.wins=(SV.rkStats.wins||0)+1;
  syncMyRank(true);
  if(hordeMode)msg+=` Você resistiu até a <b>Onda ${hordeWave}</b> (${kills} abates).`;
  msg+=`<br><br><b style='color:#ffd34a'>+${cr} créditos</b> para a loja${!hordeMode&&expIdx>0?` (${EXPS[expIdx].n} x${EXPS[expIdx].mult})`:''}.`;
  playing=false;closeCraft();$('bossbar').style.display='none';$('evbar').style.display='none';$('takeoffb').style.display='none';$('dronehud').style.display='none';$('invbtn').style.display='none';scoutOn=false;
  $('ov').style.display='flex';$('ov').innerHTML=`<h1>${window.ET||(hordeMode?'FIM DA HORDA':win?'RESGATADA':'FIM')}</h1><p>${msg}</p><button onclick="location.reload()">JOGAR DE NOVO</button>`;
}
function respawn(){
  const msg=deathMsg;deathMsg=null;
  if(tmapOpen)toggleTMap();
  closeCraft();if(scoutOn)toggleScout();bCancel();
  // Ponto de superfície onde Vega caiu (dentro de bunker/dimensão usa a entrada)
  const out=(curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave)&&savedOutPos?savedOutPos:{x:pos.x,z:pos.z};
  if(reactor.state==1){reactor.state=0;reactor.x=out.x;reactor.z=out.z;reactor.g.position.set(out.x,H(out.x,out.z),out.z);reactor.ray.visible=true;reactor.s.visible=true}
  crew.forEach((c,i)=>{
    if(c.state==1){c.state=0;c.x=out.x+(i?1.5:-1.5);c.z=out.z;c.s.visible=true;c.h.visible=true;c.m.visible=true;c.m.position.set(c.x,H(c.x,c.z),c.z)}
    else if(c.state==3){c.state=2;c.x=B.x+(i?-4.5:4.5);c.z=B.z+4}
  });
  const lose=v=>Math.floor(Math.max(0,v)*.3);
  const ls=lose(scrap),lc=lose(crys),la=lose(steel),lb=lose(bio),lm=lose(ammo-35);
  scrap-=ls;crys-=lc;steel-=la;bio-=lb;ammo=Math.max(35,ammo-lm);
  curBunker=-1;inPulseDim=false;savedOutPos=null;rid=false;inMech=false;fireH=false;mineH=false;jetH=false;shH=false;run=false;
  pos.set(B.x,0,B.z+3);vx=vz=tvx=tvz=0;jh=0;jv=0;dashInv=4;
  hp=100;o2=maxO2;en=100;temp=100;res=Math.min(res,30);chillT=0;
  // Limpa o perigo imediato e reinicia os chefes que estavam em combate
  for(const b of eb)S.remove(b.m);eb=[];
  const SPEC=['col','sen','esp','tit','b','eco'];
  enemies=enemies.filter(e=>{if(SPEC.includes(e.userData.ty)||Math.hypot(e.position.x-B.x,e.position.z-B.z)>40)return true;S.remove(e);return false});
  const EM={col:0x1b6ca8,sen:0xff2200,esp:0xb044ff,tit:0x661400};
  for(const g of[colosso,sen,esp,titan])if(g&&!g.userData.dead&&g.userData.aggro){const u=g.userData;u.aggro=0;u.hp=u.maxHp;u.chg=0;u.fz=0;u.burn=0;u.b.material.emissive.setHex(EM[u.ty]);g.position.set(u.homeX,H(u.homeX,u.homeZ),u.homeZ)}
  if(boss&&!bossDone){S.remove(boss);enemies=enemies.filter(e=>e!==boss);boss=null}
  if(ecoBoss&&!ecoDead){S.remove(ecoBoss);enemies=enemies.filter(e=>e!==ecoBoss);ecoBoss=null}
  if(leviatan&&leviatan.aggro){leviatan.segs.forEach(sg=>S.remove(sg.m));leviatan=null;spawnLeviatan()}
  $('bossbar').style.display='none';
  save();
  openSysUI(()=>{$('sysui').innerHTML=sysHead('VOCÊ CAIU','PROTOCOLO DE EMERGÊNCIA: RENASCIMENTO NA BASE','med','#ff6b4a','')+
    `<div class="sbody"><div class="sgrid"><div class="scard" style="grid-column:1/-1"><b>${msg}</b><small>Perdido (30% do que você carregava): ${ls} sucata, ${lc} cristais, ${la} aço, ${lb} biomassa e ${lm} munição.<br>Armas, melhorias, construções e o baú continuam salvos.</small><button style="width:100%;padding:12px;background:#55ff99;color:#001810" onclick="closeCraft()">VOLTAR AO JOGO</button></div></div></div>`});
}
function ending(){
  if(!playing)return;
  $('bossbar').style.display='none';
  openSysUI(()=>{
    const cs=crewSavedCount();
    const secret=res>=70?`<div class="scard ok" style="border-color:#c66bff"><div><div class="sh"><b>[SECRETO] Soberana de Kerberos</b><span class="btag" style="background:rgba(198,107,255,.22);color:#e3b3ff">RES ${Math.round(res)}%</span></div><small>Sincronize sua mente com o coração da lua e assuma o comando absoluto do pulso.</small></div><button style="width:100%;background:#c66bff;color:#140320" onclick="fin(3)">Assumir o Controle do Pulso</button></div>`:'';
    $('sysui').innerHTML=sysHead('CORAÇÃO DE KERBEROS · MAREK CAI',`TRIPULAÇÃO RESGATADA: ${cs}/2 · RESSONÂNCIA: ${Math.round(res)}%`,'pulse','#ffd34a','')+
    `<div class="sbody"><div class="sgrid">
      <div class="scard ok"><div><div class="sh"><b>Decolar na Nave para Marte Habitável (Ato 2)</b><span class="btag ok">Final 1</span></div><small>${cs==2?'Decolagem completa com Dra. Anselmo e Téc. Okafor a bordo!':cs==1?'Decolagem com 1 sobrevivente resgatado.':'Decolagem solo deixando a equipe para trás.'}</small></div><button style="width:100%;background:#55ff99;color:#001810" onclick="fin(0)">Iniciar Decolagem 3D</button></div>
      <div class="scard"><div><div class="sh"><b>Destruir a Cratera</b><span class="btag lk">Final 2</span></div><small>Detone o núcleo no fundo da cratera para silenciar o pulso da lua para sempre.</small></div><button style="width:100%;background:#ff6b4a;color:#001018" onclick="fin(1)">Detonar Núcleo</button></div>
      <div class="scard"><div><div class="sh"><b>Responder à Voz</b><span class="btag dn">Final 3</span></div><small>Aceite o chamado antigo de Kerberos e torne-se parte da consciência lunar.</small></div><button style="width:100%" onclick="fin(2)">Aceitar o Chamado</button></div>
      ${secret}
    </div></div>`;
  });
}
function startTakeoff(msg){
  closeCraft();if(scoutOn)toggleScout();paused=true;rid=false;laserLine.visible=false;
  A.visible=false;crew.forEach(c=>{if(c.state>=2)c.m.visible=false});
  if(shipAnim){shipAnim.spPed.visible=false;shipAnim.spScr.visible=false}
  ['hud','mm','psb','invbtn','acts','goal','joy','run','fire','ctxacts'].forEach(id=>{const el=$(id);if(el)el.style.display='none'});
  $('takeoffb').style.display='block';
  takeoff={t:0,msg};
  snd(65,3.8,'sawtooth',.24,180);
}
function fin(i){
  const cs=crewSavedCount();
  const f0=cs==2?'Você decola com a Dra. Anselmo e o Téc. Okafor a bordo! Toda a equipe da Helios-9 volta para a Terra com as provas do que vive sob Kerberos.':cs==1?'Você decola levando um sobrevivente da Helios-9. Na órbita, olham para trás pensando em quem ficou para trás na lua.':'Você decola sozinha após onze dias de silêncio. Sobreviveu, mas o peso de deixar a tripulação na lua ecoa como o pulso.';
  const F=[['RESGATADA',f0],['A LUA SILENCIA','Você detona o núcleo na cratera. A explosão cala o pulso para sempre. Em órbita, a Terra recebe apenas um aviso: nunca pousem em Kerberos.'],['COMPANHIA','Você responde à voz. O pulso e o seu coração se tornam um só. A lua nunca mais está sozinha, e as Sombras finalmente descansam.'],['SOBERANA DE KERBEROS','Com a mente sincronizada em alta Ressonância, você não foge nem se rende — você domina o pulso. As Sombras se curvam e Kerberos desperta sob o seu comando.']];
  window.ET=F[i][0];
  if(i===0){startTakeoff(F[0][1]);return}
  closeCraft();end(F[i][1],true);
}
function stage1(){stage=1;showLog('<b>Nave 100% pronta e transmissor ativo!</b> O sinal sobe… mas algo trava a decolagem lá da cratera! Pegue as <b>3 chaves de cristal</b> para abrir o fundo da cratera e encarar Marek.');snd(100,1.2,'sine',.3,40)}

// 4. EVENTOS DINÂMICOS DE RÁDIO (Cápsula SOS, Tempestade Magnética, Caixa-Preta)
function triggerRandomEvent(){
  if(hordeMode||activeEv||stormT>0||stormWarn>0||dropPod||blackBox)return;
  const r=Math.random();
  if(r<.38){
    // Cápsula de suprimentos da Helios
    const p=rp(145),px=p.x,pz=p.z;
    const g=new THREE.Group();
    const pod=new THREE.Mesh(new THREE.CylinderGeometry(.9,1.2,2.1,10),new THREE.MeshStandardMaterial({color:0xffd34a,emissive:0xff9a2e,emissiveIntensity:.4,metalness:.5}));pod.position.y=1.05;
    const ray=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,65,8),new THREE.MeshBasicMaterial({color:0xffd34a,transparent:true,opacity:.22,fog:false}));ray.position.y=32;
    const s=lbl('CÁPSULA DE SUPRIMENTOS',0xffd34a);s.position.y=2.8;
    g.add(pod,ray,s);g.position.set(px,H(px,pz),pz);S.add(g);
    dropPod={x:px,z:pz,g,t:55,mt:55};
    burst(px,H(px,pz)+1,pz,0xffaa33,30,10);snd(90,.6,'sawtooth',.2,35);
    showLog('<b>RÁDIO SOS:</b> Uma Cápsula de Suprimentos caiu em Kerberos! Siga o feixe <b>dourado</b> antes que expire (55s)!');
  }else if(r<.7){
    // Tempestade Magnética
    stormWarn=12;
    snd(520,.3,'square',.1,320);
    showLog('<b>ALERTA METEOROLÓGICO:</b> Tempestade Magnética em <b>12 segundos</b>! Abrigue-se na Base ou no Rover!');
  }else if(r<.82){
    meteorT=20;meteorSp=1.2;
    snd(120,.7,'sawtooth',.2,45);
    showLog('<b>CHUVA DE METEOROS!</b> Fragmentos de Meteorito caindo do céu — colete o minério raro para criar Armas Mk4!');
  }else if(r<.93){
    bloodT=28;snd(75,1.0,'sawtooth',.24,35);shake=.45;
    for(let i=0;i<3;i++){const a=Math.random()*6.28,dist=18+Math.random()*28;addItem('dark',pos.x+Math.cos(a)*dist,pos.z+Math.sin(a)*dist)}
    showLog('<b>ECLIPSE DE SANGUE!</b> Céu vermelho e terremotos lunares! Colete <b>Matéria Escura</b> para o Canhão de Buraco Negro!');
  }else{
    // Sinal de Caixa-Preta (detector de proximidade)
    const p=rp(145),px=p.x,pz=p.z;
    const g=new THREE.Mesh(new THREE.BoxGeometry(.7,.5,.7),new THREE.MeshStandardMaterial({color:0x1b2430,emissive:0xffd34a,emissiveIntensity:.8}));
    g.position.set(px,H(px,pz)+.5,pz);S.add(g);
    blackBox={x:px,z:pz,g,t:75};
    snd(900,.2,'sine',.1,1200);
    showLog('<b>SINAL DE CAIXA-PRETA:</b> O radar detectou um sinal secreto! Os bipes aceleram conforme você se aproxima.');
  }
}

// === SISTEMA DE POÇAS ÁCIDAS & SINERGIA DOS INIMIGOS (v26) ===
const acidPools=[],acidGeo=new THREE.CircleGeometry(1,20);acidGeo.rotateX(-Math.PI/2);
function spawnAcidPool(x,z,rad){
  if(acidPools.length>=12){const old=acidPools.shift();S.remove(old.m);old.mat.dispose()}
  const mat=new THREE.MeshBasicMaterial({color:0x55ff33,transparent:true,opacity:.52,side:THREE.DoubleSide,depthWrite:false});
  const m=new THREE.Mesh(acidGeo,mat);m.position.set(x,(curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet==='mars'||curPlanet==='station'||curPlanet==='aethel'||curPlanet==='fenda'||curPlanet==='earth'?0:H(x,z))+.09,z);m.scale.setScalar(rad||2.8);
  S.add(m);acidPools.push({m,mat,x,z,rad:rad||2.8,l:7.5,dcd:0});
}
function updAcidPools(dt){
  let w=0;
  for(let i=0;i<acidPools.length;i++){
    const ap=acidPools[i];ap.l-=dt;ap.dcd=Math.max(0,ap.dcd-dt);
    if(ap.l<=0){S.remove(ap.m);ap.mat.dispose();continue}
    ap.mat.opacity=Math.min(.52,ap.l*.18)*(0.85+Math.sin(tm*8+i)*.15);
    if(!scoutOn&&jh<.35&&!rid&&!inMech&&Math.hypot(pos.x-ap.x,pos.z-ap.z)<ap.rad){
      chillT=Math.max(chillT,.4);
      if(ap.dcd<=0){ap.dcd=.65;hurt(4);dmgPop(pos.x,pos.y+1.4,pos.z,'ÁCIDO!','#77ff33')}
    }
    acidPools[w++]=ap;
  }
  acidPools.length=w;
}

// Combate e inimigos (IA Tática, Sinergia, Sombra Bruta & Sombra Ácida) (v26)
function mkEnemy(illus,ty,isElite){
  ty=ty||'n';
  const g=new THREE.Group();
  const baseCol=illus?0x4a186a:ty=='k'?0x3b1206:ty=='br'?0x241016:ty=='sp'?0x0e2b14:ty=='st'?0x0a1c36:ty=='su'?0x24063d:ty=='b'?0x24040a:ty=='r'?0x2d0826:ty=='s'?0x1c1230:0x160722;
  const emCol=isElite?0xffd34a:illus?0xd066ff:ty=='k'?0xff4400:ty=='br'?0xff2e4c:ty=='sp'?0x55ff33:ty=='st'?0x20a8ff:ty=='su'?0xe055ff:ty=='b'?0xff2200:ty=='r'?0xff44aa:ty=='s'?0xff8822:0x8822cc;
  const isStealth=(ty=='st'),isGhost=!!(illus||isStealth);
  const mat=new THREE.MeshStandardMaterial({color:baseCol,emissive:emCol,emissiveIntensity:illus?.9:isElite?.78:.52,flatShading:true,metalness:.42,roughness:.38,transparent:isGhost,opacity:illus?.48:isStealth?.18:1});
  const matDark=new THREE.MeshStandardMaterial({color:0x120a18,roughness:.55,metalness:.62,flatShading:true,transparent:isGhost,opacity:illus?.55:isStealth?.24:1});
  const matArmor=new THREE.MeshStandardMaterial({color:0x1f1629,roughness:.42,metalness:.72,flatShading:true,transparent:isGhost,opacity:illus?.55:isStealth?.22:1});
  const mGlow=new THREE.MeshBasicMaterial({color:emCol,transparent:isStealth,opacity:isStealth?.58:1});
  const mCore=new THREE.MeshBasicMaterial({color:isElite?0xfff088:ty=='k'?0xffcc33:ty=='sp'?0xaaff55:ty=='st'?0x7fe8ff:ty=='s'?0xffbb44:emCol,transparent:isStealth,opacity:isStealth?.72:1});
  const add=(geo,m,x,y,z,rx,ry,rz)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;o.castShadow=!illus&&!isStealth;g.add(o);return o};

  let b,sh1=null,sh2=null,rngB=null;
  if(ty=='helios'){
    // Soldado Blindado da Empresa Helios
    const mH=new THREE.MeshStandardMaterial({color:0x1b2432,metalness:.72,roughness:.3});
    const mA=new THREE.MeshStandardMaterial({color:0x364456,metalness:.65,roughness:.35});
    const mR=new THREE.MeshBasicMaterial({color:0xff3b30});
    b=add(new THREE.BoxGeometry(.68,.92,.44),mH,0,1.05,0);
    add(new THREE.BoxGeometry(.52,.35,.14),mA,0,1.16,.22);
    add(new THREE.BoxGeometry(.44,.62,.24),mA,0,1.1,-.32);
    for(const sx of[-.46,.46]){add(new THREE.BoxGeometry(.24,.26,.34),mA,sx,1.38,0);add(new THREE.BoxGeometry(.2,.62,.22),mH,sx*.42,.34,0)}
    add(new THREE.SphereGeometry(.28,12,10),mH,0,1.72,0);
    add(new THREE.BoxGeometry(.38,.12,.16),mR,0,1.74,.22);
    add(new THREE.BoxGeometry(.14,.16,.88),mA,.42,1.08,.44);
    add(new THREE.BoxGeometry(.08,.06,.35),mR,.42,1.12,.75);
  }else if(ty=='hdron'){
    // Drone Tático da Empresa Helios
    const mD=new THREE.MeshStandardMaterial({color:0x273242,metalness:.78,roughness:.28});
    const mR=new THREE.MeshBasicMaterial({color:0xff4422});
    b=add(new THREE.OctahedronGeometry(.58,0),mD,0,1.8,0);
    add(new THREE.SphereGeometry(.22,10,10),mR,0,1.8,.48);
    add(new THREE.TorusGeometry(.82,.06,6,20),mR,0,1.8,0,Math.PI/2);
    for(const sx of[-.62,.62])add(new THREE.CylinderGeometry(.06,.07,.65,6),mD,sx,1.62,.35,Math.PI/2);
  }else if(ty=='mimic'){
    // Mímico de Cogumelo
    const mSt=new THREE.MeshStandardMaterial({color:0x1b3b4b,roughness:.6});
    const mCp=new THREE.MeshStandardMaterial({color:0x33ffd6,emissive:0x10ccaa,emissiveIntensity:.85,roughness:.25});
    b=add(new THREE.CylinderGeometry(.38,.52,1.2,8),mSt,0,.6,0);
    add(new THREE.SphereGeometry(1.25,12,8,0,6.28,0,1.45),mCp,0,1.2,0);
    for(const sx of[-.35,.35])add(new THREE.SphereGeometry(.14,6,6),new THREE.MeshBasicMaterial({color:0xff2244}),sx,.95,.48);
  }else if(ty=='glass'){
    // Golem de Vidro
    const mGl=new THREE.MeshStandardMaterial({color:0xa8eeff,emissive:0x2299cc,emissiveIntensity:.75,metalness:.92,roughness:.08,transparent:true,opacity:.86,flatShading:true});
    b=add(new THREE.OctahedronGeometry(1.15,0),mGl,0,1.4,0);b.scale.set(1.1,1.4,1.0);
    for(const sx of[-1.05,1.05])add(new THREE.OctahedronGeometry(.48,0),mGl,sx,1.35,.25);
    add(new THREE.OctahedronGeometry(.42,0),new THREE.MeshBasicMaterial({color:0xffffff}),0,1.5,.68);
  }else if(ty=='lurker'){
    // Lurker do Teto
    const mLk=new THREE.MeshStandardMaterial({color:0x1a0b2e,emissive:0x00e5ff,emissiveIntensity:.75,flatShading:true});
    b=add(new THREE.ConeGeometry(.62,1.65,6),mLk,0,.85,0,Math.PI);
    for(const sx of[-.7,.7])add(new THREE.BoxGeometry(.9,.12,.38),mLk,sx,1.0,0,0,0,sx*.4);
  }else if(ty=='r'){
    // 1. Sombra Rápida (Predadora Quadrúpede/Aerodinâmica — v64.32)
    b=add(new THREE.ConeGeometry(.46,1.72,6),mat,0,.82,0,1.35);
    add(new THREE.BoxGeometry(.54,.24,.88),matArmor,0,.95,.05,-.12);
    add(new THREE.DodecahedronGeometry(.32,0),matDark,0,.98,.72);
    add(new THREE.ConeGeometry(.14,.38,4),matArmor,0,.84,.96,1.55);
    for(const ex of[-.13,.13])add(new THREE.BoxGeometry(.11,.055,.1),mCore,ex,1.05,.98,0,0,-ex*.4);
    for(let i=0;i<5;i++)add(new THREE.ConeGeometry(.12-i*.012,.56-i*.05,4),i%2?mGlow:matDark,0,1.18-i*.09,.38-i*.32,-.52);
    for(const sx of[-.48,.48]){
      add(new THREE.BoxGeometry(.15,.2,.98),matArmor,sx,.56,.28,.36);
      add(new THREE.ConeGeometry(.09,.68,4),mGlow,sx,.42,.88,1.48);
      add(new THREE.BoxGeometry(.14,.55,.22),matDark,sx*.92,.35,-.42,-.45);
    }
    add(new THREE.ConeGeometry(.15,1.25,5),mGlow,0,.74,-1.08,-1.28);
    sh1=add(new THREE.OctahedronGeometry(.13,0),mGlow,.62,.95,-.3);
    sh2=add(new THREE.OctahedronGeometry(.13,0),mGlow,-.62,.95,-.3);
  }else if(ty=='k'){
    // 2. Sombra Kamikaze (Bomba Viva Instável — v64.32)
    b=add(new THREE.IcosahedronGeometry(.82,0),mat,0,1.08,0);
    add(new THREE.SphereGeometry(.56,12,10),mCore,0,1.08,.26);
    for(let i=0;i<8;i++){
      const a=i*.785;
      add(new THREE.ConeGeometry(.17,.74,4),i%2?mGlow:matDark,Math.cos(a)*.86,1.08,Math.sin(a)*.86,0,-a,-Math.PI/2);
    }
    for(const sx of[-.58,.58]){
      add(new THREE.BoxGeometry(.22,.56,.26),matArmor,sx,.52,.12,0,0,sx*.22);
      add(new THREE.BoxGeometry(.18,.44,.22),matDark,sx*.78,.22,.28);
    }
    for(const ex of[-.18,.18])add(new THREE.BoxGeometry(.14,.09,.1),new THREE.MeshBasicMaterial({color:0xffee66}),ex,1.34,.74,0,0,-ex*.5);
    rngB=add(new THREE.TorusGeometry(1.12,.065,6,22),mGlow,0,1.08,0,Math.PI/2);
    sh1=add(new THREE.TetrahedronGeometry(.2),mCore,.95,1.55,0);
    sh2=add(new THREE.TetrahedronGeometry(.2),mCore,-.95,1.55,0);
  }else if(ty=='br'){
    // 3. Sombra Bruta (Colosso Tanque com Escudo de Obsidiana — v64.32)
    b=add(new THREE.DodecahedronGeometry(.95,0),mat,0,1.26,0);b.scale.set(1.14,1.08,.94);
    add(new THREE.BoxGeometry(1.58,1.46,.28),matDark,0,1.22,.82);
    add(new THREE.BoxGeometry(1.36,.16,.34),mGlow,0,1.52,.84);
    add(new THREE.BoxGeometry(.22,1.18,.34),mGlow,0,1.16,.84);
    add(new THREE.DodecahedronGeometry(.38,0),matArmor,0,2.08,.18);
    for(const ex of[-.14,.14])add(new THREE.BoxGeometry(.12,.065,.12),mCore,ex,2.1,.52);
    for(const sx of[-.95,.95]){
      add(new THREE.BoxGeometry(.52,1.18,.58),matArmor,sx,1.34,.12);
      add(new THREE.ConeGeometry(.24,.88,4),mGlow,sx,2.04,.08,0,0,-sx*.34);
      add(new THREE.BoxGeometry(.44,.62,.48),matDark,sx*.58,.36,.08);
    }
    rngB=add(new THREE.TorusGeometry(1.24,.065,6,22),mGlow,0,.2,0,Math.PI/2);
  }else if(ty=='sp'){
    // 4. Sombra Ácida (Cuspidora Tóxica com Bolsas Corrosivas — v64.32)
    const mSac=new THREE.MeshStandardMaterial({color:0x1f8f1c,emissive:0x55ff33,emissiveIntensity:1.15,roughness:.18,metalness:.1});
    b=add(new THREE.CylinderGeometry(.38,.58,1.46,7),mat,0,.96,0);
    add(new THREE.BoxGeometry(.58,.46,.52),matArmor,0,1.25,.14);
    add(new THREE.DodecahedronGeometry(.34,0),matDark,0,1.76,.22);
    add(new THREE.CylinderGeometry(.14,.22,.34,6),mSac,0,1.62,.48,Math.PI/2);
    for(const ex of[-.13,.13])add(new THREE.SphereGeometry(.075,8,8),mCore,ex,1.84,.48);
    for(const sx of[-.42,.42]){
      add(new THREE.SphereGeometry(.38,10,8),mSac,sx,1.34,-.34);
      add(new THREE.SphereGeometry(.22,8,6),mSac,sx*.78,1.68,-.22);
      add(new THREE.BoxGeometry(.16,.66,.2),matDark,sx*1.12,.92,.14,.45);
    }
    rngB=add(new THREE.TorusGeometry(.68,.045,6,18),mGlow,0,.18,0,Math.PI/2);
    sh1=add(new THREE.OctahedronGeometry(.18,0),mCore,.82,1.24,0);
    sh2=add(new THREE.OctahedronGeometry(.18,0),mCore,-.82,1.24,0);
  }else if(ty=='s'){
    // 5. Sombra Atiradora (Sniper Flutuante com Canhões Gêmeos — v64.32)
    b=add(new THREE.CylinderGeometry(.28,.54,1.68,6),mat,0,1.06,0);
    add(new THREE.ConeGeometry(.42,.75,6),matArmor,0,.42,0,Math.PI);
    add(new THREE.OctahedronGeometry(.38,0),matDark,0,1.94,0);
    add(new THREE.TorusGeometry(.44,.04,6,16),mGlow,0,1.94,0,Math.PI/2);
    add(new THREE.SphereGeometry(.22,10,10),mCore,0,1.94,.32);
    for(const sx of[-.76,.76]){
      add(new THREE.BoxGeometry(.24,.82,.32),matArmor,sx,1.48,0,0,0,sx*.24);
      add(new THREE.CylinderGeometry(.085,.11,.78,6),matDark,sx,1.52,.42,Math.PI/2);
      add(new THREE.CylinderGeometry(.055,.055,.86,6),mGlow,sx,1.52,.48,Math.PI/2);
    }
    rngB=add(new THREE.TorusGeometry(.68,.045,6,20),mGlow,0,.22,0,Math.PI/2);
    sh1=add(new THREE.OctahedronGeometry(.18,0),mCore,.92,1.38,0);
    sh2=add(new THREE.OctahedronGeometry(.18,0),mCore,-.92,1.38,0);
  }else if(ty=='fl'){
    b=add(new THREE.OctahedronGeometry(.52,1),mat,0,0,0);
    add(new THREE.SphereGeometry(.22,8,8),new THREE.MeshBasicMaterial({color:0xff2a44}),0,0,.45);
    rngB=add(new THREE.TorusGeometry(.95,.06,6,20),new THREE.MeshBasicMaterial({color:0x4fd1ff}),0,.12,0,Math.PI/2);
    sh1=add(new THREE.BoxGeometry(.4,.08,.4),mGlow,.85,.12,0);
    sh2=add(new THREE.BoxGeometry(.4,.08,.4),mGlow,-.85,.12,0);
  }else if(ty=='wg'){
    b=add(new THREE.ConeGeometry(.42,1.3,6),mat,0,0,0,Math.PI/2);
    add(new THREE.SphereGeometry(.22,8,8),new THREE.MeshBasicMaterial({color:0xd844ff}),0,.08,.58);
    sh1=add(new THREE.BoxGeometry(1.45,.07,.65),mGlow,.88,.08,-.1,0,0,.22);
    sh2=add(new THREE.BoxGeometry(1.45,.07,.65),mGlow,-.88,.08,-.1,0,0,-.22);
  }else if(ty=='st'){
    // 6. Sombra Furtiva (Assassina Camuflada com Adagas de Plasma — v64.32)
    b=add(new THREE.ConeGeometry(.46,1.92,5),mat,0,.98,0);
    add(new THREE.ConeGeometry(.34,.62,5),matDark,0,1.96,.08,.35);
    for(const ex of[-.1,.1])add(new THREE.BoxGeometry(.09,.045,.08),mCore,ex,1.88,.34);
    for(const sx of[-.5,.5]){
      add(new THREE.BoxGeometry(.12,.68,.18),matArmor,sx,1.24,.12,.55,0,-sx*.18);
      add(new THREE.BoxGeometry(.055,.12,1.32),mGlow,sx*1.04,1.02,.52);
    }
    rngB=add(new THREE.TorusGeometry(.56,.035,6,18),mGlow,0,.16,0,Math.PI/2);
    sh1=add(new THREE.TetrahedronGeometry(.15),mGlow,.68,1.52,-.2);
    sh2=add(new THREE.TetrahedronGeometry(.15),mGlow,-.68,1.52,-.2);
  }else if(ty=='su'){
    // 7. Sombra Invocadora (Arcanista do Pulso com Cajado e Coroa Orbital — v64.32)
    b=add(new THREE.CylinderGeometry(.34,.76,2.0,7),mat,0,1.02,0);
    add(new THREE.BoxGeometry(.76,.46,.42),matArmor,0,1.48,0);
    add(new THREE.OctahedronGeometry(.24,0),mCore,0,1.46,.28);
    add(new THREE.DodecahedronGeometry(.32,0),matDark,0,2.12,0);
    for(const ex of[-.11,.11])add(new THREE.BoxGeometry(.1,.055,.09),mCore,ex,2.14,.28);
    for(const sx of[-.34,0,.34])add(new THREE.ConeGeometry(.1,.44,4),mGlow,sx,2.52,-.04,-.12,0,-sx*.7);
    rngB=add(new THREE.TorusGeometry(.82,.06,6,24),mGlow,0,2.44,0,Math.PI/2);
    add(new THREE.CylinderGeometry(.055,.065,2.05,6),matDark,.84,1.18,.22);
    add(new THREE.OctahedronGeometry(.28,0),mCore,.84,2.32,.22);
    add(new THREE.TorusGeometry(.36,.035,6,16),mGlow,.84,2.32,.22,.6);
    sh1=add(new THREE.OctahedronGeometry(.2,0),mGlow,.96,1.35,-.1);
    sh2=add(new THREE.OctahedronGeometry(.2,0),mGlow,-.96,1.35,-.1);
  }else if(ty=='b'){
    // Chefe Marek — O Coração de Kerberos (preservado integralmente)
    const mSuit=new THREE.MeshStandardMaterial({color:0x3c4352,map:BOSS_STEEL_TEX,roughness:.45,metalness:.55});
    const mMkD=new THREE.MeshStandardMaterial({color:0x170c1f,roughness:.4,metalness:.72});
    const mCryM=new THREE.MeshStandardMaterial({color:0xd833ff,emissive:0xa614ff,emissiveIntensity:1.35,roughness:.14,metalness:.35,flatShading:true});
    const mHeart=new THREE.MeshStandardMaterial({color:0xff3322,emissive:0xff2200,emissiveIntensity:1.65,roughness:.15});
    const mGld=new THREE.MeshStandardMaterial({color:0xffc233,metalness:.92,roughness:.14});
    const addM=(geo,m,x,y,z,par,rx,ry,rz)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;o.castShadow=true;(par||g).add(o);return o};
    const root=new THREE.Group();root.position.y=.55;g.add(root);
    for(const sx of[-.62,.62]){
      addM(new THREE.CylinderGeometry(.32,.28,1.55,8),mSuit,sx,.92,0,root);
      addM(new THREE.BoxGeometry(.48,.32,.72),mMkD,sx,.18,.1,root);
      addM(new THREE.ConeGeometry(.2,.72,5),mCryM,sx*1.32,1.15,.15,root,.3,0,-sx*.4);
    }
    addM(new THREE.BoxGeometry(1.68,1.82,1.08),mSuit,0,2.55,0,root);
    addM(new THREE.BoxGeometry(1.78,.28,1.16),mGld,0,1.72,0,root);
    b=addM(new THREE.IcosahedronGeometry(.58,0),mHeart,0,2.62,.62,root);
    addM(new THREE.TorusGeometry(.72,.07,6,22),mGld,0,2.62,.58,root);
    addM(new THREE.BoxGeometry(1.2,1.45,.58),mMkD,0,2.65,-.72,root);
    const wings=new THREE.Group();wings.position.set(0,2.75,-.88);root.add(wings);
    for(const sx of[-1,1]){
      addM(new THREE.ConeGeometry(.38,3.25,4),mCryM,sx*1.55,.95,-.35,wings,-.28,0,-sx*.88);
      addM(new THREE.ConeGeometry(.28,2.45,4),mHeart,sx*1.32,-.15,-.22,wings,-.18,0,-sx*1.25);
    }
    const headM=new THREE.Group();headM.position.set(0,3.88,.08);root.add(headM);
    addM(new THREE.SphereGeometry(.62,14,12),mSuit,0,0,0,headM);
    const visM=addM(new THREE.SphereGeometry(.52,14,12),mGld,0,0,.24,headM);visM.scale.set(1.02,.86,.65);
    addM(new THREE.BoxGeometry(.55,.1,.2),mHeart,0,.04,.64,headM,0,0,.22);
    for(const sx of[-1,1])addM(new THREE.ConeGeometry(.22,1.25,5),mCryM,sx*.58,.68,-.05,headM,-.2,0,-sx*.48);
    const armRM=new THREE.Group();armRM.position.set(1.22,3.15,.1);root.add(armRM);
    addM(new THREE.SphereGeometry(.42,10,10),mMkD,0,0,0,armRM);
    addM(new THREE.CylinderGeometry(.24,.22,1.18,8),mSuit,.12,-.62,.15,armRM,.25);
    addM(new THREE.ConeGeometry(.36,2.85,4),mCryM,.22,-1.55,1.35,armRM,Math.PI/2+.35);
    addM(new THREE.OctahedronGeometry(.36,0),mHeart,.22,-1.18,.35,armRM);
    const armLM=new THREE.Group();armLM.position.set(-1.22,3.15,.1);root.add(armLM);
    addM(new THREE.SphereGeometry(.42,10,10),mCryM,0,0,0,armLM);
    addM(new THREE.CylinderGeometry(.24,.22,1.18,8),mSuit,-.12,-.62,.15,armLM,.25);
    for(const cx of[-.18,0,.18])addM(new THREE.ConeGeometry(.1,.65,4),mHeart,-.15+cx,-1.25,.55,armLM,.8);
    const auraM=new THREE.Group();auraM.position.y=.22;g.add(auraM);
    addM(new THREE.TorusGeometry(2.55,.1,6,32),mHeart,0,0,0,auraM,Math.PI/2);
    addM(new THREE.TorusGeometry(3.15,.06,6,32),mCryM,0,.18,0,auraM,Math.PI/2);
    for(let i=0;i<4;i++){const a=i*1.57;addM(new THREE.OctahedronGeometry(.34,0),i%2?mCryM:mHeart,Math.cos(a)*2.85,2.2+Math.sin(i)*.4,Math.sin(a)*2.85,auraM)}
    g._marekAnim={root,heart:b,wings,armR:armRM,armL:armLM,aura:auraM};
  }else{
    // 8. Sombra Comum (Caçadora Blindada com Núcleo e Garras — v64.32)
    b=add(new THREE.OctahedronGeometry(.54,0),mat,0,1.12,0);b.scale.set(1.08,1.52,.84);
    add(new THREE.BoxGeometry(.64,.52,.38),matArmor,0,1.26,.06);
    add(new THREE.OctahedronGeometry(.24,0),mCore,0,1.22,.36);
    add(new THREE.DodecahedronGeometry(.32,0),matDark,0,1.86,.04);
    for(const ex of[-.12,.12])add(new THREE.BoxGeometry(.1,.06,.09),mCore,ex,1.88,.32);
    add(new THREE.ConeGeometry(.12,.42,4),mGlow,0,2.22,-.04,-.25);
    for(const sx of[-.58,.58]){
      add(new THREE.ConeGeometry(.2,.54,4),matDark,sx,1.58,0,0,0,-sx*.55);
      add(new THREE.BoxGeometry(.18,.68,.2),matArmor,sx*1.08,1.18,.2,.85);
      add(new THREE.ConeGeometry(.1,.58,4),mGlow,sx*1.1,.94,.68,1.45);
    }
    rngB=add(new THREE.TorusGeometry(.58,.045,6,18),mGlow,0,.22,0,Math.PI/2);
    sh1=add(new THREE.TetrahedronGeometry(.18),mGlow,.68,1.24,0);
    sh2=add(new THREE.TetrahedronGeometry(.18),mGlow,-.68,.88,0);
  }
  if(isElite){
    add(new THREE.TorusGeometry(.98,.075,6,22),new THREE.MeshBasicMaterial({color:0xffd34a}),0,2.32,0,Math.PI/2);
  }
  g.userData={ty,hp:illus?1:3,maxHp:illus?1:3,cd:0,scd:0,fl:0,ph:Math.random()*6,b,sh1,sh2,rng:rngB,bossAnim:g._marekAnim||null,illus:!!illus,elite:!!isElite,flankDir:Math.random()<.5?-1:1,dodgeCd:1.5+Math.random()*2,raidBase:0};return g;
}
// Escala Dinâmica de Ameaça: acompanha a força real do jogador (mesmo em contas já fortes!)
let comboCnt=0,comboT=0;
function threatMult(){
  const rel=(relics.ice?1:0)+(relics.bal?1:0)+(relics.grav?1:0)+(relics.solar?1:0);
  const cards=Object.values(rk).reduce((a,b)=>a+(b||0),0);
  const wpnPow=have.filter(Boolean).length;
  const gear=(dmg-1)*.72+sk.a*.18+(rs[1]?.28:0)+cards*.16+rel*.32+wpnPow*.08+(inMech?.45:0);
  // Armas, cartas e evoluções pesam só 1/4; abates e progresso da nave continuam iguais
  return 1+gear*.25+Math.min(1.8,kills/35)+shipDoneCount()*.28;
}
function threatLv(){return Math.max(1,Math.floor(threatMult()*1.6))}
function spawnE(maxCap,sx,sz,illus,forceTy){
  if(mp.on&&mp.mode==='coop'&&!mp.isHost&&!_netSync)return null;
  if(enemies.length>=(maxCap||16))return;
  const rr=Math.random();
  const ty=illus?'r':(forceTy||(
    (!hordeMode&&gT<90)?(rr<.28?'r':'n'):
    (!hordeMode&&gT<180)?(rr<.22?'r':rr<.40?'s':rr<.52?'st':'n'):
    (!hordeMode&&gT<300)?(rr<.18?'r':rr<.32?'s':rr<.44?'st':rr<.56?'sp':rr<.66?'k':rr<.76?'fl':rr<.84?'wg':'n'):
    (rr<.15?'r':rr<.25?'k':rr<.36?'s':rr<.46?'sp':rr<.55?'fl':rr<.64?'wg':rr<.73?'st':(gT>=300||hordeWave>=3)&&rr<.83?'br':(gT>=330||hordeWave>=4)&&rr<.91?'su':'n')
  ));
  const tM=threatMult();
  const isElite=!illus&&(gT>240||hordeWave>=3)&&Math.random()<Math.min(.35,Math.max(0,(tM-1.6)*.16));
  const e=mkEnemy(illus,ty,isElite),a=Math.random()*6.28,r=3+Math.random()*6;
  if(mp.on&&mp.isHost)e.userData.netId=mp.nextEid++;
  e.position.set(sx!==undefined?sx:CR.x+Math.cos(a)*r,0,sz!==undefined?sz:CR.z+Math.sin(a)*r);S.add(e);
  if(illus){e.scale.setScalar(.95);enemies.push(e);return e}
  const mult=(hordeMode?1+hordeWave*.16:1)*(EXPS[expIdx].fastP?1.2:1)*tM*(isElite?2.1:1);
  const mhp=Math.ceil({n:3,r:2,k:6,s:3.5,sp:4.5,st:4,br:11,su:7,fl:3.5,wg:3.5}[ty]*mult);
  Object.assign(e.userData,{ty,hp:mhp,maxHp:mhp,ramCd:0,shld:isElite?3:0,elite:isElite});
  e.scale.setScalar({n:1,r:.85,k:1.35,s:.98,sp:1.05,st:.96,br:1.32,su:1.15}[ty]*(isElite?1.2:1));
  if(ty=='su')e.userData.sumT=5.0;
  enemies.push(e);return e;
}
function wave(){showLog('<b>ATAQUE COORDENADO:</b> Esquadrão de Sombras avançando sobre a base!');snd(200,.8,'sawtooth',.12,120);for(let i=0;i<2+baseLv;i++){const a=Math.random()*6.28,e=spawnE(18,B.x+Math.cos(a)*30,B.z+Math.sin(a)*30);if(e&&i%2===0)e.userData.raidBase=1}}
function spawnHordeWave(){
  if(!playing||!hordeMode)return;
  if(hordeWave>0&&hordeWave%2==0)setTimeout(()=>{if(playing&&!paused)openCardDraft('Onda '+hordeWave+' vencida — Escolha 1 Carta!')},600);
  hordeWave++;hordeWaveActive=true;checkContracts();
  const cnt=Math.min(20,3+hordeWave*2);
  showLog(`<b>HORDA — ONDA ${hordeWave}!</b> ${cnt} Sombras avançando na base!`);
  snd(180,.9,'sawtooth',.16,95);
  for(let i=0;i<cnt;i++){const a=Math.random()*6.28,dist=26+Math.random()*12;spawnE(24,B.x+Math.cos(a)*dist,B.z+Math.sin(a)*dist)}
  if(hordeWave%3==0){scrap+=6;ammo+=15;o2=Math.min(maxO2,o2+30);showLog(`<b>Suprimentos da Onda ${hordeWave}:</b> +6 sucata, +15 munição, +30 O₂!`)}
}
function gainK(){
  kills++;
  comboCnt++;comboT=6.5;ult=Math.min(100,ult+(12+Math.min(10,comboCnt*2))*ultMul);
  if(comboCnt>=2)bonusCr+=Math.min(12,comboCnt);
  if(comboCnt==5)showLog('<b>FRENESI x5!</b> +15% cadência de tiro e créditos bônus por abate!');
  if(rk.vamp){hp=Math.min(100,hp+4*rk.vamp);en=Math.min(100,en+8*rk.vamp)}
  if(kills%5==0){skp++;showLog('<b>Ponto de habilidade!</b> Gaste na bancada.')}
  if(kills>=nextCardK){nextCardK+=cardStep;cardStep=Math.min(14,cardStep+2);setTimeout(()=>{if(playing&&!paused)openCardDraft('Nível alcançado ('+kills+' abates) — Escolha 1 Carta!')},250)}
}
function killE(e){
  if(e.userData&&!e.userData.dead){
    if(e.userData.ty==='mimic'){spore+=2;if(Math.random()<.5)seeds.bio++;showLog('<b>Mímico de Cogumelo abatido!</b> +2 Esporos Luminosos!')}
    else if(e.userData.ty==='glass'){obsidian+=2;solarGlass+=2;if(Math.random()<.5)seeds.obs++;showLog('<b>Golem de Vidro estilhaçado!</b> +2 Obsidiana e +2 Vidro Solar!')}
    else if(e.userData.ty==='lurker'){pearl+=2;if(Math.random()<.5)seeds.cav++;showLog('<b>Lurker do Teto abatido!</b> +2 Pérolas Abissais!')}
  }
  const u=e.userData;if(u.dead)return;u.dead=1;
  const _isBoss=['b','col','sen','esp','tit','vance','korrath','omega','korr','kraken','vex','korr2','finalBoss'].includes(u.ty);
  if(_isBoss){petCelebT=3.5;addPassXP(65,12);}else if(!u.illus){addPassXP(8,0);}
  if(!u.illus&&!inMech&&typeof addWpnMasteryKill==='function')addWpnMasteryKill(wpn);
  if(u.illus){burst(e.position.x,1.2,e.position.z,0xd077ff,16,7);dmgPop(e.position.x,e.position.y,e.position.z,'ILUSÃO','#e3b3ff');return}
  const x=e.position.x,z=e.position.z;
  if(rk.cryo){
    burst(x,H(x,z)+1,z,0x9fe8ff,18,7);
    for(const e2 of enemies)if(e2!==e&&!e2.userData.dead&&Math.hypot(e2.position.x-x,e2.position.z-z)<5.5){e2.userData.fz=3*rk.cryo;e2.userData.hp-=1.5*rk.cryo;dmgPop(e2.position.x,e2.position.y,e2.position.z,1.5*rk.cryo,'#7fe8ff');if(e2.userData.hp<=0)killE(e2)}
  }
  if(u.ty=='col'){
    colossoDead=true;colosso=null;relics.ice=1;addItem('key',e.position.x,e.position.z);showLog('<b>CHAVE DA CRATERA DERRUBADA PELO COLOSSO!</b>');steel+=8;crys+=3;bonusCr+=40;
    if(!boss)$('bossbar').style.display='none';
    burst(x,H(x,z)+1.5,z,0x88eeff,36,11);snd(70,.7,'sawtooth',.22,25);
    showLog('<b>COLOSSO GÉLIDO DERROTADO!</b> Relíquia obtida: <b>Coração Criogênico</b> (-35% frio + tiros congelantes)!');
    checkContracts();return;
  }
  if(u.ty=='sen'){
    senDead=true;sen=null;relics.bal=1;addItem('key',e.position.x,e.position.z);showLog('<b>CHAVE DA CRATERA DERRUBADA PELA SENTINELA!</b>');steel+=7;crys+=2;bonusCr+=40;
    if(!boss)$('bossbar').style.display='none';
    burst(x,H(x,z)+1.5,z,0xff6b4a,36,11);snd(85,.7,'sawtooth',.22,28);
    showLog('<b>SENTINELA CORROMPIDA DERROTADA!</b> Relíquia obtida: <b>Núcleo Balístico</b> (+22% cadência e +15% dano)!');
    checkContracts();return;
  }
  if(u.ty=='esp'){
    espDead=true;esp=null;relics.grav=1;addItem('key',e.position.x,e.position.z);showLog('<b>CHAVE DA CRATERA DERRUBADA PELO ESPECTRO!</b>');crys+=4;skp++;bonusCr+=40;
    if(!boss)$('bossbar').style.display='none';
    burst(x,H(x,z)+1.5,z,0xd066ff,36,11);snd(160,.7,'sine',.22,520);
    showLog('<b>ESPECTRO GRAVITACIONAL DERROTADO!</b> Relíquia obtida: <b>Estabilizador Gravitacional</b> (Salto Duplo Aéreo)!');
    checkContracts();return;
  }
  if(u.ty=='finalBoss'){
    finalBossDead=true;finalBoss=null;earthStage=3;bonusCr+=2000;SV.cr+=2000;saveShop();
    if(earthAnims.altar)earthAnims.altar.visible=true;
    $('bossbar').style.display='none';
    burst(x,4,z,0xffd34a,90,22);spawnShockwave(x,2,z,24,0x4fd1ff,.75);sndBoomHeavy(true);
    showLog('<b style="color:#ffd34a">NÚCLEO HELIOS-ÔMEGA DESTRUÍDO!</b> A Terra foi salva! Vá ao <b>Altar do Destino [E]</b> (ou fale com a Cmdt. Elena) para escolher o <b>Final da Saga</b>!');
    return;
  }
  if(u.ty=='vex'){
    vexDead=true;vexBoss=null;fendaStage=3;bonusCr+=400;
    $('bossbar').style.display='none';
    burst(x,2.5,z,0xff4444,50,15);spawnShockwave(x,1.5,z,13,0xff4444,.45);sndBoomHeavy(true);
    if(!korr2Boss&&!korr2Dead){korr2Boss=mkKorrCosmicBoss();korr2Boss.position.set(FENDA_HUB.x,0,FENDA_HUB.z-74);S.add(korr2Boss);enemies.push(korr2Boss)}
    showLog('<b style="color:#ffd34a">ALMIRANTE VEX DERROTADO!</b> <b>CAP 5.4:</b> O <b>CHANCELER KORR (FORMA CÓSMICA)</b> surgiu no núcleo da Nave-Mãe!');
    return;
  }
  if(u.ty=='korr2'){
    korr2Dead=true;korr2Boss=null;fendaStage=4;earthUnlocked=true;have[10]=1;wpn=10;bonusCr+=1500;SV.cr+=1500;saveShop();
    if(fendaAnims.earthPortal)fendaAnims.earthPortal.visible=true;
    $('bossbar').style.display='none';
    burst(x,3.5,z,0xd844ff,80,20);spawnShockwave(x,2,z,20,0xffd34a,.65);sndBoomHeavy(true);
    showLog('<b style="color:#ffd34a">ATO 5 CONCLUÍDO — CHANCELER KORR DERROTADO!</b> Você ganhou a <b>11ª ARMA: CANHÃO DA FENDA ESTELAR</b> e <b>+1500 créditos</b>! O Portal para o <b>ATO 6 — O DESTINO DA TERRA</b> foi aberto!');
    return;
  }
  if(u.ty=='kraken'){
    krakenDead=true;krakenBoss=null;aethelStage=4;fendaUnlocked=true;bonusCr+=1000;SV.cr+=1000;saveShop();
    if(aethelAnims.fendaPortal)aethelAnims.fendaPortal.visible=true;
    $('bossbar').style.display='none';
    burst(x,3.5,z,0x55ffdd,70,18);spawnShockwave(x,2,z,18,0xffd34a,.6);sndBoomHeavy(true);
    showLog('<b style="color:#ffd34a">ATO 4 CONCLUÍDO — LEVIATÃ OCEÂNICO LIBERTADO!</b> O Portal da <b>Fenda Estelar</b> se abriu na Ilha Norte! +1000 créditos! (Próximo capítulo da saga: <b>Ato 5 — Batalha na Fenda Estelar</b>!)');
    return;
  }
  if(u.ty=='omega'){
    omegaDead=true;omegaBoss=null;stStage=4;bonusCr+=250;
    $('bossbar').style.display='none';
    burst(x,3.0,z,0x00ffff,48,15);spawnShockwave(x,2.0,z,12,0x00ffff,.45);sndBoomHeavy(true);
    if(!korrBoss&&!korrDead){
      korrBoss=mkKorrBoss();korrBoss.position.set(STATION_HUB.x,0,STATION_HUB.z-50);
      S.add(korrBoss);enemies.push(korrBoss);
    }
    showLog('<b style="color:#00ffff">IA SENTINELA ÔMEGA DESTRUÍDA!</b> <b>CAP 3.5:</b> Avance até a <b>Ponte de Comando</b> para enfrentar o <b>CHANCELER KORR</b>!');
    return;
  }
  if(u.ty=='korr'){
    korrDead=true;korrBoss=null;stStage=5;aethelUnlocked=true;bonusCr+=800;SV.cr+=800;saveShop();
    $('bossbar').style.display='none';
    burst(x,2.5,z,0xd844ff,65,18);spawnShockwave(x,1.5,z,16,0xffd34a,.55);sndBoomHeavy(true);
    showLog('<b style="color:#ffd34a">ATO 3 CONCLUÍDO — CHANCELER KORR DERROTADO!</b> Ele fugiu em cápsula para o planeta oceânico <b>AETHEL</b>! Você obteve as <b>Coordenadas de Aethel</b> e <b>+800 créditos</b>! (Próximo capítulo da saga: <b>Ato 4 — Planeta Aethel</b>!)');
    return;
  }
  if(u.ty=='korrath'){
    korrathDead=true;korrathBoss=null;marsIron+=3;marsRuby+=3;bonusCr+=150;
    $('bossbar').style.display='none';
    burst(x,2.0,z,0xff9a2e,42,14);spawnShockwave(x,1.2,z,10,0xff7722,.4);sndBoomHeavy(true);
    showLog('<b>COMANDANTE KORRATH DERROTADO!</b> +3 Ferro Marciano, +3 Rubi! Agora hackeie o <b>Terminal do Projeto Lázaro [E]</b>!');
    return;
  }
  if(u.ty=='vance'){
    vanceDead=true;vanceBoss=null;marsStage=6;marsIron+=5;marsRuby+=4;bonusCr+=300;SV.cr+=300;saveShop();
    $('bossbar').style.display='none';
    burst(x,2.5,z,0xff4422,55,16);spawnShockwave(x,1.5,z,14,0xffaa22,.5);sndBoomHeavy(true);
    showLog('<b>DIRETOR VANCE DERROTADO!</b> Mecha Colosso Helios destruído! +5 Ferro Marciano, +4 Cristal Rubi e +300 créditos! Volte para falar com a <b>Cmdt. Lyra</b>!');
    return;
  }
  if(u.ty=='tit'){
    titanDead=true;titan=null;relics.solar=1;steel+=8;crys+=3;meteorOre++;bonusCr+=50;
    if(!boss)$('bossbar').style.display='none';
    burst(x,H(x,z)+1.8,z,0xff7722,42,14);sndBoomHeavy(true);
    showLog('<b>TITÃ DE MAGMA DERROTADO!</b> Relíquia obtida: <b>Núcleo Solar</b> (Todas as armas e torres agora causam dano de fogo contínuo + imunidade ao calor)!');
    checkContracts();return;
  }
  if(u.ty=='eco'){
    ecoDead=true;ecoBoss=null;ecoAura=true;darkMatter+=2;crys+=4;bonusCr+=80;
    if(!boss)$('bossbar').style.display='none';
    burst(x,1.5,z,0xd844ff,40,14);snd(120,.8,'sine',.24,960);
    showLog('<b>ECO DE VEGA DERROTADA!</b> Aura do Eco obtida (<b>+20% velocidade e +25% dano</b>) +2 Matéria Escura e +80 créditos!');
    return;
  }
  addItem('scrap',x,z);
  if(Math.random()<.5+rk.mag*.2)addItem('scrap',x+.8,z);
  if(Math.random()<.3+rk.mag*.25)addItem('ammo',x,z+.8);
  if((u.ty=='k'||u.ty=='su'||u.ty=='br'||u.elite)&&Math.random()<.55)addItem('cry',x-.8,z);
  if(u.ty=='sp')spawnAcidPool(x,z,2.6);
  if(u.elite){steel++;bonusCr+=10;dmgPop(x,H(x,z)+1.6,z,'ELITE +10cr','#ffd34a')}
}
function triggerCaveStalactites(x,z,rad){
  if(!window.CAVE_STALACTITES)return;
  for(const st of window.CAVE_STALACTITES)if(st.st==='up'&&Math.hypot(st.wx-x,st.wz-z)<rad){st.st='shake';st.t=.55}
}
function boom(x,z,r,d,pl){
  if(inCave)triggerCaveStalactites(x,z,r+10);
  sndBoomHeavy(r>=8);burst(x,H(x,z)+1,z,0xffaa33,26,9);addScorch(x,z,r*.75);hitLeviatanArea(x,z,r,d);
  const by=(curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet==='mars'||curPlanet==='station'||curPlanet==='aethel'||curPlanet==='fenda'||curPlanet==='earth'?0:H(x,z))+1;
  spawnShockwave(x,by,z,r,0xff8822,.3);
  if(SV.q!='ultra'){
    for(let i=0;i<(touch?4:7);i++){
      if(smokes.length>=(touch?16:28))break;
      let sm=smokePool.pop();
      if(!sm){sm=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeTex,transparent:true,opacity:.45,depthWrite:false}));S.add(sm)}
      else{sm.visible=true;sm.material.opacity=.45;sm.material.color.setHex(0xffffff)}
      const a=Math.random()*6.28,rad=Math.random()*r*.45;
      sm.position.set(x+Math.cos(a)*rad,by,z+Math.sin(a)*rad);sm.scale.setScalar(1.3);
      smokes.push({sp:sm,vx:Math.cos(a)*2.2,vy:2.4+Math.random()*1.8,vz:Math.sin(a)*2.2,l:.75,ml:.75,s0:1.3,s1:4.2});
    }
  }
  for(const e of enemies){if(Math.hypot(e.position.x-x,e.position.z-z)<r){e.userData.hp-=d;dmgPop(e.position.x,e.position.y,e.position.z,d,'#ff8844');if(e.userData.hp<=0)killE(e)}}
  for(const n of nests)if(!n.dead&&Math.hypot(n.x-x,n.z-z)<r+1.5)hitNest(n,d);
  mpHitArea(x,z,r,d);
  if(pl&&Math.hypot(pos.x-x,pos.z-z)<r)hurt(d);
}
function hitNest(n,dv){
  n.hp-=dv;dmgPop(n.x,H(n.x,n.z)+1.5,n.z,dv,'#c66bff');burst(n.x,H(n.x,n.z)+1.5,n.z,0xc66bff,8,5);
  if(n.hp<=0&&!n.dead){
    n.dead=1;nestsDead++;S.remove(n.g);crys+=2;bonusCr+=25;
    burst(n.x,H(n.x,n.z)+1.5,n.z,0xd066ff,30,10);spawnDebris(n.x,H(n.x,n.z)+1.5,n.z,0xb044ff,9);addScorch(n.x,n.z,4);snd(80,.6,'sawtooth',.22,30);
    showLog(`<b>Ninho destruído (${nestsDead}/3)!</b> +2 cristais e +25 créditos bônus!`);
    checkContracts();
  }
}
function hurt(d){
  if(admGod||dashInv>0||mp.elim||mp.downed)return;
  d*=arm*(1-.12*rk.shd)*(inMech?.4:1);
  if(shOn)d*=.15-.04*sk.s;
  snd(120,.2,'sawtooth',.1,60);hp-=d;shake=.4;$('hurt').style.opacity=1;setTimeout(()=>$('hurt').style.opacity=0,120);
  if(rk.shd){
    burst(pos.x,pos.y+1,pos.z,0x4fd1ff,16,8);
    for(const e of enemies){const dx=e.position.x-pos.x,dz=e.position.z-pos.z,dist=Math.hypot(dx,dz)||1;if(dist<8){e.position.x+=dx/dist*4;e.position.z+=dz/dist*4;e.userData.hp-=2*rk.shd;if(e.userData.hp<=0)killE(e)}}
  }
  if(hp<=0)end('As Sombras te alcançaram. O pulso continua, paciente.',false);
}
function throwG(){if(gren<=0&&ice>0&&playing&&!paused)return throwI();if(gren<=0||!playing||paused)return;gren--;const x=pos.x+fx*9,z=pos.z+fz*9;snd(400,.2,'sine',.1,200);setTimeout(()=>boom(x,z,5,6,0),800)}
function throwI(){if(ice<=0||!playing||paused)return;ice--;const x=pos.x+fx*9,z=pos.z+fz*9;snd(700,.25,'sine',.08,300);setTimeout(()=>{snd(960,.26,'triangle',.11,360);burst(x,H(x,z)+1,z,0x9fe8ff,32,9.5);spawnIceSpikes(x,z,6.5);for(const e of enemies)if(Math.hypot(e.position.x-x,e.position.z-z)<7){e.userData.fz=5;e.userData.hp-=1;dmgPop(e.position.x,e.position.y,e.position.z,1,'#7fe8ff')}},700)}
function nextW(){for(let i=1;i<=7;i++){const w=(wpn+i)%7;if(have[w]){wpn=w;return}}}
function fire(){
  if(fcd>0||mp.elim||mp.downed)return;
  if(inMech){
    fcd=.18*Math.pow(.85,sk.r);
    let tx=fx,tz=fz,best=38,tg=null;
    for(const e of enemies){const d=Math.hypot(e.position.x-pos.x,e.position.z-pos.z);if(d<best){best=d;tg=e;tx=(e.position.x-pos.x)/d;tz=(e.position.z-pos.z)/d}}
    fx=tx;fz=tz;mechSide*=-1;mechRecoil=1;
    if(mechSide<0)mechRecL=1;else mechRecR=1;
    snd(104,.16,'sawtooth',.16,38);sndNoise(.13,950,.11);
    shake=Math.max(shake,.09);
    const dv=3.6*dmg*(1+.25*rk.ovr);
    for(const side of[mechSide,-mechSide]){
      const isMain=side===mechSide,lag=isMain?0:.35;
      const sx=pos.x+tx*(1.45-lag)-tz*side*1.22,sy=pos.y+2.45,sz=pos.z+tz*(1.45-lag)+tx*side*1.22;
      const m=makeShot('rail',tx,tz);m.position.set(sx,sy,sz);
      bul.push({m,vx:tx*72,vz:tz*72,l:1.1,d:dv,col:0xffd34a,ric:rk.ric,mech:1,trail:1});
      if(isMain){
        muzzleL.color.setHex(0xffc440);muzzleL.intensity=3.2;muzzleL.position.set(sx,sy,sz);
        spawnMuzzleFX(sx,sy,sz,0xffd34a,1.25);
        spawnDirRing(sx+tx*.35,sy,sz+tz*.35,tx,tz,0xffd34a,1.7,.18);
        burst(sx,sy,sz,0xffaa33,6,5.5);
      }else{
        spawnDirRing(sx+tx*.25,sy,sz+tz*.25,tx,tz,0xff9a2e,1.15,.15);
      }
    }
    return;
  }
  const w=WPS[wpn];
  // 7ª Arma: Canhão de Buraco Negro (suga Sombras e explode!)
  if(wpn==6){
    if(en<w.en&&buffA<=0)return;
    fcd=w.cd*Math.pow(.85,sk.r);if(buffA<=0)en=Math.max(0,en-w.en);
    wpnAnim.recoil=1.2;snd(68,.55,'sine',.24,26);sndNoise(.3,600,.14);
    const bhG=new THREE.Group();
    const bhCore=new THREE.Mesh(new THREE.SphereGeometry(.66,14,14),new THREE.MeshBasicMaterial({color:0x040008}));
    const bhAura=new THREE.Mesh(new THREE.SphereGeometry(.92,14,12),new THREE.MeshBasicMaterial({color:0x9b30ff,transparent:true,opacity:.36,blending:THREE.AdditiveBlending,depthWrite:false}));
    const bhRing=new THREE.Mesh(new THREE.TorusGeometry(1.22,.13,8,26),new THREE.MeshBasicMaterial({color:0xe866ff,transparent:true,opacity:.92,blending:THREE.AdditiveBlending,depthWrite:false}));bhRing.rotation.x=Math.PI/2;
    const bhRing2=new THREE.Mesh(new THREE.TorusGeometry(1.58,.06,6,26),new THREE.MeshBasicMaterial({color:0x4fd1ff,transparent:true,opacity:.68,blending:THREE.AdditiveBlending,depthWrite:false}));bhRing2.rotation.set(1.15,.5,0);
    bhG.add(bhCore,bhAura,bhRing,bhRing2);bhG.position.set(pos.x+fx*1.4,pos.y+1.3,pos.z+fz*1.4);S.add(bhG);
    spawnDirRing(pos.x+fx*1.2,pos.y+1.3,pos.z+fz*1.2,fx,fz,0xd844ff,1.9,.24);
    blackHoles.push({g:bhG,ring:bhRing,ring2:bhRing2,aura:bhAura,x:pos.x+fx*1.4,z:pos.z+fz*1.4,vx:fx*16,vz:fz*16,t:2.6});
    return;
  }
  // 6ª Arma: Sabre de Plasma (corta grupos de Sombras + rebate projéteis inimigos!)
  // 11ª Arma: Canhão da Fenda Estelar (Disparo Cósmico Explosivo + Perfurante!)
  if(wpn==10){
    if(en<w.en&&buffA<=0&&infAmmoT<=0){showLog('Sem energia suficiente para o Canhão da Fenda!');return}
    if(buffA<=0&&infAmmoT<=0)en-=w.en;
    fcd=w.cd*Math.pow(.86,sk.r)*(relics.bal?.8:1);
    shake=Math.max(shake,.22);wpnAnim.recoil=1;
    snd(680,.24,'sawtooth',.15,1680);
    const cnt=wpnChip[10]==='triple'?3:1;
    for(let k=0;k<cnt;k++){
      const ang=Math.atan2(fx,fz)+(k-(cnt-1)/2)*.12,dx=Math.sin(ang),dz=Math.cos(ang);
      const m=makeShot('rail',dx,dz);m.position.set(pos.x+dx*1.4,pos.y+1.25,pos.z+dz*1.4);
      const dv=w.d*dmg*(1+.2*sk.a)*(rs[1]?1.25:1)*(1+.25*rk.ovr)*(relics.bal?1.15:1)*(vegaSpec==='hunter'?1.25:1);
      bul.push({m,vx:dx*w.sp,vz:dz*w.sp,l:w.l,d:dv,col:0xd844ff,pierce:1,expl:1,homing:1,vamp:wpnChip[10]==='vamp'?1:0});
    }
    spawnMuzzleFX(pos.x+fx*1.4,pos.y+1.25,pos.z+fz*1.4,0xd844ff,1.2);
    return;
  }
  // 10ª Arma: Lança Estelar de Aethel (Feixe Cósmico Perfurante!)
  if(wpn==9){
    if(en<w.en&&buffA<=0&&infAmmoT<=0){showLog('Sem energia suficiente para a Lança Estelar!');return}
    if(buffA<=0&&infAmmoT<=0)en-=w.en;
    fcd=w.cd*Math.pow(.86,sk.r)*(relics.bal?.8:1);
    shake=Math.max(shake,.18);wpnAnim.recoil=1;
    snd(780,.2,'sine',.14,1580);
    const cnt=wpnChip[9]==='triple'?3:1;
    for(let k=0;k<cnt;k++){
      const ang=Math.atan2(fx,fz)+(k-(cnt-1)/2)*.1,dx=Math.sin(ang),dz=Math.cos(ang);
      const m=makeShot('rail',dx,dz);m.position.set(pos.x+dx*1.4,pos.y+1.25,pos.z+dz*1.4);
      const dv=w.d*dmg*(1+.2*sk.a)*(rs[1]?1.25:1)*(1+.25*rk.ovr)*(relics.bal?1.15:1)*(vegaSpec==='hunter'?1.25:1);
      bul.push({m,vx:dx*w.sp,vz:dz*w.sp,l:w.l,d:dv,col:0x55ffdd,pierce:1,homing:wpnChip[9]==='homing'?1:0,expl:wpnChip[9]==='explosive'?1:0,vamp:wpnChip[9]==='vamp'?1:0});
    }
    spawnMuzzleFX(pos.x+fx*1.4,pos.y+1.25,pos.z+fz*1.4,0x55ffdd,1.0);
    return;
  }
  // 9ª Arma: Canhão Solar Marciano (Esfera Solar Explosiva com rastro de fogo!)
  if(wpn==8){
    if(en<w.en&&buffA<=0&&infAmmoT<=0){showLog('Sem energia suficiente para o Canhão Solar!');return}
    if(buffA<=0&&infAmmoT<=0)en-=w.en;
    fcd=w.cd*Math.pow(.86,sk.r)*(relics.bal?.8:1);
    shake=Math.max(shake,.26);wpnAnim.recoil=1;
    sndBoomHeavy(false);snd(320,.25,'sine',.14,90);
    const cnt=wpnChip[8]==='triple'?3:1;
    for(let k=0;k<cnt;k++){
      const ang=Math.atan2(fx,fz)+(k-(cnt-1)/2)*.14,dx=Math.sin(ang),dz=Math.cos(ang);
      const orb=new THREE.Group();
      orb.add(new THREE.Mesh(new THREE.SphereGeometry(.42,10,10),new THREE.MeshBasicMaterial({color:0xffee66})));
      orb.add(new THREE.Mesh(new THREE.SphereGeometry(.64,10,10),new THREE.MeshBasicMaterial({color:0xff4411,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false})));
      orb.position.set(pos.x+dx*1.4,pos.y+1.25,pos.z+dz*1.4);S.add(orb);
      const dv=w.d*dmg*(1+.2*sk.a)*(rs[1]?1.25:1)*(1+.25*rk.ovr)*(relics.bal?1.15:1)*(vegaSpec==='hunter'?1.25:1);
      bul.push({m:orb,vx:dx*w.sp,vz:dz*w.sp,l:w.l,d:dv,col:0xff8811,expl:1,burn:5,homing:wpnChip[8]==='homing'?1:0,vamp:wpnChip[8]==='vamp'?1:0});
      firePlume(pos.x+dx*1.4,pos.y+1.25,pos.z+dz*1.4,dx*10,dz*10,.8,.3);
    }
    spawnMuzzleFX(pos.x+fx*1.3,pos.y+1.25,pos.z+fz*1.3,0xffaa22,1.1);
    return;
  }
  // 8ª Arma: Martelo Gravitacional (escala com Força e Braços da Academia!)
  if(wpn==7){
    fcd=w.cd*Math.pow(.86,sk.r)*(relics.bal?.8:1);
    slashT=.28;slashDir*=-1;shake=Math.max(shake,.32);
    sndBoomHeavy(false);snd(140,.22,'sawtooth',.16,55);
    const hx=pos.x+fx*2.2,hz=pos.z+fz*2.2,hy=pos.y+1;
    const hmRad=(5.5+physArms*.3)+(obsHammer?3.0:0);spawnShockwave(hx,hy,hz,hmRad,obsHammer?0x9933ff:0xc66bff,.3);if(inCave)triggerCaveStalactites(hx,hz,14);
    burst(hx,hy,hz,0xffd34a,22,10);
    const strScale=1+physStr*.22+physArms*.18;
    const dv=w.d*dmg*(obsHammer?1.6:1)*(1+.2*sk.a)*(rs[1]?1.25:1)*(1+.25*rk.ovr)*(foodBuffKind==='melee'?1.35:1)*strScale;
    const kb=5.5+physStr*1.4+physArms*1.1;
    for(const e of enemies){
      if(e.userData.dead)continue;
      const dx=e.position.x-hx,dz=e.position.z-hz,d=Math.hypot(dx,dz)||1;
      if(d<5.8+physArms*.25){
        e.userData.hp-=dv;e.userData.fl=1;e.userData.fz=1.2;mpDamageNetEnemy(e,dv);
        e.position.x+=dx/d*kb;e.position.z+=dz/d*kb;
        dmgPop(e.position.x,e.position.y+1,e.position.z,'SLAM '+Math.round(dv),'#ffd34a');
        if(e.userData.hp<=0)killE(e);
      }
    }
    hitLeviatanArea(hx,hz,6.5,dv);mpHitArea(hx,hz,6.2,dv);
    return;
  }
  if(wpn==5){
    fcd=w.cd*Math.pow(.84,sk.r)*(relics.bal?.78:1);
    slashT=.22;slashDir*=-1;saberCombo++;
    const sSk=getWpnSkin(5),sCol=sSk==='w5_apollo'?0xffc233:sSk==='w5_nova'?0xc66bff:0x7fe8ff;
    snd(sSk==='w5_nova'?360:300,.14,'sawtooth',.09,sSk==='w5_apollo'?180:130);snd(sSk==='w5_nova'?920:740,.09,'sine',.05,420);
    muzzleL.color.setHex(sCol);muzzleL.intensity=4.2;muzzleL.position.set(pos.x+fx*1.4,pos.y+1.25,pos.z+fz*1.4);
    if((sSk==='w5_apollo'||sSk==='w5_nova')&&saberCombo%3===0){
      if(!window._saberWvG){
        window._saberWvG=new THREE.RingGeometry(.65,1.25,18,1,-1.1,2.2);
        window._saberWvM={
          w5_apollo:new THREE.MeshBasicMaterial({color:0xffc233,transparent:true,opacity:.92,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}),
          w5_nova:new THREE.MeshBasicMaterial({color:0xc66bff,transparent:true,opacity:.92,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false})
        };
      }
      const wv=new THREE.Mesh(window._saberWvG,window._saberWvM[sSk]);
      wv.rotation.x=-Math.PI/2;wv.rotation.z=Math.atan2(fx,fz);
      wv.position.set(pos.x+fx*1.4,pos.y+1.15,pos.z+fz*1.4);S.add(wv);
      const wvD=w.d*1.35*dmg*(1+.2*sk.a)*(rs[1]?1.25:1)*(1+.25*rk.ovr);
      bul.push({m:wv,vx:fx*34,vz:fz*34,l:.65,d:wvD,col:sCol,pierce:1,expl:sSk==='w5_apollo'?1:0});
      snd(sSk==='w5_apollo'?520:640,.2,'sine',.12,sSk==='w5_apollo'?240:980);
    }
    const dv=w.d*dmg*(1+.2*sk.a)*(rs[1]?1.25:1)*(1+.25*rk.ovr)*(relics.bal?1.15:1)*(1+physStr*.12)*(foodBuffKind==='melee'?1.35:1);
    for(const e of enemies){
      if(e.userData.dead)continue;
      const dx=e.position.x-pos.x,dz=e.position.z-pos.z,d=Math.hypot(dx,dz)||1;
      const sCh=wpnChip[5];if(d<(sCh=='triple'?7.2:4.9)&&(d<2.4||(dx*fx+dz*fz)/d>(sCh=='triple'?-.2:.1))){
        if(e.userData.fz>0){e.userData.fz=0;boom(e.position.x,e.position.z,5.5,8*dmg,0);burst(e.position.x,e.position.y+1,e.position.z,0x9fe8ff,22,9);dmgPop(e.position.x,e.position.y+1.2,e.position.z,'ESTILHAÇO!','#7fe8ff')}
        e.userData.hp-=dv;e.userData.fl=1;if(relics.solar)e.userData.burn=4;if(sCh=='vamp')hp=Math.min(100,hp+3);if(sCh=='explosive')boom(e.position.x,e.position.z,3.4,dv*.45,0);
        e.position.x+=dx/d*3.2;e.position.z+=dz/d*3.2;
        burst(e.position.x,e.position.y+1.1,e.position.z,0x7fe8ff,10,6);
        if(!e.userData.illus)dmgPop(e.position.x,e.position.y,e.position.z,dv,'#7fe8ff');
        if(e.userData.hp<=0)killE(e);
      }
    }
    for(const n of nests)if(!n.dead&&Math.hypot(n.x-pos.x,n.z-pos.z)<5)hitNest(n,dv);
    mpHitArea(pos.x+fx*1.8,pos.z+fz*1.8,4.6,dv);
    // #5 PARRY CARREGADO NO SABRE: devolve o tiro inimigo em dobro (2x dano) + explosão + energia!
    for(const b of eb){
      const d=Math.hypot(b.x-pos.x,b.z-pos.z);
      if(d<5.6){
        b.l=0;
        const rvx=-b.vx*2.6,rvz=-b.vz*2.6;
        const m=makeShot('rail',rvx,rvz);m.position.set(b.x,pos.y+1.15,b.z);
        bul.push({m,vx:rvx,vz:rvz,l:1.2,d:9.6*(1+.25*rk.ovr)*(relics.bal?1.15:1)*(vegaSpec==='hunter'?1.25:1),col:0xffd34a,ric:rk.ric+1,expl:1});
        en=Math.min(100,en+12);ult=Math.min(100,ult+8*ultMul);
        spawnShockwave(b.x,pos.y+1.15,b.z,3.8,0xffd34a,.24);
        burst(b.x,pos.y+1.15,b.z,0xffd34a,18,10);
        dmgPop(b.x,pos.y+1.4,b.z,'PARRY CARREGADO x2!','#ffd34a');
        spawnHitRing(b.x,pos.y+1.15,b.z,0x7fe8ff,2.4,.22);
        spawnTeslaBranch(pos.x+fx*.8,pos.y+1.15,pos.z+fz*.8,b.x,pos.y+1.15,b.z);
        snd(1040,.14,'sine',.1,1650);
        dmgPop(b.x,pos.y+1.2,b.z,'REBATIDO!','#7fe8ff');
      }
    }
    return;
  }
  // Lança-chamas (jato volumétrico contínuo + chamas fluidas + queimadura + choque térmico) (v30)
  if(wpn==3){
    if(en<w.en&&buffA<=0)return;
    fcd=w.cd*Math.pow(.85,sk.r)*(relics.bal?.78:1);if(buffA<=0)en=Math.max(0,en-w.en);
    wpnAnim.recoil=.28;
    snd(118,.12,'sawtooth',.05,68);sndNoise(.13,1350,.085);
    const nx=pos.x+fx*1.15-fz*.22,ny=pos.y+(firstPerson?1.46:1.18),nz=pos.z+fz*1.15+fx*.22;
    muzzleL.color.setHex(0xff7218);muzzleL.intensity=1.9;muzzleL.position.set(nx+fx*.8,ny,nz+fz*.8);
    spawnMuzzleFX(nx,ny,nz,0xff9a2e,.58);
    flameJet.g.position.set(nx,ny,nz);flameJet.g.lookAt(nx+fx*10,ny-.18,nz+fz*10);
    flameJet.g.visible=true;flameJet.t=.15;
    if(Math.random()<.22)addScorch(pos.x+fx*(3.5+Math.random()*5.5),pos.z+fz*(3.5+Math.random()*5.5),1.6);
    const dmgVal=w.d*dmg*(1+.2*sk.a)*(rs[1]?1.25:1)*(1+.25*rk.ovr)*(relics.bal?1.15:1);
    const fCh=wpnChip[3],pCnt=fCh=='triple'?6:4;
    for(let i=0;i<pCnt;i++){
      const a=(Math.random()-.5)*(fCh=='triple'?.58:.32),c=Math.cos(a),s=Math.sin(a),dx=fx*c-fz*s,dz=fx*s+fz*c,spd=14+Math.random()*9;
      firePlume(nx+dx*.25,ny+(Math.random()-.5)*.14,nz+dz*.25,dx*spd,dz*spd,.62+Math.random()*.28,.38+Math.random()*.16);
    }
    for(const e of enemies){
      if(e.userData.dead)continue;
      const dx=e.position.x-pos.x,dz=e.position.z-pos.z,d=Math.hypot(dx,dz);
      if(d<11.5&&(dx*fx+dz*fz)/(d||1)>.62){
        const th=e.userData.fz>0,fdv=th?dmgVal*2.5:dmgVal;
        if(th){
          e.userData.fz=0;burst(e.position.x,e.position.y+1,e.position.z,0xfff2cc,14,7);
          spawnHitRing(e.position.x,e.position.y+1,e.position.z,0xffaa33,2.8,.24);
          dmgPop(e.position.x,e.position.y+1.2,e.position.z,'CHOQUE TÉRMICO!','#ffaa44');
        }
        e.userData.hp-=fdv;e.userData.fl=1;e.userData.hitPop=.7;e.userData.burn=Math.max(e.userData.burn||0,3.2);
        if(fCh=='vamp')hp=Math.min(100,hp+2);
        if(fCh=='explosive'&&Math.random()<.3)boom(e.position.x,e.position.z,3,fdv*.8,0);
        flashHitmarker(e.userData.hp<=0?'kill':th?'crit':'hit');
        dmgPop(e.position.x,e.position.y,e.position.z,fdv,th?'#ffe066':'#ff7a33');
        if(e.userData.hp<=0)killE(e);
      }
    }
    for(const n of nests)if(!n.dead&&Math.hypot(n.x-pos.x,n.z-pos.z)<11.5)hitNest(n,dmgVal);
    hitLeviatanArea(pos.x+fx*5.5,pos.z+fz*5.5,6.5,dmgVal);
    mpHitArea(pos.x+fx*4.5,pos.z+fz*4.5,5.5,dmgVal);
    return;
  }
  // Canhão Tesla (salta entre até 3 Sombras!)
  if(wpn==4){
    if(en<w.en)return;
    let first=null,bd=28+5*sk.a,pvpTgt=null;
    for(const e of enemies){const d=Math.hypot(e.position.x-pos.x,e.position.z-pos.z);if(d<bd){bd=d;first=e}}
    if(mp.on&&mp.mode==='pvp')for(const p of Object.values(mp.peers))if(!p.elim){const d=Math.hypot(p.x-pos.x,p.z-pos.z);if(d<bd){bd=d;pvpTgt=p;first=null}}
    if(pvpTgt){
      fcd=w.cd*Math.pow(.82,sk.r)*(relics.bal?.78:1);if(buffA<=0)en=Math.max(0,en-w.en);
      const dv=w.d*dmg*(1+.2*sk.a)*(rs[1]?1.25:1)*(1+.25*rk.ovr)*(relics.bal?1.15:1);
      spawnTeslaBranch(pos.x+fx*.6,pos.y+1.15,pos.z+fz*.6,pvpTgt.x,(pvpTgt.y||0)+1,pvpTgt.z);
      mpSend({t:'shot',x1:pos.x+fx*.6,y1:pos.y+1.15,z1:pos.z+fz*.6,x2:pvpTgt.x,y2:(pvpTgt.y||0)+1,z2:pvpTgt.z,col:0x9ff8ff,jag:1});
      mpHitArea(pvpTgt.x,pvpTgt.z,2.5,dv,{frost:1});snd(680,.18,'sawtooth',.1,260);return;
    }
    if(!first)return;
    fcd=w.cd*Math.pow(.82,sk.r)*(relics.bal?.78:1);if(buffA<=0)en=Math.max(0,en-w.en);
    const dv=w.d*dmg*(1+.2*sk.a)*(rs[1]?1.25:1)*(1+.25*rk.ovr)*(relics.bal?1.15:1);
    const _tNova=getWpnSkin(4)==='w4_nova';
    wpnAnim.recoil=.7;snd(_tNova?780:680,.18,'sawtooth',.1,_tNova?340:260);
    muzzleL.color.setHex(_tNova?0xc66bff:0x7fe8ff);muzzleL.intensity=4;muzzleL.position.set(pos.x+fx*.8,pos.y+1.2,pos.z+fz*.8);
    let curX=pos.x+fx*.6,curY=pos.y+1.15,curZ=pos.z+fz*.6,hit=new Set(),cur=first;
    const tCh=wpnChip[4];const maxHops=(first.userData.fz>0?6:3)+(tCh=='triple'?2:0);if(maxHops>3)dmgPop(first.position.x,first.position.y+1.3,first.position.z,'SUPERCONDUTOR!','#00ffff');
    for(let hop=0;hop<maxHops&&cur;hop++){
      hit.add(cur);
      spawnTeslaBranch(curX,curY,curZ,cur.position.x,cur.position.y+1,cur.position.z);
      if(_tNova)spawnTracer(curX,curY+.08,curZ,cur.position.x,cur.position.y+1.08,cur.position.z,0xc66bff,true);
      spawnHitRing(cur.position.x,cur.position.y+1,cur.position.z,_tNova?0xc66bff:0x00ffff,2.4,.22);
      burst(cur.position.x,cur.position.y+1,cur.position.z,_tNova?(hop%2?0x4fd1ff:0xc66bff):0x7fe8ff,9,5.5);
      cur.userData.hp-=dv;cur.userData.fl=1;cur.userData.hitPop=1;cur.userData.fz=Math.max(cur.userData.fz||0,.8);if(relics.solar)cur.userData.burn=4;if(tCh=='vamp')hp=Math.min(100,hp+3);if(tCh=='explosive')boom(cur.position.x,cur.position.z,3.2,dv*.4,0);
      dmgPop(cur.position.x,cur.position.y,cur.position.z,dv,'#7fe8ff');
      flashHitmarker(cur.userData.hp<=0?'kill':'hit');
      if(cur.userData.hp<=0)killE(cur);
      curX=cur.position.x;curY=cur.position.y+1;curZ=cur.position.z;
      let nxt=null,nbd=12;
      for(const e2 of enemies)if(!hit.has(e2)&&!e2.userData.dead){const d2=Math.hypot(e2.position.x-curX,e2.position.z-curZ);if(d2<nbd){nbd=d2;nxt=e2}}
      cur=nxt;
    }
    return;
  }
  if(ammo<=0&&infAmmoT<=0)return;
  let tx=fx,tz=fz,best=32+6*sk.a,targetE=null;
  for(const e of enemies){const d=Math.hypot(e.position.x-pos.x,e.position.z-pos.z);if(d<best){best=d;targetE=e;tx=(e.position.x-pos.x)/d;tz=(e.position.z-pos.z)/d}}
  if(mp.on&&mp.mode==='pvp')for(const p of Object.values(mp.peers))if(!p.elim){const d=Math.hypot(p.x-pos.x,p.z-pos.z);if(d<best){best=d;targetE={position:{x:p.x,y:p.y||0,z:p.z}};tx=(p.x-pos.x)/d;tz=(p.z-pos.z)/d}}
  if(!targetE)for(const n of nests)if(!n.dead){const d=Math.hypot(n.x-pos.x,n.z-pos.z);if(d<best){best=d;tx=(n.x-pos.x)/d;tz=(n.z-pos.z)/d}}
  fcd=w.cd*Math.pow(.8,sk.r)*(relics.bal?.78:1);if(infAmmoT<=0)ammo=Math.max(0,ammo-w.am);fx=tx;fz=tz;
  wpnAnim.recoil=1;if(wpn==1){snd(160,.16,'sawtooth',.14,48);sndNoise(.14,1400,.12)}else if(wpn==2){snd(130,.22,'sawtooth',.16,38);sndNoise(.18,1800,.14)}else{snd(520,.1,'square',.07,140);sndNoise(.05,2200,.04)}
  const mx=pos.x+tx*.9,my=pos.y+1.15,mz=pos.z+tz*.9;
  const _gSk=getWpnSkin(wpn);
  const fCol=_gSk==='w0_apollo'?0xffd34a:_gSk==='w2_apollo'?0xffc233:_gSk==='w1_nova'?0x4fd1ff:(wpn==1?0xffaa33:wpn==2?0x00eeff:0x4fd1ff);
  muzzleL.color.setHex(fCol);muzzleL.intensity=2.4;muzzleL.position.set(mx,my,mz);
  spawnMuzzleFX(mx,my,mz,fCol,wpn==1?1.15:wpn==2?1.0:.72);
  burst(mx,my,mz,fCol,wpn==1?10:_gSk==='w0_apollo'?7:4,wpn==1?6.5:3.8);
  if(wpn==0){
    // Blaster: anel de pulso comprimido na boca do cano (dourado no Apollo-11)
    spawnDirRing(mx+tx*.3,my,mz+tz*.3,tx,tz,_gSk==='w0_apollo'?0xffd34a:0x4fd1ff,1.1,.16);
  }else if(wpn==1){
    // Escopeta: cone de onda de choque (ciano & ouro na Supernova)
    spawnShotWave(mx,my,mz,tx,tz,_gSk==='w1_nova'?0x4fd1ff:0xffaa33,2.5);
    spawnDirRing(mx+tx*.5,my,mz+tz*.5,tx,tz,_gSk==='w1_nova'?0xffd34a:0xffdd66,1.65,.18);
  }else if(wpn==2){
    // Rifle: feixe hipersônico duplo (dourado de telemetria no Orbital Saturno)
    const rCol=_gSk==='w2_apollo'?0xffc233:0x00e5ff;
    const ex=targetE?targetE.position.x:mx+tx*34,ey=targetE?targetE.position.y+1:my,ez=targetE?targetE.position.z:mz+tz*34;
    spawnTracer(mx,my,mz,ex,ey,ez,0xffffff);spawnTracer(mx,my+.06,mz,ex,ey+.06,ez,rCol);
    const bDist=Math.hypot(ex-mx,ez-mz),rCnt=Math.min(5,Math.max(2,Math.floor(bDist/6)));
    for(let ri=1;ri<=rCnt;ri++){
      const rf=ri/(rCnt+1);
      spawnDirRing(mx+(ex-mx)*rf,my+(ey-my)*rf,mz+(ez-mz)*rf,tx,tz,ri%2?rCol:0xffffff,1.55-rf*.25,.24);
    }
    spawnHitRing(ex,ey,ez,rCol,2.4,.22);burst(ex,ey,ez,_gSk==='w2_apollo'?0xffd34a:0x9ff8ff,9,6);
    if(mp.on)mpSend({t:'shot',x1:mx,y1:my,z1:mz,x2:ex,y2:ey,z2:ez,col:rCol});
  }
  if(wpn!=2&&mp.on){
    const ex=targetE?targetE.position.x:mx+tx*26,ey=targetE?targetE.position.y+1:my,ez=targetE?targetE.position.z:mz+tz*26;
    mpSend({t:'shot',x1:mx,y1:my,z1:mz,x2:ex,y2:ey,z2:ez,col:fCol});
  }
  const kind=wpn==1?'pellet':wpn==2?'rail':'plasma';
  const pCh=wpnChip[wpn],totShots=w.n+(pCh=='triple'?2:0);
  for(let i=0;i<totShots;i++){
    const offT=(pCh=='triple'&&i>=w.n)?((i===w.n?-1:1)*.18):0;
    const stabMul=Math.max(.2,1-physStr*.15);
    const a=(Math.random()-.5)*w.sprd*stabMul+offT,c=Math.cos(a),s=Math.sin(a),dx=tx*c-tz*s,dz=tx*s+tz*c;
    const m=makeShot(kind,dx,dz);m.position.set(mx,my,mz);
    const _bCol=pCh=='explosive'?0xff6622:_gSk==='w0_apollo'?0xffd34a:_gSk==='w2_apollo'?0xffc233:_gSk==='w1_nova'?(i%2?0xffd34a:0x4fd1ff):(wpn==1?0xffaa33:0x4fd1ff);
    bul.push({m,vx:dx*w.sp,vz:dz*w.sp,l:w.l,d:w.d*dmg*(1+.2*sk.a)*(rs[1]?1.25:1)*(1+.25*rk.ovr)*(relics.bal?1.15:1),col:_bCol,ric:rk.ric,homing:pCh=='homing'?1:0,expl:pCh=='explosive'?1:0,vamp:pCh=='vamp'?1:0,trail:wpn==0?1:0,pellet:wpn==1?1:0});
  }
}

// Controles
const keys={};
addEventListener('keydown',e=>{
  if(gymMini){
    if(e.code==='Space'){e.preventDefault();if(gymMini.mode==='hold')gymMini.holding=true;else if(gymMini.mode==='timing')hitGymMini(0)}
    else if(gymMini.mode==='lr'&&(e.code==='KeyA'||e.code==='ArrowLeft')){e.preventDefault();hitGymMini(-1)}
    else if(gymMini.mode==='lr'&&(e.code==='KeyD'||e.code==='ArrowRight')){e.preventDefault();hitGymMini(1)}
    else if(e.code==='Escape'){endGymMini(false)}
    return;
  }
  if(e.target&&e.target.tagName==='INPUT')return;
  if(bmode&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
  keys[e.code]=1;
  if(e.code==='KeyE')toggleCraft();if(e.code==='KeyT')repairNear();if(e.code==='KeyL')upgradeNear();if(e.code==='KeyO')toggleRedAlert();
  if(e.code==='KeyZ')psyPulse();
  if(e.code==='KeyG')throwG();if(e.code==='KeyH'){if(mp.on&&ice<=0)mpSendPing();else throwI();}
  if(e.code==='KeyC')plantMine();if(e.code==='KeyY')plantBeacon();if(e.code==='KeyK')usePortal();
  if(e.code==='KeyR'){if(bmode)brot+=Math.PI/4;else triggerUlt()}if(e.code==='Enter')bConfirm();
  if(e.code==='KeyX'){if(bmode)bCancel();else sellN()}if(e.code==='KeyU')moveN();
  if(e.code==='KeyV')toggleFirstPerson();if(e.code==='KeyH'&&e.shiftKey)grabThrowShadow();if(gymMini&&e.code==='Space'){e.preventDefault();hitGymMini();return}if(e.code==='BracketRight')callRoverAuto();if(e.code==='KeyP')togglePause();if(e.code==='KeyI')openInventory();if(e.code==='BracketLeft')openRadioQuick();if(e.code==='Digit0')fireOrbital(scoutOn);
  if(e.code==='Digit5'&&typeof triggerPetActiveSkill==='function')triggerPetActiveSkill();if(e.code==='Digit6'&&typeof toggleEmoteWheel==='function')toggleEmoteWheel();
  if(e.code==='Digit7')useTonic('T');if(e.code==='Digit8')useTonic('A');if(e.code==='Digit9')useTonic('R');
  if(e.code==='KeyN')toggleScout();
  if((e.code==='KeyF'||e.code==='Space')&&scoutOn){e.preventDefault();scoutMarkGPS()}
  if(e.code==='Tab'){e.preventDefault();toggleTMap()}
  if(e.code==='Escape'){if(scoutOn)toggleScout();if(tmapOpen)toggleTMap();closeCraft();bCancel()}
});
addEventListener('keyup',e=>{keys[e.code]=0;if(gymMini&&e.code==='Space')gymMini.holding=false});
let yaw=0,pitch=.4,jx=0,jy=0,run=false,fireH=false;const ptr={};
addEventListener('pointerdown',e=>{
  if(!playing||paused)return;if(e.target.closest('#tonbar,#hordebar,#dronehud button,#invbtn,#buildbar,#keyhelpb,#mcheck,#tutpop,#petskillb,#emoteb,#emotewheel'))return;
  const t=e.target.id||e.target.closest('.btn')?.id;
  if(t==='craftb'){toggleCraft();return}if(t==='repb'){repairNear();return}if(t==='upgb'){upgradeNear();return}if(t==='rab'){toggleRedAlert();return}
  if(t==='psb'){togglePause();return}
  if(t==='psyb'){psyPulse();return}
  if(t==='dsb'){dashT=true;return}if(t==='mnb'){ptr[e.pointerId]='mine';mineH=true;return}if(t==='scanb'){ptr[e.pointerId]='scan';scanH=true;return}if(t==='fishb'){startFishing();return}
  if(t==='jpb'){ptr[e.pointerId]='jet';jetH=true;return}if(t==='bro'){brot+=Math.PI/4;return}
  if(t==='bok'){bConfirm();return}if(t==='bxx'){bCancel();return}if(t==='tacb'){tacOpen=!tacOpen;$('tacdrawer').classList.toggle('open',tacOpen);snd(640,.06,'sine',.05,880);return}
  if(t==='sqb'){toggleSquadQuick();return}
  if(t==='cam1b'){toggleFirstPerson();return}
  if(t==='callrov'){callRoverAuto();return}
  if(t==='arcb'){openArchive();return}
  if(t==='orbb'){fireOrbital(false);return}
  if(t==='radb'){openRadioQuick();return}if(t==='grabb'){grabThrowShadow();return}
  if(t==='scb'){toggleScout();return}
  if(t==='grb'){throwG();return}if(t==='spbb'){throwSporeBomb();return}if(t==='mneb'){plantMine();return}
  if(t==='bcnb'){plantBeacon();return}if(t==='tpb'){usePortal();return}
  if(e.target.closest('#tacdrawer'))return;
  if(t==='rvb'){toggleR();return}
  if(t==='mcb'){toggleMech();return}if(t==='hvb'){toggleHover();return}
  if(t==='shb'){ptr[e.pointerId]='sh';shH=true;return}
  if(t==='run'){ptr[e.pointerId]='run';run=true}else if(t==='fire'){if(scoutOn){scoutMarkGPS();return}ptr[e.pointerId]='fire';fireH=true}
  else if(t==='joy'||t==='knob'){ptr[e.pointerId]='joy';mv(e)}else ptr[e.pointerId]={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,moved:0,btn:e.button||0};
});
function mv(e){
  const r=$('joy').getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,rad=r.width/2;
  let dx=(e.clientX-cx)/rad,dy=(e.clientY-cy)/rad;const l=Math.hypot(dx,dy);
  if(l>1){dx/=l;dy/=l}
  const dz=.12,nl=l<dz?0:(Math.min(1,l)-dz)/(1-dz);
  jx=l>0?(dx/Math.max(l,.001))*nl:0;jy=l>0?(dy/Math.max(l,.001))*nl:0;
  $('knob').style.transform=`translate(${dx*(rad*.62)}px,${dy*(rad*.62)}px)`;
}
addEventListener('pointermove',e=>{
  if(bmode&&playing&&!paused&&!touch&&!ptr[e.pointerId]&&!(e.target&&e.target.closest('#buildbar,#hud,#mm,#mcheck,#tutpop'))){
    raycastBuildGround(e.clientX,e.clientY);
  }
  const p=ptr[e.pointerId];if(!p)return;
  if(p==='joy')mv(e);
  else if(p.x!==undefined){
    if(p.sx!==undefined&&Math.hypot(e.clientX-p.sx,e.clientY-p.sy)>8)p.moved=1;
    const ddx=(e.clientX-p.x)*.0058*sens,ddy=(e.clientY-p.y)*.004*sens;
    yaw-=ddx;pitch=Math.max(.08,Math.min(1.12,pitch+ddy));
    yawV=-ddx*18;pitV=ddy*14;
    p.x=e.clientX;p.y=e.clientY;
  }
});
addEventListener('contextmenu',e=>{
  if(bmode&&playing&&!paused){e.preventDefault();brot+=Math.PI/4;snd(620,.06,'sine',.06,820)}
});
const up=e=>{
  const p=ptr[e.pointerId];
  if(bmode&&playing&&!paused&&p&&p.sx!==undefined&&!p.moved&&p.btn===0){
    if(raycastBuildGround(e.clientX,e.clientY)){
      gx=Math.round(bAimX);gz=Math.round(bAimZ);
      if(!touch)bConfirm();
      else snd(640,.06,'sine',.06,920);
    }
  }
  if(p==='joy'){jx=jy=0;$('knob').style.transform=''}
  if(p==='run')run=false;if(p==='fire')fireH=false;if(p==='sh')shH=false;if(p==='mine')mineH=false;if(p==='scan')scanH=false;if(p==='jet')jetH=false;
  delete ptr[e.pointerId];
};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
function pad(dt){
  const g=(navigator.getGamepads&&navigator.getGamepads()||[])[0];if(!g)return;
  const a=g.axes,b=g.buttons.map(x=>x.pressed),e=i=>b[i]&&!gpP[i];
  if(Math.abs(a[0])>.18||Math.abs(a[1])>.18){jx=a[0];jy=a[1];gpm=1}else if(gpm){jx=jy=0;gpm=0}
  if(Math.abs(a[2])>.18)yaw-=a[2]*2.6*dt*sens;if(Math.abs(a[3])>.18)pitch=Math.max(.05,Math.min(1.1,pitch+a[3]*1.5*dt));
  if(e(0))toggleCraft();if(e(1))toggleR();if(e(2))throwG();if(e(3))nextW();if(e(9))togglePause();
  gpB=b;gpP=b;
}

// Física (com suporte à Zona de Gravidade Instável e Expedição Gravidade Baixa)
function resolveCol(p,rad){
  for(const c of colliders){const dx=p.x-c.x,dz=p.z-c.z,d=Math.hypot(dx,dz),min=c.r+rad;if(d>0&&d<min){p.x=c.x+dx/d*min;p.z=c.z+dz/d*min}}
}
function phys(dt){
  if(!playing||paused||scoutOn||mp.elim||mp.downed){tvx=tvz=0;return}
  const dCr=Math.hypot(pos.x-CR.x,pos.z-CR.z);
  inNoJetZone=(dCr>26&&dCr<40)||(inVolcanic(pos.x,pos.z)&&Math.abs(pos.x)>42);
  inHeavyGrav=(dCr<=21&&!inPulseDim&&curBunker<0);
  const lowG=!inHeavyGrav&&(inLowG(pos.x,pos.z)||EXPS[expIdx].lowG||inPulseDim);
  const agiJump=1+physAgi*.06-(bodyFat>60?.14:0);
  const grav=(inHeavyGrav?(getPhysLv()>=3?6.2:9.5):lowG?2.4:5.4),jmp=(lowG?9.6:7.4)*agiJump;
  const jt=keys.KeyJ||jetH||gpB[5],air=jh>.06;
  if(jt&&!jl){jBuf=.13;jl=1}
  if(!jt)jl=0;
  jBuf=Math.max(0,jBuf-dt);
  if(!air){coyote=.14;dblJ=relics.grav?1:0;jf=Math.min(100,jf+(18+physStam*3)*jetMul*dt)}
  else coyote=Math.max(0,coyote-dt);

  cliffClimbing=false;
  const slope=Math.hypot(H(pos.x+.8,pos.z)-H(pos.x-.8,pos.z),H(pos.x,pos.z+.8)-H(pos.x,pos.z-.8));
  if(inNoJetZone&&slope>.55&&(Math.hypot(tvx,tvz)>.2||jt)){
    if(physStam>=1&&temp>12){
      cliffClimbing=true;
      const clSpd=1+(physStam+physStr)*.14;
      tvx*=clSpd;tvz*=clSpd;
      temp=Math.max(0,temp-1.1*dt);
    }else{
      tvx*=.32;tvz*=.32;
    }
  }

  if(jBuf>0&&coyote>0){
    jv=jmp;jBuf=0;coyote=0;landDip=-.12;
    snd(190,.12,'sine',.07,340);burst(pos.x,pos.y+.1,pos.z,0xb8a890,6,2.5);
  }else if(jBuf>0&&air&&dblJ>0&&!inNoJetZone){
    dblJ=0;jBuf=0;jv=jmp*1.08;
    snd(340,.16,'sine',.09,720);burst(pos.x,pos.y+.2,pos.z,0xc66bff,14,5);
  }else if(air){
    if(jt&&!inNoJetZone&&jv<2.2&&jf>0){
      jv+=17.5*dt;jf-=22/jetMul*dt;if(Math.random()<.45)burst(pos.x,pos.y+.3,pos.z,0xffaa44,1,2);
      jetSndT-=dt;if(jetSndT<=0){jetSndT=.09;snd(175+Math.random()*50,.09,'sawtooth',.04,130)}
    }else if(jt&&!inNoJetZone&&jv<-2.2)jv=-2.2;
  }

  const movingNow=Math.hypot(tvx,tvz)>.1;
  const k=rid?4.5:air?(jt&&jf>0?6.5:5.2):(movingNow?13.5:11.5);
  vx+=(tvx-vx)*Math.min(1,k*dt);vz+=(tvz-vz)*Math.min(1,k*dt);tvx=tvz=0;
  dcd-=dt;dashInv=Math.max(0,dashInv-dt);
  if((keys.KeyB||dashT)&&dcd<=0&&(inMech||en>=20)){
    if(inMech){
      dcd=2.6;dashT=false;mechStompT=.85;shake=.55;snd(70,.5,'sawtooth',.24,28);spawnTelegraph(pos.x,pos.z,11,.45,0xffd34a);
      burst(pos.x,pos.y+.4,pos.z,0xffd34a,30,12);
      for(const e of enemies){const dx=e.position.x-pos.x,dz=e.position.z-pos.z,d=Math.hypot(dx,dz)||1;if(d<11){e.userData.hp-=8*dmg;e.userData.fz=2.5;e.position.x+=dx/d*5;e.position.z+=dz/d*5;dmgPop(e.position.x,e.position.y,e.position.z,'PISÃO!','#ffd34a');if(e.userData.hp<=0)killE(e)}}
    }else{
    dcd=1.3*Math.pow(.78,rk.gho);dashInv=.38;en-=20;
    vx=fx*20;vz=fz*20;
    snd(320,.22,'sine',.09,780);burst(pos.x,pos.y+.5,pos.z,0x7fe8ff,10,5);
  }}
  dashT=false;
  if(inCave||curBunker>=0||DUNG.inDung||TOWER.inTower||inPulseDim||inShipCabin||curPlanet==='mars'||curPlanet==='station'||curPlanet==='aethel'||curPlanet==='fenda'||curPlanet==='earth'){pos.x+=vx*dt;pos.z+=vz*dt}else{pos.x=Math.max(-355,Math.min(355,pos.x+vx*dt));pos.z=Math.max(-355,Math.min(355,pos.z+vz*dt))}
  if(inShipCabin){pos.x=Math.max(ORBIT_HUB.x-6.2,Math.min(ORBIT_HUB.x+6.2,pos.x));pos.z=Math.max(ORBIT_HUB.z-8.0,Math.min(ORBIT_HUB.z+8.0,pos.z))}
  if(curPlanet==='earth'&&!inShipCabin){
    const dm=Math.hypot(pos.x-EARTH_HUB.x,pos.z-EARTH_HUB.z);
    if(dm>108){pos.x=EARTH_HUB.x+(pos.x-EARTH_HUB.x)/dm*108;pos.z=EARTH_HUB.z+(pos.z-EARTH_HUB.z)/dm*108}
  }
  if(curPlanet==='earth'&&!inShipCabin){
    if(earthStage===0){tg={x:EARTH_HUB.x,z:EARTH_HUB.z+24};gt='ATO 6 · Cap 6.1: Fale com a Cmdt. Elena (Defesa da Terra)'}
    else if(earthStage===1){const c=window.EARTH_CANNONS.find(x=>!x.on);if(c){tg=c;gt=`ATO 6 · Cap 6.2: Reative ${c.name} (${window.EARTH_CANNONS.filter(x=>x.on).length}/3)`}}
    else if(earthStage===2){tg=finalBoss?{x:finalBoss.position.x,z:finalBoss.position.z}:{x:EARTH_HUB.x,z:EARTH_HUB.z-76};gt='ATO 6 · Cap 6.3: Destrua o NÚCLEO HELIOS-ÔMEGA (FINAL!)'}
    else if(earthStage===3){tg={x:EARTH_HUB.x,z:EARTH_HUB.z-88};gt='ATO 6 · Cap 6.4: Vá ao Altar do Destino escolher o Final da Saga!'}
    else{tg={x:EARTH_HUB.x,z:EARTH_HUB.z+44};gt='SAGA KERBEROS ZERADA! Explore os 6 mundos livremente!'}
  }else if(curPlanet==='fenda'&&!inShipCabin){
    const dm=Math.hypot(pos.x-FENDA_HUB.x,pos.z-FENDA_HUB.z);
    if(dm>98){pos.x=FENDA_HUB.x+(pos.x-FENDA_HUB.x)/dm*98;pos.z=FENDA_HUB.z+(pos.z-FENDA_HUB.z)/dm*98}
  }
  if(curPlanet==='earth'&&!inShipCabin){
    const ke=55/112,Pe=(x,z,c,s)=>{let a=(x-pos.x)*ke,b=(z-pos.z)*ke;const l=Math.hypot(a,b);if(l>50){a*=50/l;b*=50/l}mm.fillStyle=c;mm.fillRect(55+a-s/2,55+b-s/2,s,s)};
    Pe(EARTH_HUB.x,EARTH_HUB.z+24,'#4fd1ff',6);Pe(EARTH_HUB.x,EARTH_HUB.z+44,'#55ff99',5);Pe(EARTH_HUB.x,EARTH_HUB.z-76,'#ff2244',7);
    for(const cn of window.EARTH_CANNONS)if(!cn.on)Pe(cn.x,cn.z,'#ffd34a',6);
    for(const elg of window.EARTH_LOGS)if(!elg.got)Pe(elg.x,elg.z,'#ffe699',3);
    for(const e of enemies)if(!e.userData.dead&&e.userData.onEarth)Pe(e.position.x,e.position.z,e.userData.ty==='finalBoss'?'#ff2244':'#ff6b4a',e.userData.ty==='finalBoss'?8:4);
    mm.fillStyle='#4fd1ff';mm.fillRect(53,53,4,4);return;
  }
  if(curPlanet==='fenda'&&!inShipCabin){
    if(fendaStage===0){const c=window.FENDA_CORES.find(x=>!x.down);if(c){tg=c;gt=`ATO 5 · Cap 5.1: Sabote ${c.name} (${window.FENDA_CORES.filter(x=>x.down).length}/3)`}}
    else if(fendaStage===1){tg={x:FENDA_HUB.x,z:FENDA_HUB.z};gt=`ATO 5 · Cap 5.2: Contra-Ataque da Frota (Onda ${fendaWave}/2)`}
    else if(fendaStage===2){tg=vexBoss?{x:vexBoss.position.x,z:vexBoss.position.z}:{x:FENDA_HUB.x,z:FENDA_HUB.z-56};gt='ATO 5 · Cap 5.3: Derrote o ALMIRANTE VEX'}
    else if(fendaStage===3){tg=korr2Boss?{x:korr2Boss.position.x,z:korr2Boss.position.z}:{x:FENDA_HUB.x,z:FENDA_HUB.z-74};gt='ATO 5 · Cap 5.4: Derrote o CHANCELER KORR (CÓSMICO)'}
    else{tg={x:FENDA_HUB.x,z:FENDA_HUB.z+14};gt='ATO 5 CONCLUÍDO! Embarque na Nave (Rumo ao Ato 6: Destino da Terra!)'}
  }else if(curPlanet==='aethel'&&!inShipCabin){
    const dm=Math.hypot(pos.x-AETHEL_HUB.x,pos.z-AETHEL_HUB.z);
    if(dm>96){pos.x=AETHEL_HUB.x+(pos.x-AETHEL_HUB.x)/dm*96;pos.z=AETHEL_HUB.z+(pos.z-AETHEL_HUB.z)/dm*96}
  }
  if(curPlanet==='fenda'&&!inShipCabin){
    const kf=55/102,Pf=(x,z,c,s)=>{let a=(x-pos.x)*kf,b=(z-pos.z)*kf;const l=Math.hypot(a,b);if(l>50){a*=50/l;b*=50/l}mm.fillStyle=c;mm.fillRect(55+a-s/2,55+b-s/2,s,s)};
    Pf(FENDA_HUB.x,FENDA_HUB.z+14,'#55ff99',5);Pf(FENDA_HUB.x,FENDA_HUB.z-70,'#d844ff',7);
    for(const cr of window.FENDA_CORES)if(!cr.down)Pf(cr.x,cr.z,'#ffd34a',6);
    for(const fl of window.FENDA_LOGS)if(!fl.got)Pf(fl.x,fl.z,'#ffe699',3);
    for(const e of enemies)if(!e.userData.dead&&e.userData.onFenda)Pf(e.position.x,e.position.z,e.userData.ty==='korr2'||e.userData.ty==='vex'?'#ff2266':'#ff6b4a',e.userData.ty==='korr2'?7:4);
    mm.fillStyle='#4fd1ff';mm.fillRect(53,53,4,4);return;
  }
  if(curPlanet==='aethel'&&!inShipCabin){
    if(aethelStage===0){tg={x:AETHEL_HUB.x,z:AETHEL_HUB.z-6};gt='ATO 4 · Cap 4.1: Fale com o Arquiteto Solon'}
    else if(aethelStage===1){const g=window.AETHEL_GATES.find(x=>!x.on);if(g){tg=g;gt=`ATO 4 · Cap 4.2: Reative ${g.name} (${window.AETHEL_GATES.filter(x=>x.on).length}/3)`}}
    else if(aethelStage===2){tg={x:AETHEL_HUB.x,z:AETHEL_HUB.z-6};gt='ATO 4 · Cap 4.3: Volte ao Arquiteto Solon (10ª Arma!)'}
    else if(aethelStage===3){tg=krakenBoss?{x:krakenBoss.position.x,z:krakenBoss.position.z}:{x:AETHEL_HUB.x,z:AETHEL_HUB.z-72};gt='ATO 4 · Cap 4.4: Derrote o LEVIATÃ OCEÂNICO'}
    else{tg={x:AETHEL_HUB.x,z:AETHEL_HUB.z+18};gt='ATO 4 CONCLUÍDO! Embarque na Nave (Rumo ao Ato 5: Fenda Estelar)'}
  }else if(curPlanet==='station'&&!inShipCabin){
    if(stStage===0){tg={x:STATION_HUB.x,z:STATION_HUB.z+12};gt='ATO 3 · Cap 3.1: Atravesse os Lasers de Segurança'}
    else if(stStage===1){tg={x:STATION_HUB.x-52,z:STATION_HUB.z};gt='ATO 3 · Cap 3.2: Desative o Núcleo de Gravidade Zero (Oeste)'}
    else if(stStage===2){tg={x:STATION_HUB.x+52,z:STATION_HUB.z};gt='ATO 3 · Cap 3.3: Hackeie os Arquivos de Aethel (Leste)'}
    else if(stStage===3){tg=omegaBoss?{x:omegaBoss.position.x,z:omegaBoss.position.z}:{x:STATION_HUB.x,z:STATION_HUB.z-32};gt='ATO 3 · Cap 3.4: Destrua a IA SENTINELA ÔMEGA'}
    else if(stStage===4){tg=korrBoss?{x:korrBoss.position.x,z:korrBoss.position.z}:{x:STATION_HUB.x,z:STATION_HUB.z-50};gt='ATO 3 · Cap 3.5: Derrote o CHANCELER KORR'}
    else{tg={x:STATION_HUB.x,z:STATION_HUB.z+48};gt='ATO 3 CONCLUÍDO! Embarque na Nave (Rumo ao Ato 4: Aethel)'}
  }else if(curPlanet==='mars'&&!inShipCabin){const dm=Math.hypot(pos.x-MARS_HUB.x,pos.z-MARS_HUB.z);if(dm>155){pos.x=MARS_HUB.x+(pos.x-MARS_HUB.x)/dm*155;pos.z=MARS_HUB.z+(pos.z-MARS_HUB.z)/dm*155}}
  if(curPlanet==='aethel'&&!inShipCabin){
    const ka=55/100,Pa=(x,z,c,s)=>{let a=(x-pos.x)*ka,b=(z-pos.z)*ka;const l=Math.hypot(a,b);if(l>50){a*=50/l;b*=50/l}mm.fillStyle=c;mm.fillRect(55+a-s/2,55+b-s/2,s,s)};
    Pa(AETHEL_HUB.x,AETHEL_HUB.z-6,'#ffd34a',6);Pa(AETHEL_HUB.x,AETHEL_HUB.z+18,'#55ff99',5);Pa(AETHEL_HUB.x,AETHEL_HUB.z-72,'#ff4a40',7);
    for(const gt of window.AETHEL_GATES)if(!gt.on)Pa(gt.x,gt.z,'#55ffdd',6);
    for(const al of window.AETHEL_LOGS)if(!al.got)Pa(al.x,al.z,'#ffe699',3);
    for(const e of enemies)if(!e.userData.dead&&e.userData.onAethel)Pa(e.position.x,e.position.z,e.userData.ty==='kraken'?'#ff2266':'#ff6b4a',e.userData.ty==='kraken'?7:4);
    mm.fillStyle='#4fd1ff';mm.fillRect(53,53,4,4);return;
  }
  if(curPlanet==='station'&&!inShipCabin){
    const rx=pos.x-STATION_HUB.x,rz=pos.z-STATION_HUB.z;
    if(Math.abs(rz)<15.8){pos.x=Math.max(STATION_HUB.x-61,Math.min(STATION_HUB.x+61,pos.x))}
    else{pos.x=Math.max(STATION_HUB.x-16.5,Math.min(STATION_HUB.x+16.5,pos.x))}
    if(Math.abs(rx)<16.5){pos.z=Math.max(STATION_HUB.z-63,Math.min(STATION_HUB.z+63,pos.z))}
    else{pos.z=Math.max(STATION_HUB.z-15.8,Math.min(STATION_HUB.z+15.8,pos.z))}
  }
  if(curBunker>=0){const bk=BUNKERS[curBunker];pos.x=Math.max(bk.vx-9.6,Math.min(bk.vx+9.6,pos.x));pos.z=Math.max(bk.vz-9.6,Math.min(bk.vz+9.6,pos.z))}
  if(DUNG.inDung){pos.x=Math.max(DUNG.x-12.5,Math.min(DUNG.x+12.5,pos.x));pos.z=Math.max(DUNG.z-12.5,Math.min(DUNG.z+12.5,pos.z))}
  if(TOWER.inTower){pos.x=Math.max(TOWER.vx-12.5,Math.min(TOWER.vx+12.5,pos.x));pos.z=Math.max(TOWER.vz-12.5,Math.min(TOWER.vz+12.5,pos.z))}
  if(inCave){const dc=Math.hypot(pos.x-CAVE_HUB.x,pos.z-CAVE_HUB.z);if(dc>45){pos.x=CAVE_HUB.x+(pos.x-CAVE_HUB.x)/dc*45;pos.z=CAVE_HUB.z+(pos.z-CAVE_HUB.z)/dc*45}}
  if(inPulseDim){const dp=Math.hypot(pos.x-PULSE_RIFT.vx,pos.z-PULSE_RIFT.vz);if(dp>25){pos.x=PULSE_RIFT.vx+(pos.x-PULSE_RIFT.vx)/dp*25;pos.z=PULSE_RIFT.vz+(pos.z-PULSE_RIFT.vz)/dp*25}}
  if(jh<2)resolveCol(pos,.6);
  jv-=grav*dt;jh=Math.max(0,jh+jv*dt);
  if(jh==0&&jv<0){
    if(jv<-2.6){landDip=Math.min(.22,-jv*.028);burst(pos.x,pos.y+.1,pos.z,0xb8a890,8,3);snd(80,.18,'sine',.09)}
    jv=0;
  }else if(!air&&Math.hypot(vx,vz)>4.5&&Math.random()<.22)burst(pos.x,pos.y+.1,pos.z,0xb8a890,1,1.4);
  landDip+=(0-landDip)*Math.min(1,12*dt);

  const spdNow=Math.hypot(vx,vz);
  const targetFov=dashInv>0?77:rid?79:spdNow>7.8?72:65;
  if(Math.abs(targetFov-C.fov)>.05){
    C.fov+=(targetFov-C.fov)*Math.min(1,6*dt);
    C.updateProjectionMatrix();
  }
}

function structs(dt){
  if(bmode){
    const ax=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0);
    const az=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);
    if(ax||az){
      if(bCursorMode===0){bAimX=pos.x+fx*4;bAimZ=pos.z+fz*4}
      bCursorMode=2;
      const sx2=Math.sin(yaw),cx2=Math.cos(yaw);
      bAimX+=(ax*cx2+az*sx2)*14*dt;
      bAimZ+=(-ax*sx2+az*cx2)*14*dt;
      const bx2=(mp.on&&mp.mode==='pvp'&&mp.myBase)?mp.myBase.x:B.x;
      const bz2=(mp.on&&mp.mode==='pvp'&&mp.myBase)?mp.myBase.z:B.z;
      const mr2=((mp.on&&mp.mode==='pvp'&&mp.myBase)?19:bR()+1.5)+3;
      const d2=Math.hypot(bAimX-bx2,bAimZ-bz2);
      if(d2>mr2&&d2>.01){bAimX=bx2+(bAimX-bx2)/d2*mr2;bAimZ=bz2+(bAimZ-bz2)/d2*mr2}
    }
    if(bCursorMode===0){
      gx=Math.round(pos.x+fx*4);gz=Math.round(pos.z+fz*4);
    }else{
      gx=Math.round(bAimX);gz=Math.round(bAimZ);
    }
    const bt=bmode.t;
    // Anel Defensivo Inteligente: encaixe automático na borda do domo para Muros, Cercas e Portões!
    if(bt=='wall'||bt=='fence'||bt=='gate'){
      const pr=bR()-.8,db=Math.hypot(gx-B.x,gz-B.z);
      if(Math.abs(db-pr)<2.7){
        const ang=Math.round(Math.atan2(gx-B.x,gz-B.z)/(Math.PI/14))*(Math.PI/14);
        gx=B.x+Math.sin(ang)*pr;gz=B.z+Math.cos(ang)*pr;brot=ang;
      }
    }
    const okP=canPlaceAt(gx,gz);
    ghost.visible=true;ghost.position.set(gx,H(gx,gz),gz);ghostBox.rotation.y=brot;
    const isWall=bt=='wall'||bt=='fence'||bt=='gate',isTur=bt=='tower'||bt=='laser'||bt=='icet';
    const isBigMod=bt=='canteen'||bt=='gym'||bt=='garage';ghostBox.scale.set(isWall?2.6:bt=='gym'?10:bt=='garage'?8.4:bt=='canteen'?7.2:bt=='rpad'?4.8:isTur?1.4:bt=='solar'?2.5:1.8,isWall?1.4:isBigMod?3.6:bt=='rpad'?.25:isTur?1.9:bt=='solar'?1.1:1.4,isWall?.7:bt=='gym'?7.5:bt=='garage'?6.2:bt=='canteen'?5.4:bt=='rpad'?4.8:isTur?1.4:1.6);
    ghostBox.position.y=ghostBox.scale.y/2;
    const rngR=SRANGE[bt]||0;
    ghostRing.visible=rngR>0;if(rngR>0)ghostRing.scale.setScalar(rngR);
    const gCol=okP?0x55ff99:0xff4a40;
    ghostMat.color.setHex(gCol);ghostRingMat.color.setHex(gCol);
    const bb=$('buildbar');
    if(bb){
      bb.style.display=playing&&!paused?'flex':'none';
      const st=$('bb_st'),okb=$('bb_ok');
      if(st){st.textContent=okP?'LOCAL LIVRE':'BLOQUEADO';st.className='bb-st '+(okP?'ok':'no')}
      if(okb)okb.classList.toggle('bad',!okP);
    }
  }else{
    ghost.visible=false;
    if($('buildbar'))$('buildbar').style.display='none';
  }
  $('bro').style.display=$('bok').style.display=$('bxx').style.display='none';
  if(hordeMode&&(!playing||paused))updHordeBar();
  if(!playing||paused)return;
  if(baseAnim&&baseAnim.boundRing)baseAnim.boundRing.scale.setScalar(bR());
  tpCd=Math.max(0,tpCd-dt);psyCd=Math.max(0,psyCd-dt);baseAlert=Math.max(0,baseAlert-dt);
  redAlertCd=Math.max(0,redAlertCd-dt);
  const batList=built.filter(b=>b.t=='bat');
  batMax=batList.reduce((a,b)=>a+(b.lv>=3?350:b.lv==2?200:100),0);batChg=Math.min(batMax,batChg);
  const solarMul=stormT>0?.5:(isNight?0:1);
  const solarGen=Math.floor(built.filter(b=>b.t=='solar').reduce((a,b)=>a+((b.lv>=3?6:b.lv==2?4:2)+(rs[0]?1:0)),0)*solarMul);
  const dem=built.filter(b=>PW[b.t]).length+crewSavedCount();
  let sup=2+solarGen;
  if(!isNight&&sup>dem&&batMax>0&&!redAlert)batChg=Math.min(batMax,batChg+(sup-dem)*6*dt);
  if(isNight&&batList.length>0&&batChg>0){
    const need=Math.max(0,dem-sup),give=Math.min(batList.length*3,need);
    sup+=give;if(give>0)batChg=Math.max(0,batChg-give*2.2*dt);
  }
  if(redAlert){
    if(redAlertT>0){redAlertT-=dt;if(redAlertT<=0){redAlert=false;applyBaseTheme();showLog('<b>Alerta Vermelho encerrado.</b> Capacitor esgotado.')}}
    else{batChg=Math.max(0,batChg-9*dt);if(batChg<=0){redAlert=false;applyBaseTheme();showLog('<b>Alerta Vermelho encerrado.</b> Baterias da base esgotadas.')}}
  }
  $('redfx').style.opacity=redAlert?(.35+Math.sin(tm*8)*.25):0;
  const on=sup>=dem||redAlert;pw=[sup,dem];
  const hasChest=built.some(b=>b.t=='chest');
  for(const b of built){
    const t=b.t,lv=b.lv||1,near=Math.hypot(pos.x-b.x,pos.z-b.z);
    if(b.spin){if(b.t=='gym'){if(!(gymMini&&gymMini.b===b&&gymMini.kind==='str'))b.spin.position.y=1.68+Math.sin(tm*3.2)*.22}else if(b.t=='laser'||b.t=='portal'||b.t=='rpad'||b.t=='hangar'||b.t=='garage')b.spin.rotation.z+=dt*(redAlert?6.4:2.8);else b.spin.rotation.y+=dt*(redAlert?5.2:2.4)}
    if(b.spin2){if(b.t=='portal'||b.t=='rpad')b.spin2.rotation.z-=dt*(redAlert?5.4:2.6);else{b.spin2.rotation.y-=dt*(redAlert?5.6:3.0);b.spin2.rotation.x+=dt*1.3}}
    if(b.radar)b.radar.rotation.y+=dt*(redAlert?4.2:1.8);
    if(b.siren)b.siren.rotation.y+=dt*(redAlert?11.5:6.0);
    if(b.drill){b.drill.position.y=1.12+Math.sin(tm*5.4)*.24;b.drill.rotation.y+=dt*7.5;}
    if(b.solarHead&&!isNight)b.solarHead.rotation.y=Math.sin(tm*.75+(b.x+b.z)*.2)*.45;
    if(b.bikeWheel)b.bikeWheel.rotation.x+=dt*5.0;
    if(b.bubbles){for(const bb of b.bubbles){const pr=((tm*.58+bb.ph)%1+1)%1,ym=bb.yMin||.65,ys=bb.ySpan||2.55,am=bb.amp||.12;bb.m.position.y=ym+pr*ys;bb.m.position.x=bb.bx+Math.sin(tm*4+bb.ph)*am;bb.m.position.z=bb.bz+Math.cos(tm*3.5+bb.ph)*am;bb.m.scale.setScalar(.6+pr*.75)}}
    if(b.kelps){for(const kk of b.kelps)kk.g.rotation.z=Math.sin(tm*2.2+kk.ph)*.12;}
    // Faíscas em estruturas danificadas (<50% HP)
    if(b.hp<b.maxHp*.5&&Math.random()<dt*2.5)burst(b.x,H(b.x,b.z)+1.1,b.z,0xff8833,1,2.2);
    if(t=='gen'&&near<7)o2=Math.min(maxO2,o2+2*dt);
    else if(t=='gh'&&on){
      if(near<8)o2=Math.min(maxO2,o2+4*dt);
      b.bAcc=(b.bAcc||0)+dt;
      const ghInt=lv>=3?5:lv==2?8:12;
      if(b.bAcc>=ghInt){b.bAcc=0;bio++;if(ghPlanted.bio)spore++;if(ghPlanted.obs)solarGlass++;if(ghPlanted.cav)pearl++;burst(b.x,H(b.x,b.z)+1.2,b.z,0x55ff99,6,3)}
    }
    else if(t=='rpad'){
      if(b.L)b.L.visible=on;
      if(on&&rover&&Math.hypot(rover.position.x-b.x,rover.position.z-b.z)<5.2&&fuel<maxFuel){
        fuel=Math.min(maxFuel,fuel+28*dt);
        if(Math.random()<.35)burst(rover.position.x,rover.position.y+1,rover.position.z,0x55ff99,1,3);
      }
    }
    else if(t=='hangar'&&b.drones){
      if(b.L)b.L.visible=on;
      const dmgList=on?built.filter(x=>x.hp<x.maxHp):[];
      b.drones.forEach((d,di)=>{
        const tgt=dmgList[di%Math.max(1,dmgList.length)];
        const tx=tgt?tgt.x:d.homeX,tz=tgt?tgt.z:d.homeZ,ty=H(tx,tz)+(tgt?2.1:.65)+Math.sin(tm*5+di)*.14;
        d.g.position.x+=(tx-d.g.position.x)*Math.min(1,4.5*dt);
        d.g.position.z+=(tz-d.g.position.z)*Math.min(1,4.5*dt);
        d.g.position.y+=(ty-d.g.position.y)*Math.min(1,4.5*dt);
        d.g.rotation.y+=dt*4;
        if(tgt&&Math.hypot(d.g.position.x-tx,d.g.position.z-tz)<1.2){
          const hasSc=totScrap()>0,rate=(hasSc?7:2.2)*(lv>=3?2:lv==2?1.5:1);
          const addHp=Math.min(tgt.maxHp-tgt.hp,rate*dt);
          tgt.hp+=addHp;
          if(hasSc){d.acc+=addHp;if(d.acc>=20){d.acc-=20;spendScrap(1)}}
          if(Math.random()<.35)burst(tx,H(tx,tz)+1.1,tz,0x4fd1ff,1,2.6);
        }
      });
    }
    else if(t=='tower'||t=='laser'||t=='icet'){
      if(!on)continue;b.cd-=dt;
      if(b.cd<=0){
        let tg=null,bd=(t=='laser'?32:26)+(lv-1)*3;
        for(const e of enemies){const d=Math.hypot(e.position.x-b.x,e.position.z-b.z);if(d<bd){bd=d;tg=e}}
        if(tg){
          const dx=tg.position.x-b.x,dz=tg.position.z-b.z,d=Math.hypot(dx,dz),v=t=='laser'?95:48;
          const rateM=(lv>=3?.68:lv==2?.82:1)*(redAlert?.5:1),dmgM=lv>=3?2:lv==2?1.45:1;
          b.cd=(t=='laser'?.45:t=='icet'?.7:.85)*rateM;
          const kind=t=='icet'?'ice':t=='laser'?'laser':'plasma';
          const m=makeShot(kind,dx,dz);m.position.set(b.x,H(b.x,b.z)+1.45,b.z);
          bul.push({m,vx:dx/d*v,vz:dz/d*v,l:.85,d:(t=='laser'?2:t=='icet'?.5:1)*dmgM,ic:t=='icet',col:redAlert?0xff4a40:t=='laser'?0xff2a55:t=='icet'?0x9fe8ff:0xff9a2e});
          const ang=Math.atan2(dx,dz);if(b.head)b.head.rotation.y=ang-b.r;else b.m.rotation.y=ang;
        }
      }
    }
    else if(t=='extr'){
      b.acc=(b.acc||0)+dt;
      const exInt=lv>=3?4.5:lv==2?6.5:10;
      if(b.acc>exInt){
        b.acc=0;b.n=(b.n||0)+1;
        if(hasChest){stash.s++;if(b.n%4==0)stash.c++}
        else{scrap++;if(b.n%4==0)crys++}
        burst(b.x,H(b.x,b.z)+1.5,b.z,0x55ff99,4,2.5);
      }
    }
    else if(t=='lamp')b.L.visible=on;
    else if(t=='fence'){if(on)for(const e of enemies)if(Math.hypot(e.position.x-b.x,e.position.z-b.z)<2.4){const fdps=(lv>=3?8.5:lv==2?5.5:3)*(redAlert?2.5:1);e.userData.hp-=fdps*dt;e.userData.fl=.6;if(e.userData.hp<=0)killE(e)}}
    else if(t=='alarm'){b.cd-=dt;if(b.cd<=0&&(baseAlert>0||enemies.some(e=>Math.hypot(e.position.x-b.x,e.position.z-b.z)<32))){b.cd=1.4;snd(880,.18,'square',.07,620)}}
    if(t=='wall'||t=='fence'){const wx=pos.x-b.x,wz=pos.z-b.z,wd=Math.hypot(wx,wz);if(wd>0&&wd<1.5&&!rid){pos.x=b.x+wx/wd*1.5;pos.z=b.z+wz/wd*1.5}}
  }
  for(const b of built)if(b.hp<=0){burst(b.x,H(b.x,b.z)+1,b.z,0xff6b4a,18,6);snd(95,.35,'sawtooth',.16,40);if(b.drones)b.drones.forEach(d=>S.remove(d.g));S.remove(b.m);showLog('<b>ALERTA:</b> Uma estrutura da base foi destruída!')}
  built=built.filter(b=>b.hp>0);

  for(const mn of mines){
    mn.arm=Math.max(0,mn.arm-dt);mn.led.visible=Math.sin(tm*10)>0;
    if(mn.arm<=0&&enemies.some(e=>Math.hypot(e.position.x-mn.x,e.position.z-mn.z)<2.6)){mn.dead=1;S.remove(mn.g);boom(mn.x,mn.z,5.5,9,0)}
  }
  mines=mines.filter(mn=>!mn.dead);

  for(const rb of robots){if(rb.role!='e')continue;const bot=rb.g;
    let tg=null,bd=45;for(const m of items)if(!m.userData.dead&&(m.userData.t=='scrap'||m.userData.t=='cry')){const d=Math.hypot(m.position.x-bot.position.x,m.position.z-bot.position.z);if(d<bd){bd=d;tg=m}}
    let ne=null,nd=16;for(const e of enemies){const d=Math.hypot(e.position.x-bot.position.x,e.position.z-bot.position.z);if(d<nd){nd=d;ne=e}}
    bot.cd=(bot.cd||0)-dt;
    if(ne){const dx=ne.position.x-bot.position.x,dz=ne.position.z-bot.position.z;if(bot.cd<=0){bot.cd=1;const m=makeShot('plasma',dx,dz);m.position.set(bot.position.x,bot.position.y+1,bot.position.z);bul.push({m,vx:dx/nd*46,vz:dz/nd*46,l:.6,d:1,col:0x4fd1ff})}}
    else{const T=tg?tg.position:pos,dx=T.x-bot.position.x,dz=T.z-bot.position.z,d=Math.hypot(dx,dz);if(d>(tg?.8:4)){bot.position.x+=dx/d*6*dt;bot.position.z+=dz/d*6*dt}if(tg&&d<1.4){tg.userData.dead=1;S.remove(tg);got.add(tg.userData.i);if(tg.userData.t=='cry')crys++;else scrap++}}
    bot.position.y=H(bot.position.x,bot.position.z)+Math.sin(tm*4)*.1;
  }
}

const QS=[['Derrote 6 Sombras',()=>kills>=6,['cry',1]],['Resgate 1 tripulante',()=>crewSavedCount()>=1,['pt',1]],['Minere 3 vezes (M)',()=>mined>=3,['cry',1]],['Construa 2 estruturas',()=>built.length>=2,['pt',1]],['Destrua 1 Ninho da Cratera',()=>nestsDead>=1,['cry',2]],['Conserte os 3 sistemas da Nave',()=>shipDoneCount()>=3,['pt',2]],['Derrote 25 Sombras',()=>kills>=25,['cry',3]]];

function world(dt){
  if(!playing||paused)return;
  hp=Math.min(100,hp+.45*dt);
  chillT=Math.max(0,chillT-dt);
  // 4. Ciclo Dia/Noite (150s completo: 90s Dia, 60s Noite; Eclipse Eterno fixa à noite)
  if(EXPS[expIdx].dark){isNight=true}
  else{
    dayT=(dayT+dt)%150;
    const wasN=isNight;isNight=dayT>=90;
    if(isNight&&!wasN)showLog('<b>A noite chegou em Kerberos.</b> Painéis solares desligados — use Baterias e holofotes!');
    if(!isNight&&wasN)showLog('<b>Amanheceu em Kerberos.</b> Painéis solares voltaram a gerar energia.');
    const sunA=isNight?0:Math.sin((dayT/90)*Math.PI);
    sun.intensity=inCave?.02:(.12+sunA*.84);hemi.intensity=inCave?.08:(.20+sunA*.34);sunS.material.opacity=inCave?0:(.08+sunA*.45);
  }
  // Verificar chegada ao GPS
  if(gps&&Math.hypot(pos.x-gps.x,pos.z-gps.z)<4.5){gps=null;snd(820,.2,'sine',.1,1250);showLog('<b>Destino GPS alcançado!</b>')}
  // Guardiões de Bioma (Colosso Gélido, Sentinela Corrompida e Espectro Gravitacional)
  let activeGuard=null,guardTitle='';
  if(colosso&&!colossoDead){
    const u=colosso.userData,d=Math.hypot(pos.x-colosso.position.x,pos.z-colosso.position.z);
    if(d<30||u.hp<u.maxHp){if(!u.aggro){const nhp=Math.round(75*threatMult());u.hp=u.maxHp=nhp;triggerBossIntro('col',colosso,'COLOSSO GÉLIDO','GUARDIÃO DA ZONA CONGELADA')}u.aggro=1}
    if(u.aggro&&d<44){activeGuard=u;guardTitle='COLOSSO GÉLIDO — GUARDIÃO DO NORTE'}
    if(u.aggro&&d<36){
      u.sc-=dt;
      if(u.sc<=.8&&!u.chg){u.chg=1;snd(190,.6,'sine',.12,420);spawnTelegraph(colosso.position.x,colosso.position.z,10,.8,0x66e0ff)}
      if(u.chg){u.b.material.emissive.setHex(0xffffff);u.b.material.emissiveIntensity=2.2}
      if(u.sc<=0){
        u.sc=4.2;u.chg=0;u.b.material.emissive.setHex(0x1b6ca8);
        burst(colosso.position.x,colosso.position.y+1.2,colosso.position.z,0x88eeff,24,9);
        for(let i=0;i<10;i++){const a=i*.628,vx2=Math.cos(a)*10.5,vz2=Math.sin(a)*10.5;eb.push({m:makeShot('ice',vx2,vz2),x:colosso.position.x,z:colosso.position.z,vx:vx2,vz:vz2,l:2.3,frost:1})}
      }
    }
  }
  if(sen&&!senDead){
    const u=sen.userData,d=Math.hypot(pos.x-sen.position.x,pos.z-sen.position.z);
    if(u.rng)u.rng.rotation.z+=dt*3;
    if(d<28||u.hp<u.maxHp){if(!u.aggro){const nhp=Math.round(70*threatMult());u.hp=u.maxHp=nhp;triggerBossIntro('sen',sen,'SENTINELA CORROMPIDA','UNIDADE DE DEFESA HELIOS-9')}u.aggro=1}
    if(u.aggro&&d<44&&!activeGuard){activeGuard=u;guardTitle='SENTINELA CORROMPIDA — HELIOS-9'}
    if(u.aggro&&d<34){
      u.sc-=dt;
      if(u.sc<=.7&&!u.chg){u.chg=1;snd(440,.45,'square',.1,760);spawnTelegraph(sen.position.x,sen.position.z,8.5,.7,0xff5a40)}
      if(u.chg){u.b.material.emissive.setHex(0xffffff);u.b.material.emissiveIntensity=2.4}
      if(u.sc<=0){
        u.sc=3.1;u.chg=0;u.b.material.emissive.setHex(0xff2200);
        const dx=pos.x-sen.position.x,dz=pos.z-sen.position.z,ang0=Math.atan2(dx,dz);
        for(const off of[-.22,0,.22]){const vx2=Math.sin(ang0+off)*17,vz2=Math.cos(ang0+off)*17;eb.push({m:makeShot('laser',vx2,vz2),x:sen.position.x,z:sen.position.z,vx:vx2,vz:vz2,l:2.2})}
      }
    }
  }
  if(esp&&!espDead){
    const u=esp.userData,d=Math.hypot(pos.x-esp.position.x,pos.z-esp.position.z);
    if(u.r1){u.r1.rotation.z+=dt*2.4;u.r2.rotation.x-=dt*2.1}
    if(d<28||u.hp<u.maxHp){if(!u.aggro){const nhp=Math.round(68*threatMult());u.hp=u.maxHp=nhp;triggerBossIntro('esp',esp,'ESPECTRO GRAVITACIONAL','ANOMALIA DE GRAVIDADE ZERO')}u.aggro=1}
    if(u.aggro&&d<44&&!activeGuard){activeGuard=u;guardTitle='ESPECTRO GRAVITACIONAL — ANOMALIA'}
    if(u.aggro&&d<34){
      u.sc-=dt;
      if(u.sc<=.8&&!u.chg){u.chg=1;snd(280,.5,'sine',.12,680);spawnTelegraph(esp.position.x,esp.position.z,14,.8,0xc66bff)}
      if(u.chg){u.b.material.emissive.setHex(0xffffff);u.b.material.emissiveIntensity=2.4}
      if(u.sc<=0){
        u.sc=4.0;u.chg=0;u.b.material.emissive.setHex(0xb044ff);
        burst(esp.position.x,esp.position.y+1.8,esp.position.z,0xd066ff,26,10);
        for(let i=0;i<8;i++){const a=i*.785,vx2=Math.cos(a)*11,vz2=Math.sin(a)*11;eb.push({m:makeShot('enemy',vx2,vz2),x:esp.position.x,z:esp.position.z,vx:vx2,vz:vz2,l:2.4})}
        if(d<18&&!relics.grav&&!rid){jv=Math.max(jv,8.5);showLog('<b>Pulso Gravitacional!</b> O Espectro lançou você no ar!')}
      }
    }
  }
  if(titan&&!titanDead){
    const u=titan.userData,d=Math.hypot(pos.x-titan.position.x,pos.z-titan.position.z);
    if(u.rng)u.rng.rotation.z+=dt*2.8;
    if(d<30||u.hp<u.maxHp){if(!u.aggro){const nhp=Math.round(88*threatMult());u.hp=u.maxHp=nhp;triggerBossIntro('tit',titan,'TITÃ DE MAGMA','GUARDIÃO DA FISSURA VULCÂNICA')}u.aggro=1}
    if(u.aggro&&d<46&&!activeGuard){activeGuard=u;guardTitle='TITÃ DE MAGMA — FISSURA VULCÂNICA'}
    if(u.aggro&&d<38){
      u.sc-=dt;
      if(u.sc<=.8&&!u.chg){u.chg=1;snd(140,.6,'sawtooth',.14,320);spawnTelegraph(titan.position.x,titan.position.z,11,.8,0xff6611)}
      if(u.chg){u.b.material.emissive.setHex(0xffdd66);u.b.material.emissiveIntensity=2.4}
      if(u.sc<=0){
        u.sc=3.4;u.chg=0;u.b.material.emissive.setHex(0xff4400);
        burst(titan.position.x,titan.position.y+1.6,titan.position.z,0xff6611,26,10);
        for(let i=0;i<10;i++){const a=i*.628,vx2=Math.cos(a)*11.5,vz2=Math.sin(a)*11.5;eb.push({m:makeShot('enemy',vx2,vz2),x:titan.position.x,z:titan.position.z,vx:vx2,vz:vz2,l:2.4,lava:1})}
      }
    }
  }
  // Animação dos Rios de Lava, Gêiseres de Fogo e Calor Extremo
  lavaMats.forEach((lm,li)=>lm.color.setHSL(.045+Math.sin(tm*3+li)*.015,1,.52+Math.sin(tm*4+li)*.06));
  const heatSafe=rid||inMech||buffT>0||relics.solar;
  if(!scoutOn&&!inPulseDim&&curBunker<0){
    for(const lp of LAVA_POOLS){
      if(Math.hypot((pos.x-lp.x)/lp.rx,(pos.z-lp.z)/lp.rz)<1&&jh<.4){
        if(!heatSafe&&!admGod){hp-=9*dt;if(Math.random()<.3)burst(pos.x,pos.y+.4,pos.z,0xff6611,1,3);if(hp<=0)end('Você caiu em um rio de lava na Fissura Vulcânica.',false)}
      }
    }
    for(const fg of FIRE_GEYSERS){
      const cyc=(tm+fg.ph)%7;fg.active=cyc>4.5;fg.jet.visible=fg.active;
      if(fg.active){
        fg.jet.scale.set(1+Math.sin(tm*28)*.15,1+Math.sin(tm*22)*.12,1+Math.sin(tm*28)*.15);
        if(Math.random()<.35)firePlume(fg.x,H(fg.x,fg.z)+2.5,fg.z,(Math.random()-.5)*2,(Math.random()-.5)*2);
        if(!heatSafe&&!admGod&&Math.hypot(pos.x-fg.x,pos.z-fg.z)<2.8){hp-=11*dt;if(hp<=0)end('Um gêiser de fogo da Fissura Vulcânica superaqueceu seu traje.',false)}
      }
    }
    if(inVolcanic(pos.x,pos.z)&&!heatSafe&&!admGod){
      const hdmg=thr<1?.9:3.2;
      hp-=hdmg*dt;if(hp<=0)end('O calor extremo da Fissura Vulcânica derreteu seu traje. Use Soro Térmico, Traje Térmico ou o Rover!',false);
    }
  }
  updLeviatan(dt);
  if(leviatan&&!leviDead&&leviatan.aggro&&Math.hypot(pos.x-leviatan.hx,pos.z-leviatan.hz)<65&&!activeGuard){activeGuard=leviatan;guardTitle='LEVIATÃ DE KERBEROS — 12 SEGMENTOS'}
  if(!boss){
    if(activeGuard){$('bossbar').style.display='block';$('bossbar').querySelector('b').textContent=guardTitle;$('bossf').style.width=Math.max(0,activeGuard.hp/activeGuard.maxHp*100)+'%'}
    else $('bossbar').style.display='none';
  }
  crHeart.rotation.y+=dt*.9;crHeart.scale.setScalar(1+Math.sin(tm*3)*.12);
  if(curPlanet==='kerberos'&&!inShipCabin&&curBunker<0&&!DUNG.inDung&&!TOWER.inTower&&!inCave){for(const fr of floatRocks){const _dx=fr.m.position.x-pos.x,_dz=fr.m.position.z-pos.z;if(_dx*_dx+_dz*_dz<19600){fr.m.position.y=fr.y+Math.sin(tm*1.3+fr.ph)*.6;fr.m.rotation.y+=dt*.25}}}

  // Atualização da Tripulação (Resgate, Patrulha Ativa da Base e Esquadrão de Combate!)
  for(let i=0;i<crew.length;i++){
    const c=crew[i];
    c.cd=Math.max(0,(c.cd||0)-dt);
    let movedC=false;
    if(c.state==1||c.state==3){
      c.m.visible=!rid;
      if(rid){c.x=pos.x;c.z=pos.z}
      else{
        const offA=curYaw+(i==0?2.35:-2.35),tx=pos.x+Math.sin(offA)*2.6,tz=pos.z+Math.cos(offA)*2.6;
        const dx=tx-c.x,dz=tz-c.z,d=Math.hypot(dx,dz);
        if(d>.7){
          const sp=Math.min(8.2,Math.max(3.5,d*2.4))*dt;
          c.x+=dx/d*sp;c.z+=dz/d*sp;c.m.rotation.y=Math.atan2(dx,dz);movedC=true;
        }
      }
      c.m.position.set(c.x,H(c.x,c.z),c.z);
      if(c.state==1&&Math.hypot(c.x-B.x,c.z-B.z)<bR()-1){
        c.state=2;c.m.visible=true;
        c.x=B.x+(i==0?4.5:-4.5);c.z=B.z+4;c.m.position.set(c.x,H(c.x,c.z),c.z);
        snd(820,.4,'sine',.14,1350);
        showLog(`<b>${c.name} chegou à base!</b> Agora patrulha e defende o perímetro — aperte <b>[E]</b> perto para chamar ao Esquadrão!`);
        checkContracts();
      }
      if(c.state==3&&c.id=='anselmo'&&Math.hypot(pos.x-c.x,pos.z-c.z)<7){
        hp=Math.min(100,hp+1.2*dt);o2=Math.min(maxO2,o2+1.2*dt);
      }
    }else if(c.state==2){
      c.m.visible=true;
      const cant=built.find(b=>b.t==='canteen');
      c.ang=(c.ang||0)+dt*(i==0?.32:-.28);
      const pr=Math.min(bR()-2.5,14),tx=cant?(cant.x+(i===0?-1.65:1.65)):(B.x+Math.cos(c.ang)*pr),tz=cant?(cant.z+.88):(B.z+Math.sin(c.ang)*pr);
      const dx=tx-c.x,dz=tz-c.z,d=Math.hypot(dx,dz);
      if(d>.4){const sp=Math.min(5.2,d*2)*dt;c.x+=dx/d*sp;c.z+=dz/d*sp;c.m.rotation.y=Math.atan2(dx,dz);movedC=true}
      c.m.position.set(c.x,H(c.x,c.z),c.z);
      c.actT+=dt;
      if(c.id=='anselmo'&&nearB()){hp=Math.min(100,hp+2.5*dt);o2=Math.min(maxO2,o2+3.5*dt);res=Math.max(0,res-4*dt)}
      if(c.id=='okafor'&&c.actT>18){
        c.actT=0;ammo+=3;
        const dm=built.find(b=>b.hp<b.maxHp);
        if(dm){dm.hp=Math.min(dm.maxHp,dm.hp+8);burst(dm.x,H(dm.x,dm.z)+1,dm.z,0x55ff99,6,3)}
      }
    }
    // Combate ativo da tripulação (tanto patrulhando a base quanto no Esquadrão!)
    if(c.state>=2&&(!rid||c.state==2)){
      let tg=null,bd=24;
      for(const e of enemies)if(!e.userData.dead){const d=Math.hypot(e.position.x-c.x,e.position.z-c.z);if(d<bd){bd=d;tg=e}}
      if(tg){
        const ex=tg.position.x-c.x,ez=tg.position.z-c.z,el=Math.hypot(ex,ez)||1;
        c.m.rotation.y=Math.atan2(ex,ez);
        if(c.armR)c.armR.rotation.x=-1.25;
        if(c.cd<=0){
          c.cd=foodBuffKind==='squad'?.62:.95;
          const m=makeShot(c.id=='okafor'?'pellet':'plasma',ex,ez);
          m.position.set(c.x,H(c.x,c.z)+1.2,c.z);
          bul.push({m,vx:ex/el*48,vz:ez/el*48,l:.72,d:1.35*(rs[1]?1.25:1),col:c.col,ric:0});
          snd(560,.07,'square',.035,240);
        }
      }else if(c.armR)c.armR.rotation.x=-.35;
    }
    const swc=movedC?Math.sin(tm*9+i)*.55:0;
    c.legL.rotation.x=swc;c.legR.rotation.x=-swc;
  }

  // 2. Atualização dos 3 Sistemas da Nave
  if(!hordeMode){
    if(reactor.state==1){
      reactor.x=pos.x-fx*(rid?2.8:1.4);reactor.z=pos.z-fz*(rid?2.8:1.4);
      reactor.g.position.set(reactor.x,H(reactor.x,reactor.z),reactor.z);
      reactor.ambT=(reactor.ambT||8)-dt;
      if(reactor.ambT<=0){
        reactor.ambT=11.5;
        for(let k=0;k<2;k++){
          const a=Math.random()*6.28,ex=pos.x+Math.cos(a)*20,ez=pos.z+Math.sin(a)*20;
          const e=mkEnemy(false,'f');e.position.set(ex,H(ex,ez),ez);S.add(e);enemies.push(e);
        }
        showLog('<b>EMBOSCADA!</b> Sombras Corredoras estão tentando interceptar o Reator!');
      }
      if(Math.hypot(pos.x,pos.z)<6.5){
        reactor.state=2;reactor.g.visible=false;
        snd(760,.45,'sine',.14,1400);
        showLog('<b>Núcleo do Reator instalado na Nave!</b> Energia principal restaurada.');
        updShipStatus();
      }
    }
  }
    infAmmoT=Math.max(0,infAmmoT-dt);orbCd=Math.max(0,orbCd-dt);
  // Buracos Negros ativos (disco de acreção + partículas em espiral + colapso distorcido) (v31)
  for(const bh of blackHoles){
    bh.t-=dt;bh.ring.rotation.z+=dt*11;
    if(bh.ring2){bh.ring2.rotation.z-=dt*8.5;bh.ring2.rotation.y+=dt*4.5}
    if(bh.aura)bh.aura.scale.setScalar(.92+Math.sin(tm*18)*.14);
    if(bh.t>1.8){bh.x+=bh.vx*dt;bh.z+=bh.vz*dt}
    const bhy=(inPulseDim||curBunker>=0?0:H(bh.x,bh.z))+1.3;
    bh.g.position.set(bh.x,bhy,bh.z);
    if(SV.q!='ultra'&&pt.length<maxPt&&Math.random()<.78){
      const a=Math.random()*6.283,rad=(bh.supernova?7.5:4.2)+Math.random()*3.2;
      const px=bh.x+Math.cos(a)*rad,pz=bh.z+Math.sin(a)*rad;
      const m=getPMesh(getPMat(Math.random()<.55?0xd844ff:0x4fd1ff));
      m.position.set(px,bhy+(Math.random()-.5)*1.4,pz);m.scale.setScalar(.85);
      // Velocidade tangencial + puxão radial para efeito espiral
      const inSp=bh.supernova?16:11;
      pt.push({m,vx:(-Math.cos(a)*inSp-Math.sin(a)*6.5),vy:(bhy-m.position.y)*2,vz:(-Math.sin(a)*inSp+Math.cos(a)*6.5),l:.36,ml:.36,g:0,grow:0});
    }
    for(const e of enemies)if(!e.userData.dead){
      const dx=bh.x-e.position.x,dz=bh.z-e.position.z,d=Math.hypot(dx,dz)||1;
      const pullR=bh.supernova?36:14;if(d<pullR){const pS=bh.supernova?22:12;e.position.x+=dx/d*pS*dt;e.position.z+=dz/d*pS*dt;e.userData.hp-=(bh.supernova?7.5:3.5)*dt;if(e.userData.hp<=0)killE(e)}
    }
    if(bh.t<=0){
      bh.dead=1;S.remove(bh.g);
      spawnShockwave(bh.x,bhy,bh.z,bh.supernova?17:9.5,0xc644ff,.36);
      spawnHitRing(bh.x,bhy,bh.z,0x4fd1ff,bh.supernova?14:7.5,.34);
      boom(bh.x,bh.z,bh.supernova?18:9,(bh.supernova?48:18)*dmg,0);
      burst(bh.x,bhy,bh.z,0xd844ff,38,14);
    }
  }
  blackHoles=blackHoles.filter(b=>!b.dead);
  // Eclipse de Sangue
  if(bloodT>0){bloodT-=dt;if(Math.random()<dt*.6)shake=Math.max(shake,.22)}
  // Nave Mercante HORIZONTE (ciclo pouso -> comércio -> decolagem)
  if(!hordeMode){
    if(merchState==0){merchT-=dt;if(merchT<=0){merchState=1;MERCH.y=55;MERCH.g.visible=true;MERCH.thr.visible=true;snd(110,.8,'sawtooth',.14,75);showLog('<b>NAVE MERCANTE HORIZONTE</b> pousando perto da base! Vá até ela [E] para trocas exclusivas!')}}
    else if(merchState==1){MERCH.y-=14*dt;const gy=H(MERCH.x,MERCH.z);if(MERCH.y<=gy){MERCH.y=gy;merchState=2;merchStay=55;MERCH.thr.visible=false}MERCH.g.position.y=MERCH.y}
    else if(merchState==2){merchStay-=dt;if(merchStay<=0){merchState=3;MERCH.thr.visible=true;snd(85,.9,'sawtooth',.16,180);showLog('<b>Nave Mercante HORIZONTE</b> decolando para órbita.')}}
    else if(merchState==3){MERCH.y+=16*dt;MERCH.g.position.y=MERCH.y;if(MERCH.y>60){merchState=0;MERCH.g.visible=false;merchT=110}}
  }
  // Robôs guardiões
  const sqOn=crew.some(c=>c.state==3);
  robots.filter(r=>r.role=='g').forEach((mm2,mi2)=>{
    mm2.cd=Math.max(0,mm2.cd-dt);
    const tx=sqOn?pos.x+Math.cos(curYaw+(mi2?2.1:-2.1))*3.8:B.x+Math.cos(tm*.35+mm2.ang)*10.5;
    const tz=sqOn?pos.z+Math.sin(curYaw+(mi2?2.1:-2.1))*3.8:B.z+Math.sin(tm*.35+mm2.ang)*10.5;
    const dx=tx-mm2.x,dz=tz-mm2.z,d=Math.hypot(dx,dz);
    if(d>.6){mm2.x+=dx/d*Math.min(7.5,d*2)*dt;mm2.z+=dz/d*Math.min(7.5,d*2)*dt;mm2.g.rotation.y=Math.atan2(dx,dz)}
    mm2.g.position.set(mm2.x,H(mm2.x,mm2.z),mm2.z);
    let tg=null,bd=26;for(const e of enemies)if(!e.userData.dead){const de=Math.hypot(e.position.x-mm2.x,e.position.z-mm2.z);if(de<bd){bd=de;tg=e}}
    if(tg&&mm2.cd<=0){
      mm2.cd=.65;const ex=tg.position.x-mm2.x,ez=tg.position.z-mm2.z,el=Math.hypot(ex,ez)||1;
      mm2.g.rotation.y=Math.atan2(ex,ez);
      const m=makeShot('rail',ex,ez);m.position.set(mm2.x,mm2.g.position.y+1.25,mm2.z);
      bul.push({m,vx:ex/el*56,vz:ez/el*56,l:.7,d:2.1*(rs[1]?1.25:1),col:0x55ff99,ric:0});
    }
  });
  // Chefe Secreto: Eco de Vega na Dimensão do Pulso
  if(ecoBoss&&!ecoDead&&inPulseDim){
    const u=ecoBoss.userData,d=Math.hypot(pos.x-ecoBoss.position.x,pos.z-ecoBoss.position.z);
    activeGuard=u;guardTitle='ECO DE VEGA — DIMENSÃO DO PULSO';
    u.sc-=dt;
    if(u.sc<=0&&d<32){
      u.sc=2.4;const dx=pos.x-ecoBoss.position.x,dz=pos.z-ecoBoss.position.z,ang0=Math.atan2(dx,dz);
      for(const off of[-.18,0,.18]){const vx2=Math.sin(ang0+off)*18,vz2=Math.cos(ang0+off)*18;eb.push({m:makeShot('enemy',vx2,vz2),x:ecoBoss.position.x,z:ecoBoss.position.z,vx:vx2,vz:vz2,l:2.2})}
      ecoBoss.position.x+=Math.sin(ang0+1.2)*4;ecoBoss.position.z+=Math.cos(ang0+1.2)*4;
    }
  }
  if(orbBeamT>0){orbBeamT-=dt;if(orbBeam){orbBeam.scale.set(1+Math.sin(tm*35)*.15,1,1+Math.sin(tm*35)*.15);if(orbBeamT<=0)orbBeam.visible=false}}
  if(meteorT>0){
    meteorT-=dt;meteorSp-=dt;
    if(meteorSp<=0){
      meteorSp=2.2;
      const a=Math.random()*6.28,dist=14+Math.random()*34;
      const tx=pos.x+Math.cos(a)*dist,tz=pos.z+Math.sin(a)*dist;
      if(Math.hypot(tx-B.x,tz-B.z)>bR()+3){
        const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.65,0),new THREE.MeshBasicMaterial({color:0xffaa33}));
        m.position.set(tx+14,H(tx,tz)+42,tz+14);S.add(m);
        meteors.push({m,tx,tz,ty:H(tx,tz),vx:-11,vy:-34,vz:-11});spawnTelegraph(tx,tz,5.5,1.25,0xff5511);
      }
    }
  }
  for(const mt2 of meteors){
    mt2.m.position.x+=mt2.vx*dt;mt2.m.position.y+=mt2.vy*dt;mt2.m.position.z+=mt2.vz*dt;
    if(Math.random()<.5)firePlume(mt2.m.position.x,mt2.m.position.y,mt2.m.position.z,0,0);
    if(mt2.m.position.y<=mt2.ty+.5){
      mt2.dead=1;S.remove(mt2.m);
      boom(mt2.tx,mt2.tz,5.5,14,1);
      addItem('met',mt2.tx,mt2.tz);
    }
  }
  meteors=meteors.filter(mt2=>!mt2.dead);
  if(geyser.state==1){
      if(Math.random()<.4)burst(geyser.x,H(geyser.x,geyser.z)+1.5,geyser.z,0x55ff99,1,3);
      if(Math.hypot(pos.x-geyser.x,pos.z-geyser.z)<14){
        geyser.prog+=dt/90*100;
        geyser.spT-=dt;
        if(geyser.spT<=0){geyser.spT=8.0;const a=Math.random()*6.28;spawnE(18,geyser.x+Math.cos(a)*20,geyser.z+Math.sin(a)*20)}
        if(geyser.prog>=50&&!geyser.miniBoss){
          geyser.miniBoss=1;
          const mb=mkEnemy(false,'br');
          const mhp=Math.round(36*threatMult());
          Object.assign(mb.userData,{hp:mhp,maxHp:mhp});mb.scale.setScalar(2.1);
          mb.position.set(geyser.x+14,H(geyser.x+14,geyser.z+10),geyser.z+10);S.add(mb);enemies.push(mb);
          sndBoomHeavy(false);showLog('<b>EMBOSCADA NO GÊISER (50%)!</b> Uma <b>Bruta Alfa</b> surgiu para destruir a extração!');
        }
        if(geyser.prog>=100){
          geyser.state=2;geyser.ray.visible=false;geyser.s.visible=false;
          snd(820,.5,'sine',.15,1500);
          showLog('<b>Combustível extraído (100%)!</b> Tanques da nave abastecidos.');
          updShipStatus();
        }
      }
    }
    for(const a of antennas)if(a.done)a.dish.rotation.y+=dt*1.2;

  // 3. Sistema de Ressonância (sobe na cratera/cristais/pulso, desce na base)
  const distCr=Math.hypot(pos.x-CR.x,pos.z-CR.z);
  const resGain=(distCr<30?2.6:0)+(inLowG(pos.x,pos.z)?.8:0)+(crys>=4?.35:0);
  if(nearB())res=Math.max(0,res-3.2*dt);
  else res=Math.min(100,res+resGain*dt);
  $('psyfx').style.opacity=res>=65?Math.min(.8,(res-60)/50*(.6+Math.sin(tm*4)*.3)):0;
  if(res>=65){
    hallucT-=dt;
    if(hallucT<=0){
      hallucT=11+Math.random()*8;
      const a=Math.random()*6.28;
      spawnE(20,pos.x+Math.cos(a)*14,pos.z+Math.sin(a)*14,true);
      if(Math.random()<.4)showLog('<b>Voz da Lua:</b> <i>"Vega… você consegue nos ver agora…"</i>');
    }
  }
  if(res>=98&&!admGod){res=98;}

  // 4. Ninhos da cratera geram Sombras se você chegar perto
  for(const n of nests){
    if(n.dead)continue;
    n.cd-=dt;
    if(n.cd<=0&&Math.hypot(pos.x-n.x,pos.z-n.z)<42){n.cd=13;spawnE(18,n.x+2,n.z+2)}
  }

  // 5. Eventos Dinâmicos (Cápsula, Tempestade Magnética, Caixa-Preta)
  if(!hordeMode){
    evTimer-=dt;if(evTimer<=0){evTimer=72+Math.random()*25;triggerRandomEvent()}
    if(dropPod){
      dropPod.t-=dt;
      if(Math.hypot(pos.x-dropPod.x,pos.z-dropPod.z)<3.4){
        S.remove(dropPod.g);dropPod=null;
        scrap+=10;crys+=2;steel+=4;ammo+=20;o2=Math.min(maxO2,o2+40);bonusCr+=20;
        snd(900,.35,'sine',.14,1500);
        showLog('<b>Cápsula coletada!</b> +10 sucata, +4 aço, +2 cristais, +20 munição, +40 O₂!');
      }else if(dropPod.t<=0){S.remove(dropPod.g);dropPod=null;showLog('<b>Rádio:</b> A cápsula de suprimentos se autodestruiu.')}
    }
    if(stormWarn>0){
      stormWarn-=dt;
      if(stormWarn<=0){stormT=24;snd(110,.8,'sawtooth',.18,55);showLog('<b>TEMPESTADE MAGNÉTICA ATIVA!</b> Minimapa fora do ar — abrigue-se na Base ou no Rover!')}
    }else if(stormT>0){
      stormT-=dt;
      if(!nearB()&&!rid){en=Math.max(0,en-9*dt);if(Math.random()<dt*2)shake=Math.max(shake,.15)}
      if(stormT<=0)showLog('<b>Rádio:</b> A tempestade magnética dissipou. Sensores normalizados.');
    }
    if(blackBox){
      blackBox.t-=dt;
      const d=Math.hypot(pos.x-blackBox.x,pos.z-blackBox.z);
      bbBeep-=dt;
      if(bbBeep<=0){bbBeep=Math.max(.18,Math.min(1.6,d/45));snd(1100,.06,'sine',.05,1300)}
      if(d<3){
        S.remove(blackBox.g);blackBox=null;skp++;crys+=2;bonusCr+=25;
        snd(920,.4,'sine',.14,1600);
        showLog('<b>Caixa-Preta recuperada!</b> +1 Ponto de Habilidade, +2 cristais e +25 créditos!');
      }else if(blackBox.t<=0){S.remove(blackBox.g);blackBox=null;showLog('<b>Rádio:</b> Sinal da Caixa-Preta perdido.')}
    }
  }

  // Barra de evento no topo (Gêiser / Cápsula / Tempestade / Caixa-Preta)
  let evLabel='',evPct=0;
  if(geyser.state==1){evLabel=`EXTRAÇÃO NO GÊISER: ${Math.floor(geyser.prog)}%`;evPct=geyser.prog}
  else if(stormWarn>0){evLabel=`TEMPESTADE MAGNÉTICA EM ${Math.ceil(stormWarn)}s`;evPct=stormWarn/12*100}
  else if(stormT>0){evLabel=`TEMPESTADE MAGNÉTICA (${Math.ceil(stormT)}s)`;evPct=stormT/24*100}
  else if(meteorT>0){evLabel=`CHUVA DE METEOROS (${Math.ceil(meteorT)}s)`;evPct=meteorT/20*100}
  else if(bloodT>0){evLabel=`ECLIPSE DE SANGUE (${Math.ceil(bloodT)}s)`;evPct=bloodT/28*100}
  else if(dropPod){evLabel=`CÁPSULA SOS (${Math.ceil(dropPod.t)}s) · ${Math.round(Math.hypot(dropPod.x-pos.x,dropPod.z-pos.z))}m`;evPct=dropPod.t/dropPod.mt*100}
  else if(blackBox){const d=Math.round(Math.hypot(blackBox.x-pos.x,blackBox.z-pos.z));evLabel=`SINAL CAIXA-PRETA · INTENSIDADE ${Math.max(5,Math.min(100,100-d))}%`;evPct=Math.max(5,100-d)}
  if(comboT>0){comboT-=dt;if(comboT<=0)comboCnt=0}
  $('combob').style.display=comboCnt>=2?'block':'none';
  if(comboCnt>=2){$('combotxt').textContent=comboCnt>=5?`FRENESI x${comboCnt} (+15% CADÊNCIA)`:`COMBO x${comboCnt}`;$('combof').style.width=(comboT/6.5*100)+'%'}
  $('evbar').style.display=evLabel?'block':'none';
  if(evLabel){$('evtxt').textContent=evLabel;$('evf').style.width=evPct+'%'}

  // Visibilidade dos itens (Sentido Alienígena com Ressonância >= 35% aumenta alcance!)
  const senseR=(scoutOn?120:(res>=35?75:30))+(typeof getPetBonus==='function'?getPetBonus('sense'):0);
  const sOx=scoutOn?scoutPos.x:pos.x,sOz=scoutOn?scoutPos.z:pos.z;
  const _senseR2=senseR*senseR,_vCull2=18225;
  for(const m of items){const s=m.userData.s;if(s&&m.visible){const _dx=m.position.x-sOx,_dz=m.position.z-sOz;s.visible=(_dx*_dx+_dz*_dz)<_senseR2}}
  let tv=null,bd=3.3;
  for(const v of veins){
    const _vx=v.g.position.x,_vz=v.g.position.z,_d2=(_vx-pos.x)*(_vx-pos.x)+(_vz-pos.z)*(_vz-pos.z);
    const _vis=_d2<_vCull2||(cine3d&&cine3d.mode==='intro');
    if(v.g.visible!==_vis)v.g.visible=_vis;
    if(_vis){const _sx=_vx-sOx,_sz=_vz-sOz;v.s.visible=(_sx*_sx+_sz*_sz)<_senseR2}
    if(v.gr<1){v.gr=Math.min(1,v.gr+dt/(v.t=='plant'?50:110));v.g.scale.setScalar(.25+.75*v.gr)}
    else if(_d2<bd*bd){bd=Math.sqrt(_d2);tv=v}
  }
  for(const v of veins)if(v.pRing&&v!==tv)v.pRing.material.opacity=0;
  beam.visible=false;
  if((keys.KeyM||mineH)&&tv){
    tv.hp-=dt*mineMul*(typeof getPetBonus==='function'?getPetBonus('mine'):1);beam.visible=true;
    beamGlowMat.color.setHex(tv.col||0xffaa44);
    const x=pos.x,y=pos.y+1.2,z=pos.z,tx=tv.g.position.x,ty=tv.g.position.y+1,tz=tv.g.position.z,d=Math.hypot(tx-x,ty-y,tz-z);
    beam.position.set((x+tx)/2,(y+ty)/2,(z+tz)/2);beam.scale.set(1+Math.sin(tm*38)*.18,1+Math.sin(tm*38)*.18,d);beam.lookAt(tx,ty,tz);
    if(tv.pRing){const pct=1-Math.max(0,tv.hp/(tv.maxHp||2.5));tv.pRing.material.opacity=.85;tv.pRing.scale.setScalar(.75+pct*.55);tv.pRing.rotation.z+=dt*4}
    if(Math.random()<.42)burst(tx,ty,tz,tv.col||0xffd34a,2,3.5);
    if(tv.hp<=0){
      tv.gr=0;tv.g.scale.setScalar(.25);tv.hp=tv.maxHp;if(tv.pRing)tv.pRing.material.opacity=0;
      mined++;const bns=Math.random()<(mineMul-1)*.7?1:0;
      burst(tx,ty,tz,tv.col||0xffd34a,14,6);snd(920,.16,'sine',.09,1380);
      if(inFrozen(tx,tz)){iceShard+=1+bns;showLog('<b>+'+(1+bns)+' Gelo Puro</b> coletado (ingrediente do Refeitório)!')}
      else if(inVolcanic(tx,tz)){spice+=1+bns;showLog('<b>+'+(1+bns)+' Especiaria Vulcânica</b> coletada (ingrediente do Refeitório)!')}
      else if(inLowG(tx,tz)){nectar+=1+bns;showLog('<b>+'+(1+bns)+' Néctar de Cristal</b> coletado (ingrediente do Refeitório)!')}
      if(tv.t=='spore'){spore+=2+bns;if(Math.random()<.35){seeds.bio++;showLog('<b>+'+(2+bns)+' Esporo Luminoso + 1 Semente Bioluminescente!</b>')}else showLog('<b>+'+(2+bns)+' Esporo Luminoso</b> coletado!')}
      else if(tv.t=='obs'){obsidian+=2+bns;showLog('<b>+'+(2+bns)+' Fragmento de Obsidiana</b> minerado!')}
      else if(tv.t=='mIron'){marsIron+=2+bns;showLog('<b>+'+(2+bns)+' Ferro Marciano</b> minerado!')}
      else if(tv.t=='mRuby'){marsRuby+=2+bns;showLog('<b>+'+(2+bns)+' Cristal Rubi</b> minerado!')}
      else if(tv.t=='glass'){solarGlass+=2+bns;if(Math.random()<.35){seeds.obs++;showLog('<b>+'+(2+bns)+' Vidro Solar + 1 Muda de Cristal Solar!</b>')}else showLog('<b>+'+(2+bns)+' Vidro Solar</b> minerado!')}
      else if(tv.t=='ferro'){steel+=2+bns;showLog(bns?'<b>+3 aço lunar</b> (Bônus Broca!)':'+2 aço lunar')}
      else if(tv.t=='plant'){crys+=1+bns;bio+=2+bns;res=Math.min(100,res+3);showLog(bns?'<b>+2 cristais e +3 biomassa</b> (Bônus Broca!)':'+1 cristal e +2 biomassa lunar')}
      else{crys+=1+bns;res=Math.min(100,res+4);showLog(bns?'<b>+2 cristais</b> (Bônus Broca!)':'+1 cristal')}
    }
  }
  inRad=false;for(const z of RZ)if(Math.hypot(pos.x-z.x,pos.z-z.z)<z.r)inRad=true;
  if(inRad&&!radS&&!admGod){hp-=3*dt;if(hp<=0)end('A radiação venceu você. Era preciso um traje anti-radiação.',false)}
  const onMars=curPlanet==='mars'&&!inShipCabin;
  sky.visible=!onMars;pl.visible=!onMars;neb.visible=!onMars&&SV.q!=='ultra';
  if(marsAnims.marsSky){marsAnims.marsSky.visible=onMars;if(onMars)marsAnims.marsSky.position.set(pos.x,0,pos.z)}
  if(onMars){updMarsAnims(dt);updMarsStorm(dt);updMarsCampaign(dt);hemi.color.setHex(0xffb884);hemi.groundColor.setHex(0x6e2b14);sun.color.setHex(0xffd2a0);sun.intensity=marsStormT>0?.85:1.25}
  if(curPlanet==='station'&&!inShipCabin){updStation(dt)}
  const onAethel=curPlanet==='aethel'&&!inShipCabin;
  if(aethelAnims.sky){aethelAnims.sky.visible=onAethel;if(onAethel){sky.visible=false;pl.visible=false;aethelAnims.sky.position.set(pos.x,0,pos.z);updAethel(dt);hemi.color.setHex(0x66ffee);hemi.groundColor.setHex(0x0a3b52);sun.color.setHex(0xcff8ff);sun.intensity=1.2}}
  const onFenda=curPlanet==='fenda'&&!inShipCabin;
  if(fendaAnims.sky){fendaAnims.sky.visible=onFenda;if(onFenda){sky.visible=false;pl.visible=false;fendaAnims.sky.position.set(pos.x,0,pos.z);updFenda(dt);hemi.color.setHex(0xd888ff);hemi.groundColor.setHex(0x1b0830);sun.color.setHex(0xffd388);sun.intensity=1.15}}
  const onEarth=curPlanet==='earth'&&!inShipCabin;
  if(earthAnims.sky){earthAnims.sky.visible=onEarth;if(onEarth){sky.visible=false;pl.visible=false;earthAnims.sky.position.set(pos.x,0,pos.z);updEarth(dt);hemi.color.setHex(0x88ccff);hemi.groundColor.setHex(0x102844);sun.color.setHex(0xfff4dd);sun.intensity=1.25}}
  else{hemi.color.setHex(0x88a6e8);hemi.groundColor.setHex(0x2a1f1b);sun.color.setHex(0xffeeda)}
  sky.position.set(pos.x,0,pos.z);sunS.position.set(pos.x+150,140,pos.z+70);neb.position.set(pos.x,0,pos.z);

  if(o2<25&&Math.floor(gT*.5)!=lastB){lastB=Math.floor(gT*.5);snd(620,.12,'square',.04)}
  for(const d of DSC)if(!d[4]&&Math.hypot(pos.x-d[0],pos.z-d[1])<d[2]){d[4]=1;showLog(d[3])}
  if(gT>rt){rt=gT+140;showLog(RAD[ri++%RAD.length])}
  if(!hordeMode&&qi<QS.length&&QS[qi][1]()){const r=QS[qi][2];if(r[0]=='cry')crys+=r[1];else skp+=r[1];showLog('<b>Missão cumprida:</b> '+QS[qi][0]+' · +'+r[1]+(r[0]=='cry'?' cristal':' ponto de habilidade'));snd(900,.3,'sine',.1,1500);qi++}

  // Bússola inteligente
  let tg=null,gt='';const near=t=>{let b=1e9,r=null;for(const m of items)if(m.userData.t==t&&!m.userData.dead){const d=Math.hypot(m.position.x-pos.x,m.position.z-pos.z);if(d<b){b=d;r=m.position}}return r};
  if(curPlanet==='station'&&!inShipCabin){
    const ks=55/72,Ps=(x,z,c,s)=>{let a=(x-pos.x)*ks,b=(z-pos.z)*ks;const l=Math.hypot(a,b);if(l>50){a*=50/l;b*=50/l}mm.fillStyle=c;mm.fillRect(55+a-s/2,55+b-s/2,s,s)};
    Ps(STATION_HUB.x,STATION_HUB.z+48,'#55ff99',6);Ps(STATION_HUB.x-52,STATION_HUB.z,'#c66bff',6);Ps(STATION_HUB.x+52,STATION_HUB.z,'#00ffff',6);Ps(STATION_HUB.x,STATION_HUB.z-52,'#ff4a40',7);
    for(const sl of window.ST_LOGS)if(!sl.got)Ps(sl.x,sl.z,'#ffe699',3);
    for(const e of enemies)if(!e.userData.dead&&e.userData.onStation)Ps(e.position.x,e.position.z,e.userData.ty==='korr'||e.userData.ty==='omega'?'#ff2222':'#ff6b4a',e.userData.ty==='korr'?7:4);
    mm.fillStyle='#4fd1ff';mm.fillRect(53,53,4,4);return;
  }
  if(curPlanet==='mars'&&!inShipCabin){
    if(marsStage===0){tg=MARS_NPCS[0];gt='ATO 2 · Cap 2.1: Fale com a Cmdt. Lyra'}
    else if(marsStage===1){const c=window.MARS_CELLS.find(x=>!x.freed);if(c){tg=c;gt=`ATO 2 · Cap 2.2: Liberte ${c.name} (${window.MARS_CELLS.filter(x=>x.freed).length}/3)`}}
    else if(marsStage===2){tg={x:MARS_HUB.x,z:MARS_HUB.z+8};gt=`ATO 2 · Cap 2.3: Defenda o Biodomo (Onda ${marsDefWave}/3)`}
    else if(marsStage===3){const g=window.MARS_GENS.find(x=>!x.down);if(g){tg=g;gt=`ATO 2 · Cap 2.4: Sabote ${g.name} (${window.MARS_GENS.filter(x=>x.down).length}/3)`}}
    else if(marsStage===4){tg=window.MARS_DATA;gt=korrathBoss&&!korrathDead?'ATO 2 · Cap 2.5: Derrote Cmdt. Korrath':'ATO 2 · Cap 2.5: Hackeie o Terminal Projeto Lázaro'}
    else if(marsStage===5){tg=vanceBoss?{x:vanceBoss.position.x,z:vanceBoss.position.z}:{x:MARS_HUB.x-6,z:MARS_HUB.z-68};gt='ATO 2 · Cap 2.6: Derrote o DIRETOR VANCE'}
    else{tg=MARS_NPCS[0];gt='ATO 2 · Volte à Cmdt. Lyra para o Final do Ato 2!'}
  }else if(gps){tg=gps;gt='Destino GPS marcado'}
  else if(hordeMode){tg=B;gt=`HORDA — Onda ${hordeWave} · Abates ${kills}`}
  else if(typeof getQuickTutTarget==='function'&&getQuickTutTarget()){const _tt=getQuickTutTarget();tg={x:_tt.x,z:_tt.z};gt=_tt.label}
  else if(o2<35&&(tg=near('o2')))gt='Pegue OXIGÊNIO (azul)';
  else if(crew.some(c=>c.state==1)){tg=B;gt='Leve o tripulante para a BASE'}
  else if(reactor.state==1){tg={x:0,z:0};gt='Leve o REATOR para a NAVE'}
  else if(geyser.state==1){tg=geyser;gt='Proteja a bomba no GÊISER'}
  else if(dropPod){tg=dropPod;gt='Cápsula de Suprimentos SOS'}
  else if(stage==1&&(tg=near('key')))gt='Ache as CHAVES da cratera ('+keys3+'/3)';
  else if(bossDone){tg=CR;gt='Volte à CRATERA para decidir o final'}
  else if(stage==2){tg=CR;gt=boss?'Derrote MAREK':'Desça ao fundo da CRATERA'}
  else if(stage==0&&shipDoneCount()<3){
    if(reactor.state==0){tg=reactor;gt='Recupere o REATOR (Nave Abandonada)'}
    else if(geyser.state==0){tg=geyser;gt='Extraia combustível no GÊISER'}
    else{const na=antennas.find(a=>!a.done);if(na){tg=na;gt=`Alinhe as ANTENAS (${antennas.filter(a=>a.done).length}/3)`}}
  }else if(stage==0&&shipDoneCount()>=3){tg={x:0,z:0};gt='Volte à NAVE para ativar o sinal'}
  if(tg){
    const dx=tg.x-pos.x,dz=tg.z-pos.z,distM=Math.round(Math.hypot(dx,dz));
    $('garr').style.transform=`rotate(${Math.atan2(-Math.sin(yaw),-Math.cos(yaw))-Math.atan2(dx,dz)}rad)`;
    $('garr').style.visibility='visible';$('gtxt').innerHTML=gt+' · '+distM+'m';
    if(typeof updWaypoint3D==='function')updWaypoint3D(tg.x,tg.z,gt,distM);
    if(typeof updHorizonCompass==='function')updHorizonCompass(tg.x,tg.z,gt,distM);
  }else{
    $('garr').style.visibility='hidden';$('gtxt').innerHTML='';
    if($('wp3d'))$('wp3d').style.display='none';
    if(typeof updHorizonCompass==='function')updHorizonCompass(null,null,'',0);
  }
  if(typeof updQuickTut==='function')updQuickTut();
  if(!hordeMode&&SV.tutDone&&qi<QS.length)$('gtxt').innerHTML+='<br><span style=color:#6cf>Missão: '+QS[qi][0]+'</span>';

  if(TOWER.beacons.length)TOWER.beacons[0].visible=(Math.floor(tm*2.5)%2)===0;
  if(TOWER.inTower){
    if(TOWER.floor===3){
      for(const tr of TOWER.traps){
        tr.on=Math.sin(tm*2.4+tr.ph)>.3;
        tr.mat.opacity=tr.on?.65:.12;
        if(tr.on&&Math.hypot(pos.x-tr.x,pos.z-tr.z)<2.4&&jh<.6)hurt(15*dt);
      }
    }else{for(const tr of TOWER.traps)tr.mat.opacity=0}
    if(TOWER.boss&&!TOWER.boss.userData.dead&&TOWER.boss.userData.shR)TOWER.boss.userData.shR.rotation.z+=dt*2.4;
    if(TOWER.cOrb.visible)TOWER.cOrb.rotation.y+=dt*2.8;
    if(!TOWER.cleared&&!enemies.some(e=>!e.userData.dead&&e.userData.inTower)){
      TOWER.cleared=true;TOWER.maxFloor=Math.max(TOWER.maxFloor,TOWER.floor);
      snd(820,.35,'sine',.14,1480);
      if(TOWER.floor===4){
        TOWER.cOrb.visible=true;TOWER.cLbl.visible=true;
        showLog('<b style="color:#55ff99">GUARDIÃO DE SINAL MK-IV DERROTADO!</b> O <b>Baú Orbital do Topo [E]</b> foi destrancado!');
      }else{
        showLog(`<b style="color:#55ff99">ANDAR ${TOWER.floor}/4 LIMPO!</b> Use o <b>Elevador da Torre [E]</b> para subir ao Andar ${TOWER.floor+1}!`);
      }
    }
  }
  if(DUNG.inDung){
    for(const tr of DUNG.traps){
      tr.on=Math.sin(tm*2.1+tr.ph)>.35;
      tr.mat.opacity=tr.on?.62:.14;
      if(tr.on&&Math.hypot(pos.x-tr.x,pos.z-tr.z)<2.3&&jh<.6)hurt(14*dt);
    }
    if(DUNG.cOrb.visible)DUNG.cOrb.rotation.y+=dt*2.6;
    if(!DUNG.cleared&&!enemies.some(e=>!e.userData.dead&&e.userData.inDung)){
      DUNG.cleared=true;DUNG.cOrb.visible=true;DUNG.maxFloor=Math.max(DUNG.maxFloor,DUNG.floor);
      DUNG.light.color.setHex(0x55ff99);
      snd(820,.4,'sine',.14,1480);
      showLog(`<b>ANDAR ${DUNG.floor} LIMPO!</b> Abra o <b>Cofre Lendário</b> ao norte e use o <b>Elevador</b> para descer ao Andar ${DUNG.floor+1}!`);
    }
  }
  // Chefe Marek (2 fases no fundo da cratera!)
  const gDeadCnt=(colossoDead?1:0)+(senDead?1:0)+(espDead?1:0)+(titanDead?1:0);
  if(!hordeMode&&stage==1&&keys3>=3&&gDeadCnt>=2){stage=2;showLog('<b>Escudo da Cratera desligado!</b> As 3 chaves + 2 Guardiões abriram o caminho até Marek!')}
  else if(!hordeMode&&stage==1&&keys3>=3&&gDeadCnt<2&&Math.hypot(pos.x-CR.x,pos.z-CR.z)<24&&Math.floor(tm)%5===0){showLog(`<b>Escudo da Cratera ativo!</b> Derrote pelo menos <b>2 Guardiões de Bioma</b> (${gDeadCnt}/2) para enfrentar Marek!`)}
  if(!hordeMode&&stage==2&&!boss&&!bossDone&&Math.hypot(pos.x-CR.x,pos.z-CR.z)<22){
    boss=mkEnemy(false,'b');const mHp=Math.round(145*threatMult());Object.assign(boss.userData,{ty:'b',hp:mHp,maxHp:mHp,sc:2.8,chg:0,sp:9,h2:0,h3:0});boss.scale.setScalar(1.42);
    boss.userData.b.material.emissive.setHex(0xff2200);boss.position.set(CR.x,0,CR.z);S.add(boss);enemies.push(boss);
    $('bossbar').style.display='block';$('bossbar').querySelector('b').textContent='MAREK — O CORAÇÃO DE KERBEROS';
    showLog('<b>MAREK:</b> Vega… você desceu até o coração. Sente o pulso?');triggerBossIntro('b',boss,'MAREK','O CORAÇÃO DE KERBEROS');
  }
  if(boss){
    const u=boss.userData;
    $('bossf').style.width=Math.max(0,u.hp/u.maxHp*100)+'%';
    u.sc-=dt;
    if(u.sc<=.8&&!u.chg){u.chg=1;snd(260,.7,'sawtooth',.12,520);spawnTelegraph(boss.position.x,boss.position.z,13,.8,0xff2a2a)}
    if(u.chg){u.b.material.emissive.setHex(0xffffff);u.b.material.emissiveIntensity=2.5}
    if(u.sc<=0){
      u.sc=u.h3?1.95:u.h2?2.5:3.2;u.chg=0;u.b.material.emissive.setHex(0xff2200);
      const cnt=u.h3?16:u.h2?12:8;
      for(let i=0;i<cnt;i++){const a=i*(6.283/cnt),vx2=Math.cos(a)*11,vz2=Math.sin(a)*11;eb.push({m:makeShot('enemy',vx2,vz2),x:boss.position.x,z:boss.position.z,vx:vx2,vz:vz2,l:2.6})}
    }
    if(u.hp<u.maxHp*.65&&!u.h2){
      u.h2=1;showLog('<b>MAREK (FASE 2):</b> O pulso acelera! Sombras emergem da cratera!');
      for(let i=0;i<3;i++)spawnE(20,CR.x+(i-1)*6,CR.z+6);
    }
    if(u.hp<u.maxHp*.3&&!u.h3){
      u.h3=1;shake=.6;sndBoomHeavy(true);
      showLog('<b>MAREK (FASE 3 — FÚRIA DO NÚCLEO):</b> Ataques em espiral e reforços de elite!');
      for(let i=0;i<3;i++)spawnE(22,CR.x+(i-1)*5,CR.z-6);
    }
    if(u.dead){boss=null;bossDone=true;ending()}
  }
}

// Minimapa (com interferência em Tempestade Magnética ou Ressonância alta)
const mm=$('mm').getContext('2d');
function drawMM(){
  mm.clearRect(0,0,110,110);
  if(stormT>0){
    for(let i=0;i<45;i++){mm.fillStyle=`rgba(255,200,90,${Math.random()*.5})`;mm.fillRect(Math.random()*110,Math.random()*110,12,2)}
    return;
  }
  const k=55/115,P=(x,z,c,s)=>{let a=(x-pos.x)*k,b=(z-pos.z)*k;const l=Math.hypot(a,b);if(l>50){a*=50/l;b*=50/l}mm.fillStyle=c;mm.fillRect(55+a-s/2,55+b-s/2,s,s)};
  if(curPlanet==='mars'&&!inShipCabin){
    const km=55/155,Pm=(x,z,c,s)=>{let a=(x-pos.x)*km,b=(z-pos.z)*km;const l=Math.hypot(a,b);if(l>50){a*=50/l;b*=50/l}mm.fillStyle=c;mm.fillRect(55+a-s/2,55+b-s/2,s,s)};
    Pm(MARS_HUB.x,MARS_HUB.z+8,'#55ff99',7);Pm(MARS_HUB.x,MARS_HUB.z+28,'#fff',6);Pm(MARS_HUB.x-6,MARS_HUB.z-68,'#ff4a40',8);
    for(const cl of window.MARS_CELLS)if(!cl.freed)Pm(cl.x,cl.z,'#ffd34a',5);
    for(const gn of window.MARS_GENS)if(!gn.down)Pm(gn.x,gn.z,'#ff7722',5);
    if(window.MARS_DATA.state<2)Pm(window.MARS_DATA.x,window.MARS_DATA.z,'#00ffff',5);
    for(const ml of window.MARS_LOGS)if(!ml.got)Pm(ml.x,ml.z,'#ffe699',3);
    for(const e of enemies)if(!e.userData.dead&&e.userData.onMars)Pm(e.position.x,e.position.z,e.userData.ty==='vance'||e.userData.ty==='korrath'?'#ff2222':'#ff6b4a',e.userData.ty==='vance'?7:4);
    mm.fillStyle='#4fd1ff';mm.fillRect(53,53,4,4);return;
  }
  P(B.x,B.z,'#55ff99',7);P(0,0,'#fff',5);P(CR.x,CR.z,'#c6f',7);
  for(const p of LOC)P(p.x,p.z,'#fd4',5);for(const p of POIS_V16)P(p.x,p.z,p.col,5);for(const ob of OBELISKS)if(!ob.scanned)P(ob.x,ob.z,'#c6f',4);for(const z of RZ)P(z.x,z.z,'#7f3',8);
  for(const bc of beacons)P(bc.x,bc.z,'#00ffff',5);if(gps)P(gps.x,gps.z,'#00ffff',6);if(colosso&&!colossoDead)P(colosso.position.x,colosso.position.z,'#66e0ff',6);if(sen&&!senDead)P(sen.position.x,sen.position.z,'#ff6b4a',6);if(esp&&!espDead)P(esp.position.x,esp.position.z,'#d877ff',6);if(titan&&!titanDead)P(titan.position.x,titan.position.z,'#ff6611',6);if(leviatan&&!leviDead)P(leviatan.hx,leviatan.hz,'#ffd34a',6);
  for(const c of crew)if(c.state!=2)P(c.x,c.z,c.state==3?'#7affc0':'#55ff99',5);
  if(!hordeMode){
    if(reactor.state<2)P(reactor.x,reactor.z,'#ff9a2e',5);
    if(geyser.state<2)P(geyser.x,geyser.z,'#55ff99',5);
    for(const a of antennas)if(!a.done)P(a.x,a.z,'#ff9a2e',4);
    if(dropPod)P(dropPod.x,dropPod.z,'#ffd34a',6);
  }
  for(const n of nests)if(!n.dead)P(n.x,n.z,'#d066ff',5);
  for(const m of items)if(Math.hypot(m.position.x-pos.x,m.position.z-pos.z)<115)P(m.position.x,m.position.z,'#'+ITM[m.userData.t][0].toString(16).padStart(6,'0'),2);
  for(const e of enemies)P(e.position.x,e.position.z,e.userData.illus?'#d077ff':'#f33',3);
  if(res>=65){for(let i=0;i<6;i++){mm.fillStyle='rgba(198,107,255,.35)';mm.fillRect(Math.random()*110,Math.random()*110,16,2)}}
  if(scoutOn)P(scoutPos.x,scoutPos.z,'#00ffff',6);
  for(const pg of mpPings)P(pg.x,pg.z,'#ffd34a',6);
  if(mp.on)for(const p of Object.values(mp.peers))if(!p.elim)P(p.x,p.z,p.downed?'#ffd34a':mp.mode==='pvp'?'#ff4a40':'#55ff99',5);
  mm.fillStyle='#4fd1ff';mm.fillRect(52,52,6,6);
}

// Loop principal

// === MOTOR DE OTIMIZAÇÃO AUTOMÁTICA DE DESEMPENHO (v34 — ZERO LAG EM CELULARES) ===
const _vLights=[],_lightPool=[];
function initLightVirtualizer(){
  if(_lightPool.length)return;
  const keep=new Set([muzzleL]);
  const found=[];
  S.traverse(o=>{if(o.isPointLight&&!keep.has(o))found.push(o)});
  for(const pl2 of found){
    const anchor=new THREE.Object3D();
    anchor.position.copy(pl2.position);
    if(pl2.parent){pl2.parent.add(anchor);pl2.parent.remove(pl2)}
    _vLights.push({a:anchor,src:pl2,wp:new THREE.Vector3()});
  }
  const poolSize=touch?2:4;
  for(let i=0;i<poolSize;i++){
    const lp=new THREE.PointLight(0xffffff,0,22);
    S.add(lp);_lightPool.push(lp);
  }
}
let _lvT=0,_shdFr=0,_lowFpsStreak=0,_hiFpsStreak=0,_zcSig='';
Rn.shadowMap.autoUpdate=false;Rn.shadowMap.needsUpdate=true;
function updZoneCulling(){
  const hg=window._hubGroups;if(!hg)return;
  const isCineM=!!(cine3d&&(cine3d.mode==='toMars'||cine3d.mode==='toKerberos'));
  const sig=[curPlanet,inShipCabin?1:0,curBunker>=0?1:0,DUNG.inDung?1:0,TOWER.inTower?1:0,inCave?1:0,inPulseDim?1:0,mirrorMode?1:0,isCineM?1:0].join('|');
  if(sig===_zcSig)return;
  _zcSig=sig;
  const onKerb=curPlanet==='kerberos'&&!inShipCabin&&curBunker<0&&!DUNG.inDung&&!TOWER.inTower&&!inCave&&!inPulseDim&&!mirrorMode;
  if(window.terrainMesh)window.terrainMesh.visible=onKerb||isCineM;
  if(hg.bunkers)hg.bunkers.visible=curBunker>=0;
  if(hg.cave)hg.cave.visible=!!inCave;
  if(hg.cabin)hg.cabin.visible=!!inShipCabin;
  if(hg.mars)hg.mars.visible=(curPlanet==='mars'&&!inShipCabin)||isCineM;
  if(hg.station)hg.station.visible=(curPlanet==='station'&&!inShipCabin);
  if(hg.aethel)hg.aethel.visible=(curPlanet==='aethel'&&!inShipCabin);
  if(hg.fenda)hg.fenda.visible=(curPlanet==='fenda'&&!inShipCabin);
  if(hg.earth)hg.earth.visible=(curPlanet==='earth'&&!inShipCabin);
  if(hg.dung)hg.dung.visible=!!DUNG.inDung;
  if(hg.towerIn)hg.towerIn.visible=!!TOWER.inTower;
  if(hg.mirror)hg.mirror.visible=!!mirrorMode;
  if(hg.pulseArena)hg.pulseArena.visible=!!inPulseDim;
}
function updLightVirtualizer(dt){
  updZoneCulling();
  _lvT-=dt;if(_lvT>0||!_lightPool.length)return;
  _lvT=.35;
  const ox=scoutOn?scoutPos.x:pos.x,oz=scoutOn?scoutPos.z:pos.z;
  const cands=[];
  for(let i=0;i<_vLights.length;i++){
    const v=_vLights[i];
    if(!v.src.visible||v.src.intensity<=.01)continue;
    let par=v.a.parent,vis=true;
    while(par&&par!==S){if(!par.visible){vis=false;break}par=par.parent}
    if(!vis)continue;
    v.a.getWorldPosition(v.wp);
    const d2=(v.wp.x-ox)*(v.wp.x-ox)+(v.wp.z-oz)*(v.wp.z-oz);
    if(d2<3000)cands.push([d2,v]);
  }
  cands.sort((a,b)=>a[0]-b[0]);
  for(let i=0;i<_lightPool.length;i++){
    const lp=_lightPool[i];
    if(i<cands.length){
      const v=cands[i][1];
      lp.position.copy(v.wp);
      lp.color.copy(v.src.color);
      lp.intensity=v.src.intensity;
      lp.distance=v.src.distance;
    }else lp.intensity=0;
  }
}

let last=performance.now(),tm=0;
function tick(now){if(document.hidden){requestAnimationFrame(tick);return}
requestAnimationFrame(tick);
  const dt=Math.min((now-last)/1000,.05);last=now;tm+=dt;
  if((!playing||window._wardOpen)&&!cine3d&&!mirrorMode&&!takeoff){
    const vx=B.x-1.2,vz=B.z+3.6,vy=H(vx,vz);
    const isVehTab=!!(window._wardOpen&&window._wardTab==='veiculos');
    A.visible=!isVehTab;
    A.position.set(vx,vy,vz);
    const _athL=Math.min(1,(physStr+physAgi)/18),_fatL=Math.min(1,bodyFat/100);
    A.scale.set(1+_athL*.22+_fatL*.28,1+_athL*.06-_fatL*.03,1+_athL*.16+_fatL*.32);
    if(typeof window._lbYaw!=='number'){window._lbYaw=0;window._lbYawVel=0;window._lbZoom=0;window._lbEmote='';window._lbEmoteT=0}
    if(!window._lbDrag){
      window._lbYaw+=window._lbYawVel*dt;
      window._lbYawVel*=Math.pow(.04,dt);
    }
    const sway=window._wardOpen?0:Math.sin(tm*.42)*.14;
    A.rotation.order='XYZ';
    A.rotation.set(0,window._lbYaw+sway*.4,0);
    // Mostra arma selecionada no Armário / Lobby ao vivo na mão da Vega
    const showW=typeof window._wardWpn==='number'?window._wardWpn:wpn;
    const _lbEqSk=getWpnSkin(showW);
    for(const k in wpnSkinMeshes)wpnSkinMeshes[k].visible=(k===_lbEqSk);
    for(let wi=0;wi<wpnMeshes.length;wi++)wpnMeshes[wi].visible=(wi===showW&&!(_lbEqSk&&wpnSkinMeshes[_lbEqSk]));
    if(typeof updCosmicMastery==='function'&&SV.wCamo&&SV.wCamo[showW]==='cosmic')applyCamoToMesh(wpnMeshes[showW],'cosmic',tm);
    if(wskAnim.novaRing)wskAnim.novaRing.rotation.z+=dt*3.2;
    if(wskAnim.teslaOrb){wskAnim.teslaOrb.rotation.y+=dt*4;wskAnim.teslaOrb.scale.setScalar(.88+Math.sin(tm*12)*.2)}
    if(novaAnim.ring)novaAnim.ring.rotation.z+=dt*1.8;
    if(colSuitAnim.magmaRing)colSuitAnim.magmaRing.rotation.z+=dt*1.6;
    if(colSuitAnim.pulseHalo)colSuitAnim.pulseHalo.rotation.z-=dt*1.5;
    // Poses do Armário + Emote ao tocar na Vega no Lobby 3D
    const pose=(SV&&SV.pose)||'padrao';
    legL.rotation.set(0,0,0);legR.rotation.set(0,0,0);
    armL.rotation.set(Math.sin(tm*1.4)*.05,0,.04);
    armR.rotation.set(-.32+Math.sin(tm*1.4)*.05,0,-.04);
    if(window._wardOpen&&window._wardTab==='armas'){
      armR.rotation.set(-1.18,-.22,.05);armL.rotation.set(-.32,.18,.12);
    }else if(pose==='combate'){armR.rotation.set(-1.15,-.15,0);armL.rotation.set(-.65,.22,0);legL.rotation.x=-.12;legR.rotation.x=.12}
    else if(pose==='heroica'){armL.rotation.set(-.25,.25,.42);armR.rotation.set(-.55,-.15,-.22);legL.rotation.z=-.08;legR.rotation.z=.08}
    else if(pose==='relaxada'){armL.rotation.set(.08,0,.12);armR.rotation.set(-.18,0,-.12)}
    else if(pose==='sabre'){armR.rotation.set(-1.35,.28,-.18);armL.rotation.set(-.45,.32,.18)}
    if(window._lbEmoteT>0){
      window._lbEmoteT-=dt;
      const p=window._lbEmoteT;
      if(window._lbEmote==='wave'){armL.rotation.set(-2.5,0,.35+Math.sin(tm*16)*.35)}
      else if(window._lbEmote==='salute'){armR.rotation.set(-2.2,.35,-.28)}
      else if(window._lbEmote==='helmet'){armL.rotation.set(-2.15,-.38,.15);A.rotation.y+=Math.sin(p*8)*.12}
      else if(window._lbEmote==='spin'){A.rotation.y+=p*5.5;armR.rotation.set(-1.25,0,-.3)}
    }
    // Pet 3D (BIT-9 / Gato NEBULA / Cachorro LAIKA-9) ao lado da Vega no Lobby e no Armário 3D!
    if(typeof updLobbyPet==='function'){
      updLobbyPet(vx,vy,vz,dt);
    }else if(petDrone){
      petDrone.g.visible=petOn&&!isVehTab;
      if(petDrone.g.visible){
        const py=vy+1.68+Math.sin(tm*3.2)*.14;
        petDrone.g.position.set(vx-1.08,py,vz+.25);
        petDrone.g.rotation.y=window._lbYaw*.4+Math.sin(tm*1.2)*.25;
        petDrone.ring.rotation.z+=dt*3.2;
      }
    }
    // Câmera inteligente por aba + Vitrine de Veículos 3D + Iluminação de Estúdio (v64.33)
    if(typeof updWardrobeStage==='function'){
      updWardrobeStage(vx,vy,vz,dt,sway);
    }else{
      const wTarget=window._wardOpen?1:0;
      window._lbZoom+=(wTarget-window._lbZoom)*Math.min(1,7*dt);
      const zf=window._lbZoom,isPort=innerWidth<=740;
      const dist=5.2-zf*(isPort?1.05:1.55);
      const camX=vx+Math.sin(sway)*dist+zf*(isPort?0:1.15);
      const camY=vy+(2.05-zf*(isPort?.05:.32))+Math.sin(tm*.6)*.08*(1-zf);
      const camZ=vz+Math.cos(sway)*dist;
      C.position.set(camX,camY,camZ);
      C.lookAt(vx+zf*(isPort?0:1.15),vy+(1.35-zf*(isPort?.52:.14)),vz-.2);
    }
    sky.position.set(C.position.x,0,C.position.z);
    sunS.position.set(C.position.x+150,140,C.position.z+70);
    neb.position.set(C.position.x,0,C.position.z);
    sun.position.set(48,54,32);sun.target.position.set(vx,vy,vz);
    // Mantém Bancada e Núcleo da Base animados ao fundo sem tocar na Vega nem no Pet!
    if(benchAnim){
      benchAnim.lbl.visible=false;
      benchAnim.holo.rotation.y+=dt*1.4;
      benchAnim.holo.position.y=1.64+Math.sin(tm*2.8)*.07;
      benchAnim.r1.rotation.x+=dt*1.6;benchAnim.r2.rotation.z-=dt*1.3;
    }
    if(baseAnim){
      baseAnim.cLbl.visible=false;
      baseAnim.cR1.rotation.z+=dt*1.5;baseAnim.cR2.rotation.z-=dt*2.0;
      baseAnim.cOrb.rotation.y+=dt*2.2;baseAnim.cOrb.position.y=4.05+Math.sin(tm*3)*.12;
    }
    shM.visible=false;slashArc.visible=false;fpRig.visible=false;
    if($('fpvisor'))$('fpvisor').style.display='none';
    if(torchCone)torchCone.material.opacity=0;
    if(playing)mus(dt);
    updP(dt);
    updLightVirtualizer(dt);
    if(Rn.shadowMap.enabled){_shdFr=(_shdFr+1)%6;if(_shdFr===0)Rn.shadowMap.needsUpdate=true}
    Rn.render(S,C);
    return;
  }
  let moving=false,sprint=false;
  muzzleL.intensity=Math.max(0,muzzleL.intensity-dt*32);

  if(playing&&!paused){
    gT+=dt;
    // Timers e efeitos dos Tônicos de Biomassa
    buffT=Math.max(0,buffT-dt);if(gardenCd>0)gardenCd=Math.max(0,gardenCd-dt);buffA=Math.max(0,buffA-dt);buffR=Math.max(0,buffR-dt);
    if(buffA>0){en=100;jf=100;if(Math.random()<.2)burst(pos.x,pos.y+.8,pos.z,0xffd34a,1,2.5)}
    if(buffR>0){
      hp=Math.min(100,hp+6*dt);
      if(Math.random()<.22)burst(pos.x,pos.y+1.1,pos.z,0x55ff99,1,2.5);
      for(const b of built)if(b.hp<b.maxHp&&Math.hypot(b.x-pos.x,b.z-pos.z)<14)b.hp=Math.min(b.maxHp,b.hp+6*dt);
    }
    let ix=(keys.KeyD?1:0)-(keys.KeyA?1:0)+jx,iz=(keys.KeyS?1:0)-(keys.KeyW?1:0)+jy;const l=Math.hypot(ix,iz);
    if(scoutOn){
      // Câmera ao vivo do Drone Batedor (sem gastar O₂ e sem mover a Vega)
      const dsp=((keys.ShiftLeft||run||gpB[4])?38:24)*dt;
      if(l>.05){
        if(l>1){ix/=l;iz/=l}
        const fwdX=-Math.sin(yaw),fwdZ=-Math.cos(yaw),rgtX=Math.cos(yaw),rgtZ=-Math.sin(yaw);
        const mx=rgtX*ix-fwdX*iz,mz=rgtZ*ix-fwdZ*iz;
        scoutPos.x=Math.max(-340,Math.min(340,scoutPos.x+mx*dsp));
        scoutPos.z=Math.max(-340,Math.min(340,scoutPos.z+mz*dsp));
        scoutMesh.rotation.y=yaw;
      }
      const tgtH=H(scoutPos.x,scoutPos.z)+((keys.KeyJ||jetH)?22:8.5);
      scoutPos.y+=(tgtH-scoutPos.y)*Math.min(1,7*dt);
      scoutMesh.position.copy(scoutPos);
      scoutMesh.userData.rotors.forEach(r2=>r2.rotation.z+=dt*22);
      $('dinfo').textContent=`CÂMERA DO DRONE · ${getBiome(scoutPos.x,scoutPos.z).toUpperCase()} · (${Math.round(scoutPos.x)}, ${Math.round(scoutPos.z)})`;
    }else{
      sprint=(keys.ShiftLeft||run||gpB[4])&&(en>0||buffA>0)&&l>.1;moving=l>.05;
      if(moving){
        if(l>1){ix/=l;iz/=l}
        const heavy=(reactor.state==1&&!rid)?Math.min(.96,.48+physStr*.09):1;
        const physSpd=(1+physAgi*.045-(bodyFat>60?.14:0)-(temp<25?.12:0));
        const rvTurb=rid&&rvUp.turb&&(keys.ShiftLeft||run||gpB[4])&&(en>5||buffA>0);if(rvTurb){if(buffA<=0)en=Math.max(0,en-15*dt);if(Math.random()<.6)burst(pos.x-fx*1.8,pos.y+.7,pos.z-fz*1.8,0x4fd1ff,1,3)}
        const adrM=(buffA>0?1.35:1)*(ecoAura?1.2:1)*(typeof getPetBonus==='function'?getPetBonus('spd'):1);
        const sp=(inHover?(sprint?31:22):rid?(rvTurb?23:15):sprint?9.5:5.2)*spdM*adrM*physSpd*(1+.12*rk.gho)*(chillT>0?.55:1)*heavy*dt,c=Math.cos(yaw),s=Math.sin(yaw),mx=ix*c+iz*s,mz=-ix*s+iz*c;
        tvx=mx*sp/dt;tvz=mz*sp/dt;const ml=Math.hypot(mx,mz);fx=mx/ml;fz=mz/ml;
      }
    }

    if(inHover&&hover){
      const hy=H(pos.x,pos.z)+jh+.38+Math.sin(tm*8)*.1;
      hover.position.set(pos.x,hy,pos.z);
      hover.rotation.y=curYaw;
      const bank=(ix||0)*-.26;
      hover.rotation.z+=(bank-hover.rotation.z)*Math.min(1,dt*10);
      hover.rotation.x+=((moving?(sprint?.12:.06):0)-hover.rotation.x)*Math.min(1,dt*8);
      if(hover.userData&&hover.userData.flames){
        const fSc=moving?(sprint?1.75:1.15):.45;
        hover.userData.flames.forEach(f=>{f.scale.set(1,fSc*(.85+Math.random()*.3),1)});
      }
      if(moving&&Math.random()<.45)burst(pos.x-fx*1.6,hy+.78,pos.z-fz*1.6,0x00ffff,2,4);
    }
    // Áudio e pegadas/rastros
    if(moving&&jh<=.05){
      const ry=Math.atan2(fx,fz);
      if(rid){
        rovSndT-=dt;if(rovSndT<=0){rovSndT=.13;snd(46+Math.random()*8,.13,'sawtooth',.05,40)}
        trkT-=dt;if(trkT<=0){trkT=.09;const px=Math.cos(ry)*.95,pz=-Math.sin(ry)*.95;addTrack(pos.x+px,pos.z+pz,ry,1);addTrack(pos.x-px,pos.z-pz,ry,1)}
      }else{
        stepT-=dt;if(stepT<=0){stepT=sprint?.24:.38;snd(95+Math.random()*25,.05,'triangle',.045,45);trkSide*=-1;const px=Math.cos(ry)*.18*trkSide,pz=-Math.sin(ry)*.18*trkSide;addTrack(pos.x+px,pos.z+pz,ry,0)}
      }
    }

    foodBuffT=Math.max(0,foodBuffT-dt);train2xT=Math.max(0,train2xT-dt);
    if(foodBuffT<=0)foodBuffKind='';
    if(benchSeated&&(moving||rid||inMech))benchSeated=false;
    shOn=!scoutOn&&(keys.KeyQ||shH||gpB[6])&&(en>5||buffA>0);
    const enRegen=(temp>=70?13:temp<25?4:10)+(foodBuffKind==='regen'?6:0)+physStam*1.2;
    if(buffA>0)en=100;
    else{
      en=sprint?Math.max(0,en-18*dt):shOn?en-(14-3*sk.s)*dt:Math.min(100,en+enRegen*dt);
      if(temp<15)en=Math.max(0,en-3*dt);
    }
    const metaMul=(inFrozen(pos.x,pos.z)&&thr>=.5&&!rid?1.55:1)*(sprint?1.45:1)*(1-physStam*.05);
    if(buffT>0)temp=100;
    else if(!scoutOn&&!benchSeated){
      temp=Math.max(0,temp-.26*metaMul*dt);
      if(temp<=0)hp-=1.1*dt;
    }
    if(inHeavyGrav&&getPhysLv()<3&&!inMech&&!scoutOn){
      hp-=(3-getPhysLv())*.9*dt;
    }
    const o2Save=(foodBuffKind==='o2save'?.65:1)*(1-physStam*.05);
    if(!scoutOn){if(nearB()&&pw[0]>=pw[1])o2=Math.min(maxO2,o2+3.5*dt);else o2-=(sprint?1.1:.55)*dt*(moving?1:.7)*o2Save}
    fcd-=dt*(comboCnt>=5?1.15:1);if(!scoutOn&&(keys.Space||keys.KeyF||fireH||gpB[7]))fire();

    // Linha de mira laser
    let lockE=null,bestL=wpn==3?11:32+6*sk.a;
    if(!rid&&wpn!==5)for(const e of enemies){const d=Math.hypot(e.position.x-pos.x,e.position.z-pos.z);if(d<bestL){bestL=d;lockE=e}}
    if(lockE){
      laserLine.visible=true;const lp=laserG.attributes.position.array;
      lp[0]=pos.x+fx*.5;lp[1]=pos.y+1.15;lp[2]=pos.z+fz*.5;lp[3]=lockE.position.x;lp[4]=lockE.position.y+1;lp[5]=lockE.position.z;
      laserG.attributes.position.needsUpdate=true;
    }else laserLine.visible=false;

    // Coleta de itens
    const _pickR=2.4*(1+.5*rk.mag),_pickR2=_pickR*_pickR;
    for(const m of items){
      const _idx=m.position.x-pos.x,_idz=m.position.z-pos.z,_id2=_idx*_idx+_idz*_idz;
      const _iVis=_id2<13225;
      if(m.visible!==_iVis)m.visible=_iVis;
      if(!_iVis)continue;
      if(_id2<4225){m.rotation.y+=dt*2;m.position.y=m.userData.y+Math.sin(tm*2+m.userData.i)*.15}
      if(_id2<_pickR2){
        m.userData.dead=1;S.remove(m);got.add(m.userData.i);snd(900,.08,'sine',.06,1400);
        const t=m.userData.t;
        if(t==='o2')o2=Math.min(maxO2,o2+25);else if(t==='scrap')scrap++;else if(t==='ammo')ammo+=8;
        else if(t==='spore'){spore++;showLog('<b>+1 Esporo Luminoso</b> (Floresta Bioluminescente)')}
        else if(t==='obsidian'){obsidian++;showLog('<b>+1 Fragmento de Obsidiana</b> (Cânion)')}
        else if(t==='marsIron'){marsIron++;showLog('<b>+1 Ferro Marciano</b> (Marte Habitável)')}
        else if(t==='marsRuby'){marsRuby++;showLog('<b>+1 Cristal Rubi</b> (Marte Habitável)')}
        else if(t==='solarGlass'){solarGlass++;showLog('<b>+1 Vidro Solar</b> (Cânion)')}
        else if(t==='pearl'){pearl++;showLog('<b>+1 Pérola Abissal</b> (Subsolo Vivo)')}
        else if(t==='buriedRelic'){buriedRelic++;bonusCr+=90;skp++;showLog('<b>RELÍQUIA SOTERRADA ENCONTRADA!</b> +1 Ponto de Habilidade e +90 créditos!')}
        else if(t==='seedBio'){seeds.bio++;showLog('<b>Semente Bioluminescente coletada!</b> Plante na Estufa da Base [E]!')}
        else if(t==='seedObs'){seeds.obs++;showLog('<b>Muda de Cristal Solar coletada!</b> Plante na Estufa da Base [E]!')}
        else if(t==='seedCav'){seeds.cav++;showLog('<b>Esporo Abissal coletado!</b> Plante na Estufa da Base [E]!')}
        else if(t==='cry'){crys++;res=Math.min(100,res+6)}else if(t==='key'){keys3++;mpSyncCoopProg(`pegou uma Chave da Cratera (${keys3}/3)!`);res=Math.min(100,res+10);showLog(KEYM[keys3-1])}
        else if(t==='met'){meteorOre++;showLog('<b>+1 Fragmento de Meteorito!</b> Use na Bancada para Armas Mk4 ou Munição Infinita!')}
        else if(t==='dark'){darkMatter++;showLog('<b>+1 Matéria Escura!</b> Use na Bancada para forjar o Canhão de Buraco Negro!')}
        else showLog(LOGS[logsFound++%LOGS.length]);
      }
    }
    items=items.filter(m=>!m.userData.dead);

    // Pulso da cratera / Ondas da Horda + cor dinâmica da neblina por bioma/evento
    pulseT+=dt;ringT+=dt;
    const pulseLimit=hordeMode?25:(EXPS[expIdx].fastP?14:22);
    if(pulseT>pulseLimit){
      pulseT=0;ringT=0;crL.intensity=8;shake=Math.max(shake,.25);
      if(!nearB())res=Math.min(100,res+5);
      if(hordeMode){
        if(hordeAuto){snd(55,.9,'sine',.35,28);spawnHordeWave()}
      }else{
        snd(55,.9,'sine',.35,28);
        const n=Math.min(1+Math.floor(gT/90),3);for(let i=0;i<n;i++)spawnE();if(++pc%3==0&&gT>120)wave();
      }
    }
    if(hordeMode)updHordeBar();
    crL.intensity+=(2-crL.intensity)*dt*3;
    const baseFog=(inShipCabin||curPlanet==='station')?FOG_CABIN:curPlanet==='aethel'?FOG_AETHEL:curPlanet==='fenda'?FOG_FENDA:curPlanet==='earth'?FOG_EARTH:curPlanet==='mars'?(marsStormT>0?FOG_MARS_STORM:FOG_MARS):bloodT>0?FOG_BLOOD:stormT>0?FOG_STORM:isNight?FOG_NIGHT:inFrozen(pos.x,pos.z)?FOG_ICE:inVolcanic(pos.x,pos.z)?FOG_VOLC:FOG_BASE;
    if(ringT<2.5){
      const s=1+ringT*28;ring.scale.set(s,s,s);ring.material.opacity=Math.max(0,.7-ringT*.3);
      S.fog.color.copy(baseFog).lerp(FOG_PULSE,Math.max(0,1-ringT*.6));
    }else{ring.material.opacity=0;S.fog.color.lerp(baseFog,dt*3)}
    S.fog.far=(curPlanet==='mars'&&marsStormT>0)?48:stormT>0?75:EXPS[expIdx].dark?115:170;

    if(timeFreezeT>0){timeFreezeT=Math.max(0,timeFreezeT-dt);$('timefx').style.opacity=.85}else{$('timefx').style.opacity=0}
    // Inimigos e ataque às estruturas
    if(timeFreezeT<=0)for(const e of enemies){
      const u=e.userData,dx=pos.x-e.position.x,dz=pos.z-e.position.z,d=Math.hypot(dx,dz)||1;
      const ty=u.ty,baseS={n:2.6,r:4.6,k:1.5,s:2.5,sp:2.3,br:1.85,b:2.3,st:3.4,su:2.0,col:2.1,sen:2.4,esp:2.7,tit:2.1}[ty]||2.5;
      const spd=(baseS+Math.min(gT/120,1.2))*(u.fz>0?.15:1)*(EXPS[expIdx].lowG?1.15:1)*(isNight?1.18:1)*(bloodT>0?1.25:1);
      u.fz-=dt;u.ramCd=Math.max(0,(u.ramCd||0)-dt);u.shld=Math.max(0,(u.shld||0)-dt);u.dodgeCd=Math.max(0,(u.dodgeCd||0)-dt);
      if(u.burn>0){u.burn-=dt;u.hp-=2.4*dt;if(Math.random()<.22)firePlume(e.position.x,e.position.y+1,e.position.z,0,0);if(u.hp<=0)killE(e)}
      if(u.sh1){const oa=tm*3+u.ph;u.sh1.position.set(Math.cos(oa)*.7,1.2,Math.sin(oa)*.7);u.sh2.position.set(-Math.cos(oa)*.7,.85,-Math.sin(oa)*.7)}
      // Esquiva Lateral Inteligente (Corredoras e Furtivas desviam quando você mira nelas!)
      if((ty=='r'||ty=='st')&&!u.illus&&u.fz<=0&&u.dodgeCd<=0&&d<16&&d>4){
        const aimDot=(-(dx/d)*fx-(dz/d)*fz);
        if(aimDot>.86){
          u.dodgeCd=2.4+Math.random()*1.4;u.flankDir*=-1;
          const sx=(-dz/d)*u.flankDir*3.2,sz=(dx/d)*u.flankDir*3.2;
          e.position.x+=sx;e.position.z+=sz;
          burst(e.position.x,1,e.position.z,0xc66bff,6,4);
        }
      }
      // Chefe Final da Saga (Ato 6): NÚCLEO HELIOS-ÔMEGA (3 Fases!)
      if(ty=='finalBoss'&&curPlanet==='earth'&&!inShipCabin){
        if(u.r1){u.r1.rotation.x+=dt*2.0;u.r1.rotation.y+=dt*1.8}
        if(u.r2){u.r2.rotation.z-=dt*2.4}
        if(u.r3){u.r3.rotation.x-=dt*2.1}
        if(!u.aggro&&d<44){u.aggro=1;triggerBossIntro('finalBoss',e,'NÚCLEO HELIOS-ÔMEGA','CHEFE FINAL DA SAGA — 3 FASES')}
        if(u.aggro){
          const pct=u.hp/u.maxHp,ph=pct<.33?3:pct<.66?2:1;
          if(ph===2&&!u.p2Done){u.p2Done=1;sndBoomHeavy(true);showLog('<b style="color:#ff9a2e">NÚCLEO HELIOS-ÔMEGA — FASE 2 (SOBRECARGA ORBITAL)!</b>')}
          if(ph===3&&!u.p3Done){u.p3Done=1;sndBoomHeavy(true);showLog('<b style="color:#ff2244">NÚCLEO HELIOS-ÔMEGA — FASE 3 (COLAPSO FINAL)!</b> Ataques máximos!')}
          $('bossbar').style.display='block';
          $('bossbar').querySelector('b').textContent=`NÚCLEO HELIOS-ÔMEGA — FASE ${ph}/3`;
          $('bossf').style.width=Math.max(0,pct*100)+'%';
          u.orbCd-=dt;
          if(u.orbCd<=0&&d<48){
            u.orbCd=ph===3?2.4:ph===2?3.4:4.5;
            spawnTracer(pos.x,48,pos.z,pos.x,0,pos.z,0xff3344,true);
            spawnShockwave(pos.x,1.2,pos.z,7.5,0xffd34a,.4);snd(105,.35,'sawtooth',.16,42);
            hurt(16);
          }
          u.waveCd-=dt;
          if(u.waveCd<=0&&d<48){
            u.waveCd=ph===3?4.5:6.5;
            spawnShockwave(e.position.x,2,e.position.z,18,0xd844ff,.5);
            if(d<18)hurt(18);
          }
        }
      }
      // Mini-Chefe Cap 5.3: ALMIRANTE VEX (Fenda Estelar)
      if(ty=='vex'&&curPlanet==='fenda'&&!inShipCabin){
        if(!u.aggro&&d<36){u.aggro=1;triggerBossIntro('vex',e,'ALMIRANTE VEX','COMANDANTE DA NAVE-MÃE HELIOS')}
        if(u.aggro){
          $('bossbar').style.display='block';
          $('bossbar').querySelector('b').textContent='ALMIRANTE VEX — ARMADURA ESTELAR';
          $('bossf').style.width=Math.max(0,u.hp/u.maxHp*100)+'%';
        }
      }
      // Chefe Final Ato 5: CHANCELER KORR (FORMA CÓSMICA — 2 Fases + Raios da Fenda!)
      if(ty=='korr2'&&curPlanet==='fenda'&&!inShipCabin){
        if(u.r1){u.r1.rotation.x+=dt*2.4;u.r1.rotation.y+=dt*2.1}
        if(u.r2){u.r2.rotation.z-=dt*2.8}
        if(!u.aggro&&d<40){u.aggro=1;triggerBossIntro('korr2',e,'CHANCELER KORR','FORMA CÓSMICA DE AETHEL')}
        if(u.aggro){
          const p2=u.hp<u.maxHp*.5;
          if(p2&&!u.p2Done){u.p2Done=1;sndBoomHeavy(true);spawnFendaUnit(-12,-66,'hdron',26);spawnFendaUnit(12,-66,'hdron',26);showLog('<b style="color:#d844ff">CHANCELER KORR — FASE 2 (SINGULARIDADE)!</b> Raios cósmicos acelerados!')}
          $('bossbar').style.display='block';
          $('bossbar').querySelector('b').textContent=p2?'CHANCELER KORR — SINGULARIDADE (FASE 2)':'CHANCELER KORR — FORMA CÓSMICA';
          $('bossf').style.width=Math.max(0,u.hp/u.maxHp*100)+'%';
          u.tpCd-=dt;
          if(u.tpCd<=0&&d<46){
            u.tpCd=p2?3.4:5.0;const ang=Math.random()*6.283;
            e.position.set(FENDA_HUB.x+Math.cos(ang)*14,0,FENDA_HUB.z-70+Math.sin(ang)*12);
            burst(e.position.x,3,e.position.z,0xd844ff,24,10);snd(420,.22,'sine',.14,1220);
          }
          u.orbCd-=dt;
          if(u.orbCd<=0&&d<46){
            u.orbCd=p2?3.2:4.8;
            spawnTracer(pos.x,44,pos.z,pos.x,0,pos.z,0xffd34a,true);
            spawnShockwave(pos.x,1,pos.z,7,0xd844ff,.4);snd(110,.35,'sawtooth',.16,45);
            hurt(15);
          }
        }
      }
      // Chefe Final Ato 4: LEVIATÃ OCEÂNICO (Kraken de Aethel — 2 Fases!)
      if(ty=='kraken'&&curPlanet==='aethel'&&!inShipCabin){
        if(u.tents)for(const tt of u.tents)tt.g.rotation.x=Math.sin(tm*3.2+tt.ph)*.38;
        if(!u.aggro&&d<38){u.aggro=1;triggerBossIntro('kraken',e,'LEVIATÃ OCEÂNICO','GUARDIÃO CORROMPIDO DE AETHEL')}
        if(u.aggro){
          const p2=u.hp<u.maxHp*.5;
          if(p2&&!u.p2Done){u.p2Done=1;sndBoomHeavy(true);showLog('<b style="color:#55ffdd">LEVIATÃ OCEÂNICO — FASE 2 (FÚRIA DOS MARES)!</b> Ondas elétricas aceleradas!')}
          $('bossbar').style.display='block';
          $('bossbar').querySelector('b').textContent=p2?'LEVIATÃ OCEÂNICO — FÚRIA DOS MARES (FASE 2)':'LEVIATÃ OCEÂNICO — GUARDIÃO DE AETHEL';
          $('bossf').style.width=Math.max(0,u.hp/u.maxHp*100)+'%';
          u.waveCd-=dt;
          if(u.waveCd<=0&&d<44){
            u.waveCd=p2?3.2:4.8;
            spawnShockwave(e.position.x,1.5,e.position.z,14,0x33ffd6,.45);
            snd(120,.4,'sawtooth',.16,55);
            if(d<14)hurt(16);
          }
        }
      }
      // Mini-Chefe Cap 3.4: IA SENTINELA ÔMEGA (Estação Orbital)
      if(ty=='omega'&&curPlanet==='station'&&!inShipCabin){
        if(u.r1){u.r1.rotation.x+=dt*2.8;u.r1.rotation.y+=dt*1.9}
        if(u.r2){u.r2.rotation.z-=dt*3.2}
        if(!u.aggro&&d<34){u.aggro=1;triggerBossIntro('omega',e,'IA SENTINELA ÔMEGA','DEFESA ORBITAL DA PONTE')}
        if(u.aggro){
          $('bossbar').style.display='block';
          $('bossbar').querySelector('b').textContent='IA SENTINELA ÔMEGA — NÚCLEO DE DEFESA';
          $('bossf').style.width=Math.max(0,u.hp/u.maxHp*100)+'%';
        }
      }
      // Chefe Final Ato 3: CHANCELER KORR (Armadura Orbital MK-X — 2 Fases + Teleporte!)
      if(ty=='korr'&&curPlanet==='station'&&!inShipCabin){
        if(!u.aggro&&d<36){u.aggro=1;triggerBossIntro('korr',e,'CHANCELER KORR','ARMADURA ORBITAL MK-X')}
        if(u.aggro){
          const p2=u.hp<u.maxHp*.5;
          if(p2&&!u.p2Done){
            u.p2Done=1;sndBoomHeavy(true);spawnStationUnit(-8,-46,'hdron',22);spawnStationUnit(8,-46,'hdron',22);
            showLog('<b style="color:#d844ff">CHANCELER KORR — FASE 2 (NÚCLEO DE AETHEL)!</b> Teleporte acelerado e escudo orbital reforçado!');
          }
          $('bossbar').style.display='block';
          $('bossbar').querySelector('b').textContent=p2?'CHANCELER KORR — PODER DE AETHEL (FASE 2)':'CHANCELER KORR — ARMADURA ORBITAL MK-X';
          $('bossf').style.width=Math.max(0,u.hp/u.maxHp*100)+'%';
          u.shCd-=dt;
          if(u.shCd<=0){u.shCd=p2?9:12;u.shld=3.2;snd(620,.3,'sine',.14,1220)}
          if(u.shMesh){u.shMesh.visible=u.shld>0;if(u.shMesh.visible)u.shMesh.rotation.y+=dt*3}
          u.tpCd-=dt;
          if(u.tpCd<=0&&d<44){
            u.tpCd=p2?3.5:5.2;
            const ang=Math.random()*6.283;
            e.position.set(STATION_HUB.x+Math.cos(ang)*11,0,STATION_HUB.z-48+Math.sin(ang)*9);
            burst(e.position.x,2,e.position.z,0xd844ff,20,8);snd(380,.2,'sine',.14,1100);
          }
        }
      }
      // Mini-Chefe Cap 2.5: COMANDANTE KORRATH (Centro de Dados de Marte)
      if(ty=='korrath'&&curPlanet==='mars'&&!inShipCabin){
        if(!u.aggro&&d<32){u.aggro=1;triggerBossIntro('korrath',e,'CMDT. KORRATH','GUARDIÃO DO COFRE LÁZARO')}
        if(u.aggro){
          $('bossbar').style.display='block';
          $('bossbar').querySelector('b').textContent='CMDT. KORRATH — BLINDADO DE ELITE HELIOS';
          $('bossf').style.width=Math.max(0,u.hp/u.maxHp*100)+'%';
        }
      }
      // Chefe Final do Ato 2: DIRETOR VANCE (Mecha Colosso da Empresa Helios — 2 Fases!)
      if(ty=='vance'&&curPlanet==='mars'&&!inShipCabin){
        if(!u.aggro&&d<38){u.aggro=1;triggerBossIntro('vance',e,'DIRETOR VANCE','MECHA COLOSSO DA EMPRESA HELIOS')}
        if(u.aggro){
          const p2=u.hp<u.maxHp*.5;
          if(p2&&!u.p2Done){
            u.p2Done=1;sndBoomHeavy(true);spawnMarsUnit(-14,-62,'hdron',18);spawnMarsUnit(4,-62,'hdron',18);
            showLog('<b style="color:#ff4a40">DIRETOR VANCE — FASE 2 (SOBRECARGA)!</b> Mísseis acelerados e drones de reforço lançados!');
          }
          $('bossbar').style.display='block';
          $('bossbar').querySelector('b').textContent=p2?'DIRETOR VANCE — SOBRECARGA (FASE 2)':'DIRETOR VANCE — MECHA COLOSSO HELIOS';
          $('bossf').style.width=Math.max(0,u.hp/u.maxHp*100)+'%';
          u.shCd-=dt;
          if(u.shCd<=0){u.shT=3.4;u.shCd=p2?9.5:12;u.shld=3.4;snd(520,.3,'sine',.14,980);showLog('<b>Diretor Vance ativou o Escudo de Energia!</b>')}
          if(u.shMesh){u.shMesh.visible=u.shld>0;if(u.shMesh.visible)u.shMesh.rotation.y+=dt*2.6}
          u.misCd-=dt;
          if(u.misCd<=0&&d<52){
            u.misCd=p2?3.8:5.8;snd(160,.45,'sawtooth',.18,80);
            const mc=p2?4:3;
            for(let k=0;k<mc;k++){
              const tx=pos.x+(k-(mc-1)/2)*4.2+(Math.random()-.5)*2.5,tz=pos.z+(Math.random()-.5)*4.5;
              spawnTelegraph(tx,tz,5.5,1.4,0xff3b30);
              const mm=new THREE.Mesh(new THREE.ConeGeometry(.35,1.2,8),new THREE.MeshBasicMaterial({color:0xffaa22}));
              mm.position.set(e.position.x,4.2,e.position.z);S.add(mm);
              marsMissiles.push({mesh:mm,x0:e.position.x,y0:4.2,z0:e.position.z,tx,tz,t:0,dur:1.4});
            }
          }
        }
      }
      // Sombra Furtiva: quase invisível no escuro, revela-se na lanterna ou perto de luzes
      if(ty=='st'){
        const dotL=(-(dx/d)*fx-(dz/d)*fz);
        const lit=(d<torch.distance*.75&&dotL>.7)||d<5.5||built.some(b=>b.t=='lamp'&&b.L.visible&&Math.hypot(e.position.x-b.x,e.position.z-b.z)<14);
        u.b.material.opacity+=((lit?.92:.11)-u.b.material.opacity)*Math.min(1,8*dt);
      }
      // Sombra Invocadora: mantém distância, cria raio de cura/escudo nas aliadas e invoca reforços
      if(ty=='su'){
        if(d>21||d<14){const s2=spd*.85*dt*(d>21?1:-1);e.position.x+=dx/d*s2;e.position.z+=dz/d*s2}
        let linked=0;
        for(const e2 of enemies)if(e2!==e&&!e2.userData.dead&&!e2.userData.illus&&linked<1&&Math.hypot(e2.position.x-e.position.x,e2.position.z-e.position.z)<9.5){
          linked++;e2.userData.shld=Math.max(e2.userData.shld||0,.35);e2.userData.hp=Math.min(e2.userData.maxHp,e2.userData.hp+.85*dt);
          if(Math.random()<.12)spawnTracer(e.position.x,e.position.y+1.6,e.position.z,e2.position.x,e2.position.y+1,e2.position.z,0xd844ff,true);
        }
        u.sumT=(u.sumT||6.5)-dt;
        if(u.sumT<=0&&d<30){
          u.sumT=8.5;burst(e.position.x,1.5,e.position.z,0xe388ff,12,5);
          if(enemies.length<14)spawnE(18,e.position.x+1.5,e.position.z+1.5,false,'r');
        }
      }else if(ty=='br'){
        // Sombra Bruta: avança pesado e golpeia o chão em área
        if(d>2.4){const sp=spd*dt;e.position.x+=dx/d*sp;e.position.z+=dz/d*sp}
        u.sc=(u.sc||2.6)-dt;
        if(d<4.6&&u.sc<=.7&&!u.chg){u.chg=1;spawnTelegraph(e.position.x,e.position.z,4.8,.7,0xff2e4c);snd(110,.35,'sawtooth',.12,45)}
        if(u.chg&&u.sc<=0){
          u.chg=0;u.sc=3.2;burst(e.position.x,e.position.y+.6,e.position.z,0xff2e4c,18,8);addScorch(e.position.x,e.position.z,2.5);
          if(d<4.8)hurt(11);
        }
      }else if(ty=='sp'){
        // Sombra Ácida: cospe glóbulos que deixam poças tóxicas no chão
        if(d>17||d<11){const s2=spd*dt*(d>17?1:-1);e.position.x+=dx/d*s2;e.position.z+=dz/d*s2}
        u.sc=(u.sc||2.4)-dt;
        if(u.sc<=0&&d<28){
          u.sc=3.1;const txA=pos.x+(Math.random()-.5)*4,tzA=pos.z+(Math.random()-.5)*4,adx=txA-e.position.x,adz=tzA-e.position.z,al=Math.hypot(adx,adz)||1;
          eb.push({m:makeShot('enemy',adx,adz),x:e.position.x,z:e.position.z,vx:adx/al*13,vz:adz/al*13,l:2.4,acid:1});
        }
      }else if(ty=='col'||ty=='sen'||ty=='esp'||ty=='tit'){
        if(u.aggro&&d>(ty=='col'?2.4:9)){const sp=spd*dt;e.position.x+=dx/d*sp;e.position.z+=dz/d*sp}
      }else if(ty=='s'){
        if(d>16||d<10){const s2=spd*dt*(d>16?1:-1);e.position.x+=dx/d*s2;e.position.z+=dz/d*s2}
        u.sc=(u.sc||2)-dt;if(u.sc<=0&&d<28){u.sc=2.2;const vx2=dx/d*14,vz2=dz/d*14;eb.push({m:makeShot('enemy',vx2,vz2),x:e.position.x,z:e.position.z,vx:vx2,vz:vz2,l:3})}
      }else if(u.raidBase&&built.length&&d>7){
        // Ataque coordenado às estruturas da base!
        let bt=built[0],bbd=1e9;for(const b2 of built){const dd=Math.hypot(b2.x-e.position.x,b2.z-e.position.z);if(dd<bbd){bbd=dd;bt=b2}}
        const bdx=bt.x-e.position.x,bdz=bt.z-e.position.z,bdl=Math.hypot(bdx,bdz)||1;
        if(bdl>2.1){e.position.x+=bdx/bdl*spd*dt;e.position.z+=bdz/bdl*spd*dt}
      }else if(d>1.2){
        // Flanqueamento tático: aproxima em curva lateral quando perto
        const flank=(d<14&&d>3&&(ty=='r'||ty=='st'||ty=='n'))?.42*u.flankDir:0;
        const angM=Math.atan2(dx,dz)+flank,sp=spd*dt;
        e.position.x+=Math.sin(angM)*sp;e.position.z+=Math.cos(angM)*sp;
      }
      // Atropelamento com Rover Blindado!
      if(rid&&rvUp.bump&&d<2.6&&u.ramCd<=0&&Math.hypot(vx,vz)>7.5){
        u.ramCd=.6;const rdv=Math.round(Math.hypot(vx,vz)*.65);
        u.hp-=rdv;u.fl=1;e.position.x-=dx/d*4.5;e.position.z-=dz/d*4.5;
        burst(e.position.x,1,e.position.z,0xffaa33,12,7);snd(110,.15,'sawtooth',.14,55);
        dmgPop(e.position.x,e.position.y,e.position.z,rdv,'#ffaa33');
        if(u.hp<=0)killE(e);
      }
      resolveCol(e.position,.7);
      u.scd=(u.scd||0)-dt;
      if(!u.illus)for(const w of built){
        const wx=e.position.x-w.x,wz=e.position.z-w.z,wd=Math.hypot(wx,wz);
        if((w.t=='wall'||w.t=='fence'||w.t=='gate')&&wd>0&&wd<1.8){e.position.x=w.x+wx/wd*1.8;e.position.z=w.z+wz/wd*1.8}
        if(wd<2.3&&u.scd<=0){u.scd=1.1;const sdmg=ty=='k'?14:ty=='b'?10:4;w.hp-=sdmg;baseAlert=3;burst(w.x,H(w.x,w.z)+1,w.z,0xff6b4a,5,3);dmgPop(w.x,H(w.x,w.z)+.5,w.z,-sdmg,'#ff6b4a')}
      }
      const isFly=(ty=='fl'||ty=='wg');e.position.y=(curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet==='mars'||curPlanet==='station'||curPlanet==='aethel'||curPlanet==='fenda'||curPlanet==='earth'?0:H(e.position.x,e.position.z))+(isFly?3.2+Math.sin(tm*4.5+u.ph)*.55:0);e.rotation.y=Math.atan2(dx,dz);if(ty=='wg'&&u.sh1&&u.sh2){const flp=Math.sin(tm*12+u.ph)*.48;u.sh1.rotation.z=flp;u.sh2.rotation.z=-flp}if(isFly&&d<24&&d>5&&u.cd<=0){u.cd=2.4;const m=makeShot('enemy',-dx,-dz);m.position.set(e.position.x,e.position.y,e.position.z);eb.push({m,x:e.position.x,y:e.position.y,z:e.position.z,vx:-dx/d*22,vz:-dz/d*22,l:2.4,d:8})}if(u.bossAnim){
        const ba=u.bossAnim,ph=tm*2.2+u.ph;
        if(ty=='tit'){
          ba.upper.position.y=2.25+Math.sin(ph)*.08;ba.core.rotation.y+=dt*2;ba.coreIn.rotation.x-=dt*2.6;ba.aura.rotation.y+=dt*(u.chg?2.8:.9);
          const sw=u.chg?-1.9:Math.sin(ph)*.16;ba.armL.rotation.x=sw;ba.armR.rotation.x=u.chg?-1.9:-sw;
        }else if(ty=='col'){
          ba.upper.position.y=2.2+Math.sin(ph)*.07;ba.core.rotation.y+=dt*1.8;ba.shards.rotation.y+=dt*1.1;
          ba.armR.rotation.x=u.chg?-1.8:(-.2+Math.sin(ph)*.12);ba.armL.rotation.x=Math.sin(ph+1)*.14;
        }else if(ty=='sen'){
          ba.bodyG.position.y=1.35+Math.sin(ph*1.3)*.22;ba.radar.rotation.y+=dt*2.8;ba.eye.position.x=Math.sin(ph*1.2)*.32;ba.thrJet.scale.y=.9+Math.sin(tm*18)*.2;
          ba.armR.position.z=u.chg?.15-Math.abs(Math.sin(tm*24))*.35:.15;
        }else if(ty=='esp'){
          ba.bodyG.position.y=2.65+Math.sin(ph)*.26;ba.r3.rotation.z-=dt*1.5;ba.accR.rotation.z+=dt*3.2;ba.rocks.rotation.y+=dt*(u.chg?2.2:.9);
          ba.handL.position.z=ba.handR.position.z=u.chg?1.75:.65;
        }else if(ty=='b'){
          ba.root.position.y=.55+Math.sin(ph)*.22;ba.heart.rotation.y+=dt*2.4;ba.aura.rotation.y+=dt*(u.h3?2.4:1.0);
          ba.wings.scale.setScalar(1+Math.sin(tm*3.2)*.06+(u.chg?.22:0));
          ba.armR.rotation.x=u.chg?-1.5:Math.sin(ph)*.16;ba.armL.rotation.x=u.chg?-.7:-Math.sin(ph)*.14;
        }
      }else{
        u.b.position.y=.95+Math.sin(tm*6+u.ph)*.12;
      }
      if(u.rng)u.rng.rotation.z+=dt*3.5;
      u.fl=Math.max(0,u.fl-dt*5);u.hitPop=Math.max(0,(u.hitPop||0)-dt*9);if(u.b){if(!u.bBase)u.bBase=u.b.scale.clone();u.b.scale.set(u.bBase.x*(1+u.hitPop*.22),u.bBase.y*(1-u.hitPop*.14),u.bBase.z*(1+u.hitPop*.22))}if(!u.chg)u.b.material.emissiveIntensity=(u.illus?.9:.42)+u.fl*1.8;u.cd-=dt;
      if(d<1.5&&u.cd<=0){
        u.cd=.9;
        if(u.illus){killE(e);res=Math.min(100,res+4)}
        else if(ty=='k'){boom(e.position.x,e.position.z,4,15,1);killE(e)}
        else hurt(ty=='b'?12:ty=='col'||ty=='sen'||ty=='esp'||ty=='tit'?11:ty=='r'?3:5);
      }
    }

    // Projéteis (acertam inimigos e Ninhos da Cratera!)
    if(timeFreezeT<=0)for(const b of eb){b.x+=b.vx*dt;b.z+=b.vz*dt;b.l-=dt;b.m.position.set(b.x,H(b.x,b.z)+1.1,b.z);if(redAlert&&Math.abs(Math.hypot(b.x-B.x,b.z-B.z)-bR())<1.2){b.l=0;burst(b.x,H(b.x,b.z)+1.2,b.z,0xff4a40,8,4);snd(820,.06,'sine',.04,420)}else if(shOn&&mirrorShield&&Math.hypot(b.x-pos.x,b.z-pos.z)<2.1){
        b.l=0;const mR=makeShot('rail',-b.vx,-b.vz);mR.position.set(b.x,pos.y+1.2,b.z);
        bul.push({m:mR,vx:-b.vx*2.2,vz:-b.vz*2.2,l:1.1,d:9*dmg,col:0x9ff8ff,trail:1});
        snd(1180,.08,'sine',.09,1650);burst(b.x,pos.y+1.2,b.z,0x9ff8ff,10,6);dmgPop(pos.x,pos.y+2,pos.z,'REFLETIDO!','#9ff8ff');
      }else if(Math.hypot(b.x-pos.x,b.z-pos.z)<1.1){b.l=0;hurt(b.frost?8:b.acid?5:6);if(b.frost)chillT=2.6;if(b.acid)spawnAcidPool(b.x,b.z,2.8)}if(b.l<=0){if(b.acid)spawnAcidPool(b.x,b.z,2.8);S.remove(b.m)}}
    eb=eb.filter(b=>b.l>0);
    for(const b of bul){
      if(b.homing){
        let ht=null,hd=18;
        for(const e of enemies)if(!e.userData.dead&&e!==b.skip){const dd=Math.hypot(e.position.x-b.m.position.x,e.position.z-b.m.position.z);if(dd<hd){hd=dd;ht=e}}
        if(ht){const sp=Math.hypot(b.vx,b.vz)||45,tx=ht.position.x-b.m.position.x,tz=ht.position.z-b.m.position.z,tl=Math.hypot(tx,tz)||1;b.vx+=(tx/tl*sp-b.vx)*Math.min(1,9*dt);b.vz+=(tz/tl*sp-b.vz)*Math.min(1,9*dt);b.m.rotation.y=Math.atan2(b.vx,b.vz)}
      }
      const bpx=b.m.position.x,bpy=b.m.position.y,bpz=b.m.position.z;
      b.m.position.x+=b.vx*dt;b.m.position.z+=b.vz*dt;b.l-=dt;
      if(SV.q!='ultra'){
        if(b.trail&&Math.random()<.55)spawnTracer(bpx,bpy,bpz,b.m.position.x,bpy,b.m.position.z,b.col||0x4fd1ff,false);
        else if(b.pellet&&Math.random()<.55)burst(b.m.position.x,bpy,b.m.position.z,Math.random()<.5?0xffdd55:0xff7722,1,2.2);
        else if(Math.random()<.3)burst(b.m.position.x,bpy,b.m.position.z,b.col||0x4fd1ff,1,1.1);
      }
      if(!b.reflected&&inObsidian(b.m.position.x,b.m.position.z)){
        for(const gc of GLASS_CRYSTALS)if(Math.hypot(gc.x-b.m.position.x,gc.z-b.m.position.z)<gc.r){
          b.reflected=1;b.d*=1.5;b.l+=.5;
          let nt=null,nd=32;for(const e of enemies)if(!e.userData.dead){const dd=Math.hypot(e.position.x-gc.x,e.position.z-gc.z);if(dd<nd){nd=dd;nt=e}}
          if(nt){const sp=Math.hypot(b.vx,b.vz)||45,dx=nt.position.x-gc.x,dz=nt.position.z-gc.z,dl=Math.hypot(dx,dz)||1;b.vx=dx/dl*sp;b.vz=dz/dl*sp}
          else{b.vx=-b.vx;b.vz=-b.vz}
          b.m.rotation.y=Math.atan2(b.vx,b.vz);
          spawnTracer(gc.x,gc.y,gc.z,gc.x+b.vx*.2,gc.y,gc.z+b.vz*.2,0x9ff8ff,false);
          burst(gc.x,gc.y,gc.z,0x9ff8ff,8,5);snd(1280,.06,'sine',.07,1720);break;
        }
      }
      let hitAny=false;
      for(const e of enemies){
        if(e.userData.ty==='glass'&&!e.userData.dead&&Math.hypot(e.position.x-b.m.position.x,e.position.z-b.m.position.z)<1.55){
          b.vx=-b.vx*.85;b.vz=-b.vz*.85;b.l=Math.min(b.l,.15);b.skip=e;
          burst(b.m.position.x,b.m.position.y,b.m.position.z,0xa8eeff,8,6);snd(1320,.06,'triangle',.06,1800);
          dmgPop(e.position.x,e.position.y+1.8,e.position.z,'REFLETIDO! USE MARTELO/SABRE','#9ff8ff');continue;
        }
        if(e===b.skip||e.userData.dead)continue;
        const hr=(e.userData.ty=='col'||e.userData.ty=='sen'||e.userData.ty=='esp'||e.userData.ty=='tit'||e.userData.ty=='b')?2.1:1.15;
        if(Math.hypot(e.position.x-b.m.position.x,e.position.z-b.m.position.z)<hr){
          hitAny=true;const u=e.userData,spB=Math.hypot(b.vx,b.vz)||1;
          const dirDot=(Math.sin(e.rotation.y)*(-b.vx/spB)+Math.cos(e.rotation.y)*(-b.vz/spB));
          const frontBlk=(u.ty=='br'&&dirDot>.35);
          const isCrit=!frontBlk&&!u.illus&&((u.ty=='br'&&dirDot<-.2)||Math.random()<.16);
          const dv=(b.d||dmg)*(u.shld>0?.65:1)*(frontBlk?.45:isCrit?1.65:1);u.hp-=dv;u.fl=1;u.hitPop=1;mpDamageNetEnemy(e,dv);
          if(b.ic||(relics.ice&&Math.random()<.22))u.fz=2.5;if(relics.solar)u.burn=4;if(b.vamp)hp=Math.min(100,hp+3);if(b.expl){b.expl=0;boom(b.m.position.x,b.m.position.z,3.8,dv*.65,0)}
          const fxCol=frontBlk?0xff2e4c:isCrit?0xffd34a:(b.col||0x4fd1ff);
          burst(b.m.position.x,b.m.position.y,b.m.position.z,fxCol,isCrit?11:7,isCrit?6.5:4.5);
          spawnHitRing(b.m.position.x,b.m.position.y,b.m.position.z,fxCol,isCrit?2.6:b.mech?2.8:1.7,.22);
          if(b.mech){addScorch(b.m.position.x,b.m.position.z,2.1);spawnShockwave(b.m.position.x,b.m.position.y,b.m.position.z,2.4,0xffaa33,.18)}
          else if(b.pellet&&Math.random()<.35)addScorch(b.m.position.x,b.m.position.z,1.1);
          if(!u.illus){
            flashHitmarker(u.hp<=0?'kill':isCrit?'crit':'hit');
            dmgPop(e.position.x,e.position.y+(isCrit?.35:0),e.position.z,frontBlk?'ESCUDO '+dv.toFixed(1):(isCrit?'CRIT! '+dv.toFixed(1):dv),frontBlk?'#ff6b4a':isCrit?'#ffe066':u.shld>0?'#e3b3ff':b.ic?'#7fe8ff':'#ffd34a');
            snd(frontBlk?220:isCrit?1320:980,isCrit?.055:.028,'triangle',isCrit?.06:.035,frontBlk?140:isCrit?840:640);
          }
          const k=Math.hypot(b.vx,b.vz)||1;e.position.x+=b.vx/k*.7;e.position.z+=b.vz/k*.7;
          if(u.hp<=0)killE(e);
          // Tiros Ricochete!
          if(b.ric>0){
            let nxt=null,nbd=15;
            for(const e2 of enemies)if(e2!==e&&!e2.userData.dead){const d2=Math.hypot(e2.position.x-e.position.x,e2.position.z-e.position.z);if(d2<nbd){nbd=d2;nxt=e2}}
            if(nxt){
              b.ric--;b.skip=e;b.l=Math.max(b.l,.35);
              const rx=nxt.position.x-b.m.position.x,rz=nxt.position.z-b.m.position.z,rl=Math.hypot(rx,rz)||1;
              b.vx=rx/rl*k;b.vz=rz/rl*k;b.m.rotation.y=Math.atan2(rx,rz);
            }else b.l=0;
          }else b.l=0;
          break;
        }
      }
      if(!hitAny&&leviatan&&!leviDead&&leviatan.state==='leap'){
        for(const seg of leviatan.segs){
          const sp=seg.m.position;
          if(sp.y>H(sp.x,sp.z)-1.2&&Math.hypot(sp.x-b.m.position.x,sp.z-b.m.position.z)<2.3){
            hitAny=true;b.l=0;if(b.vamp)hp=Math.min(100,hp+3);
            dmgLeviatan(b.d||dmg,sp.x,sp.y,sp.z,seg.isCore);break;
          }
        }
      }
      if(!hitAny&&mp.on&&mp.mode==='pvp'){
        for(const op of mpOutposts)if(!op.dead&&op.slot!==mp.mySlot&&Math.hypot(op.cx-b.m.position.x,op.cz-b.m.position.z)<1.7){
          hitAny=true;b.l=0;mpDamageOutpostCore(op,b.d||dmg);break;
        }
        for(const p of Object.values(mp.peers))if(!hitAny&&!p.elim&&Math.hypot(p.x-b.m.position.x,p.z-b.m.position.z)<(p.rid?2.1:1.4)){
          hitAny=true;b.l=0;
          const pvpd=Math.max(3,Math.round((b.d||dmg)*2.6));
          mp.dmgDealt+=pvpd;
          if(p.rid)mpSend({t:'vehHit',to:p.id,d:pvpd,who:mpGetName()});
          else mpSend({t:'pvpHit',to:p.id,d:pvpd,who:mpGetName(),fromId:mp.myId,frost:b.ic?1:0});
          burst(p.x,(p.y||0)+1.1,p.z,0xff4a40,8,5);
          dmgPop(p.x,(p.y||0)+1.3,p.z,(p.rid?'ROVER -':'-')+pvpd,'#ff6b4a');snd(980,.03,'triangle',.04,640);
          break;
        }
      }
      if(!hitAny)for(const n of nests){
        if(!n.dead&&Math.hypot(n.x-b.m.position.x,n.z-b.m.position.z)<1.7){b.l=0;hitNest(n,b.d||dmg);break}
      }
      if(b.l<=0)S.remove(b.m);
    }
    bul=bul.filter(b=>b.l>0);
    enemies=enemies.filter(e=>{const u=e.userData;if(u.dead&&!u.cnt){u.cnt=1;if(!u.illus){gainK();spawnDebris(e.position.x,e.position.y+1,e.position.z,u.ty=='k'?0xff5500:u.elite?0xffd34a:0x9933ff,6)}burst(e.position.x,1,e.position.z,0xaa44ff,16,7);spawnHitRing(e.position.x,e.position.y+1,e.position.z,0xd066ff,3.2,.3);dying.push({e,t:.35})}return!u.dead});

    if(!hordeMode&&shipDoneCount()>=3&&stage==0&&Math.hypot(pos.x,pos.z)<6.5)stage1();
    if(admGod){hp=100;o2=maxO2;temp=100;en=100;}else if(o2<=0){o2=0;end('Seu oxigênio acabou. O pulso sob a crosta continua, paciente.',false)}

    // HUD e Minimapa otimizados (atualização controlada para 60 FPS sem travar!)
    mmT-=dt;if(mmT<=0){mmT=.12;drawMM()}
    hudT-=dt;
    if(hudT<=0){
      hudT=.14;
      const o2Pct=Math.max(0,Math.min(100,o2/maxO2*100)),hpPct=Math.max(0,Math.min(100,hp));
      $('o2f').style.width=o2Pct+'%';$('o2f').style.background=o2Pct<25?'linear-gradient(90deg,#ff4a40,#ff8a40)':'linear-gradient(90deg,#25a8f0,#6ce4ff)';
      $('hpf').style.width=hpPct+'%';
      if($('hpv'))$('hpv').textContent=Math.ceil(hpPct);
      if($('o2v'))$('o2v').textContent=Math.ceil(o2);
      if($('ring-en')){$('ring-en').style.strokeDashoffset=(88*(1-Math.max(0,Math.min(1,en/100)))).toFixed(1);if($('hr-en'))$('hr-en').classList.toggle('low',en<20)}
      if($('ring-tp')){$('ring-tp').style.strokeDashoffset=(88*(1-Math.max(0,Math.min(1,temp/100)))).toFixed(1);if($('hr-tp'))$('hr-tp').classList.toggle('low',temp<25)}
      if($('ring-rs')){$('ring-rs').style.strokeDashoffset=(88*(1-Math.max(0,Math.min(1,res/100)))).toFixed(1);if($('hr-rs')){$('hr-rs').style.display=res>=5?'flex':'none';$('hr-rs').classList.toggle('low',res>=65)}}
      const ub=$('ultb');
      if(ub){
        const showU=playing&&!paused&&!scoutOn&&!takeoff&&(ult>=1||touch);
        ub.style.display=showU?'flex':'none';
        ub.classList.toggle('ready',ult>=100);
        if($('ult-ring'))$('ult-ring').style.strokeDashoffset=(176*(1-Math.max(0,Math.min(1,ult/100)))).toFixed(1);
        if($('ult-pct'))$('ult-pct').textContent=Math.floor(ult)+'%';
      }
      const it=getInteract(),ndmg=nearestDmg();
      $('craftb').style.display=it?'inline-flex':'none';
      if(it)$('craftb').textContent=it.txt;
      $('repb').style.display=ndmg?'inline-flex':'none';
      if(ndmg)$('repb').textContent=`[T] REPARAR (${Math.round(ndmg.hp/ndmg.maxHp*100)}%)`;
      const nupg=nearestUpgradable();
      $('upgb').style.display=nupg?'inline-flex':'none';
      if(nupg)$('upgb').textContent=`[L] EVOLUIR Mk${(nupg.lv||1)+1}`;
      const hasPortal=built.some(b=>b.t=='portal');
      $('tpb').style.display=(touch&&hasPortal)?'flex':'none';
      $('tpb').style.borderColor=o2<35?'#ff6b4a':'#4fd1ff';
      $('psyb').style.opacity=res>=35&&psyCd<=0?'1':'.4';
      const curBio=getBiome(pos.x,pos.z);
      const relCnt=(relics.ice?1:0)+(relics.bal?1:0)+(relics.grav?1:0)+(relics.solar?1:0);
      const atBase=nearB();
      const inCombat=enemies.some(e=>!e.userData.dead&&Math.hypot(e.position.x-pos.x,e.position.z-pos.z)<28)||!!(leviatan&&leviatan.aggro&&Math.hypot(pos.x-leviatan.hx,pos.z-leviatan.hz)<40);
      const rSig=[scrap,crys,steel,bio,meteorOre,darkMatter].join(),sSig=shipDoneCount()+'/'+crewSavedCount();
      if(rSig!==hudSig){hudSig=rSig;resShowT=gT+5}
      if(curBio!==hudBio){hudBio=curBio;bioShowT=gT+5}
      if(sSig!==hudSys){hudSys=sSig;sysShowT=gT+6}
      const showRes=atBase||gT<resShowT;
      if(touch)hudButtons(inCombat);
      tutTick();
      const nh=
        (mp.on?`<span class="pill ${mp.mode==='pvp'?'warn':'ok'}">${IC.crew}${mp.mode==='pvp'?'PVP Vivos '+mpAliveList().length+'/'+mp.startCount+' · '+mp.pvpKills+' K':'CO-OP '+(Object.keys(mp.peers).length+1)+'/4 · '+mp.code}</span>`:'')+(hordeMode?`<span class="pill ok">${IC.wave}Onda ${hordeWave}</span>`:'')+
        (gT<bioShowT?`<span class="pill">${IC.map}${curBio}</span>`:'')+(inCombat?`<span class="pill ${threatLv()>=4?'warn':''}">${IC.warn}AMÇ Nv${threatLv()}</span>`:'')+
        (showRes?`<span class="pill">${IC.scrap}${scrap}</span><span class="pill">${IC.cry}${crys}</span>`+(steel?`<span class="pill">${IC.steel}${steel}</span>`:''):'')+
        (inCombat||(ammo<15&&wpn<3)?`<span class="pill">${wpn==5?IC.saber:IC.wpn}${WP[wpn]} · ${wpn==5?'∞':wpn>=3?'EN':ammo}</span>`:'')+
        (inCombat?`<span class="pill">${IC.gren}${gren}${ice?' / '+IC.ice+ice:''}${mineCnt?' / '+IC.mine+mineCnt:''}</span>`:'')+
        (isNight?`<span class="pill psy">${IC.moon}Noite</span>`:'')+
        (pw[1]>pw[0]||(atBase&&built.length)?`<span class="pill ${pw[1]>pw[0]?'warn':''}">${IC.pwr}${pw[1]}/${pw[0]}</span>`:'')+
        (batMax&&(atBase||batChg/batMax<.2)?`<span class="pill">${IC.bat}${Math.round(batChg/batMax*100)}%</span>`:'')+
        (jf<99?`<span class="pill">${IC.jet}${jf|0}%</span>`:'')+
        (gps?`<span class="pill ok">${IC.gps}GPS</span>`:'')+
        (showRes?(bio?`<span class="pill ok">${IC.leaf}${bio}</span>`:'')+(meteorOre?`<span class="pill warn">${IC.met}${meteorOre}</span>`:'')+(darkMatter?`<span class="pill psy">${IC.dark}${darkMatter}</span>`:''):'')+(infAmmoT>0?`<span class="pill ok">${IC.wpn}∞ ${Math.ceil(infAmmoT)}s</span>`:'')+(relCnt&&atBase?`<span class="pill psy">${IC.star}Relíquia ${relCnt}/4</span>`:'')+
        (rover&&(rid||fuel<25)?`<span class="pill ${fuel<25?'warn':''}">${IC.rov}${Math.round(fuel)}/${maxFuel}</span>`:'')+
        (buffT>0?`<span class="pill ok">${IC.flask}Soro ${Math.ceil(buffT)}s</span>`:'')+
        (buffA>0?`<span class="pill ok">${IC.pwr}Adren ${Math.ceil(buffA)}s</span>`:'')+
        (buffR>0?`<span class="pill ok">${IC.leaf}Nano ${Math.ceil(buffR)}s</span>`:'')+
        (foodBuffT>0?`<span class="pill ok">${IC.flask}Nutri ${Math.ceil(foodBuffT)}s</span>`:'')+
        (train2xT>0?`<span class="pill ok">${IC.mech}Treino 2x ${Math.ceil(train2xT)}s</span>`:'')+
        (inNoJetZone?`<span class="pill warn">${IC.jet}Sem Jetpack${cliffClimbing?' · Escalando!':''}</span>`:'')+
        (inHeavyGrav?`<span class="pill ${getPhysLv()<3?'warn':'psy'}">${IC.mech}Grav. Pesada (Fís. Nv${getPhysLv()})</span>`:'')+
        (atBase&&(physStr+physStam+physAgi>0)?`<span class="pill ok">${IC.mech}Físico Nv${getPhysLv()}</span>`:'')+
        (hordeMode||pulseLimit-pulseT<6?`<span class="pill ${pulseLimit-pulseT<5?'warn':''}">${IC.pulse}${hordeMode?'Onda':'Pulso'} ${Math.ceil(pulseLimit-pulseT)}s</span>`:'')+
        (res>=35?`<span class="pill psy">${IC.pulse}${psyCd>0?'Psico '+Math.ceil(psyCd)+'s':'[Z] Psico'}</span>`:'')+
        (redAlert?`<span class="pill warn">${IC.warn}ALERTA VERMELHO${redAlertT>0?' '+Math.ceil(redAlertT)+'s':''}</span>`:'')+(baseAlert>0?`<span class="pill warn">${IC.warn}BASE SOB ATAQUE</span>`:'')+
        (inRad&&!radS?`<span class="pill warn">${IC.warn}RADIAÇÃO</span>`:'')+(inVolcanic(pos.x,pos.z)&&!rid&&!inMech&&buffT<=0&&!relics.solar?`<span class="pill warn">${IC.flame}CALOR EXTREMO</span>`:'')+
        (!hordeMode&&shipDoneCount()>=3&&stage==0?`<span class="pill ok">${IC.chk}Volte à nave</span>`:'');
      if(nh!==lastObj){lastObj=nh;$('obj').innerHTML=nh}
      const tbHtml=(scoutOn?'':
        (tonT>0?`<button class="tbtn t-ice ${buffT>0?'act':''}" onclick="useTonic('T')">${IC.flask}[7] Soro x${tonT}</button>`:'')+
        (tonA>0?`<button class="tbtn t-adr ${buffA>0?'act':''}" onclick="useTonic('A')">${IC.pwr}[8] Adren x${tonA}</button>`:'')+
        (tonR>0?`<button class="tbtn t-nan ${buffR>0?'act':''}" onclick="useTonic('R')">${IC.leaf}[9] Nano x${tonR}</button>`:''));
      if(tbHtml!==lastTon){lastTon=tbHtml;$('tonbar').innerHTML=tbHtml}
      $('invbtn').style.display=(playing&&!paused&&!takeoff)?'flex':'none';
    }
  }

  phys(dt);
  pos.y=(curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave||inShipCabin||curPlanet==='mars'||curPlanet==='station'||curPlanet==='aethel'||curPlanet==='fenda'||curPlanet==='earth'?0:H(pos.x,pos.z))+jh;
  // Rotação suave do personagem/rover e inclinação dinâmica (lean + banking)
  const tgtYaw=Math.atan2(fx,fz);
  let diffY=tgtYaw-curYaw;while(diffY>Math.PI)diffY-=6.283185;while(diffY<-Math.PI)diffY+=6.283185;
  curYaw+=diffY*Math.min(1,(rid?8:15)*dt);
  const hSpd=Math.hypot(vx,vz);
  A.position.set(pos.x,pos.y-landDip,pos.z);
  A.rotation.y=curYaw;
  A.rotation.x+=(Math.min(.26,(dashInv>0?.32:hSpd*.016))-A.rotation.x)*Math.min(1,10*dt);
  const _ath=Math.min(1,(physStr+physAgi)/18),_fat=Math.min(1,bodyFat/100);A.scale.set((1+_ath*.22+_fat*.28)*(1+landDip*.35),(1+_ath*.06-_fat*.03)*(1-landDip*.5),(1+_ath*.16+_fat*.32)*(1+landDip*.35));if(getPhysLv()>=7&&!rid&&!inMech&&(hSpd>5.5||jh>.4)&&Math.random()<.35)burst(pos.x,pos.y+.3,pos.z,0x4fd1ff,1,1.6);
  shM.visible=shOn||dashInv>0;shM.position.set(pos.x,pos.y+1.1,pos.z);
  pad(dt);mus(dt);structs(dt);world(dt);if(deathMsg&&playing&&!cardOpen)respawn();updOrbDrones(dt);updPetDrone(dt);updMultiplayer(dt);if(inShipCabin&&window.cabinMapAnim){window.cabinMapAnim.orb.rotation.y+=dt*.9;window.cabinMapAnim.rg.rotation.z+=dt*1.2}if(Math.floor(tm*2)%10===0&&Math.random()<.05)checkAchievements();if(gymMini){
    const gm=gymMini;
    gm.t+=dt;gm.pulse=Math.max(0,gm.pulse-dt*2.8);
    if(gm.mode==='hold'){
      gm.pos=Math.max(0,Math.min(1,gm.pos+(gm.holding?1.05:-.72)*dt));
      const inZ=gm.pos>=gm.zStart&&gm.pos<=(gm.zStart+gm.zWidth);
      if(inZ){gm.holdProg+=dt;gm.pulse=.7}else gm.holdProg=Math.max(0,gm.holdProg-dt*.45);
      const gc=$('gymcur');if(gc)gc.style.left=(gm.pos*100)+'%';
      const gp=$('gymprog');if(gp)gp.textContent=Math.min(100,Math.round(gm.holdProg/gm.holdNeed*100))+'%';
      if(gm.holdProg>=gm.holdNeed){endGymMini(true)}
    }else if(gm.mode==='timing'){
      gm.pos+=gm.dir*gm.spd*dt;
      if(gm.pos>=1){gm.pos=1;gm.dir=-1}else if(gm.pos<=0){gm.pos=0;gm.dir=1}
      const gc=$('gymcur');if(gc)gc.style.left=(gm.pos*100)+'%';
    }
    updP(dt);
    const gb=gm.b;
    if(gb&&gymMini){
      const br=gb.r||0;
      if(gm.kind==='stam'){
        const p=gymWorldPt(gb,-3.4,.58,-1.2);
        A.position.set(p.x,p.y+Math.abs(Math.sin(gm.t*12))*.1,p.z);
        A.rotation.set(.12,br+Math.PI,0);
        const swG=Math.sin(gm.t*(gm.holding?15:8))*.95;
        legL.rotation.x=swG;legR.rotation.x=-swG;armL.rotation.x=-swG*.95;armR.rotation.x=swG*.95;armL.rotation.z=armR.rotation.z=0;
      }else if(gm.kind==='str'){
        const p=gymWorldPt(gb,0,.84,-.42);
        A.position.set(p.x,p.y,p.z);A.rotation.order='YXZ';A.rotation.set(-Math.PI/2,br,0);
        const press=Math.max(0,Math.sin(gm.t*4.5)*.5+.5)*.52+gm.pulse*.52;
        armL.rotation.x=-1.55;armR.rotation.x=-1.55;armL.rotation.z=.22-press*.18;armR.rotation.z=-.22+press*.18;
        legL.rotation.x=.28;legR.rotation.x=.28;
        if(gb.spin)gb.spin.position.y=1.46+press*.54;
      }else if(gm.kind==='pushup'){
        const dip=Math.max(0,Math.sin(gm.t*5)*.5+.5)*.28+gm.pulse*.2;
        const p=gymWorldPt(gb,0,.44+dip,.65);
        A.position.set(p.x,p.y,p.z);A.rotation.order='YXZ';A.rotation.set(Math.PI/2-.22-dip*.3,br,0);
        armL.rotation.x=-1.45;armR.rotation.x=-1.45;armL.rotation.z=.25;armR.rotation.z=-.25;legL.rotation.x=legR.rotation.x=0;
      }else if(gm.kind==='jacks'){
        const j=Math.abs(Math.sin(gm.t*7.5));
        const p=gymWorldPt(gb,0,.28+j*.42,.65);
        A.position.set(p.x,p.y,p.z);A.rotation.order='XYZ';A.rotation.set(0,br,0);
        armL.rotation.x=armR.rotation.x=0;armL.rotation.z=-j*2.5;armR.rotation.z=j*2.5;
        legL.rotation.z=-j*.42;legR.rotation.z=j*.42;legL.rotation.x=legR.rotation.x=0;
      }else if(gm.kind==='plank'){
        const p=gymWorldPt(gb,0,.46,.65);
        A.position.set(p.x,p.y,p.z);A.rotation.order='YXZ';A.rotation.set(Math.PI/2-.12+Math.sin(gm.t*8)*.03,br,0);
        armL.rotation.x=-1.5;armR.rotation.x=-1.5;armL.rotation.z=.15;armR.rotation.z=-.15;legL.rotation.x=legR.rotation.x=0;
      }else if(gm.kind==='situp'){
        const cr=Math.max(0,Math.sin(gm.t*5.5)*.5+.5)*.85+gm.pulse*.35;
        const p=gymWorldPt(gb,0,.38,.65);
        A.position.set(p.x,p.y,p.z);A.rotation.order='YXZ';A.rotation.set(-Math.PI/2+cr,br,0);
        armL.rotation.x=-2.2;armR.rotation.x=-2.2;legL.rotation.x=-.7;legR.rotation.x=-.7;
      }else if(gm.kind==='agi'){
        const p=gymWorldPt(gb,3.3,.28,-.5);
        A.position.set(p.x,p.y,p.z);A.rotation.set(0,br+Math.PI,0);
        const pL=gm.side<0?gm.pulse:0,pR=gm.side>0?gm.pulse:0,bob=Math.sin(gm.t*9)*.18;
        armL.rotation.x=-1.1-pL*.95+bob;armR.rotation.x=-1.1-pR*.95-bob;armL.rotation.z=armR.rotation.z=0;
        legL.rotation.x=.22;legR.rotation.x=-.22;
        if(gb.bagG)gb.bagG.rotation.x=-gm.pulse*.55*Math.cos(gm.t*14);
      }else if(gm.kind==='squat'){
        const dip=Math.max(0,Math.sin(gm.t*4)*.5+.5)*.42;
        const p=gymWorldPt(gb,-3.3,.28-dip,1.85);
        A.position.set(p.x,p.y,p.z);A.rotation.set(.18+dip*.3,br,0);
        legL.rotation.x=-dip*1.6;legR.rotation.x=-dip*1.6;armL.rotation.x=-2.2;armR.rotation.x=-2.2;armL.rotation.z=.45;armR.rotation.z=-.45;
      }else if(gm.kind==='pullup'){
        const up=Math.max(0,Math.sin(gm.t*4.2)*.5+.5)*.45+gm.pulse*.35;
        const p=gymWorldPt(gb,0,.95+up,2.05);
        A.position.set(p.x,p.y,p.z);A.rotation.set(0,br,0);
        armL.rotation.x=-2.9+up*.5;armR.rotation.x=-2.9+up*.5;armL.rotation.z=.15;armR.rotation.z=-.15;
        legL.rotation.x=.35;legR.rotation.x=.35;
      }else if(gm.kind==='bike'){
        const p=gymWorldPt(gb,3.2,.72,1.95);
        A.position.set(p.x,p.y,p.z);A.rotation.set(.25,br+Math.PI,0);
        const ped=Math.sin(gm.t*(gm.holding?16:8))*1.05;
        legL.rotation.x=-.8+ped*.55;legR.rotation.x=-.8-ped*.55;armL.rotation.x=-.95;armR.rotation.x=-.95;armL.rotation.z=armR.rotation.z=0;
      }
      wpnMeshes.forEach(w=>w.visible=false);
    }
  }
  if(!paused){updP(dt);updScorchDebris(dt);
  if(scanUnl.bioRec){en=Math.min(100,en+4.5*dt);o2=Math.min(maxO2,o2+2.2*dt)}
  for(const sp of SCAN_POIS)if(!sp.done&&sp.orb){sp.orb.rotation.y+=dt*2;sp.rg.rotation.z+=dt*1.5}
  if(scanH&&!rid&&!inMech&&!inHover&&!scoutOn){
    scannerMesh.visible=true;
    armL.rotation.set(-1.35,Math.sin(tm*6)*.35,0);
    if(scannerMesh.userData.cone)scannerMesh.userData.cone.rotation.z=tm*5;
    let best=null,bd=11;
    for(const sp of SCAN_POIS)if(!sp.done){const d=Math.hypot(pos.x-sp.x,pos.z-sp.z);if(d<bd){bd=d;best=sp}}
    if(best){
      scanTgt=best;scanProg+=dt;
      if(Math.random()<.4)burst(best.x,(best.y!==null?best.y:H(best.x,best.z))+1.5,best.z,0x00ffff,2,4);
      if(Math.random()<.12)snd(880+scanProg*260,.06,'sine',.05,1200);
      if(scanProg>=1.6){
        best.done=1;best.orb.visible=false;best.rg.material.color.setHex(0x55ff99);best.lbl.visible=false;
        scanProg=0;scanTgt=null;scanH=false;
        SV.cr+=50;crys+=2;saveShop();
        snd(960,.35,'sine',.14,1620);burst(best.x,(best.y!==null?best.y:H(best.x,best.z))+1.8,best.z,0x55ff99,26,9);
        const sc=scanCount();
        showLog(`<b>ESCANEAMENTO CONCLUÍDO (${sc}/${SCAN_POIS.length}): ${best.n}!</b> +50 cr, +2 Cristais!${sc===2||sc===4||sc===6?' <b style="color:#ffd34a">NOVA RECEITA DESBLOQUEADA NA BANCADA!</b>':''}`);
      }
    }else{scanProg=Math.max(0,scanProg-dt*2)}
  }else{scannerMesh.visible=false;scanProg=Math.max(0,scanProg-dt*2)}
  // === PESCARIA ALIENÍGENA & ANIMAÇÃO DOS PEIXES NO AQUÁRIO (v46) ===
  if(fishState){
    rodMesh.visible=true;
    armR.rotation.set(-1.15,0,0);
    fishState.t+=dt;
    const bobY=fishState.by+Math.sin(tm*5)*.08-(!fishState.hooked&&fishState.t>=fishState.biteAt?.28:0);
    bobberMesh.position.y=bobY;
    if(!fishState.hooked&&fishState.t>=fishState.biteAt&&!fishState.biteNotified){
      fishState.biteNotified=1;snd(960,.18,'sine',.14,1480);renderFishUI();
    }
    if(!fishState.hooked&&fishState.t>fishState.biteAt+3.2){
      showLog('O peixe escapou da isca!');cancelFishing();
    }else if(fishState.hooked){
      fishState.cur+=fishState.dir*(46+Math.random()*28)*dt;
      if(fishState.cur>=94){fishState.cur=94;fishState.dir=-1}
      if(fishState.cur<=6){fishState.cur=6;fishState.dir=1}
      if(Math.random()<.03)fishState.dir*=-1;
      fishState.prog-=7.5*dt;
      const fc=$('fishcur'),fp=$('fishprog');
      if(fc)fc.style.left=fishState.cur+'%';
      if(fp)fp.style.width=Math.max(0,fishState.prog)+'%';
      if(fishState.prog<=0){showLog('A linha arrebentou! O peixe escapou.');cancelFishing()}
    }
  }else{rodMesh.visible=false}
  for(const af of aqFishMeshes){
    const ang=tm*af.spd+af.ph,by=H(af.aqB.x,af.aqB.z),r=af.aqB.r||0,cs=Math.cos(r),sn=Math.sin(r);
    const lx=Math.cos(ang)*af.radX,lz=Math.sin(ang)*af.radZ;
    const nx=af.aqB.x+lx*cs+lz*sn,nz=af.aqB.z-lx*sn+lz*cs,ny=by+af.hOff+Math.sin(tm*3+af.ph)*.14;
    const lx2=Math.cos(ang+.15)*af.radX,lz2=Math.sin(ang+.15)*af.radZ;
    const tx=af.aqB.x+lx2*cs+lz2*sn,tz=af.aqB.z-lx2*sn+lz2*cs;
    af.g.position.set(nx,ny,nz);
    af.g.lookAt(tx,ny,tz);
    af.tail.rotation.y=Math.sin(tm*12+af.ph)*.45;
  }
  // === MECÂNICAS ÚNICAS DOS 3 BIOMAS (v45) ===
  // 1. Floresta Bioluminescente: Trampolins, Plataformas Suspensas e Nuvens de Esporos
  if(inBioForest(pos.x,pos.z)){
    for(const bb of BIO_BOUNCE){
      if(Math.hypot(pos.x-bb.x,pos.z-bb.z)<2.3&&jh<2.4&&jv<=2){
        jv=19.5;jh=Math.max(jh,1.9);snd(320,.26,'sine',.14,980);
        burst(bb.x,bb.y,bb.z,0x55ff99,18,8);
        dmgPop(pos.x,pos.y+1.8,pos.z,'BOING!','#55ff99');
      }
    }
    for(const bc of BIO_CHESTS){
      if(Math.hypot(pos.x-bc.x,pos.z-bc.z)<3.1&&pos.y>=bc.y-.4&&jv<=0){jh=Math.max(jh,bc.y-H(pos.x,pos.z));jv=0}
    }
    for(const cl of BIO_CLOUDS){
      if(Math.hypot(pos.x-cl.x,pos.z-cl.z)<cl.r){
        if(cl.kind==='o2')o2=Math.min(maxO2,o2+14*dt);
        else chillT=Math.max(chillT,.4);
      }
      if(cl.kind==='slow')for(const e of enemies)if(!e.userData.dead&&Math.hypot(e.position.x-cl.x,e.position.z-cl.z)<cl.r)e.userData.fz=Math.max(e.userData.fz||0,.4);
    }
  }
  // 2. Cânion de Obsidiana: Vento Cortante de Vidro (abrigue-se sob os Arcos!)
  if(inObsidian(pos.x,pos.z)){
    if(glassWindT>0){
      glassWindT-=dt;
      const sheltered=OBS_ARCHES.some(a=>Math.hypot(pos.x-a.x,pos.z-a.z)<a.r);
      if(Math.random()<.45)burst(pos.x+(Math.random()-.5)*14,pos.y+2.5,pos.z+(Math.random()-.5)*14,0xa8eeff,2,14);
      if(!sheltered&&Math.random()<dt*2.4){hurt(5);dmgPop(pos.x,pos.y+2,pos.z,'VENTO DE VIDRO! ABRIGUE-SE','#a8eeff')}
    }else if(glassWindWarn>0){
      glassWindWarn-=dt;
      if(glassWindWarn<=0){glassWindT=10;sndNoise(.6,1800,.22);showLog('<b>VENTO CORTANTE DE VIDRO!</b> Abrigue-se debaixo de um <b>Arco de Obsidiana</b>!')}
    }else{
      glassWindCd-=dt;
      if(glassWindCd<=0){glassWindWarn=5;glassWindCd=36;snd(520,.3,'sawtooth',.1,880);showLog('<b>Alerta do Cânion:</b> Vento Cortante de Vidro chegando em 5s — procure um Arco de Obsidiana!')}
    }
  }
  // 3. Subsolo Vivo: Rio Recarrega Energia + Estalactites que caem
  if(inCave){
    if(Math.abs(pos.x-CAVE_HUB.x)<5.6){
      en=Math.min(100,en+22*dt);
      if(Math.random()<.2)burst(pos.x,pos.y+.3,pos.z,0x22e8ff,1,3);
    }
    if(window.CAVE_STALACTITES)for(const st of window.CAVE_STALACTITES){
      if(st.st==='shake'){
        st.t-=dt;st.m.position.x+=(Math.random()-.5)*.22;
        if(st.t<=0){st.st='fall';st.vy=0;snd(260,.2,'sawtooth',.12,90)}
      }else if(st.st==='fall'){
        st.vy+=34*dt;st.m.position.y-=st.vy*dt;
        if(st.m.position.y<=1){
          st.st='down';st.m.visible=false;sndBoomHeavy(false);burst(st.wx,1.2,st.wz,0x55ffdd,20,9);
          for(const e of enemies)if(!e.userData.dead&&Math.hypot(e.position.x-st.wx,e.position.z-st.wz)<5.5){
            e.userData.hp-=28;e.userData.fl=1;dmgPop(e.position.x,2,e.position.z,'ESTALACTITE -28!','#55ffdd');if(e.userData.hp<=0)killE(e);
          }
          if(Math.hypot(pos.x-st.wx,pos.z-st.wz)<3.5)hurt(14);
        }
      }
    }
  }
  // 4. Comportamentos Especiais: Mímico, Lurker do Teto e Sombras Confusas (Bomba de Esporos)
  for(const e of enemies){
    const u=e.userData;if(u.dead)continue;
    if(u.ty==='mimic'&&!u.awake){
      if(inBioForest(pos.x,pos.z)&&Math.hypot(e.position.x-pos.x,e.position.z-pos.z)<8.5){u.awake=1;snd(340,.25,'sawtooth',.12,680);dmgPop(e.position.x,e.position.y+2,e.position.z,'MÍMICO!','#33ffd6')}
      else{e.position.set(e.position.x,H(e.position.x,e.position.z),e.position.z);u.fz=.35}
    }
    if(u.ty==='glass'){
      if(!u.awake){
        if(inObsidian(pos.x,pos.z)&&Math.hypot(e.position.x-pos.x,e.position.z-pos.z)<20){u.awake=1;snd(220,.3,'sawtooth',.12,120);dmgPop(e.position.x,e.position.y+2,e.position.z,'GOLEM DE VIDRO!','#9ff8ff')}
        else{e.position.set(u.homeX,H(u.homeX,u.homeZ),u.homeZ);u.fz=.35}
      }else if(!inObsidian(pos.x,pos.z)&&Math.hypot(e.position.x-u.homeX,e.position.z-u.homeZ)>36){
        u.awake=0;e.position.set(u.homeX,H(u.homeX,u.homeZ),u.homeZ);u.fz=.35;
      }
    }
    if(u.ty==='lurker'&&u.perched){
      e.position.y=11;
      if(inCave&&Math.hypot(e.position.x-pos.x,e.position.z-pos.z)<10.5){u.perched=0;snd(620,.28,'sawtooth',.13,180);dmgPop(e.position.x,5,e.position.z,'EMBOSCADA!','#00e5ff')}
      else u.fz=.25;
    }
    if(u.confuse>0){
      u.confuse-=dt;
      let oe=null,od=18;for(const x of enemies)if(x!==e&&!x.userData.dead){const dd=Math.hypot(x.position.x-e.position.x,x.position.z-e.position.z);if(dd<od){od=dd;oe=x}}
      if(oe){
        const dx=oe.position.x-e.position.x,dz=oe.position.z-e.position.z,dl=Math.hypot(dx,dz)||1;
        e.position.x+=dx/dl*7*dt;e.position.z+=dz/dl*7*dt;
        if(dl<2.2&&(u.cAtk||0)<=0){u.cAtk=.65;oe.userData.hp-=4;oe.userData.fl=1;dmgPop(oe.position.x,oe.position.y+1.4,oe.position.z,'-4','#33ffd6');if(oe.userData.hp<=0)killE(oe)}
      }
      u.cAtk=Math.max(0,(u.cAtk||0)-dt);
    }
  }updAcidPools(dt);updTelegraphs(dt);updWeather3D(dt);
  updDmgs(dt);updTracers(dt);updCombatFX(dt);hpBarT-=dt;if(hpBarT<=0){hpBarT=.10;updHpBars()}}
  if(skyLive.visible){skyLive.position.set(pos.x,0,pos.z);if(solsticeComet){const ca=.35+Math.sin(tm*.018)*.28;solsticeComet.g.position.set(Math.sin(ca)*185,84+Math.cos(tm*.09)*6,-Math.cos(ca)*185);solsticeComet.glow.scale.setScalar(24+Math.sin(tm*2.8)*3.5);solsticeComet.tail1.material.opacity=.24+Math.sin(tm*3.2)*.06}auroras.forEach(a=>{a.m.rotation.y+=dt*.025;a.am.opacity=.08+Math.sin(tm*.8+a.ph)*.05});skyMeteors.forEach(sm=>{if(sm.dur>0){sm.dur-=dt;sm.ln.position.x+=sm.vx*dt;sm.ln.position.y+=sm.vy*dt;sm.ln.position.z+=sm.vz*dt;sm.mat.opacity=Math.min(.9,sm.dur*2)}else{sm.t-=dt;sm.mat.opacity=0;if(sm.t<=0){sm.t=5+Math.random()*9;sm.dur=.9;const a=Math.random()*6.28;sm.ln.position.set(Math.cos(a)*160,115+Math.random()*50,Math.sin(a)*160);sm.vx=-Math.cos(a)*95-40;sm.vy=-42;sm.vz=-Math.sin(a)*95+30}}})}
  if(dust.visible){lowClouds.forEach(cl=>{cl.ox+=cl.spd*dt;if(cl.ox>42)cl.ox=-42;cl.sp.position.set(pos.x+cl.ox,pos.y+2.2,pos.z+cl.oz)})}
  if(levAuraMesh&&levAuraMesh.visible)levAuraMesh.rotation.z+=dt*2.2;
  if(SV&&SV.eq==='nova'){if(novaAnim.ring)novaAnim.ring.rotation.z+=dt*1.8;if(novaAnim.core)novaAnim.core.rotation.y+=dt*2.4;if(novaAnim.cape)novaAnim.cape.rotation.x=Math.min(.45,Math.hypot(vx,vz)*.035+Math.sin(tm*3.2)*.04);}
  if(SV&&SV.eq==='magma'&&colSuitAnim.magmaRing)colSuitAnim.magmaRing.rotation.z+=dt*1.8;
  if(SV&&SV.eq==='cryo')colSuitAnim.cryoCrystals.forEach(c=>c.rotation.y+=dt*1.6);
  if(SV&&SV.eq==='pulse'){if(colSuitAnim.pulseHalo)colSuitAnim.pulseHalo.rotation.z-=dt*1.5;if(colSuitAnim.pulseCore)colSuitAnim.pulseCore.rotation.y+=dt*2.4;}
  if(typeof updCosmicMastery==='function')updCosmicMastery(tm);
  if(playing&&!paused){const gB=built.find(x=>x.t==='garage');if(gB&&pw[0]>=pw[1]){if(rover&&Math.hypot(rover.position.x-gB.x,rover.position.z-gB.z)<6.2)fuel=Math.min(maxFuel,fuel+34*dt);if(mech&&Math.hypot(mech.position.x-gB.x,mech.position.z-gB.z)<6.2&&inMech)en=Math.min(100,en+18*dt)}}
  if(rover&&rvUp.tur&&fuel>0&&playing&&!paused){
    const rd=rover.userData;rd.tcd=(rd.tcd||0)-dt;
    if(rd.tcd<=0){
      let tg=null,bd=24;for(const e of enemies)if(!e.userData.dead){const d=Math.hypot(e.position.x-rover.position.x,e.position.z-rover.position.z);if(d<bd){bd=d;tg=e}}
      if(tg){
        rd.tcd=.62;const dx=tg.position.x-rover.position.x,dz=tg.position.z-rover.position.z,l=Math.hypot(dx,dz)||1;
        rd.tur.rotation.y=Math.atan2(dx,dz)-rover.rotation.y;
        const isIce=!!rvUp.iceCan;
        const m=makeShot(isIce?'ice':'pellet',dx,dz);m.position.set(rover.position.x,rover.position.y+1.9,rover.position.z);
        bul.push({m,vx:dx/l*54,vz:dz/l*54,l:.65,d:1.3*(1+.25*rk.ovr)*(relics.bal?1.15:1),col:0xffaa33,ric:rk.ric});
        snd(460,.08,'square',.04,160);
      }
    }
  }
  if(rover&&playing&&!paused&&autoRover&&!rid&&!scoutOn){
    const rdx=pos.x-rover.position.x,rdz=pos.z-rover.position.z,rd=Math.hypot(rdx,rdz);
    if(rd>3.2&&fuel>1){
      const rSpd=(rvUp.turb?19:14)*dt;
      rover.position.x+=rdx/rd*rSpd;rover.position.z+=rdz/rd*rSpd;
      rover.position.y=(curPlanet==='mars'||curPlanet==='station')?0:H(rover.position.x,rover.position.z);
      rover.rotation.y=Math.atan2(rdx,rdz);
      fuel=Math.max(0,fuel-1.4*dt);
      if(Math.random()<.25)burst(rover.position.x,rover.position.y+.6,rover.position.z,0xff9a2e,1,2);
    }else{autoRover=false;snd(660,.14,'sine',.08,920);showLog('<b>Rover chegou até você!</b> Aperte [V] ou ROVER para embarcar.')}
  }
  if(rover&&rvMag&&playing&&!paused){
    const magR=rid?12:7;
    for(const m of items){
      if(m.userData.dead)continue;
      const mdx=rover.position.x-m.position.x,mdz=rover.position.z-m.position.z,md=Math.hypot(mdx,mdz);
      if(md<magR){
        m.position.x+=mdx/Math.max(md,.1)*14*dt;m.position.z+=mdz/Math.max(md,.1)*14*dt;
        if(md<2.4){
          m.userData.dead=1;S.remove(m);got.add(m.userData.i);snd(920,.07,'sine',.05,1420);
          const t=m.userData.t;
          if(t==='o2')o2=Math.min(maxO2,o2+25);else if(t==='scrap')scrap++;else if(t==='ammo')ammo+=8;
          else if(t==='spore'){spore++;showLog('<b>+1 Esporo Luminoso</b> (Floresta Bioluminescente)')}
        else if(t==='obsidian'){obsidian++;showLog('<b>+1 Fragmento de Obsidiana</b> (Cânion)')}
        else if(t==='solarGlass'){solarGlass++;showLog('<b>+1 Vidro Solar</b> (Cânion)')}
        else if(t==='pearl'){pearl++;showLog('<b>+1 Pérola Abissal</b> (Subsolo Vivo)')}
        else if(t==='buriedRelic'){buriedRelic++;bonusCr+=90;skp++;showLog('<b>RELÍQUIA SOTERRADA ENCONTRADA!</b> +1 Ponto de Habilidade e +90 créditos!')}
        else if(t==='seedBio'){seeds.bio++;showLog('<b>Semente Bioluminescente coletada!</b> Plante na Estufa da Base [E]!')}
        else if(t==='seedObs'){seeds.obs++;showLog('<b>Muda de Cristal Solar coletada!</b> Plante na Estufa da Base [E]!')}
        else if(t==='seedCav'){seeds.cav++;showLog('<b>Esporo Abissal coletado!</b> Plante na Estufa da Base [E]!')}
        else if(t==='cry'){crys++;res=Math.min(100,res+6)}else if(t==='key'){keys3++;res=Math.min(100,res+10);showLog(KEYM[keys3-1])}
        else if(t==='met'){meteorOre++;showLog('<b>+1 Fragmento de Meteorito!</b> Use na Bancada para Armas Mk4 ou Munição Infinita!')}
        else if(t==='dark'){darkMatter++;showLog('<b>+1 Matéria Escura!</b> Use na Bancada para forjar o Canhão de Buraco Negro!')}
          else showLog(LOGS[logsFound++%LOGS.length]);
        }
      }
    }
    items=items.filter(m=>!m.userData.dead);
  }
  if(rover&&playing&&!paused&&rid&&moving){fuel-=(rvUp.tank>=2?2.5:3.6)*dt;if(fuel<=0){fuel=0;rid=false}}
  if(rid){rover.position.copy(pos);rover.rotation.y=curYaw;rover.rotation.z+=(-Math.max(-.18,Math.min(.18,diffY*.5))-rover.rotation.z)*Math.min(1,8*dt)}
  if(rover&&rover.userData&&rover.userData.wheels){
    const rdu=rover.userData,rSpdNow=rid?hSpd:(autoRover?14:0);
    if(rdu.radar)rdu.radar.rotation.y+=dt*1.9;
    if(rSpdNow>.15){
      rdu.wheels.forEach(w=>w.rotation.x+=rSpdNow*dt*1.85);
      if(rdu.body)rdu.body.position.y=Math.sin(tm*16)*.032;
    }else if(rdu.body)rdu.body.position.y*=.85;
    if(rdu.steers){
      const stTgt=rid?Math.max(-.42,Math.min(.42,diffY*1.4)):0;
      rdu.steers.forEach(st=>st.rotation.y+=(stTgt-st.rotation.y)*Math.min(1,10*dt));
    }
    if(rdu.turboFlames){
      const tOn=rid&&rvUp.turb&&(keys.ShiftLeft||run||gpB[4])&&(en>5||buffA>0)&&rSpdNow>2;
      rdu.turboFlames.forEach(fl=>{fl.visible=!!tOn;if(tOn)fl.scale.set(1,0.8+Math.random()*.7,1)});
    }
  }
  if(inMech&&mech){
    mech.position.copy(pos);mech.rotation.y=curYaw;
    const msw=hSpd>.4?Math.sin(tm*7)*.48:0;
    mech.userData.legL.rotation.x=msw;mech.userData.legR.rotation.x=-msw;
    if(mech.userData.torso)mech.userData.torso.position.y=1.68+Math.abs(msw)*.14;
  }
  if(mech&&mech.userData&&mech.userData.cannons){
    mechRecoil=Math.max(0,mechRecoil-dt*6);mechRecL=Math.max(0,mechRecL-dt*7.5);mechRecR=Math.max(0,mechRecR-dt*7.5);mechStompT=Math.max(0,mechStompT-dt);
    if(mech.userData.cannons[0])mech.userData.cannons[0].position.z=.18-Math.max(mechRecL,mechRecoil*.45)*.38;
    if(mech.userData.cannons[1])mech.userData.cannons[1].position.z=.18-Math.max(mechRecR,mechRecoil*.45)*.38;
    const thrOn=inMech&&(mechStompT>0||(hSpd>5&&sprint));
    mech.userData.thrFlames.forEach(fl=>{fl.visible=thrOn;if(thrOn)fl.scale.set(1,.7+Math.random()*.8,1)});
  }
  if(inHover&&hover){
    A.position.set(pos.x-Math.sin(curYaw)*.32,hover.position.y+.48,pos.z-Math.cos(curYaw)*.32);
    A.rotation.set(.24,curYaw,hover.rotation.z);
  }
  A.visible=!rid&&!inMech&&!(firstPerson&&!scoutOn);$('rvb').style.display=touch&&rover&&!scoutOn&&!inMech&&(rid||Math.hypot(pos.x-rover.position.x,pos.z-rover.position.z)<8)?'flex':'none';$('mcb').style.display=touch&&mech&&!scoutOn&&(inMech||Math.hypot(pos.x-mech.position.x,pos.z-mech.position.z)<8)?'flex':'none';$('hvb').style.display=touch&&hover&&!scoutOn&&(inHover||Math.hypot(pos.x-hover.position.x,pos.z-hover.position.z)<8)?'flex':'none';$('scb').style.display=touch&&hasScout?'flex':'none';$('sqb').style.display=touch&&crewSavedCount()>0?'flex':'none';
  const sw=hSpd>.4&&jh<.08?Math.sin(tm*(6+hSpd*.9))*Math.min(.78,hSpd*.1):0;
  if(benchSeated){legL.rotation.x=-1.35;legR.rotation.x=-1.35;armL.rotation.x=-.55;A.position.y=pos.y-.28}
  else{legL.rotation.x=sw;legR.rotation.x=-sw;armL.rotation.x=-sw}
  wpnAnim.recoil=Math.max(0,wpnAnim.recoil-dt*6);
  const _eqSk=getWpnSkin(wpn);
  for(const k in wpnSkinMeshes){
    const sm=wpnSkinMeshes[k],on=(k===_eqSk);
    sm.visible=on;
    if(on&&wpn!==5)sm.position.z=(wpn===0?.26:wpn===2?.32:.3)-wpnAnim.recoil*.16;
  }
  if(wskAnim.novaRing)wskAnim.novaRing.rotation.z+=dt*3.2;
  if(wskAnim.novaRingFp)wskAnim.novaRingFp.rotation.z+=dt*3.2;
  if(wskAnim.teslaOrb){const sc=.85+Math.sin(tm*12)*.22;wskAnim.teslaOrb.scale.setScalar(sc);wskAnim.teslaOrb.rotation.y+=dt*4}
  if(wskAnim.teslaOrbFp){const sc=.85+Math.sin(tm*12)*.22;wskAnim.teslaOrbFp.scale.setScalar(sc);wskAnim.teslaOrbFp.rotation.y+=dt*4}
  for(let wi=0;wi<wpnMeshes.length;wi++){
    const wm=wpnMeshes[wi];wm.visible=(wi===wpn&&!(_eqSk&&wpnSkinMeshes[_eqSk]));
    if(wi===wpn&&wi!==5)wm.position.z=(wi===0?.26:wi===2?.32:.3)-wpnAnim.recoil*.16;
  }
  if(wpn===3&&wpnAnim.pilot){wpnAnim.pilot.scale.set(1+Math.sin(tm*35)*.2,1+Math.sin(tm*42)*.35,1+Math.sin(tm*35)*.2)}
  if(wpn===4&&wpnAnim.teslaOrb){wpnAnim.teslaOrb.rotation.y+=dt*7;wpnAnim.teslaOrb.scale.setScalar(.88+Math.sin(tm*24)*.2)}
  if(wpn===6&&wpnAnim.bhRing){wpnAnim.bhRing.rotation.z+=dt*6;wpnAnim.bhRing.rotation.x=Math.sin(tm*3)*.6}
  slashT=Math.max(0,slashT-dt);
  if(wpnAnim.hmRing){wpnAnim.hmRing.rotation.x=tm*4.5;wpnAnim.hmCore.rotation.y=tm*3.2}
  if(inHover){
    armL.rotation.set(-1.15,.22,0);armR.rotation.set(-1.15,-.22,0);
    legL.rotation.set(-.85,0,0);legR.rotation.set(-.85,0,0);
    slashArc.visible=false;
  }else if(slashT>0&&wpn===7){
    const p=1-slashT/.28;
    const swing=p<.32?(-2.85*(p/.32)):(-2.85+(p-.32)/.68*2.55);
    armR.rotation.x=swing;armR.rotation.y=-.25;
    armL.rotation.x=swing*.75;
    slashArc.visible=p>.3;slashArc.position.set(pos.x+fx*1.4,pos.y+1.0,pos.z+fz*1.4);
    slashArc.rotation.z=curYaw;slashArc.material.color.setHex(0xc66bff);slashArc.material.opacity=Math.max(0,(1-p)*.9);
  }else if(slashT>0&&wpn===5){
    const p=1-slashT/.22;
    armR.rotation.x=-1.45;armR.rotation.y=(p-.5)*2.4*slashDir;
    slashArc.visible=true;slashArc.position.set(pos.x,pos.y+1.15,pos.z);
    const sAng=curYaw+(p-.5)*1.45*slashDir;
    slashArc.rotation.z=sAng;
    const _sSkA=getWpnSkin(5),_sC1=_sSkA==='w5_apollo'?0xffc233:_sSkA==='w5_nova'?0xc66bff:0x7fe8ff,_sC2=_sSkA==='w5_apollo'?0xfff3b0:_sSkA==='w5_nova'?0x4fd1ff:0x4fd1ff;
    slashArc.material.color.setHex(_sC1);slashArc.material.opacity=Math.sin(p*Math.PI)*.86;
    if(Math.random()<.65)spawnSaberTrail(pos.x,pos.y+1.14,pos.z,sAng,Math.random()<.4?0xffffff:_sC2);
  }else{
    slashArc.visible=false;armR.rotation.y=0;
    armR.rotation.x=(wpn===5?-.85:-1.2)+(dashInv>0?.25:0);
  }
  if(typeof updInGameEmote==='function')updInGameEmote(dt);
  if(Math.hypot(pos.x-lastSunX,pos.z-lastSunZ)>.8){lastSunX=pos.x;lastSunZ=pos.z;sun.position.set(pos.x+60,pos.y+80,pos.z+30);sun.target.position.copy(pos)}
  torch.position.set(pos.x,pos.y+1.8,pos.z);torch.target.position.set(pos.x+fx*12,pos.y+.5,pos.z+fz*12);
  if(torchCone.visible){
    torchCone.position.set(pos.x,pos.y+1.74,pos.z);torchCone.lookAt(pos.x+fx*12,pos.y+.5,pos.z+fz*12);
    torchCone.material.opacity=(firstPerson||rid||inMech||scoutOn||mp.elim)?0:((isNight||curBunker>=0||inPulseDim||DUNG.inDung||TOWER.inTower||inCave)?.038:.012);
  }
  if(jetFlames.length){
    const jfOn=playing&&!paused&&!rid&&!inMech&&A.visible&&((jh>.08&&(keys.KeyJ||jetH||gpB[5])&&jf>0)||dashInv>0);
    jetFlames.forEach(fl=>{fl.visible=jfOn;if(jfOn)fl.scale.set(1,.7+Math.random()*.8,1)});
  }
  if(pl)pl.rotation.y+=dt*.008;
  if(dust.visible){dust.position.set(pos.x,pos.y,pos.z);dust.rotation.y+=dt*.05}
  // Inércia suave da câmera + mola sem tremedeira + proteção contra atravessar o chão
  yaw+=yawV*dt;pitch=Math.max(.08,Math.min(1.12,pitch+pitV*dt));
  const damp=Math.pow(.04,dt);yawV*=damp;pitV*=damp;
  shake=Math.max(0,shake-dt);const sk2=shake*.4;
  const d=rid?8.2:7;
  if(bossIntro){
    bossIntro.t+=dt;
    const o=bossIntro.obj,p=Math.min(1,bossIntro.t/bossIntro.dur);
    if(o&&o.parent){
      const bx=o.position.x,by=o.position.y+1.8,bz=o.position.z,ang=tm*.9;
      const distB=6.5+Math.sin(p*Math.PI)*2.2;
      _camTmp.set(bx+Math.sin(ang)*distB,by+1.6,bz+Math.cos(ang)*distB);C.position.lerp(_camTmp,Math.min(1,6*dt));
      C.lookAt(bx,by,bz);
    }
    if(bossIntro.t>=bossIntro.dur){bossIntro=null;$('bintro').style.display='none'}
  }else if(cine3d){
    updCine3D(dt);
  }else if(takeoff){
    takeoff.t+=dt;updP(dt);
    const t=takeoff.t;
    shipAnim.bodyG.rotation.z+=(0-shipAnim.bodyG.rotation.z)*Math.min(1,2.6*dt);
    const ign=Math.min(1,t/1.1);
    shipAnim.flameOuter.material.opacity=ign*.82;
    shipAnim.flameInner.material.opacity=ign*.95;
    shipAnim.flameOuter.scale.set(1+Math.sin(tm*40)*.12,1+ign*.8+Math.sin(tm*55)*.18,1+Math.sin(tm*40)*.12);
    shipAnim.sL.color.setHex(0xffaa44);shipAnim.sL.intensity=2+ign*6;
    if(t>1.05){
      const lift=t-1.05;
      ship.position.y=shipAnim.baseY+lift*lift*11.5;
      $('takeoffb').textContent=t<2.6?'IGNIÇÃO MÁXIMA — DEIXANDO A ÓRBITA DE KERBEROS':'ESCAPANDO PARA A TERRA...';
    }
    if(Math.random()<.85){
      firePlume((Math.random()-.5)*1.6,ship.position.y+.4,(Math.random()-.5)*1.6,(Math.random()-.5)*5,(Math.random()-.5)*5);
      if(t<2.4)burst((Math.random()-.5)*2.5,shipAnim.baseY+.3,(Math.random()-.5)*2.5,0xc8b8a4,2,7);
    }
    const skT=Math.max(0,.42-Math.max(0,t-2.4)*.15);
    C.position.set(13+(Math.random()-.5)*skT,shipAnim.baseY+4.2+(Math.random()-.5)*skT,16);
    C.lookAt(0,ship.position.y+2.5,0);
    if(t>=4.2){const m=takeoff.msg;takeoff=null;end(m,true)}
  }else if(scoutOn){
    const minY=H(scoutPos.x,scoutPos.z)+1.8;
    if(scoutPos.y<minY)scoutPos.y=minY;
    C.position.copy(scoutPos);
    const lp=-Math.max(-.85,Math.min(.75,pitch-.25));
    const dirX=-Math.sin(yaw)*Math.cos(lp),dirY=Math.sin(lp),dirZ=-Math.cos(yaw)*Math.cos(lp);
    camLook.set(scoutPos.x+dirX*18,scoutPos.y+dirY*18,scoutPos.z+dirZ*18);
    C.lookAt(camLook);
  }else if(mp.on&&mp.elim){
    const alive=mpAliveList().filter(x=>!x.self);
    const spT=alive.length?alive[mp.specIdx%alive.length].p:null;
    const sx=spT?spT.x:pos.x,sy=spT?(spT.y||0):pos.y,sz=spT?spT.z:pos.z;
    const cx=sx+Math.sin(yaw)*Math.cos(pitch)*11,cz=sz+Math.cos(yaw)*Math.cos(pitch)*11,cy=Math.max(H(cx,cz)+1.2,sy+3.5+Math.sin(pitch)*8);
    camPos.x+=(cx-camPos.x)*Math.min(1,8*dt);camPos.z+=(cz-camPos.z)*Math.min(1,8*dt);camPos.y+=(cy-camPos.y)*Math.min(1,8*dt);
    C.position.copy(camPos);C.lookAt(sx,sy+1.4,sz);
  }else if(window._wardOpen){
    /* câmera controlada pelo Armário 3D */
  }else if(mirrorMode){
    const mx=pos.x+Math.sin(mirrorAng)*3.3,mz=pos.z+Math.cos(mirrorAng)*3.3,my=pos.y+1.45;
    camPos.x+=(mx-camPos.x)*Math.min(1,10*dt);camPos.z+=(mz-camPos.z)*Math.min(1,10*dt);camPos.y+=(my-camPos.y)*Math.min(1,10*dt);
    C.position.copy(camPos);C.lookAt(pos.x,pos.y+1.15,pos.z);
  }else if(gymMini&&gymMini.b){
    const gb=gymMini.b;
    const camLoc=gymMini.kind==='stam'?[-1.1,2.2,.8]:gymMini.kind==='str'?[2.4,2.35,1.4]:gymMini.kind==='agi'?[1.2,2.0,.8]:gymMini.kind==='squat'?[-1.2,2.0,3.6]:gymMini.kind==='pullup'?[2.0,2.3,3.9]:[1.3,1.9,3.2];
    const cp=gymWorldPt(gb,camLoc[0],camLoc[1],camLoc[2]);
    camPos.x+=(cp.x-camPos.x)*Math.min(1,8*dt);camPos.y+=(cp.y-camPos.y)*Math.min(1,8*dt);camPos.z+=(cp.z-camPos.z)*Math.min(1,8*dt);
    C.position.copy(camPos);
    C.lookAt(A.position.x,A.position.y+1.0,A.position.z);
  }else if(firstPerson&&!rid){
    C.position.set(pos.x,pos.y+1.72,pos.z);
    const lp=-Math.max(-.75,Math.min(.75,pitch-.22));
    C.lookAt(pos.x-Math.sin(yaw)*Math.cos(lp)*16,pos.y+1.72+Math.sin(lp)*16,pos.z-Math.cos(yaw)*Math.cos(lp)*16);
  }else{
    const cx=pos.x+Math.sin(yaw)*Math.cos(pitch)*d,cz=pos.z+Math.cos(yaw)*Math.cos(pitch)*d;
    const cy=curBunker>=0?Math.min(4.6,pos.y+1.6+Math.sin(pitch)*Math.min(d,4.5)):Math.max(H(cx,cz)+.85,pos.y+1.6+Math.sin(pitch)*d);
    const cs=Math.min(1,12*dt);
    camPos.x+=(cx-camPos.x)*cs;camPos.z+=(cz-camPos.z)*cs;camPos.y+=(cy-camPos.y)*Math.min(1,9*dt);
    C.position.set(camPos.x+(Math.random()-.5)*sk2,camPos.y+(Math.random()-.5)*sk2,camPos.z);
    camLook.x+=(pos.x-camLook.x)*cs;camLook.z+=(pos.z-camLook.z)*cs;camLook.y+=(pos.y+1.4-camLook.y)*Math.min(1,10*dt);
    C.lookAt(camLook);
  }
  // Animação da Bancada 3D + Blueprint Holográfico ao vivo
  {const nb2=Math.hypot(pos.x-B.x,pos.z-B.z)<22;
   benchAnim.lbl.visible=nb2;
   if(nb2){
     const spb=benchAnim.fx>0?6.5:(nearB()?2.4:1.1);
     benchAnim.holo.rotation.y+=dt*spb;
     benchAnim.holo.position.y=1.64+Math.sin(tm*2.8)*.07;
     benchAnim.r1.rotation.x+=dt*1.8;benchAnim.r2.rotation.z-=dt*1.4;
     benchAnim.arm.rotation.y=Math.sin(tm*1.9)*.42;
     benchAnim.ring.material.opacity=.55+Math.sin(tm*(nearB()?5:2))*.22;
     benchAnim.fx=Math.max(0,benchAnim.fx-dt);
     benchAnim.L.intensity=.65+benchAnim.fx*1.4+(nearB()?.2:0);
   }
   if(benchOpen)drawBlueprint();
   if(baseAnim){
     baseAnim.cLbl.visible=nb2;
     baseAnim.cR1.rotation.z+=dt*(redAlert?4.5:1.6);
     baseAnim.cR2.rotation.z-=dt*(redAlert?5.2:2.1);
     baseAnim.cOrb.rotation.y+=dt*2.4;baseAnim.cOrb.position.y=4.05+Math.sin(tm*3)*.12;
     baseAnim.cLight.intensity=redAlert?(1.1+Math.sin(tm*12)*.6):.72;
     const nearAir=Math.hypot(pos.x-baseAnim.airPos.x,pos.z-baseAnim.airPos.z)<7.5||crew.some(c=>Math.hypot(c.x-baseAnim.airPos.x,c.z-baseAnim.airPos.z)<6.5);
     baseAnim.doorOpen+=((nearAir?1:0)-baseAnim.doorOpen)*Math.min(1,6*dt);
     baseAnim.doorL.position.x=-.98-baseAnim.doorOpen*1.45;
     baseAnim.doorR.position.x=.98+baseAnim.doorOpen*1.45;
     baseAnim.shield.visible=redAlert;
     if(redAlert){baseAnim.shield.scale.setScalar(bR());baseAnim.shield.material.opacity=.11+Math.sin(tm*8)*.06}
     const lCol=redAlert?(Math.sin(tm*10)>0?0xff2a2a:0x660808):0xffe9a8;
     baseAnim.lamps.forEach(lp=>lp.material.color.setHex(lCol));
   }}
  // Visor 1ª Pessoa reativo (gelo na Zona Congelada, trincos com pouca vida, distorção de Ressonância)
  const show1P=playing&&!paused&&!scoutOn&&!rid&&!inMech&&!mp.elim&&firstPerson;
  $('fpvisor').style.display=show1P?'block':'none';
  fpRig.visible=show1P;
  if(show1P){
    $('fpice').style.opacity=(inFrozen(pos.x,pos.z)&&thr>=.5)?(.45+Math.sin(tm*3)*.12):0;
    $('fpcrack').style.opacity=hp<32?Math.min(.85,(32-hp)/32):0;
    $('fppsy').style.opacity=res>=50?Math.min(.8,(res-45)/55):0;
    const _eqSk1=getWpnSkin(wpn);
    for(const k in fpSkinMeshes)fpSkinMeshes[k].visible=(k===_eqSk1);
    for(let wi=0;wi<fpWeapons.length;wi++)fpWeapons[wi].visible=(wi===wpn&&!(_eqSk1&&fpSkinMeshes[_eqSk1]));
    const bob1=hSpd>.4&&jh<.08?Math.sin(tm*11)*.018:Math.sin(tm*2.2)*.005;
    const bobX=hSpd>.4&&jh<.08?Math.cos(tm*5.5)*.016:0;
    fpRig.position.set(.34+bobX,-.30+bob1,-.56+wpnAnim.recoil*.09);
    if(wpn===7&&slashT>0){
      const sp=1-slashT/.28;
      const sx=sp<.3?(sp/.3*.85):(.85-(sp-.3)/.7*1.85);
      fpRig.rotation.set(sx,0,-.15);
    }else if(wpn===5&&slashT>0){
      const sp=1-slashT/.22;
      fpRig.rotation.set(.35,(.5-sp)*1.9*slashDir,-.45*slashDir);
    }else{
      fpRig.rotation.set(wpnAnim.recoil*.24,0,wpn===5?-.22:0);
    }
  }
  for(const vt of bunkerVaultMeshes)if(vt.vCore.visible)vt.vCore.rotation.y+=dt*2.5;
  for(const ob of OBELISKS)ob.ring.rotation.z+=dt*1.8;
  if(PULSE_RIFT.ring)PULSE_RIFT.ring.rotation.z+=dt*2.4;
  updLightVirtualizer(dt);
  // Shadow map throttling inteligente (4 frames no mobile / 2 frames no PC = economia gigante de GPU!)
  if(Rn.shadowMap.enabled&&sun.castShadow){const _smStep=touch?4:2;_shdFr=(_shdFr+1)%_smStep;if(_shdFr===0)Rn.shadowMap.needsUpdate=true}
  // Contador de FPS + Auto-Otimização Dinâmica Silenciosa (v64.34)
  fpsF++;fpsT+=dt;
  if(fpsT>=.75){
    const curFps=Math.round(fpsF/fpsT);
    const _fe=$('fps');if(_fe)_fe.textContent=curFps+' FPS';
    fpsF=0;fpsT=0;
    if(playing&&!paused){
      if(curFps<42){
        _lowFpsStreak++;_hiFpsStreak=0;
        if(_lowFpsStreak>=2){
          if(_autoPr>.68){
            _autoPr=Math.max(.68,+(_autoPr-.14).toFixed(2));
            Rn.setPixelRatio(_autoPr);
            maxPt=Math.max(16,Math.floor(maxPt*.72));
            torchCone.visible=false;
          }else if(sun.castShadow){
            sun.castShadow=false;Rn.shadowMap.enabled=false;Rn.shadowMap.autoUpdate=false;
            dust.visible=false;
          }
          _lowFpsStreak=0;
        }
      }else if(curFps>=55){
        _hiFpsStreak++;_lowFpsStreak=0;
        const capPr=Math.min(devicePixelRatio,touch?1.08:1.45);
        if(_hiFpsStreak>=5&&_autoPr<capPr){
          _autoPr=Math.min(capPr,+(_autoPr+.08).toFixed(2));
          Rn.setPixelRatio(_autoPr);
          _hiFpsStreak=0;
        }
      }
    }
  }
  Rn.render(S,C);
}
['benchui','sysui','shop','ov','tmap','cards','ultb','mpbar','specbar','petskillb','emoteb','emotewheel'].forEach(id=>{
  const el=$(id);if(!el)return;
  el.addEventListener('pointerdown',e=>e.stopPropagation(),{passive:true});
  el.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});
  el.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
});
if($('engst'))$('engst').textContent='MOTOR 3D PRONTO · SISTEMAS ONLINE';
setBoot(100,'ESTAÇÃO HELIOS-9 ONLINE');
const _skipB=(()=>{try{const v=sessionStorage.getItem('kerb_skip_boot');if(v){sessionStorage.removeItem('kerb_skip_boot');return true}}catch(e){}return false})();
setTimeout(()=>{const bs=$('bootscr');if(bs)bs.classList.add('done')},_skipB?0:420);
(()=>{const _unlockAudio=()=>{try{if(AC&&AC.state==='suspended')AC.resume()}catch(e){}};window.addEventListener('pointerdown',_unlockAudio,{passive:true});window.addEventListener('touchstart',_unlockAudio,{passive:true});window.addEventListener('keydown',_unlockAudio,{passive:true})})();
initLightVirtualizer();
requestAnimationFrame(tick);
