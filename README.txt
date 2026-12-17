Alien Forma — parametric CAD with AI tools through MCP

Alien Forma is parametric CAD by CongestedAI, with local modeling, painting and texturing tools, plus MCP integration for compatible AI assistants. “Forma” is the application's short name. Free for personal, non-commercial use; commercial use follows the terms — https://github.com/congestedai/Forma/blob/main/LICENSE.txt.

Microsoft Store — https://apps.microsoft.com/detail/9MW9G4MGBXZL?cid=af094_github_readme · Official website — https://congestedai.github.io/Forma/ · GitHub downloads — https://github.com/congestedai/Forma/releases · Install with a command — https://congestedai.github.io/Forma/INSTALACAO.html#macos-and-linux-command-line · Installation — https://congestedai.github.io/Forma/INSTALACAO.html · MCP — https://congestedai.github.io/Forma/MCP.html · Themes — https://congestedai.github.io/Forma/TEMAS.html

This repository contains official downloads, release notes, documentation, issue reports and distribution validation scripts. The original application source code is private. This repository does not grant an open-source license for the application.

Downloads

Animation is experimental. Edit studies and keyframes in Animation, or connect an MCP assistant to inspect sampled motion.

| Distribution | Requirements |
| --- | --- |
| Microsoft Store — https://apps.microsoft.com/detail/9MW9G4MGBXZL?cid=af094_github_readme_table | Windows 10/11 x64. Install and manage updates through the Store. |
| Windows x64 portable | Run the executable; Node.js is not required. Preserve the adjacent Forma-data folder when updating. |
| Command-line package (.tgz) | Node.js 22.12 or newer; includes the compiled browser application and MCP bridge. |

Alien Forma 0.8.0 — CAD in motion — https://github.com/congestedai/Forma/releases/tag/v0.8.0 adds local physical textures, formed-shape previews, advanced surfaces and editable keyframes. See the three-cylinder engine in motion — https://congestedai.github.io/Forma/updates/0.8.0.html.

Downloads and SHA256SUMS.txt are attached to each release — https://github.com/congestedai/Forma/releases. Alien Forma 0.7.4 Preview — Assemblies in motion — https://github.com/congestedai/Forma/releases/tag/v0.7.0-preview.rc7 adds a dedicated Animation workspace, joint keyframes, coordinated poses, sampled inspection and a more direct MCP workflow. It also improves complex-assembly opening/editing, camera and selection control, motion captures and everyday project operations.

Previous maintenance build: 0.7.4. This patch improves MCP discovery and continuity between agents. The Microsoft Store installation includes its own Node runtime for MCP. Check versions and channels — https://congestedai.github.io/Forma/VERSOES.html. Windows x64 portable and embedded-Node MCP checks passed for 0.7.4. The original 0.7.0 CLI installation and basic MCP modeling/capture/export/save-reopen checks passed on Linux x64, macOS Intel and Apple Silicon — https://github.com/congestedai/Forma/actions/runs/42731199567.

Explore the 0.7 update — https://congestedai.github.io/Forma/updates/0.7.0.html · Technical drawing PDF — https://github.com/congestedai/Forma/blob/main/docs/assets/robot-arm-general-arrangement.pdf

The motion overlay is a presentation annotation. The arm and drawing are digital design studies, not physically certified mechanisms or complete fabrication instructions. Structural analysis is experimental and requires external supported solver components; these are not bundled in the public downloads. Native sheets retain some Portuguese labels.

Earlier design examples

The F1 v20 study contains 70 bodies and 634 history nodes, with image-derived markings, hardware details and technical views. Its A3 general arrangement uses third-angle projection, orthographic views at 1:2 and an isometric view at 1:5. View the drawing PDF — https://github.com/congestedai/Forma/blob/main/docs/assets/f1-v20-general-arrangement.pdf or explore the screenshots — https://congestedai.github.io/Forma/#drawings. The native export retains some Portuguese labels. This is a CAD design example, not a physically validated RC-car kit or complete fabrication documentation.

Additional examples demonstrate foldable 3D boxes, rigid boxes with separate lids, foldable laser plans with distinct vector cut/score lines, and an image-derived three-color keychain. Assembled packaging poses are digital previews; material settings and hinge durability need physical testing.

Kraft packaging: AI-finished presentation based on a real native Alien Forma capture. The original viewport image — https://github.com/congestedai/Forma/blob/main/docs/assets/packaging-kraft-viewport.png is also available. This is a digital design example, not a physically validated carton.

Alien Forma 0.9.4 is the current stable release. Watch the 97-step RC car build, compare a pair of cornering runs and inspect how a planter float moves — https://congestedai.github.io/Forma/. Download the portable and CLI — https://github.com/congestedai/Forma/releases/tag/v0.9.4.

Previous release 0.9.0. Explore the Solar Reducer — https://congestedai.github.io/Forma/solar.html#sample.

Previous release 0.8.2. Try the interactive Clicker Tríade MX, watch its assembly and read what changed — https://congestedai.github.io/Forma/updates/0.8.2.html. Read each release note for platform coverage and known limitations.

Interface languages

Portuguese, English, Spanish, German, French, Japanese, Russian, and Simplified Chinese. Automatic detection follows browser/system preferences. Change the language in File → Preferences; the choice is saved locally. Language packs work offline and preserve project names, expressions, and model data. Translations are AI-assisted and feedback is welcome.

Use and support

Free for personal, non-commercial use. Contribute US$1 to support Alien Forma — https://www.patreon.com/c/FormaCAD.

Personal and commercial use conditions are described in the license — https://github.com/congestedai/Forma/blob/main/LICENSE.txt, also supplied with the application. Contributions fund development. All users receive the same CAD tools.

Multicolor 3MF

Printing in several colors? In File, choose 3MF and select Anycubic Slicer Next under the 3MF destination. Open the file as a project to load filament assignments for parts, height bands and painted faces. Universal 3MF stays available for standard color and texture data.

The slicer profiles support up to 16 print colors. They use a generic PLA preset and a 0.4 mm nozzle. Check your printer, nozzle, materials, spool mapping and part positions before slicing. Image textures do not become filaments. We verified color assignments by opening and saving ten test files with Anycubic Slicer Next 2.0.0.7 on Windows. The Bambu Studio / OrcaSlicer profile is experimental and has not been verified in those applications.

AI and MCP

Already using 0.9.4? Download the updated build to get the MCP fix. In Forma, choose MCP → Copy connection and paste it into your current chat. Forma now configures its own connection without requesting a global reload of other MCP servers.

If another tool is in use, wait before confirming a new plugin installation in Codex. Codex may apply pending changes to other tools during installation. Copy connection works without installing a plugin when the assistant has permission to use an interactive local terminal.

In the intended window, choose MCP → Copy connection and paste the instructions into your current chat. If the client reports “Transport closed”, an assistant with permission to use an interactive local terminal can continue in the same chat through the official Forma connector. It checks the window and, after a confirmed model read, the document identity. Review the current state before retrying any interrupted edit.

Alien Forma is developed with the help of AI tools. MCP allows compatible clients to inspect and modify projects through the application's available tools. The integration is not exclusive to a particular provider or model. Results depend on the client's capabilities and configuration. See MCP setup — https://congestedai.github.io/Forma/MCP.html.

Credits and feedback

Alien Forma uses third-party libraries under their own licenses, including React, Three.js and Manifold. The complete notices — https://github.com/congestedai/Forma/blob/main/THIRD_PARTY_NOTICES.txt accompany every distribution. Alien Forma's license does not restrict rights granted by those libraries' authors.

Report a problem — https://github.com/congestedai/Forma/issues/new/choose with the exact version and a small reproduction. Community feedback is welcome through Issues. Pull requests are limited to invited collaborators. Never publish passwords, keys, personal documents or confidential projects.

Repository addresses, the forma command and .forma.json files retain their names for compatibility.

Privacy and security reporting — https://congestedai.github.io/Forma/SECURITY.html
