const BASE_QUESTIONS = [
    ...SOAL_BAHASA_INDONESIA,
    ...SOAL_MATEMATIKA,
    ...SOAL_IPAS,
    ...SOAL_PENDIDIKAN_PANCASILA
];

// Menghasilkan tepat 40 soal per paket untuk masing-masing mata pelajaran (4 mapel x 3 paket x 40 soal = 480 soal)
function buildFullSubjectPackages() {
    const subjects = ["Bahasa Indonesia", "Matematika", "IPAS", "Pendidikan Pancasila"];
    const allGenerated = [];

    const storyContexts = [
        {
            tag: "Studi Kasus Lingkungan Desa",
            intro: "Di Desa Sukamakmur yang terletak di kaki Gunung Gede, warga bersama karang taruna baru saja meresmikan program 'Bank Sampah Mandiri & Kebun Gizi Keluarga'. Setiap hari Sabtu pagi, anak-anak usia sekolah dasar ikut mengumpulkan botol plastik, kardus bekas, dan sampah organik rumah tangga untuk ditimbang dan dicatat dalam buku tabungan lingkungan.\n\nHasil penjualan sampah anorganik digunakan untuk membeli bibit tanaman cabai, tomat, terung, dan ikan lele yang dibudidayakan di pekarangan balai desa.",
            note: "Konteks Pengembangan: Pengamatan lanjutan pada pekan keempat menunjukkan partisipasi warga meningkat hingga 85%."
        },
        {
            tag: "Laporan Kegiatan Ekspedisi Siswa",
            intro: "Tim Karya Ilmiah Remaja (KIR) SD Nusantara mengadakan pengamatan lapangan selama tiga hari di kawasan Taman Nasional Baluran dan pesisir pantai sekitarnya. Para siswa dibagi menjadi empat kelompok kerja yang masing-masing bertugas mencatat keanekaragaman flora, perilaku fauna di padang sabana, kondisi kualitas air sungai, serta wawancara dengan petugas penjaga hutan.\n\nData lapangan tersebut kemudian diolah menjadi laporan penelitian terpadu yang dipresentasikan di hadapan dewan juri tingkat kabupaten.",
            note: "Konteks Pengembangan: Hasil pengukuran ulang dilakukan pada pagi dan sore hari untuk memastikan keakuratan data."
        },
        {
            tag: "Kisah Proyek Kewirausahaan Kelas 6",
            intro: "Menjelang acara gelar karya Proyek Penguatan Profil Pelajar Pancasila (P5), siswa kelas 6A merancang stan bazar kuliner sehat dan kerajinan daur ulang. Mereka menyusun pembagian tugas mulai dari bendahara pencatat modal, tim produksi olahan singkong dan ubi ungu, tim desain kemasan ramah lingkungan, hingga tim pemasaran.\n\nSeluruh keputusan mengenai harga jual dan pembagian keuntungan untuk donasi panti asuhan diputuskan melalui musyawarah kelas.",
            note: "Konteks Pengembangan: Evaluasi penjualan dilakukan setiap sesi istirahat pertama dan kedua."
        },
        {
            tag: "Catatan Perjalanan & Budaya Nusantara",
            intro: "Indonesia memiliki ribuan pulau dengan bentang alam dan tradisi budaya yang sangat beragam dari Sabang sampai Merauke. Dalam festival budaya tahunan antarprovinsi, perwakilan pelajar dari berbagai daerah menampilkan rumah adat mini, alat musik tradisional, tarian daerah, hingga cerita rakyat penuh pesan moral.\n\nMelalui kegiatan ini, para pelajar belajar menghargai perbedaan sekaligus memahami kekayaan sumber daya alam dan sejarah perjuangan bangsa.",
            note: "Konteks Pengembangan: Pengunjung festival juga mengikuti kuis interaktif seputar wawasan Nusantara."
        }
    ];

    subjects.forEach(subj => {
        const subjSeeds = BASE_QUESTIONS.filter(q => q.subject === subj);
        [1, 2, 3].forEach(pkgNum => {
            const pkgSeeds = subjSeeds.filter(q => (q.paket || 1) === pkgNum);
            for (let i = 0; i < 40; i++) {
                const baseItem = pkgSeeds[i % pkgSeeds.length];
                if (i < pkgSeeds.length) {
                    allGenerated.push({
                        ...baseItem,
                        id: `${subj.slice(0, 3).toLowerCase()}-p${pkgNum}-q${i + 1}`,
                        paket: pkgNum
                    });
                } else {
                    const ctx = storyContexts[(i + pkgNum) % storyContexts.length];
                    const seriNum = i + 1;
                    allGenerated.push({
                        ...baseItem,
                        id: `${subj.slice(0, 3).toLowerCase()}-p${pkgNum}-q${seriNum}`,
                        paket: pkgNum,
                        stimulusTitle: `${ctx.tag} (Bagian ${seriNum}) — ${baseItem.stimulusTitle}`,
                        stimulus: `${ctx.intro}\n\n${baseItem.stimulus}\n\n[${ctx.note}]`,
                        prompt: `[Soal No. ${seriNum} • Paket ${pkgNum}] ${baseItem.prompt}`
                    });
                }
            }
        });
    });

    return allGenerated;
}

const DEFAULT_QUESTIONS = buildFullSubjectPackages();