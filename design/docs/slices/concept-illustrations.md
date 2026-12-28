# Concept illustrations

**Migration** · `concept-illustrations` · OpenBindings maintainers

## Scope

A reader should be able to see which part of an interaction stays fixed,
which part can change and which capability the consumer needs. The
[illustration guide](../../brand/concept-illustrations.md) and its
[three forms](../../specimens/concepts.svg) and
[connection states](../../specimens/dependency-states.svg) are the reference.

This is an official editorial expression. The [identity](../../brand/identity.md)
owns Lift and its three named layers. The [foundations](../../experience/foundations.md)
supply the motion, contrast and focus expectations. Spec owns document
semantics, and Web owns the interaction and deployment. This slice does
not change the active verbal-identity work, any public token or a component API.

## Offset homepage hero

[Offset](../../brand/concept-illustrations.md#offset-homepage-hero) replaces
the iris. Each labeled outline is one binding. Keeping the operation still
and letting just one outline close the dashed perimeter shows the host’s
choice. The standalone symbols and project board retain their own roles.

[Local review of the open and satisfied states](../evidence/2026-12-28-offset.md)

## Revision 2

[Local review and screenshots](../evidence/2026-12-28-lift.md)

[Decision 0005](../decisions/0005-lift.md) adopts the single-symbol row.
Web uses the original layer paths in its static row and the interactive board.
The earlier evidence below documents the first illustration system.

## Initial evidence and decisions

| Source at inventory | Observation | Decision |
| --- | --- | --- |
| [Design at d9325ff](https://github.com/openbindings/project/tree/d9325ff5fc933b7b85bf6309d2f17c44256359a4/design/brand) | The identity uses overlapping outlines. It has no separate teaching marks for operations or dependencies. | Keep the glyph intact and draw the related forms separately. |
| [Web at aa50005](https://github.com/openbindings/web/blob/aa5000546263fd206d1501ba0ebe017250cf9d22/site/pages/index.html) | The schematic lists several ways to call an operation. The document explorer makes adding bindings visible. | Keep the explorer available. Give the dependency its own interaction, starting with an action that cannot yet run. |
| [Web candidate c27711a](https://github.com/openbindings/web/commit/c27711acd6066a7c93183fd9735d1004f7ea9a7c) | The same operation survives a provider switch. A change to the return type breaks only the affected match. | Show the contract once. Put the optional mismatch beside Reset so the first decision is which provider to connect. |

Both repositories were clean at inventory. The initial adoption is the
[Web homepage](https://github.com/openbindings/web/pull/59). Elements,
the workbench, authorization pages and the CLI have no corresponding
editorial illustration in this migration. Their controls and output stay
unchanged. Future surfaces can adapt the guide when teaching these concepts.

## Review criteria

- Read the three marks in a still frame and distinguish a candidate from a
  connection without color.
- Preview HTTP, gRPC and CLI in turn. Each continuous line should coincide
  with the dashed perimeter, and the operation should remain still. Clear
  the preview and confirm that the dashed line returns.
- Connect either service with the keyboard. Create a task. Switch providers
  and confirm that the displayed operation and dependency stay unchanged.
- Change the engineering ID type while Design is selected and again while
  Engineering is selected. The first selection survives. The second becomes
  unsatisfied. Restoring a match leaves selection open.
- Keep the solid operation, callouts and code readable with reduced motion or scripting
  disabled. Reflow the board and providers on small screens.
- Review [staging evidence](../evidence/2026-12-23-concept-illustrations.md)
  before recording adoption on a released surface.
