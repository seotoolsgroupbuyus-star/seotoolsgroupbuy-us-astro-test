// Minify copied static assets only after Astro has generated dist/.
// Source files, URLs and runtime loading order remain unchanged.
import { readdir, readFile, writeFile } from 'node:fs/promises';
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
