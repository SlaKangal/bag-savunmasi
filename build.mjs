// Bağ Savunması derleme betiği: src/ altındaki parçaları tek bir oynanabilir HTML dosyasında birleştirir.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const css = readFileSync('src/style.css', 'utf8').replace(/\n$/, '').split('\n/* --- */\n');
const levels = 'const LEVELS = ' + JSON.stringify(JSON.parse(readFileSync('src/data/bolumler.json', 'utf8'))) + ';';
const js = readdirSync('src/js').filter(f => f.endsWith('.js')).sort().map(f => readFileSync('src/js/' + f, 'utf8').replace(/\n$/, '')).join('\n').replace('// ================= OYUN VERİSİ =================', '// ================= OYUN VERİSİ =================\n' + levels);
const out = readFileSync('src/index.template.html', 'utf8').replace('<!--CSS1-->', css[0]).replace('<!--CSS2-->', css[1]).replace('<!--JS-->', js);
writeFileSync('dist/index.html', out);
// Mobil kurulum (PWA): manifest, ikonlar ve çevrimdışı önbellek
mkdirSync('dist/icons', { recursive: true });
for (const f of readdirSync('src/pwa')) if (f.endsWith('.png')) copyFileSync('src/pwa/' + f, 'dist/icons/' + f);
copyFileSync('src/pwa/manifest.webmanifest', 'dist/manifest.webmanifest');
mkdirSync('dist/uc', { recursive: true });
const uc = readdirSync('src/uc'); for (const f of uc) copyFileSync('src/uc/' + f, 'dist/uc/' + f);
const surum = createHash('sha1').update(out + readFileSync('src/uc/sahne.js', 'utf8')).digest('hex').slice(0, 10);
writeFileSync('dist/sw.js', readFileSync('src/pwa/sw.js', 'utf8').replace('__SURUM__', surum));
console.log('dist/index.html', out.length, 'bayt');
