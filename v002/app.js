(function () {
  'use strict';

  const STORE_KEY = 'toeic_practice_v1';
  const LESSON_SECONDS = 15 * 60;
  const ACCENTS = ['en-US', 'en-GB', 'en-AU', 'en-US'];
  const ACCENT_NAME = { 'en-US': '美式', 'en-GB': '英式', 'en-AU': '澳式' };
  const REVIEW_INTERVALS = [1, 2, 4, 7, 15];
  const LETTERS = 'ABCD';

  const app = document.getElementById('app');
  const timerEl = document.getElementById('timer');

  // ---------- 工具 ----------
  function todayStr(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function addDays(str, n) {
    const [y, m, d] = str.split('-').map(Number);
    return todayStr(new Date(y, m - 1, d + n));
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  // ---------- 資料 ----------
  function defaultState() {
    return { version: 1, settings: { rate: 0.8 }, completed: {}, history: [], words: {}, wrongs: [] };
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      return raw ? Object.assign(defaultState(), JSON.parse(raw)) : defaultState();
    } catch (e) {
      return defaultState();
    }
  }
  let state = load();
  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }

  const WORD_INDEX = {};
  const QUESTION_INDEX = {};
  LESSONS.forEach(lesson => {
    lesson.words.forEach(w => { WORD_INDEX[w.w] = w; });
    lesson.listening.questions.forEach((q, i) => { QUESTION_INDEX[q.id] = { q, day: lesson.day, type: 'listening', lang: ACCENTS[i % ACCENTS.length] }; });
    lesson.reading.questions.forEach(q => { QUESTION_INDEX[q.id] = { q, day: lesson.day, type: 'reading' }; });
  });

  function streak() {
    const set = new Set(state.history);
    let d = todayStr();
    if (!set.has(d)) d = addDays(d, -1);
    let n = 0;
    while (set.has(d)) { n++; d = addDays(d, -1); }
    return n;
  }

  function dueReviewWords(exclude) {
    const today = todayStr();
    return Object.entries(state.words)
      .filter(([w, r]) => r.due <= today && !exclude.includes(w) && WORD_INDEX[w])
      .map(([w]) => WORD_INDEX[w]);
  }

  function updateWord(w, known) {
    const r = state.words[w] || { box: 0 };
    r.box = known ? Math.min(r.box + 1, REVIEW_INTERVALS.length) : 1;
    r.due = addDays(todayStr(), known ? REVIEW_INTERVALS[r.box - 1] : 1);
    state.words[w] = r;
    save();
  }

  function addWrong(qid) {
    if (!state.wrongs.some(x => x.qid === qid)) {
      state.wrongs.push({ qid, date: todayStr() });
      save();
    }
  }

  // ---------- 語音 ----------
  let voices = [];
  function loadVoices() { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
  if (window.speechSynthesis) {
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
  }
  function pickVoice(lang) {
    const norm = v => v.lang.replace('_', '-');
    return voices.find(v => norm(v) === lang && /natural|online/i.test(v.name))
      || voices.find(v => norm(v) === lang)
      || voices.find(v => norm(v).startsWith('en'));
  }

  let playToken = 0;
  function stopSpeech() {
    playToken++;
    if (window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel();
  }
  function speakOne(text, lang) {
    return new Promise(resolve => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      const v = pickVoice(lang);
      if (v) u.voice = v;
      u.rate = state.settings.rate;
      // iOS Safari 有時不會觸發 onend，用預估時間當保險
      const fallback = setTimeout(resolve, 2000 + text.length * 120 / u.rate);
      const done = () => { clearTimeout(fallback); resolve(); };
      u.onend = done;
      u.onerror = done;
      speechSynthesis.speak(u);
    });
  }
  // items: [{ t: 文字, pause: 毫秒 }]
  // 第一句必須在點擊事件中同步送出，iOS 才允許發聲，所以開頭不能 await
  async function speakSeq(items, lang) {
    if (!window.speechSynthesis) {
      alert('此瀏覽器不支援語音朗讀，建議使用 Safari、Edge 或 Chrome。');
      return;
    }
    stopSpeech();
    const token = playToken;
    for (const it of items) {
      if (token !== playToken) return;
      await speakOne(it.t, lang);
      if (token !== playToken) return;
      await sleep(it.pause);
    }
  }
  function say(text, lang = 'en-US') { speakSeq([{ t: text, pause: 0 }], lang); }

  function part1Script(q) {
    const items = [];
    q.options.forEach((o, i) => {
      items.push({ t: LETTERS[i], pause: 250 });
      items.push({ t: o, pause: 900 });
    });
    return items;
  }

  // ---------- 計時器 ----------
  let timerId = null;
  let remain = 0;
  function renderTimer() {
    const m = Math.floor(remain / 60), s = remain % 60;
    timerEl.textContent = `⏱ ${m}:${String(s).padStart(2, '0')}`;
  }
  function startTimer() {
    stopTimer();
    remain = LESSON_SECONDS;
    timerEl.hidden = false;
    timerEl.classList.remove('done');
    renderTimer();
    timerId = setInterval(() => {
      remain--;
      if (remain <= 0) {
        stopTimer();
        timerEl.textContent = '⏰ 15 分鐘到了！把這課做完就休息吧';
        timerEl.classList.add('done');
      } else {
        renderTimer();
      }
    }, 1000);
  }
  function stopTimer() {
    if (timerId) clearInterval(timerId);
    timerId = null;
  }
  function hideTimer() {
    stopTimer();
    timerEl.hidden = true;
    timerEl.classList.remove('done');
  }

  // ---------- 首頁 ----------
  function weekTheme(d) {
    if (d <= 7) return 'Part 1＋Part 5 詞性';
    if (d <= 14) return 'Part 2＋Part 5 時態介系詞';
    if (d <= 21) return 'Part 3/4＋Part 6/7';
    if (d <= 28) return '全 Part 混合衝刺';
    return '迷你模擬考';
  }

  function renderHome() {
    stopSpeech();
    hideTimer();
    S = null;
    const done = Object.keys(state.completed).length;
    const next = LESSONS.find(l => !state.completed[l.day]);
    const due = dueReviewWords([]).length;

    let cards = '';
    for (let d = 1; d <= 30; d++) {
      const lesson = LESSONS.find(l => l.day === d);
      const c = state.completed[d];
      if (lesson) {
        const cls = ['day', c ? 'done' : '', next && next.day === d ? 'next' : ''].join(' ');
        cards += `<button class="${cls}" onclick="App.start(${d})">
          <b>Day ${d}</b><span>${esc(lesson.title)}</span>
          ${c ? `<small>✔ 聽 ${c.listening}/${c.listeningTotal}　讀 ${c.reading}/${c.readingTotal}</small>` : ''}
        </button>`;
      } else {
        cards += `<div class="day locked"><b>Day ${d}</b><span>${esc(weekTheme(d))}</span><small>即將開放</small></div>`;
      }
    }

    const startBtn = next
      ? `<button class="btn primary big" onclick="App.start(${next.day})">▶ 開始今天的課：Day ${next.day}「${esc(next.title)}」</button>`
      : `<button class="btn primary big" onclick="App.wrongBook()">🎉 v001 課程都完成了！去錯題本複習</button>`;

    app.innerHTML = `
      <div class="stats">
        <div class="stat"><b>${streak()}</b><span>連續天數 🔥</span></div>
        <div class="stat"><b>${done}/30</b><span>已完成課程</span></div>
        <div class="stat"><b>${due}</b><span>今日待複習單字</span></div>
        <div class="stat"><b>${state.wrongs.length}</b><span>錯題本</span></div>
      </div>
      <div class="card">
        ${startBtn}
        <div class="btn-row">
          <button class="btn" onclick="App.wrongBook()">📕 錯題本</button>
          <button class="btn" onclick="App.exportData()">💾 匯出紀錄</button>
          <button class="btn" onclick="document.getElementById('importFile').click()">📥 匯入紀錄</button>
          <input type="file" id="importFile" accept=".json,application/json" hidden onchange="App.importData(this)">
        </div>
        <p class="muted" style="margin:8px 0 0">手機和電腦的進度各自獨立。要同步時，在一台「匯出」，到另一台「匯入」，兩邊紀錄會合併。</p>
        <p class="muted" style="margin:14px 0 0">
          聽力語速：
          <select onchange="App.setRate(this.value)">
            ${[0.7, 0.8, 0.9, 1.0, 1.1, 1.2].map(r => `<option value="${r}" ${r === state.settings.rate ? 'selected' : ''}>${r.toFixed(1)}x${r === 1 ? '（考試速度）' : ''}</option>`).join('')}
          </select>
          <button class="btn small" onclick="App.testVoice()">🔊 試聽</button>
        </p>
      </div>
      <div class="card">
        <h2>30 天課程</h2>
        <p class="muted">每天約 15 分鐘：單字 4 分 → 聽力 5 分 → 閱讀 5 分 → 錯題 1 分。</p>
        <div class="days">${cards}</div>
      </div>`;
  }

  // ---------- 上課流程 ----------
  let S = null;
  const STEPS = [['words', '① 單字'], ['listening', '② 聽力'], ['reading', '③ 閱讀'], ['summary', '④ 完成']];

  function start(day) {
    const lesson = LESSONS.find(l => l.day === day);
    if (!lesson) return;
    const review = dueReviewWords(lesson.words.map(w => w.w)).map(w => Object.assign({ review: true }, w));
    S = {
      lesson, step: 'words',
      queue: review.concat(lesson.words), wi: 0, flipped: false, known: 0,
      li: 0, ri: 0, answered: null,
      score: { listening: 0, reading: 0 },
      startedAt: Date.now()
    };
    startTimer();
    renderStep();
    window.scrollTo(0, 0);
  }

  function stepsBar() {
    const idx = STEPS.findIndex(s => s[0] === S.step);
    return `<div class="steps">${STEPS.map((s, i) => `<div class="${i === idx ? 'active' : i < idx ? 'past' : ''}">${s[1]}</div>`).join('')}</div>`;
  }

  function header() {
    return `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
      <h2 style="margin:0">Day ${S.lesson.day}：${esc(S.lesson.title)}</h2>
      <button class="btn small" onclick="App.quit()">離開</button>
    </div>${stepsBar()}`;
  }

  function renderStep() {
    if (S.step === 'words') renderWords();
    else if (S.step === 'listening') renderListening();
    else if (S.step === 'reading') renderReading();
    else renderSummary();
  }

  // 單字
  function renderWords() {
    const w = S.queue[S.wi];
    app.innerHTML = header() + `
      <div class="card word-card">
        <span class="tag ${w.review ? '' : 'new'}">${w.review ? '複習' : '新字'}</span>
        <span class="muted">　${S.wi + 1} / ${S.queue.length}</span>
        <div class="word">${esc(w.w)} <button class="speak" onclick="App.sayWord()">🔊</button></div>
        <div class="pos">${esc(w.pos)}</div>
        ${S.flipped ? `
          <div class="zh">${esc(w.zh)}</div>
          <div class="ex">${esc(w.ex)} <button class="speak" onclick="App.sayExample()">🔊</button></div>
          <div class="muted">${esc(w.exZh)}</div>
          <div class="btn-row">
            <button class="btn bad" onclick="App.rateWord(false)">✗ 不熟</button>
            <button class="btn ok" onclick="App.rateWord(true)">✓ 記得</button>
          </div>` : `
          <p class="muted">先想想看這個字是什麼意思？</p>
          <button class="btn primary big" onclick="App.flip()">看意思</button>`}
      </div>`;
    if (!S.flipped) say(w.w);
  }

  function rateWord(known) {
    const w = S.queue[S.wi];
    updateWord(w.w, known);
    if (known) S.known++;
    S.wi++;
    S.flipped = false;
    if (S.wi >= S.queue.length) S.step = 'listening';
    renderStep();
  }

  // 聽力與閱讀共用的選項區
  function choicesHtml(q, showZh, onPick) {
    return `<div class="choices">${q.options.map((o, i) => {
      let cls = 'choice';
      if (S.answered !== null) {
        if (i === q.answer) cls += ' correct';
        else if (i === S.answered) cls += ' wrong';
      }
      const label = S.answered === null && showZh === 'hide'
        ? `(${LETTERS[i]})`
        : `(${LETTERS[i]}) ${esc(o)}${showZh === 'hide' && q.optionsZh ? `<span class="zh">${esc(q.optionsZh[i])}</span>` : ''}`;
      return `<button class="${cls}" ${S.answered !== null ? 'disabled' : ''} onclick="App.${onPick}(${i})">${label}</button>`;
    }).join('')}</div>`;
  }

  function feedbackHtml(q, nextLabel, nextFn) {
    if (S.answered === null) return '';
    const ok = S.answered === q.answer;
    return `<div class="feedback ${ok ? 'ok' : 'bad'}">
        <b>${ok ? '✅ 答對了！' : `❌ 正確答案是 (${LETTERS[q.answer]})，這題已加入錯題本`}</b>
        <div>${esc(q.explain)}</div>
      </div>
      <button class="btn primary big" style="margin-top:12px" onclick="App.${nextFn}()">${nextLabel}</button>`;
  }

  // 聽力
  function renderListening() {
    const L = S.lesson.listening;
    const q = L.questions[S.li];
    const lang = ACCENTS[S.li % ACCENTS.length];
    const last = S.li === L.questions.length - 1;
    app.innerHTML = header() + `
      ${S.li === 0 && S.answered === null ? `<div class="tip">💡 今日聽力技巧：${esc(S.lesson.tips.listening)}</div>` : ''}
      <div class="card">
        <h3>${esc(L.part)}　<span class="muted">第 ${S.li + 1} / ${L.questions.length} 題・${ACCENT_NAME[lang]}口音</span></h3>
        <div class="scene"><div class="emoji">${q.scene}</div><p>📷 照片：${esc(q.sceneZh)}</p></div>
        <button class="btn primary" onclick="App.playListening()">▶ 播放／重播</button>
        <p class="muted">選出最符合照片的描述。選項只用聽的，作答後才顯示英文和翻譯。</p>
        ${choicesHtml(q, 'hide', 'answerListening')}
        ${feedbackHtml(q, last ? '進入閱讀 →' : '下一題 →', 'nextListening')}
      </div>`;
    if (S.answered === null) playListening();
  }

  function playListening() {
    const q = S.lesson.listening.questions[S.li];
    speakSeq(part1Script(q), ACCENTS[S.li % ACCENTS.length]);
  }

  function answerListening(i) {
    if (S.answered !== null) return;
    stopSpeech();
    const q = S.lesson.listening.questions[S.li];
    S.answered = i;
    if (i === q.answer) S.score.listening++;
    else addWrong(q.id);
    renderStep();
  }

  function nextListening() {
    stopSpeech();
    S.answered = null;
    S.li++;
    if (S.li >= S.lesson.listening.questions.length) S.step = 'reading';
    renderStep();
    window.scrollTo(0, 0);
  }

  // 閱讀
  function renderReading() {
    const R = S.lesson.reading;
    const q = R.questions[S.ri];
    const last = S.ri === R.questions.length - 1;
    app.innerHTML = header() + `
      ${S.ri === 0 && S.answered === null ? `<div class="tip">💡 今日閱讀技巧：${esc(S.lesson.tips.reading)}</div>` : ''}
      <div class="card">
        <h3>${esc(R.part)}　<span class="muted">第 ${S.ri + 1} / ${R.questions.length} 題</span></h3>
        <div class="question">${esc(q.q)}</div>
        ${S.answered !== null ? `<p class="muted">中譯：${esc(q.qZh)}</p>` : ''}
        ${choicesHtml(q, 'show', 'answerReading')}
        ${feedbackHtml(q, last ? '完成今天的課 →' : '下一題 →', 'nextReading')}
      </div>`;
  }

  function answerReading(i) {
    if (S.answered !== null) return;
    const q = S.lesson.reading.questions[S.ri];
    S.answered = i;
    if (i === q.answer) S.score.reading++;
    else addWrong(q.id);
    renderStep();
  }

  function nextReading() {
    S.answered = null;
    S.ri++;
    if (S.ri >= S.lesson.reading.questions.length) finish();
    else renderStep();
    window.scrollTo(0, 0);
  }

  // 完成
  function finish() {
    const L = S.lesson;
    const prev = state.completed[L.day];
    state.completed[L.day] = {
      listening: S.score.listening, listeningTotal: L.listening.questions.length,
      reading: S.score.reading, readingTotal: L.reading.questions.length,
      date: todayStr(), times: (prev ? prev.times : 0) + 1
    };
    if (!state.history.includes(todayStr())) state.history.push(todayStr());
    save();
    stopTimer();
    S.step = 'summary';
    renderStep();
  }

  function renderSummary() {
    const L = S.lesson;
    const mins = Math.max(1, Math.round((Date.now() - S.startedAt) / 60000));
    const total = L.listening.questions.length + L.reading.questions.length;
    const right = S.score.listening + S.score.reading;
    const pct = Math.round(right / total * 100);
    const msg = pct >= 80 ? '太棒了！保持這個節奏 💪' : pct >= 50 ? '不錯！錯的題目明天再看一次就會記住 👍' : '剛開始都是這樣，錯題本會幫你補強 🌱';
    app.innerHTML = header() + `
      <div class="card" style="text-align:center">
        <h2>🎉 Day ${L.day} 完成！</h2>
        <div class="result-big">${right} / ${total}</div>
        <p>${msg}</p>
        <p class="muted">
          聽力 ${S.score.listening}/${L.listening.questions.length}　
          閱讀 ${S.score.reading}/${L.reading.questions.length}　
          單字記得 ${S.known}/${S.queue.length}　
          用時約 ${mins} 分鐘　
          連續 ${streak()} 天 🔥
        </p>
        <div class="btn-row">
          <button class="btn" onclick="App.wrongBook()">📕 看錯題本</button>
          <button class="btn primary" onclick="App.home()">回首頁</button>
        </div>
      </div>`;
  }

  function quit() {
    if (S && S.step !== 'summary' && !confirm('要離開這一課嗎？單字進度會保留，但這課要重新開始。')) return;
    renderHome();
  }

  // ---------- 錯題本 ----------
  function renderWrongBook() {
    stopSpeech();
    hideTimer();
    S = null;
    const items = state.wrongs.filter(x => QUESTION_INDEX[x.qid]);
    const list = items.map(x => {
      const { q, day, type } = QUESTION_INDEX[x.qid];
      const title = type === 'listening'
        ? `🎧 Day ${day} 聽力：${esc(q.sceneZh)}`
        : `📖 Day ${day} 閱讀：${esc(q.q)}`;
      const options = q.options.map((o, i) =>
        `<div class="choice ${i === q.answer ? 'correct' : ''}">(${LETTERS[i]}) ${esc(o)}${q.optionsZh ? `<span class="zh">${esc(q.optionsZh[i])}</span>` : ''}</div>`
      ).join('');
      return `<details class="wrong-item">
        <summary>${title}</summary>
        ${type === 'listening' ? `<button class="btn small" style="margin:8px 0" onclick="App.playWrong('${x.qid}')">▶ 再聽一次</button>` : `<p class="muted">中譯：${esc(q.qZh)}</p>`}
        <div class="choices">${options}</div>
        <div class="feedback ok">${esc(q.explain)}</div>
        <button class="btn small" style="margin-top:8px" onclick="App.removeWrong('${x.qid}')">✓ 已經會了，移出錯題本</button>
      </details>`;
    }).join('');

    app.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <h2 style="margin:0">📕 錯題本（${items.length} 題）</h2>
          <button class="btn small" onclick="App.home()">回首頁</button>
        </div>
        <p class="muted">點題目展開答案和解析。聽力題建議先按「再聽一次」，自己想答案後再看。</p>
      </div>
      ${list || '<div class="card"><p>目前沒有錯題，太好了！</p></div>'}`;
  }

  function playWrong(qid) {
    const info = QUESTION_INDEX[qid];
    if (info) speakSeq(part1Script(info.q), info.lang);
  }

  function removeWrong(qid) {
    state.wrongs = state.wrongs.filter(x => x.qid !== qid);
    save();
    renderWrongBook();
  }

  // ---------- 其他 ----------
  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
    a.href = URL.createObjectURL(blob);
    a.download = `toeic_progress_${todayStr()}_${time}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function mergeState(local, incoming) {
    const merged = JSON.parse(JSON.stringify(local));
    Object.entries(incoming.completed || {}).forEach(([day, c]) => {
      const mine = merged.completed[day];
      if (!mine || c.date > mine.date || (c.date === mine.date && (c.times || 0) > (mine.times || 0))) {
        merged.completed[day] = c;
      }
    });
    merged.history = Array.from(new Set(merged.history.concat(incoming.history || []))).sort();
    Object.entries(incoming.words || {}).forEach(([w, r]) => {
      const mine = merged.words[w];
      if (!mine || r.due > mine.due) merged.words[w] = r;
    });
    (incoming.wrongs || []).forEach(x => {
      if (!merged.wrongs.some(y => y.qid === x.qid)) merged.wrongs.push(x);
    });
    return merged;
  }

  function importData(input) {
    const file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      let incoming;
      try {
        incoming = JSON.parse(reader.result);
      } catch (e) {
        alert('這個檔案無法讀取，請選擇「匯出學習紀錄」產生的 .json 檔。');
        return;
      }
      if (!incoming || typeof incoming.completed !== 'object' || !Array.isArray(incoming.history)) {
        alert('這不是學習紀錄檔，請選擇「匯出學習紀錄」產生的 .json 檔。');
        return;
      }
      if (!confirm('要把這個紀錄合併到這台裝置嗎？（合併前會自動保留一份目前紀錄的備份）')) return;
      localStorage.setItem(`${STORE_KEY}_backup_${Date.now()}`, JSON.stringify(state));
      state = mergeState(state, incoming);
      save();
      alert(`合併完成！已完成 ${Object.keys(state.completed).length} 課，錯題 ${state.wrongs.length} 題。`);
      renderHome();
    };
    reader.readAsText(file);
  }

  function setRate(v) {
    state.settings.rate = Number(v);
    save();
  }

  window.App = {
    home: renderHome,
    start,
    quit,
    flip() { S.flipped = true; renderStep(); },
    sayWord() { say(S.queue[S.wi].w); },
    sayExample() { say(S.queue[S.wi].ex); },
    rateWord,
    playListening,
    answerListening,
    nextListening,
    answerReading,
    nextReading,
    wrongBook: renderWrongBook,
    playWrong,
    removeWrong,
    exportData,
    importData,
    setRate,
    testVoice
  };

  async function testVoice() {
    const samples = { 'en-US': 'American', 'en-GB': 'British', 'en-AU': 'Australian' };
    stopSpeech();
    const token = playToken;
    for (const [lang, name] of Object.entries(samples)) {
      if (token !== playToken) return;
      await speakOne(`This is the ${name} accent.`, lang);
      await sleep(400);
    }
  }

  renderHome();
})();
