#!/usr/bin/env node
// Pre-processor / interceptor: computes the sha1 of a SIGN document's body and
// writes it back into the document's `sha1:` placeholder before the file is
// considered committed to the vault.
//
// Rule (see decisions.md): the hash covers the file exactly as it stands with
// the sha token itself normalized to a fixed-width placeholder first, so the
// hash is a function of everything else in the file, never of itself.
//
// Usage: node tools/compute-sha.mjs <file> [<file> ...]
// Each file must contain exactly one `sha:` or `sha1:<...>` token, on an
// `@doc` or `@canon` line.

import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const PLACEHOLDER = "sha1:0000000000000000000000000000000000000000";
const TOKEN_RE = /sha1?:(?:pending|[0-9a-f]{40})/;

function processFile(path) {
  const original = readFileSync(path, "utf8");
  if (!TOKEN_RE.test(original)) {
    throw new Error(`${path}: no sha token found (expected "sha:pending" or "sha1:<hex>")`);
  }
  const canonical = original.replace(TOKEN_RE, PLACEHOLDER);
  const hash = createHash("sha1").update(canonical, "utf8").digest("hex");
  const updated = canonical.replace(PLACEHOLDER, `sha1:${hash}`);
  writeFileSync(path, updated, "utf8");
  console.log(`${path}: sha1:${hash}`);
}

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("usage: node tools/compute-sha.mjs <file> [<file> ...]");
  process.exit(1);
}
for (const f of files) processFile(f);
