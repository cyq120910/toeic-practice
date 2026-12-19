(function () {
  'use strict';

  const STORE_KEY = 'toeic_practice_v1';
  const ACCENTS = ['en-US', 'en-GB', 'en-AU', 'en-US'];
  const ACCENT_NAME = { 'en-US': '美式', 'en-GB': '英式', 'en-AU': '澳式' };
  const REVIEW_INTERVALS = [1, 2, 4, 7, 15];
  const LETTERS = 'ABCD';
  const SECTION_DEFAULT_TYPE = { listening: 'p1', reading: 'p5' };
  const TYPE_LABEL = {
    p1: 'Part 1 照片描述', p2: 'Part 2 應答問題', p3: 'Part 3 簡短對話', p4: 'Part 4 簡短獨白',
    p5: 'Part 5 句子填空', p6: 'Part 6 段落填空', p7: 'Part 7 閱讀理解'
  };
  const TYPE_HINT = {
    p1: '聽四句描述，選出最符合照片的一句。選項只用聽的，作答後才顯示英文和翻譯。',
    p2: '聽一句話和三個回應，選出最適當的回應。全部只用聽的，作答後才顯示原文。',
    p3: '先花幾秒看題目和選項，準備好再按播放。聽完對話後作答。',
    p4: '先花幾秒看題目和選項，準備好再按播放。聽完獨白後作答。',
    p5: '選出最適合填入空格的答案。',
    p6: '閱讀短文，選出最適合填入每個空格的答案。',
    p7: '先看題目再讀文章，找到答案所在的句子。'
  };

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
  const typeOf = (item, section) => item.type || SECTION_DEFAULT_TYPE[section];
  const subsOf = item => item.questions || [item];
  const countSubs = items => items.reduce((n, it) => n + subsOf(it).length, 0);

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

  LESSONS.sort((a, b) => a.day - b.day);
  const WORD_INDEX = {};
  const QUESTION_INDEX = {};
  LESSONS.forEach(lesson => {
    lesson.words.forEach(w => { WORD_INDEX[w.w] = w; });
    ['listening', 'reading'].forEach(section => {
      lesson[section].questions.forEach((item, i) => {
        const info = { item, index: i, day: lesson.day, section, type: typeOf(item, section), lang: ACCENTS[i % ACCENTS.length] };
        subsOf(item).forEach((sub, k) => { QUESTION_INDEX[sub.id] = Object.assign({ sub, k }, info); });
      });
    });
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
  const MALE_VOICE = /david|mark|guy|ryan|james|william|george|daniel|fred|aaron|arthur|gordon|thomas|oliver|alex|christopher|eric|roger|brian|andrew|liam|male/i;
  const FEMALE_VOICE = /zira|jenny|aria|samantha|karen|hazel|susan|libby|natasha|catherine|moira|tessa|serena|sonia|michelle|ava|emma|victoria|kate|allison|female/i;
  let voices = [];
  function loadVoices() { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
  if (window.speechSynthesis) {
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
  }
  // who: 'M' / 'W' / undefined。找不到對應性別的聲音時，用音高區分兩位說話者
  function pickVoice(lang, who) {
    const norm = v => v.lang.replace('_', '-');
    const same = voices.filter(v => norm(v) === lang);
    const pool = same.length ? same : voices.filter(v => norm(v).startsWith('en'));
    const best = list => list.find(v => /natural|online|enhanced|premium/i.test(v.name)) || list[0];
    const re = who === 'M' ? MALE_VOICE : who === 'W' ? FEMALE_VOICE : null;
    if (re) {
      const matched = pool.filter(v => re.test(v.name) && !(who === 'M' && FEMALE_VOICE.test(v.name)));
      if (matched.length) return { voice: best(matched), pitch: 1 };
    }
    return { voice: best(pool), pitch: who === 'M' ? 0.8 : who === 'W' ? 1.2 : 1 };
  }

  let playToken = 0;
  function stopSpeech() {
    playToken++;
    if (window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel();
  }
  function speakOne(text, lang, who) {
    return new Promise(resolve => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      const { voice, pitch } = pickVoice(lang, who);
      if (voice) u.voice = voice;
      u.pitch = pitch;
      u.rate = state.settings.rate;
      // iOS Safari 有時不會觸發 onend，用預估時間當保險
      const fallback = setTimeout(resolve, 2000 + text.length * 120 / u.rate);
      const done = () => { clearTimeout(fallback); resolve(); };
      u.onend = done;
      u.onerror = done;
      speechSynthesis.speak(u);
    });
  }
  // items: [{ t: 文字, pause: 毫秒, who }]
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
      await speakOne(it.t, lang, it.who);
      if (token !== playToken) return;
      await sleep(it.pause);
    }
  }
  function say(text, lang = 'en-US') { speakSeq([{ t: text, pause: 0 }], lang); }

  function itemScript(item, type, index) {
    const items = [];
    if (type === 'p1') {
      item.options.forEach((o, i) => {
        items.push({ t: LETTERS[i], pause: 250 });
        items.push({ t: o, pause: 900 });
      });
    } else if (type === 'p2') {
      const asker = index % 2 === 0 ? 'W' : 'M';
      const answerer = asker === 'W' ? 'M' : 'W';
      items.push({ t: item.prompt, pause: 1000, who: asker });
      item.options.forEach((o, i) => {
        items.push({ t: LETTERS[i], pause: 250, who: answerer });
        items.push({ t: o, pause: 900, who: answerer });
      });
    } else if (type === 'p3' || type === 'p4') {
      item.lines.forEach(ln => items.push({ t: ln.text, pause: type === 'p3' ? 500 : 350, who: ln.who }));
    }
    return items;
  }

  // ---------- 計時器 ----------
  let timerId = null;
  let remain = 0;
  function renderTimer() {
    const m = Math.floor(remain / 60), s = remain % 60;
    timerEl.textContent = `⏱ ${m}:${String(s).padStart(2, '0')}`;
  }
  function startTimer(minutes) {
    stopTimer();
    remain = minutes * 60;
    timerEl.hidden = false;
    timerEl.classList.remove('done');
    renderTimer();
    timerId = setInterval(() => {
      remain--;
      if (remain <= 0) {
        stopTimer();
        timerEl.textContent = '⏰ 時間到了！把這課做完就休息吧';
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
        cards += `<div class="day locked"><b>Day ${d}</b><small>即將開放</small></div>`;
      }
    }

    const startBtn = next
      ? `<button class="btn primary big" onclick="App.start(${next.day})">▶ 開始今天的課：Day ${next.day}「${esc(next.title)}」</button>`
      : `<button class="btn primary big" onclick="App.wrongBook()">🎉 30 天課程都完成了！去錯題本複習</button>`;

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
        <p class="muted">每天約 15 分鐘：單字 → 聽力 → 閱讀。第 1 週 Part 1＋5、第 2 週 Part 2＋5、第 3 週 Part 3/4＋6/7、第 4 週全部混合，Day 29–30 迷你模擬考。</p>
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
    const queue = review.concat(lesson.words);
    S = {
      lesson, step: queue.length ? 'words' : 'listening',
      queue, wi: 0, flipped: false, known: 0,
      idx: { listening: 0, reading: 0 }, answers: [],
      score: { listening: 0, reading: 0 },
      startedAt: Date.now()
    };
    startTimer(lesson.minutes || 15);
    if (S.step === 'words') renderStep();
    else enterItem();
    window.scrollTo(0, 0);
  }

  function stepsBar() {
    const idx = STEPS.findIndex(s => s[0] === S.step);
    return `<div class="steps">${STEPS.map((s, i) => `<div class="${i === idx ? 'active' : i < idx ? 'past' : ''}">${s[1]}</div>`).join('')}</div>`;
  }

  function header() {
    return `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px">
      <h2 style="margin:0">Day ${S.lesson.day}：${esc(S.lesson.title)}</h2>
      <button class="btn small" onclick="App.quit()">離開</button>
    </div>${stepsBar()}`;
  }

  function renderStep() {
    if (S.step === 'words') renderWords();
    else if (S.step === 'summary') renderSummary();
    else renderItem();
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
    if (S.wi >= S.queue.length) {
      S.step = 'listening';
      enterItem();
    } else {
      renderStep();
    }
  }

  // 聽力與閱讀題
  function current() {
    const section = S.step;
    const list = S.lesson[section].questions;
    const index = S.idx[section];
    const item = list[index];
    return { section, list, index, item, type: typeOf(item, section), subs: subsOf(item) };
  }

  function enterItem() {
    S.answers = [];
    renderItem();
    const { section, item, type, index } = current();
    if (section === 'listening' && (type === 'p1' || type === 'p2')) speakSeq(itemScript(item, type, index), ACCENTS[index % ACCENTS.length]);
  }

  function playCurrent() {
    const { item, type, index } = current();
    speakSeq(itemScript(item, type, index), ACCENTS[index % ACCENTS.length]);
  }

  function passageHtml(text, blanks) {
    let html = esc(text);
    if (blanks) {
      html = html.replace(/\[(\d)\]/g, (m, n) => {
        const k = Number(n) - 1;
        const sub = blanks[k];
        const filled = sub && S.answers[k] !== undefined ? esc(sub.options[sub.answer]) : `&nbsp;(${n})&nbsp;`;
        return `<span class="blank ${sub && S.answers[k] !== undefined ? 'filled' : ''}">${filled}</span>`;
      });
    }
    return `<div class="passage">${html}</div>`;
  }

  function transcriptHtml(item) {
    return `<div class="transcript">${item.lines.map(ln =>
      `<p><b>${ln.who === 'M' ? '👨 男' : '👩 女'}：</b>${esc(ln.text)}<span class="zh">${esc(ln.zh)}</span></p>`).join('')}</div>`;
  }

  function contextHtml(item, type, done) {
    if (type === 'p1') {
      return `<div class="scene"><div class="emoji">${item.scene}</div><p>📷 照片：${esc(item.sceneZh)}</p></div>
        <button class="btn primary" onclick="App.playCurrent()">▶ 播放／重播</button>`;
    }
    if (type === 'p2') {
      return `<button class="btn primary" onclick="App.playCurrent()">▶ 播放／重播</button>
        ${done ? `<div class="feedback neutral"><b>題目：</b>${esc(item.prompt)}<span class="zh">${esc(item.promptZh)}</span></div>` : ''}`;
    }
    if (type === 'p3' || type === 'p4') {
      return `<p><b>情境：</b>${esc(item.context)}</p>
        ${item.graphic ? `<pre class="graphic">${esc(item.graphic)}</pre>` : ''}
        <button class="btn primary" onclick="App.playCurrent()">▶ 播放／重播</button>
        ${done ? `<details class="script" open><summary>聽力原文與翻譯</summary>${transcriptHtml(item)}</details>` : ''}`;
    }
    if (type === 'p5') return '';
    if (type === 'p6') {
      return `<h3 class="passage-title">${esc(item.title)}</h3>${passageHtml(item.passage, item.questions)}
        ${done ? `<details class="script"><summary>全文翻譯</summary><div class="passage">${esc(item.passageZh)}</div></details>` : ''}`;
    }
    if (type === 'p7') {
      return item.passages.map(p => `<h3 class="passage-title">${esc(p.label)}</h3>${passageHtml(p.text)}`).join('') +
        (done ? `<details class="script"><summary>全文翻譯</summary><div class="passage">${esc(item.passageZh)}</div></details>` : '');
    }
    return '';
  }

  function subHtml(type, sub, k, total) {
    const answered = S.answers[k] !== undefined;
    const hideText = (type === 'p1' || type === 'p2') && !answered;
    let head = '';
    if (type === 'p5') head = `<div class="question">${esc(sub.q)}</div>${answered ? `<p class="muted">中譯：${esc(sub.qZh)}</p>` : ''}`;
    else if (type === 'p6') head = `<div class="question">空格 (${k + 1})</div>`;
    else if (sub.q) head = `<div class="question"><span class="muted">${total > 1 ? `${k + 1}. ` : ''}</span>${esc(sub.q)}${answered && sub.qZh ? `<span class="zh">${esc(sub.qZh)}</span>` : ''}</div>`;

    const choices = sub.options.map((o, i) => {
      let cls = 'choice';
      if (answered) {
        if (i === sub.answer) cls += ' correct';
        else if (i === S.answers[k]) cls += ' wrong';
      }
      const zh = answered && sub.optionsZh ? `<span class="zh">${esc(sub.optionsZh[i])}</span>` : '';
      const label = hideText ? `(${LETTERS[i]})` : `(${LETTERS[i]}) ${esc(o)}${zh}`;
      return `<button class="${cls}" ${answered ? 'disabled' : ''} onclick="App.answer(${k},${i})">${label}</button>`;
    }).join('');

    const ok = answered && S.answers[k] === sub.answer;
    const feedback = answered ? `<div class="feedback ${ok ? 'ok' : 'bad'}">
        <b>${ok ? '✅ 答對了！' : `❌ 正確答案是 (${LETTERS[sub.answer]})，已加入錯題本`}</b>
        <div>${esc(sub.explain)}</div></div>` : '';
    return `<div class="sub">${head}<div class="choices">${choices}</div>${feedback}</div>`;
  }

  function renderItem() {
    const { section, list, index, item, type, subs } = current();
    const done = subs.every((_, k) => S.answers[k] !== undefined);
    const last = index === list.length - 1;
    const lang = ACCENTS[index % ACCENTS.length];
    const tip = index === 0 && !S.answers.length
      ? `<div class="tip">💡 今日${section === 'listening' ? '聽力' : '閱讀'}技巧：${esc(S.lesson.tips[section])}</div>` : '';
    const nextLabel = !last ? '下一題 →' : section === 'listening' ? '進入閱讀 →' : '完成今天的課 →';

    app.innerHTML = header() + tip + `
      <div class="card">
        <h3>${TYPE_LABEL[type]}　<span class="muted">第 ${index + 1} / ${list.length} 題${section === 'listening' ? `・${ACCENT_NAME[lang]}口音` : ''}</span></h3>
        <p class="muted">${TYPE_HINT[type]}</p>
        ${contextHtml(item, type, done)}
        ${subs.map((sub, k) => subHtml(type, sub, k, subs.length)).join('')}
        ${done ? `<button class="btn primary big" style="margin-top:12px" onclick="App.next()">${nextLabel}</button>` : ''}
      </div>`;
  }

  function answer(k, i) {
    if (S.answers[k] !== undefined) return;
    const { section, type, subs } = current();
    const sub = subs[k];
    S.answers[k] = i;
    if (i === sub.answer) S.score[section]++;
    else addWrong(sub.id);
    if (type === 'p1' || type === 'p2') stopSpeech();
    renderItem();
  }

  function next() {
    stopSpeech();
    const { section, list } = current();
    S.idx[section]++;
    if (S.idx[section] >= list.length) {
      if (section === 'listening') {
        S.step = 'reading';
        enterItem();
      } else {
        finish();
      }
    } else {
      enterItem();
    }
    window.scrollTo(0, 0);
  }

  // 完成
  function finish() {
    const L = S.lesson;
    const prev = state.completed[L.day];
    state.completed[L.day] = {
      listening: S.score.listening, listeningTotal: countSubs(L.listening.questions),
      reading: S.score.reading, readingTotal: countSubs(L.reading.questions),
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
    const c = state.completed[L.day];
    const mins = Math.max(1, Math.round((Date.now() - S.startedAt) / 60000));
    const total = c.listeningTotal + c.readingTotal;
    const right = c.listening + c.reading;
    const pct = Math.round(right / total * 100);
    const msg = pct >= 80 ? '太棒了！保持這個節奏 💪' : pct >= 50 ? '不錯！錯的題目明天再看一次就會記住 👍' : '剛開始都是這樣，錯題本會幫你補強 🌱';
    app.innerHTML = header() + `
      <div class="card" style="text-align:center">
        <h2>🎉 Day ${L.day} 完成！</h2>
        <div class="result-big">${right} / ${total}</div>
        <p>${msg}</p>
        <p class="muted">
          聽力 ${c.listening}/${c.listeningTotal}　
          閱讀 ${c.reading}/${c.readingTotal}　
          ${S.queue.length ? `單字記得 ${S.known}/${S.queue.length}　` : ''}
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
  function wrongTitle(info) {
    const { item, sub, day, type, k } = info;
    const icon = info.section === 'listening' ? '🎧' : '📖';
    const part = TYPE_LABEL[type].split(' ')[0] + ' ' + TYPE_LABEL[type].split(' ')[1];
    let text = '';
    if (type === 'p1') text = item.sceneZh;
    else if (type === 'p2') text = item.prompt;
    else if (type === 'p5') text = sub.q;
    else if (type === 'p6') text = `${item.title} 空格 (${k + 1})`;
    else text = sub.q;
    return `${icon} Day ${day} ${part}：${esc(text)}`;
  }

  function renderWrongBook() {
    stopSpeech();
    hideTimer();
    S = null;
    const items = state.wrongs.filter(x => QUESTION_INDEX[x.qid]);
    const list = items.map(x => {
      const info = QUESTION_INDEX[x.qid];
      const { item, sub, type } = info;
      let context = '';
      if (info.section === 'listening') context += `<button class="btn small" style="margin:8px 0" onclick="App.playWrong('${x.qid}')">▶ 再聽一次</button>`;
      if (type === 'p2') context += `<div class="feedback neutral">${esc(item.prompt)}<span class="zh">${esc(item.promptZh)}</span></div>`;
      if (type === 'p3' || type === 'p4') {
        context += `<p class="muted">情境：${esc(item.context)}</p>${item.graphic ? `<pre class="graphic">${esc(item.graphic)}</pre>` : ''}
          <details class="script"><summary>聽力原文與翻譯</summary>${transcriptHtml(item)}</details>`;
      }
      if (type === 'p5') context += `<p class="muted">中譯：${esc(sub.qZh)}</p>`;
      if (type === 'p6') context += `<details class="script"><summary>短文</summary><div class="passage">${esc(item.passage)}</div><div class="passage muted">${esc(item.passageZh)}</div></details>`;
      if (type === 'p7') context += `<details class="script"><summary>文章</summary>${item.passages.map(p => `<h3 class="passage-title">${esc(p.label)}</h3><div class="passage">${esc(p.text)}</div>`).join('')}<div class="passage muted">${esc(item.passageZh)}</div></details>`;
      if ((type === 'p3' || type === 'p4' || type === 'p7') && sub.q) context += `<div class="question">${esc(sub.q)}${sub.qZh ? `<span class="zh">${esc(sub.qZh)}</span>` : ''}</div>`;

      const options = sub.options.map((o, i) =>
        `<div class="choice ${i === sub.answer ? 'correct' : ''}">(${LETTERS[i]}) ${esc(o)}${sub.optionsZh ? `<span class="zh">${esc(sub.optionsZh[i])}</span>` : ''}</div>`
      ).join('');
      return `<details class="wrong-item">
        <summary>${wrongTitle(info)}</summary>
        ${context}
        <div class="choices">${options}</div>
        <div class="feedback ok">${esc(sub.explain)}</div>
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
    if (info) speakSeq(itemScript(info.item, info.type, info.index), info.lang);
  }

  function removeWrong(qid) {
    state.wrongs = state.wrongs.filter(x => x.qid !== qid);
    save();
    renderWrongBook();
  }

  // ---------- 匯出／匯入 ----------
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
        alert('這個檔案無法讀取，請選擇「匯出紀錄」產生的 .json 檔。');
        return;
      }
      if (!incoming || typeof incoming.completed !== 'object' || !Array.isArray(incoming.history)) {
        alert('這不是學習紀錄檔，請選擇「匯出紀錄」產生的 .json 檔。');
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

  function testVoice() {
    speakSeq([
      { t: 'This is the American accent.', pause: 400, who: 'W' },
      { t: 'And this is a male voice for conversations.', pause: 400, who: 'M' }
    ], 'en-US');
  }

  window.App = {
    home: renderHome,
    start,
    quit,
    flip() { S.flipped = true; renderStep(); },
    sayWord() { say(S.queue[S.wi].w); },
    sayExample() { say(S.queue[S.wi].ex); },
    rateWord,
    playCurrent,
    answer,
    next,
    wrongBook: renderWrongBook,
    playWrong,
    removeWrong,
    exportData,
    importData,
    setRate,
    testVoice
  };

  renderHome();
})();
