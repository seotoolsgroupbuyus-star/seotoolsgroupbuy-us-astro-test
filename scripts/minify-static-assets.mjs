// Minify copied static assets only after Astro has generated dist/.
// Source files, URLs and runtime loading order remain unchanged.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { styles } from '../src/lib/style-manifest.js';
import { join, extname } from 'node:path';
import { transform } from 'esbuild';

const root = new URL('../dist/assets/', import.meta.url);
let processed = 0;
let originalBytes = 0;
let minifiedBytes = 0;

async function visit(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return;
    throw error;
  }
  for (const entry of entries) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) {
      await visit(file);
      continue;
    }
    if (!entry.isFile() || !/\.(css|js)$/i.test(entry.name)) continue;
    if (/\.min\.(css|js)$/i.test(entry.name)) continue;
    const source = await readFile(file, 'utf8');
    const { code } = await transform(source, {
      loader: extname(file).toLowerCase() === '.css' ? 'css' : 'js',
      minifyWhitespace: true,
      minifySyntax: true,
      minifyIdentifiers: false,
      legalComments: 'inline',
      charset: 'utf8',
    });
    // Do not expand a file or alter it when minification cannot reduce it.
    if (Buffer.byteLength(code) >= Buffer.byteLength(source)) continue;
    await writeFile(file, code, 'utf8');
    processed++;
    originalBytes += Buffer.byteLength(source);
    minifiedBytes += Buffer.byteLength(code);
  }
}

await visit(root.pathname);
console.log(`Minified ${processed} static CSS/JS files: ${originalBytes} -> ${minifiedBytes} bytes.`);


// Bundle the existing stylesheets in their exact original cascade order.
// All individual source and dist CSS files remain available unchanged.
const cssDir = new URL('../dist/assets/css/', import.meta.url);
if (styles.length !== 31 || new Set(styles).size !== styles.length) {
  throw new Error('Unexpected stylesheet manifest; refusing to change production layout.');
}
const chunks = [];
for (const name of styles) {
  const css = await readFile(new URL(name, cssDir), 'utf8');
  if (/(?:^|\n)\s*@import\s/i.test(css)) {
    throw new Error('CSS import needs review before bundling: ' + name);
  }
  chunks.push('/* ' + name + ' */\n' + css + '\n');
}
const bundle = chunks.join('\n');
await writeFile(new URL('site-bundle.css', cssDir), bundle, 'utf8');
console.log('Bundled ' + styles.length + ' CSS files into site-bundle.css (' + Buffer.byteLength(bundle) + ' bytes).');
