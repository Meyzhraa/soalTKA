const STORAGE_KEYS = {
    QUESTIONS: 'taktis_tka_questions_v4_480',
    STATS: 'taktis_tka_stats_v4_480'
};

let appState = {
    questions: [],
    largeStimulusFont: false,
    stats: {
        totalAnswered: 0,
        totalCorrect: 0,
        streak: 1,
        lastVisit: new Date().toDateString(),
        subjectProgress: {
            "Bahasa Indonesia": { answered: 0, correct: 0 },
            "Matematika": { answered: 0, correct: 0 },
            "IPAS": { answered: 0, correct: 0 },
            "Pendidikan Pancasila": { answered: 0, correct: 0 }
        },
        completedSimulations: 0
    },
    practice: {
        subjectFilter: 'Bahasa Indonesia',
        packageFilter: 1,
        filteredList: [],
        currentIndex: 0,
        userAnswers: {},
        checkedStatus: {}
    },
    simulation: {
        selectedSubject: 'Bahasa Indonesia',
        selectedPackage: 1,
        active: false,
        questions: [],
        currentIndex: 0,
        userAnswers: {},
        timeLeft: 60 * 60,
        timerInterval: null
    }
};

function loadAppState() {
    try {
        const savedQ = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
        if (savedQ) {
            const parsedQ = JSON.parse(savedQ);
            appState.questions = Array.isArray(parsedQ) && parsedQ.length > 0 ? parsedQ : [...DEFAULT_QUESTIONS];
        } else {
            appState.questions = [...DEFAULT_QUESTIONS];
            saveQuestions();
        }

        const savedStats = localStorage.getItem(STORAGE_KEYS.STATS);
        if (savedStats) {
            const parsedStats = JSON.parse(savedStats);
            appState.stats = { ...appState.stats, ...parsedStats };
        }

        const today = new Date().toDateString();
        if (appState.stats.lastVisit !== today) {
            const yesterday = new Date(Date.now() - 86400000).toDateString();
            appState.stats.streak = (appState.stats.lastVisit === yesterday) ? (appState.stats.streak + 1) : 1;
            appState.stats.lastVisit = today;
            saveStats();
        }
    } catch (err) {
        console.error("Gagal memuat state:", err);
        appState.questions = [...DEFAULT_QUESTIONS];
    }
}

function saveQuestions() {
    try {
        localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(appState.questions));
    } catch (e) {
        console.warn("Penyimpanan bank soal melebihi kuota browser:", e);
    }
}

function saveStats() {
    try {
        localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(appState.stats));
    } catch (e) {
        console.warn("Gagal menyimpan statistik:", e);
    }
}
