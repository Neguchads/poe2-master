import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {JSDOM} from 'jsdom';

const root=resolve(fileURLToPath(new URL('../../',import.meta.url)));
const html=readFileSync(joinPath(root,'ui/index.html'),'utf8');
const translator=readFileSync(joinPath(root,'ui/pt-br-secondary-menu.js'),'utf8');
const theme=readFileSync(joinPath(root,'ui/master-game-theme.css'),'utf8');
function openLocalizedUi(){
  const dom=new JSDOM(html,{runScripts:'outside-only'});
  dom.window.originalUiStyles=[...dom.window.document.querySelectorAll('style')].map(style=>style.textContent);
  dom.window.MutationObserver=class{constructor(){throw new Error('A tradução não pode observar o DOM em tempo real.');}};
  dom.window.eval(translator);
  dom.window.document.dispatchEvent(new dom.window.Event('DOMContentLoaded'));
  assert.deepEqual([...dom.window.document.querySelectorAll('style')].map(style=>style.textContent),dom.window.originalUiStyles);
  return dom;
}
function joinPath(...parts){return resolve(...parts);}

test('localização não instala observador global que congele a interface',()=>{
  const dom=openLocalizedUi();
  assert.equal(typeof dom.window.poE2TranslateActiveView,'function');
  assert.equal(dom.window.document.querySelector('.cat[data-cat="re"] .nav-label').textContent,'Diagnóstico');
  assert.equal(dom.window.document.querySelector('.subtab-group-label').textContent,'Monitoramento');
  dom.window.close();
});

test('menus e submenus estáticos são apresentados em português',()=>{
  const dom=openLocalizedUi(),d=dom.window.document;
  d.querySelector('#panel-entities').classList.remove('active');
  d.querySelector('#panel-alerts').classList.add('active');
  dom.window.poE2TranslateActiveView();
  for(const selector of ['#panel-ui','#panel-loot','#panel-config'])dom.window.poE2TranslateElement(d.querySelector(selector));
  const expected=[
    ['.cat[data-cat="game"] .nav-label','Jogo'],
    ['.cat[data-cat="re"] .nav-label','Diagnóstico'],
    ['.tab[data-tab="entities"] .nav-label','Entidades'],
    ['.tab[data-tab="alerts"] .nav-label','Alertas'],
    ['.tab[data-tab="loot"] .nav-label','Coleta'],
    ['.tab[data-tab="memdiff"] .nav-label','Memória'],
    ['.tab[data-tab="dissect"] .nav-label','Analisador de memória'],
    ['.tab[data-cfgtab="automation"] .nav-label','Automação'],
    ['.subtab-row[data-cat="config"] .subtab-group-label','Principal'],
    ['#panel-alerts .al-desc','Desativados na cidade ou no refúgio. Cada atualização mostra um único alerta, referente à correspondência de maior gravidade.'],
    ['#panel-loot .cfg-header','Mapa atual'],
  ];
  for(const [selector,label] of expected) assert.equal(d.querySelector(selector)?.textContent.trim(),label,selector);
  assert.equal(d.querySelector('#logo-cell .logo-pop-hint').textContent,'Clique para abrir o projeto');
  assert.ok(!d.querySelector('#panel-config').textContent.includes('Picks up ground items'));
  assert.match(d.querySelector('#panel-ui .uib-btn[onclick*="DetectSkillKeys"]').getAttribute('data-tip'),/^Lê os atalhos/);
  assert.equal(d.querySelector('#pill-connect-text').textContent,'Desconectado');
  dom.window.close();
});

test('abas ocultas só são traduzidas quando abertas, sem varrer toda a interface no início',()=>{
  const dom=openLocalizedUi(),d=dom.window.document;
  const alerts=d.querySelector('#panel-alerts');
  assert.match(alerts.querySelector('.al-desc').textContent,/Suppressed in town/);
  d.querySelector('#panel-entities').classList.remove('active');alerts.classList.add('active');
  dom.window.poE2TranslateActiveView();
  assert.equal(alerts.querySelector('.al-desc').textContent,'Desativados na cidade ou no refúgio. Cada atualização mostra um único alerta, referente à correspondência de maior gravidade.');
  dom.window.close();
});

test('a tradução pode ser reaplicada por aba após renderização dinâmica',()=>{
  const dom=openLocalizedUi(),d=dom.window.document;
  d.querySelectorAll('.tab-panel').forEach(p=>p.classList.toggle('active',p.id==='panel-alerts'));
  const panel=d.querySelector('#panel-alerts');
  const dynamic=d.createElement('span');dynamic.textContent='Enable entity alerts';panel.append(dynamic);
  dom.window.poE2TranslateActiveView();
  assert.equal(dynamic.textContent,'Ativar alertas de entidades');
  const hotkeys=d.querySelector('#panel-hotkeys');
  hotkeys.innerHTML='<div id="hk-groups"><div class="hk-empty">No hotkey groups yet. Click “+ Add Group”.</div></div>';
  dom.window.poE2TranslateElement(d.querySelector('#hk-groups'));
  assert.equal(d.querySelector('#hk-groups .hk-empty').textContent,'Ainda não há grupos de atalhos. Clique em “+ Adicionar grupo”.');
  dom.window.close();
});

test('o Painel do jogo reutiliza a identidade visual compacta do launcher',()=>{
  for(const rule of [
    'body.master-game-theme #topbar-logo {display:none!important}',
    'body.master-game-theme #cat-bar .cat.active',
    'body.master-game-theme .subtab-row .tab.active',
    'body.master-game-theme .bar-marker {display:none!important}',
    'body.master-game-theme #master-return {display:none!important}',
    'body.master-game-theme #content {padding:8px!important',
  ]) assert.ok(theme.includes(rule),rule);
});
