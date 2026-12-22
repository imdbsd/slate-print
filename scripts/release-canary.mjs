import {execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync} from 'node:fs';
import {randomInt} from 'node:crypto';
import {resolve} from 'node:path';

const root = process.cwd();
const packageJsonPath = resolve(root, 'package.json');
const originalPackageJson = readFileSync(packageJsonPath, 'utf8');
const pkg = JSON.parse(originalPackageJson);

const words = [
  'amber',
  'aurora',
  'breeze',
  'cobalt',
  'coral',
  'crimson',
  'dawn',
  'dusk',
  'ember',
  'fern',
  'flint',
  'frost',
  'glade',
  'harbor',
  'hazel',
  'indigo',
  'ivory',
  'jade',
  'lumen',
  'maple',
  'meadow',
  'mist',
  'nebula',
  'ochre',
  'onyx',
  'opal',
  'pebble',
  'pine',
  'quartz',
  'raven',
  'reef',
  'saffron',
  'sage',
  'slate',
  'solar',
  'spruce',
  'stone',
  'storm',
  'tide',
  'topaz',
  'velvet',
  'willow',
  'zephyr',
];

const word = words[randomInt(words.length)];
const timestamp = Date.now();
const canaryVersion = `${pkg.version}-canary-${word}.${timestamp}`;

// Replace only the top-level version field while preserving formatting.
const updatedPackageJson = originalPackageJson.replace(
  /("version"\s*:\s*)"[^"]*"/,
  `$1"${canaryVersion}"`
);

if (updatedPackageJson === originalPackageJson) {
  throw new Error('Could not find "version" field in package.json');
}

let published = false;
try {
  writeFileSync(packageJsonPath, updatedPackageJson);
  console.log(`Publishing canary version ${canaryVersion}...`);

  // npm dist-tags cannot be valid SemVer strings, so the canary version is
  // published under the `canary` dist-tag.
  execFileSync('pnpm', ['publish', '--tag', 'canary', '--no-git-checks'], {
    stdio: 'inherit',
    cwd: root,
  });
  published = true;
} finally {
  writeFileSync(packageJsonPath, originalPackageJson);
}

if (published) {
  console.log(
    `Published ${pkg.name}@${canaryVersion} under dist-tag "canary".`
  );
  console.log(`Install with: pnpm add ${pkg.name}@canary`);
}
