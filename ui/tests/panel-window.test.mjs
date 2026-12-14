import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=resolve(fileURLToPath(new URL('../../',import.meta.url)));
const page=readFileSync(resolve(root,'ui/index.html'),'utf8');
const launcher=readFileSync(resolve(root,'ui/master-launcher.js'),'utf8');
const launcherCss=readFileSync(resolve(root,'ui/master-launcher.css'),'utf8');
const ahk=readFileSync(resolve(root,'InGameStateMonitor.ahk'),'utf8');
const config=readFileSync(resolve(root,'ahk/ConfigManager.ahk'),'utf8');

test('main Patches screen exposes taskbar minimize, tray and settings controls',()=>{
  for(const [id,label,route] of [['master-minimize','Minimizar',"WinMinimize"],['master-tray','Bandeja',"WinHideToTray"],['master-settings','Configurações','config']]){
    assert.match(launcher,new RegExp(`id="${id}"[^>]*aria-label="[^"]+"[^>]*>[\\s\\S]*?${label}`));
    if(id==='master-settings')assert.match(launcher,/\$\('master-settings'\)\.onclick=\(\)=>openGamePanel\('config'\)/);
  }
  assert.match(launcher,/id="master-close" title="Fechar" aria-label="Fechar">×/);
  assert.ok(launcher.includes("$('master-close').onclick=()=>ahkCall('WinClose')"));
  assert.match(launcherCss,/\.master-window-actions\{[^}]*flex-wrap:wrap/);
});

test('game panel keeps overlays in PoE, exposes minimize and settings controls',()=>{
  assert.match(page,/ahkCall\('WinMinimize'\).*aria-label="Minimizar para a barra de tarefas"[^>]*>.*Minimizar/s);
  assert.match(page,/ahkCall\('WinHideToTray'\).*aria-label="Ocultar na bandeja do sistema"[^>]*>.*Bandeja/s);
  assert.match(page,/data-cat="config"[^>]*title="Abrir configurações"/);
  assert.match(page,/<span class="nav-label">Configurações<\/span>/);
  assert.match(ahk,/g_alwaysOnTop := false/);
  assert.match(ahk,/g_overlayPoeOnly := true/);
  assert.match(config,/_B\("General",\s*"alwaysOnTop",\s*false\)/);
  assert.match(config,/_B\("Radar",\s*"poeOnly",\s*true\)/);
});
