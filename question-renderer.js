function renderQuestionHTML(q, userAns, isRevealed, isCorrect, mode) {
    const meta = SUBJECT_META[q.subject] || SUBJECT_META["Bahasa Indonesia"];
    const fontClass = appState.largeStimulusFont ? 'text-base leading-loose' : 'text-sm leading-relaxed';
    const disabledAttr = isRevealed ? 'disabled' : '';

    let stimulusHTML = '';
    if (q.stimulus && q.stimulus.trim().length > 0) {
        const paragraphs = q.stimulus.split('\n').filter(p => p.trim() !== '').map(p => `<p class="mb-2.5 last:mb-0">${escapeHTML(p)}</p>`).join('');
        stimulusHTML = `
            <div class="bg-cream/90 border border-amber-900/10 rounded-2xl p-4 sm:p-5 mb-4">
                <div class="flex items-center justify-between gap-2 mb-2.5 pb-2 border-b border-amber-900/10">
                    <span class="font-display font-extrabold text-xs text-amber-900 flex items-center gap-1.5">
                        <i data-lucide="file-text" class="w-4 h-4 text-amber-600 shrink-0"></i>
                        ${escapeHTML(q.stimulusTitle || 'Bacalah teks stimulus berikut dengan cermat!')}
                    </span>
                    ${mode !== 'review' ? `
                        <button type="button" onclick="toggleStimulusFontSize('${mode}')" class="px-2.5 py-1 rounded-lg bg-white border border-amber-900/10 text-[11px] font-bold text-slate-600 hover:text-softblue-dark shrink-0">
                            ${appState.largeStimulusFont ? 'Teks Normal' : 'Perbesar Teks'}
                        </button>
                    ` : ''}
                </div>
                <div class="text-slate-700 ${fontClass}">
                    ${paragraphs}
                </div>
            </div>
        `;
    }

    let optionsHTML = '';
    if (q.type === 'single') {
        optionsHTML = `<div class="space-y-2.5">` + q.options.map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isSelected = userAns === idx;
            const isKey = q.answer === idx;

            let cardCls = 'border-slate-200 bg-white hover:border-softblue/50';
            let badgeCls = 'bg-cream text-slate-700';

            if (isRevealed) {
                if (isKey) {
                    cardCls = 'border-sage bg-sage-light/60';
                    badgeCls = 'bg-sage text-white';
                } else if (isSelected && !isKey) {
                    cardCls = 'border-coral bg-coral-light/60';
                    badgeCls = 'bg-coral text-white';
                } else {
                    cardCls = 'border-slate-100 bg-slate-50/70 opacity-75';
                }
            } else if (isSelected) {
                cardCls = 'border-softblue bg-softblue-light/40 shadow-xs';
                badgeCls = 'bg-softblue text-white';
            }

            return `
                <button type="button" ${disabledAttr} onclick="selectSingleOption('${q.id}', ${idx}, '${mode}')" class="custom-option w-full text-left p-3.5 rounded-2xl border-2 ${cardCls} flex items-start gap-3">
                    <span class="w-7 h-7 rounded-xl ${badgeCls} font-display font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">${letter}</span>
                    <span class="text-sm text-slate-800 font-medium leading-snug flex-1">${escapeHTML(opt)}</span>
                </button>
            `;
        }).join('') + `</div>`;
    } else if (q.type === 'mcma') {
        const selectedArr = Array.isArray(userAns) ? userAns : [];
        const keyArr = Array.isArray(q.answer) ? q.answer : [];

        optionsHTML = `
            <div class="text-xs font-bold text-softblue-dark mb-2 flex items-center gap-1.5">
                <i data-lucide="check-square" class="w-4 h-4"></i>
                Pilih lebih dari satu jawaban yang benar:
            </div>
            <div class="space-y-2.5">
        ` + q.options.map((opt, idx) => {
            const isSelected = selectedArr.includes(idx);
            const isKey = keyArr.includes(idx);

            let cardCls = 'border-slate-200 bg-white hover:border-softblue/50';
            let boxCls = 'border-slate-300 bg-white text-transparent';

            if (isRevealed) {
                if (isKey) {
                    cardCls = 'border-sage bg-sage-light/60';
                    boxCls = 'border-sage bg-sage text-white';
                } else if (isSelected && !isKey) {
                    cardCls = 'border-coral bg-coral-light/60';
                    boxCls = 'border-coral bg-coral text-white';
                } else {
                    cardCls = 'border-slate-100 bg-slate-50/70 opacity-75';
                }
            } else if (isSelected) {
                cardCls = 'border-softblue bg-softblue-light/40';
                boxCls = 'border-softblue bg-softblue text-white';
            }

            return `
                <button type="button" ${disabledAttr} onclick="toggleMcmaOption('${q.id}', ${idx}, '${mode}')" class="custom-option w-full text-left p-3.5 rounded-2xl border-2 ${cardCls} flex items-start gap-3">
                    <span class="w-6 h-6 rounded-lg border-2 ${boxCls} flex items-center justify-center shrink-0 mt-0.5">
                        <i data-lucide="check" class="w-4 h-4"></i>
                    </span>
                    <span class="text-sm text-slate-800 font-medium leading-snug flex-1">${escapeHTML(opt)}</span>
                </button>
            `;
        }).join('') + `</div>`;
    } else if (q.type === 'category') {
        const cats = q.categories || ["Benar", "Salah"];
        const ansObj = (userAns && typeof userAns === 'object') ? userAns : {};

        optionsHTML = `
            <div class="overflow-x-auto rounded-2xl border border-slate-200">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-cream border-b border-slate-200 text-xs font-display font-extrabold text-slate-700">
                            <th class="p-3">Pernyataan</th>
                            <th class="p-3 text-center w-24">${escapeHTML(cats[0])}</th>
                            <th class="p-3 text-center w-24">${escapeHTML(cats[1])}</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 text-sm">
                        ${q.statements.map((stmt, sIdx) => {
                            const chosen = ansObj[sIdx];
                            return `
                                <tr class="bg-white">
                                    <td class="p-3 text-slate-700 font-medium leading-snug">${escapeHTML(stmt.text)}</td>
                                    ${[0, 1].map(cIdx => {
                                        const isPicked = chosen === cIdx;
                                        const isRightKey = stmt.correct === cIdx;
                                        let btnCls = 'border-slate-200 bg-slate-50 text-slate-500';
                                        if (isRevealed) {
                                            if (isRightKey) btnCls = 'border-sage bg-sage text-white';
                                            else if (isPicked && !isRightKey) btnCls = 'border-coral bg-coral text-white';
                                        } else if (isPicked) {
                                            btnCls = 'border-softblue bg-softblue text-white';
                                        }
                                        return `
                                            <td class="p-2 text-center">
                                                <button type="button" ${disabledAttr} onclick="selectCategoryOption('${q.id}', ${sIdx}, ${cIdx}, '${mode}')" class="w-9 h-9 rounded-xl border-2 ${btnCls} inline-flex items-center justify-center font-bold text-xs transition">
                                                    ${isPicked || (isRevealed && isRightKey) ? '✓' : ''}
                                                </button>
                                            </td>
                                        `;
                                    }).join('')}
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    let explanationHTML = '';
    if (isRevealed) {
        const statusBanner = isCorrect
            ? `<div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage text-white font-display font-bold text-xs mb-2"><i data-lucide="check-circle-2" class="w-4 h-4"></i> Jawabanmu Benar! Hebat!</div>`
            : `<div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coral text-white font-display font-bold text-xs mb-2"><i data-lucide="x-circle" class="w-4 h-4"></i> Kurang Tepat, Yuk Pelajari!</div>`;

        const expLines = (q.explanation || '').split('\n').filter(l => l.trim() !== '').map(l => `<p class="mb-1.5 last:mb-0">${escapeHTML(l)}</p>`).join('');

        explanationHTML = `
            <div class="mt-5 p-4 sm:p-5 rounded-2xl bg-butter-light border border-butter">
                ${statusBanner}
                <h4 class="font-display font-extrabold text-sm text-amber-900 mb-1.5 flex items-center gap-1.5">
                    <i data-lucide="lightbulb" class="w-4 h-4 text-amber-600"></i>
                    Pembahasan Langkah demi Langkah:
                </h4>
                <div class="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    ${expLines}
                </div>
            </div>
        `;
    }

    return `
        <div class="bg-white rounded-3xl p-5 sm:p-6 shadow-card border border-amber-900/5">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span class="px-3 py-1 rounded-full ${meta.bg} ${meta.text} font-display font-bold text-xs">
                    ${escapeHTML(q.subject)} • Paket ${q.paket || 1}
                </span>
                <span class="text-[11px] font-bold text-slate-400">${getQuestionTypeLabel(q.type)}</span>
            </div>
            ${stimulusHTML}
            <h3 class="font-display font-bold text-base text-slate-800 leading-relaxed mb-4">
                ${escapeHTML(q.prompt)}
            </h3>
            ${optionsHTML}
            ${explanationHTML}
        </div>
    `;
}