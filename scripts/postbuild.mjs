import {copyFileSync, readFileSync, writeFileSync} from 'fs';
import {resolve} from 'path';

const root = process.cwd();

// Expose the ambient `slate-print` module declaration used for module
// augmentation alongside the generated declarations.
copyFileSync(
  resolve(root, 'src/slate-print.d.ts'),
  resolve(root, 'dist/types/slate-print.d.ts')
);

const indexPath = resolve(root, 'dist/types/index.d.ts');
const index = readFileSync(indexPath, 'utf8');

if (!index.includes('slate-print.d.ts')) {
  writeFileSync(
    indexPath,
    `/// <reference path="./slate-print.d.ts" />\n${index}`
  );
}
