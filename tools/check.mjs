// 공개 전 점검 (CI 에서 실행): 깨진 경로, 금지 낱말, 외부 모델 출처 파일
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const BANNED = [/lscable/i, /ls\s?cable/i, /hightopo/i, /ht for web/i, /\bht\.js\b/i, /국회/, /app-path/i];
const bad = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.name === '.git' || e.name === 'node_modules' ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(ROOT);
for (const f of files) {
  if (!/\.(html|js|json|md|mjs)$/.test(f) || f.endsWith('check.mjs')) continue;
  const t = fs.readFileSync(f, 'utf8');
  for (const b of BANNED) if (b.test(t)) bad.push('금지 낱말 ' + b + ' : ' + path.relative(ROOT, f));
  if (!f.endsWith('.html') && !(f.endsWith('.js') && f.includes(path.sep + 'src' + path.sep))) continue;
  for (const m of t.matchAll(/(?:src|href)="([^"#?:]+)"|from\s*['"](\.\.?\/[^'"]+)['"]|import\(\s*['"](\.\.?\/[^'"]+)['"]/g)) {
    const u = m[1] || m[2] || m[3];
    if (!u || u.includes('\x24{') || u.startsWith('http') || u.startsWith('data:')) continue;
    if (!fs.existsSync(path.resolve(path.dirname(f), decodeURI(u)))) bad.push('없는 파일 ' + u + ' : ' + path.relative(ROOT, f));
  }
}
for (const d of ['assets/cc0/polyhaven/sources.json', 'assets/apache/kuka_kr6/LICENSE', 'assets/nasa/tall_dish/source.json', 'NOTICE.md', 'LICENSE'])
  if (!fs.existsSync(path.join(ROOT, d))) bad.push('출처·라이선스 파일 없음: ' + d);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log('점검 통과: 파일 ' + files.length + '개');
