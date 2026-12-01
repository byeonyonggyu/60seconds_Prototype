const { spawnSync } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
// Stage on the Windows temp drive: exFAT project drives cannot create symlinks.
const tempRoot = path.resolve(os.tmpdir());
const output = fs.mkdtempSync(path.join(tempRoot, 'boiling-living-room-build-'));
const result = spawnSync(process.execPath, [
  path.join(root, 'node_modules/electron-builder/out/cli/cli.js'),
  '--win', 'portable', '--x64', `--config.directories.output=${output}`
], { cwd: root, stdio: 'inherit' });
if (result.error || result.status !== 0) {
  console.error(`Build failed; diagnostics kept at ${output}`);
  if (result.error) console.error(result.error);
  process.exit(result.status || 1);
}
const artifact = fs.readdirSync(output).find(name => name.endsWith('-portable.exe'));
if (!artifact) throw new Error('No portable EXE was generated');
const release = path.join(root, 'release');
fs.mkdirSync(release, { recursive: true });
const destination = path.join(release, artifact);
fs.copyFileSync(path.join(output, artifact), destination);
const zipName = artifact.replace(/\.exe$/i, '.zip');
const zipPath = path.join(release, zipName);
const zip = spawnSync('powershell.exe', [
  '-NoProfile', '-Command',
  'Compress-Archive -LiteralPath $env:BLR_EXE -DestinationPath $env:BLR_ZIP -Force'
], { stdio: 'inherit', env: { ...process.env, BLR_EXE: destination, BLR_ZIP: zipPath } });
if (zip.error || zip.status !== 0) {
  console.error('ZIP creation failed. The EXE was built successfully.');
  if (zip.error) console.error(zip.error);
  process.exit(zip.status || 1);
}
const sha256 = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').toUpperCase();
console.log(`Portable EXE: ${destination}`);
console.log(`Distribution ZIP: ${zipPath}`);
console.log(`EXE SHA-256: ${sha256(destination)}`);
if (path.dirname(path.resolve(output)) !== tempRoot || !path.basename(output).startsWith('boiling-living-room-build-')) {
  throw new Error('Unexpected build staging path; refusing cleanup');
}
fs.rmSync(output, { recursive: true, force: true });
