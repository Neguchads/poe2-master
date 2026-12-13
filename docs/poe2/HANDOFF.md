# Handoff — 2026-12-13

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
