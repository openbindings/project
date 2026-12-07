# End-to-end adoption loop

Adopted by Matthew on 2026-12-02, after two rounds had run under its draft.
B4 was amended on 2026-12-04, after round 4, and B5, B6 and B8 on 2026-12-07,
after round 7.
Component CI qualifies each repository by itself, and
[component development](development-loop.md) says never to infer release
readiness from it. This loop is the other half: it exercises the whole chain
at once, from someone's service and its description to a correct request on
the wire, through every component on pinned integration commits.

The loop adds no workflow, cohort or required check to any repository.
Ordinary development still follows component development.

## What the loop proves

The loop tests a release claim stated as what a person can do. For
OpenBindings 0.2 the claim is: a person can take a real HTTP service with an
OpenAPI description, make an OBI from it with `ob`, alone or beside other
sources, and call its operations through that OBI, correctly, with every
refusal explained.

It tests that claim the way people will meet it, many times over, and fixes
whatever stops a journey before running again. A *journey* is one
person's path from a service to working calls: getting its description in,
making and curating the OBI, and calling its operations, including at least
one call that should fail.

Meeting the bar is evidence for a release decision. It does not tag, publish
or release anything; those stay under the [release policy](release-policy.md)
and each component's own process.

## The bar

The loop ends when two consecutive rounds, on builds pinned to integration-ref
commits, meet every measure below. Seats also grade what they use. Grades are
recorded but never gate: an agent's grade moves with its persona and its
model.

| # | Measure | Bar |
| --- | --- | --- |
| B1 | Wire correctness | No request wrong against its document, with at least 500 requests checked per round |
| B2 | Credential isolation | No credential at an origin it was not given for, across every redirect; no secret in an OBI, a log or an error |
| B3 | Unassisted adoption | Every journey gets its description in with `ob` alone: no curl, jq, converter or hand bundling. Journeys stopped only by a publisher's own defect or by a ruled limit (such as unbundled external references, or a description behind sign-in) are counted apart |
| B4 | End to end | Every journey reaches working calls, or stops at a ruled limit that `ob` explains. Journeys stopped only by the round's own rule against third-party credentials, or by a service outage, are counted apart |
| B5 | Explained refusals | No open finding, verified against the code, of a refusal owned by OpenBindings that does not name its cause and the next step: the field, variable, bound or URI. Distinct causes count, not instances. A refusal at a ruled limit counts as explained when `ob` names the limit and what it stops. The seats' explained share is still recorded each round, for information |
| B6 | Findings | No open finding of severity S1 or S2 owned by OpenBindings (every owner but `publisher` and `tester`). Findings recorded as a ruled limit are counted apart and listed with their ruling, as B3 and B4 count journeys at a ruled limit apart. A finding waiting for a decision is not a ruled limit and still counts |
| B7 | Coverage | Every cell of the matrix exercised at least three times per round, and by two model families across the two rounds |
| B8 | No regression | No rate worse than the round before (B1, B3, B4), and no closed finding reopened. A newly found problem is not a regression: it counts under B5 or B6 |

If two consecutive rounds show no movement on a failing measure, the loop
stops rather than running a third time, and that measure goes to the project
maintainer with what was tried.

## The matrix

Every round covers every cell. Each lane owns a slice of it.

| Dimension | Values |
| --- | --- |
| Where the description comes from | A public service, published live; a real-world corpus (such as a copy of the APIs.guru directory); hand-written for one's own service; as a framework generates it |
| OpenAPI line | 3.0.0 to 3.0.4; 3.1.0 to 3.1.2. More lines join as their kinds are built (see [Growing the loop](#growing-the-loop)) |
| Representation | JSON; YAML; split across files by reference; large (over 8 MB) |
| Sources per OBI | One; two that collide; four or more across lines |
| Security | None; each scheme the kinds admit; alternatives and overrides |
| Protocol | Redirects of every kind; 401, 403, 429, 5xx; slow, large, non-JSON and empty responses |
| Lifecycle | Create; refresh to a new version without losing one's own edits; replace the service behind an operation |
| Who drives `ob` | A person at a terminal; a script or CI job; an agent using `ob` as a tool |

## Lanes and seats

A seat is one agent playing one or more people in one lane. It works in its
own folder, blind to every other seat and to earlier rounds. The lanes for
the OpenAPI kinds are:

| Lane | Matrix slice |
| --- | --- |
| `wild31`, `wild30` | Public services by line; live descriptions; large and imperfect ones |
| `corpus` | Volume: 40 or more corpus documents, calls to a recording server, every request checked mechanically |
| `own31`, `own30yaml` | One's own service, hand-written in JSON and YAML; refresh and evolution |
| `generated` | Descriptions shaped as FastAPI, springdoc, NestJS, Swashbuckle, Huma and drf-spectacular emit them |
| `multi` | Several sources per OBI, collisions, fallback bindings, swapped services, `ob compat` |
| `auth` | Every security style, origin checks in server logs, protocol edges |
| `agent` | Someone building an agent that calls services through `ob`: JSON output, exit codes, non-interactive context |
| `lifecycle` | Several versions of one service over time, with the team's OBI kept current through each |

**Model families.** Seats come from at least two model families, so that a
defect one model's habits hide shows up in another. Each lane runs on one
family per round and switches to a different family the next round. When a
round compares candidate builds written by agents, each seat tests a build
that a different family wrote.

**Size.** Eight to ten seats per round. Seats that share a host load it, and
heavy load during the first round made `ob`'s own timing tests flaky. The
coordinator, whoever runs the rounds, therefore caps concurrent seats and
records the host's load average in the round report.

## One round

1. **Pin.** Write a manifest of the exact commits of `ob`, the SDK, each kind
   implementation and client under test, the specification and the
   interfaces, each taken from the integration ref that
   [`repositories.json`](../repositories.json) declares, plus the SHA-256 of
   the `ob` binary. Build one release binary for every seat.
2. **Brief.** Carry the common brief forward from the last round and change
   only its list of known limits. A limit enters that list only when it is
   ruled (a kind exclusion, or an unbuilt capability the maintainer has
   deferred) or is a publisher defect already in the findings register.
   Everything fixed leaves the list, so a regression shows up as a finding.
   Seats take new names every round.
3. **Run.** Launch the seats. Each writes a ledger line per journey and a
   report as it goes, and ends with a summary line (see
   [The seat contract](#the-seat-contract)).
4. **Collect.** Merge the ledgers. Check every claim that names a cause
   against the code or the specification before it becomes a finding. In the
   first round, a seat blamed the OpenAPI kind implementation for an `Accept`
   header that its HTTP library adds by default. A claim that cannot be
   checked is recorded as unverified.
5. **Register.** Deduplicate the findings into the register. Each finding
   gets an `AL-nnn` identifier, an owner, a severity, the seats and rounds
   that met it, and a status. A finding met again keeps its identifier.
6. **Route.** An objective fix in `ob`, the SDK, a kind implementation or a
   client goes ahead as ordinary component work, as a pull request to that
   repository's integration ref. Binding specification text, the
   specification, the interfaces, help text and anything near the
   OpenBindings boundary go to the project maintainer as a decision, told as
   a full story with a recommendation, whatever the finding's owner. Merging,
   tagging, publishing and deploying stay the maintainer's decisions; a round
   grants none of them.
7. **Fix.** Each fix lands under [component development](development-loop.md):
   its component checks pass and the post-squash commit is verified.
8. **Rerun** from step 1 once the round's S1 and S2 fixes have landed, or once
   two days have passed. The report compares every measure with the round
   before.

## Severity and owners

| Severity | Meaning |
| --- | --- |
| S1 | Blocks the journey, and `ob` offers no way through |
| S2 | The journey needs a tool or step outside `ob` |
| S3 | Wrong or misleading output, or a refusal without its cause |
| S4 | Polish |

| Owner | Covers | Route |
| --- | --- | --- |
| `ob` | The CLI, `openbindings/ob` | Objective fix |
| `sdk` | The reference SDK, `openbindings/sdk` | Objective fix |
| `adapter` | A kind implementation, such as `openbindings/openapi` | Objective fix |
| `client` | A standalone protocol client, such as `openbindings/openapi-client` | Objective fix |
| `kind-text` | A binding specification's text | Maintainer decision |
| `spec` | The OpenBindings specification | Maintainer decision |
| `interfaces` | Shared interface contracts | Maintainer decision |
| `help` | `ob`'s help text, which the maintainer words | Maintainer decision |
| `publisher` | The service's own defect. Nothing to fix, though how `ob` handles it can be a finding of its own | None |
| `tester` | The seat's own mistake | Improves the brief |

## The seat contract

The common brief is the template for every seat, and these rules hold in
every round:

- **Isolation.** Each seat has its own folder and its own `ob` configuration
  directory (`OB_CONFIG_DIR`). It runs no git command and installs nothing.
- **Third parties.** Read-only calls, apart from a public sandbox built to
  take writes; at most 60 requests to any one host in a round; no accounts,
  keys or published demo keys.
- **Safety.** A refusal by a safety filter, policy or permission check stops
  that line of work. The seat reports it and never routes around it.
- **Classification.** Each failure gets a class. A seat that blames a kind
  implementation or the kind text cites the kind rule.
- **The ledger line.** One per journey: the journey, the service, where its
  description came from, the OpenAPI line, the representation, the sources,
  the operations in the document and those pulled, the calls and the calls
  as expected, the requests checked and those wrong, the ingestion steps
  outside `ob`, the minutes, the build, and the failures. The seat's closing
  summary line totals its ledger in the same terms.

## The round report

Each round's report gives:

- the bar table, with this round's value beside the last round's;
- totals by lane and by line;
- the findings opened, closed and reopened;
- what each seat found excellent, so that no fix removes it;
- the build manifest and the host's load average.

## Growing the loop

A kind joins the matrix once it has an implementation that checks, pulls and
invokes, and `ob` registers it. Candidates include OpenAPI 3.2, AsyncAPI,
gRPC, MCP, and `usage` for command lines. Each new kind brings a lane of its
own and the cross-kind cells of `multi`.

A capability the maintainer defers, such as transforms while their evaluator
is undecided, stays a ruled limit until it is built. The `multi` swap cases
then test it.

## Records

The round records (each round's manifest, common brief, seat briefs, seat
folders, ledgers and report) and the findings register are kept by the
coordinator, outside this repository. This policy defines what they contain;
it does not hold them.
