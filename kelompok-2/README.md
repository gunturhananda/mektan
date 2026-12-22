# Perhitungan Anggota Kelompok 2 — Praktikum Mekanika Tanah (UNJA)

> **Status Website: Ditutup Secara Tampilan (Arsip Utuh)**
> Seluruh rangkaian **Praktikum Mekanika Tanah** telah resmi selesai. Halaman **Kelompok 2 (R1)** kini menampilkan layar penutupan dan ucapan terima kasih kepada **Asdos Aril** dan **Asdos Depsa** tanpa menghapus kode aplikasi asli.
>
> *Dibuat dan diarsipkan **by Guntur** (`gunturhananda`).*

Untuk membuka kembali tampilan aplikasi penuh kapan saja, ubah `window.SITE_CLOSED = true;` menjadi `window.SITE_CLOSED = false;` pada `<script id="siteClosedFlag">` di `kelompok-2/index.html` (atau hapus class `site-closed` pada tag `<html>`).

---

## Arsip Dokumentasi Aplikasi

Aplikasi web mandiri pengolahan data, langkah perhitungan 1:1, form pengujian, grafik interaktif, Page Belajar, ekspor Excel (`.xlsx`), dan ekspor PDF (`.pdf`) bagi anggota **Kelompok 2 (Data R1)** — Program Studi Teknik Sipil, Universitas Jambi.

### Fitur Utama
- **Input NIM Otomatis (+Δ NIM)**: Mendukung NIM 2 digit (`01–99` → `+0,01` s.d. `+0,99`), NIM 3 digit (`100+` → mulai `+0,10`), NIM lengkap (`F1G225xxx`), serta mode verifikasi `NIM = 0` (1:1 data dasar Kelompok 2).
- **13 Uji Praktikum Lengkap**:
  1. 2.1.5 Sondir (CPT — 55 titik `0,00–10,80 m`)
  2. 2.4.5 Sand Cone (`D = 95,94%`)
  3. 3.1.1 Kadar Air (Tanah Tak Terganggu & Terganggu)
  4. 3.1.2 Berat Spesifik (`Gs` Piknometer A Terganggu & Piknometer B Tak Terganggu)
  5. 3.2.1 & 3.2.2 Batas Atterberg (`LL` 18/23/29/34 pukulan & `PL`)
  6. 3.3 Analisa Saringan (lengkap dengan `D₁₀, D₃₀, D₆₀, Cu, Cc`)
  7. 3.4 Analisa Hidrometer (`k = +2,0`)
  8. 3.5.5 Pemadatan Standar (`Compaction Test`)
  9. 3.6.5 CBR Laboratorium (3 Cetakan `3×10`, `3×30`, `3×65`)
  10. 3.7.5 Konsolidasi (termasuk kurva Taylor `√t₉₀` & `Cv` desimal)
  11. 3.8.5 Kuat Tekan Bebas (`UCS`)
  12. 3.9.5 Kuat Geser Langsung (`Direct Shear`)
  13. 3.11.5 Permeabilitas (*Constant Head Test*)
- **Page Grafik MM Block & Page Belajar**: Visualisasi grafik milimeter block serta panduan belajar dan kuis interaktif.
- **Export Excel + Grafik (`.xlsx`)**: 28 sheet berlogo UNJA (19 sheet form + 9 sheet `GRAFIK` rumus *live*).
- **Export PDF (`.pdf`)**: Render 1:1 selang-seling (Perhitungan ↔ Form) untuk seluruh 13 uji sesuai NIM aktif.

---
*Kelompok 2 (R1) • Praktikum Mekanika Tanah • Teknik Sipil Universitas Jambi • **by Guntur***
