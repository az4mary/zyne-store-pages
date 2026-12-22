// Offline consistency checks. No requests to production and no file writes.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => readFileSync(resolve(root, path), 'utf8');
const files = [];
function visit(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git') continue;
    const full = join(dir, entry.name);
    assert(!entry.isSymbolicLink(), full);
    if (entry.isDirectory()) visit(full);
    else files.push(relative(root, full).split(sep).join('/'));
  }
}
visit(root);
const required = [
  ".agents/rules/context-governance.md",
  ".agents/rules/deliverable-style.md",
  ".agents/skills/zyne-pages-architect/SKILL.md",
  ".agents/skills/ingest-source/SKILL.md",
  ".agents/skills/session-handover/SKILL.md",
  ".gitattributes",
  ".gitignore",
  "AGENTS.md",
  "README.md",
  "index.md",
  "zyne-store-pages-architecture-prd.md",
  "memory-bank/projectBrief.md",
  "memory-bank/activeContext.md",
  "memory-bank/tasks.json",
  "memory-bank/pages-architect-handover.md",
  "raw/_index.md",
  "raw/2026-12-22-route-survey.md",
  "raw/2026-12-22-code-review.md",
  "raw/2026-12-22-standards.md",
  "sessions/2026-12-22-foundation.md",
  "wiki/zyne-store-pages-guide.md",
  "wiki/route-engineering.md",
  "wiki/invoice-localization.md",
  "wiki/property-and-repairs.md",
  "wiki/experience-and-discovery.md",
  "wiki/release-and-triage.md",
  "wiki/consultation.md",
  "deliverables/2026-12-22-site-review.md",
  "deliverables/consultation-kit.md",
  "deliverables/research-briefs.md",
  "deliverables/verify.mjs"
];
for (const name of required) {
  assert(files.includes(name), 'Missing: ' + name);
  assert(read(name).trim(), 'Empty: ' + name);
}
const graph = new Map();
let links = 0;
for (const name of files.filter(f => f.endsWith('.md'))) {
  const body = read(name);
  assert.equal((body.match(/^```/gm) || []).length % 2, 0, name);
  const targets = [];
  for (const [, link] of body.matchAll(/\[[^\]\n]*\]\(([^)\n]+)\)/g)) {
    if (/^https?:/.test(link)) continue;
    const full = resolve(root, dirname(name), link.split('#')[0]);
    const target = relative(root, full).split(sep).join('/');
    assert(files.includes(target) && statSync(full).isFile(), name + ': ' + link);
    targets.push(target);
    links++;
  }
  graph.set(name, targets);
}
const seen = new Set(['README.md']);
for (const name of seen) for (const target of graph.get(name) || []) seen.add(target);
for (const name of files.filter(f => f.endsWith('.md'))) assert(seen.has(name), 'Unreachable: ' + name);
const state = read('memory-bank/activeContext.md');
assert.deepEqual([...state.matchAll(/^## (.+)$/gm)].map(m => m[1].trim()), [
  'Current Objective', 'Locked Decisions', 'Active File Pointers', 'Open Blockers', 'Immediate Next Action'
]);
const ledger = JSON.parse(read('memory-bank/tasks.json'));
assert.equal(new Set(ledger.tasks.map(t => t.id)).size, ledger.tasks.length);
for (const task of ledger.tasks) {
  assert(task.owner && task.task && files.includes(task.evidence), task.id);
  assert(['done', 'waiting', 'pending', 'active'].includes(task.state), task.id);
}
const rows = read('raw/2026-12-22-route-survey.md').split(/\r?\n/).filter(l => l.startsWith('/')).map(l => l.split(' | '));
assert.equal(rows.length, 41);
assert.equal(new Set(rows.map(row => row[0])).size, 41);
assert(rows.every(r => r.length === 9 && r[1] === '200' && r[3] === '1'));
assert.deepEqual(rows.filter(r => r[4] !== 'self').map(r => r[0]), ['/homedetail/7101-wendemere/']);
assert.equal(rows.filter(r => r[5] === '0').length, 2);
assert.equal(rows.filter(r => r[6] === '0' && r[7] === '0').length, 3);
const kit = read('deliverables/consultation-kit.md');
for (const term of ['HOLD', 'NEED EVIDENCE', 'RECOMMEND', 'VERIFIED', 'Reversal', 'next owner']) assert(kit.includes(term), term);
assert.equal((kit.match(/^\*\*[A-D]\./gm) || []).length, 4);
const base = 30 / 60 * 80 + 45 / 60 * 100;
assert.equal(base, 115);
assert.equal((base / 3.75).toFixed(2), '30.67');
assert(Number.isNaN(Number('$30.67')));
console.log({ required: required.length, markdown: graph.size, links, tasks: ledger.tasks.length, routes: rows.length });
console.log('Offline integrity checks passed. No live site, browser, remote or external-link assertions.');
