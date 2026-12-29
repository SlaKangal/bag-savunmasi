# Bağ Savunması

Kalecik'teki bir bağı zararlılardan korumaya dayanan, entegre zararlı yönetimini (IPM) oyunlaştıran şerit savunma oyunu. Tarayıcıda, telefonda ve masaüstünde çalışır.

## Bölümler

| No | Bölüm | Süre | Öğrettiği |
| --- | --- | --- | --- |
| 1 | İlk gece | ~1 dk | Feromon tuzağıyla uçuşu izlemek, Bt'yi doğru zamanda kullanmak |
| 3 | Yaz sıcağı | ~3,5 dk | Külleme ve kükürt: 32–34°C'de yanık ile külleme arasında seçim (makineye dokununca açılır/kapanır) |
| 2 | Dört günlük sezon | ~5 dk | Yaprak biti, mildiyö, salkım güvesi; geniş spektrum ilacın bedeli |

Tablo, haritadaki oynanış sırasını izler (`MAP`, `src/js/85-ekranlar.js`); No sütunu bölüm verisindeki kimliktir. Her bölüm, öncekinden en az 1 yıldız alınınca açılır. Test için: açılış ekranındaki logoya 5 kez dokun, adrese `?hepsi` ekle ya da `localStorage['bag.unlockAll'] = 'true'`.

Her bölüm yalnızca kendi kartlarını gösterir (`cards` alanı).

## Klasör yapısı

```
src/
  index.template.html   HTML iskeleti (CSS ve JS yer tutucuları)
  style.css             Arayüz stilleri (iki blok, "/* --- */" ile ayrılır)
  data/bolumler.json    Bölümler: başlangıç emeği, açık kartlar, gökten emek aralığı, olay planı
  js/                   Oyun kodu, ada göre sırayla birleştirilir
    00-kurulum.js       Tuval, ölçekleme, yerel kayıt
    10-ses.js           WebAudio ile üretilen sesler
    20-cizim-yardimcilari.js  Birimler, zararlılar, asmalar, önbellekli çizimler
    30-arka-plan.js     Arka plan, ışık, vinyet
    40-oyun-verisi.js   Kartlar, zararlılar, oyun durumu, bölüm planının kurulması
    50-guncelleme.js    Oyun döngüsü mantığı, gece uçuşu, tırtıllar, Bt, İlk Gece akışı
    60-cizim.js         Kare çizimi, arayüz, afişler, sabah kartı
    70-girdi.js         Dokunma, fare, klavye, yerleştirme
    80-ogretici.js      Sezon öğreticisi
    85-ekranlar.js      Açılış ve sonuç ekranları
    90-dongu.js         requestAnimationFrame döngüsü, test kancası (window.__b)
build.mjs               Hepsini dist/index.html tek dosyasında birleştirir
dist/index.html         Oynanabilir çıktı
tests/                  Playwright testleri
```

## Derleme

```
node build.mjs
```

Ağ ya da paket gerekmez. Çıktı tek bir HTML dosyasıdır; tarayıcıda doğrudan açılabilir.

## Bölüm eklemek ya da değiştirmek

`src/data/bolumler.json` içinde her bölümün `plan` listesi olayları tutar:

- `{"t": 86, "ev": "temp", "temp": 33}`: gün içinde sıcaklık değişimi.
- Gün olayı `temp` alırsa hasat panelinde sıcaklık görünür; 32°C ve üstünde kükürt yaprağı yakar, 35°C ve üstünde külleme yavaşlar.
- `{"t": 50, "ev": "fore", "text": "...", "sub": "..."}`: tahmin afişi. `ev: "day"` gün başlangıcıdır (`weather`, `fin` alır).
- `{"t": 136, "ev": "night", "n": {"range": [16, 25]}}`: gece güve uçuşu. `n` sabit sayı, aralık ya da `{"choice": [{"p": 0.5, "range": [...]}, ...]}` olabilir.
- `{"t": [20, 30], "type": "aphid"}`: zararlı doğuşu. `t` tek sayı, liste ya da `{"from", "step", "count"}` olabilir. `big` (liste ya da `{"every", "offset"}`), `fast`, `r` (sıra; yoksa rastgele) isteğe bağlıdır.

## Testler

```
python3 tests/run_suite.py dist/index.html     # uçtan uca paket (~10 dk)
python3 tests/esdeger.py eski.html yeni.html   # aynı tohumla iki sürümü karşılaştırır
```

Testler Playwright (Python) ve Chrome kullanır. Sonuçlar bot ve emülasyon sonuçlarıdır; insan oyuncu testinin yerini tutmaz.

## Hikâye ve arayüz
- `src/js/83-hikaye.js`: karakterler (Hasan Dede, Zeynep, Rıza), bölüm giriş/kapanış sahneleri (`STORY.in1/out1/in3/out3/in2/out2`), bölüm sonu sözü, duraklatma menüsü.
- Sahneler bölüm başına bir kez gösterilir (`bag.hk_<anahtar>`); haritadaki "Hikâyeyi baştan göster" sıfırlar. Testlerde `bag.hkOff=true` hikâyeyi kapatır.
- Oyun içi ipuçlarını Zeynep söyler (`showTip(metin, konum, kim)`).
- Sağ üstteki düğme ya da P tuşu oyunu duraklatır; sekme gizlenince oyun kendiliğinden duraklar. Ses ayarı duraklatma menüsünde (M tuşu da çalışır).
- Testler: `tests/hikaye.py` (hikâye akışı), `tests/ekran.py` (ekran görüntüleri).

## Mobil (PWA)
- `src/pwa/`: ikonlar (`ikon.svg` kaynaktan üretildi), `manifest.webmanifest`, `sw.js` (çevrimdışı önbellek). `build.mjs` bunları `dist/` içine kopyalar; önbellek sürümü derlemenin özetinden gelir.
- `.github/workflows/pages.yml`: her `main` gönderiminde derleyip GitHub Pages'e koyar. Bir kez Settings → Pages → Source: **GitHub Actions** seçilmeli.
- Telefonda: Pages adresini aç → tarayıcı menüsü → "Ana ekrana ekle". Uygulama tam ekran ve yatay açılır, internetsiz de oynanır.
- Bölüm başlarken (tarayıcıda) tam ekran + yatay kilit istenir; titreşim Android'de çalışır, duraklatma menüsünden kapatılır.
- Test: `tests/pwa.py` (manifest, servis çalışanı, çevrimdışı açılış).

## 3B görüntü
- `src/uc/sahne.js`: three.js (r182, MIT; `src/uc/THREE-LICENSE.txt`) ile çizim katmanı. Oyun kurallarına dokunmaz, yalnızca `S` durumunu okur. Bütün modeller ve dokular kodla üretilir; dış dosya yoktur.
- `src/js/62-uc-boyut.js`: 3B'yi oyuna bağlar (dokunma ↔ zemin dönüşümü, arayüz). 3B açılmazsa oyun 2B sürer. Duraklatma menüsünden "Görüntü" ile ya da `?2b` ile çizgi görünüme dönülür.
- Test: `python3 tests/uc.py <klasör> mob|pc [--oyna]`.

- `skyEarly` (bölüm ayarı): ilk `until` saniyede gökten yaprak `every` saniyede bir düşer.

## Sanat yönü, ses ve ayarlar (Aralık 2026 brifi)
- Gün evreleri `evre()` içinde hesaplanır (`S.dusk`, `S.dawn`); yalnızca görüntü ve sesi etkiler, kuralları değiştirmez.
- `src/js/12-ortam.js`: ortam sesi ve müzik, dosyasız üretilir. Ayarlar: `sesAyar/sesKur('efekt'|'ortam'|'muzik')`.
- Kalite: `kaliteKur('oto'|'dusuk'|'orta'|'yuksek')`. Oto, orta ile başlar; akıcılık düşerse çözünürlüğü, sonra ayrıntıyı azaltır. Adrese `?fps` eklenince ölçülen kare hızı görünür.
- `gorunumKur('3b'|'2b')` oyunu yenilemeden görünüm değiştirir.
- Testler: `tests/ayar.py`, `tests/ses.py`, `tests/ekranlar.py <klasör> 844x390`, `tests/esdeger.py` (sesler artık Math.random tüketmediği için eski sürümle tohum eşliği yalnızca eski ses dosyasıyla kurulur).

## Bilgi şeridi ve Bağ Rehberi
- `src/js/75-bilgi.js`: `BILGI` tablosu (araç → etkili olduğu zararlı, zararlı → çözüm). Kart/zararlı/araç/asma/HUD dokunuşunda alt şerit; ilk karşılaşmada etiket (`bag.gor_<tür>`); harita ve duraklatmada rehber.
- Yeni araç ya da zararlı eklerken `BILGI` satırı da eklenmeli. Test: `tests/bilgi.py`.

## Ertesi bahar, Pamuk ve bağın gelişimi
- Bölüm 4 (`onceden: true`): `risk` alanı olan tahmin riskli sıraları seçer (`S.risk`), yağmur başlarken bordosu olan sıralar korunur (`S.koru`). Korumasız sırada mildiyö yağmurda `YAG_HIZ` kat hızlıdır; bordo yağmurda çalışmaz.
- Pamuk (`S.tavuk`): İlk gece dışında her bölümde bir kez, asmaya ulaşan ilk bitin sırasını temizler.
- `GELISIM` (85-ekranlar.js): toplam yıldıza göre bağa eklenen parçalar; modeller `sahne.js` içinde `GP`.
- Testler: `tests/bahar.py` (denge), `tests/pamuk.py`.

## Araç geliştirme ve Günün Bağı
- `src/js/76-gelistir.js`: kurulu araca dokununca "Geliştir" düğmesi. Her araç bir kez gelişir (İlk gece'de kapalı).
- `src/js/84-gunun-bagi.js`: tarihten üretilen günlük bölüm (4 tema × 5 kural), puan, seri, paylaşım metni. İlk gece geçilince açılır.
- `tests/gunun_bagi.py [gün sayısı]`: gelecek günleri insan benzeri botla dener. `tests/gunluk.py`: telefon ekranında dokunma testi.
- v27: yağmur hazırlığı uzadı (4. bölüm ve sağanak günü), bordo bekleme 8→5 sn, damlaya dokununca bordo + geri sayım (77-damla.js, tests/damla.py).
- v28: 5. bölüm Sığırcık sürüsü (iç kimlik 6, best6; 78-kuslar.js; tests/kuslar.py, tests/kus_denge.py). Korkuluk 3 uçuşta alışılır, ağ kalıcı. Toplam 15 yıldız, 15'te Şenlik bayrakları. İpuçlarındaki <b> hatası düzeltildi.
- v29: bölüm numaraları, haritada kilit açılışı (store 'acik'), logo 5 dokunuş = test kilidini aç/kapat; tests/seviye.py.
- v30: kuş kovalamada soluklanma 1,8 sn ve yakınlık şartı; hızlı oyuncu yalnız dokunarak 1 yıldız alır (kus_denge.py 'HIZLI OYUNCU'). Sıla: 5. bölüm zevkli.
- v32: 4. bölüm ikinci yağmur sertleşti (4 riskli sıra, 46 sn, son bit dalgası 16); 3 yıldız = bütün riskli sıralar korunmuş + hasat en az %92. Plan: 6. bölümden sonra damla yok, ipucu yapraktaki sarı leke; 10+ yağmur olasılıklı.
- v33: arkadaş testi ('neyi neye ekeceğimi bilemedim', 'kale savunması gibi olsa daha çok sarardı', 'genel olarak iyi'). 79-neyi-nereye.js: zararlı başında araç, kartta hedef resmi, parlayan sıra, yanlış araçta neden, kürek 6 sn iade; tests/neyi_nereye.py.
- v34: 6. bölüm Bağ bozumu (iç kimlik 7, best7; 79b-bag-bozumu.js): salkım toplama (22 kasa), sarı leke (damla yok), güçlendirilebilir duvar, kanatlı bit, ana bit, büyük dalga. Toplam 18 yıldız. tests/bozum.py, tests/bozum_denge.py.
