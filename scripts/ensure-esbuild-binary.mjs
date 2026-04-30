import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';

if (process.platform !== 'win32') {
  process.exit(0);
}

const require = createRequire(import.meta.url);

function hasPackage(name) {
  try {
    require.resolve(`${name}/package.json`);
    return true;
  } catch {
    return false;
  }
}

if (hasPackage('@esbuild/win32-x64')) {
  process.exit(0);
}

let esbuildVersion = '0.27.7';
try {
  const esbuildPkg = require('esbuild/package.json');
  if (esbuildPkg?.version) {
    esbuildVersion = esbuildPkg.version;
  }
} catch {
  // Keep fallback version when esbuild metadata is unavailable.
}

console.log(`[postinstall] Installing missing Windows esbuild binary @esbuild/win32-x64@${esbuildVersion}`);

const result = spawnSync('npm', ['install', '--ignore-scripts', '--no-save', `@esbuild/win32-x64@${esbuildVersion}`], {
  stdio: 'inherit',
  shell: true,
});

if (result.status !== 0) {
  console.warn('[postinstall] Failed to auto-install @esbuild/win32-x64. Run `npm install` again with optional dependencies enabled.');
  process.exit(result.status ?? 1);
}
