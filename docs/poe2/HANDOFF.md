# Handoff — 2026-12-14

## Update — 2026-12-14: branch consolidation and radar state bridge

Goal: consolidate the repository and GitHub to three permanent branches (`main`, `development`, `tests`) and integrate all open PRs into `development`.

Current checkout: `C:\Users\Desktop\.codex\worktrees\portable-ptbr\poe2-master`, branch `feature/portable-ptbr-panel`; merge in progress with `feature/radar-panel-integration` (`MERGE_HEAD=edc4ebcb6912ff7897738c81261789c0aea69698`). `B:\Mods\POE2` is clean on the radar integration branch; `D:\IA\Projects\poe2-master` is clean on `master`. Do not delete or move these worktrees until the feature merge is committed and all PR commits are integrated.

PR #1 is merged. PR #2 remains a draft and GitHub's existing check is red on the previously pushed head; push the locally verified merge and wait for its new check. Current GitHub branch names are `master`, `development`, and `feature/portable-ptbr-panel`; `development` is not the default. The temporary radar branch exists only locally. After PR #2 is merged, set the default to `main`, create `tests` from the updated `development`, then delete obsolete/temporary branches and worktrees after confirming clean status and integrated commits.

Fixes in the current uncommitted merge: removed the duplicate `MasterJobsPath()` from the staged result, repaired two malformed JavaScript comments, and forwarded `data.overlay` in `updateDebugPanels()` to `masterUpdateOverlayState()` so radar context hints reflect live AHK state. Added a regression check for that route. Independent reviewer confirmed no AutoPilot/AutoFlask activation from quick setup and ran 17 portable tests; final review of the staged diff is pending.

Verification on current source in the feature worktree: `scripts/verify-launcher.ps1` passed (45 engine, 19 backend, 3 binding, 8 automation safety, 31 UI, AHK bridge/window checks, whitespace). The changed HTML inline JavaScript passed parser validation. No game patch, restore, monitor, or in-game radar test was performed. Serena MCP was unavailable (transport closed); used focused `rg` navigation as fallback.

Next: stage intended files and inspect the complete index; obtain independent reviewer sign-off on that staged diff; commit the resolved merge, push the PR head, update its description with verification and limitations, and wait for green CI before squash-merging to `development`. Then consolidate branches/worktrees and finish the log below.

## Verification log

See local-only `logs/verification/2026-12-14-branch-consolidation/verification.md` for exact commands, scenarios, and branch inventory. Update it after GitHub merge and branch cleanup.

---

## Earlier updates

## Update — 2026-12-14: translated menu froze the launcher; fixed and runtime-verified

The user was right: the freeze began after the PT-BR menu localization work. Two issues introduced in the attempted fix sequence are corrected. First, I replaced the existing asynchronous `WebViewExec` delivery with a synchronous `chrome.webview.hostObjects.sync` poll. That new channel was not entered by the installed WebView and was removed. Results/progress/logs now use the app's established asynchronous `ExecuteScriptAsync` route with JSON-safe serialization. Second, `pt-br-secondary-menu.js` observed the entire document body; the live launcher kept that observer busy and its main JS thread stopped responding. The translator now only scans/refreshes its menu roots on startup and after clicks/changes inside those roots; no document-wide MutationObserver remains.

Evidence: controlled A/B launch with the localization script omitted loaded 21 cards, accepted the catalog/status callbacks and enabled controls; with the script enabled plus its MutationObserver the DOM probe timed out after 3 seconds; with the observer removed, the actual portable WebView loaded all 21 cards and returned status with controls enabled. After the final source cleanup, package 0.45.13.43 is built and synced to `B:\Mods\POE2\dist\portable`, and the Desktop shortcut targets it. Final launch log must show `ui-received "catalog"` and `ui-received "status"`; no UI probe or game patch action is included in the final build. Full tests: 44 engine, 19 backend, 3 binding, 8 automation safety, 24 UI, bridge/window AHK checks and diff whitespace check. No game patch/restore, monitor, or game launch was performed; all automation remains untouched.

Next: check the latest tail of `B:\Mods\POE2\dist\portable\state\launcher-bridge.log` for catalog/status receipts after the final clean build, then let the user confirm the app window responds. Do not use visual inspection as the only test; rely on the DOM/runtime logs. Do not merge PR #2 without required independent review. Current branch remains `feature/portable-ptbr-panel`, with local uncommitted changes.

## Update — 2026-12-14: Automation button opened the wrong panel

The main-screen `Automation` button was wired to category `game`, so it displayed the general Game tab instead of the secondary panel's Automation settings. It now routes to `config` and selects `automation`, with a regression test that checks both transitions. UI tests pass 24/24. App 0.45.13.44 is packaged and synchronized to the portable folder and Desktop shortcut; no patch operation or game launch was performed. The user should confirm the Automation tab appears on this build.

## Update — 2026-12-14: align secondary panel styling

Expanded the shared graphite/slate/blue theme across all secondary categories, subtabs, sections, cards, toolbars, tables, forms and dialogs. The launcher body now has a shared theme class so typography and tokens match on both the first panel and the secondary panel; success/warning/error colors stay semantic. The Automation/Config route and behavior are unchanged. Version 0.45.13.46 is packaged for the portable folder and desktop shortcut.

## Historical blocker — launcher stuck on “Carregando opções…” (2026-12-13; resolved above)

Observed in the actual portable app at `B:\Mods\POE2\dist\portable`: versions .22 through .28 still launch into an empty card area, keep all controls disabled and remain on “Carregando opções…” after 10 seconds. This is not a normal loading delay. The backend catalog completes successfully with `ok: true` and 21 patches, but none of the tested AHK→WebView result paths updated the live page. The app is currently installed at .28; the desktop shortcut points to it. No game patches were applied and no game file was touched. Automation and all patch switches remain OFF.

Runtime evidence in `state\launcher-bridge.log`: `page-ready`, `request catalog`, `dispatch catalog`, then a result delivery attempt, without a matching `ui-received "catalog"`; accessibility confirms the loading state persists. Experiments tried native `PostWebMessageAsJson`/`AsString`, direct `ExecuteScriptAsync`, synchronous script execution (which timed out), and deferring script delivery out of the polling callback. None fixed the runtime behavior. Stop here rather than report success.

All project verification passes on the current worktree (.NET: 44 engine + 19 backend tests; AHK binding 3, automation safety 8, bridge and window tests; UI 23). Passing unit/contract tests do not prove runtime delivery. The regression test needs a real WebView host fixture or a reproducible harness that exercises the callback end-to-end before another patch is considered fixed.

Next: inspect WebView2/AutoHotkey callback wiring and reproduce an AHK→UI status-text update independent of the backend; then deliver the catalog result through the verified channel. Test on the portable app, requiring all 21 cards, enabled controls, and a successful status response. Keep every switch OFF and do not touch the game's files. Only then commit/push this hotfix to the existing draft PR #2; do not merge.

Hotfix target remains the existing open draft PR #2 on `feature/portable-ptbr-panel`. The current uncommitted bridge experiments are not ready to push. Do not merge without the required independent review.

## Portable migration, PT-BR secondary menu and PR preparation — latest

Current branch in the attached feature worktree: `feature/portable-ptbr-panel`, based on `development` at `6133982`. The repo root `B:\Mods\POE2` was kept untouched; edits are isolated in `C:\Users\Desktop\.codex\worktrees\portable-ptbr\poe2-master`.

Portable app is installed at `B:\Mods\POE2\dist\portable`; Desktop shortcut `C:\Users\Desktop\Desktop\PoE2 Master - teste.lnk` targets its `Launcher.cmd`. Copied the full prior install (5,057 files / 464.8 MiB) and checked every SHA-256 before syncing the new 0.45.13.13 package over it. Migrated `%LOCALAPPDATA%\poe2-master` into `dist\portable\state` (270 files / 805.3 MiB) and verified every hash; the old `retry-apply-1922cc426c3c4f4997aa76cc2454573b` marker is preserved so the app remains fail-closed. User configs, profiles, logs, backup archives, loot price table, WAV and upstream cache came along in the old-install transfer. WebView2 persistent data is explicitly set to `state\webview2`.

The portable launcher was opened from `B:`. A screenshot showed the updated main window, **Automation** route, translated main control labels, all patch cards OFF and the Logs area. No patch, monitor, game launch or game-file write was issued. The app reports “Executando status...” at capture time; live game connection was not established. Computer-use detected manual input before the secondary Configurações page could be opened, so full visual confirmation of that page is still pending. DOM coverage passed for translated navigation, AutoPilot labels and dynamic Loot label; source helper covers the remaining tabs/sections.

The old app folder `C:\Users\Desktop\AppData\Local\Programs\PoE2Master\0.45.13.5-test` and state folder `C:\Users\Desktop\AppData\Local\poe2-master` remain because the execution identity has read-only ACLs there and this session's approval policy forbids requesting elevation. They were copied and hash-verified; do not delete them from this session. User can remove these two old app-owned folders in Explorer after accepting the portable copy. Do not remove unrelated tiny/Poeformance installations. The portable copy retains all data independently.

`scripts/verify-launcher.ps1` passed: 44 PoeRedux tests, 19 backend tests, 3 binding regressions, 8 automation-safety cases, 22 UI tests, bridge/window AHK checks, and `git diff --check`. `scripts/build-launcher.ps1 -Package` produced 0.45.13.13; `scripts/sync-portable.ps1` synchronized it and reset the Desktop shortcut. Verification details: `logs/verification/2026-12-13-portable-ptbr/verification.md`.

PR #2 is open as a draft: `https://github.com/Neguchads/poe2-master/pull/2`, head `47b371d` on `feature/portable-ptbr-panel`, base `development` at `6133982`. Stage-only common-secret-pattern scan found no matches; Gitleaks is not installed. PR is attached to this chat. Do not merge: project policy requires an independent review, and higher-priority session instructions prohibit spawning agents. The independent review and final visual page check remain pending. The PR body records exact test counts, migration limits and no-game-write status.

First continuation command: `git status --short --branch` in the feature worktree; then continue with a non-destructive visual review when the user is not interacting, and request independent review through the repository's normal reviewer flow before any merge. Old AppData source copies remain pending manual cleanup due this session's read-only ACL.

## Main launcher drag and maximize controls

The launcher title/brand is an explicit drag handle with a tooltip; double-clicking it also maximizes/restores. Added a visible maximize/restore square button beside Minimize, using the existing `WinMaximize` bridge action and reflecting the current window state. Synced `ui/index.html`, `ui/master-launcher.js`, and `ui/master-launcher.css` into the test app with SHA-256 matches; prior UI files are backed up under `backups/ui-before-drag-maximize-*`. `node --check` and `git diff --check` passed. Test app is open; PoE2 remains closed. No interaction-level drag/maximize verification was performed.

## Progress file replacement race — fixed; selected patches applied

The user's apply attempt failed because `OperationJournal.WriteProgress` atomically replaced `progress.json` while the AHK poller had that file open. Windows returned access denied from `File.Move` during `PatchRunner.ReadAndDecide`, before bundle writes. `WriteProgress` now retries transient `IOException`/`UnauthorizedAccessException` while the destination exists, for up to one second. Added a regression test that holds the progress file open for 100 ms; backend integration tests passed 18/18. After clearing the interrupted marker, the exact 12-patch request from the user's failed apply was reapplied successfully: 387,062 files written, no not-found patches, no pending marker. Final read-only status confirms backup available, 12 patches recorded, and game closed. The user-selected `black-screen` patch is included and intentionally hides scenery. PoE2 Master is open in launcher-only mode; click “Carregar seleção aplicada” to show the applied cards. SDK 10.0.405 remains local at `C:/Users/Desktop/.codex/tools/dotnet10`; .NET 8 untouched. The previous backend is preserved in the test app's `backups/` directory.

## Main Patches window controls — app 0.45.13.12

The user clarified that Minimize, Bandeja (tray), Configurações and Fechar must all be available on the first Patches screen. Added labeled Minimize and Bandeja buttons plus a Configurações route to the main header. The existing × close button remains visible and now has an explicit accessible label. Window controls remain enabled while a patch operation is busy. Configurações switches into the existing themed config panel; the return-to-Patches route remains available.

Validation: `scripts/verify-launcher.ps1` passed (44 engine, 16 integration, 3 binding, 8 automation safety, startup/async bridge checks, MasterBridgeTests, PanelWindowTests, 21 UI tests and whitespace). The UI suite was rerun after adding explicit coverage for the initial-screen close button and all 21 tests passed. Runtime app 0.45.13.12 was opened from the local test installation. Its accessibility tree exposed Minimizar, Bandeja, Configurações and Fechar on the Patches screen; clicking Configurações switched to the existing graphite/blue settings view, whose screenshot showed the return route. AHK tests verified taskbar minimize and tray hide/restore. No live minimization/tray click was performed after manual input was detected. The game was not running and no game patch operation was started.

The package was built at `dist/PoE2-Master-20261213-172750` and synced into `C:/Users/Desktop/AppData/Local/Programs/PoE2Master/0.45.13.5-test`. SHA-256 matched for 533 protected local files across data, profiles, logs, sounds, upstream cache, backups and personal INI/MCP files. The app is currently open; the next live test can be done from this window. Branch `development`, base HEAD `6133982`; changes remain uncommitted. AutoPilot/AutoFlask were not activated. Verification record: `logs/verification/2026-12-13-main-window-controls/verification.md`.

Pending separate acceptance: user should sign into Steam manually and enter a town/hideout for the in-game overlay test. Keep AutoPilot and AutoFlask off.

## Panel window controls and live-test setup — app 0.45.13.10

The development worktree is B:/Mods/POE2 on branch development at 6133982 before these local edits. Root status was clean before the task. The user reported the game panel staying above other windows, a non-working minimize button, no tray minimize, and unclear Settings access.

Root causes confirmed in source/runtime: the saved General/alwaysOnTop value was 1; the AHK WinMinimize dispatch used g_webGui without declaring it global, so the existing UI control could not reach the window; no hide-to-tray control/menu existed. The migrated profile already had Radar/poeOnly=1.

Changed app version to 0.45.13.10. The panel now starts without forced topmost and defaults to not always-on-top; game overlays default to PoE-only. The custom panel has distinct taskbar-minimize and tray-hide buttons; the tray menu restores the panel on its default Open action and provides Settings and Exit. The Config category is labeled Configurações. The bridge now resolves the main GUI global. AutoPilot and AutoFlask remain disabled.

Validation: scripts/verify-launcher.ps1 passed on .NET 10 with 44 engine, 16 integration, 3 binding, 8 automation-safety, 19 UI tests, MasterBridgeTests, the new PanelWindowTests, and whitespace checks. The new AHK test exercises minimize dispatch, tray hide/restore helpers, and settings routing. The app was packaged to dist/PoE2-Master-20261213-153401 and synced into the existing local test installation. All 20 captured config/profile hashes matched after sync. The one intentional preference change was General/alwaysOnTop=0; the previous INI is backed up as poeformance_config.ini.before-window-controls-20261213-153517.bak. AutoFlask=0, AutoPilot=0 and Radar/poeOnly=1 remain in the active profile.

Runtime check: installed app 0.45.13.10 is responsive; WS_EX_TOPMOST is false and the loopback API listens on 127.0.0.1:7777. The API returns AutoFlask=0 and AutoPilot=0. PoE2 was not running, so game connection was 0 and overlay visibility in a real zone remains unverified. Do not activate input automation.

Pending live acceptance: user needs to sign in to Steam manually, open a character in a town/hideout, and reply pronto. Then query game_state/entities and verify overlays while the game is foreground and hidden after alt-tab. If monitor remains disconnected, ask the user to activate the explicit monitor button in PoE2 Master. Keep AutoFlask and AutoPilot off. Verification record: logs/verification/2026-12-13-panel-window-controls/verification.md.

## Review corrections for development merge — app 0.45.13.9

PR #1 now targets the newly created `development` branch, initially at the same base commit as `master` (`86d14aa`). Independent review found five P2 issues plus one related fallback edge case; all six are fixed. Apply now locks controls while running and records the exact submitted selection as baseline, persisted `notFound` modules stay yellow after migrated resume/load, startup log discovery enumerates job directories, restore failures report only modules actually recorded as applied, missing backend results mark apply/restore modules unconfirmed, and non-patch request failures do not change module states. Regression cases cover each UI/backend path and AHK restart log lookup.

Validation: `scripts/verify-launcher.ps1` passed (44 engine, 16 backend, 3 binding, 8 automation safety, 18 UI tests, AHK bridge, whitespace). `scripts/build-launcher.ps1 -Package` produced app 0.45.13.9; sync to the local test app preserved all 20 config/profile files by SHA-256. Edge headless preview loaded the current packaged `ui/index.html`, production JS/CSS and backend catalog using a read-only mock bridge; the screenshot is `logs/verification/2026-12-13-patch-feedback/artifacts/launcher-0.45.13.9-edge-preview.png`. Independent reviewer confirmed all six findings closed and reported no further blockers. The game was not opened or modified. The Computer Use node kernel failed initialization twice with `os error 3`; the Edge preview is verified, but the hosted WebView2 window was not captured.

Stage-only Gitleaks found no leaks. PR #1 was squash-merged into `development` at `a130ca57561a38bc82f786e1a8f695f606cdd67a` after the independent review and all PR checks passed. The remote feature branch was deleted; this worktree tracks `development` at `B:/Mods/POE2` (current docs commit `17308bc`). Version `0.45.13.9` is synchronized to the local test app with all 20 config/profile hashes preserved. Live in-game behavior remains unverified.

## Patch operation feedback and panel theme — app 0.45.13.8

User requested live patch logs and per-module success/failure below the launcher footer, a Logs button, blue/red/green/yellow configuration states, and the same graphite/blue appearance in the game panel. Added a backend JSONL operation journal and atomically replaced progress snapshot per job. Success is reported only after the index and applied-state file are saved; a patch with no matching game data is a yellow warning. Transform/collection errors carry the exact module ID; other requested modules are marked unconfirmed after an error. Logs contain module IDs/stages/messages, not request settings or the game index path.

AHK polls progress every 200 ms, forwards it as escaped JSON, keeps the last operation's log available after restart, and only reads the internally selected `operation.jsonl` under the app's jobs directory. UI shows module rows and latest descriptions beneath the bottom action bar; the Logs dialog formats the JSONL as readable text. Cards use blue for unchanged, red for pending edits, green for confirmed applied, and yellow for warning/failure/unconfirmed. Numeric fields accept arbitrary decimal precision so migrated values do not fail an unrelated step constraint. The same WebView game panel now switches its header, tabs, controls, status bar, cards, and scrollbars to the launcher slate/blue theme.

Validation: final `scripts/verify-launcher.ps1` passed (44 engine, 15 backend, 3 binding, 8 automation safety, 13 UI tests, AHK bridge, whitespace). The backend regression tests confirm single-line JSONL, root path redaction, exact transform failure module, restore module selection, and atomic final progress. `MasterBridgeTests.ahk` verifies the live progress message is escaped JSON and the Logs command reads only the internally selected job journal. Edge headless rendered the actual `ui/index.html` with the real launcher script/catalog and a read-only mock AHK bridge; captures are `logs/verification/2026-12-13-patch-feedback/artifacts/main.png` and `game.png`. The package was synchronized to `C:/Users/Desktop/AppData/Local/Programs/PoE2Master/0.45.13.5-test`; the sync report confirms 20 config files preserved and the migrated profile untouched. Revision marker: `8fd6f33 - unified launcher; app 0.45.13.8 (test)`. The portable CI filter excludes both synthetic-index tests that require the proprietary Oodle DLL; the 13 remaining backend cases pass without that DLL, and both excluded tests pass in the full local verification with Oodle supplied. No game process was attached and no game files were changed by this UI check.

Pending: required code-review pass and live-game acceptance. Delegated agents could not start because the configured `gpt-6.1-sol` model is unsupported for this account, so no reviewer sign-off is claimed. The current PR checks passed on commit `2b264ce`. The visual capture is a real Edge rendering, not the hosted WebView2 window or a live PoE2 session.

## Branding update — app 0.45.13.7

User questioned the PoEformance-labelled navigation and requested a PoE-related icon. Renamed the same-window navigation to Painel do jogo, return to Patches, and replaced module names in the main caption with feature names. Original Atlas/skill-gem-inspired compass artwork is used by main header, panel logo, favicon, tray/window/taskbar and desktop shortcut. Credits/licenses retain upstream names. Icons have valid 16/32/48/64/128/256 PNG frames and a reproducible PowerShell generator; all 10 DOM tests pass including internal-navigation-only assertions. Installed assets/main script updated without touching migrated settings/game files. Native app process starts; current final screenshot check is blocked by node_repl's 'failed to write kernel assets ... os error 3' after reset/retry. Keep PR draft and record the limit. Prior native navigation behavior had already been verified; this change preserves its handler.

## Latest authorized work: full configuration migration

User explicitly requested migration of all current configuration and a live test. Installed app updated to 0.45.13.6 in the existing 0.45.13.5-test folder. All source profile data remains local/ignored. Original preferences/backups are preserved in the game's docs/poe2/backups/migration-20261213-120200; tiny backup SHA256 was checked before restoring.

Completed: tiny GUI Restore showed Not patched/Restored 1 file; active tiny backup removed by its own restore, safety copy retained. New engine applied 4 map/interface patches (14 files, no notFound), then restored all 14; a read-only probe compared every restored file to the original ZIP bytes with zero mismatches. Final minimum profile reapplied (14 files). Full eight-option tiny selection is preserved locally, including zoom 2.4 and light switches, while the first test excludes scene/camera changes. All 69 colors transferred; three missing catalog rules were confirmed in live stat_descriptions.csd and added disabled by default.

Copied old INI/alerts/hotkeys/MCP profile, WAV, existing session/export directories, all nonempty data TSV/JSON files; data hashes matched. Old config had no saved sessions. Configured new MCP dependency directory and changed Codex's poeformance server path to the new app (existing bridge can still talk to same port until reconnect). New explicit --migrated-profile preserves settings/applied selection without starting game attach timers; Launcher.cmd opts in only with a local profile.enabled marker. Fresh installations remain all OFF. Native API verified before monitoring: connected=0, fresh=0, inGame=0; radar/HUD/map/zone/range=1, life55/mana35, paused1, AutoPilot0/AutoFlask0. Flasks group remains disabled.

Live test blocker: Abrir jogo launched Steam, but Steam requested sign-in. User was asked to log in and enter a character/city; reply pending. The new app was subsequently closed (no crash/error event observed). Do not manipulate Steam authentication. Once user is ready, open the new app with --migrated-profile if needed, inspect visuals with monitor OFF, then explicitly activate monitor and validate state/entities/alerts. Do not activate input automation. Record post-crash stability separately; no successful live character test yet.

Migration checks: 44 engine, 11 integration/catalog, 3 binding, 8 safety/API, startup/async bridge and 10 DOM cases passed. Final minor source changes require matching installed files and required PR review/checks. Next command: git status --short, then check processes and http://127.0.0.1:7777/state. Profile files in %LOCALAPPDATA%/Programs/PoE2Master/0.45.13.5-test/profiles/current-migrated include full/test JSONs and migration-report.json.

## Original delivery checkpoint

Current objective: ship a single Redux-style launcher containing tiny/PoeRedux patch options and PoEformance live functionality. User requested all options present but OFF by default. User explicitly overrode quota-based stopping.

Branch: `feature/unified-launcher`, base `86d14aa96628cc45e83c8d96a256af8075b41099`. Worktree under `.codex/worktrees/poe2-unificado/poe2-master`, attached to chat. Existing installed app and game patches are separate from these changes.

Implemented: vendored MIT core + tests; .NET10 JSON backend; per-install backup identity and exclusive lock; running-game/external-backup guards; pending marker; compact Redux-style main screen; same-window PoEformance access; all features OFF at unified startup; monitoring explicit. Tiny audio/compact adapters use the same writer. Native Oodle DLL is supplied locally, not committed. SDK installed at `D:/IA/Tools/dotnet-10`.

Observed checks: backend builds without warnings. 44 upstream tests and 10 integration/recovery tests pass. 8 AHK automation/API safety tests, 3 input binding cases, async JSON bridge and 9 DOM cases pass. Mixed tiny sound + Redux corpse apply/restore returns original synthetic bundle bytes. Fixed BOM handling discovered by this fixture; test DLL path/lock generation and two whitespace-only edits are the other vendor changes. Stage-only secret scan found no leaks.

Crash incident: user's game crashed at 2026-12-12 22:20:35 with exception `0xc0000005` in PathOfExileSteam.exe. Causation is unknown. Installed PoEformance was stopped, Flasks group and both hotkeys disabled, future cooldown configured 2000ms, updates paused. Original settings preserved in game's `docs/poe2/backups/crash-2026-12-12`. User is testing without PoEformance; answer pending. Do not restart installed automation. New source fails closed on unreadable flask readiness and stale/disconnected/paused state. These are verified defects, not proven crash causes.

Existing tiny backup remains; never apply new engine over tiny-patched originals. Restore tiny first, verify vanilla visuals, then archive its backup. No real-game bundle writes by the new engine yet. Game's previous white rendering resolved by limiting tiny to map/interface; do not re-enable scene presets by default.

Runtime: local test package installed separately at `%LOCALAPPDATA%/Programs/PoE2Master/0.45.13.5-test` with desktop shortcut `PoE2 Master - teste`. Actual WebView2 showed 21 patch cards, every master switch OFF, native color detail editor, migration block for existing tiny backup and PoEformance navigation in the same window. No monitor activation, game input or bundle writes performed. Final package sync includes reviewed fixes.

Next acceptance step requires intentional real-game activation after clean tiny migration and the user's no-PoEformance stability test. All options remain OFF. First command: `git status --short`; verification logs under `logs/verification/2026-12-13-unified-launcher`. Do not re-enable flasks automatically. There is no remaining authorized default-on configuration work.

Publication: draft PR https://github.com/Neguchads/poe2-master/pull/1, implementation commits 2bcc4d1 and 9caa434. First public CI is green; final checks followed separately. Required reviewer found 3 issues; corrected and covered by new tests: unreadable index no longer strands pending; no-backup interrupted state has explicit acknowledged Steam-verification recovery; applied selection refreshes on success; monitor activation no longer claims connection. MasterInit moved before WebView callbacks. Reviewer confirmed all findings resolved at 9caa434, no new blockers in the delta. No merge while real-game acceptance remains unverified.
