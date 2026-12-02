# OpenBindings project coordination

This repository owns the OpenBindings project's cross-repository coordination
policy, the catalog of repositories and the refs they integrate on, and the
project design sources. It does **not** contain normative specification text,
publish component packages, or require the component repositories to release
in lockstep.

The normative specification remains in
[`openbindings/spec`](https://github.com/openbindings/spec). The
[reference SDK](https://github.com/openbindings/sdk), CLI, shared interfaces
and website remain independently owned and independently versioned. Project
design sources live in [`design/`](design/) with separate nonnormative
authority.

## Semantic authority

Repository membership does not create semantic authority. For any
OpenBindings source, the exact binding specification it names governs its
source and binding semantics. That specification decides whether and on what
terms another artifact, protocol, or model is incorporated; no upstream
authority applies automatically.

An implementation may complete behavior that its binding specification leaves
open, but that completion remains implementation-defined. A test that
exercises that local behavior must not report it as portable meaning of the
binding-specification identifier. The OpenBindings project's own brownfield
candidates choose close upstream deference and require the OBI-B-02
completeness floor before first publication. Those are project quality and
publication policies, not new authority.

## Repository map

[`repositories.json`](repositories.json) is the machine-readable inventory of
the repositories under development, with each one's default branch,
integration ref and release mechanism. Branch from, and open pull requests to,
the integration ref it names.

| Repository | Role |
| --- | --- |
| `openbindings/spec` | Normative OpenBindings specification |
| `openbindings/interfaces` | Nonnormative shared contracts and profiles |
| `openbindings/sdk` | Reference SDK: Rust libraries and a TypeScript facade |
| `openbindings/openapi` | OpenBindings implementation of the SDK roles for OpenAPI |
| `openbindings/openapi-client` | Standalone OpenAPI client |
| `openbindings/asyncapi-client` | Standalone AsyncAPI client |
| `openbindings/ob` | CLI and runtime |
| `openbindings/web` | Publication and teaching surface |

Listing a repository does not mean that a user must install every component,
or that any implementation has normative standing. A third-party
implementation can conform to OpenBindings without appearing here.

The Go and TypeScript SDKs and the Go CLI released with OpenBindings 0.1 stay
available at their `v0.1.0` tags and published packages. They are not
maintained.

The project-wide design authority sits beside those components:

| Location | Authority |
| --- | --- |
| [`project/design`](design/) | Official brand, visual identity, product experience, accessibility presentation, design tokens, and cross-surface adoption evidence |

Design decisions remain owned by the design authority in `design/`, even when
they affect Web, OAuth, or CLI presentation. This repository may coordinate
the order and exact consumer commits, but it does not acquire Design
authority.

## Ordinary work

- Release a CLI, SDK, or website change from its own repository. Do not
  update this repository merely because a component released.
- Develop brand and product-experience decisions through the evidence,
  canonicalization, consumer-adoption, and verification loop in
  [`project/design`](design/). Update this repository only when the work also
  changes cross-repository coordination policy.
- Use the component repository's CI for ordinary changes.
- Test an adopting consumer in its own dependency-update PR when a change
  affects it.

The component development policy is in
[`policies/development-loop.md`](policies/development-loop.md), the
end-to-end adoption loop in
[`policies/adoption-loop.md`](policies/adoption-loop.md), the
change-impact and compatibility rules in
[`policies/compatibility-policy.md`](policies/compatibility-policy.md), and
component releases in [`policies/release-policy.md`](policies/release-policy.md).
The [design heuristics](policies/decision-heuristics.md) describe how we make
design decisions across the repositories.

## Local checks

The repository has no runtime dependencies:

```bash
npm test
```

No command in this repository tags, publishes, deploys, or modifies a
component repository.
