# Compatibility policy

## Separate claims

OpenBindings makes three different kinds of claims. They must not be collapsed
into one version number or one release event.

### Specification compatibility

Each implementation owns and publishes the specification versions it accepts
and the narrower range it has tested. The SDK records its applied
specification revision; `ob --version` reports the OpenBindings release and
revision the CLI applies.

An implementation version is independent of the specification version. A
release of the SDK or `ob` does not imply a specification release, and a
specification release does not imply that an implementation must be
republished.

### Component compatibility

Package manifests own real runtime and build dependencies. For example, `ob`
owns its pinned dependency on the SDK. This repository does not replace
package-manager dependency resolution.

## Change impact

Use these categories in pull requests and release notes:

| Impact | Meaning | Project action |
| --- | --- | --- |
| `local` | Only the component's own behavior or presentation changes | Component CI only |
| `editorial` | Meaning and required behavior are unchanged | Component CI; downstream review only if wording is normative |
| `compatible` | Observable behavior is added or changed without invalidating supported consumers | Component CI; adopting consumers run their own dependency-update checks |
| `cross-repository` | Compatibility declarations or cross-repository behavior may change | Review affected contracts and run actual consumer checks |

“Prose-only” does not automatically mean editorial. Normative prose can change
implementation requirements even when no schema changes. When impact cannot be
settled mechanically, validation stops for a maintainer ruling.

## Supported combinations

Support duration and maintained specification lines are explicit project
decisions. Ordinary CI follows [component development](development-loop.md).
The maintained reference engine is Rust, with a TypeScript facade. A
compatibility claim requires its own tests.
