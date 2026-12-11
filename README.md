# Levent SEZEN — Website

Plastik enjeksiyon kalıbı, progresif metal kesme kalıbı tasarımı ve akış analizi hizmetleri için web sitesi.

## Çalıştırma ve test

Node.js 22 veya üzeri, ek bağımlılık gerektirmez.

```sh
npm test
npm run build
npm start
```

Önizleme: http://localhost:8081. `dist/server/index.js` statik dosyaları da içeren Cloudflare Worker çıktısıdır; sürüm kontrolüne alınmaz. Sites yayınında `.openai/hosting.json` içindeki proje kimliği korunur ve `static` alanı kullanılmaz. Yalnız `dist` klasörünü statik barındırmaya yüklemek formun sunucu işlevini çalıştırmaz.

## İletişim

İletişim formu kaldırıldı. Ziyaretçiler info@lsezen.com e-posta bağlantısını kullanır. Arayüz mesaj göndermez veya proje girdisi saklamaz. Eski form taslağı, sayfa açıldığında bu sekmenin oturum kaydından temizlenir. Önceki gönderim API adresleri 404 döndürür; gönderim anahtarı gerekmez. Sunucu ve form modülleri arşiv amaçlı kaynakta korunur, yayınlanan uç noktalar devre dışıdır.

## Temsili örnekler

Beyaz eşya muhafazası ve otomotiv sac bağlantı parçası senaryoları hizmet yaklaşımını anlatır. Gerçek müşteri işleri, tamamlanmış projeler veya doğrulanmış analiz sonuçları değildir. Kanıtlanmamış performans artışı veya müşteri referansı içermez.

## Medya

- CNC fotoğrafı: https://www.pexels.com/photo/close-up-photo-of-metal-tool-10406128/ — Pexels lisansı.
- `progressive-die-design.jpg`: kullanıcı tarafından sağlanan temsili progresif kalıp tasarım görseli; hizmet kartı ve temsili senaryoda kullanılır.
- Eski `progressive-die.jpg`: Glenn McKechnie, https://commons.wikimedia.org/wiki/File:ProgressiveDieToyota-strip-scrap.jpg — CC BY-SA 3.0; dosya değiştirilmedi, arşivde korunur.
- Eski enjeksiyon kalıbı fotoğrafı: Timford99, https://commons.wikimedia.org/wiki/File:Injection_Mold_Tooling.jpg — CC BY 4.0. Dosya arşivde korunur; ana kartta kullanılmaz.
- `mold-design.jpg`: yapay zekâ ile oluşturulan temsili kalıp montaj renderı; imalat resmi veya gerçek proje değildir.
- `flow-analysis.svg`: şematik akış görseli; gerçek simülasyon sonucu değildir.
- Tek harici Vimeo örneği: https://vimeo.com/473471060 — Kitware / ARGO. Yalnız oynatma isteğinde Vimeo yüklenir; kaynak atfı korunur. Yükleme sorunu için kaynak ve yeniden deneme seçenekleri vardır.

