# CalorieLab v1.0
Personal Nutrition & Weight Management App — PWA lokal, tanpa akun, server database, API berbayar, atau CDN.

## Upload ke GitHub Pages
1. Ekstrak ZIP. Unggah **isi** folder hasil ekstraksi ke root repository `CalorieLab` (bukan folder pembungkus dan bukan ZIP).
2. Dari tab Code, pilih Add file > Upload files. Pilih `index.html`, `style.css`, `app.js`, `food-database.js`, `manifest.json`, `service-worker.js`, `icon-192.png`, `icon-512.png`, dan `.nojekyll` jika terlihat. README.md boleh ikut diunggah untuk mengganti README sebelumnya. Klik Commit changes.
3. Pastikan Settings > Pages menggunakan main dan /(root). Buka https://jstpadre-bot.github.io/CalorieLab/ setelah deployment sukses di Actions.
4. Pada Android gunakan Chrome > Install app / Add to Home Screen. Pada iPhone/iPad gunakan Safari > Share > Add to Home Screen. Buka online dulu agar service worker menyiapkan cache. Jika opsi install tidak ada, aplikasi tetap bisa dipakai melalui browser.

## Mulai menggunakan aplikasi
- Goals: isi profil, pilih tujuan, simpan. Rumus Mifflin–St Jeor memperkirakan kebutuhan energi dewasa sehat; bukan diagnosis atau resep diet. Pengguna dapat memakai diary tanpa profil.
- Diary: tambah makanan/minuman dari library atau masukkan data label. Takaran konsumsi dan referensi harus kompatibel. Detail nutrisi opsional; kosong berarti tidak diketahui.
- Database: 50 item awal berupa estimasi generik, bukan data resmi tervalidasi. Buat custom food, favorit, atau resep berdasarkan bahan.
- Body: catat berat, lingkar pinggang, body fat, dan aktivitas. TDEE dihitung ulang dari BB terkini bila profil tersedia, aktivitas olahraga tidak otomatis menambah target.
- Analytics: tandai hari lengkap untuk rata-rata energi; hari tanpa log tidak diperlakukan otomatis sebagai nol.
- Settings: backup JSON, restore, CSV, light/dark mode, permintaan penyimpanan persisten, install.

## Privasi dan data
Data disimpan pada IndexedDB (fallback LocalStorage jika diperlukan). Tidak ada sinkronisasi antarperangkat atau login. Data browser dapat terhapus; gunakan backup JSON berkala. Restore mengganti data pada perangkat ini. Jangan mengunggah file backup pribadi ke repository publik. Jangan gunakan aplikasi di mode private/incognito untuk data permanen. Gunakan satu tab aplikasi pada satu waktu untuk menghindari konflik penyimpanan. Tidak ada analitik pelacakan atau koneksi eksternal otomatis.

## Batasan dan pengujian
Node syntax check dan unit test untuk persamaan energi, konversi, agregasi, histori target, validasi backup dan rendering template tujuh menu telah lulus. Pengujian interaksi penuh di browser, service worker, penyimpanan setelah reload, dan instalasi pada perangkat nyata belum dilakukan karena browser pengujian memblokir server lokal. Uji langsung setelah deployment. Tidak ada adaptive TDEE, barcode, pengenalan foto atau cloud sync pada v1.0. Jika memperbarui aset, tingkatkan versi cache pada service-worker.js untuk memicu update cache, tanpa mengubah nama database kecuali ada migrasi data.

Referensi: https://pubmed.ncbi.nlm.nih.gov/2305711/ ; https://www.panganku.org/ ; https://fdc.nal.usda.gov/ ; https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
