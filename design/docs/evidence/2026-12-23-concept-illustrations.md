# Homepage illustration evidence

[Web c27711a](https://github.com/openbindings/web/commit/c27711acd6066a7c93183fd9735d1004f7ea9a7c)
was deployed to [staging](https://staging.openbindings.com/#project-board)
on 2026-12-23. Worker version `4d0a7704-9bd9-469a-84fb-e2c37adb76c3`
served the following examples. These are review references for the
[illustration guide](../../brand/concept-illustrations.md). Production was
outside the scope of this review.

## Iris

The still frame keeps the operation centered. The three leaders identify
examples. The pause or play control occupies the clear corner opposite CLI.

![Desktop hero with 30 layered contours around a central dot and three callouts](concept-illustrations/iris.png)

## Selection

Before selection, the dashed dependency and the unavailable Add task button
show what the board needs. Both checkmarks indicate candidates.

![Two compatible providers, an empty dependency and an unavailable Add task button](concept-illustrations/available.png)

Selecting Engineering draws one layered path. Its neighboring candidate
remains available. The input and output labels stay in one place.

![The engineering tracker is connected, the outline has closed and Add task is enabled](concept-illustrations/connected.png)

## Mismatch on a narrow screen

The provider cards move above the board. A numeric result invalidates the
engineering connection. The other candidate remains available and the reader
can restore the match separately.

<img src="concept-illustrations/mismatch.png" width="390" alt="Dark mobile example showing a numeric ID mismatch, Design still available and a Restore match button">

## Checks

Chromium captures used reduced motion, a 1360 CSS pixel desktop viewport
and a 390 CSS pixel mobile viewport. Review also covered 768 pixels. The
[board tests](https://github.com/openbindings/web/blob/c27711acd6066a7c93183fd9735d1004f7ea9a7c/e2e/project-board.spec.ts)
exercise keyboard selection, task creation, preservation of existing tasks
and drafts, restoration, pause, the still fallback and reset during a call.
All 47 browser tests passed locally and against staging. The live HTML,
scripts, styles, provenance, crawl rule and 12 schemas matched the staging
build byte for byte.
