# Third-party components

The original PoEformance/AHK host remains MIT (root LICENSE). The backend is a separate executable communicating via JSON files; its combined distribution is AGPL-3.0-or-later because it links LibGGPK3. See backend/LICENSE. Do not label the entire binary package MIT-only.

| Component | Pinned source/version | License/use |
| --- | --- | --- |
| PoEformance | original fork base `86d14aa96628cc45e83c8d96a256af8075b41099` | MIT; existing application preserved |
| PoeRedux.Core and tests | [Gineticus/PoeRedux](https://github.com/Gineticus/PoeRedux/tree/9048ffa01f01110f53db97e51bbe73fc05807b00) | MIT, Copyright 2026 Gineticus; license in vendor/PoeRedux/LICENSE |
| tiny-poe2smoother | [kengzzzz/tiny-poe2smoother](https://github.com/kengzzzz/tiny-poe2smoother/tree/1115d94d4e246ec6ad78bf6457ed572c8062ad9b) | MIT, Copyright 2025 kengzzzz; license in vendor/tiny-poe2smoother-LICENSE |
| LibGGPK3.LibBundledGGPK3 / LibBundle3 | NuGet 2.7.5, source commit `f2e1a39b3f99b4c1f35a6dd22754d43cc58d208c` | AGPL-3.0-or-later (verified NuGet metadata); linked only by backend |
| BCnEncoder.Net | NuGet 2.3.0 | MIT; transitive dependencies recorded in packages.lock.json |
| AutoHotkey v2 | supplied separately by package builder | GPL v2; copy its license.txt with runtime |
| WebViewToo, WebView2 loader | existing Lib/ tree | retain upstream notices/licenses in Lib/ |
| jsdom | 26.1.0 | MIT; development tests only, never shipped in runtime |

Adaptations: backend/TinyAdapters.cs ports tiny's sound-block and ClientStrings transforms and DAT heap strategy to C#. Sound targeting conservatively preserves whole mechanics/boss/startup subtrees. Presets adapt tiny's Clarity/Balanced/Performance intent to Redux patch switches; they do not promise identical outputs. Rust and the GPL ooz vendor are not linked or bundled.

Vendored Redux changes: strip a UTF16 BOM before line-anchor transforms (covered by mixed apply/restore test); enable NuGet lock generation; test project accepts an external OodlePath; remove two trailing spaces; extend the PoE2 catalog with three migration rules confirmed in live stat_descriptions.csd, without changing generated files or enabling the new rules by default. No upstream shell/UI executable is launched.

Oodle is proprietary and is NOT committed. Local builds require a legally obtained compatible oo2core.dll. The local package builder copies the provided DLL for use on this machine; no binary release is published by this task. Public binary distribution requires resolving redistribution rights and including all corresponding source/license notices for linked copyleft dependencies. Source repositories and dependency versions above identify the inputs.
