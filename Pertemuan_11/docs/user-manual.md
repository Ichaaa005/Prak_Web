# Manual Pengguna — Portofolio Melisha Ayu

**Versi:** untuk deployment production `https://portofolio-melisha.vercel.app`  
**Tanggal:** 27 Desember 2026  
**Audiens:** pengunjung publik dan pengelola portofolio

> **Penting — keamanan admin:** pada versi ini, halaman admin **tidak memakai login/autentikasi**. Siapa pun yang membuka URL admin dapat melihat, menambah, mengubah, dan menghapus data, serta membaca pesan kontak. Jangan bagikan URL admin publik. Sebelum portofolio dipublikasikan atau digunakan secara lebih luas, tambahkan autentikasi/proteksi rute (lihat bagian "Sebelum publikasi"). Laporan pengujian mencatat ini sebagai TC-06 FAIL kritis.

## Daftar Isi

1. Panduan pengunjung publik
2. Panduan pengelola/admin
3. Gambaran umum data dan file
4. Sebelum publikasi
5. Troubleshooting

---

## 1. Panduan Pengunjung Publik

### 1.1 Membuka situs

1. Buka https://portofolio-melisha.vercel.app.
2. Gunakan navigasi atas untuk pindah bagian: **Tentang**, **Skill**, **Proyek**, **Pengalaman**, **Sertifikat**, dan **Kontak**.
3. Pada layar mobile, gunakan menu/ikon navigasi yang tersedia; situs dirancang responsif.

Pada beranda, Anda akan melihat profil pemilik, perkenalan, about, skill, proyek terpilih, pendidikan/pengalaman, sertifikat, dan bagian kontak. Jika data proyek/skill belum diisi, situs menampilkan state kosong yang jelas seperti "Belum ada proyek" atau "Belum ada skill" — ini normal sebelum data ditambahkan.

### 1.2 Melihat proyek dan skill

- **Proyek:** buka menu **Proyek** untuk daftar lengkap. Klik kartu proyek untuk melihat detail, termasuk deskripsi dan tautan yang tersedia.
- **Skill:** buka menu **Skill** untuk melihat daftar skill dan level. Kategori membantu mengelompokkan skill.

### 1.3 Mengirim pesan kontak

1. Buka halaman **Kontak** (atau tombol "Kirim pesan" di beranda).
2. Isi **Nama**, **Email**, dan **Pesan**.
3. Klik **Kirim pesan**.
4. Jika data valid, muncul pesan "Pesan terkirim. Terima kasih!" dan form ter-reset.
5. Jika ada data belum diisi atau email tidak valid, sistem menampilkan pesan peringatan dan pengiriman ditolak.

Catatan:

- Pesan disimpan di database aplikasi dan dapat dibaca oleh pengelola pada halaman admin **Pesan Kontak**.
- Aplikasi saat ini tidak mengirim email otomatis; pengelola perlu membuka inbox untuk membalas.
- Pada deployment Vercel, penyimpanan database bersifat sementara per instance (SQLite di `/tmp`). Pesan bisa hilang saat cold start/instance baru. Untuk kepentingan penting, kirim juga lewat email/kontak langsung.
- Form tidak punya captcha/rate limit; hindari kirim berulang yang berlebihan.

### 1.4 Masalah umum pengunjung

- **Halaman terasa lama / menampilkan "Memuat...":** halaman dinamis dapat mengalami latensi cold start, terutama beranda dan admin. Tunggu beberapa menit, lalu muat ulang.
- **Konten kosong:** sebagian data (proyek/skill) mungkin belum diisi oleh pengelola. Ini bukan kesalahan browser.
- **Form tidak kirim:** pastikan nama, email, dan pesan sudah diisi, serta email memakai format yang valid. Coba jaringan lain atau muat ulang halaman.

---

## 2. Panduan Pengelola/Admin

> Semua halaman di bawah ini memeriksa URL, bukan login. Jika Anda mengusahakan publikasi, lindungi area ini terlebih dahulu.

Akses admin:

- Dashboard: `/admin`
- Editor konten dan manajemen proyek: `/admin/content`
- Kelola skill: `/admin/skills`
- Inbox pesan: `/admin/contacts`
- `/admin/projects` Redirect ke `/admin/content#projects`

Tampilan admin dapat memuat lambat (sekitar 25–40 detik pada cold start). Tunggu hingga "Memuat..." berubah menjadi konten.

### 2.1 Dashboard admin

1. Buka `/admin`.
2. Dashboard menampilkan jumlah proyek, skill, dan pesan kontak, serta tautan ke **Konten Portfolio**, **Skill**, dan **Pesan Kontak**.
3. Gunakan tautan tersebut untuk mengelola masing-masing bagian.

### 2.2 Mengedit konten portfolio

1. Buka `/admin/content`.
2. Gunakan bagian formulir:
   - **Profil:** nama lengkap, nama panggilan, profesi, status ketersediaan, path foto, email, lokasi.
   - **Tentang saya:** kalimat pengantar, biografi, minat (satu per baris), tujuan (satu per baris), dan nilai (nilai dapat ditambah/dihapus).
   - **Pendidikan:** tambah/ubah riwayat institusi, gelar, program studi, tahun mulai/selesai, dan deskripsi.
   - **Pengalaman:** organisasi, posisi, periode, dan tanggung jawab/pencapaian (satu per baris).
   - **Sertifikat:** nama, penerbit, tanggal terbit, path gambar opsional, dan link credential opsional.
   - **Link sosial media:** platform, label, dan URL; URL dapat ditulis tanpa `https://` dan akan dinormalkan.
3. Perbarui field yang diubah. Baris yang belum diisi sebaiknya dihapus agar tidak disimpan sebagai data kosong (aplikasi akan menolak data wajib yang kosong).
4. Klik **Simpan** pada bagian yang bersangkutan.
5. Tunggu pesan sukses, misalnya "Bagian Profil berhasil disimpan." Perubahan seharusnya tampil di situs publik; muat ulang halaman publik bila tidak langsung terlihat.

**Gambar:** simpan file di folder `public/images/...` (mis. `public/images/profile/me.jpg`) lalu isi path-nya, mis. `/images/profile/me.jpg`. Tidak ada fitur unggah gambar; path harus benar, jika tidak muncul placeholder/gambar hilang.

### 2.3 Mengelola proyek

1. Buka `/admin/content`, gulir ke bagian **Proyek**.
2. **Tambah proyek:** buka "Tambah proyek", lalu isi:
   - Judul proyek (wajib).
   - Slug opsional; jika kosong, dibuat otomatis dari judul. Gunakan huruf kecil, angka, dan tanda hubung.
   - Ringkasan (wajib) dan deskripsi lengkap (wajib).
   - URL gambar opsional.
   - Centang "Tampilkan di portfolio publik" agar terbit.
   - Pilih skill terkait (jika ada).
3. Klik **Tambah proyek**. Saat berhasil, muncul pesan "Proyek berhasil ditambahkan." dan daftar bertambah. Proyek tampil di `/projects`.
4. **Perbarui:** buka proyek dalam daftar, ubah field yang perlu, lalu klik **Simpan proyek**. Pesan "Perubahan proyek berhasil disimpan." muncul.
5. **Hapus:** buka proyek, klik **Hapus proyek**, lalu konfirmasi. Proyek segera hilang dari admin dan halaman publik. Hapus bersifat permanen.
6. Proyek berstatus draft tidak ditampilkan di publik, tetapi tetap ada di admin.

Contoh data uji berawalan "TEST TC-06" dipakai pada laporan pengujian dan telah dihapus; jangan gunakan awalan itu untuk data nyata.

### 2.4 Mengelola skill

1. Buka `/admin/skills`.
2. **Tambah:** isi Nama skill (wajib), Level 1–5, dan Kategori opsional, lalu klik **Tambah skill**. Pesan sukses muncul.
3. **Perbarui:** klik **Edit** pada skill yang diuji, ubah data, dan simpan (halaman edit).
4. **Hapus:** klik **Hapus** pada skill yang tidak lagi dipakai. Hapus bersifat permanen.
5. Jika skill masih dipakai proyek, hapus dapat ditolak atau perlu lepas hubungannya dulu dari proyek. Lepas skill dari proyek terlebih dahulu bila aplikasi meminta data skill masih ada.

Skill yang ditambahkan muncul di `/skills` dan dapat dipilih pada formulir proyek.

### 2.5 Membaca dan mengelola pesan kontak

1. Buka `/admin/contacts`.
2. Daftar pesan menampilkan nama, email, tanggal, status "Baru"/"Sudah dibaca", dan cuplikan pesan.
3. Klik item untuk membuka pesan lengkap.
4. Gunakan **Tandai sudah dibaca** bila sudah meninjaunya.
5. Gunakan **Hapus** untuk menghapus pesan permanen. Hapus tidak dapat dikembalikan.
6. Pesan baru dari form publik akan muncul di sini (tergantung ketersediaan database/instance).

### 2.6 Ingatan tentang penyimpanan

- Lokal: data disimpan di `dev.db` (SQLite). File ini tidak di-commit; `prisma/seed.db` adalah template.
- Vercel: aplikasi menulis salinan ke `/tmp/portfolio.db` per instance. Data bisa hilang saat cold start/instance baru.
- Untuk backup/portabilitas, ekspor database atau pindah ke database manajemen. Jangan mengandalkan `/tmp` untuk data permanen.

---

## 3. Gambaran Umum Data dan File

- `data/personal.ts`, `data/about.ts`, `data/education.ts`, `data/experience.ts`, `data/certificates.ts`, `data/social-links.ts`: data statis untuk profil/tentang/riwayat/sertifikat/sosial.
- `prisma/seed.db`: template database (schema + data awal kontak; proyek/skill belum ada).
- `prisma/schema.prisma`: model Project, Skill, Contact, PortfolioContent.
- `prisma/migrations/`: riwayat schema.
- `public/images/`: tempat file gambar (profile, proyek, sertifikat).
- `lib/prisma.ts`: logika pemilihan file SQLite dan penyalinan seed.

Jika menambahkan data langsung di file statis, perhatikan logika fallback: saat database punya proyek/skill terbit, entri placeholder biasanya disembunyikan; saat database kosong, data statis dapat ditampilkan. Untuk kepastian, kelola melalui admin.

---

## 4. Sebelum Publikasi

Checklist singkat:

1. **Lindungi admin:** tambahkan login/sesi atau proteksi rute; pastikan server action juga memeriksa otoritas, bukan hanya halaman. Uji tanpa sesi harus redirect/403.
2. **Isi konten:** tambahkan profil, tentang, pendidikan, pengalaman, sertifikat, skill, dan proyek nyata. Hapus/lewati placeholder yang tidak dipakai.
3. **Periksa gambar:** pastikan path gambar valid dan file ada di `public/images/...`.
4. **Uji form kontak:** kirim pesan uji, buka inbox, pastikan muncul, lalu hapus/arsip sesuai kebutuhan.
5. **Backup/ekspor:** amankan database atau siapkan database permanen; Vercel SQLite bersifat sementara.
6. **Periksa mobile:** buka di perangkat/devtools 390×844 dan ukuran lain; pastikan tidak ada horizontal scroll.
7. **Perbarui seed:** jika schema/seed berubah, bersihkan data uji dan perbarui `prisma/seed.db` agar deployment baru mendapat data awal yang benar.

Jika autentikasi ditambahkan, sesuaikan langkah admin: akses akan meminta login, dan hanya pengguna yang berizin dapat mengelola data.

---

## 5. Troubleshooting

| Gejala | Kemungkinan penyebab | Langkah |
| --- | --- | --- |
| Halaman lama "Memuat..." | Cold start/serverless atau query lambat | Tunggu, muat ulang; untuk produksi, optimalkan/perlakukan sebagai catatan performa |
| "Belum ada proyek/skill" | Data belum ditambahkan atau database kosong | Tambahkan lewat admin atau isi data/statis; periksa koneksi database |
| Form kontak menolak | Field wajib kosong atau email tidak valid | Isi semua field, gunakan email valid, kirim ulang |
| Pesan tidak muncul di inbox | Database instance berbeda/data hilang (Vercel `/tmp`) | Kirim ulang; periksa instance/database; siapkan database permanen |
| Simpan admin gagal / error | Validasi data, DB tidak tersedia, atau sesi/otoritas | Periksa pesan error, isi data wajib, pastikan database aktif; untuk auth, pastikan login/sesi valid |
| Gambar tidak tampil | Path salah/file tidak ada | Periksa path dan letak file di `public/images/...`; gunakan path tanpa `public/` |
| Admin terlalu cepat/terbuka tanpa login | Kondisi versi saat ini tanpa autentikasi | Jangan bagikan URL; pasang proteksi sebelum publikasi (TC-06) |

Untuk pertanyaan atau pelaporan bug, sertakan URL halaman, waktu, langkah yang dilakukan, dan tangkapan layar.