import Image from "next/image";

const repositories = [
  {
    eyebrow: "WEB",
    title: "Next.js platformu",
    description:
      "Dashboard, günlük, topluluk, rehberler, aile paylaşımı ve yönetim yüzeyleri.",
    stack: "Next.js 15 · TypeScript · Tailwind",
    href: "https://github.com/dnzilkay/BebeRehber-web",
    tone: "sage",
  },
  {
    eyebrow: "API",
    title: "FastAPI backend",
    description:
      "Kimlik doğrulama, bakım kayıtları, medya, premium kuralları ve yönetim API’leri.",
    stack: "FastAPI · PostgreSQL · MinIO",
    href: "https://github.com/dnzilkay/BebeRehber-api",
    tone: "peach",
  },
  {
    eyebrow: "ANDROID",
    title: "Flutter uygulaması",
    description:
      "Ortak API sözleşmesini kullanan, Material 3 tabanlı Android istemcisi.",
    stack: "Flutter · Dart · Provider",
    href: "https://github.com/dnzilkay/BebeRehber-android",
    tone: "blue",
  },
  {
    eyebrow: "iOS",
    title: "Native SwiftUI",
    description:
      "iOS 16+ için SwiftUI ile geliştirilmiş yerel mobil deneyim.",
    stack: "Swift 5.9 · SwiftUI",
    href: "https://github.com/dnzilkay/BebeRehber-ios",
    tone: "sun",
  },
];

const features = [
  ["01", "Günlük bakım", "Uyku, beslenme ve bez kayıtlarını tek akışta tutar."],
  ["02", "Gelişim", "Kilometre taşları ve gelişim notlarını zaman çizelgesinde birleştirir."],
  ["03", "Dijital günlük", "Fotoğraf ve kısa videolarla hatıraları albümlerde düzenler."],
  ["04", "Aile paylaşımı", "Bakım sürecini davet edilen aile üyeleriyle paylaşır."],
  ["05", "Topluluk", "Ebeveynlerin deneyimlerini güvenli bir yapıda buluşturur."],
  ["06", "Yönetim", "Kullanıcı, içerik ve abonelik operasyonlarını tek panelden yönetir."],
];

const productScreens = [
  {
    title: "Bakım dashboard’u",
    description:
      "Bebek profili, hızlı bakım kaydı, günlük özetler ve yaklaşan hatırlatıcılar.",
    image: "/screens/web-dashboard.jpg",
  },
  {
    title: "Dijital günlük",
    description:
      "Albümler, aile erişimi ve kronolojik anı kayıtlarını bir araya getiren çalışma alanı.",
    image: "/screens/web-journal.jpg",
  },
  {
    title: "Topluluk portalı",
    description:
      "Kategori filtreleri, uzman içerikleri ve ebeveyn deneyimlerinin paylaşıldığı akış.",
    image: "/screens/web-community.jpg",
  },
];

const mobileScreens = [
  {
    platform: "ANDROID",
    title: "Flutter dashboard",
    description:
      "Material 3 ile geliştirilen istemcide bebek seçimi, hızlı bakım kaydı ve günlük özet.",
    image: "/screens/android-dashboard.png",
    width: 1080,
    height: 2400,
  },
  {
    platform: "iOS",
    title: "Native SwiftUI dashboard",
    description:
      "iOS 16+ için native SwiftUI istemcisinde aynı API sözleşmesine bağlı bakım akışı.",
    image: "/screens/ios-dashboard.png",
    width: 1179,
    height: 2556,
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="BebeRehber ana sayfa">
          <Image src="/logo.png" alt="" width={44} height={44} priority />
          <span>BebeRehber</span>
        </a>
        <nav aria-label="Ana navigasyon">
          <a href="#urun">Ürün</a>
          <a href="#ekranlar">Ekranlar</a>
          <a href="#mimari">Mimari</a>
          <a href="#kaynak">Kaynak kod</a>
        </nav>
        <a
          className="header-cta"
          href="https://github.com/dnzilkay/BebeRehber"
          target="_blank"
          rel="noreferrer"
        >
          GitHub’da incele <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="status-pill">
            <span aria-hidden="true" />
            Çok platformlu ürün çalışması
          </div>
          <h1>
            Ebeveynliğin dijital rehberi,
            <em> her an yanınızda.</em>
          </h1>
          <p className="hero-lead">
            BebeRehber; günlük bakım verilerini, gelişim anlarını ve aile
            işbirliğini web, Android ve iOS deneyimlerinde ortak bir backend
            üzerinde buluşturur.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#urun">
              Ürünü keşfet <span aria-hidden="true">↓</span>
            </a>
            <a
              className="secondary-button"
              href="https://github.com/dnzilkay/BebeRehber-monorepo"
              target="_blank"
              rel="noreferrer"
            >
              Birleşik repoya git <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="availability-note">
            Canlıdaki yüzey ürün vitrini olarak yayınlanmıştır. Uygulama
            istemcileri kaynak kod ve yerel kurulum üzerinden incelenebilir.
          </p>
        </div>

        <div className="product-visual" aria-label="BebeRehber ürün özeti">
          <div className="visual-glow visual-glow-one" />
          <div className="visual-glow visual-glow-two" />
          <div className="app-window">
            <div className="window-bar">
              <div className="mini-brand">
                <Image src="/logo.png" alt="" width={34} height={34} />
                <strong>BebeRehber</strong>
              </div>
              <div className="avatar">D</div>
            </div>
            <div className="baby-card">
              <div>
                <span>Bugünün özeti</span>
                <h2>Merhaba, Deniz</h2>
                <p>Elif’in bakım ritmi dengeli görünüyor.</p>
              </div>
              <div className="age-chip">8 ay</div>
            </div>
            <div className="metric-grid">
              <div className="metric">
                <span className="metric-icon sage-dot">☾</span>
                <p>Uyku</p>
                <strong>12s 40dk</strong>
                <small>+8% bu hafta</small>
              </div>
              <div className="metric">
                <span className="metric-icon peach-dot">⌁</span>
                <p>Beslenme</p>
                <strong>6 kayıt</strong>
                <small>Son: 40 dk önce</small>
              </div>
              <div className="metric">
                <span className="metric-icon blue-dot">✓</span>
                <p>Bakım</p>
                <strong>5 kayıt</strong>
                <small>Güncel</small>
              </div>
            </div>
            <div className="rhythm-card">
              <div className="rhythm-heading">
                <div>
                  <span>7 günlük ritim</span>
                  <strong>Bakım düzeni</strong>
                </div>
                <span className="trend">Dengeli</span>
              </div>
              <div className="bars" aria-hidden="true">
                {[42, 58, 47, 72, 62, 78, 68].map((height, index) => (
                  <span key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>
          <div className="floating-card floating-journal">
            <span>Yeni anı</span>
            <strong>İlk kez el salladı</strong>
            <small>Bugün · Günlük</small>
          </div>
          <div className="floating-card floating-reminder">
            <span className="reminder-mark">✓</span>
            <div>
              <strong>Hatırlatıcı</strong>
              <small>Kontrol · 14:30</small>
            </div>
          </div>
        </div>
      </section>

      <section className="proof-strip" aria-label="Proje metrikleri">
        <div><strong>4</strong><span>ürün yüzeyi</span></div>
        <div><strong>147</strong><span>API testi</span></div>
        <div><strong>18</strong><span>web rotası</span></div>
        <div><strong>1</strong><span>ortak API</span></div>
      </section>

      <section className="section" id="urun">
        <div className="section-heading">
          <div>
            <span className="kicker">ÜRÜN EKOSİSTEMİ</span>
            <h2>Tek fikir, dört güçlü yüzey.</h2>
          </div>
          <p>
            Her istemci kendi platformunun beklentilerine göre geliştirildi;
            veri ve iş kuralları aynı API sözleşmesinde toplandı.
          </p>
        </div>
        <div className="repo-grid">
          {repositories.map((repo) => (
            <article className={`repo-card ${repo.tone}`} key={repo.eyebrow}>
              <div className="repo-topline">
                <span>{repo.eyebrow}</span>
                <a href={repo.href} target="_blank" rel="noreferrer" aria-label={`${repo.title} reposunu aç`}>
                  ↗
                </a>
              </div>
              <h3>{repo.title}</h3>
              <p>{repo.description}</p>
              <small>{repo.stack}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="section features-section">
        <div className="section-heading compact">
          <div>
            <span className="kicker">KAPSAM</span>
            <h2>Bakımın gündeliğinden değerli anılara.</h2>
          </div>
        </div>
        <div className="feature-list">
          {features.map(([number, title, description]) => (
            <article key={number}>
              <span>{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="screens-section" id="ekranlar">
        <div className="screens-heading">
          <div>
            <span className="kicker">GERÇEK ÜRÜN EKRANLARI</span>
            <h2>Prototip değil, çalışan istemciden görüntüler.</h2>
          </div>
          <p>
            Ekranlar yerel demo verisiyle çalışan web, Android ve iOS
            istemcilerinden alınmıştır. Mobil uygulamalar mağazada yayınlanmış
            gibi gösterilmeden, doğrulanmış derlemeleriyle sunulur.
          </p>
        </div>
        <div className="screens-grid">
          {productScreens.map((screen, index) => (
            <figure className={`screen-card screen-${index + 1}`} key={screen.title}>
              <div className="screen-browser-bar" aria-hidden="true">
                <span />
                <span />
                <span />
                <small>localhost · demo ortamı</small>
              </div>
              <Image
                src={screen.image}
                alt={`BebeRehber web — ${screen.title}`}
                width={1280}
                height={720}
                sizes="(max-width: 760px) 100vw, (max-width: 1100px) 92vw, 760px"
              />
              <figcaption>
                <span>WEB UYGULAMASI</span>
                <h3>{screen.title}</h3>
                <p>{screen.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mobile-showcase">
          <div className="mobile-copy">
            <span className="kicker">PLATFORMA ÖZGÜ DENEYİM</span>
            <h3>Aynı ürün dili, iki gerçek mobil istemci.</h3>
            <p>
              Android uygulaması Flutter ve Material 3 ile; iOS uygulaması ise
              SwiftUI ile native olarak geliştirildi. Her iki ekran da çalışan
              simülatör derlemesinden alınmıştır.
            </p>
          </div>
          {mobileScreens.map((screen) => (
            <figure className="mobile-card" key={screen.platform}>
              <div className="mobile-device">
                <Image
                  src={screen.image}
                  alt={`BebeRehber ${screen.platform} — ${screen.title}`}
                  width={screen.width}
                  height={screen.height}
                  sizes="(max-width: 760px) 78vw, 320px"
                />
              </div>
              <figcaption>
                <span>{screen.platform}</span>
                <h4>{screen.title}</h4>
                <p>{screen.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="architecture-section" id="mimari">
        <div className="architecture-copy">
          <span className="kicker">MİMARİ</span>
          <h2>Ortak bir omurga, platforma özgü deneyimler.</h2>
          <p>
            İstemciler REST API üzerinden aynı veri modelini kullanır. Backend;
            kimlik doğrulama, iş kuralları, kalıcı veri ve medya akışlarını tek
            merkezde yönetir.
          </p>
          <ul>
            <li><span>01</span> JWT tabanlı kimlik ve rol yönetimi</li>
            <li><span>02</span> PostgreSQL ile ilişkisel veri modeli</li>
            <li><span>03</span> MinIO uyumlu nesne depolama</li>
            <li><span>04</span> Docker Compose ile yerel çalışma ortamı</li>
          </ul>
        </div>
        <div className="architecture-map" aria-label="Sistem mimarisi">
          <div className="client-row">
            <div><span>WEB</span><strong>Next.js</strong></div>
            <div><span>ANDROID</span><strong>Flutter</strong></div>
            <div><span>iOS</span><strong>SwiftUI</strong></div>
          </div>
          <div className="connector"><span>REST / JSON</span></div>
          <div className="api-node">
            <span>UYGULAMA KATMANI</span>
            <strong>FastAPI</strong>
            <small>Auth · İş kuralları · Medya akışı</small>
          </div>
          <div className="connector lower" />
          <div className="data-row">
            <div><span>VERİ</span><strong>PostgreSQL</strong></div>
            <div><span>MEDYA</span><strong>MinIO</strong></div>
          </div>
        </div>
      </section>

      <section className="source-section" id="kaynak">
        <div>
          <span className="kicker">AÇIK KAYNAK PORTFÖYÜ</span>
          <h2>Ürünün tamamını kod seviyesinde inceleyin.</h2>
          <p>
            Birleşik monorepo genel resmi; platform repoları ise her uygulamanın
            bağımsız geçmişini ve kurulumunu sunar.
          </p>
        </div>
        <div className="source-actions">
          <a
            className="primary-button light"
            href="https://github.com/dnzilkay/BebeRehber-monorepo"
            target="_blank"
            rel="noreferrer"
          >
            Monorepoyu aç <span aria-hidden="true">↗</span>
          </a>
          <a
            className="text-link"
            href="https://github.com/dnzilkay"
            target="_blank"
            rel="noreferrer"
          >
            Tüm GitHub profilini görüntüle
          </a>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <Image src="/logo.png" alt="" width={38} height={38} />
          <span>BebeRehber</span>
        </a>
        <p>Deniz İlkay tarafından tasarlandı ve geliştirildi.</p>
        <a href="#top">Başa dön ↑</a>
      </footer>
    </main>
  );
}
