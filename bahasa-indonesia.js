const SOAL_BAHASA_INDONESIA = [
    // --- PAKET 1: BAHASA INDONESIA ---
    {
        id: "p1-bi-1",
        paket: 1,
        subject: "Bahasa Indonesia",
        type: "single",
        stimulusTitle: "Artikel Lingkungan: Sabuk Hijau Pelindung Pesisir",
        stimulus: "Hutan mangrove atau hutan bakau memiliki peran yang sangat vital bagi kelestarian ekosistem wilayah pesisir pantai. Berbeda dengan pohon daratan pada umumnya, pohon bakau memiliki sistem perakaran napas yang mencuat ke permukaan lumpur dan saling menjalin rapat. Susunan akar yang kokoh dan rapat ini berfungsi sebagai pemecah energi gelombang laut secara alami sehingga mampu mencegah terjadinya abrasi atau pengikisan daratan pantai oleh ombak besar.\n\nSelain menjadi benteng alami dari terjangan gelombang dan badai, kawasan hutan mangrove juga menjadi rumah yang nyaman bagi beragam biota laut. Di sela-sela akar bakau yang tenang, anak-anak ikan, kepiting bakau, udang, dan kerang berlindung dari pemangsa sekaligus mencari makan. Tak hanya itu, penelitian menunjukkan bahwa hutan mangrove mampu menyerap karbon dioksida dari udara hingga empat kali lebih banyak dibandingkan hutan hujan tropis biasa, sehingga sangat membantu mengurangi dampak pemanasan global.",
        prompt: "Berdasarkan bacaan di atas, mengapa hutan mangrove dijuluki sebagai benteng alami bagi wilayah pesisir pantai?",
        options: [
            "Karena hutan mangrove mampu menyerap karbon dioksida lebih banyak daripada hutan hujan tropis.",
            "Karena sela-sela akar bakau menjadi tempat tinggal kepiting, udang, dan anak ikan.",
            "Karena susunan akar bakau yang kokoh dan rapat mampu memecah gelombang laut sehingga mencegah abrasi.",
            "Karena pohon bakau hanya dapat tumbuh di daerah pantai berpasir putih yang landai."
        ],
        answer: 2,
        explanation: "Pada paragraf pertama dijelaskan bahwa sistem perakaran bakau yang kokoh dan rapat berfungsi memecah energi gelombang laut secara alami sehingga mencegah abrasi pantai."
    },
    {
        id: "p1-bi-2",
        paket: 1,
        subject: "Bahasa Indonesia",
        type: "single",
        stimulusTitle: "Kisah Petualangan: Pelangi Setelah Hujan di Bukit Menoreh",
        stimulus: "Sejak pukul dua siang, awan kelabu menggantung tebal di atas Desa Sidomulyo. Hujan turun begitu deras disertai gemuruh guntur yang membuat Raka dan adiknya, Tari, memilih membaca buku cerita di ruang tamu. Ayah mereka baru saja pulang dari sawah dengan mantel hujan yang basah kuyup sambil membawa sekeranjang singkong segar.\n\nSekitar pukul empat sore, rintik hujan perlahan mereda dan matahari sore kembali bersinar cerah dari balik bukit. Tari segera berlari ke teras rumah dan berseru kegirangan memanggil kakaknya. Tampak pelangi yang sangat indah membentang luas di langit sebelah timur dengan tujuh lengkungan warna yang memukau. Ibu pun keluar membawa sepiring singkong rebus hangat untuk dinikmati bersama di beranda rumah.",
        prompt: "Makna kata 'membentang' pada kalimat 'Tampak pelangi yang sangat indah membentang luas di langit sebelah timur' adalah ....",
        options: [
            "menghilang perlahan di balik awan mendung",
            "terhampar memanjang dan melengkung luas",
            "menyempit di antara pepohonan bukit",
            "memantul di permukaan air sungai"
        ],
        answer: 1,
        explanation: "Dalam konteks pemandangan langit atau pelangi, kata 'membentang' memiliki arti tampak terbuka lebar, memanjang, atau terhampar luas dari satu sisi ke sisi lainnya."
    },
    {
        id: "p1-bi-3",
        paket: 1,
        subject: "Bahasa Indonesia",
        type: "mcma",
        stimulusTitle: "Cerita Inspiratif: Kayuhan Sepeda Tua Kakek Dirga",
        stimulus: "Setiap pagi tepat pukul 05.00 WIB, ketika udara desa masih terasa sejuk dan kabut tipis menyelimuti pematang sawah, Kakek Dirga sudah bersiap dengan sepeda ontel tuanya. Di bagian belakang sepeda, terikat rapi dua keranjang bambu besar berisi sayuran hijau segar seperti bayam, kangkung, dan kacang panjang. Semua sayuran itu merupakan hasil panen dari kebun pekarangan belakang rumah yang dirawatnya sendiri tanpa pupuk kimia.\n\nMeskipun usianya sudah menginjak 68 tahun, semangat Kakek Dirga tidak pernah surut. Sepanjang perjalanan menuju pasar desa yang berjarak tiga kilometer, ia selalu tersenyum ramah dan menyapa warga yang berpapasan dengannya. Jika ada tetangga yang kesulitan membawa belanjaan berat, Kakek Dirga tak segan menawarkan bantuan. Baginya, mengayuh sepeda setiap pagi menjaga tubuhnya tetap bugar sekaligus menjadi cara mempererat tali silaturahmi dengan masyarakat desa.",
        prompt: "Manakah pernyataan yang sesuai dengan isi dan watak tokoh Kakek Dirga pada cerita di atas? (Pilih lebih dari satu jawaban benar)",
        options: [
            "Kakek Dirga adalah sosok yang ramah dan suka menolong tetangga di sekitarnya.",
            "Sayuran yang dijual Kakek Dirga dibeli dari tengkulak di pasar induk kota.",
            "Kakek Dirga memiliki kedisiplinan tinggi dan terbiasa bangun sejak pagi buta.",
            "Kakek Dirga menanam sayurannya sendiri secara organik tanpa bahan kimia."
        ],
        answer: [0, 2, 3],
        explanation: "Pernyataan 1, 3, dan 4 benar sesuai teks, sedangkan sayuran berasal dari kebun sendiri bukan membeli dari tengkulak."
    },
    {
        id: "p1-bi-4",
        paket: 1,
        subject: "Bahasa Indonesia",
        type: "category",
        stimulusTitle: "Pengumuman Sekolah: Gerakan Hemat Energi SD Nusantara",
        stimulus: "Dalam rangka mendukung program Sekolah Adiwiyata Mandiri, Kepala SD Nusantara mengeluarkan aturan hemat energi bagi seluruh warga sekolah mulai hari Senin depan:\n1. Petugas piket kelas wajib mematikan seluruh lampu ruangan dan kipas angin saat jam istirahat berlangsung maupun ketika siswa mengikuti pelajaran olahraga di lapangan.\n2. Tirai dan jendela kelas harus dibuka lebar sejak pukul 06.45 WIB agar pencahayaan alami matahari dan sirkulasi udara masuk dengan optimal.\n3. Perangkat elektronik seperti proyektor LCD dan pengeras suara harus dicabut kabelnya dari stopkontak segera setelah jam pelajaran berakhir.",
        prompt: "Tentukan apakah pernyataan berikut SESUAI atau TIDAK SESUAI dengan isi pengumuman di atas!",
        categories: ["Sesuai", "Tidak Sesuai"],
        statements: [
            { text: "Pencahayaan ruang kelas pada pagi hari dianjurkan memanfaatkan cahaya matahari alami.", correct: 0 },
            { text: "Kipas angin tetap boleh dibiarkan menyala saat siswa berolahraga di lapangan agar kelas tetap dingin.", correct: 1 },
            { text: "Kabel proyektor LCD harus dilepas dari stopkontak setelah pembelajaran selesai digunakan.", correct: 0 }
        ],
        explanation: "1. Sesuai poin 2.\n2. Tidak sesuai poin 1 (kipas angin wajib dimatikan).\n3. Sesuai poin 3."
    },
    {
        id: "p1-bi-5",
        paket: 1,
        subject: "Bahasa Indonesia",
        type: "single",
        stimulusTitle: "Teks Informasi: Mengenal Lebah Kelulut Tanpa Sengat",
        stimulus: "Banyak orang merasa takut ketika mendengar kata lebah karena membayangkan sengatannya yang menyakitkan. Namun, di Indonesia terdapat jenis lebah unik bernama lebah kelulut atau trigona yang sama sekali tidak memiliki sengat. Ukuran tubuhnya jauh lebih kecil dibandingkan lebah madu biasa, bahkan sekilas mirip seperti lalat kecil berwarna hitam kecokelatan.\n\nMeskipun bertubuh mungil dan tidak menyengat, lebah kelulut sangat rajin menghasilkan madu berkualitas tinggi yang rasanya perpaduan antara manis dan sedikit asam segar. Selain madu, lebah ini memproduksi propolis dalam jumlah melimpah untuk membangun sarangnya. Propolis tersebut kini banyak dimanfaatkan sebagai bahan obat herbal alami untuk meningkatkan daya tahan tubuh manusia.",
        prompt: "Ide pokok paragraf kedua pada teks bacaan di atas adalah ....",
        options: [
            "Lebah kelulut memiliki ukuran tubuh kecil berwarna hitam kecokelatan.",
            "Lebah kelulut tidak berbahaya karena tidak memiliki alat sengat.",
            "Manfaat madu dan propolis berkualitas tinggi yang dihasilkan oleh lebah kelulut.",
            "Cara peternak memanen propolis dari sarang lebah trigona."
        ],
        answer: 2,
        explanation: "Paragraf kedua membahas hasil produksi lebah kelulut berupa madu manis-asam berkualitas tinggi dan propolis yang bermanfaat bagi daya tahan tubuh."
    },
    // --- PAKET 2: BAHASA INDONESIA ---
    {
        id: "p2-bi-1",
        paket: 2,
        subject: "Bahasa Indonesia",
        type: "single",
        stimulusTitle: "Artikel Populer: Ancaman Sampah Plastik di Ekosistem Laut",
        stimulus: "Pernahkah kamu membayangkan ke mana perginya botol minuman atau kantong plastik sekali pakai setelah dibuang ke tempat sampah? Berdasarkan laporan lembaga lingkungan hidup internasional, sekitar 8 juta ton sampah plastik berakhir di lautan setiap tahunnya. Berbeda dengan sisa makanan atau daun yang mudah membusuk oleh bakteri tanah, plastik terbuat dari senyawa sintetis yang sangat sulit terurai secara alami.\n\nSebagai gambaran, sebuah kantong plastik tipis membutuhkan waktu 10 hingga 20 tahun untuk hancur, sedotan plastik memerlukan waktu sekitar 200 tahun, sedangkan botol plastik minuman membutuhkan waktu hingga 450 tahun. Selama ratusan tahun berada di laut, sampah plastik tersebut hanya terpecah menjadi serpihan sangat kecil bernama mikroplastik. Penyu laut sering kali mengira kantong plastik transparan yang melayang di air sebagai ubur-ubur makanannya, sehingga banyak penyu mati akibat saluran pencernaannya tersumbat plastik.",
        prompt: "Simpulan yang paling tepat dan menyeluruh berdasarkan isi artikel di atas adalah ....",
        options: [
            "Sampah plastik dapat diuraikan oleh bakteri laut dalam waktu kurang dari sepuluh tahun.",
            "Sedotan plastik membutuhkan waktu penguraian lebih lama daripada botol plastik minuman.",
            "Sampah plastik sangat mengancam kelestarian satwa laut karena sulit terurai hingga ratusan tahun dan sering termakan hewan.",
            "Ubur-ubur merupakan satu-satunya makanan penyu yang hidup di perairan dalam."
        ],
        answer: 2,
        explanation: "Artikel menjelaskan lamanya waktu penguraian plastik (puluhan hingga ratusan tahun) serta dampaknya yang membahayakan penyu laut."
    },
    {
        id: "p2-bi-2",
        paket: 2,
        subject: "Bahasa Indonesia",
        type: "mcma",
        stimulusTitle: "Fabel Nusantara: Bekal Musim Hujan Tupai dan Kancil",
        stimulus: "Di tepi hutan jati yang rimbun, Tupai tampak sibuk bolak-balik mengumpulkan biji kenari dan buah-buahan kering sejak awal musim kemarau. Semua hasil kumpulannya disimpan rapi di dalam lubang batang pohon yang tinggi dan kering. Melihat kesibukan Tupai, Kancil yang sedang bersantai di bawah pohon rindang tertawa terbahak-bahak, 'Untuk apa kamu bekerja keras seperti itu, Tupai? Buah-buahan di hutan ini masih sangat melimpah!'\n\nTupai hanya tersenyum ramah dan menjawab, 'Aku menyimpannya untuk persediaan saat musim hujan tiba nanti, Cil.' Kancil mengabaikan nasihat Tupai dan terus bermain. Dua bulan kemudian, musim hujan lebat datang berminggu-minggu disertai angin kencang. Sungai meluap dan buah-buahan di hutan banyak yang membusuk. Kancil menggigil kedinginan dan kelaparan di dalam sarangnya. Mengetahui kondisi sahabatnya, Tupai segera datang membawakan sekeranjang biji kenari untuk Kancil.",
        prompt: "Amanat (pesan moral) yang dapat dipetik dari kisah fabel di atas adalah .... (Pilih lebih dari satu)",
        options: [
            "Kita harus mempersiapkan bekal dan perencanaan sejak dini sebelum menghadapi masa sulit.",
            "Jangan suka meremehkan atau menertawakan teman yang sedang bekerja keras.",
            "Menolong dan berbagi kepada sahabat yang sedang kesusahan merupakan sikap terpuji.",
            "Persediaan makanan hanya perlu dikumpulkan ketika hujan lebat sudah turun."
        ],
        answer: [0, 1, 2],
        explanation: "Pesan moral fabel tersebut mencakup persiapan dini (Tupai), tidak meremehkan teman (Kancil), dan menolong sahabat saat kesulitan."
    },
    {
        id: "p2-bi-3",
        paket: 2,
        subject: "Bahasa Indonesia",
        type: "category",
        stimulusTitle: "Penyuntingan Kata Baku pada Laporan Pengamatan",
        stimulus: "Perhatikan tiga kalimat kutipan laporan kegiatan siswa berikut:\n1. Para atlit dari berbagai provinsi berlatih keras di stadion utama menjelang pekan olahraga.\n2. Apotek Sehat Selalu menyediakan obat-obatan generik dengan harga terjangkau.\n3. Siswa kelas 6 melakukan praktek membuat rangkaian listrik seri dan paralel di kelas.",
        prompt: "Tentukan apakah kata yang dicetak dalam tanda petik berikut termasuk kata BAKU atau TIDAK BAKU menurut KBBI!",
        categories: ["Baku", "Tidak Baku"],
        statements: [
            { text: "Kata 'atlit' pada kalimat pertama (seharusnya atlet).", correct: 1 },
            { text: "Kata 'apotek' pada kalimat kedua.", correct: 0 },
            { text: "Kata 'praktek' pada kalimat ketiga (seharusnya praktik).", correct: 1 }
        ],
        explanation: "Bentuk baku menurut KBBI adalah atlet, apotek, dan praktik."
    },
    // --- PAKET 3: BAHASA INDONESIA ---
    {
        id: "p3-bi-1",
        paket: 3,
        subject: "Bahasa Indonesia",
        type: "single",
        stimulusTitle: "Perbandingan Dua Berita Bencana Alam",
        stimulus: "Teks Berita 1:\nBanjir bandang melanda Desa Sukamaju pada hari Minggu dini hari akibat tanggul penahan aliran Sungai Ciliwung jebol setelah hujan lebat mengguyur kawasan hulu selama delapan jam tanpa henti. Air bercampur lumpur masuk ke pemukiman warga dengan arus cukup deras. Ratusan warga segera dievakuasi menuju balai desa dan gedung sekolah dasar dengan bantuan tim SAR gabungan.\n\nTeks Berita 2:\nLuapan air Sungai Citarum merendam ratusan rumah warga di Kampung Melayu sejak hari Senin pagi. Ketinggian air mencapai satu meter sehingga melumpuhkan aktivitas warga dan memutus akses jalan utama. Petugas BPBD mengerahkan lima unit perahu karet untuk mengevakuasi warga, terutama lansia dan anak-anak, menuju posko pengungsian sementara.",
        prompt: "Persamaan informasi pokok yang terdapat pada kedua teks berita tersebut adalah ....",
        options: [
            "Penyebab banjir pada kedua daerah sama-sama karena tanggul sungai yang jebol.",
            "Keduanya memberitakan peristiwa bencana banjir yang mengharuskan warga dievakuasi ke tempat aman.",
            "Waktu kejadian banjir di kedua wilayah berlangsung pada hari dan jam yang sama.",
            "Ketinggian genangan air di kedua lokasi bencana sama-sama mencapai satu meter."
        ],
        answer: 1,
        explanation: "Kedua berita sama-sama membahas kejadian bencana banjir dan proses evakuasi warga terdampak menuju lokasi pengungsian."
    },
    {
        id: "p3-bi-2",
        paket: 3,
        subject: "Bahasa Indonesia",
        type: "mcma",
        stimulusTitle: "Naskah Pidato Perpisahan Siswa Kelas 6",
        stimulus: "Assalamualaikum warahmatullahi wabarakatuh. Yang terhormat Bapak Kepala SD Nusantara, yang saya hormati Bapak dan Ibu Guru beserta staf tata usaha, serta teman-teman kelas 6 yang saya banggakan.\n\nHadirin yang berbahagia, tidak terasa enam tahun sudah kami menimba ilmu di sekolah tercinta ini. Bapak dan Ibu Guru dengan penuh kesabaran membimbing kami dari yang awalnya belum mengenal huruf dan angka, hingga kini kami siap melangkah melanjutkan pendidikan ke jenjang SMP. Pada kesempatan ini, kami mewakili seluruh siswa kelas 6 mengucapkan terima kasih yang sebesar-besarnya atas segala ilmu dan kasih sayang yang telah diberikan, sekaligus memohon maaf atas segala kenakalan dan kekhilafan kami selama bersekolah di sini.",
        prompt: "Berdasarkan isi dan struktur kutipan pidato di atas, manakah pernyataan yang BENAR? (Pilih lebih dari satu)",
        options: [
            "Pidato tersebut disampaikan oleh perwakilan siswa kelas 6 dalam acara pelepasan/perpisahan.",
            "Bagian isi pidato memuat ungkapan terima kasih dan permohonan maaf kepada Bapak/Ibu Guru.",
            "Paragraf pertama kutipan tersebut merupakan bagian salam pembuka dan sapaan penghormatan.",
            "Pidato tersebut ditujukan untuk menyambut kedatangan siswa baru kelas 1."
        ],
        answer: [0, 1, 2],
        explanation: "Pidato disampaikan oleh wakil siswa kelas 6 saat pelepasan, diawali salam pembuka/sapaan, dan berisi ucapan terima kasih serta permohonan maaf."
    },
    {
        id: "p3-bi-3",
        paket: 3,
        subject: "Bahasa Indonesia",
        type: "category",
        stimulusTitle: "Analisis Unsur Intrinsik Cerita Petualangan",
        stimulus: "Lampu mercusuar di ujung karang itu berkedip-kedip menembus kabut malam yang pekat. Bayu menggenggam erat kemudi perahu motor kecilnya sambil terus berdoa dalam hati agar ayahnya yang sedang demam tinggi segera sampai ke pelabuhan kota untuk mendapatkan pertolongan dokter. Ombak besar beberapa kali menghantam lambung perahu hingga air laut membasahi seluruh pakaiannya, namun tekad Bayu tidak sedikit pun goyah demi keselamatan sang ayah.",
        prompt: "Tentukan apakah analisis unsur intrinsik cerita berikut BENAR atau SALAH!",
        categories: ["Benar", "Salah"],
        statements: [
            { text: "Latar waktu dan tempat pada penggalan cerita tersebut adalah malam hari di tengah perairan laut.", correct: 0 },
            { text: "Watak tokoh Bayu digambarkan sebagai anak yang penakut dan mudah menyerah menghadapi rintangan.", correct: 1 },
            { text: "Konflik utama yang dihadapi tokoh adalah cuaca laut yang buruk saat harus membawa ayahnya berobat.", correct: 0 }
        ],
        explanation: "1. Latar malam hari di perairan laut (Benar).\n2. Bayu pemberani dan teguh pendirian, bukan penakut (Salah).\n3. Konflik menerjang ombak demi menyelamatkan ayah (Benar)."
    }
];