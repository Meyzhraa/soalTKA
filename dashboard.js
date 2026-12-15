function renderDashboard() {
    const { totalAnswered, totalCorrect, streak, subjectProgress } = appState.stats;
    const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    document.getElementById('header-streak').textContent = `${streak} Hari`;
    document.getElementById('stat-total-answered').textContent = totalAnswered;
    document.getElementById('stat-avg-score').textContent = `${accuracy}%`;
    document.getElementById('stat-total-bank').textContent = appState.questions.length;

    const pkgContainer = document.getElementById('dashboard-packages');
    pkgContainer.innerHTML = Object.keys(SUBJECT_META).map(subj => {
        const meta = SUBJECT_META[subj];
        const pkgButtonsHTML = [1, 2, 3].map(pkgNum => {
            const pkgQuestions = appState.questions.filter(q => q.subject === subj && (q.paket || 1) === pkgNum);
            const doneCount = pkgQuestions.filter(q => appState.practice.checkedStatus[q.id] !== undefined).length;
            const totalPkg = pkgQuestions.length;
            const pct = totalPkg > 0 ? Math.round((doneCount / totalPkg) * 100) : 0;

            return `
                <button onclick="startSubjectPackagePractice('${subj}', ${pkgNum})" class="p-3 rounded-2xl bg-cream hover:bg-creamDark border border-amber-900/10 text-left transition flex flex-col justify-between gap-2 group">
                    <div class="flex items-center justify-between w-full">
                        <span class="font-display font-extrabold text-xs text-slate-800 group-hover:text-softblue-dark">Paket ${pkgNum}</span>
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-slate-600">${totalPkg} soal</span>
                    </div>
                    <div class="w-full h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
                        <div class="h-full ${meta.bar} rounded-full transition-all" style="width: ${pct}%"></div>
                    </div>
                    <div class="flex items-center justify-between text-[10px] font-semibold text-slate-500">
                        <span>${doneCount}/${totalPkg} selesai</span>
                        <span class="text-softblue-dark font-bold">Mulai →</span>
                    </div>
                </button>
            `;
        }).join('');

        return `
            <div class="bg-white rounded-3xl p-4 sm:p-5 shadow-card border border-amber-900/5 space-y-3">
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2.5">
                        <div class="w-9 h-9 rounded-xl ${meta.bg} ${meta.text} flex items-center justify-center shrink-0">
                            <i data-lucide="${meta.icon}" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <h4 class="font-display font-extrabold text-sm sm:text-base text-slate-800">${subj}</h4>
                            <p class="text-[11px] text-slate-500">${meta.desc} • Total 120 Soal (3 Paket)</p>
                        </div>
                    </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    ${pkgButtonsHTML}
                </div>
            </div>
        `;
    }).join('');

    const subjContainer = document.getElementById('dashboard-subjects');
    subjContainer.innerHTML = Object.keys(SUBJECT_META).map(subj => {
        const meta = SUBJECT_META[subj];
        const totalInBank = appState.questions.filter(q => q.subject === subj).length;
        const prog = subjectProgress[subj] || { answered: 0, correct: 0 };
        const subjAcc = prog.answered > 0 ? Math.round((prog.correct / prog.answered) * 100) : 0;

        return `
            <button onclick="startSubjectPractice('${subj}')" class="bg-white rounded-3xl p-4 shadow-card border border-amber-900/5 text-left hover:border-softblue/40 transition flex items-center gap-3.5 group">
                <div class="w-12 h-12 rounded-2xl ${meta.bg} ${meta.text} flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                    <i data-lucide="${meta.icon}" class="w-6 h-6"></i>
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between gap-2">
                        <h4 class="font-display font-extrabold text-sm text-slate-800 truncate">${subj}</h4>
                        <span class="text-[11px] font-bold text-slate-400 shrink-0">${totalInBank} soal</span>
                    </div>
                    <p class="text-xs text-slate-500 truncate mb-2">${meta.desc}</p>
                    <div class="flex items-center gap-2">
                        <div class="flex-1 h-1.5 bg-creamDark rounded-full overflow-hidden">
                            <div class="h-full ${meta.bar} rounded-full" style="width: ${subjAcc}%"></div>
                        </div>
                        <span class="text-[11px] font-bold text-slate-600">${prog.answered} dijawab</span>
                    </div>
                </div>
            </button>
        `;
    }).join('');

    let unlockedCount = 0;
    const badgesHTML = BADGES_CONFIG.map(b => {
        const isUnlocked = b.check(appState.stats);
        if (isUnlocked) unlockedCount++;
        return `
            <div class="p-3 rounded-2xl border ${isUnlocked ? 'bg-butter-light/60 border-butter text-slate-800' : 'bg-slate-50 border-slate-100 text-slate-400 opacity-60'} text-center flex flex-col items-center">
                <div class="w-9 h-9 rounded-xl ${isUnlocked ? 'bg-amber-400 text-white shadow-xs' : 'bg-slate-200 text-slate-400'} flex items-center justify-center mb-2">
                    <i data-lucide="${b.icon}" class="w-5 h-5"></i>
                </div>
                <div class="font-display font-extrabold text-xs mb-0.5">${b.title}</div>
                <div class="text-[10px] leading-tight">${b.desc}</div>
            </div>
        `;
    }).join('');

    document.getElementById('badges-container').innerHTML = badgesHTML;
    document.getElementById('badge-count').textContent = `${unlockedCount}/${BADGES_CONFIG.length} Terbuka`;
    lucide.createIcons();
}

function startSubjectPackagePractice(subj, pkgNum) {
    appState.practice.subjectFilter = subj;
    appState.practice.packageFilter = pkgNum;
    appState.practice.currentIndex = 0;
    switchTab('latihan');
}

function startSubjectPractice(subj) {
    appState.practice.subjectFilter = subj;
    appState.practice.packageFilter = 1;
    appState.practice.currentIndex = 0;
    switchTab('latihan');
}