# Unified launcher roadmap

Goal: one Redux-inspired application for tiny-compatible patch options, PoeRedux's engine and PoEformance's live features. Every feature starts disabled; no automatic game-file writes or input automation.

## Branch consolidation — 2026-12-14

- [x] Integrate PR #2 into `development` after local review and green GitHub checks (squash `7f16636`; PR #2 tested head `cf69594`).
- [x] Keep exactly `main`, `development`, and `tests` as the permanent local and remote branches; set `main` as GitHub default.
- [x] Remove temporary branches only after verifying all unique commits are integrated; preserve clean worktrees assigned one per branch.
- [x] Resolve the radar quick-setup merge and connect the live overlay state to its context hints.
- [x] Verify launcher locally: 45 engine, 19 backend, 3 bindings, 8 automation-safety, and 31 UI tests pass.
- [x] Validate the final `development` checkout in `B:\Mods\POE2`; all three local worktrees are clean and track the intended remote branches.
- [ ] Validate radar markers in a live combat area; no in-game marker check has been run in this task.

- [x] Isolated branch `feature/unified-launcher` from `86d14aa`.
- [x] Preserve local PoE2 1.0 compatibility fixes and binding regression tests.
- [x] Vendor MIT PoeRedux.Core at `9048ffa01f01110f53db97e51bbe73fc05807b00` with attribution.
- [x] Single JSON backend, installation-specific backups, exclusive writer lock, running-game guard, interrupted-operation marker.
- [x] Tiny-inspired presets, audio and compact-English adapters; Redux camera 1.2–10x, corpse/loading removal and native icons.
- [x] Redux-inspired compact main screen, options/details, original restore, same-window PoEformance access.
- [x] Default all options OFF; monitoring separately opt-in, automated flask presets OFF.
- [x] Block automation on stale/disconnected/paused snapshots and unreadable flask data.
- [x] 45 engine tests + 19 backend integration/recovery tests + 8 automation/API safety cases + 3 binding cases + 31 UI DOM cases.
- [x] Live WebView2 UI: catalog/status, all OFF, color editor and same-window PoEformance panels. No game attach or writes during validation.
- [x] Per-module patch progress, success/failure descriptions and a safe Logs viewer below the launcher footer.
- [x] Blue untouched, red pending, green confirmed-applied and yellow failed/unconfirmed card states.
- [x] Match the in-game panel to the launcher's graphite/blue theme; allow imported decimal settings without step-mismatch validation.
- [x] Keep the game panel behind other apps by default, restrict play overlays to PoE by default, add taskbar/tray controls and a visible Configurações route; verify the AHK window bridge.
- [x] Add Minimize, Bandeja, Configurações and Fechar controls to the main Patches screen; verify the settings route and window bridge in app 0.45.13.12.
- [x] Package/build/install/removal instructions and reproducible verification script. Local test package installed separately with desktop shortcut.
- [x] First review findings addressed: safe interrupted recovery, immediately loadable applied state, truthful monitor activation, startup bridge initialization.
- [x] PR #1 reviewed and merged into `development`; three findings corrected and re-reviewed at 9caa434 with no new blockers. Live-game acceptance remains a separate task.
- [x] Clean tiny restore, backed-up configuration migration, new engine real Apply/Restore: 14 originals compared byte-for-byte with zero mismatches. Minimum profile reapplied for the visual test.
- [x] Explicit migrated-profile startup restores saved preferences/applied selections without starting monitor. Full eight-option tiny selection and all 69 colors preserved.
- [x] Verify main-window controls in package 0.45.13.12 and preserve the existing local profile/data hashes.
- [x] Translate all PoEformance configuration subtabs and rename the main route to Automation; DOM assertions cover static and dynamically rendered labels.
- [x] Fix translated-menu startup stall: scope translation to secondary-menu roots and refresh dynamic labels after user navigation/settings actions instead of observing the whole live DOM. Real portable WebView reports all 21 cards and enables controls; see HANDOFF.
- [x] Route the main-screen Automation button to the secondary panel's Configurações → Automação submenu, not the general Game category.
- [x] Unify secondary-panel section cards, navigation tabs, controls and spacing with the main launcher's graphite/blue design.
- [x] Apply shared colors and typography across every secondary category, submenu, dialog, table and form control.
- [ ] Complete portable migration: current app and Desktop shortcut are in `B:\Mods\POE2\dist\portable`; 5,057 app files and 270 state files were SHA-256 verified. The original AppData copies remain because this session has read-only ACLs; remove them later from Windows after confirming the portable launcher works.
- [x] PR #2 reviewed and squash-merged into `development` with patch recovery, window controls, localization, portable storage, and radar integration; live-game marker accuracy remains unverified.
- [ ] Perform the in-game visual check after the user signs into Steam; keep AutoPilot and AutoFlask off.
- [ ] User confirms stable play without PoEformance after `0xc0000005` crash; cause is unproven.
- [ ] Controlled monitor/flask tests after baseline stability. No automatic re-enabling.

Limits: client entity range is not enlarged by increasing map reveal or camera zoom. Presets adapt behavior across engines and are not byte-identical to tiny. Risky scene settings remain experimental after the white-scene regression. Profit history still requires the existing session-save flow; crash-proof map autosave is future work.
