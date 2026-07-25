# BebeRehber Ürün Vitrini

BebeRehber’in web, API, Android ve iOS uygulamalarını tek sayfada tanıtan
portföy sitesi.

## Teknolojiler

- Next.js 16
- React 19
- TypeScript
- Vercel

## Lokal geliştirme

```bash
pnpm install
pnpm dev
```

Üretim derlemesi:

```bash
pnpm build
```

## Yayın

Kaynak kod `BebeRehber` GitHub reposunun `site/` klasöründe tutulur. Vercel
projesinin kök dizini `site` olarak ayarlanır ve `main` branch güncellemeleri
üretim dağıtımını tetikler.

Bu sayfa ürün vitrinidir. BebeRehber’in kullanıcı girişi gerektiren web
istemcisi ve FastAPI backend’i ayrı repolarda geliştirilir.
