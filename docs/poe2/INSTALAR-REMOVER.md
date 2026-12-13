# Instalar, migrar e remover

## Compilar e abrir

Requisitos: Windows x64, .NET SDK 10 para compilar, WebView2 instalado e AutoHotkey v2. O pacote local inclui o runtime .NET e não precisa do SDK para abrir. Forneça uma cópia compatível e legalmente obtida de `oo2core.dll`; não está no Git.

```powershell
git clone --recurse-submodules https://github.com/Neguchads/poe2-master.git
cd poe2-master
git switch feature/unified-launcher
pwsh -File scripts/build-launcher.ps1 -Dotnet dotnet -OodlePath 'C:\caminho\oo2core.dll' -AutoHotkeyPath 'C:\caminho\AutoHotkey64.exe' -Package
```

Abra `Launcher.cmd` na pasta gerada em dist. Não copie o app para dentro de Bundles2. Não precisa iniciar tiny ou PoeRedux separadamente. A abertura não aplica patches nem conecta ao jogo; todas as opções ficam desligadas.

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

`%LOCALAPPDATA%/poe2-master/installs/<identidade>/Backups` guarda originais e manifesto. `applied.json` registra a última operação concluída; `pending.json` indica interrupção e bloqueia outra aplicação até restaurar. Jobs JSON ficam em `%LOCALAPPDATA%/poe2-master/jobs` para diagnóstico. Preserve esse diretório até confirmar a restauração.

Se a operação interrompeu sem criar backup, consulte Status para mostrar a recuperação. Primeiro verifique os arquivos pela Steam e confirme que voltaram ao original; depois marque essa confirmação e use Liberar após verificação. O launcher confere se o índice pode ser lido, arquiva o registro aplicado antigo e libera o marcador. Essa ação não restaura nem aplica patches e não substitui a verificação Steam. Se houver backup, use Restaurar original.

## Remover

1. Feche o jogo.
2. Abra o launcher e use Restaurar original. Se ainda usa patches do tiny antigo, restaure no tiny.
3. Confirme o jogo original antes de remover os programas.
4. Feche o launcher e remova sua pasta/atalho. Configurações pessoais ficam ao lado do app; backups do motor ficam no LocalAppData e podem ser arquivados depois da restauração confirmada.
5. Se faltar backup ou houver corrupção, verifique os arquivos pela Steam. Remover somente o executável do launcher não desfaz patches nos bundles.

O build desta entrega é local. Não foi publicada uma distribuição binária com DLL proprietária.
