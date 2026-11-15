# Release channels

- **Stable:** tagged `vMAJOR.MINOR.PATCH`, published after distribution validation. `/releases/latest` points to the most recent stable release once one exists.
- **Preview:** a version with a prerelease suffix, marked **Pre-release**. It can include known limitations and does not automatically replace a stable release.

No stable release has been published yet.

## Microsoft Store and GitHub

| Channel | Version, updated 11 November 2026 | Download |
| --- | --- | --- |
| Microsoft Store, Windows x64 | **0.7.4** (package 0.7.4.0) | [Install from Microsoft Store](https://apps.microsoft.com/detail/9MW9G4MGBXZL) |
| GitHub preview, portable and CLI | **0.7.5 RC3** | [Release downloads and notes](https://github.com/congestedai/Forma/releases/tag/v0.7.5-preview.rc3) |

New previews arrive on **GitHub first**; Store updates follow Microsoft's review and may arrive later. Store availability does not certify every CAD tool or establish a new Stable channel.

Each release includes notes, downloads and `SHA256SUMS.txt`. Current asset names are `Forma-windows-x64-portable.exe` and `Forma-cli.tgz`. The 0.7.5 candidate has its own tag. Earlier 0.7 addresses still point to the previous release. Installed metadata and SHA256SUMS identify the build. Existing names are retained for compatibility.

Notes distinguish checked platforms, measured improvements and known limitations. Performance targets and universal compatibility are not claimed without supporting evidence. The original application source and development history are private.

## Current preview

Animation is experimental. For now, the most practical way to set up motion is with an AI agent connected through MCP. We are improving manual setup in the interface to make it simpler and more intuitive.

[Alien Forma 0.7.5 RC3](https://github.com/congestedai/Forma/releases/tag/v0.7.5-preview.rc3) adds branching ducts, selection-based edge finishing, folding box templates, face sketches attached to folded panels and improvements to MCP tool guidance and 3MF painting. [Demos and notes](https://congestedai.github.io/Forma/updates/0.7.5.html).

[Alien Forma 0.7.4 Preview](https://github.com/congestedai/Forma/releases/tag/v0.7.0-preview.rc7) introduces Animation, coordinated joints, per-joint keyframes, partial poses, visual deformation and sampled distance inspection. It improves camera/selection control, MCP connection feedback, complex assembly editing/opening, captures and project operations. Exact Windows portable and CLI checks passed. [The original 0.7.0 CLI passed native installation and basic CAD/MCP checks on Linux x64, macOS Intel and Apple Silicon](https://github.com/congestedai/Forma/actions/runs/42731199567). Structural solver components are not included in public downloads. [Update and imagery](https://congestedai.github.io/Forma/updates/0.7.0.html).

## Previous previews

[0.6.9-preview.20261106](https://github.com/congestedai/Forma/releases/tag/v0.6.9-preview.20261106) adds lighting and material controls, MCP raster tracing, SVG positioning, Sketch reference calibration, Pocket limits, three-point arcs and 3MF inspection. Windows x64 passed portable and CLI smoke tests. [Linux x64 and both macOS architectures passed CLI and browser smoke tests for this exact download](https://github.com/congestedai/Forma/actions/runs/42278917809).

[0.6.8-preview.20261103-rc3](https://github.com/congestedai/Forma/releases/tag/v0.6.8-preview.20261103-rc3) consolidates recent modeling, technical drawing, packaging and visible MCP work. It corrects thin hinged-lid box defaults and paint-stroke confirmation. Launch materials use the actual F1 v20 (70 bodies, 634 nodes), an A3 general arrangement, packaging and a multicolor keychain. These are digital examples, not physical fabrication or performance certification. Technical exports retain some Portuguese labels. Windows checks identify the final portable and CLI; [CLI/browser checks for this exact package passed on Linux x64, Mac Intel and Apple Silicon](https://github.com/congestedai/Forma/actions/runs/41769993463), using Node.js 22.12.0. No Mac/Linux Electron distribution is supplied.

[0.6.3-preview.20261101](https://github.com/congestedai/Forma/releases/tag/v0.6.3-preview.20261101) adds a compact wordmark, Windows product metadata and icon, and Microsoft Store packaging preparation. The GitHub portable remains unsigned; Store availability does not sign that separate executable. Historical Store release: 0.6.4.0, superseded by 0.6.8.0. [Native installation and basic CAD checks](https://github.com/congestedai/Forma/actions/runs/41343434811) passed for the GitHub 0.6.3 package on Linux x64 and both Mac architectures.

[0.6.2-preview.20261101](https://github.com/congestedai/Forma/releases/tag/v0.6.2-preview.20261101) introduces eight local interface languages and automatic detection, the Alien Forma product name, and an MCP automation-language correction. 0.6.1 is superseded because its MCP browser startup can fail on non-Portuguese systems. Published assets are preserved unchanged.
