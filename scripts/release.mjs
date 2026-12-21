import {execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';

const root = process.cwd();
const packageJsonPath = resolve(root, 'package.json');
const changelogPath = resolve(root, 'CHANGELOG.md');

const args = process.argv.slice(2);
let bump = null;
let distTag = 'latest';

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--tag' || arg === '-t') {
    distTag = args[++i];
  } else if (['patch', 'minor', 'major'].includes(arg)) {
    bump = arg;
  } else if (!arg.startsWith('-')) {
    distTag = arg;
  }
}

const run = (command, commandArgs) =>
  execFileSync(command, commandArgs, {stdio: 'inherit', cwd: root});

const capture = (command, commandArgs) =>
  execFileSync(command, commandArgs, {encoding: 'utf8', cwd: root}).trim();

const parseVersion = (version) => {
  const match = /^(\d+)\.(\d+)\.(\d+)(?:-.+)?$/.exec(version);
  if (!match) {
    throw new Error(`Unsupported version format: ${version}`);
  }
  return match.slice(1, 4).map(Number);
};

const bumpVersion = (version, kind) => {
  const [major, minor, patch] = parseVersion(version);
  if (kind === 'major') return `${major + 1}.0.0`;
  if (kind === 'minor') return `${major}.${minor + 1}.0`;
  return `${major}.${minor}.${patch + 1}`;
};

const getChangelogForVersion = (version) => {
  let changelog;
  try {
    changelog = readFileSync(changelogPath, 'utf8');
  } catch {
    return '';
  }

  const heading = new RegExp(
    `^##\\s+\\[?v?${version.replace(/\./g, '\\.')}\\]?.*$`,
    'm'
  );
  const match = heading.exec(changelog);
  if (!match) return '';

  const rest = changelog.slice(match.index + match[0].length);
  const nextHeading = rest.search(/^##\s+/m);
  return (nextHeading === -1 ? rest : rest.slice(0, nextHeading)).trim();
};

const getPreviousTag = () => {
  try {
    return capture('git', ['describe', '--tags', '--abbrev=0']);
  } catch {
    return null;
  }
};

const generateNotesFromCommits = (previousTag) => {
  const range = previousTag ? `${previousTag}..HEAD` : 'HEAD';
  try {
    const log = capture('git', [
      'log',
      range,
      '--no-merges',
      '--pretty=format:- %s',
    ]);
    const lines = log
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    return lines.length > 0 ? lines.join('\n') : '';
  } catch {
    return '';
  }
};

const packageJson = readFileSync(packageJsonPath, 'utf8');
const pkg = JSON.parse(packageJson);
const currentVersion = pkg.version;
const nextVersion = bump ? bumpVersion(currentVersion, bump) : currentVersion;

if (bump) {
  const updated = packageJson.replace(
    /("version"\s*:\s*)"[^"]*"/,
    `$1"${nextVersion}"`
  );
  if (updated === packageJson) {
    throw new Error('Could not find "version" field in package.json');
  }
  writeFileSync(packageJsonPath, updated);
}

const tagName = `v${nextVersion}`;

let existingTag = null;
try {
  existingTag = capture('git', ['tag', '--list', tagName]);
} catch {
  existingTag = null;
}

if (existingTag) {
  throw new Error(`Tag ${tagName} already exists`);
}

const previousTag = getPreviousTag();
const changelog =
  getChangelogForVersion(nextVersion) ||
  generateNotesFromCommits(previousTag) ||
  `Release ${nextVersion}`;

// Commit the version bump (if any) so the release tag points at it.
const status = capture('git', ['status', '--porcelain', 'package.json']);
if (status) {
  run('git', ['add', 'package.json']);
  run('git', ['commit', '-m', `v${nextVersion}`]);
}

const tagMessage = `v${nextVersion}\n\n${changelog}`;
run('git', ['tag', '-a', tagName, '-m', tagMessage]);

console.log(`Tagged ${tagName} with changelog message.`);
console.log(`Publishing ${pkg.name}@${nextVersion} with dist-tag "${distTag}"...`);

run('pnpm', ['publish', '--tag', distTag, '--no-git-checks']);
