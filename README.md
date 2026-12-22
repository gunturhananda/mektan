# Praktikum Mekanika Tanah — Selesai (Kelompok 7 & Kelompok 2 UNJA)

> **Status Website: Ditutup Secara Tampilan (Arsip Utuh)**
> Seluruh rangkaian **Praktikum Mekanika Tanah** Program Studi Teknik Sipil, Fakultas Sains dan Teknologi, Universitas Jambi (UNJA) telah resmi selesai. Website **Kelompok 7** (`/`) dan **Kelompok 2** (`/kelompok-2/`) kini menampilkan halaman penutupan dan ucapan terima kasih tanpa menghapus satu baris pun kode aplikasi asli.

## Ucapan Terima Kasih

Terima kasih yang sebesar-besarnya kepada **Asdos Aril** dan **Asdos Depsa** atas segala bimbingan, arahan, ilmu, waktu, dan kesabarannya selama mendampingi dari awal hingga berakhirnya seluruh rangkaian Praktikum Mekanika Tanah. Semoga kebaikan, kelancaran studi, dan kesuksesan selalu menyertai.

*Dibuat dan diarsipkan **by Guntur** (`gunturhananda`).*

## Tautan Halaman
- **Kelompok 7:** https://gunturhananda.github.io/mektan/
- **Kelompok 2 (R1):** https://gunturhananda.github.io/mektan/kelompok-2/

## Cara Membuka Kembali Website (Opsional)
Seluruh kode halaman **Perhitungan**, **Form**, **Grafik MM Block**, **Page Belajar** (beserta kuis interaktif), **Export Excel (`.xlsx`)**, dan **Export PDF (`.pdf`)** tetap tersimpan utuh di dalam repositori.

Untuk mengaktifkan kembali tampilan aplikasi penuh:
1. Buka `index.html` (Kelompok 7) atau `kelompok-2/index.html` (Kelompok 2).
2. Ubah `window.SITE_CLOSED = true;` menjadi `window.SITE_CLOSED = false;` pada `<script id="siteClosedFlag">` (atau hapus class `site-closed` pada tag `<html>`).

---

## Arsip Fitur & Dokumentasi Website (Kelompok 7)

Aplikasi web pengolahan data dan perhitungan individu **Praktikum Mekanika Tanah** untuk **Kelompok 7, Program Studi Teknik Sipil, Fakultas Sains dan Teknologi, Universitas Jambi (UNJA)**.

### Fitur Utama
- **Input NIM Otomatis:** Mendukung input angka belakang NIM maupun NIM lengkap (mis. `62` atau `F1G225062`), dilengkapi mode `NIM = 0` untuk verifikasi terhadap data asli kelompok.
  - NIM `1–99` → penambahan `0,NIM` (contoh: `62` → `+0,62`)
  - NIM `100+` → mulai dari `0,10` (contoh: `105` → `+0,15`)
- **Langkah Perhitungan 1:1 Laporan Kelompok:** Menampilkan mukadimah, urutan sub-bab, rumus, interpolasi vertikal, dan format perataan tanda `=` yang mengikuti laporan Praktikum Mekanika Tanah Kelompok 7.
- **Page Grafik MM Block & Page Belajar:** Visualisasi grafik tiap uji serta panduan belajar interaktif (21 modul / 59 soal kuis unik per percobaan & kuis campuran ujian 15 soal dengan rumus LaTeX KaTeX).
- **Ekspor Form & Grafik Excel (`.xlsx`):** Menghasilkan workbook resmi berlogo Universitas Jambi & Laboratorium Geoteknik berisi **19 sheet Form** (area grafik kosong siap untuk kertas milimeter block) dan **9 sheet Grafik native Excel** yang terhubung rumus otomatis ke setiap form.
- **Ramah Mobile & Siap Cetak:** Dilengkapi popup input NIM di awal, tombol NIM melayang saat layar digeser, menu uji popup untuk HP, serta dukungan cetak langsung ke PDF.

### Daftar 13 Pengujian yang Didukung
1. Uji Penetrasi Konus / Sondir (CPT) — 55 titik (`0,00` – `10,80 m`)
2. Uji Kepadatan Lapangan (Sand Cone)
3. Pemeriksaan Kadar Air (Tanah Tak Terganggu & Tanah Terganggu)
4. Pemeriksaan Berat Spesifik / *Specific Gravity* ($G_s$)
5. Pengujian Konsistensi Atterberg (*Liquid Limit* & *Plastic Limit*)
6. Analisis Saringan (*Sieve Analysis*)
7. Analisis Hidrometer (*Hydrometer Analysis*, $k = -0,50$)
8. Pengujian Kepadatan Ringan / Pemadatan (*Proctor*)
9. Pemeriksaan *California Bearing Ratio* (CBR — 3×10, 3×30, 3×65 tumbukan)
10. Uji Konsolidasi (*Consolidation Test* — Kurva $e$–$p$ & 3 Kurva Taylor $\sqrt{t}$)
11. Pemeriksaan Kuat Tekan Bebas (*Unconfined Compressive Strength* / UCS)
12. Pemeriksaan Kuat Geser Langsung (*Direct Shear Test*)
13. Pemeriksaan Permeabilitas (*Constant Head Test*, $h = 70\text{ cm}$)

---
*Kelompok 7 & Kelompok 2 • Praktikum Mekanika Tanah • Teknik Sipil Universitas Jambi • **by Guntur***
