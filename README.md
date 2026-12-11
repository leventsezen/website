# Levent SEZEN — Website

Plastik enjeksiyon kalıbı, progresif metal kesme kalıbı tasarımı ve plastik akış analizi hizmetleri için responsive, statik web sitesi.

## Çalıştırma

Derleme veya bağımlılık kurulumu gerekmez. ES modülleri kullanıldığı için dosyayı doğrudan açmak yerine HTTP sunucusu kullanın:

```sh
python3 -m http.server 8080 --directory dist
```

http://localhost:8080 adresini açın. Statik hosting yayın klasörü: `dist`.

## Test

Node.js ile:

```sh
node --test tests/brief.test.mjs
```

## İçerik ve dosyalar

- `dist/index.html`: sayfa, iki açıkça temsili senaryo ve proje özeti formu.
- `dist/style.css`: grafit/bakır görsel kimlik, mobil düzen ve odak stilleri.
- `dist/app.js`: menü, aktif bölüm, sekmeler, video durumları, oturum taslağı ve özet araçları.
- `dist/brief.mjs`: e-posta metni ve uzun açıklama için güvenli bağlantı üretimi.
- `dist/images/`: fotoğraflar ve temsili tasarım görselleri.
- `tests/brief.test.mjs`: satır sonları, Türkçe metin, uzun açıklama ve hizmet doğrulama testleri.

## İletişim akışı

Adres: info@lsezen.com.

Site sunucudan e-posta **göndermez**. Ziyaretçi önce proje özetini hazırlar; alıcı/konu/metni kopyalar, UTF-8 metin dosyası indirir veya kendi e-posta uygulamasında açar. Uzun metinler mailto URL sınırına takılmaması için bağlantıya konulmaz; kopyalama ve indirme ile tam metin korunur. Gönderim tamamlanmış gibi başarı mesajı gösterilmez.

Girdiler aynı sekmede yenilemeye dayanıklı `sessionStorage` taslağı olarak tutulur. Geri yükleme süresi en fazla 24 saattir; sekme oturumu veya tarayıcı davranışı bu süreyi kısaltabilir. Taslağı temizleme düğmesi formu ve oturum kaydını siler. Saklama veya pano izni engellenirse indirme ve elle kopyalama yolu kullanılabilir. Proje girdileri sunucuya gönderilmez.

## Temsili örnekler

Beyaz eşya muhafazası ve otomotiv sac bağlantı parçası senaryoları hizmet yaklaşımını anlatır. Gerçek müşteri işleri, tamamlanmış projeler veya doğrulanmış analiz sonuçları değildir. Kanıtlanmamış performans artışı veya müşteri referansı içermez.

## Medya

- CNC fotoğrafı: https://www.pexels.com/photo/close-up-photo-of-metal-tool-10406128/ — Pexels lisansı.
- Progresif kalıp: Glenn McKechnie, https://commons.wikimedia.org/wiki/File:ProgressiveDieToyota-strip-scrap.jpg — CC BY-SA 3.0; dosya değiştirilmedi.
- Eski enjeksiyon kalıbı fotoğrafı: Timford99, https://commons.wikimedia.org/wiki/File:Injection_Mold_Tooling.jpg — CC BY 4.0. Dosya arşivde korunur; ana kartta kullanılmaz.
- `mold-design.jpg`: yapay zekâ ile oluşturulan temsili kalıp montaj renderı; imalat resmi veya gerçek proje değildir.
- `flow-analysis.svg`: şematik akış görseli; gerçek simülasyon sonucu değildir.
- Tek harici Vimeo örneği: https://vimeo.com/473471060 — Kitware / ARGO. Yalnız oynatma isteğinde Vimeo yüklenir; kaynak atfı korunur. Yükleme sorunu için kaynak ve yeniden deneme seçenekleri vardır.

## Kontrol edilenler

1280 px masaüstü ve 390 px mobil görünüm; mobil menü adı/Escape/odak, sekmelerde klavye geçişi, temsili içerik etiketleri, gerçek satır sonları, kopyalama, indirme, yenilemede taslak geri yükleme, temizleme ve uzun metin alternatifi. E-posta gönderimi dış uygulamada kullanıcı tarafından tamamlanır.
