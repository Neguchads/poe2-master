# Architecture and acceptance

The AHK/WebView2 host owns a single Redux-inspired main screen and the existing PoEformance panels. Launcher.cmd selects `--launcher-only`: no game attach/read/evaluation timers start, all live features are OFF. The user can connect the monitor explicitly without spawning another GUI. Automated inputs remain disabled at monitor activation.

The host submits JSON jobs to Poe2Master.Backend, polls process completion asynchronously and forwards its atomic JSON result. All bundle writes use one vendored PoeRedux.Core engine. The backend checks installation identity, running game, competing external backups, pending operations and a per-install exclusive lock. Unknown patch IDs and bad zoom/icon values fail before index writes. Only loose PoE2 Bundles2/_.index.bin is accepted initially; standalone GGPK support is not implemented.

Tiny contributes adapted profiles, sound-block transforms and compact English DAT strings. Redux provides camera, minimap, colors, native icons, corpse/loading/scene transforms and original-file manifests. Overlapping options share one patch instead of running two engines against the same file. Backend uses AGPL dependency; host and backend remain separate processes and license notices are explicit.

Verified criteria: synthetic mixed apply/restore returns every original byte; existing engine handles changed selections/game updates; settings survive JSON; invalid selections reject; all UI options start OFF; presets/navigation do not write; camera validates bounds; loading applied selection is explicit; monitor activation is explicit. Native runtime bridge and visual layout are checked separately from DOM tests.

Pending acceptance: real-game migration/apply/restore and visual checks, stable play without PoEformance after the reported crash, controlled automation/controller tests, required review/public CI. No claim of tenfold client entity range, autonomous farming reliability or crash-proof per-map profit autosave.
