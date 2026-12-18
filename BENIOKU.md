# Bozcaada Bağcılık Fonu — Web Sitesi

Statik bir sitedir: sunucu, veritabanı ya da bakım gerektirmez. GitHub Pages üzerinde yayında: https://bozcaadabagcilikfonu.github.io

## Güncelleme
Değişikliği Claude'a söylemeniz yeterli: Claude dosyaları doğrudan bu depoda günceller, site bir-iki dakika içinde yenilenir. Her değişiklik GitHub'da kayıtlıdır; bir şey ters giderse önceki sürüme dönülebilir.

## Alan adı
Alan adı alındığında depoya bir CNAME dosyası eklenir ve alan adının DNS kayıtları GitHub Pages'e yönlendirilir. Raporun doğrudan bağlantısı: siteadresi/bbf-rapor.pdf

## Bekleyenler
- **Ana sayfa fotoğrafı:** "Bozcaada bağları" yer tutucusu gerçek bir bağ manzarası bekliyor. Fotoğrafı Claude'a gönderin, yerleştirilmiş sürüm dakikalar içinde hazır.
- **Kurum logoları:** Belediye ve Kooperatif logoları için onay alındığında surec.html'e eklenecek (yeri hazır, yorum satırında).
- **Künye:** rapor.html'deki alıntı önerisini teyit edin.

## İletişim adresi
Şimdilik tüm sayfalarda: cagil@3dots.ooo (alt bilgi, Rapor sayfası, EN sayfası). Kalıcı adres hazır olduğunda Claude'a söyleyin, tek seferde değişir.

## Tasarım değişiklikleri (Ülker için)
Tüm renkler ve yazı tipleri her sayfanın başındaki `<style>` bloğunun en üstünde, `:root` altında toplanmıştır:
`--paper` zemin · `--ink` metin · `--bordo` vurgu · `--leaf` yeşil · yazı tipleri `--display` ve `--serif`.
İstenen değişikliği Claude'a söylemeniz yeterli; tüm sayfalara tutarlı biçimde uygulanır.

## Dosyalar
- index.html — Ana Sayfa
- surec.html — Süreç, zaman çizelgesi, ekip
- rapor.html — Rapor sayfası
- guncel.html — Kilometre taşı kayıtları (yeni yazı = Claude ile 10 dakikalık oturum)
- en.html — Fon verenler için İngilizce özet sayfa
- bbf-rapor.pdf — Raporun kendisi
- img/ — Fotoğraflar (sıkıştırılmış, konum verileri temizlenmiş)
- CLAUDE.md — Claude için düzenleme kuralları
