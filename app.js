'use strict';
const HEADER = ['timestamp','participant_code','list_id','position','round_id','clip_id','choice','response_time_ms','years_of_interpreting_experience'];
const el = id => document.getElementById(id);
const movie = el('movie');
let participant, list, study, years, rows = [];
let practice = 0, order = [];
let state = 'intro', generation = 0, elapsed = 0, startTime = null;
let animation, watchdog, sent = false, downloaded = false, sending = false;

for (let n=1; n<=80; n++) el('years').add(new Option(n+' ปี',String(n)));

async function post(data) {
  const timeout = new AbortController();
  const timer = setTimeout(() => timeout.abort(),30000);
  try {
    const response = await fetch(SHEET_URL,{
      method:'POST', headers:{'Content-Type':'text/plain;charset=UTF-8'}, body:JSON.stringify(data),
      signal:timeout.signal, cache:'no-store', credentials:'omit', referrerPolicy:'no-referrer'
    });
    if (!response.ok) throw new Error('network');
    return JSON.parse(await response.text());
  } finally {
    clearTimeout(timer);
  }
}

el('entry').onsubmit = async event => {
  event.preventDefault();
  if (state !== 'intro') return;
  const id = el('participant').value.trim().toUpperCase(), code = el('study').value.trim();
  if (!/^P(0[1-9]|1[0-9]|2[0-4])$/.test(id) || !code) {
    el('warning').textContent = 'กรุณาใส่รหัสผู้เข้าร่วม P01 ถึง P24 และรหัสการศึกษาที่ได้รับ';
    return;
  }
  state = 'checking';
  el('warning').textContent = 'กำลังตรวจสอบรหัส…';
  const fields = ['start','participant','study','years'];
  fields.forEach(k => el(k).disabled = true);
  try {
    const reply = await post({code,checkParticipant:id});
    if (reply.error === 'bad code') {
      el('warning').textContent = 'รหัสการศึกษาไม่ถูกต้อง กรุณาตรวจสอบแล้วลองอีกครั้ง';
      return;
    }
    if (reply.error === 'conflict') {
      el('warning').textContent = 'รหัสผู้เข้าร่วมนี้มีคำตอบอยู่แล้ว กรุณาตรวจรหัสเดิมกับผู้จัด';
      return;
    }
    if (reply.ok !== true || reply.n !== 0 || reply.version !== 6) throw new Error('setup');
    const index = Number(id.slice(1))-1;
    participant = id;
    list = 'L'+(1+index%3);
    order = LISTS[list].slice();
    for (let i=order.length-1; i>0; --i) {
      const j = Math.floor(Math.random()*(i+1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    practice = 0;
    study = code;
    years = el('years').value === '' ? '' : Number(el('years').value);
    el('study').value = '';
    el('warning').textContent = '';
  } catch {
    el('warning').textContent = 'ตรวจสอบรหัสไม่ได้ กรุณาเช็กอินเทอร์เน็ตหรือติดต่อผู้จัด';
    return;
  } finally {
    fields.forEach(k => el(k).disabled = false);
    state = 'intro';
  }
  showTrial();
};

function screen(name) {
  if (el('cover').open) el('cover').close();
  for (const k of ['intro','play','end']) el(k).hidden = k !== name;
  window.scrollTo(0,0);
}

function lock(locked) {
  for (const k of ['replay','yes','no']) el(k).disabled = locked;
}

function stopClock() {
  if (startTime !== null) elapsed += performance.now()-startTime;
  startTime = null;
}

function halt() {
  generation++;
  clearTimeout(watchdog);
  cancelAnimationFrame(animation);
  if (state === 'viewing') stopClock();
  state = 'between';
  lock(true);
  movie.onerror = movie.onwaiting = movie.onplaying = null;
  movie.pause();
}

function pause(problem=false) {
  if (!['loading','viewing'].includes(state)) return;
  halt();
  state = 'paused';
  el('state').textContent = problem ? 'ยังเล่นคลิปไม่ได้' : 'พักสักครู่';
  el('message').textContent = problem ? 'เช็กอินเทอร์เน็ตแล้วลองอีกครั้ง หากยังดูไม่ได้ให้ติดต่อผู้จัด' : 'กลับมาดูคลิปเดิมได้เมื่อพร้อม';
  el('resume').textContent = problem ? 'ลองอีกครั้ง' : 'ทำต่อ';
  el('cover').showModal();
  el('resume').focus();
}

function showTrial() {
  halt();
  const token = generation;
  const training = practice < PRACTICE.length;
  const entry = training ? PRACTICE[practice] : order[rows.length];
  const n = 1 + (training ? practice : rows.length);
  const total = training ? PRACTICE.length : order.length;
  let previous = 0, viewed = false;
  state = 'loading';
  screen('play');
  el('play').setAttribute('aria-busy','true');
  el('count').textContent = (training ? 'ฝึก ' : 'ข้อ ')+n+' / '+total;
  el('progress').max = total;
  el('progress').value = n;
  el('prompt').textContent = training ? entry[1] : PROMPTS[entry[0]];
  el('hint').textContent = 'กำลังเปิดคลิป…';
  function problem() {
    if (token === generation) pause(true);
  }
  function tick() {
    if (token !== generation || state !== 'viewing') return;
    const t = movie.currentTime;
    if (movie.error || movie.paused) return problem();
    if (!viewed && (t >= 2.98 || previous-t > 1.5)) {
      viewed = true;
      clearTimeout(watchdog);
      lock(false);
      el('hint').textContent = 'คลิปเล่นวนอัตโนมัติ';
    }
    previous = t;
    animation = requestAnimationFrame(tick);
  }
  movie.muted = true;
  movie.onerror = problem;
  movie.onwaiting = () => {
    if (state !== 'viewing' || token !== generation) return;
    stopClock();
    clearTimeout(watchdog);
    watchdog = setTimeout(problem,20000);
  };
  movie.onplaying = () => {
    if (state !== 'viewing' || token !== generation) return;
    if (startTime === null) startTime = performance.now();
    clearTimeout(watchdog);
    if (!viewed) watchdog = setTimeout(problem,12000);
  };
  watchdog = setTimeout(problem,20000);
  movie.src = 'clips/'+(training ? entry[0] : entry[1])+'.mp4';
  movie.play().then(() => {
    if (token !== generation) return;
    if (document.hidden) return pause();
    state = 'viewing';
    el('play').setAttribute('aria-busy','false');
    el('hint').textContent = 'ดูให้ครบหนึ่งรอบก่อนตอบ';
    startTime = performance.now();
    clearTimeout(watchdog);
    watchdog = setTimeout(problem,12000);
    animation = requestAnimationFrame(tick);
  }).catch(problem);
}

function release() {
  movie.removeAttribute('src');
  movie.load();
}

function choose(choice) {
  if (state !== 'viewing' || el('yes').disabled || document.hidden) return;
  halt();
  if (practice < PRACTICE.length) {
    state = 'feedback';
    elapsed = 0;
    el('explanation').textContent = PRACTICE[practice][2];
    el('next').textContent = practice === 0 ? 'ฝึกข้อถัดไป' : 'เริ่มตอบ 24 ข้อ';
    el('practiceNote').showModal();
    el('next').focus();
    return;
  }
  const i = rows.length, entry = order[i];
  rows.push([participant,list,i+1,entry[0],entry[1],choice,Math.max(1,Math.round(elapsed)),years]);
  elapsed = 0;
  if (rows.length < 24) return showTrial();
  release();
  state = 'end';
  el('code').textContent = participant;
  screen('end');
  send();
}

async function send() {
  if (state !== 'end' || sent || sending) return;
  sending = true;
  el('clear').disabled = true;
  el('retry').hidden = el('download').hidden = true;
  el('saved').className = '';
  el('saved').textContent = 'กำลังส่งคำตอบ กรุณาเปิดหน้านี้ไว้…';
  try {
    const reply = await post({code:study,rows});
    if (reply.ok !== true || reply.n !== 24 || reply.version !== 6) throw new Error(reply.error);
    sent = true;
    study = '';
    el('saved').textContent = 'ผู้จัดได้รับคำตอบครบแล้ว ปิดหน้านี้ได้เลย';
  } catch (error) {
    el('saved').className = 'problem';
    el('saved').textContent = error.message === 'conflict'
      ? 'รหัสนี้มีคำตอบอยู่แล้ว กรุณาติดต่อผู้จัดโดยใช้รหัสเดิม'
      : 'ยังยืนยันการส่งไม่ได้ เปิดหน้านี้ไว้แล้วลองส่งอีกครั้ง หรือเก็บไฟล์สำรองและติดต่อผู้จัด';
  } finally {
    sending = false;
    el('clear').disabled = false;
    el('retry').hidden = el('download').hidden = sent;
  }
}

function leave() {
  if (sending) return;
  pause();
  if (!confirm('หยุดทำและลบคำตอบในหน้านี้ไหม? ข้อมูลที่ส่งแล้วและไฟล์ที่ดาวน์โหลดจะยังอยู่')) return;
  halt();
  release();
  rows = [];
  order = [];
  practice = 0;
  elapsed = 0;
  sent = downloaded = false;
  participant = list = study = years = '';
  el('entry').reset();
  for (const id of ['prompt','code','saved','warning']) el(id).textContent = '';
  state = 'intro';
  screen('intro');
}

el('practiceNote').oncancel = event => event.preventDefault();
el('next').onclick = () => {
  if (state !== 'feedback') return;
  el('practiceNote').close();
  el('explanation').textContent = '';
  practice++;
  showTrial();
};
el('yes').onclick = () => choose('RIGHT');
el('no').onclick = () => choose('NOT_RIGHT');
el('replay').onclick = () => {
  if (state === 'viewing' && !el('replay').disabled && !document.hidden) movie.currentTime = 0;
};
el('pause').onclick = () => pause();
el('resume').onclick = () => { if (state === 'paused') showTrial(); };
el('cover').oncancel = event => event.preventDefault();
el('quit').onclick = el('exit').onclick = el('clear').onclick = leave;
el('retry').onclick = send;
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
window.addEventListener('online',send);
window.addEventListener('beforeunload',event => {
  if (rows.length && !sent && !downloaded) { event.preventDefault(); event.returnValue = true; }
});
el('download').onclick = () => {
  if (state !== 'end' || sent || sending || rows.length !== 24) return;
  const csv = '\uFEFF'+[HEADER.join(','),...rows.map(row => ','+row.join(','))].join('\r\n')+'\r\n';
  const url = URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'nmm_simple_'+participant+'.csv';
  document.body.append(a);
  a.click();
  a.remove();
  downloaded = true;
  setTimeout(() => URL.revokeObjectURL(url),30000);
};
