import { build } from 'esbuild';
import { rmSync, mkdirSync, writeFileSync } from 'fs';
import { resolve } from 'path';

const root = process.cwd();
rmSync(resolve(root, 'dist'), { recursive: true, force: true });
mkdirSync(resolve(root, 'dist/esm'), { recursive: true });
mkdirSync(resolve(root, 'dist/commonjs'), { recursive: true });

const shared = {
  entryPoints: ['src/index.tsx'],
  bundle: true,
  sourcemap: true,
  external: ['react', 'react-dom', 'babel-runtime'],
  jsx: 'automatic',
};

await build({
  ...shared,
  format: 'esm',
  outfile: 'dist/esm/index.js',
});

await build({
  ...shared,
  format: 'cjs',
  outfile: 'dist/commonjs/index.js',
});

// package.json markers for subpath folders
writeFileSync(
  resolve(root, 'dist/esm/package.json'),
  JSON.stringify({ type: 'module' }, null, 2) + '\n'
);
writeFileSync(
  resolve(root, 'dist/commonjs/package.json'),
  JSON.stringify({ type: 'commonjs' }, null, 2) + '\n'
);
