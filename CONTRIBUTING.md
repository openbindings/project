# Contributing

Changes use the OpenBindings trunk-and-tags workflow: branch from `main`, open
a pull request, and squash-merge after required checks pass.

Before opening a pull request:

```bash
npm test
```

## Policy changes

This repository has authority over project coordination only. Changes here may
not redefine the specification, shared interfaces, implementation conformance,
or component release processes. Make those changes in the repository that owns
the corresponding authority, then update coordination here if necessary.

## Ownership and escalation

Route a change to the repository that owns its subject:

| Subject | Owning repository |
| --- | --- |
| Normative language, schemas, and conformance rules | `openbindings/spec` |
| Shared interface contracts and profiles | `openbindings/interfaces` |
| Reference SDK behavior and packages | `openbindings/sdk` |
| OpenAPI kind implementation | `openbindings/openapi` |
| Standalone OpenAPI and AsyncAPI clients | `openbindings/openapi-client`, `openbindings/asyncapi-client` |
| CLI and local runtime behavior | `openbindings/ob` |
| Website content, projection, and deployment | `openbindings/web` |
| Official brand, visual identity, UI content guidance, design tokens, and cross-surface experience | `openbindings/project` (`design/`) |
| Cross-repository coordination policy and the repository catalog | `openbindings/project` |

For a change spanning multiple owners, open or link the component issues and
use an `openbindings/project` issue to coordinate the order and exact commits.
The project repository records the decision but does not acquire the component
repository's authority.

Escalate an ambiguous ownership, compatibility, release, or governance
decision to the project maintainer, Matthew Clevenger
([`@clevengermatt`](https://github.com/clevengermatt)), before changing policy
or merging across an authority boundary. Report sensitive matters through the
private channel in [`SECURITY.md`](SECURITY.md), not a public issue.
