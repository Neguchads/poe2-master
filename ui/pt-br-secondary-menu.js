/* Brazilian Portuguese labels for the secondary in-game panel.
 * This only changes presentation; IDs, commands, saved values and game data stay intact.
 */
(() => {
  'use strict';

  const translations = {
    'Launcher': 'Início', 'Game': 'Jogo', 'RE': 'Diagnóstico', 'Data': 'Dados', 'Hotkeys': 'Atalhos',
    'Entities': 'Entidades', 'Skills & Buffs': 'Habilidades e bônus', 'Inventory': 'Inventário',
    'Watchlist': 'Lista de observação', 'Groups': 'Grupos', 'Alerts': 'Alertas', 'Loot': 'Coleta',
    'Live': 'Monitoramento', 'Tools': 'Ferramentas', 'UI Browser': 'Interface do jogo',
    'gameState': 'Estado do jogo', 'Memory Diff': 'Memória', 'Dissector': 'Analisador de memória', 'Custom Hotkeys': 'Teclas de atalho',
    'General': 'Geral', 'Automation': 'Automação', 'Overlay': 'Sobreposição', 'Vitals': 'Indicadores vitais',
    'Filters': 'Filtros', 'Debug': 'Diagnóstico', 'Maximize': 'Maximizar', 'Close': 'Fechar',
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
    'No blacklisted items': 'Nenhum item na lista de bloqueio', 'No discovery data yet': 'Ainda não há dados de detecção',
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
    'Entity Classes': 'Classes de entidades', 'global type filter': 'Filtro global por tipo',
    'Global entity-class filter applied': 'Filtro global de classes de entidades aplicado',
    'before': 'antes de qualquer outra coisa — afeta o radar, as árvores da aba Jogo, exportações e capturas, além da seleção de alvos do piloto automático. Desmarcar uma classe a oculta em todos os lugares. Se algo esperado não aparecer no radar, confira esta opção.',
    'Player': 'Jogador', 'Minion': 'Lacaio', 'Enemy': 'Inimigo', 'Chest': 'Baú', 'WorldItem': 'Item no chão',
    'Junk Filter': 'Filtro de entidades irrelevantes',
    'Hides gameplay-irrelevant entities by a substring match on the metadata path. Categories are just groups — expand one (cube → diamond) to toggle its individual pattern buttons; the last button enables/disables the whole category. Hover a button for what it matches.': 'Oculta entidades irrelevantes para o jogo ao comparar trechos do caminho de metadados. As categorias agrupam padrões: expanda uma (cubo → losango) para alternar cada padrão; o último botão ativa ou desativa a categoria inteira. Passe o cursor sobre um botão para ver o que ele identifica.',
    'Custom terms': 'Termos personalizados', 'Add': 'Adicionar',
    'Comma-separated terms match against the entity path and metaGroup. First enabled group wins. Used for the entity-list pill, radar coloring and group alerts.': 'Termos separados por vírgula são comparados ao caminho da entidade e ao metaGroup. Vale o primeiro grupo ativado. Usado na etiqueta da lista, nas cores do radar e nos alertas por grupo.',
    '+ Add Group': '+ Adicionar grupo',
    'Enable entity alerts': 'Ativar alertas de entidades',
    'Suppressed in town / hideout. One consolidated alert per tick for the highest-severity match.': 'Desativados na cidade ou no refúgio. Cada atualização mostra um único alerta, referente à correspondência de maior gravidade.',
    'Conditions': 'Condições',
    'Which entities trigger an alert. Terms / groups match against the entity path; the distance gate is optional.': 'Quais entidades acionam um alerta. Termos e grupos são comparados ao caminho da entidade; limitar a distância é opcional.',
    'Unique / boss': 'Único / chefe', 'Strongbox': 'Cofre-forte', 'Shrine': 'Altar', 'Boss (type)': 'Chefe (tipo)',
    'Area transition': 'Transição de área', 'Watch path terms': 'Observar termos do caminho', 'Watch groups': 'Observar grupos',
    'Max distance (0 = any)': 'Distância máxima (0 = qualquer)', 'Timing': 'Frequência',
    'When a matching entity fires — once on entering the zone, and/or repeatedly while it stays in range.': 'Quando uma entidade correspondente gera o alerta: uma vez ao entrar na área e/ou repetidamente enquanto estiver ao alcance.',
    'Once per zone (first sighting)': 'Uma vez por área (primeira aparição)', 'Repeat while in range': 'Repetir enquanto estiver ao alcance',
    'Repeat cooldown (ms)': 'Intervalo entre alertas (ms)', 'Output': 'Notificação', 'How alerts notify you.': 'Como os alertas serão exibidos.',
    'Banner overlay': 'Faixa na sobreposição', 'Banner duration (ms)': 'Duração da faixa (ms)', 'Sound': 'Som',
    'Sound mode': 'Modo de som', 'Beep': 'Bipe', 'WAV file': 'Arquivo WAV', 'Sound file (WAV)': 'Arquivo de som (WAV)',
    'Flash tool window': 'Piscar a janela do aplicativo', 'Highlight on radar': 'Destacar no radar', 'Log to file': 'Registrar em arquivo',
    'Enable loot tracker': 'Ativar acompanhamento de saques',
    'Times each map run, diffs your backpack for net loot, prices it via poe.ninja (Exalted / Divine) and tallies kills. Paused in town / hideout. Two on-screen bars show the run while playing and the session in hideout.': 'Cronometra cada mapa, compara a mochila para calcular os itens obtidos, consulta preços no poe.ninja (Exaltados/Divinos) e conta abates. Pausado na cidade ou no refúgio. Duas barras mostram o mapa durante o jogo e o resumo da sessão no refúgio.',
    '⟳ New session': '⟳ Nova sessão', '↻ Refresh prices': '↻ Atualizar preços', 'View session history': 'Ver histórico de sessões',
    'Current run': 'Mapa atual', 'This session': 'Esta sessão', 'Valuable drops (session)': 'Itens valiosos (sessão)',
    'No priced drops yet.': 'Ainda não há itens com preço.', 'Pricing': 'Preços', 'Settings': 'Configurações',
    'Show kill counts': 'Mostrar contagem de abates', 'Anchor bars to right': 'Fixar barras à direita', 'poe.ninja league': 'Liga do poe.ninja',
    'Price refresh (min)': 'Atualização de preços (min)', 'History size (rows)': 'Tamanho do histórico (linhas)',
    'Sessions to keep': 'Sessões a manter', 'On-screen bars': 'Barras na tela', 'Compact bar height (px)': 'Altura compacta da barra (px)',
    'Bottom offset (px)': 'Distância da borda inferior (px)', 'Bar opacity': 'Opacidade da barra', 'Bar UI scale': 'Escala da interface da barra',
    'Session history': 'Histórico de sessões', 'No data': 'Sem dados', 'idle': 'inativo',
    '↑ Parent': '↑ Pasta acima', '← Back': '← Voltar', '⌂ Root': '⌂ Raiz', '⊞ GameUI': '⊞ Interface do jogo',
    '📋 Copy Info': '📋 Copiar informações', '🔍 Scan Strings': '🔍 Procurar textos', '🌲 Dump Subtree': '🌲 Exportar subárvore',
    '⌨ Detect Skill Keys': '⌨ Detectar teclas de habilidade', '🔗 Skill↔Slot Link': '🔗 Relacionar habilidade e espaço',
    'Search': 'Buscar', 'Clear': 'Limpar', 'Children': 'Elementos filhos',
    'Select "⌂ Root" to start.': 'Selecione “⌂ Raiz” para começar.', 'Element Properties': 'Propriedades do elemento',
    'Search Results': 'Resultados da busca', '⚙ Generate TSVs from Game Data': '⚙ Gerar tabelas a partir dos dados do jogo',
    '▾ Log': '▾ Registro', '⟳ Refresh all TSVs from local GGPK': '⟳ Atualizar tabelas a partir do GGPK local',
    '— Select a TSV file —': '— Selecione um arquivo TSV —', 'Select a TSV file above to view its contents.': 'Selecione um arquivo TSV acima para ver seu conteúdo.',
    'Symbol': 'Símbolo', 'ServerDataStructure': 'Estrutura de dados do servidor', 'GameUI': 'Interface do jogo',
    'AreaInstance': 'Instância da área', 'InGameState': 'Estado durante o jogo', 'Custom (raw hex)': 'Personalizado (hexadecimal bruto)',
    'Custom': 'Personalizado', 'Address': 'Endereço', 'Size': 'Tamanho', 'bytes': 'bytes',
    '📸 Before': '📸 Antes', '📸 After + Diff': '📸 Depois + diferenças', '🗑 Clear': '🗑 Limpar',
    'Pick a symbol & size, capture': 'Escolha um símbolo e tamanho e capture', 'Before': 'Antes',
    ', do something in-game, then capture': ', faça algo no jogo e capture', 'After': 'Depois',
    'Go Symbol': 'Ir para o símbolo', 'Go': 'Ir', 'Offset': 'Deslocamento', 'Address': 'Endereço',
    'Hex (8B)': 'Hex (8 bytes)', 'Pointer': 'Ponteiro', 'ASCII': 'ASCII',
    'Enter an address or click a symbol to begin.': 'Digite um endereço ou clique em um símbolo para começar.',
    '↻ Refresh': '↻ Atualizar', 'Auto-Refresh': 'Atualização automática', 'Dump Chain': 'Exportar cadeia',
    '— click Refresh —': '— clique em Atualizar —', 'Open this tab to load inventory data.': 'Abra esta aba para carregar os dados do inventário.',
    '✕ Remove': '✕ Remover', '🗑 Clear': '🗑 Limpar', 'Path': 'Caminho', 'Value': 'Valor', 'No pinned paths': 'Nenhum caminho fixado',
    '+ Add Group': '+ Adicionar grupo', '⤒ Import group': '⤒ Importar grupo', '⊟ Collapse all': '⊟ Recolher tudo',
    '⊞ Expand all': '⊞ Expandir tudo', 'One-shot per tick': 'Executar uma vez por atualização',
    'Output is bound to your in-game flask/skill slots; trigger key is captured separately.': 'A saída usa os espaços de poções e habilidades do jogo; a tecla de acionamento é configurada separadamente.',
    'Loading hotkeys…': 'Carregando teclas de atalho…', 'Press a key or mouse button…': 'Pressione uma tecla ou botão do mouse…',
    'Esc to cancel': 'Esc para cancelar', 'Confirm deletion': 'Confirmar exclusão', '⤓ Export first': '⤓ Exportar primeiro', '✕ Delete': '✕ Excluir',
    'Aguardando dados…': 'Aguardando dados…', 'One-shot per tick': 'Uma vez por atualização',
    'Reset Baseline (close panels first!)': 'Redefinir referência (feche os painéis antes!)',
    'No discovery data yet': 'Ainda não há dados de detecção', 'No diff data yet': 'Ainda não há dados de comparação',
    'No blacklisted items': 'Nenhum item na lista de bloqueio', 'No active buffs': 'Nenhum bônus ativo',
    'No skills found (ActiveSkill offset: ': 'Nenhuma habilidade encontrada (deslocamento ActiveSkill: ',
    'No entities match the current filters.': 'Nenhuma entidade corresponde aos filtros atuais.',
    'Group': 'Grupo', 'All': 'Todas', 'Category': 'Categoria', 'No components reported.': 'Nenhum componente informado.',
    'Internal skills': 'Habilidades internas', 'Also show internal/non-player skills (Move, Ascend, …)': 'Também mostrar habilidades internas ou não usadas pelo jogador (Mover, Ascender etc.)',
    'Skill': 'Habilidade', 'Cooldown': 'Recarga', 'Uses': 'Usos', 'Total Uses': 'Total de usos', 'Cast Type': 'Tipo de conjuração',
    'No matches for "': 'Nenhum resultado para “', 'No children': 'Nenhum elemento filho',
    'DebugMode disabled — toggle in Config tab': 'Modo de diagnóstico desativado — ative na aba Configurações',
    'Done.': 'Concluído.', 'Failed.': 'Falhou.', 'Failed to parse TSV data.': 'Não foi possível interpretar os dados TSV.',
    'No changes detected — the mechanism may be outside the scanned range.': 'Nenhuma alteração detectada. O mecanismo pode estar fora do intervalo analisado.',
    'No saved panel offsets — use Struct Diff to discover and save them.': 'Nenhum deslocamento de painel salvo. Use Comparação de estrutura para detectá-los e salvá-los.',
    'No uniform game_update shifts recorded yet.': 'Ainda não há deslocamentos uniformes de atualização do jogo registrados.',
    'Comparison complete — ': 'Comparação concluída — ',
    'App': 'Aplicativo', 'Click to visit': 'Clique para abrir o projeto', 'Connected': 'Conectado', 'Disconnected': 'Desconectado',
    'Overlay: Game+Tool': 'Sobreposição: jogo + ferramenta', 'Map —': 'Mapa —',
    'Debug OFF': 'Diagnóstico desativado', 'Debug ON': 'Diagnóstico ativo', 'AutoFlask OFF': 'Poções desativadas',
    'AutoFlask ON': 'Poções ativas', 'AutoPilot OFF': 'Automação desativada', 'AutoPilot ON': 'Automação ativa',
    'Radar ON': 'Radar ativo', 'Radar OFF': 'Radar desativado', 'HUD ON': 'Indicadores ativos', 'HUD OFF': 'Indicadores desativados',
    'Atlas OFF': 'Atlas desativado', 'Atlas ON': 'Atlas ativo', 'Overlay: Game only': 'Sobreposição: somente jogo',
    'anything else — affects the radar, the Game-tab trees, exports / dumps and the AutoPilot target picker. Unchecking a class hides it everywhere; if something expected is missing from the radar, check here.': 'antes de qualquer outra coisa — afeta o radar, as árvores da aba Jogo, as exportações e capturas e a seleção de alvos do piloto automático. Desmarcar uma classe a oculta em todos os lugares. Se algo esperado não aparecer no radar, confira esta opção.',
    'Other': 'Outras entidades',
    'Picks up ground items matching the selected rarities. Cached items persist across ticks — drops noticed during combat are collected once the area is safe.': 'Coleta itens no chão das raridades selecionadas. Os itens detectados ficam em espera e são recolhidos quando a área estiver segura.',
    'Diagnostic: shades every walkable cell of the memory terrain grid on the large map (blue, 50% stippled so the map shows through). Use it to compare the grid the bot pathfinds on against what the game actually allows — mismatches explain a stuck AutoPilot. Large map only.': 'Diagnóstico: colore de azul as áreas caminháveis detectadas na memória, com transparência de 50%. Compare a grade usada pelo navegador automático com as áreas permitidas pelo jogo. Disponível apenas com o mapa grande aberto.',
    'Diagnostic: draws red rectangles where the large-map overlay is clipped away from the game HUD (orbs, skill/flask/XP bars, area & quest panel). Shows the current mask boundaries so you can see exactly what\'s hidden while tuning them. Large map only.': 'Diagnóstico: desenha retângulos vermelhos nas áreas em que a sobreposição do mapa grande é recortada para não cobrir a interface do jogo (orbes, barras de habilidade, poções e experiência, além das áreas e missões). Mostra os limites atuais do recorte. Disponível apenas com o mapa grande aberto.',
    'The helper hasn\'t recorded your PoE2 install path yet. Either start PoE2 once and click': 'O aplicativo ainda não identificou a pasta de instalação do PoE2. Abra o jogo uma vez e clique em',
    'in the Data tab, or enter the path to': 'na aba Dados ou informe o caminho de',
    'Bundles2\\_.index.bin': 'Bundles2\\_.index.bin',
    'Skill / buff IDs added here are suppressed from the Skills & Buffs tree and from the overlay\'s status text — useful for hiding constant-up clutter like aura icons, infinite-duration debuffs, or self-applied cosmetic effects. Add an entry via the ➕ button next to a buff on the Skills tab; remove with the ✕ button next to its name below.': 'Os identificadores de habilidades e bônus adicionados aqui são ocultados da árvore de Habilidades e bônus e do texto da sobreposição. Útil para esconder ícones constantes, como auras, penalidades sem duração e efeitos cosméticos aplicados pelo próprio jogador. Use ➕ ao lado de um bônus na aba Habilidades para adicionar; use ✕ abaixo para remover.',
    '📷 Reset Baseline (close panels first!)': '📷 Redefinir referência (feche os painéis antes!)',
    'to find what bytes change. Use': 'para descobrir quais bytes mudaram. Use',
    '📸 Snapshot (panels closed)': '📸 Captura (painéis fechados)', '🔍 Compare (panel open)': '🔍 Comparar (painel aberto)',
    '📋 Show Saved': '📋 Mostrar itens salvos', 'main': 'principal', 'fix': 'correção', 'game_update': 'atualização do jogo',
    'One-shot per tick': 'Uma vez por atualização', '64 B (8 rows)': '64 B (8 linhas)', '128 B (16 rows)': '128 B (16 linhas)',
    '256 B (32 rows)': '256 B (32 linhas)', '512 B (64 rows)': '512 B (64 linhas)', '1 KB (128 rows)': '1 KB (128 linhas)',
    '2 KB (256 rows)': '2 KB (256 linhas)', '4 KB (512 rows)': '4 KB (512 linhas)', '8 KB (1024 rows)': '8 KB (1024 linhas)',
    'Snapshot': 'Captura', 'No priced drops yet.': 'Ainda não há itens com preço.',
    'Button': 'Botão', 'Space': 'Espaço', 'Key': 'Tecla',
    'WorldItem': 'Item do mundo', 'Boss': 'Chefe',
    'Painel de diagnóstico separado, encaixado à direita da janela do jogo: AutoPilot / combat / loot / explore state, pathfinding diagnostics (hz/rg), current navigation target with distance, AutoFlask reason and the running version. Útil para diagnóstico; pode distrair durante o jogo.': 'Painel de diagnóstico separado, encaixado à direita da janela do jogo. Mostra o estado do piloto automático, combate, coleta e exploração, informações de navegação, alvo atual e distância, motivo das poções automáticas e versão em execução. Útil para diagnóstico; pode distrair durante o jogo.',
    'Refresh all TSVs from local GGPK': 'Atualizar todas as tabelas do GGPK local', '🔍 Compare': '🔍 Comparar',
    'All changes are saved automatically.': 'Todas as alterações são salvas automaticamente.',
    'Toggle Player HUD': 'Alternar indicadores do jogador', 'Maphack / Zone Scanner': 'Revelação do mapa e scanner de áreas',
    'Master switch — hide all matched junk entities everywhere (radar, Entities browser, trees, exports, AutoPilot).': 'Controle principal: oculta todas as entidades irrelevantes encontradas (radar, lista de entidades, árvores, exportações e piloto automático).',
    'A case-insensitive substring to treat as junk. Press Enter or click Add.': 'Trecho de texto, sem diferenciar maiúsculas, para filtrar. Pressione Enter ou clique em Adicionar.',
    'group names': 'nomes dos grupos', 'Parent': 'Pasta acima', 'Back': 'Voltar', 'Root': 'Raiz',
    'RE: dump all readable wide-string fields of this element (struct + 1-level deref) to debug\\uielem_scan_*.txt — to locate the real StringId offset': 'Diagnóstico: exporta os campos de texto legíveis deste elemento para debug\\uielem_scan_*.txt e ajuda a localizar o deslocamento real do StringId.',
    'RE: dump this element\'s whole subtree (StringId + Displayed Text + pos/size/flags per node) to debug\\ui_tree_*.tsv — e.g. to map the skills_bar hotkey labels': 'Diagnóstico: exporta a árvore deste elemento (StringId, texto, posição, tamanho e sinalizadores) para debug\\ui_tree_*.tsv. Útil para mapear os atalhos da barra de habilidades.',
    'Read the in-game skill-bar key bindings (per-slot Displayed Text), fill the Hotkeys-tab skill slots, and show the detected slot→key mapping': 'Lê os atalhos da barra de habilidades no jogo, preenche os espaços da aba Atalhos e mostra o mapeamento detectado entre espaço e tecla.',
    'RE: probe whether each skill-bar slot references a player skill by pointer (detailsPtr/geplRow/ActiveSkillsDat) — writes debug\\skill_slot_link_*.txt to enable automatic skill-name↔slot mapping': 'Diagnóstico: verifica se cada espaço da barra aponta para uma habilidade do jogador. Salva em debug\\skill_slot_link_*.txt para permitir o mapeamento automático de habilidade e tecla.',
    'Search StringId…': 'Buscar StringId…', 'Filter rows…': 'Filtrar linhas…',
    'Re-extract all GGPK-derived TSVs (base item sizes + names, monster names, stat names, mod ids) directly from your local PoE2 install via ggpk-tools/PoeDataExtract.exe. Requires the tool to be built (see ggpk-tools/README.md).': 'Extrai novamente as tabelas TSV locais derivadas do GGPK (tamanhos e nomes de itens, nomes de monstros e atributos e identificadores de modificadores) usando ggpk-tools/PoeDataExtract.exe. Requer que a ferramenta tenha sido compilada; consulte ggpk-tools/README.md.',
    'C:\\Path of Exile 2\\Bundles2\\_.index.bin': 'Pasta do jogo: C:\\Path of Exile 2\\Bundles2\\_.index.bin',
    '0x... or jump to address': '0x... ou vá para um endereço',
    'Standalone debug panel docked to the right edge of the game window: AutoPilot / combat / loot / explore state, pathfinding diagnostics (hz/rg), current navigation target with distance, AutoFlask reason and the running version. Useful for debugging, distracting in normal play.': 'Painel de diagnóstico separado, encaixado à direita da janela do jogo. Mostra o estado do piloto automático, combate, coleta e exploração, informações de navegação, alvo atual e distância, motivo das poções automáticas e versão em execução. Útil para diagnóstico; pode distrair durante o jogo.',
    'Close all panels first, then click to set clean baseline': 'Feche todos os painéis e clique para registrar uma referência limpa',
    'Diagnostic: enumerate awake monsters, resolve their Pathfinding component and dump the candidate Flying (0xE5) / BaseSpeed (0xEC) fields plus raw hex, to verify the hypothesis offsets cross-referenced from Sikaka/POE2Radar. Stand in a populated area. Writes logs\\InGameStateMonitor.pathfinding_probe.log': 'Diagnóstico: examina monstros ativos e exporta os campos candidatos de voo e velocidade do componente de navegação para confirmar os deslocamentos comparados com Sikaka/POE2Radar. Fique em uma área com monstros. Salva em logs\\InGameStateMonitor.pathfinding_probe.log.',
    'Write the full ServerData → PlayerInventories → items pointer chain to InGameStateMonitor.inventory_chain.log on every refresh. Diagnostic only.': 'Registra a cadeia de ponteiros ServerData → inventários do jogador → itens em InGameStateMonitor.inventory_chain.log a cada atualização. Apenas para diagnóstico.',
    'Add a new hotkey group': 'Adicionar grupo de atalhos', 'Import a hotkey group from a JSON file in hotkeys_export/': 'Importar grupo de atalhos de um arquivo JSON em hotkeys_export/',
    'Collapse all groups, hotkeys and actions': 'Recolher todos os grupos, atalhos e ações', 'Expand all groups, hotkeys and actions': 'Expandir todos os grupos, atalhos e ações',
    'When on, at most one hotkey auto-fires per evaluation tick (highest in list order wins).': 'Quando ativado, no máximo um atalho é acionado automaticamente por atualização; prevalece o primeiro da lista.',
    'Keep it — close without deleting': 'Manter e fechar sem excluir', 'Save a JSON backup to hotkeys_export/ before deleting': 'Salvar uma cópia JSON em hotkeys_export/ antes de excluir',
    'No hotkey groups yet. Click “+ Add Group”.': 'Ainda não há grupos de atalhos. Clique em “+ Adicionar grupo”.',
    'No hotkeys in this group.': 'Este grupo ainda não tem atalhos.', 'No actions.': 'Nenhuma ação.',
    'Collapse / expand': 'Recolher ou expandir', 'Drag to reorder group': 'Arraste para reordenar o grupo',
    'Group enabled': 'Grupo ativado', 'Hotkey enabled': 'Atalho ativado',
    'Add a new hotkey to this group': 'Adicionar um atalho a este grupo', 'Export this group to hotkeys_export/': 'Exportar este grupo para hotkeys_export/',
    'Delete this group and all its hotkeys': 'Excluir este grupo e todos os seus atalhos', 'Delete this hotkey': 'Excluir este atalho',
    'Drag to reorder hotkey': 'Arraste para reordenar o atalho', 'Drag to reorder action': 'Arraste para reordenar a ação',
    'Add a new hotkey group': 'Adicionar um novo grupo de atalhos', 'Export this action to hotkeys_export/': 'Exportar esta ação para hotkeys_export/',
    'Custom cooldown: minimum time (ms) between firings for this raw key (e.g. Orb of Storms, whose cooldown the reader can\'t detect). 0 = just the default throttle.': 'Recarga personalizada: tempo mínimo (ms) entre acionamentos desta tecla direta (por exemplo, Orbe Tempestuoso, cuja recarga não pode ser detectada). 0 usa apenas o intervalo padrão.',
    'Cooldown(ms)': 'Recarga (ms)', 'Click to expand': 'Clique para expandir',
    'Focus (game foreground only)': 'Exigir que o jogo esteja em primeiro plano', 'Disable in safe zone': 'Desativar em áreas seguras',
    'Also let the native trigger key reach the game (off = the macro fully replaces it)': 'Também envia a tecla de acionamento ao jogo (desativado = a macro a substitui)',
    'Pass through native key': 'Enviar a tecla original ao jogo', 'Focus / safe-zone / pass-through options (rarely changed)': 'Opções de foco, área segura e envio da tecla (raramente alteradas)',
    'Advanced': 'Avançado', 'Run when the conditions above pass. No effect = the bound output fires once.': 'Executar quando as condições acima forem atendidas. Sem efeitos, a saída configurada é acionada uma vez.',
    'Effects': 'Efeitos', 'Add an effect action (key / chain / auto-aim)': 'Adicionar efeito (tecla, sequência ou mira automática)',
    'Pick which effect action to add, then click + Action. (Conditions are added in the Conditions box above.)': 'Escolha o efeito e clique em + Ação. As condições são adicionadas no quadro acima.',
    'Key press / hold / loop': 'Pressionar, segurar ou repetir tecla', 'Chain (link hotkey)': 'Sequência (vincular atalho)',
    'Details': 'Detalhes', 'Delete': 'Excluir', 'Delete this session?': 'Excluir esta sessão?',
    'Whole minimap from the start': 'Revela todo o minimapa desde o início',
    'Colors map mods by group': 'Colorir modificadores de mapas por grupo',
    'Monsters on the minimap': 'Exibe monstros no minimapa',
    'A life bar over every monster': 'Exibe a barra de vida de todos os monstros',
    'Tiny adapter: P/S affix labels and compact tier/level text (English client).': 'Adapta os rótulos de afixos e compacta o nível dos itens (cliente em inglês).',
    'No fog, rain, clouds or weather': 'Remove neblina, chuva, nuvens e efeitos climáticos',
    'No shadows': 'Remove as sombras',
    'No Delirium fog or ash': 'Remove a neblina e as cinzas do Delirium',
    'Bodies vanish a second after death': 'Cadáveres desaparecem um segundo após a morte',
    'No picture or tip while loading': 'Remove imagem e dica da tela de carregamento',
    'No particle effects': 'Remove os efeitos de partículas',
    'No skill, buff and monster effects': 'Remove efeitos de habilidades, bônus e monstros',
    'No shop cosmetic effects': 'Remove os efeitos cosméticos da loja',
    'Black game screen, experimental': 'Tela preta no jogo; opção experimental',
    'Tiny sound adapter; music, dialogue, startup and protected mechanics remain.': 'Reduz sons selecionados; mantém música, diálogos, inicialização e sons protegidos.',
    'Experimental': 'Experimental', 'Last Updated:': 'Atualizado em:',
    'Initializing…': 'Inicializando…',
  };

  const fragments = [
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
    ['upstream', 'de referência'],
  ];

  const scopes = ['#topbar', '#cat-bar', '#tab-bar', '[data-cat="config"]', '.tab-panel', '.cfg-subpanel', '#cp-modal'];
  const fragmentMatchers = fragments.map(([from, to]) => {
    const pattern = from.trim().split(/\s+/).map(part => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\\s+');
    return [new RegExp(pattern, 'g'), to];
  });
  const normalizedTranslations = Object.fromEntries(Object.entries(translations).map(([k, v]) => [k.replace(/\s+/g, ' ').trim(), v]));
  function translateTextNode(node) {
    if (!node.parentElement || node.parentElement.closest('script,style,svg') || !node.parentElement.closest(scopes.join(','))) return;
    const raw = node.nodeValue;
    const trimmed = raw.trim();
    if (!trimmed) return;
    let value = translations[trimmed] || normalizedTranslations[trimmed.replace(/\s+/g, ' ')];
    if (value == null) {
      value = raw;
      for (const [pattern, to] of fragmentMatchers) value = value.replace(pattern, to);
      if (value === raw) return;
    } else {
      value = raw.replace(trimmed, value);
    }
    node.nodeValue = value;
  }
  function translateElement(root) {
    if (!(root instanceof Element)) return;
    const scope = root.matches(scopes.join(',')) ? root : root.closest(scopes.join(','));
    if (!scope) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateTextNode(walker.currentNode);
    for (const el of [root, ...root.querySelectorAll('*')]) {
      for (const attr of ['title', 'aria-label', 'placeholder', 'data-tip']) {
        const value = el.getAttribute(attr);
        if (!value) continue;
        let translated = translations[value];
        if (translated == null) {
          translated = value;
          for (const [pattern, to] of fragmentMatchers) translated = translated.replace(pattern, to);
        }
        if (translated !== value) el.setAttribute(attr, translated);
      }
    }
  }

  function translateActiveView() {
    const panel = document.querySelector('.tab-panel.active');
    if (panel) translateElement(panel);
    const subpanel = document.querySelector('.cfg-subpanel.active');
    if (subpanel) translateElement(subpanel);
  }

  function start() {
    // Translate navigation and the visible page only. Walking every hidden
    // panel at startup made the WebView appear frozen; switchTab and
    // switchConfigSubTab translate each page when it is opened.
    const topbar = document.querySelector('#topbar');
    if (topbar) translateElement(topbar);
    const modal = document.querySelector('#cp-modal');
    if (modal && !modal.hidden) translateElement(modal);
    translateActiveView();
  }
  window.poE2TranslateActiveView = translateActiveView;
  window.poE2TranslateElement = translateElement;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
