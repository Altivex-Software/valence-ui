// Fails when a component gains a color written by hand instead of read from a variable.
// The colors that already exist are recorded in color-baseline.json and can only go down.
//   node scripts/check-colors.mjs           check
//   node scripts/check-colors.mjs --update  record the current counts
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const componentsDir = join(root, 'projects/valence-ui/src/lib/components');
const baselineFile = join(root, 'scripts/color-baseline.json');

const color = /(?<![\w-])(?:#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])|(?:rgba?|hsla?)\()|:[^;{}\n]*?(?<![\w-])(?:white|black)(?![\w-])/gi;

export function countLiteralColors(source) {
  return (withoutVariables(withoutComments(source)).match(color) ?? []).length;
}

export function compareWithBaseline(counts, baseline) {
  return Object.entries(counts)
    .filter(([file, found]) => found > (baseline[file] ?? 0))
    .map(([file, found]) => ({ file, allowed: baseline[file] ?? 0, found }));
}

function withoutComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
}

// Drops every var(...) with its fallback: those colors can be themed.
function withoutVariables(source) {
  let result = '';
  let index = 0;
  while (index < source.length) {
    const start = source.indexOf('var(', index);
    if (start < 0) return result + source.slice(index);
    result += source.slice(index, start);
    let depth = 0;
    for (index = start + 3; index < source.length; index++) {
      if (source[index] === '(') depth++;
      else if (source[index] === ')' && --depth === 0) break;
    }
    index++;
  }
  return result;
}

function countByFile(directory) {
  const counts = {};
  for (const entry of readdirSync(directory, { recursive: true })) {
    if (!/\.(scss|ts|html)$/.test(entry) || entry.endsWith('.spec.ts')) continue;
    const path = join(directory, entry);
    const found = countLiteralColors(readFileSync(path, 'utf8'));
    if (found) counts[relative(componentsDir, path).replaceAll('\\', '/')] = found;
  }
  return Object.fromEntries(Object.entries(counts).sort());
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const counts = countByFile(componentsDir);
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  if (process.argv.includes('--update')) {
    writeFileSync(baselineFile, `${JSON.stringify(counts, null, 2)}\n`);
    console.log(`Baseline recorded: ${total} hand-written colors in ${Object.keys(counts).length} files.`);
  } else {
    const failures = compareWithBaseline(counts, JSON.parse(readFileSync(baselineFile, 'utf8')));
    for (const { file, allowed, found } of failures) {
      console.error(`${file}: ${found} hand-written colors, ${allowed} allowed. Use var(--val-..., fallback).`);
    }
    if (failures.length) process.exit(1);
    console.log(`Colors ok: ${total} hand-written colors left, none new.`);
  }
}
