# PoE2 Master — aplicativo unificado

Um app com tela principal inspirada no PoeRedux, opções adaptadas do tiny-poe2smoother e o painel do PoEformance na mesma janela. O motor PoeRedux.Core faz todas as gravações e restaurações; os três executáveis originais não são abertos em conjunto.

**Todas as opções começam desabilitadas.** Carregar preset muda somente a seleção. Aplicar grava os arquivos com o jogo fechado. Ativar monitor inicia a leitura, com conexão ao jogo indicada separadamente e automações ainda desligadas. Painel do jogo mostra radar, alertas, loot e configurações na mesma janela; Patches retorna à seleção de modificações. Nenhum outro aplicativo é aberto por essa navegação.

Disponíveis: zoom 1,2–10x, revelação/cores do minimapa, ícones nativos por categoria, barras de vida, Atlas, cores dos modificadores, cadáveres, carregamento, efeitos, iluminação, áudio e descrições compactas em inglês. Os ajustes de renderização ficam experimentais por causa do cenário branco observado anteriormente.

Guias: [instalar/remover](INSTALAR-REMOVER.md), [configuração](CONFIGURACAO.md), [arquitetura](INTEGRACAO-LAUNCHER.md), [roadmap](ROADMAP.md), [handoff](HANDOFF.md). Créditos e licenças em [THIRD-PARTY-NOTICES.md](../../THIRD-PARTY-NOTICES.md).

O aumento da revelação e do zoom não aumenta os dados de entidades que o servidor envia. Radar e localização dependem dos offsets compatíveis e das entidades presentes no cliente. Configuração salva, execução observada e funcionamento dentro do jogo são verificações distintas.
