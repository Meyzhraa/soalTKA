function renderDynamicFormFields() {
    const type = document.getElementById('new-q-type').value;
    const container = document.getElementById('dynamic-options-builder');

    if (type === 'single') {
        container.innerHTML = `
            <div class="text-xs font-bold text-slate-700 mb-2">Pilihan Jawaban (Pilih 1 kunci jawaban benar):</div>
            ${[0, 1, 2, 3].map(i => `
                <div class="flex items-center gap-2">
                    <input type="radio" name="new-single-key" value="${i}" ${i === 0 ? 'checked' : ''} class="w-4 h-4 accent-sage">
                    <input type="text" id="new-opt-${i}" required placeholder="Pilihan ${String.fromCharCode(65 + i)}" class="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm">
                </div>
            `).join('')}
        `;
    } else if (type === 'mcma') {
        container.innerHTML = `
            <div class="text-xs font-bold text-slate-700 mb-2">Pilihan Pernyataan (Centang semua jawaban benar):</div>
            ${[0, 1, 2, 3].map(i => `
                <div class="flex items-center gap-2">
                    <input type="checkbox" name="new-mcma-key" value="${i}" ${i < 2 ? 'checked' : ''} class="w-4 h-4 accent-sage">
                    <input type="text" id="new-opt-${i}" required placeholder="Pernyataan ke-${i + 1}" class="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm">
                </div>
            `).join('')}
        `;
    } else if (type === 'category') {
        container.innerHTML = `
            <div class="text-xs font-bold text-slate-700 mb-2">Daftar Pernyataan & Kunci Kategori (Benar / Salah):</div>
            ${[0, 1, 2].map(i => `
                <div class="flex flex-col sm:flex-row sm:items-center gap-2 pb-2 border-b border-slate-200/60 last:border-none">
                    <input type="text" id="new-stmt-${i}" required placeholder="Tulis pernyataan baris ke-${i + 1}" class="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm">
                    <select id="new-stmt-key-${i}" class="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold">
                        <option value="0">Kunci: Benar</option>
                        <option value="1">Kunci: Salah</option>
                    </select>
                </div>
            `).join('')}
        `;
    }
}

function handleAddQuestion(e) {
    e.preventDefault();
    const paket = parseInt(document.getElementById('new-q-package').value, 10) || 1;
    const subject = document.getElementById('new-q-subject').value;
    const type = document.getElementById('new-q-type').value;
    const stimulus = document.getElementById('new-q-stimulus').value.trim();
    const prompt = document.getElementById('new-q-prompt').value.trim();
    const explanation = document.getElementById('new-q-explanation').value.trim();

    const newQ = {
        id: `custom-${Date.now()}`,
        paket,
        subject,
        type,
        stimulusTitle: stimulus ? "Stimulus Bacaan Tambahan" : "",
        stimulus,
        prompt,
        explanation
    };

    if (type === 'single') {
        newQ.options = [0, 1, 2, 3].map(i => document.getElementById(`new-opt-${i}`).value.trim());
        const selectedRadio = document.querySelector('input[name="new-single-key"]:checked');
        newQ.answer = selectedRadio ? parseInt(selectedRadio.value, 10) : 0;
    } else if (type === 'mcma') {
        newQ.options = [0, 1, 2, 3].map(i => document.getElementById(`new-opt-${i}`).value.trim());
        const checkedBoxes = Array.from(document.querySelectorAll('input[name="new-mcma-key"]:checked')).map(el => parseInt(el.value, 10));
        if (checkedBoxes.length === 0) {
            showToast('Centang minimal 1 jawaban yang benar!', 'warning');
            return;
        }
        newQ.answer = checkedBoxes;
    } else if (type === 'category') {
        newQ.categories = ["Benar", "Salah"];
        newQ.statements = [0, 1, 2].map(i => ({
            text: document.getElementById(`new-stmt-${i}`).value.trim(),
            correct: parseInt(document.getElementById(`new-stmt-key-${i}`).value, 10)
        }));
    }

    appState.questions.unshift(newQ);
    saveQuestions();
    document.getElementById('add-question-form').reset();
    renderDynamicFormFields();
    renderManageView();
    showToast('Soal baru berhasil ditambahkan ke Bank Soal!', 'success');
}

function deleteQuestion(qId) {
    openConfirmModal('Hapus Soal?', 'Soal yang dihapus tidak dapat dikembalikan lagi.', () => {
        appState.questions = appState.questions.filter(q => q.id !== qId);
        saveQuestions();
        renderManageView();
        showToast('Soal berhasil dihapus.', 'info');
    });
}

function renderManageView() {
    document.getElementById('manage-q-count').textContent = appState.questions.length;
    const listContainer = document.getElementById('manage-q-list');

    listContainer.innerHTML = appState.questions.slice(0, 30).map((q) => `
        <div class="bg-white rounded-2xl p-4 shadow-xs border border-slate-100 flex items-start justify-between gap-3">
            <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-1.5 mb-1">
                    <span class="px-2 py-0.5 rounded-md bg-softblue-light text-softblue-dark font-bold text-[10px]">Paket ${q.paket || 1}</span>
                    <span class="px-2 py-0.5 rounded-md bg-cream text-slate-700 font-bold text-[10px]">${q.subject}</span>
                    <span class="text-[10px] text-slate-400 font-semibold">${getQuestionTypeLabel(q.type)}</span>
                </div>
                <p class="text-xs font-semibold text-slate-800 line-clamp-2">${q.prompt}</p>
            </div>
            <button onclick="deleteQuestion('${q.id}')" title="Hapus Soal" class="p-2 rounded-xl text-slate-400 hover:text-coral hover:bg-coral-light transition shrink-0">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
        </div>
    `).join('') + (appState.questions.length > 30 ? `<p class="text-center text-xs text-slate-400 py-2">Menampilkan 30 soal teratas dari total ${appState.questions.length} soal.</p>` : '');

    lucide.createIcons();
}

function exportDataJSON() {
    const payload = {
        exportedAt: new Date().toISOString(),
        questions: appState.questions,
        stats: appState.stats
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_taktis_tka_sd_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON berhasil diunduh!', 'success');
}

function importDataJSON(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const parsed = JSON.parse(e.target.result);
            if (Array.isArray(parsed.questions)) {
                appState.questions = parsed.questions;
                saveQuestions();
            }
            if (parsed.stats) {
                appState.stats = { ...appState.stats, ...parsed.stats };
                saveStats();
            }
            renderManageView();
            renderDashboard();
            showToast('Data berhasil dipulihkan dari file JSON!', 'success');
        } catch (err) {
            showToast('Format file JSON tidak valid.', 'error');
        }
    };
    reader.readAsText(file);
    event.target.value = '';
}

function confirmResetAll() {
    openConfirmModal(
        'Reset Data ke Pengaturan Awal?',
        'Seluruh progres latihan dan soal tambahan akan dikembalikan ke bank soal bawaan (480 soal: 4 mapel × 3 paket @ 40 soal).',
        () => {
            localStorage.removeItem(STORAGE_KEYS.QUESTIONS);
            localStorage.removeItem(STORAGE_KEYS.STATS);
            appState.questions = [...DEFAULT_QUESTIONS];
            appState.practice.userAnswers = {};
            appState.practice.checkedStatus = {};
            appState.stats = {
                totalAnswered: 0,
                totalCorrect: 0,
                streak: 1,
                lastVisit: new Date().toDateString(),
                subjectProgress: {
                    "Bahasa Indonesia": { answered: 0, correct: 0 },
                    "Matematika": { answered: 0, correct: 0 },
                },
                completedSimulations: 0
            };
            saveQuestions();
            saveStats();
            renderManageView();
            renderDashboard();
            showToast('Aplikasi berhasil di-reset ke kondisi awal.', 'info');
        }
    );
}