function selectSimSubject(subj) {
    appState.simulation.selectedSubject = subj;
    Object.keys(SUBJECT_META).forEach(s => {
        const btn = document.getElementById(`sim-subj-btn-${s}`);
        if (!btn) return;
        if (s === subj) {
            btn.classList.remove('border-slate-200', 'bg-white');
            btn.classList.add('border-softblue', 'bg-softblue-light/40');
        } else {
            btn.classList.add('border-slate-200', 'bg-white');
            btn.classList.remove('border-softblue', 'bg-softblue-light/40');
        }
    });
}

function selectSimPackage(pkg) {
    appState.simulation.selectedPackage = pkg;
    [1, 2, 3].forEach(p => {
        const btn = document.getElementById(`sim-pkg-btn-${p}`);
        if (!btn) return;
        if (p === pkg) {
            btn.classList.remove('border-slate-200', 'bg-white');
            btn.classList.add('border-softblue', 'bg-softblue-light/40');
        } else {
            btn.classList.add('border-slate-200', 'bg-white');
            btn.classList.remove('border-softblue', 'bg-softblue-light/40');
        }
    });
}

function startSimulation() {
    const subj = appState.simulation.selectedSubject || 'Bahasa Indonesia';
    const pkg = appState.simulation.selectedPackage || 1;
    const pool = appState.questions.filter(q => q.subject === subj && (q.paket || 1) === pkg);

    if (pool.length === 0) {
        showToast('Soal pada paket ini kosong.', 'warning');
        return;
    }

    appState.simulation.active = true;
    appState.simulation.questions = pool;
    appState.simulation.currentIndex = 0;
    appState.simulation.userAnswers = {};
    appState.simulation.timeLeft = 60 * 60;

    document.getElementById('simulasi-intro').classList.add('hidden');
    document.getElementById('simulasi-result').classList.add('hidden');
    document.getElementById('simulasi-active').classList.remove('hidden');

    startSimulationTimer();
    renderSimulationQuestion();
}

function startSimulationTimer() {
    if (appState.simulation.timerInterval) clearInterval(appState.simulation.timerInterval);
    updateTimerDisplay();

    appState.simulation.timerInterval = setInterval(() => {
        appState.simulation.timeLeft -= 1;
        updateTimerDisplay();

        if (appState.simulation.timeLeft <= 0) {
            clearInterval(appState.simulation.timerInterval);
            showToast('Waktu habis! Jawabanmu otomatis dikumpulkan.', 'warning');
            finishSimulation();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const secs = Math.max(0, appState.simulation.timeLeft);
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    document.getElementById('sim-timer').textContent = `${String(mins).padStart(2, '0')}:${String(remSecs).padStart(2, '0')}`;
}

function renderSimulationQuestion() {
    const { questions, currentIndex, userAnswers } = appState.simulation;
    const q = questions[currentIndex];
    if (!q) return;

    document.getElementById('sim-q-counter').textContent = `Soal ${currentIndex + 1}/${questions.length}`;

    const navContainer = document.getElementById('sim-number-nav');
    navContainer.innerHTML = questions.map((item, i) => {
        const answered = isAnswerComplete(item, userAnswers[item.id]);
        const isCurrent = i === currentIndex;
        let cls = answered ? 'bg-sage-light text-sage-dark border-sage/40' : 'bg-white text-slate-600 border-slate-200';
        if (isCurrent) cls = 'bg-softblue text-white border-softblue shadow-xs';
        return `
            <button type="button" onclick="jumpToSimIndex(${i})" class="w-8 h-8 rounded-xl border font-display font-bold text-xs shrink-0 flex items-center justify-center transition ${cls}">
                ${i + 1}
            </button>
        `;
    }).join('');

    document.getElementById('sim-question-container').innerHTML = renderQuestionHTML(q, userAnswers[q.id], false, false, 'simulation');

    document.getElementById('btn-sim-prev').disabled = currentIndex === 0;
    const nextBtn = document.getElementById('btn-sim-next');
    if (currentIndex === questions.length - 1) {
        nextBtn.innerHTML = `Selesai & Nilai <i data-lucide="check-circle" class="w-4 h-4"></i>`;
        nextBtn.onclick = confirmFinishSimulation;
        nextBtn.className = "px-5 py-3 rounded-2xl bg-sage hover:bg-sage-dark text-white font-display font-bold text-sm flex items-center gap-1.5 shadow-sm";
    } else {
        nextBtn.innerHTML = `Selanjutnya <i data-lucide="chevron-right" class="w-4 h-4"></i>`;
        nextBtn.onclick = () => navigateSimulation(1);
        nextBtn.className = "px-5 py-3 rounded-2xl bg-softblue hover:bg-softblue-dark text-white font-display font-bold text-sm flex items-center gap-1.5 shadow-sm";
    }

    lucide.createIcons();
}

function jumpToSimIndex(idx) {
    appState.simulation.currentIndex = idx;
    renderSimulationQuestion();
}

function navigateSimulation(step) {
    const newIdx = appState.simulation.currentIndex + step;
    if (newIdx >= 0 && newIdx < appState.simulation.questions.length) {
        appState.simulation.currentIndex = newIdx;
        renderSimulationQuestion();
        window.scrollTo({ top: 100, behavior: 'smooth' });
    }
}

function confirmFinishSimulation() {
    const { questions, userAnswers } = appState.simulation;
    const unansweredCount = questions.filter(q => !isAnswerComplete(q, userAnswers[q.id])).length;
    const msg = unansweredCount > 0
        ? `Masih ada ${unansweredCount} soal yang belum dijawab lengkap. Yakin ingin mengakhiri simulasi sekarang?`
        : 'Semua soal sudah dijawab! Yakin ingin mengumpulkan dan melihat nilai akhirmu?';

    openConfirmModal('Kumpulkan Jawaban Simulasi?', msg, finishSimulation);
}

function finishSimulation() {
    if (appState.simulation.timerInterval) clearInterval(appState.simulation.timerInterval);
    appState.simulation.active = false;

    const { questions, userAnswers } = appState.simulation;
    let correctCount = 0;
    const subjectStats = {};

    questions.forEach(q => {
        if (!subjectStats[q.subject]) subjectStats[q.subject] = { total: 0, correct: 0 };
        subjectStats[q.subject].total += 1;

        const isRight = evaluateAnswer(q, userAnswers[q.id]);
        if (isRight) {
            correctCount += 1;
            subjectStats[q.subject].correct += 1;
        }
    });

    const score = Math.round((correctCount / questions.length) * 100);
    appState.stats.completedSimulations += 1;
    saveStats();

    if (score >= 75 && typeof confetti === 'function') {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    }

    document.getElementById('simulasi-active').classList.add('hidden');
    document.getElementById('simulasi-result').classList.remove('hidden');

    document.getElementById('sim-final-score').textContent = score;
    document.getElementById('sim-result-title').textContent = score >= 80 ? 'Luar Biasa! Siap TKA! 🏆' : (score >= 60 ? 'Bagus! Terus Berlatih Ya! 👍' : 'Tetap Semangat Belajar! 💪');
    document.getElementById('sim-result-subtitle').textContent = `Kamu menjawab ${correctCount} dari ${questions.length} soal dengan tepat.`;

    document.getElementById('sim-subject-breakdown').innerHTML = Object.keys(subjectStats).map(subj => {
        const st = subjectStats[subj];
        const pct = Math.round((st.correct / st.total) * 100);
        return `
            <div class="p-3 rounded-2xl bg-cream border border-amber-900/10">
                <div class="font-display font-bold text-xs text-slate-700 truncate">${subj}</div>
                <div class="flex items-baseline justify-between mt-1">
                    <span class="font-display font-black text-base text-slate-800">${st.correct}/${st.total}</span>
                    <span class="text-xs font-bold ${pct >= 70 ? 'text-sage-dark' : 'text-amber-700'}">${pct}%</span>
                </div>
            </div>
        `;
    }).join('');

    document.getElementById('sim-review-list').innerHTML = questions.map((q, idx) => {
        const isRight = evaluateAnswer(q, userAnswers[q.id]);
        return `
            <div class="space-y-2">
                <div class="text-xs font-display font-extrabold text-slate-500 px-1">Nomor ${idx + 1}</div>
                ${renderQuestionHTML(q, userAnswers[q.id], true, isRight, 'review')}
            </div>
        `;
    }).join('');

    lucide.createIcons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetSimulationView() {
    document.getElementById('simulasi-result').classList.add('hidden');
    document.getElementById('simulasi-active').classList.add('hidden');
    document.getElementById('simulasi-intro').classList.remove('hidden');
}