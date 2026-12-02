import assert from "node:assert/strict";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { CATALOG_FORMAT, loadCatalog, validateCatalog } from "./project-lib.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function catalog(entry) {
  return {
    format: CATALOG_FORMAT,
    repositories: {
      spec: {
        repository: "openbindings/spec",
        role: "normative-specification",
        defaultBranch: "main",
        integrationRef: "release/0.2",
        releaseMechanism: "annotated-semver-tag",
        ...entry,
      },
    },
  };
}

test("the checked-in repository catalog validates", () => {
  const loaded = loadCatalog(root);
  assert.ok(Object.keys(loaded.repositories).length > 0);
  for (const entry of Object.values(loaded.repositories)) {
    assert.match(entry.integrationRef, /\S/);
  }
});

test("every entry names its integration ref", () => {
  assert.throws(() => validateCatalog(catalog({ integrationRef: "" })), /integrationRef is required/);
});

test("an entry must name an openbindings repository", () => {
  assert.throws(() => validateCatalog(catalog({ repository: "someone/spec" })), /must name an openbindings repository/);
});

test("unknown entry fields are refused", () => {
  assert.throws(() => validateCatalog(catalog({ cohortTier: "required" })), /cohortTier is not a catalog field/);
});

test("a repository is listed once", () => {
  const twice = catalog({});
  twice.repositories.again = { ...twice.repositories.spec };
  assert.throws(() => validateCatalog(twice), /listed more than once/);
});
