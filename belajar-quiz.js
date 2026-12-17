// ============================================================================
// BELAJAR QUIZ — Quiz Unik Per Modul Percobaan (59 Soal Total) + Kuis Campuran
// - Modul uji terapan: 3 soal spesifik (konsep/tujuan -> praktik/korelasi -> grafik/rumus)
// - Modul teori saja (2.2 SPT, 2.3 Vane Shear, 3.2.3 Batas Susut, 3.10 Triaksial):
//   2 soal ringan tentang tujuan & kegunaan agar teori inti mudah menempel
// - Kunci A/B/C/D tersebar merata (~15 per huruf) & bebas pengulangan berurutan
// ============================================================================
(function (global) {
  'use strict';

  const MODULE_QUIZZES = {
    '0': [
      {
        id: 'm0_q1',
        tahap: 'tahap0',
        modulId: '0',
        kategori: '1. Alur Hulu ke Hilir',
        pertanyaan: 'Mengapa rangkaian Mekanika Tanah selalu dimulai dari Investigasi Lapangan & Boring sebelum masuk ke uji laboratorium?',
        opsi: [
          'Supaya alat lab tidak cepat berkarat sebelum dipakai menimbang tanah.',
          'Karena rumus hitungan lab baru muncul setelah data CBR lapangan tercatat.',
          'Untuk mengetahui lapisan tanah asli di lokasi lebih dulu agar sampel DS & UDS diambil di titik yang tepat.',
          'Agar seluruh sampel basah bisa langsung dikeringkan terlebih dulu di lokasi proyek.'
        ],
        jawaban: 2,
        pembahasan: 'Tahap lapangan (Sondir/SPT/Boring Log) memetakan kondisi dan kedalaman lapisan tanah asli. Dari peta lapisan itulah kita tahu bagian mana yang diambil sebagai DS atau UDS untuk diuji di lab.'
      },
      {
        id: 'm0_q2',
        tahap: 'tahap0',
        modulId: '0',
        kategori: '2. Peta Korelasi',
        pertanyaan: 'Apa kegunaan utama membaca Tabel Peta Korelasi di Tahap 0 sebelum mempelajari tiap percobaan secara terpisah?',
        opsi: [
          'Melihat nilai hasil uji A (mis. $w$, $G_s$, atau $w_{\\text{opt}}$) mana saja yang menjadi input wajib untuk uji B dan C.',
          'Mengubah seluruh hasil uji mekanika menjadi angka N-SPT secara otomatis.',
          'Menyamakan semua satuan berat menjadi persen tanpa menimbang sampel.',
          'Menghilangkan kebutuhan uji Atterberg apabila nilai Sondir sudah diukur.'
        ],
        jawaban: 0,
        pembahasan: 'Pengujian Mektan saling terhubung: misalnya $w$ dan $G_s$ dipakai ulang di Pemadatan, Hidrometer, serta Konsolidasi, sedangkan $w_{\\text{opt}}$ Proctor menentukan kadar air campuran CBR.'
      },
      {
        id: 'm0_q3',
        tahap: 'tahap0',
        modulId: '0',
        kategori: '3. Konsep Grafik',
        pertanyaan: 'Mengapa dalam Page Grafik ada titik kurva yang berasal langsung dari kolom Form dan ada yang baru diplot setelah Perhitungan?',
        opsi: [
          'Karena grafik MM Block hanya menerima angka puluhan bulat.',
          'Karena semua grafik laboratorium dilarang memakai hasil penimbangan cawan.',
          'Karena setiap percobaan wajib dihitung dengan skala logaritmik di sumbu Y.',
          'Karena angka alat seperti kedalaman Sondir bisa langsung dibaca, sedangkan besaran seperti kadar air ($w$) atau kepadatan kering ($\\gamma_d$) harus dihitung dari massa dan volume dulu.'
        ],
        jawaban: 3,
        pembahasan: 'Angka pembacaan langsung (kedalaman, ketukan $N$, penetrasi piston) tersedia di Form, sedangkan variabel turunan ($w$, $\\gamma_d$, diameter Stokes, tegangan $\\tau$) harus dihitung lewat rumus dulu sebelum digambar.'
      }
    ],

    '2.1': [
      {
        id: 'm21_q1',
        tahap: 'tahap1',
        modulId: '2.1',
        kategori: '1. Konsep Konus Ganda',
        pertanyaan: 'Dua perlawanan tanah apakah yang diukur oleh kerucut bikonus pada uji Sondir (CPT)?',
        opsi: [
          'Kadar air alami (w) dan koefisien rembesan (k).',
          'Tahanan ujung konus ($PK / q_c$) dan gesekan selimut jaket ($HL = JP - PK$).',
          'Batas cair tanah dan nilai indeks pemampatan (Cc).',
          'Berat isi kering maksimum dan derajat kejenuhan.'
        ],
        jawaban: 1,
        pembahasan: 'Bacaan pertama manometer mengukur perlawanan ujung konus (PK), sedangkan bacaan kedua (JP) mengukur ujung + gesekan selimut sehingga selisih JP − PK memberi hambatan lekatan tanah.'
      },
      {
        id: 'm21_q2',
        tahap: 'tahap1',
        modulId: '2.1',
        kategori: '2. Praktik & Batas Alat',
        pertanyaan: 'Pada mesin sondir 2,5 ton, kapan manometer 0–60 kg/cm² diganti ke 0–250/500 kg/cm² dan kapan pengujian dihentikan?',
        opsi: [
          'Diganti di kedalaman 2 m; dihentikan setelah manometer menyentuh 60 kg/cm².',
          'Tidak pernah diganti selama pembacaan masih bisa dicatat tiap 20 cm.',
          'Diganti setiap ganti batang stang 1 m; dihentikan di kedalaman 5 m.',
          'Diganti saat JP > 60 kg/cm²; dihentikan jika manometer > 150 kg/cm² sebanyak 3 kali berurutan.'
        ],
        jawaban: 3,
        pembahasan: 'Manometer 0–60 kg/cm² sangat sensitif di tanah lunak dan harus diganti begitu JP melampaui 60 kg/cm² agar tidak jebol. Tiga pembacaan > 150 kg/cm² beruntun menandakan tanah keras telah tercapai.'
      },
      {
        id: 'm21_q3',
        tahap: 'tahap1',
        modulId: '2.1',
        kategori: '3. Peta Grafik Sondir',
        pertanyaan: 'Pada Grafik Sondir (MM Block), bagaimana kedudukan sumbu serta asal nilai JHL (Jumlah Hambatan Lekat)?',
        opsi: [
          'Sumbu Y ke bawah adalah waktu (menit); JHL diplot langsung dari PK × 20.',
          'Sumbu X adalah kedalaman (m); JHL merupakan rasio $\\frac{PK}{JP}$ dalam persen.',
          'Sumbu X adalah $PK$ (kg/cm²) & $JHL$ (kg/cm); Sumbu Y ke bawah adalah Kedalaman (m); JHL berasal dari akumulasi $HL \\times \\frac{20}{10}$.',
          'Grafik Sondir memakai sumbu X skala logaritmik diameter butiran.'
        ],
        jawaban: 2,
        pembahasan: 'Kedalaman ($0{,}00$–$10{,}80\\text{ m}$ per $0{,}20\\text{ m}$) diplot vertikal ke bawah di Sumbu Y, sedangkan Sumbu X atas menampilkan profil $PK$ dan akumulasi $JHL = \\sum\\left(HL \\times \\frac{20}{10}\\right)$ untuk menilai daya dukung lapisan.'
      }
    ],

    // 2.2 SPT — Teori & Prosedur Saja (Simple, fokus tujuan & kegunaan)
    '2.2': [
      {
        id: 'm22_q1',
        tahap: 'tahap1',
        modulId: '2.2',
        kategori: 'Tujuan & Kegunaan SPT',
        pertanyaan: 'Apakah tujuan dan kegunaan utama uji SPT (Standard Penetration Test) di proyek konstruksi?',
        opsi: [
          'Mengukur kepadatan & daya tahan dinamis lapisan tanah lapangan (nilai N-SPT) serta mengambil sampel contoh.',
          'Mengukur kecepatan aliran air pori melalui batu pori selama 24 jam penuh.',
          'Menentukan kadar air optimum pemadatan tanah timbunan di laboratorium.',
          'Mencari batas susut pat tanah kering menggunakan air raksa.'
        ],
        jawaban: 0,
        pembahasan: 'Uji SPT sangat berguna di lapangan untuk mengetahui kepadatan pasir maupun konsistensi lempung di tiap kedalaman lewat nilai N-SPT (biasa dipakai merencanakan pondasi dangkal maupun dalam).'
      },
      {
        id: 'm22_q2',
        tahap: 'tahap1',
        modulId: '2.2',
        kategori: 'Aturan Inti N-SPT',
        pertanyaan: 'Saat menghitung nilai N-SPT dari 3 tahap penetrasi @ 15 cm (total 45 cm), pukulan mana yang dijumlahkan dan mengapa 15 cm awal diabaikan?',
        opsi: [
          'Menjumlahkan N1 + N2 saja karena 15 cm ketiga terlalu dalam.',
          'Menjumlahkan seluruh pukulan N1 + N2 + N3 lalu dibagi tiga.',
          'Hanya mengambil pukulan N1 (0–15 cm) karena paling dekat permukaan.',
          'Menjumlahkan N2 + N3 (30 cm terakhir); 15 cm awal (N1) diabaikan karena dasar lubang bor umumnya sudah terganggu.'
        ],
        jawaban: 3,
        pembahasan: 'Ingat patokan praktisnya: palu $63{,}5\\text{ kg}$ dijatuhkan setinggi $76\\text{ cm}$. Penetrasi $15\\text{ cm}$ pertama hanya penyesuaian awal (seating) di dasar lubang bor yang kotor/terganggu, jadi $N\\text{-SPT} = N_2 + N_3$.'
      }
    ],

    // 2.3 Vane Shear — Teori & Prosedur Saja (Simple, fokus tujuan & kegunaan)
    '2.3': [
      {
        id: 'm23_q1',
        tahap: 'tahap1',
        modulId: '2.3',
        kategori: 'Tujuan & Kegunaan Vane Shear',
        pertanyaan: 'Uji Vane Shear (geser baling) di lapangan paling berguna untuk mengetahui parameter apa dan pada kondisi tanah jenis apa?',
        opsi: [
          'Koefisien permeabilitas (k) pada hamparan batu kerikil kasar.',
          'Kuat geser tak terdrainase (cu) secara langsung pada tanah lempung lunak hingga sedang yang jenuh.',
          'Nilai CBR subgrade pada perkerasan jalan raya berkepadatan tinggi.',
          'Persentase lolos saringan No. 200 di atas nampan basah.'
        ],
        jawaban: 1,
        pembahasan: 'Vane Shear (uji baling-baling putar) dirancang khusus untuk lempung lunak jenuh agar memperoleh nilai kuat geser tak terdrainase (cu) langsung di tempat.'
      },
      {
        id: 'm23_q2',
        tahap: 'tahap1',
        modulId: '2.3',
        kategori: 'Keunggulan Praktis Vane Shear',
        pertanyaan: 'Mengapa pada lempung yang sangat lunak, pengujian kuat geser sering lebih baik langsung memakai Vane Shear di tempat daripada mencabut sampel ke lab?',
        opsi: [
          'Supaya tanah lempung lunak berubah menjadi pasir padat saat diputar.',
          'Karena lempung sangat lunak tidak bisa diukur kadar airnya memakai oven.',
          'Karena lempung lunak gampang rusak/terganggu strukturnya bila dipotong dan diangkut ke lab.',
          'Karena alat Vane Shear sekaligus menghitung grafik distribusi ukuran butir.'
        ],
        jawaban: 2,
        pembahasan: 'Lempung lunak mudah kehilangan struktur alaminya ketika diambil dengan tabung dan dibawa jauh. Dengan menekan lalu memutar bilah baling langsung di tanah asli, kuat gesernya terjaga realistis.'
      }
    ],

    '2.4': [
      {
        id: 'm24_q1',
        tahap: 'tahap1',
        modulId: '2.4',
        kategori: '1. Konsep Volume Lubang',
        pertanyaan: 'Pada uji kepadatan lapangan Sand Cone (2.4), mengapa pasir kuarsa standar dituangkan lewat corong ke dalam lubang galian?',
        opsi: [
          'Sebagai pengganti berat piknometer saat mengukur berat jenis.',
          'Agar tanah dasar galian mengering sebelum dipadatkan kembali.',
          'Untuk menaikkan sudut geser dalam tanah dasar timbunan.',
          'Untuk mengukur secara akurat volume lubang galian yang bentuknya tidak beraturan.'
        ],
        jawaban: 3,
        pembahasan: 'Kita tidak bisa mengukur volume lubang galian tanah dengan penggaris karena dindingnya kasar. Dengan mengetahui berat jenis pasir kuarsa ($\\gamma_{\\text{sand}}$), berat pasir yang mengisi lubang langsung memberi volumenya.'
      },
      {
        id: 'm24_q2',
        tahap: 'tahap1',
        modulId: '2.4',
        kategori: '2. Titik Rawan Salah',
        pertanyaan: 'Kesalahan lapangan manakah yang membuat hasil volume lubang dan kepadatan tanah di uji Sand Cone menjadi tidak akurat?',
        opsi: [
          'Menimbang seluruh tanah basah hasil galian di wadah tertutup rapat.',
          'Lupa memperhitungkan berat pasir pengisi corong (W12) atau ada getaran alat berat saat pasir mengalir.',
          'Mengkalibrasi berat isi pasir kuarsa menggunakan tabung standar terlebih dahulu.',
          'Mengambil sedikit contoh tanah galian untuk dicek kadar airnya di oven.'
        ],
        jawaban: 1,
        pembahasan: 'Pasir yang tersisa di dalam corong bagian atas lubang bukan bagian isi lubang, jadi wajib dikurangi. Selain itu, getaran kendaraan di sekitar akan memadatkan pasir secara palsu di lubang.'
      },
      {
        id: 'm24_q3',
        tahap: 'tahap1',
        modulId: '2.4',
        kategori: '3. Korelasi Uji',
        pertanyaan: 'Setelah $\\gamma_b$ lapangan diperoleh dari Sand Cone, hasil dari dua uji BAB III manakah yang dipakai mengecek kepadatan kering lapangan & persentase mutunya?',
        opsi: [
          '3.1.1 Kadar Air (untuk hitung $\\gamma_d$ lapangan) & 3.5 Pemadatan Proctor ($\\gamma_{d\\text{ maks}}$ lab sebagai pembanding).',
          '3.8 Kuat Tekan Bebas dan 3.9 Direct Shear.',
          '3.2.1 Batas Cair dan 3.3.1 Analisa Saringan.',
          '3.7 Konsolidasi dan 3.11 Permeabilitas.'
        ],
        jawaban: 0,
        pembahasan: 'Kadar air lapangan mengubah $\\gamma_b$ menjadi kepadatan kering $\\gamma_d = \\frac{\\gamma_b}{1 + w/100}$. Lalu nilai $\\gamma_d$ lapangan dibagi $\\gamma_{d\\text{ maks}}$ hasil uji Pemadatan Proctor (3.5) untuk melihat apakah mencapai syarat $\\ge 95\\%$.'
      }
    ],

    '2.5': [
      {
        id: 'm25_q1',
        tahap: 'tahap1',
        modulId: '2.5',
        kategori: '1. Peran Boring Log',
        pertanyaan: 'Apa dua keluaran utama dari kegiatan Boring and Sampling (2.5) di lapangan?',
        opsi: [
          'Kurva Flow Curve Batas Cair dan grafik Taylor Konsolidasi.',
          'Catatan lapisan/warna tanah di Boring Log serta pengumpulan sampel DS dan UDS untuk uji lab.',
          'Nilai CBR pada penetrasi 2,54 mm dan nilai kadar air optimum.',
          'Bacaan manometer PK/JHL setiap interval kedalaman 20 cm.'
        ],
        jawaban: 1,
        pembahasan: 'Pada pengeboran tangan (di UNJA dicatat tiap 0,15 m sampai 1,50 m), praktikan mendokumentasikan profil visual tanah di Boring Log sambil memisahkan sampel DS dan UDS bagi uji BAB III.'
      },
      {
        id: 'm25_q2',
        tahap: 'tahap1',
        modulId: '2.5',
        kategori: '2. Cara Mengambil UDS',
        pertanyaan: 'Alat apa yang dipakai mengambil Undisturbed Sample (UDS) dan apa pantangan paling penting saat memasukkannya ke tanah?',
        opsi: [
          'Tabung Shelby berdinding tipis; pantang dipukul keras bila masih bisa ditekan perlahan dan harus disegel rapat.',
          'Mata bor Iwan Auger; harus diputar secepat mungkin dan dijemur terbuka di bawah matahari.',
          'Palu SPT 63,5 kg; tabung dibiarkan terbuka agar air porinya cepat menguap di jalan.',
          'Cawan aluminium oven; langsung dipanaskan 24 jam di lokasi pengeboran.'
        ],
        jawaban: 0,
        pembahasan: 'Tabung Shelby berujung tipis tajam ditekan stabil supaya tanah di dalamnya tidak remas/terkompresi, lalu kedua ujung diratakan dan dibungkus rapat agar kelembapan alaminya tidak kabur.'
      },
      {
        id: 'm25_q3',
        tahap: 'tahap1',
        modulId: '2.5',
        kategori: '3. Peta Sampel BAB III',
        pertanyaan: 'Manakah kelompok pengujian BAB III yang WAJIB memakai sampel utuh UDS (bukan DS)?',
        opsi: [
          'Analisa Saringan, Hidrometer, Atterberg, dan Pemadatan.',
          'Semua uji kadar air dan CBR cetakan tumbuk ulang.',
          'Konsolidasi (3.7), UCS (3.8), Direct Shear (3.9), dan Triaksial (3.10).',
          'Hanya Klasifikasi Tanah AASHTO dan USCS.'
        ],
        jawaban: 2,
        pembahasan: 'Uji konsolidasi (penurunan) dan kuat geser (UCS, Direct Shear, Triaksial) menilai perilaku struktur alami butir dan pori lapangan, sehingga wajib menggunakan sampel utuh UDS.'
      }
    ],

    '3.1.1': [
      {
        id: 'm311_q1',
        tahap: 'tahap2',
        modulId: '3.1.1',
        kategori: '1. Konsep Kadar Air',
        pertanyaan: 'Dalam rumus Kadar Air $w = \\frac{W_{\\text{air}}}{W_{\\text{kering}}} \\times 100\\%$, mengapa pembaginya memakai berat tanah KERING oven, bukan berat basah?',
        opsi: [
          'Karena massa butiran padat kering tetap konstan, sedangkan berat air selalu berubah-ubah oleh cuaca.',
          'Karena tanah basah mustahil ditimbang memakai timbangan digital lab.',
          'Supaya kadar air tanah selalu di bawah 5% untuk semua jenis lempung.',
          'Karena cawan aluminium akan meleleh jika ditimbang bersama tanah basah.'
        ],
        jawaban: 0,
        pembahasan: 'Acuan massa harus tetap agar konsisten membandingkan kondisi tanah dari waktu ke waktu; yang konstan hanyalah berat mineral padat keringnya ($W_2 - W_3$).'
      },
      {
        id: 'm311_q2',
        tahap: 'tahap2',
        modulId: '3.1.1',
        kategori: '2. Titik Rawan Salah Lab',
        pertanyaan: 'Saat menimbang tiga cawan kadar air, kelalaian apa yang sering menjebak mahasiswa baik di meja timbang maupun saat menghitung rumus?',
        opsi: [
          'Memakai suhu oven tepat 110 °C selama 24 jam penuh.',
          'Mendinginkan cawan sebelum menimbang W2.',
          'Menimbang cawan kosong terlebih dahulu lalu memberi kode label UDS dan DS.',
          'Menunda penimbangan $W_1$ sehingga air menguap, atau salah menukar penyebut menjadi $(W_3 - W_2)$ alih-alih $(W_2 - W_3)$.'
        ],
        jawaban: 3,
        pembahasan: '$W_1$ harus cepat ditimbang sebelum kelembapan alami kabur, dan selalu ingat logika rumus $w = \\frac{W_1 - W_2}{W_2 - W_3} \\times 100\\%$ (Berat Air dibagi Berat Tanah Kering), jangan sampai tertukar huruf cawan!'
      },
      {
        id: 'm311_q3',
        tahap: 'tahap2',
        modulId: '3.1.1',
        kategori: '3. Korelasi & Sampel',
        pertanyaan: 'Mengapa pada data UNJA kadar air rata-rata sampel UDS jauh lebih tinggi dari DS, dan ke uji mana prinsip w ini dipakai ulang?',
        opsi: [
          'Karena sampel UDS direndam di piknometer; prinsipnya dipakai hanya di Hidrometer.',
          'Karena UDS berasal dari galian permukaan terbuka; prinsipnya dipakai hanya di Batas Susut.',
          'Karena UDS diambil di lapisan lempung dalam (1,05–1,50 m) dalam tabung tersegel; prinsipnya dipakai ulang di Sand Cone, Pemadatan, CBR, dan Konsolidasi.',
          'Karena sampel UDS dioven lebih singkat dibanding DS.'
        ],
        jawaban: 2,
        pembahasan: 'Sampel UDS terlindung di tabung Shelby sehingga kelembapan aslinya utuh. Prinsip penimbangan cawan basah-kering (w) menjadi hitungan dasar di hampir seluruh uji lanjutan BAB II & III.'
      }
    ],

    '3.1.2': [
      {
        id: 'm312_q1',
        tahap: 'tahap2',
        modulId: '3.1.2',
        kategori: '1. Konsep Berat Spesifik',
        pertanyaan: 'Besaran fisis apa yang sebenarnya diukur oleh nilai Berat Spesifik (Gs) melalui piknometer?',
        opsi: [
          'Perbandingan kepadatan kering seluruh bongkah tanah terhadap berat udara.',
          'Perbandingan berat jenis butiran mineral padat tanah murni terhadap air suling (dikoreksi ke 27,5 °C).',
          'Persentase kadar air saat tanah mulai retak di pelat kaca.',
          'Kecepatan rembesan air dalam waktu 30 detik.'
        ],
        jawaban: 1,
        pembahasan: 'Gs mengukur kerapatan materi butiran mineralnya sendiri (tanpa pori udara maupun pori air), umumnya sekitar 2,65–2,85 untuk mineral tanah.'
      },
      {
        id: 'm312_q2',
        tahap: 'tahap2',
        modulId: '3.1.2',
        kategori: '2. Titik Rawan Salah Lab',
        pertanyaan: 'Mengapa campuran tanah dan air di dalam piknometer wajib dididihkan / divakum sebelum ditimbang penuh air (W3)?',
        opsi: [
          'Agar gelembung udara keluar habis; bila tertinggal, W3 tampak lebih ringan dan Gs terbaca terlalu rendah.',
          'Supaya tanah basah berubah wujud menjadi partikel kerikil keras.',
          'Agar berat piknometer kosong (W1) berkurang sebesar 5 gram.',
          'Karena suhu air tidak memengaruhi pembacaan massa jenis air.'
        ],
        jawaban: 0,
        pembahasan: 'Udara terjebak menempati ruang namun sangat ringan, membuat penyebut volume terdesak $W_4 + (W_2 - W_1) - W_3$ pada rumus $G_s = \\frac{W_2 - W_1}{W_4 + (W_2 - W_1) - W_3}$ membesar palsu sehingga nilai $G_s$ turun.'
      },
      {
        id: 'm312_q3',
        tahap: 'tahap2',
        modulId: '3.1.2',
        kategori: '3. Korelasi Antar-Uji',
        pertanyaan: 'Hasil nilai Gs dari 3.1.2 menjadi input penting pada tiga uji lanjutan yaitu...',
        opsi: [
          '2.1 Sondir, 2.2 SPT, dan 2.3 Vane Shear.',
          '3.2.1 Batas Cair, 3.2.2 Batas Plastis, dan 3.6 CBR.',
          '3.3.1 Analisa Saringan dan 3.9 Direct Shear saja.',
          '3.3.2 Hidrometer (Hukum Stokes), 3.5 Pemadatan (kurva ZAV), dan 3.7 Konsolidasi (Hs & Sr).'
        ],
        jawaban: 3,
        pembahasan: 'Gs menentukan kecepatan jatuh butiran halus di Hidrometer (konstanta K & koreksi c), menyusun garis jenuh 100% (ZAV) di Pemadatan, dan menghitung tinggi padatan Hs di Konsolidasi.'
      }
    ],

    '3.2.1': [
      {
        id: 'm321_q1',
        tahap: 'tahap2',
        modulId: '3.2.1',
        kategori: '1. Konsep Batas Cair',
        pertanyaan: 'Dalam kurva konsistensi tanah, apa arti fisik nilai Batas Cair (Liquid Limit / LL)?',
        opsi: [
          'Kadar air di mana kepadatan kering Proctor mencapai puncaknya.',
          'Kadar air minimum ketika pengeringan tidak menyusutkan tanah lagi.',
          'Kadar air peralihan tanah dari sifat plastis (bisa dibentuk) menjadi mulai berperilaku seperti cairan kental.',
          'Persentase air yang menetes keluar saat uji Permeabilitas.'
        ],
        jawaban: 2,
        pembahasan: 'Jika kadar air tanah terus dinaikkan melewati nilai LL, daya lekat antarpartikel melemah sehingga tanah kehilangan kekuatan gesernya dan mengalir seperti lumpur.'
      },
      {
        id: 'm321_q2',
        tahap: 'tahap2',
        modulId: '3.2.1',
        kategori: '2. Praktik Alat Casagrande',
        pertanyaan: 'Pada pengujian alat Casagrande, kapan pemutaran engkol dan penghitungan jumlah ketukan (N) tepat dihentikan?',
        opsi: [
          'Ketika mangkuk kuningan mencapai tinggi jatuh 25 cm.',
          'Saat celah alur selebar 12,7 mm (0,5 inci) di tengah tanah tepat bersentuhan/menutup.',
          'Ketika diameter gulungan tanah sudah retak pada ukuran 3 mm.',
          'Setelah 65 kali tumbukan tanpa melihat kondisi alur tanah.'
        ],
        jawaban: 1,
        pembahasan: 'Kita menggali alur standar dengan alat grooving di mangkuk Casagrande, lalu memutar engkol (± 2 ketukan/detik) sampai kedua sisi alur menutup sepanjang ~12,7 mm.'
      },
      {
        id: 'm321_q3',
        tahap: 'tahap2',
        modulId: '3.2.1',
        kategori: '3. Peta Grafik Flow Curve',
        pertanyaan: 'Pada Grafik Flow Curve (3.2.1), data apakah yang diplot ke Sumbu X vs Sumbu Y dan di mana nilai LL dibaca?',
        opsi: [
          'Sumbu X = Kadar air form; Sumbu Y = Berat cawan; LL dibaca pada ketukan ke-10.',
          'Sumbu X = Penetrasi piston; Sumbu Y = Beban; LL dibaca pada 2,54 mm.',
          'Sumbu X = Diameter butir; Sumbu Y = Persen lolos; LL dibaca pada 50%.',
          'Sumbu X = Jumlah ketukan $N$ (Form, skala log); Sumbu Y = Kadar air hitung (linier); $LL$ dibaca pada $N = 25$.'
        ],
        jawaban: 3,
        pembahasan: 'Empat titik ketukan $N$ dari Form diplot ke sumbu mendatar logaritmik melawan kadar air hasil oven tiap titik. Tarik regresi garis lurus dan baca kadar air tepat pada $N = 25$.'
      }
    ],

    '3.2.2': [
      {
        id: 'm322_q1',
        tahap: 'tahap2',
        modulId: '3.2.2',
        kategori: '1. Kriteria Batas Plastis',
        pertanyaan: 'Kapan gulungan tanah di atas pelat kaca dinyatakan tepat menunjukkan kondisi Batas Plastis (Plastic Limit / PL)?',
        opsi: [
          'Ketika benang tanah digiling hingga diameter ± 3 mm (1/8 inci) tepat mulai retak dan hampir putus.',
          'Ketika pasta tanah masih menempel lengket di telapak tangan dan sangat basah.',
          'Setelah alur di mangkuk Casagrande menutup sepanjang 12,7 mm dalam 25 ketukan.',
          'Saat tanah kering hancur menjadi serbuk lolos saringan No. 200.'
        ],
        jawaban: 0,
        pembahasan: 'PL adalah kadar air batas terendah saat tanah masih bersifat plastis. Tandanya adalah gulungan ~3 mm mulai kehilangan kelenturan dan retak-retak.'
      },
      {
        id: 'm322_q2',
        tahap: 'tahap2',
        modulId: '3.2.2',
        kategori: '2. Rumus PI & Makna',
        pertanyaan: 'Bagaimana rumus Indeks Plastisitas (PI) dan apa maknanya jika suatu tanah memiliki PI sangat besar?',
        opsi: [
          '$PI = LL + PL$; berarti tanah didominasi oleh pasir kasar tidak kohesif.',
          '$PI = \\frac{PL}{LL}$; berarti tanah sangat cepat mengalirkan air seperti kerikil.',
          '$PI = LL - PL$; rentang kadar air plastis tanah lebar, biasanya kaya lempung dengan potensi kembang-susut tinggi.',
          '$PI = LL \\times 0{,}73$; berarti tanah memenuhi syarat bebas banjir.'
        ],
        jawaban: 2,
        pembahasan: '$PI = LL - PL$ mengukur lebar zona plastis tanah. Tanah dengan $PI$ besar (mis. $> 17\\%$) cenderung sangat kohesif dan sensitif terhadap perubahan kadar air.'
      },
      {
        id: 'm322_q3',
        tahap: 'tahap2',
        modulId: '3.2.2',
        kategori: '3. Korelasi & Sumber LL',
        pertanyaan: 'Selain memakai data kadar air gulungan (PL), mengapa uji 3.2.2 selalu berdampingan dengan 3.2.1 sebelum datanya masuk ke Klasifikasi Tanah (3.4)?',
        opsi: [
          'Karena nilai PL menggantikan % lolos saringan No. 200 di kurva saringan.',
          'Karena alat Casagrande dipakai untuk memadatkan cetakan CBR 3×30.',
          'Karena cawan PL harus dicelupkan ke dalam piknometer 3.1.2.',
          'Karena nilai $LL$ dari Flow Curve (3.2.1) wajib ada untuk menghitung $PI = LL - PL$ yang diplot di Grafik Casagrande (3.4).'
        ],
        jawaban: 3,
        pembahasan: 'Di lembar Atterberg & Klasifikasi 3.4, kedua angka (LL dari 3.2.1 dan PL dari 3.2.2) bersatu menghasilkan PI untuk membaca klasifikasi USCS dan AASHTO.'
      }
    ],

    // 3.2.3 Batas Susut — Teori & Prosedur Saja (Simple, fokus tujuan & kegunaan)
    '3.2.3': [
      {
        id: 'm323_q1',
        tahap: 'tahap2',
        modulId: '3.2.3',
        kategori: 'Tujuan & Kegunaan Batas Susut',
        pertanyaan: 'Apa tujuan dan kegunaan utama mengetahui nilai Batas Susut (Shrinkage Limit / SL) pada tanah di lapangan?',
        opsi: [
          'Menentukan koefisien keseragaman Cu dari ukuran pasir kasar.',
          'Mengukur daya dukung piston CBR saat memadatkan perkerasan aspal.',
          'Menghitung jumlah pukulan palu SPT pada kedalaman 1,40 m.',
          'Mengetahui batas kadar air terendah ketika pengeringan tidak lagi menyusutkan volume tanah, berguna menilai potensi retak/susut.'
        ],
        jawaban: 3,
        pembahasan: 'Selama air berkurang di atas SL, tanah terus menyusut dan bisa memicu retakan atau pergeseran fondasi. Di bawah SL, penyusutan volume total tanah sudah berhenti.'
      },
      {
        id: 'm323_q2',
        tahap: 'tahap2',
        modulId: '3.2.3',
        kategori: 'Prinsip Sederhana Air Raksa',
        pertanyaan: 'Mengapa volume pat tanah kering pada uji Batas Susut diukur dengan merendamnya dalam air raksa (merkuri), bukan air biasa?',
        opsi: [
          'Karena air raksa lebih ringan daripada udara sehingga pat mengambang.',
          'Karena air biasa langsung meresap masuk ke pori tanah kering, sedangkan air raksa tidak membasahi tanah sehingga volume tumpahannya akurat.',
          'Supaya pat tanah kering cepat melarut menjadi suspensi Hidrometer.',
          'Karena air raksa selalu memiliki berat jenis sama persis dengan air suling (1,00).'
        ],
        jawaban: 1,
        pembahasan: 'Tegangan permukaan air raksa sangat tinggi dan tidak membasahi permukaan tanah kering, sehingga cairan raksa yang meluap keluar cawan benar-benar sama dengan volume luar benda uji.'
      }
    ],

    '3.3.1': [
      {
        id: 'm331_q1',
        tahap: 'tahap3',
        modulId: '3.3.1',
        kategori: '1. Konsep Pemisah Butiran',
        pertanyaan: 'Dalam Analisa Saringan (3.3.1), saringan standar manakah yang memisahkan tanah berbutir kasar (pasir/kerikil) vs berbutir halus (lanau/lempung)?',
        opsi: [
          'Saringan No. 4 (4,75 mm).',
          'Saringan No. 10 (2,00 mm).',
          'Saringan No. 40 (0,425 mm).',
          'Saringan No. 200 (0,075 mm).'
        ],
        jawaban: 3,
        pembahasan: 'Lubang No. 200 (0,075 mm) adalah batas paling kecil pada susunan ayakan standar dan menjadi batas resmi pembagi fraksi kasar dengan fraksi halus.'
      },
      {
        id: 'm331_q2',
        tahap: 'tahap3',
        modulId: '3.3.1',
        kategori: '2. Titik Rawan Hitungan',
        pertanyaan: 'Kesalahan hitung yang sering terjadi pada tabel Analisa Saringan adalah...',
        opsi: [
          'Menjumlahkan berat tanah dari saringan paling atas ke bawah (Σw kumulatif).',
          'Mengabaikan Σw kumulatif (memakai berat tertahan tiap ayakan satu per satu untuk % Lolos).',
          'Menimbang massa yang tertahan di wadah paling bawah (PAN).',
          'Menggunakan total berat seluruh saringan termasuk PAN sebagai penyebut.'
        ],
        jawaban: 1,
        pembahasan: 'Persentase tertahan di saringan ke-$i$ berasal dari jumlah kumulatif semua butir yang tertahan dari atas sampai ayakan tersebut ($\\Sigma w$), baru kemudian $\\%\\text{ Lolos} = 100\\% - \\%\\text{ Tertahan}$.'
      },
      {
        id: 'm331_q3',
        tahap: 'tahap3',
        modulId: '3.3.1',
        kategori: '3. Asal Grafik Semi-Log',
        pertanyaan: 'Pada Grafik Analisa Saringan (kertas semi-log SNI), besaran apa di Sumbu X vs Y dan kapan kurvanya butuh disambung ke Hidrometer?',
        opsi: [
          'Sumbu X = Diameter ayakan (skala log), Y = % Lolos (linier); butuh Hidrometer bila lolos No. 200 masih tinggi sehingga $D_{10}$ belum terbaca.',
          'Sumbu X = Waktu getar mesin; Y = Berat air menguap; disambung bila lolos No. 4 di bawah 5%.',
          'Sumbu X = Kadar air; Y = Berat isi kering; disambung bila kurva memotong garis ZAV.',
          'Sumbu X = Jumlah ketukan; Y = % Tertahan; disambung untuk mencari nilai LL.'
        ],
        jawaban: 0,
        pembahasan: 'Bila tanah lolos No. 200 $> 10\\%$ (seperti pada sampel Kelompok 7 $= 19{,}67\\%$), kurva berhenti di atas garis $10\\%$ sehingga pembacaan $D_{10}$ harus dilanjutkan lewat Hidrometer (3.3.2).'
      }
    ],

    '3.3.2': [
      {
        id: 'm332_q1',
        tahap: 'tahap3',
        modulId: '3.3.2',
        kategori: '1. Konsep Hukum Stokes',
        pertanyaan: 'Mengapa ukuran partikel lanau & lempung (< 0,075 mm) diukur menggunakan prinsip pengendapan di air (Hidrometer), bukan ayakan biasa?',
        opsi: [
          'Karena kawat saringan di bawah 0,075 mm terlalu halus, sedangkan kecepatan jatuh partikel di air (Hukum Stokes) sebanding dengan ukurannya.',
          'Karena butiran lempung akan langsung mengapung ke permukaan air jika disaring.',
          'Supaya butiran kerikil ikut larut dengan larutan natrium silikat.',
          'Karena alat hidrometer tidak perlu dikalibrasi oleh suhu maupun berat jenis.'
        ],
        jawaban: 0,
        pembahasan: 'Sesuai Hukum Stokes, partikel lebih besar cepat mengendap ke dasar gelas ukur, sementara partikel halus tetap melayang lebih lama sehingga dapat dihitung diameternya dari pembacaan hidrometer terhadap waktu.'
      },
      {
        id: 'm332_q2',
        tahap: 'tahap3',
        modulId: '3.3.2',
        kategori: '2. Korelasi Input Wajib',
        pertanyaan: 'Dua nilai kunci dari pengujian lain yang masuk ke rumus Analisa Hidrometer adalah...',
        opsi: [
          'Kadar air optimum (3.5) dan kohesi Direct Shear (3.9).',
          'Nilai CBR 5,08 mm (3.6) dan rasio gesekan Sondir (2.1).',
          'Berat Spesifik $G_s$ (3.1.2) untuk konstanta Stokes $K$ & koreksi $c$, serta $\\%\\text{ Lolos No. 200}$ (3.3.1) untuk persentase gabungan $N\'$.',
          'Batas Plastis (3.2.2) dan panjang lintasan drainase Konsolidasi (3.7).'
        ],
        jawaban: 2,
        pembahasan: 'Hukum Stokes membutuhkan kerapatan partikel padat (Gs dari 3.1.2), sedangkan persentase halus Hidrometer dikalikan % lolos No. 200 (dari 3.3.1) agar kurva Ansar dan Anhid menyatu mulus.'
      },
      {
        id: 'm332_q3',
        tahap: 'tahap3',
        modulId: '3.3.2',
        kategori: '3. Asal Grafik & Parameter Cu/Cc',
        pertanyaan: 'Setelah segmen Saringan & Hidrometer digabung pada grafik semi-log, nilai $D_{10}$, $D_{30}$, dan $D_{60}$ dipakai untuk menghitung apa?',
        opsi: [
          'Batas Cair ($LL$) dan Indeks Plastisitas ($PI$).',
          'Koefisien Keseragaman $C_u = \\frac{D_{60}}{D_{10}}$ dan Koefisien Kelengkungan $C_c = \\frac{D_{30}^2}{D_{10} \\cdot D_{60}}$.',
          'Berat isi kering maksimum dan kadar air optimum.',
          'Koefisien konsolidasi Cv dan permeabilitas k.'
        ],
        jawaban: 1,
        pembahasan: 'Diameter efektif $D_{10}$, $D_{30}$, dan $D_{60}$ dari kurva gabungan dipakai mengevaluasi gradasi butiran lewat $C_u$ dan $C_c$ (untuk mengklasifikasikan bergradasi baik vs buruk).'
      }
    ],

    '3.4': [
      {
        id: 'm34_q1',
        tahap: 'tahap3',
        modulId: '3.4',
        kategori: '1. Kegunaan AASHTO vs USCS',
        pertanyaan: 'Apa perbedaan peran utama sistem klasifikasi AASHTO dan USCS di bidang teknik sipil?',
        opsi: [
          'Keduanya hanya digunakan jika pengujian lapangan Sondir gagal dilakukan.',
          'AASHTO hanya berlaku untuk tanah lempung merah; USCS hanya untuk kerikil sungai.',
          'USCS khusus menghitung tebal aspal jalan; AASHTO menghitung rembesan bendungan.',
          'AASHTO fokus menilai tanah dasar/timbunan jalan raya; USCS digunakan lebih luas untuk pondasi, bendungan, & lereng.'
        ],
        jawaban: 3,
        pembahasan: 'Klasifikasi AASHTO (A-1 s/d A-7) dirancang untuk teknik jalan raya, sedangkan USCS (GW, SP, SC, CL, CH, dll.) banyak dipakai di konstruksi pondasi, tanggul, dan struktur tanah umum.'
      },
      {
        id: 'm34_q2',
        tahap: 'tahap3',
        modulId: '3.4',
        kategori: '2. Batas Saringan No. 200',
        pertanyaan: 'Agar tidak tertukar saat membaca tabel klasifikasi, berapakah batas % lolos No. 200 pemisah tanah berbutir kasar vs halus pada AASHTO dan USCS?',
        opsi: [
          'AASHTO batasnya 50% lolos No. 200; USCS batasnya 35% lolos No. 200.',
          'AASHTO batasnya 35% lolos No. 200; USCS batasnya 50% lolos No. 200.',
          'Keduanya mematok tepat 12% lolos saringan No. 40.',
          'AASHTO mematok 25% dan USCS mematok 75%.'
        ],
        jawaban: 1,
        pembahasan: 'Di AASHTO kelompok berbutir adalah <= 35% lolos No. 200, sedangkan di USCS tanah berbutir kasar (G/S) jika <= 50% lolos No. 200 (lebih dari separuh tertahan).'
      },
      {
        id: 'm34_q3',
        tahap: 'tahap3',
        modulId: '3.4',
        kategori: '3. Peta Grafik Casagrande',
        pertanyaan: 'Pada Grafik Plastisitas Casagrande (Sumbu X = LL, Sumbu Y = PI dari uji Atterberg), bagaimana cara membedakan lempung (C) vs lanau (M)?',
        opsi: [
          'Titik di kanan LL = 50% pasti pasir bersih (SW).',
          'Titik di sebelah kiri LL = 20% pasti kerikil (GW).',
          'Titik di atas Garis A ($PI = 0{,}73(LL - 20)$) bersifat lempung ($C$); di bawah Garis A bersifat lanau/organik ($M/O$).',
          'Garis U memisahkan antara kelompok A-1 dan A-7 di AASHTO.'
        ],
        jawaban: 2,
        pembahasan: 'Peta Casagrande menghubungkan langsung hasil 3.2.1 & 3.2.2 (LL, PI) ke klasifikasi USCS: Garis A membagi C (atas) vs M/O (bawah), dan batas LL = 50% membagi L (rendah) vs H (tinggi).'
      }
    ],

    '3.5': [
      {
        id: 'm35_q1',
        tahap: 'tahap4',
        modulId: '3.5',
        kategori: '1. Tujuan Pemadatan Proctor',
        pertanyaan: 'Dua nilai penting apa yang dicari dari kurva uji Pemadatan (Compaction Proctor) untuk mengontrol timbunan proyek?',
        opsi: [
          'Batas cair (LL) dan batas plastis (PL).',
          'Kohesi (c) dan sudut geser dalam (φ).',
          'Kadar air optimum ($w_{\\text{opt}}$) dan kepadatan kering maksimum ($\\gamma_{d\\text{ maks}}$).',
          'Koefisien konsolidasi (Cv) dan permeabilitas (k).'
        ],
        jawaban: 2,
        pembahasan: 'Uji pemadatan menemukan seberapa banyak air yang paling pas ($w_{\\text{opt}}$) agar alat pemadat menghasilkan tanah sepadat mungkin ($\\gamma_{d\\text{ maks}}$).'
      },
      {
        id: 'm35_q2',
        tahap: 'tahap4',
        modulId: '3.5',
        kategori: '2. Korelasi & Pengovenan',
        pertanyaan: 'Selain menjadi pembanding kepadatan uji Sand Cone (2.4), ke uji manakah kadar air optimum $w_{\\text{opt}}$ dari Pemadatan dipakai langsung?',
        opsi: [
          '3.6 CBR (patokan kadar air pencampuran benda uji CBR) & kurva ZAV memakai $G_s$ dari 3.1.2.',
          '2.1 Sondir (patokan tekanan manometer awal).',
          '3.3.1 Analisa Saringan (menentukan berat tertahan saringan No. 4).',
          '2.3 Vane Shear (mengatur kecepatan putaran bilah baling).'
        ],
        jawaban: 0,
        pembahasan: 'Pemadatan menerima $G_s$ dari 3.1.2 untuk garis ZAV serta memakai prosedur cawan kadar air 3.1.1; outputnya ($w_{\\text{opt}}$ & $\\gamma_{d\\text{ maks}}$) mengalir ke uji CBR dan kontrol Sand Cone.'
      },
      {
        id: 'm35_q3',
        tahap: 'tahap4',
        modulId: '3.5',
        kategori: '3. Peta Grafik & Kurva ZAV',
        pertanyaan: 'Pada Grafik Pemadatan ($X = w$ hitung, $Y = \\gamma_d$ hitung), apa arti Garis Zero Air Voids ($ZAV$ / $S=100\\%$)?',
        opsi: [
          'Garis target minimal agar tanah boleh melampaui ke kanan atas kurva ZAV.',
          'Batas kepadatan kering teoritis saat seluruh pori terisi 100% air tanpa udara; kurva tes lab tidak boleh melampauinya.',
          'Garis rata-rata penurunan tanah konsolidasi setelah 24 jam.',
          'Batas pemisah antara lempung (C) dan lanau (M).'
        ],
        jawaban: 1,
        pembahasan: 'Secara fisik pori tanah tidak pernah terisi lebih dari 100% air. Jadi garis ZAV menjadi garis pengontrol: bila kurva hasil uji menembus ZAV, ada kesalahan ukur massa/volume/Gs.'
      }
    ],

    '3.6': [
      {
        id: 'm36_q1',
        tahap: 'tahap4',
        modulId: '3.6',
        kategori: '1. Tujuan & Kegunaan CBR',
        pertanyaan: 'Nilai CBR (%) yang dihasilkan di laboratorium dipakai perencana jalan raya terutama untuk menentukan...',
        opsi: [
          'Tebal lapis perkerasan jalan (aspal/beton) berdasarkan daya dukung relatif tanah dasarnya.',
          'Kedalaman pemasangan tiang pancang di atas batu keras.',
          'Debit air pompa pengeringan galian (dewatering).',
          'Kadar lumpur maksimal pada agregat beton bertulang.'
        ],
        jawaban: 0,
        pembahasan: 'Semakin rendah nilai CBR subgrade, semakin tebal lapis pondasi dan perkerasan yang dibutuhkan agar jalan tidak amblas menahan beban lalu lintas.'
      },
      {
        id: 'm36_q2',
        tahap: 'tahap4',
        modulId: '3.6',
        kategori: '2. Variasi Tumbukan & Korelasi',
        pertanyaan: 'Mengapa pada CBR dibuat 3 benda uji dengan 3×10, 3×30, dan 3×65 tumbukan memakai kadar air dari uji Pemadatan (3.5)?',
        opsi: [
          'Agar mahasiswa dapat membuang dua hasil percobaan yang paling rendah.',
          'Untuk mengubah tanah kohesif menjadi kerikil bergradasi baik.',
          'Karena cetakan CBR hanya muat 10 tumbukan di bagian atas.',
          'Untuk memetakan kenaikan CBR seiring naiknya kepadatan ($\\gamma_d$) pada kondisi kadar air optimum Proctor.'
        ],
        jawaban: 3,
        pembahasan: 'Tiga energi tumbukan menghasilkan kurva hubungan kepadatan kering vs CBR sehingga insinyur bisa membaca nilai CBR desain pada target pemadatan lapangan.'
      },
      {
        id: 'm36_q3',
        tahap: 'tahap4',
        modulId: '3.6',
        kategori: '3. Peta Grafik & Beban Standar',
        pertanyaan: 'Pada Grafik Penetrasi CBR (X = Penurunan mm Form, Y = Beban kN), berapakah pembagi beban standar di penetrasi 2,54 mm dan 5,08 mm?',
        opsi: [
          '20,02 kN di 2,54 mm dan 13,35 kN di 5,08 mm.',
          'Keduanya dibagi beban tetap 10,00 kN lalu dikali 100%.',
          '13,35 kN pada penetrasi 2,54 mm dan 20,02 kN pada penetrasi 5,08 mm, lalu diambil yang terbesar.',
          'Dibagi dengan nilai kohesi cu dari mesin tekan UCS.'
        ],
        jawaban: 2,
        pembahasan: 'Sesuai standar batu pecah California: beban pada penurunan 2,54 mm dibagi 13,35 kN, dan pada 5,08 mm dibagi 20,02 kN (dalam %). Nilai terbesar dijadikan CBR cetakan tersebut.'
      }
    ],

    '3.7': [
      {
        id: 'm37_q1',
        tahap: 'tahap5',
        modulId: '3.7',
        kategori: '1. Tujuan Konsolidasi 1D',
        pertanyaan: 'Dua informasi rekayasa paling utama yang diprediksi dari uji Konsolidasi (Cc dan Cv) pada tanah lempung jenuh adalah...',
        opsi: [
          'Besar penurunan tanah jangka panjang (Cc) dan lamanya waktu penurunan itu berlangsung (Cv).',
          'Tebal lapis aspal lentur dan mutu beton pondasi.',
          'Berat jenis pasir kuarsa Sand Cone dan nilai N-SPT.',
          'Persentase kerikil di atas saringan No. 4 dan batas susut.'
        ],
        jawaban: 0,
        pembahasan: 'Konsolidasi mengukur seberapa jauh tanah termampatkan saat air porinya keluar terdesak beban bangunan (lewat Indeks Kompresi Cc) dan seberapa cepat prosesnya selesai (lewat Cv).'
      },
      {
        id: 'm37_q2',
        tahap: 'tahap5',
        modulId: '3.7',
        kategori: '2. Korelasi Sampel & Titik Awal',
        pertanyaan: 'Karena sampel oedometer wajib memakai UDS utuh, parameter indeks apa yang dibutuhkan di awal untuk menghitung tinggi padatan (Hs) dan angka pori awal (e0)?',
        opsi: [
          'Kadar air optimum Proctor dan nilai CBR 2,54 mm.',
          'Batas Plastis (PL) dan % lolos saringan No. 40.',
          'Kadar Air awal $w_0$ (3.1.1) untuk mencari berat kering $W_k$ & Berat Spesifik $G_s$ (3.1.2 / $2{,}650$ di form).',
          'Bacaan PK dan JHL dari uji Sondir lapangan.'
        ],
        jawaban: 2,
        pembahasan: 'Sampel UDS tidak boleh dioven dulu sebelum dibebani; $w_0$ dipakai mengonversi berat basah $W_b$ menjadi $W_k = \\frac{W_b}{1 + w_0/100}$, lalu dengan $G_s$ dan luas ring $A$ diperoleh $H_s$ serta $e_0 = \\frac{H_o - H_s}{H_s}$.'
      },
      {
        id: 'm37_q3',
        tahap: 'tahap5',
        modulId: '3.7',
        kategori: '3. Peta Grafik e-p & Taylor',
        pertanyaan: 'Apa perbedaan utama fungsi kurva Angka Pori ($e$ vs $p$) dengan tiga Kurva Akar Waktu Taylor ($\\sqrt{t}$ vs arloji $R$) pada uji Konsolidasi?',
        opsi: [
          'Kurva Taylor mencari kadar air optimum, sedangkan kurva $e$-$p$ mencari sudut geser dalam.',
          'Kurva Taylor memakai sumbu Y untuk tegangan normal dan sumbu X untuk regangan.',
          'Kedua kurva langsung diplot tanpa ada konversi waktu maupun angka pori.',
          'Kurva $e$-$p$ menampilkan penurunan total dan $C_c$ tiap tingkat beban, sedangkan Kurva Taylor mencari $t_{90}$ (garis $1{,}15\\times$) untuk menghitung koefisien $C_v$.'
        ],
        jawaban: 3,
        pembahasan: 'Dari grafik $e$ vs $p$ kita melihat perilaku pemampatan dan nilai $C_c$; dari grafik $\\sqrt{t}$ (Taylor) dengan sumbu Y arloji $R$ terbalik ke bawah, kita peroleh $\\sqrt{t_{90}} \\rightarrow t_{90} \\rightarrow C_v$.'
      }
    ],

    '3.8': [
      {
        id: 'm38_q1',
        tahap: 'tahap5',
        modulId: '3.8',
        kategori: '1. Konsep & Rumus UCS',
        pertanyaan: 'Pada uji Kuat Tekan Bebas / UCS (tanpa pengekangan samping, $\\sigma_3 = 0$), apa hubungan antara kuat tekan bebas $q_u$ dengan kuat geser tak terdrainase $c_u$?',
        opsi: [
          '$c_u = 2 \\times q_u$.',
          '$c_u = \\frac{q_u}{2}$ (separuh dari tegangan puncak $q_u$).',
          '$c_u = q_u \\cdot \\tan(\\varphi)$.',
          '$c_u = \\frac{q_u}{1 - \\varepsilon}$.'
        ],
        jawaban: 1,
        pembahasan: 'Secara geometris pada lingkaran Mohr dengan $\\sigma_3 = 0$ dan asumsi $\\varphi_u = 0$ untuk lempung jenuh cepat runtuh, jari-jari lingkarannya persis setengah diameter puncak tekan ($c_u = \\frac{q_u}{2}$).'
      },
      {
        id: 'm38_q2',
        tahap: 'tahap5',
        modulId: '3.8',
        kategori: '2. Praktik Koreksi Luas',
        pertanyaan: 'Mengapa perhitungan tegangan aksial UCS memakai luas penampang terkoreksi $A_{\\text{kor}} = \\frac{A_0}{1 - \\varepsilon}$?',
        opsi: [
          'Karena sebagian air menguap selama penekanan sehingga sampel menyusut kecil.',
          'Karena faktor kalibrasi dial proving ring selalu dikalikan 10.',
          'Karena ketika silinder UDS ditekan memendek, bagian tengahnya menggelembung sehingga luas penampangnya bertambah besar.',
          'Supaya luas awal dalam $\\text{mm}^2$ langsung berubah menjadi satuan liter.'
        ],
        jawaban: 2,
        pembahasan: 'Dengan volume tanah diasumsikan tetap selama penekanan cepat, berkurangnya tinggi memaksa luas melintangnya melebar sebesar $\\frac{1}{1 - \\varepsilon}$, sehingga luas tertekan sebenarnya lebih besar daripada $A_0$.'
      },
      {
        id: 'm38_q3',
        tahap: 'tahap5',
        modulId: '3.8',
        kategori: '3. Peta Grafik UCS',
        pertanyaan: 'Pada Grafik UCS (MM Block), besaran apa yang diplot di Sumbu X dan Y, serta bagaimana nilai qu dibaca?',
        opsi: [
          'Sumbu X = Tegangan normal; Sumbu Y = Kohesi; dibaca saat regangan 0%.',
          'Sumbu X = Waktu (detik); Sumbu Y = Volume air; dibaca pada detik ke-30.',
          'Sumbu X = Penurunan (mm); Sumbu Y = Beban CBR; dibaca pada 2,54 mm.',
          'Sumbu X = Regangan aksial $\\varepsilon$ (%); Sumbu Y = Tegangan aksial $\\sigma$ (kg/cm²) hasil hitungan; nilai puncak kurva adalah $q_u$.'
        ],
        jawaban: 3,
        pembahasan: 'Pembacaan dial penurunan dan dial beban di Form dikonversi menjadi regangan ($\\varepsilon$) dan tegangan ($\\sigma = \\frac{P}{A_{\\text{kor}}}$). Puncak tertinggi kurva itulah nilai $q_u$.'
      }
    ],

    '3.9': [
      {
        id: 'm39_q1',
        tahap: 'tahap5',
        modulId: '3.9',
        kategori: '1. Tujuan Direct Shear',
        pertanyaan: 'Dua parameter kuat geser tanah apakah yang dihasilkan dari uji Kuat Geser Langsung (Direct Shear) untuk analisis lereng & fondasi?',
        opsi: [
          'Kadar air optimum (w_opt) dan berat isi kering maksimum.',
          'Kohesi ($c$) dan Sudut Geser Dalam ($\\varphi$).',
          'Indeks kompresi (Cc) dan angka pori awal (e0).',
          'Perlawanan konus (qc) dan hambatan lekat (JHL).'
        ],
        jawaban: 1,
        pembahasan: 'Direct Shear memisahkan daya lekat alami antarpartikel (kohesi $c$) dan gesekan saling mengunci antarbutir akibat beban normal (sudut geser dalam $\\varphi$).'
      },
      {
        id: 'm39_q2',
        tahap: 'tahap5',
        modulId: '3.9',
        kategori: '2. Praktik 3 Benda Uji',
        pertanyaan: 'Mengapa pada pengujian Direct Shear wajib disiapkan 3 benda uji UDS identik dengan 3 tingkat beban normal ($\\sigma$) yang berbeda?',
        opsi: [
          'Supaya mahasiswa cukup melaporkan rata-rata beban paling ringan saja.',
          'Untuk menggantikan fungsi saringan No. 4, No. 10, dan No. 40.',
          'Karena kotak geser akan patah jika diisi satu benda uji bertekanan kecil.',
          'Untuk membentuk minimal 3 titik pasangan ($\\sigma, \\tau_{\\text{maks}}$) guna menarik garis keruntuhan Mohr-Coulomb.'
        ],
        jawaban: 3,
        pembahasan: 'Sebuah garis lurus ($\\tau = c + \\sigma \\tan\\varphi$) tidak bisa ditarik hanya dari satu uji geser; dibutuhkan minimal tiga titik tegangan normal yang meningkat agar kemiringan $\\varphi$ dan titik potong $c$ akurat.'
      },
      {
        id: 'm39_q3',
        tahap: 'tahap5',
        modulId: '3.9',
        kategori: '3. Peta Grafik Mohr-Coulomb',
        pertanyaan: 'Pada Grafik Direct Shear (Sumbu X = $\\sigma$, Sumbu Y = $\\tau_{\\text{maks}}$ dari hitungan BU 1–3), bagaimana membaca nilai $c$ dan $\\varphi$?',
        opsi: [
          'Nilai $c$ = titik potong di sumbu X ($\\tau = 0$); $\\varphi$ = tinggi kurva maksimum.',
          'Nilai $c$ = selisih $\\sigma_3 - \\sigma_1$; $\\varphi$ = angka pembacaan dial di menit ke-4.',
          'Titik potong garis regresi pada Sumbu Y ($\\sigma = 0$) adalah kohesi $c$, sedangkan sudut kemiringan garis adalah $\\varphi$.',
          'Nilai $c$ dan $\\varphi$ dibaca di puncak parabola pada regangan 25%.'
        ],
        jawaban: 2,
        pembahasan: 'Perpotongan garis envelope keruntuhan terhadap sumbu vertikal Y (saat $\\sigma = 0$) adalah nilai kohesi $c$ (kg/cm²), sedangkan kemiringannya terhadap garis mendatar memberi sudut geser $\\varphi$ ($^\\circ$).'
      }
    ],

    // 3.10 Triaksial — Teori & Prosedur Saja (Simple, fokus tujuan & kegunaan)
    '3.10': [
      {
        id: 'm310_q1',
        tahap: 'tahap5',
        modulId: '3.10',
        kategori: 'Tujuan & Keunggulan Triaksial',
        pertanyaan: 'Dibandingkan Direct Shear dan UCS, apa keunggulan utama uji Triaksial dalam memodelkan kondisi tanah sebenarnya di dalam bumi?',
        opsi: [
          'Silinder tanah UDS ditekan dari segala sisi oleh tekanan keliling air ($\\sigma_3$) dan drainase air porinya bisa dikontrol.',
          'Alatnya hanya memerlukan palu 2,5 kg dan tidak membutuhkan benda uji UDS.',
          'Dapat mengukur langsung persentase lolos saringan No. 200 di dalam sel kaca.',
          'Hanya membutuhkan waktu 30 detik memakai tinggi tekan air 70 cm.'
        ],
        jawaban: 0,
        pembahasan: 'Di dalam tanah asli, elemen tanah mengalami tekanan ke segala arah ($\\sigma_3$) sekaligus perubahan tekanan air pori. Triaksial meniru kondisi ini jauh lebih realistis dibanding bidang geser tetap di kotak geser.'
      },
      {
        id: 'm310_q2',
        tahap: 'tahap5',
        modulId: '3.10',
        kategori: 'Kegunaan 3 Tipe (UU, CU, CD)',
        pertanyaan: 'Kapan insinyur geoteknik memakai hasil uji Triaksial tipe UU (Unconsolidated Undrained) vs CD (Consolidated Drained)?',
        opsi: [
          'UU khusus untuk menghitung berat jenis Gs; CD untuk menghitung CBR subgrade.',
          'UU hanya dilakukan pada batu pecah kering; CD hanya pada tanah di bawah muka pasir.',
          'Keduanya selalu menghasilkan angka kohesi dan sudut geser yang sama persis.',
          'UU untuk analisis beban cepat jangka pendek (air pori belum sempat keluar); CD untuk stabilitas jangka panjang saat air pori sudah tuntas terdrainase.'
        ],
        jawaban: 3,
        pembahasan: 'Tiga mode Triaksial (UU, CU, CD) mencerminkan skenario konstruksi nyata: pembangunan cepat di atas lempung jenuh (UU) hingga kestabilan lereng bertahun-tahun setelah selesai dibangun (CD).'
      }
    ],

    '3.11': [
      {
        id: 'm3_11_q1',
        tahap: 'tahap5',
        modulId: '3.11',
        kategori: '1. Kegunaan Permeabilitas',
        pertanyaan: 'Koefisien permeabilitas ($k$) yang dihasilkan dari Hukum Darcy digunakan di teknik sipil terutama untuk...',
        opsi: [
          'Menghitung besarnya batas cair tanah pada 25 kali ketukan.',
          'Menentukan jumlah pukulan palu $63{,}5\\text{ kg}$ pada lubang bor.',
          'Merencanakan pengeringan galian (dewatering), analisis rembesan & bahaya piping di bawah bendungan, serta drainase.',
          'Menentukan perbandingan beban CBR pada penetrasi $2{,}54\\text{ mm}$.'
        ],
        jawaban: 2,
        pembahasan: 'Permeabilitas ($k$) menunjukkan seberapa mudah atau cepat air mengalir melewati pori tanah—sangat vital untuk menghitung debit rembesan di bawah tanggul/bendungan dan merancang pompa galian.'
      },
      {
        id: 'm3_11_q2',
        tahap: 'tahap5',
        modulId: '3.11',
        kategori: '2. Constant Head vs Falling Head',
        pertanyaan: 'Mengapa Form UNJA memakai metode Constant Head (tinggi tekan $h = 70\\text{ cm}$ tetap, $t = 30\\text{ dtk}$) ketimbang Falling Head pada sampel kita?',
        opsi: [
          'Karena Constant Head khusus dipakai untuk lempung kedap yang airnya menetes berhari-hari.',
          'Karena sampel pasir halus / pasir berlanau (SC / A-2-4) mengalirkan air cukup lancar untuk ditampung gelas ukur pada tinggi tekan konstan.',
          'Karena air raksa tidak dapat mengalir melalui batu pori silinder.',
          'Supaya luas penampang silinder tidak perlu dihitung dari diameter $D$.'
        ],
        jawaban: 1,
        pembahasan: 'Constant Head cocok untuk tanah berpasir atau pasir berlanau berkecepatan rembesan sedang agar volume air $V$ mudah tertampung cepat. Falling Head disiapkan khusus untuk tanah lempung sangat kedap.'
      },
      {
        id: 'm3_11_q3',
        tahap: 'tahap5',
        modulId: '3.11',
        kategori: '3. Titik Rawan Salah Lab',
        pertanyaan: 'Pada pengujian permeabilitas Constant Head ($k = \\frac{Q \\cdot L}{A \\cdot h}$), kecerobohan apa yang membuat nilai $k$ terbaca terlalu besar secara palsu?',
        opsi: [
          'Adanya rongga bocor di pinggir dinding silinder sehingga air langsung lolos menyamping tanpa menembus pori tanah.',
          'Menutup celah dinding silinder rapat sempurna dengan lem kayu / seal.',
          'Menunggu hingga gelembung udara tersisa di pori tanah agar menyumbat aliran.',
          'Memakai air suling bertemperatur ruangan 27,5 °C.'
        ],
        jawaban: 0,
        pembahasan: 'Bila terdapat celah di tepi dinding permeameter, air mencari jalur paling mudah lewat pinggir silinder. Debit $Q = \\frac{V}{t}$ tampak besar dan nilai $k = \\frac{Q \\cdot L}{A \\cdot h}$ terhitung melonjak keliru.'
      }
    ]
  };

  function getAllQuestions() {
    const out = [];
    Object.keys(MODULE_QUIZZES).forEach((modId) => {
      MODULE_QUIZZES[modId].forEach((q) => out.push(q));
    });
    return out;
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  // Ambil 15 soal acak berimbang lintas seluruh modul (2-3 per tahap) lalu urutkan mengalir Tahap 0 -> Tahap 5
  function pickExamQuestionIds(count = 15) {
    const quotas = [
      { tahap: 'tahap0', take: 2 },
      { tahap: 'tahap1', take: 3 },
      { tahap: 'tahap2', take: 3 },
      { tahap: 'tahap3', take: 2 },
      { tahap: 'tahap4', take: 2 },
      { tahap: 'tahap5', take: 3 }
    ];
    const all = getAllQuestions();
    const chosen = [];
    const usedIds = new Set();

    quotas.forEach((qt) => {
      const pool = shuffleArr(all.filter((q) => q.tahap === qt.tahap));
      pool.slice(0, qt.take).forEach((q) => {
        if (chosen.length < count && !usedIds.has(q.id)) {
          chosen.push(q);
          usedIds.add(q.id);
        }
      });
    });

    if (chosen.length < count) {
      shuffleArr(all).forEach((q) => {
        if (chosen.length < count && !usedIds.has(q.id)) {
          chosen.push(q);
          usedIds.add(q.id);
        }
      });
    }

    const stageOrder = { tahap0: 0, tahap1: 1, tahap2: 2, tahap3: 3, tahap4: 4, tahap5: 5 };
    chosen.sort((a, b) => (stageOrder[a.tahap] ?? 9) - (stageOrder[b.tahap] ?? 9));
    return chosen.map((q) => q.id);
  }

  function buildExamOptionPerms(questionIds) {
    const perms = {};
    (questionIds || []).forEach((id) => {
      perms[id] = shuffleArr([0, 1, 2, 3]);
    });
    return perms;
  }

  global.BELAJAR_QUIZZES = {
    moduleQuizzes: MODULE_QUIZZES,
    getAllQuestions: getAllQuestions,
    pickExamQuestionIds: pickExamQuestionIds,
    buildExamOptionPerms: buildExamOptionPerms
  };
})(typeof window !== 'undefined' ? window : globalThis);
