#!/usr/bin/env node

import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadCatalog } from "./project-lib.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

try {
  const catalog = loadCatalog(root);
  console.log(`validated ${Object.keys(catalog.repositories).length} repositories`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
