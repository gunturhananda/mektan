// ============================================================================
// BELAJAR QUIZ — Bank Soal Mini-Quiz per Tahap (4 soal/tahap) + Kuis Campuran
// Kunci jawaban tersebar merata (A/B/C/D) & pengecoh realistis setara ujian
// ============================================================================
(function (global) {
  'use strict';

  const STAGE_QUIZZES = {
    tahap0: [
      {
        id: 't0_q1',
        tahap: 'tahap0',
        modulId: '0',
        kategori: 'Alur Praktikum',
        pertanyaan: 'Dalam alur kerja investigasi geoteknik dari hulu ke hilir, tahapan manakah yang menjadi jembatan penentu antara pengamatan lapangan dan seluruh pengujian sifat mekanis di laboratorium?',
        opsi: [
          'Menjalankan Pemadatan Proctor terlebih dahulu guna memperoleh berat isi maksimum sebagai target pengeboran.',
          'Menggabungkan kurva Analisa Saringan dan Hidrometer untuk menentukan kedalaman pemancangan alat Sondir.',
          'Boring and Sampling (2.5), karena pada tahap ini profil lapisan dicatat di Boring Log serta dipisahkan pengambilan sampel DS dan UDS.',
          'Pengujian Sand Cone lapangan guna menyusun Peta Plastisitas Casagrande dan menghitung koefisien kelulusan air.'
        ],
        jawaban: 2,
        pembahasan: 'Boring and Sampling (2.5) menjembatani investigasi lapangan (Sondir/SPT/Vane Shear) dengan seluruh uji BAB III. Sampel DS dari auger dialirkan ke uji indeks, klasifikasi, dan pemadatan, sedangkan sampel UDS dari tabung Shelby wajib dikirim ke uji mekanika tanah (Konsolidasi, UCS, Direct Shear, Triaksial).'
      },
      {
        id: 't0_q2',
        tahap: 'tahap0',
        modulId: '0',
        kategori: 'Sampel DS vs UDS',
        pertanyaan: 'Seorang mahasiswa tidak sengaja menukar sampel Tabung Shelby (UDS) dengan kantong tanah hasil mata bor auger (DS). Pasangan uji manakah yang hasil parameternya langsung kehilangan keabsahan karena ketergantungan pada struktur butir alami?',
        opsi: [
          'Konsolidasi 1D (3.7), Kuat Tekan Bebas / UCS (3.8), Direct Shear (3.9), dan Triaksial (3.10).',
          'Batas Cair (3.2.1), Batas Plastis (3.2.2), Analisa Saringan (3.3.1), dan Pemadatan Proctor (3.5).',
          'Analisa Saringan basah (3.3.1), Analisa Hidrometer (3.3.2), Klasifikasi USCS (3.4), dan CBR (3.6).',
          'Pemeriksaan Batas Susut (3.2.3), penyusunan kurva Zero Air Voids, dan penetapan koefisien keseragaman Cu.'
        ],
        jawaban: 0,
        pembahasan: 'Uji kekuatan geser dan kompresibilitas (Konsolidasi, UCS, Direct Shear, Triaksial) sangat bergantung pada angka pori alami (e0), sejarah tegangan, dan ikatan antarbutir lapangan sehingga wajib memakai UDS. Sebaliknya, uji Atterberg, saringan, pemadatan, dan CBR memang mengharuskan tanah digiling/dicetak ulang memakai DS.'
      },
      {
        id: 't0_q3',
        tahap: 'tahap0',
        modulId: '0',
        kategori: 'Korelasi Antar-Uji',
        pertanyaan: 'Output rasio kerapatan butiran padat terhadap air (Gs) dari uji Berat Spesifik (3.1.2) tidak berhenti sebagai angka tunggal. Kombinasi pengujian mana yang memakainya langsung di rumus atau kurva batasnya?',
        opsi: [
          'Penentuan nilai N-SPT lapangan (2.2), batas cair 25 pukulan (3.2.1), serta gradien hidraulik Hukum Darcy (3.11).',
          'Konversi pembacaan manometer Sondir PK ke JHL (2.1), koreksi luas benda uji UCS (3.8), serta derajat kepadatan Sand Cone (2.4).',
          'Penentuan batas plastis 3 mm (3.2.2), pembagian batas 35% lolos No. 200 AASHTO (3.4), serta CBR penetrasi 5,08 mm (3.6).',
          'Konstanta Hukum Stokes pada Hidrometer (3.3.2), kurva teoritis ZAV di Pemadatan (3.5), dan tinggi padatan Hs Konsolidasi (3.7).'
        ],
        jawaban: 3,
        pembahasan: 'Nilai Gs muncul pada konstanta kecepatan pengendapan K di Hidrometer (3.3.2), menghitung berat isi jenuh tanpa udara gamma_zav = (Gs.gamma_w)/(1 + w.Gs) pada Pemadatan (3.5), serta menentukan tinggi ekuivalen butir padat Hs dan derajat kejenuhan awal Sr pada Konsolidasi (3.7).'
      },
      {
        id: 't0_q4',
        tahap: 'tahap0',
        modulId: '0',
        kategori: 'Asal Grafik',
        pertanyaan: 'Pada Page Grafik MM Block dan Form SNI, manakah pernyataan yang PALING TEPAT membedakan grafik yang memplot angka form mentah vs grafik yang seluruh atau salah satu sumbunya hasil perhitungan?',
        opsi: [
          'Kurva Pemadatan memplot volume cetakan dan massa basah form secara langsung, sedangkan Flow Curve memplot bacaan manometer.',
          'Profil Sondir memadukan kedalaman mentah form dan akumulasi hitung JHL; sedangkan grafik Pemadatan (w vs gamma_d) serta Direct Shear (sigma vs tau_maks) seluruhnya berasal dari hasil perhitungan.',
          'Seluruh grafik di praktikum Mekanika Tanah digambar langsung dari kolom pembacaan dial form tanpa faktor kalibrasi alat.',
          'Semua grafik semi-log memakai sumbu X linier dari nomor saringan, sedangkan sumbu Y memakai skala logaritmik kadar air.'
        ],
        jawaban: 1,
        pembahasan: 'Besaran seperti kedalaman (Sondir), jumlah ketukan N (Atterberg), dan penetrasi (CBR) dicatat langsung di form. Namun kadar air w, berat isi kering gamma_d, diameter butiran D, tegangan geser tau, maupun angka pori e wajib melalui konversi rumus & kalibrasi terlebih dulu sebelum membentuk kurva.'
      }
    ],

    tahap1: [
      {
        id: 't1_q1',
        tahap: 'tahap1',
        modulId: '2.1',
        kategori: 'Prosedur & Titik Rawan Salah',
        pertanyaan: 'Saat pelaksanaan Sondir (CPT) tipe Gouda 2,5 ton, batas pergantian manometer serta kondisi penghentian pengujian lapangan yang benar menurut prosedur BAB 2.1 adalah...',
        opsi: [
          'Manometer 0–60 kg/cm² diganti ketika kedalaman menyentuh 5,0 m, lalu dihentikan segera bila bacaan pertama melebihi 100 kg/cm².',
          'Manometer awal dibiarkan sampai 250 kg/cm², diganti hanya bila JHL melampaui 500 kg/cm, dan dihentikan tepat di kedalaman 10,0 m.',
          'Manometer 0–60 kg/cm² dipakai hingga Jumlah Perlawanan (qt) melebihi 150 kg/cm², lalu uji dihentikan saat PK menyentuh 60 kg/cm².',
          'Manometer 0–60 kg/cm² diganti menjadi 0–250/500 kg/cm² saat JP (qt) > 60 kg/cm², dan dihentikan jika manometer membaca > 150 kg/cm² tiga kali berurutan.'
        ],
        jawaban: 3,
        pembahasan: 'Manometer 0–60 kg/cm² memberi ketelitian pembacaan lebih baik pada lapisan lunak, namun harus segera diganti begitu Jumlah Perlawanan (JP/qt) melewati 60 kg/cm² agar pegas manometer tidak rusak. Pembacaan > 150 kg/cm² tiga kali berturut-turut menandakan lapisan tanah keras yang konsisten.'
      },
      {
        id: 't1_q2',
        tahap: 'tahap1',
        modulId: '2.5',
        kategori: 'Sampling DS vs UDS',
        pertanyaan: 'Mengapa pada kedalaman pengambilan sampel lempung jenuh (sekitar 1,05–1,50 m pada Boring Log UNJA), mata bor Iwan Auger dilepas dan diganti dengan Tabung Shelby yang ditekan perlahan tanpa diputar?',
        opsi: [
          'Karena putaran auger hanya dapat memotong lapisan pasir kering di atas 1,0 m tetapi tumpul pada kedalaman 1,5 m.',
          'Karena dinding tipis Tabung Shelby menekan masuk tanpa meremas tanah sehingga angka pori, kadar air tersegel, dan struktur asli terjaga (UDS).',
          'Karena kapasitas Tabung Shelby jauh lebih ringan daripada auger sehingga lebih cepat memisahkan kerikil dari pasir di lapangan.',
          'Karena standar ASTM mewajibkan Tabung Shelby dicampur langsung dengan air pencuci guna keperluan Analisa Hidrometer di tempat.'
        ],
        jawaban: 1,
        pembahasan: 'Iwan Auger bekerja dengan memutar dan mengiris tanah sehingga struktur alaminya teraduk menjadi Disturbed Sample (DS). Untuk menjaga susunan antarpartikel serta kadar air alami agar sah untuk uji Konsolidasi, UCS, dan Direct Shear, dibutuhkan tekanan stabil Tabung Shelby berdinding tipis sebagai UDS.'
      },
      {
        id: 't1_q3',
        tahap: 'tahap1',
        modulId: '2.4',
        kategori: 'Korelasi Antar-Uji',
        pertanyaan: 'Pada evaluasi pemadatan timbunan dengan Sand Cone (2.4), parameter berat isi basah lapangan (gamma_b) sudah didapat dari rasio berat tanah galian terhadap volume lubang pasir. Uji BAB III manakah yang wajib dipakai selanjutnya?',
        opsi: [
          '3.1.1 Kadar Air (w) untuk mengonversi gamma_b menjadi gamma_d lapangan, serta 3.5 Pemadatan (gamma_d maks) guna menghitung derajat kepadatan D (%).',
          '3.1.2 Berat Spesifik (Gs) untuk mengubah volume pasir kuarsa menjadi angka pori, serta 3.3.1 Analisa Saringan untuk mengecek % lolos No. 200.',
          '3.2.1 Batas Cair (LL) guna menentukan faktor koreksi kadar air galian, serta 3.6 CBR guna membandingkan kepadatan cetakan 3x10 tumbukan.',
          '3.7 Konsolidasi untuk menentukan perubahan tinggi sampel galian, serta 3.11 Permeabilitas guna mengoreksi berat isi pasir Ottawa standar.'
        ],
        jawaban: 0,
        pembahasan: 'Berat isi kering lapangan dihitung dari gamma_d = gamma_b / (1 + w/100) memakai kadar air sampel galian hasil pengovenan (prosedur 3.1.1). Nilai gamma_d lapangan lalu dibagi gamma_d maksimum hasil Proctor (3.5) untuk memeriksa apakah pemadatan memenuhi syarat lapangan (umumnya >= 95%).'
      },
      {
        id: 't1_q4',
        tahap: 'tahap1',
        modulId: '2.1',
        kategori: 'Asal Grafik',
        pertanyaan: 'Perhatikan cara membaca Grafik Sondir pada Form MM Block: besaran apakah yang diplot pada Sumbu X dan Sumbu Y, serta rumus koreksi apakah yang menghasilkan kurva JHL?',
        opsi: [
          'Sumbu X = Kedalaman (m) skala logaritmik; Sumbu Y = PK dan JP langsung dari form tanpa perkalian selubung; JHL = jumlah langsung PK.',
          'Sumbu X = Waktu penetrasi (detik); Sumbu Y = Hambatan Setempat (HS = JP/20); output utamanya berupa kadar air optimum tanah asli.',
          'Sumbu X (atas, linier) = PK (kg/cm²) & JHL (kg/cm); Sumbu Y (ke bawah, linier) = Kedalaman (m) tiap 0,20 m; JHL merupakan akumulasi HL_kor = (JP − PK) × 20/10.',
          'Sumbu X = Diameter kerucut bikonus (mm); Sumbu Y = Rasio Gesekan FR = PK / JHL; kurva mendatar menandakan pasir lepas jenuh air.'
        ],
        jawaban: 2,
        pembahasan: 'Pada Grafik Sondir UNJA, kedalaman (0,00–10,80 m per 0,20 m) diplot vertikal ke bawah di Sumbu Y, sedangkan Sumbu X atas memuat nilai PK dan JHL pada skala linier. JHL diperoleh bukan langsung dari HL mentah, melainkan akumulasi HL_kor = (JP − PK) × (20/10) karena selimut bikonus sepanjang 10 cm dibaca tiap interval 20 cm.'
      }
    ],

    tahap2: [
      {
        id: 't2_q1',
        tahap: 'tahap2',
        modulId: '3.1.2',
        kategori: 'Titik Rawan Salah Lab',
        pertanyaan: 'Mengapa pada pengujian Berat Spesifik dengan piknometer (3.1.2), pendidihan atau pemberian vakum untuk mengeluarkan gelembung udara sangat krusial terhadap ketepatan nilai Gs?',
        opsi: [
          'Karena udara terjebak mendesak sebagian air keluar saat pengisian tanda batas, membuat W3 lebih ringan dan penyebut (W4 + (W2−W1) − W3) membesar sehingga Gs terbaca terlalu rendah.',
          'Karena udara yang masih terperangkap menambah berat kering butiran (W2 − W1) di dalam piknometer sehingga pembilang membesar dan Gs melonjak melewati 3,00.',
          'Karena gelembung udara membuat air suling tidak dapat mencapai suhu kalibrasi 27,5 °C sehingga koefisien koreksi rho_T berbalik menjadi negatif.',
          'Karena uap air panas akan mengembang memecah butiran mineral kuarsa menjadi butiran lempung halus berdiameter di bawah 0,002 mm.'
        ],
        jawaban: 0,
        pembahasan: 'Rumus Berat Spesifik adalah Gs = (W2 − W1) / (W4 + (W2 − W1) − W3). Udara memiliki berat dapat diabaikan namun memakan volume ruang piknometer, membuat W3 (piknometer + air + tanah) lebih kecil daripada kondisi jenuh bebas udara; akibatnya volume air terdesak pada penyebut tampak besar dan hasil Gs menyusut keliru.'
      },
      {
        id: 't2_q2',
        tahap: 'tahap2',
        modulId: '3.2.2',
        kategori: 'Konsep & Rumus Atterberg',
        pertanyaan: 'Dalam praktikum Batas Plastis (3.2.2) serta verifikasi simbol rumus antara teks BAB 3.2.2 dan tabel Page Perhitungan, pernyataan manakah yang tepat mengenai kondisi uji dan rumusnya?',
        opsi: [
          'Tanah digiling hingga diameter ± 10 mm sebelum pecah; bila W1 = cawan+basah, W2 = cawan+kering, W3 = cawan kosong, maka PL = (W1 − W3) / (W2 − W3) × 100%.',
          'Tanah digores di mangkuk Casagrande sepanjang 12,7 mm dengan 25 kali ketukan; nilai PL langsung menjadi pembagi dalam perhitungan PI = LL / PL.',
          'Tanah digiling menjadi benang diameter ± 6 mm selama 24 jam di oven; rumus PL = (W1 − W2) / (W3 − W2) × 100% tanpa perlu mengurangkan berat cawan.',
          'Tanah digiling di atas pelat kaca hingga diameter ± 3 mm (1/8 inci) tepat mulai retak; kadar air dihitung PL = (W1 − W2) / (W2 − W3) × 100%, lalu PI = LL − PL.'
        ],
        jawaban: 3,
        pembahasan: 'Kriteria visual Batas Plastis adalah saat gulungan tanah mencapai diameter ~3 mm tepat mulai retak/putus. Hati-hati terhadap salah ketik penyebut di sebagian draf Word (W3−W2): konsep fisiknya selalu Berat Air (W1−W2) dibagi Berat Tanah Kering (W2−W3), kemudian Indeks Plastisitas adalah PI = LL − PL.'
      },
      {
        id: 't2_q3',
        tahap: 'tahap2',
        modulId: '3.1.1',
        kategori: 'Korelasi & Perbedaan Sampel',
        pertanyaan: 'Pada uji 3.1.1 Kadar Air, diuji 3 cawan UDS (Tanah Tak Terganggu) dan 3 cawan DS (Tanah Terganggu). Mengapa nilai kadar air UDS pada data lab UNJA cenderung lebih tinggi daripada DS, dan ke mana hasil prinsip uji ini mengalir?',
        opsi: [
          'Karena sampel UDS direndam terlebih dahulu di piknometer sebelum ditimbang, sedangkan nilai w hanya digunakan khusus untuk menghitung Atterberg.',
          'Karena UDS berasal dari kantong plastik dangkal yang menyerap air hujan, lalu w dipakai mengganti fungsi pembacaan dial pada mesin Direct Shear.',
          'Karena UDS diambil dari kedalaman lebih dalam (lempung jenuh 1,05–1,50 m) dalam tabung tersegel sehingga lembap alaminya terjaga; prinsip penimbangan w dipakai ulang pada Sand Cone, Pemadatan, CBR, Konsolidasi, dan UCS.',
          'Karena UDS dipanaskan hanya 4 jam di suhu 60 °C sehingga masih menyisakan air terikat mineral, sedangkan DS dioven 48 jam.'
        ],
        jawaban: 2,
        pembahasan: 'Tanah UDS pada Tabung Shelby diambil di lapisan lempung dalam (1,05–1,50 m) yang kadar air alaminya terlindung segel rapat, berbeda dengan DS galian dangkal. Penentuan kadar air oven (W1, W2, W3) digunakan kembali hampir di seluruh BAB II–III untuk menghitung gamma_d atau berat butir padat Wk.'
      },
      {
        id: 't2_q4',
        tahap: 'tahap2',
        modulId: '3.2.1',
        kategori: 'Asal Grafik',
        pertanyaan: 'Bagaimana aturan sumbu, skala, asal data, dan pembacaan output pada Grafik Batas Cair (Flow Curve 3.2.1)?',
        opsi: [
          'Sumbu X = Kadar Air (w, %) skala linier dari form; Sumbu Y = Jumlah Ketukan (N) skala logaritmik; LL dibaca pada kadar air 50%.',
          'Sumbu X = Jumlah Ketukan (N, langsung dari Form) skala LOGARITMIK; Sumbu Y = Kadar Air (w, %, hasil PERHITUNGAN cawan) skala LINIER; regresi garis lurus memotong N = 25 dibaca sebagai LL.',
          'Sumbu X = Jumlah Ketukan (N) skala LINIER; Sumbu Y = Indeks Plastisitas (PI) skala LOGARITMIK; garis ditarik tepat melalui N = 15 dan N = 35 tanpa regresi.',
          'Sumbu X = Diameter gulungan tanah (mm); Sumbu Y = Berat air menguap (gram); titik perpotongan di 3 mm ditetapkan sebagai nilai LL.'
        ],
        jawaban: 1,
        pembahasan: 'Pada Flow Curve Casagrande (3.2.1), jumlah ketukan N dicatat langsung dari alat di Form dan diplot sebagai Sumbu X logaritmik (rentang 10–50 ketukan). Kadar air tiap cawan dihitung via pengovenan untuk Sumbu Y linier, lalu nilai Batas Cair (LL) dibaca pada garis lurus regresi di N = 25 ketukan.'
      }
    ],

    tahap3: [
      {
        id: 't3_q1',
        tahap: 'tahap3',
        modulId: '3.3.2',
        kategori: 'Titik Rawan Salah Lab',
        pertanyaan: 'Pada Analisa Hidrometer (3.3.2), hasil bacaan mentah Ra di batang kaca harus dikoreksi terhadap meniskus serta faktor koreksi suhu dan larutan pendispersi. Mengapa langkah koreksi ini tidak boleh dilewati?',
        opsi: [
          'Karena hidrometer hanya bisa mengukur berat jenis air suling jika suhu suspensi dipanaskan hingga tepat 60 °C sebelum pengocokan.',
          'Karena larutan pendispersi berfungsi menggumpalkan partikel lempung agar cepat mengendap bersama kerikil sebelum menit ke-0,5.',
          'Karena suspensi keruh memaksa pembacaan dilakukan di puncak meniskus (bukan dasar meniskus) dan kerapatan air-reagen berubah oleh suhu T serta zat pendispersi Na2SiO3/calgon.',
          'Karena koreksi suhu k mengubah diameter saringan No. 200 menjadi 0,425 mm agar nilai Cu dapat dihitung tanpa grafik semi-log.'
        ],
        jawaban: 2,
        pembahasan: 'Dalam suspensi tanah yang keruh, pengamat tidak bisa melihat garis air di dasar meniskus sehingga membaca di puncak atas dan wajib memberi koreksi meniskus. Selain itu, temperatur larutan mengubah viskositas dan massa jenis air (kSuhu), sedangkan zat pendispersi menambah berat jenis cairan (koreksi zero/c).'
      },
      {
        id: 't3_q2',
        tahap: 'tahap3',
        modulId: '3.4',
        kategori: 'Konsep Klasifikasi USCS vs AASHTO',
        pertanyaan: 'Dalam Klasifikasi Tanah (3.4), kesalahan umum mahasiswa saat mengerjakan ujian adalah menukar kriteria batas fraksi halus pada saringan No. 200 antara metode AASHTO dan USCS. Batasan manakah yang benar?',
        opsi: [
          'AASHTO memisahkan tanah berbutir vs lanau-lempung pada batas 35% lolos No. 200, sedangkan USCS memisahkan berbutir kasar vs halus pada batas 50% lolos No. 200.',
          'USCS mematok batas 35% tertahan No. 4 untuk pasir, sedangkan AASHTO memakai batas 50% lolos No. 40 sebagai pemisah utama kerikil dan lempung.',
          'Baik AASHTO maupun USCS sama-sama menggunakan batas mutlak 25% lolos No. 200; bila melebihi 25%, tanah otomatis masuk kelompok MH atau A-7-6.',
          'AASHTO mengklasifikasikan tanah semata dari nilai Cu dan Cc pada grafik semi-log, sedangkan USCS hanya memeriksa Batas Susut (SL) tanpa melihat No. 200.'
        ],
        jawaban: 0,
        pembahasan: 'AASHTO (khusus subgrade jalan raya) menganggap tanah masih masuk golongan berbutir (A-1, A-2, A-3) selama <= 35% lolos No. 200. Sebaliknya, USCS mendefinisikan tanah berbutir kasar (G atau S) jika > 50% tertahan No. 200 (lolos No. 200 <= 50%). Selain itu, pada USCS porsi halus 5%–12% memicu simbol ganda (dual symbol).'
      },
      {
        id: 't3_q3',
        tahap: 'tahap3',
        modulId: '3.3.2',
        kategori: 'Korelasi Antar-Uji',
        pertanyaan: 'Agar kurva Analisa Hidrometer (3.3.2) menyambung mulus pada kurva Analisa Saringan (3.3.1) dari 4,75 mm hingga 0,001 mm, dua besaran input dari uji lain yang wajib dimasukkan ke perhitungan Hidrometer adalah...',
        opsi: [
          'Batas Cair (LL) dari 3.2.1 untuk menentukan waktu pengendapan 24 jam serta kepadatan kering gamma_d dari 3.5 Pemadatan.',
          'Kadar Air (w) dari 3.1.1 guna mengoreksi bacaan detik ke-30 dan nilai CBR 2,54 mm sebagai acuan konsistensi suspensi.',
          'Sudut geser dalam (phi) dari Direct Shear (3.9) serta koefisien kelulusan air (k) dari Permeabilitas (3.11).',
          'Berat Spesifik (Gs) dari 3.1.2 guna menghitung faktor koreksi c & konstanta Stokes K, serta % Lolos No. 200 dari 3.3.1 untuk mengalikan N menjadi N\'.'
        ],
        jawaban: 3,
        pembahasan: 'Persentase N dari hidrometer awalnya hanya mengukur fraksi halus sampel pencucian; untuk menggabungkannya dengan total sampel kering Saringan (3.3.1), nilainya dikalikan menjadi N\' = (N/100) × (% lolos No. 200). Sementara Gs (3.1.2) diperlukan oleh Hukum Stokes agar diameter butir D(mm) akurat.'
      },
      {
        id: 't3_q4',
        tahap: 'tahap3',
        modulId: '3.3.1',
        kategori: 'Asal Grafik & Pembacaan Kurva',
        pertanyaan: 'Pada Kertas Semi-Log SNI 3423-2008 untuk Grafik Analisa Saringan & Hidrometer gabungan, bagaimana struktur sumbunya dan bagaimana nilai D10, D30, dan D60 digunakan?',
        opsi: [
          'Sumbu X = Nomor ayakan berurutan linier; Sumbu Y = Berat tertahan kumulatif skala logaritmik; D60 dibaca untuk menghitung langsung nilai LL tanah.',
          'Sumbu X = Diameter butiran D (mm) skala LOGARITMIK; Sumbu Y = Persen Lolos (%) skala LINIER hasil perhitungan; dari interpolasi kurva pada 10%, 30%, 60% dihitung Cu = D60/D10 dan Cc = D30²/(D10·D60).',
          'Sumbu X = Waktu baca (menit) skala log; Sumbu Y = Diameter butir (mm) skala linier; koefisien Cu selalu dihitung sebagai D10 / D60 tanpa D30.',
          'Sumbu X = Persen lolos saringan No. 40; Sumbu Y = Indeks Plastisitas (PI); titik potong kurva pada saringan No. 200 menetapkan batas lempung.'
        ],
        jawaban: 1,
        pembahasan: 'Sumbu X menggunakan skala logaritmik (4–5 dekade dari 0,0001/0,001 hingga 10 mm) agar ukuran kerikil hingga lempung terbaca seragam, sedangkan Sumbu Y kanan memakai skala linier 0–100% lolos. Dari titik ordinat 10%, 30%, dan 60% pada kurva diperoleh D10, D30, D60 untuk menghitung Cu = D60/D10 dan Cc = D30²/(D10·D60).'
      }
    ],

    tahap4: [
      {
        id: 't4_q1',
        tahap: 'tahap4',
        modulId: '3.5',
        kategori: 'Titik Rawan Salah Lab',
        pertanyaan: 'Pada uji Pemadatan Proctor (3.5), mengapa setelah menimbang cetakan berisi tanah padat basah kita tetap harus membelah benda uji dan mengoven sebagian sampelnya di cawan selama 24 jam?',
        opsi: [
          'Karena kadar air campuran aktual bisa berubah akibat penguapan selama pencampuran di talam atau kelembapan sisa tanah awal, sehingga w di kurva harus berasal dari cawan basah-kering.',
          'Karena berat cetakan logam Proctor terus berkurang akibat tumbukan palu 2,5 kg sehingga harus dikalibrasi ulang sesudah pengeringan.',
          'Karena garis Zero Air Voids hanya dapat dihitung apabila tanah dipanaskan sampai suhu 110 °C bersama cetakan silinder Proctor.',
          'Karena tanpa mengoven sebagian benda uji, nilai CBR penetrasi 2,54 mm tidak dapat dikonversi ke satuan kilonewton (kN).'
        ],
        jawaban: 0,
        pembahasan: 'Penambahan air ke nampan hanyalah perkiraan nominal karena sebagian air hilang menguap atau menempel di alat saat diaduk. Untuk memplot kurva pemadatan yang sah, setiap titik wajib memiliki kadar air aktual dari penimbangan cawan sebelum-sesudah oven sehingga perhitungan gamma_d = gamma_b / (1 + w/100) tepat.'
      },
      {
        id: 't4_q2',
        tahap: 'tahap4',
        modulId: '3.6',
        kategori: 'Konsep CBR Laboratorium',
        pertanyaan: 'Dalam metode CBR Laboratorium dengan tiga variasi tumbukan (3×10, 3×30, dan 3×65 pukulan/lapisan), apakah tujuan utama dilakukannya tiga tingkatan energi pemadatan tersebut?',
        opsi: [
          'Untuk memilih satu cetakan dengan nilai beban tertinggi saja lalu mengabaikan hubungan antara berat isi kering dan daya dukung.',
          'Untuk mengukur kejenuhan air pada cetakan 10 tumbukan lalu membandingkannya terhadap sudut geser dalam pasir di lapangan.',
          'Untuk melihat variasi kekuatan tanah sebagai fungsi kepadatan kering (gamma_d vs CBR), sehingga perencana jalan dapat membaca CBR desain sesuai target derajat pemadatan (mis. 95% atau 100%).',
          'Untuk menentukan apakah tanah mengalami konsolidasi primer dalam waktu 4 hari perendaman sebelum piston menembus cetakan.'
        ],
        jawaban: 2,
        pembahasan: 'Satu jenis tanah pada kadar air yang sama dapat menghasilkan nilai CBR sangat berbeda tergantung tingkat pemadatannya. Tiga cetakan (10, 30, dan 65 tumbukan per lapis) menghasilkan tiga titik hubungan gamma_d terhadap CBR agar perencana jalan dapat menentukan nilai CBR pada target kepadatan spesifikasi proyek.'
      },
      {
        id: 't4_q3',
        tahap: 'tahap4',
        modulId: '3.6',
        kategori: 'Korelasi Antar-Uji',
        pertanyaan: 'Sebelum mencampur tanah kering udara dan memadatkan tiga cetakan benda uji CBR (3.6), dua nilai kunci apakah yang dibawa langsung dari uji Pemadatan Proctor (3.5)?',
        opsi: [
          'Nilai koefisien keseragaman Cu sebagai penentu ukuran cetakan dan nilai D10 sebagai pengontrol berat beban piston standar.',
          'Nilai Batas Cair (LL) untuk membatasi tinggi swelling saat perendaman dan nilai Gs guna menyusun grafik Taylor akar waktu.',
          'Nilai kadar air optimum (w_opt) sebagai patokan jumlah penambahan air benda uji CBR, serta gamma_d maks sebagai tolok ukur pencapaian kepadatan.',
          'Nilai Perlawanan Konus PK rata-rata dari Sondir guna menentukan jumlah tumbukan antara 10, 30, atau 65 kali per lapisan.'
        ],
        jawaban: 2,
        pembahasan: 'Uji CBR dilakukan pada kondisi kadar air optimum (w_opt) hasil Pemadatan Proctor (3.5) agar tanah mencapai daya dukung pemadatan optimalnya. Selain itu, gamma_d yang tercapai pada ketiga cetakan CBR sering dibandingkan terhadap gamma_d maksimum Proctor untuk mengevaluasi kepadatan relatif.'
      },
      {
        id: 't4_q4',
        tahap: 'tahap4',
        modulId: '3.6',
        kategori: 'Asal Grafik & Nilai Standar',
        pertanyaan: 'Bagaimana membedakan sumber titik koordinat serta cara membaca parameter akhir pada Grafik Pemadatan (3.5) vs Grafik Penetrasi CBR (3.6)?',
        opsi: [
          'Pemadatan memplot w dan gamma_d (hasil PERHITUNGAN, skala linier) untuk mencari PUNCAK parabolik di bawah garis ZAV; sedangkan CBR memplot Penetrasi Form (mm) vs Beban kalibrasi (kN) guna membaca beban tepat pada 2,54 mm (÷ 13,35 kN) & 5,08 mm (÷ 20,02 kN).',
          'Keduanya langsung memplot bacaan dial mentah dari Form terhadap waktu pengujian tanpa konversi berat kering maupun faktor kalibrasi ring.',
          'Pemadatan membaca titik potong garis ZAV pada kadar air 0%, sedangkan CBR membaca nilai beban maksimum pada penetrasi 12,70 mm (÷ 20,02 kN).',
          'Grafik Pemadatan memakai skala logaritmik di sumbu Y untuk gamma_d, sedangkan Grafik CBR mengambil rata-rata antara pembacaan 2,54 mm dan 5,08 mm.'
        ],
        jawaban: 0,
        pembahasan: 'Pada Pemadatan (3.5), kedua sumbu adalah hasil hitungan (w% dan gamma_d) yang puncaknya berada di bawah batas teoritis ZAV (S=100%). Pada Penetrasi CBR (3.6), absis adalah penetrasi (mm) dari Form dan ordinatnya beban terkalibrasi; rasio dihitung pada 2,54 mm (standar 13,35 kN) dan 5,08 mm (standar 20,02 kN), lalu diambil nilai yang terbesar.'
      }
    ],

    tahap5: [
      {
        id: 't5_q1',
        tahap: 'tahap5',
        modulId: '3.7',
        kategori: 'Titik Rawan Salah Lab',
        pertanyaan: 'Pada uji Konsolidasi 1D (3.7), mengapa kelalaian membaca arloji pada selang detik/menit awal (0,25; 1; 2,25; 4 menit) setelah beban baru diturunkan sangat merusak perhitungan koefisien Cv?',
        opsi: [
          'Karena pada menit awal disipasi air pori berlangsung paling cepat sehingga garis regresi awal Metode Taylor (√t) bergeser, menggeser titik ds dan perpotongan 1,15× untuk t90.',
          'Karena sampel lempung jenuh akan mengering dan menyusut lebih kecil dari diameter ring setelah lewat dari 4 menit pertama pembebanan.',
          'Karena faktor lengan pengungkit 9× hanya bekerja efektif pada 4 menit awal, lalu turun menjadi 1× hingga jam ke-24.',
          'Karena perubahan angka pori akhir (e_i) hanya dihitung dari pembacaan arloji menit ke-1, bukan dari bacaan jam ke-24.'
        ],
        jawaban: 0,
        pembahasan: 'Metode Taylor memanfaatkan bagian awal kurva R vs √t (yang secara teoretis berbentuk garis lurus pada derajat konsolidasi 0–60%) untuk menarik garis bantu 1,15 kali kemiringan awal guna memotong kurva di titik √t90. Jika titik awal terlambat dibaca, gradien awal dan nilai t90 (serta Cv = 0,848.(d/2)² / t90) ikut melenceng.'
      },
      {
        id: 't5_q2',
        tahap: 'tahap5',
        modulId: '3.8',
        kategori: 'Perbandingan UCS vs Direct Shear',
        pertanyaan: 'Bagaimana perbedaan mendasar antara mekanisme pembebanan pada uji UCS (3.8) dan Direct Shear (3.9) dalam menghasilkan parameter kuat geser tanah?',
        opsi: [
          'Direct Shear mengukur kuat geser dengan tegangan sel air penuh sigma_3 > 0 untuk mencari qu, sedangkan UCS hanya menggeser pasir lepas dalam kotak geser horizontal.',
          'UCS menekan silinder tanah UDS secara vertikal tanpa tekanan keliling (sigma_3 = 0) menghasilkan qu dan cu = qu/2; sedangkan Direct Shear menggeser 3 benda uji identik pada variasi beban normal sigma guna memisahkan kohesi (c) dan sudut geser (φ).',
          'Keduanya menggunakan tiga variasi tegangan keliling air di dalam sel triaksial bertekanan tinggi untuk menggambar tiga lingkaran Mohr secara bersamaan.',
          'UCS memakai sampel DS cetak ulang yang dipadatkan 3×65 tumbukan, sedangkan Direct Shear wajib diuji langsung pada dinding galian lapangan.'
        ],
        jawaban: 1,
        pembahasan: 'Uji UCS merupakan kasus khusus tekan tak tersekap (sigma_3 = 0) pada tanah kohesif utuh sehingga lingkaran Mohr-nya langsung berjari-jari cu = qu/2 (dengan asumsi sudut geser undrained φu ≈ 0). Untuk memperoleh garis keruntuhan lengkap (c dan φ terpisah), Direct Shear menggunakan minimal 3 variasi beban normal pada 3 benda uji.'
      },
      {
        id: 't5_q3',
        tahap: 'tahap5',
        modulId: '3.7',
        kategori: 'Korelasi Antar-Uji',
        pertanyaan: 'Sebelum memberi beban pertama pada oedometer Konsolidasi (3.7), berat basah benda uji UDS (Wb) dan tingginya (Ho) ditimbang. Parameter dari uji indeks apakah yang wajib ada agar angka pori awal (e0) dapat dihitung?',
        opsi: [
          'Batas Plastis (PL) dan persen lolos saringan No. 40 untuk memperkirakan volume air bebas di atas batu pori.',
          'Kadar air awal w0 (prosedur 3.1.1) guna memperoleh berat kering Wk = Wb/(1+w0/100) serta Berat Spesifik Gs (3.1.2 atau tetapan form 2,650) guna menghitung Hs = Wk/(Gs·A).',
          'Kadar air optimum Pemadatan (3.5) guna menebak tinggi akhir sampel sesudah unloading pada jam ke-24.',
          'Koefisien keseragaman Cu dari Analisa Saringan (3.3.1) untuk menentukan ketebalan kertas pori di atas dan bawah ring.'
        ],
        jawaban: 1,
        pembahasan: 'Sampel UDS oedometer tidak boleh dioven dulu sebelum diuji karena akan merusak struktur alaminya. Oleh karena itu berat padatan kering Wk dicari tak langsung melalui sampel kadar air pengiring (w0), kemudian bersama Gs dan luas ring A diperoleh tinggi padatan Hs dan e0 = (Ho − Hs)/Hs.'
      },
      {
        id: 't5_q4',
        tahap: 'tahap5',
        modulId: '3.9',
        kategori: 'Asal Grafik & Parameter Output',
        pertanyaan: 'Perhatikan asal data Sumbu X/Y dan cara membaca output pada Grafik Direct Shear (3.9) dibandingkan Grafik Taylor Konsolidasi (3.7): manakah uraian yang paling akurat?',
        opsi: [
          'Pada Taylor (3.7), X = t (menit skala log) & Y = angka pori e untuk mencari Cc; pada Direct Shear (3.9), X = regangan (%) & Y = beban normal untuk mencari qu.',
          'Pada Direct Shear (3.9), Sumbu X = tegangan sel air & Sumbu Y = deformasi vertikal untuk menghitung Cv; sedangkan Taylor (3.7) memplot p vs e.',
          'Pada Taylor (3.7), X = pembacaan arloji R & Y = √t untuk mencari Cc; pada Direct Shear (3.9), titik regresi langsung memotong sumbu X sebagai kohesi c.',
          'Pada Taylor (3.7), X = √t (olah waktu) & Y = arloji R form (skala terbalik) guna mencari √t90 → Cv; pada Direct Shear (3.9), X = σ & Y = τ_maks hasil hitungan BU 1–3 untuk membaca kohesi c (potong Y pada σ=0) dan sudut geser φ.'
        ],
        jawaban: 3,
        pembahasan: 'Kurva Taylor menggunakan arloji R langsung dari Form pada Sumbu Y terbalik (ke bawah saat tanah memadat) melawan √t agar t90 dan Cv tiap tahap beban terukur. Sementara pada Direct Shear, tiap BU (1, 2, 3) dihitung pasangan (σ, τ_maks)-nya lalu diregresi linier τ = c + σ·tan φ.'
      }
    ]
  };

  // 6 soal tambahan lintas seluruh bab (total bank soal = 30 soal, kunci tersebar A/B/C/D)
  const EXAM_POOL_EXTRAS = [
    {
      id: 'ex_1',
      tahap: 'tahap1',
      modulId: '2.2',
      kategori: 'Konsep Lapangan',
      pertanyaan: 'Pada pelaksanaan Standard Penetration Test / SPT (2.2) sesuai SNI 4153:2008, bagaimana aturan massa palu, tinggi jatuh, serta pencatatan jumlah pukulan menjadi nilai N-SPT?',
      opsi: [
        'Palu 45 kg jatuh bebas 50 cm; nilai N-SPT adalah rata-rata dari ketiga interval 15 cm (N1+N2+N3)/3 agar dasar lubang bor ikut diperhitungkan.',
        'Palu 63,5 kg jatuh bebas 76 cm; jumlah pukulan 15 cm pertama (N1) dihitung sebagai nilai inti karena merupakan lapisan tanah paling murni.',
        'Palu 63,5 kg jatuh bebas 76 cm; interval 15 cm pertama (N1) diabaikan sebagai seating drive, sedangkan jumlah pukulan 30 cm terakhir (N2 + N3) dicatat sebagai N-SPT.',
        'Konus ditekan konstan 20 mm/s menggunakan sistem hidraulik 2,5 ton lalu pembacaan setiap 20 cm dijumlahkan selama tiga kali berturut-turut.'
      ],
      jawaban: 2,
      pembahasan: 'Energi standar SPT berasal dari palu 63,5 kg (140 lb) yang dijatuhkan bebas setinggi 76 cm (30 inci). Interval 0–15 cm pertama (N1) tidak dihitung karena dasar lubang bor umumnya terganggu proses pengeboran; hanya N2 + N3 (penetrasi 15–45 cm) yang membentuk nilai N-SPT.'
    },
    {
      id: 'ex_2',
      tahap: 'tahap2',
      modulId: '3.2.3',
      kategori: 'Konsep & Titik Rawan Salah',
      pertanyaan: 'Pada pemeriksaan Batas Susut / Shrinkage Limit (3.2.3), mengapa volume luar pat tanah kering diukur dengan merendamnya dalam cawan penuh air raksa (merkuri), bukan air suling?',
      opsi: [
        'Karena air raksa bertegangan permukaan sangat tinggi dan tidak membasahi/meresap ke pori tanah kering, sehingga volume yang meluap tepat sama dengan volume luar pat tanah.',
        'Karena berat jenis air raksa tepat 1,00 g/cm³ pada suhu 27,5 °C sehingga massa air raksa yang meluap tidak perlu dibagi kerapatannya lagi.',
        'Karena air suling langsung melarutkan seluruh butiran pasir halus lolos saringan No. 40 dalam hitungan detik.',
        'Karena air raksa bereaksi membentuk celah 12,7 mm sehingga batas susut bisa sekaligus menggantikan alat pengalur Casagrande.'
      ],
      jawaban: 0,
      pembahasan: 'Jika digunakan air suling biasa, kapilaritas pori tanah kering akan segera menyerap air sehingga volume luar benda uji tidak terukur benar (bahkan pat bisa hancur). Air raksa tidak membasahi tanah, sehingga seluruh cairan yang meluap keluar cawan kaca mencerminkan volume total pat tanah kering.'
    },
    {
      id: 'ex_3',
      tahap: 'tahap3',
      modulId: '3.4',
      kategori: 'Asal Grafik',
      pertanyaan: 'Bagaimana pembacaan posisi koordinat (LL, PI) pada Grafik Plastisitas Casagrande untuk membedakan fraksi halus lempung vs lanau serta plastisitas tinggi vs rendah di USCS?',
      opsi: [
        'Garis A memiliki rumus PI = 0,9(LL − 8); titik di atas Garis A disebut lanau (M), sedangkan batas vertikal di LL = 35% memisahkan plastisitas rendah dan tinggi.',
        'Sumbu X memplot kadar air optimum (w_opt) dan Sumbu Y memplot PI; titik di bawah Garis A disebut pasir bersih (SW) atau kerikil (GW).',
        'Titik dengan LL = 21,75% dan PI = 4,91% otomatis masuk klasifikasi MH (Lanau Plastisitas Tinggi) karena berada di sebelah kiri batas LL = 40%.',
        'Sumbu X = LL (%) dan Sumbu Y = PI (%) dari uji Atterberg; Garis A (PI = 0,73(LL − 20)) memisahkan lempung (C, di atas garis) dari lanau (M, di bawah garis), dan garis LL = 50% memisahkan L dan H.'
      ],
      jawaban: 3,
      pembahasan: 'Grafik Plastisitas Casagrande memplot pasangan (LL, PI) dari uji 3.2.1 dan 3.2.2. Garis A (PI = 0,73(LL − 20)) menjadi batas lempung (di atasnya) terhadap lanau/organik (di bawahnya), sementara batas LL = 50% membagi simbol L (Low, LL < 50%) dan H (High, LL >= 50%). Garis U hanyalah batas atas empiris.'
    },
    {
      id: 'ex_4',
      tahap: 'tahap4',
      modulId: '3.5',
      kategori: 'Konsep Pemadatan & ZAV',
      pertanyaan: 'Jika dalam pembuatan grafik Pemadatan Proctor (3.5) kurva hasil pengujian tampak memotong dan melampaui ke sebelah kanan atas Garis Zero Air Voids (ZAV / S = 100%), kesimpulan teknis yang paling benar adalah...',
      opsi: [
        'Energi palu pemadatan berhasil memampatkan air hingga derajat kejenuhan S mencapai sekitar 115%, sangat ideal untuk timbunan jalan raya.',
        'Terdapat kekeliruan pengukuran lab (misalnya nilai Gs keliru, volume cetakan salah, atau kadar air cawan tertukar), karena secara fisik mustahil pori tanah terisi > 100% air tanpa udara.',
        'Hal itu normal terjadi pada tanah berpasir lolos No. 4 karena gesekan dinding cetakan menambah berat isi kering di sisi basah kurva.',
        'Kurva ZAV memang harus selalu berada di sebelah kiri bawah puncak kurva pemadatan agar nilai kadar air optimum (w_opt) tetap aman.'
      ],
      jawaban: 1,
      pembahasan: 'Garis ZAV menunjukkan kondisi ideal saat seluruh rongga pori terisi 100% oleh air (tidak ada udara tersisa sama sekali). Dalam praktik maupun secara fisik, mustahil volume air melebihi total volume pori (S > 100%), sehingga kurva uji yang melewati garis ZAV pasti menandakan anomali pengukuran lab.'
    },
    {
      id: 'ex_5',
      tahap: 'tahap5',
      modulId: '3.8',
      kategori: 'Asal Grafik & Koreksi Luas',
      pertanyaan: 'Mengapa pada pengujian UCS (3.8) perhitungan tegangan aksial (sigma) setiap interval waktu memakai luas penampang terkoreksi A_kor = A0 / (1 − ε), dan bagaimana qu serta cu dibaca dari grafiknya?',
      opsi: [
        'Karena saat tertekan ke bawah silinder UDS memendek namun bervolume hampir tetap sehingga diameternya menggelembung (luas membesar); puncak kurva regangan ε (X) vs tegangan σ (Y) dibaca sebagai qu dan cu = qu / 2.',
        'Karena sebagian air menguap selama penekanan 14 titik pembacaan sehingga diameter silinder mengecil (A_kor < A0); puncak kurva dibaca sebagai cu lalu qu = cu / 2.',
        'Karena sumbu X memplot pembacaan dial beban langsung (div) dan sumbu Y memplot waktu tekan (menit) dengan skala logaritmik guna mencari titik runtuh pada regangan tepat 5%.',
        'Karena beban normal tambahan pada kotak geser membuat luas bidang geser mengecil sebesar faktor (1 − ε) sebelum sudut geser dalam (φ) ditarik.'
      ],
      jawaban: 0,
      pembahasan: 'Ketika silinder tanah jenuh/lembap ditekan tak tersekap tanpa drainase, tinggi berkurang sehingga luas penampang tengahnya mengembang menjadi A_kor = A0 / (1 − ε). Tanpa koreksi ini tegangan aksial akan terbaca terlalu besar; nilai tertinggi kurva tegangan-regangan itulah kuat tekan bebas qu dengan cu = qu / 2.'
    },
    {
      id: 'ex_6',
      tahap: 'tahap5',
      modulId: '3.11',
      kategori: 'Rumus & Variasi Metode',
      pertanyaan: 'Pada pemeriksaan Permeabilitas di Form UNJA & Page Perhitungan (3.11) digunakan metode Constant Head (h = 70 cm konstan, t = 30 detik, L = 6 cm, D = 6,35 cm). Manakah pasangan rumus dan kecocokan jenis tanah yang benar?',
      opsi: [
        'Rumus k = (a·L / (A·t)) × ln(h1/h2) karena tinggi air di tangki terus turun drastis; cocok khusus bagi tanah lempung murni sangat kedap air.',
        'Rumus k = (Q · h) / (A · L · t) karena gradien hidraulik berbanding terbalik dengan panjang lintasan L; berlaku pada semua jenis batuan padat.',
        'Rumus k = 0,848 · (L/2)² / t, menyamakan aliran gravitasi dengan uji konsolidasi primer pada tekanan konstan selama 30 detik.',
        'Rumus k = (V/t) · L / (A · h) = (Q · L) / (A · h); metode Constant Head cocok untuk tanah berpasir hingga berlanau yang air rembesannya dapat ditampung cukup dalam selang waktu singkat.'
      ],
      jawaban: 3,
      pembahasan: 'Sesuai Hukum Darcy q = k·i·A dengan debit rata-rata Q = V/t dan gradien hidraulik i = h/L, koefisien permeabilitas adalah k = (Q·L)/(A·h). Pada Form UNJA dan Page Perhitungan dipakai metode Constant Head (h konstan = 70 cm), sementara Falling Head (memakai ln(h1/h2)) dicadangkan untuk lempung sangat kedap.'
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

  // Pick N stratified random question IDs (2 per stage)
  function pickExamQuestionIds(count = 12) {
    const stages = ['tahap0', 'tahap1', 'tahap2', 'tahap3', 'tahap4', 'tahap5'];
    const all = getAllQuestions();
    const chosen = [];
    const usedIds = new Set();

    stages.forEach((st) => {
      const pool = shuffleArr(all.filter((q) => q.tahap === st));
      pool.slice(0, 2).forEach((q) => {
        if (chosen.length < count && !usedIds.has(q.id)) {
          chosen.push(q.id);
          usedIds.add(q.id);
        }
      });
    });

    if (chosen.length < count) {
      shuffleArr(all).forEach((q) => {
        if (chosen.length < count && !usedIds.has(q.id)) {
          chosen.push(q.id);
          usedIds.add(q.id);
        }
      });
    }

    return shuffleArr(chosen);
  }

  // Generate shuffled option permutations { [qId]: [p0, p1, p2, p3] } so letters A/B/C/D cannot be memorized across runs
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
