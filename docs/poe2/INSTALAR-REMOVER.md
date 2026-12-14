# Instalar, migrar e remover

## Compilar e abrir

Requisitos: Windows x64, .NET SDK 10 para compilar, WebView2 instalado e AutoHotkey v2. O pacote local inclui o runtime .NET e não precisa do SDK para abrir. Forneça uma cópia compatível e legalmente obtida de `oo2core.dll`; não está no Git.

```powershell
pwsh -File scripts/build-launcher.ps1 -Dotnet dotnet -OodlePath 'C:\caminho\oo2core.dll' -AutoHotkeyPath 'C:\caminho\AutoHotkey64.exe' -Package
pwsh -File scripts/sync-portable.ps1 -PackagePath 'dist\PoE2-Master-<data-hora>'
```

O segundo comando atualiza `dist\portable` e o atalho `PoE2 Master - teste` na Área de Trabalho. O script preserva configurações e dados locais, salva cópias dos arquivos de programa que substituir, e recusa atualizar enquanto essa cópia estiver aberta. O aplicativo e seus dados persistentes ficam dentro da pasta do mod. O WebView2 usa `dist\portable\state\webview2`; o motor usa `state\installs`, `state\jobs` e `state\retry-*`. O Edge WebView2 Runtime continua sendo um componente instalado do Windows, mas os dados deste app não são gravados no perfil AppData. Não copie o app para dentro de Bundles2. A abertura não aplica patches nem conecta ao jogo; todas as opções ficam desligadas.

Backups por instalação ficam em `dist\portable\state\installs`; progresso e logs de operação ficam em `dist\portable\state\jobs`. Ao migrar uma instalação anterior, copie o conteúdo de `%LOCALAPPDATA%\poe2-master` para `dist\portable\state` e compare o inventário e os hashes antes de remover a origem. O launcher ainda consulta os caminhos antigos do tiny/PoeRedux somente para bloquear uma migração insegura; não escreve nesses diretórios.

## Migrar do tiny/PoeRedux antigo

Configurações pessoais do PoEformance: com os apps fechados, preserve backups e copie poeformance_config.ini, alerts.ini, hotkeys.json, .mcp.json, sessões/exportações existentes, wav e os dados TSV/JSON atuais. Não copie o executável/script antigo sobre o novo. Preserve um snapshot em profiles/current-migrated. Para retomar preferências sem iniciar monitor automaticamente, use `--migrated-profile` ou crie o marcador profile.enabled nessa pasta. Atualize o caminho do servidor MCP no cliente de IA. Arquivos de jogo e filtros do cliente mantêm seus caminhos próprios.

1. Feche o jogo e os overlays/automação.
2. No programa que aplicou os patches atuais, use Restore e aguarde a conclusão. Confirme o cenário original no jogo.
3. Preserve o backup antigo fora da pasta ativa do programa. No tiny, a presença de `%LOCALAPPDATA%/tiny-poe2smoother/poe2.bak` bloqueia conservadoramente a primeira aplicação nova, mesmo se ele já tiver sido restaurado. Não apague o backup para contornar o bloqueio sem restaurar.
4. Se a restauração falhar, use Steam → Propriedades → Arquivos instalados → Verificar integridade, deixando o cliente recuperar os originais. Depois confirme visualmente e arquive o backup antigo.
5. Só então aplique uma seleção no novo app. Ele usa seu próprio backup por instalação.

A migração desta máquina já executou Restore no tiny, guardou uma cópia íntegra do backup antigo e testou Apply/Restore no novo motor com 14 arquivos reais. O perfil completo foi preservado separadamente; o teste inicial usa só mapa/interface e mantém poções/AutoPilot OFF.

Não importar backups entre motores. Não executar dois gravadores ao mesmo tempo. Uma atualização do jogo pode exigir reaplicação e nova validação; o motor detecta bytes substituídos e evita restaurar originais antigos sobre eles.

## Backups e recuperação

`state/installs/<identidade>/Backups` guarda originais e manifesto. `applied.json` registra a última operação concluída; `pending.json` indica interrupção e bloqueia outra aplicação até restaurar. Jobs JSON ficam em `state/jobs` para diagnóstico. Preserve esse diretório até confirmar a restauração.

Se a operação interrompeu sem criar backup, consulte Status para mostrar a recuperação. Primeiro verifique os arquivos pela Steam e confirme que voltaram ao original; depois marque essa confirmação e use Liberar após verificação. O launcher confere se o índice pode ser lido, arquiva o registro aplicado antigo e libera o marcador. Essa ação não restaura nem aplica patches e não substitui a verificação Steam. Se houver backup, use Restaurar original.

## Remover

1. Feche o jogo.
2. Abra o launcher e use Restaurar original. Se ainda usa patches do tiny antigo, restaure no tiny.
3. Confirme o jogo original antes de remover os programas.
4. Feche o launcher e remova sua pasta/atalho. Configurações pessoais e backups do motor ficam em `dist/portable`; arquive-os dentro da pasta do mod depois da restauração confirmada.
5. Se faltar backup ou houver corrupção, verifique os arquivos pela Steam. Remover somente o executável do launcher não desfaz patches nos bundles.

O build desta entrega é local. Não foi publicada uma distribuição binária com DLL proprietária.
