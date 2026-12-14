/* One shell for Redux/tiny patches and PoEformance. New selections are OFF.
 * Game writes and live monitoring require separate, explicit actions. */
(() => {
  'use strict';
  document.body.classList.add('poe2-master-theme');
  const $=id=>document.getElementById(id);
  const state={catalog:[],views:new Map(),busy:false,selected:null,loaded:false,applied:null,monitor:false,profileSelectionLoaded:false,baseline:new Map(),baselineReady:false,lastApplied:new Set(),outcomes:new Map(),pendingSelection:new Map(),pendingCommand:null,liveHeader:null};
  const names={operation:'Operação',camera:'Câmera',minimap:'Minimapa','color-mods':'Cores dos modificadores','monster-icons':'Ícones dos monstros','monster-hp':'Barras de vida','atlas-fog':'Névoa do Atlas',environment:'Ambiente',light:'Iluminação',shadow:'Sombras','post-process':'Filtros de tela',delirium:'Delirium',corpse:'Cadáveres',particles:'Partículas',effects:'Efeitos',mtx:'Cosméticos MTX','loading-screen':'Tela de carregamento','black-screen':'Cenário oculto','skill-sounds':'Sons de habilidades','monster-sounds':'Sons dos monstros','disable-sounds':'Sons de efeitos','compact-mod-lines':'Descrições compactas'};
  const groups=[{title:'MAPA E INTERFACE',ids:['camera','minimap','color-mods','monster-icons','monster-hp','atlas-fog','compact-mod-lines']},{title:'CENÁRIO',ids:['environment','light','shadow','post-process','delirium','corpse','loading-screen']},{title:'EFEITOS E ÁUDIO',ids:['particles','effects','mtx','black-screen','skill-sounds','monster-sounds','disable-sounds']}];
  const profiles={none:[],minimal:['minimap','atlas-fog','color-mods','monster-hp'],clarity:['minimap','atlas-fog','monster-hp','environment','post-process'],balanced:['minimap','atlas-fog','monster-hp','environment','post-process','delirium','effects','mtx'],performance:['minimap','atlas-fog','monster-hp','environment','post-process','delirium','effects','mtx','particles','shadow','light']};
  const liveSetup=document.createElement('section');liveSetup.id='master-live-setup';liveSetup.className='master-live-setup';liveSetup.setAttribute('aria-label','Radar e rastreamento');
  liveSetup.innerHTML=`<div class="master-live-head"><div class="master-live-copy"><strong>Radar e rastreamento</strong><span id="master-live-status" role="status" aria-live="polite">Desligado. Iniciar ativa a leitura e os filtros de mapa, inimigos, chefes, baús e saques.</span><span id="master-live-hint">Para ver marcadores, entre em uma área de combate e pressione Tab para abrir o mapa grande. Em cidade/refúgio, o radar fica oculto. Combate automático e poções ficam desligados.</span></div><button id="master-live-enable" type="button">Iniciar radar + rastreamento</button></div><details class="master-live-options"><summary>Ajustes rápidos</summary><div class="master-live-toggles"><label><input type="checkbox" data-master-quick="radar" disabled> Radar</label><label title="Contorno de áreas no mapa grande"><input type="checkbox" data-master-quick="map" disabled> Contorno do mapa</label><label><input type="checkbox" data-master-quick="enemies" disabled> Inimigos</label><label><input type="checkbox" data-master-quick="bosses" disabled> Chefes</label><label><input type="checkbox" data-master-quick="chests" disabled> Baús</label><label><input type="checkbox" data-master-quick="loot" disabled> Rastreador de saques</label></div></details>`;
  $('topbar').after(liveSetup);

  const nav=document.createElement('div');nav.className='cat';nav.dataset.cat='launcher';nav.innerHTML='<span class="nav-label">Launcher</span>';nav.onclick=home;
  $('cat-bar-left').prepend(nav);tabCategory.launcher='launcher';lastTabPerCategory.launcher='launcher';
  const back=document.createElement('button');back.id='master-return';back.textContent='← Patches · PoE2 Master';back.onclick=home;document.body.insertBefore(back,$('topbar'));
  const panel=document.createElement('div');panel.id='panel-launcher';panel.className='tab-panel';
  panel.innerHTML=`<div class="master-top"><span class="master-brand master-drag-handle" title="Arraste para mover; dê duplo clique para maximizar"><img src="master-icon.svg" alt="">PoE2 Master</span><input id="master-path" aria-label="Índice do jogo" placeholder="Path of Exile 2 / Bundles2 / _.index.bin"><button id="master-browse">Selecionar</button><button id="master-check">Status</button><button id="master-advanced" title="Radar, alertas e lucro nesta mesma janela">Automation</button><div class="master-window-actions" aria-label="Controles da janela"><button id="master-minimize" title="Minimizar para a barra de tarefas" aria-label="Minimizar para a barra de tarefas"><span aria-hidden="true">−</span> Minimizar</button><button id="master-maximize" title="Maximizar janela" aria-label="Maximizar janela"><span aria-hidden="true">□</span></button><button id="master-tray" title="Ocultar na bandeja do sistema" aria-label="Ocultar na bandeja do sistema"><span aria-hidden="true">▾</span> Bandeja</button><button id="master-settings" title="Abrir configurações" aria-label="Abrir configurações"><span aria-hidden="true">⚙</span> Configurações</button></div><button id="master-close" title="Fechar" aria-label="Fechar">×</button></div>
    <div class="master-bar"><select id="master-preset" aria-label="Preset"><option value="none">Tudo desabilitado</option><option value="minimal">Mapa e interface</option><option value="clarity">Clareza · experimental</option><option value="balanced">Equilibrado · experimental</option><option value="performance">Desempenho · experimental</option></select><button id="master-load-preset">Selecionar preset</button><button id="master-load-applied">Carregar seleção aplicada</button><button id="master-load-migrated" hidden>Perfil migrado completo</button><span class="master-caption">Mapa · desempenho · radar · alertas</span></div>
    <div class="master-workspace"><div id="master-cards"></div><aside id="master-details"><h3>Escolha uma opção</h3><p>Todas começam desligadas. Selecione um cartão para ajustar seus detalhes.</p><p>Marcar opções não altera o jogo. Aplicar grava os patches selecionados e restaura os anteriormente aplicados que foram desmarcados.</p><p class="master-warning">Aguarde o teste de estabilidade antes de ativar automações de vida/mana.</p></aside></div>
    <div id="master-recovery" hidden><label><input id="master-verified" type="checkbox"> Verifiquei os arquivos na Steam e confirmei os originais.</label> <button id="master-recover">Liberar após verificação</button><span class="master-warning"> Apenas libera o marcador; não restaura arquivos.</span></div>
    <div class="master-bottom"><div id="master-status" role="status" aria-live="polite">Carregando catálogo. Nenhuma gravação iniciada.</div><button id="master-monitor">Ativar monitor</button><button id="master-restore">Restaurar original</button><button id="master-apply">Aplicar 0 patches</button><button id="master-launch">Abrir jogo</button></div>
    <section id="master-operation-console" aria-label="Andamento e resultado dos patches"><div class="master-operation-head"><div id="master-operation-status" role="status" aria-live="polite">Sem operações de patch nesta sessão.</div><button id="master-logs" aria-haspopup="dialog">Logs</button></div><div id="master-module-results" aria-live="polite"></div></section>
    <dialog id="master-logs-dialog" aria-labelledby="master-logs-title"><div class="master-log-head"><h2 id="master-logs-title">Logs da operação</h2><button id="master-logs-close" aria-label="Fechar logs">Fechar</button></div><pre id="master-log-content">Nenhum log carregado.</pre></dialog>`;
  $('content').append(panel);
  panel.querySelector('.master-top').onmousedown=headerDragStart;
  panel.querySelector('.master-top').ondblclick=headerDblClick;
  function el(tag,text,parent){const n=document.createElement(tag);if(text)n.textContent=text;if(parent)parent.append(n);return n;}
  function message(text){$('master-status').textContent=text;}
  function busy(value){state.busy=value;panel.querySelectorAll('button').forEach(b=>b.disabled=value&&!['master-logs','master-logs-close','master-minimize','master-maximize','master-tray','master-settings','master-close'].includes(b.id));panel.querySelectorAll('input,select,textarea').forEach(control=>control.disabled=value);}
  function home(){document.body.classList.remove('master-game-theme');document.body.classList.add('master-home');switchCategory('launcher');if(!state.loaded&&!state.busy)send('catalog');}
  function send(command){
    if(state.busy)return;
    if(command!=='browse')busy(true);
    message(command==='catalog'?'Carregando opções…':'Executando '+command+'…');
    if(command==='apply'||command==='restore'){state.pendingCommand=command;state.pendingSelection=currentById();state.outcomes.clear();renderOperation({status:'running',message:command==='apply'?'Preparando os patches…':'Restaurando os arquivos originais.',modules:[]});}
    ahkCall('MasterCommand',JSON.stringify({command,indexPath:$('master-path').value.trim(),patches:selection(),verifiedOriginals:command==='recover'&&$('master-verified').checked}));
  }
  function field(view,parent,text,key,value,type='text',min,max,step){
    const label=el('label',text,parent),input=el('input','',label);input.type=type;input.value=value;input.dataset.setting=key;
    if(min!==undefined)input.min=min;if(max!==undefined)input.max=max;if(step!==undefined)input.step='any';
    view.fields.set(key,input);return input;
  }
  function check(parent,text,checked){const label=el('label','',parent);label.className='master-switch';const input=el('input','',label);input.type='checkbox';input.checked=checked;label.append(document.createTextNode(text));return input;}
  function canonical(value){if(value===undefined)return null;if(Array.isArray(value))return value.map(canonical);if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]));return value;}
  function currentById(){return new Map(selection().map(item=>[item.id,canonical(item)]));}
  function captureBaseline(appliedIds=[],snapshot=currentById()){state.baseline=new Map(snapshot);state.baselineReady=true;state.lastApplied=new Set(appliedIds);refreshStatuses();}
  function confirmedAppliedIds(record){const notFound=new Set(record?.result?.notFound||[]);return (record?.patches||[]).filter(p=>!notFound.has(p.id)).map(p=>p.id);}
  function restoreRecordedWarnings(record,snapshot=currentById()){
    for(const id of record?.result?.notFound||[])state.outcomes.set(id,{status:'warning',message:'Nenhuma correspondência no jogo; o patch não foi confirmado.',snapshot:snapshot.get(id)??null});
  }
  function unconfirmedModules(result){
    if(!['apply','restore'].includes(state.pendingCommand))return [];
    const appliedIds=(state.applied?.patches||[]).map(p=>p.id);
    const ids=state.pendingCommand==='restore'?appliedIds:[...new Set([...state.pendingSelection.keys(),...appliedIds])];
    const modules=ids.map(id=>({id,status:result.failedModule===id?'error':'aborted',message:result.failedModule===id?(result.error||'Falha neste módulo.'):'Resultado deste módulo não confirmado.'}));
    if(result.failedModule&&!ids.includes(result.failedModule))modules.unshift({id:result.failedModule,status:'error',message:result.error||'Falha na operação.'});
    return modules;
  }
  const statusText={clean:'● Sem mudanças',dirty:'● Alteração pendente',applied:'● Aplicado',failure:'● Falha',warning:'● Atenção',aborted:'● Não confirmado',running:'… Aplicando'};
  function moduleState(id,current){
    const same=JSON.stringify(current??null)===JSON.stringify(state.baseline.get(id)??null);
    const outcome=state.outcomes.get(id);
    const operationState=['error','warning','aborted','running'].includes(outcome?.status);
    const outcomeSnapshot=outcome?.snapshot??state.pendingSelection.get(id)??null;
    if(operationState&&JSON.stringify(current??null)===JSON.stringify(outcomeSnapshot))return ({error:'failure',warning:'warning',aborted:'aborted',running:'running'})[outcome.status];
    if(!same)return 'dirty';
    return current&&state.lastApplied.has(id)?'applied':'clean';
  }
  function refreshStatuses(){
    if(!state.baselineReady)return;
    const current=currentById();
    for(const [id,v]of state.views){const status=moduleState(id,current.get(id));const chip=v.stateChip;v.card.dataset.state=status;chip.textContent=statusText[status];chip.dataset.state=status;
      const outcome=state.outcomes.get(id);const detail=outcome?.message||({clean:'Sem alterações desde a última aplicação.',dirty:'Configuração alterada; ainda não aplicada.',applied:'Patch aplicado com sucesso.',failure:'A aplicação falhou neste módulo.',warning:'O patch não encontrou uma correspondência no jogo.',aborted:'O resultado deste módulo não foi confirmado.',running:'O módulo está sendo processado.'}[status]);
      chip.title=detail;chip.setAttribute('aria-label',names[id]+': '+detail);v.toggle.setAttribute('aria-label',names[id]+'. '+statusText[status].replace(/^\S+\s/,''));
    }
    updateActionStates();
  }
  function updateActionStates(){
    const actionIds=['master-apply','master-restore'];
    let aggregate='clean';
    if(state.busy&&['apply','restore'].includes(state.pendingCommand))aggregate='running';
    else{
      const statuses=[...state.views].map(([id,v])=>moduleState(id,currentById().get(id)));
      if(statuses.some(s=>['failure','warning','aborted'].includes(s)))aggregate='failure';
      else if(statuses.includes('dirty'))aggregate='dirty';
      else if(statuses.includes('applied')||confirmedAppliedIds(state.applied).length>0)aggregate='applied';
    }
    const descriptions={clean:'Sem alterações',dirty:'Há alterações não aplicadas',applied:'Alterações aplicadas com sucesso',failure:'A operação falhou ou precisa de confirmação',running:'Operação em andamento'};
    for(const id of actionIds){const button=$(id);button.dataset.state=aggregate;button.title=descriptions[aggregate];button.setAttribute('aria-label',button.textContent+'. '+descriptions[aggregate]);}
    const monitor=$('master-monitor');const monitorState=state.monitor?'applied':'clean';monitor.dataset.state=monitorState;
    monitor.title=state.monitor?'Monitor ativado':'Monitor desativado';monitor.setAttribute('aria-label',monitor.textContent+'. '+monitor.title);
    const launch=$('master-launch');launch.dataset.state='clean';launch.title='Abrir Path of Exile 2';
  }
  function count(){const amount=[...state.views.values()].filter(v=>v.toggle.checked).length;$('master-apply').textContent='Aplicar '+amount+' patches';refreshStatuses();}
  function renderOperation(result){
    const status=result.status||'running';const prefix={running:'Em andamento',success:'Concluído com sucesso',warning:'Concluído com alertas',error:'Falha na operação'}[status]||status;
    $('master-operation-status').textContent=(result.message||result.summary||prefix)+(result.currentModuleId?' · '+(names[result.currentModuleId]||result.currentModuleId):'')+(result.total>0?' · '+result.completed+'/'+result.total:'');
    $('master-operation-status').dataset.state=status;
    const list=$('master-module-results');list.replaceChildren();
    for(const item of result.modules||[]){const row=el('div','',list);row.className='master-module-result';row.dataset.state=item.status||'pending';
      el('strong',names[item.id]||item.id,row);el('span',item.message||item.status||'Aguardando',row);if(item.status){const snapshot=Object.hasOwn(item,'snapshot')?item.snapshot:state.pendingSelection.get(item.id)??null;state.outcomes.set(item.id,{status:item.status,message:item.message||'',snapshot});}}
    refreshStatuses();
  }
  const liveQuickTargets={radar:['tog-radar'],map:['tog-maphack'],enemies:['ef-enemy','rf-normal','rf-rare'],bosses:['ef-enemy','rf-boss'],chests:['ef-chest','rf-chests'],loot:['lt-enabled']};
  const liveTarget=id=>document.getElementById(id);
  const liveChecked=id=>!!liveTarget(id)?.checked;
  const setLiveTarget=(id,enabled)=>{const target=liveTarget(id);if(target&&target.checked!==enabled)target.click();};
  const quickIsEnabled={
    radar:()=>liveChecked('tog-radar'),map:()=>liveChecked('tog-maphack'),
    enemies:()=>liveChecked('ef-enemy')&&liveChecked('rf-normal')&&liveChecked('rf-rare'),
    bosses:()=>liveChecked('ef-enemy')&&liveChecked('rf-boss'),
    chests:()=>liveChecked('ef-chest')&&liveChecked('rf-chests'),loot:()=>liveChecked('lt-enabled')
  };
  function syncLiveQuick(header){
    state.liveConfigReady=true;
    for(const [key,ids] of Object.entries(liveQuickTargets)){
      const quick=liveSetup.querySelector(`[data-master-quick="${key}"]`),targets=ids.map(id=>document.getElementById(id)).filter(Boolean);
      if(!quick||!targets.length)continue;
      const selected=targets.map(input=>input.checked);quick.checked=quickIsEnabled[key]();quick.indeterminate=!quick.checked&&selected.some(Boolean);quick.disabled=false;
    }
    state.liveHeader=header;
    if(header.isConnected===true||header.isConnected==='true'||header.connected===true||header.connected==='true')state.monitor=true;
    updateLiveSetup();
  }
  function updateLiveSetup(overlay){
    const status=$('master-live-status'),hint=$('master-live-hint'),button=$('master-live-enable'),header=state.liveHeader||{};
    const connected=header.isConnected===true||header.isConnected==='true'||header.connected===true||header.connected==='true';
    const running=header.poeRunning===true||header.poeRunning==='true';
    const paused=header.paused===true||header.paused==='true';
    let label,help,stateName;
    if(!state.monitor){label='Radar e rastreamento desligados';help='Iniciar liga o monitor de leitura, o radar, os filtros de inimigos/chefes/baús e o rastreador de saques. Isso não envia comandos ao personagem nem liga combate automático ou poções.';stateName='off';}
    else if(paused){label='Leitura pausada';help='Retome a leitura para voltar a atualizar as entidades e o mapa.';stateName='paused';}
    else if(!running){label='Monitor ativo · aguardando o PoE2';help='Abra o jogo e entre com um personagem. A conexão e os dados aparecem aqui automaticamente.';stateName='waiting';}
    else if(!connected){label='PoE2 aberto · aguardando conexão';help='Entre com um personagem e aguarde o leitor conectar. Se continuar assim, abra Diagnóstico.';stateName='waiting';}
    else{label='Conectado ao PoE2';help='Dados recebidos. O radar aparece no mapa grande (Tab), durante uma área de combate e com o jogo em primeiro plano.';stateName='connected';}
    if(overlay&&connected){
      const reason=String(overlay.hideReason||'');
      if(header.radarEnabled===false||header.radarEnabled==='false'){help='Conectado, mas o radar está desligado. Ative Radar nos ajustes rápidos.';}
      else if(overlay.isTown||overlay.isHideout||reason==='town-hideout'){help='Conectado. Em cidade/refúgio, os marcadores de combate ficam ocultos.';}
      else if(reason.startsWith('not-ingame')){help='Conectado. Entre com o personagem em uma área de jogo.';}
      else if(reason==='dead'){help='Conectado. Os marcadores reaparecem quando o personagem estiver vivo.';}
      else if(reason.startsWith('panel-open')||reason==='chat-active'){help='Feche o chat e os painéis do jogo para exibir o radar.';}
      else if(reason==='not-foreground'){help='Traga o PoE2 para primeiro plano para exibir os marcadores.';}
      else if(overlay.allowed===true){help='Radar disponível. Abra uma área de combate; os alvos compatíveis aparecem no mapa grande.';stateName='connected';}
      else if(overlay.largeMapOpen===false){help='Pressione Tab para abrir o mapa grande. Os marcadores de inimigos, chefes e baús são desenhados nele.';}
      else if(reason==='no-player'||reason==='no-snapshot'){help='Aguardando uma leitura estável do personagem e da área.';}
    }
    status.textContent=label;status.dataset.state=stateName;hint.textContent=help;
    button.disabled=state.monitor&&!paused;
    button.textContent=state.monitor?(paused?'Retomar leitura':'Leitor ativo'):'Iniciar radar + rastreamento';
  }
  window.masterSyncQuickToggles=syncLiveQuick;
  window.masterUpdateOverlayState=overlay=>updateLiveSetup(overlay||{});
  liveSetup.querySelectorAll('[data-master-quick]').forEach(input=>input.addEventListener('change',()=>{
    const on=input.checked;
    switch(input.dataset.masterQuick){
      case 'radar':setLiveTarget('tog-radar',on);break;
      case 'map':setLiveTarget('tog-maphack',on);break;
      case 'enemies':if(on)setLiveTarget('ef-enemy',true);setLiveTarget('rf-normal',on);setLiveTarget('rf-rare',on);break;
      case 'bosses':if(on)setLiveTarget('ef-enemy',true);setLiveTarget('rf-boss',on);break;
      case 'chests':if(on)setLiveTarget('ef-chest',true);setLiveTarget('rf-chests',on);break;
      case 'loot':setLiveTarget('lt-enabled',on);break;
    }
  }));
  $('master-live-enable').onclick=()=>{
    if(state.monitor&&state.liveHeader?.paused){ahkCall('TogglePause');state.liveHeader.paused=false;updateLiveSetup();return;}
    if(state.monitor)return;
    for(const targets of Object.values(liveQuickTargets))for(const id of targets)setLiveTarget(id,true);
    syncLiveQuick(state.liveHeader||{});
    state.monitor=true;updateLiveSetup();ahkCall('MasterEnableMonitor');
  };
  panel.addEventListener('input',e=>{if(e.target.closest('.master-card')||e.target.closest('#master-details'))refreshStatuses();});
  panel.addEventListener('change',e=>{if(e.target.closest('.master-card')||e.target.closest('#master-details'))count();});
  function select(id){
    state.selected=id;for(const [key,v]of state.views){v.card.classList.toggle('selected',key===id);v.details.hidden=key!==id;}
  }
  function render(){
    $('master-cards').replaceChildren();$('master-details').replaceChildren();state.views.clear();
    for(const group of groups){
      const column=el('div','',$('master-cards'));column.className='master-column';el('h3',group.title,column);
      for(const id of group.ids){
        const patch=state.catalog.find(p=>p.id===id);if(!patch)continue;
        const card=el('section','',column);card.className='master-card';card.dataset.patch=id;card.tabIndex=0;
        const label=el('label',names[id]||patch.name,card),toggle=el('input','',label);toggle.type='checkbox';toggle.checked=false;toggle.setAttribute('aria-label',names[id]||patch.name);
        const stateChip=el('span','',card);stateChip.className='master-module-state';
        toggle.onclick=e=>e.stopPropagation();toggle.onchange=count;label.onclick=e=>e.stopPropagation();
        el('p',patch.description,card);el('span',patch.experimental?'Experimental':'Desabilitado por padrão',card).className='master-badge';
        const details=el('div','',$('master-details'));details.hidden=true;el('h3',names[id]||patch.name,details);el('p',patch.description,details);
        if(patch.experimental)el('p','Pode alterar fortemente a imagem. Teste uma opção por vez.',details).className='master-warning';
        const view={card,toggle,details,fields:new Map(),switches:new Map(),icons:new Map(),groups:new Map(),lines:new Map(),kept:null,stateChip};state.views.set(id,view);
        if(id==='camera')field(view,details,'Zoom (1,2–10x)','zoom',2.4,'number',1.2,10,0.1);
        if(id==='minimap'){
          field(view,details,'Revelação (0–1)','reveal',1,'number',0,1,0.01);
          field(view,details,'Cor do chão','walkableColor','#000000','color');field(view,details,'Opacidade chão','walkableOpacity',0.3,'number',0,1,0.01);
          field(view,details,'Cor das paredes','edgeColor','#ffffff','color');field(view,details,'Opacidade paredes','edgeOpacity',0.1,'number',0,1,0.01);
        }
        for(const sw of patch.switches||[]){
          view.switches.set(sw.id,check(details,sw.name,sw.enabled));
          if(sw.icon){const label=el('label','Ícone nativo',details),input=el('input','',label);input.type='text';input.value=sw.icon;input.maxLength=100;input.className='master-icon';view.icons.set(sw.id,input);}
        }
        if(patch.kept){el('p','Pastas/efeitos preservados (uma por linha). Os demais serão reduzidos.',details);view.kept=el('textarea','',details);view.kept.value=patch.kept.join('\n');view.kept.setAttribute('aria-label','Efeitos preservados');}
        if(patch.colorGroups){
          const colors=el('div','',details);colors.className='master-colors';
          for(const group of patch.colorGroups){const label=el('label',group.id,colors),input=el('input','',label);input.type='color';input.value=group.color;view.groups.set(group.id,input);}
          const search=el('input','',details);search.type='search';search.placeholder='Buscar modificador…';search.setAttribute('aria-label','Buscar modificador');
          for(const line of patch.colorLines){
            const row=el('div','',details);row.className='master-modline';const enabled=check(row,line.text,line.choice.enabled),choice=el('select','',row);
            for(const group of patch.colorGroups){const opt=el('option',group.id,choice);opt.value=group.id;}choice.value=line.choice.group;
            view.lines.set(line.key,{row,enabled,choice,text:line.text});
          }
          search.oninput=()=>{for(const line of view.lines.values())line.row.hidden=!line.text.toLowerCase().includes(search.value.toLowerCase());};
        }
        card.onclick=()=>select(id);card.onkeydown=e=>{if(e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();select(id);}};
      }
    }
    select('camera');count();if(!state.baselineReady)captureBaseline();
  }
  function selection(){return [...state.views].filter(([,v])=>v.toggle.checked).map(([id,v])=>{
    const settings={},icons={},patch=state.catalog.find(p=>p.id===id);
    for(const [key,input]of v.fields)settings[key]=input.type==='number'?Number(input.value):input.value;
    if(v.switches.size){settings.off=[];settings.on=[];for(const sw of patch.switches){if(sw.enabled&&!v.switches.get(sw.id).checked)settings.off.push(sw.id);if(!sw.enabled&&v.switches.get(sw.id).checked)settings.on.push(sw.id);}}
    for(const [key,input]of v.icons)icons[key]=input.value.trim();
    if(v.kept){const kept=v.kept.value.split(/\r?\n/).map(s=>s.trim().toLowerCase()).filter(Boolean);settings.keep=kept.filter(k=>!patch.kept.includes(k));settings.dontKeep=patch.kept.filter(k=>!kept.includes(k));}
    if(v.groups.size){settings.groups={};settings.lines={};for(const [key,input]of v.groups)settings.groups[key]=input.value;for(const [key,line]of v.lines)settings.lines[key]={on:line.enabled.checked,group:line.choice.value};}
    return {id,settings:Object.keys(settings).length?settings:undefined,icons:Object.keys(icons).length?icons:undefined};
  });}
  function restoreSelection(saved){
    render();
    for(const s of saved||[]){const v=state.views.get(s.id);if(!v)continue;v.toggle.checked=true;
      for(const [key,input]of v.fields)if(s.settings?.[key]!==undefined)input.value=s.settings[key];
      for(const [key,input]of v.icons)if(s.icons?.[key]!==undefined)input.value=s.icons[key];
      const patch=state.catalog.find(p=>p.id===s.id);for(const sw of patch.switches||[])v.switches.get(sw.id).checked=sw.enabled?!s.settings?.off?.includes(sw.id):!!s.settings?.on?.includes(sw.id);
      if(v.kept)v.kept.value=[...patch.kept.filter(k=>!s.settings?.dontKeep?.includes(k)),...(s.settings?.keep||[])].join('\n');
      for(const [key,input]of v.groups)if(s.settings?.groups?.[key])input.value=s.settings.groups[key];
      for(const [key,line]of v.lines){const value=s.settings?.lines?.[key];if(value){line.enabled.checked=value.on;line.choice.value=value.group;}}
    }count();
  }
  window.masterReceive=(result,resumeProfile=false)=>{
    ahkCall('MasterUiResponse',JSON.stringify(result?.patches?'catalog':result?.indexPath?'status':(result?.command||'other')));
    busy(false);if(!result.ok){const modules=result.modules?.length?result.modules:unconfirmedModules(result);renderOperation({status:result.status||'error',message:result.error||'Falha na operação.',modules});
      state.pendingCommand=null;state.pendingSelection.clear();const failed=names[result.failedModule]||result.failedModule;message((result.failedModule&&result.failedModule!=='operation'?'Falha no módulo "'+failed+'": ':'Falha: ')+(result.error||'sem resultado'));return;}
    if(resumeProfile)$('master-load-migrated').hidden=false;
    if(result.migrationProfile){restoreSelection(result.migrationProfile.patches);message('Perfil completo carregado na seleção. Nenhum arquivo foi alterado; ajustes experimentais exigem Aplicar.');return;}
    if(result.selectedPath!==undefined){if(result.selectedPath){$('master-path').value=result.selectedPath;send('status');}else message('Seleção cancelada.');return;}
    if(result.patches){state.catalog=result.patches;state.loaded=true;render();message('Todas as opções desabilitadas. Nenhum patch aplicado por esta tela.');send('status');return;}
    if(result.indexPath){$('master-path').value=result.indexPath;state.applied=result.applied;$('master-recovery').hidden=!(result.interrupted&&!result.backupExists);$('master-verified').checked=false;
      if(resumeProfile&&result.applied&&!state.profileSelectionLoaded){restoreSelection(result.applied.patches);const snapshot=currentById();state.outcomes.clear();restoreRecordedWarnings(result.applied,snapshot);captureBaseline(confirmedAppliedIds(result.applied),snapshot);state.profileSelectionLoaded=true;}
      message('Jogo '+(result.gameRunning?'aberto':'fechado')+' · Backup '+(result.backupExists?'disponível':'ausente')+(result.applied?'\nÚltima operação: '+result.applied.completedUtc:'\nNenhuma aplicação registrada.')+
        (result.migrationRequired?'\nMigração pendente: restaure os patches no tiny/PoeRedux antes de aplicar aqui.':'')+(result.interrupted?'\nOperação interrompida: restaure antes de aplicar.':''));return;}
    if(result.command==='recover'){state.applied=null;$('master-recovery').hidden=true;message('Marcador liberado após sua confirmação dos originais. Esta ação não restaurou nem aplicou patches.');return;}
    if(result.applied)state.applied=result.applied;
    if(result.modules)renderOperation({status:result.status||'success',message:result.command==='restore'?'Restauração concluída.':'Aplicação concluída.',modules:result.modules});
    message((result.command==='restore'?'Original restaurado.':'Aplicação concluída.')+'\nGravados: '+result.filesWritten+' · Restaurados: '+result.filesRestored+(result.notFound?.length?'\nNão validados: '+result.notFound.join(', '):'')+(result.notes?.length?'\n'+result.notes.join('\n'):''));
    if(result.command==='restore'){state.applied=null;state.outcomes.clear();state.lastApplied.clear();state.baselineReady=false;render();}
    else if(result.command==='apply'){
      if(!result.modules?.length)restoreRecordedWarnings(result.applied,state.pendingSelection);
      const selected=new Set((result.applied?.patches||[]).map(p=>p.id));
      const appliedIds=result.modules?.length?result.modules.filter(m=>m.status==='success'&&selected.has(m.id)).map(m=>m.id):confirmedAppliedIds(result.applied);
      captureBaseline(appliedIds,state.pendingSelection);
    }
    state.pendingCommand=null;state.pendingSelection.clear();
  };
  window.masterProgress=progress=>{if(!progress)return;renderOperation(progress);};
  window.masterLogsReceive=result=>{const dialog=$('master-logs-dialog'),raw=String(result?.logs||result?.error||'Nenhum log disponível.');const readable=raw.split(/\r?\n/).filter(Boolean).map(line=>{try{const event=JSON.parse(line);const time=event.atUtc?new Date(event.atUtc).toLocaleTimeString():'—';return `${time} [${String(event.level||'info').toUpperCase()}]${event.moduleId?' ['+(names[event.moduleId]||event.moduleId)+']':''} ${event.message||''}`;}catch{return line;}}).join('\n');$('master-log-content').textContent=readable;if(typeof dialog.showModal==='function'&&!dialog.open)dialog.showModal();else dialog.setAttribute('open','');};
  window.masterMonitorEnabled=()=>{state.monitor=true;$('master-monitor').textContent='Monitor ativado';updateActionStates();message('Monitor ativado. A conexão será indicada no Painel do jogo. Automações permanecem desligadas.');};
  function openGamePanel(category,subtab){document.body.classList.remove('master-home');document.body.classList.add('master-game-theme');switchCategory(category);if(subtab&&typeof window.switchConfigSubTab==='function')window.switchConfigSubTab(subtab);}
  $('master-advanced').onclick=()=>openGamePanel('config','automation');
  $('master-settings').onclick=()=>openGamePanel('config');
  $('master-minimize').onclick=()=>ahkCall('WinMinimize');
  $('master-maximize').onclick=()=>ahkCall('WinMaximize');
  $('master-tray').onclick=()=>ahkCall('WinHideToTray');
  $('master-monitor').onclick=()=>{ahkCall('MasterEnableMonitor');};
  $('master-recover').onclick=()=>{if(!$('master-verified').checked){message('Verifique os arquivos na Steam e confirme os originais antes de liberar.');return;}send('recover');};
  $('master-close').onclick=()=>ahkCall('WinClose');
  $('master-browse').onclick=()=>send('browse');$('master-check').onclick=()=>send(state.loaded?'status':'catalog');
  $('master-apply').onclick=()=>{for(const [id,v]of state.views){const invalid=[...v.fields.values()].find(i=>!i.checkValidity());if(v.toggle.checked&&invalid){const fieldName=invalid.labels?.[0]?.textContent||invalid.dataset.setting||'campo';const snapshot=currentById();state.outcomes.set(id,{status:'error',message:'Campo inválido: '+fieldName,snapshot:snapshot.get(id)??null});refreshStatuses();message('Falha no módulo "'+(names[id]||id)+'", campo "'+fieldName+'". Corrija o valor indicado.');return;}}send('apply');};
  $('master-restore').onclick=()=>send('restore');$('master-launch').onclick=()=>ahkCall('StartGame');
  $('master-load-applied').onclick=()=>{if(state.applied){restoreSelection(state.applied.patches);const snapshot=currentById();state.outcomes.clear();restoreRecordedWarnings(state.applied,snapshot);captureBaseline(confirmedAppliedIds(state.applied),snapshot);message('Seleção aplicada carregada. Nenhum arquivo foi alterado.');}else message('Confira uma instalação com aplicação registrada primeiro.');};
  $('master-load-migrated').onclick=()=>send('migration-profile');
  $('master-load-preset').onclick=()=>{render();for(const [id,v]of state.views)v.toggle.checked=profiles[$('master-preset').value].includes(id);
    if($('master-preset').value!=='none')for(const [id,keys]of Object.entries({environment:['area','effect_spawner'],'post-process':['bloom']})){for(const key of keys){const input=state.views.get(id)?.switches.get(key);if(input)input.checked=false;}}
    count();message('Preset selecionado. Clique em Aplicar para gravar.');};
  $('master-logs').onclick=()=>ahkCall('MasterLogs');$('master-logs-close').onclick=()=>{$('master-logs-dialog').close?.();$('master-logs-dialog').removeAttribute('open');};
  home();
  if(window.chrome?.webview)window.setTimeout(()=>{if(!state.loaded&&state.busy){busy(false);message('A interface não recebeu o catálogo. Clique em Status para tentar carregar novamente.');try{ahkCall('MasterUiResponse',JSON.stringify('catalog-timeout'));}catch(_){};}},8000);
})();
