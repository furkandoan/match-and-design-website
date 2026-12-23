# Genel inceleme ve düzeltmeler

23 Aralık 2026. Önceki rapor `docs/design-history/QA_RAPORU-refinement-v4.md` içinde korunur.

## Yapılan değişiklikler

- Erişilebilirlik: Market Design kapanış bağlantılarında görünür klavye odağı, en küçük yazı 12 piksel, bağlantı ve düğmelerde en az 24 piksel yükseklik, mobilde footer ve Market Design alt menü dokunma hedeflerinin 40 piksele çıkarılması, blocking pair seçiminin ekran okuyucuya bildirilmesi.
- İçerik: Amerikan yazımı, tek terim olarak "Exam scheduling", tekil "A real application.", doğrudan `eduscope.com.tr` bağlantısı.
- Tasarım: içerikle hizalı bölüm çizgileri ve sağ sütunlar, tek başlık kalınlığı, mor palete alınan eski lacivert tonlar, 320 pikselde alt alta düğmeler, `/work/` sayfasında `Q.E.D.` imza tipografisi ve hizalamasının `.work-feature` / `.work-product` paragraf kurallarından ayrıştırılması, `/contact/` sayfasında üst menü Contact düğmesine aktif durum (`aria-current`) stili, 390 piksel mobilde ana sayfa hero yüksekliğinin disiplin şeridini ilk ekrana sığdıracak şekilde dengelenmesi, `AllocationFilm` açılışında kenarların daha erken belirmesi, `.science-hero` ve `.blocking-figure` için düz arka plan rengi yedeği.
- Yapı ve SEO: ana sayfa, Approach, Market Design, 404 ve bileşen arayüz metinleri `src/data/en.ts` ve `src/data/science.ts` içine taşındı; kullanılmayan `AllocationDemo.astro` ve ilgili `.demo-*` stilleri silindi. Statik `sitemap.xml` ve `robots.txt` Sitemap satırı eklendi; `Organization` JSON-LD şemasına mevcut kurumsal açıklama ve iletişim e-postası eklendi. Apple dokunmatik simgesi eklendi.

## Doğrulanan

- `npm run verify` her değişiklik grubundan sonra geçti: 0 hata, 0 uyarı, 7 sayfa, `sitemap.xml` ve `robots.txt` üretildi, 0 sorun.
- 4322 portundaki yerel sürümde altı ana sayfa 320/390/1440 pikselde başsız Chrome ile açıldı: yatay taşma yok, konsol/ağ hatası yok, düşük kontrast uyarısı yok, tüm iç bağlantılar HTTP 200, en küçük yazı 12 piksel, 24 pikselden kısa bağlantı veya düğme yok.
- Mobil menü, blocking pair adımları, organ takası diyagramı geçişi, `/contact/` aktif menü stili, 390 piksel mobil ana sayfa ilk ekranı ve `/work/` üzerindeki `Q.E.D.` imzası tarayıcıda görsel olarak doğrulandı.

## Doğrulanmayan

Gerçek telefon, gerçek ekran okuyucu, Safari/Firefox ve hareket azaltma tercihi denenmedi. Form e-posta uygulamasını tetikleyecek şekilde gönderilmedi.

Commit, yayın, domain ve analitik işlemi yapılmadı.
