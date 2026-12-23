# Illustrating operations, bindings and dependencies

Use these forms when explaining OpenBindings. Each answers a question a
reader can ask about a piece of software. Keep the forms recognizable when
the labels, examples, layout or motion change.

![An operation has a solid central dot. A binding layers overlapping outlines. A dependency pairs an operation with an empty dashed outline.](../specimens/concepts.svg)

## Start with the operation

**What can I ask for?** Draw a solid dot at the center of a closed, rounded
hexagonal outline. Keep the dot stationary when the implementation changes.
A second inset contour can reinforce the silhouette at larger sizes.

For a project board, label the operation `tasks.create`. Show the contract
once beside the operation, for example **Text title → Text ID**. A reader
should be able to point to that same dot before and after a provider switch.
The dot carries the identity of the operation. Reserve checkmarks for the
result of a check.

## Layer the binding

**How can I call it?** Repeat the rounded outline with small changes in
position and angle. Let the contours cross while leaving enough space to
follow individual strokes. In a connection diagram, carry the same idea
along a curve as a group of fine lines that cross and open out again.

One binding describes a realization of an operation through a source.
A layered drawing can represent **one** binding. Use labels or separate
endpoints to count actual bindings. On the homepage the iris uses 30
contours and three illustrative callouts, HTTP, gRPC and CLI. The density
is an optical choice. At smaller sizes remove contours before making the
lines too faint to read.

The [five-path identity glyph](identity.md) remains the official mark.
Construct illustrations from their own geometry. Keep the identity asset
intact wherever it identifies the project.

## Leave the dependency open

**What does my software need?** Pair the operation with a second, empty
outline drawn in short dashes. The interruption belongs to the consumer’s
need. Use a clear gap or overlap between the two shapes so the open outline
can still be traced. In a live example the empty outline can stand alone
beside the operation name and contract.

The consumer declares a dependency and refers to the operation. A host
can connect a suitable provider. Leave the declaration visible through
every state, including after the host has satisfied it.

![A compatible provider has a check and a dotted path to an empty outline. Selecting it closes the outline and draws a layered connection. A numeric ID fails the check and leaves the outline empty.](../specimens/dependency-states.svg)

### Reading a connection

- **Available.** A dotted guide ends at a provider with a checkmark. The
  central outline stays empty until the host makes a selection. Label the
  need *Unsatisfied* and keep only the dependent action unavailable.
- **Connected.** Draw the selected path as layered strokes, close the
  outline around the dot and label the need *Satisfied*. Existing cards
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

- Keep the dot and labels still as the iris turns. Use a slow, reversible
  change in the spacing and angle of the contours. Keep the pause control
  clear of callouts and stop background motion offscreen.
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
