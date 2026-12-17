// ============================================================================
// BELAJAR QUIZ — Soal Mengalir Bertahap (Dasar -> Lab -> Korelasi -> Grafik)
// Pengecoh setara tapi ringkas, kunci A/B/C/D seimbang, aman dari tebak huruf
// ============================================================================
(function (global) {
  'use strict';

  const STAGE_QUIZZES = {
    // TAHAP 0 — Pengantar & Peta Besar (dibuat ringan supaya pemula langsung paham alurnya)
    tahap0: [
      {
        id: 't0_q1',
        tahap: 'tahap0',
        modulId: '0',
        kategori: '1. Konsep Dasar',
        pertanyaan: 'Mengapa rangkaian praktikum Mekanika Tanah selalu dimulai dari Investigasi Lapangan lalu Boring & Sampling, bukan langsung uji lab?',
        opsi: [
          'Supaya alat lab tidak cepat aus saat menimbang pasir.',
          'Karena semua rumus hitungan lab baru muncul setelah nilai CBR diukur.',
          'Untuk mengetahui kondisi & lapisan tanah asli dulu sebelum mengambil sampel yang tepat ke lab.',
          'Agar sampel tanah di lapangan bisa langsung dikeringkan dengan sinar matahari.'
        ],
        jawaban: 2,
        pembahasan: 'Tahap hulu di lapangan membaca daya dukung dan susunan lapisan tanah asli terlebih dulu. Dari situ baru kita tahu di kedalaman mana sampel DS dan UDS harus diambil untuk diuji di laboratorium.'
      },
      {
        id: 't0_q2',
        tahap: 'tahap0',
        modulId: '2.5',
        kategori: '2. Beda Sampel',
        pertanyaan: 'Apa perbedaan utama antara Disturbed Sample (DS) dan Undisturbed Sample (UDS)?',
        opsi: [
          'DS dipakai jika tanahnya teraduk/diayak ulang; UDS dijaga utuh dengan Tabung Shelby.',
          'DS diambil memakai Tabung Shelby berdinding tipis; UDS dikeruk bebas dengan sekop.',
          'DS hanya berisi air tanah murni; UDS hanya berisi kerikil kasar kering.',
          'Keduanya memiliki fungsi yang sama persis dan boleh ditukar di semua uji lab.'
        ],
        jawaban: 0,
        pembahasan: 'DS (terganggu) berubah struktur alaminya dan cocok untuk uji indeks, saringan, serta pemadatan. UDS (tak terganggu) ditekan masuk Tabung Shelby agar susunan butir dan kadar air alaminya tetap utuh untuk uji kekuatan dan penurunan.'
      },
      {
        id: 't0_q3',
        tahap: 'tahap0',
        modulId: '3.1.1',
        kategori: '3. Korelasi Uji',
        pertanyaan: 'Di Tabel Peta Korelasi Tahap 0, hasil uji dasar manakah yang paling sering dipakai ulang di uji lain (Sand Cone, Pemadatan, CBR, dan Konsolidasi)?',
        opsi: [
          'Sondir (qc dan JHL).',
          'Batas Susut (SL).',
          'Kuat Geser Vane Shear.',
          'Kadar Air (w) hasil pengovenan.'
        ],
        jawaban: 3,
        pembahasan: 'Kadar Air (w) dari cawan oven dipakai di hampir seluruh pengujian lanjutan untuk mengubah berat tanah basah menjadi berat kering (Wd) maupun mengevaluasi kepadatan kering.'
      },
      {
        id: 't0_q4',
        tahap: 'tahap0',
        modulId: '0',
        kategori: '4. Peta Grafik',
        pertanyaan: 'Mengapa sebagian grafik di Page Grafik baru bisa digambar setelah menghitung tabel terlebih dulu, tidak langsung dari catatan mentah di form?',
        opsi: [
          'Karena kertas grafik MM Block hanya bisa dipakai untuk skala logaritmik.',
          'Karena besaran seperti kadar air (%) dan kepadatan kering harus dihitung dulu dari data timbangan.',
          'Karena semua catatan mentah di form lapangan wajib dibuang setelah praktikum selesai.',
          'Karena jumlah pukulan Sondir dan kedalaman tanah harus dikalikan 100 lebih dulu.'
        ],
        jawaban: 1,
        pembahasan: 'Data seperti kedalaman atau jumlah ketukan memang tercatat langsung di form. Namun koordinat grafik seperti kadar air (%), berat isi kering, atau tegangan geser wajib dikonversi melalui rumus timbangan/kalibrasi terlebih dahulu.'
      }
    ],

    // TAHAP 1 — BAB II: Investigasi Lapangan
    tahap1: [
      {
        id: 't1_q1',
        tahap: 'tahap1',
        modulId: '2.1',
        kategori: '1. Konsep Dasar',
        pertanyaan: 'Pada uji Sondir (CPT), gaya perlawanan tanah apa saja yang diukur oleh ujung kerucut ganda (bikonus)?',
        opsi: [
          'Berat jenis butiran (Gs) dan batas cair (LL).',
          'Kadar air alami dan kecepatan aliran rembesan.',
          'Kepadatan cetakan Proctor dan nilai CBR desain.',
          'Perlawanan ujung konus (PK/qc) dan gesekan selimut (HL/fs).'
        ],
        jawaban: 3,
        pembahasan: 'Konus ganda mengukur tahanan langsung di ujung kerucut (PK) lalu pada bacaan kedua mengukur ujung + selimut gesek (JP), sehingga selisihnya memberikan hambatan gesek selubung tanah.'
      },
      {
        id: 't1_q2',
        tahap: 'tahap1',
        modulId: '2.1',
        kategori: '2. Praktik Lab/Lapangan',
        pertanyaan: 'Saat menyondir dengan manometer 0–60 kg/cm², kapan alat tersebut harus diganti ke manometer kapasitas besar (0–250 kg/cm²)?',
        opsi: [
          'Begitu masuk kedalaman 0,40 m walaupun bacaannya masih 15 kg/cm².',
          'Ketika Jumlah Perlawanan (JP/qt) mulai melewati 60 kg/cm² agar jarum tidak rusak.',
          'Setelah pembacaan mencapai 150 kg/cm² sebanyak lima kali berturut-turut.',
          'Hanya setelah batang stang sondir seluruhnya ditarik kembali ke permukaan.'
        ],
        jawaban: 1,
        pembahasan: 'Manometer 0–60 kg/cm² dipakai di lapisan awal agar pembacaan teliti. Begitu tekanan melampaui 60 kg/cm², manometer harus diganti ke kapasitas besar (dan uji dihentikan jika > 150 kg/cm² sebanyak 3 kali berturut-turut).'
      },
      {
        id: 't1_q3',
        tahap: 'tahap1',
        modulId: '2.4',
        kategori: '3. Korelasi Uji',
        pertanyaan: 'Uji Sand Cone (2.4) mengukur berat isi basah lapangan (γb). Nilai apakah yang dibutuhkan dari uji lain untuk mendapatkan kepadatan kering & mutu pemadatannya?',
        opsi: [
          'Kadar Air (3.1.1) dan γd maksimum hasil Pemadatan (3.5).',
          'Batas Cair (3.2.1) dan kohesi Direct Shear (3.9).',
          'Diameter butir D10 (3.3.2) dan kuat tekan bebas (3.8).',
          'Koefisien konsolidasi Cv (3.7) dan nilai N-SPT (2.2).'
        ],
        jawaban: 0,
        pembahasan: 'Kadar air lapangan mengubah berat isi basah (γb) menjadi berat isi kering (γd), lalu dibandingkan terhadap γd maksimum dari uji Pemadatan Proctor untuk menilai derajat kepadatan.'
      },
      {
        id: 't1_q4',
        tahap: 'tahap1',
        modulId: '2.1',
        kategori: '4. Peta Grafik',
        pertanyaan: 'Pada Grafik Sondir di Page Grafik, sumbu apakah yang bergerak vertikal ke arah bawah dan apa parameter yang dibaca?',
        opsi: [
          'Sumbu vertikal = PK (kg/cm²); dicari besarnya kohesi tanah.',
          'Sumbu vertikal = Waktu penetrasi; dicari nilai kadar air optimum.',
          'Sumbu vertikal = Kedalaman (m); dibaca profil PK & JHL tiap 0,20 m serta letak tanah keras.',
          'Sumbu vertikal = Jumlah pukulan palu; dibaca nilai Batas Plastis.'
        ],
        jawaban: 2,
        pembahasan: 'Grafik Sondir memplot kedalaman (0,00–10,80 m) ke arah bawah pada Sumbu Y terhadap nilai PK dan JHL di Sumbu X atas, sehingga lapisan lunak hingga kedalaman tanah keras langsung terlihat.'
      }
    ],

    // TAHAP 2 — BAB III: Indeks Properties & Konsistensi
    tahap2: [
      {
        id: 't2_q1',
        tahap: 'tahap2',
        modulId: '3.1.1',
        kategori: '1. Konsep Dasar',
        pertanyaan: 'Dalam rumus Kadar Air (w), mengapa massa air di pori dibagi dengan massa tanah KERING oven, bukan massa tanah basah?',
        opsi: [
          'Karena massa butiran padat kering bersifat tetap sebagai acuan, tidak berubah oleh cuaca.',
          'Karena tanah basah tidak bisa ditimbang di atas timbangan laboratorium.',
          'Karena massa air tidak pernah memengaruhi perhitungan volume pori tanah.',
          'Supaya nilai kadar air selalu berada di bawah 10% pada semua jenis lempung.'
        ],
        jawaban: 0,
        pembahasan: 'Jumlah air di tanah terus berubah mengikuti hujan atau penguapan, sedangkan berat butiran padat kering konstan. Pembagi tetap inilah yang menjadi standar dalam semua perhitungan geoteknik.'
      },
      {
        id: 't2_q2',
        tahap: 'tahap2',
        modulId: '3.1.2',
        kategori: '2. Praktik Lab',
        pertanyaan: 'Pada uji Berat Spesifik (3.1.2) dengan piknometer, kesalahan apakah yang paling fatal bila pemanasan/pendidihan sampel kurang lama?',
        opsi: [
          'Tanah mengeras menjadi kerikil di dalam cawan aluminium.',
          'Suhu ruangan naik sehingga timbangan digital mati otomatis.',
          'Air suling membeku sebelum sempat ditimbang sebagai W4.',
          'Gelembung udara masih terperangkap sehingga Gs terbaca terlalu rendah.'
        ],
        jawaban: 3,
        pembahasan: 'Udara terperangkap mengambil ruang di piknometer namun massanya sangat kecil, membuat W3 lebih ringan dari seharusnya. Akibatnya volume terdesak tampak terlalu besar dan nilai Gs hasil hitung turun keliru.'
      },
      {
        id: 't2_q3',
        tahap: 'tahap2',
        modulId: '3.2.2',
        kategori: '3. Korelasi Uji',
        pertanyaan: 'Nilai Batas Cair (LL) dari 3.2.1 dan Batas Plastis (PL) dari 3.2.2 digabung menjadi Indeks Plastisitas (PI = LL − PL), lalu dikirim ke modul mana?',
        opsi: [
          '2.4 Sand Cone untuk mengukur volume pasir kuarsa.',
          '3.11 Permeabilitas untuk menghitung waktu pengaliran.',
          '3.4 Klasifikasi Tanah (diplot ke Grafik Plastisitas USCS & syarat AASHTO).',
          '2.1 Sondir untuk mengoreksi panjang jaket gesek bikonus.'
        ],
        jawaban: 2,
        pembahasan: 'LL, PL, dan PI tidak berhenti di Bab 3.2: nilainya masuk langsung ke Klasifikasi Tanah (3.4) untuk mengecek subkelompok AASHTO dan menentukan posisi pada Peta Plastisitas Casagrande (USCS).'
      },
      {
        id: 't2_q4',
        tahap: 'tahap2',
        modulId: '3.2.1',
        kategori: '4. Peta Grafik',
        pertanyaan: 'Pada Grafik Batas Cair (Flow Curve 3.2.1), sumbu apakah yang berasal langsung dari Form, dan di mana nilai LL dibaca?',
        opsi: [
          'Sumbu Y = Berat cawan kosong; LL dibaca di ketukan ke-10.',
          'Sumbu X = Jumlah Ketukan N (dari Form, skala log); LL dibaca di perpotongan N = 25.',
          'Sumbu X = Kadar air form; LL dibaca pada diameter gulungan tanah 3 mm.',
          'Sumbu X = Kedalaman boring; LL dibaca pada titik puncak parabolik kurva.'
        ],
        jawaban: 1,
        pembahasan: 'Jumlah ketukan N mangkuk Casagrande dicatat di Form lalu diplot pada Sumbu X logaritmik melawan Kadar Air hitung di Sumbu Y linier. Tarik regresi garis lurus dan baca nilai w tepat di N = 25 pukulan.'
      }
    ],

    // TAHAP 3 — BAB III: Analisa Butiran & Klasifikasi
    tahap3: [
      {
        id: 't3_q1',
        tahap: 'tahap3',
        modulId: '3.3.1',
        kategori: '1. Konsep Dasar',
        pertanyaan: 'Saringan standar manakah yang memisahkan fraksi kasar (pasir & kerikil) dari fraksi halus (lanau & lempung)?',
        opsi: [
          'Saringan No. 4 (lubang 4,75 mm).',
          'Saringan No. 10 (lubang 2,00 mm).',
          'Saringan No. 200 (lubang 0,075 mm).',
          'Saringan No. 40 (lubang 0,425 mm).'
        ],
        jawaban: 2,
        pembahasan: 'Batas resmi geoteknik antara butiran kasar (pasir/kerikil) dan butiran halus (lanau/lempung) adalah lubang saringan No. 200 (0,075 mm). Di bawah ukuran ini, ayakan tidak efektif lagi sehingga dilanjutkan uji Hidrometer.'
      },
      {
        id: 't3_q2',
        tahap: 'tahap3',
        modulId: '3.4',
        kategori: '2. Aturan Klasifikasi',
        pertanyaan: 'Apa perbedaan batas persentase lolos No. 200 antara metode AASHTO dan USCS untuk membedakan tanah berbutir kasar vs halus?',
        opsi: [
          'AASHTO batasnya 35% lolos No. 200; USCS batasnya 50% lolos No. 200.',
          'AASHTO batasnya 50% lolos No. 200; USCS batasnya 35% lolos No. 200.',
          'Keduanya sama-sama mematok batas tepat 12% tertahan No. 4.',
          'Keduanya hanya melihat nilai Berat Spesifik Gs tanpa memakai No. 200.'
        ],
        jawaban: 0,
        pembahasan: 'Pada metode AASHTO (jalan raya), tanah masih masuk golongan berbutir jika lolos No. 200 <= 35%. Pada metode USCS, tanah masuk berbutir kasar jika > 50% tertahan No. 200 (lolos No. 200 <= 50%).'
      },
      {
        id: 't3_q3',
        tahap: 'tahap3',
        modulId: '3.3.2',
        kategori: '3. Korelasi Uji',
        pertanyaan: 'Selain % lolos No. 200 dari Analisa Saringan (3.3.1), nilai apa dari uji sebelumnya yang masuk ke rumus Analisa Hidrometer (3.3.2)?',
        opsi: [
          'Sudut geser dalam (φ) dari Direct Shear.',
          'Kadar air optimum (w_opt) dari Pemadatan.',
          'Nilai N-SPT dari investigasi lapangan.',
          'Berat Spesifik (Gs) dari 3.1.2 untuk Hukum Stokes & faktor koreksi c.'
        ],
        jawaban: 3,
        pembahasan: 'Kecepatan mengendap butir halus di dalam air (Hukum Stokes) bergantung pada berat jenis partikelnya (Gs). Karena itu, Gs dari uji 3.1.2 dipakai menghitung konstanta K dan faktor koreksi c di Hidrometer.'
      },
      {
        id: 't3_q4',
        tahap: 'tahap3',
        modulId: '3.3.1',
        kategori: '4. Peta Grafik',
        pertanyaan: 'Pada Kertas Semi-Log Analisa Saringan & Hidrometer, bagaimana skala Sumbu X dan nilai apa yang dibaca dari kurvanya?',
        opsi: [
          'Sumbu X linier berisi nomor saringan; dicari nilai kohesi c.',
          'Sumbu X skala logaritmik berisi diameter D (mm); dibaca D10, D30, dan D60 untuk menghitung Cu & Cc.',
          'Sumbu X logaritmik berisi kadar air (%); dibaca nilai batas cair LL.',
          'Sumbu X linier berisi waktu (menit); dibaca waktu konsolidasi t90.'
        ],
        jawaban: 1,
        pembahasan: 'Sumbu X menggunakan skala logaritmik dari 0,0001/0,001 hingga 10 mm agar ukuran lempung hingga kerikil termuat rapi, sedangkan Sumbu Y adalah % lolos (0–100%). Dari kurva ini dibaca D10, D30, D60 untuk Cu dan Cc.'
      }
    ],

    // TAHAP 4 — BAB III: Pemadatan & CBR
    tahap4: [
      {
        id: 't4_q1',
        tahap: 'tahap4',
        modulId: '3.5',
        kategori: '1. Konsep Dasar',
        pertanyaan: 'Apa dua parameter hasil utama yang dicari dari kurva pengujian Pemadatan Proctor (3.5)?',
        opsi: [
          'Kohesi (c) dan sudut geser dalam (φ).',
          'Indeks kompresi (Cc) dan angka pori awal (e0).',
          'Diameter D60 dan persentase lolos No. 200.',
          'Kadar air optimum (w_opt) dan kepadatan kering maksimum (γd maks).'
        ],
        jawaban: 3,
        pembahasan: 'Uji Pemadatan mencari berapa kadar air yang paling pas (w_opt) agar tumbukan standar menghasilkan susunan tanah sepadat mungkin, yaitu berat isi kering maksimum (γd maks).'
      },
      {
        id: 't4_q2',
        tahap: 'tahap4',
        modulId: '3.6',
        kategori: '2. Praktik Lab',
        pertanyaan: 'Mengapa pada uji CBR (3.6) digunakan tiga cetakan dengan jumlah tumbukan berbeda (3×10, 3×30, dan 3×65)?',
        opsi: [
          'Untuk meniru urutan diameter saringan No. 10, No. 30, dan No. 65.',
          'Untuk melihat hubungan antara peningkatan kepadatan (γd) dan daya dukung CBR tanah.',
          'Supaya mahasiswa bisa membuang cetakan 3×10 yang hasilnya paling kecil.',
          'Agar alat uji tekan bisa sekaligus mengukur batas cair dan batas plastis.'
        ],
        jawaban: 1,
        pembahasan: 'Semakin banyak tumbukan, tanah makin padat (γd naik) dan nilai CBR meningkat. Kurva dari tiga variasi energi ini membantu menentukan CBR desain sesuai target kepadatan proyek jalan.'
      },
      {
        id: 't4_q3',
        tahap: 'tahap4',
        modulId: '3.6',
        kategori: '3. Korelasi Uji',
        pertanyaan: 'Untuk mencetak benda uji CBR (3.6) pada kelembapan terbaiknya, nilai acuan apakah yang diambil dari uji Pemadatan (3.5)?',
        opsi: [
          'Koefisien kelulusan air (k) hasil Constant Head.',
          'Batas Susut (SL) dan nilai rasio gesekan Sondir.',
          'Kadar air optimum (w_opt) untuk campuran air & γd maks sebagai pembanding kepadatan.',
          'Nilai kuat tekan bebas (qu) dari mesin tekan UCS.'
        ],
        jawaban: 2,
        pembahasan: 'Penambahan air pada campuran tanah CBR mengacu pada kadar air optimum hasil uji Pemadatan (3.5), dan kepadatan kering masing-masing cetakan CBR dievaluasi terhadap γd maks Proctor.'
      },
      {
        id: 't4_q4',
        tahap: 'tahap4',
        modulId: '3.6',
        kategori: '4. Peta Grafik',
        pertanyaan: 'Pada Grafik Penetrasi CBR (Sumbu X = penurunan dari Form, Sumbu Y = beban terkalibrasi), pada penetrasi berapakah beban standar 13,35 kN dan 20,02 kN dipakai?',
        opsi: [
          '13,35 kN dipakai pada 2,54 mm dan 20,02 kN pada 5,08 mm, lalu diambil CBR terbesar.',
          '20,02 kN dipakai pada 2,54 mm dan 13,35 kN pada 5,08 mm, lalu dirata-rata.',
          'Keduanya hanya dihitung pada penetrasi akhir 12,70 mm di menit ke-10.',
          'Keduanya dibaca di puncak kurva Zero Air Voids pada grafik Pemadatan.'
        ],
        jawaban: 0,
        pembahasan: 'Nilai CBR dihitung pada penetrasi 2,54 mm (dibagi beban standar 13,35 kN) dan 5,08 mm (dibagi 20,02 kN) × 100%, lalu diambil nilai yang lebih tinggi.'
      }
    ],

    // TAHAP 5 — BAB III: Mekanika, Kuat Geser & Permeabilitas
    tahap5: [
      {
        id: 't5_q1',
        tahap: 'tahap5',
        modulId: '3.7',
        kategori: '1. Konsep Dasar',
        pertanyaan: 'Uji Konsolidasi 1D (3.7) memodelkan proses apa pada tanah lempung jenuh yang dibebani bangunan atau timbunan?',
        opsi: [
          'Keluarnya air pori secara bertahap akibat beban sehingga tanah memadat/turun seiring waktu.',
          'Pencucian butiran kasar menggunakan saringan basah di atas nampan.',
          'Pemadatan cepat oleh palu 2,5 kg pada kadar air yang berbeda-beda.',
          'Penggeseran horizontal tiga blok tanah kering menggunakan kotak geser.'
        ],
        jawaban: 0,
        pembahasan: 'Konsolidasi adalah proses keluarnya air dari pori-pori lempung jenuh secara perlahan akibat beban di atasnya, yang menyebabkan bangunan mengalami penurunan jangka panjang.'
      },
      {
        id: 't5_q2',
        tahap: 'tahap5',
        modulId: '3.8',
        kategori: '2. Beda Uji Kuat Geser',
        pertanyaan: 'Apa perbedaan paling jelas antara uji UCS (3.8) dan Direct Shear (3.9)?',
        opsi: [
          'UCS memakai tiga beban normal berbeda; Direct Shear menekan tanpa pengekangan samping.',
          'UCS hanya bisa untuk pasir bersih; Direct Shear hanya untuk lempung sangat cair.',
          'UCS menekan silinder tanpa tekanan samping (σ3 = 0) menghasilkan qu; Direct Shear menggeser 3 benda uji pada beban normal σ berbeda untuk memisahkan c dan φ.',
          'Keduanya langsung dilakukan di dalam lubang bor lapangan memakai Tabung Shelby.'
        ],
        jawaban: 2,
        pembahasan: 'UCS (Kuat Tekan Bebas) menekan benda uji UDS secara aksial tanpa tahanan samping sehingga menghasilkan qu dan cu = qu/2. Direct Shear memberi 3 variasi gaya normal untuk mendapat garis c dan φ.'
      },
      {
        id: 't5_q3',
        tahap: 'tahap5',
        modulId: '3.7',
        kategori: '3. Korelasi Uji',
        pertanyaan: 'Untuk menghitung berat kering (Wk) dan angka pori awal (e0) sampel UDS di uji Konsolidasi (3.7), parameter apa yang diambil dari uji indeks awal?',
        opsi: [
          'Batas Cair (LL) dan nilai N-SPT.',
          'Kadar Air awal (3.1.1) dan Berat Spesifik Gs (3.1.2 / tetapan form 2,650).',
          'Nilai CBR 2,54 mm dan koefisien keseragaman Cu.',
          'Hambatan lekat JHL dari Sondir lapangan.'
        ],
        jawaban: 1,
        pembahasan: 'Sampel UDS tidak boleh dioven sebelum diuji, sehingga berat padatan kering Wk dicari memakai kadar air awal (w0), lalu bersama Gs dan luas cincin A dihitung tinggi padatan Hs dan angka pori awal e0.'
      },
      {
        id: 't5_q4',
        tahap: 'tahap5',
        modulId: '3.9',
        kategori: '4. Peta Grafik',
        pertanyaan: 'Pada Grafik Mohr-Coulomb Direct Shear (Sumbu X = tegangan normal σ, Sumbu Y = tegangan geser maks τ dari hitungan BU 1–3), nilai apa yang dibaca dari garis regresinya?',
        opsi: [
          'Nilai kadar air optimum di puncak kurva.',
          'Nilai Batas Cair tepat pada N = 25 pukulan.',
          'Nilai waktu t90 dan koefisien konsolidasi Cv.',
          'Kohesi c (titik potong sumbu Y saat σ = 0) dan sudut geser dalam φ (kemiringan garis).'
        ],
        jawaban: 3,
        pembahasan: 'Setelah tiap beban normal (σ) dan geser maksimum (τ_maks) dihitung dari BU 1–3, garis regresi τ = c + σ tan φ memotong sumbu vertikal tepat pada nilai kohesi c dan kemiringannya memberi sudut φ.'
      }
    ]
  };

  // 6 soal pelengkap lintas bab untuk Kuis Campuran Ujian (total 30 soal, kunci: 8 A, 7 B, 8 C, 7 D)
  const EXAM_POOL_EXTRAS = [
    {
      id: 'ex_1',
      tahap: 'tahap1',
      modulId: '2.2',
      kategori: '2. Konsep Lapangan',
      pertanyaan: 'Pada pengujian SPT (2.2), interval penetrasi berapakah yang dijumlahkan sebagai nilai N-SPT setelah palu 63,5 kg dijatuhkan setinggi 76 cm?',
      opsi: [
        'Hanya pukulan pada 15 cm pertama (N1).',
        'Rata-rata pukulan seluruh 45 cm penetrasi.',
        'Jumlah pukulan 30 cm kedua dan ketiga (N2 + N3), mengabaikan 15 cm pertama.',
        'Penurunan yang terjadi dalam 30 detik pada tekanan air konstan.'
      ],
      jawaban: 2,
      pembahasan: '15 cm pertama (N1) hanya berfungsi sebagai seating drive karena dasar lubang bor umumnya terganggu oleh alat bor, sehingga nilai N-SPT = N2 + N3.'
    },
    {
      id: 'ex_2',
      tahap: 'tahap2',
      modulId: '3.2.3',
      kategori: '2. Konsep Lab',
      pertanyaan: 'Mengapa pengukuran volume luar pat tanah kering pada uji Batas Susut (3.2.3) memakai air raksa, bukan air biasa?',
      opsi: [
        'Karena air raksa tidak meresap ke pori tanah kering sehingga volume tumpahan akurat.',
        'Karena air raksa bisa melarutkan partikel lempung dalam hitungan detik.',
        'Karena berat jenis air raksa sama persis dengan berat jenis air suling (1,00).',
        'Agar cawan kaca tidak perlu ditimbang kosong sebelum dioven.'
      ],
      jawaban: 0,
      pembahasan: 'Air biasa akan langsung terserap masuk ke pori-pori pat tanah kering sehingga volume luarnya salah ukur. Air raksa tidak membasahi tanah sehingga volume yang meluap tepat sama dengan volume luar pat tanah.'
    },
    {
      id: 'ex_3',
      tahap: 'tahap3',
      modulId: '3.4',
      kategori: '4. Peta Grafik',
      pertanyaan: 'Pada Grafik Plastisitas Casagrande (Sumbu X = LL, Sumbu Y = PI), apa fungsi Garis A dan garis batas vertikal LL = 50%?',
      opsi: [
        'Garis A menentukan nilai kohesi c dan LL = 50% mencari kadar air optimum.',
        'Garis A memisahkan kerikil vs pasir dan LL = 50% menghitung konstanta K.',
        'Garis A dipakai menghitung debit air rembesan di Constant Head.',
        'Garis A memisahkan lempung (C) di atas vs lanau (M) di bawah; LL = 50% membagi plastisitas rendah (L) vs tinggi (H).'
      ],
      jawaban: 3,
      pembahasan: 'Garis A (PI = 0,73(LL − 20)) membedakan karakter lempung vs lanau/organik pada fraksi halus, sedangkan batas LL = 50% memisahkan plastisitas rendah (L) dan tinggi (H).'
    },
    {
      id: 'ex_4',
      tahap: 'tahap4',
      modulId: '3.5',
      kategori: '4. Konsep Kurva ZAV',
      pertanyaan: 'Apa arti garis Zero Air Voids (ZAV / S = 100%) pada Grafik Pemadatan, dan bolehkah kurva hasil tes lab melewati ke atas garis ini?',
      opsi: [
        'Garis batas minimum untuk pasir; kurva uji wajib berada di atas garis ZAV.',
        'Batas teoritis saat pori 100% terisi air tanpa udara; secara fisik mustahil kurva uji melewatinya.',
        'Garis batas kuat geser lempung jenuh; tidak memengaruhi kurva berat isi kering.',
        'Kurva pembagi antara cetakan 3×10 tumbukan dan 3×65 tumbukan.'
      ],
      jawaban: 1,
      pembahasan: 'Derajat kejenuhan S tidak mungkin melebihi 100% (tidak ada pori berisi air > 100%). Jika kurva pemadatan menembus ke atas garis ZAV, pasti ada kesalahan timbangan, volume cetakan, atau nilai Gs.'
    },
    {
      id: 'ex_5',
      tahap: 'tahap5',
      modulId: '3.8',
      kategori: '4. Peta Grafik',
      pertanyaan: 'Pada Grafik Kuat Tekan Bebas / UCS (3.8), besaran apa yang ada di Sumbu X & Y, serta bagaimana mencari nilai cu?',
      opsi: [
        'Sumbu X = Regangan aksial ε (%), Sumbu Y = Tegangan aksial σ; puncak kurva = qu dan cu = qu / 2.',
        'Sumbu X = Akar waktu √t, Sumbu Y = Penurunan arloji R; puncak kurva = Cv.',
        'Sumbu X = Tegangan normal σ, Sumbu Y = Tegangan geser τ; kemiringan kurva = cu.',
        'Sumbu X = Kadar air (%), Sumbu Y = Berat isi kering γd; puncak kurva = w_opt.'
      ],
      jawaban: 0,
      pembahasan: 'Data dial dari Form UCS dikonversi menjadi regangan (ε) dan tegangan aksial (σ = P / A_kor). Nilai tertinggi kurva adalah kuat tekan bebas qu, sedangkan kuat geser tak terdrainase cu = qu / 2.'
    },
    {
      id: 'ex_6',
      tahap: 'tahap5',
      modulId: '3.11',
      kategori: '2. Rumus & Metode',
      pertanyaan: 'Pada uji Permeabilitas di Form UNJA (Constant Head Test, h = 70 cm tetap, t = 30 detik), rumus manakah yang menghitung koefisien permeabilitas k?',
      opsi: [
        'k = (a·L / A·t) × ln(h1 / h2).',
        'k = 0,848 · (d/2)² / t90.',
        'k = (Q · L) / (A · h), dengan debit Q = V / t.',
        'k = (W1 − W2) / (W2 − W3) × 100%.'
      ],
      jawaban: 2,
      pembahasan: 'Sesuai Hukum Darcy dengan tinggi tekan konstan h = 70 cm, debit Q = volume air V / 30 detik, panjang sampel L = 6 cm, dan luas penampang A, koefisien permeabilitas dihitung lewat k = (Q · L) / (A · h).'
    }
  ];

  function getAllQuestions() {
    const out = [];
    Object.keys(STAGE_QUIZZES).forEach((k) => {
      STAGE_QUIZZES[k].forEach((q) => out.push(q));
    });
    EXAM_POOL_EXTRAS.forEach((q) => out.push(q));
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

  // Ambil 12 soal acak berimbang (2/tahap) lalu urutkan mengalir Tahap 0 -> Tahap 5
  function pickExamQuestionIds(count = 12) {
    const stages = ['tahap0', 'tahap1', 'tahap2', 'tahap3', 'tahap4', 'tahap5'];
    const all = getAllQuestions();
    const chosen = [];
    const usedIds = new Set();

    stages.forEach((st) => {
      const pool = shuffleArr(all.filter((q) => q.tahap === st));
      pool.slice(0, 2).forEach((q) => {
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

  // Acak urutan huruf tampilan A/B/C/D per soal pada Kuis Campuran
  function buildExamOptionPerms(questionIds) {
    const perms = {};
    (questionIds || []).forEach((id) => {
      perms[id] = shuffleArr([0, 1, 2, 3]);
    });
    return perms;
  }

  global.BELAJAR_QUIZZES = {
    stageQuizzes: STAGE_QUIZZES,
    examExtras: EXAM_POOL_EXTRAS,
    getAllQuestions: getAllQuestions,
    pickExamQuestionIds: pickExamQuestionIds,
    buildExamOptionPerms: buildExamOptionPerms
  };
})(typeof window !== 'undefined' ? window : globalThis);
