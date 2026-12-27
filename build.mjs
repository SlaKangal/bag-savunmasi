// Bağ Savunması derleme betiği: src/ altındaki parçaları tek bir oynanabilir HTML dosyasında birleştirir.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const css = readFileSync('src/style.css', 'utf8').replace(/\n$/, '').split('\n/* --- */\n');
const levels = 'const LEVELS = ' + JSON.stringify(JSON.parse(readFileSync('src/data/bolumler.json', 'utf8'))) + ';';
const js = readdirSync('src/js').filter(f => f.endsWith('.js')).sort().map(f => readFileSync('src/js/' + f, 'utf8').replace(/\n$/, '')).join('\n').replace('// ================= OYUN VERİSİ =================', '// ================= OYUN VERİSİ =================\n' + levels);
const ozet = t => createHash('sha1').update(t).digest('hex').slice(0, 10), sahneV = ozet(readFileSync('src/uc/sahne.js', 'utf8'));
let out = readFileSync('src/index.template.html', 'utf8').replace('<!--CSS1-->', css[0]).replace('<!--CSS2-->', css[1]).replace('<!--JS-->', js);
const surum = ozet(out + sahneV); // sürüm hem sayfaya hem önbelleğe yazılır; 3B dosyası adresindeki özetle sayfaya bağlıdır
out = out.replaceAll('__SURUM__', surum).replaceAll('__SURUM6__', surum.slice(0, 6)).replaceAll('__SAHNE__', sahneV);
writeFileSync('dist/index.html', out);
// Mobil kurulum (PWA): manifest, ikonlar ve çevrimdışı önbellek
mkdirSync('dist/icons', { recursive: true });
for (const f of readdirSync('src/pwa')) if (f.endsWith('.png')) copyFileSync('src/pwa/' + f, 'dist/icons/' + f);
copyFileSync('src/pwa/manifest.webmanifest', 'dist/manifest.webmanifest');
mkdirSync('dist/uc', { recursive: true });
const uc = readdirSync('src/uc'); for (const f of uc) copyFileSync('src/uc/' + f, 'dist/uc/' + f);
writeFileSync('dist/sw.js', readFileSync('src/pwa/sw.js', 'utf8').replace('__SURUM__', surum).replace('__SAHNE__', sahneV));
console.log('dist/index.html', out.length, 'bayt');
