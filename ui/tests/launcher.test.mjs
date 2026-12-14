import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {JSDOM} from 'jsdom';

const root=resolve(fileURLToPath(new URL('../../',import.meta.url)));
const job=mkdtempSync(join(tmpdir(),'poe2-ui-catalog-'));
writeFileSync(join(job,'request.json'),'{"command":"catalog"}');
const executable=process.env.POE2_BACKEND||join(root,'backend/publish/Poe2Master.Backend.exe');
const result=spawnSync(executable,[join(job,'request.json'),join(job,'result.json')],{encoding:'utf8'});
assert.equal(result.status,0,result.stderr||result.error?.message);
const catalog=JSON.parse(readFileSync(join(job,'result.json'),'utf8'));
const gamePanelHtml=readFileSync(join(root,'ui/index.html'),'utf8');
const translator=readFileSync(join(root,'ui/pt-br-secondary-menu.js'),'utf8');

// Uses the real backend catalog, but captures all mutation requests. These UI
// tests never open or change game bundles and do not attach to the game.
function setup(){
  const targetIds=['tog-radar','tog-maphack','rf-normal','rf-rare','rf-boss','rf-chests','ef-enemy','ef-chest','lt-enabled'];
  const targets=targetIds.map(id=>`<input id="${id}" type="checkbox">`).join('');
  const dom=new JSDOM(`<body><div id="topbar"><div id="cat-bar-left"></div></div><div id="content"></div>${targets}</body>`,{runScripts:'outside-only',url:'https://ahk.localhost/ui/index.html'});
  const w=dom.window,requests=[],routes=[];
  Object.assign(w,{tabCategory:{},lastTabPerCategory:{},switchCategory:category=>routes.push(category),switchConfigSubTab:name=>routes.push('config:'+name),headerDragStart:()=>{},headerDblClick:()=>{},ahkCall:(method,payload)=>requests.push({method,...(payload?JSON.parse(payload):{})})});
  const targetMethods={'tog-radar':['ToggleRadar'],'tog-maphack':['ToggleMapHack'],'rf-normal':['SetRadarFilter','normal'],'rf-rare':['SetRadarFilter','rare'],'rf-boss':['SetRadarFilter','boss'],'rf-chests':['SetRadarFilter','chests'],'ef-enemy':['SetEntityFilter','enemy'],'ef-chest':['SetEntityFilter','chest'],'lt-enabled':['SetLootConfig','enabled']};
  for(const id of targetIds)w.document.getElementById(id).addEventListener('change',event=>{const [method,arg]=targetMethods[id];requests.push({method,args:arg?[arg,event.target.checked]:[event.target.checked]});});
  w.eval(translator);
  w.eval(readFileSync(join(root,'ui/master-launcher.js'),'utf8'));
  assert.equal(requests[0].command,'catalog');
  w.masterReceive(catalog);
  w.masterReceive({ok:true,indexPath:'C:\\PoE2\\Bundles2\\_.index.bin',gameRunning:false,backupExists:false});
  return {w,d:w.document,requests,routes};
}

test('main Patches window controls minimize, hide to tray and open settings, including while busy',()=>{
  const {d,requests,routes}=setup();
  d.getElementById('master-apply').click();
  for(const id of ['master-minimize','master-tray','master-settings','master-close'])assert.equal(d.getElementById(id).disabled,false);
  d.getElementById('master-minimize').click();
  d.getElementById('master-tray').click();
  d.getElementById('master-settings').click();
  d.getElementById('master-close').click();
  assert.deepEqual(requests.filter(r=>['WinMinimize','WinHideToTray'].includes(r.method)).map(r=>r.method),['WinMinimize','WinHideToTray']);
  assert.equal(requests.filter(r=>r.method==='WinClose').length,1);
  assert.equal(routes.at(-1),'config');
  assert.equal(d.body.classList.contains('master-home'),false);
  assert.equal(d.body.classList.contains('master-game-theme'),true);
});

test('all options start disabled and navigation never applies patches',()=>{
  const {d,requests,routes}=setup();
  assert.equal(d.querySelectorAll('.master-card input:checked').length,0);
  assert.equal(d.querySelectorAll('.master-card').length,catalog.patches.length);
  assert.equal(d.getElementById('master-apply').textContent,'Aplicar 0 patches');
  assert.equal(d.getElementById('master-advanced').textContent,'Automação');
  assert.equal(d.querySelector('.master-brand img').getAttribute('src'),'master-icon.svg');
  assert.equal(d.querySelector('[data-patch="camera"]').dataset.state,'clean');
  assert.equal(d.querySelector('[data-patch="camera"] .master-module-state').dataset.state,'clean');
  const descriptions={
    minimap:'Revela todo o minimapa desde o início',
    'color-mods':'Colorir modificadores de mapas por grupo',
    'monster-icons':'Exibe monstros no minimapa',
    'monster-hp':'Exibe a barra de vida de todos os monstros',
    'compact-mod-lines':'Adapta os rótulos de afixos e compacta o nível dos itens (cliente em inglês).',
    environment:'Remove neblina, chuva, nuvens e efeitos climáticos',light:'Remove luz do sol, do personagem e reflexos',
    shadow:'Remove as sombras','post-process':'Remove bordas escuras, desfoque e tela acinzentada',
    delirium:'Remove a neblina e as cinzas do Delirium',corpse:'Cadáveres desaparecem um segundo após a morte',
    'loading-screen':'Remove imagem e dica da tela de carregamento',particles:'Remove os efeitos de partículas',
    effects:'Remove efeitos de habilidades, bônus e monstros',mtx:'Remove os efeitos cosméticos da loja',
    'black-screen':'Tela preta no jogo; opção experimental',
    'skill-sounds':'Reduz sons selecionados; mantém música, diálogos, inicialização e sons protegidos.',
    'monster-sounds':'Reduz sons selecionados; mantém música, diálogos, inicialização e sons protegidos.',
    'disable-sounds':'Reduz sons selecionados; mantém música, diálogos, inicialização e sons protegidos.',
  };
  for(const [id,description] of Object.entries(descriptions))assert.equal(d.querySelector(`[data-patch="${id}"] p`)?.textContent,description,id);
  d.getElementById('master-advanced').click();
  assert.ok(d.body.classList.contains('master-game-theme'));
  assert.deepEqual(routes.slice(-2),['config','config:automation']);
  d.getElementById('master-return').click();
  assert.ok(!d.body.classList.contains('master-game-theme'));
  assert.equal(requests.filter(r=>r.command==='apply'||r.method==='MasterEnableMonitor').length,0);
  assert.equal(requests.filter(r=>r.method==='StartGame'||r.method==='OpenUrl').length,0);
});

test('camera selection produces typed settings only on Apply',()=>{
  const {d,requests}=setup();
  const toggle=d.querySelector('[data-patch="camera"] input');toggle.click();
  const zoom=d.querySelector('#master-details input[type="number"]');zoom.value='10';
  assert.equal(requests.filter(r=>r.command==='apply').length,0);
  d.getElementById('master-apply').click();
  const apply=requests.find(r=>r.command==='apply');
  assert.deepEqual(apply.patches,[{id:'camera',settings:{zoom:10}}]);
  assert.equal(typeof apply.patches[0].settings.zoom,'number');
});

test('invalid zoom blocks Apply before bridge request',()=>{
  const {d,requests}=setup();d.querySelector('[data-patch="camera"] input').click();
  d.querySelector('#master-details input[type="number"]').value='11';d.getElementById('master-apply').click();
  assert.equal(requests.filter(r=>r.command==='apply').length,0);
  assert.match(d.getElementById('master-status').textContent,/Falha no módulo.*campo.*Zoom/);
});

test('stored applied settings require explicit load and retain disabled startup',()=>{
  const {w,d}=setup();w.masterReceive({ok:true,indexPath:'index',backupExists:true,applied:{completedUtc:'today',patches:[{id:'camera',settings:{zoom:7}}]}});
  assert.equal(d.querySelectorAll('.master-card input:checked').length,0);
  d.getElementById('master-load-applied').click();
  assert.equal(d.querySelectorAll('.master-card input:checked').length,1);
  assert.equal(d.querySelector('#master-details input[type="number"]').value,'7');
});

test('presets change selection without writing and can reset everything',()=>{
  const {d,requests}=setup();d.getElementById('master-preset').value='performance';d.getElementById('master-load-preset').click();
  assert.ok(d.querySelectorAll('.master-card input:checked').length>4);
  assert.equal(requests.filter(r=>r.command==='apply').length,0);
  d.getElementById('master-preset').value='none';d.getElementById('master-load-preset').click();
  assert.equal(d.querySelectorAll('.master-card input:checked').length,0);
});

test('monitor starts only through its explicit button',()=>{
  const {d,requests}=setup();assert.equal(requests.filter(r=>r.method==='MasterEnableMonitor').length,0);
  d.getElementById('master-monitor').click();assert.equal(requests.filter(r=>r.method==='MasterEnableMonitor').length,1);
});

test('game panel starts the read-only radar preset, reports map readiness and keeps quick filters independent',()=>{
  const {w,d,requests}=setup();
  const header={poeRunning:true,isConnected:false,connected:false,paused:false,radarEnabled:false,mapHack:false,radar:{normal:false,rare:false,boss:false,chests:false},entityFilter:{enemy:false,chest:false},loot:{enabled:false}};
  assert.match(d.getElementById('master-live-status').textContent,/Desligado/);
  d.getElementById('master-live-enable').click();
  assert.equal(requests.filter(r=>r.method==='MasterEnableMonitor').length,1);
  for(const method of ['ToggleRadar','ToggleMapHack'])assert.equal(requests.filter(r=>r.method===method).length,1,method);
  for(const group of ['enemy','chest'])assert.ok(requests.some(r=>r.method==='SetEntityFilter'&&r.args[0]===group&&r.args[1]===true),group);
  for(const filter of ['normal','rare','boss','chests'])assert.ok(requests.some(r=>r.method==='SetRadarFilter'&&r.args[0]===filter&&r.args[1]===true),filter);
  assert.ok(requests.some(r=>r.method==='SetLootConfig'&&r.args[0]==='enabled'&&r.args[1]===true));
  w.masterSyncQuickToggles(header);
  assert.match(d.getElementById('master-live-status').textContent,/aguardando conexão/);
  Object.assign(header,{isConnected:true,connected:true,radarEnabled:true,mapHack:true,radar:{normal:true,rare:true,boss:true,chests:true},entityFilter:{enemy:true,chest:true},loot:{enabled:true}});
  w.masterSyncQuickToggles(header);
  w.masterUpdateOverlayState({allowed:false,largeMapOpen:false,hideReason:''});
  assert.match(d.getElementById('master-live-hint').textContent,/Pressione Tab/);

  d.querySelector('[data-master-quick="chests"]').click();
  d.querySelector('[data-master-quick="enemies"]').click();
  d.querySelector('[data-master-quick="loot"]').click();
  d.querySelector('[data-master-quick="map"]').click();
  assert.ok(requests.some(r=>r.method==='SetRadarFilter'&&r.args[0]==='chests'&&r.args[1]===false));
  assert.ok(requests.some(r=>r.method==='SetLootConfig'&&r.args[0]==='enabled'&&r.args[1]===false));
  assert.equal(requests.filter(r=>r.method==='ToggleMapHack').length,2);
  d.getElementById('ef-enemy').checked=false;
  d.querySelector('[data-master-quick="enemies"]').click();
  assert.ok(requests.some(r=>r.method==='SetEntityFilter'&&r.args[0]==='enemy'&&r.args[1]===true));
});

test('successful Apply immediately updates the explicitly loadable selection',()=>{
  const {w,d,requests}=setup();d.querySelector('[data-patch="camera"] input').click();
  d.querySelector('#master-details input[type="number"]').value='9';d.getElementById('master-apply').click();
  const applied=requests.find(r=>r.command==='apply').patches;
  w.masterReceive({ok:true,command:'apply',filesWritten:1,filesRestored:0,applied:{completedUtc:'today',patches:applied}});
  d.querySelector('[data-patch="camera"] input').click();d.querySelector('#master-details input[type="number"]').value='2';
  d.getElementById('master-load-applied').click();
  assert.equal(d.querySelector('[data-patch="camera"] input').checked,true);
  assert.equal(d.querySelector('#master-details input[type="number"]').value,'9');
});

test('module cards turn red when edited, green after confirmed apply, and red again after another edit',()=>{
  const {w,d,requests}=setup();const card=d.querySelector('[data-patch="camera"]');const toggle=card.querySelector('input');
  assert.equal(card.dataset.state,'clean');toggle.click();assert.equal(card.dataset.state,'dirty');
  const zoom=d.querySelector('#master-details input[type="number"]');zoom.value='9';zoom.dispatchEvent(new w.Event('input',{bubbles:true}));
  d.getElementById('master-apply').click();const sent=requests.find(r=>r.command==='apply');
  w.masterReceive({ok:true,command:'apply',filesWritten:1,filesRestored:0,modules:[{id:'camera',status:'success',message:'Patch aplicado.'}],applied:{patches:sent.patches}});
  assert.equal(card.dataset.state,'applied');
  zoom.value='8';zoom.dispatchEvent(new w.Event('input',{bubbles:true}));
  assert.equal(card.dataset.state,'dirty');assert.match(card.querySelector('.master-module-state').textContent,/Alteração pendente/);
});

test('apply locks settings and baselines only the submitted selection',()=>{
  const {w,d,requests}=setup();const card=d.querySelector('[data-patch="camera"]');
  card.querySelector('input[type="checkbox"]').click();const zoom=d.querySelector('#master-details input[type="number"]');zoom.value='2.4';
  d.getElementById('master-apply').click();const sent=requests.find(r=>r.command==='apply').patches;
  assert.equal(card.querySelector('input[type="checkbox"]').disabled,true);assert.equal(zoom.disabled,true);
  zoom.value='5';
  w.masterReceive({ok:true,command:'apply',filesWritten:1,filesRestored:0,modules:[{id:'camera',status:'success',message:'Patch aplicado.'}],applied:{patches:sent}});
  assert.equal(zoom.disabled,false);assert.equal(card.dataset.state,'dirty');
});

test('stored notFound modules remain yellow after migrated resume and loading applied settings',()=>{
  const {w,d}=setup();const applied={patches:[{id:'camera',settings:{zoom:2.4}}],result:{notFound:['camera']}};
  w.masterReceive({ok:true,indexPath:'index',backupExists:true,applied},true);
  const card=d.querySelector('[data-patch="camera"]');
  assert.equal(card.dataset.state,'warning');assert.match(card.querySelector('.master-module-state').textContent,/Atenção/);
  d.getElementById('master-load-applied').click();
  assert.equal(card.dataset.state,'warning');
});

test('failed module is yellow, unconfirmed modules are visible, and Logs opens the safe text viewer',()=>{
  const {w,d,requests}=setup();d.querySelector('[data-patch="camera"] input').click();d.getElementById('master-apply').click();
  w.masterReceive({ok:false,status:'error',error:'transform exploded',failedModule:'camera',modules:[
    {id:'camera',status:'error',message:'transform exploded'},{id:'minimap',status:'aborted',message:'Não confirmado.'}]});
  assert.equal(d.querySelector('[data-patch="camera"]').dataset.state,'failure');
  assert.equal(d.querySelector('[data-patch="minimap"]').dataset.state,'aborted');
  assert.match(d.getElementById('master-status').textContent,/módulo "Câmera"/);
  assert.equal(d.querySelectorAll('.master-module-result').length,2);
  d.getElementById('master-logs').click();assert.equal(requests.at(-1).method,'MasterLogs');
  w.masterLogsReceive({ok:true,logs:'{"level":"error","moduleId":"camera","message":"transform exploded"}'});
  assert.match(d.getElementById('master-log-content').textContent,/\[ERROR\] \[Câmera\]/);
  assert.match(d.getElementById('master-log-content').textContent,/transform exploded/);
  assert.equal(d.getElementById('master-logs-dialog').hasAttribute('open'),true);
});

test('live progress updates module and overall status without applying via the UI itself',()=>{
  const {w,d,requests}=setup();w.masterProgress({status:'running',message:'Analisando arquivos',currentModuleId:'camera',completed:2,total:8,modules:[{id:'camera',status:'running',message:'Aplicando'}]});
  assert.equal(d.getElementById('master-operation-status').dataset.state,'running');
  assert.match(d.getElementById('master-operation-status').textContent,/2\/8/);
  assert.equal(d.querySelector('[data-patch="camera"]').dataset.state,'running');
  assert.equal(requests.filter(r=>r.command==='apply').length,0);
});

test('backend failure without module results clears running cards as unconfirmed',()=>{
  const {w,d}=setup();const card=d.querySelector('[data-patch="camera"]');card.querySelector('input').click();d.getElementById('master-apply').click();
  w.masterProgress({status:'running',message:'Aplicando',currentModuleId:'camera',modules:[{id:'camera',status:'running',message:'Aplicando'}]});
  assert.equal(card.dataset.state,'running');
  w.masterReceive({ok:false,error:'Backend failed: process exited'});
  assert.equal(d.getElementById('master-operation-status').dataset.state,'error');
  assert.equal(card.dataset.state,'aborted');assert.equal(d.querySelector('.master-module-result').dataset.state,'aborted');
  assert.match(card.querySelector('.master-module-state').textContent,/Não confirmado/);
});

test('backend failure during a selection change also marks previously applied modules unconfirmed',()=>{
  const {w,d}=setup();w.masterReceive({ok:true,indexPath:'index',applied:{patches:[{id:'camera',settings:{zoom:2.4}}]}},true);
  const camera=d.querySelector('[data-patch="camera"]');camera.querySelector('input').click();
  const minimap=d.querySelector('[data-patch="minimap"]');minimap.querySelector('input').click();
  d.getElementById('master-apply').click();w.masterReceive({ok:false,error:'Backend failed: process exited'});
  assert.equal(camera.dataset.state,'aborted');assert.equal(minimap.dataset.state,'aborted');
  assert.equal(d.querySelectorAll('.master-module-result[data-state="aborted"]').length,2);
});

test('non-patch backend failure does not alter previously applied module states',()=>{
  const {w,d}=setup();w.masterReceive({ok:true,indexPath:'index',applied:{patches:[{id:'camera',settings:{zoom:2.4}}]}},true);
  const card=d.querySelector('[data-patch="camera"]');assert.equal(card.dataset.state,'applied');
  d.getElementById('master-check').click();w.masterReceive({ok:false,error:'Status lookup failed'});
  assert.equal(card.dataset.state,'applied');assert.equal(d.querySelectorAll('.master-module-result').length,0);
});

test('interrupted operation without backup requires verified-original acknowledgement',()=>{
  const {w,d,requests}=setup();w.masterReceive({ok:true,indexPath:'index',interrupted:true,backupExists:false});
  assert.equal(d.getElementById('master-recovery').hidden,false);
  d.getElementById('master-recover').click();assert.equal(requests.filter(r=>r.command==='recover').length,0);
  d.getElementById('master-verified').click();d.getElementById('master-recover').click();
  assert.equal(requests.find(r=>r.command==='recover').verifiedOriginals,true);
  w.masterReceive({ok:true,command:'recover'});assert.equal(d.getElementById('master-recovery').hidden,true);
  assert.match(d.getElementById('master-status').textContent,/não restaurou nem aplicou/);
});

test('monitor activation never claims a connected game',()=>{
  const {w,d}=setup();w.masterMonitorEnabled();
  assert.equal(d.getElementById('master-monitor').textContent,'Monitor ativado');
  assert.doesNotMatch(d.getElementById('master-status').textContent,/Monitor conectado/);
});

test('explicit migrated mode loads applied choices without writing or starting monitor',()=>{
  const {w,d,requests}=setup();w.masterReceive({ok:true,indexPath:'index',applied:{patches:[{id:'camera',settings:{zoom:2.4}}]}},true);
  assert.equal(d.querySelector('[data-patch="camera"] input').checked,true);
  assert.equal(d.querySelector('[data-patch="camera"]').dataset.state,'applied');
  assert.equal(d.getElementById('master-load-migrated').hidden,false);
  assert.equal(requests.filter(r=>r.command==='apply'||r.method==='MasterEnableMonitor').length,0);
  d.getElementById('master-load-migrated').click();assert.equal(requests.at(-1).command,'migration-profile');
  w.masterReceive({ok:true,migrationProfile:{patches:[{id:'minimap',settings:{reveal:0.75}}]}},true);
  assert.equal(d.querySelector('[data-patch="camera"] input').checked,false);
  assert.equal(d.querySelector('[data-patch="minimap"] input').checked,true);
  assert.equal(requests.filter(r=>r.command==='apply').length,0);
});
