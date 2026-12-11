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

## Doğrudan iletişim formu

Tarayıcı aynı sitenin `/api/contact` adresine gönderir. Sunucu Resend üzerinden yalnız **info@lsezen.com** alıcısına e-posta gönderir. Ziyaretçinin doğrulanmış biçimdeki e-posta alanı yanıt adresidir; teslim edildiği veya adresin sahipliği doğrulandığı anlamına gelmez.

Üretim ortamında iki değişken gerekir:

- `RESEND_API_KEY`: gönderim yetkili Resend API anahtarı, gizli değişken olarak saklanmalı.
- `CONTACT_FROM`: Resend hesabında doğrulanmış alan adındaki gönderici adresi.

Anahtarı kaynak dosyalarına veya GitHub'a eklemeyin. `.env.example` yalnız değişken adlarını gösterir; yerel önizleme değişkenleri işlem ortamından okur, `.env` dosyasını otomatik yüklemez. Sites ortam değişkenleri sonraki yayınla etkinleşir. Alan adı doğrulaması: https://resend.com/docs/dashboard/domains/introduction

Yapılandırma eksikse durum uç noktası hazır olmadığını bildirir; gönderim düğmesi kapalı kalır ve doğrudan e-posta/özet araçları kullanılabilir. API de 503 döndürür. Gerçek sağlayıcı onayı ve mesaj kimliği alınmadan başarı gösterilmez. Sağlayıcı kabulü, alıcının gelen kutusuna teslim edildiğinin kanıtı değildir.

İsteklerde alan doğrulama, gizli spam alanı, aynı köken kontrolü, gövde boyut sınırı ve işlem belleğinde IP başına 5 istek/dakika sınırı vardır. Bellek sınırı dağıtık veya kalıcı değildir. Aynı içerik için sağlayıcıya kararlı tekrar önleme anahtarı gönderilir. Ağ hatalarında taslak korunur. Sunucu günlüklerine mesaj veya anahtar yazılmaz.

Taslak tarayıcıda aynı sekmenin `sessionStorage` alanında en fazla 24 saat tutulur; sekme oturumu daha erken bitebilir. Başarılı kabul veya temizleme kaydı siler. Gönderim sırasında ad, e-posta, hizmet ve açıklama sunucu üzerinden Resend'e iletilir; tarayıcıya API anahtarı verilmez. Gizlilik bağlantısı formda bulunur.

## Dosyalar

`dist/`: arayüz ve medya. `server/contact-handler.mjs`: e-posta uç noktası. `scripts/`: Worker derleme ve önizleme. `tests/`: metin koruma, istemci hata durumları, sunucu doğrulaması, sabit alıcı, sağlayıcı yanıtı ve istek sınırı testleri. Testler gerçek e-posta göndermez.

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

