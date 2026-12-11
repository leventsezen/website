# Levent SEZEN — Website

Plastik enjeksiyon kalıbı, progresif metal kesme kalıbı tasarımı ve plastik akış analizi hizmetleri için profesyonel web sitesi.

## Yerel çalıştırma

Kurulum veya derleme gerekmez. Python 3 ile:

```sh
python3 -m http.server 8080 --directory dist
```

Ardından http://localhost:8080 adresini açın.

## Dosyalar

- `dist/index.html`: sayfa içeriği
- `dist/style.css`: responsive tasarım
- `dist/app.js`: menü, analiz sekmeleri, Vimeo oynatıcıları ve e-posta taslağı formu
- `dist/images/`: fotoğraflar ve şematik akış görseli

## Yayınlama

Herhangi bir statik hosting hizmetinde yayın klasörü olarak `dist` kullanın. Derleme komutu gerekmez.

## İletişim

info@lsezen.com

Form, ziyaretçinin kendi e-posta uygulamasında taslak açar; sunucu üzerinden e-posta göndermez veya veri kaydetmez.

## Görsel kaynakları

- CNC işleme: https://www.pexels.com/photo/close-up-photo-of-metal-tool-10406128/ — Pexels lisansı.
- Enjeksiyon kalıbı: Timford99, https://commons.wikimedia.org/wiki/File:Injection_Mold_Tooling.jpg — CC BY 4.0; sayfada gösterim için kırpılır.
- Progresif kalıp: Glenn McKechnie, https://commons.wikimedia.org/wiki/File:ProgressiveDieToyota-strip-scrap.jpg — CC BY-SA 3.0; dosya değiştirilmedi.
- Akış dağılımı: proje için hazırlanan şematik SVG, gerçek analiz sonucu değildir.

Lisans bağlantıları ve atıflar site içinde de bulunur. Harici Vimeo videoları kaynak sahiplerine aittir ve indirilmeden gömülü oynatılır.

## Kalıp tasarımı görseli

`dist/images/mold-design.jpg`, yapay zekâ ile oluşturulmuş temsili enjeksiyon kalıbı montaj renderıdır; gerçek proje veya imalat resmi değildir.
