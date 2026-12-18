'use strict';

const SCHEDULE = "143232411423241332143412";
const LISTS = {
  "L1": [
    ["R06","hkwfmkmkefwa","rnpxmhshetna"],
    ["R08","zgnwgbgnzkxa","aghbpwkqevaa"],
    ["R23","kapsgpzeuseu","ftvjrpbnsjma"],
    ["R07","fwvrrkfzvrkf","sspmwfqzeftf"],
    ["R15","pvbnjrtwjabj","vxenfjkqxkwz"],
    ["R10","kjgeaarnrnxz","epaassgtxgtw"],
    ["R22","newnvmebznxq","mzuuapkuweuj"],
    ["R24","xhheekpfghpx","rkswggtkhkfu"],
    ["R14","trausnmnufpv","rvvhwvzappbm"],
    ["R11","qvuqekmwmmre","reaefuqzfjnu"],
    ["R03","thxpgrxazxnf","jnknwmaugheg"],
    ["R18","rpegkejerxaj","qqfxunhkqgxa"],
    ["R19","uktvsrjrfwff","kggvsakghprp"],
    ["R16","vbkrjmgtbmqm","wvkgapkqshuh"],
    ["R12","wsrstuwgvejq","rpnhvnbkzwja"],
    ["R21","xmbaeehxprxm","jszaqzvmmstv"],
    ["R13","vzmrwszbqtbr","smjuvzjffahf"],
    ["R20","nwgvhznwvaxu","wkmkpvuhpaep"],
    ["R17","uumuzesqbtrh","kpnkwgvhkwab"],
    ["R09","makusrtujemu","mbwxmxmsurga"],
    ["R04","tsmvjvmrfvwn","fhvgnktkszmj"],
    ["R01","zkjgspzbnebz","vhuwxbhkmjap"],
    ["R05","fxetjfpfvufn","ueaejttwzakk"],
    ["R02","fnhkkvgkubmj","wstkzbbpwakq"]
  ],
  "L2": [
    ["R24","rkswggtkhkfu","xhheekpfghpx"],
    ["R11","reaefuqzfjnu","qvuqekmwmmre"],
    ["R03","jnknwmaugheg","thxpgrxazxnf"],
    ["R22","mzuuapkuweuj","newnvmebznxq"],
    ["R18","qqfxunhkqgxa","rpegkejerxaj"],
    ["R14","rvvhwvzappbm","trausnmnufpv"],
    ["R20","wkmkpvuhpaep","nwgvhznwvaxu"],
    ["R19","kggvsakghprp","uktvsrjrfwff"],
    ["R12","rpnhvnbkzwja","wsrstuwgvejq"],
    ["R13","smjuvzjffahf","vzmrwszbqtbr"],
    ["R16","wvkgapkqshuh","vbkrjmgtbmqm"],
    ["R21","jszaqzvmmstv","xmbaeehxprxm"],
    ["R17","kpnkwgvhkwab","uumuzesqbtrh"],
    ["R02","wstkzbbpwakq","fnhkkvgkubmj"],
    ["R09","mbwxmxmsurga","makusrtujemu"],
    ["R05","ueaejttwzakk","fxetjfpfvufn"],
    ["R01","vhuwxbhkmjap","zkjgspzbnebz"],
    ["R04","fhvgnktkszmj","tsmvjvmrfvwn"],
    ["R06","rnpxmhshetna","hkwfmkmkefwa"],
    ["R08","aghbpwkqevaa","zgnwgbgnzkxa"],
    ["R07","sspmwfqzeftf","fwvrrkfzvrkf"],
    ["R23","ftvjrpbnsjma","kapsgpzeuseu"],
    ["R15","vxenfjkqxkwz","pvbnjrtwjabj"],
    ["R10","epaassgtxgtw","kjgeaarnrnxz"]
  ],
  "L3": [
    ["R19","uktvsrjrfwff","kggvsakghprp"],
    ["R16","vbkrjmgtbmqm","wvkgapkqshuh"],
    ["R20","nwgvhznwvaxu","wkmkpvuhpaep"],
    ["R12","rpnhvnbkzwja","wsrstuwgvejq"],
    ["R13","smjuvzjffahf","vzmrwszbqtbr"],
    ["R21","xmbaeehxprxm","jszaqzvmmstv"],
    ["R02","wstkzbbpwakq","fnhkkvgkubmj"],
    ["R01","zkjgspzbnebz","vhuwxbhkmjap"],
    ["R04","tsmvjvmrfvwn","fhvgnktkszmj"],
    ["R05","ueaejttwzakk","fxetjfpfvufn"],
    ["R09","makusrtujemu","mbwxmxmsurga"],
    ["R17","uumuzesqbtrh","kpnkwgvhkwab"],
    ["R06","hkwfmkmkefwa","rnpxmhshetna"],
    ["R10","kjgeaarnrnxz","epaassgtxgtw"],
    ["R08","aghbpwkqevaa","zgnwgbgnzkxa"],
    ["R07","sspmwfqzeftf","fwvrrkfzvrkf"],
    ["R15","vxenfjkqxkwz","pvbnjrtwjabj"],
    ["R23","ftvjrpbnsjma","kapsgpzeuseu"],
    ["R03","jnknwmaugheg","thxpgrxazxnf"],
    ["R18","rpegkejerxaj","qqfxunhkqgxa"],
    ["R14","rvvhwvzappbm","trausnmnufpv"],
    ["R24","xhheekpfghpx","rkswggtkhkfu"],
    ["R11","reaefuqzfjnu","qvuqekmwmmre"],
    ["R22","mzuuapkuweuj","newnvmebznxq"]
  ],
  "L4": [
    ["R05","fxetjfpfvufn","ueaejttwzakk"],
    ["R01","vhuwxbhkmjap","zkjgspzbnebz"],
    ["R02","fnhkkvgkubmj","wstkzbbpwakq"],
    ["R04","fhvgnktkszmj","tsmvjvmrfvwn"],
    ["R17","kpnkwgvhkwab","uumuzesqbtrh"],
    ["R09","mbwxmxmsurga","makusrtujemu"],
    ["R06","rnpxmhshetna","hkwfmkmkefwa"],
    ["R15","pvbnjrtwjabj","vxenfjkqxkwz"],
    ["R07","fwvrrkfzvrkf","sspmwfqzeftf"],
    ["R23","kapsgpzeuseu","ftvjrpbnsjma"],
    ["R10","epaassgtxgtw","kjgeaarnrnxz"],
    ["R08","zgnwgbgnzkxa","aghbpwkqevaa"],
    ["R18","qqfxunhkqgxa","rpegkejerxaj"],
    ["R14","trausnmnufpv","rvvhwvzappbm"],
    ["R11","qvuqekmwmmre","reaefuqzfjnu"],
    ["R22","newnvmebznxq","mzuuapkuweuj"],
    ["R24","rkswggtkhkfu","xhheekpfghpx"],
    ["R03","thxpgrxazxnf","jnknwmaugheg"],
    ["R13","vzmrwszbqtbr","smjuvzjffahf"],
    ["R16","wvkgapkqshuh","vbkrjmgtbmqm"],
    ["R12","wsrstuwgvejq","rpnhvnbkzwja"],
    ["R19","kggvsakghprp","uktvsrjrfwff"],
    ["R21","jszaqzvmmstv","xmbaeehxprxm"],
    ["R20","wkmkpvuhpaep","nwgvhznwvaxu"]
  ]
};

const PROMPTS = {
  "R01": "คุณมองจุดดีของรูปร่างหน้าตาตัวเองมากกว่าจุดด้อยเสมอหรือเปล่า",
  "R02": "สวัสดีครับ ผมชื่อฌอน ฮ็อบสัน วันนี้เราจะคุยเรื่องเทคนิคที่ถูกต้องเพื่อให้ชู้ตบาสได้ดี ทั้งตอนเล่นทั่วไปและตอนยิงลูกโทษ",
  "R03": "ฉันจะลงไปใช้มือและเข่ายันพื้น ทำท่าคลานสี่ขาเหมือนสุนัข",
  "R04": "สูดลมขึ้นไปให้สูงที่สุด แล้วค่อย ๆ ผ่อนออกเหมือนลูกโป่งกำลังแฟบลง",
  "R05": "ตอนนั้นสิ่งนี้มีไว้สำหรับคนหูหนวกและคนกลุ่มอื่นด้วย",
  "R06": "นอกจากคนหูหนวกกลุ่มเล็ก ๆ ที่มาพบกันเป็นประจำแล้ว ที่นั่นยังมีคนอื่นอีกด้วย",
  "R07": "ถ้าใช้แปรงจับช่อผมไว้ได้ ก็ใช้ไดร์เป่าจัดทรงได้",
  "R08": "เรื่องนี้ทำได้มากกว่าหนึ่งวิธี",
  "R09": "โยคะไม่เพียงช่วยให้ร่างกายแข็งแรงและยืดหยุ่น แต่ยังช่วยให้อวัยวะภายในทำงานดีขึ้นด้วย",
  "R10": "เขาจะสูดลมขึ้นไปจนสุด ราวกับว่าลมหายใจแตะถึงกระหม่อม",
  "R11": "นอกจากการแสดงความยินดีแล้ว ยังมีอีกหลายอย่าง ทั้งละคร การแต่งแฟนซี และการเต้นรำ",
  "R12": "นั่นจะกระตุ้นให้ระบบทำงาน ถ้าระดับน้ำมันเบรกต่ำ ไฟเตือนเบรกสีแดงจะติดขึ้น",
  "R13": "ที่ฉันพูดถึงมีทั้งความแตกต่างทางเศรษฐกิจและความแตกต่างทางวัฒนธรรม",
  "R14": "พัดลมสำคัญมาก เพราะนอกจากจะดูดไอที่ไม่น่ามองออกจากบ้านแล้ว ยังช่วยระบายความชื้นที่กลั่นตัวด้วย",
  "R15": "บรรยากาศทางสังคมต่างกันมากเลย ในชุมชนคนหูหนวกที่บอสตัน ทุกคนสนิทกันราวกับเป็นครอบครัวเดียวกัน",
  "R16": "ทุกวันนี้คนมองสิ่งนี้ราวกับเป็นสิ่งประดิษฐ์ใหม่ ทั้งที่จริง ๆ แล้วเก่าแก่มาก",
  "R17": "คุณเห็นสีดำ สีขาว และสีเทาในนี้ไหม",
  "R18": "เกมนี้ไม่จำเป็นต้องสูงถึงเจ็ดฟุตก็เล่นได้",
  "R19": "ทำแบบนี้สนุกมาก ทั้งบนพื้นผิวเรียบและบนพื้นผิวโค้ง",
  "R20": "ฉันจะเดินออกประตูไป แล้วเดินกลับเข้ามาเหมือนกับว่ากำลังกลับถึงบ้าน",
  "R21": "คนจากหลายประเทศสนใจกันมาก เพราะสิ่งนี้มีไว้ให้ทั้งพวกเราและคนกลุ่มอื่นด้วย",
  "R22": "นอกจากวาดแบบเสื้อผ้าแล้ว ยังต้องตัดผ้าและเย็บผ้าด้วย",
  "R23": "การฝึกแบบนี้ช่วยให้คุณชินทั้งกับการกระโดดออกจากคลื่นท้ายเรืออย่างถูกวิธี และการลงสู่ผิวน้ำอย่างนุ่มนวล",
  "R24": "อย่างที่เห็น ส่วนพวกนั้นเหนียวมากและกินไม่ได้"
};
const PRACTICE = ["jjjtxazvhbwp","uvqwenznzhhp"];

const el = id => document.getElementById(id);
const videos = [el('vA'), el('vB')];
const choices = ['A', 'B', 'same'];
const header = 'timestamp,participant_code,list_id,position,round_id,clip_a_id,clip_b_id,choice,response_time_ms,years_of_interpreting_experience';
let participant, study, list, years, rows = [], practice = true;
let state = 'intro', generation = 0, started = 0, elapsed = 0;
let frame, watchdog, canVote = false, sending = false, sent = false, downloaded = false;

for (let y = 1; y <= 80; y++) el('years').add(new Option(y + ' ปี', String(y)));
el('study').placeholder = STUDY_CODE_HINT;
if (!SHEET_URL) {
  el('warning').textContent = 'เกมยังไม่ได้เชื่อมต่อกับ Google Sheets กรุณาแจ้งผู้จัด';
  el('start').disabled = true;
}

async function request(url, options = {}) {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 25000);
  try {
    const response = await fetch(url, {
      ...options, signal: abort.signal, cache: 'no-store', credentials: 'omit'
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return (await response.text()).trim();
  } finally {
    clearTimeout(timer);
  }
}

el('entry').onsubmit = async event => {
  event.preventDefault();
  if (state !== 'intro' || !SHEET_URL) return;
  const id = el('participant').value.trim().toUpperCase();
  const code = el('study').value.trim();
  if (!/^P(0[1-9]|1[0-9]|2[0-4])$/.test(id)) {
    el('warning').textContent = 'กรอกรหัสผู้เข้าร่วมที่ได้รับจากผู้จัด เช่น P01';
    el('participant').focus();
    return;
  }
  if (!code) {
    el('warning').textContent = 'กรุณากรอกรหัสการศึกษาที่ได้รับจากผู้จัด';
    el('study').focus();
    return;
  }
  state = 'checking';
  el('warning').textContent = 'กำลังตรวจสอบรหัส…';
  const inputs = ['start', 'participant', 'study', 'years'];
  inputs.forEach(k => el(k).disabled = true);
  try {
    const answer = await request(SHEET_URL + '?check=' + encodeURIComponent(code));
    if (answer === 'bad') {
      el('warning').textContent = 'รหัสการศึกษาไม่ถูกต้อง กรุณาตรวจสอบแล้วลองใหม่';
      return;
    }
    if (answer !== 'ok') throw new Error('setup');
    participant = id;
    list = 'L' + SCHEDULE[Number(id.slice(1)) - 1];
    study = code;
    years = el('years').value === '' ? '' : Number(el('years').value);
    el('study').value = '';
    el('warning').textContent = '';
  } catch {
    el('warning').textContent = 'ตรวจสอบรหัสไม่ได้ กรุณาเช็กอินเทอร์เน็ตแล้วลองอีกครั้ง หรือติดต่อผู้จัด';
    return;
  } finally {
    inputs.forEach(k => el(k).disabled = false);
    state = 'intro';
  }
  showRound();
};

function screen(id) {
  if (el('cover').open) el('cover').close();
  for (const page of ['intro', 'play', 'end']) el(page).hidden = page !== id;
  window.scrollTo(0, 0);
}

function voteAllowed(yes) {
  canVote = yes;
  el('replay').disabled = !yes;
  choices.forEach(id => el(id).disabled = !yes);
}

function halt() {
  generation++;
  clearTimeout(watchdog);
  cancelAnimationFrame(frame);
  if (state === 'playing') elapsed += performance.now() - started;
  state = 'between';
  voteAllowed(false);
  for (const v of videos) {
    v.onerror = null;
    v.pause();
  }
}

function release() {
  for (const v of videos) {
    v.removeAttribute('src');
    v.load();
  }
}

function overlay(heading, message, action) {
  halt();
  state = 'paused';
  el('state').textContent = heading;
  el('message').textContent = message;
  el('resume').textContent = action;
  el('cover').showModal();
  el('resume').focus();
}

function pause() {
  if (state === 'loading' || state === 'playing') {
    overlay('พักสักครู่', 'เมื่อพร้อมแล้ว กลับมาดูคู่นี้อีกครั้งได้เลย', 'เล่นต่อ');
  }
}

function showRound() {
  halt();
  const token = generation;
  const [rid, a, b] = practice ? [null, ...PRACTICE] : LISTS[list][rows.length];
  const n = rows.length + 1;
  state = 'loading';
  screen('play');
  el('play').setAttribute('aria-busy', 'true');
  el('count').textContent = practice ? 'รอบฝึก' : 'รอบ ' + n + ' / 24';
  el('progress').value = practice ? 0 : n;
  el('prompt').textContent = practice ? 'วันนี้เราจะไปเดินเล่นที่สวนกัน' : PROMPTS[rid];
  el('hint').textContent = 'กำลังเปิดคลิป…';

  function problem() {
    if (token !== generation) return;
    overlay('ยังเล่นคลิปไม่ได้', 'ตรวจสอบอินเทอร์เน็ต แล้วลองเล่นทั้งสองคลิปอีกครั้ง', 'ลองอีกครั้ง');
  }
  const previous = [0, 0], viewed = [false, false];
  function tick() {
    if (token !== generation || state !== 'playing') return;
    for (let i = 0; i < 2; i++) {
      const v = videos[i], t = v.currentTime;
      if (v.error || v.paused) return problem();
      // Count a full pass even when the browser skips over the loop boundary.
      if (t >= 2.97 || previous[i] - t > 1.5) viewed[i] = true;
      previous[i] = t;
    }
    if (!canVote && viewed.every(Boolean)) {
      clearTimeout(watchdog);
      voteAllowed(true);
      el('hint').textContent = 'คลิปเล่นวนอัตโนมัติ แตะใบหน้าที่เลือก หรือเลือก “พอ ๆ กัน”';
    }
    frame = requestAnimationFrame(tick);
  }

  watchdog = setTimeout(problem, 20000);
  videos.forEach((v, i) => {
    v.muted = true;
    v.src = 'clips/' + [a, b][i] + '.mp4';
    v.onerror = problem;
  });
  Promise.all(videos.map(v => v.play())).then(() => {
    if (token !== generation) return;
    if (document.hidden) return pause();
    // Start both visible clips together. Loading and breaks are outside the clock.
    for (const v of videos) v.currentTime = 0;
    el('play').setAttribute('aria-busy', 'false');
    el('hint').textContent = practice ? 'ลองเลือกหลังดูครบหนึ่งรอบ เกมจะไม่บันทึกคำตอบรอบฝึก'
                                      : 'ดูทั้งสองคลิปหนึ่งรอบ แล้วแตะเลือกได้เลย';
    state = 'playing';
    started = performance.now();
    clearTimeout(watchdog);
    watchdog = setTimeout(problem, 12000);
    frame = requestAnimationFrame(tick);
  }).catch(problem);
}

function choose(answer) {
  if (state !== 'playing' || !canVote || document.hidden) return;
  halt();
  if (practice) {
    practice = false;
  } else {
    const n = rows.length;
    rows.push([participant, list, n + 1, ...LISTS[list][n], answer.toUpperCase(),
               Math.max(1, Math.round(elapsed)), years]);
  }
  elapsed = 0;
  if (rows.length < 24) return showRound();
  release();
  state = 'end';
  el('total').textContent = 'เล่นครบ 24 รอบแล้ว';
  el('code').textContent = participant;
  screen('end');
  send();
}

async function send() {
  if (state !== 'end' || sent || sending) return;
  sending = true;
  el('clear').disabled = true;
  el('retry').hidden = true;
  el('saved').className = '';
  el('saved').textContent = 'กำลังส่งคำตอบ กรุณาเปิดหน้านี้ไว้…';
  try {
    const reply = JSON.parse(await request(SHEET_URL, {
      method: 'POST', headers: {'Content-Type': 'text/plain;charset=UTF-8'},
      body: JSON.stringify({code: study, rows})
    }));
    if (reply.ok !== true || reply.n !== rows.length) throw new Error(reply.error);
    sent = true;
    study = '';
    el('saved').textContent = 'ผู้จัดได้รับคำตอบครบ 24 รอบแล้ว ไม่ต้องส่งไฟล์ซ้ำ';
  } catch (error) {
    el('saved').className = 'problem';
    el('saved').textContent = error.message === 'conflict'
      ? 'รหัสนี้มีคำตอบอยู่แล้ว กรุณาเก็บไฟล์ CSV แล้วติดต่อผู้จัด'
      : 'ยังยืนยันการส่งไม่ได้ เปิดหน้านี้ไว้ เกมจะลองส่งใหม่เมื่อกลับมาออนไลน์ หรือแตะลองส่งอีกครั้ง';
  } finally {
    sending = false;
    el('clear').disabled = false;
    el('backup').hidden = sent;
    el('retry').hidden = sent;
  }
}

function leave() {
  if (sending) return;
  pause();
  if (!confirm('ลบคำตอบในหน้านี้และออกจากเกมไหม? คำตอบที่ส่งแล้วและไฟล์ที่ดาวน์โหลดจะยังอยู่')) return;
  halt();
  release();
  rows = [];
  elapsed = 0;
  practice = true;
  sent = downloaded = false;
  participant = list = years = study = '';
  el('entry').reset();
  for (const id of ['code', 'prompt', 'saved', 'warning']) el(id).textContent = '';
  state = 'intro';
  screen('intro');
}

choices.forEach(id => el(id).onclick = () => choose(id));
el('replay').onclick = () => {
  if (state !== 'playing' || !canVote || document.hidden) return;
  for (const v of videos) v.currentTime = 0;
  window.scrollTo(0, 0);
};
el('pause').onclick = pause;
el('resume').onclick = () => { if (state === 'paused') showRound(); };
el('cover').oncancel = event => event.preventDefault();
el('exit').onclick = el('quit').onclick = el('clear').onclick = leave;
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
el('retry').onclick = send;
window.addEventListener('online', send);
window.addEventListener('beforeunload', event => {
  if (rows.length && !sent && !downloaded) {
    event.preventDefault();
    event.returnValue = true;
  }
});

el('download').onclick = () => {
  if (state !== 'end' || rows.length !== 24) return;
  // The server alone supplies timestamps. Leave that column empty in the backup.
  const csv = '\uFEFF' + [header, ...rows.map(row => ',' + row.join(','))].join('\r\n') + '\r\n';
  const url = URL.createObjectURL(new Blob([csv], {type: 'text/csv;charset=utf-8'}));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'faces_v4_' + participant + '.csv';
  document.body.append(a);
  a.click();
  a.remove();
  downloaded = true;
  setTimeout(() => URL.revokeObjectURL(url), 30000);
};
