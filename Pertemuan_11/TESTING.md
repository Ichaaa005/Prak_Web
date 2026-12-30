# Laporan Pengujian Black-Box Testing

**Proyek:** Portofolio Melisha Ayu  
**Repository:** https://github.com/Ichaaa005/portofolio_melisha  
**Deployment production:** https://portofolio-melisha.vercel.app  
**Modul:** Modul 11 — Pengujian Black-Box Testing & Dokumentasi Sistem (IFRWP5151)  
**Tanggal pengujian:** 27 Desember 2026 (WIB)  
**Tester:** Ichaaa005  
**Lingkungan:** Deployment production Vercel, browser berbasis Chromium/Playwright, viewport desktop 1280×900 dan mobile 390×844. Database aplikasi adalah SQLite melalui Prisma (template `prisma/seed.db`; data proyek/skill pada seed masih 0).

## 1. Cakupan Pengujian

Pengujian dilakukan pada fitur yang benar-benar ada di aplikasi:

- Halaman publik: beranda, daftar proyek, detail proyek, skill, dan kontak.
- Form kontak: pengiriman pesan valid dan validasi negatif.
- Admin: dashboard, editor konten, dan manajemen proyek (create/update/delete).
- Responsivitas tampilan mobile.

Yang **tidak** diuji karena tidak diimplementasikan: registrasi, login pengguna, lupa kata sandi, dan pembayaran. Modul menyebut skenario tersebut, tetapi proyek portofolio ini tidak memiliki fitur autentikasi pengguna. Uji koneksi DB gagal juga tidak dijalankan pada deployment production karena basis data digunakan oleh platform/Vercel dan berjalan di `/tmp`; pengujiannya lebih relevan pada environment lokal dengan MySQL/SQLite yang dimatikan.

## 2. Tabel Test Case

| ID | Fitur | Skenario & Data Uji | Hasil Diharapkan | Hasil Aktual | Status | Catatan |
|---|---|---|---|---|---|---|
| TC-01 | Halaman beranda | Membuka `/` dan menunggu konten utama selesai dirender | Header/navigasi, hero dengan nama, bagian About/Skills/Proyek/Journey/Sertifikat/Kontak, serta tanpa layar putih | Setelah sekian waktu (sekitar 15–30 detik pada cold start), halaman terisi: H1 "Halo, saya Melisha Ayu", bagian About dan nilai terlihat. Bagian Skills/Proyek menampilkan state kosong karena seed belum punya data | **PASS** | Ada latensi awal pada Suspense/"Memuat portofolio..."; lihat temuan performa |
| TC-02 | Halaman proyek & skill | Membuka `/projects` dan `/skills` | Halaman HTTP 200 dengan state kosong yang jelas bila belum ada data, tanpa error | `/projects` menampilkan "Belum ada proyek"; `/skills` menampilkan "Belum ada skill"; keduanya HTTP 200 | **PASS** | Bukan bug fungsional, tetapi isi portofolio masih kosong (perlu diisi) |
| TC-03 | Form kontak — positif | Mengisi Nama "Black-Box Test", Email "test@example.com", Pesan "Ini pesan uji black-box testing.", lalu klik Kirim | Pesan sukses "Pesan terkirim. Terima kasih!" dan form ter-reset | Pesan sukses muncul; field form ter-reset | **PASS** | Pesan tersimpan di tabel Contact (SQLite); pada Vercel data berada di `/tmp` dan bisa hilang saat cold start |
| TC-04 | Form kontak — negatif email | Mengisi Nama dan Pesan valid, Email "bukan-email", lalu kirim | Pengiriman ditolak, tidak ada sukses, muncul pesan format email | Muncul "Format email tidak valid"; pesan sukses tidak muncul | **PASS** | Validasi sisi server bekerja |
| TC-05 | Form kontak — input kosong | Mengosongkan semua field lalu kirim | Pengiriman ditolak dan muncul peringatan field wajib | Muncul "Nama wajib diisi"; pengiriman ditolak | **PASS** | Hanya error field pertama yang ditampilkan, bukan semua field sekaligus; perbaikan UX disarankan |
| TC-06 | Proteksi halaman admin | Membuka `/admin`, `/admin/content`, `/admin/skills`, dan `/admin/contacts` tanpa cookie/login | Diarahkan ke halaman login atau ditolak 403; editor/form tidak dapat diakses | Semua halaman HTTP 200; `/admin/projects` redirect 307 ke `/admin/content`; editor konten dan formulir proyek dapat dibuka tanpa `admin_token` atau login | **FAIL** | **Kritis:** admin tidak terautentikasi. `lib/admin.ts` memiliki guard token, tetapi tidak dipakai di halaman/action; tidak ada middleware/login. Pelaku apa pun yang mengetahui URL dapat membaca, menambah, mengubah, dan menghapus data serta membaca inbox |
| TC-07 | CRUD proyek — create | Di `/admin/content`, membuka "Tambah proyek", mengisi judul "TEST TC-06 Project", ringkasan, deskripsi, mengatur publish, lalu submit | Proses redirect dengan status created, pesan sukses, daftar bertambah, dan proyek tampil di `/projects` | URL berubah menjadi `?projectSaved=created#projects`; pesan "Proyek berhasil ditambahkan."; "Daftar proyek (1)"; proyek tampil di `/projects` | **PASS** | Data uji kemudian diubah/dihapus pada TC-08/TC-09 |
| TC-08 | CRUD proyek — update | Membuka proyek uji, mengubah judul menjadi "TEST TC-06 Project Updated", ringkasan, dan deskripsi, lalu submit | Redirect status updated, pesan sukses, daftar menampilkan judul baru, dan halaman publik berubah | URL `?projectSaved=updated#projects`; pesan "Perubahan proyek berhasil disimpan."; daftar menampilkan judul baru; judul lama hilang; `/projects` menampilkan "TEST TC-06 Project Updated" | **PASS** | Perubahan publik terkonfirmasi dengan request langsung ke `/projects` |
| TC-09 | CRUD proyek — delete | Membuka proyek uji, klik "Hapus proyek", lalu konfirmasi | Redirect status deleted, pesan sukses, daftar kosong, dan proyek hilang dari `/projects` | URL `?projectSaved=deleted#projects`; pesan "Proyek berhasil dihapus."; "Daftar proyek (0)"; `/projects` kembali "Belum ada proyek" | **PASS** | Data uji berhasil dibersihkan; tidak ada sisa TEST TC-06 di publik |
| TC-10 | Responsivitas | Membuka `/` pada viewport mobile 390×844 melalui device emulation, lalu memeriksa lebar scroll | Tidak ada horizontal scroll; konten dan navigasi tetap dapat diakses | `innerWidth` 390, `scrollWidth` tidak melebihi lebar viewport, `overflow: false`; H1 terrender | **PASS** | Sebagai langkah tambahan, disarankan menguji pada perangkat sungguhan dan beberapa ukuran tablet |

## 3. Ringkasan Hasil

- Total test case: 10
- PASS: 9
- FAIL: 1 (TC-06)
- Tingkat keberhasilan: **90%** (9/10)
- Temuan kritis: 1 (ketiadaan autentikasi pada area admin)
- Temuan observasi: latensi halaman dinamis, isi portofolio masih kosong, validasi kontak hanya menampilkan error pertama, dan penyimpanan SQLite sementara di Vercel

Secara fungsional, situs publik dan form kontak bekerja. Area admin juga beroperasi, tetapi **tidak aman** karena tanpa autentikasi. Ini harus menjadi prioritas sebelum portofolio dibagikan secara publik atau digunakan untuk keperluan evaluasi yang menuntut keamanan.

## 4. Temuan dan Analisis

### 4.1 TC-06 — Area admin tanpa autentikasi (Kritis)

**Bukti:**  
- `/admin`, `/admin/content`, `/admin/skills`, dan `/admin/contacts` mengembalikan HTTP 200 tanpa cookie/login.  
- `/admin/projects` memberi redirect 307 ke `/admin/content`.  
- Di `/admin/content`, editor konten dan formulir "Tambah proyek" tampil; pengujian create/update/delete proyek berhasil tanpa login.  
- Tidak ada cookie `admin_token`. `lib/admin.ts` memang memiliki fungsi `isAdmin()`/`assertAdmin()` yang membandingkan cookie `admin_token` dengan `ADMIN_TOKEN`, tetapi fungsi tersebut tidak dipanggil oleh halaman atau server action.

**Dampak:** Siapa pun yang mengetahui URL dapat mengubah isi portofolio, menghapus proyek/skill, dan membaca pesan kontak. Ini bukan sekadar kehilangan fitur, tetapi kerentanan pengambilan alih konten.

**Rekomendasi perbaikan:**  
1. Tambahkan halaman login dan sesi yang aman (mis. cookie httpOnly/Secure/SameSite) atau gunakan solusi auth yang mapan.  
2. Proteksi `/admin/*` di middleware/proxy, dan panggil `assertAdmin()` di **setiap** server action yang membaca/menulis data admin (bukan hanya di halaman).  
3. Ganti/makin-kan `ADMIN_TOKEN` dengan secret kuat, set di environment deployment, dan pastikan fail closed bila variabel tidak diset.  
4. Tambahkan rate limiting/lockout pada login, dan jangan simpan secret di repositori.  
5. Uji ulang TC-06 setelah deploy: tanpa sesi harus redirect/403, dengan sesi admin berjalan normal.

### 4.2 Latensi halaman dinamis (Observasi)

Halaman beranda menampilkan "Memuat portofolio..." sebelum konten selesai; pengukuran manual menunjukkan beberapa detik hingga sekitar 30 detik pada cold start. Halaman admin juga lambat memuat (sekitar 25–40 detik) karena proses server/render dan basis data serverless. Ini dapat menurunkan pengalaman pengguna dan memberi kesan aplikasi macet.

**Rekomendasi:** ukur dengan alat performance, optimalkan query, pertimbangkan caching yang sesuai, dan evaluasi penggunaan database yang lebih cocok untuk serverless. Untuk laporan akademik, catat bahwa hasil ini bergantung pada cold start/Vercel.

### 4.3 Isi portofolio masih kosong (Observasi/kelengkapan konten)

Seed `prisma/seed.db` belum memuat data proyek dan skill (0 masing-masing), sehingga halaman publik menampilkan state "Belum ada proyek"/"Belum ada skill". Fungsi empty state berjalan benar, tetapi portofolio belum menampilkan karya. Isi data dapat ditambahkan lewat admin atau file data.

### 4.4 Validasi kontak hanya error pertama (Low)

Saat form dikosongkan, sistem hanya menampilkan "Nama wajib diisi". Ini masih memenuhi kriteria penolakan, tetapi pengguna tidak langsung tahu field lain yang juga wajib. Disarankan menampilkan error untuk semua field wajib atau menegosiasikan di dalam setiap input.

### 4.5 SQLite sementara di Vercel (Batasan)

Aplikasi menulis salinan database ke `/tmp/portfolio.db` di lingkungan serverless. Data yang ditulis bisa hilang saat cold start/instance baru. Untuk portofolio yang isinya harus permanen, gunakan database manajemen (Postgres/MySQL host) dan sesuaikan Prisma/adapter serta `DATABASE_URL`.

## 5. Perbaikan dan Pembersihan Uji

- Pengujian TC-07/TC-08/TC-09 menggunakan data uji "TEST TC-06 Project". Setelah penghapusan, `/projects` kembali menampilkan "Belum ada proyek"; tidak ada sisa data uji di publik.
- Tidak ada perubahan kode aplikasi yang dikommit dalam tahap dokumentasi ini. Temuan TC-06 belum diperbaiki karena memerlukan perubahan fitur autentikasi dan deployment; rencana perbaikannya diuraikan pada 4.1.
- Pesan uji TC-03 tersimpan di database instance saat pengujian. Karena basis data Vercel bersifat sementara, pesan tersebut dapat hilang sendiri pada cold start; jika diperlukan, hapus dari `/admin/contacts` melalui sesi admin.

## 6. Bukti dan Cara Mengulang

Tangkapan layar tersedia di `docs/screenshots/`:

- `home-desktop.png` — beranda desktop.
- `projects-desktop.png` — daftar proyek dan state kosong.
- `contact-desktop.png` — form kontak.
- `admin-dashboard.png` — dashboard admin.

Status HTTP halaman dapat diperiksa dengan:

```bash
curl -o /dev/null -s -w '%{http_code}\n' https://portofolio-melisha.vercel.app/
curl -o /dev/null -s -w '%{http_code}\n' https://portofolio-melisha.vercel.app/admin/content
curl -o /dev/null -s -w '%{http_code}\n' https://portofolio-melisha.vercel.app/admin/skills
```

Hasil saat pengujian: `/` 200, `/admin/content` 200 tanpa autentikasi, `/admin/skills` 200, dan `/admin/projects` 307 (redirect ke `/admin/content`).

Cara mengulang pengujian manual:

1. Buka `https://portofolio-melisha.vercel.app/` dan amati beranda serta state data.
2. Buka `/contact`, isi data valid, kirim, dan catat pesan sukses/reset form.
3. Uji email tidak valid dan form kosong; catat pesan validation.
4. Buka `/admin/content` tanpa login; amati apakah editor/form muncul (bukti TC-06).
5. Untuk CRUD proyek, tambahkan data berawalan "TEST", perbarui, hapus, lalu verifikasi `/projects` kembali kosong.
6. Untuk mobile, gunakan devtools/device emulation 390×844 dan periksa horizontal scroll.

## 7. Kesimpulan

Aplikasi portofolio berjalan pada deployment production: halaman publik dapat diakses, form kontak menerima input valid dan menolak input tidak valid, serta manajemen proyek create/update/delete berfungsi. Namun, area admin **belum terproteksi autentikasi** (TC-06 FAIL, kritis), sehingga laporan ini belum dapat disebut siap publikasi dari sisi keamanan. Perbaikan autentikasi/proteksi rute adalah prioritas berikutnya; setelah itu, lakukan pengujian ulang TC-06 dan uji registrasi/login bila fitur itu ditambahkan.