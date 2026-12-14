# Unified launcher roadmap

Goal: one Redux-inspired application for tiny-compatible patch options, PoeRedux's engine and PoEformance's live features. Every feature starts disabled; no automatic game-file writes or input automation.

- [x] Isolated branch `feature/unified-launcher` from `86d14aa`.
- [x] Preserve local PoE2 1.0 compatibility fixes and binding regression tests.
- [x] Vendor MIT PoeRedux.Core at `9048ffa01f01110f53db97e51bbe73fc05807b00` with attribution.
- [x] Single JSON backend, installation-specific backups, exclusive writer lock, running-game guard, interrupted-operation marker.
- [x] Tiny-inspired presets, audio and compact-English adapters; Redux camera 1.2–10x, corpse/loading removal and native icons.
- [x] Redux-inspired compact main screen, options/details, original restore, same-window PoEformance access.
- [x] Default all options OFF; monitoring separately opt-in, automated flask presets OFF.
- [x] Block automation on stale/disconnected/paused snapshots and unreadable flask data.
- [x] 44 engine tests + 10 integration/recovery tests + 8 automation/API safety cases + 3 binding cases + async bridge contract + 9 DOM cases.
- [x] Live WebView2 UI: catalog/status, all OFF, color editor and same-window PoEformance panels. No game attach or writes during validation.
- [x] Per-module patch progress, success/failure descriptions and a safe Logs viewer below the launcher footer.
- [x] Blue untouched, red pending, green confirmed-applied and yellow failed/unconfirmed card states.
- [x] Match the in-game panel to the launcher's graphite/blue theme; allow imported decimal settings without step-mismatch validation.
- [x] Unify the launcher's game panels in the same compact single-window shell: shared typography/colors, reduced navigation chrome, grouped subtabs, and consistent status cards.
- [x] Translate catalog-generated patch descriptions after render and translate secondary tabs on demand; avoid a full hidden-panel scan that stalled startup.
- [x] Store WebView profile/cache and patch-operation jobs beside the portable app; desktop shortcut targets `B:\Mods\POE2\dist\portable\Launcher.cmd`.
- [x] Keep the game panel behind other apps by default, restrict play overlays to PoE by default, add taskbar/tray controls and a visible Configurações route; verify the AHK window bridge.
- [x] Add Minimize, Bandeja, Configurações and Fechar controls to the main Patches screen; verify the settings route and window bridge in app 0.45.13.16.
- [x] Add a compact radar/tracking block to Painel do jogo. One explicit action starts the read-only monitor and enables the radar, map contour, enemy/boss/chest filters and loot tracker; quick switches remain available for individual control. Combat automation and flask automation stay off.
- [x] Test that the radar/tracking action dispatches through existing game feature handlers and that monitor activation still clears/keeps all input automation disabled.
- [x] Package/build/install/removal instructions and reproducible verification script. Local test package installed separately with desktop shortcut.
- [x] First review findings addressed: safe interrupted recovery, immediately loadable applied state, truthful monitor activation, startup bridge initialization.
- [x] Draft PR #1 and required code review; three findings corrected and re-reviewed at 9caa434 with no new blockers. Keep draft for real-game acceptance below.
- [x] Clean tiny restore, backed-up configuration migration, new engine real Apply/Restore: 14 originals compared byte-for-byte with zero mismatches. Minimum profile reapplied for the visual test.
- [x] Explicit migrated-profile startup restores saved preferences/applied selections without starting monitor. Full eight-option tiny selection and all 69 colors preserved.
- [x] Verify main-window controls in package 0.45.13.12 and preserve the existing local profile/data hashes.
- [ ] Perform the in-game visual check after the user signs into Steam; keep AutoPilot and AutoFlask off.
- [ ] In a combat area, confirm enemy/boss/chest markers on the large map (Tab), plus loot tracking, with the monitor active; record reader state and overlay gate before changing any memory offsets.
- [ ] User confirms stable play without PoEformance after `0xc0000005` crash; cause is unproven.
- [ ] Controlled monitor/flask tests after baseline stability. No automatic re-enabling.

Limits: combat markers remain hidden in cities/refuges, while chat/panels are open, when the character is dead, when PoE2 is not foregrounded, or when the large map is closed. The new quick-start control enables the reader and feature filters; marker rendering still needs live acceptance in a combat zone. Client entity range is not enlarged by increasing map reveal or camera zoom. Presets adapt behavior across engines and are not byte-identical to tiny. Risky scene settings remain experimental after the white-scene regression. Profit history still requires the existing session-save flow; crash-proof map autosave is future work.
