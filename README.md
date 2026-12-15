# Filmizle

Türkçe film ve dizi keşif arayüzü. Bağımlılık gerektirmeyen ES modülleriyle geliştirilmiştir.

## Çalıştırma

Proje kökünde statik bir HTTP sunucusu başlatın. Örneğin:

```sh
python3 -m http.server 8000
```

Ardından `http://localhost:8000` adresini açın. ES modülleri `file://` üzerinden değil HTTP ile sunulmalıdır.

## Özellikler

- Keşfet, filmler, diziler, Listem ve İzlediklerim sayfaları
- Demo kataloğunda arama ve tür filtreleme
- Favoriler, izleme listesi, izleme geçmişi ve kişisel puanlama
- İçerik detayları için paylaşılabilir hash bağlantıları
- İsteğe bağlı TMDB haftalık trend kataloğu; token girmeden demo içeriği kullanın
- Kişisel veriler ve isteğe bağlı TMDB tokeni bu tarayıcının localStorage alanında saklanır

> Bu istemci tarafı bir keşif ve takip demosudur. İçerik oynatma, hesap/senkronizasyon ve üretim ortamında güvenli TMDB anahtar yönetimi sunmaz. Gerçek yayında tokeni sunucu proxy arkasında tutun.

## Testler

```sh
npm test
npm run check
```
