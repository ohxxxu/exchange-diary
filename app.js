const DATA = window.DIARY_DATA;
const app = document.getElementById('app');
const KEY = 'exchange-diary-v1';

const store = load();
function load() {
  const empty = { entries: [], reactions: {}, events: [], schedules: [] };
  try { return { ...empty, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return empty; }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(store)); return true; }
  catch { alert('저장 공간이 부족해요. 사진이 있는 글을 지우고 다시 시도해 주세요.'); return false; }
}

const entries = () => [...DATA.entries, ...store.entries]
  .sort((x, y) => (x.date + x.time).localeCompare(y.date + y.time));
const events = () => [...DATA.events, ...store.events];
const schedules = () => [...DATA.schedules, ...store.schedules]
  .sort((x, y) => (x.date + x.time).localeCompare(y.date + y.time));
const endOf = p => p.endDate || p.date;
const planOn = (p, date) => date >= p.date && date <= endOf(p);
const whoName = who => (who === 'both' ? '함께' : nameOf(who));
const nameOf = id => DATA.authors[id].name;

const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dayNum = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
const today = () => ymd(new Date());

const view = { month: today().slice(0, 7), day: today(), query: '' };

// 글 내용은 항상 텍스트 노드로 넣는다
function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids.flat().filter(k => k !== null && k !== undefined && k !== false));
  return node;
}

// 매년 반복이면 오늘 이후 가장 가까운 날짜
function nextDate(ev) {
  if (!ev.repeat || ev.date >= today()) return ev.date;
  const year = Number(today().slice(0, 4));
  const inYear = y => ymd(new Date(y, Number(ev.date.slice(5, 7)) - 1, Number(ev.date.slice(8))));
  return inYear(year) >= today() ? inYear(year) : inYear(year + 1);
}
const onDay = (ev, date) => ev.repeat
  ? date >= ev.date && date.slice(5) === ev.date.slice(5)
  : date === ev.date;
function ddayText(date) {
  const diff = dayNum(date) - dayNum(today());
  return diff === 0 ? 'D-DAY' : diff > 0 ? `D-${diff}` : `D+${-diff}`;
}

const matches = (e, q) => !e.deleted &&
  [e.title, e.body, ...e.tags, nameOf(e.author)].join(' ').toLowerCase().includes(q.toLowerCase());

function card(e) {
  return el('a', { className: `card ${e.author}`, href: `#/thread/${e.rootId}` },
    el('div', { className: 'meta' }, `${e.date} · ${nameOf(e.author)}${e.parentId ? ' · 이어쓰기' : ''}`),
    el('h3', {}, e.deleted ? '삭제된 일기' : e.title),
    el('div', { className: 'meta' }, e.tags.map(t => '#' + t).join(' ')));
}

function planCard(p) {
  const when = p.date + (endOf(p) !== p.date ? ` ~ ${p.endDate}` : '') + (p.time ? ` ${p.time}` : '');
  const del = store.schedules.some(x => x.id === p.id) && el('button', { className: 'ghost', type: 'button' }, '삭제');
  if (del) del.onclick = () => {
    if (!confirm(`'${p.title}' 일정을 지울까요?`)) return;
    store.schedules = store.schedules.filter(x => x.id !== p.id);
    if (save()) home();
  };
  return el('div', { className: 'plan' },
    el('div', { className: 'meta' }, `${when} · ${whoName(p.who)}`),
    el('strong', {}, p.title),
    p.memo && el('div', { className: 'meta' }, p.memo),
    el('div', { className: 'row' }, el('a', { className: 'chip', href: `#/write//${p.id}` }, '✏️ 이 일정으로 일기 쓰기'), del));
}

function planForm() {
  const title = el('input', { placeholder: '일정 이름', required: true, maxLength: 40 });
  const date = el('input', { type: 'date', required: true, value: view.day });
  const end = el('input', { type: 'date' });
  const time = el('input', { type: 'time' });
  const who = el('select', {}, ['both', ...Object.keys(DATA.authors)].map(v => el('option', { value: v }, whoName(v))));
  const memo = el('input', { placeholder: '메모', maxLength: 80 });
  const dday = el('input', { type: 'checkbox' });
  dday.style.width = 'auto';
  const form = el('form', {},
    el('label', {}, '이름', title), el('label', {}, '시작일', date), el('label', {}, '종료일 (하루면 비움)', end),
    el('label', {}, '시간', time), el('label', {}, '누구', who), el('label', {}, '메모', memo),
    el('label', {}, dday, ' D-DAY에 표시'), el('button', {}, '일정 저장'));
  form.onsubmit = ev => {
    ev.preventDefault();
    if (end.value && end.value < date.value) return alert('종료일이 시작일보다 빨라요.');
    store.schedules.push({ id: 'u' + Date.now(), title: title.value.trim(), date: date.value, endDate: end.value,
      time: time.value, who: who.value, memo: memo.value.trim(), dday: dday.checked });
    if (!save()) return store.schedules.pop();
    view.day = date.value;
    view.month = date.value.slice(0, 7);
    view.query = '';
    home();
  };
  return el('details', {}, el('summary', { className: 'meta' }, '일정 추가'), form);
}

function home() {
  const dd = [...events(), ...schedules().filter(p => p.dday && p.date >= today())]
    .map(ev => ({ ...ev, next: nextDate(ev) }))
    .sort((x, y) => (x.next < today()) - (y.next < today()) || x.next.localeCompare(y.next));
  const first = DATA.events[0];
  const calendar = el('section');
  const results = el('section');
  const search = el('input', { className: 'search', type: 'search', placeholder: '검색: 여행, 다도, 자전거 …', value: view.query });
  search.oninput = () => { view.query = search.value.trim(); draw(); };

  function draw() {
    const all = entries();
    const q = view.query;
    const hits = q ? all.filter(e => matches(e, q)) : [];
    if (hits.length && !hits.some(e => e.date.startsWith(view.month))) view.month = hits.at(-1).date.slice(0, 7);
    calendar.replaceChildren(...drawCalendar(all, hits));
    const list = q ? [...hits].reverse() : all.filter(e => e.date === view.day);
    const dayEvents = q ? [] : events().filter(ev => onDay(ev, view.day));
    const dayPlans = q ? [] : schedules().filter(p => planOn(p, view.day));
    results.replaceChildren(
      el('h2', {}, q ? `"${q}" 검색 결과 ${hits.length}건` : view.day),
      ...dayEvents.map(ev => el('div', { className: 'chip' }, '🎉 ' + ev.title)),
      ...dayPlans.map(planCard),
      ...list.map(card),
      ...(list.length || dayPlans.length ? [] : [el('p', { className: 'hint' }, q ? '찾는 일기가 없어요.' : '이 날은 일기와 일정이 없어요.')]));
  }

  function move(step) {
    const [y, m] = view.month.split('-').map(Number);
    view.month = ymd(new Date(y, m - 1 + step, 1)).slice(0, 7);
    view.query = search.value = '';
    draw();
  }

  function drawCalendar(all, hits) {
    const [y, m] = view.month.split('-').map(Number);
    const grid = el('div', { className: 'cal' }, [...'일월화수목금토'].map(d => el('div', { className: 'dow' }, d)));
    for (let i = new Date(y, m - 1, 1).getDay(); i > 0; i--) grid.append(el('div'));
    for (let d = 1; d <= new Date(y, m, 0).getDate(); d++) {
      const date = `${view.month}-${pad(d)}`;
      const written = all.filter(e => e.date === date);
      const cls = ['day', date === today() && 'today', !view.query && date === view.day && 'sel',
        hits.some(e => e.date === date) && 'hit'].filter(Boolean).join(' ');
      const cell = el('button', { className: cls, type: 'button', ariaLabel: `${date} 일기 ${written.length}편, 일정 ${schedules().filter(p => planOn(p, date)).length}개` }, String(d),
        el('span', { className: 'dots' },
          written.map(e => el('i', { className: `dot ${e.author}` })),
          events().some(ev => onDay(ev, date)) && '🎉'),
        schedules().some(p => planOn(p, date)) && el('i', { className: 'bar' }));
      cell.onclick = () => { view.day = date; view.query = search.value = ''; draw(); };
      grid.append(cell);
    }
    const prev = el('button', { className: 'ghost', ariaLabel: '이전 달' }, '‹');
    const next = el('button', { className: 'ghost', ariaLabel: '다음 달' }, '›');
    prev.onclick = () => move(-1);
    next.onclick = () => move(1);
    return [el('div', { className: 'calhead' }, prev, el('strong', {}, `${y}년 ${m}월`), next), grid];
  }

  app.replaceChildren(
    el('div', { className: 'ddays' },
      el('div', { className: 'dday' }, `${first.title}`, el('b', {}, `${dayNum(today()) - dayNum(first.date) + 1}일째`), el('span', { className: 'meta' }, first.date)),
      dd.map(ev => el('div', { className: 'dday' }, ev.title, el('b', {}, ddayText(ev.next)), el('span', { className: 'meta' }, ev.next)))),
    eventForm(), search, calendar, planForm(), results,
    el('section', {}, el('h2', {}, '다가오는 일정'),
      schedules().filter(p => endOf(p) >= today()).slice(0, 5).map(planCard)));
  draw();
}

function eventForm() {
  const title = el('input', { placeholder: '기념일 이름', required: true, maxLength: 30 });
  const date = el('input', { type: 'date', required: true });
  const repeat = el('input', { type: 'checkbox' });
  repeat.style.width = 'auto';
  const form = el('form', { className: 'row' }, title, date,
    el('label', {}, repeat, ' 매년'), el('button', {}, '추가'));
  form.onsubmit = ev => {
    ev.preventDefault();
    store.events.push({ id: 'u' + Date.now(), title: title.value.trim(), date: date.value, repeat: repeat.checked });
    if (save()) home();
  };
  const mine = store.events.map(e => {
    const b = el('button', { className: 'ghost', type: 'button' }, `${e.title} 삭제`);
    b.onclick = () => { if (confirm(`'${e.title}' 기념일을 지울까요?`)) { store.events = store.events.filter(x => x.id !== e.id); save(); home(); } };
    return b;
  });
  return el('details', {}, el('summary', { className: 'meta' }, '기념일 · D-DAY 추가'), form, el('div', { className: 'row' }, mine));
}

function authorSelect(selected) {
  const s = el('select', { ariaLabel: '작성자' }, Object.keys(DATA.authors).map(id => el('option', { value: id }, nameOf(id))));
  s.value = selected;
  return s;
}
const other = id => (id === 'a' ? 'b' : 'a');

function thread(rootId) {
  const list = entries().filter(e => e.rootId === rootId);
  if (!list.length) return home();
  const last = list.at(-1);
  app.replaceChildren(
    el('p', {}, el('a', { href: '#/', className: 'meta' }, '‹ 달력으로')),
    ...list.map(e => entryView(e, list)),
    el('a', { href: `#/write/${last.id}`, className: 'btn' }, '✏️ 이어쓰기'));
}

function entryView(e, list) {
  const reactions = [...(e.reactions || []), ...(store.reactions[e.id] || [])];
  const who = authorSelect(other(e.author));
  who.style.width = 'auto';
  const text = el('input', { placeholder: '짧은 반응', required: true, maxLength: 60 });
  const form = el('form', { className: 'row' }, who, text, el('button', { className: 'ghost' }, '남기기'));
  form.onsubmit = ev => {
    ev.preventDefault();
    if (!text.value.trim()) return;
    (store.reactions[e.id] ||= []).push({ author: who.value, text: text.value.trim() });
    if (save()) thread(e.rootId);
  };
  const del = store.entries.some(x => x.id === e.id) && !e.deleted && el('button', { className: 'ghost' }, '삭제');
  if (del) del.onclick = () => {
    if (!confirm('이 일기를 지울까요? 되돌릴 수 없어요.')) return;
    const mine = store.entries.find(x => x.id === e.id);
    delete store.reactions[e.id];
    if (list.some(x => x.parentId === e.id)) Object.assign(mine, { deleted: true, title: '', body: '', tags: [], image: null });
    else store.entries = store.entries.filter(x => x.id !== e.id);
    save();
    thread(e.rootId);
  };
  return el('article', { className: `card ${e.author}` },
    el('div', { className: 'meta' }, `${e.date} ${e.time} · ${nameOf(e.author)}`),
    el('h3', {}, e.deleted ? '삭제된 일기' : e.title),
    e.image && el('img', { src: e.image, alt: e.title + ' 그림' }),
    !e.deleted && el('p', {}, e.body),
    e.tags.map(t => el('span', { className: 'chip' }, '#' + t)),
    el('div', {}, reactions.map(r => el('span', { className: 'chip' }, `${nameOf(r.author)}: ${r.text}`))),
    !e.deleted && form,
    del);
}

// 긴 변 1000px 이하 JPEG로 줄인다
async function shrink(file) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1000 / Math.max(bmp.width, bmp.height));
  const c = el('canvas', { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) });
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  g.fillRect(0, 0, c.width, c.height);
  g.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.75);
}

function write(parentId, planId) {
  const plan = schedules().find(p => p.id === planId);
  const parent = entries().find(e => e.id === parentId);
  const who = authorSelect(parent ? other(parent.author) : plan && plan.who !== 'both' ? plan.who : 'a');
  const title = el('input', { required: true, maxLength: 60, value: plan ? plan.title : '' });
  const body = el('textarea', { required: true, rows: 8, value: plan ? `${plan.date} 일정 이야기\n` : '' });
  const tags = el('input', { placeholder: '쉼표로 구분: 여행, 카페' });
  const photo = el('input', { type: 'file', accept: 'image/*' });
  const submit = el('button', {}, '저장');
  const form = el('form', {},
    el('h2', {}, parent ? `"${parent.title || '삭제된 일기'}"에 이어쓰기` : '새 일기'),
    el('p', { className: 'hint' }, `오늘(${today()}) 일기로 저장돼요.`),
    el('label', {}, '쓰는 사람', who), el('label', {}, '제목', title), el('label', {}, '내용', body),
    el('label', {}, '태그', tags), el('label', {}, '사진·그림', photo),
    el('div', { className: 'row' }, submit, el('a', { href: parent ? `#/thread/${parent.rootId}` : '#/' }, '취소')));
  form.onsubmit = async ev => {
    ev.preventDefault();
    submit.disabled = true;
    let image = null;
    try { if (photo.files[0]) image = await shrink(photo.files[0]); }
    catch { alert('이 사진 파일은 열 수 없어요. JPG나 PNG로 올려 주세요.'); submit.disabled = false; return; }
    const id = 'u' + Date.now();
    const now = new Date();
    const entry = { id, author: who.value, date: ymd(now), time: `${pad(now.getHours())}:${pad(now.getMinutes())}`,
      title: title.value.trim(), body: body.value.trim(),
      tags: tags.value.split(',').map(t => t.trim().replace(/^#/, '')).filter(Boolean),
      parentId: parent ? parent.id : null, rootId: parent ? parent.rootId : id, image, reactions: [] };
    store.entries.push(entry);
    if (!save()) { store.entries.pop(); submit.disabled = false; return; }
    view.day = entry.date;
    view.month = entry.date.slice(0, 7);
    location.hash = `#/thread/${entry.rootId}`;
  };
  app.replaceChildren(form);
}

function route() {
  const [, page, id, planId] = location.hash.split('/');
  if (page === 'thread') thread(id);
  else if (page === 'write') write(id, planId);
  else home();
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
route();
