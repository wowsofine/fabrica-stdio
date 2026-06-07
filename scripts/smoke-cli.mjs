import { spawnSync } from 'node:child_process';

function run(args) {
  const result = spawnSync(process.execPath, ['dist/index.js', ...args], {
    encoding: 'utf8',
  });
  if (result.status !== 0) {
    throw new Error(`${args.join(' ')} exited ${result.status}\n${result.stderr}`);
  }
  return `${result.stdout}${result.stderr}`;
}

const help = run(['--help']);
if (!help.includes('Fabrica Bridge CLI Usage')) {
  throw new Error('--help did not print usage text');
}

const version = run(['--version']).trim();
if (!/^\d+\.\d+\.\d+/.test(version)) {
  throw new Error(`--version printed unexpected output: ${version}`);
}
