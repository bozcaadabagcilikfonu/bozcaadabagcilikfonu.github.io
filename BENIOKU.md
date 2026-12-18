# Bozcaada Bağcılık Fonu — Web Sitesi

Statik bir sitedir: sunucu, veritabanı ya da bakım gerektirmez.

## Güncelleme (site zaten yayında olduğu için)
1. Netlify'a giriş yapın ve mevcut siteyi açın.
2. **Deploys** sekmesine gidin ve yeni zip'i oraya sürükleyin. (İlk kullandığınız "drop" sayfası YENİ site oluşturur — güncellemeler her zaman Deploys sekmesinden yapılır.)
3. Bir şey ters görünürse aynı sekmeden önceki sürüme tek tıkla dönebilirsiniz.

## Alan adı
Netlify panelinden "Domain settings" ile bozcaadabagcilikfonu.com (ve .org) bağlanır. Raporun doğrudan bağlantısı: siteadresi/bbf-rapor.pdf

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
