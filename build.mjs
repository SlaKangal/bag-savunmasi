// Bağ Savunması derleme betiği: src/ altındaki parçaları tek bir oynanabilir HTML dosyasında birleştirir.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const css = readFileSync('src/style.css', 'utf8').replace(/\n$/, '').split('\n/* --- */\n');
const levels = 'const LEVELS = ' + JSON.stringify(JSON.parse(readFileSync('src/data/bolumler.json', 'utf8'))) + ';';
const js = readdirSync('src/js').filter(f => f.endsWith('.js')).sort().map(f => readFileSync('src/js/' + f, 'utf8').replace(/\n$/, '')).join('\n').replace('// ================= OYUN VERİSİ =================', '// ================= OYUN VERİSİ =================\n' + levels);
const out = readFileSync('src/index.template.html', 'utf8').replace('<!--CSS1-->', css[0]).replace('<!--CSS2-->', css[1]).replace('<!--JS-->', js);
writeFileSync('dist/index.html', out);
console.log('dist/index.html', out.length, 'bayt');
