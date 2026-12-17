// ============================================================================
// PAGE BELAJAR — DATA KURIKULUM, KORELASI, PEMETAAN SUMBER & MODUL 7-BLOK
// Disinkronkan langsung dengan /laprak, /module, serta computeAll() di index.html
// ============================================================================

window.BELAJAR_STAGES = [
  { id: 'tahap0', code: 'Tahap 0', title: 'Peta Besar & Korelasi', desc: 'Alur hulu-hilir praktikum & peta keterkaitan antar-parameter' },
  { id: 'tahap1', code: 'Tahap 1', title: 'BAB II: Investigasi Lapangan', desc: 'Sondir, SPT, Vane Shear, Sand Cone, Boring & Sampling (DS/UDS)' },
  { id: 'tahap2', code: 'Tahap 2', title: 'BAB III: Indeks & Konsistensi', desc: 'Kadar Air, Berat Spesifik (Gs), Batas Cair, Plastis, & Susut' },
  { id: 'tahap3', code: 'Tahap 3', title: 'BAB III: Butiran & Klasifikasi', desc: 'Analisa Saringan, Hidrometer, & Klasifikasi AASHTO/USCS' },
  { id: 'tahap4', code: 'Tahap 4', title: 'BAB III: Pemadatan & CBR', desc: 'Compaction Proctor (γd maks, w_opt, ZAV) & Daya Dukung CBR' },
  { id: 'tahap5', code: 'Tahap 5', title: 'BAB III: Mekanika & Geser', desc: 'Konsolidasi, UCS, Direct Shear, Triaksial, & Permeabilitas' }
];

window.BELAJAR_FLOW_NODES = [
  { step: 1, title: 'Investigasi Lapangan', sub: 'Sondir • SPT • Vane Shear • Sand Cone', target: '2.1', color: 'sky', desc: 'Membaca daya dukung (qc, N-SPT, cu) & kepadatan asli di lapangan sebelum penggalian.' },
  { step: 2, title: 'Boring & Sampling', sub: 'Boring Log • Sampel DS & UDS', target: '2.5', color: 'indigo', desc: 'Jembatan utama: mencatat profil lapisan tanah & mengambil sampel terganggu (DS) dan utuh (UDS).' },
  { step: 3, title: 'Indeks Properties & Konsistensi', sub: 'w • Gs • LL • PL • SL', target: '3.1.1', color: 'emerald', desc: 'Mengukur sifat dasar tanah (kadar air, berat jenis butiran, serta batas konsistensi Atterberg).' },
  { step: 4, title: 'Analisa Butiran & Klasifikasi', sub: 'Ansar + Hidrometer → USCS & AASHTO', target: '3.3.1', color: 'amber', desc: 'Menentukan gradasi kasar/halus (D10, D30, D60, % lolos No. 200) lalu mengkelaskan tanah.' },
  { step: 5, title: 'Pemadatan & CBR', sub: 'Proctor (γd maks, w_opt) → CBR', target: '3.5', color: 'orange', desc: 'Mencari kadar air optimum pemadatan & membandingkan daya dukung subgrade (sekaligus acuan Sand Cone).' },
  { step: 6, title: 'Konsolidasi, Kuat Geser & Permeabilitas', sub: 'Cc, Cv • qu, cu • c, φ • Triaksial • k', target: '3.7', color: 'rose', desc: 'Menguji penurunan jangka panjang, parameter kekuatan geser, serta kecepatan rembesan air.' }
];

window.BELAJAR_CORRELATIONS = [
  {
    param: 'Sampel DS & UDS + Deskripsi Lapisan',
    fromId: '2.5', fromName: '2.5 Boring & Sampling',
    toList: [
      { id: '3.1.1', name: '3.1.1 Kadar Air (DS & UDS)' },
      { id: '3.1.2', name: '3.1.2 Berat Spesifik (DS & UDS)' },
      { id: '3.2.1', name: '3.2.1–3.6 & 3.11 (DS)' },
      { id: '3.7', name: '3.7–3.10 (UDS)' }
    ],
    desc: 'Tanah terganggu (DS) dipakai untuk uji indeks/butiran/pemadatan yang merusak struktur; tanah tak terganggu (UDS) dari tabung Shelby wajib untuk uji kuat geser dan kompresibilitas.'
  },
  {
    param: 'Kadar Air (w)',
    fromId: '3.1.1', fromName: '3.1.1 Kadar Air',
    toList: [
      { id: '2.4', name: '2.4 Sand Cone (w galian)' },
      { id: '3.5', name: '3.5 Pemadatan (w tiap titik)' },
      { id: '3.6', name: '3.6 CBR (w sebelum/sesudah)' },
      { id: '3.7', name: '3.7 Konsolidasi (w0 awal)' }
    ],
    desc: 'Prinsip pengeringan oven 24 jam memisahkan berat air dan berat butiran kering untuk mengubah berat basah menjadi berat kering ($W_d = \\frac{W_b}{1 + w}$) dan menghitung kepadatan kering $\\gamma_d$.'
  },
  {
    param: 'Berat Spesifik (Gs)',
    fromId: '3.1.2', fromName: '3.1.2 Berat Spesifik',
    toList: [
      { id: '3.3.2', name: '3.3.2 Hidrometer (faktor K & c)' },
      { id: '3.5', name: '3.5 Pemadatan (kurva ZAV)' },
      { id: '3.7', name: '3.7 Konsolidasi (Hs, e0, Sr)' }
    ],
    desc: 'Gs dipakai mencari konstanta K (Hukum Stokes) & faktor koreksi c pada Hidrometer, menggambar garis Zero Air Void (ZAV) di Pemadatan, dan menghitung tinggi padatan Hs pada Konsolidasi (catatan: Form R1 Konsolidasi di web memakai Gs tetap = 2,650).'
  },
  {
    param: 'Batas Cair (LL), Batas Plastis (PL) & PI',
    fromId: '3.2.1', fromName: '3.2.1 & 3.2.2 Atterberg',
    toList: [
      { id: '3.4', name: '3.4 Klasifikasi Tanah' }
    ],
    desc: 'Nilai LL dan PI = LL − PL diplot pada Grafik Plastisitas Casagrande (USCS) dan dicek terhadap batas kelompok AASHTO (LL ≤ 40%, PI ≤ 10% untuk A-2-4).'
  },
  {
    param: '% Lolos Saringan No. 4 & No. 200',
    fromId: '3.3.1', fromName: '3.3.1 Analisa Saringan',
    toList: [
      { id: '3.3.2', name: '3.3.2 Hidrometer (N\')' },
      { id: '3.4', name: '3.4 Klasifikasi Tanah' }
    ],
    desc: '% Lolos No. 200 mengalikan persentase halus Hidrometer ($N\' = \\frac{N}{100} \\times \\%\\text{ lolos No. 200}$) agar kurva Ansar dan Hidrometer menyambung mulus, lalu menjadi saringan penentu utama kelas USCS/AASHTO.'
  },
  {
    param: 'Diameter Efektif (D10, D30, D60) & Cu, Cc',
    fromId: '3.3.2', fromName: '3.3.1 + 3.3.2 Kurva Gabungan',
    toList: [
      { id: '3.4', name: '3.4 Klasifikasi Tanah' }
    ],
    desc: 'Karena lolos No. 200 > 10%, $D_{10}$ baru terbaca setelah Ansar digabung dengan Hidrometer pada kertas semi-log, menghasilkan $C_u = \\frac{D_{60}}{D_{10}}$ dan $C_c = \\frac{D_{30}^2}{D_{10} \\cdot D_{60}}$.'
  },
  {
    param: 'Kadar Air Optimum (w_opt) & γd maks Lab',
    fromId: '3.5', fromName: '3.5 Pemadatan (Proctor)',
    toList: [
      { id: '3.6', name: '3.6 CBR (penambahan air)' },
      { id: '2.4', name: '2.4 Sand Cone (γd lab)' }
    ],
    desc: 'Air campuran CBR mengacu hasil pemadatan (14,33% pada NIM=62 di sumber modul 3.6), sedangkan $\\gamma_{d\\text{ maks}}$ lab menjadi pembanding uji Sand Cone untuk mengecek syarat derajat kepadatan $I = \\frac{\\gamma_{d\\text{ lap}}}{\\gamma_{d\\text{ lab}}} \\times 100\\% \\ge 95\\%$.'
  },
  {
    param: 'Kuat Geser Tak Terdrainase (cu)',
    fromId: '2.3', fromName: '2.3 Vane Shear (Lapangan)',
    toList: [
      { id: '3.8', name: '3.8 UCS ($c_u = \\frac{q_u}{2}$ di Lab)' },
      { id: '3.10', name: '3.10 Triaksial UU' }
    ],
    desc: 'Vane Shear mengukur cu langsung di lapangan (in-situ) pada lempung lunak tanpa pengambilan tabung, sedangkan UCS dan Triaksial UU mengukur kuat geser tak terdrainase di laboratorium dari sampel UDS.'
  },
  {
    param: 'Parameter Kuat Geser (c, φ) & Daya Dukung (qc, N-SPT)',
    fromId: '3.9', fromName: '3.9 Direct Shear & 3.10 Triaksial',
    toList: [
      { id: '2.1', name: '2.1 Sondir (qc, qf, FR)' },
      { id: '2.2', name: '2.2 SPT (N-SPT)' }
    ],
    desc: 'Data profil kekuatan lapisan dari Sondir/SPT di lapangan dipadukan dengan kohesi (c) dan sudut geser dalam (φ) dari Direct Shear/Triaksial untuk desain pondasi, lereng, dan dinding penahan tanah.'
  }
];

window.BELAJAR_SOURCE_MAP = [
  { mod: 'Tahap 0 (Overview)', laprak: 'BAB 1 PENDAHULUAN.docx, BAB 4.docx, DAFTAR ISI MEKTAN.docx', module: 'Kelompok7_NIM_62_FORM_LENGKAP_UNJA (4).xlsx, Kelompok7_NIM_62_PERHITUNGAN_DAN_FORM (1).pdf', status: 'Lengkap' },
  { mod: '2.1 Sondir (CPT)', laprak: 'BAB 2.1 SONDIR.docx, laporan kelompok/2.1.1 SONDIR.docx, resume teodas guntur/BAB 2.1 SONDIR.docx', module: 'analisis data kesimpulan/2.1 Sondir (Cone Penetration Test).docx, sheet SONDIR & GRAFIK SONDIR', status: 'Lengkap (Hitungan & 3 Grafik)' },
  { mod: '2.2 SPT', laprak: 'BAB 2.2 SPT.docx, laporan kelompok/2.2 SPT.docx, resume teodas guntur/BAB 2.2 SPT.docx', module: 'Belum tersedia di /module', status: 'Teori, Alat, Prosedur saja' },
  { mod: '2.3 Vane Shear', laprak: 'BAB 2.3 VANE SHEAR.docx, laporan kelompok/2.3 Vane Shear..docx, resume teodas guntur/BAB 2.3 VANE SHEAR.docx', module: 'Belum tersedia di /module', status: 'Teori, Alat, Prosedur saja (rumus cu belum tersedia)' },
  { mod: '2.4 Sand Cone', laprak: 'BAB 2.4 SAND CONE.docx, laporan kelompok/2.4 SAND CONE..docx, resume teodas guntur/BAB 2.4 SAND CONE.docx', module: 'analisis data kesimpulan/2.4 Sand Cone.docx, sheet SAND CONE', status: 'Lengkap (Tanpa grafik)' },
  { mod: '2.5 Boring & Sampling', laprak: 'BAB 2.5 BORING AND SAMPLING.docx, laporan kelompok/2.5 BORING AND SAMPLING..docx, resume teodas guntur/BAB 2.5 BORING AND SAMPLING.docx', module: 'analisis data kesimpulan/2.5 Boring and Sampling.docx, foto Boring Log WhatsApp Image 2026-12-15 at 3.28.49 PM.jpeg', status: 'Lengkap (Boring Log & DS/UDS)' },
  { mod: '3.1.1 Kadar Air', laprak: 'BAB 3.1.1 KADAR AIR.docx, laporan kelompok/BAB 3 3.1.1 KADAR AIR.docx, resume teodas guntur/BAB 3.1.1 KADAR AIR.docx', module: 'analisis data kesimpulan/3.1.1 Pemeriksaan Kadar Air..., sheet KADAR AIR TT & TG', status: 'Lengkap (Tanpa grafik)' },
  { mod: '3.1.2 Berat Spesifik', laprak: 'BAB 3.1.2 BERAT JENIS.docx, laporan kelompok/3.1.2 BERAT JENIS..docx, resume teodas guntur/BAB 3.1.2 BERAT JENIS.docx', module: 'analisis data kesimpulan/3.1.2 Pemeriksaan Berat Spesifik..., sheet BERAT SPESIFIK TT & TG', status: 'Lengkap (Tanpa grafik)' },
  { mod: '3.2.1 Batas Cair (LL)', laprak: 'BAB 3.2.1 BATAS CAIR.docx, laporan kelompok/3.2.1 LIQUIT LIMIT TEST.docx, resume teodas guntur/BAB 3.2.1 BATAS CAIR.docx', module: 'analisis data kesimpulan/3.2.1 Pemeriksaan Batas Cair..., sheet ATTERBERG & GRAFIK ATTERBERG', status: 'Lengkap (Hitungan & Grafik)' },
  { mod: '3.2.2 Batas Plastis (PL)', laprak: 'BAB 3.2.2 BATAS PLASTIS.docx, laporan kelompok/3.2.2 BATAS PLASTIS..docx, resume teodas guntur/BAB 3.2.2 BATAS PLASTIS.docx', module: 'analisis data kesimpulan/3.2.2 Pemeriksaan Batas Plastis..., sheet ATTERBERG', status: 'Lengkap (Merujuk grafik LL)' },
  { mod: '3.2.3 Batas Susut (SL)', laprak: 'BAB 3.2.3 BATAS SUSUT.docx, laporan kelompok/3.2.3 Batas Susut.docx, resume teodas guntur/BAB 3.2.3 BATAS SUSUT.docx', module: 'Belum tersedia di /module', status: 'Teori, Alat, Prosedur saja (rumus SL belum tersedia)' },
  { mod: '3.3.1 Analisa Saringan', laprak: 'BAB 3.3.1 ANSAR.docx, laporan kelompok/3.3.1 Analisis Saringan...docx, resume teodas guntur/BAB 3.3.1 ANSAR.docx', module: 'analisis data kesimpulan/3.3.1 Analisa Saringan..., sheet ANALISA SARINGAN & GRAFIK ANSAR', status: 'Lengkap (Hitungan & Semi-Log)' },
  { mod: '3.3.2 Analisa Hidrometer', laprak: 'BAB 3.3.2 ANHID.docx, laporan kelompok/3.3.2 Analisis Hidrometer..docx, resume teodas guntur/BAB 3.3.2 ANHID.docx', module: 'analisis data kesimpulan/3.3.2 Analisa Hidrometer..., sheet HIDROMETER & GRAFIK ANHID', status: 'Lengkap (Hitungan & Semi-Log)' },
  { mod: '3.4 Klasifikasi Tanah', laprak: 'BAB 3.4 KLASIFIKASI TANAH.docx, laporan kelompok/3.4 Klasifikasi Tanah..docx, resume teodas guntur/BAB 3.4 KLASIFIKASI TANAH.docx', module: 'analisis data kesimpulan/3.4 Klasifikasi Tanah.docx', status: 'Analisis & Kesimpulan lengkap; belum ada sheet terpisah di Excel/Page Perhitungan' },
  { mod: '3.5 Pemadatan', laprak: 'BAB 3.5 PEMADATAN.docx, laporan kelompok/3.5 COMPACTION TEST..docx, resume teodas guntur/BAB 3.5 PEMADATAN.docx', module: 'analisis data kesimpulan/3.5 Pemeriksaan Pemadatan..., sheet PEMADATAN & GRAFIK PEMADATAN', status: 'Lengkap (Hitungan & Grafik)' },
  { mod: '3.6 CBR', laprak: 'BAB 3.6 CBR.docx, laporan kelompok/3.6 CBR..docx, resume teodas guntur/BAB 3.6 CBR.docx', module: 'analisis data kesimpulan/3.6 Pemeriksaan CBR..., sheet CBR 3x10/3x30/3x65 & GRAFIK CBR', status: 'Lengkap (Hitungan & 3 Grafik)' },
  { mod: '3.7 Konsolidasi', laprak: 'BAB 3.7 KONSOLIDASI.docx, laporan kelompok/3,7 KONSOL..docx, resume teodas guntur/BAB 3.7 KONSOLIDASI.docx', module: 'analisis data kesimpulan/3.7 Tes Konsolidasi..., sheet KONSOLIDASI, KONS ARLOJI, KONS HASIL, GRAFIK KONSOLIDASI', status: 'Lengkap (Hitungan & 4 Grafik)' },
  { mod: '3.8 Kuat Tekan Bebas (UCS)', laprak: 'BAB 3.8 KUAT TEKAN.docx, laporan kelompok/3.8 UCS..docx, resume teodas guntur/BAB 3.8 KUAT TEKAN.docx', module: 'analisis data kesimpulan/3.8 Pemeriksaan Kuat Tekan Bebas..., sheet UCS & GRAFIK UCS', status: 'Lengkap (Hitungan & Grafik)' },
  { mod: '3.9 Kuat Geser Langsung', laprak: 'BAB 3.9 KUAT GESER.docx, laporan kelompok/3.9 Direct Shear.docx, resume teodas guntur/BAB 3.9 KUAT GESER.docx', module: 'analisis data kesimpulan/3.9 Pemeriksaan Kuat Geser Langsung..., sheet DIRECT SHEAR & GRAFIK DIRECT SHEAR', status: 'Lengkap (Hitungan & Grafik)' },
  { mod: '3.10 Triaksial', laprak: 'BAB 3.10 TRIAKSIAL.docx, laporan kelompok/3.10 TRIAKSIAL..docx, resume teodas guntur/BAB 3.10 TRIAKSIAL.docx', module: 'Belum tersedia di /module', status: 'Teori, Alat, Prosedur saja (hanya rumus regangan ε)' },
  { mod: '3.11 Permeabilitas', laprak: 'BAB 3.11 PERMEABILITAS.docx, laporan kelompok/3.11 PERMEABILITAS..docx, resume teodas guntur/BAB 3.11 PERMEABILITAS.docx', module: 'analisis data kesimpulan/3.11 Uji Permeabilitas..., sheet PERMEABILITAS', status: 'Lengkap (Tanpa grafik)' }
];

// Helper untuk format angka di belajar-data.js (memanfaatkan fmt dari index.html saat runtime)
const _f = (v, d = 2) => (typeof fmt === 'function' ? fmt(v, d) : Number(v).toFixed(d).replace('.', ','));
const _fe = (v) => (typeof fmtExp === 'function' ? fmtExp(v) : Number(v).toExponential(2).replace('.', ','));
const _isK2 = () => typeof document !== 'undefined' && /Kelompok 2/i.test(document.title || '');

window.BELAJAR_MODULES = [
  // ========================================================================
  // TAHAP 0 — OVERVIEW
  // ========================================================================
  {
    id: '0',
    tahap: 'tahap0',
    kode: 'Tahap 0',
    title: 'Peta Besar & Alur Keterkaitan Praktikum',
    subtitle: 'Bagaimana investigasi lapangan, pengambilan sampel, sifat dasar, dan uji mekanika saling terhubung dari hulu ke hilir.',
    hasCalc: false,
    hasGraph: false,
    isOverview: true,
    sampleType: 'Overview',
    statusLabel: 'Peta Besar',
    calcTab: null,
    graphCat: null,
    standards: ['Rangkaian 19 Pengujian Lapangan & Lab UNJA'],
    sources: {
      laprak: ['BAB 1 PENDAHULUAN.docx', 'BAB 4.docx', 'DAFTAR ISI MEKTAN.docx', 'laporan kelompok/DAFTAR ISI MEKTAN KELOMPOK 7.docx'],
      module: ['Kelompok7_NIM_62_FORM_LENGKAP_UNJA (4).xlsx', 'Kelompok7_NIM_62_PERHITUNGAN_DAN_FORM (1).pdf', 'WhatsApp Image 2026-12-15 at 3.28.49 PM.jpeg'],
      missing: []
    }
  },

  // ========================================================================
  // TAHAP 1 — BAB II: INVESTIGASI LAPANGAN
  // ========================================================================
  {
    id: '2.1',
    tahap: 'tahap1',
    kode: '2.1',
    title: 'Sondir (Cone Penetration Test / CPT)',
    subtitle: 'Penetrasi konus statis tiap 20 cm untuk memetakan kedalaman tanah keras, qc, JHL, dan rasio gesekan (FR).',
    hasCalc: true,
    hasGraph: true,
    sampleType: 'In-Situ',
    statusLabel: 'Ada Hitungan',
    calcTab: 'sondir',
    graphCat: 'Sondir',
    standards: ['SNI 2827:2008'],
    sources: {
      laprak: ['BAB 2.1 SONDIR.docx', 'laporan kelompok/2.1.1 SONDIR.docx', 'resume teodas guntur/BAB 2.1 SONDIR.docx'],
      module: ['analisis data kesimpulan/2.1 Sondir (Cone Penetration Test).docx', 'Sheet SONDIR & GRAFIK SONDIR (.xlsx)'],
      missing: ['laprak/pengolahan data/2.1.5 Pengolahan Data Sondir.docx hanya berisi judul (perhitungan lengkap ada di Page Perhitungan & PDF)']
    },
    blocks: {
      b1_tujuan: `
        <p>Uji <b>Sondir</b> atau <i>Cone Penetration Test</i> (CPT) dilakukan langsung di lapangan (<i>in-situ</i>) untuk mengetahui profil lapisan tanah dari permukaan hingga tanah keras tanpa harus membuat lubang bor besar. Menurut <code>BAB I</code> dan <code>BAB 2.1</code>, tujuan utamanya adalah:</p>
        <ul class="list-disc pl-5 mt-2 space-y-1">
          <li>Mengetahui <b>kedalaman lapisan tanah keras</b> sebagai calon lapisan pendukung pondasi dalam (tiang pancang/tiang bor) maupun dangkal.</li>
          <li>Memperoleh nilai <b>daya dukung konus ($q_c$ atau $PK$)</b>, <b>jumlah hambatan lekat ($JHL$ / $q_f$)</b>, dan <b>rasio gesekan ($FR$)</b> terhadap kedalaman.</li>
          <li>Menginterpretasikan jenis tanah secara cepat dan ekonomis (apakah didominasi pasir/granular atau lempung/kohesif) untuk merencanakan fondasi, dinding penahan tanah, serta meminimalkan risiko penurunan berlebih.</li>
        </ul>`,
      b2_teori: `
        <p>Bayangkan kamu menusukkan batang besi berujung kerucut (konus ganda / <i>bikonus</i>) ke dalam tanah secara perlahan dengan kecepatan konstan (<b>20 mm/detik</b> pada alat tipe Gouda kapasitas 2,5 ton). Ada <b>dua gaya perlawanan</b> yang dilawan tanah:</p>
        <ol class="list-decimal pl-5 mt-2 space-y-1.5">
          <li><b>Perlawanan ujung konus ($PK$ / $q_c$)</b>: Tekanan yang ditahan ujung kerucut. Ini mengukur kekuatan tanah menahan desakan langsung ke bawah (tahanan ujung).</li>
          <li><b>Hambatan gesek selubung / jaket ($HL$ / $f_s$)</b>: Gesekan tanah pada dinding selimut silinder di belakang konus. Karena mekanisme bikonus, pada bacaan kedua manometer mengukur <b>Jumlah Perlawanan ($JP = q_t$)</b> yaitu gabungan ujung konus + gesekan selubung, sehingga selisih $JP - PK$ adalah hambatan gesek selimutnya!</li>
        </ol>
        <p class="mt-2">Secara fisika geoteknik: <b>pasir padat</b> memberi perlawanan ujung $PK$ besar tetapi gesekan selubungnya relatif kecil ($FR$ rendah), sedangkan <b>lempung lengket</b> memberi gesekan selubung lebih tinggi relatif terhadap $PK$ ($FR$ tinggi). Pengujian dihentikan apabila pembacaan manometer mencapai <b>$&gt; 150\\text{ kg/cm}^2$ selama tiga kali berturut-turut</b> (menandakan lapisan tanah keras).</p>`,
      b3_alat_prosedur: {
        alat: [
          'Mesin sondir manual / hidraulik kapasitas 2,5 ton (tipe Gouda, laju penetrasi 20 mm/s)',
          'Konus ganda (bikonus)',
          '2 buah manometer: kapasitas 0–60 kg/cm² (pembacaan awal) dan 0–250 kg/cm² (atau 0–500 kg/cm² pada daftar alat BAB II)',
          'Satu set batang stang sondir beserta stang dalam (panjang 1,0 m per batang)',
          'Satu set angker & kunci angker, 4 besi kanal (2 panjang + 2 pendek), kunci T & tongkat besi, kunci pipa, kunci manometer, minyak hidrolik, palu, linggis, waterpass, 2 balok kayu'
        ],
        bahan: ['Pengujian dilakukan langsung pada tanah asli di lapangan (tidak menggunakan sampel bawaan).'],
        prosedur: [
          'Bersihkan dan ratakan permukaan titik uji, lalu gali lubang awal 5–15 cm dengan linggis.',
          'Buat pola pemasangan angker ukuran 60 × 80 cm dengan titik uji di tengah; putar angker masuk ke tanah memakai kunci T searah jarum jam.',
          'Letakkan 2 balok kayu sejajar arah 80 cm secara datar, pasang mesin sondir menyilang di atasnya, lalu ikat kanal panjang & kanal pendek ke angker dan kunci.',
          'Kontrol ketegakan tiang sondir dua arah dengan waterpass.',
          'Pasang bikonus dan manometer 0–60 kg/cm²; lakukan pembacaan PK (ujung konus) dan JP (ujung + selubung) tiap interval kedalaman <b>20 cm (0,20 m)</b> mulai dari 0,00 m.',
          'Ganti ke manometer 0–250 kg/cm² apabila bacaan total melebihi 60 kg/cm². Hentikan uji jika manometer membaca &gt; 150 kg/cm² tiga kali berturut-turut (atau mencapai kedalaman target/kapasitas mesin).'
        ],
        rawanSalah: [
          '<b>Lupa mengganti manometer</b> saat tekanan melewati 60 kg/cm² → jarum manometer kecil bisa rusak/patah!',
          '<b>Tiang sondir tidak vertikal</b> (lupa dicek waterpass) → stang melengkung, menambah gesekan semu dan membuat hasil PK/JP tidak akurat.',
          '<b>Salah membedakan PK dan JP saat mencatat</b>: PK selalu lebih kecil atau sama dengan JP (bacaan 1 = ujung konus saja, bacaan 2 = ujung + selimut). Jika tertulis PK &gt; JP maka HL menjadi negatif (keliru baca).',
          '<b>Catatan perbedaan faktor alat di laporan</b>: Pada <code>BAB 2.1.2</code> tertulis rumus teoritis $q_{ftk} = q_f \\times (A/B)$ dengan $B = 14{,}5$, sedangkan di Form Lab UNJA &amp; <i>Page Perhitungan</i> yang terverifikasi 1:1 digunakan faktor $\\frac{20}{10} = 2$ (interval 20 cm per panjang selubung 10 cm).'
        ]
      },
      b4_form: {
        sampelAsal: 'Uji lapangan langsung (In-Situ) pada titik uji dari kedalaman 0,00 m hingga 10,80 m (55 titik pembacaan).',
        kolomForm: [
          { simbol: 'MT', nama: 'Kedalaman (Meter)', satuan: 'm', fungsi: 'Dicatat tiap interval 0,20 m dari 0,00 sampai 10,80 m.' },
          { simbol: 'PK', nama: 'Perlawanan Konus (qc)', satuan: 'kg/cm²', fungsi: 'Bacaan manometer pertama (ujung konus menembus tanah). Input ditambah +Δ NIM.' },
          { simbol: 'JP', nama: 'Jumlah Perlawanan (qt)', satuan: 'kg/cm²', fungsi: 'Bacaan manometer kedua (ujung konus + selubung gesek). Input ditambah +Δ NIM.' },
          { simbol: 'HL', nama: 'Hambatan Lekat', satuan: 'kg/cm²', fungsi: 'Kolom hitungan selisih JP − PK.' },
          { simbol: 'HL×20/10', nama: 'Hambatan Lekat Terkoreksi', satuan: 'kg/cm', fungsi: 'Koreksi panjang interval pembacaan 20 cm terhadap panjang selimut 10 cm.' },
          { simbol: 'JHL', nama: 'Jumlah Hambatan Lekat', satuan: 'kg/cm', fungsi: 'Akumulasi (Σ) hambatan lekat terkoreksi dari permukaan sampai kedalaman tersebut.' },
          { simbol: 'HS', nama: 'Hambatan Setempat', satuan: 'kg/cm', fungsi: 'HL dibagi 10.' }
        ],
        note: 'Pada Form SNI 2827-2008 di Excel juga tercantum metadata alat: Machine Type = Gouda, Rate of Penetration = 20 mm/s, Max Capacity = 2,5 Tons.'
      },
      b5_perhitungan: (R) => {
        const r1 = R.sondir.rows[1]; // 0.20 m
        const r2 = R.sondir.rows[2]; // 0.40 m
        const n = R.sondir.n;
        const frReport = (r2.hs / n) * 100;
        return {
          formulas: [
            {
              nama: '1. Hambatan Lekat (HL)',
              latex: 'HL = JP - PK',
              asalVariabel: [
                '$JP$: Jumlah Perlawanan dari kolom bacaan manometer ke-2 di form (kg/cm²)',
                '$PK$: Perlawanan Penetrasi Konus dari kolom bacaan manometer ke-1 di form (kg/cm²)'
              ]
            },
            {
              nama: '2. Hambatan Lekat Terkoreksi',
              latex: 'HL_{\\text{kor}} = HL \\times \\frac{20}{10}',
              asalVariabel: [
                '$20$: interval pembacaan kedalaman (20 cm)',
                '$10$: panjang selimut/jaket gesek bikonus (10 cm)'
              ]
            },
            {
              nama: '3. Jumlah Hambatan Lekat (JHL)',
              latex: 'JHL_i = \\sum_{k=0}^{i} \\left(HL_k \\times \\frac{20}{10}\\right)',
              asalVariabel: ['Penjumlahan kumulatif $HL_{\\text{kor}}$ dari kedalaman $0{,}00\\text{ m}$ sampai titik ke-$i$']
            },
            {
              nama: '4. Hambatan Setempat (HS)',
              latex: 'HS = \\frac{HL}{10}',
              asalVariabel: ['$HL$: hambatan lekat pada kedalaman tersebut (kg/cm²), dibagi $10$']
            },
            {
              nama: '5. Nilai Rata-Rata (qf, qc) & Rasio Gesekan (FR)',
              latex: 'q_f = \\frac{\\sum JHL}{n}, \\qquad q_c = \\frac{\\sum PK}{n}, \\qquad FR_{\\text{laporan}} = \\frac{HS_{0,40}}{n} \\times 100\\%',
              asalVariabel: [
                '$n = 55$: jumlah seluruh titik pembacaan kedalaman ($0{,}00$–$10{,}80\\text{ m}$)',
                'Catatan penting: di <i>Page Perhitungan</i> &amp; kesimpulan modul/laprak, $FR = 1{,}545\\%$ berasal dari $HS_{0,40\\text{ m}} / 55 \\times 100\\%$. Sementara secara definisi umum mekanika tanah (baris 792 mesin hitung), rasio gesekan rata-rata terhadap konus adalah $(\\overline{HS}/\\overline{PK})\\times 100\\%$.'
              ]
            }
          ],
          contohSubstitusiHtml: `
            <p class="text-xs text-slate-600 mb-2">Mengikuti <b>Page Perhitungan (Δ = +${_f(R.delta, 2)})</b> pada kedalaman <b>0,20 m</b> &amp; <b>0,40 m</b>:</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div class="font-bold text-slate-900">Kedalaman 0,20 m (Baris #2)</div>
                <div>PK = ${_f(r1.pk, 2)} kg/cm² • JP = ${_f(r1.jp, 2)} kg/cm²</div>
                <div>$HL = ${_f(r1.jp, 2)} - ${_f(r1.pk, 2)} =$ <b>${_f(r1.hl, 2)} kg/cm²</b></div>
                <div>$HL_{\\text{kor}} = ${_f(r1.hl, 2)} \\times \\frac{20}{10} =$ <b>${_f(r1.hlKor, 2)} kg/cm</b></div>
                <div>$JHL = ${_f(R.sondir.rows[0].hlKor, 2)} + ${_f(r1.hlKor, 2)} =$ <b>${_f(r1.jhl, 2)} kg/cm</b></div>
                <div>$HS = \\frac{${_f(r1.hl, 2)}}{10} =$ <b>${_f(r1.hs, 3)} kg/cm</b></div>
              </div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div class="font-bold text-slate-900">Rekap 55 Titik (0,00 – 10,80 m)</div>
                <div>$q_f$ rata-rata $= \\frac{${_f(R.sondir.sumJHL, 2)}}{${n}} =$ <b>${_f(R.sondir.qfAvg, 2)} kg/cm</b></div>
                <div>$q_c$ rata-rata $= \\frac{${_f(R.sondir.sumPK, 2)}}{${n}} =$ <b>${_f(R.sondir.qcAvg, 2)} kg/cm²</b></div>
                <div>JHL total (10,80 m) = <b>${_f(R.sondir.jhlMax, 2)} kg/cm</b></div>
                <div>$FR$ (contoh $0{,}40\\text{ m}$ laporan) $= \\frac{${_f(r2.hs, 2)}}{${n}} \\times 100\\% =$ <b>${_f(frReport, 3)}%</b></div>
              </div>
            </div>`,
          maknaHasil: [
            `Pada NIM aktif (Δ = +${_f(R.delta, 2)}), rata-rata daya dukung konus <b>qc = ${_f(R.sondir.qcAvg, 2)} kg/cm²</b> dan JHL rata-rata <b>qf = ${_f(R.sondir.qfAvg, 2)} kg/cm</b>.`,
            'Sesuai <code>module 2.1</code>, tanah lokasi pengujian tergolong <b>tanah padat sedang</b> dengan dominan pasir berlempung (<i>silty sand</i>) atau lempung pasiran (<i>sandy clay</i>). Nilai <b>PK</b> puncak berada di sekitar kedalaman 8,20 m dan 10,40–10,60 m, sedangkan pada 0–10,80 m pengujian belum menemui lapisan keras absolut (&gt; 150 kg/cm² 3× berturut-turut).'
          ]
        };
      },
      b6_grafik: (R) => [
        {
          namaGrafik: 'Grafik 1/3: Perlawanan Konus (PK) vs Kedalaman',
          dicari: 'Profil daya dukung ujung konus di tiap kedalaman untuk mendeteksi lapisan lunak vs lapisan keras.',
          sumbuX: 'PK (kg/cm²) — skala linier (1 kotak = 5 kg/cm² di MM Block terpisah)',
          sumbuY: 'Kedalaman MT (m) — skala linier TERBALIK (0 m di atas → 11 m di bawah, 1 kotak = 1 m)',
          sumberData: 'Langsung dari kolom mentah Form (MT & PK).',
          caraBaca: 'Garis menonjol ke kanan menunjukkan lapisan lebih padat/keras; lembah ke kiri menandakan lapisan lunak (mis. sekitar 1,6–2,8 m).'
        },
        {
          namaGrafik: 'Grafik 2/3: Jumlah Hambatan Lekat (JHL) vs Kedalaman',
          dicari: 'Profil kumulatif gesekan selubung sepanjang batang untuk estimasi tahanan gesek tiang.',
          sumbuX: 'JHL (kg/cm) — skala linier (1 kotak = 200 kg/cm)',
          sumbuY: 'Kedalaman MT (m) — skala linier terbalik (0 m di atas → ke bawah)',
          sumberData: 'Dari hasil perhitungan langkah 3 (JHL = Σ HL×20/10) terhadap MT Form.',
          caraBaca: 'Kurva selalu naik ke kanan secara monoton karena bersifat kumulatif; kemiringan yang landai (menjauh cepat ke kanan) berarti lapisan tersebut memiliki gesekan lekat besar.'
        },
        {
          namaGrafik: 'Grafik 3/3: Gabungan PK (Merah) & JHL (Biru) — Skala 1:1 Foto MM Block',
          dicari: 'Pembacaan serentak tahanan ujung dan kumulatif gesekan pada satu lembar MM Block.',
          sumbuX: 'Dua sumbu: Sumbu Atas = PK (0–300 kg/cm², 1 kotak = 10); Sumbu Bawah = JHL (0–3000 kg/cm, 1 kotak = 100)',
          sumbuY: 'Kedalaman MT (m) — 0 sampai 15 m dari atas ke bawah (1 kotak = 1 m)',
          sumberData: 'PK langsung dari Form; JHL dari hasil perhitungan kumulatif langkah 3.',
          caraBaca: `Amati kurva merah (PK) pada sumbu atas dan kurva biru (JHL, maks ${_f(R.sondir.jhlMax, 1)} kg/cm) pada sumbu bawah pada garis kedalaman horizontal yang sama.`
        }
      ],
      b7_korelasi: {
        masukDari: [],
        keluarKe: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Menentukan target kedalaman pengeboran & verifikasi visual jenis lapisan' },
          { ujiId: '2.2', label: '2.2 SPT', nilai: 'Validasi silang profil kepadatan lapangan' },
          { ujiId: '3.9', label: '3.9 Direct Shear', nilai: 'Korelasi parameter kekuatan tanah untuk desain pondasi' }
        ]
      }
    }
  },

  {
    id: '2.2',
    tahap: 'tahap1',
    kode: '2.2',
    title: 'SPT (Standard Penetration Test)',
    subtitle: 'Uji penetrasi dinamis memakai palu 63,5 kg (jatuh bebas 76 cm) untuk memperoleh nilai N-SPT.',
    hasCalc: false,
    hasGraph: false,
    sampleType: 'In-Situ',
    statusLabel: 'Teori & Prosedur Saja',
    calcTab: null,
    graphCat: null,
    standards: ['SNI 4153:2008'],
    sources: {
      laprak: ['BAB 2.2 SPT.docx', 'laporan kelompok/2.2 SPT.docx', 'resume teodas guntur/BAB 2.2 SPT.docx'],
      module: [],
      missing: ['Tidak ada pengolahan data lab, form data angka, maupun grafik pada /laprak dan /module (sesuai lingkup materi 2.2).']
    },
    blocks: {
      b1_tujuan: `
        <p>Berdasarkan <code>BAB 2.2</code> dan <code>SNI 4153:2008</code>, <b>Standard Penetration Test (SPT)</b> dilakukan bersamaan dengan proses pengeboran tanah untuk:</p>
        <ul class="list-disc pl-5 mt-2 space-y-1">
          <li>Memperoleh parameter perlawanan penetrasi dinamis tanah di lapangan berupa <b>nilai pukulan N-SPT</b>.</li>
          <li>Mengidentifikasi jenis lapisan tanah, memperkirakan kerapatan relatif tanah pasir, konsistensi tanah lempung, hingga daya dukung pondasi dalam.</li>
          <li>Mengambil sampel tanah terganggu (melalui tabung belah <i>split barrel / split spoon sampler</i>) langsung dari dasar lubang bor untuk pemeriksaan identifikasi lebih lanjut.</li>
        </ul>`,
      b2_teori: `
        <p>Berbeda dari Sondir yang menekan konus secara pelan-pelan (statis), SPT menguji ketahanan tanah secara <b>dinamis (tumbukan)</b>. Di dasar lubang bor, tabung sampel belah (<i>split barrel</i>) dipukul masuk ke tanah menggunakan <b>palu standar seberat 63,5 kg</b> yang dijatuhkan bebas setinggi <b>76 cm (0,76 m)</b>.</p>
        <p class="mt-2">Penetrasi dibagi menjadi <b>3 tahap masing-masing 15 cm (total 45 cm)</b>:</p>
        <ul class="list-disc pl-5 mt-2 space-y-1">
          <li><b>15 cm pertama ($N_1$)</b>: disebut <i>seating drive</i> (penetrasi awal). Pukulan di tahap ini <b>TIDAK dihitung</b> dalam nilai N-SPT karena bagian dasar lubang bor umumnya sudah terganggu oleh alat bor atau runtuhan tanah.</li>
          <li><b>15 cm kedua ($N_2$) + 15 cm ketiga ($N_3$)</b>: penjumlahan pukulan untuk menembus <b>30 cm terakhir</b> inilah yang didefinisikan sebagai <b>nilai N-SPT ($N = N_2 + N_3$)</b>.</li>
        </ul>
        <p class="mt-2">Semakin besar nilai $N$, semakin padat atau keras lapisan tanah tersebut. Dalam literatur laporan kelompok (<i>Tandaju et al., 2019; Peck et al., 1974</i>), nilai N-SPT lapangan dapat bervariasi akibat efisiensi energi palu, kedalaman muka air tanah, dan jenis alat, sehingga untuk desain lanjutan perlu koreksi energi ($N_{60}$).</p>`,
      b3_alat_prosedur: {
        alat: [
          'Batang/stang bor (drill rod)',
          'Tabung sampel belah (split barrel / split spoon): diameter luar ± 50 mm, diameter dalam ± 38 mm, panjang 46–76 cm',
          'Penumbuk (hammer) berat 63,5 ± 1 kg',
          'Sistem penumbuk (drive rod guide assembly): batang peluncur & anvil dengan tinggi jatuh bebas 76 cm',
          'Kaki tiga (tripod), katrol, dan tali tambang'
        ],
        bahan: ['Lubang bor di lapangan (pada prosedur praktikum disiapkan lubang kedalaman awal 1,40 m).'],
        prosedur: [
          'Siapkan lubang hasil pengeboran pada kedalaman uji (1,40 m).',
          'Dirikan kaki tiga (tripod), pasang katrol dan tali penarik sebagai penopang hammer.',
          'Ikat hammer 63,5 kg pada tali dan masukkan batang bor + tabung split barrel ke dasar lubang bor.',
          'Tarik hammer hingga tinggi jatuh bebas tepat 76 cm lalu lepaskan sesuai aba-aba pengatur; catat jumlah pukulan untuk setiap interval 15 cm (total 3 interval = 45 cm).',
          'Jumlahkan pukulan pada 15 cm kedua dan ketiga sebagai output nilai N-SPT.',
          'Angkat tabung, buka belahannya, lalu ambil & simpan sampel tanah untuk identifikasi visual/lab.'
        ],
        rawanSalah: [
          '<b>Menghitung pukulan 15 cm pertama ($N_1$)</b> ke dalam nilai N-SPT → ini jebakan ujian klasik! Ingat: $N = N_2 + N_3$ (30 cm terakhir saja).',
          '<b>Tinggi jatuh palu kurang/lebih dari 76 cm</b> atau tali tertahan gesekan di katrol → energi tumbukan menyimpang sehingga nilai N tidak konsisten.',
          '<b>Salah mengira sampel dari split barrel sebagai UDS</b>: dinding split barrel tebal dan dipukul keras, sehingga sampel yang didapat termasuk <b>sampel terganggu (DS)</b> (di SNI 4153:2008 disebut sampel tanah terganggu).'
        ]
      },
      b4_form: {
        sampelAsal: 'Uji lapangan di dalam lubang bor; sekaligus menghasilkan sampel terganggu (DS) di dalam tabung split barrel.',
        kolomForm: [
          { simbol: 'Kedalaman', nama: 'Interval kedalaman uji', satuan: 'm', fungsi: 'Posisi dasar lubang bor saat uji dilakukan.' },
          { simbol: 'N1', nama: 'Jumlah pukulan 0–15 cm', satuan: 'pukulan', fungsi: 'Penetrasi awal (seating) — tidak dimasukkan ke N-SPT.' },
          { simbol: 'N2 & N3', nama: 'Pukulan 15–30 cm & 30–45 cm', satuan: 'pukulan', fungsi: 'Dijumlahkan menjadi nilai N-SPT (N = N2 + N3).' },
          { simbol: 'Deskripsi', nama: 'Jenis & warna contoh tanah', satuan: 'visual', fungsi: 'Identifikasi sampel dari split barrel.' }
        ],
        note: 'Form pencatatan angka & pengolahan data lab SPT tidak tersedia di sumber (/laprak maupun /module).'
      },
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'SPT dilaksanakan bersamaan di dalam lubang bor' }
        ],
        keluarKe: [
          { ujiId: '2.1', label: '2.1 Sondir (CPT)', nilai: 'Saling memvalidasi kepadatan & kedalaman tanah keras' },
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Memberi sampel DS tambahan untuk deskripsi lapisan & uji lab' }
        ]
      }
    }
  },

  {
    id: '2.3',
    tahap: 'tahap1',
    kode: '2.3',
    title: 'Vane Shear Test (Uji Geser Baling-Baling)',
    subtitle: 'Mengukur kuat geser tak terdrainase (cu) tanah lempung lunak langsung di lapangan menggunakan bilah baling-baling.',
    hasCalc: false,
    hasGraph: false,
    sampleType: 'In-Situ',
    statusLabel: 'Teori & Prosedur Saja',
    calcTab: null,
    graphCat: null,
    standards: ['ASTM D2573 (laprak 2.3)', 'SNI 3420:2016 (tertulis di laporan kelompok 2.3)'],
    sources: {
      laprak: ['BAB 2.3 VANE SHEAR.docx', 'laporan kelompok/2.3 Vane Shear..docx', 'resume teodas guntur/BAB 2.3 VANE SHEAR.docx'],
      module: [],
      missing: ['Data pembacaan torsi, pengolahan data lab, dan rumus analitis cu dari torsi T & dimensi bilah belum tersedia di sumber (/laprak maupun /module).']
    },
    blocks: {
      b1_tujuan: `
        <p>Berdasarkan <code>BAB 2.3</code>, tujuan percobaan <b>Vane Shear Test (VST)</b> adalah untuk menentukan <b>tahanan/kuat geser tanah kondisi tak terdrainase ($c_u$)</b> langsung di lapangan (<i>in-situ</i>), terutama pada <b>tanah lempung sangat lunak dan sensitif</b> berkadar air tinggi.</p>
        <p class="mt-2">Dalam proyek teknik sipil, parameter $c_u$ sangat penting untuk analisis stabilitas jangka pendek timbunan, dasar saluran, area rawa, daya dukung pondasi dangkal, dan stabilitas lereng pada tanah lempung lunak di mana pengambilan sampel utuh (UDS) untuk uji laboratorium sulit dilakukan tanpa merusak struktur tanah.</p>`,
      b2_teori: `
        <p>Pada tanah lempung lunak jenuh, ketika beban bekerja secara cepat, air pori belum sempat keluar (<b>kondisi tak terdrainase / <i>undrained</i></b>). Jika kita mengambil sampel lempung sangat lunak memakai tabung lalu membawanya ke lab, getaran dan pelepasan tekanan sering merusak kekuatannya.</p>
        <p class="mt-2"><b>Solusi Vane Shear</b>: Empat bilah logam tipis berbentuk baling-baling (<i>vane blades</i>) ditekan langsung masuk ke dalam tanah asli di dasar lubang bor, lalu diputar pada stang torsinya dengan <b>kecepatan putar konstan</b>. Tanah di sekitar keliling silinder baling-baling akan tergeser sampai runtuh. Torsi maksimum yang tercatat pada dial saat jarum berbalik berbanding langsung dengan kuat geser tak terdrainase ($c_u$).</p>
        <div class="mt-2 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
          <b>Catatan Kelengkapan Sumber:</b> Rumus analitis konversi Torsi maksimum ($T$) dan dimensi bilah ($D, H$) ke nilai $c_u$ serta form data angka <b>belum tersedia di sumber</b> (<code>/laprak</code> maupun <code>/module</code>).
        </div>`,
      b3_alat_prosedur: {
        alat: [
          'Alat Vane Shear (bilah logam 4 daun berbentuk baling-baling + batang pipa vane yang dapat disambung batang pengeboran)',
          'Stang puntir (torsi) yang dilengkapi dial torsi pembaca simpangan maksimum'
        ],
        bahan: ['Lapisan tanah kohesif lunak asli di lapangan (di dalam lubang bor/trial-pit).'],
        prosedur: [
          'Benamkan alat vane ke dalam lubang pada kedalaman tertentu (sambung pipa bila lubang dalam).',
          'Pasang stang torsi pada ujung batang vane shear di permukaan tanah.',
          'Putar stang torsi dengan kecepatan putaran yang konstan (seragam).',
          'Amati pergerakan jarum pada dial torsi dengan cermat.',
          'Catat nilai torsi maksimum tepat saat jarum dial berhenti naik dan mulai berbalik (menandakan keruntuhan geser tanah telah terjadi).'
        ],
        rawanSalah: [
          '<b>Kecepatan putar tidak konstan</b> (terlalu cepat atau tersendat) → memengaruhi respons tekanan air pori sehingga pembacaan torsi bias.',
          '<b>Gesekan berlebih pada batang stang atau kalibrasi dial torsi tidak tepat</b> (disebutkan di ASTM D2573 pada BAB 2.3) → torsi terbaca lebih besar dari kekuatan tanah sebenarnya.',
          '<b>Terlambat melihat titik balik jarum dial</b> → angka torsi puncak terlewat.'
        ]
      },
      b4_form: {
        sampelAsal: 'Uji lapangan langsung (In-Situ) tanpa membawa sampel ke lab, khusus untuk tanah kohesif lunak/jenuh.',
        kolomForm: [
          { simbol: 'Kedalaman', nama: 'Kedalaman benam vane', satuan: 'm', fungsi: 'Posisi pengujian lapisan lempung.' },
          { simbol: 'Bacaan Dial / Torsi', nama: 'Simpangan maksimum dial torsi', satuan: 'div / satuan torsi', fungsi: 'Nilai puncak saat jarum berbalik untuk memperoleh kuat geser tak terdrainase cu.' }
        ],
        note: 'Form pencatatan angka & pengolahan data Vane Shear belum tersedia di sumber (/laprak maupun /module).'
      },
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Memanfaatkan lubang bor / trial-pit untuk kedalaman uji vane' }
        ],
        keluarKe: [
          { ujiId: '3.8', label: '3.8 UCS', nilai: 'Pembanding kuat geser tak terdrainase ($c_u = \\frac{q_u}{2}$) lapangan vs laboratorium' },
          { ujiId: '3.10', label: '3.10 Triaksial (UU)', nilai: 'Validasi parameter undrained tanah lempung' }
        ]
      }
    }
  },

  {
    id: '2.4',
    tahap: 'tahap1',
    kode: '2.4',
    title: 'Sand Cone Test (Uji Kepadatan Lapangan)',
    subtitle: 'Mengukur berat isi kering lapangan (γd lap) dengan pasir Ottawa lalu mengecek derajat kepadatan ≥ 95% terhadap hasil Proctor lab.',
    hasCalc: true,
    hasGraph: false,
    sampleType: 'In-Situ',
    statusLabel: 'Ada Hitungan',
    calcTab: 'sandcone',
    graphCat: null,
    standards: ['SNI 2828:2011 (Form & Modul)', 'SNI 03-2828:1992, ASTM D-1556, AASHTO T 191 (Laprak)'],
    sources: {
      laprak: ['BAB 2.4 SAND CONE.docx', 'laporan kelompok/2.4 SAND CONE..docx', 'resume teodas guntur/BAB 2.4 SAND CONE.docx'],
      module: ['analisis data kesimpulan/2.4 Sand Cone.docx', 'Sheet SAND CONE (.xlsx)'],
      missing: ['Grafik tidak ada di sumber maupun Page Grafik (output berupa nilai kepadatan lapangan I %).']
    },
    blocks: {
      b1_tujuan: `
        <p>Uji <b>Sand Cone</b> (kerucut pasir) bertujuan menghitung <b>kepadatan (berat isi kering $\\gamma_{d\\text{ lap}}$) tanah di lapangan</b> setelah dipadatkan oleh alat berat (mesin gilas/<i>compactor</i>), khususnya pada pekerjaan timbunan badan jalan, lapis perkerasan, atau tanggul.</p>
        <p class="mt-2">Hasil kepadatan lapangan tersebut kemudian dibandingkan terhadap kepadatan kering maksimum dari laboratorium (<b>uji Pemadatan / Proctor 3.5</b>) untuk memastikan proyek telah mencapai <b>derajat kepadatan minimum $\\ge 95\\%$</b> sesuai <code>SNI 2828:2011</code>.</p>`,
      b2_teori: `
        <p>Untuk menghitung berat isi kering tanah $\\gamma_d = \\frac{W_{\\text{kering}}}{V_{\\text{lubang}}}$, kita butuh dua hal: <b>berat kering tanah galian ($W_d$)</b> dan <b>volume lubang galian ($V$)</b>.</p>
        <p class="mt-2">Masalahnya, dinding lubang yang digali dengan pahat di tanah tidak mungkin berbentuk silinder sempurna sehingga tidak bisa diukur akurat hanya dengan penggaris! Di sinilah trik cerdas <b>pasir Ottawa</b>:</p>
        <ul class="list-disc pl-5 mt-2 space-y-1.5">
          <li>Pasir Ottawa kering, bersih, dan bergradasi seragam (lolos saringan No. 20 tertahan No. 40 pada alat laprak, atau No. 10–200 menurut kutipan literatur) mengalir bebas seperti fluida sehingga mengisi penuh setiap lekuk lubang galian.</li>
          <li>Karena <b>berat isi pasir uji ($\\gamma_{\\text{sand}}$)</b> sudah dikalibrasi terlebih dahulu di laboratorium menggunakan tabung kalibrasi bervolume tetap, maka cukup dengan menimbang berapa gram pasir yang masuk ke dalam lubang (setelah dikurangi pasir yang tertinggal di kerucut alat), kita langsung tahu <b>volume lubang galian $G = \\frac{F}{\\gamma_{\\text{sand}}}$</b>!</li>
          <li>Sementara itu, tanah galian ditimbang basahnya lalu diambil sebagian untuk uji kadar air oven 24 jam agar didapat berat kering tanah galian $D = \\frac{B}{1 + w}$.</li>
        </ul>`,
      b3_alat_prosedur: {
        alat: [
          'Botol transparan isi ± 4 liter + corong kalibrasi pasir diameter 16,51 cm dengan keran pengatur',
          'Pelat dasar berlubang ukuran 30,48 × 30,48 cm dengan diameter lubang tengah 16,51 cm',
          'Tabung kalibrasi (untuk mengukur γ_sand dan pasir di kerucut)',
          'Pelat kaca datar (untuk kalibrasi berat pasir dalam kerucut)',
          'Pahat, palu, sekop, kuas, paku (4 buah untuk mengunci pelat), meteran, cawan, oven (110°C), timbangan'
        ],
        bahan: [
          'Pasir Ottawa kering bersih (lolos No. 20 tertahan No. 40), berat isi stabil',
          'Tanah timbunan/lapisan padat di lapangan (butiran maks 5 cm, kedalaman gali 10–15 cm)'
        ],
        prosedur: [
          '<b>Kalibrasi γ_sand &amp; Pasir Kerucut:</b> Timbang tabung kalibrasi kosong ($W_1$), isi penuh pasir ($W_2$), serta penuh air ($W_3$) untuk mendapat $\\gamma_{\\text{sand}}$. Isi botol+corong+pasir ($W_6$), balikkan di atas pelat kaca rata, buka keran hingga pasir mengisi kerucut, tutup keran, timbang sisa ($W_7$) → pasir dalam kerucut $A = W_6 - W_7$.',
          '<b>Penggalian di Lapangan:</b> Bersihkan &amp; ratakan lokasi uji, pasang pelat sand cone lalu paku keempat sudutnya agar tidak bergeser.',
          'Gali lubang tepat melalui lubang pelat sedalam ± 10–15 cm. Kumpulkan <b>seluruh</b> tanah galian (jangan ada yang terbuang!), masukkan ke wadah tertutup dan timbang beratnya ($W_{11} - W_{10}$).',
          'Ambil sebagian tanah galian ke cawan untuk uji kadar air ($W_{12}, W_{13}, W_{14}$ → oven 24 jam suhu 110°C).',
          '<b>Pengukuran Volume Lubang:</b> Timbang botol+corong+pasir penuh ($W_8$), balikkan tepat di atas lubang pelat, buka keran dan biarkan pasir mengalir sampai berhenti (jangan ada getaran!), tutup keran lalu timbang sisa ($W_9$).'
        ],
        rawanSalah: [
          '<b>Ada tanah galian yang tercecer</b> saat menyendok dari lubang → berat tanah $B$ mengecil sementara volume pasir $G$ tetap, akibatnya $\\gamma_{d\\text{ lap}}$ terbaca lebih kecil dari kenyataan.',
          '<b>Tanah di sekitar lokasi terinjak/bergetar</b> saat pasir mengalir → pasir Ottawa memadat di dalam lubang sehingga lebih banyak pasir masuk dan volume lubang seolah membesar.',
          '<b>Lupa mengonversi kadar air $C$ ke desimal</b> saat menghitung $D = \\frac{B}{1 + C}$! Jika $C = 17{,}33\\%$, masukkan $0{,}1733$ (bukan $17{,}33$)!',
          '<b>Lupa mengurangi pasir pengisi kerucut ($A = W_6 - W_7$)</b> dari total pasir yang keluar ($E = W_8 - W_9$).'
        ]
      },
      b4_form: {
        sampelAsal: 'Uji lapangan in-situ (tanah galian terganggu dari lubang uji dipakai untuk menimbang massa galian & kadar air lapangan). Catatan: di Page Perhitungan, input Sand Cone <b>tetap</b> (tidak ditambah +Δ NIM).',
        kolomForm: [
          { simbol: 'W1, W2, W3', nama: 'Tabung kalibrasi kosong, + pasir, + air', satuan: 'g', fungsi: 'Menghitung berat isi pasir Ottawa $\\gamma_{\\text{sand}} = \\frac{W_2 - W_1}{W_3 - W_1}$.' },
          { simbol: 'W6, W7', nama: 'Botol+corong+pasir sebelum & sesudah di atas kaca', satuan: 'g', fungsi: 'Mencari berat pasir pengisi ruang kerucut saja (A = W6 − W7).' },
          { simbol: 'W8, W9', nama: 'Botol+corong+pasir sebelum & sesudah di atas lubang', satuan: 'g', fungsi: 'Total pasir yang keluar mengisi lubang + kerucut (E = W8 − W9).' },
          { simbol: 'W10, W11', nama: 'Berat wadah kosong & wadah + tanah galian', satuan: 'g', fungsi: 'Berat tanah basah total dari lubang (B = W11 − W10).' },
          { simbol: 'W12, W13, W14', nama: 'Cawan, cawan+tanah basah, cawan+tanah kering', satuan: 'g', fungsi: 'Menentukan kadar air tanah galian (C).' },
          { simbol: 'γd lab', nama: 'Berat isi kering maksimum laboratorium', satuan: 'g/cm³', fungsi: 'Nilai acuan dari laboratorium (1,620 g/cm³ pada form) untuk derajat kepadatan I.' }
        ],
        note: 'Pada Page Perhitungan, Sand Cone bertanda badge "Tetap" sehingga angkanya identik untuk semua NIM.'
      },
      b5_perhitungan: (R) => {
        const s = R.sandCone;
        return {
          formulas: [
            { nama: '1. Berat Pasir dalam Kerucut (A)', latex: 'A = W_6 - W_7', asalVariabel: ['$W_6, W_7$: berat botol+corong+pasir sebelum &amp; sesudah dituang di atas pelat kaca (kalibrasi lab)'] },
            { nama: '2. Berat Tanah Galian Basah (B)', latex: 'B = W_{11} - W_{10}', asalVariabel: ['$W_{10}, W_{11}$: wadah kosong dan wadah + seluruh tanah galian lapangan'] },
            { nama: '3. Kadar Air Tanah Galian (C)', latex: 'C = \\frac{W_{13} - W_{14}}{W_{14} - W_{12}} \\times 100\\%', asalVariabel: ['$W_{12}, W_{13}, W_{14}$: cawan kosong, cawan+basah, dan cawan+kering oven 24 jam'] },
            { nama: '4. Berat Kering Tanah Galian (D)', latex: 'D = \\frac{B}{1 + C_{\\text{desimal}}}', asalVariabel: ['$B$: hasil langkah 2; $C_{\\text{desimal}} = C/100$ dari langkah 3'] },
            { nama: '5–6. Berat Pasir dalam Lubang (F)', latex: 'E = W_8 - W_9, \\qquad F = E - A', asalVariabel: ['$E$: total pasir keluar di lubang+kerucut; $A$: pasir di kerucut (langkah 1)'] },
            { nama: '7. Volume Lubang Galian (G)', latex: 'G = \\frac{F}{\\gamma_{\\text{sand}}}, \\quad \\gamma_{\\text{sand}} = \\frac{W_2 - W_1}{W_3 - W_1}', asalVariabel: ['$\\gamma_{\\text{sand}}$ dihitung dari tabung kalibrasi ($W_1, W_2, W_3$); $\\rho_{\\text{air}} \\approx 1\\text{ g/cm}^3$'] },
            { nama: '8–9. Kepadatan Kering (H) & Derajat Kepadatan (I)', latex: 'H = \\gamma_{d\\text{ lap}} = \\frac{D}{G}, \\qquad I = \\frac{\\gamma_{d\\text{ lap}}}{\\gamma_{d\\text{ lab}}} \\times 100\\%', asalVariabel: ['$D$ dari langkah 4, $G$ dari langkah 7, $\\gamma_{d\\text{ lab}} = 1{,}620\\text{ g/cm}^3$ dari acuan form'] }
          ],
          contohSubstitusiHtml: `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div class="font-bold text-slate-900 mb-1">Ringkasan Hasil 1:1 di Page Perhitungan (Tetap untuk semua NIM):</div>
              <div>• $\\gamma_{\\text{sand}} = \\frac{4012 - 1240}{3222 - 1240} = \\frac{2772}{1982} =$ <b>${_f(s.ysand, 3)} g/cm³</b></div>
              <div>• $A = 6000 - 4382 =$ <b>${_f(s.A, 0)} g</b> • $B = 2779 - 11 =$ <b>${_f(s.B, 0)} g</b></div>
              <div>• $C = \\frac{114{,}6 - 99{,}3}{99{,}3 - 11} \\times 100\\% =$ <b>${_f(s.C, 2)}%</b> ($0{,}1733$)</div>
              <div>• $D = \\frac{2768}{1 + 0{,}1733} =$ <b>${_f(s.D, 3)} g</b></div>
              <div>• $E = 6000 - 2255 = ${_f(s.E, 0)}\\text{ g} \\Rightarrow F = 3745 - 1618 =$ <b>${_f(s.F, 0)} g</b></div>
              <div>• $G = \\frac{2127}{${_f(s.ysand, 3)}} =$ <b>${_f(s.G, 3)} cm³</b></div>
              <div>• $H = \\gamma_{d\\text{ lap}} = \\frac{${_f(s.D, 3)}}{${_f(s.G, 3)}} =$ <b>${_f(s.H, 3)} g/cm³</b></div>
              <div>• $I = \\frac{${_f(s.H, 3)}}{${_f(s.gdLab, 3)}} \\times 100\\% =$ <b class="text-emerald-700">${_f(s.I, 2)}%</b></div>
            </div>`,
          maknaHasil: [
            `Derajat kepadatan lapangan diperoleh sebesar <b>${_f(s.I, 2)}%</b> dengan berat isi kering lapangan <b>${_f(s.H, 3)} g/cm³</b>.`,
            'Karena <code>SNI 2828:2011</code> mensyaratkan derajat kepadatan lapangan minimal <b>95%</b>, hasil <b>95,76% ≥ 95%</b> membuktikan pemadatan tanah di lapangan <b>telah memenuhi syarat</b> (tidak perlu digilas ulang).'
          ]
        };
      },
      b6_grafik: () => [], // Explicitly no graph in source/Page Grafik
      b7_korelasi: {
        masukDari: [
          { ujiId: '3.1.1', label: '3.1.1 Kadar Air', nilai: 'Prinsip pengeringan oven untuk C (w galian)' },
          { ujiId: '3.5', label: '3.5 Pemadatan (Proctor)', nilai: 'Memberikan acuan γd lab (1,620 g/cm³ pada form) sebagai penyebut derajat kepadatan' }
        ],
        keluarKe: [
          { ujiId: '3.6', label: '3.6 CBR', nilai: 'Memastikan subgrade/timbunan lapangan mencapai target kepadatan desain' }
        ]
      }
    }
  },

  {
    id: '2.5',
    tahap: 'tahap1',
    kode: '2.5',
    title: 'Boring and Sampling (Jembatan Utama Lapangan → Lab)',
    subtitle: 'Pengeboran tangan (hand auger), pencatatan Boring Log UNJA, serta beda sampel DS dan UDS untuk seluruh uji BAB III.',
    hasCalc: false,
    hasGraph: false,
    isBoringBridge: true,
    sampleType: 'DS & UDS',
    statusLabel: 'Jembatan DS & UDS',
    calcTab: null,
    graphCat: null,
    standards: ['SNI 19-3964:1994', 'SNI 2436:2008'],
    sources: {
      laprak: ['BAB 2.5 BORING AND SAMPLING.docx', 'laporan kelompok/2.5 BORING AND SAMPLING..docx', 'resume teodas guntur/BAB 2.5 BORING AND SAMPLING.docx'],
      module: ['analisis data kesimpulan/2.5 Boring and Sampling.docx', 'WhatsApp Image 2026-12-15 at 3.28.49 PM.jpeg (Foto Form Boring Log UNJA)'],
      missing: ['Tidak ada sheet perhitungan angka pada Excel/Page Perhitungan (output berupa Boring Log & sampel DS/UDS).']
    },
    blocks: {
      b1_tujuan: `
        <p><b>Boring and Sampling</b> adalah <b>jembatan paling krusial</b> antara investigasi lapangan (BAB II) dan seluruh pengujian laboratorium (BAB III). Sesuai <code>BAB 2.5</code>, tujuannya adalah:</p>
        <ul class="list-disc pl-5 mt-2 space-y-1">
          <li>Membuat lubang bor (<i>boring</i>) untuk mengetahui kondisi lapisan, warna, ukuran butiran, dan ketebalan tiap lapisan tanah secara visual (dituangkan ke dalam <b>Boring Log</b>).</li>
          <li>Mengambil dua jenis contoh tanah pada kedalaman tertentu (<i>sampling</i>): <b>Tanah Terganggu (DS / Disturbed Sample)</b> dan <b>Tanah Tak Terganggu (UDS / Undisturbed Sample)</b> untuk diuji di laboratorium.</li>
        </ul>`,
      b2_teori: `
        <p>Mengapa tidak semua uji laboratorium memakai satu jenis sampel saja? Karena ada sifat tanah yang bergantung hanya pada <b>komposisi mineralnya</b>, dan ada sifat yang bergantung pada <b>susunan/struktur alami antarpartikelnya</b>:</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
            <div class="font-bold text-amber-900 text-sm mb-1">1. DS — Disturbed Sample (Tanah Terganggu)</div>
            <p class="text-xs text-slate-700 leading-relaxed">Diambil langsung dari mata bor <i>iwan auger</i> lalu dimasukkan ke kantong plastik berlabel. Struktur alaminya sudah hancur/teraduk, namun <b>komposisi ukuran butiran dan sifat plastisitas mineralnya masih sama dengan aslinya</b>. Cocok untuk uji yang memang harus menjemur, menumbuk, mengayak, atau mencetak ulang tanah.</p>
          </div>
          <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
            <div class="font-bold text-emerald-900 text-sm mb-1">2. UDS — Undisturbed Sample (Tanah Tak Terganggu)</div>
            <p class="text-xs text-slate-700 leading-relaxed">Diambil menggunakan <b>tabung silinder berdinding tipis berujung tajam (Tabung Shelby, Ø 6,8 cm, panjang ± 40 cm)</b> yang ditekan perlahan ke dasar lubang bor hingga terisi ≥ 60%, lalu kedua ujungnya diratakan dan ditutup rapat plastik/parafin agar kadar air alami &amp; struktur aslinya terjaga. Wajib untuk uji <b>kekuatan geser, daya dukung, dan pemampatan (konsolidasi)</b>.</p>
          </div>
        </div>`,
      b3_alat_prosedur: {
        alat: [
          'Mata bor Iwan Auger & pipa-pipa bor panjang 1 m yang dapat disambung',
          'Tabung silinder Shelby (diameter 6,8 cm, panjang ± 40 cm, dinding tipis ujung tajam) + stick apparatus',
          'Satu set stang bor, kunci pipa, kunci T dan stang pemutar, hammer (palu)',
          'Kantong plastik, karet pengikat, stiker label (dan parafin pada prosedur literatur)'
        ],
        bahan: ['Lapisan tanah lokasi pengujian Universitas Jambi (pengeboran hingga kedalaman 1,50–2,00 m).'],
        prosedur: [
          'Bersihkan area pengeboran; olesi ulir pipa dengan oli sebagai pelumas, pasang mata bor Iwan Auger dan kunci pipa sebagai pijakan.',
          'Putar stang bor searah jarum jam (dapat dibantu pemberat badan di atas kunci/stang) hingga mata bor penuh tanah, lalu tarik ke atas.',
          'Catat warna, jenis, dan tekstur tanah per interval kedalaman (pada Boring Log UNJA setiap <b>0,15 m</b> hingga <b>1,50 m</b>) dan masukkan tanah dari auger ke plastik berlabel sebagai <b>Disturbed Sample (DS)</b>.',
          'Setelah mencapai kedalaman target lapisan lempung (pada kedalaman <b>1,05–1,50 m</b> di Boring Log / 1,00–1,50 m di laprak kelompok / 2 m di laprak individu), bersihkan lubang dari runtuhan lepas.',
          'Lepas mata bor auger dan ganti dengan <b>Tabung Shelby</b>. Tekan perlahan ke dalam tanah hingga ± 45 cm (minimal 60% isi tabung; jika keras baru dipukul ringan dengan martil beralas besi).',
          'Putar stang berlawanan/lepas dari dasar tanah, angkat perlahan ke permukaan, ratakan kedua ujung tanah, lalu bungkus plastik &amp; ikat karet rapat (hindari benturan dan sinar matahari langsung) sebagai <b>Undisturbed Sample (UDS)</b>.'
        ],
        rawanSalah: [
          '<b>Tabung Shelby dipukul keras padahal masih bisa ditekan</b> → dinding sample terkompresi/rusak sehingga UDS berubah menjadi terganggu!',
          '<b>Lupa menutup rapat kedua ujung tabung Shelby</b> atau terkena panas matahari → air pori menguap sehingga uji Kadar Air TT (3.1.1) dan Konsolidasi (3.7) tidak lagi mencerminkan kondisi asli.',
          '<b>Tertukar antara DS dan UDS saat memasukkan ke uji lab</b> → misalnya memakai DS untuk Konsolidasi atau UCS akan menghancurkan akurasi parameter mekanis asli.'
        ]
      },
      b4_form: {
        sampelAsal: 'Menghasilkan Form Boring Log (pencatatan lapangan tiap 0,15 m pada foto form UNJA) serta kantong DS dan tabung Shelby UDS.',
        kolomForm: [
          { simbol: 'Depth (m)', nama: 'Kedalaman interval', satuan: 'm', fungsi: 'Pada foto Boring Log UNJA dicatat per 0,15 m: 0,00–0,15 s/d 1,35–1,50 m.' },
          { simbol: 'Thick (m)', nama: 'Tebal lapisan/kumulatif', satuan: 'm', fungsi: 'Mencatat posisi kedalaman bawah segmen (0,15; 0,30; ...; 1,50 m).' },
          { simbol: 'Log', nama: 'Simbol grafis lapisan', satuan: 'arsiran warna', fungsi: 'Representasi visual profil stratigrafi.' },
          { simbol: 'Soil Description', nama: 'Warna & ukuran butir', satuan: 'teks', fungsi: 'Contoh di form: coklat tua berpasir → kuning berbutir kasar → merah oranye berbutir halus.' },
          { simbol: 'Sample / GWL', nama: 'Posisi sampel & muka air tanah', satuan: 'kode', fungsi: 'Menandai kedalaman ambil DS/UDS & tinggi muka air tanah (GWL).' },
          { simbol: 'Remarks', nama: 'Klasifikasi visual lapangan', satuan: 'teks', fungsi: 'Lempung berpasir (0,00–1,05 m) dan Lempung (1,05–1,50 m).' }
        ],
        note: 'Foto Boring Log UNJA di /module memperlihatkan perubahan lapisan di 1,05 m dari lempung berpasir (0,00–1,05 m) ke lempung berbutir halus (1,05–1,50 m), selaras dengan <code>module 2.5</code>.'
      },
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.1', label: '2.1 Sondir', nilai: 'Menjadi acuan awal perkiraan kedalaman lapisan tanah' },
          { ujiId: '2.2', label: '2.2 SPT', nilai: 'Dilakukan di lubang bor & menghasilkan DS tambahan' }
        ],
        keluarKe: [
          { ujiId: '3.1.1', label: '3.1.1 Kadar Air (DS & UDS)', nilai: 'Mengukur w alami UDS vs DS' },
          { ujiId: '3.1.2', label: '3.1.2 Berat Spesifik (DS & UDS)', nilai: 'Pikno A (UDS) & Pikno B (DS)' },
          { ujiId: '3.2.1', label: '3.2.1–3.2.3 Atterberg (DS)', nilai: 'LL, PL, SL dari tanah lolos No. 40' },
          { ujiId: '3.3.1', label: '3.3.1–3.4 Butiran & Klasifikasi (DS)', nilai: 'Ansar, Hidrometer, AASHTO/USCS' },
          { ujiId: '3.5', label: '3.5–3.6 Pemadatan & CBR (DS)', nilai: 'Dicetak ulang dari DS' },
          { ujiId: '3.7', label: '3.7–3.10 Mekanika (UDS)', nilai: 'Konsolidasi, UCS, Direct Shear, Triaksial wajib UDS' },
          { ujiId: '3.11', label: '3.11 Permeabilitas (DS cetak ulang)', nilai: 'Sampel 200 g lolos No. 20 di lab' }
        ]
      }
    }
  },

  // ========================================================================
  // TAHAP 2 — BAB III: INDEKS PROPERTIES & KONSISTENSI
  // ========================================================================
  {
    id: '3.1.1',
    tahap: 'tahap2',
    kode: '3.1.1',
    title: 'Pemeriksaan Kadar Air (Water Content Test)',
    subtitle: 'Menentukan persentase berat air terhadap berat butiran kering tanah (w) menggunakan metode pengeringan oven 24 jam.',
    hasCalc: true,
    hasGraph: false,
    sampleType: 'DS & UDS',
    statusLabel: 'Ada Hitungan',
    calcTab: 'kadarair',
    graphCat: null,
    standards: ['SNI 1965:2008', 'ASTM D2216-71'],
    sources: {
      laprak: ['BAB 3.1.1 KADAR AIR.docx', 'laporan kelompok/BAB 3 3.1.1 KADAR AIR.docx', 'resume teodas guntur/BAB 3.1.1 KADAR AIR.docx'],
      module: ['analisis data kesimpulan/3.1.1 Pemeriksaan Kadar Air (Water Content Test).docx', 'Sheet KADAR AIR TT & KADAR AIR TG (.xlsx)'],
      missing: ['Tidak ada grafik di sumber & Page Grafik.']
    },
    blocks: {
      b1_tujuan: `
        <p>Pemeriksaan kadar air bertujuan menentukan <b>kadar air tanah ($w$)</b>, yaitu perbandingan berat air yang terkandung di dalam pori tanah terhadap berat butiran tanah kering setelah dioven, yang dinyatakan dalam persen (%).</p>
        <p class="mt-2">Di proyek teknik sipil, kadar air menentukan apakah tanah di lapangan sedang sangat jenuh, lembap, atau kering, memprediksi potensi kembang-susut lempung ekspansif (seperti mineral montmorillonit yang mengembang saat basah dan retak saat menyusut), serta menjadi input wajib hampir semua uji lanjutan (Sand Cone, Pemadatan, CBR, Konsolidasi).</p>`,
      b2_teori: `
        <p>Tanah tersusun atas <b>3 fase</b>: butiran padat (<i>solid</i>), air (<i>water</i>), dan udara (<i>air</i>). Saat dipanaskan dalam oven pada suhu <b>105–110°C selama 24 jam</b>, air bebas di dalam pori menguap hingga habis, sedangkan butiran mineral padatnya tetap utuh dan tidak ikut terbakar.</p>
        <p class="mt-2"><b>Mengapa pembaginya Berat Tanah Kering ($W_{\\text{kering}}$), bukan Berat Tanah Basah ($W_{\\text{basah}}$)?</b><br/>
        Karena berat air di tanah terus berubah mengikuti cuaca/musim (hujan atau kemarau), sedangkan <b>berat butiran padat kering adalah konstan</b> sebagai patokan tetap! Itu sebabnya pada tanah jenuh berpori sangat besar, nilai kadar air geoteknik $w$ bisa melebihi 100% — karena berat air di porinya lebih besar daripada berat butiran padatnya.</p>`,
      b3_alat_prosedur: {
        alat: [
          'Oven pengering dengan pengatur suhu (110 ± 5)°C',
          'Cawan aluminium kecil bertutup kedap dan tahan karat (masing-masing 3 cawan untuk TT dan TG)',
          'Timbangan ketelitian tinggi',
          'Extruder (untuk mengeluarkan contoh UDS dari tabung Shelby)'
        ],
        bahan: ['Sampel Tanah Tak Terganggu (UDS) dan Sampel Tanah Terganggu (DS) dari Boring & Sampling (2.5).'],
        prosedur: [
          'Siapkan 3 cawan untuk UDS dan 3 cawan untuk DS, bersihkan lalu timbang berat cawan kosong ($W_3$) dan beri label.',
          'Masukkan sampel tanah basah ke masing-masing cawan, segera timbang berat cawan + tanah basah ($W_1$) agar air tidak menguap di udara.',
          'Masukkan seluruh cawan ke dalam oven pada suhu ± 110°C selama 24 jam hingga massa konstan.',
          'Keluarkan dari oven, dinginkan (agar tidak merusak timbangan & menghindari arus konveksi udara panas), lalu timbang berat cawan + tanah kering ($W_2$).'
        ],
        rawanSalah: [
          '<b>Menukar posisi simbol $W_1, W_2, W_3$ di rumus!</b> Perhatikan: di <i>laprak BAB 3.1.1</i> ada salah ketik penyebut $(W_3 - W_2)$, padahal di <i>Page Perhitungan</i> &amp; form lab yang benar adalah: $W_1 = \\text{cawan+basah}$, $W_2 = \\text{cawan+kering}$, $W_3 = \\text{cawan kosong}$, sehingga $w = \\frac{W_1 - W_2}{W_2 - W_3} \\times 100\\%$. Selalu ingat logikanya: <b>Berat Air dibagi Berat Tanah Kering</b>!',
          '<b>Lupa menimbang cawan kosong terlebih dahulu</b> atau menimbang cawan dalam keadaan masih sangat panas dari oven.',
          '<b>Menunda penimbangan $W_1$</b> pada suhu ruangan ber-AC/angin → kadar air alami menguap.'
        ]
      },
      b4_form: {
        sampelAsal: 'Menguji <b>keduanya</b>: 3 cawan Tanah Tak Terganggu (<b>UDS</b> dari tabung Shelby) dan 3 cawan Tanah Terganggu (<b>DS</b> dari plastik auger). Input $W_1$ &amp; $W_2$ ditambah +Δ NIM.',
        kolomForm: [
          { simbol: 'W1', nama: 'Berat Cawan + Tanah Basah', satuan: 'gram', fungsi: 'Penimbangan sebelum masuk oven (+Δ NIM).' },
          { simbol: 'W2', nama: 'Berat Cawan + Tanah Kering', satuan: 'gram', fungsi: 'Penimbangan setelah dioven 24 jam (+Δ NIM).' },
          { simbol: 'W3', nama: 'Berat Cawan Kosong', satuan: 'gram', fungsi: 'Acuan pengurang agar hanya berat tanah murni yang dihitung.' },
          { simbol: 'W1 − W2', nama: 'Berat Air (Ww)', satuan: 'gram', fungsi: 'Massa air yang menguap selama pengovenan.' },
          { simbol: 'W2 − W3', nama: 'Berat Tanah Kering (Ws)', satuan: 'gram', fungsi: 'Massa butiran padat murni.' },
          { simbol: 'w', nama: 'Kadar Air', satuan: '%', fungsi: 'Perbandingan (Berat Air / Berat Tanah Kering) × 100%, dirata-rata dari 3 cawan.' }
        ],
        note: 'Karena pada hitungannya $W_1$ dan $W_2$ sama-sama ditambah $+\\Delta$, maka selisih $(W_1 - W_2)$ tetap sama, tetapi penyebut $(W_2 - W_3)$ naik sebesar $+\\Delta$, sehingga persentase kadar air sedikit turun saat $\\Delta$ membesar.'
      },
      b5_perhitungan: (R) => {
        const tt1 = R.kadarAir.tt.rows[0];
        const tg1 = R.kadarAir.tg.rows[0];
        return {
          formulas: [
            { nama: '1. Berat Air', latex: 'W_{\\text{air}} = W_1 - W_2', asalVariabel: ['$W_1$: cawan+tanah basah (form); $W_2$: cawan+tanah kering (form)'] },
            { nama: '2. Berat Tanah Kering', latex: 'W_{\\text{kering}} = W_2 - W_3', asalVariabel: ['$W_2$: cawan+tanah kering; $W_3$: berat cawan kosong (form)'] },
            { nama: '3. Kadar Air (w)', latex: 'w = \\frac{W_1 - W_2}{W_2 - W_3} \\times 100\\%', asalVariabel: ['Dihitung per cawan lalu dirata-ratakan dari 3 cawan untuk masing-masing jenis sampel (TT dan TG)'] }
          ],
          contohSubstitusiHtml: `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div class="font-bold text-slate-900">Contoh Tanah Tak Terganggu (UDS) — Cawan 1</div>
                <div>$W_1 = ${_f(tt1.w1, 2)}\\text{ g}$, $W_2 = ${_f(tt1.w2, 2)}\\text{ g}$, $W_3 = ${_f(tt1.w3, 1)}\\text{ g}$</div>
                <div>Berat air = ${_f(tt1.w1, 2)} − ${_f(tt1.w2, 2)} = <b>${_f(tt1.wAir, 2)} g</b></div>
                <div>Berat kering = ${_f(tt1.w2, 2)} − ${_f(tt1.w3, 1)} = <b>${_f(tt1.wKering, 2)} g</b></div>
                <div>$w_1 = \\frac{${_f(tt1.wAir, 2)}}{${_f(tt1.wKering, 2)}} \\times 100\\% =$ <b>${_f(tt1.w, 2)}%</b></div>
                <div class="pt-1 border-t border-slate-200">Rata-rata 3 cawan UDS (TT): <b class="text-blue-700">${_f(R.kadarAir.tt.avg, 2)}%</b></div>
              </div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div class="font-bold text-slate-900">Contoh Tanah Terganggu (DS) — Cawan 1</div>
                <div>$W_1 = ${_f(tg1.w1, 2)}\\text{ g}$, $W_2 = ${_f(tg1.w2, 2)}\\text{ g}$, $W_3 = ${_f(tg1.w3, 1)}\\text{ g}$</div>
                <div>Berat air = ${_f(tg1.w1, 2)} − ${_f(tg1.w2, 2)} = <b>${_f(tg1.wAir, 2)} g</b></div>
                <div>Berat kering = ${_f(tg1.w2, 2)} − ${_f(tg1.w3, 1)} = <b>${_f(tg1.wKering, 2)} g</b></div>
                <div>$w_1 = \\frac{${_f(tg1.wAir, 2)}}{${_f(tg1.wKering, 2)}} \\times 100\\% =$ <b>${_f(tg1.w, 2)}%</b></div>
                <div class="pt-1 border-t border-slate-200">Rata-rata 3 cawan DS (TG): <b class="text-blue-700">${_f(R.kadarAir.tg.avg, 2)}%</b></div>
              </div>
            </div>`,
          maknaHasil: [
            `Pada Δ = +${_f(R.delta, 2)}, kadar air rata-rata <b>UDS (TT) = ${_f(R.kadarAir.tt.avg, 2)}%</b> jauh lebih tinggi dibanding <b>DS (TG) = ${_f(R.kadarAir.tg.avg, 2)}%</b>.`,
            'Ini masuk akal secara fisik: UDS diambil dari kedalaman lebih dalam (lapisan lempung jenuh 1,05–1,50 m yang tersegel rapat di tabung Shelby sehingga kelembapan aslinya terjaga), sedangkan DS berasal dari galian dangkal/kantong plastik yang lebih mudah kehilangan kelembapan.'
          ]
        };
      },
      b6_grafik: () => [],
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Menyediakan sampel UDS (Tabung Shelby) & DS (kantong)' }
        ],
        keluarKe: [
          { ujiId: '2.4', label: '2.4 Sand Cone', nilai: 'Menentukan kadar air galian C untuk berat kering D' },
          { ujiId: '3.2.1', label: '3.2.1 & 3.2.2 Atterberg', nilai: 'Setiap titik LL & PL dihitung memakai rumus kadar air' },
          { ujiId: '3.5', label: '3.5 Pemadatan', nilai: 'Menghitung w pada 5 titik pemadatan' },
          { ujiId: '3.6', label: '3.6 CBR', nilai: 'Menghitung w sebelum & sesudah uji penetrasi' },
          { ujiId: '3.7', label: '3.7 Konsolidasi', nilai: 'w0 awal menentukan Wk, e0, dan derajat kejenuhan Sr' }
        ]
      }
    }
  },

  {
    id: '3.1.2',
    tahap: 'tahap2',
    kode: '3.1.2',
    title: 'Pemeriksaan Berat Spesifik (Specific Gravity Test / Gs)',
    subtitle: 'Menentukan perbandingan berat jenis butiran padat tanah terhadap berat air suling menggunakan piknometer.',
    hasCalc: true,
    hasGraph: false,
    sampleType: 'DS & UDS',
    statusLabel: 'Ada Hitungan',
    calcTab: 'beratspec',
    graphCat: null,
    standards: ['SNI 1964:2008', 'ASTM D854'],
    sources: {
      laprak: ['BAB 3.1.2 BERAT JENIS.docx', 'laporan kelompok/3.1.2 BERAT JENIS..docx', 'resume teodas guntur/BAB 3.1.2 BERAT JENIS.docx'],
      module: ['analisis data kesimpulan/3.1.2 Pemeriksaan Berat Spesifik (Specific Gravity Test).docx', 'Sheet BERAT SPESIFIK TT & TG (.xlsx)'],
      missing: ['Tidak ada grafik di sumber & Page Grafik.']
    },
    blocks: {
      b1_tujuan: `
        <p>Pemeriksaan berat spesifik bertujuan mendapatkan nilai <b><i>Specific Gravity</i> ($G_s$)</b> dari butiran padat tanah (sampel lolos saringan No. 10 / No. 4), yaitu perbandingan antara berat isi butiran padat tanah dan berat isi air suling pada suhu acuan yang sama.</p>
        <p class="mt-2">Nilai $G_s$ sangat penting dalam mekanika tanah untuk mengetahui dominasi mineral penyusun tanah, menghitung hubungan fase (angka pori $e$, porositas $n$, derajat kejenuhan $S_r$), menentukan laju pengendapan butir halus di uji <b>Hidrometer</b>, serta menggambar kurva batas jenuh 100% (<i>Zero Air Void</i>) di uji <b>Pemadatan</b>.</p>`,
      b2_teori: `
        <p>Mengukur volume butiran tanah halus yang jumlahnya jutaan butir tentu tidak mungkin dengan penggaris. Oleh karena itu, digunakan <b>prinsip Archimedes</b> di dalam labu piknometer bervolume tetap:</p>
        <ol class="list-decimal pl-5 mt-2 space-y-1.5">
          <li>Jika piknometer diisi penuh air saja, berat air pengisi penuh itu adalah $(W_4 - W_1)$.</li>
          <li>Jika ke dalam piknometer dimasukkan tanah kering seberat $(W_2 - W_1)$, lalu sisa ruangnya diisi air sampai tanda batas penuh yang sama ($W_3$), maka berat air yang tertampung sekarang adalah $(W_3 - W_2)$.</li>
          <li>Selisihnya, yaitu <b>$(W_4 - W_1) - (W_3 - W_2)$</b>, tepat sama dengan <b>berat air yang volumenya terdesak (digantikan) oleh butiran tanah</b>!</li>
          <li>Karena $\\rho_{\\text{air}} \\approx 1\\text{ g/cm}^3$, berat air yang terdesak langsung merepresentasikan volume butiran tanah pada suhu uji $T$, sehingga $G_s = \\frac{\\text{Berat Tanah}}{\\text{Berat Air Terdesak}}$ (lalu dikalikan koreksi massa jenis air suhu $T$ terhadap suhu standar lab $27{,}5^\\circ\\text{C}$).</li>
        </ol>`,
      b3_alat_prosedur: {
        alat: [
          'Piknometer (A untuk tanah tak terganggu, B untuk tanah terganggu)',
          'Saringan No. 10 (lubang 2,00 mm), penumbuk, timbangan presisi, oven',
          'Hot plate (untuk mendidihkan air & mengeluarkan gelembung udara), bak perendam pendingin'
        ],
        bahan: ['Air suling (akuades)', 'Sampel tanah kering oven yang sudah dihaluskan & lolos saringan (TT/UDS & TG/DS).'],
        prosedur: [
          'Keringkan tanah 24 jam di oven, tumbuk halus dan saring.',
          'Timbang piknometer bersih kosong + tutup ($W_1$). Masukkan sampel tanah kering ke piknometer lalu timbang ($W_2$).',
          'Tambahkan air suling hingga 2/3 tinggi piknometer.',
          'Panaskan di atas <i>hot plate</i> sampai mendidih (± 10 menit) agar seluruh gelembung udara yang terjebak di sela butiran keluar (ini tahap paling krusial!).',
          'Dinginkan piknometer dengan merendamnya di wadah air (selama 24 jam / hingga suhu konstan, mis. $27^\\circ\\text{C}$), tambahkan air suling hingga penuh tepat tanda batas, keringkan bagian luar lalu timbang ($W_3$).',
          'Kosongkan &amp; cuci piknometer, isi penuh dengan air suling saja pada suhu yang sama, keringkan luar lalu timbang ($W_4$).'
        ],
        rawanSalah: [
          '<b>Masih ada gelembung udara terperangkap</b> karena kurang lama dididihkan/digoyang → volume udara ikut menggantikan air, membuat $W_3$ terlalu ringan dan $G_s$ terbaca lebih kecil dari aslinya!',
          '<b>Bagian luar piknometer masih basah atau suhu air tidak seragam</b> saat menimbang $W_3$ dan $W_4$ → mengacaukan selisih massa yang kecil.',
          '<b>Salah ketik pembilang di naskah BAB 3.1.2 laprak</b>: di Word tertulis $W_2 - W_3$, sedangkan yang benar sesuai fisik &amp; <i>Page Perhitungan</i> adalah <b>$W_2 - W_1$</b> (berat tanah kering = pikno+tanah minus pikno kosong).'
        ]
      },
      b4_form: {
        sampelAsal: 'Menguji <b>keduanya</b>: Piknometer A memakai Tanah Tak Terganggu (<b>UDS</b>) dan Piknometer B memakai Tanah Terganggu (<b>DS</b>). Input $W_2$ dan $W_3$ ditambah +Δ NIM.',
        kolomForm: [
          { simbol: 'W1', nama: 'Berat Piknometer Kosong', satuan: 'gram', fungsi: 'Massa wadah piknometer bersih.' },
          { simbol: 'W2', nama: 'Berat Piknometer + Tanah Kering', satuan: 'gram', fungsi: 'Mencari berat tanah kering $W_{\\text{tanah}} = W_2 - W_1$. (+Δ NIM)' },
          { simbol: 'W3', nama: 'Berat Piknometer + Air + Tanah', satuan: 'gram', fungsi: 'Massa total setelah udara dikeluarkan &amp; penuh air. (+Δ NIM)' },
          { simbol: 'W4', nama: 'Berat Piknometer + Air Penuh', satuan: 'gram', fungsi: 'Referensi massa air pengisi penuh piknometer.' },
          { simbol: 'T & ρ_air', nama: 'Suhu Pengujian & Massa Jenis Air', satuan: '°C & g/cm³', fungsi: 'Suhu 27,0°C; dipakai untuk koreksi ke suhu standar $27{,}5^\\circ\\text{C}$ ($\\rho_{27,5} = 0{,}9964\\text{ g/cm}^3$).' }
        ],
        note: 'Pada Page Perhitungan (langkah 5), untuk masing-masing piknometer ditampilkan $G_s$ pada suhu $T$, lalu di baris rata-rata menggunakan $G_s$ terkoreksi ke $27{,}5^\\circ\\text{C}$: $(G_{s,A,27.5} + G_{s,B,27.5}) / 2$.'
      },
      b5_perhitungan: (R) => {
        const a = R.beratSpesifik.a;
        const b = R.beratSpesifik.b;
        return {
          formulas: [
            { nama: '1. Berat Tanah Kering', latex: 'W_{\\text{tanah}} = W_2 - W_1', asalVariabel: ['$W_2$: piknometer+tanah; $W_1$: piknometer kosong'] },
            { nama: '2. Berat Air yang Dipindahkan Tanah', latex: 'W_{\\text{air}} = (W_4 - W_1) - (W_3 - W_2)', asalVariabel: ['$(W_4 - W_1)$: kapasitas air penuh piknometer; $(W_3 - W_2)$: air tersisa bersama tanah'] },
            { nama: '3. Berat Spesifik pada Suhu T dan Koreksi 27,5°C', latex: 'G_{s(T)} = \\frac{W_{\\text{tanah}}}{W_{\\text{air}}}, \\qquad G_{s(27,5^\\circ\\text{C})} = G_{s(T)} \\times \\frac{\\rho_{\\text{air}}(T)}{0{,}9964}', asalVariabel: ['$\\rho_{\\text{air}}(27^\\circ\\text{C}) = ' + _f(a.rhoT, 5) + '\\text{ g/cm}^3$; $0{,}9964$: massa jenis air standar pada $27{,}5^\\circ\\text{C}$ sesuai Form UNJA'] }
          ],
          contohSubstitusiHtml: `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div class="font-bold text-slate-900">Piknometer ${a.kode || 'A'} — ${a.label || 'Sampel 1'}</div>
                <div>$W_1=${_f(a.w1, 1)}, $W_2=${_f(a.w2, 2)}, $W_3=${_f(a.w3, 2)}, $W_4=${_f(a.w4, 1)} g</div>
                <div>Berat tanah = ${_f(a.w2, 2)} − ${_f(a.w1, 1)} = <b>${_f(a.wTanah, 2)} g</b></div>
                <div>Berat air = (${_f(a.w4, 1)}−${_f(a.w1, 1)}) − (${_f(a.w3, 2)}−${_f(a.w2, 2)}) = <b>${_f(a.wAir, 2)} g</b></div>
                <div>$G_{s,A(27^\\circ)} = \\frac{${_f(a.wTanah, 2)}}{${_f(a.wAir, 2)}} = ${_f(a.gsT, 3)}$ → $G_{s,A(27,5^\\circ)} =$ <b>${_f(a.gs275, 3)}</b></div>
              </div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div class="font-bold text-slate-900">Piknometer ${b.kode || 'B'} — ${b.label || 'Sampel 2'}</div>
                <div>$W_1=${_f(b.w1, 1)}, $W_2=${_f(b.w2, 2)}, $W_3=${_f(b.w3, 2)}, $W_4=${_f(b.w4, 1)} g</div>
                <div>Berat tanah = <b>${_f(b.wTanah, 2)} g</b> • Berat air = <b>${_f(b.wAir, 2)} g</b></div>
                <div>$G_{s,B(27^\\circ)} =$ ${_f(b.gsT, 3)} → $G_{s,B(27,5^\\circ)} =$ <b>${_f(b.gs275, 3)}</b></div>
                <div class="pt-1 border-t border-slate-200">Rata-rata $G_s$: <b class="text-blue-700">${_f(R.beratSpesifik.avg, 3)}</b></div>
              </div>
            </div>`,
          maknaHasil: [
            _isK2()
              ? `Pada NIM aktif (Kelompok 2), diperoleh rata-rata <b>Gs = ${_f(R.beratSpesifik.avg, 3)}</b>.`
              : `Pada NIM aktif, diperoleh rata-rata <b>Gs = ${_f(R.beratSpesifik.avg, 3)}</b> (pada NIM = 0: <code>2,679</code>; pada NIM = 62: <code>2,845</code>).`,
            'Menurut kesimpulan <code>module 3.1.2</code> &amp; <code>BAB 4</code>, rentang lempung anorganik murni berkisar <b>2,68–2,75</b>; nilai di atas rentang tersebut menandakan kandungan mineral berat atau oksida besi (selaras warna tanah kemerahan/oranye di Boring Log).'
          ]
        };
      },
      b6_grafik: () => [],
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Menyediakan sampel UDS (Pikno A) & DS (Pikno B)' }
        ],
        keluarKe: [
          { ujiId: '3.3.2', label: '3.3.2 Hidrometer', nilai: 'Menghitung konstanta K (Hukum Stokes) & faktor koreksi c' },
          { ujiId: '3.5', label: '3.5 Pemadatan', nilai: 'Menghitung garis Zero Air Void (ZAV)' },
          { ujiId: '3.7', label: '3.7 Konsolidasi', nilai: 'Menghitung tinggi butiran padat Hs = Wk/(Gs·A) dan Sr (Form R1 memakai 2,650)' }
        ]
      }
    }
  },

  {
    id: '3.2.1',
    tahap: 'tahap2',
    kode: '3.2.1',
    title: 'Pemeriksaan Batas Cair (Liquid Limit Test / LL)',
    subtitle: 'Menentukan kadar air peralihan dari plastis ke cair pada 25 ketukan menggunakan alat mangkuk Casagrande.',
    hasCalc: true,
    hasGraph: true,
    sampleType: 'DS',
    statusLabel: 'Ada Hitungan',
    calcTab: 'atterberg',
    graphCat: 'Atterberg',
    standards: ['SNI 1967:2008'],
    sources: {
      laprak: ['BAB 3.2.1 BATAS CAIR.docx', 'laporan kelompok/3.2.1 LIQUIT LIMIT TEST.docx', 'resume teodas guntur/BAB 3.2.1 BATAS CAIR.docx'],
      module: ['analisis data kesimpulan/3.2.1 Pemeriksaan Batas Cair (Liquid Limit Test).docx', 'Sheet ATTERBERG & GRAFIK ATTERBERG (.xlsx)']
    },
    blocks: {
      b1_tujuan: `
        <p>Pemeriksaan <b>Batas Cair (<i>Liquid Limit</i> / LL)</b> bertujuan menentukan kadar air tanah kohesif pada saat tanah berpindah kondisi dari <b>plastis menuju cair</b>. Nilai LL adalah parameter utama konsistensi Atterberg untuk mengklasifikasikan tanah berbutir halus dan memperkirakan potensi kompresibilitas serta kembang-susutnya.</p>`,
      b2_teori: `
        <p>Semakin banyak air ditambahkan ke tanah lempung, lapisan air di sekeliling partikel menebal dan gaya tarik kohesinya melemah sehingga tanah mulai mengalir seperti lumpur kental. Batas cair didefinisikan secara standar melalui <b>alat Casagrande</b>: adonan tanah yang diberi alur standar di bagian tengah mangkuk kuningan akan menutup sepanjang <b>± 13 mm (½ inci)</b> tepat pada <b>25 kali ketukan</b> (dengan laju 2 ketuk per detik, tinggi jatuh 1 cm).</p>
        <p class="mt-2">Karena hampir mustahil mendapatkan tepat 25 pukulan dalam sekali coba, praktikum dilakukan pada <b>4 variasi kadar air</b> dengan jumlah pukulan $N$ di antara 10–40 (dalam data lab: <b>19, 24, 27, dan 35 pukulan</b>). Karena hubungan $w$ terhadap $\\log_{10}(N)$ membentuk garis lurus (<i>flow curve</i>), nilai $LL$ tinggal dibaca tepat di perpotongan garis regresi dengan $N = 25$.</p>`,
      b3_alat_prosedur: {
        alat: [
          'Alat uji batas cair Casagrande & alat pembuat alur (grooving tool)',
          'Saringan No. 40 (0,425 mm), palu karet',
          'Pelat kaca & spatula, cawan kadar air, timbangan, oven'
        ],
        bahan: ['± 100 gram sampel tanah terganggu (DS) kering udara yang sudah diremukkan dan lolos saringan No. 40, air suling.'],
        prosedur: [
          'Remukkan tanah DS dengan palu karet dan ayak lewat saringan No. 40 (± 100 gram).',
          'Letakkan di atas pelat kaca, campur air suling sedikit demi sedikit dan aduk merata selama 5–20 menit hingga menjadi pasta lembut.',
          'Masukkan pasta ke mangkuk Casagrande, ratakan permukaan, lalu belah tepat di tengah dengan <i>grooving tool</i>.',
          'Putar tuas Casagrande konstan (2 ketuk/detik) sambil menghitung jumlah ketukan $N$ hingga kedua dinding alur merapat sepanjang ± 13 mm (½ inci).',
          'Ambil sampel dari bagian alur yang merapat ke dalam cawan, timbang basah ($W_1$), oven 24 jam, lalu timbang kering ($W_2$) untuk mencari kadar airnya. Ulangi untuk 4 variasi jumlah ketukan (19, 24, 27, 35 pukulan).'
        ],
        rawanSalah: [
          '<b>Kecepatan putar engkol tidak konstan</b> (terlalu cepat/lambat) → energi ketukan berubah sehingga jumlah pukulan $N$ meleset.',
          '<b>Tinggi jatuh mangkuk Casagrande belum dikalibrasi</b> (standarnya tepat 10 mm / 1 cm menggunakan pegangan <i>grooving tool</i>).',
          '<b>Menambahkan tanah kering lagi</b> di tengah percobaan tanpa mencampur ulang dengan benar (di prosedur teodas: diusahakan tidak menambah tanah kering pada tanah yang akan diuji).',
          '<b>Mengambil sampel kadar air di pinggir mangkuk</b>, bukan dari bagian tengah tempat alur menutup.'
        ]
      },
      b4_form: {
        sampelAsal: 'Memakai <b>Tanah Terganggu (DS)</b> yang lolos saringan No. 40. Input $W_1$ dan $W_2$ pada setiap cawan ditambah +Δ NIM.',
        kolomForm: [
          { simbol: 'N', nama: 'Jumlah Pukulan (Ketukan)', satuan: 'ketukan', fungsi: '4 titik uji pada form: N = 19, 24, 27, dan 35 pukulan.' },
          { simbol: 'W1', nama: 'Cawan + Tanah Basah', satuan: 'gram', fungsi: 'Diukur segera setelah alur menutup 13 mm (+Δ NIM).' },
          { simbol: 'W2', nama: 'Cawan + Tanah Kering', satuan: 'gram', fungsi: 'Setelah oven 24 jam (+Δ NIM).' },
          { simbol: 'W3', nama: 'Berat Cawan Kosong', satuan: 'gram', fungsi: 'Pengurang untuk berat tanah kering murni.' },
          { simbol: 'w', nama: 'Kadar Air Tiap Pukulan', satuan: '%', fungsi: 'Kadar air untuk diplot pada sumbu Y terhadap N.' }
        ],
        note: 'Pada sheet ATTERBERG di Excel & Page Perhitungan, data Batas Cair (4 pukulan) disatukan dalam satu tabel bersama Batas Plastis (2 cawan).'
      },
      b5_perhitungan: (R) => {
        const ll = R.atterberg.llRows;
        return {
          formulas: [
            { nama: '1. Kadar Air Tiap Titik Pukulan (i = 1..4)', latex: 'w_i = \\frac{W_{1,i} - W_{2,i}}{W_{2,i} - W_{3,i}} \\times 100\\%', asalVariabel: ['$W_1, W_2, W_3$ tiap cawan dari Form Atterberg'] },
            { nama: '2. Persamaan Garis Aliran (Regresi Logaritmik)', latex: 'w = a + b \\cdot \\log_{10}(N)', asalVariabel: ['Regresi linier antara $x_i = \\log_{10}(N_i)$ dan $y_i = w_i$ dari 4 titik uji'] },
            { nama: '3. Nilai Batas Cair (LL pada N = 25)', latex: 'LL = a + b \\cdot \\log_{10}(25)', asalVariabel: ['Substitusi $N = 25$ ke garis regresi aliran'] }
          ],
          contohSubstitusiHtml: `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <div class="font-bold text-slate-900">Hasil 4 Titik Uji &amp; Regresi LL (Δ = +${_f(R.delta, 2)}):</div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                ${ll.map(r => `<div class="p-2 bg-white rounded-lg border border-slate-200"><b>N = ${r.N}</b><br/>w = <b>${_f(r.w, 2)}%</b></div>`).join('')}
              </div>
              <div>Persamaan regresi: $w = ${_f(R.atterberg.llReg.intercept, 3)} + (${_f(R.atterberg.llReg.slope, 3)}) \\cdot \\log_{10}(N)$</div>
              <div>Pada $N = 25$: $LL = $ <b class="text-blue-700">${_f(R.atterberg.LL, 2)}%</b></div>
            </div>`,
          maknaHasil: [
            _isK2()
              ? `Nilai batas cair <b>LL = ${_f(R.atterberg.LL, 2)}%</b> (regresi logaritmik 4 titik pada N = 25).`
              : `Nilai batas cair <b>LL = ${_f(R.atterberg.LL, 2)}%</b> (NIM=0: <code>22,74%</code>; NIM=62: <code>21,75%</code>).`,
            'Nilai LL yang relatif rendah (&lt; 50%, bahkan ≤ 40%) menandakan tanah memiliki plastisitas rendah hingga sedang dan potensi pengembangan/kompresibilitas yang tidak tinggi.'
          ]
        };
      },
      b6_grafik: (R) => [
        {
          namaGrafik: 'Kurva Aliran Batas Cair (Flow Curve) + Garis Bantu N = 25',
          dicari: 'Nilai Batas Cair (LL) tepatnya pada kondisi standar 25 pukulan.',
          sumbuX: 'Jumlah Pukulan N — di regresi dihitung dengan skala log10(N); pada kertas MM Block diplot linear dengan break 0 // 10..40 (1 kotak = 2,5 pukulan, N=25 di kotak ke-8).',
          sumbuY: 'Kadar Air w (%) — skala linier dengan break 0 // di bawah rentang data uji.',
          sumberData: 'Nilai N langsung dari kolom form (19, 24, 27, 35); nilai w (%) dari hasil perhitungan kadar air langkah 1.',
          caraBaca: `Plot 4 titik uji, tarik garis regresi lurus, tarik garis vertikal naik dari $N = 25$ hingga memotong garis regresi, lalu tarik mendatar ke sumbu Y untuk membaca $LL = ${_f(R.atterberg.LL, 2)}\\%$.`
        }
      ],
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Mengambil sampel DS lalu disaring No. 40' },
          { ujiId: '3.1.1', label: '3.1.1 Kadar Air', nilai: 'Konsep & rumus kadar air oven untuk 4 titik uji' }
        ],
        keluarKe: [
          { ujiId: '3.2.2', label: '3.2.2 Batas Plastis', nilai: 'LL dipakai menghitung Indeks Plastisitas PI = LL − PL' },
          { ujiId: '3.4', label: '3.4 Klasifikasi Tanah', nilai: 'LL & PI masuk ke Grafik Plastisitas USCS dan syarat AASHTO' }
        ]
      }
    }
  },

  {
    id: '3.2.2',
    tahap: 'tahap2',
    kode: '3.2.2',
    title: 'Pemeriksaan Batas Plastis (Plastic Limit Test / PL & PI)',
    subtitle: 'Menentukan kadar air batas bawah daerah plastis (gulungan Ø ± 3 mm mulai retak) serta Indeks Plastisitas PI = LL − PL.',
    hasCalc: true,
    hasGraph: true,
    sampleType: 'DS',
    statusLabel: 'Ada Hitungan',
    calcTab: 'atterberg',
    graphCat: 'Atterberg',
    standards: ['SNI 1966:2008'],
    sources: {
      laprak: ['BAB 3.2.2 BATAS PLASTIS.docx', 'laporan kelompok/3.2.2 BATAS PLASTIS..docx', 'resume teodas guntur/BAB 3.2.2 BATAS PLASTIS.docx'],
      module: ['analisis data kesimpulan/3.2.2 Pemeriksaan Batas Plastis (Plastic Limit Test).docx', 'Sheet ATTERBERG (.xlsx)']
    },
    blocks: {
      b1_tujuan: `
        <p>Pemeriksaan <b>Batas Plastis (<i>Plastic Limit</i> / PL)</b> bertujuan menentukan kadar air terendah di mana tanah berbutir halus masih bersifat plastis (batas peralihan antara kondisi <b>semi padat</b> dan <b>plastis</b>).</p>
        <p class="mt-2">Bersama Batas Cair ($LL$), nilai $PL$ digunakan untuk menghitung <b>Indeks Plastisitas ($PI = LL - PL$)</b> yang sangat penting untuk mengklasifikasikan tanah, menilai rentang kadar air di mana tanah masih dapat dibentuk tanpa retak, serta memprediksi potensi kembang-susut lempung.</p>`,
      b2_teori: `
        <p>Jika adonan tanah plastis digulung di atas pelat kaca rata dengan telapak tangan, air di permukaannya berangsur-angsur berkurang hingga gaya ikat plastisnya mencapai batas minimum. Standar menetapkan titik batas plastis tercapai tepat ketika <b>gulungan tanah berdiameter sekitar 3 mm (atau 3,2 mm / 1/8 inci) mulai retak-retak / putus</b>.</p>
        <p class="mt-2">Jika gulungan sudah patah sebelum mencapai Ø 3 mm berarti terlalu kering (kurang air); sebaliknya jika pada Ø 3 mm gulungan masih mulus lentur tanpa retak berarti masih terlalu basah (perlu diremas/digulung ulang sampai kadar air turun).</p>`,
      b3_alat_prosedur: {
        alat: ['Pelat kaca penggulung', 'Ayakan No. 40 (0,425 mm), palu karet', 'Spatula, penggaris/pembanding diameter 3 mm, cawan, timbangan, oven'],
        bahan: ['Sampel tanah terganggu (DS) kering udara lolos saringan No. 40, air suling.'],
        prosedur: [
          'Siapkan tanah DS lolos saringan No. 40, campur sedikit air di atas pelat kaca hingga adonan merata dan dapat digulung.',
          'Ambil segumpal adonan, gulung dengan telapak tangan di atas pelat kaca hingga membentuk benang berdiameter ± 3 mm (1/8 inci).',
          'Potong/satukan ulang jika pada Ø 3 mm belum retak, lalu gulung kembali sampai tepat muncul retak-retak halus pada diameter ± 3 mm.',
          'Masukkan gulungan yang tepat retak ke dalam 2 buah cawan yang sudah ditimbang kosong ($W_3$).',
          'Timbang cawan + tanah basah ($W_1$), oven 24 jam, lalu timbang cawan + tanah kering ($W_2$) untuk menentukan kadar air rata-ratanya.'
        ],
        rawanSalah: [
          '<b>Diameter gulungan jauh lebih tebal atau terlalu tipis dari 3 mm</b> saat mulai retak → nilai PL menyimpang.',
          '<b>Menekan terlalu keras atau menggulung dengan ujung jari yang panas</b> → mempercepat pengeringan tidak merata di kulit luar.',
          '<b>Perhatian simbol pada <code>laprak BAB 3.2.2</code></b>: di Word tertulis $W_1$ = cawan kosong, $W_2$ = cawan+basah, $W_3$ = cawan+kering namun rumusnya terbalik. Pada <i>Page Perhitungan</i> yang terverifikasi, semua cawan memakai notasi seragam: <b>$W_1$ = cawan+basah, $W_2$ = cawan+kering, $W_3$ = cawan kosong</b>.'
        ]
      },
      b4_form: {
        sampelAsal: 'Menggunakan <b>Tanah Terganggu (DS)</b> lolos saringan No. 40 (2 cawan uji PL). Input $W_1$ &amp; $W_2$ ditambah +Δ NIM.',
        kolomForm: [
          { simbol: 'W1', nama: 'Berat Cawan + Tanah Basah', satuan: 'gram', fungsi: 'Gulungan Ø 3 mm yang baru retak (+Δ NIM).' },
          { simbol: 'W2', nama: 'Berat Cawan + Tanah Kering', satuan: 'gram', fungsi: 'Setelah oven 24 jam (+Δ NIM).' },
          { simbol: 'W3', nama: 'Berat Cawan Kosong', satuan: 'gram', fungsi: 'Massa cawan.' },
          { simbol: 'w (Cawan 1 & 2)', nama: 'Kadar Air Tiap Cawan', satuan: '%', fungsi: 'Dirata-ratakan menjadi Plastic Limit (PL).' }
        ],
        note: 'Pada sheet ATTERBERG, tabel PL berdampingan langsung dengan tabel LL agar PI = LL − PL otomatis terhitung.'
      },
      b5_perhitungan: (R) => {
        const pl = R.atterberg.plRows;
        return {
          formulas: [
            { nama: '1. Kadar Air Tiap Cawan (w1, w2)', latex: 'w_i = \\frac{W_{1,i} - W_{2,i}}{W_{2,i} - W_{3,i}} \\times 100\\%', asalVariabel: ['$W_1, W_2, W_3$ dari 2 cawan PL pada Form Atterberg'] },
            { nama: '2. Batas Plastis (PL)', latex: 'PL = \\frac{w_1 + w_2}{2}', asalVariabel: ['Rata-rata kadar air Cawan 1 dan Cawan 2'] },
            { nama: '3. Indeks Plastisitas (PI / IP)', latex: 'PI = LL - PL', asalVariabel: ['$LL$: dari Grafik/Regresi Batas Cair (3.2.1); $PL$: dari langkah 2'] }
          ],
          contohSubstitusiHtml: `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div class="font-bold text-slate-900">Perhitungan PL &amp; PI di Page Perhitungan (Δ = +${_f(R.delta, 2)}):</div>
              <div>• Cawan 1: $w_1 = \\frac{${_f(pl[0].wAir, 2)}}{${_f(pl[0].wKering, 2)}} \\times 100\\% =$ <b>${_f(pl[0].w, 3)}%</b></div>
              <div>• Cawan 2: $w_2 = \\frac{${_f(pl[1].wAir, 2)}}{${_f(pl[1].wKering, 2)}} \\times 100\\% =$ <b>${_f(pl[1].w, 3)}%</b></div>
              <div>• $PL = \\frac{${_f(pl[0].w, 3)} + ${_f(pl[1].w, 3)}}{2} =$ <b class="text-blue-700">${_f(R.atterberg.PL, 3)}%</b></div>
              <div>• $PI = LL - PL = ${_f(R.atterberg.LL, 2)}\\% - ${_f(R.atterberg.PL, 3)}\\% =$ <b class="text-emerald-700">${_f(R.atterberg.PI, 2)}%</b></div>
            </div>`,
          maknaHasil: [
            `Pada Δ = +${_f(R.delta, 2)}, diperoleh <b>PL = ${_f(R.atterberg.PL, 3)}%</b> dan <b>PI = ${_f(R.atterberg.PI, 2)}%</b>.`,
            'Semakin besar $PI$, semakin lebar rentang kadar air di mana tanah bersifat plastis (makin dominan lempung). Nilai $PI \\approx 5\\%$ menunjukkan plastisitas rendah (tanah lempung pasiran/berplastisitas rendah).'
          ]
        };
      },
      b6_grafik: () => [
        {
          namaGrafik: 'Rujukan Grafik: Kurva Aliran Batas Cair (3.2.1) & Persiapan Klasifikasi (3.4)',
          dicari: 'PL sendiri tidak memiliki grafik terpisah di Page Grafik; ia memakai LL yang dibaca dari Kurva Aliran (3.2.1) untuk menghasilkan PI = LL − PL.',
          sumbuX: 'Lihat grafik Flow Curve pada modul 3.2.1 (N pukulan vs w%).',
          sumbuY: 'Hasil pasangan (LL, PI) selanjutnya diplot ke Grafik Plastisitas Casagrande di modul 3.4.',
          sumberData: 'Perhitungan rata-rata 2 cawan PL digabung dengan LL dari grafik Batas Cair.',
          caraBaca: 'Pastikan nilai LL dibaca lebih dulu pada N=25 sebelum mengurangkan LL − PL.'
        }
      ],
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Sampel DS lolos No. 40' },
          { ujiId: '3.1.1', label: '3.1.1 Kadar Air', nilai: 'Rumus pengovenan cawan PL' },
          { ujiId: '3.2.1', label: '3.2.1 Batas Cair', nilai: 'Nilai LL wajib ada untuk menghitung PI = LL − PL' }
        ],
        keluarKe: [
          { ujiId: '3.4', label: '3.4 Klasifikasi Tanah', nilai: 'PL & PI masuk ke USCS (Grafik Plastisitas) dan AASHTO' }
        ]
      }
    }
  },

  {
    id: '3.2.3',
    tahap: 'tahap2',
    kode: '3.2.3',
    title: 'Pemeriksaan Batas Susut (Shrinkage Limit Test / SL)',
    subtitle: 'Menentukan batas kadar air terendah di mana pengeringan lebih lanjut tidak lagi mengurangi volume tanah.',
    hasCalc: false,
    hasGraph: false,
    sampleType: 'DS',
    statusLabel: 'Teori & Prosedur Saja',
    calcTab: null,
    graphCat: null,
    standards: ['SNI 3422:2008 (Daftar Pustaka & Laprak Kelompok; naskah BAB 3.2.3 sempat menulis SNI 3420-2016)'],
    sources: {
      laprak: ['BAB 3.2.3 BATAS SUSUT.docx', 'laporan kelompok/3.2.3 Batas Susut.docx', 'resume teodas guntur/BAB 3.2.3 BATAS SUSUT.docx'],
      module: [],
      missing: ['Rumus akhir perhitungan SL, angka pengolahan data, form lab, dan grafik belum tersedia di sumber (/laprak maupun /module).']
    },
    blocks: {
      b1_tujuan: `
        <p>Sesuai <code>BAB 3.2.3</code>, pemeriksaan <b>Batas Susut (<i>Shrinkage Limit</i> / SL)</b> bertujuan menentukan kadar air tanah pada kondisi peralihan antara <b>daerah semi padat dan padat</b>—yaitu batas kadar air di mana pengurangan air lebih lanjut <b>tidak lagi menyebabkan pengurangan volume massa tanah</b>, sedangkan penambahan air di atas batas ini akan menambah volumenya.</p>
        <p class="mt-2">Parameter ini berguna untuk mengevaluasi potensi penyusutan (<i>shrinkage</i>) dan retak-retak akibat pengeringan pada tanah berbutir halus/lempung di bawah pondasi dan perkerasan.</p>`,
      b2_teori: `
        <p>Saat pasta tanah yang jenuh air dikeringkan perlahan, awalnya setiap volume air yang menguap langsung digantikan oleh menyusutnya volume total tanah (partikel merapat). Namun pada titik tertentu, butiran-butiran padat sudah saling bersentuhan erat sehingga tidak bisa memadat/menyusut lebih kecil lagi—titik kadar air itulah <b>Batas Susut ($SL$)</b>. Setelah melewati $SL$ ke kondisi lebih kering, air yang tersisa menguap tanpa memperkecil volume tanah (pori mulai terisi udara, warna pasta berubah dari tua menjadi muda).</p>
        <div class="mt-2 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
          <b>Catatan Kelengkapan Sumber:</b> Persamaan matematis lanjutan untuk menghitung $SL$ dari variabel ($A, B, C, V, V_s$) serta data pengolahan lab <b>belum tersedia di sumber</b> (<code>/laprak</code> maupun <code>/module</code>).
        </div>`,
      b3_alat_prosedur: {
        alat: [
          'Evaporating disk porselen & spatula',
          'Shrinkage disk datar porselen (cawan penyusut; Ø 44,4 mm, tinggi 12,7 mm di laprak kelompok)',
          'Glass cup (cawan gelas permukaan rata) & pelat kaca penekan rata',
          'Gelas ukur (graduate cylinder) 25 ml, timbangan ketelitian 0,1 g, oven'
        ],
        bahan: ['Tanah lolos saringan No. 40 (± 30 gram), air suling, vaseline pelapis cawan, air raksa (merkuri).'],
        prosedur: [
          'Campur 30 gram tanah lolos No. 40 dengan air suling hingga menjadi pasta jenuh (kadar air sedikit di atas Batas Cair / ± 10% di atas LL) tanpa gelembung udara.',
          'Olesi bagian dalam cawan penyusut (<i>shrinkage disk</i>) tipis-tipis dengan <b>vaseline</b> agar tanah tidak lengket saat menyusut.',
          'Isi pasta tanah ke cawan bertahap 1/3 per lapisan sambil mengetuk-ngetuk cawan di atas alas kertas agar udara naik ke permukaan; ratakan permukaan lalu segera timbang cawan+tanah basah ($A$).',
          'Biarkan pasta mengering di udara hingga warnanya berubah dari tua ke muda, lalu oven hingga kering konstan dan timbang ($B$). Timbang pula cawan kosong ($C$).',
          'Ukur volume basah ($V$) = volume cawan penyusut dengan mengisinya penuh air raksa dan menekan pelat kaca, lalu ukur volumenya dengan gelas ukur.',
          'Ukur volume kue tanah kering ($V_s$) dengan mencelupkan kue tanah kering ke dalam cawan gelas berisi penuh air raksa (ditekan rata dengan pelat kaca tanpa udara terbawa), lalu ukur volume air raksa yang tumpah.'
        ],
        rawanSalah: [
          '<b>Lupa mengolesi vaseline pada cawan penyusut</b> → tanah menempel dan retak/pecah saat menyusut sehingga volume kue kering $V_s$ tidak utuh.',
          '<b>Udara terjebak saat mengisi pasta 1/3 lapis demi lapis</b> atau saat menekan kue tanah kering ke dalam air raksa → merusak pengukuran $V$ dan $V_s$.',
          '<b>Keselamatan lab (K3)</b>: Air raksa (Hg) beracun dan mudah menguap—penanganan tumpahan dan penekanan pelat kaca harus sangat hati-hati di wadah penampung.'
        ]
      },
      b4_form: {
        sampelAsal: 'Memakai <b>Tanah Terganggu (DS)</b> lolos saringan No. 40 (± 30 g) yang dibentuk pasta jenuh.',
        kolomForm: [
          { simbol: 'A', nama: 'Cawan penyusut + tanah basah', satuan: 'gram', fungsi: 'Mengetahui massa tanah basah sebelum susut.' },
          { simbol: 'B', nama: 'Cawan penyusut + tanah kering', satuan: 'gram', fungsi: 'Mengetahui massa setelah dioven konstan.' },
          { simbol: 'C', nama: 'Cawan penyusut kosong', satuan: 'gram', fungsi: 'Pengurang untuk massa tanah.' },
          { simbol: 'V', nama: 'Volume tanah basah (volume cawan)', satuan: 'cm³ / ml', fungsi: 'Diukur via air raksa pengisi cawan penyusut.' },
          { simbol: 'Vs', nama: 'Volume tanah kering', satuan: 'cm³ / ml', fungsi: 'Volume air raksa yang tumpah saat kue tanah kering dicelupkan.' }
        ],
        note: 'Form tabel & hasil perhitungan angka Batas Susut belum tersedia di sumber (/laprak maupun /module).'
      },
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Sampel DS lolos saringan No. 40' },
          { ujiId: '3.2.1', label: '3.2.1 Batas Cair', nilai: 'Acuan air pencampuran pasta (± sedikit di atas LL / +10%)' }
        ],
        keluarKe: [
          { ujiId: '3.2.2', label: '3.2.2 Batas Plastis', nilai: 'Melengkapi 3 batas konsistensi Atterberg (SL → PL → LL)' },
          { ujiId: '3.4', label: '3.4 Klasifikasi Tanah', nilai: 'Wawasan tambahan evaluasi susut tanah lempung' }
        ]
      }
    }
  },

  // ========================================================================
  // TAHAP 3 — BAB III: ANALISA BUTIRAN & KLASIFIKASI
  // ========================================================================
  {
    id: '3.3.1',
    tahap: 'tahap3',
    kode: '3.3.1',
    title: 'Analisa Saringan (Sieve Analysis / Ansar)',
    subtitle: 'Menentukan distribusi ukuran butiran kasar (> 0,075 mm / tertahan No. 200) pada kurva semi-log SNI 3423-2008.',
    hasCalc: true,
    hasGraph: true,
    sampleType: 'DS',
    statusLabel: 'Ada Hitungan',
    calcTab: 'ansar',
    graphCat: 'Ansar',
    standards: ['SNI 1968:2008 (Form)', 'SNI 3423:2008, SNI 6797:2002, SNI 6368:2000 (Laprak)'],
    sources: {
      laprak: ['BAB 3.3.1 ANSAR.docx', 'laporan kelompok/3.3.1 Analisis Saringan...docx', 'resume teodas guntur/BAB 3.3.1 ANSAR.docx'],
      module: ['analisis data kesimpulan/3.3.1 Analisa Saringan (Sieve Analysis).docx', 'Sheet ANALISA SARINGAN & GRAFIK ANSAR (.xlsx)']
    },
    blocks: {
      b1_tujuan: `
        <p>Tujuan percobaan <b>Analisa Saringan (<i>Sieve Analysis</i>)</b> adalah mengetahui <b>pembagian/distribusi ukuran butiran tanah berbutir kasar</b> (diameter $&gt; 0{,}075\\text{ mm}$ atau tertahan di saringan No. 200), baik fraksi kerikil maupun pasir.</p>
        <p class="mt-2">Data persen lolos tiap saringan merupakan syarat wajib untuk menentukan <b>gradasi tanah</b> (baik/buruk), permeabilitas, kemampuan dipadatkan, serta menjadi input utama <b>Klasifikasi Tanah (3.4)</b> dan pengali hasil <b>Analisa Hidrometer (3.3.2)</b>.</p>`,
      b2_teori: `
        <p>Prinsip kerjanya seperti menyaring batu dan pasir secara bertingkat: susunan saringan dipasang dari <b>lubang terbesar di atas</b> (mis. 2", 1½", 1", 3/8", No. 4 = 4,75 mm) hingga <b>lubang terkecil di bawah</b> (No. 10 = 2,00 mm; No. 40 = 0,425 mm; No. 200 = 0,075 mm) dan paling dasar adalah <b>PAN</b> (penampung butiran halus yang lolos No. 200).</p>
        <p class="mt-2">Saat diguncang di mesin <i>sieve shaker</i>, butiran berdiameter lebih besar dari lubang akan tertahan. Dengan mengakumulasikan berat tertahan dari atas ke bawah, kita tahu berapa persen massa tanah yang tertahan dan sisanya ($100\\% - \\%\\text{ tertahan}$) adalah <b>persentase lolos</b>.</p>
        <p class="mt-2"><b>Mengapa $D_{10}, C_u, C_c$ sering TIDAK bisa dihitung dari Ansar saja?</b> Karena saringan terkecil adalah No. 200 (0,075 mm). Jika yang lolos saringan No. 200 masih <b>$&gt; 10\\%$</b> (di data kita ~19,67%), kurva gradasi di saringan berhenti di atas angka 10% sehingga diameter pada 10% lolos ($D_{10}$) jatuh di daerah butiran halus dan hanya bisa dicari dengan <b>Analisa Hidrometer (3.3.2)</b>!</p>`,
      b3_alat_prosedur: {
        alat: [
          'Satu set saringan standar (2", 1½", 1", 3/8", No. 4, No. 10, No. 40, No. 200 + PAN) beserta mesin penggetar <i>sieve shaker</i>',
          'Timbangan ketelitian 0,1 g, oven, mangkok stainless, cawan, kuas pembersih saringan'
        ],
        bahan: ['Sampel tanah terganggu (DS) kering oven seberat 500 gram (di prosedur laprak juga dijelaskan pencucian bila menggunakan sampel basah/UDS sampai air cucian bening lalu dioven).'],
        prosedur: [
          'Siapkan sampel tanah terganggu kering oven seberat ± 500 gram (jika menggumpal atau berlumpur lengket, dicuci di atas saringan No. 200 lalu yang tertahan dioven 24 jam).',
          'Susun saringan secara berurutan dari ukuran bukaan terbesar di paling atas menuju terkecil di bawah, diakhiri PAN di paling bawah.',
          'Tuang seluruh sampel ke saringan paling atas, tutup rapat, lalu guncangkan dengan <i>sieve shaker</i>.',
          'Lepas saringan satu per satu dengan hati-hati; bersihkan butiran yang terselip di kawat dengan kuas ke arah wadah timbang.',
          'Timbang berat tanah yang tertahan pada setiap saringan (dan PAN), lalu catat ke Form Analisa Saringan.'
        ],
        rawanSalah: [
          '<b>Susunan saringan terbalik</b> atau lupa memasang PAN di paling bawah → fraksi halus hilang.',
          '<b>Gumpalan lempung kering tidak dipecah / tidak dicuci dengan benar</b> → gumpalan tertahan di saringan kasar (No. 10 / No. 40) sehingga tanah tampak lebih kasar dari aslinya.',
          '<b>Menyikat kawat saringan No. 200 terlalu keras dengan kuas kasar</b> → merusak bukaan mesh 0,075 mm yang sangat halus.',
          '<b>Menganggap jumlah tertahan = berat per saringan</b>: Ingat di rumus, <b>Jumlah Berat Tertahan</b> adalah <b>kumulatif</b> dari saringan teratas hingga saringan tersebut!'
        ]
      },
      b4_form: {
        sampelAsal: 'Pengolahan data di modul &amp; web memakai <b>Tanah Terganggu (DS)</b> seberat dasar 500,0 g (total 500,90 g pada NIM=0; 504,00 g pada NIM=62). Input berat tertahan pada saringan aktif (No. 4, 10, 40, 200, PAN) ditambah +Δ NIM.',
        kolomForm: [
          { simbol: 'Saringan', nama: 'Nama & ukuran bukaan saringan', satuan: 'inci / No. / mm', fungsi: '2" s/d 3/8" (0 g), No. 4 (4,75 mm), No. 10 (2,00 mm), No. 40 (0,425 mm), No. 200 (0,075 mm), PAN.' },
          { simbol: 'w_i', nama: 'Berat Tertahan', satuan: 'gram', fungsi: 'Massa tertahan di masing-masing ayakan (+Δ NIM pada saringan aktif).' },
          { simbol: 'Σw', nama: 'Jumlah Berat Tertahan', satuan: 'gram', fungsi: 'Kumulatif berat tertahan dari paling atas ke bawah.' },
          { simbol: '% Tertahan', nama: 'Persentase Tertahan Kumulatif', satuan: '%', fungsi: 'Perbandingan Σw terhadap Total Berat.' },
          { simbol: '% Lolos', nama: 'Persentase Lolos / Melalui', satuan: '%', fungsi: '100% − % Tertahan (diplot ke kurva gradasi).' }
        ],
        note: 'Pada saringan No. 4 ke atas (2", 1½", 1", 3/8") berat tertahan = 0,0 g sehingga 100% lolos saringan 3/8".'
      },
      b5_perhitungan: (R) => {
        const active = R.ansar.rows.filter(r => r.addNim);
        return {
          formulas: [
            { nama: '1. Jumlah Berat Tertahan Kumulatif', latex: '\\Sigma w_i = \\Sigma w_{i-1} + w_i', asalVariabel: ['$w_i$: berat tertahan di saringan ke-$i$ dari form'] },
            { nama: '2. Persentase Tertahan Kumulatif', latex: '\\%\\text{ Tertahan}_i = \\frac{\\Sigma w_i}{W_{\\text{total}}} \\times 100\\%', asalVariabel: ['$W_{\\text{total}}$: jumlah seluruh berat tertahan saringan + PAN (' + _f(R.ansar.totalW, 2) + ' g)'] },
            { nama: '3. Persentase Lolos (Melalui)', latex: '\\%\\text{ Lolos}_i = 100\\% - \\%\\text{ Tertahan}_i', asalVariabel: ['Nilai inilah yang diplot pada grafik distribusi butiran &amp; masuk ke Klasifikasi Tanah'] }
          ],
          contohSubstitusiHtml: `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <div class="font-bold text-slate-900">Rekap Saringan Aktif (Total Berat = ${_f(R.ansar.totalW, 2)} g • Δ = +${_f(R.delta, 2)}):</div>
              <div class="overflow-x-auto">
                <table class="lab-table">
                  <thead><tr><th>Saringan</th><th>Diameter (mm)</th><th>Berat Tertahan (g)</th><th>Σ Tertahan (g)</th><th>Tertahan (%)</th><th>Lolos (%)</th></tr></thead>
                  <tbody>
                    ${active.map(r => `<tr class="text-right"><td class="text-center font-bold">${r.nama}</td><td>${r.mm || '—'}</td><td>${_f(r.w, 2)}</td><td>${_f(r.cumW, 2)}</td><td>${_f(r.pctTertahan, 2)}%</td><td class="font-bold text-blue-700">${r.nama === 'PAN' ? '—' : _f(r.pctLolos, 2) + '%'}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <div>Lolos Saringan No. 200 = <b class="${R.ansar.lolos200 > 10 ? 'text-rose-700' : 'text-emerald-700'}">${_f(R.ansar.lolos200, 2)}%</b> ${R.ansar.lolos200 > 10 ? '(&gt; 10%, sehingga <b>D₁₀, Cu, dan Cc belum dapat dibaca dari Ansar saja</b> — tunggu 3.3.2 Hidrometer).' : '(≤ 10%, sehingga <b>D₁₀ sudah mulai terbaca langsung</b> dan tetap disempurnakan dengan 3.3.2 Hidrometer).'}</div>
            </div>`,
          maknaHasil: [
            `Tanah yang tertahan di atas saringan No. 200 mencapai <b>${_f(100 - R.ansar.lolos200, 2)}%</b> (&gt; 50%) dan yang lolos No. 200 sebesar <b>${_f(R.ansar.lolos200, 2)}%</b>.`,
            'Artinya, secara kasar sampel didominasi oleh <b>fraksi pasir</b> (butir kasar) bercampur fraksi halus (lanau + lempung) sebesar ' + _f(R.ansar.lolos200, 2) + '%.'
          ]
        };
      },
      b6_grafik: (R) => [
        {
          namaGrafik: 'Grafik Gradasi Analisa Saringan — Form Semi-Log SNI 3423-2008',
          dicari: 'Distribusi ukuran fraksi kerikil–pasir dan nilai D₃₀, D₆₀ (serta mengecek apakah % lolos No. 200 masih > 10%).',
          sumbuX: 'Diameter Butiran (mm) — skala LOGARITMIK 4 dekade (0,001 → 10,000 mm, sub-garis log 2–9). Data dari ukuran lubang saringan No. 4 (4,75) s/d No. 200 (0,075).',
          sumbuY: 'Persen Lolos (%) — skala LINIER 0–100% di sisi kanan form SNI.',
          sumberData: 'Nilai X dari standar ukuran bukaan saringan; nilai Y dari hasil perhitungan langkah 3 (% Lolos).',
          caraBaca: R.ansar.lolos200 > 10
            ? `Karena ujung kurva di D = 0,075 mm berhenti di ${_f(R.ansar.lolos200, 2)}% (> 10%), garis horizontal 10% tidak memotong kurva Ansar. Pembacaan D₁₀ menunggu gabungan kurva di modul 3.3.2 (Hidrometer). Nilai sementara dari Ansar: D₃₀ ≈ ${_f(R.ansar.d30, 4)} mm, D₆₀ ≈ ${_f(R.ansar.d60, 4)} mm.`
            : `Karena lolos No. 200 = ${_f(R.ansar.lolos200, 2)}% (≤ 10%), garis horizontal 10%, 30%, dan 60% memotong kurva: D₃₀ ≈ ${_f(R.ansar.d30, 4)} mm dan D₆₀ ≈ ${_f(R.ansar.d60, 4)} mm (dilanjutkan ke kurva halus di 3.3.2 Hidrometer).`
        }
      ],
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Sampel DS (± 500 g)' }
        ],
        keluarKe: [
          { ujiId: '3.3.2', label: '3.3.2 Hidrometer', nilai: 'Memberikan % lolos No. 200 untuk menghitung N\' & menyambung kurva gradasi' },
          { ujiId: '3.4', label: '3.4 Klasifikasi Tanah', nilai: 'Memberikan % lolos No. 4, 10, 40, dan No. 200 ke USCS & AASHTO' }
        ]
      }
    }
  },

  {
    id: '3.3.2',
    tahap: 'tahap3',
    kode: '3.3.2',
    title: 'Analisa Hidrometer (Hydrometer Analysis / Anhid)',
    subtitle: 'Menentukan gradasi butiran halus (< 0,075 mm: lanau & lempung) lewat kecepatan sedimentasi Hukum Stokes & penggabungan kurva semi-log.',
    hasCalc: true,
    hasGraph: true,
    sampleType: 'DS',
    statusLabel: 'Ada Hitungan',
    calcTab: 'hidrometer',
    graphCat: 'Hidrometer',
    standards: ['SNI 3423:2008'],
    sources: {
      laprak: ['BAB 3.3.2 ANHID.docx', 'laporan kelompok/3.3.2 Analisis Hidrometer..docx', 'resume teodas guntur/BAB 3.3.2 ANHID.docx'],
      module: ['analisis data kesimpulan/3.3.2 Analisa Hidrometer (Hydrometer Analysis).docx', 'Sheet HIDROMETER & GRAFIK ANHID (.xlsx)']
    },
    blocks: {
      b1_tujuan: `
        <p>Karena saringan paling halus (No. 200 = 0,075 mm) tidak bisa memisahkan butiran <b>lanau (silt)</b> dan <b>lempung (clay)</b>, maka dilakukan <b>Analisa Hidrometer</b> untuk menentukan distribusi ukuran butiran tanah halus yang lolos saringan No. 200 serta melengkapi kurva gradasi gabungan bersama Analisa Saringan guna mencari $D_{10}, D_{30}, D_{60}, C_u,$ dan $C_c$.</p>`,
      b2_teori: `
        <p>Ada dua hukum fisika klasik di balik hidrometer:</p>
        <ol class="list-decimal pl-5 mt-2 space-y-1.5">
          <li><b>Hukum Stokes (Sedimentasi)</b>: Jika tanah dicampur air dan larutan pendispersi ($\\text{Na}_2\\text{SO}_4$ agar gumpalan lempung terurai jadi partikel tunggal) di dalam tabung 1000 ml, partikel yang <b>lebih besar mengendap lebih cepat</b>, sementara partikel halus melayang jauh lebih lama. Dengan mencatat waktu $t$ dan jarak jatuh efektif $L$, diameter butiran maksimum yang masih melayang di zona ukur adalah $D = K \\sqrt{L/t}$.</li>
          <li><b>Prinsip Archimedes (Pelampung Hidrometer)</b>: Semakin banyak partikel tanah masih melayang di suspensi, semakin besar kerapatan cairan, sehingga hidrometer mengapung lebih tinggi (bacaan $R_h$ besar). Seiring butiran mengendap, kerapatan suspensi turun dan hidrometer perlahan tenggelam makin dalam ($R_h$ mengecil).</li>
        </ol>
        <p class="mt-2">Mengapa pembacaan $R_h$ harus dikoreksi suhu $k$ ($-0{,}50$ pada $T = 27^\\circ\\text{C}$) dan faktor $c$ (tergantung $G_s$)? Karena air di suhu $27^\\circ\\text{C}$ lebih encer dibanding kalibrasi standar $20^\\circ\\text{C}$, serta kalibrasi hidrometer 152H disusun untuk $G_s = 2{,}65$.</p>`,
      b3_alat_prosedur: {
        alat: [
          'Hidrometer (152H), gelas ukur kapasitas 100 ml dan 1000 ml',
          'Saringan No. 10 (dan rangkaian saringan No. 4 s/d 200 untuk pencucian), mixer / mechanical stirrer',
          'Waterbath (penjaga suhu konstan), stopwatch, wadah/mangkok, alat penumbuk, oven'
        ],
        bahan: ['Tanah terganggu (DS) kering seberat Ws = 100 gram, larutan pendispersi Na₂SO₄ 100 ml, air suling.'],
        prosedur: [
          'Ambil tanah DS kering oven yang lolos saringan No. 10 sebanyak <b>100 gram</b>, haluskan jika perlu.',
          'Campur 100 g tanah + 50 ml air suling + 100 ml larutan pendispersi $\\text{Na}_2\\text{SO}_4$, aduk merata, tutup dan rendam selama <b>24 jam</b>.',
          'Aduk campuran memakai <i>mixer / mechanical stirrer</i> selama 10 menit, lalu pindahkan ke gelas ukur 1000 ml dan penuhkan air suling sampai tepat 1000 ml.',
          'Kocok tabung (dibalik bolak-balik ± 60 kali selama 1 menit), letakkan di <i>waterbath</i> suhu $27^\\circ\\text{C}$, nyalakan stopwatch bersamaan dengan berhentinya pengocokan.',
          'Masukkan hidrometer hati-hati sebelum waktu baca dan catat pembacaan $R_h$ pada waktu $t = 0{,}5; 1; 2; 4; 8; 15; 30; 60; 240; 480; 1440; 2880\\text{ menit}$ (hingga 48 jam).',
          'Setelah 48 jam, cuci suspensi di atas saringan rangkaian hingga No. 200 dan oven butiran tertahan.'
        ],
        rawanSalah: [
          '<b>Lupa menambahkan larutan pendispersi $\\text{Na}_2\\text{SO}_4$ atau kurang merendam 24 jam</b> → partikel lempung menggumpal (flokulasi) sehingga mengendap secepat lanau/pasir halus!',
          '<b>Memasukkan/mencabut hidrometer secara kasar</b> atau membiarkannya tenggelam terus menerus (pada interval panjang) → mengaduk suspensi dan merusak pengendapan Stokes.',
          '<b>Lupa koreksi suhu $k = -0{,}50$</b> pada $T = 27^\\circ\\text{C}$ atau memakai nilai $N$ langsung tanpa dikalikan <b>% lolos saringan No. 200 dari Ansar</b> untuk mendapat $N\'$!'
        ]
      },
      b4_form: {
        sampelAsal: 'Memakai <b>Tanah Terganggu (DS)</b> sebanyak $W_s = 100\\text{ g}$. Input berat tertahan saringan cuci &amp; bacaan $R_h$ ditambah +Δ NIM.',
        kolomForm: [
          { simbol: 'Ws, T, k', nama: 'Massa kering, Suhu, Koreksi Suhu', satuan: 'g, °C, —', fungsi: '$W_s = 100\\text{ g}$, $T = 27{,}0^\\circ\\text{C}$, $k = -0{,}50$ (sesuai PDF Kelompok 7).' },
          { simbol: 'Gs', nama: 'Berat Spesifik Tanah', satuan: '—', fungsi: 'Diambil dari 3.1.2 (pada NIM=0 dipakai 2,678; NIM>0 memakai rata-rata Gs).' },
          { simbol: 't', nama: 'Waktu Pengendapan', satuan: 'menit', fungsi: '12 titik: 0,5 hingga 2880 menit (48 jam).' },
          { simbol: 'Rh', nama: 'Bacaan Skala Hidrometer', satuan: 'div', fungsi: 'Bacaan langsung pada batang hidrometer (+Δ NIM).' },
          { simbol: 'L, K, D', nama: 'Kedalaman efektif, Konstanta K, Diameter D', satuan: 'cm, —, mm', fungsi: 'Menghitung ukuran butiran maksimum yang melayang pada waktu t.' },
          { simbol: 'c, N, N\'', nama: 'Faktor koreksi Gs, % lebih halus, % gabungan', satuan: '—, %, %', fungsi: 'Mengkonversi bacaan hidrometer menjadi persen lolos total terhadap sampel 500 g Ansar.' }
        ],
        note: 'Pada form Hidrometer juga ada tabel kecil pencucian saringan (No. 4 s/d No. 200) untuk mengecek % lolos No. 200 versi sampel 100 g (55,49% pada NIM 62), namun kurva gabungan $N\'$ di <i>Page Perhitungan</i> &amp; <i>Page Grafik</i> mengacu ke % lolos No. 200 dari Analisa Saringan (19,67%).'
      },
      b5_perhitungan: (R) => {
        const h = R.hidrometer;
        const r0 = h.readings[0];
        const rLast = h.readings[h.readings.length - 1];
        return {
          formulas: [
            { nama: 'a. Kedalaman Efektif L (Interpolasi Rh)', latex: 'L = 16{,}3 - 0{,}16 \\cdot R_h \\quad (\\text{cm})', asalVariabel: ['$R_h$: bacaan hidrometer pada form; di Page Perhitungan dihitung dalam mm ($163 - 1{,}6 R_h$) lalu dibagi 10 ke cm'] },
            { nama: 'b. Konstanta Stokes K (Interpolasi Gs pada T = 27°C)', latex: 'K \\approx \\text{interpolasi dari } G_s \\text{ pada tabel standar } T=27^\\circ\\text{C}', asalVariabel: ['$G_s$: berasal dari uji 3.1.2 Berat Spesifik; di Page Perhitungan diinterpolasi vertikal pada rentang bracket 0,05'] },
            { nama: 'c–d. Diameter Butiran D (Hukum Stokes)', latex: 'D = K \\sqrt{\\frac{L}{t}} \\quad (\\text{mm})', asalVariabel: ['$K$ dari langkah b; $L$ (cm) dari langkah a; $t$ (menit) dari kolom waktu form'] },
            { nama: 'e–g. Koreksi Suhu, Faktor c, dan Persen Halus N', latex: 'N = \\frac{(R_h + k) \\cdot c}{W_s} \\times 100\\%', asalVariabel: ['$k = ' + _f(h.kSuhu, 2) + '$ (koreksi suhu $T=' + _f(h.T, 1) + '^\\circ\\text{C}$); $c$: interpolasi dari $G_s$; $W_s = ' + _f(h.ws, 0) + '\\text{ g}$'] },
            { nama: 'h. Persentase Gabungan terhadap Total Sampel (N\')', latex: "N' = \\frac{N}{100} \\times (\\%\\text{ lolos No. 200 Ansar})", asalVariabel: ['$\\%\\text{ lolos No. 200}$ diambil langsung dari hasil uji <b>3.3.1 Analisa Saringan</b> (' + _f(h.lolos200, 2) + '%)'] }
          ],
          contohSubstitusiHtml: `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div class="font-bold text-slate-900">Contoh Menit ke-0,5 (t = 0,5 mnt) pada Δ = +${_f(R.delta, 2)}:</div>
              <div>• Input: $R_h = ${_f(r0.rh, 2)}$, $G_s = ${_f(h.gs, 3)}$, $T = ${_f(h.T, 1)}^\\circ\\text{C}$, $k = ${_f(h.kSuhu, 2)}$, % lolos No. 200 = ${_f(h.lolos200, 2)}%</div>
              <div>• $L = 16{,}3 - 0{,}16(${_f(r0.rh, 2)}) =$ <b>${_f(r0.L, 3)} cm</b> • $K =$ <b>${_f(h.K, 6)}</b> • $(L/t)^{1/2} =$ <b>${_f(r0.sqrtLt, 3)}</b></div>
              <div>• $D = ${_f(h.K, 6)} \\times ${_f(r0.sqrtLt, 3)} =$ <b>${_f(r0.Dmm, 4)} mm</b></div>
              <div>• $R_h + k = ${_f(r0.rh, 2)} + (${_f(h.kSuhu, 2)}) = ${_f(r0.rhK, 2)}$ • $c =$ <b>${_f(h.c, 4)}</b></div>
              <div>• $N = \\frac{${_f(r0.rhK, 2)} \\times ${_f(h.c, 4)}}{${_f(h.ws, 0)}} \\times 100\\% =$ <b>${_f(r0.N, 3)}%</b></div>
              <div>• $N' = \\frac{${_f(r0.N, 3)}}{100} \\times ${_f(h.lolos200, 2)}\\% =$ <b class="text-blue-700">${_f(r0.Np, 3)}%</b></div>
              <div class="pt-1 border-t border-slate-200 text-[11px] text-slate-600">Titik akhir (t = 2880 mnt): $D = ${_f(rLast.Dmm, 4)}\\text{ mm}$, $N' = ${_f(rLast.Np, 3)}\\%$. Nilai kurva gabungan: $D_{10} = ${_f(h.d10, 4)}\\text{ mm}$, $D_{30} = ${_f(h.d30, 4)}\\text{ mm}$, $D_{60} = ${_f(h.d60, 4)}\\text{ mm}$, $C_u = ${_f(h.cu, 2)}$, $C_c = ${_f(h.cc, 2)}$.</div>
            </div>`,
          maknaHasil: [
            `Pada rentang $t = 0{,}5$ hingga $2880\\text{ menit}$, ukuran partikel halus yang terbaca berkisar dari <b>${_f(r0.Dmm, 4)} mm</b> (lanau kasar) hingga <b>${_f(rLast.Dmm, 4)} mm</b> (fraksi lempung $< 0{,}002\\text{ mm}$).`,
            'Nilai gabungan kurva menunjukkan tanah bergradasi kurang baik (<i>poorly graded</i>, $C_c < 1$ pada perhitungan kurva) dengan kandungan fraksi lempung + lanau yang menyebar dari $0{,}065\\text{ mm}$ hingga $< 0{,}001\\text{ mm}$.'
          ]
        };
      },
      b6_grafik: (R) => [
        {
          namaGrafik: 'Grafik Gradasi Gabungan Saringan + Hidrometer (Anhid) — Form Semi-Log SNI 3423-2008',
          dicari: 'Kurva distribusi ukuran butiran lengkap dari kerikil/pasir hingga lempung untuk membaca D₁₀, D₃₀, D₆₀, Cu, Cc, serta porsi Clay (< 0,002 mm) & Silt (0,002–0,075 mm).',
          sumbuX: 'Diameter Butiran D (mm) — skala LOGARITMIK (4 dekade: 0,001 → 10,000 mm, atau 5 dekade 0,0001 → 10,000 mm bila ingin melihat t=2880 mnt).',
          sumbuY: 'Persen Lolos (%) — skala LINIER 0–100% di sisi kanan form.',
          sumberData: 'Segmen kanan (4,75 → 0,075 mm) dari % Lolos 3.3.1 Ansar; segmen kiri (< 0,075 mm) dari pasangan hasil perhitungan (D, N\') langkah d & h Hidrometer.',
          caraBaca: `Perhatikan header klasifikasi ukuran di atas form (Lempung/Clay ≤ 0,002 mm | Lanau/Silt 0,002–0,075 mm | Pasir 0,075–4,75 mm | Gravel > 4,75 mm). Dari kurva gabungan ini diperoleh D₁₀ = ${_f(R.hidrometer.d10, 4)} mm, D₃₀ = ${_f(R.hidrometer.d30, 4)} mm, D₆₀ = ${_f(R.hidrometer.d60, 4)} mm → Cu = ${_f(R.hidrometer.cu, 2)} dan Cc = ${_f(R.hidrometer.cc, 2)}.`
        }
      ],
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Sampel DS (100 g lolos No. 10)' },
          { ujiId: '3.1.2', label: '3.1.2 Berat Spesifik', nilai: 'Nilai Gs untuk menghitung konstanta K & faktor koreksi c' },
          { ujiId: '3.3.1', label: '3.3.1 Analisa Saringan', nilai: 'Persentase lolos No. 200 untuk menghitung N\' & menyambung kurva' }
        ],
        keluarKe: [
          { ujiId: '3.4', label: '3.4 Klasifikasi Tanah', nilai: 'Menyumbang informasi porsi lanau/lempung serta D₁₀, Cu, Cc' }
        ]
      }
    }
  },

  {
    id: '3.4',
    tahap: 'tahap3',
    kode: '3.4',
    title: 'Klasifikasi Tanah (AASHTO & USCS)',
    subtitle: 'Menggabungkan hasil Atterberg (LL, PL, PI) + Analisa Butiran (% lolos No. 4, 10, 40, 200, Cu, Cc) menjadi kelas resmi A-2-4 & SC.',
    hasCalc: true,
    hasGraph: true,
    sampleType: 'Gabungan',
    statusLabel: 'Sintesis Klasifikasi',
    calcTab: 'atterberg',
    graphCat: 'Ansar',
    standards: ['Sistem AASHTO', 'Sistem USCS (Casagrande 1942 / ASTM)'],
    sources: {
      laprak: ['BAB 3.4 KLASIFIKASI TANAH.docx', 'laporan kelompok/3.4 Klasifikasi Tanah..docx', 'resume teodas guntur/BAB 3.4 KLASIFIKASI TANAH.docx'],
      module: ['analisis data kesimpulan/3.4 Klasifikasi Tanah.docx'],
      missing: ['Belum tersedia sheet perhitungan khusus di .xlsx maupun tab terpisah di Page Perhitungan/Grafik (input diambil dari Atterberg & Ansar; grafik plastisitas disajikan interaktif langsung di Page Belajar ini).']
    },
    blocks: {
      b1_tujuan: `
        <p><b>Klasifikasi Tanah</b> adalah bahasa standar insinyur geoteknik untuk mengelompokkan tanah berdasarkan kesamaan sifat fisik (ukuran butiran &amp; plastisitas) guna memprediksi perilakunya di proyek konstruksi:</p>
        <ul class="list-disc pl-5 mt-2 space-y-1">
          <li><b>Sistem USCS (<i>Unified Soil Classification System</i>)</b>: Menilai tanah secara umum untuk pondasi, timbunan, tanggul, dan bendungan (memisahkan berbutir kasar vs berbutir halus pada batas <b>50% lolos No. 200</b>).</li>
          <li><b>Sistem AASHTO</b>: Menilai mutu tanah khusus sebagai <b>lapisan tanah dasar (<i>subgrade</i>) dan subbase konstruksi jalan raya</b> (kelompok A-1 hingga A-7, dipisahkan butir kasar vs lanau-lempung pada batas <b>35% lolos No. 200</b>).</li>
        </ul>`,
      b2_teori: `
        <p>Mengapa Klasifikasi Tanah berada tepat di <b>Tahap 3 setelah Indeks Properties &amp; Analisa Butiran</b>? Karena ia <b>tidak menguji alat baru</b>, melainkan mensintesis angka-angka hasil pengujian sebelumnya:</p>
        <ul class="list-disc pl-5 mt-2 space-y-1.5">
          <li><b>Dari 3.3.1 Ansar</b>: Kita ambil berapa % tanah yang lolos saringan <b>No. 200 (0,075 mm)</b>, No. 40, No. 10, dan No. 4 (4,75 mm). Itu menentukan apakah tanah didominasi butiran kasar (pasir/kerikil) atau halus (lanau/lempung).</li>
          <li><b>Dari 3.2.1 &amp; 3.2.2 Atterberg</b>: Kita ambil <b>$LL$</b> dan <b>$PI = LL - PL$</b>. Untuk fraksi halus di dalam tanah, keduanya menentukan apakah sifat halusnya berperilaku seperti <b>lempung (C / Clay — di atas Garis A)</b> atau <b>lanau (M / Silt — di bawah Garis A)</b>!</li>
        </ul>
        <p class="mt-2">Pada sistem USCS (<code>resume teodas guntur BAB 3.4</code>), huruf simbol memaknai sifat lengkap tanah: <b>G</b> (Gravel/Kerikil), <b>S</b> (Sand/Pasir), <b>M</b> (Silt/Lanau), <b>C</b> (Clay/Lempung), <b>W</b> (Well-graded), <b>P</b> (Poorly-graded), <b>L</b> (Low plasticity, $LL &lt; 50\\%$), dan <b>H</b> (High plasticity, $LL \\ge 50\\%$).</p>`,
      b3_alat_prosedur: {
        alat: ['Tabel/Bagan Klasifikasi Sistem AASHTO', 'Bagan Klasifikasi Sistem USCS & Grafik Plastisitas Casagrande (PI vs LL)'],
        bahan: ['Data rekapitulasi hasil uji 3.2.1 (LL), 3.2.2 (PL, PI), dan 3.3.1 (Persen Lolos No. 4, 10, 40, 200).'],
        prosedur: [
          '<b>Langkah AASHTO:</b> Cek % lolos saringan No. 200. Karena ≤ 35%, masuk golongan tanah berbutir (A-1, A-2, atau A-3). Lalu eliminasi dari kiri ke kanan tabel AASHTO dengan mencocokkan % lolos No. 10, No. 40, No. 200, serta batas LL &amp; PI.',
          '<b>Langkah USCS:</b> Cek % tertahan No. 200. Karena &gt; 50% tertahan No. 200, tanah tergolong <b>berbutir kasar</b>. Cek rasio kerikil vs pasir pada saringan No. 4: karena mayoritas fraksi kasar lolos No. 4, awalannya adalah <b>S (Sand/Pasir)</b>.',
          'Karena butiran halus lolos No. 200 &gt; 12% (~19,67%), penentuan huruf kedua tidak lagi memakai $C_u/C_c$ (SW/SP), melainkan ditentukan oleh posisi $(LL, PI)$ pada <b>Grafik Plastisitas Casagrande</b>: bila di atas Garis A dan $PI &gt; 7$ atau zona transisi sesuai sumber menjadi <b>SC (Pasir Berlempung)</b>.'
        ],
        rawanSalah: [
          '<b>Tertukar batas berbutir halus antara AASHTO dan USCS!</b> USCS mematok batas <b>50% lolos No. 200</b>, sedangkan AASHTO mematok <b>35% lolos No. 200</b>.',
          '<b>Salah memakai % tertahan untuk saringan No. 4</b> saat memilih G vs S: yang dibandingkan adalah porsi fraksi kasar yang tertahan No. 4 (kerikil) vs yang lolos No. 4 tetapi tertahan No. 200 (pasir).',
          '<b>Catatan Data Sumber:</b> Pada <code>module 3.4</code> (NIM=62), dengan $LL = 21{,}75\\%$, $PI = 4{,}91\\%$, dan lolos No. 200 = $19{,}67\\%$, sumber mengklasifikasikan tanah sebagai <b>A-2-4 (AASHTO)</b> dan <b>SC (USCS)</b>. (Catatan kritis geoteknik: secara rumus ketat garis A Casagrande, pada $LL=21{,}75\\%$ nilai batas $PI_{\\text{garis A}} = 0{,}73(21{,}75-20) = 1{,}28\\%$, sehingga $PI=4{,}91\\%$ memang berada di atas Garis A dan di zona transisi CL-ML [$PI=4$–$7\\%$] yang oleh laporan resmi modul dikelompokkan sebagai <b>SC</b>).'
        ]
      },
      b4_form: {
        sampelAsal: 'Sintesis data sekunder dari uji <b>DS</b> (3.2.1, 3.2.2, 3.3.1, 3.3.2).',
        kolomForm: [
          { simbol: 'Lolos No. 4', nama: 'Persen lolos 4,75 mm (Ansar)', satuan: '%', fungsi: 'Memisahkan porsi kerikil vs pasir.' },
          { simbol: 'Lolos No. 10 & 40', nama: 'Persen lolos 2,00 & 0,425 mm (Ansar)', satuan: '%', fungsi: 'Kriteria pengecekan subkelompok AASHTO (A-1 / A-3 / A-2).' },
          { simbol: 'Lolos No. 200', nama: 'Persen lolos 0,075 mm (Ansar)', satuan: '%', fungsi: 'Penentu batas utama kasar vs halus (35% AASHTO, 50% USCS).' },
          { simbol: 'LL, PL, PI', nama: 'Batas Atterberg', satuan: '%', fungsi: 'Menentukan subkelompok A-2-4..7 (AASHTO) dan huruf M vs C (USCS).' }
        ],
        note: 'Data pada Blok 5 di bawah ini otomatis mengambil angka aktual dari Page Perhitungan sesuai NIM yang sedang aktif.'
      },
      b5_perhitungan: (R) => {
        const p4 = R.ansar.rows.find(r => r.nama === 'No. 4')?.pctLolos ?? 99.7;
        const p10 = R.ansar.rows.find(r => r.nama === 'No. 10')?.pctLolos ?? 92.1;
        const p40 = R.ansar.rows.find(r => r.nama === 'No. 40')?.pctLolos ?? 66.3;
        const p200 = R.ansar.lolos200;
        const ll = R.atterberg.LL;
        const pl = R.atterberg.PL;
        const pi = R.atterberg.PI;
        const aLine = 0.73 * (ll - 20);
        const cu = R.hidrometer?.cu ?? 0;
        const cc = R.hidrometer?.cc ?? 0;
        const gradS = (cu >= 6 && cc >= 1 && cc <= 3) ? 'SW' : 'SP';
        const aboveA = pi >= Math.max(4, aLine);
        const fineCode = aboveA ? 'SC' : 'SM';
        const uscsCode = p200 > 50 ? (aboveA ? (ll >= 50 ? 'CH' : 'CL') : (ll >= 50 ? 'MH' : 'ML')) : (p200 > 12 ? fineCode : (p200 >= 5 ? `${gradS}-${fineCode}` : gradS));
        const aashtoGroup = (p200 <= 35 && ll <= 40 && pi <= 10) ? 'A-2-4' : (p200 <= 35 && ll <= 40 && pi > 10) ? 'A-2-6' : 'Cek Bagan AASHTO';
        return {
          formulas: [
            { nama: '1. Garis A Grafik Plastisitas Casagrande (USCS)', latex: 'PI_{\\text{garis A}} = 0{,}73 \\cdot (LL - 20)', asalVariabel: ['$LL$: dari 3.2.1 Batas Cair (%)'] },
            { nama: '2. Kriteria AASHTO Kelompok A-2-4', latex: '\\%\\text{ Lolos No. 200} \\le 35\\%, \\quad LL \\le 40\\%, \\quad PI \\le 10\\%', asalVariabel: ['Lolos No. 200 dari 3.3.1; LL &amp; PI dari 3.2.1 &amp; 3.2.2'] }
          ],
          contohSubstitusiHtml: `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <div class="font-bold text-slate-900">Evaluasi Live dari Hasil Page Perhitungan (Δ = +${_f(R.delta, 2)}):</div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div class="p-2 bg-white rounded-lg border">Lolos No. 4: <b>${_f(p4, 2)}%</b></div>
                <div class="p-2 bg-white rounded-lg border">Lolos No. 10: <b>${_f(p10, 2)}%</b></div>
                <div class="p-2 bg-white rounded-lg border">Lolos No. 40: <b>${_f(p40, 2)}%</b></div>
                <div class="p-2 bg-white rounded-lg border">Lolos No. 200: <b>${_f(p200, 2)}%</b></div>
              </div>
              <div>• Data Atterberg: $LL = ${_f(ll, 2)}\\%$, $PL = ${_f(pl, 3)}\\%$, $PI = ${_f(pi, 2)}\\%$ (Batas Garis A pada LL ini = ${_f(Math.max(0, aLine), 2)}%).</div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div class="p-2.5 rounded-lg bg-indigo-50 border border-indigo-200">
                  <b>Klasifikasi AASHTO: ${aashtoGroup}</b><br/>
                  Lolos No. 200 (${_f(p200, 2)}% ≤ 35%), LL (${_f(ll, 2)}% ≤ 40%), PI (${_f(pi, 2)}% ≤ 10%), serta lolos No. 40 (${_f(p40, 2)}% &gt; 51%) → masuk golongan <b>${aashtoGroup}</b> (pasir berlanau/berlempung).
                </div>
                <div class="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
                  <b>Klasifikasi USCS: ${uscsCode}</b><br/>
                  Tertahan No. 200 = ${_f(100 - p200, 2)}% (&gt; 50% berbutir kasar), fraksi kasar dominan lolos No. 4 (${_f(p4, 2)}%) → Pasir (<b>S</b>)${p200 <= 12 ? ` dengan fraksi halus 5–12% (dual symbol, $C_u=${_f(cu, 2)}, C_c=${_f(cc, 2)}$)` : ''}, posisi $(LL, PI)$ terhadap Garis A → <b>${uscsCode}</b>.
                </div>
              </div>
            </div>`,
          maknaHasil: [
            `Tanah kelas <b>${aashtoGroup}</b> (AASHTO) tergolong material subgrade yang <b>baik hingga cukup baik</b> sebagai tanah dasar jalan dibandingkan tanah lempung murni (A-6/A-7).`,
            `Tanah kelas <b>${uscsCode}</b> menurut USCS menandakan kerangka utama pasir dengan fraksi halus ± ${_f(p200, 2)}% yang memberi sedikit kohesi namun tetap berdrainase sedang—selaras dengan hasil Permeabilitas (3.11)!`
          ]
        };
      },
      b6_grafik: (R) => [
        {
          namaGrafik: 'Grafik Plastisitas Casagrande (PI vs LL) — Bagan USCS',
          dicari: 'Menentukan apakah fraksi halus pada tanah termasuk Lempung (C) atau Lanau (M), serta plastisitas rendah (L) atau tinggi (H).',
          sumbuX: 'Liquid Limit / Batas Cair LL (%) — skala linier 0–100%. Garis batas vertikal di LL = 50% memisahkan L (rendah) dan H (tinggi).',
          sumbuY: 'Plasticity Index / Indeks Plastisitas PI (%) — skala linier 0–60%.',
          sumberData: 'Titik (LL, PI) langsung dari hasil perhitungan uji 3.2.1 & 3.2.2.',
          caraBaca: `Plot titik (${_f(R.atterberg.LL, 2)}%, ${_f(R.atterberg.PI, 2)}%). Bandingkan posisinya terhadap Garis A (PI = 0,73(LL − 20)) dan zona transisi CL-ML (PI 4–7%) di Grafik Casagrande di bawah.`,
          renderPlasticityChart: true
        }
      ],
      b7_korelasi: {
        masukDari: [
          { ujiId: '3.2.1', label: '3.2.1 Batas Cair', nilai: 'Memberi nilai LL' },
          { ujiId: '3.2.2', label: '3.2.2 Batas Plastis', nilai: 'Memberi nilai PL & PI' },
          { ujiId: '3.3.1', label: '3.3.1 Analisa Saringan', nilai: 'Memberi % lolos No. 4, 10, 40, dan No. 200' },
          { ujiId: '3.3.2', label: '3.3.2 Hidrometer', nilai: 'Melengkapi D₁₀, Cu, Cc bila halus < 12%' }
        ],
        keluarKe: [
          { ujiId: '3.5', label: '3.5 Pemadatan & 3.6 CBR', nilai: 'Memprediksi kelayakan tanah dasar (subgrade) & kebutuhan stabilisasi' },
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Mengkonfirmasi penamaan lapisan pada Boring Log (Lempung Berpasir)' }
        ]
      }
    }
  }
];

window.BELAJAR_MODULES.push(
  // ========================================================================
  // TAHAP 4 — BAB III: PEMADATAN & DAYA DUKUNG SUBGRADE
  // ========================================================================
  {
    id: '3.5',
    tahap: 'tahap4',
    kode: '3.5',
    title: 'Pemeriksaan Pemadatan (Compaction Test / Standard Proctor)',
    subtitle: 'Menentukan kepadatan kering maksimum (γd maks), kadar air optimum (w_opt), dan garis Zero Air Void (ZAV).',
    hasCalc: true,
    hasGraph: true,
    sampleType: 'DS',
    statusLabel: 'Ada Hitungan',
    calcTab: 'pemadatan',
    graphCat: 'Pemadatan',
    standards: ['SNI 1742:2008'],
    sources: {
      laprak: ['BAB 3.5 PEMADATAN.docx', 'laporan kelompok/3.5 COMPACTION TEST..docx', 'resume teodas guntur/BAB 3.5 PEMADATAN.docx'],
      module: ['analisis data kesimpulan/3.5 Pemeriksaan Pemadatan (Compaction Test).docx', 'Sheet PEMADATAN & GRAFIK PEMADATAN (.xlsx)']
    },
    blocks: {
      b1_tujuan: `
        <p>Pemeriksaan <b>Pemadatan (<i>Compaction Test</i>)</b> bertujuan menentukan nilai <b>berat volume kering maksimum ($\\gamma_{d\\text{ maks}}$)</b> dan <b>kadar air optimum ($w_{\\text{opt}}$)</b> dari contoh tanah di bawah energi tumbukan mekanis tertentu.</p>
        <p class="mt-2">Di proyek lapangan (timbunan jalan, bendungan urugan, lapisan tanah dasar pondasi), dua angka ini menjadi acuan kontrol kualitas: berapa air yang harus disemprot sebelum digilas dan berapa target kepadatan minimum untuk dicek oleh <b>2.4 Sand Cone</b> serta digunakan sebagai acuan kadar air pencetakan <b>3.6 CBR</b>.</p>`,
      b2_teori: `
        <p><b>Mengapa grafik kepadatan kering ($\\gamma_d$) berbentuk lengkung bukit (naik lalu turun) saat kadar air ditambah?</b></p>
        <ul class="list-disc pl-5 mt-2 space-y-1.5">
          <li><b>Sisi kering ($w &lt; w_{\\text{opt}}$)</b>: Air masih sedikit sehingga gesekan antarpartikel besar; tumbukan palu belum mampu menggeser butiran saling merapat sehingga rongga udara masih banyak. Saat air ditambah, air berperan sebagai <b>pelumas (lubrikan)</b> sehingga butiran meluncur rapat dan $\\gamma_d$ naik!</li>
          <li><b>Puncak ($w = w_{\\text{opt}}$)</b>: Pelumasan sempurna—udara terusir maksimal pada energi tumbukan tersebut sehingga tercapai <b>$\\gamma_{d\\text{ maks}}$</b>.</li>
          <li><b>Sisi basah ($w &gt; w_{\\text{opt}}$)</b>: Pori sudah terisi terlalu banyak air yang <b>tidak bisa dimampatkan dan tidak bisa keluar</b> selama tumbukan cepat; air berlebih justru mendorong butiran tanah saling menjauh, sehingga berat padat per satuan volume ($\\gamma_d$) malah menurun!</li>
        </ul>
        <p class="mt-2"><b>Kurva Zero Air Void (ZAV)</b> adalah batas teoretis tertinggi ketika <b>seluruh udara pori = 0% ($S_r = 100\\%$)</b>. Secara fisika, kurva hasil uji $\\gamma_d$ tidak akan pernah memotong atau berada di atas garis ZAV.</p>`,
      b3_alat_prosedur: {
        alat: [
          'Mould pemadatan silinder + collar pengikat (isi cetakan $V = 943{,}7\\text{ cm}^3$, massa cetakan $1714{,}1\\text{ g}$)',
          'Alat penumbuk Proctor standar & alat perata (pisau perata)',
          'Dongkrak hidrolik pengeluar sampel, timbangan 50 kg ketelitian 1 g, saringan No. 4, gelas ukur, kuas, cawan, oven'
        ],
        bahan: ['5 buah sampel tanah terganggu (DS) kering udara lolos saringan No. 4 masing-masing 2,5 kg (2500 g), oli pelumas dinding mould, air (penambahan bertahap 100, 150, 200, 250, 300 ml/cc).'],
        prosedur: [
          'Siapkan 5 kantong sampel tanah DS lolos saringan No. 4 masing-masing 2500 g (kadar air awal ± 4,50%).',
          'Campur sampel pertama dengan variasi air pertama (100 cc, lalu berikutnya 150, 200, 250, 300 cc secara bertahap) sampai homogen.',
          'Olesi bagian dalam mould dengan oli tipis agar tanah mudah dikeluarkan, lalu pasang klem pengikat.',
          'Masukkan tanah dalam <b>3 lapisan yang sama</b>; setiap lapisan ditumbuk merata sebanyak <b>25 kali</b>.',
          'Lepas collar atas, ratakan permukaan tanah tepat rata bibir mould dengan pisau perata, lalu timbang mould + tanah basah.',
          'Keluarkan tanah dengan dongkrak hidrolik, ambil bagian tengah/wakil ke dalam cawan lalu timbang basah dan oven 24 jam untuk mencari kadar air aktual tiap titik ($w_1$ s/d $w_5$).'
        ],
        rawanSalah: [
          '<b>Mengira air yang ditambahkan (cc) = kadar air ($w\\%$)</b> → SALAH! Kadar air tetap harus dihitung dari sampel cawan yang dioven (karena tanah awal sudah mengandung air awal ~4,5% dan sebagian air menguap saat pengadukan).',
          '<b>Tidak meratakan tanah atau masih menonjol di atas bibir mould</b> → volume cetakan tidak lagi $943{,}7\\text{ cm}^3$ sehingga $\\gamma$ menjadi keliru.',
          '<b>Kurva uji $\\gamma_d$ menembus di atas kurva ZAV</b> → pertanda ada kesalahan timbang/hitung kadar air atau $G_s$ yang dipakai salah.'
        ]
      },
      b4_form: {
        sampelAsal: 'Memakai <b>Tanah Terganggu (DS)</b> lolos saringan No. 4 (5 titik @ 2500 g). Input massa tanah basah+cawan &amp; kering+cawan ditambah +Δ NIM.',
        kolomForm: [
          { simbol: 'Air (cc)', nama: 'Variasi penambahan air', satuan: 'cc', fungsi: '5 titik uji: 100, 150, 200, 250, dan 300 cc.' },
          { simbol: 'W1, W2, W3', nama: 'Cawan+basah, Cawan+kering, Cawan', satuan: 'gram', fungsi: 'Mencari kadar air aktual w (%) di tiap titik. (W1 & W2 +Δ NIM)' },
          { simbol: 'Tanah+Cetakan', nama: 'Massa tanah basah + mould', satuan: 'gram', fungsi: 'Dikurangi massa cetakan (1714,1 g) untuk mendapat massa tanah basah.' },
          { simbol: 'γ & γd', nama: 'Kepadatan basah & kepadatan kering', satuan: 'gr/cm³', fungsi: '$\\gamma = \\frac{W_{\\text{basah}}}{V}$ ($V = 943{,}7\\text{ cm}^3$); $\\gamma_d = \\frac{\\gamma \\times 100}{100 + w}$.' },
          { simbol: 'ZAV', nama: 'Zero Air Void (kejenuhan 100%)', satuan: 'gr/cm³', fungsi: 'Batas teoritis maksimum memakai Gs dari uji 3.1.2.' }
        ],
        note: 'Pada <i>Page Perhitungan</i>, $G_s$ diambil otomatis dari rata-rata <b>3.1.2 Berat Spesifik</b>.'
      },
      b5_perhitungan: (R) => {
        const p = R.pemadatan;
        const r0 = p.rows[0];
        return {
          formulas: [
            { nama: 'a. Kadar Air Tiap Titik (w)', latex: 'w = \\frac{W_{\\text{basah+cawan}} - W_{\\text{kering+cawan}}}{W_{\\text{kering+cawan}} - W_{\\text{cawan}}} \\times 100\\%', asalVariabel: ['Data cawan oven dari masing-masing titik pemadatan'] },
            { nama: 'b. Kepadatan Basah (γ)', latex: '\\gamma = \\frac{W_{\\text{tanah+cetakan}} - W_{\\text{cetakan}}}{V_{\\text{cetakan}}}', asalVariabel: ['$W_{\\text{cetakan}} = 1714{,}1\\text{ g}$; $V_{\\text{cetakan}} = 943{,}7\\text{ cm}^3$ dari kalibrasi mould di form'] },
            { nama: 'c. Kepadatan Kering (γd)', latex: '\\gamma_d = \\frac{\\gamma \\times 100}{100 + w}', asalVariabel: ['$\\gamma$ dari langkah b; $w$ (%) dari langkah a'] },
            { nama: 'd. Zero Air Void (ZAV)', latex: '\\gamma_{\\text{ZAV}} = \\frac{G_s \\cdot \\gamma_w}{1 + (w/100) \\cdot G_s}', asalVariabel: ['$G_s$ berasal langsung dari <b>3.1.2 Berat Spesifik</b> (' + _f(p.gs, 3) + '); $\\gamma_w = 1\\text{ gr/cm}^3$; $w$ dari langkah a'] }
          ],
          contohSubstitusiHtml: `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <div class="font-bold text-slate-900">Contoh Titik 1 (100 cc) &amp; Rekap 5 Titik (Δ = +${_f(R.delta, 2)}):</div>
              <div>• Titik 1: $W_{\\text{tanah basah}} = ${_f(r0.tanahCetakan, 1)} - 1714{,}1 = ${_f(r0.tanahBasah, 1)}\\text{ g}$ → $\\gamma = \\frac{${_f(r0.tanahBasah, 1)}}{943{,}7} =$ <b>${_f(r0.gamma, 3)} gr/cm³</b></div>
              <div>• Kadar air $w_1 =$ <b>${_f(r0.w, 2)}%</b> → $\\gamma_{d1} = \\frac{${_f(r0.gamma, 3)} \\times 100}{100 + ${_f(r0.w, 2)}} =$ <b>${_f(r0.gammaD, 3)} gr/cm³</b></div>
              <div>• $ZAV_1 = \\frac{${_f(p.gs, 3)} \\times 1}{1 + \\frac{${_f(r0.w, 2)}}{100} \\times ${_f(p.gs, 3)}} =$ <b>${_f(r0.zav, 3)} gr/cm³</b></div>
              <div class="overflow-x-auto">
                <table class="lab-table">
                  <thead><tr><th>Titik</th><th>Air (cc)</th><th>w (%)</th><th>γd (gr/cm³)</th><th>ZAV (gr/cm³)</th></tr></thead>
                  <tbody>
                    ${p.rows.map((r, i) => `<tr class="text-right ${i === p.maxIdx ? 'bg-emerald-50 font-bold' : ''}"><td class="text-center">${r.no}</td><td>${r.airCc}</td><td>${_f(r.w, 2)}%</td><td>${_f(r.gammaD, 3)}</td><td>${_f(r.zav, 3)}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <div>Puncak Titik Uji: <b>$w_{\\text{opt}} = ${_f(p.wOpt, 2)}\\%$</b> • <b>$\\gamma_{d\\text{ maks}} = ${_f(p.gdMax, 3)}\\text{ gr/cm}^3$</b></div>
            </div>`,
          maknaHasil: [
            _isK2()
              ? `Pada NIM aktif (Kelompok 2), puncak kepadatan kering yang dicapai adalah <b>γd maks = ${_f(p.gdMax, 3)} gr/cm³</b> pada kadar air <b>${_f(p.wOpt, 2)}%</b>.`
              : `Pada NIM aktif, puncak kepadatan kering yang dicapai titik uji adalah <b>γd maks = ${_f(p.gdMax, 3)} gr/cm³</b> pada kadar air <b>${_f(p.wOpt, 2)}%</b> (NIM=0: 1,504 gr/cm³ di 14,72%; NIM=62: 1,510 gr/cm³).`,
            `Seluruh nilai $\\gamma_d$ berada di bawah kurva $ZAV$ (${_f(p.gdMax, 3)} &lt; ${_f(p.rows[p.maxIdx]?.zav ?? 1.9, 3)} gr/cm³), membuktikan hasil pengujian konsisten secara fisik.`
          ]
        };
      },
      b6_grafik: (R) => [
        {
          namaGrafik: 'Grafik Pemadatan Proctor — Kepadatan Kering (γd) & ZAV vs Kadar Air',
          dicari: 'Kadar Air Optimum (w_opt) dan Kepadatan Kering Maksimum (γd maks), serta verifikasi bahwa kurva uji tidak melampaui garis ZAV.',
          sumbuX: 'Kadar Air w (%) — skala linier (0–20%, di MM Block 1 kotak = 1%).',
          sumbuY: 'Kepadatan Kering γd & ZAV (gr/cm³) — skala linier dengan break 0 // 1,0 ke atas (1 kotak = 0,1 gr/cm³).',
          sumberData: 'Seluruh pasangan (w, γd) dan (w, ZAV) berasal dari hasil perhitungan langkah a, c, dan d (BUKAN langsung dari ml air mentah).',
          caraBaca: `Plot 5 titik γd (biru) dan 5 titik ZAV (hitam). Tarik garis bantu vertikal dari puncak γd (${_f(R.pemadatan.gdMax, 3)} gr/cm³) ke sumbu X untuk membaca w_opt (${_f(R.pemadatan.wOpt, 2)}%) dan mendatar ke sumbu Y untuk membaca γd maks.`
        }
      ],
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Sampel DS (5 × 2,5 kg lolos No. 4)' },
          { ujiId: '3.1.1', label: '3.1.1 Kadar Air', nilai: 'Prosedur cawan oven untuk w tiap titik' },
          { ujiId: '3.1.2', label: '3.1.2 Berat Spesifik', nilai: 'Nilai Gs untuk menghitung kurva Zero Air Void (ZAV)' }
        ],
        keluarKe: [
          { ujiId: '3.6', label: '3.6 CBR', nilai: 'Memberikan acuan kadar air pencampuran sampel CBR (14,33% pada modul 3.6)' },
          { ujiId: '2.4', label: '2.4 Sand Cone', nilai: 'Menjadi standar acuan $\\gamma_{d\\text{ lab}}$ untuk derajat kepadatan $I = \\frac{\\gamma_{d\\text{ lap}}}{\\gamma_{d\\text{ lab}}}$' }
        ]
      }
    }
  },

  {
    id: '3.6',
    tahap: 'tahap4',
    kode: '3.6',
    title: 'Pemeriksaan CBR (California Bearing Ratio Test)',
    subtitle: 'Mengukur daya dukung relatif subgrade pada 3 energi tumbukan (3×10, 3×30, 3×65) terhadap beban standar piston.',
    hasCalc: true,
    hasGraph: true,
    sampleType: 'DS',
    statusLabel: 'Ada Hitungan',
    calcTab: 'cbr',
    graphCat: 'CBR',
    standards: ['SNI 1744:2012', 'ASTM D1883'],
    sources: {
      laprak: ['BAB 3.6 CBR.docx', 'laporan kelompok/3.6 CBR..docx', 'resume teodas guntur/BAB 3.6 CBR.docx'],
      module: ['analisis data kesimpulan/3.6 Pemeriksaan CBR (CBR Test).docx', 'Sheet CBR 3x10, CBR 3x30, CBR 3x65, GRAFIK CBR (.xlsx)']
    },
    blocks: {
      b1_tujuan: `
        <p>Berdasarkan <code>BAB 3.6</code> dan <code>SNI 1744:2012</code>, pemeriksaan <b><i>California Bearing Ratio</i> (CBR)</b> bertujuan menentukan nilai daya dukung relatif tanah dasar (<i>subgrade</i>) atau campuran agregat yang dipadatkan di laboratorium pada kadar air optimum/tertentu.</p>
        <p class="mt-2">Di teknik sipil jalan raya dan lapangan terbang, <b>nilai CBR (%) adalah parameter input langsung untuk menentukan ketebalan lapis perkerasan jalan (aspal/beton)</b>—semakin kecil CBR tanah dasar, semakin tebal lapisan perkerasan yang dibutuhkan di atasnya.</p>`,
      b2_teori: `
        <p>CBR bukanlah satuan gaya mutlak, melainkan <b>rasio perbandingan (%)</b> antara beban penetrasi yang mampu ditahan oleh tanah kita dibandingkan terhadap beban standar pada batu pecah berkualitas tinggi standar California (<i>crushed limestone</i>):</p>
        <ul class="list-disc pl-5 mt-2 space-y-1">
          <li>Pada kedalaman penetrasi piston <b>2,54 mm (0,1 inci)</b>: beban standarnya = <b>13,35 kN</b> (≈ 3000 lbs / 1000 psi).</li>
          <li>Pada kedalaman penetrasi piston <b>5,08 mm (0,2 inci)</b>: beban standarnya = <b>20,02 kN</b> (≈ 4500 lbs / 1500 psi).</li>
        </ul>
        <p class="mt-2">Pengujian di lab dilakukan dengan <b>3 variasi energi pemadatan</b> (masing-masing 3 lapisan): <b>3×10 tumbukan</b> (ringan), <b>3×30 tumbukan</b> (sedang), dan <b>3×65 tumbukan</b> (berat/padat), dengan kadar air pencampuran mengacu hasil uji <b>Pemadatan (3.5)</b>. Tujuannya agar kita melihat bagaimana meningkatnya kepadatan meningkatkan daya dukung CBR.</p>`,
      b3_alat_prosedur: {
        alat: [
          'Mesin tekan uji CBR lengkap dengan piston penetrasi & arloji pengukur penetrasi / dial beban',
          '3 buah tabung mould CBR (massa 2715,0 g, isi cetakan 2124,0 cm³) & tongkat pemadat',
          'Waterpas, pisau perata, kertas pori/filter, alat dongkrak, cawan, timbangan, oven, kuas, gelas ukur'
        ],
        bahan: ['Tanah terganggu (DS) dicampur air sesuai acuan uji Pemadatan (3.5), oli pelumas dinding mould.'],
        prosedur: [
          'Campurkan tanah DS dengan air sesuai acuan kadar air dari uji Pemadatan hingga merata, olesi dalam mould dengan oli.',
          'Padatkan tanah dalam 3 mould masing-masing 3 lapis: cetakan 1 ditumbuk <b>10 kali/lapis (3×10)</b>, cetakan 2 ditumbuk <b>30 kali/lapis (3×30)</b>, cetakan 3 ditumbuk <b>65 kali/lapis (3×65)</b>.',
          'Ratakan permukaan tanah dan timbang mould+tanah (Sebelum Uji).',
          'Letakkan kertas filter dan mould di atas mesin CBR, ratakan dengan waterpas, putar ulir hingga piston tepat menyentuh permukaan tanah, nol-kan arloji.',
          'Nyalakan mesin penetrasi selama 10–12 menit dan catat bacaan beban pada waktu $0; 0{,}25; 0{,}5; 1; 1{,}5; 2; 2{,}5; 3; 3{,}5; 4; 6; 8; 10\\text{ menit}$ (bersesuaian dengan penurunan $0{,}00$ hingga $12{,}70\\text{ mm}$, terutama sorot <b>2,54 mm</b> di menit ke-2 dan <b>5,08 mm</b> di menit ke-4).',
          'Timbang mould setelah uji (Sesudah), keluarkan sampel dengan dongkrak, dan ambil sampel ke cawan untuk cek kadar air sebelum &amp; sesudah uji.'
        ],
        rawanSalah: [
          '<b>Lupa menaruh kertas filter atau lupa meratakan mesin dengan waterpas</b> → pembebanan miring/eksentris.',
          '<b>Salah membandingkan pembagi standar antara 2,54 mm dan 5,08 mm</b>: 2,54 mm selalu dibagi <b>13,35 kN</b>, sedangkan 5,08 mm selalu dibagi <b>20,02 kN</b> (tidak boleh tertukar!).',
          '<b>Catatan perbedaan redaksional pada laporan kelompok</b>: di naskah <code>laporan kelompok/3.6 CBR</code> sempat tertulis "3×56", sedangkan prosedur inti, <code>module 3.6</code>, sheet Excel, dan <i>Page Perhitungan</i> menggunakan <b>3×10, 3×30, dan 3×65 tumbukan</b>.'
        ]
      },
      b4_form: {
        sampelAsal: 'Memakai <b>Tanah Terganggu (DS)</b> yang dicampur air berdasarkan acuan uji Pemadatan (14,33% pada modul 3.6 NIM=62). Input beban (jika opsi aktif), berat+cetakan, dan cawan kadar air ditambah +Δ NIM.',
        kolomForm: [
          { simbol: 'Waktu & Penurunan', nama: 'Waktu (mnt) & Penurunan (mm)', satuan: 'mnt & mm', fungsi: '13 titik dari 0,00 mnt (0,00 mm) s/d 10,00 mnt (12,70 mm).' },
          { simbol: 'Beban', nama: 'Beban Penetrasi', satuan: 'kN', fungsi: 'Gaya tekan terukur pada tiap penurunan; sorot baris 2,54 mm & 5,08 mm.' },
          { simbol: 'Cetakan Seb/Ses', nama: 'Berat Tanah + Cetakan Sebelum & Sesudah', satuan: 'gram', fungsi: 'Menghitung berat isi basah (γb) & berat isi kering (γd) benda uji CBR.' },
          { simbol: 'Cawan KA Seb/Ses', nama: 'Kadar Air Sebelum & Sesudah Penetrasi', satuan: 'gram / %', fungsi: 'Memverifikasi kadar air aktual cetakan (mis. 15,13% pada 3×10).' }
        ],
        note: 'Pada Excel & Page Perhitungan terdapat 3 sub-form identik: CBR 3×10, CBR 3×30, dan CBR 3×65.'
      },
      b5_perhitungan: (R) => {
        const sets = R.cbr.sets;
        return {
          formulas: [
            { nama: '1. Berat Isi Basah & Kering Benda Uji CBR', latex: '\\gamma_b = \\frac{W_{\\text{tanah+cetakan}} - W_{\\text{cetakan}}}{V_{\\text{cetakan}}}, \\qquad \\gamma_d = \\frac{\\gamma_b}{1 + w/100}', asalVariabel: ['$W_{\\text{cetakan}} = 2715{,}0\\text{ g}$, $V_{\\text{cetakan}} = 2124{,}0\\text{ cm}^3$; $w$ dari cawan kadar air CBR'] },
            { nama: '2. Harga CBR pada Penurunan 2,54 mm', latex: '\\text{CBR}_{2,54} = \\frac{P_{2,54\\text{ mm}}}{13{,}35\\text{ kN}} \\times 100\\%', asalVariabel: ['$P_{2,54\\text{ mm}}$: beban terukur di baris penurunan $2{,}54\\text{ mm}$ ($t = 2{,}00\\text{ mnt}$); $13{,}35\\text{ kN}$: beban standar SNI 1744:2012'] },
            { nama: '3. Harga CBR pada Penurunan 5,08 mm', latex: '\\text{CBR}_{5,08} = \\frac{P_{5,08\\text{ mm}}}{20{,}02\\text{ kN}} \\times 100\\%', asalVariabel: ['$P_{5,08\\text{ mm}}$: beban terukur di baris penurunan $5{,}08\\text{ mm}$ ($t = 4{,}00\\text{ mnt}$); $20{,}02\\text{ kN}$: beban standar pada $5{,}08\\text{ mm}$'] }
          ],
          contohSubstitusiHtml: `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <div class="font-bold text-slate-900">Rekap 3 Cetakan di Page Perhitungan (Δ = +${_f(R.delta, 2)}, Beban +Δ = ${state.cbrAddLoadDelta ? 'Aktif' : 'Nonaktif'}):</div>
              <div class="overflow-x-auto">
                <table class="lab-table">
                  <thead><tr><th>Cetakan</th><th>w Sebelum</th><th>P(2,54 mm)</th><th>CBR 2,54 mm</th><th>P(5,08 mm)</th><th>CBR 5,08 mm</th></tr></thead>
                  <tbody>
                    ${sets.map(s => `<tr class="text-right"><td class="text-left font-bold">${s.label}</td><td>${_f(s.kaSeb.w, 2)}%</td><td>${_f(s.p254, 3)} kN</td><td class="font-bold text-blue-700">${_f(s.cbr254, 3)}%</td><td>${_f(s.p508, 3)} kN</td><td class="font-bold text-emerald-700">${_f(s.cbr508, 3)}%</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <div class="text-[11px] text-slate-600">Contoh rumus 3×10: $\\text{CBR}_{2,54} = \\frac{${_f(sets[0].p254, 3)}}{13{,}35} \\times 100\\% = ${_f(sets[0].cbr254, 3)}\\%$.</div>
            </div>`,
          maknaHasil: [
            `Pada semua energi tumbukan, nilai <b>CBR 2,54 mm</b> (${sets.map(s => _f(s.cbr254, 2) + '%').join(' → ')}) lebih besar daripada CBR 5,08 mm dan naik konsisten dari 3×10 ke 3×30 ke 3×65 tumbukan.`,
            'Hal ini menegaskan hukum dasar geoteknik: <b>penambahan energi pemadatan memperbesar kepadatan kering dan secara langsung meningkatkan daya dukung CBR subgrade</b>.'
          ]
        };
      },
      b6_grafik: () => [
        {
          namaGrafik: '3 Grafik Terpisah: Kurva Beban Penetrasi vs Penurunan (CBR 3×10, 3×30, 3×65)',
          dicari: 'Kurva respon beban terhadap penetrasi piston dan verifikasi pembacaan beban tepat pada penetrasi 2,54 mm dan 5,08 mm.',
          sumbuX: 'Penurunan / Penetrasi (mm) — skala linier 0–14 mm (1 kotak = 1 mm di MM Block).',
          sumbuY: 'Beban Penetrasi (kN) — skala linier dari 0 ke atas (1 kotak = 0,1 kN untuk 3×10 & 3×30; 0,15 kN untuk 3×65 sesuai foto MM Block).',
          sumberData: 'Langsung dari kolom mentah Form (Penurunan mm & Beban kN).',
          caraBaca: 'Bentuk kurva normal cembung ke atas (tidak cekung di awal sehingga tidak perlu koreksi titik nol). Baca ordinat Y pada X = 2,54 mm dan X = 5,08 mm, lalu masukkan ke rumus % CBR.'
        }
      ],
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Sampel DS untuk dicetak ulang' },
          { ujiId: '3.1.1', label: '3.1.1 Kadar Air', nilai: 'Pengovenan kadar air sebelum & sesudah penetrasi' },
          { ujiId: '3.5', label: '3.5 Pemadatan (Proctor)', nilai: 'Memberi acuan penambahan air sampel CBR (14,33% pada modul 3.6)' }
        ],
        keluarKe: [
          { ujiId: '2.4', label: '2.4 Sand Cone', nilai: 'Menghubungkan syarat kepadatan lapangan terhadap target daya dukung CBR desain jalan' }
        ]
      }
    }
  },

  // ========================================================================
  // TAHAP 5 — BAB III: MEKANIKA, KUAT GESER & PERMEABILITAS
  // ========================================================================
  {
    id: '3.7',
    tahap: 'tahap5',
    kode: '3.7',
    title: 'Tes Konsolidasi (Consolidation Test / Oedometer)',
    subtitle: 'Mengukur besar & kecepatan penurunan tanah lempung jenuh akibat beban bertahap lewat kurva e–p (Cc) & metode akar waktu Taylor (Cv).',
    hasCalc: true,
    hasGraph: true,
    sampleType: 'UDS',
    statusLabel: 'Ada Hitungan',
    calcTab: 'konsolidasi',
    graphCat: 'Konsolidasi',
    standards: ['SNI 2812:2011'],
    sources: {
      laprak: ['BAB 3.7 KONSOLIDASI.docx', 'laporan kelompok/3,7 KONSOL..docx', 'resume teodas guntur/BAB 3.7 KONSOLIDASI.docx'],
      module: ['analisis data kesimpulan/3.7 Tes Konsolidasi (Consolidation Test).docx', 'Sheet KONSOLIDASI, KONS ARLOJI, KONS HASIL, GRAFIK KONSOLIDASI (.xlsx)']
    },
    blocks: {
      b1_tujuan: `
        <p>Sesuai <code>BAB 3.7</code> dan <code>SNI 2812:2011</code>, <b>Tes Konsolidasi Satu Dimensi (Oedometer)</b> bertujuan mengetahui:</p>
        <ul class="list-disc pl-5 mt-2 space-y-1">
          <li><b>Besarnya penurunan (pemampatan)</b> tanah berbutir halus akibat tambahan beban struktur (melalui angka pori $e$ dan <b>Indeks Kompresi $C_c$</b>).</li>
          <li><b>Kecepatan berlangsungnya konsolidasi</b> dari waktu ke waktu (melalui <b>Koefisien Konsolidasi $C_v$</b> dan waktu $t_{90}$).</li>
        </ul>
        <p class="mt-2">Pada proyek gedung/timbunan di atas tanah lempung lunak, uji ini menjawab dua pertanyaan krusial: <i>"Bangunan akan turun berapa cm?"</i> ($C_c$) dan <i>"Penurunan itu selesai dalam berapa bulan/tahun?"</i> ($C_v$).</p>`,
      b2_teori: `
        <p>Bayangkan spons basah yang penuh air diletakkan di dalam cincin besi kaku (dikekang agar tidak melebar ke samping, drainase air hanya bisa keluar ke atas dan bawah melewati batu pori). Ketika beban berat ditaruh di atas spons:</p>
        <ol class="list-decimal pl-5 mt-2 space-y-1.5">
          <li>Pada detik ke-0, air di pori lempung yang sempit belum sempat keluar, sehingga air menanggung beban sebagai <b>tekanan air pori berlebih</b>.</li>
          <li>Seiring waktu (menit → jam → 24 jam per tahap beban), air pori terperas keluar perlahan melalui batu pori, beban berpindah ke kerangka butiran tanah, volume rongga mengecil, dan angka pori ($e$) turun. Proses pemerasan air pori berjangka waktu inilah <b>konsolidasi</b>!</li>
          <li>Saat beban dilepas (<i>unloading</i> $2{,}0 \\to 1{,}0 \\to 0{,}5\\text{ kg}$), tanah sedikit mengembang kembali (<i>rebound</i>), namun tidak pernah kembali ke tebal awal (terjadi penurunan permanen).</li>
        </ol>
        <p class="mt-2">Karena penebalan/penurunan awal terjadi cepat lalu melambat secara eksponensial, <b>Metode Akar Waktu Taylor ($\\sqrt{t}$)</b> dipakai untuk memisahkan fase konsolidasi primer (garis 1,15×) dari fase rangkak sekunder agar ditemukan tepat kapan <b>90% konsolidasi ($t_{90}$)</b> tercapai.</p>`,
      b3_alat_prosedur: {
        alat: [
          'Alat Konsolidometer / Oedometer (frame silinder, lengan tuas beban rasio 1:9, arloji ukur ketelitian 0,01 mm/div)',
          'Ring/cincin cetak benda uji (D = 4,95 cm, Ho = 1,40 cm, berat cincin Wc = 68,8 g)',
          '2 batu pori (atas & bawah), kertas pori/saring, beban-beban (0,5 kg; 1,0 kg; 2,0 kg)',
          'Extruder, pisau perata, stopwatch, air suling, peralatan kadar air (cawan, timbangan, oven)'
        ],
        bahan: ['Sampel <b>Tanah Tak Terganggu (UDS)</b> dari Tabung Shelby hasil Boring & Sampling (2.5).'],
        prosedur: [
          'Ukur diameter ($D$), tinggi awal ($H_o$), dan berat ring kosong ($W_c$).',
          'Keluarkan tanah UDS dari tabung Shelby menggunakan extruder dan cetak dengan menekan ring ke tanah secara hati-hati; ratakan kedua permukaan dengan pisau perata lalu timbang cincin+tanah basah ($W_4$). Ambil sisa potongan tanah ke 2 cawan untuk <b>kadar air awal ($w_0$)</b>.',
          'Pasang ke dalam frame sel konsolidasi berurutan dari bawah ke atas: <b>batu pori → kertas pori → sampel dalam ring → kertas pori → batu pori → penutup</b>. Isi penuh air suling agar sampel tetap jenuh.',
          'Atur nol arloji dial, lalu berikan <b>beban bertahap selama 5 hari</b>: pembebanan (<i>loading</i>) tiap 24 jam masing-masing <b>0,5 kg → 1,0 kg → 2,0 kg</b>, lalu pelepasan (<i>unloading</i>) tiap 24 jam <b>1,0 kg → 0,5 kg</b>.',
          'Pada setiap tahap beban, catat bacaan arloji pada interval standar: 0; 6 dtk; 10 dtk; 15 dtk; 30 dtk; 1; 2; 4; 8; 15; 30 mnt; 1; 2; 4; 8; dan 24 jam.',
          'Setelah hari ke-5 selesai, keluarkan ring+tanah, timbang basah ($W_{4\\text{ ses}}$), dan ambil 2 cawan untuk uji kadar air akhir.'
        ],
        rawanSalah: [
          '<b>Memakai sampel terganggu (DS) bukan UDS</b> → struktur pori asli sudah hancur sehingga kompresibilitas dan $e_0$ tidak mencerminkan tanah lapangan.',
          '<b>Lupa menaruh kertas pori</b> antara tanah dan batu pori → butiran lempung menyumbat pori-pori batu pori sehingga air terhambat keluar ($C_v$ tampak terlalu lambat).',
          '<b>Lupa mengalikan faktor rasio lengan alat ($9\\times$) dan konversi mm ke cm</b>: di Form R1, tegangan $p = (\\text{beban kg} \\times 9) / A$, dan bacaan akhir arloji (div $\\times 0{,}01\\text{ mm/div}$) harus dibagi $10$ untuk menjadi $\\Delta H$ dalam cm!',
          '<b>Salah membaca sumbu Y terbalik pada grafik Taylor</b> (angka arloji makin besar ke bawah mengikuti arah turunnya tanah) dan keliru menarik garis $1{,}15\\times$.'
        ]
      },
      b4_form: {
        sampelAsal: 'Wajib memakai <b>Tanah Tak Terganggu (UDS)</b> dari Tabung Shelby. Pada data R1 di web, seluruh pembacaan arloji &gt; 0 ditambah +Δ NIM.',
        kolomForm: [
          { simbol: 'D, Ho, Wc, Gs', nama: 'Dimensi & berat ring, serta Gs', satuan: 'cm, g, —', fungsi: 'D = 4,95 cm, Ho = 1,40 cm, Wc = 68,8 g, Gs = 2,650 (tetap pada Form R1 Konsolidasi).' },
          { simbol: 'W4 & KA Seb/Ses', nama: 'Massa cincin+tanah & kadar air awal/akhir', satuan: 'g & %', fungsi: 'Menghitung Wk, γd, tinggi padatan Hs, e0, dan Sr.' },
          { simbol: 'Waktu (16 titik)', nama: '0 s/d 24 jam per tahap beban', satuan: 'dtk/mnt/jam', fungsi: 'Basis kurva Taylor √t dan bacaan akhir 24 jam untuk kurva e–p.' },
          { simbol: 'Arloji R (5 kolom)', nama: 'Pembacaan dial 0,5; 1,0; 2,0; 1,0; 0,5 kg', satuan: 'div (0,01 mm)', fungsi: 'Deformasi kumulatif sampel di tiap tahap (+Δ NIM kecuali sel t=0 tahap 1).' }
        ],
        note: 'Pada sheet Excel ada 3 form terpadu: KONSOLIDASI (parameter awal), KONS ARLOJI (tabel waktu × beban), dan KONS HASIL (rekap per tahap).'
      },
      b5_perhitungan: (R) => {
        const k = R.konsolidasi;
        const st2 = k.stages[2]; // 1 kg
        const st3 = k.stages[3]; // 2 kg
        return {
          formulas: [
            { nama: '1. Kondisi Awal Benda Uji (γd, Hs, e0, Sr)', latex: 'W_k = \\frac{W_b}{1 + w_0/100}, \\quad H_s = \\frac{W_k}{G_s \\cdot A}, \\quad e_0 = \\frac{H_o - H_s}{H_s}, \\quad S_r = \\frac{w_0 \\cdot G_s}{e_0}', asalVariabel: ['$W_b = W_4 - W_c$; $w_0$: kadar air sebelum uji; $G_s = 2{,}650$ (tetap di form R1); $A = \\frac{\\pi}{4}D^2$'] },
            { nama: '2. Tegangan Vertikal (p) & Perubahan Tebal / Angka Pori', latex: 'p = \\frac{\\text{Beban (kg)} \\times 9}{A}, \\qquad \\Delta H = \\frac{R_{24\\text{j}} \\times 0{,}01}{10}, \\qquad \\Delta e = \\frac{\\Delta H_{\\text{tahap}}}{H_s}, \\qquad e_i = e_{i-1} - \\Delta e', asalVariabel: ['Rasio lengan $= 9$, skala arloji $= 0{,}01\\text{ mm/div}$, dibagi $10$ untuk konversi mm → cm'] },
            { nama: '3. Indeks Kompresi (Cc)', latex: 'C_c = \\frac{e_{i-1} - e_i}{\\log_{10}(p_i / p_{i-1})}', asalVariabel: ['Dihitung antar dua tahap pembebanan berurutan'] },
            { nama: '4. Koefisien Konsolidasi (Cv — Metode Taylor)', latex: 'C_v = \\frac{0{,}848 \\cdot (d/2)^2}{t_{90\\text{ (detik)}}}, \\qquad d = \\frac{h_{i-1} + h_i}{2}', asalVariabel: ['$0{,}848$: faktor waktu Teori Terzaghi pada $U=90\\%$; $d/2$: panjang lintasan drainase (2 arah batu pori atas &amp; bawah); $t_{90} = (\\sqrt{t_{90}})^2 \\times 60\\text{ detik}$ dibaca dari grafik Taylor'] }
          ],
          contohSubstitusiHtml: `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <div class="font-bold text-slate-900">Ringkasan Tahap Awal &amp; Pembebanan 0,5 → 2,0 kg (Δ = +${_f(R.delta, 2)}):</div>
              <div>• Awal: $A = ${_f(k.A, 3)}\\text{ cm}^2$, $H_s = ${_f(k.Hs, 3)}\\text{ cm}$, $e_0 =$ <b>${_f(k.e0, 3)}</b>, $S_r = ${_f(k.S, 2)}\\%$</div>
              <div class="overflow-x-auto">
                <table class="lab-table">
                  <thead><tr><th>Tahap Beban</th><th>p (kg/cm²)</th><th>e</th><th>Cc</th><th>h akhir (cm)</th><th>t90 (mnt)</th><th>Cv (cm²/dt)</th></tr></thead>
                  <tbody>
                    ${k.stages.slice(1, 4).map((st, idx) => `<tr class="text-right"><td class="text-left font-bold">${k.bebanKg[idx]} kg</td><td>${_f(st.p, 3)}</td><td class="font-bold">${_f(st.e, 3)}</td><td>${st.cc ? _f(st.cc, 4) : '—'}</td><td>${_f(st.h, 4)}</td><td>${st.t90Min ? _f(st.t90Min, 3) : '—'}</td><td class="font-bold text-blue-700">${st.cv ? _fe(st.cv) : '—'}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <div>Contoh Beban 1,0 kg ($p_2 = ${_f(st2.p, 3)}\\text{ kg/cm}^2$): $e_2 = ${_f(st2.e, 3)}$, $C_c = ${_f(st2.cc, 4)}$, $t_{90} = ${_f(st2.t90Min, 3)}\\text{ mnt}$, $C_v = ${_fe(st2.cv)}\\text{ cm}^2/\\text{dt}$. Beban 2,0 kg ($p_3 = ${_f(st3.p, 3)}$): $e_3 = ${_f(st3.e, 3)}$, $C_v = ${_fe(st3.cv)}\\text{ cm}^2/\\text{dt}$.</div>
            </div>`,
          maknaHasil: [
            `Angka pori awal $e_0 = ${_f(k.e0, 3)}$ turun menjadi $e_3 = ${_f(st3.e, 3)}$ pada tegangan ${_f(st3.p, 3)} kg/cm².`,
            `Perhatikan nilai $C_v$ mengecil drastis saat beban dinaikkan (${_fe(k.stages[1].cv)} → ${_fe(st2.cv)} → ${_fe(st3.cv)} cm²/dt) — artinya semakin tertekan, pori lempung semakin sempit sehingga air pori butuh waktu jauh lebih lama untuk mengalir keluar!`
          ]
        };
      },
      b6_grafik: () => [
        {
          namaGrafik: 'Grafik 1/4: Kurva Konsolidasi Angka Pori (e) vs Tegangan (p)',
          dicari: 'Visualisasi pemampatan (pembebanan) & pengembangan (unloading) serta nilai kemiringan Indeks Kompresi (Cc).',
          sumbuX: 'Tegangan p (kg/cm²) — skala linier 0–1,1 kg/cm² pada MM Block form kelompok (dalam teori umum sering juga memakai skala log p).',
          sumbuY: 'Angka Pori e — skala linier dengan break 0 // (1 kotak = 0,01).',
          sumberData: 'Dari hasil perhitungan per tahap ($p = \\frac{9 \\times \\text{beban}}{A}$ dan $e = e_0 - \\Sigma\\Delta e$).',
          caraBaca: 'Kurva biru turun saat pembebanan (0,5 → 1,0 → 2,0 kg) dan kurva merah sedikit naik kembali saat pelepasan (2,0 → 1,0 → 0,5 kg).'
        },
        {
          namaGrafik: 'Grafik 2–4/4: 3 Kurva Akar Waktu Taylor ($\\sqrt{t}$ vs $R$) untuk Beban 0,5 kg, 1,0 kg, 2,0 kg',
          dicari: 'Mencari nilai $\\sqrt{t_{90}} \\rightarrow t_{90}$ guna menghitung Koefisien Konsolidasi ($C_v$).',
          sumbuX: '$\\sqrt{t}$ ($\\sqrt{\\text{menit}}$) — skala linier (0–3 $\\sqrt{\\text{mnt}}$ untuk beban 0,5 & 1 kg; 0–8 $\\sqrt{\\text{mnt}}$ untuk beban 2 kg), dihitung dari akar waktu form.',
          sumbuY: 'Pembacaan Arloji $R$ (div) — skala linier TERBALIK (angka kecil di atas → angka besar di bawah), langsung dari kolom mentah tabel arloji form.',
          sumberData: 'Sumbu X = akar waktu (hasil olah); Sumbu Y = bacaan arloji $R$ langsung dari Form.',
          caraBaca: 'Tarik garis lurus melewati bagian awal kurva hingga memotong $\\sqrt{t} = 0$ (titik $d_s$). Buat garis bantu kedua dari $d_s$ dengan absis dikali $1{,}15$ (kemiringan $\\frac{m}{1{,}15}$). Perpotongan garis $1{,}15\\times$ dengan kurva uji memberikan titik $\\sqrt{t_{90}} \\rightarrow t_{90} \\rightarrow C_v$.'
        }
      ],
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Wajib sampel UDS dari Tabung Shelby' },
          { ujiId: '3.1.1', label: '3.1.1 Kadar Air', nilai: 'Kadar air awal $w_0$ (untuk $W_k, e_0, S_r$) & $w$ sesudah uji' },
          { ujiId: '3.1.2', label: '3.1.2 Berat Spesifik', nilai: 'Konsep $G_s$ untuk mencari $H_s = \\frac{W_k}{G_s \\cdot A}$; Form R1 memakai $2{,}650$' }
        ],
        keluarKe: [
          { ujiId: '3.8', label: '3.8 UCS & 3.9 Direct Shear', nilai: 'Melengkapi analisis stabilitas & penurunan jangka panjang pondasi' }
        ]
      }
    }
  },

  {
    id: '3.8',
    tahap: 'tahap5',
    kode: '3.8',
    title: 'Pemeriksaan Kuat Tekan Bebas (Unconfined Compressive Strength / UCS)',
    subtitle: 'Menentukan kuat tekan bebas ($q_u$) dan kuat geser tak terdrainase ($c_u = \\frac{q_u}{2}$) silinder lempung tanpa tekanan lateral.',
    hasCalc: true,
    hasGraph: true,
    sampleType: 'UDS',
    statusLabel: 'Ada Hitungan',
    calcTab: 'ucs',
    graphCat: 'UCS',
    standards: ['SNI 3638:2012'],
    sources: {
      laprak: ['BAB 3.8 KUAT TEKAN.docx', 'laporan kelompok/3.8 UCS..docx', 'resume teodas guntur/BAB 3.8 KUAT TEKAN.docx'],
      module: ['analisis data kesimpulan/3.8 Pemeriksaan Kuat Tekan Bebas (Unconfined Compressive Strength Test).docx', 'Sheet UCS & GRAFIK UCS (.xlsx)']
    },
    blocks: {
      b1_tujuan: `
        <p>Pemeriksaan <b>Kuat Tekan Bebas (<i>Unconfined Compressive Strength</i> / UCS)</b> bertujuan menentukan <b>kuat tekan bebas ($q_u$)</b> sampel tanah kohesif (tanpa tekanan pengekang samping $\\sigma_3 = 0$) serta <b>kuat geser tak terdrainase ($c_u = \\frac{q_u}{2}$)</b>.</p>
        <p class="mt-2">Secara teoretis (<code>BAB 3.8</code>), uji ini juga dapat membandingkan kekuatan asli (<i>undisturbed</i>) terhadap kekuatan cetak ulang (<i>remoulded</i>) untuk menilai sensitivitas tanah ($S_t$), sangat penting untuk memperkirakan daya dukung pondasi dangkal pada lempung jenuh dan stabilitas galian sementara.</p>`,
      b2_teori: `
        <p>Bayangkan silinder tanah lempung UDS ditekan vertikal dari atas tanpa adanya dinding atau tekanan air yang menahannya dari samping ($\\sigma_3 = 0$). Karena tanah kohesif memiliki kohesi &amp; tegangan kapiler negatif di porinya, silinder mampu berdiri dan menahan beban tekan sampai akhirnya retak/hancur pada tegangan puncak <b>$q_u = \\sigma_{1\\text{ maks}}$</b>.</p>
        <p class="mt-2"><b>Mengapa luas penampang harus dikoreksi ($A = \\frac{A_0}{1 - \\varepsilon}$)?</b><br/>
        Saat silinder ditekan ke bawah memendek sebesar regangan $\\varepsilon = \\frac{\\Delta L}{L_0}$, volumenya relatif konstan sehingga bagian tengah silinder <b>menggembung melebar ke samping</b>! Jika kita membagi gaya tekan dengan luas awal $A_0$, tegangan yang dihitung akan terlalu besar (tidak akurat). Dengan membagi $A_0$ dengan faktor $(1 - \\varepsilon)$, kita memperoleh luas penampang aktual di tiap detik. Dan pada kondisi $\\varphi_u = 0$ (lempung jenuh undrained), lingkaran Mohr yang menyentuh $\\sigma_3 = 0$ dan $\\sigma_1 = q_u$ memiliki jari-jari tepat <b>$c_u = \\frac{q_u}{2}$</b>.</p>`,
      b3_alat_prosedur: {
        alat: [
          'Pesawat tekan bebas (Unconfined Compression Strength Machine) lengkap dengan proving ring (kalibrasi 0,0045) & arloji regangan',
          'Ring cetakan silinder (Ø 38,2 mm, tinggi 66,0 mm), extruder',
          'Timbangan, stopwatch, waterpass, jangka sorong/penggaris'
        ],
        bahan: ['Sampel <b>Tanah Tak Terganggu (UDS)</b> dari Tabung Shelby (massa contoh 136,20 g).'],
        prosedur: [
          'Keluarkan sampel tanah UDS dari tabung Shelby dengan extruder dan cetak menjadi benda uji silinder (D = 3,82 cm; H = 6,60 cm), lalu timbang massanya.',
          'Letakkan silinder di pelat bawah pesawat tekan bebas, periksa kedataran dengan waterpass, turunkan pelat atas hingga menyentuh sampel lalu nol-kan arloji beban dan regangan.',
          'Jalankan pembebanan aksial secara kontinu dan baca arloji regangan serta arloji beban pada waktu t = 0; 0,5; 1; 2; 3; 4; 5; 6... menit (atau per interval regangan) hingga arloji beban mencapai puncak lalu turun (sampel retak/runtuh).',
          'Setelah runtuh, ukur tinggi dan diameter akhir sampel (tinggi akhir 5,77 cm) dan timbang.'
        ],
        rawanSalah: [
          '<b>Lupa mengoreksi luas penampang</b> dengan $(1 - \\varepsilon)$ sebelum menghitung tegangan σ.',
          '<b>Kebingungan konversi satuan antara PDF dan Form</b>: perhatikan baik-baik di <i>Page Perhitungan</i>: di langkah tertulis $A_0 = 1145{,}5\\text{ mm}^2$ lalu $A_{\\text{kor}} = (A_0 \\times 10^{-6}) / (1 - \\varepsilon)\\text{ m}^2$ dan $\\text{beban (kN)} = \\text{dial} \\times 0{,}0045$, sehingga $\\sigma = \\text{kN}/\\text{m}^2 = \\text{kPa}$; sementara di tabel Form &amp; grafik MM Block satuannya disajikan dalam <b>kg/cm²</b> ($\\text{kPa} / 98{,}0665 \\times \\dots$, atau $q_u = 0{,}3268\\text{ kg/cm}^2$ untuk NIM=62)!'
        ]
      },
      b4_form: {
        sampelAsal: 'Wajib memakai <b>Tanah Tak Terganggu (UDS)</b> dari Tabung Shelby. Input Arloji Beban untuk $t &gt; 0$ ditambah +Δ NIM.',
        kolomForm: [
          { simbol: 'Waktu & Reg. Div', nama: 'Waktu (mnt) & Arloji Regangan', satuan: 'mnt & div', fungsi: 'Skala deformasi = 0,01 mm/div; menghasilkan regangan ε.' },
          { simbol: 'Arloji Beban', nama: 'Pembacaan Proving Ring', satuan: 'div', fungsi: 'Nilai bacaan gaya dari dial proving ring (+Δ NIM untuk t > 0).' },
          { simbol: 'Kalibrasi', nama: 'Faktor kalibrasi proving ring', satuan: 'kN/div', fungsi: 'Tetap = 0,0045 sesuai alat lab.' },
          { simbol: 'Beban & A_kor', nama: 'Beban (kg) & Luas Terkoreksi (cm²)', satuan: 'kg & cm²', fungsi: 'Menghitung tegangan normal aktual pada sampel yang menggembung.' },
          { simbol: 'Tegangan (σ)', nama: 'Tegangan Tekan Aksial', satuan: 'kg/cm²', fungsi: 'Nilai puncak maksimumnya adalah qu, dan cu = qu / 2.' }
        ],
        note: 'Pada data lab, pembacaan beban berjalan dari menit ke-0 hingga menit ke-6 (mencapai puncak pada menit ke-5/6 lalu turun).'
      },
      b5_perhitungan: (R) => {
        const u = R.ucs;
        const r = u.rows[2]; // t = 1 mnt sesuai contoh Page Perhitungan
        const bebanKn = r.loadDiv * u.cal;
        const luasMm2 = 3.14 * 19.1 * 19.1;
        const aKorM2 = (luasMm2 * 1e-6) / (1 - r.eps);
        const tegKpa = bebanKn / aKorM2;
        return {
          formulas: [
            { nama: '1. Regangan Aksial (ε)', latex: '\\varepsilon = \\frac{\\Delta L}{L_0} = \\frac{\\text{Reg. Div} \\times 0{,}01\\text{ mm}}{H_0\\text{ (mm)}}', asalVariabel: ['Skala deformasi $= 0{,}01\\text{ mm/div}$; $H_0 = 66\\text{ mm}$ ($6{,}60\\text{ cm}$) dari form'] },
            { nama: '2. Angka Koreksi & Luas Terkoreksi (A_kor)', latex: 'A_{\\text{kor}} = \\frac{A_0}{1 - \\varepsilon}', asalVariabel: ['$A_0 = \\pi r^2 = 3{,}14 \\times 19{,}1^2 = 1145{,}5\\text{ mm}^2$ ($11{,}46\\text{ cm}^2$); $\\varepsilon$ dari langkah 1'] },
            { nama: '3. Beban & Tegangan Tekan (σ)', latex: 'P = \\text{Dial} \\times \\text{Kalibrasi}, \\qquad \\sigma = \\frac{P}{A_{\\text{kor}}}', asalVariabel: ['Kalibrasi proving ring $= 0{,}0045$; di langkah laporan menghasilkan kPa (lalu di form disajikan dalam kg/cm²: $1\\text{ kg/cm}^2 \\approx 98{,}0665\\text{ kPa}$)'] },
            { nama: '4. Kuat Tekan Bebas (qu) & Kuat Geser Tak Terdrainase (cu)', latex: 'q_u = \\sigma_{\\text{maks}}, \\qquad c_u = \\frac{q_u}{2}', asalVariabel: ['$\\sigma_{\\text{maks}}$ diambil dari nilai tegangan tertinggi sebelum benda uji runtuh'] }
          ],
          contohSubstitusiHtml: `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div class="font-bold text-slate-900">Contoh Menit ke-1 (Page Perhitungan) &amp; Rekap Puncak (Δ = +${_f(R.delta, 2)}):</div>
              <div>• Pada $t = 1\\text{ mnt}$: Regangan div = 70 → $\\varepsilon = \\frac{70 \\times 0{,}01}{66} = ${_f(r.eps, 5)}$ → $(1 - \\varepsilon) = ${_f(1 - r.eps, 5)}$</div>
              <div>• Dial beban = ${_f(r.loadDiv, 2)} → Beban $= ${_f(r.loadDiv, 2)} \\times 0{,}0045 =$ <b>${_f(bebanKn, 5)} kN</b></div>
              <div>• Luas terkoreksi $= \\frac{${_f(luasMm2, 1)} \\times 10^{-6}}{${_f(1 - r.eps, 5)}} =$ <b>${_f(aKorM2, 6)} m²</b></div>
              <div>• Tegangan (langkah laporan) $= \\frac{${_f(bebanKn, 5)}}{${_f(aKorM2, 6)}} =$ <b>${_f(tegKpa, 4)} kPa</b> (${_f(r.teg, 4)} kg/cm² di tabel form)</div>
              <div class="pt-1 border-t border-slate-200">Puncak Uji (Form): <b class="text-blue-700">$q_u = ${_f(u.qu, 4)}\\text{ kg/cm}^2$</b> (${_f(u.quKpa, 2)} kPa) • <b class="text-emerald-700">$c_u = \\frac{q_u}{2} = ${_f(u.cu, 4)}\\text{ kg/cm}^2$</b></div>
            </div>`,
          maknaHasil: [
            `Pada Δ = +${_f(R.delta, 2)}, diperoleh <b>qu = ${_f(u.qu, 4)} kg/cm²</b> (≈ ${_f(u.quKpa, 2)} kPa) dan <b>cu = ${_f(u.cu, 4)} kg/cm²</b>.`,
            'Untuk lempung: nilai $q_u \\approx 30$–$32\\text{ kPa}$ ($0{,}30$–$0{,}33\\text{ kg/cm}^2$) tergolong <b>lempung lunak (soft clay)</b> ($q_u$ dalam kisaran 25–50 kPa), sehingga pondasi dangkal berbeban berat perlu evaluasi penurunan konsolidasi atau pondasi dalam.'
          ]
        };
      },
      b6_grafik: (R) => [
        {
          namaGrafik: 'Grafik Tegangan–Regangan (UCS)',
          dicari: 'Kurva hubungan tegangan tekan vs regangan aksial untuk membaca titik puncak kuat tekan bebas (qu).',
          sumbuX: 'Regangan Aksial ε — skala linier 0–0,07 (1 kotak = 0,005 di MM Block).',
          sumbuY: 'Tegangan σ (kg/cm²) — skala linier dari 0 ke atas (1 kotak = 0,05 kg/cm²).',
          sumberData: 'Baik X (ε) maupun Y (σ) keduanya berasal dari hasil perhitungan langkah 1 & 3 (bukan kolom dial mentah langsung).',
          caraBaca: `Baca puncak tertinggi kurva pada ordinat Y, yaitu $q_u = ${_f(R.ucs.qu, 4)}\\text{ kg/cm}^2$, lalu bagi 2 untuk mendapat $c_u = \\frac{q_u}{2} = ${_f(R.ucs.cu, 4)}\\text{ kg/cm}^2$.`
        }
      ],
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Wajib sampel UDS dari Tabung Shelby' },
          { ujiId: '3.1.1', label: '3.1.1 Kadar Air', nilai: 'Kadar air alami sangat memengaruhi nilai qu & cu' }
        ],
        keluarKe: [
          { ujiId: '2.3', label: '2.3 Vane Shear', nilai: 'Pembanding nilai cu laboratorium vs cu lapangan' },
          { ujiId: '3.10', label: '3.10 Triaksial UU', nilai: 'UCS adalah kasus khusus Triaksial UU dengan tekanan sel σ3 = 0' }
        ]
      }
    }
  },

  {
    id: '3.9',
    tahap: 'tahap5',
    kode: '3.9',
    title: 'Pemeriksaan Kuat Geser Langsung (Direct Shear Test)',
    subtitle: 'Menggeser 3 benda uji UDS di bawah 3 beban normal berbeda untuk menarik garis Mohr–Coulomb (kohesi c dan sudut geser φ).',
    hasCalc: true,
    hasGraph: true,
    sampleType: 'UDS',
    statusLabel: 'Ada Hitungan',
    calcTab: 'directshear',
    graphCat: 'Direct Shear',
    standards: ['SNI 3420:2016'],
    sources: {
      laprak: ['BAB 3.9 KUAT GESER.docx', 'laporan kelompok/3.9 Direct Shear.docx', 'resume teodas guntur/BAB 3.9 KUAT GESER.docx'],
      module: ['analisis data kesimpulan/3.9 Pemeriksaan Kuat Geser Langsung (Direct Shear Test).docx', 'Sheet DIRECT SHEAR & GRAFIK DIRECT SHEAR (.xlsx)']
    },
    blocks: {
      b1_tujuan: `
        <p>Pemeriksaan <b>Kuat Geser Langsung (<i>Direct Shear Test</i>)</b> bertujuan menentukan dua parameter kekuatan geser tanah yang paling mendasar dalam teknik sipil: <b>kohesi ($c$)</b> dan <b>sudut geser dalam ($\\varphi$)</b>.</p>
        <p class="mt-2">Kedua parameter ini menjadi tulang punggung perhitungan <b>daya dukung pondasi</b> (Terzaghi/Meyerhof), <b>stabilitas lereng</b> (tanah longsor), serta <b>tekanan tanah lateral pada dinding penahan tanah</b>.</p>`,
      b2_teori: `
        <p>Sesuai <b>Hukum Keruntuhan Mohr–Coulomb</b> (1776), tahanan geser tanah pada bidang gelincir terdiri atas dua bagian: <b>$\\tau_f = c + \\sigma \\tan\\varphi$</b>.</p>
        <ul class="list-disc pl-5 mt-2 space-y-1.5">
          <li><b>Kohesi ($c$)</b>: "Lem" alami atau gaya tarik antarpartikel lempung meskipun belum ada beban dari atas ($\\sigma = 0$).</li>
          <li><b>Gesekan dalam ($\\sigma \\tan\\varphi$)</b>: Makin berat beban vertikal ($\\sigma$) yang menekan kotak geser dari atas, makin besar gesekan pengunci antarbutir tanah sehingga makin berat gaya horizontal yang dibutuhkan untuk menggesernya!</li>
        </ul>
        <p class="mt-2"><b>Mengapa wajib menguji 3 benda uji identik dengan 3 beban normal berbeda ($P_1, P_2, P_3$)?</b><br/>
        Karena satu persamaan garis lurus $\\tau = c + \\sigma \\tan\\varphi$ memiliki <b>2 variabel tak diketahui ($c$ dan $\\varphi$)</b>! Dengan 3 titik puncak $(\\sigma_1, \\tau_1)$, $(\\sigma_2, \\tau_2)$, dan $(\\sigma_3, \\tau_3)$, kita dapat menarik garis regresi Mohr–Coulomb: titik potong sumbu Y-nya adalah $c$ dan sudut kemiringannya adalah $\\varphi$.</p>`,
      b3_alat_prosedur: {
        alat: [
          'Direct shear apparatus: kotak geser terbelah dua (shear box), piston pemberi beban normal, beban-beban bertingkat, dua batu pori',
          'Proving ring pengukur gaya geser lengkap dengan dial reading (kalibrasi 0,540)',
          'Arloji ukur regangan geser, ring cetak benda uji (D = 6,31 cm, H = 2,00 cm, A = 31,256 cm²), extruder, stopwatch, kertas saring'
        ],
        bahan: ['3 buah benda uji identik dari <b>Tanah Tak Terganggu (UDS)</b> Tabung Shelby, air suling untuk penjenuhan.'],
        prosedur: [
          'Keluarkan tanah UDS dari tabung Shelby dengan extruder dan cetak menjadi 3 benda uji identik ke dalam ring cetak.',
          'Masukkan benda uji ke dalam kotak geser yang terkunci, apit bagian atas &amp; bawah dengan kertas saring serta batu pori, lalu rendam air suling untuk penjenuhan (± 10–15 menit).',
          'Pasang stang beban normal pada benda uji 1 ($P_1 = 3{,}229\\text{ kg}$), buka pengunci kotak geser, dan nol-kan arloji beban &amp; pergeseran.',
          'Putar handle penggeser secara konstan dan catat pembacaan dial proving ring setiap interval regangan hingga jarum berhenti naik &amp; berbalik (runtuh).',
          'Ulangi prosedur yang sama pada benda uji ke-2 ($P_2 = 6{,}473\\text{ kg}$, ~2× beban 1) dan benda uji ke-3 ($P_3 = 13{,}165\\text{ kg}$, ~4× beban 1 / variasi beban meningkat).'
        ],
        rawanSalah: [
          '<b>Lupa membuka baut pengunci kotak geser</b> sebelum memutar handle → alat yang terdorong adalah baut baja, bukan tanahnya (dial langsung melonjak merusak proving ring!).',
          '<b>Kecepatan putar tidak seragam</b> atau sampel tidak identik antara BU 1, BU 2, dan BU 3 → titik $(\\sigma, \\tau_{\\text{maks}})$ tidak membentuk garis lurus yang baik.',
          '<b>Salah membaca $\\varphi$ sebagai gradien ($m$) langsung</b>: ingat $m = \\tan\\varphi$, sehingga $\\varphi = \\arctan(\\text{slope})$ dalam derajat!'
        ]
      },
      b4_form: {
        sampelAsal: 'Wajib memakai <b>Tanah Tak Terganggu (UDS)</b> sebanyak 3 benda uji dari Tabung Shelby. Seluruh pembacaan Dial pada tabel BU 1, BU 2, BU 3 ditambah +Δ NIM.',
        kolomForm: [
          { simbol: 'P Normal', nama: 'Beban Normal (BU 1, BU 2, BU 3)', satuan: 'kg', fungsi: 'P₁ = 3,229 kg; P₂ = 6,473 kg; P₃ = 13,165 kg.' },
          { simbol: 'A', nama: 'Luas Penampang Benda Uji', satuan: 'cm²', fungsi: 'D = 6,31 cm → A = 31,256 cm² (tetap).' },
          { simbol: 'Dial', nama: 'Bacaan Dial Proving Ring', satuan: 'div', fungsi: 'Bacaan gaya geser saat digeser (+Δ NIM).' },
          { simbol: 'P (kg)', nama: 'Gaya Geser', satuan: 'kg', fungsi: 'Dial × kalibrasi proving ring (0,540).' },
          { simbol: 'σ & τ', nama: 'Tegangan Normal & Tegangan Geser', satuan: 'kg/cm²', fungsi: 'Nilai τ maksimum dari tiap BU diplot terhadap σ untuk mendapat c & φ.' }
        ],
        note: 'Pada Page Perhitungan ditampilkan perhitungan BU 1 dan rekap c serta φ dari regresi linier 3 benda uji.'
      },
      b5_perhitungan: (R) => {
        const ds = R.directShear;
        const dMax1 = Math.max(...ds.rows.map(row => row[0] ? row[0].dial : 0));
        const gayaMax1 = dMax1 * ds.cal;
        return {
          formulas: [
            { nama: 'a. Tegangan Normal (σ)', latex: '\\sigma_i = \\frac{P_{\\text{normal}, i}}{A}', asalVariabel: ['$P_{\\text{normal}}$ beban vertikal tiap BU (form); $A = \\pi r^2 = 3{,}14 \\times 3{,}155^2 = 31{,}256\\text{ cm}^2$'] },
            { nama: 'b–c. Gaya Geser (P) & Tegangan Geser (τ)', latex: 'P = \\text{Dial} \\times 0{,}540, \\qquad \\tau = \\frac{P}{A}', asalVariabel: ['$0{,}540$: kalibrasi proving ring; diambil $\\tau_{\\text{maks}}$ dari tiap benda uji'] },
            { nama: 'd. Parameter Mohr–Coulomb (c & φ)', latex: '\\tau_{\\text{maks}} = c + \\sigma \\cdot \\tan\\varphi \\implies \\varphi = \\arctan(\\text{slope})', asalVariabel: ['Regresi linier 3 titik $(\\sigma_1, \\tau_{\\text{maks},1}), (\\sigma_2, \\tau_{\\text{maks},2}), (\\sigma_3, \\tau_{\\text{maks},3})$'] }
          ],
          contohSubstitusiHtml: `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <div class="font-bold text-slate-900">Hasil Perhitungan 3 Benda Uji (Δ = +${_f(R.delta, 2)}):</div>
              <div>• Contoh BU 1: $\\sigma_1 = \\frac{3{,}229}{31{,}256} = ${_f(ds.sigma[0], 3)}\\text{ kg/cm}^2$; Dial maks $= ${_f(dMax1, 2)}$ → $P_1 = ${_f(dMax1, 2)} \\times 0{,}540 = ${_f(gayaMax1, 3)}\\text{ kg}$ → $\\tau_{\\text{maks},1} = \\frac{${_f(gayaMax1, 3)}}{31{,}256} = ${_f(ds.tauMax[0], 4)}\\text{ kg/cm}^2$.</div>
              <div class="grid grid-cols-3 gap-2">
                <div class="p-2 bg-white rounded border"><b>BU 1</b><br/>σ = ${_f(ds.sigma[0], 3)}<br/>τ maks = ${_f(ds.tauMax[0], 4)}</div>
                <div class="p-2 bg-white rounded border"><b>BU 2</b><br/>σ = ${_f(ds.sigma[1], 3)}<br/>τ maks = ${_f(ds.tauMax[1], 4)}</div>
                <div class="p-2 bg-white rounded border"><b>BU 3</b><br/>σ = ${_f(ds.sigma[2], 3)}<br/>τ maks = ${_f(ds.tauMax[2], 4)}</div>
              </div>
              <div>• Hasil Regresi: Kohesi <b class="text-blue-700">$c = ${_f(ds.c, 3)}\\text{ kg/cm}^2$</b> • Sudut geser dalam <b class="text-emerald-700">$\\varphi = ${_f(ds.phi, 2)}^\\circ$</b></div>
            </div>`,
          maknaHasil: [
            `Tanah memiliki kohesi $c = ${_f(ds.c, 3)}\\text{ kg/cm}^2$ dan sudut geser dalam $\\varphi = ${_f(ds.phi, 2)}^\\circ$ (perhatikan: karena $+\\Delta$ menambah semua dial dengan konstanta yang sama, nilai $c$ bergeser naik sementara kemiringan garis $\\varphi$ tetap $33{,}79^\\circ$!).`,
            'Nilai $\\varphi \\approx 33{,}8^\\circ$ yang cukup besar disertai kohesi ringan ($0{,}076$–$0{,}086\\text{ kg/cm}^2$) sangat sesuai dengan profil tanah berpasir berlempung (<i>clayey sand</i>) yang memiliki gesekan antarbutir pasir cukup baik.'
          ]
        };
      },
      b6_grafik: (R) => [
        {
          namaGrafik: 'Grafik Kuat Geser Langsung — Garis Keruntuhan Mohr–Coulomb (τ vs σ)',
          dicari: 'Menentukan nilai Kohesi (c) dan Sudut Geser Dalam (φ) secara grafis/regresi.',
          sumbuX: 'Tegangan Normal σ (kg/cm²) — skala linier 0–0,5 kg/cm² (1 kotak = 0,05 kg/cm² di MM Block).',
          sumbuY: 'Tegangan Geser Maksimum τ maks (kg/cm²) — skala linier dari 0 ke atas (1 kotak = 0,050 kg/cm²).',
          sumberData: 'Ketiga koordinat titik (σ, τ maks) berasal dari hasil perhitungan langkah a & c untuk BU 1, BU 2, dan BU 3.',
          caraBaca: `Tarik garis lurus regresi melalui 3 titik uji hingga memotong sumbu vertikal Y ($\\sigma = 0$). Titik potong tersebut adalah kohesi $c = ${_f(R.directShear.c, 3)}\\text{ kg/cm}^2$. Tarik garis bantu mendatar dari titik $(0, c)$, lalu ukur sudut antara garis envelope dan garis horizontal tersebut untuk memperoleh $\\varphi = ${_f(R.directShear.phi, 2)}^\\circ$.`
        }
      ],
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Wajib 3 benda uji UDS identik dari Tabung Shelby' },
          { ujiId: '3.1.1', label: '3.1.1 Kadar Air', nilai: 'Kelembapan memengaruhi kohesi c dan sudut geser φ' }
        ],
        keluarKe: [
          { ujiId: '2.1', label: '2.1 Sondir', nilai: 'Dipakai bersama qc/JHL untuk analisis daya dukung pondasi, lereng, & dinding penahan' },
          { ujiId: '3.10', label: '3.10 Triaksial', nilai: 'Alternatif pengujian kuat geser c & φ dengan kontrol drainase dan tekanan sel penuh' }
        ]
      }
    }
  },

  {
    id: '3.10',
    tahap: 'tahap5',
    kode: '3.10',
    title: 'Tes Triaksial (Triaxial Test — UU, CU, CD)',
    subtitle: 'Uji kuat geser dengan tekanan pengekang sel (σ₃) dari segala arah dan pembebanan aksial (σ₁) dengan kontrol drainase.',
    hasCalc: false,
    hasGraph: false,
    sampleType: 'UDS',
    statusLabel: 'Teori & Prosedur Saja',
    calcTab: null,
    graphCat: null,
    standards: ['SNI 2455:2015', 'ASTM D2850 (UU)'],
    sources: {
      laprak: ['BAB 3.10 TRIAKSIAL.docx', 'laporan kelompok/3.10 TRIAKSIAL..docx', 'resume teodas guntur/BAB 3.10 TRIAKSIAL.docx'],
      module: [],
      missing: ['Pengolahan data angka, konstruksi Lingkaran Mohr (σ₁ vs σ₃), form data lab, dan grafik belum tersedia di sumber (/laprak maupun /module). Di laprak hanya tercantum rumus regangan ε = ϑ/Lo.']
    },
    blocks: {
      b1_tujuan: `
        <p>Sesuai <code>BAB 3.10</code> dan <code>SNI 2455:2015</code>, <b>Tes Triaksial</b> bertujuan menentukan parameter kuat geser tanah (<b>kohesi $c$ dan sudut geser $\\varphi$</b>), kuat geser tak terdrainase (UU) dalam kondisi asli (<i>undisturbed</i>), serta memantau hubungan <b>tegangan sel/horizontal ($\\sigma_3$)</b> dan <b>tegangan utama vertikal ($\\sigma_1$)</b> beserta tekanan air pori.</p>`,
      b2_teori: `
        <p>Berbeda dengan Direct Shear yang memaksa tanah runtuh tepat di bidang belahan kotak geser, uji Triaksial membiarkan silinder tanah terbungkus membran karet di dalam sel air bertekanan (<i>chamber</i>) runtuh mencari bidang terlemahnya sendiri—persis seperti elemen tanah di bawah pondasi yang dihimpit tekanan tanah sekeliling (<b>$\\sigma_3$</b>) dan beban vertikal tambahan (<b>tegangan deviator $\\Delta\\sigma = \\sigma_1 - \\sigma_3$</b>).</p>
        <p class="mt-2">Ada <b>3 tipe pengujian Triaksial</b> berdasarkan kondisi keran drainase (<code>laporan kelompok 3.10</code>):</p>
        <ul class="list-disc pl-5 mt-2 space-y-1.5">
          <li><b>UU (<i>Unconsolidated Undrained</i> / Quick Test)</b>: Keran drainase tertutup selama penekanan sel maupun penggeseran. Mensimulasikan konstruksi cepat (mis. timbunan di atas lempung lunak di akhir konstruksi).</li>
          <li><b>CU (<i>Consolidated Undrained</i>)</b>: Sampel dibiarkan terkonsolidasi dulu di bawah $\\sigma_3$ (keran dibuka), lalu digeser cepat dengan keran tertutup. Contoh: tangki diisi cepat di atas tanah lempung yang sudah lama terkonsolidasi.</li>
          <li><b>CD (<i>Consolidated Drained</i>)</b>: Drainase terbuka saat konsolidasi maupun penggeseran lambat, sehingga tidak ada tekanan pori ekses (untuk analisis tegangan efektif jangka panjang).</li>
        </ul>
        <p class="mt-2">Rumus yang tercatat di <code>BAB 3.10</code> adalah regangan vertikal: $\\varepsilon = \\frac{\\vartheta}{L_o}$ (deformasi vertikal $\\vartheta$ dibagi tinggi awal $L_o$). Pengolahan data lengkap &amp; penggambaran Lingkaran Mohr <b>belum tersedia di sumber</b> (<code>/laprak</code> maupun <code>/module</code>).</p>`,
      b3_alat_prosedur: {
        alat: [
          'Pesawat Triaksial (triaxial cell/chamber, rangka tekan, proving ring)',
          'Kompresor tekanan air sel & penghisap udara (vacuum)',
          'Alat pengukur tegangan air pori (pore water pressure transducer)',
          'Membran karet pelindung sampel, batu pori, vaseline, sendok perata, ember, gelas ukur'
        ],
        bahan: ['2–3 buah benda uji silinder <b>Tanah Tak Terganggu (UDS)</b>, kertas pori, air suling pengisi chamber.'],
        prosedur: [
          'Siapkan 2–3 benda uji UDS, letakkan di dasar chamber yang dialasi kertas pori/batu pori.',
          'Pasang membran karet ke tabung pemasang sambil divakum agar menempel dinding tabung, selubungkan ke benda uji lalu lepaskan vakum.',
          'Tutup rapat chamber agar kedap bocor dan isi penuh dengan air menggunakan kompresor.',
          'Berikan tegangan sel ($\\sigma_3$) untuk sampel ke-1 sesuai tekanan overburden lapangan ($h$ pada dial pressure); untuk sampel ke-2 dan ke-3 gunakan tegangan sel berbeda (mis. $h + 0{,}5$).',
          'Jalankan pembebanan aksial secara teratur (laju ± 2% regangan) sambil mencatat bacaan proving ring dan tegangan air pori pada waktu tertentu hingga bacaan proving ring turun atau mencapai regangan 20%.'
        ],
        rawanSalah: [
          '<b>Membran karet bocor atau tidak rapat di O-ring</b> → air chamber masuk ke pori sampel dan merusak tegangan efektif / kondisi undrained.',
          '<b>Menggeser terlalu cepat pada uji CD</b> → air pori tidak sempat keluar sehingga menimbulkan tekanan pori ekses yang tidak diinginkan.',
          '<b>Menggunakan hanya 1 benda uji</b> → 1 lingkaran Mohr tidak cukup untuk menentukan garis selubung keruntuhan ($c$ dan $\\varphi$), wajib minimal 2–3 benda uji dengan $\\sigma_3$ berbeda.'
        ]
      },
      b4_form: {
        sampelAsal: 'Wajib memakai <b>Tanah Tak Terganggu (UDS)</b> (2–3 benda uji dengan tekanan sel $\\sigma_3$ bertingkat).',
        kolomForm: [
          { simbol: 'σ3', nama: 'Tekanan Sel / Chamber Pressure', satuan: 'kg/cm² atau kPa', fungsi: 'Mensimulasikan tekanan keliling lateral tanah di lapangan.' },
          { simbol: 't & ϑ', nama: 'Waktu & Deformasi Vertikal', satuan: 'mnt & mm', fungsi: 'Menghitung regangan vertikal $\\varepsilon = \\frac{\\vartheta}{L_0}$ (berhenti maks 20%).' },
          { simbol: 'Proving Ring', nama: 'Pembacaan Gaya Aksial (Deviator)', satuan: 'div', fungsi: 'Menghitung tegangan deviator $\\Delta\\sigma = \\sigma_1 - \\sigma_3$.' },
          { simbol: 'u', nama: 'Tegangan Air Pori', satuan: 'kPa / kg/cm²', fungsi: 'Menghitung tegangan efektif bila uji CU/CD.' }
        ],
        note: 'Form pencatatan angka & pengolahan data Triaksial belum tersedia di sumber (/laprak maupun /module).'
      },
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Wajib sampel UDS dari Tabung Shelby' },
          { ujiId: '3.1.1', label: '3.1.1 Kadar Air', nilai: 'Kadar air & kepadatan sangat memengaruhi hasil c dan φ' }
        ],
        keluarKe: [
          { ujiId: '3.8', label: '3.8 UCS', nilai: 'UCS adalah kasus khusus Triaksial UU dengan σ3 = 0' },
          { ujiId: '3.9', label: '3.9 Direct Shear', nilai: 'Sama-sama menghasilkan parameter kuat geser c dan φ untuk desain lereng/pondasi' }
        ]
      }
    }
  },

  {
    id: '3.11',
    tahap: 'tahap5',
    kode: '3.11',
    title: 'Uji Permeabilitas (Permeability Test — Constant Head)',
    subtitle: 'Menentukan koefisien permeabilitas/rembesan (k) melalui Hukum Darcy dengan tinggi tekan tetap (h = 70 cm).',
    hasCalc: true,
    hasGraph: false,
    sampleType: 'DS',
    statusLabel: 'Ada Hitungan',
    calcTab: 'permeabilitas',
    graphCat: null,
    standards: ['SNI 2435:2008 (Laprak)', 'ASTM D2434 Constant Head Test (Form UNJA)'],
    sources: {
      laprak: ['BAB 3.11 PERMEABILITAS.docx', 'laporan kelompok/3.11 PERMEABILITAS..docx', 'resume teodas guntur/BAB 3.11 PERMEABILITAS.docx'],
      module: ['analisis data kesimpulan/3.11 Uji Permeabilitas (Permeability Test).docx', 'Sheet PERMEABILITAS (.xlsx)']
    },
    blocks: {
      b1_tujuan: `
        <p>Uji <b>Permeabilitas</b> bertujuan menentukan <b>koefisien permeabilitas ($k$)</b>, yaitu seberapa cepat air mampu merembes melewati pori-pori tanah dalam kondisi jenuh.</p>
        <p class="mt-2">Dalam praktik teknik sipil, koefisien $k$ sangat menentukan perencanaan <b>dewatering (pengeringan galian)</b>, stabilitas rembesan di bawah bendungan/tanggul (bahaya <i>piping</i>), perencanaan drainase jalan, serta memperkirakan kecepatan aliran air pori selama konsolidasi.</p>`,
      b2_teori: `
        <p>Aliran air melalui pori tanah jenuh mengikuti <b>Hukum Darcy</b>: debit air $Q$ ($\\text{cm}^3/\\text{detik}$) sebanding dengan luas penampang aliran $A$ dan gradien hidraulik $i = h / L$, atau $Q = k \\cdot i \\cdot A$.</p>
        <p class="mt-2">Pada pengujian laboratorium dikenal dua metode utama (<code>laporan kelompok 3.11</code>):</p>
        <ul class="list-disc pl-5 mt-2 space-y-1">
          <li><b>Constant Head Test (Tinggi Tekan Tetap)</b>: Dipakai pada pengujian kita ($h = 70\\text{ cm}$ dijaga konstan, <code>ASTM D2434</code>). Cocok untuk tanah berbutir kasar/pasir hingga pasir berlanau yang aliran airnya cukup lancar untuk ditampung gelas ukur dalam waktu 30 detik.</li>
          <li><b>Falling Head Test (Tinggi Tekan Turun)</b>: Dipakai untuk tanah berbutir sangat halus/lempung dengan permeabilitas sangat kecil di mana perubahan tinggi air buret ($h_1 \\to h_2$) yang diamati.</li>
        </ul>`,
      b3_alat_prosedur: {
        alat: [
          'Permeameter silinder (diameter $D = 6{,}35\\text{ cm}$, tinggi sampel $L = 6\\text{ cm}$, luas $A = 31{,}6532\\text{ cm}^2$)',
          'Dua buah batu pori (atas & bawah) dan kertas saring',
          'Buret / tangki tinggi tekan konstan (h = 70 cm), selang penghubung, gelas ukur penampung, stopwatch, saringan No. 20, lem kayu, timbangan 0,1 g'
        ],
        bahan: ['Tanah lolos saringan No. 20 sebanyak 200 gram (cetak ulang / DS), air suling.'],
        prosedur: [
          'Ukur dimensi permeameter ($D, L$) dan timbang permeameter + batu pori + kertas saring.',
          'Masukkan contoh tanah 200 g ke dalam permeameter sehingga diapit oleh kertas saring dan batu pori di bagian atas serta bawah (rapatkan celah jika perlu agar air tidak bocor menyamping).',
          'Hubungkan permeameter dengan sumber air (tinggi tekan konstan $h = 70\\text{ cm}$), buka keran agar tanah jenuh air hingga air menetes lancar keluar dari bagian bawah tanpa gelembung.',
          'Siapkan gelas ukur di bawah saluran keluar, jalankan stopwatch selama tepat <b>$t = 30\\text{ detik}$</b> dan tampung seluruh air yang keluar ($V$).',
          'Ulangi pengukuran penampungan sebanyak <b>3 kali percobaan</b> ($V_1, V_2, V_3$) lalu hitung rata-rata koefisien permeabilitas $k$.'
        ],
        rawanSalah: [
          '<b>Adanya rongga/celah aliran di pinggir dinding silinder</b> → air menerobos lewat dinding bukan melewati pori tanah sehingga $k$ terbaca terlalu besar.',
          '<b>Sampel belum jenuh sempurna</b> (masih ada kantong udara di pori) → gelembung udara menyumbat aliran sehingga $k$ terbaca terlalu kecil.',
          '<b>Catatan perbedaan redaksional pada <code>BAB 3.11</code></b>: Di prosedur tertulis langkah membaca buret $h_2$ (gaya <i>falling head</i>), sedangkan Form UNJA, <code>module 3.11</code>, &amp; <i>Page Perhitungan</i> memakai <b>Constant Head Test</b> dengan $h = 70\\text{ cm}$ konstan dan waktu $t = 30\\text{ detik}$.'
        ]
      },
      b4_form: {
        sampelAsal: 'Memakai <b>Tanah Cetak Ulang / DS</b> (200 g lolos saringan No. 20 di prosedur lab; untuk tanah berbutir halus asli di lapangan bisa juga memakai UDS). Input Volume air tertampung $V_1, V_2, V_3$ ditambah +Δ NIM.',
        kolomForm: [
          { simbol: 'D, A, L', nama: 'Diameter, Luas, & Tinggi Benda Uji', satuan: 'cm & cm²', fungsi: 'D = 6,35 cm, A = 31,6532 cm² (memakai π = 3,14), L = 6,0 cm.' },
          { simbol: 'h', nama: 'Tinggi Tekan Konstan', satuan: 'cm', fungsi: 'Beda tinggi muka air tetap = 70,0 cm.' },
          { simbol: 'V', nama: 'Volume Air Tertampung (3 percobaan)', satuan: 'cm³ (ml)', fungsi: 'Volume air yang keluar selama 30 detik (+Δ NIM).' },
          { simbol: 't', nama: 'Waktu Penampungan', satuan: 'detik', fungsi: 'Tetap t = 30 detik.' },
          { simbol: 'Q & k', nama: 'Debit Aliran & Koefisien Permeabilitas', satuan: 'cm³/dt & cm/dt', fungsi: 'Menilai kemudahan tanah meloloskan air.' }
        ],
        note: 'Pada Page Perhitungan dipakai π = 3,14 persis sesuai PDF Kelompok 7 sehingga A = 0,25 × 3,14 × 6,35² = 31,6532 cm².'
      },
      b5_perhitungan: (R) => {
        const p = R.permeabilitas;
        return {
          formulas: [
            { nama: '1. Luas Penampang Benda Uji (A)', latex: 'A = \\frac{1}{4} \\times 3{,}14 \\times D^2', asalVariabel: ['$D = 6{,}35\\text{ cm}$ dari dimensi tabung permeameter'] },
            { nama: '2. Debit Aliran Air (Q)', latex: 'Q = \\frac{V}{t}', asalVariabel: ['$V$: volume air tertampung (cm³) pada tiap percobaan di form; $t = 30\\text{ detik}$'] },
            { nama: '3. Koefisien Permeabilitas Hukum Darcy (k)', latex: 'k = \\frac{Q \\cdot L}{A \\cdot h}', asalVariabel: ['$Q$ dari langkah 2; $L = 6\\text{ cm}$ (tinggi sampel); $A = 31{,}6532\\text{ cm}^2$; $h = 70\\text{ cm}$ (tinggi tekan air)'] }
          ],
          contohSubstitusiHtml: `
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <div class="font-bold text-slate-900">Hasil 3 Percobaan Constant Head (h = 70 cm, t = 30 dtk • Δ = +${_f(R.delta, 2)}):</div>
              <div>• $A = 0{,}25 \\times 3{,}14 \\times 6{,}35^2 =$ <b>${_f(p.A, 4)} cm²</b></div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                ${p.trials.map(tr => `<div class="p-2 bg-white rounded border"><b>Percobaan ${tr.no}</b><br/>$V = ${_f(tr.V, 2)}\\text{ cm}^3$<br/>$Q = \\frac{${_f(tr.V, 2)}}{30} = ${_f(tr.Q, 4)}\\text{ cm}^3/\\text{dt}$<br/>$k = \\frac{${_f(tr.Q, 4)} \\times 6}{${_f(p.A, 4)} \\times 70} =$ <b class="text-blue-700">${_f(tr.k, 6)} cm/dt</b></div>`).join('')}
              </div>
              <div>• Rata-rata Koefisien Permeabilitas: <b class="text-emerald-700">$k_{\\text{rata}} = ${_f(p.kAvg, 6)}\\text{ cm/detik}$</b></div>
            </div>`,
          maknaHasil: [
            _isK2()
              ? `Pada data Kelompok 2 (NIM aktif), diperoleh rata-rata $k = ${_f(p.kAvg, 6)}\\text{ cm/detik}$.`
              : `Nilai rata-rata $k = ${_f(p.kAvg, 6)}\\text{ cm/detik}$ (NIM=0: <code>0,007101 cm/dt</code>; NIM=62: <code>0,007157 cm/dt</code>).`,
            'Nilai ini menunjukkan tingkat <b>permeabilitas sedang</b> yang khas untuk tanah berjenis <b>pasir halus hingga lanau berpasir</b>—konsisten dengan hasil klasifikasi butiran pada modul 3.4!'
          ]
        };
      },
      b6_grafik: () => [],
      b7_korelasi: {
        masukDari: [
          { ujiId: '2.5', label: '2.5 Boring & Sampling', nilai: 'Sampel DS (200 g lolos No. 20)' },
          { ujiId: '3.3.1', label: '3.3.1 Analisa Saringan & 3.4 Klasifikasi', nilai: 'Dominasi fraksi pasir (SC) menjelaskan mengapa k tergolong sedang' }
        ],
        keluarKe: [
          { ujiId: '3.7', label: '3.7 Konsolidasi', nilai: 'Kecepatan keluarnya air pori saat konsolidasi (Cv) berhubungan erat dengan permeabilitas k' }
        ]
      }
    }
  }
);
