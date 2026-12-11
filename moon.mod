// Learn more about moon.mod configuration:
// https://docs.moonbitlang.com/en/latest/toolchain/moon/module.html
//
// To add a dependency, run this command in your terminal:
//   moon add moonbitlang/x
//
// Or manually declare it in `import`, for example:
// import {
//   "moonbitlang/x@0.4.6",
// }

name = "azhzx/mk48"

version = "0.2.0"

readme = "README.mbt.md"

repository = "https://github.com/azhzx/mk48.mbt"

license = "AGPL-3.0-or-later"

keywords = [ "game", "naval", "mk48" ]

preferred_target = "js"

description = "MoonBit rewrite of mk48.io, a multiplayer naval combat game"

import {
  "moonbitlang/async@0.22.10",
}
