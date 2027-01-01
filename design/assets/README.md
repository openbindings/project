# Assets

This directory contains canonical OpenBindings identity sources and committed
generated variants.

- [`openbindings-glyph.svg`](openbindings-glyph.svg) is the presentation-neutral
  display master. [The small master](openbindings-glyph-small.svg) provides
  the optical adjustment for sizes through 32 pixels. Both are Lift.
- [`manifest.json`](manifest.json) names the identity revision, generated
  variants, intended uses, and current consumers.
- `generated/` is written by `npm run generate` and checked by `npm test`.

Do not edit a generated asset in either this repository or a consumer. Edit
the masters, keeping the named paths in paint order. Run `npm run generate:assets`
and `npm test` in `design/`. The generator also exports the three display
layers as standalone icons. Copy the generated files into each adopting
consumer and verify them there.

Usage, clear space, minimum size, and accessibility rules are in
[`brand/identity.md`](../brand/identity.md). Wordmarks, social cards, and
product-specific compositions are not yet part of the adopted identity system.
