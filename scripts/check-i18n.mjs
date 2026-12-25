// Controlla che non entrino nuovi testi fissi nell'interfaccia. Finché la traduzione non è completa,
// `i18n-baseline.json` tiene il conto di quelli che restano in ogni file: può solo scendere.
//   node scripts/check-i18n.mjs            fallisce se un file ne ha più di prima
//   node scripts/check-i18n.mjs --update   riscrive il conto (dopo aver tradotto o spostato testi)
//   node scripts/check-i18n.mjs <file>     elenca i testi trovati in quel file
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('..', import.meta.url));
const baselinePath = join(root, 'scripts/i18n-baseline.json');

const SKIPPED = /^src\/(i18n\/|data\/demo)|\.d\.ts$/;
/** Attributi e proprietà che non arrivano sullo schermo. */
const TECHNICAL = new Set(['className', 'style', 'id', 'key', 'type', 'href', 'src', 'd', 'viewBox', 'rel', 'target', 'name', 'data-theme']);
const WORDS = /[A-ZÀ-Ú][a-zàèéìòù]{2,}|[a-zàèéìòù]{2,}[’']?\s+[a-zàèéìòù]{2,}/;
/** Chiavi di traduzione, comandi, selettori e comandi dell'editor in camelCase: non sono testi. */
const CODE = /^([a-z]+(\.[A-Za-z0-9_]+)+|[a-z]+([A-Z][a-z0-9]*)+)$/;
/** Nomi di tasti, comandi ed elementi: non sono testi. */
const IDENTIFIER = /^([A-Z][a-z]+)+$/;
const KEYS = /^(Escape|Enter|Tab|Delete|Backspace|Arrow\w+|Bold)$/;

function isText(node, text) {
  if (!WORDS.test(text) || KEYS.test(text) || CODE.test(text)) return false;
  const parent = node.parent;
  if (ts.isImportDeclaration(parent) || ts.isExportDeclaration(parent) || ts.isLiteralTypeNode(parent)) return false;
  if (ts.isBinaryExpression(parent) && IDENTIFIER.test(text)) return false;
  if ((ts.isPropertyAssignment(parent) || ts.isPropertySignature(parent)) && parent.name === node) return false;
  for (let n = parent; n; n = n.parent) {
    if (ts.isJsxAttribute(n) || ts.isPropertyAssignment(n)) return !TECHNICAL.has(n.name.getText());
    if (ts.isCallExpression(n) && n.expression.getText().startsWith('console.')) return false;
  }
  return true;
}

function textsIn(path) {
  const source = ts.createSourceFile(path, readFileSync(join(root, path), 'utf8'), ts.ScriptTarget.Latest, true);
  const found = [];
  const visit = (node) => {
    if (ts.isStringLiteralLike(node) || ts.isJsxText(node) || ts.isTemplateHead(node) || ts.isTemplateMiddleOrTemplateTail(node)) {
      const text = node.text.trim();
      if (isText(node, text)) found.push({ line: source.getLineAndCharacterOfPosition(node.getStart()).line + 1, text });
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

const files = readdirSync(join(root, 'src'), { recursive: true })
  .map((f) => relative(root, join(root, 'src', f)).replaceAll('\\', '/'))
  .filter((f) => /\.tsx?$/.test(f) && !SKIPPED.test(f))
  .sort();

const arg = process.argv[2];
if (arg && arg !== '--update') {
  for (const { line, text } of textsIn(arg)) console.log(`${arg}:${line}  ${text}`);
  process.exit(0);
}

const counts = Object.fromEntries(files.map((f) => [f, textsIn(f).length]).filter(([, n]) => n > 0));
const total = Object.values(counts).reduce((a, b) => a + b, 0);

if (arg === '--update') {
  writeFileSync(baselinePath, `${JSON.stringify(counts, null, 2)}\n`);
  console.log(`Restano ${total} testi da tradurre in ${Object.keys(counts).length} file.`);
  process.exit(0);
}

const baseline = JSON.parse(readFileSync(baselinePath, 'utf8'));
const grown = Object.entries(counts).filter(([f, n]) => n > (baseline[f] ?? 0));
for (const [file, n] of grown) console.error(`${file}: ${n} testi fissi, prima ${baseline[file] ?? 0}`);
if (grown.length) {
  console.error('\nI testi vanno in src/i18n/ (vedi AGENTS.md). Per vederli: node scripts/check-i18n.mjs <file>');
  process.exit(1);
}
console.log(`Nessun nuovo testo fisso. Restano ${total} testi da tradurre.`);
