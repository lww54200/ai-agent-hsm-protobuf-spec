const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const ignoreDirs = new Set(['.git', 'node_modules']);
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignoreDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else files.push(full);
  }
}

walk(root);

const patterns = [
  [/-----BEGIN (RSA |EC |OPENSSH |DSA |PRIVATE )?PRIVATE KEY-----/i, 'private key block'],
  [/\b(?:mnemonic|seed phrase|secret recovery phrase)\b/i, 'seed phrase wording'],
  [/\b[A-Za-z0-9_]{20,}\.[A-Za-z0-9_\-]{20,}\.[A-Za-z0-9_\-]{20,}\b/, 'jwt-like token'],
  [/\bghp_[A-Za-z0-9]{30,}\b/, 'github token'],
  [/\b(xox[baprs]-[A-Za-z0-9-]{20,})\b/, 'slack token']
];

const allowed = [
  'seed phrase',
  'mnemonic',
  'private key material',
  'private keys are generated',
  'private keys, seed phrases, mnemonics',
  'private key or seed export',
  'PRIVATE KEY-----/i'
];

let findings = [];
for (const file of files) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  const text = fs.readFileSync(file, 'utf8');
  for (const [regex, label] of patterns) {
    const matches = text.match(new RegExp(regex.source, regex.flags.includes('g') ? regex.flags : `${regex.flags}g`)) || [];
    for (const match of matches) {
      // Test fixtures define detection words; ignore the scanner code itself.
      if (rel.startsWith('tests/')) continue;
      if (!allowed.some(fragment => match.includes(fragment))) {
        findings.push(`${rel}: ${label}`);
      }
    }
  }
}

if (findings.length) {
  console.error(findings.join('\n'));
  process.exit(1);
}
console.log('secret scan passed');
