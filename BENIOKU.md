# Bozcaada Bağcılık Fonu — Web Sitesi

Statik bir sitedir: sunucu, veritabanı ya da bakım gerektirmez. GitHub Pages üzerinde yayında: https://bozcaadabagcilikfonu.github.io

## Güncelleme
Değişikliği Claude'a söylemeniz yeterli: Claude dosyaları doğrudan bu depoda günceller, site bir-iki dakika içinde yenilenir. Her değişiklik GitHub'da kayıtlıdır; bir şey ters giderse önceki sürüme dönülebilir.

## Rapor formu
Sitede "Raporu okuyun" düğmesine basan ziyaretçiden e-posta adresi (kurum ve haber alma isteği isteğe bağlı) istenir, ardından rapor açılır ya da indirilir. Yanıtlar murat@3dots.ooo Drive'ındaki **BBF rapor formu** üzerinden **BBF rapor formu · yanıtlar** tablosuna düşer. "Kaynak" sütunu, ziyaretçinin hangi düğmeyi kullandığını gösterir. Rapor dosyasının adresi (siteadresi/bbf-rapor.pdf) basılı materyaller için herkese açık kalır.

## Alan adı
Alan adı alındığında depoya bir CNAME dosyası eklenir ve alan adının DNS kayıtları GitHub Pages'e yönlendirilir. Paylaşım görseli (og:image) bağlantısı da yeni adrese göre güncellenir.

## Bekleyenler
- **Kurum logoları:** Belediye ve Kooperatif logoları için onay alındığında surec.html'e eklenecek (yeri hazır, yorum satırında).
- **Künye:** rapor.html'deki alıntı önerisini teyit edin.
- **KVKK metni:** Rapor formundaki kısa bilgilendirme notunu, veri sorumlusunu da belirten bir aydınlatma metniyle teyit edin.

## İletişim adresi
Şimdilik tüm sayfalarda: cagil@3dots.ooo (alt bilgi, form notu, Rapor sayfası, EN sayfası). Kalıcı adres hazır olduğunda Claude'a söyleyin, tek seferde değişir.

## Tasarım (Ülker için)
Görünüm, *Bozcaada Bağcılık Geçiş Stratejisi 2026–2036* raporundan geliyor: başlıklarda Zilla Slab, metinde Archivo, raporun renkleri ve çizimleri. Tüm renkler ve yazı tipleri `assets/site.css` dosyasının başında, `:root` altında toplanmıştır (`--sky`, `--pink`, `--sage`, `--leaf`, `--plum`, `--royal`, `--sand` …). İstenen değişikliği Claude'a söylemeniz yeterli; tüm sayfalara tutarlı biçimde uygulanır.

## Dosyalar
- index.html — Ana Sayfa
- surec.html — Süreç, zaman çizelgesi, ekip
- rapor.html — Rapor sayfası
- guncel.html — Kilometre taşı kayıtları (yeni yazı = Claude ile 10 dakikalık oturum)
- en.html — Fon verenler için İngilizce özet sayfa
- assets/ — Ortak stil dosyası, rapor formu ve yazı tipleri
- bbf-rapor.pdf — Raporun web sürümü (5 MB)
- img/ — Fotoğraflar (sıkıştırılmış, konum verileri temizlenmiş) ve rapordan alınan çizimler (img/cizim)
- CLAUDE.md — Claude için düzenleme kuralları
