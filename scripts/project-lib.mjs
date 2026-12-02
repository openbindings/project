import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export const CATALOG_FORMAT = "openbindings.repository-catalog@2";

const REPOSITORY_PATTERN = /^openbindings\/[a-z0-9][a-z0-9-]*$/;
const FIELDS = ["repository", "role", "defaultBranch", "integrationRef", "releaseMechanism"];

function invariant(condition, message) {
  if (!condition) throw new Error(message);
}

export function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new Error(`${path}: ${error.message}`, { cause: error });
  }
}

export function validateCatalog(catalog, label = "repositories.json") {
  invariant(catalog && typeof catalog === "object", `${label}: expected an object`);
  invariant(catalog.format === CATALOG_FORMAT, `${label}: unsupported format`);
  invariant(
    catalog.repositories && typeof catalog.repositories === "object" && !Array.isArray(catalog.repositories),
    `${label}: repositories must be an object`,
  );

  const seenRepositories = new Set();
  for (const [key, entry] of Object.entries(catalog.repositories)) {
    invariant(/^[a-z][a-z0-9-]*$/.test(key), `${label}: invalid component key ${key}`);
    invariant(entry && typeof entry === "object", `${label}: ${key} must be an object`);
    for (const field of Object.keys(entry)) {
      invariant(FIELDS.includes(field), `${label}: ${key}.${field} is not a catalog field`);
    }
    invariant(
      REPOSITORY_PATTERN.test(entry.repository ?? ""),
      `${label}: ${key}.repository must name an openbindings repository`,
    );
    invariant(
      !seenRepositories.has(entry.repository),
      `${label}: repository ${entry.repository} is listed more than once`,
    );
    seenRepositories.add(entry.repository);
    for (const field of FIELDS.slice(1)) {
      invariant(
        typeof entry[field] === "string" && entry[field].length > 0,
        `${label}: ${key}.${field} is required`,
      );
    }
  }

  return catalog;
}

export function loadCatalog(root) {
  return validateCatalog(readJson(resolve(root, "repositories.json")));
}
