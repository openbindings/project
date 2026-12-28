# Illustrating operations, bindings and dependencies

## One symbol per concept

Use one rounded hexagon for each concept in a row or glossary. The three
symbols are the layers of [Lift](identity.md), shown separately at equal size
with the same outer bounds and corner radius. Overlay them and the edges line
up. Always keep the label visible.

![Operation shown as a solid hexagon, binding as a continuous outline and dependency as a perforated outline.](../specimens/concepts.svg)

- **Operation · What can I ask for?** The [solid hexagon](../assets/generated/operation.svg)
  represents the capability. Keep it stationary when the provider changes.
- **Binding · How can I call it?** The [continuous outline](../assets/generated/binding.svg)
  describes a realization of the operation through a source.
- **Dependency · What does my software need?** The [perforated outline](../assets/generated/dependency.svg)
  leaves room for a provider. Use the binding’s path and weight with 18
  evenly spaced dashes. The interruption distinguishes the need from its
  fulfillment. Keep the interior empty in the standalone symbol.

## Show relationships in context

### Offset homepage hero

Offset shows how the same operation can meet a consumer’s need through
different bindings. Start with the three paths from Lift, before any
translation or clipping. Keep the concept row below the hero at one symbol
per concept.

| Open dependency | Satisfied via gRPC |
| --- | --- |
| ![Three continuous outlines around one solid operation inside a dashed perimeter.](../docs/evidence/offset/open.png) | ![The gRPC outline fits the perimeter exactly. HTTP and CLI recede and the operation stays fixed.](../docs/evidence/offset/satisfied.png) |

- **Open.** Center one solid operation. Fan exactly three continuous
  outlines around it. Label them HTTP, gRPC and CLI, with a leader to each
  outline. Enclose them in one stationary, 18-dash dependency. The three
  bindings are alternatives. Their presence alone leaves the need open.
- **Preview.** Hover over a line or label, focus its label or tap it.
  Hold the fan still. Rotate and expand that binding until it follows the
  dependency’s exact path. Fade the other two bindings and their leaders.
  Replace the dashes with the continuous line and announce *Satisfied via
  gRPC* (or the selected alternative) when the two paths coincide.
- **Release.** Moving away, leaving keyboard focus, tapping the same
  binding again or pressing Escape restores the open view. Switching
  bindings starts from the current positions. Keep the operation and the
  three labels stationary throughout.

The interaction previews a host choosing one suitable binding. The
dependency still exists after selection. It names the operation and
leaves the choice of realization to the host. This example assumes all
three choices are suitable. It makes no call and leaves the project board
unchanged.

### Project board

On a project board, label the operation `tasks.create` and show its contract
once, for example **Text title → Text ID**. Leave the dashed outline empty
until a provider is selected. Then close the line and place a smaller solid
operation inside it, about 40% of the outer height. Reserve checkmarks for
the result of a check.

The consumer declares a dependency and refers to the operation. A host
can connect a suitable provider. Leave the declaration visible through
every state, including after the host has satisfied it.

![A compatible provider has a check and a dotted path to an empty outline. Selecting it closes the outline and draws a layered connection. A numeric ID fails the check and leaves the outline empty.](../specimens/dependency-states.svg)

### Reading a connection

- **Available.** A dotted guide ends at a provider with a checkmark. The
  central outline stays empty until the host makes a selection. Label the
  need *Unsatisfied* and keep only the dependent action unavailable.
- **Connected.** Draw the selected path as layered strokes, close the
  outline around the operation and label the need *Satisfied*. Existing cards
  stay where they are. The board can now add a task.
- **Mismatch.** Withdraw the affected path and replace its check with a
  cross. Name the incompatible value beside it. If another provider was
  already selected, preserve its connection.
- **Restored.** Bring back the candidate’s dotted guide. Restoring
  compatibility leaves selection to the host. Disconnecting a provider
  preserves saved tasks and any draft.

On a teaching surface, let readers connect a provider first. Offer **Try a
mismatch** beside Reset to reveal the failure case. For example, change the
engineering service’s output from a text ID such as `"ENG-42"` to a number
such as `42`. Keep the name, title and board document fixed so readers can
see which change broke the match.

### What the check means

A shared name can identify a candidate. The provider must accept what the
consumer may send. The consumer must accept what the provider may return,
including error-shaped outputs. Respect any binding kind constraints on the
dependency. The board example allows either kind and compares simple types.
The host assumes both services create tasks and that it can use their APIs.
A schema check alone cannot establish behavior, permission or availability.

## Motion and access

- In Offset, vary the spacing and rotation of the three bindings on a
  ten-second loop. Allow about 740 ms to align and 490 ms to return.
  Pause stops the loop while keeping previews available. Stop background
  motion offscreen and preserve the pause setting after a preview.
- Keep targets at the resting outlines while they expand. Give each
  protocol a visible focus indicator and an accessible button name.
  Provide a complete open illustration with labels when scripting is
  unavailable. Show interaction hints only when the controls work.
- Draw a connection from provider to dependency on selection. Only a user
  action that invokes the operation should send a marker out and back. A
  failed check withdraws a path without showing an invocation.
- Under reduced motion, show a complete still frame and apply state changes
  immediately. Keep the same visible labels and keyboard actions. Give
  automatically moving artwork a pause control and an accessible name.
- Use one foreground color with adequate contrast. Preserve visible text,
  outlines, dashes and endpoint symbols in light, dark and forced colors.
  Hide redundant marks from assistive technology when adjacent text already
  supplies the meaning. Announce changes to the available action.
- At narrow widths, stack the endpoints and turn the path. Keep the labels
  upright and give the central shape space. In a terminal or prose-only
  view, use names and states directly.

See the [foundations](../experience/foundations.md) and
[adoption record](../docs/slices/concept-illustrations.md). This is guidance
for official illustrations. The [specification](https://github.com/openbindings/spec)
owns the meaning of the document.
