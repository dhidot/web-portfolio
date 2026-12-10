# CareerTrack masuk portfolio

**Tanggal:** 10 Desember 2026
**Branch:** `feat/careertrack-project`

## Yang berubah

- **CareerTrack jadi proyek nomor 1** di bagian Selected Projects, di atas FINA dan Recruitment System.
- **Halaman baru `/projects/careertrack`:**
  - Tombol **Visit live site**, ke https://careertrack.dev, terbuka di tab baru.
  - Bagian baru **Tech stack**: 7 kelompok (backend, gateway, auth & security, frontend, data & storage, infrastruktur, CI/CD & testing).
  - Overview, masalah, peran, 3 keputusan teknis, hasil, dan pelajaran.
- **Gambar preview:** screenshot halaman publik careertrack.dev (beranda dan login), di `public/projects/careertrack-*.png`. Tidak ada data user asli di gambar.
- **Skills:** ditambah Next.js, React, AWS, dan GitHub Actions. Semuanya dipakai di CareerTrack.

## Perbaikan

- **Halaman proyek sekarang mencari proyek berdasarkan slug**, lewat `getProject()` dan `getNextProject()`. Sebelumnya halaman memakai `projects[0]` dan `projects[1]`. Kalau urutan berubah, halaman FINA akan menampilkan proyek yang salah.
- **"Next project" berputar:** CareerTrack → FINA → Recruitment → CareerTrack.
- **Preview di HP:** di layar kecil kotak preview sekarang persegi dan hanya menampilkan gambar pertama. Sebelumnya dua gambar ditumpuk di kotak 16:10, jadi terpotong. Ini juga memperbaiki halaman FINA dan Recruitment.

## Teknis

- `Project` punya dua field opsional baru: `liveUrl` dan `stack`. Proyek lain tidak memakainya, jadi tampilannya tidak berubah.
- Isi tech stack diambil dari kode asli (pom.xml, package.json, workflow), bukan dikarang.
- Kartu proyek di halaman utama sudah berupa link, jadi tombol "Visit live site" hanya ada di halaman case study. Link di dalam link tidak sah di HTML.

## Verifikasi

- `tsc --noEmit` bersih. `eslint` tanpa error. Satu peringatan `FaLinux` tidak terpakai sudah ada sebelumnya.
- `next build` berhasil. Kelima halaman dibuat statis, termasuk `/projects/careertrack`.
- Dicek lewat screenshot: halaman utama (desktop) serta ketiga halaman proyek (desktop dan HP lebar 390 px).
- Link "Next project" dicek di HTML hasil build: FINA → Recruitment, Recruitment → CareerTrack.
