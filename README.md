<div align="center">

<img src="design/logo/logo.png" alt="BebeRehber logosu" width="150" />

# BebeRehber

**Ebeveynliğin dijital rehberi, her an yanınızda.**

[Canlı ürün vitrini](https://beberehber.dnzilkay.com) ·
[Birleşik repo](https://github.com/dnzilkay/BebeRehber-monorepo) ·
[AI kullanım beyanı](AI_USAGE.md)

</div>

## Proje hakkında

BebeRehber; ebeveynlerin bebek bakım kayıtlarını, gelişim anlarını,
hatırlatıcılarını ve dijital günlüklerini tek ürün ekosisteminde yönetebilmesi
için geliştirilmiş çok platformlu bir ürün çalışmasıdır.

Bu repo projenin merkezi ürün hub'ıdır. Canlı tanıtım sitesi, marka sistemi,
mimari görseller ve platformlar arası dokümantasyon burada tutulur. Uygulama
kodları platform başına ayrı repolarda da yayınlanır.

> **Yayın durumu:** Canlı bağlantı çalışan bir ürün vitrini sunar. Giriş
> gerektiren istemciler ve backend şu anda kaynak koddan yerel olarak
> çalıştırılır; mobil uygulamalar App Store veya Google Play'de yayınlanmış
> değildir.

## Ürün ekosistemi

| Yüzey | Teknoloji | Kapsam |
|---|---|---|
| [Backend](https://github.com/dnzilkay/BebeRehber-api) | FastAPI, PostgreSQL, MinIO | Kimlik doğrulama, bakım kayıtları, günlük, paylaşım, topluluk ve yönetim API'leri |
| [Web](https://github.com/dnzilkay/BebeRehber-web) | Next.js 15, TypeScript, Tailwind CSS | Dashboard, günlük, timeline, rehberler, topluluk, sosyal medya ve admin deneyimi |
| [Android](https://github.com/dnzilkay/BebeRehber-android) | Flutter, Dart, Provider | Android için bakım, günlük, hatırlatıcı, paylaşım ve topluluk akışları |
| [iOS](https://github.com/dnzilkay/BebeRehber-ios) | Swift 5.9, SwiftUI | iOS 16+ için native mobil istemci |
| [Monorepo](https://github.com/dnzilkay/BebeRehber-monorepo) | Tüm bileşenler | Projenin teslim ve birlikte inceleme sürümü |

## Öne çıkan yetenekler

- Uyku, beslenme ve bez değişimi gibi günlük bakım kayıtları
- Gelişim notları, kilometre taşları ve hatırlatıcılar
- Fotoğraf ve kısa video destekli dijital günlük
- Kronolojik timeline ve veri dışa aktarma
- Davet bağlantısıyla aile paylaşımı
- Rehber içerikleri ve ebeveyn topluluğu
- Kullanıcı, içerik ve sosyal medya yönetim yüzeyleri
- Web, Android ve iOS'ta ortak backend sözleşmesi

## Gerçek ürün ekranları

| Web dashboard | Web günlük | Web topluluk |
|---|---|---|
| ![BebeRehber web dashboard](docs/screenshots/web-dashboard.jpg) | ![BebeRehber web dijital günlük](docs/screenshots/web-journal.jpg) | ![BebeRehber web topluluk portalı](docs/screenshots/web-community.jpg) |

| Android | iOS |
|---|---|
| <img src="docs/screenshots/android-dashboard.png" alt="BebeRehber Android dashboard" width="280" /> | <img src="docs/screenshots/ios-dashboard.png" alt="BebeRehber iOS dashboard" width="280" /> |

Görseller yerel demo verisiyle çalışan gerçek istemcilerden alınmıştır.

## Yerel çalıştırma

Önce backend'i başlatın:

```bash
git clone https://github.com/dnzilkay/BebeRehber-api.git
cd BebeRehber-api
cp .env.example .env
docker compose up --build
```

Ardından istediğiniz istemciyi kendi README'sindeki adımlarla çalıştırın:

- Web: `http://localhost:3000`
- API: `http://localhost:8000`
- OpenAPI: `http://localhost:8000/docs`
- MinIO Console: `http://localhost:9001`

Mobil uygulamalar Docker yerine Flutter SDK veya Xcode ile çalıştırılır.

## Bu reponun yapısı

```text
BebeRehber/
├── site/                     # Vercel'de yayınlanan Next.js ürün vitrini
├── design/
│   ├── design-tokens.json   # Ortak renk ve tipografi kaynağı
│   ├── logo/                # Logo ve favicon dosyaları
│   └── stories/             # Erken dönem tanıtım çalışmaları
├── docs/
│   ├── proje.md             # Onaylanan akademik proje kapsamı
│   └── architecture.png     # İlk sistem mimarisi görseli
├── AI_USAGE.md
└── README.md
```

## Marka sistemi

| Token | Renk | Kullanım |
|---|---|---|
| Gentle Sage | `#7BA393` | Ana marka rengi |
| Soft Peach | `#F4C2A6` | İkincil vurgu |
| Serene Blue | `#A8B8D0` | Bilgi yüzeyleri |
| Morning Sun | `#F9DE9C` | Premium vurgusu |
| Cashmere | `#FDFBF7` | Açık arka plan |
| Ink | `#1F1F1F` | Metin ve koyu yüzey |

Başlıklarda **Quicksand**, gövde metninde **Inter** kullanılır. Kaynak
değerler `design/design-tokens.json` dosyasındadır.

## Ürün modeli

Free/Premium ayrımı ve fiyatlandırma, akademik proje kapsamında hazırlanmış bir
ürün modeli ve prototip kural setidir. Aktif bir ticari abonelik teklifi
değildir. Ayrıntılı kapsam [proje dokümanında](docs/proje.md) bulunur.

## Geliştirici

**Deniz İlkay** · Öğrenci no: 22253019
