# Portofolio Andika Firmansyah · Modern Pixel V3

Situs statis dengan modul JavaScript. Jalankan lewat server HTTP di akar proyek. Contoh perintah lokal di Windows

    python -m http.server 8000 --bind 127.0.0.1

Buka http://127.0.0.1:8000/. Server ini hanya untuk pengembangan. Untuk menampilkan halaman 404 khusus, server perlu menyajikan 404.html dengan status 404.

- index.html memuat metadata, preferensi awal dan tautan tanpa JavaScript.
- style.css memuat warna, navigasi, tata letak dan animasi. navigation.css dari versi lama sudah tidak dimuat.
- script.js mengatur navigasi, riwayat dan preferensi. scripts/views.js berisi tampilan dan konten dua bahasa. scripts/assets.js menyimpan ikon, jalur gambar dan tanggal commit dari riwayat lokal WebPortofolio yang dipakai saat penyusunan V3.
- scripts/world.js memuat ilustrasi aktif dari assets/v3. Klik bulan atau matahari untuk menjeda gerakan. Tiga klik pada menara membuka terminal simulasi.
- scripts/dialogs.js dan scripts/games.js berisi simulasi serta Playground. QR dibuat secara lokal dengan qrcode. Lisensi disertakan di assets/v3.
- scripts/contact.js menggunakan Formspree yang sudah terhubung. Pengiriman dari localhost juga menghubungi layanan asli.
- studora, qraft dan kostflow menyimpan studi kasus lengkap serta gambar untuk beranda. Pertahankan folder kostflow/app untuk tautan lama.
- Buka bagian melalui #portofolio, #about, #process, #experience, #skills, #playground, #activity, #notes atau #contact. Ctrl/Cmd + K membuka pencarian.


## Catatan dan aktivitas

- /catatan/ dan /catatan/{slug}/ memakai halaman HTML statis. Pertahankan permalink saat memperbarui naskah. Selaraskan halaman statis, metadata, sitemap.xml, serta versi Indonesia dan Inggris di scripts/notes.js. Tanggal menunjukkan revisi terakhir. Hanya masukkan naskah siap tayang ke berkas publik.
- scripts/activity.js membaca commit cabang utama WebPortofolio melalui API publik GitHub saat bagian tersebut mendekati layar. Cache enam jam hanya memuat tanggal. Jika permintaan gagal, kartu memakai arsip bertanggal. Angka ini tidak mencakup repositori lain.
- Sampul di assets/v3 memiliki lebar 480, 768 dan 1120 piksel. Berkas 1440 piksel di tiap folder proyek tetap menjadi pilihan untuk layar beresolusi tinggi.
