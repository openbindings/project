# OpenBindings identity

Status: stable
Identity revision: 2

## Lift

The OpenBindings mark puts the solid operation in front. A continuous
binding and a perforated dependency rise behind it toward the upper right.
The operation gives the mark its weight, even when the outlines are hard to
see at favicon size. The three [concept icons](concept-illustrations.md)
are the individual layers of this mark.

![Lift](../assets/openbindings-glyph.svg)

## Use

- Use the [display master](../assets/openbindings-glyph.svg) above 32 CSS
  pixels. Its binding and 18-dash dependency share a fine stroke.
- Use the [small master](../assets/openbindings-glyph-small.svg) through
  32 CSS pixels. It preserves the operation, offset and corner geometry.
  Heavier outlines, six longer dashes and wider gaps keep the layers distinct.
  Use at least 24 pixels in interface chrome. The [adaptive favicon](../assets/generated/favicon.svg)
  can render down to 16 pixels.
- Preserve the square view box, layer order, angle and transparent gaps.
  Use one color, usually the surrounding text color. Both masters inherit
  `currentColor`. When inlining multiple copies, give each clip path a unique
  ID and update its references.
- Leave at least a quarter of the mark’s width clear on each side of a
  standalone placement. Compact chrome and favicons can use their container
  padding.

Review the [identity specimen](../specimens/identity.html) on light and dark
surfaces. The [manifest](../assets/manifest.json) lists the exported assets.

## Compositional freedom

OpenBindings has no canonical wordmark and no fixed glyph-and-name lockup. The
glyph may sit beside the correctly spelled name “OpenBindings” in any legible
typography, weight, spacing, case treatment, or arrangement appropriate to the
surface. Conventional baseline alignment and balanced optical spacing are
useful craft choices, not identity requirements.

Typography accompanying the glyph remains live surface expression. Do not
trace a particular treatment into an asset, designate one specimen as the
required lockup, or reject a composition merely because it uses a different
typeface. The glyph is the stable identity asset.

## Accessibility

The SVG deliberately carries no `role`, `title`, or `aria-label` because the
correct semantics depend on its use:

- When visible “OpenBindings” text appears beside it, treat the glyph as
  decorative with `aria-hidden="true"` or an empty image alternative.
- When it is the only brand identifier in an interactive control, give the
  control the accessible name “OpenBindings.”
- A favicon receives its identity from the document title and does not need an
  embedded accessible name.

## Variants and distribution

Run `npm run generate` after changing the masters. The generated
inline marks, concept icons and favicon are committed so non-JavaScript and offline
consumers can copy exact bytes. Their provenance header identifies the source
and identity revision.

Until a released design package proves useful across languages, consumers pin
the revision in their adoption record and commit the appropriate generated
variant. This keeps Web, an offline Go binary, and static workbench assets
equally reliable without introducing a runtime network or package dependency.
