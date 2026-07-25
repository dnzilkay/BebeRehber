<div align="center">

<img src="design/logo/logo.png" alt="BebeRehber" width="160" />

# BebeRehber

**Ebeveynliğin dijital rehberi, her an yanınızda.**

</div>

---

BebeRehber; ebeveynlerin bebeklerinin uyku, beslenme ve gelişim verilerini tek bir uygulamada düzenli şekilde takip edebildiği, deneyim paylaşabildiği ve uzman içeriklere erişebildiği bir dijital platformdur. Mobil uygulamalar (iOS ve Android), web platformu (4 modül) ve FastAPI backend ile birlikte çalışır.

Bu repo proje hub'ıdır — tasarım dosyaları ve genel dokümantasyon burada tutulur. Kod platform başına ayrı repolarda geliştirilir.

## 🌐 Canlı Ürün Vitrini

[beberehber.dnzilkay.com](https://beberehber.dnzilkay.com)

Vitrin, bu reponun `site/` klasöründeki Next.js uygulamasından Vercel üzerinde
yayınlanır. Canlı sayfa ürünün mimarisini ve platformlarını tanıtır; kullanıcı
girişi gerektiren web istemcisi ve backend ayrı repolarda çalıştırılır.

## 🧭 Alt Repolar

| Repo | Teknoloji | Açıklama |
|------|-----------|----------|
| [BebeRehber-api](https://github.com/dnzilkay/BebeRehber-api) | Python 3.12 · FastAPI · PostgreSQL · JWT · MinIO | REST backend + medya nesne deposu |
| [BebeRehber-web](https://github.com/dnzilkay/BebeRehber-web) | Next.js 15 · TypeScript · Tailwind · shadcn/ui · Zustand | Web platformu (Dashboard, Sosyal Medya, Topluluk, Admin) |
| [BebeRehber-ios](https://github.com/dnzilkay/BebeRehber-ios) | Swift 5.9 · SwiftUI · iOS 16+ | Native iOS uygulaması |
| [BebeRehber-android](https://github.com/dnzilkay/BebeRehber-android) | Flutter 3.x · Dart | Cross-platform Android uygulaması |

## 🚀 Lokal Çalıştırma

Her alt repo Docker ile konteynerize edilmiştir. Hızlı başlangıç:

```bash
# Backend (zorunlu)
git clone https://github.com/dnzilkay/BebeRehber-api.git
cd BebeRehber-api && cp .env.example .env && docker compose up --build

# Web (ayrı terminalde)
git clone https://github.com/dnzilkay/BebeRehber-web.git
cd BebeRehber-web && cp .env.example .env && docker compose up --build

# Android (Flutter SDK gerekli)
git clone https://github.com/dnzilkay/BebeRehber-android.git
cd BebeRehber-android && flutter pub get && flutter run

# iOS (Xcode gerekli — README'deki kurulum adımlarını izle)
git clone https://github.com/dnzilkay/BebeRehber-ios.git
```

| Servis | URL |
|--------|-----|
| API | <http://localhost:8000> |
| API Swagger | <http://localhost:8000/docs> |
| Web | <http://localhost:3000> |

## 🗂️ Bu Repo Yapısı

```
BebeRehber/
├── README.md
├── site/                    # Next.js ürün vitrini (Vercel)
├── docs/
│   ├── proje.md              # Fikir onay dokümanı (tam içerik)
│   ├── proje.html            # HTML sürümü
│   ├── architecture.png      # Sistem mimarisi
│   └── domain-kontrol.png    # Domain müsaitlik kanıtı
└── design/
    ├── design-tokens.json    # Renk + tipografi merkezi kaynağı
    ├── logo/                 # logo.png · logo-dark · logo-light · favicon
    └── stories/              # Instagram tanıtım görselleri (1–10)
```

## 🎨 Marka Kimliği

| Token | Hex | Kullanım |
|-------|-----|----------|
| Gentle Sage | `#7BA393` | Ana marka rengi, birincil aksiyonlar |
| Soft Peach | `#F4C2A6` | İkincil aksiyon, vurgular |
| Serene Blue | `#A8B8D0` | Bilgi kartları, sekmeler |
| Morning Sun | `#F9DE9C` | Premium etiketler |
| Cashmere | `#FDFBF7` | Açık tema arka planı |
| Ink | `#1F1F1F` | Metin / koyu tema arka planı |

**Tipografi:** Başlıklar için **Quicksand**, gövde metni için **Inter**.

Tüm token'lar `design/design-tokens.json` içinde merkezi olarak tanımlıdır ve her platform bu kaynağı referans alır.

## 📦 Paketleme

| | Free | Premium (₺79/ay · ₺699/yıl) |
|--|------|-----------------------------|
| Günlük bakım kaydı (uyku/beslenme/bez) | ✅ | ✅ |
| Gelişim notları | ✅ | ✅ |
| Hatırlatıcılar (aşı, randevu) | ✅ | ✅ |
| Dijital günlük — foto / kısa video (≤30 sn) | ✅ Sınırlı | ✅ Sınırsız (≤3 dk video) |
| Albüm | ✅ En fazla 3 | ✅ Sınırsız + milestone etiketleri |
| Timeline görünümü | ❌ | ✅ |
| Bulut yedekleme (medya) | ❌ | ✅ |
| Sınırsız veri geçmişi | ❌ | ✅ |
| Detaylı grafik & analiz | ❌ | ✅ |
| Topluluk portalı | ❌ | ✅ |
| Aile paylaşımı | ❌ | ✅ |
| Reklamsız | ❌ | ✅ |

Detaylı paket karşılaştırması ve fiyat gerekçesi için: [docs/proje.md §4](docs/proje.md).

## 📜 Proje Dokümanı

Fikir onay dokümanının tamamı [docs/proje.md](docs/proje.md) içindedir. Bu doküman dönem başında onaylanan kapsamı belirler ve dönem sonu teslimle birebir kıyaslanacaktır.

## 👤 İletişim

**Geliştirici:** Deniz İlkay
