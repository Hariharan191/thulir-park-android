// Builds the website from the thulir-park-web repo and copies it into www/ for Capacitor.
// By default it expects the web repo next to this one (../thulir-park-web).
// Override with WEB_DIR=/path/to/thulir-park-web. Build settings (API URL, Google
// client id) come from the web repo's .env.android.local, or from env vars in CI.
import {cpSync, existsSync, rmSync} from 'node:fs';
import {execSync} from 'node:child_process';
import {resolve} from 'node:path';

const webDir = resolve(process.env.WEB_DIR || '../thulir-park-web');
if (!existsSync(resolve(webDir, 'package.json'))) {
  console.error(`Web repo not found at ${webDir}. Clone thulir-park-web next to this repo or set WEB_DIR.`);
  process.exit(1);
}
const run = cmd => execSync(cmd, {cwd: webDir, stdio: 'inherit'});
if (!existsSync(resolve(webDir, 'node_modules'))) run('npm ci');
run('npm run build -- --mode android');
rmSync('www', {recursive: true, force: true});
cpSync(resolve(webDir, 'dist'), 'www', {recursive: true});
console.log(`Copied ${webDir}/dist to www/`);
