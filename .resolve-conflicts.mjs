import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2];
const dryRun = process.argv.includes('--dry-run');

const CONFLICT_RE = /^<{7} .*$/;
const BASE_RE = /^\|{7} .*$/;
const SEP_RE = /^={7}$/;
const END_RE = /^>{7} .*$/;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(ts|tsx|js|jsx|css|json|html)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const files = walk(root);
const report = [];

for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8');
  if (!CONFLICT_RE.test(raw.split(/\r?\n/).find((l) => CONFLICT_RE.test(l)) ?? '')) continue;
  if (!/^<{7} /m.test(raw)) continue;

  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const lines = raw.split(/\r?\n/);

  const out = [];
  let i = 0;
  let resolved = 0;
  let sawBase = false;

  while (i < lines.length) {
    if (!CONFLICT_RE.test(lines[i])) {
      out.push(lines[i]);
      i++;
      continue;
    }

    // start of a conflict: <<<<<<< HEAD
    i++;
    const headLines = [];
    while (i < lines.length && !SEP_RE.test(lines[i]) && !BASE_RE.test(lines[i]) && !END_RE.test(lines[i])) {
      headLines.push(lines[i]);
      i++;
    }

    // optional base section
    let baseLines = [];
    if (i < lines.length && BASE_RE.test(lines[i])) {
      sawBase = true;
      i++;
      while (i < lines.length && !SEP_RE.test(lines[i]) && !END_RE.test(lines[i])) {
        baseLines.push(lines[i]);
        i++;
      }
    }

    // separator
    if (i < lines.length && SEP_RE.test(lines[i])) {
      i++;
      while (i < lines.length && !END_RE.test(lines[i])) i++; // skip the incoming side
    }

    // end marker
    if (i < lines.length && END_RE.test(lines[i])) i++;
    else throw new Error(`Unterminated conflict in ${file} near line ${i + 1}`);

    out.push(...headLines); // keep HEAD side
    resolved++;
  }

  const next = out.join(eol);
  report.push({ file: path.relative(root, file), resolved, sawBase });
  if (!dryRun) fs.writeFileSync(file, next, 'utf8');
}

console.log(`Files touched: ${report.length}`);
console.log(`Conflicts resolved (HEAD kept): ${report.reduce((a, r) => a + r.resolved, 0)}`);
for (const r of report) console.log(`  ${r.resolved.toString().padStart(3)}  ${r.file}${r.sawBase ? '  [had base section]' : ''}`);
if (dryRun) console.log('\n(dry run - no files written)');
