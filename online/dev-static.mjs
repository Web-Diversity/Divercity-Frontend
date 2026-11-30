// 개발용: static-site/와 .env.local이 바뀌면 build-static.mjs를 다시 실행하고, dist/를 로컬 서버로 띄운다.
// 사용: node dev-static.mjs  (PORT 환경 변수로 포트 변경, 기본 5190)
import {spawn} from 'node:child_process';
import {watch} from 'node:fs';
import {readFile,stat} from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, 'dist');
const port = Number(process.env.PORT) || 5190;

let building = false, pending = false, timer;
function build() {
  if (building) { pending = true; return; }
  building = true;
  const started = Date.now();
  const child = spawn(process.execPath, ['build-static.mjs'], {cwd: here, stdio: ['ignore', 'ignore', 'inherit']});
  child.on('exit', code => {
    building = false;
    const time = new Date().toLocaleTimeString();
    console.log(code === 0 ? `[${time}] 빌드 완료 (${Date.now() - started}ms)` : `[${time}] 빌드 실패 (위 오류 확인)`);
    if (pending) { pending = false; build(); }
  });
}
// 저장 한 번에 이벤트가 여러 번 오므로 잠깐 모아서 한 번만 빌드한다.
const schedule = () => { clearTimeout(timer); timer = setTimeout(build, 150); };

watch(path.join(here, 'static-site'), {recursive: true}, schedule);
watch(here, (_event, file) => { if (file === '.env.local' || file === '.env') schedule(); });
build();

const types = {'.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2'};

async function resolveFile(pathname) {
  let file = path.resolve(dist, '.' + decodeURIComponent(pathname));
  if (file !== dist && !file.startsWith(dist + path.sep)) return null;
  // /profile → profile.html, / → index.html
  for (const candidate of [file, file + '.html', path.join(file, 'index.html')]) {
    try { if ((await stat(candidate)).isFile()) return candidate; } catch {}
  }
  return null;
}

http.createServer(async (req, res) => {
  try {
    const file = await resolveFile(new URL(req.url, 'http://localhost').pathname);
    const type = file && types[path.extname(file).toLowerCase()];
    if (!type) { res.writeHead(404); res.end('Not found'); return; }
    // 캐시를 끄면 새로고침만으로 최신 빌드가 보인다.
    res.writeHead(200, {'Content-Type': type, 'Cache-Control': 'no-store'});
    res.end(await readFile(file));
  } catch { res.writeHead(500); res.end('Server error'); }
}).listen(port, '127.0.0.1', () => console.log(`Divercity 개발 서버: http://localhost:${port}  (static-site/ 변경 시 자동 빌드)`));
