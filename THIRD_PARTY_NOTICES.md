# Third-party notices

This repository as a whole is **AGPL-3.0-or-later** (see [LICENSE](LICENSE)) because it is a
derivative work of mk48.io. It also contains third-party components under their own terms,
listed here.

This file, [NOTICE](NOTICE) and the [licenses/](licenses/) directory ship with every
distributed copy of the project — the Git repository, the mooncakes.io package, and the
browser bundle built by `./build.sh` / the `pages` workflow. The hosted demo
(<https://azhzx.github.io/mk48.mbt/>) serves the same files under `/legal/`, and the About
dialog links to them.

## Bundled in `web/static/pkg/mk48.js`

### MoonBit core standard library — 1.0.0-rc1+3c0520448

- Upstream: <https://github.com/moonbitlang/core>
- License: **Apache-2.0**, full text in [licenses/Apache-2.0.txt](licenses/Apache-2.0.txt)
- Copyright 2025 International Digital Economy Academy (IDEA), <https://www.idea.edu.cn/>
- The MoonBit compiler links core into every executable target, so the browser bundle
  `web/static/pkg/mk48.js` contains compiled core code.
- core ships its own NOTICE for files derived from fdlibm, V8 and Go. It is reproduced
  verbatim in [licenses/moonbit-core-NOTICE.txt](licenses/moonbit-core-NOTICE.txt), which
  satisfies Apache-2.0 section 4(d) for the distributed bundle.

## Dependencies that are not bundled

### moonbitlang/async — 0.22.10

- Upstream: <https://github.com/moonbitlang/async>
- License: Apache-2.0 (same text as [licenses/Apache-2.0.txt](licenses/Apache-2.0.txt))
- Declared in `moon.mod` and used by the native/bridge packages. The web client package
  does not import it, so it is **not** part of `web/static/pkg/mk48.js`.

## Ported upstream code and assets

mk48.io (<https://github.com/SoftbearStudios/mk48>) is AGPL-3.0-or-later and is covered by
[LICENSE](LICENSE) and [NOTICE](NOTICE), not by this file: the MoonBit packages are a
translation of its Rust sources, and `web/static/data/` holds its sprite atlas, textures,
audio sprite and logo.

## How the obligations are met

| component | license | obligation | where |
|---|---|---|---|
| mk48.io (upstream code and assets) | AGPL-3.0-or-later | keep the license, mark changes, state provenance | `LICENSE`, `LICENSE_AGPL`, `NOTICE` |
| MoonBit core | Apache-2.0 | include the license text, retain the NOTICE, state the copyright | `licenses/Apache-2.0.txt`, `licenses/moonbit-core-NOTICE.txt` |
| moonbitlang/async | Apache-2.0 | declared, not redistributed | `moon.mod` |

Nothing in this repository relicenses core or any other third-party component.
