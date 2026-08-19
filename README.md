# Çalışma Modu - v2 (Bağımsız Tam Ekran Sekmesi)

## Neden değişti?
İlk sürüm her ziyaret ettiğiniz siteye kod enjekte ediyordu. Bu yüzden:
- Bazı sitelerin güvenlik ayarları (Permissions-Policy) tam ekranı (Fullscreen API) engelliyordu.
- Mikrofon izni site site değiştiği için sesli komut kararsız çalışıyordu.

**v2'de** uzantı artık hiçbir siteye karışmıyor. İkonuna tıkladığınızda kendine ait,
tamamen bağımsız bir sekme (`app.html`) açılıyor. Tam ekran ve mikrofon bu sekmede
%100 güvenilir çalışır çünkü hiçbir dış sitenin kısıtlamasına bağlı değil.

## Kurulum
1. Eğer eski sürümü yüklediyseniz: `chrome://extensions` sayfasında eski uzantıyı **"Kaldır"** yapın
   (aksi halde iki uzantı karışabilir).
2. `chrome://extensions` → sağ üstten **Geliştirici modu**'nu açın.
3. **"Paketlenmemiş öğe yükle"** → bu klasörü (içinde manifest.json olan `ext2` klasörünü) seçin.
4. Tarayıcı araç çubuğunda uzantının simgesi görünecek. Simgeye **tıklayın** — yeni bir sekmede
   çalışma modu sayfası açılır. (Simgeye tekrar tıklarsanız, açık olan sekmeye geri döner.)

## Kullanım (önerilen sıra)
1. Açılan sekmede önce sağ üstteki **⛶** ikonuna basın → sayfa gerçek tam ekran olur
   (adres çubuğu, sekmeler tamamen kaybolur). İkon mavi görünür.
2. Sonra **🎤** ikonuna basın → Chrome mikrofon izni isteyecek, **"İzin ver"**e basın.
   İkon kırmızı olur ve alt kısımda "Dinleniyor…" yazar.
3. Söyleyin:
   - **"çalışma modunu başlat"** → fotoğraf gösterilir
   - **"çalışma modunu kapat"** → ekran kararır
4. Ne söylediğinizi ekranın altında ("Duyulan: ...") görebilirsiniz — bu, komutun neden
   tetiklenmediğini anlamanıza yardımcı olur.

## Sesli komut çalışmazsa
Sayfanın ortasındaki **"Fotoğrafı Göster" / "Ekranı Karart"** butonlarını kullanın —
bunlar sesten bağımsız çalışır. Eğer bu butonlar da tepki vermiyorsa, o zaman sorun
sayfa/uzantı yükleme ile ilgilidir; `chrome://extensions` sayfasında uzantının kartındaki
**"Hatalar"** (Errors) butonuna bakıp bana ekran görüntüsünü gönderin.

## Fotoğraf değiştirme
Sol üstteki küçük **⚙** ikonuna basıp galeriden/bilgisayardan yeni bir fotoğraf seçin.
Kaydedilen fotoğraf bundan sonra hem "Fotoğrafı Göster" butonunda hem sesli komutta kullanılır.

## Bilinen sınırlamalar
- Tam ekrandan çıkmak isterseniz `Esc` tuşuna basabilirsiniz (Chrome'un standart davranışı).
- Sekmeyi kapatıp yeniden açtığınızda mikrofon durumu sıfırlanır, 🎤'ya tekrar basmanız gerekir.
- Ses tanıma internet bağlantısı gerektirir (Google sunucuları üzerinden çalışır).
