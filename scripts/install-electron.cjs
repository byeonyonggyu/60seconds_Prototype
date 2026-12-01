// Windows downloader avoids stalled Node fetch connections on this machine.
// Keep Electron's own extractor and checksum validation as the final installer.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const electronRoot = path.join(root, 'node_modules', 'electron');
const version = require(path.join(electronRoot, 'package.json')).version;
const env = { ...process.env };
const installedVersion = path.join(electronRoot, 'dist', 'version');
const installed = fs.existsSync(path.join(electronRoot, 'dist', 'electron.exe')) &&
  fs.existsSync(installedVersion) && fs.readFileSync(installedVersion, 'utf8').trim().replace(/^v/, '') === version;
if (process.platform === 'win32' && !installed) {
  const file = `electron-v${version}-win32-${process.arch}.zip`;
  const base = `https://github.com/electron/electron/releases/download/v${version}`;
  const cache = path.join(process.env.LOCALAPPDATA || require('node:os').tmpdir(), 'electron', 'Cache');
  const folder = path.join(cache, crypto.createHash('sha256').update(base).digest('hex'));
  const zip = path.join(folder, file);
  const expected = require(path.join(electronRoot, 'checksums.json'))[file];
  if (!expected) throw new Error(`Missing official checksum for ${file}`);
  fs.mkdirSync(folder, { recursive: true });
  if (!fs.existsSync(zip)) {
    console.log(`Downloading ${file} from the official Electron release...`);
    const quote = value => "'" + value.replace(/'/g, "''") + "'";
    let result = spawnSync('curl.exe', ['--fail', '--location', '--retry', '2', '--continue-at', '-', '--connect-timeout', '30', '--max-time', '1800', '--output', zip+'.partial', base+'/'+file], { stdio: 'inherit' });
    if (result.error?.code === 'ENOENT') result = spawnSync('powershell.exe', ['-NoProfile', '-Command',
      `$ErrorActionPreference='Stop'; $ProgressPreference='SilentlyContinue'; Invoke-WebRequest -UseBasicParsing -Uri ${quote(base+'/'+file)} -OutFile ${quote(zip+'.partial')} -TimeoutSec 900`], { stdio: 'inherit' });
    if (result.error || result.status !== 0) throw result.error || new Error('Electron download failed. Retry package-install.cmd.');
    const hash = crypto.createHash('sha256').update(fs.readFileSync(zip+'.partial')).digest('hex');
    if (hash !== expected) throw new Error('Electron download checksum mismatch. Installation stopped.');
    fs.renameSync(zip+'.partial', zip);
  }
  env.electron_config_cache = cache;
}
const install = spawnSync(process.execPath, [path.join(electronRoot, 'install.js')], { stdio: 'inherit', env });
if (install.error) throw install.error;
process.exit(install.status ?? 1);
