(() => {
  'use strict';

  const STORAGE_KEY = 'vin_ai_prep_state_v1';
  const BANK_VERSION = 2; // bumped when options are rebalanced/upgraded
  const EXAM_DEADLINE = new Date('2026-12-27T12:00:00+07:00').getTime();

  const DATA = window.EXAM_DATA;
  const ALL_QUESTIONS = [
    ...DATA.QUESTIONS_AB,
    ...DATA.QUESTIONS_CD,
    ...(DATA.QUESTIONS_VIN || []),
    ...(DATA.QUESTIONS_CORE || []),
    ...(DATA.QUESTIONS_DRILL_A || []),
    ...(DATA.QUESTIONS_DRILL_BCD || [])
  ];
  const QUESTIONS_BY_ID = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]));
  const MODULES = DATA.MODULES;
  const MODULES_BY_ID = Object.fromEntries(MODULES.map((m) => [m.id, m]));
  const CASES = DATA.CASES;
  const CASES_BY_ID = Object.fromEntries(CASES.map((c) => [c.id, c]));
  const SHORT_ANSWERS = DATA.SHORT_ANSWERS || [];
  const SHORT_BY_ID = Object.fromEntries(SHORT_ANSWERS.map((s) => [s.id, s]));
  const GLOSSARY = DATA.ACRONYM_GLOSSARY || [];
  const GLOSSARY_BY_KEY = Object.fromEntries(GLOSSARY.map((g) => [g.key, g]));
  const VIDEOS = DATA.VIDEOS || [];
  const VIDEOS_BY_ID = Object.fromEntries(VIDEOS.map((v) => [v.id, v]));

  const defaultState = () => ({
    bankVersion: BANK_VERSION,
    theme: 'light',
    answers: {},        // { [qId]: { selected: number, isCorrect: boolean } }
    shortAnswers: {},   // { [saId]: { input: string, isCorrect: boolean, revealed: boolean } }
    flagged: {},        // { [qId]: boolean }
    masteredCards: {},  // { [fcId]: boolean }
    watchedVideos: {},  // { [videoId]: boolean }
    sprintDone: {},     // { [taskId]: boolean }
    caseDrafts: {},     // { [caseId]: { text: string, rubric: { [rId]: boolean } } }
    examHistory: [],    // [{ id, date, mcqScore, caseScore, totalScore, durationMin, byModule }]
    activeExam: null    // persisted in-progress mock exam
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = { ...defaultState(), ...JSON.parse(raw) };
      // If question bank options were rebalanced, clear stale answer indices safely while keeping user progress elsewhere
      if (parsed.bankVersion !== BANK_VERSION) {
        parsed.answers = {};
        parsed.activeExam = null;
        parsed.bankVersion = BANK_VERSION;
      }
      // Prune stale IDs if question/case bank was updated
      Object.keys(parsed.answers).forEach((id) => {
        if (!QUESTIONS_BY_ID[id]) delete parsed.answers[id];
      });
      Object.keys(parsed.flagged).forEach((id) => {
        if (!QUESTIONS_BY_ID[id]) delete parsed.flagged[id];
      });
      Object.keys(parsed.caseDrafts).forEach((id) => {
        if (!CASES_BY_ID[id]) delete parsed.caseDrafts[id];
      });
      Object.keys(parsed.shortAnswers || {}).forEach((id) => {
        if (!SHORT_BY_ID[id]) delete parsed.shortAnswers[id];
      });
      Object.keys(parsed.watchedVideos).forEach((id) => {
        if (!VIDEOS_BY_ID[id]) delete parsed.watchedVideos[id];
      });
      if (parsed.activeExam) {
        const badMcq = (parsed.activeExam.mcqIds || []).some((id) => !QUESTIONS_BY_ID[id]);
        const badCase = (parsed.activeExam.caseIds || []).some((id) => !CASES_BY_ID[id]);
        if (badMcq || badCase) parsed.activeExam = null;
      }
      return parsed;
    } catch {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }

  // ==================== UI SESSION STATE ====================
  const ui = {
    view: 'overview',
    studyModule: 'A',
    studyMode: 'notes',
    noteChecks: {},
    videoShowAll: false,
    videoOnlyCore: true,
    videoShowSummaries: true,
    videoOpenSummaryIds: {},
    activeVideoId: null,
    fcIndex: 0,
    fcFlipped: false,
    fcOnlyUnmastered: false,
    practiceModule: 'ALL',
    practiceTopic: 'ALL',
    practiceStatus: 'all',
    practiceOrder: ALL_QUESTIONS.map((q) => q.id),
    practiceIndex: 0,
    practiceRetrying: {},
    casesMode: 'short',
    shortCat: 'all',
    shortIndex: 0,
    glossaryGroup: 'all',
    glossaryQuery: '',
    caseId: CASES[0].id,
    caseShowHints: true,
    caseShowModel: false,
    caseTimerSec: 180,
    caseTimerRunning: false,
    caseTimerHandle: null,
    examTimerHandle: null,
    examReviewResult: null,
    examReviewOnlyWrong: true
  };

  // ==================== IN-PAGE CONFIRM MODAL ====================
  let pendingModalResolve = null;

  function openConfirmModal({ title, message, confirmText = 'Xác nhận', danger = false }) {
    return new Promise((resolve) => {
      const backdrop = document.getElementById('confirm-modal');
      const titleEl = document.getElementById('confirm-modal-title');
      const msgEl = document.getElementById('confirm-modal-msg');
      const okBtn = document.getElementById('confirm-modal-ok');

      titleEl.textContent = title;
      msgEl.textContent = message;
      okBtn.textContent = confirmText;
      okBtn.className = `btn ${danger ? 'btn-danger' : 'btn-primary'}`;
      backdrop.hidden = false;
      pendingModalResolve = resolve;
      okBtn.focus();
    });
  }

  function closeConfirmModal(result) {
    const backdrop = document.getElementById('confirm-modal');
    backdrop.hidden = true;
    if (pendingModalResolve) {
      const fn = pendingModalResolve;
      pendingModalResolve = null;
      fn(result);
    }
  }

  // ==================== HELPERS & ICONS ====================
  const MODULE_ICONS = {
    A: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 4H6l6 8-6 8h12"/></svg>',
    B: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    C: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    D: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
  };

  const SUN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  const MOON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function modClass(moduleId) {
    return `mod-${String(moduleId).toLowerCase()}`;
  }

  function showToast(msg) {
    const host = document.getElementById('toast-host');
    if (!host) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.textContent = msg;
    host.appendChild(item);
    setTimeout(() => item.remove(), 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatInlineCode(text) {
    const codeSpans = [];
    const escaped = escapeHtml(text).replace(/`([^`]+)`/g, (_, inner) => {
      const idx = codeSpans.push(`<code>${inner}</code>`) - 1;
      return `\u0000C${idx}\u0000`;
    });
    return escaped
      .replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[\s(>„“"])\*([^\s*](?:[^*\n]*[^\s*])?)\*(?=[\s.,;:!?)"”’]|$)/g, '$1<em>$2</em>')
      .replace(/\u0000C(\d+)\u0000/g, (_, idx) => codeSpans[Number(idx)]);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatMMSS(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function countWords(text) {
    const trimmed = (text || '').trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }

  function getModuleStats(moduleId) {
    const qs = ALL_QUESTIONS.filter((q) => q.module === moduleId);
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    qs.forEach((q) => {
      const rec = state.answers[q.id];
      if (rec) {
        answered += 1;
        if (rec.isCorrect) correct += 1;
        else wrong += 1;
      }
    });
    const total = qs.length;
    const masteryPct = total ? Math.round((correct / total) * 100) : 0;
    const accuracyPct = answered ? Math.round((correct / answered) * 100) : null;
    return { total, answered, correct, wrong, masteryPct, accuracyPct };
  }

  function getWeakestModuleId() {
    let weakest = MODULES[0].id;
    let lowestScore = Infinity;
    MODULES.forEach((m) => {
      const s = getModuleStats(m.id);
      // Prioritize lower mastery, break ties by more wrong answers
      const score = s.masteryPct - s.wrong * 2;
      if (score < lowestScore) {
        lowestScore = score;
        weakest = m.id;
      }
    });
    return weakest;
  }

  function getCaseScore(caseId) {
    const c = CASES_BY_ID[caseId];
    const draft = state.caseDrafts[caseId];
    if (!c || !draft || !draft.rubric) return null;
    const checkedKeys = Object.keys(draft.rubric).filter((k) => draft.rubric[k]);
    if (checkedKeys.length === 0) return null;
    return c.rubric.reduce((sum, r) => sum + (draft.rubric[r.id] ? r.points : 0), 0);
  }

  // ==================== THEME & GLOBAL COUNTDOWN ====================
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    const svg = document.getElementById('theme-icon-svg');
    if (icon) icon.textContent = theme === 'dark' ? 'Sáng' : 'Tối';
    if (svg) svg.innerHTML = theme === 'dark' ? SUN_SVG : MOON_SVG;
    saveState();
  }

  function updateGlobalCountdown() {
    const el = document.getElementById('global-countdown');
    if (!el) return;
    const diff = EXAM_DEADLINE - Date.now();
    if (diff <= 0) {
      el.textContent = 'Đã đến hạn';
      return;
    }
    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (days > 0) {
      el.textContent = `${days}n ${String(hours).padStart(2, '0')}g ${String(mins).padStart(2, '0')}p`;
    } else {
      el.textContent = `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
  }

  // ==================== NAVIGATION ====================
  function navigate(viewName) {
    const isVideosNav = viewName === 'videos';
    const targetView = isVideosNav ? 'study' : viewName;
    if (isVideosNav) {
      ui.studyMode = 'videos';
    } else if (viewName === 'study' && ui.studyMode === 'videos') {
      ui.studyMode = 'notes';
    }

    if (targetView !== 'study' && ui.activeVideoId) {
      ui.activeVideoId = null;
      const shell = document.getElementById('video-player-shell');
      if (shell) { shell.hidden = true; shell.innerHTML = ''; }
    }

    ui.view = targetView;
    document.querySelectorAll('.view').forEach((v) => {
      v.classList.toggle('is-active', v.id === `view-${targetView}`);
    });
    const activeTabKey = (targetView === 'study' && ui.studyMode === 'videos') ? 'videos' : targetView;
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.classList.toggle('is-active', tab.dataset.nav === activeTabKey);
    });

    if (targetView === 'overview') renderOverview();
    if (targetView === 'study') renderStudy();
    if (targetView === 'practice') renderPractice();
    if (targetView === 'cases') renderCases();
    if (targetView === 'exam') renderExam();

    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // ==================== VIEW 1: OVERVIEW ====================
  function renderOverview() {
    const totalQ = ALL_QUESTIONS.length;
    let answered = 0;
    let correct = 0;
    ALL_QUESTIONS.forEach((q) => {
      if (state.answers[q.id]) {
        answered += 1;
        if (state.answers[q.id].isCorrect) correct += 1;
      }
    });

    const pct = Math.round((correct / totalQ) * 100);
    const acc = answered ? `${Math.round((correct / answered) * 100)}%` : '--';
    const practicedCases = CASES.filter((c) => {
      const d = state.caseDrafts[c.id];
      return d && (countWords(d.text) >= 15 || getCaseScore(c.id) !== null);
    }).length;
    const shortCorrect = SHORT_ANSWERS.filter((s) => state.shortAnswers[s.id]?.isCorrect).length;

    document.getElementById('overall-completion-pct').textContent = `${pct}%`;
    const bar = document.getElementById('overall-completion-bar');
    bar.style.width = `${pct}%`;
    bar.className = `progress-fill ${pct >= 80 ? 'is-pass' : ''}`;

    const ring = document.getElementById('overall-ring');
    if (ring) {
      const circumference = 226.19;
      ring.style.strokeDashoffset = String(circumference * (1 - pct / 100));
      ring.classList.toggle('is-pass', pct >= 80);
    }

    const adviceEl = document.getElementById('readiness-advice');
    if (adviceEl) {
      if (answered === 0) {
        adviceEl.textContent = 'Bắt đầu từ Module A hoặc thử ngay bộ 32 câu sát đề Vin SFIA để đo trình độ nền.';
      } else if (pct >= 80) {
        adviceEl.textContent = 'Nền tảng đã rất vững. Hãy chạy thêm 1 đề thi thử 90 phút để quen nhịp thời gian.';
      } else {
        adviceEl.textContent = `Ưu tiên vá lỗ hổng ở Module ${getWeakestModuleId()} và luyện ít nhất 3 đề tình huống 7 phút.`;
      }
    }

    document.getElementById('stat-correct').textContent = `${correct} / ${totalQ}`;
    document.getElementById('stat-accuracy').textContent = acc;
    document.getElementById('stat-cases').textContent = `${shortCorrect}/${SHORT_ANSWERS.length} · ${practicedCases}/${CASES.length}`;
    document.getElementById('stat-exams').textContent = String(state.examHistory.length);

    const weakestId = getWeakestModuleId();
    const weakestBtn = document.getElementById('hero-start-weak');
    weakestBtn.textContent = `Luyện ngay Module ${weakestId}`;
    weakestBtn.onclick = () => {
      ui.practiceModule = weakestId;
      ui.practiceTopic = 'ALL';
      ui.practiceStatus = 'all';
      ui.practiceIndex = 0;
      navigate('practice');
    };

    // Module Ledger
    const ledger = document.getElementById('module-ledger');
    ledger.innerHTML = MODULES.map((m) => {
      const s = getModuleStats(m.id);
      const mc = modClass(m.id);
      const fillCls = s.masteryPct >= 80 ? 'is-pass' : mc;
      const accLabel = s.accuracyPct === null ? `Chưa làm (${s.total} câu)` : `Đúng ${s.correct}/${s.total} (${s.accuracyPct}%)`;
      return `
        <div class="ledger-row ${mc}">
          <div><span class="module-code-badge ${mc}">${MODULE_ICONS[m.id] || ''}<span>${escapeHtml(m.code)}</span></span></div>
          <div class="ledger-info">
            <h3>${escapeHtml(m.title)}</h3>
            <p>${escapeHtml(m.summary)}</p>
          </div>
          <div class="ledger-meter">
            <div class="ledger-meter-top">
              <span class="muted">${accLabel}</span>
              <strong class="mono">${s.masteryPct}%</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${fillCls}" style="width: ${s.masteryPct}%"></div>
            </div>
          </div>
          <div class="ledger-actions">
            <button class="btn btn-secondary btn-sm" data-open-study="${m.id}">Ôn lý thuyết</button>
            <button class="btn btn-primary btn-sm" data-open-practice="${m.id}">Luyện đề</button>
          </div>
        </div>
      `;
    }).join('');

    ledger.querySelectorAll('[data-open-study]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.studyModule = btn.dataset.openStudy;
        ui.studyMode = 'notes';
        navigate('study');
      });
    });

    ledger.querySelectorAll('[data-open-practice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.practiceModule = btn.dataset.openPractice;
        ui.practiceTopic = 'ALL';
        ui.practiceStatus = 'all';
        ui.practiceIndex = 0;
        navigate('practice');
      });
    });

    // 5-Day Sprint Plan
    let totalTasks = 0;
    let doneTasks = 0;
    DATA.SPRINT_PLAN.forEach((d) => {
      d.tasks.forEach((t) => {
        totalTasks += 1;
        if (state.sprintDone[t.id]) doneTasks += 1;
      });
    });
    document.getElementById('sprint-progress-label').textContent = `${doneTasks} / ${totalTasks} mục`;

    const sprintGrid = document.getElementById('sprint-grid');
    sprintGrid.innerHTML = DATA.SPRINT_PLAN.map((day) => `
      <div class="sprint-day">
        <div class="sprint-day-head">
          <strong>${escapeHtml(day.day)}</strong>
          <span>${escapeHtml(day.focus)}</span>
        </div>
        <ul class="sprint-tasks">
          ${day.tasks.map((t) => {
            const checked = !!state.sprintDone[t.id];
            return `
              <li class="sprint-task ${checked ? 'is-done' : ''}">
                <label>
                  <input type="checkbox" data-sprint-id="${t.id}" ${checked ? 'checked' : ''} />
                  <span>${escapeHtml(t.text)}</span>
                </label>
              </li>
            `;
          }).join('')}
        </ul>
      </div>
    `).join('');

    sprintGrid.querySelectorAll('[data-sprint-id]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.sprintDone[cb.dataset.sprintId] = cb.checked;
        saveState();
        renderOverview();
      });
    });
  }

  // ==================== VIEW 2: STUDY, FLASHCARDS & LABS ====================
  function renderStudy() {
    // Module Rail
    const rail = document.getElementById('study-module-list');
    rail.innerHTML = MODULES.map((m) => {
      let countBadge = '';
      if (ui.studyMode === 'videos') {
        const vList = VIDEOS.filter((v) => v.module === m.id && (!ui.videoOnlyCore || v.priority !== 'bonus'));
        const vMin = Math.round(vList.reduce((sum, v) => sum + (v.seconds || 0), 0) / 60);
        const vDur = vMin >= 60 ? `${Math.floor(vMin / 60)}g${String(vMin % 60).padStart(2, '0')}p` : `${vMin}p`;
        countBadge = `${vList.length} (${vDur})`;
      } else {
        const fcAll = DATA.FLASHCARDS.filter((f) => f.module === m.id);
        const fcMastered = fcAll.filter((f) => state.masteredCards[f.id]).length;
        countBadge = `${fcMastered}/${fcAll.length}`;
      }
      return `
        <button class="rail-item ${ui.studyModule === m.id ? 'is-active' : ''}" data-study-mod="${m.id}">
          <span class="rail-item-left"><span class="mod-dot ${modClass(m.id)}"></span><span>${escapeHtml(m.code)}: ${escapeHtml(m.shortTitle)}</span></span>
          <span class="rail-count mono">${countBadge}</span>
        </button>
      `;
    }).join('');

    rail.querySelectorAll('[data-study-mod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.studyModule = btn.dataset.studyMod;
        ui.videoShowAll = false;
        ui.fcIndex = 0;
        ui.fcFlipped = false;
        renderStudy();
      });
    });

    // Mode Tabs
    document.querySelectorAll('#study-mode-tabs [data-study-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.studyMode === ui.studyMode);
    });
    if (ui.view === 'study') {
      const activeTabKey = ui.studyMode === 'videos' ? 'videos' : 'study';
      document.querySelectorAll('.nav-tab').forEach((tab) => {
        tab.classList.toggle('is-active', tab.dataset.nav === activeTabKey);
      });
    }

    document.getElementById('study-notes-pane').classList.toggle('is-active', ui.studyMode === 'notes');
    document.getElementById('study-videos-pane').classList.toggle('is-active', ui.studyMode === 'videos');
    document.getElementById('study-flashcards-pane').classList.toggle('is-active', ui.studyMode === 'flashcards');
    document.getElementById('study-labs-pane').classList.toggle('is-active', ui.studyMode === 'labs');

    if (ui.studyMode !== 'videos' && ui.activeVideoId) {
      ui.activeVideoId = null;
      const shell = document.getElementById('video-player-shell');
      if (shell) { shell.hidden = true; shell.innerHTML = ''; }
    }
    if (ui.studyMode === 'notes') renderStudyNotes();
    if (ui.studyMode === 'videos') renderLecturerVideos();
    if (ui.studyMode === 'flashcards') renderFlashcards();
    if (ui.studyMode === 'labs') {
      updateConfusionMatrixLab();
      updateDecisionHelper();
      updateMatrixLab();
    }
  }

  function formatDurationHours(totalSeconds) {
    const totalMin = Math.round(totalSeconds / 60);
    if (totalMin < 60) return `${totalMin} phút`;
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return m === 0 ? `${h} giờ` : `${h} giờ ${m} phút`;
  }

  function renderLecturerVideos() {
    const mod = MODULES_BY_ID[ui.studyModule];
    const badge = document.getElementById('video-module-badge');
    const heading = document.getElementById('video-heading');
    const showAllCb = document.getElementById('video-show-all');
    const onlyCoreCb = document.getElementById('video-only-core');
    const showSumCb = document.getElementById('video-show-summaries');
    if (showAllCb) showAllCb.checked = ui.videoShowAll;
    if (onlyCoreCb) onlyCoreCb.checked = ui.videoOnlyCore;
    if (showSumCb) showSumCb.checked = ui.videoShowSummaries;

    const fullScope = ui.videoShowAll
      ? VIDEOS
      : VIDEOS.filter((v) => v.module === ui.studyModule);
    const list = ui.videoOnlyCore
      ? fullScope.filter((v) => v.priority !== 'bonus')
      : fullScope;
    const hiddenBonus = ui.videoOnlyCore
      ? fullScope.filter((v) => v.priority === 'bonus')
      : [];

    if (ui.videoShowAll) {
      badge.textContent = ui.videoOnlyCore ? 'Cả 4 Module · Ôn gấp' : 'Cả 4 Module';
      badge.className = 'module-tag';
      heading.textContent = ui.videoOnlyCore
        ? `${list.length} bài giảng CỐT LÕI nhất (đã rút gọn từ ${VIDEOS.length} bài)`
        : `Tất cả ${VIDEOS.length} bài giảng kèm tóm tắt 1 phút`;
    } else {
      badge.textContent = mod.code;
      badge.className = `module-tag ${modClass(mod.id)}`;
      heading.textContent = ui.videoOnlyCore && hiddenBonus.length > 0
        ? `${mod.code} (Ôn gấp): ${list.length} bài cốt lõi nhất + Tóm tắt nhanh`
        : `Video & Tóm tắt ${mod.code}: ${mod.shortTitle}`;
    }

    // Active embedded player
    const shell = document.getElementById('video-player-shell');
    const activeVid = ui.activeVideoId ? VIDEOS_BY_ID[ui.activeVideoId] : null;
    if (activeVid) {
      shell.hidden = false;
      const ytUrl = `https://www.youtube.com/watch?v=${activeVid.id}`;
      const embedUrl = `https://www.youtube-nocookie.com/embed/${activeVid.id}?rel=0`;
      const activeIdx = list.findIndex((v) => v.id === activeVid.id);
      const nextVid = activeIdx >= 0 && activeIdx < list.length - 1 ? list[activeIdx + 1] : null;
      shell.innerHTML = `
        <div class="video-embed-frame">
          <iframe src="${embedUrl}" title="${escapeHtml(activeVid.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
        <div class="video-player-bar">
          <div class="video-player-meta">
            <strong>${activeVid.step ? `${escapeHtml(activeVid.step)} · ` : ''}${escapeHtml(activeVid.title)}</strong>
            <span>${escapeHtml(activeVid.teacher)}${activeVid.duration ? ` • Thời lượng ${escapeHtml(activeVid.duration)}` : ''}</span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${nextVid ? `<button class="btn btn-pass btn-sm" id="next-video-btn" type="button">Đã hiểu → ${escapeHtml(nextVid.step || 'Bài tiếp')}</button>` : ''}
            <a class="btn btn-secondary btn-sm" href="${ytUrl}" target="_blank" rel="noopener noreferrer">Mở trên YouTube</a>
            <button class="btn btn-ghost btn-sm" id="close-video-player" type="button">Đóng trình phát</button>
          </div>
        </div>
        ${Array.isArray(activeVid.summary) && activeVid.summary.length > 0 ? `
          <div class="video-player-summary">
            <strong>Tóm tắt cốt lõi của bài đang xem:</strong>
            <ul>${activeVid.summary.map((pt) => `<li>${formatInlineCode(pt)}</li>`).join('')}</ul>
            ${activeVid.examTip ? `<div class="video-exam-tip"><strong>Đi thi hay hỏi:</strong> ${formatInlineCode(activeVid.examTip)}</div>` : ''}
          </div>
        ` : ''}
      `;
      const nextBtn = document.getElementById('next-video-btn');
      if (nextBtn && nextVid) {
        nextBtn.addEventListener('click', () => {
          state.watchedVideos[activeVid.id] = true;
          saveState();
          ui.activeVideoId = nextVid.id;
          renderLecturerVideos();
          const player = document.getElementById('video-player-shell');
          if (player) player.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
      document.getElementById('close-video-player').addEventListener('click', () => {
        ui.activeVideoId = null;
        renderLecturerVideos();
      });
    } else {
      shell.hidden = true;
      shell.innerHTML = '';
    }

    const listEl = document.getElementById('video-list');
    const watchedCount = list.filter((v) => state.watchedVideos[v.id]).length;
    const totalSecs = list.reduce((sum, v) => sum + (v.seconds || 0), 0);
    const fastSecs = Math.round(totalSecs / 1.5);
    const summaryHtml = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; font-size:0.84rem; color:var(--ink-secondary); flex-wrap:wrap; gap:8px;">
        <span>Đã xem <strong class="mono">${watchedCount} / ${list.length}</strong> bài • Tổng thời lượng: <strong class="mono">${formatDurationHours(totalSecs)}</strong> (xem tốc độ 1.5x ≈ <strong class="mono">${formatDurationHours(fastSecs)}</strong> — hoặc chỉ đọc tóm tắt mất ~${Math.max(2, list.length)} phút!)</span>
        <a class="link-btn" href="https://www.youtube.com/@thanquangkhoat4070/videos" target="_blank" rel="noopener noreferrer">Kênh PGS.TS Thân Quang Khoát (HUST)</a>
      </div>
    `;

    const bonusBannerHtml = hiddenBonus.length > 0 ? `
      <div class="video-bonus-banner">
        <div>
          <strong>Đã ẩn ${hiddenBonus.length} bài bổ trợ (${formatDurationHours(hiddenBonus.reduce((s, v) => s + (v.seconds || 0), 0))})</strong> để bạn tập trung ôn gấp các bài cốt lõi nhất.
          Muốn đọc lướt <strong>tóm tắt 1 phút</strong> của ${hiddenBonus.length} bài còn lại (không cần xem hết video)?
        </div>
        <button class="btn btn-secondary btn-sm" type="button" id="video-show-bonus-btn">Hiện thêm ${hiddenBonus.length} bài &amp; tóm tắt</button>
      </div>
    ` : '';

    listEl.innerHTML = summaryHtml + list.map((v) => {
      const mc = modClass(v.module);
      const isWatched = !!state.watchedVideos[v.id];
      const isPlaying = ui.activeVideoId === v.id;
      const ytUrl = `https://www.youtube.com/watch?v=${v.id}`;
      const isBonus = v.priority === 'bonus';
      const isExercise = v.kind === 'Bài tập';
      const showCardSummary = ui.videoShowSummaries || !!ui.videoOpenSummaryIds[v.id];
      return `
        <article class="video-row ${mc} ${isWatched ? 'is-watched' : ''} ${isPlaying ? 'is-playing' : ''}">
          <label class="video-check" title="Đánh dấu đã xem / đã đọc tóm tắt">
            <input type="checkbox" data-watch-vid="${v.id}" ${isWatched ? 'checked' : ''} />
          </label>
          <div class="video-info">
            <div class="video-top-pills">
              ${v.step ? `<span class="pill pill-${mc}">${escapeHtml(v.step)}</span>` : `<span class="pill pill-${mc}">Module ${v.module}</span>`}
              ${isBonus ? '<span class="pill pill-amber">Đọc tóm tắt 1p là đủ</span>' : '<span class="pill pill-pass">Cốt lõi ưu tiên</span>'}
              ${isExercise ? '<span class="pill pill-amber">Bài tập</span>' : ''}
              <span class="pill">${escapeHtml(v.tag)}</span>
              ${v.duration ? `<span class="pill pill-dur mono">${escapeHtml(v.duration)}</span>` : ''}
            </div>
            <div class="video-title">${escapeHtml(v.title)}</div>
            <div class="video-teacher">${escapeHtml(v.teacher)}</div>
            ${v.goal ? `<div class="video-goal">Bạn sẽ hiểu: ${escapeHtml(v.goal)}</div>` : ''}
          </div>
          <div class="video-actions">
            ${!ui.videoShowSummaries ? `<button class="btn btn-ghost btn-sm" type="button" data-toggle-vsum="${v.id}">${showCardSummary ? 'Ẩn tóm tắt' : 'Tóm tắt 1p'}</button>` : ''}
            <button class="btn btn-primary btn-sm" type="button" data-play-vid="${v.id}">
              ${isPlaying ? 'Đang mở' : 'Xem video'}
            </button>
            <a class="btn btn-secondary btn-sm" href="${ytUrl}" target="_blank" rel="noopener noreferrer">YouTube</a>
          </div>
          ${showCardSummary && Array.isArray(v.summary) && v.summary.length > 0 ? `
            <div class="video-summary-box">
              <strong>Tóm tắt cốt lõi (đọc 1 phút):</strong>
              <ul>
                ${v.summary.map((pt) => `<li>${formatInlineCode(pt)}</li>`).join('')}
              </ul>
              ${v.examTip ? `<div class="video-exam-tip"><strong>Đi thi hay hỏi:</strong> ${formatInlineCode(v.examTip)}</div>` : ''}
            </div>
          ` : ''}
        </article>
      `;
    }).join('') + bonusBannerHtml;

    listEl.querySelectorAll('[data-play-vid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.activeVideoId = btn.dataset.playVid;
        renderLecturerVideos();
        const player = document.getElementById('video-player-shell');
        if (player) player.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    listEl.querySelectorAll('[data-toggle-vsum]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleVsum;
        ui.videoOpenSummaryIds[id] = !ui.videoOpenSummaryIds[id];
        renderLecturerVideos();
      });
    });

    listEl.querySelectorAll('[data-watch-vid]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.watchedVideos[cb.dataset.watchVid] = cb.checked;
        saveState();
        renderLecturerVideos();
      });
    });

    const bonusBtn = document.getElementById('video-show-bonus-btn');
    if (bonusBtn) {
      bonusBtn.addEventListener('click', () => {
        ui.videoOnlyCore = false;
        renderStudy();
      });
    }
  }

  function renderStudyNotes() {
    const mod = MODULES_BY_ID[ui.studyModule];
    const mc = modClass(mod.id);
    const badge = document.getElementById('study-module-badge');
    badge.textContent = mod.code;
    badge.className = `module-tag ${mc}`;
    document.getElementById('study-module-heading').textContent = mod.title;
    document.getElementById('study-module-desc').textContent = mod.summary;

    const goBtn = document.getElementById('study-go-practice');
    goBtn.onclick = () => {
      ui.practiceModule = ui.studyModule;
      ui.practiceTopic = 'ALL';
      ui.practiceStatus = 'all';
      ui.practiceIndex = 0;
      navigate('practice');
    };

    const notes = DATA.STUDY_NOTES[ui.studyModule] || [];
    const stack = document.getElementById('notes-stack');
    stack.innerHTML = notes.map((sec, sIdx) => {
      const checkKey = `${ui.studyModule}-${sIdx}`;
      const chosen = ui.noteChecks[checkKey];
      const linkedVid = sec.videoId ? VIDEOS_BY_ID[sec.videoId] : null;
      return `
        <article class="note-section ${mc}">
          <div class="note-head-row">
            <div class="note-head-left">
              ${sec.step ? `<span class="pill pill-${mc}">${escapeHtml(sec.step)}</span>` : ''}
              <h3>${formatInlineCode(sec.title)}</h3>
            </div>
            ${linkedVid ? `<button class="btn btn-secondary btn-sm" type="button" data-jump-vid="${linkedVid.id}">Xem video giảng (${escapeHtml(linkedVid.duration || '')})</button>` : ''}
          </div>
          ${sec.intro ? `<p class="note-intro">${formatInlineCode(sec.intro)}</p>` : ''}
          <ul class="note-list">
            ${sec.points.map((pt) => `<li>${formatInlineCode(pt)}</li>`).join('')}
          </ul>
          ${sec.example ? `
            <div class="note-example">
              <div class="note-example-label">${formatInlineCode(sec.example.label || 'Ví dụ chạy tay từng bước')}</div>
              <pre class="code-block"><code>${escapeHtml(sec.example.code)}</code></pre>
              ${sec.example.walk ? `<p class="note-walk">${formatInlineCode(sec.example.walk)}</p>` : ''}
            </div>
          ` : ''}
          ${sec.check ? `
            <div class="note-check-box">
              <div class="note-check-q">${formatInlineCode(sec.check.question)}</div>
              <div class="note-check-opts">
                ${sec.check.options.map((opt, oIdx) => {
                  const cls = ['note-opt-btn'];
                  if (chosen !== undefined) {
                    if (oIdx === sec.check.answer) cls.push('is-correct');
                    else if (oIdx === chosen) cls.push('is-wrong');
                  }
                  return `<button class="${cls.join(' ')}" type="button" data-check-key="${checkKey}" data-check-opt="${oIdx}">${formatInlineCode(opt)}</button>`;
                }).join('')}
              </div>
              ${chosen !== undefined ? `
                <div class="note-check-fb ${chosen === sec.check.answer ? 'is-pass' : 'is-fail'}">
                  ${chosen === sec.check.answer ? '<strong>✓</strong> ' : '<strong>Chưa đúng lắm — xem lại nhé:</strong> '}
                  ${formatInlineCode(sec.check.feedback)}
                </div>
              ` : ''}
            </div>
          ` : ''}
        </article>
      `;
    }).join('');

    stack.querySelectorAll('[data-check-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.noteChecks[btn.dataset.checkKey] = Number(btn.dataset.checkOpt);
        renderStudyNotes();
      });
    });

    stack.querySelectorAll('[data-jump-vid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const vid = VIDEOS_BY_ID[btn.dataset.jumpVid];
        if (!vid) return;
        ui.studyModule = vid.module;
        ui.videoShowAll = false;
        if (vid.priority === 'bonus') ui.videoOnlyCore = false;
        ui.activeVideoId = vid.id;
        ui.studyMode = 'videos';
        renderStudy();
        const player = document.getElementById('video-player-shell');
        if (player) player.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });
  }

  function getFilteredFlashcards() {
    let list = DATA.FLASHCARDS.filter((f) => f.module === ui.studyModule);
    if (ui.fcOnlyUnmastered) {
      list = list.filter((f) => !state.masteredCards[f.id]);
    }
    return list;
  }

  function renderFlashcards() {
    const mod = MODULES_BY_ID[ui.studyModule];
    document.getElementById('fc-heading').textContent = `Flashcard ${mod.code}: ${mod.shortTitle}`;
    document.getElementById('fc-only-unmastered').checked = ui.fcOnlyUnmastered;

    const cards = getFilteredFlashcards();
    const stage = document.getElementById('flashcard-stage');

    if (cards.length === 0) {
      stage.innerHTML = `
        <div class="empty-state">
          <p>Bạn đã đánh dấu thuộc toàn bộ flashcard của ${escapeHtml(mod.code)}.</p>
          <button class="btn btn-secondary" id="fc-show-all-btn">Hiện lại tất cả thẻ</button>
        </div>
      `;
      document.getElementById('fc-show-all-btn').addEventListener('click', () => {
        ui.fcOnlyUnmastered = false;
        ui.fcIndex = 0;
        renderFlashcards();
      });
      return;
    }

    if (ui.fcIndex >= cards.length) ui.fcIndex = 0;
    const card = cards[ui.fcIndex];
    const mastered = !!state.masteredCards[card.id];

    stage.innerHTML = `
      <div class="fc-meta">
        <span>Thẻ <strong class="mono">${ui.fcIndex + 1} / ${cards.length}</strong></span>
        <span class="pill ${mastered ? 'pill-pass' : ''}">${mastered ? 'Đã thuộc' : 'Chưa thuộc'}</span>
      </div>
      <div class="fc-deck-wrap">
        <button class="fc-card ${modClass(card.module)} ${ui.fcFlipped ? 'is-flipped' : ''}" id="fc-card-btn" type="button">
          <span class="fc-side-tag">${ui.fcFlipped ? 'Đáp án & Bản chất' : 'Câu hỏi ghi nhớ'}</span>
          <span class="fc-text">${formatInlineCode(ui.fcFlipped ? card.back : card.front)}</span>
          <span class="fc-hint">${ui.fcFlipped ? 'Bấm để lật lại câu hỏi' : 'Bấm vào thẻ (hoặc phím Space) để xem đáp án'}</span>
        </button>
      </div>
      <div class="fc-controls">
        <button class="btn btn-secondary" id="fc-prev-btn">Thẻ trước</button>
        <button class="btn ${mastered ? 'btn-ghost' : 'btn-pass'}" id="fc-master-btn">
          ${mastered ? 'Đánh dấu ôn lại' : 'Đã nhớ thẻ này'}
        </button>
        <button class="btn btn-primary" id="fc-next-btn">Thẻ tiếp theo</button>
      </div>
    `;

    document.getElementById('fc-card-btn').addEventListener('click', () => {
      ui.fcFlipped = !ui.fcFlipped;
      renderFlashcards();
    });
    document.getElementById('fc-prev-btn').addEventListener('click', () => {
      ui.fcIndex = (ui.fcIndex - 1 + cards.length) % cards.length;
      ui.fcFlipped = false;
      renderFlashcards();
    });
    document.getElementById('fc-next-btn').addEventListener('click', () => {
      ui.fcIndex = (ui.fcIndex + 1) % cards.length;
      ui.fcFlipped = false;
      renderFlashcards();
    });
    document.getElementById('fc-master-btn').addEventListener('click', () => {
      state.masteredCards[card.id] = !mastered;
      saveState();
      if (!mastered && !ui.fcOnlyUnmastered) {
        ui.fcIndex = (ui.fcIndex + 1) % cards.length;
        ui.fcFlipped = false;
      } else if (!mastered && ui.fcOnlyUnmastered) {
        ui.fcFlipped = false;
      }
      renderStudy();
    });
  }

  // Interactive Lab 1: Confusion Matrix
  function updateConfusionMatrixLab() {
    const tp = Math.max(0, Number(document.getElementById('cm-tp').value) || 0);
    const fp = Math.max(0, Number(document.getElementById('cm-fp').value) || 0);
    const fn = Math.max(0, Number(document.getElementById('cm-fn').value) || 0);
    const tn = Math.max(0, Number(document.getElementById('cm-tn').value) || 0);

    const total = tp + fp + fn + tn;
    const acc = total > 0 ? (tp + tn) / total : 0;
    const prec = (tp + fp) > 0 ? tp / (tp + fp) : null;
    const rec = (tp + fn) > 0 ? tp / (tp + fn) : null;
    const f1 = (prec !== null && rec !== null && (prec + rec) > 0)
      ? (2 * prec * rec) / (prec + rec)
      : 0;

    document.getElementById('cm-acc').textContent = `${(acc * 100).toFixed(1)}%`;
    document.getElementById('cm-prec').textContent = prec === null ? 'N/A' : `${(prec * 100).toFixed(1)}%`;
    document.getElementById('cm-rec').textContent = rec === null ? 'N/A' : `${(rec * 100).toFixed(1)}%`;
    document.getElementById('cm-f1').textContent = `${(f1 * 100).toFixed(1)}%`;

    const verdictEl = document.getElementById('cm-verdict');
    const posRate = total > 0 ? ((tp + fn) / total) * 100 : 0;
    if (acc >= 0.9 && (rec === null || rec < 0.5)) {
      verdictEl.innerHTML = `<strong>Cảnh báo Bẫy Accuracy:</strong> Dữ liệu lệch (tỷ lệ dương tính chỉ ${posRate.toFixed(1)}%). Accuracy đạt <strong>${(acc * 100).toFixed(1)}%</strong> nghe rất cao nhưng Recall chỉ <strong>${rec === null ? '0%' : (rec * 100).toFixed(1) + '%'}</strong> — mô hình đang bỏ sót quá nhiều ca thật!`;
    } else if (rec !== null && prec !== null && rec >= 0.9 && prec < 0.75) {
      verdictEl.innerHTML = `<strong>Cấu hình ưu tiên Recall (${(rec * 100).toFixed(1)}%):</strong> Rất ít bỏ sót ca thật (FN = ${fn}), nhưng có ${fp} ca báo nhầm. Phù hợp bài toán <em>tầm soát bệnh, phát hiện gian lận ngân hàng</em> có bước kiểm tra lại.`;
    } else if (prec !== null && rec !== null && prec >= 0.95 && rec < 0.85) {
      verdictEl.innerHTML = `<strong>Cấu hình ưu tiên Precision (${(prec * 100).toFixed(1)}%):</strong> Rất hiếm khi báo nhầm (FP = ${fp}). Phù hợp bài toán <em>tự động khóa tài khoản spam, lọc email quan trọng</em> nơi phạt oan gây tổn hại trải nghiệm lớn.`;
    } else {
      verdictEl.innerHTML = `Tổng số mẫu: <strong>${total}</strong> (tỷ lệ lớp dương tính ${posRate.toFixed(1)}%). Khi trả lời tự luận Module C, hãy gắn sự đánh đổi Precision vs Recall trực tiếp với chi phí thực tế của FP và FN.`;
    }
  }

  function applyCmPreset(name) {
    const presets = {
      'fraud-dumb': [0, 0, 10, 990],
      'cancer-recall': [95, 45, 5, 855],
      'spam-precision': [78, 2, 22, 898]
    };
    const vals = presets[name];
    if (!vals) return;
    const ids = ['cm-tp', 'cm-fp', 'cm-fn', 'cm-tn'];
    ids.forEach((id, idx) => {
      document.getElementById(id).value = vals[idx];
      const rangeEl = document.getElementById(`${id}-range`);
      rangeEl.value = Math.min(Number(rangeEl.max), vals[idx]);
    });
    updateConfusionMatrixLab();
  }

  // Interactive Lab 2: Decision Helper
  function updateDecisionHelper() {
    const rules = document.getElementById('dec-rules').checked;
    const fresh = document.getElementById('dec-fresh').checked;
    const style = document.getElementById('dec-style').checked;
    const lowcost = document.getElementById('dec-lowcost').checked;
    const out = document.getElementById('decision-output');

    if (rules) {
      out.innerHTML = '<strong>Khuyến nghị: Rule-based / SQL / Logic truyền thống (KHÔNG cần AI).</strong> Quy tắc đã rõ ràng thì dùng phần mềm chuẩn cho độ chính xác 100%, độ trễ mili-giây và chi phí gần bằng 0. Dùng AI vào đây là bẫy "công nghệ dẫn đường".';
    } else if (fresh && style) {
      out.innerHTML = '<strong>Khuyến nghị: Kết hợp RAG + Prompt Engineering (chỉ cân nhắc Fine-tuning sau khi có dữ liệu thực tế).</strong> Dùng RAG để nạp tài liệu mới liên tục và trích dẫn nguồn; dùng Few-shot Prompting hoặc Structured Output để giữ định dạng trước khi tốn chi phí Fine-tuning.';
    } else if (fresh) {
      out.innerHTML = '<strong>Khuyến nghị: RAG (Retrieval-Augmented Generation).</strong> Không dùng Fine-tuning cho kho tri thức thay đổi liên tục vì tốn kém khi cập nhật và dễ bị ảo giác. RAG cho phép cập nhật tài liệu tức thì và trích dẫn đúng điều khoản nguồn.';
    } else if (style && !lowcost) {
      out.innerHTML = '<strong>Khuyến nghị: Fine-tuning (sau khi đã thử Prompting nhưng chưa đạt độ ổn định).</strong> Phù hợp khi cần dạy văn phong đặc thù, định dạng đầu ra nghiêm ngặt hoặc tối ưu độ trễ/chi phí bằng mô hình nhỏ chuyên biệt.';
    } else {
      out.innerHTML = '<strong>Khuyến nghị: Prompt Engineering (Zero-shot / Few-shot) + Đánh giá trên tập test mẫu.</strong> Ở giai đoạn MVP, đây là cách nhanh và rẻ nhất để kiểm chứng bài toán người dùng trước khi đầu tư xây RAG hoặc Fine-tuning.';
    }
  }

  // Interactive Lab 3: 2x2 Matrix & Eigenvalues Analyzer
  function fmtNum(n) {
    if (Math.abs(n) < 1e-9) return '0';
    const rounded = Math.round(n * 1000) / 1000;
    return String(rounded);
  }

  function updateMatrixLab() {
    const a = Number(document.getElementById('mat-a').value) || 0;
    const b = Number(document.getElementById('mat-b').value) || 0;
    const c = Number(document.getElementById('mat-c').value) || 0;
    const d = Number(document.getElementById('mat-d').value) || 0;

    const det = a * d - b * c;
    const trace = a + d;
    let rank = 2;
    if (Math.abs(det) < 1e-9) {
      rank = (a === 0 && b === 0 && c === 0 && d === 0) ? 0 : 1;
    }

    document.getElementById('mat-det').textContent = fmtNum(det);
    document.getElementById('mat-trace-rank').textContent = `${fmtNum(trace)} / r=${rank}`;

    const invEl = document.getElementById('mat-inv');
    if (Math.abs(det) < 1e-9) {
      invEl.textContent = 'Không tồn tại';
    } else {
      invEl.textContent = `[[${fmtNum(d / det)}, ${fmtNum(-b / det)}], [${fmtNum(-c / det)}, ${fmtNum(a / det)}]]`;
    }

    const disc = trace * trace - 4 * det;
    const eigenEl = document.getElementById('mat-eigen');
    const verdictEl = document.getElementById('mat-verdict');
    const isSym = Math.abs(b - c) < 1e-9;

    if (disc >= -1e-9) {
      const sq = Math.sqrt(Math.max(0, disc));
      const l1 = (trace + sq) / 2;
      const l2 = (trace - sq) / 2;
      eigenEl.textContent = `λ₁=${fmtNum(l1)}, λ₂=${fmtNum(l2)}`;

      if (Math.abs(det) < 1e-9) {
        verdictEl.innerHTML = `<strong>Ma trận suy biến (Singular):</strong> det(A) = 0, rank = ${rank} &lt; 2 và có trị riêng λ = 0 nên <strong>KHÔNG khả nghịch</strong>. Hai hàng/cột phụ thuộc tuyến tính — trong hồi quy tuyến tính cần thêm Ridge (+ λI).`;
      } else if (isSym && l1 > 0 && l2 > 0) {
        verdictEl.innerHTML = `<strong>Ma trận đối xứng xác định dương (PD):</strong> Mọi trị riêng đều dương (${fmtNum(l1)}, ${fmtNum(l2)}). Nếu đây là ma trận Hessian tại điểm dừng ∇f = 0 thì điểm đó là <strong>cực tiểu cục bộ (hàm lồi)</strong>.`;
      } else if (isSym && l1 < 0 && l2 < 0) {
        verdictEl.innerHTML = `<strong>Ma trận đối xứng xác định âm (ND):</strong> Mọi trị riêng đều âm (${fmtNum(l1)}, ${fmtNum(l2)}). Nếu là Hessian tại điểm dừng thì đó là <strong>cực đại cục bộ</strong>.`;
      } else if (isSym && l1 * l2 < 0) {
        verdictEl.innerHTML = `<strong>Ma trận đối xứng không xác định:</strong> Có 1 trị riêng dương (${fmtNum(l1)}) và 1 trị riêng âm (${fmtNum(l2)}). Nếu đây là Hessian tại điểm dừng ∇f = 0 thì điểm đó là <strong>điểm yên ngựa (Saddle Point)</strong>.`;
      } else {
        verdictEl.innerHTML = `<strong>Ma trận khả nghịch đầy hạng (rank = 2):</strong> det(A) = ${fmtNum(det)} ≠ 0. Kiểm tra nhanh: λ₁ + λ₂ = ${fmtNum(l1 + l2)} = trace(A) và λ₁ · λ₂ = ${fmtNum(l1 * l2)} = det(A).`;
      }
    } else {
      const re = trace / 2;
      const im = Math.sqrt(-disc) / 2;
      eigenEl.textContent = `${fmtNum(re)} ± ${fmtNum(im)}i`;
      verdictEl.innerHTML = `<strong>Ma trận khả nghịch (rank = 2, det = ${fmtNum(det)}) nhưng có trị riêng phức:</strong> Ma trận không đối xứng này chứa thành phần phép xoay trong mặt phẳng nên không có vector riêng thực.`;
    }
  }

  function applyMatrixPreset(name) {
    const presets = {
      eigen: [4, 1, 2, 3],
      singular: [2, 4, 3, 6],
      pd: [5, 2, 2, 2],
      saddle: [4, 0, 0, -2]
    };
    const vals = presets[name];
    if (!vals) return;
    ['mat-a', 'mat-b', 'mat-c', 'mat-d'].forEach((id, idx) => {
      document.getElementById(id).value = vals[idx];
    });
    updateMatrixLab();
  }

  // ==================== VIEW 3: PRACTICE ====================
  const MATRIX_IDS = new Set([
    'A04', 'A05', 'A17', 'A18', 'A19', 'A20', 'A21', 'A22', 'A23', 'A24',
    'VA04', 'VA07', 'M01', 'M02', 'M03', 'M04', 'M05', 'M06',
    'MA01', 'MA02', 'MA03', 'MA04', 'MA05', 'MA06', 'MA07', 'MA08', 'MA09', 'MA10', 'MA11', 'MA12'
  ]);
  const PROB_IDS = new Set([
    'A01', 'A10', 'A11', 'A28', 'A30', 'VA01', 'VA06',
    'P01', 'P02', 'P03', 'P04', 'P05', 'P06',
    'PA01', 'PA02', 'PA03', 'PA04', 'PA05', 'PA06', 'PA07', 'PA08', 'PA09', 'PA10'
  ]);
  const CALC_IDS = new Set([
    'A06', 'A07', 'A25', 'A26', 'A27', 'A28', 'A29', 'A30',
    'CA01', 'CA02', 'CA03', 'CA04',
    'CALC01', 'CALC02', 'CALC03', 'CALC04', 'CALC05', 'CALC06', 'CALC07', 'CALC08',
    'CALC09', 'CALC10', 'CALC11', 'CALC12', 'CALC13', 'CALC14', 'CALC15', 'CALC16'
  ]);
  const ML_BASIC_IDS = new Set([
    'C01', 'C02', 'C03', 'C04', 'C05', 'C06', 'C07',
    'ML01', 'ML02', 'ML03', 'ML04', 'ML05', 'ML06', 'ML07',
    'MLA01', 'MLA02', 'MLA03', 'MLA04', 'MLA05', 'MLA06', 'MLA07', 'MLA08',
    'MLT01', 'MLT02', 'MLT03', 'MLT04', 'MLT05'
  ]);
  const NUMPY_IDS = new Set([
    'B06', 'B07', 'BA01', 'BA02', 'BA03',
    'NP01', 'NP02', 'NP03', 'NP04', 'NP05',
    'BT01', 'BT02', 'BT03', 'BT04', 'BT05', 'BT10'
  ]);
  const CODE_TRACE_IDS = new Set([
    'B06', 'B08', 'B09', 'B12', 'B15', 'VB02', 'VB04',
    'BA01', 'BA03', 'BA13', 'NP01', 'NP02', 'NP03', 'NP04',
    'BT01', 'BT02', 'BT03', 'BT04', 'BT05', 'BT06', 'BT07', 'BT08', 'BT09', 'BT10'
  ]);
  const AI_LOGIC_IDS = new Set([
    'DL01', 'DL02', 'DL03', 'DL04', 'DL05', 'VD08', 'DA03'
  ]);
  const CORE_3_IDS = new Set([...MATRIX_IDS, ...PROB_IDS, ...ML_BASIC_IDS]);

  function getPracticeList() {
    const ids = ui.practiceOrder.filter((id) => {
      const q = QUESTIONS_BY_ID[id];
      if (!q) return false;
      if (ui.practiceModule !== 'ALL' && q.module !== ui.practiceModule) return false;
      if (ui.practiceTopic === 'VIN_SFIA') {
        if (q.source !== 'vin-sfia') return false;
      } else if (ui.practiceTopic === 'CORE_3') {
        if (!CORE_3_IDS.has(q.id)) return false;
      } else if (ui.practiceTopic === 'CORE_MATRIX') {
        if (!MATRIX_IDS.has(q.id)) return false;
      } else if (ui.practiceTopic === 'CORE_PROB') {
        if (!PROB_IDS.has(q.id)) return false;
      } else if (ui.practiceTopic === 'CORE_CALC') {
        if (!CALC_IDS.has(q.id)) return false;
      } else if (ui.practiceTopic === 'CORE_ML') {
        if (!ML_BASIC_IDS.has(q.id)) return false;
      } else if (ui.practiceTopic === 'CORE_NUMPY') {
        if (!NUMPY_IDS.has(q.id)) return false;
      } else if (ui.practiceTopic === 'CORE_CODE') {
        if (!CODE_TRACE_IDS.has(q.id)) return false;
      } else if (ui.practiceTopic === 'CORE_LOGIC') {
        if (!AI_LOGIC_IDS.has(q.id)) return false;
      } else if (ui.practiceTopic !== 'ALL' && q.topic !== ui.practiceTopic) {
        return false;
      }
      const ans = state.answers[id];
      if (ui.practiceStatus === 'unanswered') return !ans;
      if (ui.practiceStatus === 'wrong') return ans && !ans.isCorrect;
      if (ui.practiceStatus === 'flagged') return !!state.flagged[id];
      return true;
    });
    return ids.map((id) => QUESTIONS_BY_ID[id]);
  }

  function renderPractice() {
    // Module filter buttons
    const modRail = document.getElementById('practice-module-filters');
    const allCount = ALL_QUESTIONS.length;
    const modButtons = [
      { id: 'ALL', label: 'Tất cả 4 Module', count: allCount },
      ...MODULES.map((m) => ({
        id: m.id,
        label: `${m.code}: ${m.shortTitle}`,
        count: ALL_QUESTIONS.filter((q) => q.module === m.id).length
      }))
    ];

    modRail.innerHTML = modButtons.map((b) => `
      <button class="rail-item ${ui.practiceModule === b.id ? 'is-active' : ''}" data-pm="${b.id}">
        <span class="rail-item-left">${b.id !== 'ALL' ? `<span class="mod-dot ${modClass(b.id)}"></span>` : ''}<span>${escapeHtml(b.label)}</span></span>
        <span class="rail-count mono">${b.count}</span>
      </button>
    `).join('');

    modRail.querySelectorAll('[data-pm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.practiceModule = btn.dataset.pm;
        ui.practiceTopic = 'ALL';
        ui.practiceIndex = 0;
        renderPractice();
      });
    });

    // Populate topic dropdown for active module
    const topicSelect = document.getElementById('practice-topic-filter');
    const scopeQs = ui.practiceModule === 'ALL'
      ? ALL_QUESTIONS
      : ALL_QUESTIONS.filter((q) => q.module === ui.practiceModule);
    const uniqueTopics = [...new Set(scopeQs.map((q) => q.topic))];
    const vinCountInScope = scopeQs.filter((q) => q.source === 'vin-sfia').length;
    const matrixCount = scopeQs.filter((q) => MATRIX_IDS.has(q.id)).length;
    const probCount = scopeQs.filter((q) => PROB_IDS.has(q.id)).length;
    const calcCount = scopeQs.filter((q) => CALC_IDS.has(q.id)).length;
    const mlCount = scopeQs.filter((q) => ML_BASIC_IDS.has(q.id)).length;
    const numpyCount = scopeQs.filter((q) => NUMPY_IDS.has(q.id)).length;
    const codeCount = scopeQs.filter((q) => CODE_TRACE_IDS.has(q.id)).length;
    const logicCount = scopeQs.filter((q) => AI_LOGIC_IDS.has(q.id)).length;
    const core3Count = scopeQs.filter((q) => CORE_3_IDS.has(q.id)).length;
    topicSelect.innerHTML = `
      <option value="ALL">Tất cả chuyên đề (${scopeQs.length})</option>
      ${ui.practiceModule === 'ALL' ? `<option value="CORE_3">3 mảng cốt lõi: Ma trận + Xác suất + ML (${core3Count} câu)</option>` : ''}
      ${matrixCount > 0 ? `<option value="CORE_MATRIX">Tính toán Ma trận (${matrixCount} câu)</option>` : ''}
      ${probCount > 0 ? `<option value="CORE_PROB">Xác suất cho AI (${probCount} câu)</option>` : ''}
      ${calcCount > 0 ? `<option value="CORE_CALC">Đạo hàm &amp; Tích phân (${calcCount} câu)</option>` : ''}
      ${numpyCount > 0 ? `<option value="CORE_NUMPY">NumPy cho AI (${numpyCount} câu)</option>` : ''}
      ${codeCount > 0 ? `<option value="CORE_CODE">Trace Code Python / NumPy / Pandas (${codeCount} câu)</option>` : ''}
      ${mlCount > 0 ? `<option value="CORE_ML">Thuật toán ML cơ bản (${mlCount} câu)</option>` : ''}
      ${logicCount > 0 ? `<option value="CORE_LOGIC">Tư duy Logic &amp; Phản biện AI (${logicCount} câu)</option>` : ''}
      ${vinCountInScope > 0 ? `<option value="VIN_SFIA">Bộ sát đề VinUni SFIA (${vinCountInScope} câu)</option>` : ''}
      ${uniqueTopics.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('')}
    `;
    topicSelect.value = ui.practiceTopic;

    // Status filter buttons
    document.querySelectorAll('#practice-status-filters [data-status]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.status === ui.practiceStatus);
    });

    const list = getPracticeList();
    const grid = document.getElementById('practice-q-grid');
    const stage = document.getElementById('practice-stage');

    if (list.length === 0) {
      grid.innerHTML = '<span class="muted small-note grid-full">Không có câu khớp bộ lọc.</span>';
      stage.innerHTML = `
        <div class="empty-state">
          <p>Không có câu hỏi nào thuộc bộ lọc hiện tại.</p>
          <button class="btn btn-secondary" id="practice-reset-filter">Xem lại tất cả câu hỏi</button>
        </div>
      `;
      document.getElementById('practice-reset-filter').addEventListener('click', () => {
        ui.practiceStatus = 'all';
        ui.practiceTopic = 'ALL';
        ui.practiceIndex = 0;
        renderPractice();
      });
      return;
    }

    if (ui.practiceIndex >= list.length) ui.practiceIndex = list.length - 1;
    if (ui.practiceIndex < 0) ui.practiceIndex = 0;

    const currentQ = list[ui.practiceIndex];

    // Mini grid
    grid.innerHTML = list.map((q, idx) => {
      const rec = state.answers[q.id];
      const classes = ['q-dot'];
      if (idx === ui.practiceIndex) classes.push('is-current');
      if (rec) classes.push(rec.isCorrect ? 'is-correct' : 'is-wrong');
      if (state.flagged[q.id]) classes.push('is-flagged');
      return `<button class="${classes.join(' ')}" data-qidx="${idx}" title="Câu ${idx + 1} (${q.id})">${idx + 1}</button>`;
    }).join('');

    grid.querySelectorAll('[data-qidx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.practiceIndex = Number(btn.dataset.qidx);
        renderPractice();
      });
    });

    // Current question sheet
    const rec = ui.practiceRetrying[currentQ.id] ? null : state.answers[currentQ.id];
    const isFlagged = !!state.flagged[currentQ.id];
    const letters = ['A', 'B', 'C', 'D'];

    const progressPct = Math.round(((ui.practiceIndex + 1) / list.length) * 100);
    stage.innerHTML = `
      <div class="sheet-top-progress" aria-hidden="true"><span style="width:${progressPct}%"></span></div>
      <div class="q-header">
        <div class="q-badges">
          <span class="pill pill-cobalt">Câu ${ui.practiceIndex + 1} / ${list.length}</span>
          <span class="pill pill-${modClass(currentQ.module)}">Module ${currentQ.module}</span>
          ${currentQ.source === 'vin-sfia' ? '<span class="pill pill-amber">Sát đề Vin SFIA</span>' : ''}
          <span class="pill">${escapeHtml(currentQ.topic)}</span>
          <span class="pill">${escapeHtml(currentQ.difficulty)}</span>
        </div>
        <button class="btn btn-ghost btn-sm" id="q-flag-btn">
          ${isFlagged ? 'Đã gắn cờ ôn lại' : 'Gắn cờ câu này (F)'}
        </button>
      </div>

      <div class="q-body">
        <div class="q-prompt">${formatInlineCode(currentQ.question)}</div>
        ${currentQ.code ? `<pre class="code-block"><code>${escapeHtml(currentQ.code)}</code></pre>` : ''}

        <div class="options-list">
          ${currentQ.options.map((opt, idx) => {
            const cls = ['option-btn'];
            if (rec) {
              if (idx === currentQ.answer) cls.push('is-correct');
              else if (idx === rec.selected && !rec.isCorrect) cls.push('is-wrong');
            }
            return `
              <button class="${cls.join(' ')}" data-opt="${idx}" ${rec ? 'disabled' : ''}>
                <span class="option-key">${letters[idx]}</span>
                <span>${formatInlineCode(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${rec ? `
          <div class="explanation-box ${rec.isCorrect ? 'is-pass' : 'is-fail'}">
            <div class="explanation-title">
              ${rec.isCorrect
                ? `Chính xác — Đáp án ${letters[currentQ.answer]}`
                : `Chưa đúng — Đáp án đúng là ${letters[currentQ.answer]}`}
            </div>
            <p>${formatInlineCode(currentQ.explanation)}</p>
          </div>
        ` : ''}
      </div>

      <div class="q-footer">
        <div class="inline-controls">
          <button class="btn btn-secondary" id="q-prev-btn" ${ui.practiceIndex === 0 ? 'disabled' : ''}>Câu trước</button>
          ${rec ? '<button class="btn btn-ghost" id="q-retry-btn">Làm lại câu này</button>' : ''}
        </div>
        <span class="shortcut-hint">Phím tắt: 1-4 chọn đáp án, F gắn cờ, mũi tên chuyển câu</span>
        <button class="btn btn-primary" id="q-next-btn" ${ui.practiceIndex === list.length - 1 ? 'disabled' : ''}>Câu tiếp theo</button>
      </div>
    `;

    stage.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = Number(btn.dataset.opt);
        selectPracticeAnswer(currentQ, chosen);
      });
    });

    document.getElementById('q-flag-btn').addEventListener('click', () => {
      state.flagged[currentQ.id] = !state.flagged[currentQ.id];
      saveState();
      renderPractice();
    });

    document.getElementById('q-prev-btn').addEventListener('click', () => {
      if (ui.practiceIndex > 0) {
        ui.practiceIndex -= 1;
        renderPractice();
      }
    });

    document.getElementById('q-next-btn').addEventListener('click', () => {
      if (ui.practiceIndex < list.length - 1) {
        ui.practiceIndex += 1;
        renderPractice();
      }
    });

    const retryBtn = document.getElementById('q-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        ui.practiceRetrying[currentQ.id] = true;
        renderPractice();
      });
    }
  }

  function selectPracticeAnswer(question, optionIdx) {
    delete ui.practiceRetrying[question.id];
    state.answers[question.id] = {
      selected: optionIdx,
      isCorrect: optionIdx === question.answer
    };
    saveState();
    renderPractice();
  }

  // ==================== VIEW 4: SHORT ANSWERS & CASE STUDY STUDIO ====================
  function parseScalarToken(str) {
    let s = String(str || '').trim().toLowerCase();
    if (!s) return null;
    s = s.replace(/[−–—]/g, '-').replace(/\s+/g, '');
    // Strip leading variable assignment like "x=", "k=", "m=", "w=", "c=", "det=", "i="
    s = s.replace(/^[a-zλ_][a-z0-9_']*=/i, '');
    s = s.replace(/,/g, '.');
    if (s.endsWith('%')) {
      const num = Number(s.slice(0, -1));
      return Number.isFinite(num) ? num / 100 : null;
    }
    if (/^-?\d+(?:\.\d+)?\/-?\d+(?:\.\d+)?$/.test(s)) {
      const [a, b] = s.split('/').map(Number);
      return b !== 0 && Number.isFinite(a) && Number.isFinite(b) ? a / b : null;
    }
    const num = Number(s);
    return Number.isFinite(num) ? num : null;
  }

  function parseSequenceToken(str) {
    let s = String(str || '').trim().toLowerCase();
    if (!s) return null;
    s = s.replace(/[−–—]/g, '-');
    s = s.replace(/^[a-z_][a-z0-9_]*\s*=\s*/i, '');
    const stripped = s.replace(/^[\[\(\s]+|[\]\)\s]+$/g, '');
    if (!stripped) return null;
    const parts = stripped.split(/[\s,;x×]+/).filter(Boolean);
    if (parts.length === 0) return null;
    const nums = parts.map((p) => Number(p));
    if (nums.some((n) => !Number.isFinite(n))) return null;
    return nums;
  }

  function checkShortAnswer(rawInput, item) {
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) return false;
    const normRaw = trimmed.toLowerCase().replace(/[−–—]/g, '-').replace(/\s+/g, ' ');
    if ((item.accepted || []).some((a) => a.toLowerCase().replace(/\s+/g, ' ') === normRaw)) {
      return true;
    }
    if (item.answerType === 'number' && typeof item.numericValue === 'number') {
      const parsed = parseScalarToken(trimmed);
      if (parsed !== null && Math.abs(parsed - item.numericValue) <= 1e-6) {
        return true;
      }
    }
    if (item.answerType === 'sequence' && Array.isArray(item.seqValues)) {
      const seq = parseSequenceToken(trimmed);
      if (seq && seq.length === item.seqValues.length) {
        return seq.every((v, idx) => Math.abs(v - item.seqValues[idx]) <= 1e-6);
      }
    }
    return false;
  }

  function getFilteredShortAnswers() {
    if (ui.shortCat === 'all') return SHORT_ANSWERS;
    return SHORT_ANSWERS.filter((s) => s.cat === ui.shortCat);
  }

  function stopCaseTimer() {
    if (ui.caseTimerHandle) {
      clearInterval(ui.caseTimerHandle);
      ui.caseTimerHandle = null;
    }
    ui.caseTimerRunning = false;
  }

  function buildCaseGlossaryHtml(caseObj, showFullLink = true) {
    const keys = caseObj.glossaryKeys || [];
    const items = keys.map((k) => GLOSSARY_BY_KEY[k]).filter(Boolean);
    if (items.length === 0) return '';
    return `
      <div class="case-glossary-box">
        <div class="case-glossary-head">
          <h4>Giải thích tất cả từ viết tắt &amp; thuật ngữ trong bài này (${items.length} từ)</h4>
          ${showFullLink ? `<button class="btn btn-ghost btn-sm" type="button" data-open-full-glossary="1">Mở toàn bộ ${GLOSSARY.length} từ viết tắt ở 1 chỗ</button>` : ''}
        </div>
        <div class="glossary-grid">
          ${items.map((g) => `
            <div class="glossary-card">
              <div class="glossary-card-top">
                <span class="glossary-abbr">${escapeHtml(g.key)}</span>
                <span class="glossary-full">${escapeHtml(g.full)}</span>
              </div>
              <p class="glossary-meaning">${escapeHtml(g.meaning)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderCases() {
    document.querySelectorAll('#cases-mode-tabs [data-cases-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.casesMode === ui.casesMode);
    });
    const isShort = ui.casesMode === 'short';
    const isEssay = ui.casesMode === 'essay';
    const isGlossary = ui.casesMode === 'glossary';
    const shortFilterEl = document.getElementById('short-filter-block');
    const shortGridEl = document.getElementById('short-grid-block');
    const essayListEl = document.getElementById('essay-list-block');
    const glossaryFilterEl = document.getElementById('glossary-filter-block');
    if (shortFilterEl) shortFilterEl.hidden = !isShort;
    if (shortGridEl) shortGridEl.hidden = !isShort;
    if (essayListEl) essayListEl.hidden = !isEssay;
    if (glossaryFilterEl) glossaryFilterEl.hidden = !isGlossary;

    if (isShort) {
      stopCaseTimer();
      renderShortAnswers();
    } else if (isGlossary) {
      stopCaseTimer();
      renderGlossaryDirectory();
    } else {
      renderEssayCases();
    }
  }

  function renderGlossaryDirectory() {
    document.querySelectorAll('#glossary-group-filters [data-gloss-group]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.glossGroup === ui.glossaryGroup);
    });

    const q = (ui.glossaryQuery || '').trim().toLowerCase();
    const filtered = GLOSSARY.filter((g) => {
      if (ui.glossaryGroup !== 'all' && g.group !== ui.glossaryGroup) return false;
      if (!q) return true;
      return (
        g.key.toLowerCase().includes(q) ||
        g.full.toLowerCase().includes(q) ||
        g.meaning.toLowerCase().includes(q)
      );
    });

    const groupsOrder = [
      { id: 'rag', label: '1. RAG & Mô hình ngôn ngữ (LLM)' },
      { id: 'deploy', label: '2. Triển khai & Tốc độ (Deployment)' },
      { id: 'train', label: '3. Fine-tune & Huấn luyện AI' },
      { id: 'metrics', label: '4. Chỉ số đo & Tư duy sản phẩm AI' },
      { id: 'sec', label: '5. Bảo mật, Công bằng & Nghiệp vụ' }
    ];

    const groupsHtml = groupsOrder
      .map((grp) => {
        const items = filtered.filter((g) => g.group === grp.id);
        if (items.length === 0) return '';
        return `
          <div class="glossary-group-block">
            <h3 class="glossary-group-title">${escapeHtml(grp.label)} (${items.length} từ)</h3>
            <div class="glossary-grid">
              ${items.map((g) => `
                <div class="glossary-card">
                  <div class="glossary-card-top">
                    <span class="glossary-abbr">${escapeHtml(g.key)}</span>
                    <span class="glossary-full">${escapeHtml(g.full)}</span>
                  </div>
                  <p class="glossary-meaning">${escapeHtml(g.meaning)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      })
      .join('');

    const stage = document.getElementById('case-stage');
    stage.innerHTML = `
      <div class="sheet-head">
        <div>
          <span class="module-tag">Gom toàn bộ ${GLOSSARY.length} từ viết tắt vào 1 chỗ</span>
          <h1>Từ điển viết tắt &amp; Thuật ngữ AI cho phần tự luận</h1>
          <p class="muted">Giải thích ngắn gọn bằng tiếng Việt đời thường cho toàn bộ từ viết tắt xuất hiện trong 13 đề tự luận. Gõ từ khóa để tra nhanh hoặc đọc lướt theo 5 nhóm.</p>
        </div>
        <button class="btn btn-secondary btn-sm" type="button" id="glossary-back-essay">Quay lại 13 đề tình huống</button>
      </div>

      <div class="glossary-search-bar">
        <input
          type="text"
          class="glossary-search-input"
          id="glossary-search-input"
          value="${escapeHtml(ui.glossaryQuery)}"
          placeholder="Gõ từ viết tắt cần tra (VD: RAG, TTFT, LoRA, PII, P95, HITL, MVP...)"
          aria-label="Tìm kiếm từ viết tắt"
        />
        ${ui.glossaryQuery ? '<button class="btn btn-ghost btn-sm" type="button" id="glossary-clear-search">Xóa lọc</button>' : ''}
      </div>

      <div id="glossary-results-host">
        ${groupsHtml || '<div class="empty-state"><p>Không tìm thấy từ viết tắt nào khớp với từ khóa vừa gõ.</p></div>'}
      </div>
    `;

    const searchInput = document.getElementById('glossary-search-input');
    searchInput.addEventListener('input', (e) => {
      ui.glossaryQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderGlossaryDirectory();
      const el = document.getElementById('glossary-search-input');
      if (el) {
        el.focus();
        el.setSelectionRange(pos, pos);
      }
    });

    const clearBtn = document.getElementById('glossary-clear-search');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        ui.glossaryQuery = '';
        renderGlossaryDirectory();
      });
    }

    document.getElementById('glossary-back-essay').addEventListener('click', () => {
      ui.casesMode = 'essay';
      renderCases();
    });
  }

  function renderShortAnswers() {
    document.querySelectorAll('#short-cat-filters [data-short-cat]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.shortCat === ui.shortCat);
    });

    const totalCorrect = SHORT_ANSWERS.filter((s) => state.shortAnswers[s.id]?.isCorrect).length;
    const progEl = document.getElementById('short-progress-mini');
    if (progEl) progEl.textContent = `${totalCorrect}/${SHORT_ANSWERS.length} đúng`;

    const list = getFilteredShortAnswers();
    if (ui.shortIndex >= list.length) ui.shortIndex = list.length - 1;
    if (ui.shortIndex < 0) ui.shortIndex = 0;

    const grid = document.getElementById('short-q-grid');
    grid.innerHTML = list.map((s, idx) => {
      const rec = state.shortAnswers[s.id];
      const cls = ['q-dot'];
      if (idx === ui.shortIndex) cls.push('is-current');
      if (rec) {
        if (rec.isCorrect) cls.push('is-correct');
        else if (rec.input || rec.revealed) cls.push('is-wrong');
      }
      return `<button class="${cls.join(' ')}" data-sa-idx="${idx}" title="Câu ${idx + 1} (${s.id})">${idx + 1}</button>`;
    }).join('');

    grid.querySelectorAll('[data-sa-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.shortIndex = Number(btn.dataset.saIdx);
        renderShortAnswers();
      });
    });

    const item = list[ui.shortIndex];
    const rec = state.shortAnswers[item.id] || null;
    const stage = document.getElementById('case-stage');
    const progressPct = Math.round(((ui.shortIndex + 1) / list.length) * 100);
    const inputCls = ['short-answer-input'];
    if (rec && !rec.revealed) {
      inputCls.push(rec.isCorrect ? 'is-correct' : 'is-wrong');
    }

    stage.innerHTML = `
      <div class="sheet-top-progress" aria-hidden="true"><span style="width:${progressPct}%"></span></div>
      <div class="short-tip-banner">
        <strong>Đúng dạng tự luận ngắn trong đề thi thật VinUni:</strong> Không có phương án A/B/C/D — tự nhẩm ra giấy rồi gõ kết quả vào ô. Máy tự chấm thông minh (chấp nhận cả <code>0.5</code>, <code>0,5</code>, <code>1/2</code>, <code>50%</code> hay <code>[5, 5, 8]</code>, <code>[5 5 8]</code>).
      </div>

      <div class="q-header">
        <div class="q-badges">
          <span class="pill pill-cobalt">Câu ${ui.shortIndex + 1} / ${list.length}</span>
          <span class="pill pill-amber">${escapeHtml(item.catLabel)}</span>
          <span class="pill pill-${modClass(item.module)}">Module ${item.module}</span>
          <span class="pill">${escapeHtml(item.topic)}</span>
        </div>
        <span class="mono muted" style="font-size:0.82rem;">${item.id}</span>
      </div>

      <div class="q-body">
        <div class="q-prompt">${formatInlineCode(item.question)}</div>
        ${item.code ? `<pre class="code-block"><code>${escapeHtml(item.code)}</code></pre>` : ''}

        <form class="short-answer-form" id="short-answer-form" autocomplete="off">
          <div class="short-input-row">
            <input
              type="text"
              class="${inputCls.join(' ')}"
              id="short-answer-input"
              value="${escapeHtml(rec?.input || '')}"
              placeholder="${escapeHtml(item.placeholder || 'Nhập đáp án của bạn...')}"
              aria-label="Nhập đáp án ngắn"
            />
            <button class="btn btn-primary" type="submit" id="short-check-btn">Kiểm tra đáp án</button>
          </div>
          <div class="short-answer-actions">
            <button class="btn btn-secondary btn-sm" type="button" id="short-reveal-btn">Xem đáp án &amp; cách tính</button>
            ${rec ? '<button class="btn btn-ghost btn-sm" type="button" id="short-clear-btn">Xóa làm lại</button>' : ''}
          </div>
        </form>

        ${rec ? `
          <div class="explanation-box ${rec.isCorrect ? 'is-pass' : 'is-fail'}">
            <div class="explanation-title">
              ${rec.isCorrect
                ? `Chính xác! Đáp án chuẩn: ${escapeHtml(item.displayAnswer)}`
                : (rec.revealed
                  ? `Đáp án chuẩn: ${escapeHtml(item.displayAnswer)}`
                  : `Chưa đúng (bạn nhập: "${escapeHtml(rec.input)}"). Hãy kiểm tra lại bước tính hoặc bấm "Xem đáp án & cách tính".`)}
            </div>
            ${(rec.isCorrect || rec.revealed) ? `<p>${formatInlineCode(item.explanation)}</p>` : ''}
          </div>
        ` : ''}
      </div>

      <div class="q-footer">
        <button class="btn btn-secondary" id="short-prev-btn" type="button" ${ui.shortIndex === 0 ? 'disabled' : ''}>Câu trước</button>
        <span class="shortcut-hint">Nhấn Enter để chấm ngay • Đã làm đúng ${totalCorrect}/${SHORT_ANSWERS.length} câu</span>
        <button class="btn btn-primary" id="short-next-btn" type="button" ${ui.shortIndex === list.length - 1 ? 'disabled' : ''}>Câu tiếp theo</button>
      </div>
    `;

    const inputEl = document.getElementById('short-answer-input');
    document.getElementById('short-answer-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = inputEl.value.trim();
      if (!val) {
        showToast('Bạn hãy gõ đáp án trước khi kiểm tra nhé');
        inputEl.focus();
        return;
      }
      const ok = checkShortAnswer(val, item);
      state.shortAnswers[item.id] = { input: val, isCorrect: ok, revealed: false };
      saveState();
      renderShortAnswers();
    });

    document.getElementById('short-reveal-btn').addEventListener('click', () => {
      const prev = state.shortAnswers[item.id];
      state.shortAnswers[item.id] = {
        input: inputEl.value.trim() || prev?.input || '',
        isCorrect: prev?.isCorrect || false,
        revealed: true
      };
      saveState();
      renderShortAnswers();
    });

    const clearBtn = document.getElementById('short-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        delete state.shortAnswers[item.id];
        saveState();
        renderShortAnswers();
        const freshInput = document.getElementById('short-answer-input');
        if (freshInput) freshInput.focus();
      });
    }

    document.getElementById('short-prev-btn').addEventListener('click', () => {
      if (ui.shortIndex > 0) {
        ui.shortIndex -= 1;
        renderShortAnswers();
      }
    });

    document.getElementById('short-next-btn').addEventListener('click', () => {
      if (ui.shortIndex < list.length - 1) {
        ui.shortIndex += 1;
        renderShortAnswers();
      }
    });
  }

  function renderEssayCases() {
    const nav = document.getElementById('case-nav-list');
    nav.innerHTML = CASES.map((c, idx) => {
      const score = getCaseScore(c.id);
      const draft = state.caseDrafts[c.id];
      const hasText = draft && countWords(draft.text) >= 15;
      const badge = score !== null
        ? `<span class="pill pill-pass">${score}/10</span>`
        : (hasText ? '<span class="pill pill-cobalt">Đã viết</span>' : (c.priority ? '<span class="pill pill-amber">Đề tủ</span>' : '<span class="muted">Chưa làm</span>'));
      return `
        <button class="case-nav-item ${c.priority ? 'is-priority' : ''} ${ui.caseId === c.id ? 'is-active' : ''}" data-case-id="${c.id}">
          <div class="case-nav-top">
            <span>Tình huống ${idx + 1} (Module ${c.module})</span>
            ${badge}
          </div>
          <span class="case-nav-title">${escapeHtml(c.title)}</span>
        </button>
      `;
    }).join('');

    nav.querySelectorAll('[data-case-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopCaseTimer();
        ui.caseId = btn.dataset.caseId;
        ui.caseTimerSec = 180;
        ui.caseShowModel = false;
        renderCases();
      });
    });

    const c = CASES_BY_ID[ui.caseId];
    if (!state.caseDrafts[c.id]) {
      state.caseDrafts[c.id] = { text: '', rubric: {} };
    }
    const draft = state.caseDrafts[c.id];
    const score = c.rubric.reduce((sum, r) => sum + (draft.rubric[r.id] ? r.points : 0), 0);
    const words = countWords(draft.text);

    const stage = document.getElementById('case-stage');
    stage.innerHTML = `
      <div class="sheet-head">
        <div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:6px;">
            <span class="module-tag" style="margin-bottom:0;">Module ${c.module} — ${escapeHtml(c.tag)}</span>
            ${c.priority ? '<span class="pill pill-amber">Đề tủ sát thi thật</span>' : ''}
          </div>
          <h1>${escapeHtml(c.title)}</h1>
        </div>
      </div>

      <div class="case-timer-bar">
        <div>
          <span class="muted" style="font-size:0.82rem; display:block;">Đồng hồ bấm giờ điền nhanh (đề 90 phút chỉ nên dành 2–3 phút/câu)</span>
          <span class="timer-display mono ${ui.caseTimerSec <= 45 ? 'is-urgent' : ''}" id="case-timer-val">${formatMMSS(ui.caseTimerSec)}</span>
        </div>
        <div class="inline-controls" style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" id="case-timer-toggle">${ui.caseTimerRunning ? 'Tạm dừng' : 'Bắt đầu bấm giờ'}</button>
          <button class="btn btn-secondary btn-sm" id="case-timer-reset">Đặt lại 03:00</button>
        </div>
      </div>

      <div class="case-prompt-box">
        <strong>Đề bài tình huống:</strong><br />
        ${escapeHtml(c.prompt)}
      </div>

      <div class="case-editor-head">
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <button class="btn btn-ghost btn-sm" id="case-toggle-hints">
            ${ui.caseShowHints ? 'Ẩn gợi ý ý chính' : 'Hiện gợi ý ý chính'}
          </button>
          <button class="btn btn-ghost btn-sm" id="case-insert-template">Chèn 4 gạch đầu dòng đi thi nhanh</button>
        </div>
        <span class="mono muted" style="font-size:0.82rem;" id="case-word-count">${words} từ (đi thi chỉ cần 60–90 từ)</span>
      </div>

      ${ui.caseShowHints ? `
        <div class="guided-hints">
          <strong>Gợi ý cấu trúc trả lời trúng ý:</strong>
          <ul>
            ${c.guidedHints.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      <textarea class="case-textarea" id="case-textarea" placeholder="Trình bày câu trả lời của bạn bằng các gạch đầu dòng ngắn gọn, rõ ràng...">${escapeHtml(draft.text)}</textarea>

      <div class="rubric-box">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
          <div>
            <h3>Bảng tự chấm điểm (Rubric 10 điểm)</h3>
            <p class="muted" style="font-size:0.84rem; margin-top:3px;">Sau khi viết xong, tự đối chiếu từng tiêu chí bên dưới xem bài của bạn đã chạm đủ ý ăn điểm chưa.</p>
          </div>
          <span class="pill ${score >= 8 ? 'pill-pass' : 'pill-cobalt'} mono" id="case-score-pill">${score} / 10 điểm</span>
        </div>
        <div class="rubric-list">
          ${c.rubric.map((r) => `
            <label class="rubric-item">
              <input type="checkbox" data-rubric-id="${r.id}" ${draft.rubric[r.id] ? 'checked' : ''} />
              <span><strong>(+${r.points}đ)</strong> ${escapeHtml(r.label)}</span>
            </label>
          `).join('')}
        </div>
      </div>

      <div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-secondary" id="case-toggle-model">
          ${ui.caseShowModel ? 'Ẩn bài mẫu điền nhanh' : 'Xem bài mẫu ngắn gọn đi thi (gõ 2 phút)'}
        </button>
      </div>

      ${ui.caseShowModel ? `
        ${c.quickAnswer ? `
          <div class="model-answer-box quick-answer-box">
            <div class="quick-answer-head">
              <strong>Bản điền nhanh trong phòng thi (4 gạch đầu dòng · gõ ~2 phút là đủ 10/10):</strong>
              <span class="pill pill-pass mono">${countWords(c.quickAnswer)} từ</span>
            </div>
            <div style="margin-top:8px;">${escapeHtml(c.quickAnswer)}</div>
          </div>
        ` : ''}
        <details class="model-detail-toggle">
          <summary class="link-btn">Mở xem bản giải thích chi tiết hơn (để hiểu sâu khi ôn)</summary>
          <div class="model-answer-box" style="margin-top:10px;">
            <strong>Bản giải thích đầy đủ:</strong>\n\n${escapeHtml(c.modelAnswer)}
          </div>
        </details>
        ${buildCaseGlossaryHtml(c, true)}
      ` : ''}
    `;

    // Bind events
    document.getElementById('case-timer-toggle').addEventListener('click', () => {
      if (ui.caseTimerRunning) {
        stopCaseTimer();
        renderCases();
      } else {
        ui.caseTimerRunning = true;
        ui.caseTimerHandle = setInterval(() => {
          if (ui.caseTimerSec > 0) {
            ui.caseTimerSec -= 1;
            const el = document.getElementById('case-timer-val');
            if (el) {
              el.textContent = formatMMSS(ui.caseTimerSec);
              el.classList.toggle('is-urgent', ui.caseTimerSec <= 60);
            }
          } else {
            stopCaseTimer();
            renderCases();
          }
        }, 1000);
        renderCases();
      }
    });

    document.getElementById('case-timer-reset').addEventListener('click', () => {
      stopCaseTimer();
      ui.caseTimerSec = 180;
      renderCases();
    });

    document.getElementById('case-toggle-hints').addEventListener('click', () => {
      ui.caseShowHints = !ui.caseShowHints;
      renderCases();
    });

    document.getElementById('case-insert-template').addEventListener('click', () => {
      const ta = document.getElementById('case-textarea');
      const tmpl = '• Chẩn đoán / Bài toán:\n• Giải pháp kỹ thuật:\n• Chỉ số đo (Metrics):\n• An toàn & Triển khai:';
      ta.value = ta.value.trim() ? `${ta.value.trim()}\n\n${tmpl}` : tmpl;
      state.caseDrafts[c.id].text = ta.value;
      saveState();
      document.getElementById('case-word-count').textContent = `${countWords(ta.value)} từ (đi thi chỉ cần 60–90 từ)`;
      showToast('Đã chèn 4 gạch đầu dòng đi thi nhanh');
    });

    document.getElementById('case-textarea').addEventListener('input', (e) => {
      state.caseDrafts[c.id].text = e.target.value;
      saveState();
      document.getElementById('case-word-count').textContent = `${countWords(e.target.value)} từ (đi thi chỉ cần 60–90 từ)`;
    });

    stage.querySelectorAll('[data-rubric-id]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.caseDrafts[c.id].rubric[cb.dataset.rubricId] = cb.checked;
        saveState();
        const newScore = c.rubric.reduce((sum, r) => sum + (state.caseDrafts[c.id].rubric[r.id] ? r.points : 0), 0);
        const pill = document.getElementById('case-score-pill');
        if (pill) {
          pill.textContent = `${newScore} / 10 điểm`;
          pill.className = `pill ${newScore >= 8 ? 'pill-pass' : 'pill-cobalt'} mono`;
        }
        // Update sidebar score badge without tearing down the active editor DOM
        const navBtn = document.querySelector(`.case-nav-item[data-case-id="${c.id}"] .case-nav-top`);
        if (navBtn) {
          const savedScore = getCaseScore(c.id);
          const hasText = countWords(state.caseDrafts[c.id].text) >= 15;
          const badgeHtml = savedScore !== null
            ? `<span class="pill pill-pass">${savedScore}/10</span>`
            : (hasText ? '<span class="pill pill-cobalt">Đã viết</span>' : (c.priority ? '<span class="pill pill-amber">Đề tủ</span>' : '<span class="muted">Chưa làm</span>'));
          const idxNum = CASES.findIndex((item) => item.id === c.id) + 1;
          navBtn.innerHTML = `<span>Tình huống ${idxNum} (Module ${c.module})</span>${badgeHtml}`;
        }
      });
    });

    document.getElementById('case-toggle-model').addEventListener('click', () => {
      ui.caseShowModel = !ui.caseShowModel;
      renderCases();
    });

    stage.querySelectorAll('[data-open-full-glossary]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.casesMode = 'glossary';
        ui.glossaryGroup = 'all';
        ui.glossaryQuery = '';
        renderCases();
      });
    });
  }

  // ==================== VIEW 5: TIMED 90-MINUTE MOCK EXAM ====================
  function stopExamTimer() {
    if (ui.examTimerHandle) {
      clearInterval(ui.examTimerHandle);
      ui.examTimerHandle = null;
    }
  }

  function pickStratified(pool, buckets) {
    const chosen = [];
    const used = new Set();
    buckets.forEach(([pred, count]) => {
      const candidates = shuffleArray(pool.filter((q) => !used.has(q.id) && pred(q)));
      candidates.slice(0, count).forEach((q) => {
        chosen.push(q.id);
        used.add(q.id);
      });
    });
    const remaining = shuffleArray(pool.filter((q) => !used.has(q.id)));
    while (chosen.length < 10 && remaining.length > 0) {
      chosen.push(remaining.shift().id);
    }
    return chosen;
  }

  function startNewMockExam(mode = 'random') {
    const pickedMcqs = [];
    const modA = ALL_QUESTIONS.filter((q) => q.module === 'A');
    const modB = ALL_QUESTIONS.filter((q) => q.module === 'B');
    const modC = ALL_QUESTIONS.filter((q) => q.module === 'C');
    const modD = ALL_QUESTIONS.filter((q) => q.module === 'D');

    if (mode === 'vin-sfia') {
      MODULES.forEach((m) => {
        const allInMod = ALL_QUESTIONS.filter((q) => q.module === m.id);
        const vinQs = shuffleArray(allInMod.filter((q) => q.source === 'vin-sfia'));
        const otherQs = shuffleArray(allInMod.filter((q) => q.source !== 'vin-sfia'));
        pickedMcqs.push(...vinQs.slice(0, 10).map((q) => q.id));
        const need = 10 - Math.min(10, vinQs.length);
        if (need > 0) pickedMcqs.push(...otherQs.slice(0, need).map((q) => q.id));
      });
    } else {
      // Stratified exam blueprint matching Vingroup - VinUni AI Thực chiến weights
      pickedMcqs.push(
        ...pickStratified(modA, [
          [(q) => MATRIX_IDS.has(q.id), 4],
          [(q) => PROB_IDS.has(q.id), 3],
          [(q) => CALC_IDS.has(q.id), 3]
        ]),
        ...pickStratified(modB, [
          [(q) => NUMPY_IDS.has(q.id), 4],
          [(q) => CODE_TRACE_IDS.has(q.id) && !NUMPY_IDS.has(q.id), 3],
          [(q) => !CODE_TRACE_IDS.has(q.id), 3]
        ]),
        ...pickStratified(modC, [
          [(q) => ML_BASIC_IDS.has(q.id), 5],
          [(q) => !ML_BASIC_IDS.has(q.id) && /sản phẩm|Product|North Star|Discovery|Cannibalization/i.test(q.topic), 2],
          [(q) => !ML_BASIC_IDS.has(q.id), 3]
        ]),
        ...pickStratified(modD, [
          [(q) => AI_LOGIC_IDS.has(q.id), 3],
          [(q) => /Bảo mật|Prompt Injection|Jailbreaking|Poisoning|Extraction|PII|Privacy/i.test(q.topic), 3],
          [(q) => !AI_LOGIC_IDS.has(q.id), 4]
        ])
      );
    }
    const shuffledMcqs = shuffleArray(pickedMcqs);
    // Shuffle option display order A/B/C/D per question in every exam attempt
    const mcqOptOrders = {};
    shuffledMcqs.forEach((qId) => {
      mcqOptOrders[qId] = shuffleArray([0, 1, 2, 3]);
    });

    let pickedCases;
    if (mode === 'vin-sfia') {
      const vinPool = shuffleArray(['CASE11', 'CASE12', 'CASE13', 'CASE07', 'CASE08', 'CASE10', 'CASE01'].filter((id) => CASES_BY_ID[id]));
      pickedCases = vinPool.slice(0, 2);
    } else {
      const hotC = shuffleArray(['CASE11', 'CASE12', 'CASE13'].filter((id) => CASES_BY_ID[id]));
      const dCases = shuffleArray(CASES.filter((c) => c.module === 'D'));
      pickedCases = [hotC[0] || CASES[0].id, dCases[0].id];
    }

    const now = Date.now();
    state.activeExam = {
      id: `exam-${now}`,
      mode,
      startedAt: now,
      endsAt: now + 90 * 60 * 1000,
      mcqIds: shuffledMcqs,
      mcqOptOrders,     // { [qId]: [origIdx0, origIdx1, origIdx2, origIdx3] }
      caseIds: pickedCases,
      mcqAnswers: {},   // { [qId]: canonical origIdx }
      caseAnswers: {},  // { [caseId]: string }
      flagged: {},      // { [index]: boolean }
      currentIndex: 0   // 0..39 MCQ, 40..41 Cases
    };
    ui.examReviewResult = null;
    saveState();
    renderExam();
  }

  function submitMockExam(autoSubmitted = false) {
    const exam = state.activeExam;
    if (!exam) return;
    stopExamTimer();

    const byModule = {};
    MODULES.forEach((m) => {
      byModule[m.id] = { correct: 0, total: 0 };
    });

    let correctCount = 0;
    const details = exam.mcqIds.map((qId) => {
      const q = QUESTIONS_BY_ID[qId];
      const selected = exam.mcqAnswers[qId];
      const isCorrect = selected === q.answer;
      byModule[q.module].total += 1;
      if (isCorrect) {
        correctCount += 1;
        byModule[q.module].correct += 1;
      }
      // Also record into main practice bank if answered
      if (selected !== undefined) {
        state.answers[qId] = { selected, isCorrect };
      }
      return { qId, selected, isCorrect };
    });

    const mcqScore = correctCount * 2; // 40 * 2 = 80 pts
    const durationMin = Math.max(1, Math.round((Date.now() - exam.startedAt) / 60000));

    const caseEntries = exam.caseIds.map((cId) => ({
      caseId: cId,
      text: exam.caseAnswers[cId] || '',
      rubric: {}
    }));

    const resultRecord = {
      id: exam.id,
      date: new Date().toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }),
      autoSubmitted,
      durationMin: Math.min(90, durationMin),
      correctCount,
      totalMcq: exam.mcqIds.length,
      mcqScore,
      caseScore: 0,
      totalScore: mcqScore,
      byModule,
      details,
      caseEntries
    };

    state.examHistory.unshift(resultRecord);
    if (state.examHistory.length > 10) state.examHistory = state.examHistory.slice(0, 10);
    state.activeExam = null;
    ui.examReviewResult = resultRecord;
    ui.examReviewOnlyWrong = true;
    saveState();
    renderExam();
  }

  function renderExam() {
    const stage = document.getElementById('exam-stage');
    if (state.activeExam) {
      renderActiveExam(stage);
      return;
    }
    if (ui.examReviewResult) {
      renderExamResult(stage, ui.examReviewResult);
      return;
    }
    renderExamLobby(stage);
  }

  function renderExamLobby(stage) {
    stopExamTimer();
    stage.innerHTML = `
      <div class="exam-lobby">
        <span class="module-tag">Mô phỏng đề thi thật Vingroup – VinUni</span>
        <h1>Thi thử năng lực đầu vào 90 phút</h1>
        <p class="muted" style="margin-top:8px;">
          Cấu trúc mô phỏng sát bài đánh giá đầu vào chính thức: câu hỏi trắc nghiệm trộn ngẫu nhiên từ cả 4 module kết hợp bài tập tình huống tự luận ngắn trên thang 100 điểm.
        </p>

        <div class="exam-spec-grid">
          <div class="spec-tile">
            <span>Thời lượng</span>
            <strong class="mono">90 phút</strong>
          </div>
          <div class="spec-tile">
            <span>Trắc nghiệm random</span>
            <strong class="mono">40 câu (80đ)</strong>
          </div>
          <div class="spec-tile">
            <span>Tình huống tự luận</span>
            <strong class="mono">2 câu (20đ)</strong>
          </div>
          <div class="spec-tile">
            <span>Tổng thang điểm</span>
            <strong class="mono">100 điểm</strong>
          </div>
        </div>

        <ul class="exam-rules">
          <li><strong>Phân bổ đúng ma trận đề thật:</strong> Rút cân bằng 10 câu mỗi Module (A: 4 Ma trận + 3 Xác suất + 3 Đạo hàm/Tích phân; B: 4 NumPy + 3 Pandas/Leakage + 3 Hệ thống AI; C: 5 ML cơ bản + 3 DL/LLM/RAG + 2 Sản phẩm; D: 3 Logic AI + 4 Đạo đức/SJT + 3 Bảo mật LLM) và <strong>tự xáo trộn phương án A/B/C/D</strong> ở mỗi lần thi.</li>
          <li><strong>Không hiện đáp án giữa giờ:</strong> Toàn bộ lời giải và báo cáo điểm theo từng Module chỉ mở sau khi bạn bấm nộp bài (hoặc hết 90 phút).</li>
          <li><strong>Chấm phần tự luận:</strong> Sau khi nộp bài, bạn dùng bảng Rubric 10 điểm/câu kèm bài mẫu chuẩn để cộng điểm phần tự luận vào tổng điểm 100.</li>
        </ul>

        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-primary" id="start-mock-exam-btn">Thi đề chuẩn ma trận 4 Module (216 câu AI · 90 phút)</button>
          <button class="btn btn-secondary" id="start-mock-vin-btn">Thi bộ sát chuẩn VinUni SFIA (90 phút)</button>
          <button class="btn btn-ghost" data-nav="practice">Quay lại luyện từng câu</button>
        </div>

        ${state.examHistory.length > 0 ? `
          <div style="margin-top:28px; padding-top:20px; border-top:1px solid var(--rule);">
            <h2>Lịch sử các lần thi thử</h2>
            <table class="history-table">
              <thead>
                <tr>
                  <th>Thời gian</th>
                  <th>Trắc nghiệm</th>
                  <th>Tự luận</th>
                  <th>Tổng điểm</th>
                  <th>Module A / B / C / D</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${state.examHistory.map((h, idx) => `
                  <tr>
                    <td class="mono">${escapeHtml(h.date)}</td>
                    <td class="mono">${h.mcqScore}/80</td>
                    <td class="mono">${h.caseScore}/20</td>
                    <td class="mono"><strong>${h.totalScore}/100</strong></td>
                    <td class="mono">${h.byModule.A.correct}/10 | ${h.byModule.B.correct}/10 | ${h.byModule.C.correct}/10 | ${h.byModule.D.correct}/10</td>
                    <td><button class="link-btn" data-open-history="${idx}">Xem lại</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}
      </div>
    `;

    document.getElementById('start-mock-vin-btn').addEventListener('click', () => startNewMockExam('vin-sfia'));
    document.getElementById('start-mock-exam-btn').addEventListener('click', () => startNewMockExam('random'));
    stage.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.nav));
    });
    stage.querySelectorAll('[data-open-history]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.examReviewResult = state.examHistory[Number(btn.dataset.openHistory)];
        renderExam();
      });
    });
  }

  function renderActiveExam(stage) {
    const exam = state.activeExam;
    const totalItems = exam.mcqIds.length + exam.caseIds.length; // 42
    const idx = exam.currentIndex;
    const isCase = idx >= exam.mcqIds.length;

    const answeredMcq = Object.keys(exam.mcqAnswers).length;
    const answeredCase = exam.caseIds.filter((cId) => countWords(exam.caseAnswers[cId] || '') >= 10).length;
    const remainSec = Math.max(0, Math.floor((exam.endsAt - Date.now()) / 1000));

    let itemHtml = '';
    if (!isCase) {
      const q = QUESTIONS_BY_ID[exam.mcqIds[idx]];
      const selected = exam.mcqAnswers[q.id];
      const optOrder = (exam.mcqOptOrders && exam.mcqOptOrders[q.id]) || [0, 1, 2, 3];
      const letters = ['A', 'B', 'C', 'D'];
      itemHtml = `
        <div class="q-header">
          <div class="q-badges">
            <span class="pill pill-cobalt">Câu ${idx + 1} / ${exam.mcqIds.length} (Trắc nghiệm)</span>
            <span class="pill">Module ${q.module}</span>
          </div>
          <button class="btn btn-ghost btn-sm" id="exam-flag-btn">
            ${exam.flagged[idx] ? 'Đã gắn cờ kiểm tra lại' : 'Gắn cờ câu này'}
          </button>
        </div>

        <div class="q-body">
          <div class="q-prompt">${formatInlineCode(q.question)}</div>
          ${q.code ? `<pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>` : ''}
          <div class="options-list">
            ${optOrder.map((origIdx, dispIdx) => `
              <button class="option-btn ${selected === origIdx ? 'is-selected' : ''}" data-exam-opt="${origIdx}">
                <span class="option-key">${letters[dispIdx]}</span>
                <span>${formatInlineCode(q.options[origIdx])}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    } else {
      const caseNum = idx - exam.mcqIds.length;
      const c = CASES_BY_ID[exam.caseIds[caseNum]];
      const val = exam.caseAnswers[c.id] || '';
      itemHtml = `
        <div class="q-header">
          <div class="q-badges">
            <span class="pill pill-amber">Tự luận tình huống ${caseNum + 1} / 2 (10 điểm)</span>
            <span class="pill">Module ${c.module}</span>
          </div>
          <button class="btn btn-ghost btn-sm" id="exam-flag-btn">
            ${exam.flagged[idx] ? 'Đã gắn cờ' : 'Gắn cờ câu này'}
          </button>
        </div>

        <div class="case-prompt-box">
          <strong>${escapeHtml(c.title)}</strong><br /><br />
          ${escapeHtml(c.prompt)}
        </div>

        <div class="case-editor-head">
          <span class="muted" style="font-size:0.84rem;">Gợi ý trình bày theo 5 gạch đầu dòng (Bài toán → Giải pháp AI → Metrics → Rủi ro/UX → Triển khai).</span>
          <span class="mono muted" style="font-size:0.82rem;" id="exam-case-wc">${countWords(val)} từ</span>
        </div>
        <textarea class="case-textarea" id="exam-case-ta" placeholder="Nhập câu trả lời tình huống của bạn tại đây...">${escapeHtml(val)}</textarea>
      `;
    }

    stage.innerHTML = `
      <div class="exam-topbar">
        <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
          <strong>Đang thi thử 90 phút</strong>
          <span class="muted" style="font-size:0.86rem;">
            Đã làm <span class="mono">${answeredMcq}/40</span> trắc nghiệm, <span class="mono">${answeredCase}/2</span> tự luận
          </span>
          <button class="btn btn-ghost btn-sm" id="exam-abort-btn" type="button">Hủy bài thi</button>
        </div>
        <div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap;">
          <span class="timer-display mono ${remainSec <= 900 ? 'is-urgent' : ''}" id="exam-clock">${formatMMSS(remainSec)}</span>
          <button class="btn btn-primary btn-sm" id="exam-submit-btn" type="button">Nộp bài &amp; Chấm điểm</button>
        </div>
      </div>

      <div class="exam-layout">
        <div class="main-sheet">
          ${itemHtml}
          <div class="q-footer">
            <button class="btn btn-secondary" id="exam-prev-btn" ${idx === 0 ? 'disabled' : ''}>Câu trước</button>
            <button class="btn btn-primary" id="exam-next-btn" ${idx === totalItems - 1 ? 'disabled' : ''}>Câu tiếp theo</button>
          </div>
        </div>

        <aside class="exam-palette-box">
          <h2 class="rail-title">Bảng chuyển câu nhanh</h2>
          <div class="q-mini-grid">
            ${exam.mcqIds.map((qId, i) => {
              const cls = ['q-dot'];
              if (i === idx) cls.push('is-current');
              if (exam.mcqAnswers[qId] !== undefined) cls.push('is-answered');
              if (exam.flagged[i]) cls.push('is-flagged');
              return `<button class="${cls.join(' ')}" data-jump="${i}">${i + 1}</button>`;
            }).join('')}
            ${exam.caseIds.map((cId, ci) => {
              const i = exam.mcqIds.length + ci;
              const cls = ['q-dot'];
              if (i === idx) cls.push('is-current');
              if (countWords(exam.caseAnswers[cId] || '') >= 10) cls.push('is-answered');
              if (exam.flagged[i]) cls.push('is-flagged');
              return `<button class="${cls.join(' ')}" data-jump="${i}">TL${ci + 1}</button>`;
            }).join('')}
          </div>
          <div class="palette-legend">
            <span>Xanh: đã làm</span>
            <span>Chấm cam: gắn cờ</span>
            <span>TL1–TL2: tự luận</span>
          </div>
        </aside>
      </div>
    `;

    // Bind active exam controls
    stage.querySelectorAll('[data-exam-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = exam.mcqIds[idx];
        exam.mcqAnswers[qId] = Number(btn.dataset.examOpt);
        saveState();
        renderActiveExam(stage);
      });
    });

    const ta = document.getElementById('exam-case-ta');
    if (ta) {
      const cId = exam.caseIds[idx - exam.mcqIds.length];
      ta.addEventListener('input', (e) => {
        exam.caseAnswers[cId] = e.target.value;
        saveState();
        document.getElementById('exam-case-wc').textContent = `${countWords(e.target.value)} từ`;
      });
    }

    document.getElementById('exam-flag-btn').addEventListener('click', () => {
      exam.flagged[idx] = !exam.flagged[idx];
      saveState();
      renderActiveExam(stage);
    });

    document.getElementById('exam-prev-btn').addEventListener('click', () => {
      if (exam.currentIndex > 0) {
        exam.currentIndex -= 1;
        saveState();
        renderActiveExam(stage);
      }
    });

    document.getElementById('exam-next-btn').addEventListener('click', () => {
      if (exam.currentIndex < totalItems - 1) {
        exam.currentIndex += 1;
        saveState();
        renderActiveExam(stage);
      }
    });

    stage.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        exam.currentIndex = Number(btn.dataset.jump);
        saveState();
        renderActiveExam(stage);
      });
    });

    document.getElementById('exam-submit-btn').addEventListener('click', async () => {
      const unanswered = exam.mcqIds.length - Object.keys(exam.mcqAnswers).length;
      const msg = unanswered > 0
        ? `Bạn còn ${unanswered} câu trắc nghiệm chưa chọn đáp án. Bạn có chắc muốn nộp bài ngay bây giờ để chấm điểm?`
        : 'Bạn xác nhận nộp bài thi thử để chấm điểm và xem lời giải chi tiết?';
      const ok = await openConfirmModal({
        title: 'Nộp bài thi thử',
        message: msg,
        confirmText: 'Nộp bài & Chấm điểm',
        danger: false
      });
      if (ok) submitMockExam(false);
    });

    document.getElementById('exam-abort-btn').addEventListener('click', async () => {
      const ok = await openConfirmModal({
        title: 'Hủy bài thi thử',
        message: 'Hủy bài thi thử đang làm? Dữ liệu bài làm này sẽ không được lưu vào lịch sử.',
        confirmText: 'Hủy bài thi',
        danger: true
      });
      if (ok) {
        stopExamTimer();
        state.activeExam = null;
        saveState();
        renderExam();
      }
    });

    // Live countdown tick
    stopExamTimer();
    ui.examTimerHandle = setInterval(() => {
      if (!state.activeExam) {
        stopExamTimer();
        return;
      }
      const left = Math.max(0, Math.floor((state.activeExam.endsAt - Date.now()) / 1000));
      const clock = document.getElementById('exam-clock');
      if (clock) {
        clock.textContent = formatMMSS(left);
        clock.classList.toggle('is-urgent', left <= 900);
      }
      if (left <= 0) {
        submitMockExam(true);
      }
    }, 1000);
  }

  function renderExamResult(stage, res) {
    stopExamTimer();
    const letters = ['A', 'B', 'C', 'D'];

    // Find weakest module in this exam
    let weakestMod = 'A';
    let minCorrect = Infinity;
    MODULES.forEach((m) => {
      const val = res.byModule[m.id]?.correct ?? 0;
      if (val < minCorrect) {
        minCorrect = val;
        weakestMod = m.id;
      }
    });

    const filteredDetails = ui.examReviewOnlyWrong
      ? res.details.filter((d) => !d.isCorrect)
      : res.details;

    stage.innerHTML = `
      <div class="exam-result-summary">
        <div class="result-score-row">
          <div>
            <span class="module-tag">Báo cáo kết quả thi thử (${escapeHtml(res.date)}, ${res.durationMin} phút)</span>
            <h1>Tổng điểm: <span class="big-score mono" id="res-total-score">${res.totalScore} / 100</span></h1>
            <p class="muted" style="margin-top:6px;">
              Trắc nghiệm: <strong class="mono">${res.mcqScore}/80</strong> (${res.correctCount}/${res.totalMcq} câu đúng),
              Tự luận tự chấm theo rubric: <strong class="mono" id="res-case-score">${res.caseScore}/20</strong>
            </p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-primary" id="res-drill-weak">Vá ngay Module ${weakestMod} (${minCorrect}/10)</button>
            <button class="btn btn-secondary" id="res-new-exam">Làm đề thi thử mới</button>
            <button class="btn btn-ghost" id="res-back-lobby">Về danh sách thi thử</button>
          </div>
        </div>

        <div class="module-breakdown">
          ${MODULES.map((m) => {
            const bm = res.byModule[m.id];
            const pct = bm.total ? Math.round((bm.correct / bm.total) * 100) : 0;
            const cls = pct >= 80 ? 'is-pass' : (pct >= 50 ? '' : 'is-amber');
            return `
              <div class="breakdown-card">
                <div style="display:flex; justify-content:space-between; font-size:0.84rem;">
                  <strong>${escapeHtml(m.code)}</strong>
                  <span class="mono">${bm.correct}/${bm.total} (${pct}%)</span>
                </div>
                <span class="muted" style="font-size:0.8rem;">${escapeHtml(m.shortTitle)}</span>
                <div class="progress-track"><div class="progress-fill ${cls}" style="width:${pct}%"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <section class="panel-section">
        <div class="section-head">
          <div>
            <h2>Tự chấm 2 câu tình huống tự luận (20 điểm)</h2>
            <p class="muted">Đánh dấu từng tiêu chí bạn đã viết đúng trong bài làm để hệ thống cộng thẳng vào tổng điểm 100.</p>
          </div>
        </div>

        ${res.caseEntries.map((entry, ci) => {
          const c = CASES_BY_ID[entry.caseId];
          const cScore = c.rubric.reduce((sum, r) => sum + (entry.rubric[r.id] ? r.points : 0), 0);
          return `
            <div class="rubric-box" style="margin-top:${ci === 0 ? '0' : '16px'};">
              <div style="display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                <h3>Tình huống ${ci + 1} (Module ${c.module}): ${escapeHtml(c.title)}</h3>
                <span class="pill pill-cobalt mono" id="res-case-pill-${ci}">${cScore} / 10 điểm</span>
              </div>
              <p class="muted" style="margin-top:8px; font-size:0.88rem;"><strong>Bài viết của bạn:</strong></p>
              <div class="case-prompt-box" style="margin-top:6px; white-space:pre-line;">${entry.text.trim() ? escapeHtml(entry.text) : '(Bạn chưa viết nội dung cho tình huống này)'}</div>
              <div class="rubric-list">
                ${c.rubric.map((r) => `
                  <label class="rubric-item">
                    <input type="checkbox" data-res-case="${ci}" data-res-rubric="${r.id}" ${entry.rubric[r.id] ? 'checked' : ''} />
                    <span><strong>(+${r.points}đ)</strong> ${escapeHtml(r.label)}</span>
                  </label>
                `).join('')}
              </div>
              <details style="margin-top:12px;">
                <summary class="link-btn">Mở xem bài mẫu điền nhanh &amp; giải thích viết tắt cho tình huống ${ci + 1}</summary>
                <div class="model-answer-box quick-answer-box"><strong>Bản điền nhanh 2 phút:</strong>\n\n${escapeHtml(c.quickAnswer || c.modelAnswer)}</div>
                ${buildCaseGlossaryHtml(c, false)}
              </details>
            </div>
          `;
        }).join('')}
      </section>

      <section class="panel-section">
        <div class="section-head">
          <div>
            <h2>Chi tiết 40 câu trắc nghiệm</h2>
            <p class="muted">Đọc kỹ giải thích những câu sai để tránh lặp lại bẫy trong phòng thi thật.</p>
          </div>
          <label class="checkbox-inline">
            <input type="checkbox" id="res-only-wrong" ${ui.examReviewOnlyWrong ? 'checked' : ''} />
            <span>Chỉ hiện câu làm sai (${res.totalMcq - res.correctCount} câu)</span>
          </label>
        </div>

        <div class="review-list">
          ${filteredDetails.length === 0
            ? '<p class="muted">Bạn đã trả lời đúng toàn bộ 40/40 câu trắc nghiệm.</p>'
            : filteredDetails.map((d) => {
                const q = QUESTIONS_BY_ID[d.qId];
                const chosenText = d.selected === undefined
                  ? 'Chưa chọn'
                  : `${letters[d.selected]}. ${q.options[d.selected]}`;
                return `
                  <article class="review-item ${d.isCorrect ? 'is-correct' : 'is-wrong'}">
                    <div class="q-badges" style="margin-bottom:8px;">
                      <span class="pill">Module ${q.module}</span>
                      <span class="pill">${escapeHtml(q.topic)}</span>
                      <span class="pill ${d.isCorrect ? 'pill-pass' : 'pill-fail'}">${d.isCorrect ? 'Đúng (+2đ)' : 'Sai (0đ)'}</span>
                    </div>
                    <p style="font-weight:500; margin-bottom:8px;">${formatInlineCode(q.question)}</p>
                    ${q.code ? `<pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>` : ''}
                    <p style="font-size:0.88rem; margin-bottom:4px;"><strong>Bạn chọn:</strong> ${formatInlineCode(chosenText)}</p>
                    <p style="font-size:0.88rem; margin-bottom:8px; color:var(--pass);"><strong>Đáp án đúng:</strong> ${letters[q.answer]}. ${formatInlineCode(q.options[q.answer])}</p>
                    <p class="muted" style="font-size:0.87rem;"><strong>Giải thích:</strong> ${formatInlineCode(q.explanation)}</p>
                  </article>
                `;
              }).join('')}
        </div>
      </section>
    `;

    document.getElementById('res-drill-weak').addEventListener('click', () => {
      ui.practiceModule = weakestMod;
      ui.practiceTopic = 'ALL';
      ui.practiceStatus = 'wrong';
      ui.practiceIndex = 0;
      navigate('practice');
    });

    document.getElementById('res-new-exam').addEventListener('click', () => startNewMockExam('random'));

    document.getElementById('res-back-lobby').addEventListener('click', () => {
      ui.examReviewResult = null;
      renderExam();
    });

    document.getElementById('res-only-wrong').addEventListener('change', (e) => {
      ui.examReviewOnlyWrong = e.target.checked;
      renderExamResult(stage, res);
    });

    stage.querySelectorAll('[data-res-rubric]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const ci = Number(cb.dataset.resCase);
        const rId = cb.dataset.resRubric;
        res.caseEntries[ci].rubric[rId] = cb.checked;
        let caseTotal = 0;
        res.caseEntries.forEach((ce, idxCase) => {
          const c = CASES_BY_ID[ce.caseId];
          const sc = c.rubric.reduce((sum, r) => sum + (ce.rubric[r.id] ? r.points : 0), 0);
          caseTotal += sc;
          const p = document.getElementById(`res-case-pill-${idxCase}`);
          if (p) p.textContent = `${sc} / 10 điểm`;
        });
        res.caseScore = caseTotal;
        res.totalScore = res.mcqScore + caseTotal;
        const totalEl = document.getElementById('res-total-score');
        const caseEl = document.getElementById('res-case-score');
        if (totalEl) totalEl.textContent = `${res.totalScore} / 100`;
        if (caseEl) caseEl.textContent = `${res.caseScore}/20`;
        saveState();
      });
    });
  }

  // ==================== STATIC EVENT BINDINGS ====================
  function bindGlobalEvents() {
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.nav));
    });

    document.getElementById('theme-toggle').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    document.getElementById('confirm-modal-cancel').addEventListener('click', () => closeConfirmModal(false));
    document.getElementById('confirm-modal-ok').addEventListener('click', () => closeConfirmModal(true));
    document.getElementById('confirm-modal').addEventListener('click', (e) => {
      if (e.target.id === 'confirm-modal') closeConfirmModal(false);
    });

    document.getElementById('reset-progress-btn').addEventListener('click', async () => {
      const ok = await openConfirmModal({
        title: 'Xóa toàn bộ tiến độ',
        message: 'Xóa toàn bộ lịch sử làm câu hỏi, flashcard, lịch ôn và bài thi thử để bắt đầu lại từ đầu?',
        confirmText: 'Xóa tiến độ',
        danger: true
      });
      if (ok) {
        const keepTheme = state.theme;
        state = defaultState();
        state.theme = keepTheme;
        ui.examReviewResult = null;
        saveState();
        renderOverview();
        showToast('Đã đặt lại toàn bộ tiến độ');
      }
    });

    // Overview quick track shortcuts
    const qShortAns = document.getElementById('quick-short-ans');
    if (qShortAns) {
      qShortAns.addEventListener('click', () => {
        ui.casesMode = 'short';
        ui.shortCat = 'all';
        ui.shortIndex = 0;
        navigate('cases');
      });
    }
    const openHotCases = () => {
      ui.casesMode = 'essay';
      ui.caseId = 'CASE11';
      ui.caseTimerSec = 180;
      ui.caseShowModel = false;
      navigate('cases');
    };
    const qHotCases = document.getElementById('quick-hot-cases');
    if (qHotCases) qHotCases.addEventListener('click', openHotCases);
    const heroOpenEssay = document.getElementById('hero-open-essay');
    if (heroOpenEssay) heroOpenEssay.addEventListener('click', openHotCases);
    const qGlossary = document.getElementById('quick-glossary');
    if (qGlossary) {
      qGlossary.addEventListener('click', () => {
        ui.casesMode = 'glossary';
        ui.glossaryGroup = 'all';
        ui.glossaryQuery = '';
        navigate('cases');
      });
    }

    // View 4 mode & category controls
    document.querySelectorAll('#cases-mode-tabs [data-cases-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.casesMode = btn.dataset.casesMode;
        renderCases();
      });
    });
    document.querySelectorAll('#short-cat-filters [data-short-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.shortCat = btn.dataset.shortCat;
        ui.shortIndex = 0;
        renderShortAnswers();
      });
    });
    document.querySelectorAll('#glossary-group-filters [data-gloss-group]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.glossaryGroup = btn.dataset.glossGroup;
        renderGlossaryDirectory();
      });
    });

    document.getElementById('quick-matrix').addEventListener('click', () => {
      ui.practiceModule = 'A';
      ui.practiceTopic = 'CORE_MATRIX';
      ui.practiceStatus = 'all';
      ui.practiceIndex = 0;
      navigate('practice');
    });
    document.getElementById('quick-prob').addEventListener('click', () => {
      ui.practiceModule = 'A';
      ui.practiceTopic = 'CORE_PROB';
      ui.practiceStatus = 'all';
      ui.practiceIndex = 0;
      navigate('practice');
    });
    const qCalc = document.getElementById('quick-calc');
    if (qCalc) {
      qCalc.addEventListener('click', () => {
        ui.practiceModule = 'A';
        ui.practiceTopic = 'CORE_CALC';
        ui.practiceStatus = 'all';
        ui.practiceIndex = 0;
        navigate('practice');
      });
    }
    document.getElementById('quick-ml-basic').addEventListener('click', () => {
      ui.practiceModule = 'C';
      ui.practiceTopic = 'CORE_ML';
      ui.practiceStatus = 'all';
      ui.practiceIndex = 0;
      navigate('practice');
    });
    const qNumpy = document.getElementById('quick-numpy');
    if (qNumpy) {
      qNumpy.addEventListener('click', () => {
        ui.practiceModule = 'B';
        ui.practiceTopic = 'CORE_CODE';
        ui.practiceStatus = 'all';
        ui.practiceIndex = 0;
        navigate('practice');
      });
    }
    document.getElementById('quick-vin-sfia').addEventListener('click', () => {
      ui.practiceModule = 'ALL';
      ui.practiceTopic = 'VIN_SFIA';
      ui.practiceStatus = 'all';
      ui.practiceIndex = 0;
      navigate('practice');
    });
    document.getElementById('quick-videos').addEventListener('click', () => {
      ui.studyModule = 'C';
      ui.videoShowAll = false;
      navigate('videos');
    });
    document.getElementById('quick-labs').addEventListener('click', () => {
      ui.studyMode = 'labs';
      navigate('study');
    });

    document.getElementById('video-show-all').addEventListener('change', (e) => {
      ui.videoShowAll = e.target.checked;
      renderLecturerVideos();
    });
    const onlyCoreEl = document.getElementById('video-only-core');
    if (onlyCoreEl) {
      onlyCoreEl.addEventListener('change', (e) => {
        ui.videoOnlyCore = e.target.checked;
        renderStudy();
      });
    }
    const showSumEl = document.getElementById('video-show-summaries');
    if (showSumEl) {
      showSumEl.addEventListener('change', (e) => {
        ui.videoShowSummaries = e.target.checked;
        renderLecturerVideos();
      });
    }

    // Study mode sub-tabs
    document.querySelectorAll('#study-mode-tabs [data-study-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.studyMode = btn.dataset.studyMode;
        ui.fcIndex = 0;
        ui.fcFlipped = false;
        renderStudy();
      });
    });

    document.getElementById('fc-only-unmastered').addEventListener('change', (e) => {
      ui.fcOnlyUnmastered = e.target.checked;
      ui.fcIndex = 0;
      ui.fcFlipped = false;
      renderFlashcards();
    });

    // Confusion Matrix Lab bindings
    ['cm-tp', 'cm-fp', 'cm-fn', 'cm-tn'].forEach((id) => {
      const numEl = document.getElementById(id);
      const rngEl = document.getElementById(`${id}-range`);
      numEl.addEventListener('input', () => {
        rngEl.value = Math.min(Number(rngEl.max), Math.max(0, Number(numEl.value) || 0));
        updateConfusionMatrixLab();
      });
      rngEl.addEventListener('input', () => {
        numEl.value = rngEl.value;
        updateConfusionMatrixLab();
      });
    });

    document.querySelectorAll('[data-cm-preset]').forEach((btn) => {
      btn.addEventListener('click', () => applyCmPreset(btn.dataset.cmPreset));
    });

    // Decision Helper Lab bindings
    ['dec-rules', 'dec-fresh', 'dec-style', 'dec-lowcost'].forEach((id) => {
      document.getElementById(id).addEventListener('change', updateDecisionHelper);
    });

    // Matrix 2x2 Lab bindings
    ['mat-a', 'mat-b', 'mat-c', 'mat-d'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updateMatrixLab);
    });
    document.querySelectorAll('[data-mat-preset]').forEach((btn) => {
      btn.addEventListener('click', () => applyMatrixPreset(btn.dataset.matPreset));
    });

    document.getElementById('practice-topic-filter').addEventListener('change', (e) => {
      ui.practiceTopic = e.target.value;
      ui.practiceIndex = 0;
      renderPractice();
    });

    // Practice filters
    document.querySelectorAll('#practice-status-filters [data-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.practiceStatus = btn.dataset.status;
        ui.practiceIndex = 0;
        renderPractice();
      });
    });

    document.getElementById('practice-shuffle-btn').addEventListener('click', () => {
      ui.practiceOrder = shuffleArray(ui.practiceOrder);
      ui.practiceIndex = 0;
      renderPractice();
      showToast('Đã trộn ngẫu nhiên thứ tự câu hỏi');
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (ui.view === 'practice') {
        const list = getPracticeList();
        const q = list[ui.practiceIndex];
        if (!q) return;

        if (['1', '2', '3', '4'].includes(e.key)) {
          const rec = ui.practiceRetrying[q.id] ? null : state.answers[q.id];
          if (!rec) selectPracticeAnswer(q, Number(e.key) - 1);
        } else if (e.key === 'ArrowRight') {
          if (ui.practiceIndex < list.length - 1) {
            ui.practiceIndex += 1;
            renderPractice();
          }
        } else if (e.key === 'ArrowLeft') {
          if (ui.practiceIndex > 0) {
            ui.practiceIndex -= 1;
            renderPractice();
          }
        } else if (e.key.toLowerCase() === 'f') {
          state.flagged[q.id] = !state.flagged[q.id];
          saveState();
          renderPractice();
        }
      } else if (ui.view === 'study' && ui.studyMode === 'flashcards') {
        if (e.code === 'Space') {
          e.preventDefault();
          ui.fcFlipped = !ui.fcFlipped;
          renderFlashcards();
        }
      }
    });
  }

  // ==================== INIT ====================
  applyTheme(state.theme);
  bindGlobalEvents();
  updateGlobalCountdown();
  setInterval(updateGlobalCountdown, 1000);
  renderOverview();
})();
