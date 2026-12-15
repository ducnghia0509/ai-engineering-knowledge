#!/usr/bin/env node
// Hard enforcement for the `requires_approval` rule in ENGINEERING_KNOWLEDGE.md
// (SPECIFICATION.md section 4, agents/AGENTS.md rule 1). Written to run with
// zero dependencies (plain Node.js) so it can be dropped into any project's
// .git/hooks/pre-commit without an install step.
//
// What it does: parses ENGINEERING_KNOWLEDGE.md for entries marked
// "**Requires approval:** yes", extracts their "**Affected paths:**", and
// checks the currently staged diff against those paths. If a staged file
// matches a protected entry, the commit is blocked unless the human
// re-invokes with ALLOW_PROTECTED_CHANGE=<entry-id> set to exactly the id(s)
// being approved — a blanket "yes" does not silently approve a different
// protected entry added later.
//
// This is a backstop, not a replacement for human judgment: `git commit
// --no-verify` still bypasses it entirely, same as any git hook. Its job is
// to catch the common case (an agent or a human forgets a protected path
// exists), not to be unbypassable.
//
// Usage: node governance/check-protected-paths.mjs [path/to/ENGINEERING_KNOWLEDGE.md]
// Install as a pre-commit hook: see governance/install-hooks.sh

import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const knowledgeFile = resolve(process.argv[2] || 'ENGINEERING_KNOWLEDGE.md');

if (!existsSync(knowledgeFile)) {
  console.error(`[check-protected-paths] No ${knowledgeFile} found — nothing to enforce, allowing commit.`);
  process.exit(0);
}

const text = readFileSync(knowledgeFile, 'utf8');

// Split into entry blocks on "### EK-..." headers (or any "### <ID>" heading).
const blocks = text.split(/\n(?=### )/).filter((b) => /^### /.test(b));

const protectedEntries = [];
for (const block of blocks) {
  const idMatch = block.match(/^### ([A-Za-z0-9_-]+)/);
  const titleMatch = block.match(/^### [A-Za-z0-9_-]+:\s*(.+)/);
  const approvalMatch = block.match(/\*\*Requires approval:\*\*\s*yes/i);
  if (!idMatch || !approvalMatch) continue;

  const pathsMatch = block.match(/\*\*Affected paths:\*\*([^\n]*(?:\n(?!\*\*)[^\n]*)*)/);
  if (!pathsMatch) continue;

  // Paths are written as backtick-wrapped, comma/"and"-separated references,
  // e.g. "`src/foo.ts`, `src/bar/` (its call sites)". Extract every
  // backtick-quoted token as a candidate path/prefix.
  const paths = [...pathsMatch[1].matchAll(/`([^`]+)`/g)].map((m) => m[1]);
  if (paths.length === 0) continue;

  protectedEntries.push({
    id: idMatch[1],
    title: (titleMatch?.[1] || '').trim(),
    paths,
  });
}

if (protectedEntries.length === 0) {
  console.log('[check-protected-paths] No requires_approval entries found — allowing commit.');
  process.exit(0);
}

let staged;
try {
  staged = execSync('git diff --cached --name-only', { encoding: 'utf8' })
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
} catch (err) {
  console.error('[check-protected-paths] Could not read staged diff — allowing commit.', err.message);
  process.exit(0);
}

const normalize = (p) => p.replace(/\\/g, '/');
const violations = [];

for (const file of staged) {
  const nf = normalize(file);
  for (const entry of protectedEntries) {
    for (const rawPath of entry.paths) {
      // Strip trailing function-name annotations like "engine.ts (`cost_model`...)"
      const candidate = normalize(rawPath.split(' ')[0]).replace(/^\.\//, '');
      if (!candidate || candidate.length < 3) continue;
      if (nf === candidate || nf.startsWith(candidate) || nf.includes(candidate)) {
        violations.push({ file: nf, entry });
      }
    }
  }
}

if (violations.length === 0) {
  console.log('[check-protected-paths] Staged changes do not touch any requires_approval path. OK.');
  process.exit(0);
}

const byEntry = new Map();
for (const v of violations) {
  if (!byEntry.has(v.entry.id)) byEntry.set(v.entry.id, { entry: v.entry, files: new Set() });
  byEntry.get(v.entry.id).files.add(v.file);
}

const allowEnv = (process.env.ALLOW_PROTECTED_CHANGE || '').split(',').map((s) => s.trim()).filter(Boolean);

console.error('\n[check-protected-paths] BLOCKED — this commit touches path(s) marked requires_approval:\n');
let stillBlocked = false;
for (const [id, { entry, files }] of byEntry) {
  const approved = allowEnv.includes(id);
  console.error(`  ${approved ? '[approved via env]' : '[NOT APPROVED]'} ${id} — ${entry.title}`);
  for (const f of files) console.error(`      touches: ${f}`);
  if (!approved) stillBlocked = true;
}

if (stillBlocked) {
  console.error(
    '\nIf a human has explicitly reviewed and approved this change, re-run with:\n' +
    `  ALLOW_PROTECTED_CHANGE=${[...byEntry.keys()].join(',')} git commit ...\n` +
    `(listing only the entry ids actually approved). Read ${knowledgeFile} for why each exists before approving.\n`
  );
  process.exit(1);
}

console.log('\n[check-protected-paths] All touched protected entries approved via ALLOW_PROTECTED_CHANGE. OK.');
process.exit(0);
