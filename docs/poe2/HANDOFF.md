# Handoff — 2026-12-13

Current objective: ship a single Redux-style launcher containing tiny/PoeRedux patch options and PoEformance live functionality. User requested all options present but OFF by default. User explicitly overrode quota-based stopping.

Branch: `feature/unified-launcher`, base `86d14aa96628cc45e83c8d96a256af8075b41099`. Worktree under `.codex/worktrees/poe2-unificado/poe2-master`, attached to chat. Existing installed app and game patches are separate from these changes.

Implemented: vendored MIT core + tests; .NET10 JSON backend; per-install backup identity and exclusive lock; running-game/external-backup guards; pending marker; compact Redux-style main screen; same-window PoEformance access; all features OFF at unified startup; monitoring explicit. Tiny audio/compact adapters use the same writer. Native Oodle DLL is supplied locally, not committed. SDK installed at `D:/IA/Tools/dotnet-10`.

Observed checks: backend builds without warnings. 44 upstream tests and 10 integration/recovery tests pass. 8 AHK automation/API safety tests, 3 input binding cases, async JSON bridge and 9 DOM cases pass. Mixed tiny sound + Redux corpse apply/restore returns original synthetic bundle bytes. Fixed BOM handling discovered by this fixture; test DLL path/lock generation and two whitespace-only edits are the other vendor changes. Stage-only secret scan found no leaks.

Crash incident: user's game crashed at 2026-12-12 22:20:35 with exception `0xc0000005` in PathOfExileSteam.exe. Causation is unknown. Installed PoEformance was stopped, Flasks group and both hotkeys disabled, future cooldown configured 2000ms, updates paused. Original settings preserved in game's `docs/poe2/backups/crash-2026-12-12`. User is testing without PoEformance; answer pending. Do not restart installed automation. New source fails closed on unreadable flask readiness and stale/disconnected/paused state. These are verified defects, not proven crash causes.

Existing tiny backup remains; never apply new engine over tiny-patched originals. Restore tiny first, verify vanilla visuals, then archive its backup. No real-game bundle writes by the new engine yet. Game's previous white rendering resolved by limiting tiny to map/interface; do not re-enable scene presets by default.

Runtime: local test package installed separately at `%LOCALAPPDATA%/Programs/PoE2Master/0.45.13.5-test` with desktop shortcut `PoE2 Master - teste`. Actual WebView2 showed 21 patch cards, every master switch OFF, native color detail editor, migration block for existing tiny backup and PoEformance navigation in the same window. No monitor activation, game input or bundle writes performed. Final package sync includes reviewed fixes.

Next acceptance step requires intentional real-game activation after clean tiny migration and the user's no-PoEformance stability test. All options remain OFF. First command: `git status --short`; verification logs under `logs/verification/2026-12-13-unified-launcher`. Do not re-enable flasks automatically. There is no remaining authorized default-on configuration work.

Publication: draft PR https://github.com/Neguchads/poe2-master/pull/1, implementation commits 2bcc4d1 and 9caa434. First public CI is green; final checks followed separately. Required reviewer found 3 issues; corrected and covered by new tests: unreadable index no longer strands pending; no-backup interrupted state has explicit acknowledged Steam-verification recovery; applied selection refreshes on success; monitor activation no longer claims connection. MasterInit moved before WebView callbacks. Reviewer confirmed all findings resolved at 9caa434, no new blockers in the delta. No merge while real-game acceptance remains unverified.
