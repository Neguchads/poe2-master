/* Brazilian Portuguese labels for the secondary in-game panel.
 * This only changes presentation; IDs, commands, saved values and game data stay intact.
 */
(() => {
  'use strict';

  const translations = {
    'Launcher': 'Inicial', 'Game': 'Jogo', 'Data': 'Dados', 'Hotkeys': 'Atalhos',
    'Entities': 'Entidades', 'Skills & Buffs': 'Habilidades e bônus', 'Inventory': 'Inventário',
    'Watchlist': 'Lista de observação', 'Groups': 'Grupos', 'Alerts': 'Alertas', 'Loot': 'Coleta',
    'Live': 'Ao vivo', 'Tools': 'Ferramentas', 'UI Browser': 'Navegador da interface',
    'Click to visit': 'Clique para abrir o projeto', 'Picks up ground items': 'Coleta itens no chão', 'Read the in-game skill-bar key bindings (per-slot Displayed Text), fill the Hotkeys-tab skill slots, and show the detected slot→key mapping': 'Lê os atalhos da barra de habilidades do jogo (texto exibido por tecla), preenche os espaços de habilidade na aba Atalhos e mostra o mapeamento detectado.', 'Current run': 'Mapa atual', 'Memory Diff': 'Memória', 'Dissector': 'Analisador', 'Custom Hotkeys': 'Atalhos personalizados',
    'General': 'Geral', 'Automation': 'Automação', 'Overlay': 'Sobreposição', 'Vitals': 'Indicadores vitais',
    'Filters': 'Filtros', 'Debug': 'Diagnóstico', 'RE': 'Diagnóstico', 'Disconnected': 'Desconectado', 'Maximize': 'Maximizar', 'Close': 'Fechar',
    'Suppressed in town / hideout. One consolidated alert per tick for the highest-severity match.': 'Desativados na cidade ou no refúgio. Cada atualização mostra um único alerta, referente à correspondência de maior gravidade.',
    'Enable entity alerts': 'Ativar alertas de entidades',
    'Always on top': 'Manter sempre no topo', 'Pick a color': 'Escolha uma cor', 'Cancel': 'Cancelar',
    'OK': 'OK', 'Status': 'Status', 'PoE2': 'PoE2', 'Toggles': 'Controles', 'Debug Mode': 'Modo de diagnóstico',
    'Pause Updates': 'Pausar atualizações', 'NPC Watch Auto-Sync': 'Sincronização automática de NPCs observados',
    'Integrations': 'Integrações', 'Local API (MCP backend)': 'API local (servidor MCP)',
    'Actions': 'Ações', '⏸ Pause': '⏸ Pausar', '📷 F3 Dump': '📷 Captura F3',
    '👁 Add NPC Watch': '👁 Observar NPC', '🌲 Toggle Tree Pane': '🌲 Mostrar/ocultar painel em árvore',
    '💾 Dump Entities': '💾 Exportar entidades', 'Overview': 'Visão geral', 'Filter…': 'Filtrar…',
    '📌 Pin': '📌 Fixar', '💾 Dump': '💾 Exportar', 'Loading…': 'Carregando…',
    'Autoflask': 'Poção automática', 'Enable AutoFlask': 'Ativar poções automáticas',
    'AF Performance Mode': 'Modo de desempenho das poções', 'Life %': 'Vida %', 'Mana %': 'Mana %',
    '🤖 AutoPilot': '🤖 Piloto automático', 'Enable AutoPilot': 'Ativar piloto automático',
    '📊 Live Status': '📊 Estado em tempo real', 'State': 'Estado', 'Combat': 'Combate',
    'Explore': 'Exploração', 'Loot': 'Coleta', 'pickup • cache': 'coleta • itens em espera',
    '⚔ Combat': '⚔ Combate', 'Engage': 'Iniciar combate', 'Disengage': 'Interromper combate',
    'GCD (ms)': 'Intervalo entre ações (ms)', 'W2S Scale': 'Escala de projeção', 'Skill Slots': 'Teclas de habilidade',
    '🧭 Exploration': '🧭 Exploração', 'Explore Ziel %': 'Percentual de exploração alvo',
    '💎 Loot Pickup': '💎 Coleta de itens', 'Normal': 'Normal', 'Magic': 'Mágico', 'Rare': 'Raro',
    'Unique': 'Único', 'Currency': 'Moeda', 'Range Circles': 'Círculos de alcance',
    'Show Range Circles': 'Exibir círculos de alcance', 'Opacity': 'Opacidade',
    'Radar': 'Radar', 'Enable Radar': 'Ativar radar', 'Player HUD': 'Indicadores do jogador',
    'Debug Overlay': 'Sobreposição de diagnóstico', 'Entity Markers': 'Marcadores de entidades',
    'Minions': 'Lacaios', 'NPCs': 'NPCs', 'Chests': 'Baús', 'Zone Navigation': 'Navegação entre áreas',
    'Panel Detection': 'Detecção de painéis', 'Vitals Bars': 'Barras de indicadores vitais',
    'Show vitals': 'Exibir indicadores vitais', 'Edit layout (drag on overlay)': 'Editar posição (arraste na sobreposição)',
    'Map Hack': 'Revelação do mapa', 'Walkable Grid (debug)': 'Grade de áreas caminháveis (diagnóstico)',
    'Mask Outlines (debug)': 'Limites de recorte (diagnóstico)', '↳ Source': '↳ Fonte',
    'Memory (overlay)': 'Memória (sobreposição)', 'GGPK (shader patch)': 'GGPK (patch de shader)',
    'Save Path': 'Salvar caminho', '↳ Outline': '↳ Contorno', '↳ Background': '↳ Fundo',
    'Apply': 'Aplicar', 'Revert': 'Reverter', 'Skills & Buffs Blacklist': 'Lista de bloqueio de habilidades e bônus',
    'No blacklisted items': 'Nenhum item na lista de bloqueio', '📊 Radar Render Debug': '📊 Diagnóstico de renderização do radar',
    '🔍 Panel Discovery Results': '🔍 Resultados da detecção de painéis',
    '🧪 Struct Diff Diagnostic': '🧪 Diagnóstico de diferenças de estrutura',
    '🖥 Overlay State': '🖥 Estado da sobreposição',
    'DebugMode disabled — toggle in Config tab': 'Modo de diagnóstico desativado — ative na aba Configurações',
    '📋 Copy': '📋 Copiar', '(no data)': '(sem dados)', '🎛 Panel Visibility (Live)': '🎛 Visibilidade dos painéis (ao vivo)',
    '📷 Reset Baseline (close panels first)': '📷 Redefinir referência (feche os painéis antes)',
    'Waiting for panel discovery…': 'Aguardando detecção de painéis…', '🔍 Panel Discovery Results': '🔍 Resultados da detecção de painéis',
    '🔄 Re-discover Panels': '🔄 Detectar painéis novamente', 'No discovery data yet': 'Ainda não há dados de detecção',
    '🧪 Struct Diff Diagnostic': '🧪 Diagnóstico de diferenças de estrutura', 'No diff data yet': 'Ainda não há dados de comparação',
    '🖥 Overlay State': '🖥 Estado da sobreposição', 'Waiting for data…': 'Aguardando dados…',
    '🔀 Offset Comparison vs Gordin/GameHelper2 (DEV)': '🔀 Comparação de offsets com Gordin/GameHelper2 (DEV)',
    '🔍 Run Compare': '🔍 Comparar', '💾 Record classified': '💾 Registrar classificação',
    '🧪 Probe AreaInstance': '🧪 Examinar área', '🧬 Probe Components': '🧬 Examinar componentes',
    '🗺️ Probe UI/Map': '🗺️ Examinar interface/mapa', '📦 Probe Chest': '📦 Examinar baú',
    '🎯 Probe Targetable': '🎯 Examinar alvo selecionável', '🖱️ Probe TargetedBy': '🖱️ Examinar alvo apontado',
    '✨ Probe Skills': '✨ Examinar habilidades', '🧩 Dump Components': '🧩 Exportar componentes',
    '🏃 Probe Pathfinding': '🏃 Examinar navegação', '🎯 Focus Overlay': '🎯 Sobreposição de foco',
    '🕑 History': '🕑 Histórico', '🔮 Predict': '🔮 Prever',
    'idle': 'inativo', 'exploring': 'explorando', 'combat': 'em combate', 'paused': 'pausado',
    'active': 'ativo', 'disabled': 'desativado', 'enabled': 'ativado', 'pickup': 'coletando',
    'Refresh': 'Atualizar', 'Hotkey:': 'Atalho:', 'Skill Slots': 'Teclas de habilidade',
    'Life': 'Vida', 'Mana': 'Mana', 'Energy Shield': 'Escudo de energia',
    'Visibility state': 'Estado de visibilidade', 'In Combat': 'Em combate', 'On Low Life': 'Com pouca vida',
    'On Low Vital': 'Com indicador vital baixo', 'On Low': 'Com indicador baixo',
    'In Town/Hideout': 'Na cidade/esconderijo', 'On large Map': 'Com o mapa grande aberto',
    'Outline': 'Contorno', 'Text': 'Texto', 'Current': 'Atual', 'Max': 'Máximo', 'Percent': 'Porcentagem',
    '+ Condition': '+ Condição', 'Match All': 'Exigir todas', 'Match Any': 'Exigir qualquer uma',
    'In Town': 'Na cidade', 'While Map open': 'Com o mapa aberto', 'Visibility': 'Visibilidade',
    'Always': 'Sempre', 'Never': 'Nunca', 'Show': 'Exibir', 'Hide': 'Ocultar',
    'Condition': 'Condição', 'Priority': 'Prioridade', 'Add rule': 'Adicionar regra', 'Remove': 'Remover',
    'Match': 'Correspondência', 'All listed conditions must match / any one is enough': 'Todas as condições listadas devem corresponder / basta uma delas',
    'Add the selected condition to this bar': 'Adicionar a condição selecionada a esta barra',
    "Whether a match shows or hides the bar": 'Define se a correspondência exibe ou oculta a barra',
    "Export this bar's visibility to hotkeys_export/": 'Exportar a visibilidade desta barra para hotkeys_export/',
    'Import visibility from a JSON file in hotkeys_export/': 'Importar visibilidade de um arquivo JSON em hotkeys_export/',
    '📷 Reset Baseline (close panels': '📷 Redefinir referência (feche os painéis',
    'No blacklisted items': 'Nenhum item na lista de bloqueio', 'No hotkey groups yet. Click “+ Add Group”.': 'Ainda não há grupos de atalhos. Clique em “+ Adicionar grupo”.', 'No discovery data yet': 'Ainda não há dados de detecção',
    'Toggle Debug': 'Alternar diagnóstico', 'Toggle AutoPilot — unified explore + combat (F10)': 'Alternar piloto automático — exploração e combate (F10)',
    'Toggle Atlas Overlay': 'Alternar sobreposição do Atlas', 'Overlay visibility scope': 'Escopo de exibição da sobreposição',
    'Refresh tree from live game': 'Atualizar árvore com dados do jogo',
    'Click — start/stop the performance benchmark': 'Clique para iniciar/parar o teste de desempenho',
    'Close all panels first, then click to set clean baseline': 'Feche todos os painéis e clique para registrar uma referência limpa',
    'Post-patch diagnostic: scan the live game for shifted AreaInstance offsets (entities / terrain / local player). Writes logs\\InGameStateMonitor.areainstance_probe.log': 'Diagnóstico pós-correção: procura offsets alterados da área ativa (entidades, terreno e jogador). Salva em logs\\InGameStateMonitor.areainstance_probe.log',
    'Post-patch diagnostic: decode Life at our vs upstream offsets, enumerate entities via the real reader, test the validity byte. Writes logs\\InGameStateMonitor.component_probe.log': 'Diagnóstico pós-correção: compara o campo de vida nos offsets locais e upstream, lista entidades e verifica o byte de validade. Salva em logs\\InGameStateMonitor.component_probe.log',
    'Post-patch diagnostic: walk InGameState->UiRoot->GameUi->MapParent->LargeMap to find why LargeMap detection fails. RUN WITH THE LARGE MAP OPEN. Writes logs\\InGameStateMonitor.uimap_probe.log': 'Diagnóstico pós-correção: percorre InGameState->UiRoot->GameUi->MapParent->LargeMap para investigar falhas na detecção do mapa. Execute com o mapa grande aberto. Salva em logs\\InGameStateMonitor.uimap_probe.log',
    'Post-patch diagnostic: dump Chest component bytes to pin the IsOpened offset. Run with a chest CLOSED, then open it and run again. Writes logs\\InGameStateMonitor.chest_probe.log': 'Diagnóstico pós-correção: captura os bytes do componente de baú para localizar IsOpened. Execute com um baú fechado e novamente após abri-lo. Salva em logs\\InGameStateMonitor.chest_probe.log',
    'Post-patch diagnostic: diff Targetable component bytes of CLOSED vs OPENED chests to locate IsTargetable/IsHighlightable. Stand near a mix of opened & unopened chests. Writes logs\\InGameStateMonitor.targetable_probe.log': 'Diagnóstico pós-correção: compara baús abertos e fechados para localizar IsTargetable/IsHighlightable. Fique perto de baús dos dois tipos. Salva em logs\\InGameStateMonitor.targetable_probe.log',
    'Post-patch diagnostic: IsTargetedByPlayer hover diff. Run once with no hover (or Ctrl+B), then hover/target a monster and run again. The byte that flips 0->1 is IsTargetedByPlayer. Writes logs\\InGameStateMonitor.targetedbyplayer_probe.log': 'Diagnóstico pós-correção: compara IsTargetedByPlayer sem alvo e ao apontar para um monstro (ou usar Ctrl+B). O byte que muda de 0 para 1 indica o campo. Salva em logs\\InGameStateMonitor.targetedbyplayer_probe.log',
    "Post-patch diagnostic: trace the player's skill-name DAT chain (Actor->ActiveSkills->GrantedEffectsPerLevel->GrantedEffects->name) to find why skill names fall back to Skill_<hex>. Writes logs\\InGameStateMonitor.skill_probe.log": 'Diagnóstico pós-correção: rastreia a cadeia DAT dos nomes de habilidade para investigar nomes substituídos por Skill_<hex>. Salva em logs\\InGameStateMonitor.skill_probe.log',
    'Diagnostic: dump ALL components + raw field bytes of the currently highlighted entity (highlight one in the tree first). Basis for the systematic component-offset pass. Also Ctrl+Alt+Shift+D. Writes logs\\InGameStateMonitor.component_dump.log': 'Diagnóstico: exporta todos os componentes e bytes da entidade selecionada na árvore. Base para revisar offsets. Atalho: Ctrl+Alt+Shift+D. Salva em logs\\InGameStateMonitor.component_dump.log',
    'Post-patch diagnostic: enumerate awake monsters, resolve their Pathfinding component and dump the candidate Flying (0xE5) / BaseSpeed (0xEC) fields plus raw hex, to verify the hypothesis offsets cross-referenced from Sikaka/POE2Radar. Stand in a populated area. Writes logs\\InGameStateMonitor.pathfinding_probe.log': 'Diagnóstico pós-correção: examina monstros ativos e campos do componente Pathfinding para verificar offsets de voo e velocidade. Fique em uma área com monstros. Salva em logs\\InGameStateMonitor.pathfinding_probe.log',
    'Toggle the focused-entity TEST overlay (top-left in game): shows the currently targeted monster (name/type/rarity/life via IsTargetedByPlayer 0x6B) and the hovered world object (chest/ground-item via HoverTracker tracker+0x648). On by default.': 'Alternar sobreposição de teste (canto superior esquerdo): mostra o monstro selecionado e o objeto sob o cursor. Ativada por padrão.',
    'Color for walkable-area outlines / wall edges drawn by the GGPK maphack. Takes effect on next Apply.': 'Cor dos contornos de áreas caminháveis e paredes do mapa GGPK. Entra em vigor ao clicar em Aplicar.',
    'Fill color for revealed-but-unexplored areas. Low alpha = subtle tint, high alpha = obvious overlay. Takes effect on next Apply.': 'Cor de preenchimento das áreas reveladas ainda não exploradas. Transparência baixa deixa o tom discreto; alta deixa a sobreposição evidente. Entra em vigor ao clicar em Aplicar.',
  };

  const fragments = [
    ['Picks up ground items', 'Coleta itens no chão'],
    ['Exposes a small HTTP API on', 'Disponibiliza uma pequena API HTTP em'],
    ['so the bundled MCP server (', 'para que o servidor MCP incluído ('],
    [') can let an AI assistant read live game state and change settings. Loopback only; off by default — restart the app after enabling.', ') permita que um assistente de IA leia o estado do jogo e altere configurações. Acesso apenas local; desativado por padrão — reinicie o aplicativo após ativar.'],
    ['Master switch — when off, nothing in this section paints anything on screen.', 'Controle principal: quando desativado, esta seção não desenha nada na tela.'],
    ['Single switch — while on, the helper explores the area; whenever a hostile\n                is in engage range it pauses exploration and engages (LoS-gated skill firing,\n                avoids transitions / portals / UI).', 'Um único controle: quando ativado, o assistente explora a área e interrompe a exploração para enfrentar inimigos ao alcance. Evita transições, portais e painéis da interface.'],
    ['AutoPilot stops the exploration phase once this fraction of the area has\n                    been visited. Higher = more thorough sweep, lower = faster zone clears.', 'O piloto automático encerra a exploração ao cobrir esta porcentagem da área. Um valor maior explora mais; um valor menor atravessa a área mais rápido.'],
    ['Renders a compact life / mana / energy-shield readout near your character so you can see numbers without squinting at the corner bars.', 'Exibe vida, mana e escudo de energia perto do personagem para facilitar a leitura.'],
    ['Standalone debug panel docked to the right edge of the game window:', 'Painel de diagnóstico separado, encaixado à direita da janela do jogo:'],
    ['Useful for debugging, distracting in normal play.', 'Útil para diagnóstico; pode distrair durante o jogo.'],
    ['Which monster categories the radar draws on the minimap and on-screen overlay. Off = invisible to the radar, even if the entity is in range.', 'Define quais categorias de monstros o radar mostra no minimapa e na sobreposição. Desativado = não aparece no radar, mesmo dentro do alcance.'],
    ["Draws a hint arrow toward the next unexplored area / zone transition based on the maphack data — handy when you can't immediately see the way forward.", 'Mostra uma seta para a próxima área inexplorada ou transição, usando os dados do mapa.'],
    ['Pauses click-to-walk / skill firing while a game UI panel is open (inventory, stash, vendor). Turn off only if you\'re debugging panel discovery.', 'Pausa o movimento por clique e o uso de habilidades enquanto um painel do jogo estiver aberto (inventário, baú, vendedor). Desative apenas para diagnosticar a detecção de painéis.'],
    ['Reveals the entire minimap. Two implementations — pick whichever fits your workflow.', 'Revela todo o minimapa. Há duas opções de funcionamento; escolha a que melhor se encaixa no seu uso.'],
    ['Each bar has its own ', 'Cada barra possui suas próprias '],
    [' rules (in its\n                  section below): a priority list of show/hide rules for In\u00a0Combat /\n                  On\u00a0Low\u00a0Life / In\u00a0Town / While\u00a0Map\u00a0open.', ' (na seção abaixo): uma lista prioritária de regras para exibição em combate, com pouca vida, na cidade ou com o mapa aberto.'],
    ['Turn on edit mode, then drag each bar directly on the game\n                  overlay to place it. Turn it off to lock the layout (positions are saved).', 'Ative o modo de edição e arraste cada barra na sobreposição do jogo. Desative-o para fixar a posição; as posições são salvas.'],
    ['Bar shows when its conditions match (Match\u00a0All/Any); no\n                    conditions = always shown. Drag\u00a0⠿ to reorder.', 'A barra aparece quando as condições correspondem (todas/qualquer uma); sem condições, ela fica sempre visível. Arraste ⠿ para reordenar.'],
    ['Takes effect on next Apply.', 'Entra em vigor ao clicar em Aplicar.'],
    ['More GGPK modifications coming soon — additional shader patches and bundle tweaks will land here as separate sections.', 'Mais modificações GGPK poderão ser adicionadas aqui em seções separadas.'],
    ['No sun, character or reflected light', 'Remove luz do sol, do personagem e reflexos'],
    ['No fog over the Atlas', 'Remove a névoa do Atlas'],
    ['No dark edges, blur or gray-out', 'Remove bordas escuras, desfoque e tela acinzentada'],
    ['Default zoom level', 'Nível de zoom padrão'],
    ['Close all panels → ', 'Feche todos os painéis → '],
    ['Snapshot', 'Captura'], ['then open a panel → ', 'depois abra um painel → '],
    ['Compare</b> to find what bytes change.', 'Comparar</b> para descobrir quais bytes mudaram.'],
    [' on a changed element to register it as a known panel offset.', ' em um elemento alterado para registrá-lo como offset conhecido de painel.'],
    ['Diff local ', 'Compare os arquivos locais '], [' against the upstream\n                  C# reference (clones/pulls the ', ' com a referência C# upstream (clona/atualiza a branch '],
    [' branch into ', ' para a pasta '], ['Classify each change as ', 'Classifique cada alteração como '],
    [' and record it to\n                  ', ' e registre em\n                  '],
    ['Click "Run Compare" to diff against upstream.', 'Clique em “Comparar” para comparar com a versão upstream.'],
  ];

  // Observe only the secondary menu roots. Watching the whole body also
  // queued every launcher-card/status mutation while the main window starts.
  const scopes = ['#topbar', '#cat-bar', '#tab-bar', '.cfg-subpanel', '#cp-modal'];
  function replaceFragment(value, from, to) {
    const pattern = from.trim().split(/\s+/).map(part => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\\s+');
    return value.replace(new RegExp(pattern, 'g'), to);
  }
  const normalizedTranslations = Object.fromEntries(Object.entries(translations).map(([k, v]) => [k.replace(/\s+/g, ' ').trim(), v]));
  function translateTextNode(node, explicitRoot = null) {
    if (!node.parentElement || (!node.parentElement.closest(scopes.join(',')) && !explicitRoot?.contains(node.parentElement))) return;
    const raw = node.nodeValue;
    const trimmed = raw.trim();
    if (!trimmed) return;
    let value = translations[trimmed] || normalizedTranslations[trimmed.replace(/\s+/g, ' ')];
    if (value == null) {
      value = raw;
      for (const [from, to] of fragments) value = replaceFragment(value, from, to);
      if (value === raw) return;
    } else {
      value = raw.replace(trimmed, value);
    }
    node.nodeValue = value;
  }
  function translateElement(root) {
    if (!(root instanceof Element)) return;
    const scope = root.matches(scopes.join(',')) ? root : root.closest(scopes.join(','));
    const explicitRoot = scope ? null : root;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateTextNode(walker.currentNode, explicitRoot);
    for (const el of [root, ...root.querySelectorAll('*')]) {
      for (const attr of ['title', 'aria-label', 'placeholder', 'data-tip']) {
        const value = el.getAttribute(attr);
        if (!value) continue;
        let translated = translations[value];
        if (translated == null) {
          translated = value;
          for (const [from, to] of fragments) translated = replaceFragment(translated, from, to);
        }
        if (translated !== value) el.setAttribute(attr, translated);
      }
    }
  }

  window.poE2TranslateElement = translateElement;
  window.poE2TranslateActiveView = () => document.querySelectorAll([...scopes, '.tab-panel.active'].join(',')).forEach(translateElement);

  function start() {
    const roots = [...document.querySelectorAll(scopes.join(','))];
    roots.forEach(translateElement);
    // Re-scan after user navigation/settings actions so newly rendered labels
    // are translated. Avoid a MutationObserver: the live panel updates DOM
    // continuously and the observer starved the launcher's own event loop.
    let refreshQueued = false;
    const refreshAfterInteraction = event => {
      if (!(event.target instanceof Element) || !event.target.closest([...scopes, '.tab-panel.active'].join(',')) || refreshQueued) return;
      refreshQueued = true;
      window.setTimeout(() => {
        refreshQueued = false;
        window.poE2TranslateActiveView();
      }, 0);
    };
    document.addEventListener('click', refreshAfterInteraction, true);
    document.addEventListener('change', refreshAfterInteraction, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
