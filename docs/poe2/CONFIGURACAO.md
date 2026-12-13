# Configuração

1. Abra Launcher.cmd. A tela principal começa com zero patches selecionados e sem conexão ao processo do jogo.
2. Selecione `Path of Exile 2/Bundles2/_.index.bin`. Status informa jogo aberto/fechado, backup e necessidade de migração.
3. Clique no cartão para ver os detalhes; o interruptor seleciona o patch. Zoom: 1,2–10. Revelação: 0–1. Cores usam seletores; ícones usam IDs nativos da tabela MinimapIcons. Preservação de efeitos aceita uma pasta por linha.
4. Feche o jogo. Aplicar grava a seleção; patches aplicados anteriormente por este launcher e agora desmarcados são restaurados. Não há aplicação automática ao abrir ou navegar.
5. Abra o jogo e confira a imagem antes de experimentar outro ajuste. Não ative todo o cenário de uma vez. Restaurar original desfaz os patches gravados por este motor.

Os presets Clareza/Equilibrado/Desempenho são adaptações, não equivalência byte a byte com tiny. O padrão é Tudo desabilitado. Carregar seleção aplicada recupera explicitamente as opções da última operação; consultar Status não as habilita.

## Perfil migrado autorizado

Uma instalação nova continua começando com tudo desligado. Após uma migração explícita, o marcador local `profiles/current-migrated/profile.enabled` faz Launcher.cmd usar `--migrated-profile`: mantém as preferências copiadas e carrega a seleção realmente aplicada, mas ainda não conecta ao processo do jogo. Ativar monitor continua sendo uma ação separada. A API local respeita a preferência importada; nenhuma automação é habilitada por esse modo.

O botão Perfil migrado completo carrega a seleção original do tiny para edição, incluindo ajustes experimentais; não aplica arquivos. O perfil de teste separado contém só minimapa, Atlas, cores e barras de vida. Os snapshots originais, as duas seleções JSON e o relatório ficam em profiles/current-migrated, fora do Git. Configurações de liga, alertas, filtros, cores, teclas, preços, sons e histórico já salvo devem ser copiados antes de abrir o programa, com ambas as versões fechadas.

Na migração de 13/12, as 69 cores foram preservadas. Três IDs existentes no arquivo real stat_descriptions.csd estavam ausentes no catálogo gerado do Redux e foram acrescentados como extensões desabilitadas por padrão. O primeiro Apply do novo motor gravou 14 arquivos; Restore devolveu os 14 originais, confirmados por comparação byte a byte; depois o perfil mínimo foi reaplicado. As oito opções originais permanecem guardadas no perfil completo, com câmera/iluminação fora do primeiro teste.

## PoEformance

Ativar monitor inicia a leitura na mesma janela; o estado conectado/desconectado fica no painel PoEformance. Na abertura padrão, as funções ficam desligadas até ativação individual em PoEformance → Config, Alerts, Loot e Hotkeys. No modo migrado, overlays, alertas e lucro respeitam o perfil importado. O monitor sempre mantém AutoPilot e poções desligados na ativação; os grupos de envio de teclas também são desabilitados.

- Alertas: categorias de chefes, raros, únicos, baús, NPCs e saídas, com banner, beep/arquivo, destaque, flash e log; dependem de detecção pelo cliente. Ative o controle mestre e só os canais desejados.
- Coleta: filtros por raridade/moeda e comportamento do AutoPilot; automação começa desligada. Tamanho do inventário, alvo e projeção precisam ser conferidos em jogo antes de uso continuado.
- Lucro: ative Loot Tracker, selecione a liga correta e atualize os preços. O histórico existente usa sessão; salve pela ação New session. Não foi implementado salvamento à prova de crash por mapa.
- Poções: presets Flasks desligados, 2000ms de intervalo configurado. Dados de cargas ilegíveis, conexão perdida, pausa e snapshot antigo bloqueiam envio. Isso reduz comandos indevidos, mas não comprova a causa do crash reportado.
- Controle: bindings de mouse/teclado e gamepad precisam de teste separado; não presumir equivalência do clique esquerdo com uma habilidade no controle.
- MCP: API local desligada por padrão, ligada apenas em 127.0.0.1. Use Config → General → Integrations e veja mcp-server/README.md para registrar o servidor Node no cliente de IA. É um processo auxiliar sem outra interface gráfica.

## Crash reportado

O Windows registrou `0xc0000005` no executável do jogo. Não foi demonstrada a causa. Na instalação antiga, PoEformance foi encerrado, Flasks e seus dois atalhos foram desligados, e a atualização ficou pausada. O próximo teste é jogar sem PoEformance e usar poção manualmente, depois introduzir monitor e recursos individualmente. Não reativar poções automaticamente.
