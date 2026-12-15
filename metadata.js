const SUBJECT_META = {
    "Bahasa Indonesia": {
        icon: "book-open",
        bg: "bg-softblue-light",
        text: "text-softblue-dark",
        bar: "bg-softblue",
        desc: "Literasi membaca & pemahaman teks"
    },
    "Matematika": {
        icon: "calculator",
        bg: "bg-sage-light",
        text: "text-sage-dark",
        bar: "bg-sage",
        desc: "Numerasi, geometri & pemecahan masalah"
    },
    "IPAS": {
        icon: "microscope",
        bg: "bg-butter-light",
        text: "text-amber-700",
        bar: "bg-amber-500",
        desc: "Sains alam, teknologi & sosial budaya"
    },
    "Pendidikan Pancasila": {
        icon: "shield-check",
        bg: "bg-coral-light",
        text: "text-coral-dark",
        bar: "bg-coral",
        desc: "Nilai Pancasila, norma & kebinekaan"
    }
};

const BADGES_CONFIG = [
    {
        id: "first-step",
        title: "Langkah Pertama",
        desc: "Menjawab 5 soal latihan",
        icon: "footprints",
        check: (s) => s.totalAnswered >= 5
    },
    {
        id: "diligent-reader",
        title: "Pembaca Cermat",
        desc: "Menjawab 20 soal stimulus",
        icon: "book-marked",
        check: (s) => s.totalAnswered >= 20
    },
    {
        id: "sharp-mind",
        title: "Bintang Akurasi",
        desc: "Akurasi ≥ 80% (min. 10 soal)",
        icon: "sparkles",
        check: (s) => s.totalAnswered >= 10 && (s.totalCorrect / s.totalAnswered) >= 0.8
    },
    {
        id: "tryout-finisher",
        title: "Pejuang Try Out",
        desc: "Menuntaskan 1 simulasi ujian",
        icon: "trophy",
        check: (s) => s.completedSimulations >= 1
    }
];