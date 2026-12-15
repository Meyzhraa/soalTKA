function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const styles = {
        info: 'bg-slate-800 text-white',
        success: 'bg-sage text-white',
        warning: 'bg-amber-500 text-white',
        error: 'bg-coral text-white'
    };

    const toast = document.createElement('div');
    toast.className = `${styles[type] || styles.info} px-4 py-3 rounded-2xl shadow-lg text-xs font-semibold flex items-center justify-between gap-3 pointer-events-auto transition-all duration-300`;
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-8px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function openConfirmModal(title, message, onConfirm) {
    const modal = document.getElementById('custom-modal');
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-message').textContent = message;

    const confirmBtn = document.getElementById('modal-confirm');
    const cancelBtn = document.getElementById('modal-cancel');

    const cleanup = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    };

    confirmBtn.onclick = () => {
        cleanup();
        if (typeof onConfirm === 'function') onConfirm();
    };
    cancelBtn.onclick = cleanup;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function switchTab(tabName) {
    ['beranda', 'latihan', 'simulasi', 'kelola'].forEach(name => {
        const el = document.getElementById(`view-${name}`);
        if (el) el.classList.add('hidden');
    });

    const targetView = document.getElementById(`view-${tabName}`);
    if (targetView) targetView.classList.remove('hidden');

    document.querySelectorAll('.nav-btn').forEach(btn => {
        const isTarget = btn.getAttribute('data-nav') === tabName;
        if (isTarget) {
            btn.classList.add('text-softblue-dark', 'bg-softblue-light');
            btn.classList.remove('text-slate-500');
        } else {
            btn.classList.remove('text-softblue-dark', 'bg-softblue-light');
            btn.classList.add('text-slate-500');
        }
    });

    if (tabName === 'beranda') renderDashboard();
    else if (tabName === 'latihan') initPracticeView();
    else if (tabName === 'kelola') renderManageView();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getQuestionTypeLabel(type) {
    if (type === 'mcma') return 'PG Kompleks (MCMA)';
    if (type === 'category') return 'Tabel Benar / Salah';
    return 'Pilihan Ganda';
}

function toggleStimulusFontSize(mode) {
    appState.largeStimulusFont = !appState.largeStimulusFont;
    if (mode === 'practice') renderPracticeQuestion();
    else if (mode === 'simulation') renderSimulationQuestion();
}

function escapeHTML(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}