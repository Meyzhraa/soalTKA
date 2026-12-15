const SOAL_MATEMATIKA = [
    // --- PAKET 1: MATEMATIKA ---
    {
        id: "p1-mtk-1",
        paket: 1,
        subject: "Matematika",
        type: "single",
        stimulusTitle: "Laporan Panen Kebun Hidroponik Sekolah",
        stimulus: "Siswa kelas 6 SD Merdeka mengelola kebun hidroponik sebagai proyek kewirausahaan sekolah. Selama tiga minggu berturut-turut, mereka mencatat hasil panen sayur sawi hijau dengan rincian berikut:\n• Minggu pertama menghasilkan 12,5 kg sawi segar.\n• Minggu kedua menghasilkan 15 1/4 kg sawi segar.\n• Minggu ketiga menghasilkan 14,75 kg sawi segar.\n\nDari seluruh hasil panen selama tiga minggu tersebut, sebanyak 25 kg dibeli oleh koperasi sekolah untuk diolah di kantin sehat, sedangkan sisanya dikemas rapi untuk dibagikan secara gratis kepada warga sekitar sekolah.",
        prompt: "Berapa kilogram sisa sayur sawi yang dibagikan kepada warga sekitar sekolah?",
        options: ["16,5 kg", "17,0 kg", "17,5 kg", "18,25 kg"],
        answer: 2,
        explanation: "Total panen = 12,5 + 15,25 + 14,75 = 42,5 kg.\nSisa dibagikan = 42,5 - 25 = 17,5 kg."
    },
    {
        id: "p1-mtk-2",
        paket: 1,
        subject: "Matematika",
        type: "single",
        stimulusTitle: "Promo Akhir Tahun Toko Buku Cerdas",
        stimulus: "Menjelang semester genap, Toko Buku Cerdas mengadakan promo diskon sebesar 20% untuk setiap pembelian paket perlengkapan sekolah. Rani datang bersama ibunya untuk membeli satu paket alat tulis lengkap yang pada label raknya tertulis harga Rp85.000,00. Di kasir, ibu Rani menyerahkan selembar uang pecahan Rp100.000,00.",
        prompt: "Berapa rupiah uang kembalian yang diterima oleh ibu Rani di kasir?",
        options: ["Rp17.000,00", "Rp32.000,00", "Rp68.000,00", "Rp35.000,00"],
        answer: 1,
        explanation: "Diskon 20% × Rp85.000 = Rp17.000.\nHarga bayar = Rp85.000 - Rp17.000 = Rp68.000.\nKembalian = Rp100.000 - Rp68.000 = Rp32.000,00."
    },
    {
        id: "p1-mtk-3",
        paket: 1,
        subject: "Matematika",
        type: "mcma",
        stimulusTitle: "Jadwal Latihan Gabungan Ekstrakurikuler",
        stimulus: "SD Harapan Bangsa memiliki tiga kegiatan ekstrakurikuler favorit yang menggunakan aula serbaguna secara bergantian:\n• Ekstrakurikuler Pramuka berlatih rutin setiap 4 hari sekali.\n• Ekstrakurikuler Futsal berlatih rutin setiap 6 hari sekali.\n• Ekstrakurikuler Seni Lukis berlatih rutin setiap 8 hari sekali.\n\nPada tanggal 1 Maret, ketiga ekstrakurikuler tersebut kebetulan mengadakan latihan bersama-sama di aula sekolah.",
        prompt: "Berdasarkan jadwal latihan di atas, manakah pernyataan berikut yang BENAR? (Pilih lebih dari satu)",
        options: [
            "Pramuka dan Futsal akan berlatih di hari yang sama setiap 12 hari sekali.",
            "Ketiga ekstrakurikuler akan berlatih bersama lagi untuk kedua kalinya pada tanggal 24 Maret.",
            "Ketiga ekstrakurikuler akan berlatih bersama lagi untuk kedua kalinya pada tanggal 25 Maret.",
            "Kelipatan Persekutuan Terkecil (KPK) dari 4, 6, dan 8 adalah 24."
        ],
        answer: [0, 2, 3],
        explanation: "KPK(4, 6, 8) = 24 hari.\n1 Maret + 24 hari = 25 Maret. KPK(4, 6) = 12 hari."
    },
    {
        id: "p1-mtk-4",
        paket: 1,
        subject: "Matematika",
        type: "category",
        stimulusTitle: "Merawat Akuarium Ikan Hias Milik Bima",
        stimulus: "Bima mendapat hadiah ulang tahun berupa sebuah akuarium kaca berbentuk balok tanpa tutup. Akuarium tersebut memiliki ukuran panjang 60 cm, lebar 30 cm, dan tinggi 40 cm. Agar ikan-ikan cupang dan guppy miliknya nyaman berenang, Bima mengisi akuarium tersebut dengan air bersih hingga ketinggian 3/4 dari tinggi total akuarium.",
        prompt: "Tentukan apakah pernyataan berikut BENAR atau SALAH berdasarkan ukuran akuarium Bima!",
        categories: ["Benar", "Salah"],
        statements: [
            { text: "Volume air maksimal jika akuarium diisi penuh sampai bibir atas adalah 72 liter.", correct: 0 },
            { text: "Ketinggian air di dalam akuarium Bima saat ini adalah 30 cm.", correct: 0 },
            { text: "Volume air yang ada di dalam akuarium saat ini adalah 50 liter.", correct: 1 }
        ],
        explanation: "1. Volume penuh = 60 × 30 × 40 = 72.000 cm³ = 72 liter (Benar).\n2. Tinggi air = 3/4 × 40 = 30 cm (Benar).\n3. Volume air saat ini = 3/4 × 72 = 54 liter, bukan 50 liter (Salah)."
    },
    // --- PAKET 2: MATEMATIKA ---
    {
        id: "p2-mtk-1",
        paket: 2,
        subject: "Matematika",
        type: "single",
        stimulusTitle: "Rekapitulasi Peminjaman Buku Perpustakaan Sekolah",
        stimulus: "Petugas perpustakaan SD Cendekia mencatat jumlah siswa yang meminjam buku bacaan selama lima hari efektif sekolah pada minggu kedua bulan November:\n• Hari Senin tercatat sebanyak 24 siswa.\n• Hari Selasa tercatat sebanyak 30 siswa.\n• Hari Rabu tercatat sebanyak 28 siswa.\n• Hari Kamis tercatat sebanyak 32 siswa.\n• Hari Jumat tercatat sebanyak 26 siswa.",
        prompt: "Berapa rata-rata (mean) jumlah siswa yang meminjam buku setiap harinya selama lima hari tersebut?",
        options: ["26 siswa", "27 siswa", "28 siswa", "29 siswa"],
        answer: 2,
        explanation: "Jumlah = 24 + 30 + 28 + 32 + 26 = 140.\nMean = 140 ÷ 5 = 28 siswa."
    },
    {
        id: "p2-mtk-2",
        paket: 2,
        subject: "Matematika",
        type: "single",
        stimulusTitle: "Denah Pembangunan Taman Kota",
        stimulus: "Dinas Pertamanan Kota merancang sebuah taman rekreasi keluarga berbentuk persegi panjang. Pada kertas gambar arsitek, denah taman tersebut dibuat dengan menggunakan skala 1 : 500. Setelah diukur menggunakan penggaris, panjang taman pada denah adalah 8 cm dan lebarnya adalah 6 cm.",
        prompt: "Berapa meter persegi (m²) luas lahan taman kota tersebut yang sebenarnya?",
        options: ["1.200 m²", "2.400 m²", "4.800 m²", "12.000 m²"],
        answer: 0,
        explanation: "Panjang sebenarnya = 8 × 500 = 4.000 cm = 40 m.\nLebar sebenarnya = 6 × 500 = 3.000 cm = 30 m.\nLuas = 40 × 30 = 1.200 m²."
    },
    {
        id: "p2-mtk-3",
        paket: 2,
        subject: "Matematika",
        type: "mcma",
        stimulusTitle: "Pengemasan Paket Sembako Bakti Sosial",
        stimulus: "Terkumpul sebanyak 48 bungkus beras premium, 72 botol minyak goreng kemasan, dan 96 kaleng ikan sarden. Panitia berencana mengemas seluruh barang tersebut ke dalam paket bingkisan sebanyak-banyaknya dengan jenis dan jumlah isi yang sama rata di setiap paket.",
        prompt: "Berdasarkan permasalahan pembagian paket sembako di atas, manakah pernyataan yang BENAR? (Pilih lebih dari satu)",
        options: [
            "Jumlah paket bingkisan terbanyak yang dapat dibuat panitia adalah 24 paket.",
            "Setiap paket bingkisan berisi 2 bungkus beras premium.",
            "Setiap paket bingkisan berisi 4 botol minyak goreng kemasan.",
            "Setiap paket bingkisan berisi 4 kaleng ikan sarden."
        ],
        answer: [0, 1, 3],
        explanation: "FPB(48, 72, 96) = 24 paket.\nIsi per paket: Beras = 48÷24 = 2; Minyak = 72÷24 = 3; Sarden = 96÷24 = 4."
    },
    // --- PAKET 3: MATEMATIKA ---
    {
        id: "p3-mtk-1",
        paket: 3,
        subject: "Matematika",
        type: "single",
        stimulusTitle: "Perjalanan Kereta Api Ekspres Bandung – Yogyakarta",
        stimulus: "Keluarga Arman melakukan perjalanan menggunakan kereta api dari Stasiun Bandung menuju Stasiun Yogyakarta yang berjarak 420 km. Kereta berangkat pukul 07.15 WIB. Di tengah perjalanan, kereta berhenti transit selama 30 menit. Kecepatan rata-rata kereta selama melaju adalah 70 km/jam.",
        prompt: "Pada pukul berapakah kereta api tersebut dijadwalkan tiba di Stasiun Yogyakarta?",
        options: ["Pukul 13.15 WIB", "Pukul 13.45 WIB", "Pukul 14.00 WIB", "Pukul 14.15 WIB"],
        answer: 1,
        explanation: "Waktu melaju = 420 ÷ 70 = 6 jam.\nTotal waktu + transit 30 menit = 6 jam 30 menit.\n07.15 + 06.30 = 13.45 WIB."
    },
    {
        id: "p3-mtk-2",
        paket: 3,
        subject: "Matematika",
        type: "mcma",
        stimulusTitle: "Pembangunan Kolam Air Mancur di Tengah Alun-Alun",
        stimulus: "Kolam air mancur berbentuk lingkaran dirancang memiliki diameter 14 meter. Di sekeliling tepi luar kolam akan dipasang tiang lampu hias dengan jarak antar tiang sejauh 2 meter. (Gunakan π = 22/7)",
        prompt: "Pilihlah pernyataan yang BENAR mengenai ukuran kolam air mancur tersebut! (Pilih lebih dari satu)",
        options: [
            "Panjang jari-jari kolam air mancur tersebut adalah 7 meter.",
            "Keliling tepi kolam air mancur tersebut adalah 44 meter.",
            "Luas permukaan kolam air mancur tersebut adalah 154 m².",
            "Banyak tiang lampu hias yang dibutuhkan di sekeliling kolam adalah 20 buah."
        ],
        answer: [0, 1, 2],
        explanation: "r = 7 m; Keliling = (22/7) × 14 = 44 m; Luas = (22/7) × 7 × 7 = 154 m²; Banyak lampu = 44 ÷ 2 = 22 buah."
    },
    {
        id: "p3-mtk-3",
        paket: 3,
        subject: "Matematika",
        type: "single",
        stimulusTitle: "Sistem Penilaian Olimpiade Matematika",
        stimulus: "Dalam babak penyisihan Olimpiade Matematika SD, panitia menyediakan 40 butir soal dengan aturan: jawaban BENAR skor +4, SALAH skor -2, dan TIDAK DIJAWAB skor -1. Kevin menjawab 32 soal benar, 5 soal salah, dan sisanya tidak dijawab.",
        prompt: "Berapa total skor akhir yang diperoleh Kevin pada babak penyisihan tersebut?",
        options: ["115", "118", "121", "128"],
        answer: 0,
        explanation: "Tidak dijawab = 40 - (32 + 5) = 3 soal.\nSkor = (32 × 4) + (5 × -2) + (3 × -1) = 128 - 10 - 3 = 115."
    }
];