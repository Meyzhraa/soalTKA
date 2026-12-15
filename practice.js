function initPracticeView() {
    const currentSubj = appState.practice.subjectFilter;

    const subjects = Object.keys(SUBJECT_META);
    const subjContainer = document.getElementById('latihan-subject-filters');
    subjContainer.innerHTML = subjects.map(s => {
        const active = currentSubj === s;
        return `
            <button onclick="setPracticeSubjectFilter('${s}')" class="px-3.5 py-1.5 rounded-full font-display font-bold text-xs whitespace-nowrap transition ${active ? 'bg-softblue text-white shadow-xs' : 'bg-cream text-slate-600 hover:bg-creamDark'}">
                ${s}
            </button>
        `;
    }).join('');

    const countP1 = appState.questions.filter(q => q.subject === currentSubj && (q.paket || 1) === 1).length;
    const countP2 = appState.questions.filter(q => q.subject === currentSubj && (q.paket || 1) === 2).length;
    const countP3 = appState.questions.filter(q => q.subject === currentSubj && (q.paket || 1) === 3).length;

    const packages = [
        { val: 1, label: `Paket 1 (${countP1} Soal)` },
        { val: 2, label: `Paket 2 (${countP2} Soal)` },
        { val: 3, label: `Paket 3 (${countP3} Soal)` }
    ];
    const pkgContainer = document.getElementById('latihan-package-filters');
    pkgContainer.innerHTML = packages.map(p => {
        const active = appState.practice.packageFilter === p.val;
        return `
            <button onclick="setPracticePackageFilter(${p.val})" class="px-4 py-1.5 rounded-full font-display font-bold text-xs whitespace-nowrap transition ${active ? 'bg-sage text-white shadow-xs' : 'bg-cream text-slate-600 hover:bg-creamDark'}">
                ${p.label}
            </button>
        `;
    }).join('');

    applyPracticeFilters();
}

function setPracticePackageFilter(pkgVal) {
    appState.practice.packageFilter = pkgVal;
    appState.practice.currentIndex = 0;
    initPracticeView();
}

function setPracticeSubjectFilter(subjVal) {
    appState.practice.subjectFilter = subjVal;
    appState.practice.currentIndex = 0;
    initPracticeView();
}

function applyPracticeFilters() {
    const { packageFilter, subjectFilter } = appState.practice;
    appState.practice.filteredList = appState.questions.filter(q => {
        const matchPkg = packageFilter === 'Semua' || (q.paket || 1) === packageFilter;
        const matchSubj = subjectFilter === 'Semua' || q.subject === subjectFilter;
        return matchPkg && matchSubj;
    });

    if (appState.practice.currentIndex >= appState.practice.filteredList.length) {
        appState.practice.currentIndex = 0;
    }
    renderPracticeQuestion();
}

function shuffleCurrentPractice() {
    const list = appState.practice.filteredList;
    for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
    }
    appState.practice.currentIndex = 0;
    renderPracticeQuestion();
    showToast('Urutan soal berhasil diacak!', 'info');
}

function jumpToPracticeIndex(idx) {
    appState.practice.currentIndex = idx;
    renderPracticeQuestion();
}

function renderPracticeQuestion() {
    const list = appState.practice.filteredList;
    const container = document.getElementById('latihan-question-container');
    const gridContainer = document.getElementById('latihan-number-grid');

    if (list.length === 0) {
        container.innerHTML = `<div class="bg-white rounded-3xl p-8 text-center text-slate-500 text-sm">Tidak ada soal untuk kombinasi filter ini.</div>`;
        gridContainer.innerHTML = '';
        document.getElementById('latihan-progress-label').textContent = '0 soal';
        return;
    }

    const idx = appState.practice.currentIndex;
    const q = list[idx];
    const userAnswer = appState.practice.userAnswers[q.id];
    const checkedResult = appState.practice.checkedStatus[q.id];
    const isChecked = checkedResult !== undefined;

    document.getElementById('latihan-progress-label').textContent = `Soal ${idx + 1} dari ${list.length}`;
    document.getElementById('latihan-type-badge').textContent = getQuestionTypeLabel(q.type);
    const pct = Math.round(((idx + 1) / list.length) * 100);
    document.getElementById('latihan-progress-bar').style.width = `${pct}%`;

    gridContainer.innerHTML = list.map((item, i) => {
        const status = appState.practice.checkedStatus[item.id];
        const isCurrent = i === idx;
        let btnStyle = 'bg-slate-100 text-slate-600 hover:bg-slate-200';
        if (status === true) btnStyle = 'bg-sage text-white';
        else if (status === false) btnStyle = 'bg-coral text-white';

        const ringClass = isCurrent ? 'ring-2 ring-softblue ring-offset-1 font-black' : 'font-bold';
        return `
            <button type="button" onclick="jumpToPracticeIndex(${i})" class="h-7 rounded-lg text-[11px] flex items-center justify-center transition ${btnStyle} ${ringClass}">
                ${i + 1}
            </button>
        `;
    }).join('');

    container.innerHTML = renderQuestionHTML(q, userAnswer, isChecked, checkedResult === true, 'practice');

    document.getElementById('btn-latihan-prev').disabled = idx === 0;
    const checkBtn = document.getElementById('btn-latihan-check');
    if (isChecked) {
        checkBtn.innerHTML = `<i data-lucide="rotate-ccw" class="w-4 h-4"></i> Ulangi Soal Ini`;
        checkBtn.onclick = () => resetSinglePracticeQuestion(q.id);
        checkBtn.className = "flex-1 max-w-xs px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-display font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition active:scale-95";
    } else {
        checkBtn.innerHTML = `<i data-lucide="check-circle" class="w-4 h-4"></i> Cek Jawaban`;
        checkBtn.onclick = checkPracticeAnswer;
        checkBtn.className = "flex-1 max-w-xs px-6 py-3 rounded-2xl bg-sage hover:bg-sage-dark text-white font-display font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition active:scale-95";
    }

    lucide.createIcons();
}

function navigatePractice(step) {
    const newIdx = appState.practice.currentIndex + step;
    if (newIdx >= 0 && newIdx < appState.practice.filteredList.length) {
        appState.practice.currentIndex = newIdx;
        renderPracticeQuestion();
        window.scrollTo({ top: 120, behavior: 'smooth' });
    }
}

function resetSinglePracticeQuestion(qId) {
    delete appState.practice.userAnswers[qId];
    delete appState.practice.checkedStatus[qId];
    renderPracticeQuestion();
}

function evaluateAnswer(question, userAns) {
    if (userAns === undefined || userAns === null) return false;

    if (question.type === 'single') {
        return userAns === question.answer;
    } else if (question.type === 'mcma') {
        if (!Array.isArray(userAns) || !Array.isArray(question.answer)) return false;
        if (userAns.length !== question.answer.length) return false;
        const sortedUser = [...userAns].sort();
        const sortedKey = [...question.answer].sort();
        return sortedUser.every((val, i) => val === sortedKey[i]);
    } else if (question.type === 'category') {
        if (typeof userAns !== 'object') return false;
        return question.statements.every((stmt, idx) => userAns[idx] === stmt.correct);
    }
    return false;
}

function isAnswerComplete(question, userAns) {
    if (userAns === undefined || userAns === null) return false;
    if (question.type === 'single') return typeof userAns === 'number';
    if (question.type === 'mcma') return Array.isArray(userAns) && userAns.length > 0;
    if (question.type === 'category') {
        if (typeof userAns !== 'object') return false;
        return question.statements.every((_, idx) => userAns[idx] === 0 || userAns[idx] === 1);
    }
    return false;
}

function checkPracticeAnswer() {
    const q = appState.practice.filteredList[appState.practice.currentIndex];
    if (!q) return;

    const userAns = appState.practice.userAnswers[q.id];
    if (!isAnswerComplete(q, userAns)) {
        showToast('Pilih atau lengkapi jawabanmu terlebih dahulu ya!', 'warning');
        return;
    }

    const isCorrect = evaluateAnswer(q, userAns);
    appState.practice.checkedStatus[q.id] = isCorrect;

    appState.stats.totalAnswered += 1;
    if (isCorrect) {
        appState.stats.totalCorrect += 1;
        if (typeof confetti === 'function') {
            confetti({ particleCount: 45, spread: 60, origin: { y: 0.7 } });
        }
    }

    if (!appState.stats.subjectProgress[q.subject]) {
        appState.stats.subjectProgress[q.subject] = { answered: 0, correct: 0 };
    }
    appState.stats.subjectProgress[q.subject].answered += 1;
    if (isCorrect) appState.stats.subjectProgress[q.subject].correct += 1;

    saveStats();
    renderPracticeQuestion();
}

function selectSingleOption(qId, optIdx, mode) {
    if (mode === 'practice') {
        appState.practice.userAnswers[qId] = optIdx;
        renderPracticeQuestion();
    } else {
        appState.simulation.userAnswers[qId] = optIdx;
        renderSimulationQuestion();
    }
}

function toggleMcmaOption(qId, optIdx, mode) {
    const store = mode === 'practice' ? appState.practice.userAnswers : appState.simulation.userAnswers;
    const current = Array.isArray(store[qId]) ? [...store[qId]] : [];
    const pos = current.indexOf(optIdx);
    if (pos === -1) current.push(optIdx);
    else current.splice(pos, 1);
    store[qId] = current;

    if (mode === 'practice') renderPracticeQuestion();
    else renderSimulationQuestion();
}

function selectCategoryOption(qId, stmtIdx, catIdx, mode) {
    const store = mode === 'practice' ? appState.practice.userAnswers : appState.simulation.userAnswers;
    const current = (store[qId] && typeof store[qId] === 'object') ? { ...store[qId] } : {};
    current[stmtIdx] = catIdx;
    store[qId] = current;

    if (mode === 'practice') renderPracticeQuestion();
    else renderSimulationQuestion();
}