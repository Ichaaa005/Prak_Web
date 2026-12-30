# Portofolio Melisha Ayu

Situs portofolio pribadi yang menampilkan profil, tentang, pendidikan, pengalaman, sertifikat, skill, proyek, dan form kontak. Aplikasi dibangun dengan Next.js App Router, Prisma, dan SQLite, serta memiliki area admin untuk mengelola konten dan proyek.

- **Live demo:** https://portofolio-melisha.vercel.app
- **Repository:** https://github.com/Ichaaa005/portofolio_melisha
- **Laporan pengujian:** [TESTING.md](./TESTING.md)
- **Manual pengguna:** [docs/user-manual.md](./docs/user-manual.md)

## Screenshots

| Beranda | Daftar proyek |
| --- | --- |
| ![Beranda](docs/screenshots/home-desktop.png) | ![Daftar proyek](docs/screenshots/projects-desktop.png) |

| Form kontak | Dashboard admin |
| --- | --- |
| ![Form kontak](docs/screenshots/contact-desktop.png) | ![Dashboard admin](docs/screenshots/admin-dashboard.png) |

## Fitur Utama

### Situs publik

- Beranda dengan profil, perkenalan, tentang, minat/tujuan, nilai, pendidikan, pengalaman, sertifikat, skill, proyek terpilih, dan ajakan kontak.
- Halaman daftar proyek dan detail proyek (per proyek memiliki slug terpublikasi).
- Halaman skill yang memakai data database dan fallback data statis.
- Halaman kontak dengan form nama, email, dan pesan; pesan tersimpan di database dan dapat dibaca di admin.

### Area admin

- Dashboard dengan jumlah proyek, skill, dan pesan kontak.
- Editor konten: profil, tentang, pendidikan, pengalaman, sertifikat, dan link sosial media.
- Manajemen proyek: tambah, perbarui, hapus, ubah status terbit/draft, dan hubungkan skill.
- Manajemen skill: tambah, perbarui, dan hapus.
- Inbox pesan kontak: lihat, tandai sudah dibaca, dan hapus.

> **Catatan keamanan penting:** pada versi repositori ini, halaman admin **belum memiliki login/autentikasi**. Siapa pun yang mengetahui URL admin dapat mengakses dan mengubah data. Lihat [Batasan Sistem](#batasan-sistem) dan [TESTING.md](./TESTING.md) (TC-06, temuan kritis).

## Teknologi

| Lapisan | Teknologi |
| --- | --- |
| Framework | Next.js 16.5.1 (App Router), React 19.3.1 |
| Bahasa | TypeScript |
| Styling | Tailwind CSS 4.3.3 |
| Database | SQLite |
| ORM | Prisma 7.10.1 + `@prisma/adapter-better-sqlite3` |
| Driver SQLite | better-sqlite3 13.2.0 |
| Lainnya | dotenv, ESLint + `eslint-config-next` |

Proyek ini memakai **SQLite**, bukan MySQL Laragon, dan tidak memakai shadcn/ui maupun Lucide React; komponen UI dibangun sendiri dengan Tailwind. Ini berbeda dari template modul yang secara umum merujuk MySQL/Next ecosystem, tetapi ketergantungan sebenarnya mengikuti `package.json` dan `prisma/schema.prisma`.

## Kebutuhan

- Node.js 20.9 atau lebih baru (disarankan Node 22.x)
- npm 10 atau lebih baru
- Browser modern untuk menjalankan aplikasi

## Instalasi Lokal

```bash
git clone https://github.com/Ichaaa005/portofolio_melisha.git
cd portofolio_melisha
npm install
npm run dev
```

Buka http://localhost:3000. Halaman admin dapat dibuka di http://localhost:3000/admin/content (lihat catatan keamanan di atas).

Saat pertama dijalankan, aplikasi akan membuat `dev.db` dari template `prisma/seed.db` bila file tersebut belum ada. `dev.db` tidak disimpan di git; `prisma/seed.db` adalah template yang ikut di repo.

Perintah lain:

```bash
npm run build      # prisma generate + next build
npm start          # menjalankan build production
npm run lint       # ESLint
npm run db:migrate # prisma migrate dev (development)
npm run db:deploy  # prisma migrate deploy (deployment)
npm run db:studio  # Prisma Studio
```

## Database dan Skema

Database utama adalah SQLite. Model Prisma:

- `Project`: id, slug unik, judul, ringkasan, isi konten, URL gambar opsional, status terbit, tanggal dibuat/diperbarui, relasi skill.
- `Skill`: id, nama unik, level 1–5, kategori opsional, relasi proyek.
- `Contact`: id, nama, email, pesan, tanggal dibuat, status dibaca.
- `PortfolioContent`: id utama (`main`), payload JSON kontak profil/tentang/pendidikan/pengalaman/sertifikat/sosial, tanggal diperbarui.

Migrasi ada di `prisma/migrations/`. Untuk perubahan schema:

```bash
npx prisma migrate dev --name nama_perubahan
# atau, di environment deployment:
npx prisma migrate deploy
```

Template `prisma/seed.db` berisi schema dan data awal kontak portfolio (belum memuat proyek/skill). Jika schema berubah, perbarui migrasi, bersihkan data uji, lalu perbarui template seed (mis. menyalin `dev.db` yang sudah ter-migrate setelah data uji dibersihkan ke `prisma/seed.db`).

### SQLite di Vercel dan deployment serverless

Pada Vercel, filesystem sebagian besar hanya-baca dan `/tmp` bisa hilang antar-instance. Aplikasi menyalin `prisma/seed.db` ke `/tmp/portfolio.db` saat awal dan menulis di sana. Konsekuensinya, data yang ditulis lewat admin/form kontak bersifat sementara per instance dan bisa hilang saat cold start atau instance baru. Untuk data permanen, pindahkan ke database manajemen (Postgres/MySQL yang di-host), sesuaikan Prisma schema provider/adapter, dan set `DATABASE_URL`.

`DATABASE_URL` bersifat opsional untuk alur SQLite lokal. Nilai non-file diteruskan ke adapter, tetapi adapter yang dipakai adalah adapter SQLite; koneksi database eksternal memerlukan adapter/provider yang sesuai.

## Variabel Lingkungan

| Variabel | Wajib | Keterangan |
| --- | --- | --- |
| `DATABASE_URL` | Tidak | Untuk SQLite lokal, biarkan kosong/default (`file:./dev.db` atau `file:./prisma/dev.db`). Sesuaikan bila memakai database lain dengan adapter yang benar. |

Tidak ada variabel lingkungan lain yang wajib untuk demo ini. `ADMIN_TOKEN` disebut di `lib/admin.ts` sebagai guard sederhana, tetapi guard tersebut **belum terhubung** ke halaman/action admin; jangan diandalkan sebagai pengaman.

## Struktur Proyek

```text
app/
  admin/          Halaman admin (dashboard, konten, skill, kontak)
  components/     Komponen UI bersama
  contact/        Halaman/form kontak publik
  projects/       Halaman daftar & detail proyek
  skills/         Halaman skill
  page.tsx        Beranda
actions/          Server Actions (konten, proyek, skill, kontak)
data/             Data statis dan akses data (personal, about, projects, skills, dll.)
lib/              Klien Prisma, auth guard (belum terhubung), validasi/payload konten
prisma/           Schema, migrasi, dan template seed.db
public/           Aset statis (foto, gambar proyek/sertifikat)
TESTING.md        Laporan black-box testing
docs/             Manual pengguna dan screenshot
```

## Deployment di Vercel

1. Import repository https://github.com/Ichaaa005/portofolio_melisha ke Vercel.
2. Framework otomatis terdeteksi sebagai Next.js.
3. Build command: `npm run build` (berisi `prisma generate && next build`).
4. Install command: `npm install` (default).
5. Tidak memerlukan database eksternal untuk demo SQLite; namun ingat batasan data sementara di atas.
6. Deploy dan verifikasi domain live. Untuk production permanen, siapkan database manajemen dan sesuaikan konfigurasi Prisma/adapter.

Build production memakai `prisma generate` sebelum `next build`. Deployment live saat ini memakai konfigurasi ini; pada environment Linux/Vercel, build berhasil. Pengembangan di platform ARM/Android non-Linux bisa memerlukan flag `--webpack` atau pembersihan cache `.next` bila Turbopack/keluarga native binary bermasalah.

## Pengujian

Laporan lengkap ada di [TESTING.md](./TESTING.md). Ringkasannya: 10 test case, 9 PASS, 1 FAIL (90%). Test case mencakup beranda, halaman proyek/skill, form kontak valid/negatif, proteksi admin, CRUD proyek (create/update/delete), dan responsivitas mobile.

Temuan terpenting: area admin tanpa autentikasi (TC-06, kritis). Data uji proyek sengaja dibuat dan dihapus; `/projects` kembali ke state "Belum ada proyek" setelah pengujian.

Untuk mengulang pengujian, buka deployment live dan ikuti langkah pada bagian 6 `TESTING.md`.

## Dokumentasi dan Manual Pengguna

- [Manual pengguna](./docs/user-manual.md): panduan pengunjung dan pengelola admin, termasuk langkah edit konten, manajemen proyek/skill, inbox pesan, dan troubleshooting.
- Screenshot: `docs/screenshots/`.

## Batasan Sistem

- **Admin tanpa autentikasi:** `/admin/*` dapat diakses tanpa login; ini temuan kritis TC-06. Tambahkan login/sesi dan proteksi server-side sebelum publikasi.
- **Tanpa fitur autentikasi pengguna:** tidak ada registrasi, login, logout, atau forgot password untuk pengunjung/admin.
- **SQLite sementara di Vercel:** data admin/pesan bisa hilang saat cold start/instance baru; gunakan database manajemen untuk permanensi.
- **Konten masih kosong:** seed belum memuat proyek/skill; isi dengan data nyata melalui admin atau file data.
- **Tanpa unggah gambar:** gambar direferensikan lewat path (mis. `/images/profile/me.jpg`), tidak ada uploader.
- **Tanpa perlindungan spam/rate limiting:** form kontak tidak punya captcha/rate limit; validasi hanya sederhana.
- **Validasi kontak:** error field pertama yang ditampilkan, belum semua sekaligus.
- **Latensi:** halaman dinamis bisa lambat di cold start, terutama admin dan beranda.
- **Tanpa email otomatis:** pesan tidak dikirim lewat SMTP; admin hanya membaca inbox.

## Lisensi

Proyek ini tidak memiliki file lisensi eksplisit dan dikembangkan untuk keperluan praktikum. Tambahkan lisensi bila ingin dipublikasikan ulang.