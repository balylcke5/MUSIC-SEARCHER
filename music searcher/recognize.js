const $ = s => document.querySelector(s);

const I18N = {
  ru: {
    brandSub: 'сканер аудио-отпечатков // v3.1',
    tipSound: 'Звуковые сигналы', tipTheme: 'Переключить тему', tipSettings: 'Настройки', tipLang: 'Switch to English',
    step1: 'ОТКРОЙ ВКЛАДКУ С МУЗЫКОЙ', step2: 'ВЕРНИСЬ СЮДА', step3: 'ЗАПУСТИ СКАН',
    scan: 'СКАН', abort: 'ПРЕРВАТЬ',
    stIdle: 'ОЖИДАНИЕ СИГНАЛА', stIdleSub: 'Запусти скан — система послушает вкладку и определит трек по аудио-отпечатку',
    stPicker: 'ВЫБЕРИ ИСТОЧНИК', stPickerSub: 'В окне Chrome: «Вкладка Chrome» → нужная вкладка → галочка «Транслировать звук вкладки» → «Поделиться»',
    stRec: 'СКАНИРОВАНИЕ…', stSampling: 'Сэмплирование аудио // осталось {n} с',
    stSearch: 'ПОИСК В БАЗЕ…', stSearchSub: 'Отправляю аудио-отпечаток в базу AudD',
    stNone: 'НЕТ СОВПАДЕНИЙ', stNoneSub: 'Попробуй другой фрагмент: пусть музыка играет чисто, без разговоров поверх, и погромче.',
    stNoAudio: 'НЕТ АУДИО-ДОРОЖКИ', stNoAudioSub: 'В окне выбора обязательно поставь галочку «Транслировать звук вкладки» внизу — без неё записывается только картинка.',
    stWeak: 'СИГНАЛ СЛИШКОМ СЛАБЫЙ', stWeakSub: 'Записалось слишком мало звука. Проверь, что музыка играет и громкость не на нуле.',
    stNet: 'СБОЙ СЕТИ', stNetSub: 'Не удалось связаться с AudD. Проверь интернет и попробуй ещё раз.',
    stApi: 'ОШИБКА API',
    deniedSub: 'Доступ отменён. Запусти скан и разреши захват вкладки.',
    captureFailSub: 'Не удалось открыть захват: {msg}',
    logReady: 'система готова // ожидание сигнала', logNoKey: 'API ключ не задан',
    logCaptureReq: 'запрос доступа к захвату вкладки…', logDenied: 'захват отклонён: {msg}',
    logNoAudio: 'аудио-дорожка не найдена', logRec: 'запись аудио // {n} с',
    logSend: 'отправка отпечатка в базу AudD…', logMatch: 'совпадение: {a} — {t}',
    logNoMatch: 'совпадений в базе не найдено', logApiErr: 'API error {code}: {msg}', logNet: 'сетевой сбой: {msg}',
    logAbort: 'сканирование прервано оператором', logPurge: 'архив очищен', logRestore: 'архив восстановлен',
    logKeySaved: 'API ключ сохранён', logKeyDeleted: 'API ключ удалён', logReset: 'factory reset выполнен',
    logLang: 'язык интерфейса: {lang}',
    toastNoKey: 'API ключ не задан — открой audd.io и вставь токен', toastAbort: 'Сканирование прервано',
    toastCopied: 'Скопировано', toastResultCopied: 'Результат скопирован в буфер',
    toastPurged: 'Архив очищен', toastRestored: 'Архив восстановлен',
    toastKeySaved: 'API ключ сохранён', toastKeyEmpty: 'Поле пустое — ключ удалён', toastKeyDeleted: 'Ключ удалён',
    toastReset: 'Настройки сброшены // ключ и язык сохранены',
    toastThemeDark: 'Тёмная тема активна', toastThemeLight: 'Светлая тема активна',
    toastSoundOn: 'Звуковые сигналы включены', toastSoundOff: 'Звуковые сигналы выключены',
    toastService: 'Основной сервис: {name}', toastLang: 'Язык: Русский',
    undo: 'ОТМЕНИТЬ',
    matchKicker: '// СОВПАДЕНИЕ НАЙДЕНО', openIn: 'ОТКРЫТЬ: {service}', openTrack: 'ОТКРЫТЬ ТРЕК',
    noteYandex: 'Яндекс Музыка откроется с поиском «{q}»', noteDirect: 'Прямая ссылка на трек // {service}',
    copy: 'КОПИЯ', rescan: 'ПОВТОР',
    searchLog: 'ЖУРНАЛ ПОИСКА', purge: 'ОЧИСТИТЬ', filterPh: 'фильтр: название / исполнитель / альбом…',
    sortNew: 'НОВЫЕ', sortOld: 'СТАРЫЕ', sortAz: 'А→Я',
    emptyArchive: 'Архив пуст. Найденные треки появятся здесь.', emptyFilter: 'Ничего не найдено по запросу.',
    delAria: 'Удалить', openInTip: 'Откроется в {name}',
    signalDetected: 'СИГНАЛ ОБНАРУЖЕН ▸ ', noSignal: 'НЕТ СИГНАЛА // включи музыку во вкладке',
    cfgTitle: 'НАСТРОЙКИ СИСТЕМЫ',
    secLang: '[ ЯЗЫК ]', secLook: '[ ВНЕШНИЙ ВИД ]', secRec: '[ РАСПОЗНАВАНИЕ ]', secApi: '[ API КЛЮЧ ]',
    themeLight: 'СВЕТЛАЯ', themeDark: 'ТЁМНАЯ', themeAuto: 'АВТО',
    hue: 'ОТТЕНОК СИГНАЛА', viz: 'ВИЗУАЛИЗАЦИЯ', vizRing: 'КОЛЬЦО', vizBars: 'ПОЛОСЫ', vizOff: 'ВЫКЛ',
    sampleLen: 'ДЛИТЕЛЬНОСТЬ ЗАПИСИ', unitSec: 'с', primarySvc: 'ОСНОВНОЙ СЕРВИС',
    autoCopy: 'АВТОКОПИРОВАНИЕ РЕЗУЛЬТАТА', pings: 'ЗВУКОВЫЕ СИГНАЛЫ',
    saveKey: 'СОХРАНИТЬ КЛЮЧ', deleteKey: 'УДАЛИТЬ',
    keyStored: '● КЛЮЧ СОХРАНЁН ····{tail}', keyMissing: '○ КЛЮЧ НЕ ЗАДАН // распознавание недоступно',
    getToken: 'ПОЛУЧИТЬ БЕСПЛАТНЫЙ КЛЮЧ @ audd.io ▸', factoryReset: 'СБРОС НАСТРОЕК',
    langRu: 'РУССКИЙ', langEn: 'ENGLISH', langName: 'Русский',
    eventLog: 'ЖУРНАЛ СОБЫТИЙ', svcYandex: 'ЯНДЕКС МУЗЫКА',
    apiBadKey: 'Ключ AudD неверный или исчерпан. Проверь его в настройках.',
    apiLimit: 'Лимит запросов AudD исчерпан. Попробуй позже или смени тариф.',
    apiUnknown: 'Неизвестная ошибка API',
    untitled: 'Без названия', unknownArtist: 'Неизвестный исполнитель'
  },
  en: {
    brandSub: 'audio fingerprint scanner // v3.1',
    tipSound: 'Sonar pings', tipTheme: 'Toggle theme', tipSettings: 'Settings', tipLang: 'Переключить на русский',
    step1: 'OPEN A TAB WITH MUSIC', step2: 'COME BACK HERE', step3: 'START SCAN',
    scan: 'SCAN', abort: 'ABORT',
    stIdle: 'AWAITING SIGNAL', stIdleSub: 'Start a scan — the system listens to the tab and identifies the track by its audio fingerprint',
    stPicker: 'SELECT SOURCE', stPickerSub: 'In the Chrome dialog: "Chrome Tab" → your tab → check "Share tab audio" → "Share"',
    stRec: 'SCANNING…', stSampling: 'Sampling audio // {n}s left',
    stSearch: 'SEARCHING DATABASE…', stSearchSub: 'Sending the audio fingerprint to the AudD database',
    stNone: 'NO MATCH', stNoneSub: 'Try another segment: let the music play cleanly, without voices over it, and turn it up.',
    stNoAudio: 'NO AUDIO TRACK', stNoAudioSub: 'In the picker you must check "Share tab audio" at the bottom — otherwise only video is captured.',
    stWeak: 'SIGNAL TOO WEAK', stWeakSub: 'Too little audio was recorded. Make sure music is playing and volume is not at zero.',
    stNet: 'NETWORK FAILURE', stNetSub: 'Could not reach AudD. Check your connection and try again.',
    stApi: 'API ERROR',
    deniedSub: 'Access denied. Start a scan and allow tab capture.',
    captureFailSub: 'Could not open capture: {msg}',
    logReady: 'system ready // awaiting signal', logNoKey: 'API key missing',
    logCaptureReq: 'requesting tab capture permission…', logDenied: 'capture denied: {msg}',
    logNoAudio: 'audio track not found', logRec: 'recording audio // {n}s',
    logSend: 'sending fingerprint to AudD…', logMatch: 'match: {a} — {t}',
    logNoMatch: 'no match in database', logApiErr: 'API error {code}: {msg}', logNet: 'network failure: {msg}',
    logAbort: 'scan aborted by operator', logPurge: 'archive purged', logRestore: 'archive restored',
    logKeySaved: 'API key stored', logKeyDeleted: 'API key deleted', logReset: 'factory reset complete',
    logLang: 'interface language: {lang}',
    toastNoKey: 'API key missing — open audd.io and paste your token', toastAbort: 'Scan aborted',
    toastCopied: 'Copied', toastResultCopied: 'Result copied to clipboard',
    toastPurged: 'Archive purged', toastRestored: 'Archive restored',
    toastKeySaved: 'API key stored', toastKeyEmpty: 'Field empty — key deleted', toastKeyDeleted: 'Key deleted',
    toastReset: 'Settings reset // key & language kept',
    toastThemeDark: 'Dark theme active', toastThemeLight: 'Light theme active',
    toastSoundOn: 'Sonar pings enabled', toastSoundOff: 'Sonar pings muted',
    toastService: 'Primary service: {name}', toastLang: 'Language: English',
    undo: 'UNDO',
    matchKicker: '// MATCH CONFIRMED', openIn: 'OPEN IN {service}', openTrack: 'OPEN TRACK',
    noteYandex: 'Yandex Music opens with search "{q}"', noteDirect: 'Direct track link // {service}',
    copy: 'COPY', rescan: 'RESCAN',
    searchLog: 'SEARCH LOG', purge: 'PURGE', filterPh: 'filter: title / artist / album…',
    sortNew: 'NEWEST', sortOld: 'OLDEST', sortAz: 'A→Z',
    emptyArchive: 'Archive is empty. Found tracks will appear here.', emptyFilter: 'Nothing matches your query.',
    delAria: 'Delete', openInTip: 'Opens in {name}',
    signalDetected: 'SIGNAL DETECTED ▸ ', noSignal: 'NO SIGNAL // start music in a tab',
    cfgTitle: 'SYSTEM CONFIG',
    secLang: '[ LANGUAGE ]', secLook: '[ APPEARANCE ]', secRec: '[ RECOGNITION ]', secApi: '[ API KEY ]',
    themeLight: 'LIGHT', themeDark: 'DARK', themeAuto: 'AUTO',
    hue: 'SIGNAL HUE', viz: 'VISUALIZER', vizRing: 'RADIAL RING', vizBars: 'SPECTRUM BARS', vizOff: 'DISABLED',
    sampleLen: 'SAMPLE LENGTH', unitSec: 's', primarySvc: 'PRIMARY SERVICE',
    autoCopy: 'AUTO-COPY RESULT', pings: 'SONAR PINGS',
    saveKey: 'SAVE KEY', deleteKey: 'DELETE',
    keyStored: '● KEY STORED ····{tail}', keyMissing: '○ KEY MISSING // recognition unavailable',
    getToken: 'GET FREE TOKEN @ audd.io ▸', factoryReset: 'FACTORY RESET',
    langRu: 'РУССКИЙ', langEn: 'ENGLISH', langName: 'English',
    eventLog: 'EVENT LOG', svcYandex: 'YANDEX MUSIC',
    apiBadKey: 'AudD key is invalid or exhausted. Check it in settings.',
    apiLimit: 'AudD request limit reached. Try later or change your plan.',
    apiUnknown: 'Unknown API error',
    untitled: 'Untitled', unknownArtist: 'Unknown artist'
  }
};

const DEFAULTS = { theme: 'system', token: '', duration: 12, sound: true, autoCopy: false, hue: 152, viz: 'ring', service: 'yandex', lang: 'ru' };
const SERVICES = {
  yandex: { ic: 'Я', color: '#ffdb4d' },
  spotify: { name: 'SPOTIFY', ic: '♫', color: '#1ed760' },
  apple: { name: 'APPLE MUSIC', ic: '', color: '#fa57c1' },
  deezer: { name: 'DEEZER', ic: '≡', color: '#a238ff' },
  audd: { name: 'AUDD LINK', ic: '♪', color: '#38bdf8' }
};
const ORDER = ['yandex', 'spotify', 'apple', 'deezer', 'audd'];

let S = { ...DEFAULTS };
let phase = 'idle';
let stream = null, actx = null, analyser = null, recorder = null, rafId = 0, startTs = 0, freqPrev = null, masterCtx = null;
let history = [];
let lastR = null, lastLinks = null, lastStampDate = null;
let hQuery = '', hSort = 'new';
let statusState = { title: 'stIdle', sub: 'stIdleSub', cls: '', vars: {}, raw: null };
let logStore = [];
const mq = matchMedia('(prefers-color-scheme: dark)');
const stage = $('#stage'), statusTitle = $('#statusTitle'), statusSub = $('#statusSub');
const prog = $('#prog'), viz = $('#viz'), vctx = viz.getContext('2d');

function t(key, vars) {
  let s = (I18N[S.lang] && I18N[S.lang][key]) || I18N.en[key] || key;
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
  return s;
}
function svcName(k) { return k === 'yandex' ? t('svcYandex') : SERVICES[k].name; }
function locale() { return S.lang === 'ru' ? 'ru-RU' : 'en-US'; }

function loadSettings() {
  return new Promise(res => chrome.storage.sync.get(DEFAULTS, d => { S = { ...DEFAULTS, ...d }; res(); }));
}
function saveSettings(patch) {
  S = { ...S, ...patch };
  chrome.storage.sync.set(patch);
}
function resolvedTheme() { return S.theme === 'system' ? (mq.matches ? 'dark' : 'light') : S.theme; }
function applyTheme() { document.documentElement.dataset.theme = resolvedTheme(); }
function applyHue() {
  document.documentElement.style.setProperty('--sig-h', S.hue);
  $('#hueVal').textContent = S.hue + '°';
}
function applySound() {
  document.body.classList.toggle('muted', !S.sound);
  $('#soundTgl').checked = S.sound;
}
mq.addEventListener('change', () => { if (S.theme === 'system') applyTheme(); });

function applyLang() {
  document.documentElement.lang = S.lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const v = t(el.dataset.i18nTitle);
    el.title = v; el.setAttribute('aria-label', v);
  });
  const lb = $('#langBtn');
  lb.textContent = S.lang.toUpperCase();
  lb.title = t('tipLang'); lb.setAttribute('aria-label', t('tipLang'));
  document.querySelectorAll('#segLang button').forEach(b => b.classList.toggle('on', b.dataset.l === S.lang));
  const sort = $('#hSort');
  sort.options[0].textContent = t('sortNew');
  sort.options[1].textContent = t('sortOld');
  sort.options[2].textContent = t('sortAz');
  sort.value = hSort;
  $('#durVal').textContent = S.duration + ' ' + t('unitSec');
}

function setLang(l) {
  if (l === S.lang) return;
  saveSettings({ lang: l });
  applyLang();
  renderStatus();
  renderLog();
  renderHistory();
  renderTokenStatus();
  if (lastR && lastLinks && !$('#resultCard').classList.contains('hidden')) {
    renderLinks(lastR, lastLinks);
    renderStamp();
  }
  pollAudible();
  toast(t('toastLang'), 'CFG');
  log('CFG', 'logLang', { lang: t('langName') });
}

function log(tag, key, vars, raw) {
  logStore.push({ tag, key, vars: vars || {}, raw: raw || null, at: new Date() });
  if (logStore.length > 7) logStore.shift();
  renderLog();
}
function renderLog() {
  const feed = $('#logFeed');
  feed.innerHTML = '';
  logStore.forEach(e => {
    const line = document.createElement('div');
    line.className = 'log-line';
    const ts = document.createElement('span');
    ts.className = 'ts';
    ts.textContent = e.at.toLocaleTimeString(locale(), { hour12: false });
    const tg = document.createElement('span');
    tg.className = 'tag ' + e.tag;
    tg.textContent = '[' + e.tag + ']';
    const ms = document.createElement('span');
    ms.className = 'msg';
    ms.textContent = e.raw !== null ? e.raw : t(e.key, e.vars);
    line.append(ts, tg, ms);
    feed.appendChild(line);
  });
  feed.scrollTop = feed.scrollHeight;
}

function renderStatus() {
  statusTitle.textContent = t(statusState.title);
  statusSub.textContent = statusState.raw !== null ? statusState.raw : t(statusState.sub, statusState.vars);
  statusSub.className = statusState.cls;
}
function setPhase(p, title, sub, cls, vars, raw) {
  phase = p;
  stage.dataset.phase = p;
  stage.dataset.viz = S.viz;
  statusState = { title, sub, cls: cls || '', vars: vars || {}, raw: raw == null ? null : raw };
  renderStatus();
  $('#steps').style.display = (p === 'idle') ? '' : 'none';
  $('#audible').style.display = (p === 'idle' || p === 'notfound' || p === 'error') ? '' : 'none';
  $('#logWrap').style.display = (p === 'idle' || p === 'notfound' || p === 'error') ? '' : 'none';
}

function toast(msg, tag, action) {
  const el = document.createElement('div');
  el.className = 'toast';
  const ic = document.createElement('span');
  ic.className = 't-ic ' + (tag || 'SYS');
  ic.textContent = '[' + (tag || 'SYS') + ']';
  const ms = document.createElement('span');
  ms.className = 't-msg';
  ms.textContent = msg;
  el.append(ic, ms);
  let timer;
  const dismiss = () => { el.classList.add('out'); setTimeout(() => el.remove(), 320); };
  if (action) {
    const b = document.createElement('button');
    b.textContent = action.label;
    b.onclick = () => { clearTimeout(timer); action.fn(); dismiss(); };
    el.appendChild(b);
  }
  $('#toasts').appendChild(el);
  timer = setTimeout(dismiss, action ? 6500 : 3800);
}

function ensureAudio() {
  try {
    masterCtx = masterCtx || new AudioContext();
    if (masterCtx.state === 'suspended') masterCtx.resume();
  } catch (e) {}
}
function beep(kind) {
  if (!S.sound) return;
  ensureAudio();
  if (!masterCtx) return;
  try {
    const tm = masterCtx.currentTime;
    const notes = kind === 'ok' ? [880, 1318.5] : [196, 147];
    notes.forEach((f, i) => {
      const o = masterCtx.createOscillator(), g = masterCtx.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, tm + i * 0.14);
      g.gain.exponentialRampToValueAtTime(kind === 'ok' ? 0.14 : 0.1, tm + i * 0.14 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, tm + i * 0.14 + (kind === 'ok' ? 0.42 : 0.3));
      o.connect(g).connect(masterCtx.destination);
      o.start(tm + i * 0.14); o.stop(tm + i * 0.14 + 0.5);
    });
  } catch (e) {}
}

function sizeCanvas() {
  const css = viz.clientWidth || 380;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  viz.width = css * dpr; viz.height = css * dpr;
  vctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', sizeCanvas);

function drawLoop(now) {
  if (phase !== 'recording') return;
  rafId = requestAnimationFrame(drawLoop);
  const elapsed = (now - startTs) / 1000;
  const p = Math.min(1, elapsed / S.duration);
  const left = Math.max(0, Math.ceil(S.duration - elapsed));
  prog.style.strokeDashoffset = String(100 - p * 100);
  statusState = { title: 'stRec', sub: 'stSampling', cls: '', vars: { n: left }, raw: null };
  statusSub.textContent = t('stSampling', { n: left });
  if (analyser && S.viz !== 'off') drawViz();
  if (p >= 1) stopRecording();
}

function drawViz() {
  const w = viz.clientWidth, h = viz.clientHeight, cx = w / 2, cy = h / 2;
  const data = new Uint8Array(analyser.frequencyBinCount);
  analyser.getByteFrequencyData(data);
  if (!freqPrev || freqPrev.length !== data.length) freqPrev = new Float32Array(data.length);
  for (let i = 0; i < data.length; i++) freqPrev[i] += (data[i] - freqPrev[i]) * 0.35;
  vctx.clearRect(0, 0, w, h);
  const L = resolvedTheme() === 'light' ? 34 : 58;
  const n = S.viz === 'ring' ? 90 : 56;
  if (S.viz === 'ring') {
    const baseR = w * 0.30, maxLen = w * 0.155;
    vctx.lineWidth = 3; vctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const v = freqPrev[Math.floor(i / n * freqPrev.length * 0.72)] / 255;
      const a = i / n * Math.PI * 2 - Math.PI / 2;
      const len = 3 + v * maxLen;
      const hue = ((S.hue + i / n * 60) % 360 + 360) % 360;
      vctx.strokeStyle = `hsl(${hue} 100% ${L}%)`;
      vctx.beginPath();
      vctx.moveTo(cx + Math.cos(a) * baseR, cy + Math.sin(a) * baseR);
      vctx.lineTo(cx + Math.cos(a) * (baseR + len), cy + Math.sin(a) * (baseR + len));
      vctx.stroke();
    }
  } else {
    const bw = w / n;
    for (let i = 0; i < n; i++) {
      const v = freqPrev[Math.floor(i / n * freqPrev.length * 0.72)] / 255;
      const bh = 4 + v * h * 0.42;
      const hue = ((S.hue + i / n * 60) % 360 + 360) % 360;
      vctx.fillStyle = `hsl(${hue} 100% ${L}%)`;
      const x = i * bw + bw * 0.22, y = cy - bh / 2, ww = bw * 0.56;
      if (vctx.roundRect) { vctx.beginPath(); vctx.roundRect(x, y, ww, bh, 2); vctx.fill(); }
      else vctx.fillRect(x, y, ww, bh);
    }
  }
}

async function start() {
  if (phase !== 'idle' && phase !== 'notfound' && phase !== 'error') return;
  if (!S.token) {
    openDrawer();
    $('#tokenInput').classList.add('flash');
    setTimeout(() => $('#tokenInput').classList.remove('flash'), 2600);
    $('#tokenInput').focus();
    toast(t('toastNoKey'), 'ERR');
    log('ERR', 'logNoKey');
    return;
  }
  ensureAudio();
  $('#resultCard').classList.add('hidden');
  stage.classList.remove('hidden');
  setPhase('picker', 'stPicker', 'stPickerSub');
  log('SCAN', 'logCaptureReq');
  let s;
  try {
    s = await navigator.mediaDevices.getDisplayMedia({
      video: { displaySurface: 'browser' },
      audio: { suppressLocalAudioPlayback: false, echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      selfBrowserSurface: 'exclude',
      systemAudio: 'exclude',
      monitorTypeSurfaces: 'exclude'
    });
  } catch (e1) {
    try {
      s = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
    } catch (e2) {
      if (e2.name === 'NotAllowedError') setPhase('idle', 'stIdle', 'deniedSub', 'err');
      else setPhase('idle', 'stIdle', 'captureFailSub', 'err', { msg: e2.message });
      log('ERR', 'logDenied', { msg: e2.name });
      return;
    }
  }
  stream = s;
  const at = stream.getAudioTracks()[0];
  if (!at) {
    cleanup();
    setPhase('error', 'stNoAudio', 'stNoAudioSub', 'err');
    log('ERR', 'logNoAudio');
    beep('err');
    return;
  }
  at.addEventListener('ended', () => { if (phase === 'recording') stopRecording(); });
  try {
    actx = new AudioContext();
    const src = actx.createMediaStreamSource(new MediaStream([at]));
    analyser = actx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.7;
    src.connect(analyser);
  } catch (e) { analyser = null; }
  const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : 'audio/webm';
  recorder = new MediaRecorder(new MediaStream([at]), { mimeType: mime });
  const chunks = [];
  recorder.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
  recorder.onstop = () => {
    const blob = new Blob(chunks, { type: 'audio/webm' });
    cleanup();
    if (blob.size < 2000) {
      setPhase('error', 'stWeak', 'stWeakSub', 'err');
      log('ERR', 'logNoAudio');
      beep('err');
      return;
    }
    recognize(blob);
  };
  recorder.start(250);
  startTs = performance.now();
  freqPrev = null;
  sizeCanvas();
  setPhase('recording', 'stRec', 'stSampling', '', { n: S.duration });
  log('SCAN', 'logRec', { n: S.duration });
  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(drawLoop);
}

function stopRecording() {
  if (recorder && recorder.state === 'recording') recorder.stop();
}
function cancelRecording() {
  if (recorder && recorder.state === 'recording') { recorder.onstop = null; recorder.stop(); }
  cleanup();
  setPhase('idle', 'stIdle', 'stIdleSub');
  toast(t('toastAbort'), 'SYS');
  log('SYS', 'logAbort');
}
function cleanup() {
  cancelAnimationFrame(rafId); rafId = 0;
  if (stream) { stream.getTracks().forEach(tr => tr.stop()); stream = null; }
  if (actx) { actx.close().catch(() => {}); actx = null; }
  analyser = null; recorder = null;
  prog.style.strokeDashoffset = '100';
  vctx.clearRect(0, 0, viz.width, viz.height);
}

async function recognize(blob) {
  setPhase('recognizing', 'stSearch', 'stSearchSub');
  log('NET', 'logSend');
  try {
    const fd = new FormData();
    fd.append('file', blob, 'capture.webm');
    fd.append('api_token', S.token);
    fd.append('return', 'spotify,apple_music,deezer');
    const res = await fetch('https://api.audd.io/', { method: 'POST', body: fd });
    const data = await res.json();
    if (data.status === 'success' && data.result) {
      log('OK', 'logMatch', { a: data.result.artist, t: data.result.title });
      showResult(data.result);
    } else if (data.status === 'success') {
      setPhase('notfound', 'stNone', 'stNoneSub');
      log('ERR', 'logNoMatch');
      beep('err');
    } else {
      const code = data.error && data.error.error_code;
      const msg = code === 903 ? t('apiBadKey') : code === 901 ? t('apiLimit') : (data.error && data.error.error_message) || t('apiUnknown');
      setPhase('error', 'stApi', null, 'err', null, msg);
      log('ERR', 'logApiErr', { code: code || '?', msg });
      beep('err');
      if (code === 903) openDrawer();
    }
  } catch (e) {
    setPhase('error', 'stNet', 'stNetSub', 'err');
    log('ERR', 'logNet', { msg: e.message });
    beep('err');
  }
}

function buildLinks(r) {
  const q = encodeURIComponent(((r.artist || '') + ' ' + (r.title || '')).trim());
  const links = { yandex: 'https://music.yandex.ru/search?text=' + q };
  if (r.spotify && r.spotify.external_urls && r.spotify.external_urls.spotify) links.spotify = r.spotify.external_urls.spotify;
  if (r.apple_music && r.apple_music.url) links.apple = r.apple_music.url;
  if (r.deezer && r.deezer.link) links.deezer = r.deezer.link;
  if (r.song_link) links.audd = r.song_link;
  return links;
}
function pickPrimary(links) { return links[S.service] ? S.service : 'yandex'; }

function renderLinks(r, links) {
  const key = pickPrimary(links);
  const btn = $('#rPrimary');
  btn.className = 'btn big p-' + key;
  btn.href = links[key];
  $('#rPrimaryIc').textContent = SERVICES[key].ic;
  $('#rPrimaryTx').textContent = key === 'audd' ? t('openTrack') : t('openIn', { service: svcName(key) });
  $('#rNote').textContent = key === 'yandex'
    ? t('noteYandex', { q: ((r.artist || '') + ' — ' + (r.title || '')).trim() })
    : t('noteDirect', { service: svcName(key) });
  const box = $('#rLinks');
  box.innerHTML = '';
  ORDER.filter(k => k !== key && links[k]).forEach(k => {
    const a = document.createElement('a');
    a.className = 'svc';
    a.href = links[k];
    a.target = '_blank';
    a.rel = 'noopener';
    const dot = document.createElement('i');
    dot.style.background = SERVICES[k].color;
    a.append(dot, document.createTextNode(svcName(k)));
    box.appendChild(a);
  });
}

function setArt(url) {
  const img = $('#rArt'), fb = $('#rArtFb');
  if (url) {
    img.style.display = 'block';
    fb.style.display = 'none';
    img.onerror = () => { img.style.display = 'none'; fb.style.display = 'grid'; };
    img.src = url;
  } else {
    img.style.display = 'none';
    fb.style.display = 'grid';
  }
}

function renderStamp() {
  if (!lastStampDate) return;
  $('#rStamp').textContent = 'ID ' + String(lastStampDate.id).padStart(3, '0') + ' // '
    + lastStampDate.at.toLocaleTimeString(locale(), { hour12: false }) + ' // '
    + lastStampDate.at.toLocaleDateString(locale());
}

function showResult(r) {
  lastR = r;
  lastLinks = buildLinks(r);
  const art = (r.spotify && r.spotify.album && r.spotify.album.images && r.spotify.album.images[0] && r.spotify.album.images[0].url)
    || (r.apple_music && r.apple_music.artworkUrl100 && r.apple_music.artworkUrl100.replace('100x100', '600x600'))
    || (r.deezer && r.deezer.album && r.deezer.album.cover_medium) || '';
  $('#rTitle').textContent = r.title || t('untitled');
  $('#rArtist').textContent = r.artist || t('unknownArtist');
  const bits = [];
  if (r.album) bits.push(r.album);
  if (r.release_date) bits.push(String(r.release_date).slice(0, 4));
  if (r.label) bits.push(r.label);
  $('#rMeta').textContent = bits.join(' · ');
  lastStampDate = { id: history.length + 1, at: new Date() };
  renderStamp();
  setArt(art);
  renderLinks(r, lastLinks);
  stage.classList.add('hidden');
  const card = $('#resultCard');
  card.classList.remove('hidden');
  card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  beep('ok');
  const item = {
    id: Date.now() + '' + Math.floor(Math.random() * 1e4),
    title: r.title || t('untitled'),
    artist: r.artist || '',
    album: r.album || '',
    art, links: lastLinks, ts: Date.now()
  };
  history.unshift(item);
  history = history.slice(0, 50);
  chrome.storage.local.set({ history });
  renderHistory();
  if (S.autoCopy) copyText(`${item.artist} — ${item.title}`, t('toastResultCopied'));
}

function copyText(text, msg) {
  navigator.clipboard.writeText(text).then(() => toast(msg || t('toastCopied'), 'OK')).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    ta.remove();
    toast(msg || t('toastCopied'), 'OK');
  });
}

function plural(n, a, b, c) {
  const m = n % 100, k = n % 10;
  return m > 10 && m < 20 ? c : k === 1 ? a : k > 1 && k < 5 ? b : c;
}
function timeAgo(ts) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return S.lang === 'ru' ? 'только что' : 'just now';
  const m = Math.floor(s / 60);
  if (m < 60) return S.lang === 'ru' ? `${m} ${plural(m, 'минуту', 'минуты', 'минут')} назад` : `${m} minute${m === 1 ? '' : 's'} ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return S.lang === 'ru' ? `${h} ${plural(h, 'час', 'часа', 'часов')} назад` : `${h} hour${h === 1 ? '' : 's'} ago`;
  const d = Math.floor(h / 24);
  return S.lang === 'ru' ? `${d} ${plural(d, 'день', 'дня', 'дней')} назад` : `${d} day${d === 1 ? '' : 's'} ago`;
}

function historyTarget(it) {
  const l = it.links || {};
  return l[S.service] || l.yandex || l.audd || l.spotify || l.apple || l.deezer || '';
}

function renderHistory() {
  const list = $('#histList');
  const q = hQuery.trim().toLowerCase();
  let rows = history.filter(it => !q || (it.title + ' ' + it.artist + ' ' + it.album).toLowerCase().includes(q));
  if (hSort === 'old') rows = rows.slice().sort((a, b) => a.ts - b.ts);
  else if (hSort === 'title') rows = rows.slice().sort((a, b) => a.title.localeCompare(b.title, locale()));
  else rows = rows.slice().sort((a, b) => b.ts - a.ts);
  $('#hCount').textContent = q || hSort !== 'new' ? `${rows.length} / ${history.length}` : history.length;
  $('#clearHist').style.display = history.length ? '' : 'none';
  const empty = $('#histEmpty');
  if (!rows.length) {
    empty.style.display = '';
    $('#histEmptyText').textContent = history.length ? t('emptyFilter') : t('emptyArchive');
  } else empty.style.display = 'none';
  list.innerHTML = '';
  rows.forEach((it, i) => {
    const el = document.createElement('div');
    el.className = 'h-item';
    el.style.animationDelay = Math.min(i * 0.04, 0.35) + 's';
    const idx = document.createElement('span');
    idx.className = 'h-idx';
    idx.textContent = '#' + String(history.indexOf(it) + 1).padStart(3, '0');
    const art = document.createElement('div'); art.className = 'h-art'; art.textContent = '♪';
    if (it.art) {
      const im = document.createElement('img');
      im.alt = ''; im.loading = 'lazy'; im.src = it.art;
      im.addEventListener('error', () => im.remove());
      art.appendChild(im);
    }
    const info = document.createElement('div'); info.className = 'h-info';
    const tt = document.createElement('div'); tt.className = 'h-t'; tt.textContent = it.title;
    const aa = document.createElement('div'); aa.className = 'h-a'; aa.textContent = it.artist + (it.album ? ' · ' + it.album : '');
    info.append(tt, aa);
    const target = historyTarget(it);
    const key = (it.links && it.links[S.service]) ? S.service : 'yandex';
    const dot = document.createElement('span'); dot.className = 'h-dot';
    dot.style.background = SERVICES[key].color;
    dot.style.color = SERVICES[key].color;
    dot.title = t('openInTip', { name: svcName(key) });
    const time = document.createElement('span'); time.className = 'h-time'; time.textContent = timeAgo(it.ts);
    const del = document.createElement('button'); del.className = 'h-del'; del.textContent = '✕'; del.setAttribute('aria-label', t('delAria'));
    del.addEventListener('click', e => {
      e.stopPropagation();
      el.classList.add('leaving');
      setTimeout(() => {
        history = history.filter(x => x.id !== it.id);
        chrome.storage.local.set({ history });
        renderHistory();
      }, 280);
    });
    el.append(idx, art, info, dot, time, del);
    el.addEventListener('click', () => { if (target) window.open(target, '_blank', 'noopener'); });
    list.appendChild(el);
  });
}

function clearHistory() {
  if (!history.length) return;
  const snapshot = history.slice();
  history = [];
  chrome.storage.local.set({ history });
  renderHistory();
  log('SYS', 'logPurge');
  toast(t('toastPurged'), 'SYS', {
    label: t('undo'),
    fn: () => { history = snapshot; chrome.storage.local.set({ history }); renderHistory(); toast(t('toastRestored'), 'OK'); log('SYS', 'logRestore'); }
  });
}

async function pollAudible() {
  if (phase !== 'idle' && phase !== 'notfound' && phase !== 'error') return;
  const box = $('#audible');
  try {
    const tabs = await chrome.tabs.query({ audible: true });
    box.innerHTML = '';
    if (tabs.length) {
      const tb = tabs[0];
      const b = document.createElement('button');
      b.className = 'aud-chip';
      const eq = document.createElement('span'); eq.className = 'eq'; eq.innerHTML = '<i></i><i></i><i></i>';
      const tx = document.createTextNode(t('signalDetected'));
      const nb = document.createElement('b'); nb.textContent = (tb.title || '♪').slice(0, 60);
      b.append(eq, tx, nb);
      b.addEventListener('click', () => {
        chrome.tabs.update(tb.id, { active: true });
        chrome.windows.update(tb.windowId, { focused: true });
      });
      box.appendChild(b);
    } else {
      const sp = document.createElement('span');
      sp.className = 'aud-none';
      sp.textContent = t('noSignal');
      box.appendChild(sp);
    }
  } catch (e) { box.innerHTML = ''; }
}

function openDrawer() {
  $('#drawer').classList.add('open');
  $('#scrim').classList.add('open');
  syncSettingsUI();
}
function closeDrawer() {
  $('#drawer').classList.remove('open');
  $('#scrim').classList.remove('open');
}
function syncSettingsUI() {
  document.querySelectorAll('#segTheme button').forEach(b => b.classList.toggle('on', b.dataset.t === S.theme));
  document.querySelectorAll('#segLang button').forEach(b => b.classList.toggle('on', b.dataset.l === S.lang));
  $('#hueRange').value = S.hue;
  $('#durRange').value = S.duration;
  $('#durVal').textContent = S.duration + ' ' + t('unitSec');
  $('#vizSelect').value = S.viz;
  $('#svcSelect').value = S.service;
  $('#autoCopyTgl').checked = S.autoCopy;
  $('#soundTgl').checked = S.sound;
  $('#tokenInput').value = S.token;
  applyHue();
  renderTokenStatus();
}
function renderTokenStatus() {
  const el = $('#tokenStatus');
  if (S.token) {
    el.className = 'token-status ok';
    el.textContent = t('keyStored', { tail: S.token.slice(-4) });
  } else {
    el.className = 'token-status no';
    el.textContent = t('keyMissing');
  }
}

$('#recBtn').addEventListener('click', start);
$('#cancelBtn').addEventListener('click', cancelRecording);
$('#rClose').addEventListener('click', () => {
  $('#resultCard').classList.add('hidden');
  stage.classList.remove('hidden');
  setPhase('idle', 'stIdle', 'stIdleSub');
});
$('#rAgain').addEventListener('click', () => { $('#rClose').click(); start(); });
$('#rCopy').addEventListener('click', () => copyText(`${$('#rArtist').textContent} — ${$('#rTitle').textContent}`));
$('#clearHist').addEventListener('click', clearHistory);
$('#hSearch').addEventListener('input', e => { hQuery = e.target.value; renderHistory(); });
$('#hSort').addEventListener('change', e => { hSort = e.target.value; renderHistory(); });

$('#settingsBtn').addEventListener('click', openDrawer);
$('#closeDrawer').addEventListener('click', closeDrawer);
$('#scrim').addEventListener('click', closeDrawer);
addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

$('#langBtn').addEventListener('click', () => setLang(S.lang === 'ru' ? 'en' : 'ru'));
document.querySelectorAll('#segLang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));

$('#themeBtn').addEventListener('click', () => {
  const next = resolvedTheme() === 'dark' ? 'light' : 'dark';
  saveSettings({ theme: next });
  applyTheme();
  syncSettingsUI();
  toast(next === 'dark' ? t('toastThemeDark') : t('toastThemeLight'), 'CFG');
});
document.querySelectorAll('#segTheme button').forEach(b => b.addEventListener('click', () => {
  saveSettings({ theme: b.dataset.t });
  applyTheme();
  syncSettingsUI();
}));
$('#hueRange').addEventListener('input', e => { S.hue = +e.target.value; applyHue(); });
$('#hueRange').addEventListener('change', e => saveSettings({ hue: +e.target.value }));
$('#durRange').addEventListener('input', e => { $('#durVal').textContent = e.target.value + ' ' + t('unitSec'); });
$('#durRange').addEventListener('change', e => saveSettings({ duration: +e.target.value }));
$('#vizSelect').addEventListener('change', e => { saveSettings({ viz: e.target.value }); stage.dataset.viz = S.viz; });
$('#svcSelect').addEventListener('change', e => {
  saveSettings({ service: e.target.value });
  if (lastR && lastLinks && !$('#resultCard').classList.contains('hidden')) renderLinks(lastR, lastLinks);
  renderHistory();
  toast(t('toastService', { name: svcName(S.service) }), 'CFG');
});
$('#autoCopyTgl').addEventListener('change', e => saveSettings({ autoCopy: e.target.checked }));
$('#soundTgl').addEventListener('change', e => { saveSettings({ sound: e.target.checked }); applySound(); });
$('#soundBtn').addEventListener('click', () => {
  saveSettings({ sound: !S.sound });
  applySound();
  toast(S.sound ? t('toastSoundOn') : t('toastSoundOff'), 'CFG');
  if (S.sound) beep('ok');
});
$('#tokenEye').addEventListener('click', () => {
  const i = $('#tokenInput');
  i.type = i.type === 'password' ? 'text' : 'password';
});
$('#tokenSave').addEventListener('click', () => {
  const v = $('#tokenInput').value.trim();
  saveSettings({ token: v });
  renderTokenStatus();
  if (v) { toast(t('toastKeySaved'), 'OK'); log('CFG', 'logKeySaved'); beep('ok'); }
  else { toast(t('toastKeyEmpty'), 'ERR'); log('CFG', 'logKeyDeleted'); }
});
$('#tokenInput').addEventListener('keydown', e => { if (e.key === 'Enter') $('#tokenSave').click(); });
$('#tokenClear').addEventListener('click', () => {
  $('#tokenInput').value = '';
  saveSettings({ token: '' });
  renderTokenStatus();
  toast(t('toastKeyDeleted'), 'SYS');
  log('CFG', 'logKeyDeleted');
});
$('#resetBtn').addEventListener('click', () => {
  const keep = { token: S.token, lang: S.lang };
  saveSettings({ ...DEFAULTS, ...keep });
  applyTheme(); applySound(); applyLang(); syncSettingsUI();
  if (lastR && lastLinks && !$('#resultCard').classList.contains('hidden')) renderLinks(lastR, lastLinks);
  renderHistory();
  toast(t('toastReset'), 'CFG');
  log('CFG', 'logReset');
});

addEventListener('beforeunload', cleanup);

(async function init() {
  await loadSettings();
  applyTheme(); applyHue(); applySound(); applyLang();
  chrome.storage.local.get({ history: [] }, d => { history = d.history || []; renderHistory(); });
  sizeCanvas();
  setPhase('idle', 'stIdle', 'stIdleSub');
  syncSettingsUI();
  log('SYS', 'logReady');
  pollAudible();
  setInterval(pollAudible, 3500);
  setInterval(() => { if (history.length) renderHistory(); }, 60000);
})();