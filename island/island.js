{
const $ = i => document.getElementById(i);
const rnd = (a, b) => a + Math.random() * (b - a), any = a => a[Math.random() * a.length | 0], shuf = mix2;
const svg = b => `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100" aria-hidden="true">${b}</svg>`;
const img = b => { const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(svg(b)); return i; };
const iga = w => w + (cut(w.at(-1))[2] ? '이' : '가');

// ---------- 섬에만 있는 물건 [이름, 하는 일, 단계, 그림]. 음식은 words.js에 있다
const MORE = {
  공: el(50, 52, 42, 42, '#fff') + pa('M50 10q-26 30-6 84Q8 88 8 52 10 14 50 10z', '#e5432d') + pa('M50 10q40 4 42 42-2 38-42 42 34-36 0-84z', '#1577c9') + el(50, 14, 8, 5, '#ffd44a'),
};
const IT = [...W.filter(a => ['eat', 'wash', 'hat', 'shoe'].includes(a[1]) && a[0] !== '새우').map(a => [a[0], a[1], a[3], a[2]]),
  ['공', 'play', 5, MORE.공]].sort((a, b) => a[2] - b[2]);
// 섬에 사는 친구 110마리(쉬운 이름부터)
const FR = W.filter(a => (a[1] === 'pal' && !['기차', '버스', '무지개'].includes(a[0])) || ['나비', '새우'].includes(a[0]));
const art = w => FAM[w] ? famArt(w) : svg((IT.find(a => a[0] === w) || [])[3] || ART[w]);
const cry = w => FULL[w] && F(w) && stageOf(w) === 2 ? `나는 ${FULL[w]}!` : cry0(w);
const cry0 = w => FAM[w] ? '사랑해!' : (W.find(a => a[0] === w) || [])[4] || (w === '나비' ? '팔랑팔랑!' : w === '새우' ? '톡톡!' : '');
// ---------- 가족. 사진은 이 기기의 저장소(hangulfamily)에만 있고 어디로도 보내지 않는다
const FAM = {};   // 이름 -> { img: 얼굴 사진(data URL), c: 옷 색 }
try { for (const f of JSON.parse(localStorage.getItem('hangulfamily') || '[]')) if (/^[가-힣]{1,5}$/.test(f.w) && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(f.img) && /^#[0-9a-f]{6}$/i.test(f.c)) FAM[f.w] = { img: f.img, c: f.c }; } catch (e) {}
const saveFam = () => { try { localStorage.setItem('hangulfamily', JSON.stringify(Object.entries(FAM).map(([w, f]) => ({ w, ...f })))); return true; } catch (e) { return false; } };
const famArt = w => svg(`<clipPath id="fc"><circle cx="50" cy="50" r="45"/></clipPath><circle cx="50" cy="50" r="48" fill="#fff"/><image href="${FAM[w].img}" x="5" y="5" width="90" height="90" clip-path="url(#fc)"/>`);
// 얼굴만 그려진 동물은 몸을 붙인다
const BODY = { 소: '#fff6e6', 사자: '#f7bd55', 하마: '#a99ac4', 너구리: '#a4a6b3', 여우: '#ee7a30', 쥐: '#a9b0c0', 토끼: '#ffffff', 돼지: '#ffb0c2', 코끼리: '#9db0cc', 두꺼비: '#9aa055', 곰: '#a86d45', 말: '#c47a48', 양: '#ffffff', 사슴: '#cf8f52', 기린: '#ffd36a', 강아지: '#f3d3a0', 고양이: '#f7b562', 호랑이: '#f79a36', 비버: '#9a6238', 치타: '#ffc95a', 라마: '#f7e6c8', 카피바라: '#b98a5c', 노루: '#c98350', 고라니: '#dba468', 오소리: '#6a6a78', 개구리: '#7ed957', 하이에나: '#c4a97f', 퓨마: '#d99a66', 재규어: '#f7a93a', 야크: '#5a3d2e', 원숭이: '#8a5a38', 판다: '#ffffff', 고릴라: '#45434f', 코알라: '#a9b5c7', 캥거루: '#d2925c', 다람쥐: '#cf8347', 염소: '#fbf8f2', 페커리: '#7a6d63', 바비루사: '#b09a8b', 쿼카: '#b98455', 알파카: '#dba06c', 나무늘보: '#9c8465' };
// 다 자란 공룡은 진짜 이름을 알려 준다
const FULL = { 티라노: '티라노사우루스', 스피노: '스피노사우루스', 브라키오: '브라키오사우루스', 스테고: '스테고사우루스', 트리케라: '트리케라톱스', 테리지노: '테리지노사우루스' };
const SEA = ['고니', '가자미', '고래', '상어', '문어', '해마', '새우', '가오리', '해파리', '연어', '복어', '참치', '오징어', '고등어', '돌고래'], FLY = ['제비', '박쥐', '독수리', '나비', '모기', '파리', '벌', '잠자리'], SHORE = ['소라', '게', '조개', '거북이', '악어', '펭귄', '바다사자', '물개', '불가사리'];
const LEFT = ['오카피', '고슴도치', '가자미', '이구아나', '바구미', '자라', '티라노', '스피노', '브라키오', '제비', '지네', '스테고', '트리케라', '테리지노', '키위', '따오기', '참새', '연어', '복어', '참치', '고등어', '돌고래', '바다사자', '고래', '상어', '해마', '새우', '개미', '메뚜기', '사마귀', '귀뚜라미', '벌', '뱀', '악어', '거북이', '달팽이', '모기'], RIGHT = ['고니', '두루미', '오리', '타조', '까치', '거위', '까마귀'];
const SIZE = { 브라키오: 1.9, 티라노: 1.75, 스피노: 1.75, 테리지노: 1.6, 스테고: 1.6, 트리케라: 1.6, 야크: 1.2, 고릴라: 1.2, 라마: 1.15, 캥거루: 1.15, 두루미: 1.15, 독수리: 1.1, 소라: .75, 참새: .72, 제비: .8, 박쥐: .8, 키위: .8, 다람쥐: .8, 자라: .85, 고래: 1.7, 상어: 1.4, 코끼리: 1.3, 기린: 1.3, 하마: 1.2, 곰: 1.15, 말: 1.15, 사자: 1.15, 호랑이: 1.15, 악어: 1.75, 공작: 1.3, 오카피: 1.35, 미어캣: .95, 프레리도그: .85, 고슴도치: .8, 타조: 1.2, 쥐: .8, 조개: .7, 새우: .8, 해마: .9, 돌고래: 1.4, 가오리: 1.3, 참치: 1.35, 바다사자: 1.3, 물개: 1.1, 고등어: .95, 복어: .9, 불가사리: .75 };
['바구미', '지네', '개미', '모기', '파리', '벌', '나비', '거미', '매미', '메뚜기', '귀뚜라미', '무당벌레', '사마귀', '잠자리', '달팽이'].forEach(w => SIZE[w] = .72);

// 꾸미기 물건 [값, 크기, 그림]
const DECO = {
  꽃: [4, 62, ln('M30 96V60M52 96V48M74 96V62', '#3c9a55', 5) + [[30, 52, '#ff7fae'], [52, 38, '#ffd44a'], [74, 54, '#fff']].map(([a, b, c]) => [0, 72, 144, 216, 288].map(d => el(a + 9 * Math.cos(d / 57.300), b + 9 * Math.sin(d / 57.300), 7, 7, c)).join('') + el(a, b, 5, 5, '#e08f16')).join('') + pa('M30 82q-14-2-16-12 14 0 16 12zM52 78q14-2 16-12-14 0-16 12z', '#4fae58')],
  버섯: [6, 70, pa('M38 50h24l6 46H32z', '#fff3dc') + pa('M54 50h8l6 46H52z', '#e3cfa6') + pa('M4 54Q8 12 50 12t46 42q-46 14-92 0z', '#e5432d') + pa('M66 15q28 10 30 39-20 7-46 7 28-14 16-46z', '#a92c1b') + el(30, 34, 8, 8, '#fff') + el(56, 26, 6, 6, '#fff') + el(74, 44, 7, 7, '#fff')],
  나무: [8, 170, pa('M43 58h14l5 40H38z', '#8a5a3a') + pa('M51 58h6l5 40H50z', '#6b412a') + el(50, 36, 35, 33, '#4fae58') + pa('M64 6q22 10 21 30-3 30-35 33 34-22 14-63z', '#358a45') + el(34, 34, 5, 5, '#e5432d') + el(56, 24, 5, 5, '#e5432d') + el(58, 50, 5, 5, '#e5432d')],
  모닥불: [10, 84, ln('M16 90L84 78M16 78l68 12', '#7a5340', 11) + pa('M50 14q26 22 24 44-2 22-24 24-22-2-24-24 0-14 10-22 2 10 8 10 8-10 6-32z', '#ff8a3c') + pa('M50 42q14 12 12 24-2 12-12 14-10-2-12-14 0-8 6-12 2 6 6-12z', '#ffe27a')],
  텐트: [14, 140, pa('M50 12L96 92H4z', '#ffb52e') + pa('M50 12L96 92H64z', '#e08f16') + pa('M50 38L68 92H32z', '#7a3d1a') + ln('M50 12V4', '#7a5340', 4) + pa('M50 2l16 5-16 6z', '#e5432d')],
  연못: [16, 190, `<ellipse cx="50" cy="76" rx="49" ry="22" fill="#c9b27c"/><ellipse cx="50" cy="75" rx="44" ry="18" fill="#4fb9e6"/><path d="M14 70q36-16 72 0-10-13-36-13T14 70z" fill="#2f8fc0"/>` + ln('M34 80h14M58 74h12', '#c9f0fb', 3) + el(68, 82, 9, 4, '#4fae58') + el(30, 70, 7, 3, '#4fae58')],
  눈사람: [18, 120, el(50, 70, 30, 28, '#fff') + pa('M66 46q14 10 14 24-2 26-30 28 26-22 16-52z', '#cddcec') + el(50, 32, 21, 20, '#fff') + pa('M60 14q11 6 11 18-2 18-21 20 18-14 10-38z', '#cddcec') + pa('M30 16h40v6H30zM36 0h28v18H36z', '#2f3a4b') + eyes(43, 57, 30, 3.5) + pa('M50 35l18 4-18 4z', '#ff8a3c') + ln('M32 50q18 10 36 0l-4 16', '#e5432d', 7)],
  방방: [22, 170, ln('M14 66v26M86 66v26M36 72v24M64 72v24', '#5b6b80', 6) + el(50, 64, 47, 15, '#1577c9') + el(50, 62, 38, 10, '#2b3345')],
  집: [30, 210, pa('M16 46h68v48H16z', '#fff0cf') + pa('M62 46h22v48H62z', '#ead2a2') + pa('M50 6L98 50H2z', '#e5432d') + pa('M50 6L98 50H70z', '#b93020') + pa('M40 62h20v32H40z', '#8a5a3a') + el(56, 79, 2, 2, '#ffd44a') + pa('M22 58h13v13H22zM66 58h13v13H66z', '#8fd6f5')],
  풍차: [36, 220, pa('M38 40h24l8 56H30z', '#fff6e6') + pa('M54 40h8l8 56H56z', '#e3cfa6') + pa('M34 42Q50 20 66 42z', '#1577c9') + pa('M43 74h14v22H43z', '#8a5a3a')],
  로켓: [44, 170, pa('M30 60Q10 72 12 94l22-10zM70 60q20 12 18 34L66 84z', '#e5432d') + pa('M50 2q24 22 24 54 0 20-8 32H34q-8-12-8-32Q26 24 50 2z', '#fffdf4') + pa('M56 8q18 22 18 48 0 20-8 32H56q12-40 0-80z', '#c9d8e6') + pa('M50 2q14 12 20 28H30Q36 14 50 2z', '#e5432d') + el(50, 48, 12, 12, '#17497a') + el(50, 48, 8, 8, '#a9e2fb') + pa('M36 88h28l-4 8H40z', '#ffd44a')],
};
// 가족 얼굴을 동그랗게 오려 그림으로 쓴다
function famLoad(w) { const c = document.createElement('canvas'), i = new Image(); c.width = c.height = 400; IM[w] = c; BODY[w] = FAM[w].c; SIZE[w] = 1.15; i.onload = () => { const g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.arc(200, 200, 194, 0, 7); g.fill(); g.beginPath(); g.arc(200, 200, 182, 0, 7); g.clip(); g.drawImage(i, 18, 18, 364, 364); }; i.src = FAM[w].img; }
const IM = {}; for (const a of FR) IM[a[0]] = img(a[2]); for (const a of IT) IM[a[0]] = img(a[3]); for (const k in DECO) IM[k] = img(DECO[k][2]);
const STAR = '<path d="M50 4l14 30 33 4-24 23 6 33-29-16-29 16 6-33L3 38l33-4z" fill="#ffc93a"/><path d="M50 4l14 30 33 4-24 23 6 33-29-16z" fill="#ffad1f"/>'; IM.star = img(STAR);
IM.cloud = img('<path d="M6 66q2-18 20-16 8-22 30-14 8-6 18 0 6 5 5 13 16 0 17 17z" fill="#fff" opacity=".9"/>');
IM.palm = img(ln('M52 96Q44 66 54 38', '#a9744a', 9) + pa('M54 38Q28 18 6 34q24-2 48 4zM54 38Q40 6 16 8q22 8 38 30zM54 38Q60 8 86 10 64 18 54 38zM54 38q26-16 44 6-22-8-44-6zM54 38q24 2 28 30-10-20-28-30z', '#3f9f55') + el(48, 42, 5, 5, '#7a4b2a') + el(58, 43, 5, 5, '#7a4b2a'));
const EC = [['#ffe3d3', '#ff9d7a'], ['#e0f1ff', '#6fb4f2'], ['#f3e6ff', '#c79bf0'], ['#fff3c4', '#ffc93a'], ['#dff5e0', '#6fc27c']];
const eggArt = i => { const [a, b] = EC[i % EC.length]; return pa('M50 6C70 6 84 40 84 62q0 32-34 32T16 62C16 40 30 6 50 6z', a) + pa('M62 12Q84 34 84 62q0 32-34 32-12 0-20-5 56 0 32-77z', b).replace('/>', ' opacity=".4"/>') + el(36, 46, 7, 7, b) + el(62, 36, 6, 6, b) + el(58, 68, 9, 9, b) + el(32, 72, 5, 5, b); };
EC.forEach((_, i) => IM['egg' + i] = img(eggArt(i)));
// 100마리를 매번 벡터로 그리면 태블릿이 느려지므로 한 번만 그려 두고 쓴다
for (const k in IM) { const i = IM[k]; i.onload = () => { const c = document.createElement('canvas'), n = c.width = c.height = (SIZE[k] || 1) > 1.25 || DECO[k] ? 560 : 320; c.getContext('2d').drawImage(i, 0, 0, n, n); IM[k] = c; }; }

// ---------- 저장
const blank = () => ({ stars: 0, free: 1, fr: {}, deco: [], cnt: {}, fam: {}, run: 0, miss: 0, hid: '', hide: 1, care: 0, seen: {}, unit: 0, read: 'auto', mute: 0, at: 0 });
let S = blank();
try { S = { ...S, ...JSON.parse(localStorage.getItem('hangulisland') || '{}') }; } catch (e) {}
const save = () => { S.at = Date.now(); try { localStorage.setItem('hangulisland', JSON.stringify(S)); } catch (e) {} };

// ---------- 소리
let ac; const beep = (fs, type = 'triangle', gap = .08, vol = .12) => { if (S.mute) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); fs.forEach((q, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * gap; o.type = type; o.frequency.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + .17); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .18); }); } catch (e) {} };
const GOOD = [523, 659, 784, 1046];
const say = t => { if (!S.mute) VOICE.speak(t); };
const HEAR = '<button class="hear" aria-label="들어 보기"><svg viewBox="0 0 24 24"><path d="M3 9h4l6-5v16l-6-5H3z" fill="#fff"/><path d="M16 8q4 4 0 8M19 5q7 7 0 14" stroke="#fff" stroke-width="2.200" fill="none" stroke-linecap="round"/></svg></button>';
const aloud = w => S.mute ? false : S.read === 'on' || S.read === 'auto' && (S.cnt[w] || 0) < 2;

// ---------- 섬 모양
const cv = $('cv'), x = cv.getContext('2d');
let w = 0, h = 0, sc = 1, vw = 0, vh = 0, gT = 0, gB = 0, Ww = 900;
const G = window.game = { cam: 0, cv: 0, time: 0, day: 0, A: [], bits: [], tags: [], fly: [], bal: null, find: null, evt: 32, evn: 0, wt: 3, edit: false, drag: null, boat: [], sheet: '', shoot: null, egg: 1 };
const COST = 8, free = () => S.free && !F('소');   // 공짜 알은 첫 친구 소 하나뿐
const nF = () => Object.keys(S.fr).length;
function size() {
  const d = Math.min(2, devicePixelRatio || 1); w = innerWidth; h = innerHeight; cv.width = w * d; cv.height = h * d;
  sc = Math.max(h / 900, .56); vw = w / sc; vh = h / sc; x.setTransform(d, 0, 0, d, 0, 0);
  const bar = (h < 480 ? 66 : 92) / sc; gT = vh * .31; gB = vh - bar - Math.min(165, vh * .2); Ww = 880 + nF() * 30; clampCam();
  for (const a of G.A) { const b = area(a.w); a.y = Math.min(b[1], Math.max(b[0], a.y)); a.ty = a.y; }
}
const clampCam = () => { const m = 90; G.cam = vw > Ww + m * 2 ? (Ww - vw) / 2 : Math.max(-m, Math.min(Ww + m - vw, G.cam)); };
addEventListener('resize', size);
const area = q => SEA.includes(q) ? [gB + 100, gB + 135] : SHORE.includes(q) ? [gB - 10, gB + 30] : [gT + 70, gB - 15];
const F = q => S.fr[q] || FAM[q] && (S.fam[q] = S.fam[q] || { c: 7 }), stageOf = q => F(q).c < 3 ? 0 : F(q).c < 7 ? 1 : 2;
function put(q, X) { const b = area(q), a = { w: q, x: X ?? rnd(80, Ww - 80), y: rnd(b[0], b[1]), t: rnd(0, 3), f: 1, ph: rnd(0, 6), hop: 0, want: '' }; a.tx = a.x; a.ty = a.y; G.A.push(a); return a; }
const scaleY = y => .82 + .3 * Math.max(0, Math.min(1, (y - gT) / Math.max(1, gB - gT)));
const sizeOf = a => [82, 106, 130][stageOf(a.w)] * (SIZE[a.w] || 1) * scaleY(a.y);

const hud = () => { $('stars').textContent = S.stars; $('mute').textContent = S.mute ? '소리 끔' : '소리 켬'; $('mute').setAttribute('aria-pressed', !!S.mute); $('cntF').textContent = `친구 ${nF()}/${FR.length}`;
  const left = FR.length - nF(), can = left && (free() || S.stars >= COST); $('bEgg').className = can ? 'new' : ''; $('bEgg').innerHTML = `<svg viewBox="0 0 100 100">${eggArt(1)}</svg>` + (left ? free() ? '새 알!' : `<span>새 알 <small>별 ${COST}개</small></span>` : '다 모았다!'); };
const star = (n, X, Y) => { S.stars += n; hud(); for (let i = 0; i < Math.min(n, 8); i++) G.fly.push({ k: 'star', x: X + rnd(-20, 20), y: Y + rnd(-20, 20), hud: 1, a: -i * .07 }); };
const burst = (X, Y, cols, n, p = 230) => { for (let i = 0; i < n && G.bits.length < 220; i++) { const a = Math.random() * 6.283, r = rnd(.2, 1) * p; G.bits.push({ x: X, y: Y, vx: Math.cos(a) * r, vy: Math.sin(a) * r - 90, l: rnd(.5, 1), r: rnd(3, 8), c: any(cols) }); } };
const heart = (X, Y, n = 5) => { for (let i = 0; i < n; i++) G.bits.push({ x: X + rnd(-30, 30), y: Y, vx: rnd(-20, 20), vy: rnd(-120, -60), l: rnd(.8, 1.400), r: rnd(9, 15), h: 1 }); };
const tag = (t, X, Y, s = 34, l = 2) => { G.tags = G.tags.filter(q => Math.hypot(q.x - X, q.y - Y) > 60); G.tags.push({ t, x: X, y: Y, s, l }); };
const PARTY = ['#e5432d', '#ffd44a', '#1577c9', '#ff7fae', '#fff'];

// ---------- 아래에서 올라오는 창
function open(kind, html) { G.sheet = kind; $('sheet').innerHTML = html + '<button class="x" aria-label="닫기">✕</button>'; $('sheet').hidden = false; $('bar').hidden = true; $('board').hidden = true; $('sheet').scrollTop = 0; $('sheet').querySelector('.x').onclick = shut; }
function shut() { G.sheet = ''; G.edit = false; $('sheet').hidden = true; $('bar').hidden = false; if (G.find || G.bal) $('board').hidden = false; hud(); }
const wishPool = () => { const p = S.unit ? IT.filter(a => a[2] === S.unit) : IT.slice(0, 4 + Math.floor(S.care / 3)); return p.length > 2 ? p : IT.filter(a => a[2] <= Math.max(1, S.unit)); };
// 그림이 닮은 것끼리는 한 문제에 함께 내지 않는다. 글자를 제대로 읽고도 틀릴 수 있어서다
const LOOK = [['사과', '토마토', '자두', '감', '귤', '복숭아', '유자', '체리', '대추', '망고', '레몬', '파프리카'], ['물', '사이다', '주스', '우유', '요구르트', '코코아'], ['감자', '고구마', '빵', '호두', '도토리'], ['라면', '파스타', '밥', '카레'], ['오이', '콩', '고추', '파', '다시마'], ['치즈', '버터'], ['무', '배추', '파'], ['떡', '만두'], ['과자', '팝콘', '쿠키'], ['배', '감자', '레몬', '망고', '양파'], ['김치', '파스타', '고기'], ['호박', '감', '귤', '양파'], ['꼬치', '소시지']];
const alike = (a, b) => LOOK.some(g => g.includes(a) && g.includes(b));
function wish(a) { const p = wishPool().map(i => i[0]).filter(i => i !== G.lastW && !(i === '모자' && F(a.w).hat) && !(i === '구두' && F(a.w).shoe)); const lo = p.sort((i, j) => (S.cnt[i] || 0) - (S.cnt[j] || 0)).slice(0, 5); a.want = G.lastW = any(lo); }

// ---------- 고르기 규칙: 읽어야 이득이고, 막 찍으면 얻는 게 없다
// 한 번 틀리면 그림이 뒤집혔다가 자리를 바꿔 다시 나온다. 두 번 틀리면 읽어 주고 정답을 알려 준다
function quiz(q, bad, onBad, done) {
  const box = $('sheet').querySelector('.pick'); let lock = false, t0 = performance.now();
  const find = i => box.querySelector(`[data-i="${i}"]`), reveal = () => { for (const b of box.children) b.classList.toggle('bad', b.dataset.i !== q); find(q).classList.add('glow'); };
  const flip = (ms, then) => { lock = true; box.classList.add('lock'); setTimeout(() => { if (!box.isConnected) return; box.append(...shuf([...box.children])); box.classList.remove('lock'); lock = false; t0 = performance.now(); then(); }, ms); };
  // 스피커는 한 번 틀린 뒤에만 나온다. 듣고 맞히면 별이 없다
  const ear = $('sheet').querySelector('.hear'); ear.hidden = !bad;
  if (bad > 1) reveal();
  box.onclick = e => {
    const b = e.target.closest('[data-i]'); if (!b || lock) return; const i = b.dataset.i;
    if (i === q) { done(bad); return; }
    if (bad > 1) { say(`${q}!`); return; }
    const fast = performance.now() - t0 < 1200; bad++; onBad(bad); beep([260, 200], 'square', .09, .05); const d = $('sheet').querySelector('.run'); if (d) d.outerHTML = runDots();
    if (bad < 2) { ear.hidden = false; say(`그건 ${i}! 잘 들어 봐! ${q}!`); flip(fast ? 3600 : 2200, () => {}); }
    else { say(`그건 ${i}!`); flip(1300, () => { reveal(); say(`${q}! 이게 ${q}!`); }); }
  };
}
const runDots = () => `<div class="run" role="img" aria-label="연속으로 맞힌 수 ${S.run % 3}"><span>연속</span>${[0, 1, 2].map(i => `<svg viewBox="0 0 100 100" class="${i < S.run % 3 ? 'on' : ''}">${STAR}</svg>`).join('')}</div>`;
G.missed = n => { S.run = 0; save(); };
// 문제 하나가 끝날 때: 연속 정답과 연속 실수를 센다. 세 문제를 내리 틀리면 동물 하나가 수풀에 숨는다
function result(bad, a) {
  if (!bad) { S.run++; S.miss = 0; save(); return; }
  S.run = 0; S.miss++; if (S.miss >= 3 && S.hide && !S.hid) { setTimeout(() => hideOne(a), 2600); } save();
}
function party() {   // 세 번 연속 정답: 보너스 별과 다 같이 춤
  star(3, G.cam + vw / 2, vh * .45); burst(G.cam + vw / 2, vh * .4, PARTY, 60, 420); beep([523, 659, 784, 1046, 1318, 1568]); tag('세 번 연속!', G.cam + vw / 2, vh * .36, 54, 2.600);
  for (let i = 0; i < 4; i++) setTimeout(() => G.A.forEach(z => { if (!z.zz) z.hop = 1; }), i * 800); setTimeout(() => say('세 번 연속! 정말 잘 읽는다!'), 500);
}
function bush(w) { G.bush = { w, x: rnd(140, Ww - 140), y: rnd(gT + 90, gB - 30), j: 1 }; }
function hideOne(a) {
  const c = G.A.filter(z => S.fr[z.w] && z !== a && !SEA.includes(z.w) && !FLY.includes(z.w) && !(G.find && G.find.w === z.w) && !(G.bal && G.bal.w === z.w)); if (c.length < 2 || G.sheet || S.hid) return;
  const near = c.filter(z => z.x > G.cam + 60 && z.x < G.cam + vw - 60), z = any(near.length ? near : c);
  S.hid = z.w; S.miss = 0; save(); G.A = G.A.filter(q => q !== z); G.bush = { w: z.w, x: Math.max(120, Math.min(Ww - 120, z.x)), y: Math.max(gT + 90, Math.min(gB - 20, z.y)), j: 1 }; focus(G.bush);
  burst(G.bush.x, G.bush.y - 50, ['#4fae58', '#8fce7a', '#358a45'], 24); beep([500, 420, 340], 'triangle', .12); say('앗! 친구 하나가 수풀에 숨었어! 이름을 읽고 찾아 줘!');
}
// 숨은 친구 찾기: 이름을 읽고 그림을 고르면 바로 돌아온다
function seek() {
  const q = G.bush.w, near = shuf(G.A.map(z => z.w).filter(z => !FAM[z])), rest = shuf(FR.map(f => f[0])), two = [...new Set([...near, ...rest])].filter(z => z !== q).slice(0, 2);
  open('seek', `<h2>누가 숨었지?</h2><div class="ask care${q.length > 2 ? ' lg' : ''}${q.length > 3 ? ' xl' : ''}"><div class="bub">${q}</div>${HEAR}</div><div class="pick">${shuf([q, ...two]).map(i => `<button data-i="${i}" aria-label="그림">${art(i)}</button>`).join('')}</div>`);
  $('sheet').style.maxHeight = ''; say('이름을 읽고 골라 줘!'); $('sheet').querySelector('.hear').onclick = () => say(q);
  quiz(q, G.bush.bad || 0, n => { G.bush.bad = n; }, () => {
    shut(); const b = G.bush; G.bush = null; S.hid = ''; save(); const a = put(q, b.x); a.y = a.ty = b.y; a.born = 1; a.t = 4; focus(a); burst(a.x, a.y - 50, ['#4fae58', '#8fce7a', '#ffd44a', '#fff'], 36, 320); heart(a.x, a.y - 100, 7); beep(GOOD); tag(q, a.x, a.y - sizeOf(a) - 30, 52, 3); say(`찾았다! ${q}! ${cry(q)}`);
  });
}
IM.bush = img(el(50, 90, 46, 8, '#0000001f') + `<g fill="#3c9a55">${[[18, 72, 17], [34, 56, 20], [54, 48, 22], [72, 58, 19], [84, 74, 15], [50, 74, 26]].map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}"/>`).join('')}</g><g fill="#57b85f">${[[26, 66, 12], [44, 52, 14], [62, 62, 13], [40, 78, 12]].map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}"/>`).join('')}</g>` + el(43, 64, 9, 10, '#1f4d2c') + el(61, 64, 9, 10, '#1f4d2c') + el(44, 64, 5.500, 6.500, '#fff') + el(60, 64, 5.500, 6.500, '#fff') + el(45, 65, 3, 4, '#2b2133') + el(59, 65, 3, 4, '#2b2133'));

// 돌보기: 글자를 읽고 그림을 고른다
function care(a) {
  const q = a.want, two = []; for (const i of shuf(IT.slice(0, Math.max(10, wishPool().length)).map(i => i[0]))) if (two.length < 2 && i !== q && ![q, ...two].some(z => alike(z, i))) two.push(i);
  open('care', `<div class="ask care${q.length > 2 ? ' lg' : ''}${q.length > 3 ? ' xl' : ''}">${art(a.w)}<div class="bub">${q}<small>${q === '비누' ? '씻고 싶어!' : q === '공' ? '놀고 싶어!' : '주세요!'}</small></div>${HEAR}</div>${runDots()}<div class="pick">${shuf([q, ...two]).map(i => `<button data-i="${i}" aria-label="그림">${art(i)}</button>`).join('')}</div>`);
  say('읽고 골라 줘!');   // 듣고 맞히지 않도록 먹이 이름은 먼저 읽지 않는다. 스피커를 누르거나 두 번 틀리면 읽어 준다
  $('sheet').querySelector('.hear').onclick = () => say(q);
  quiz(q, a.qb || 0, n => { a.qb = n; G.missed(n); }, bad => {
    a.qb = 0; result(bad, a);
    shut(); a.want = ''; const was = stageOf(a.w), kind = IT.find(i => i[0] === q)[1]; if (!bad) { F(a.w).c++; S.care++; S.cnt[q] = (S.cnt[q] || 0) + 1; } if (kind === 'hat') F(a.w).hat = 1; if (kind === 'shoe') F(a.w).shoe = 1; save();
    focus(a); say(q + '!'); beep([660, 880]); G.fly.push({ k: q, x: G.cam + vw / 2, y: vh, to: a, a: 0, done: () => {
      a.hop = 1; const s = sizeOf(a); heart(a.x, a.y - s, bad ? 1 : 5); if (!bad) star(3, a.x, a.y - s);
      if (kind === 'wash') { a.wash = 3; burst(a.x, a.y - s / 2, ['#dff5ff', '#fff', '#a9def5'], 22); } if (kind === 'play') { a.ball = 6; }
      if (stageOf(a.w) > was && !bad && S.run % 3 === 0) setTimeout(party, 2600);
      if (stageOf(a.w) > was) { beep([523, 659, 784, 1046, 1318]); burst(a.x, a.y - s / 2, PARTY, 34, 320); tag('쑥!', a.x, a.y - s - 30, 60); if (stageOf(a.w) === 2 && FULL[a.w]) setTimeout(() => tag(FULL[a.w], a.x, a.y - s - 30, 40, 4), 1300); setTimeout(() => say(stageOf(a.w) === 2 ? `${iga(a.w)} 다 컸다!${FULL[a.w] ? ` 내 진짜 이름은 ${FULL[a.w]}!` : ''}` : `${iga(a.w)} 쑥 자랐어!`), 700); } else if (!bad && S.run % 3 === 0) party(); else if (bad) { beep([523, 587]); setTimeout(() => say('고마워! 다음엔 한 번에 맞혀 줘!'), 600); } else { beep(GOOD); setTimeout(() => say(kind === 'eat' ? LOOK[1].includes(q) ? '꿀꺽꿀꺽! 고마워!' : '냠냠! 고마워!' : kind === 'wash' ? '뽀글뽀글!' : '고마워!'), 600); }
    } });
  });
}
const focus = a => G.goto = a.x - vw / 2;

// 새 알: 첫 알은 소가 공짜로 나오고, 그다음부터는 그림자를 보고 고른다. 별은 태어날 때 쓴다
function egg() {
  const lock = FR.filter(a => !F(a[0]));
  if (!lock.length) { say('친구를 모두 모았어!'); return; }
  if (free()) { hatch('소'); return; }
  const near = S.unit ? lock.filter(a => a[3] === S.unit) : [], six = (near.length ? near : lock).slice(0, 6), less = Math.max(0, COST - S.stars), need = `별이 ${less}개 더 필요해!`;
  open('choose', `<h2>누구를 깨울까?</h2><div class="shade">${six.map((a, i) => `<button data-w="${a[0]}" aria-label="${i + 1}번째 그림자">${svg(a[2])}</button>`).join('')}</div><span class="cost">${less ? need : `별 ${COST}개로 한 친구를 깨울 수 있어!`}</span>`);
  $('sheet').style.maxHeight = ''; say(less ? need : '누구를 깨울까?');
  $('sheet').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { if (S.stars < COST) { beep([240, 200], 'square', .1, .05); say(`${need} 친구들을 돌봐 줘!`); return; } beep([520, 700]); hatch(b.dataset.w); });
}
// 알 깨우기: 이름을 듣고 글자를 차례로 고른다
function hatch(q) {
  const k = nF() ? Math.random() * EC.length | 0 : 1, need = [...q], paid = !free(); let i = 0, bad = 0;
  const extra = otherSyl(need[0], nF() < 2 ? 1 : 2, false).filter(s => !need.includes(s)), tl = shuf([...need, ...extra]);
  open('egg', `<h2 id="msg">누구일까? 불러 줘!</h2><div class="ask"><div class="egg">${svg(eggArt(k))}</div>${paid ? `<div class="who">${art(q)}</div>` : ''}${HEAR}</div><div class="slots${need.length > 4 ? ' five' : ''}">${need.map(s => `<div class="slot">${S.read === 'off' ? '?' : s}</div>`).join('')}</div><div class="tiles">${tl.map(s => `<button data-s="${s}">${s}</button>`).join('')}</div>`);
  say(`${q}!`); $('sheet').querySelector('.hear').onclick = () => say(q);
  const eg = $('sheet').querySelector('.egg'), sl = $('sheet').querySelectorAll('.slot'), bt = [...$('sheet').querySelectorAll('[data-s]')];
  bt.forEach(b => b.onclick = () => {
    if (b.classList.contains('off') || i >= need.length) return;
    if (b.dataset.s !== need[i]) { bad++; beep([260, 200], 'square', .09, .05); say(`${b.dataset.s}? ${need[i]}!`); if (bad > 1) bt.find(z => z.dataset.s === need[i] && !z.classList.contains('off')).classList.add('glow'); return; }
    bt.forEach(z => z.classList.remove('glow')); b.classList.add('off'); sl[i].textContent = need[i]; sl[i].classList.add('ok'); i++; beep([440 + i * 90, 560 + i * 90]); say(b.dataset.s); eg.classList.remove('sh'); void eg.offsetWidth; eg.classList.add('sh');
    if (i < need.length) return;
    if (paid) S.stars -= COST; else S.free = 0; const lucky = nF() > 2 && Math.random() < .17;
    setTimeout(() => { shut(); join(q, G.cam + vw / 2, lucky); }, 900);
  });
}
function join(q, X, g) {
  S.fr[q] = { c: 0 }; if (g) S.fr[q].g = 1; save(); const old = Ww; Ww = 880 + nF() * 30; hud();
  const a = put(q, Math.max(80, Math.min(Ww - 80, X))); a.y = a.ty = (area(q)[0] + area(q)[1]) / 2; a.born = 1; a.t = 4; focus(a); burst(a.x, a.y - 50, PARTY, 40, 340); beep([523, 659, 784, 1046, 1318]); tag(q, a.x, a.y - 120, 58, 3.500);
  say(g ? `우아, 반짝이는 ${q}! ${cry(q)}` : `${q}! ${cry(q)}`); return a;
}
// 다른 게임에서 만든 동물이 배를 타고 온다
function visitors() {
  let n = 0; const all = {};
  for (const k of ['hangulpet', 'hangulrocket', 'hanguldino']) try { const c = JSON.parse(localStorage.getItem(k) || '{}').cnt || {}; for (const q in c) all[q] = (all[q] || 0) + c[q]; } catch (e) {}
  for (const q in all) { if (!W.some(a => a[0] === q)) continue; n += Math.max(0, all[q] - (S.seen[q] || 0)); S.seen[q] = all[q]; if (!F(q) && FR.some(a => a[0] === q)) G.boat.push(q); }
  if (n) { S.stars += n; G.gift = n; } save();
}

// 꾸미기
function shop() {
  G.edit = true; open('shop', `<h2>무엇을 놓을까?</h2><div class="shop">${Object.entries(DECO).map(([k, d]) => `<button data-k="${k}" class="${S.stars < d[0] ? 'no' : ''}">${svg(d[2])}${k}<small>별 ${d[0]}개</small></button>`).join('')}</div><span style="font-size:16px;text-align:center">섬에 놓은 물건은 끌어서 옮기고, 이 창으로 끌어내리면 별로 돌려받아요.</span>`);
  $('sheet').style.maxHeight = '44%';
  $('sheet').querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k, c = DECO[k][0];
    if (S.stars < c) { beep([240, 200], 'square', .1, .05); say(`${k}! 별이 ${c - S.stars}개 더 필요해!`); return; }
    if (S.deco.length >= 40) { say('섬이 꽉 찼어!'); return; }
    S.stars -= c; const o = { k, x: Math.max(60, Math.min(Ww - 60, G.cam + vw / 2 + rnd(-90, 90))), y: Math.min(gB - 10, Math.max(gT + 60, vh * .5)) / vh }; S.deco.push(o); save(); hud(); say(k + '!'); beep(GOOD); burst(o.x, o.y * vh - 40, PARTY, 18); shop(); });
}
// 도감
function book() {
  open('book', `<h2>친구 ${nF()}마리를 만났어!</h2><div class="book">${Object.keys(FAM).map(q => `<button data-w="${q}">${famArt(q)}${q}</button>`).join('')}${FR.map(a => F(a[0]) ? `<button data-w="${a[0]}">${svg(a[2])}${a[0]}</button>` : `<button class="q" data-q="1">${svg(a[2])}?</button>`).join('')}</div>`);
  $('sheet').style.maxHeight = '';
  $('sheet').querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const q = b.dataset.w; shut(); const a = G.A.find(z => z.w === q); if (a) { focus(a); a.hop = 1; tag(q, a.x, a.y - sizeOf(a) - 20, 46, 3); } say(`${q}! ${cry(q)}`); });
  $('sheet').querySelectorAll('[data-q]').forEach(b => b.onclick = () => say('누구일까? 알을 깨워 봐!'));
}

// ---------- 깜짝 놀이: 친구 찾기, 풍선 터뜨리기
function board(html, q) { $('board').innerHTML = html + HEAR; $('board').hidden = !!G.sheet; $('board').querySelector('.hear').onclick = () => say(q); }
function startFind() { const c = G.A.filter(a => S.unit ? true : 1); const lo = c.sort((a, b) => (S.cnt[a.w] || 0) - (S.cnt[b.w] || 0)).slice(0, 5), a = any(lo); G.find = { w: a.w, bad: 0 }; board(`<b class="${a.w.length > 4 ? 'lw' : ''}">${a.w}</b><span>어디 있지?</span>`, a.w); beep([660, 784]); say(aloud(a.w) ? `${a.w}! 어디 있지?` : '읽고 찾아 줘!'); }
function startBal() {
  const p = [...G.A.map(a => a.w), ...wishPool().map(i => i[0])].filter(q => q.length > 1), q = p.length ? any(p) : '오이', need = [...q], ex = otherSyl(need[0], 2, false).filter(s => !need.includes(s)).slice(0, need.length > 3 ? 1 : 2);
  G.bal = { w: q, i: 0, bad: 0, l: 60, b: shuf([...need, ...ex]).map((s, i, r) => ({ s, x: vw * (i + .5) / r.length, y: vh - 30 + (i % 2) * 110, c: EC.length && ['#e5432d', '#1577c9', '#8a4fc0', '#e08f16', '#2f9e6a', '#d9567c'][i % 6], p: rnd(0, 6) })) };
  slots(); beep([523, 784, 1046]); say(`풍선이다! ${q}!`);
}
const slots = () => { const b = G.bal; board(art(b.w) + [...b.w].map((s, i) => `<div class="slot ${i < b.i ? 'ok' : ''}">${s}</div>`).join(''), b.w); };
function popBal(o) {
  const b = G.bal; if (o.s !== b.w[b.i]) { b.bad++; o.sh = .5; beep([260, 200], 'square', .09, .05); say(`${o.s}? ${b.w[b.i]}!`); return; }
  b.b = b.b.filter(z => z !== o); b.i++; burst(G.cam + o.x, o.y, [o.c, '#fff', '#ffd44a'], 20, 320); beep([700 + b.i * 120, 1000 + b.i * 120]); say(o.s); slots();
  if (b.i >= b.w.length) { const q = b.w; if (!b.bad) S.cnt[q] = (S.cnt[q] || 0) + 1; setTimeout(() => { say(`${q}! 참 잘했어!`); beep([523, 659, 784, 1046, 1318]); }, 500); burst(G.cam + vw / 2, vh * .4, PARTY, 50, 420); star(Math.max(0, 6 - b.bad * 2), G.cam + vw / 2, vh * .4); G.A.forEach(a => a.hop = 1); G.bal = null; $('board').hidden = true; save(); }
}

// ---------- 누르기와 끌기
let P = null;
const at = e => [e.clientX / sc, e.clientY / sc];
const hitDeco = (X, Y) => [...S.deco].sort((a, b) => b.y - a.y).find(o => { const s = DECO[o.k][1] * scaleY(o.y * vh); return Math.abs(X - o.x) < s * .45 && Y < o.y * vh + 12 && Y > o.y * vh - s * .95; });
const altOf = a => FLY.includes(a.w) ? 70 + Math.sin(a.ph) * 14 : 0;
const hitAni = (X, Y) => G.A.filter(a => { const s = Math.max(74, sizeOf(a)), y = a.y - altOf(a); return Math.abs(X - a.x) < s * .55 && Y < y + 16 && Y > y - s * 1.100 - (a.want ? 50 : 0); }).sort((a, b) => (b.want ? 1 : 0) - (a.want ? 1 : 0) || b.y - a.y);
cv.onpointerdown = e => { try { cv.setPointerCapture(e.pointerId); } catch (q) {} const [X, Y] = at(e); P = { x: X, y: Y, c: G.cam, m: 0, t: performance.now(), lx: X }; G.goto = null; G.cvx = 0; if (G.edit) P.o = hitDeco(X + G.cam, Y); };
cv.onpointermove = e => { if (!P) return; const [X, Y] = at(e); P.m = Math.max(P.m, Math.hypot(X - P.x, Y - P.y)); if (P.m * sc < 9) return;
  if (P.o) { P.o.x = Math.max(40, Math.min(Ww - 40, X + G.cam)); P.o.y = Math.max(gT + 40, Y + 30) / vh; G.drag = P.o; } else { G.cam = P.c - (X - P.x); clampCam(); G.cvx = (P.lx - X) * 40; P.lx = X; } };
cv.onpointerup = cv.onpointercancel = e => { if (!P) return; const p = P; P = null; const [X, Y] = at(e);
  if (p.o && G.drag) { const o = G.drag; G.drag = null; if (!$('sheet').hidden && e.clientY > $('sheet').getBoundingClientRect().top - 6) { S.deco = S.deco.filter(z => z !== o); S.stars += DECO[o.k][0]; beep([500, 400]); hud(); shop(); } else o.y = Math.min(gB, o.y * vh) / vh; save(); return; }
  if (p.m * sc < 9) tap(X, Y); };
addEventListener('keydown', e => { if (e.key === 'ArrowLeft') G.goto = G.cam - 220; if (e.key === 'ArrowRight') G.goto = G.cam + 220; if (e.key === 'Escape' && G.sheet) shut(); });
function tap(X, Y) {
  if (G.edit) return; if (G.sheet) { shut(); return; }
  if (G.bal) { const o = G.bal.b.find(z => Math.hypot(z.x - X, z.y - Y) < 58); if (o) { popBal(o); return; } }
  if (G.shoot && Math.hypot(G.shoot.x - X, G.shoot.y - Y) < 90) { burst(X + G.cam, Y, PARTY, 30); star(5, X + G.cam, Y); beep(GOOD); say('별똥별을 잡았다!'); G.shoot = null; save(); return; }
  const wx = X + G.cam; if (!nF() && Math.hypot(wx - Ww / 2, Y - (gT + gB) / 2) < 110) { egg(); return; }
  if (G.bush && Math.abs(G.bush.x - wx) < 70 && Y < G.bush.y + 16 && Y > G.bush.y - 130) { seek(); return; }
  const c = hitAni(wx, Y);
  if (c.length) {
    if (G.find) { const f = c.find(a => a.w === G.find.w); if (f) { const q = f.w, miss = G.find.bad; if (!miss) S.cnt[q] = (S.cnt[q] || 0) + 1; G.find = null; $('board').hidden = true; f.hop = 1; heart(f.x, f.y - sizeOf(f), 8); burst(f.x, f.y - 50, PARTY, 28); star([5, 2][miss] || 0, f.x, f.y - 60); tag(q, f.x, f.y - sizeOf(f) - 30, 50); beep(GOOD); say(`찾았다! ${q}! ${cry(q)}`); save(); return; }
      const a = c[0]; G.find.bad++; a.hop = .6; tag(a.w, a.x, a.y - sizeOf(a) - 20, 40); say(`나는 ${a.w}! ${cry(a.w)}`); return; }
    const a = c[0]; if (a.want) { care(a); $('sheet').style.maxHeight = ''; focus(a); return; }
    a.hop = 1; a.t = 1.500; heart(a.x, a.y - sizeOf(a), 2); tag(a.w, a.x, a.y - altOf(a) - sizeOf(a) - 24, 40); beep([600, 800]); say(`${a.w}! ${cry(a.w)}`); return;
  }
  const o = hitDeco(wx, Y); if (o) { const y = o.y * vh; o.j = 1; tag(o.k, o.x, y - DECO[o.k][1] - 10, 38); say(o.k + '!'); beep([440, 554]);
    if (o.k === '나무' && G.time > (o.r || 0)) { o.r = G.time + 45; star(1, o.x, y - 90); burst(o.x, y - 100, ['#4fae58', '#8fce7a'], 12); }
    if (o.k === '꽃') burst(o.x, y - 40, ['#ff7fae', '#ffd44a', '#fff'], 14); if (o.k === '로켓' && !o.up) { o.up = .01; say('셋, 둘, 하나, 발사!'); } if (o.k === '집') G.A.filter(a => Math.abs(a.x - o.x) < 260).forEach(a => a.hop = 1); return; }
  if (Y > gB + 50) { burst(wx, Y, ['#c9f0fb', '#fff'], 10, 150); beep([700, 500], 'sine', .06, .06); }
}

// ---------- 시간 흐름
function step(d) {
  G.time += d; G.day = (G.time % 210) / 210; const night = G.night = Math.max(0, Math.min(1, (G.day - .7) * 14, (1 - G.day) * 14));
  if (G.goto != null) { G.cam += (G.goto - G.cam) * Math.min(1, d * 5); if (Math.abs(G.goto - G.cam) < 2) G.goto = null; clampCam(); } else if (!P && G.cvx) { G.cam += G.cvx * d; G.cvx *= Math.pow(.02, d); if (Math.abs(G.cvx) < 5) G.cvx = 0; clampCam(); }
  const tr = S.deco.filter(o => o.k === '방방');
  for (const a of G.A) {
    a.ph += d * (FLY.includes(a.w) ? 5 : 3); a.t -= d; a.hop = Math.max(0, a.hop - d * 1.300); if (a.wash) a.wash = Math.max(0, a.wash - d); if (a.ball) a.ball = Math.max(0, a.ball - d); if (a.born) a.born = Math.max(0, a.born - d * 1.500);
    a.zz = night > .8 && !a.want && !['귀뚜라미', '부엉이', '박쥐'].includes(a.w) && (a.ph * 7 | 0) >= 0 && FR.findIndex(f => f[0] === a.w) % 3 !== 0; if (a.zz) { a.go = 0; continue; }
    if (a.on) { const o = a.on, y = o.y * vh; a.bt = (a.bt || 0) + d; a.x += (o.x - a.x) * d * 8; a.y += (y - 2 - a.y) * d * 8; a.go = 0; if (a.bt > 6 || !S.deco.includes(o)) { a.on = null; a.bt = 0; a.t = 0; } continue; }
    const dx = a.tx - a.x, dy = a.ty - a.y, r = Math.hypot(dx, dy); a.go = r > 5;
    if (a.go) { const v = (a.run ? 120 : 44) * (SIZE[a.w] > 1.2 ? .8 : 1); a.x += dx / r * v * d; a.y += dy / r * v * d; if (Math.abs(dx) > 3) a.f = dx > 0 ? 1 : -1; if (r < 12 && a.to) { a.on = a.to; a.to = null; } }
    else if (a.t < 0) { a.t = rnd(2, 6); const b = area(a.w); a.run = Math.random() < .2; a.to = null; if (tr.length && !SEA.includes(a.w) && !FLY.includes(a.w) && Math.random() < .3 && !G.A.some(z => z.on || z.to)) { a.to = any(tr); a.tx = a.to.x; a.ty = a.to.y * vh; a.run = 1; } else { a.tx = Math.max(60, Math.min(Ww - 60, a.x + rnd(-240, 240))); a.ty = rnd(b[0], b[1]); } }
  }
  if (!G.sheet) {
    G.wt -= d; const wn = G.A.filter(a => a.want); if (G.wt < 0) { G.wt = wn.length ? 7 : 2.500; if (wn.length < Math.min(3, G.A.length) && !G.bal) { const c = G.A.filter(a => !a.want && !a.zz && !a.on); if (c.length) { const near = c.filter(a => a.x > G.cam + 40 && a.x < G.cam + vw - 40), a = any(near.length ? near : c); wish(a); a.hop = .5; beep([880], 'sine', .05, .06); } } }
    if (G.boat.length && !G.bt && G.time > 2.500) { G.bt = { x: Ww + 260, w: G.boat.shift(), a: 0 }; }
    if (nF() && !G.boat.length && !G.bt) { G.evt -= d; if (G.evt < 0 && !G.bal && !G.find) { G.evt = 38; G.evn++; if (G.evn % 2 || G.A.length < 3) startBal(); else startFind(); } }
    if (night > .9 && !G.shoot && Math.random() < d * .06) G.shoot = { x: vw * .1, y: vh * .1 };
  }
  if (G.gift && G.time > 1) { tag(`별 ${G.gift}개!`, G.cam + vw / 2, vh * .45, 52, 3); say(`다른 놀이에서 별을 ${G.gift}개 모아 왔어!`); G.gift = 0; hud(); }
  if (G.bt) { const b = G.bt; if (!b.off) { const to = Math.min(Ww - 60, G.cam + vw * .55); b.x += (to - b.x) * Math.min(1, d * 1.600); b.a += d; if (b.a > 2.400) { b.off = 1; join(b.w, b.x); } } else { b.x += 330 * d; if (b.x > G.cam + vw + 300) G.bt = null; } }
  if (G.bal) { const b = G.bal; for (const o of b.b) { o.y -= d * 62; o.p += d * 2; if (o.sh) o.sh = Math.max(0, o.sh - d); if (o.y < 40) o.y = vh; } if (!G.sheet && (b.l -= d) < 0) { G.bal = null; $('board').hidden = true; } }
  if (G.shoot) { G.shoot.x += d * vw * .22; G.shoot.y += d * vh * .06; if (G.shoot.x > vw + 60) G.shoot = null; }
  for (const o of S.deco) { if (o.j) o.j = Math.max(0, o.j - d * 2); if (o.up) { o.up += d; if (o.up < 3 && o.up > 1) burst(o.x, o.y * vh - Math.pow(o.up - 1, 2.500) * 260, ['#ff8a3c', '#ffd44a', '#fff'], 2, 90); if (o.up > 6) o.up = 0; } }
  G.fly = G.fly.filter(f => { f.a += d; if (f.a < 0) return true; let X, Y; if (f.hud) { X = G.cam + 100 / sc; Y = 30 / sc; } else { X = f.to.x; Y = f.to.y - altOf(f.to) - sizeOf(f.to) * .6; } const k = Math.min(1, d * (f.hud ? 6 : 5)); f.x += (X - f.x) * k; f.y += (Y - f.y) * k; if (Math.hypot(X - f.x, Y - f.y) < 26 || f.a > 2) { if (f.done) f.done(); return false; } return true; });
  G.bits = G.bits.filter(b => { b.x += b.vx * d; b.y += b.vy * d; if (!b.h) b.vy += 380 * d; return (b.l -= d) > 0; });
  G.tags = G.tags.filter(t => (t.l -= d) > 0);
}

// ---------- 그리기
function rr(a, b, c, d, r) { x.beginPath(); x.roundRect ? x.roundRect(a, b, c, d, r) : x.rect(a, b, c, d); }
function txt(t, a, b, s, col, edge) { x.font = `${s}px Jua,"Noto Sans KR",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; if (edge) { x.lineJoin = 'round'; x.lineWidth = s * .2; x.strokeStyle = edge; x.strokeText(t, a, b); } x.fillStyle = col; x.fillText(t, a, b); }
const lerp = (a, b, t) => { const p = c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)), q = p(a), r = p(b); return `rgb(${q.map((v, i) => v + (r[i] - v) * t | 0)})`; };
function blob(a, b, c, d, col) { x.fillStyle = col; x.beginPath(); const r = Math.min(150, (d - b) * .5), m = (b + d) / 2, up = i => b + Math.sin(i * .021) * 9, dn = i => d + Math.sin(i * .017) * 8; x.moveTo(a + r, up(a + r)); for (let i = a + r; i < c - r; i += 40) x.lineTo(i, up(i)); x.lineTo(c - r, up(c - r)); x.quadraticCurveTo(c, up(c - r), c, m); x.quadraticCurveTo(c, dn(c - r), c - r, dn(c - r)); for (let i = c - r; i > a + r; i -= 40) x.lineTo(i, dn(i)); x.lineTo(a + r, dn(a + r)); x.quadraticCurveTo(a, dn(a + r), a, m); x.quadraticCurveTo(a, up(a + r), a + r, up(a + r)); x.fill(); }
let ASK = [];
function animal(a) {
  const s = sizeOf(a), q = a.w, sea = SEA.includes(q), al = altOf(a), f = F(q); let hop = Math.sin(Math.min(1, a.hop) * 3.140) * 46 + (a.go && !sea && !al ? Math.abs(Math.sin(a.ph * 2.600)) * 5 : 0); let rot = a.hop && a.on ? 0 : 0;
  if (a.on) { hop = Math.abs(Math.sin(a.bt * 4)) * 150 + s * .35; if ((a.bt * 4 / 3.140 | 0) % 2) rot = Math.min(6.283, ((a.bt * 4) % 3.140) * 2) * a.f; }
  if (!sea) { x.fillStyle = '#0002'; x.beginPath(); x.ellipse(a.x, a.y + 2, s * .34 * (1 - Math.min(.6, (hop + al) / 260)), s * .08, 0, 0, 7); x.fill(); }
  x.save(); x.translate(a.x, a.y - hop - al + (sea ? Math.sin(a.ph * .7) * 6 : 0)); const b = a.born ? 1 - a.born + Math.sin((1 - a.born) * 3.140) * .4 : 1; x.scale(b, b); if (rot) { x.translate(0, -s / 2); x.rotate(rot); x.translate(0, s / 2); } if (a.zz) x.rotate(.09);
  const fl = LEFT.includes(q) ? -a.f : RIGHT.includes(q) ? a.f : 1; let hy;
  if (BODY[q]) { const c = BODY[q], st = a.go ? Math.sin(a.ph * 2.600) * s * .06 : 0;
    x.strokeStyle = c; x.lineCap = 'round'; x.lineWidth = s * .07; x.beginPath(); if (FAM[q]) { const v = Math.sin(a.ph * 1.500) * s * .04, up = a.hop ? s * .2 : 0; for (const k of [-1, 1]) { x.moveTo(k * s * .17, -s * .29); x.quadraticCurveTo(k * s * .28, -s * .26, k * s * .33, -s * .16 + v * k - up); } }   // 사람은 꼬리 대신 팔
    else x.moveTo(-a.f * s * .18, -s * .2), x.quadraticCurveTo(-a.f * s * .38, -s * .16 + Math.sin(a.ph) * 3, -a.f * s * .36, -s * .32); x.stroke();
    for (const k of [-1, 1]) { x.fillStyle = c; x.beginPath(); x.ellipse(k * s * .13 + st * k * a.f, -s * .035 - Math.max(0, st * k) * .8, s * .1, s * .06, 0, 0, 7); x.fill(); x.fillStyle = f.shoe ? '#8f4a20' : '#00000022'; x.fill(); }
    x.fillStyle = c; x.beginPath(); x.ellipse(0, -s * .22, s * .23, s * .2, 0, 0, 7); x.fill(); x.fillStyle = '#ffffff66'; x.beginPath(); x.ellipse(0, -s * .19, s * .13, s * .13, 0, 0, 7); x.fill();
    x.strokeStyle = '#0000001c'; x.lineWidth = 2; x.beginPath(); x.ellipse(0, -s * .22, s * .23, s * .2, 0, 0, 7); x.stroke();
    x.drawImage(IM[q], -s * .37 + a.f * s * .02, -s * 1.040, s * .74, s * .74); hy = -s * 1;
  } else { x.save(); x.scale(fl, 1); if (al) x.rotate(Math.sin(a.ph * 2) * .08); x.drawImage(IM[q], -s / 2, -s * .97, s, s); x.restore(); hy = -s * .9; }
  if (f.hat) x.drawImage(IM['모자'], -s * .2, hy - s * .22, s * .4, s * .4);
  if (sea) { x.fillStyle = '#6fd0f0b0'; x.beginPath(); x.ellipse(0, 3, s * .56, s * .11, 0, 0, 7); x.fill(); x.fillStyle = '#ffffffb0'; x.beginPath(); x.ellipse(0, -2, s * .4, s * .025, 0, 0, 7); x.fill(); }
  if (a.wash) { x.fillStyle = '#ffffffd0'; for (let i = 0; i < 7; i++) { x.beginPath(); x.arc(Math.sin(i * 2.300) * s * .32, -s * (.2 + i * .11) + Math.sin(G.time * 4 + i) * 4, s * .07, 0, 7); x.fill(); } }
  if (a.ball) x.drawImage(IM['공'], a.f * s * .45 - s * .16, -s * .3 - Math.abs(Math.sin(G.time * 5)) * s * .7, s * .32, s * .32);
  if (f.g) for (let i = 0; i < 3; i++) { const t = (G.time * .8 + i / 3) % 1, z = 15 * Math.sin(t * 3.140); x.drawImage(IM.star, Math.cos(i * 2.100 + G.time) * s * .45 - z / 2, -s * .5 + Math.sin(i * 2.100 + G.time) * s * .4 - z / 2, z, z); }
  x.restore(); const ty = a.y - al - s - hop;
  if (a.zz) { const t = (G.time * .5 + a.x) % 1; x.globalAlpha = 1 - t; txt('z', a.x + 20 + t * 16, ty - t * 30 + 10, 20 + t * 12, '#fff', '#2b356b'); x.globalAlpha = 1; }
  if (a.want) ASK.push(() => { const by = ty - 34 + Math.sin(G.time * 4) * 4; x.fillStyle = '#fffdf4'; x.font = '27px Jua,"Noto Sans KR",sans-serif'; const tw = x.measureText(a.want).width + 30; rr(a.x - tw / 2, by - 23, tw, 44, 20); x.fill(); x.beginPath(); x.moveTo(a.x - 9, by + 18); x.lineTo(a.x + 9, by + 18); x.lineTo(a.x, by + 32); x.fill(); txt(a.want, a.x, by, 27, '#1c2b3d'); });
  if (G.find && G.find.bad > 1 && G.find.w === q) { x.strokeStyle = '#ffd44a'; x.lineWidth = 7; x.beginPath(); x.ellipse(a.x, a.y - al - s * .5, s * .66 + Math.sin(G.time * 8) * 5, s * .66 + Math.sin(G.time * 8) * 5, 0, 0, 7); x.stroke(); }
}
function deco(o) {
  const D = DECO[o.k], y = o.y * vh, s = D[1] * scaleY(y), j = o.j ? Math.sin(o.j * 3.140 * 3) * .06 : 0, up = o.up > 1 ? o.up < 4.500 ? Math.pow(o.up - 1, 2.500) * 260 : Math.pow(6 - o.up, 2) * 300 : 0;
  if (o.k !== '연못') { x.fillStyle = '#0002'; x.beginPath(); x.ellipse(o.x, y, s * .36, s * .07, 0, 0, 7); x.fill(); }
  x.save(); x.translate(o.x, y - up); x.scale(1 + j, 1 - j); const sq = o.k === '방방' && G.A.some(a => a.on === o && Math.abs(Math.sin(a.bt * 4)) < .25) ? .93 : 1; x.scale(1, sq); if (o.k === '모닥불') x.scale(1, 1 + Math.sin(G.time * 11) * .04); x.drawImage(IM[o.k], -s / 2, -s * .97, s, s);
  if (o.k === '풍차') { x.translate(0, -s * .62); x.rotate(G.time * .9); for (let i = 0; i < 4; i++) { x.rotate(1.571); x.fillStyle = '#fff'; x.fillRect(-3, 0, s * .1, s * .36); x.strokeStyle = '#b98a4a'; x.lineWidth = 4; x.beginPath(); x.moveTo(-3, 0); x.lineTo(-3, s * .38); x.stroke(); } x.fillStyle = '#e5432d'; x.beginPath(); x.arc(0, 0, 8, 0, 7); x.fill(); }
  x.restore();
  if (G.edit) { x.strokeStyle = '#fff'; x.setLineDash([9, 8]); x.lineWidth = 3; rr(o.x - s * .48, y - s * .97, s * .96, s, 14); x.stroke(); x.setLineDash([]); }
}
function draw() {
  x.save(); x.scale(sc, sc); const n = G.night || 0, hz = vh * .23, g = x.createLinearGradient(0, 0, 0, hz + 40), T = G.time;
  g.addColorStop(0, lerp('#4bb8ee', '#141b4d', n)); g.addColorStop(1, lerp('#d6f4fb', '#54468f', n)); x.fillStyle = g; x.fillRect(0, 0, vw, hz + 60);
  if (n > .05) { x.fillStyle = `rgba(255,255,255,${n * .9})`; for (let i = 0; i < 46; i++) x.fillRect((i * 173.300) % vw, (i * 61.700) % hz, 2 + i % 2, 2 + i % 2); }
  const sx = vw * (.12 + .76 * Math.min(1, G.day / .72)); x.globalAlpha = 1 - n; x.fillStyle = '#fff1a8'; x.beginPath(); x.arc(sx, hz * .62 - Math.sin(G.day / .72 * 3.140) * hz * .2, 36, 0, 7); x.fill(); x.globalAlpha = n; x.fillStyle = '#fff6d8'; x.beginPath(); x.arc(vw * .76, hz * .55, 32, 0, 7); x.fill(); x.fillStyle = lerp('#4bb8ee', '#2a2a68', n); x.beginPath(); x.arc(vw * .76 + 14, hz * .55 - 8, 28, 0, 7); x.fill(); x.globalAlpha = 1 - n * .6;
  for (let i = 0; i < 5; i++) { const s = 130 + i % 3 * 46, sp = vw + 240, a = (((i * 211 + T * 7 - G.cam * .12) % sp) + sp) % sp - 220; x.drawImage(IM.cloud, a, hz * .12 + (i * 57) % (hz * .5), s, s); } x.globalAlpha = 1;
  const sg = x.createLinearGradient(0, hz, 0, vh); sg.addColorStop(0, lerp('#7fd3f2', '#3a4a9a', n)); sg.addColorStop(1, lerp('#2f9fd3', '#1d2a66', n)); x.fillStyle = sg; x.fillRect(0, hz, vw, vh - hz);
  x.fillStyle = lerp('#6fb7a5', '#2d3a78', n); for (let i = 0; i < 3; i++) { const a = vw * (.1 + i * .42) - G.cam * .15; x.beginPath(); x.ellipse(a, hz + 2, 80 + i * 26, 22 + i * 7, 0, 3.142, 0); x.fill(); }
  x.strokeStyle = '#ffffff50'; x.lineWidth = 3; x.lineCap = 'round'; for (let i = 0; i < 26; i++) { const sp = vw + 100, a = (((i * 137 - G.cam * .9 + Math.sin(T + i) * 14) % sp) + sp) % sp - 50, y = hz + 16 + (i * 53.700) % (vh - hz - 20); x.beginPath(); x.moveTo(a, y); x.lineTo(a + 26 + i % 3 * 12, y); x.stroke(); }
  if (G.shoot) { const s = G.shoot; x.strokeStyle = '#fff6c0'; x.lineWidth = 6; x.beginPath(); x.moveTo(s.x - 90, s.y - 26); x.lineTo(s.x, s.y); x.stroke(); x.drawImage(IM.star, s.x - 26, s.y - 26, 52, 52); }
  x.translate(-G.cam, 0);
  const wv = Math.sin(T * 1.200) * 5; blob(-52 - wv, gT + 8, Ww + 52 + wv, gB + 78 + wv, lerp('#bdebf5', '#5a6cb5', n)); blob(-36, gT + 14, Ww + 36, gB + 62, lerp('#f6dfa4', '#8f86a8', n)); blob(6, gT + 24, Ww - 6, gB + 18, lerp('#8fce7a', '#4a6a8a', n)); 
  x.fillStyle = lerp('#79c067', '#40607f', n); for (let i = 0; i < Ww / 60; i++) { const a = 60 + (i * 97) % (Ww - 120), y = gT + 60 + (i * 71) % Math.max(20, gB - gT - 60); x.beginPath(); x.ellipse(a, y, 34, 9, 0, 0, 7); x.fill(); }
  x.drawImage(IM.palm, 4, gT - 96, 150, 150); x.drawImage(IM.palm, Ww - 160, gT - 84, 140, 140);
  if (!nF()) { const s = 130, b = Math.sin(T * 6) * .06; x.fillStyle = '#0002'; x.beginPath(); x.ellipse(Ww / 2, (gT + gB) / 2 + 60, 50, 12, 0, 0, 7); x.fill(); x.save(); x.translate(Ww / 2, (gT + gB) / 2 + 60); x.rotate(b); x.drawImage(IM.egg1, -s / 2, -s, s, s); x.restore(); txt('톡!', Ww / 2, (gT + gB) / 2 - 100 + Math.sin(T * 5) * 7, 46, '#fff', '#17335c'); }
  const hideout = b => { const s = 130, j = Math.sin(T * 9) * (Math.sin(T * 1.300) > .3 ? .05 : .01); x.save(); x.translate(b.x, b.y); x.rotate(j); x.drawImage(IM.bush, -s / 2, -s * .93, s, s); x.restore(); txt('?', b.x, b.y - 142 + Math.sin(T * 4) * 5, 44, '#ffe25a', '#17335c'); };
  const seen = a => a.x > G.cam - 170 && a.x < G.cam + vw + 170;
  const L = [...S.deco.map(o => [o.k === '연못' ? o.y * vh - 60 : o.y * vh, () => deco(o)]), ...G.A.filter(seen).map(a => [a.y + (a.on ? 4 : 0), () => animal(a)])].sort((a, b) => a[0] - b[0]);
  if (G.bush) { L.push([G.bush.y, () => hideout(G.bush)]); L.sort((a, b) => a[0] - b[0]); }
  if (G.bt) L.push([0, () => { const b = G.bt, y = gB + 118 + Math.sin(T * 3) * 4; x.fillStyle = '#b9793f'; x.beginPath(); x.moveTo(b.x - 84, y - 24); x.lineTo(b.x + 84, y - 24); x.lineTo(b.x + 58, y + 14); x.lineTo(b.x - 58, y + 14); x.fill(); x.fillStyle = '#fffdf4'; x.beginPath(); x.moveTo(b.x + 30, y - 30); x.lineTo(b.x + 30, y - 150); x.lineTo(b.x + 92, y - 44); x.fill(); x.fillStyle = '#7a4b2a'; x.fillRect(b.x + 24, y - 152, 6, 130); if (!b.off) x.drawImage(IM[b.w], b.x - 66, y - 96, 78, 78); }]);
  ASK = []; for (const [, f] of L) f();
  if (n > .02) { x.fillStyle = `rgba(20,24,80,${n * .3})`; x.fillRect(G.cam, gT - 100, vw, vh); for (const o of S.deco) if (o.k === '모닥불' || o.k === '집' || o.k === '텐트') { const y = o.y * vh - 40, r = x.createRadialGradient(o.x, y, 4, o.x, y, 170); r.addColorStop(0, `rgba(255,190,80,${n * .55})`); r.addColorStop(1, 'rgba(255,190,80,0)'); x.fillStyle = r; x.fillRect(o.x - 170, y - 170, 340, 340); } }
  for (const f of ASK) f();
  for (const b of G.bits) { x.globalAlpha = Math.min(1, b.l * 2.500); if (b.h) { x.fillStyle = '#ff5f7f'; const r = b.r; x.beginPath(); x.moveTo(b.x, b.y + r); x.bezierCurveTo(b.x - r * 1.800, b.y - r * .3, b.x - r * .7, b.y - r * 1.400, b.x, b.y - r * .4); x.bezierCurveTo(b.x + r * .7, b.y - r * 1.400, b.x + r * 1.800, b.y - r * .3, b.x, b.y + r); x.fill(); } else { x.fillStyle = b.c; x.beginPath(); x.arc(b.x, b.y, b.r, 0, 7); x.fill(); } } x.globalAlpha = 1;
  for (const f of G.fly) if (f.a >= 0) { const s = f.hud ? 36 : 76; x.drawImage(IM[f.k], f.x - s / 2, f.y - s / 2, s, s); }
  for (const t of G.tags) { x.globalAlpha = Math.min(1, t.l * 3); txt(t.t, Math.max(G.cam + 70, Math.min(G.cam + vw - 70, t.x)), t.y, t.s, '#fff', '#17335c'); } x.globalAlpha = 1;
  x.translate(G.cam, 0);
  if (G.bal) for (const o of G.bal.b) { const a = o.x + Math.sin(o.p) * 12 + (o.sh ? Math.sin(o.sh * 60) * 9 : 0), hi = G.bal.bad > 1 && o.s === G.bal.w[G.bal.i]; x.strokeStyle = '#ffffffb0'; x.lineWidth = 3; x.beginPath(); x.moveTo(a, o.y + 50); x.quadraticCurveTo(a + Math.sin(o.p) * 12, o.y + 76, a, o.y + 104); x.stroke(); if (hi) { x.fillStyle = '#ffe25a'; x.beginPath(); x.ellipse(a, o.y, 57 + Math.sin(T * 9) * 4, 63, 0, 0, 7); x.fill(); } x.fillStyle = o.c; x.beginPath(); x.ellipse(a, o.y, 46, 52, 0, 0, 7); x.fill(); x.beginPath(); x.moveTo(a - 8, o.y + 60); x.lineTo(a + 8, o.y + 60); x.lineTo(a, o.y + 48); x.fill(); x.fillStyle = '#ffffff70'; x.beginPath(); x.ellipse(a - 18, o.y - 24, 8, 13, .5, 0, 7); x.fill(); txt(o.s, a, o.y + 3, 52, '#fff'); }
  x.restore();
}

// ---------- 시작
$('bEgg').onclick = egg; $('bShop').onclick = shop; $('bBook').onclick = book;
$('mute').onclick = () => { S.mute = S.mute ? 0 : 1; try { speechSynthesis.cancel(); } catch (e) {} save(); hud(); };
$('unit').innerHTML = UNITS; $('unit').onchange = e => { S.unit = +e.target.value; G.A.forEach(a => a.want = ''); save(); }; $('hide').onchange = e => { S.hide = +e.target.value; save(); }; $('read').onchange = e => { S.read = e.target.value; save(); };
$('adult').onclick = () => { $('unit').value = String(S.unit); $('read').value = S.read; $('hide').value = String(S.hide); $('reset').textContent = '처음부터 다시'; const k = Object.entries(S.cnt).sort((a, b) => b[1] - a[1]); $('sum').textContent = `스스로 읽은 낱말 ${k.length}개`; $('log').replaceChildren(...k.map(([s, n]) => { const b = document.createElement('b'); b.textContent = `${s} ${n}번`; return b; })); famList(); $('dlg').showModal(); };
$('close').onclick = () => $('dlg').close();
$('reset').onclick = e => { if (e.target.textContent !== '정말 지울까요?') { e.target.textContent = '정말 지울까요?'; return; } const seen = S.seen; S = blank(); S.seen = seen; save(); location.reload(); };
// ---------- 가족 추가 창
const COLS = ['#ff9d7a', '#ffc93a', '#6fc27c', '#6fb4f2', '#c79bf0', '#f27a9b', '#4a5a78', '#ffffff'], N = 560;
let pic = null, crop = { x: 0, y: 0, z: 1 }, col = COLS[0];
const fcv = $('famCv'), fg = fcv.getContext('2d');
const fit = () => { const b = N / Math.min(pic.width, pic.height), s = b * crop.z, W2 = pic.width * s, H2 = pic.height * s; crop.x = Math.min(0, Math.max(N - W2, crop.x)); crop.y = Math.min(0, Math.max(N - H2, crop.y)); return [crop.x, crop.y, W2, H2]; };
const showCrop = () => { if (!pic) return; const r = fit(); fg.fillStyle = '#fff'; fg.fillRect(0, 0, N, N); fg.drawImage(pic, ...r); fg.fillStyle = '#0e3358b0'; fg.beginPath(); fg.rect(0, 0, N, N); fg.arc(N / 2, N / 2, N / 2 - 14, 0, 6.284, true); fg.fill(); fg.strokeStyle = '#ffd44a'; fg.lineWidth = 8; fg.beginPath(); fg.arc(N / 2, N / 2, N / 2 - 14, 0, 6.284); fg.stroke(); };
const zoomTo = z => { const o = crop.z; crop.z = Math.max(1, Math.min(6, z)); const k = crop.z / o; crop.x = N / 2 - (N / 2 - crop.x) * k; crop.y = N / 2 - (N / 2 - crop.y) * k; $('famZoom').value = crop.z; showCrop(); };
const pts = new Map();
fcv.onpointerdown = e => { try { fcv.setPointerCapture(e.pointerId); } catch (q) {} pts.set(e.pointerId, [e.clientX, e.clientY]); };
fcv.onpointermove = e => { const p = pts.get(e.pointerId); if (!p) return; const k = N / fcv.clientWidth, gap = () => { const [a, b] = [...pts.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); }, d0 = pts.size > 1 ? gap() : 0; crop.x += (e.clientX - p[0]) * k / pts.size; crop.y += (e.clientY - p[1]) * k / pts.size; pts.set(e.pointerId, [e.clientX, e.clientY]); if (d0 > 5) zoomTo(crop.z * gap() / d0); else showCrop(); };
fcv.onpointerup = fcv.onpointercancel = e => pts.delete(e.pointerId);
$('famZoom').oninput = e => zoomTo(+e.target.value);
$('famFile').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; $('famErr').textContent = ''; const u = URL.createObjectURL(f), i = new Image();
  i.onload = () => { const k = Math.min(1, 1600 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(i.naturalWidth * k)); c.height = Math.max(1, Math.round(i.naturalHeight * k)); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); pic = c; crop = { x: 0, y: 0, z: 1 }; const b = N / Math.min(c.width, c.height); crop.x = (N - c.width * b) / 2; crop.y = (N - c.height * b) / 3; $('famZoom').value = 1; $('famCrop').hidden = false; $('famPick').firstChild.textContent = '다른 사진 고르기'; showCrop(); };
  i.onerror = () => { URL.revokeObjectURL(u); $('famErr').textContent = '이 사진은 열 수 없어요. 다른 사진을 골라 주세요.'; }; i.src = u; };
$('famChips').innerHTML = ['엄마', '아빠', '할머니', '할아버지', '이모', '삼촌', '고모', '누나', '형', '언니', '오빠', '동생'].map(q => `<button type="button">${q}</button>`).join('');
$('famChips').onclick = e => { if (e.target.tagName === 'BUTTON') $('famName').value = e.target.textContent; };
const cols = () => $('famCol').innerHTML = COLS.map((c, i) => `<button type="button" data-c="${c}" style="background:${c}" aria-label="${i + 1}번 색" aria-pressed="${c === col}"></button>`).join('');
$('famCol').onclick = e => { if (e.target.dataset.c) { col = e.target.dataset.c; cols(); } };
const famList = () => { $('famList').replaceChildren(...Object.keys(FAM).map(q => { const d = document.createElement('div'), i = document.createElement('img'), b = document.createElement('b'), x2 = document.createElement('button'); i.src = FAM[q].img; i.alt = ''; b.textContent = q; x2.textContent = '빼기'; x2.setAttribute('aria-label', `${q} 빼기`); x2.onclick = () => { if (x2.textContent === '빼기') { x2.textContent = '정말 뺄까요?'; return; } delete FAM[q]; saveFam(); delete S.fam[q]; delete S.cnt[q]; G.A = G.A.filter(a => a.w !== q); if (G.find && G.find.w === q) G.find = null; if (G.bal && G.bal.w === q) G.bal = null; if (!G.find && !G.bal) $('board').hidden = true; delete IM[q]; delete BODY[q]; delete SIZE[q]; save(); famList(); }; d.append(i, b, x2); return d; })); $('famAdd').hidden = Object.keys(FAM).length >= 12; };
$('famAdd').onclick = () => { pic = null; col = COLS[Object.keys(FAM).length % 7]; cols(); $('famCrop').hidden = true; $('famPick').firstChild.textContent = '사진 고르기'; $('famName').value = ''; $('famErr').textContent = ''; $('dlg').close(); $('fam').showModal(); };
$('famNo').onclick = () => $('fam').close();
$('fam').onclose = () => { pic = null; fg.clearRect(0, 0, N, N); };
$('famSave').onclick = () => { const q = $('famName').value.trim().normalize('NFC'), err = t => $('famErr').textContent = t;
  if (!pic) return err('먼저 사진을 골라 주세요.'); if (!/^[가-힣]{1,5}$/.test(q)) return err('이름은 한글 다섯 글자까지 쓸 수 있어요.'); if (FAM[q]) return err(`‘${q}’는 이미 섬에 있어요.`); if (IM[q] || W.some(a => a[0] === q)) return err(`‘${q}’는 게임에 이미 있는 낱말이라 쓸 수 없어요.`);
  const c = document.createElement('canvas'); c.width = c.height = 360; const g = c.getContext('2d'), k = 360 / (N - 28), r = fit(); g.fillStyle = '#fff'; g.fillRect(0, 0, 360, 360); g.drawImage(pic, (r[0] - 14) * k, (r[1] - 14) * k, r[2] * k, r[3] * k);
  FAM[q] = { img: c.toDataURL('image/jpeg', .85), c: col }; if (!saveFam()) { delete FAM[q]; return err('저장할 자리가 모자라요. 다른 가족을 빼고 다시 해 주세요.'); }
  $('fam').close(); if (G.sheet) shut(); famLoad(q); F(q); save(); const a = put(q, Math.max(80, Math.min(Ww - 80, G.cam + vw / 2))); a.y = a.ty = (area(q)[0] + area(q)[1]) / 2; a.born = 1; a.t = 4; focus(a); burst(a.x, a.y - 60, PARTY, 40, 340); heart(a.x, a.y - 130, 8); beep([523, 659, 784, 1046, 1318]); tag(q, a.x, a.y - 170, 58, 3.500); say(`${q}! 사랑해!`); };
document.fonts?.load('40px Jua', '가나').catch(() => {});
visitors(); size(); { for (const q in FAM) famLoad(q); const all = shuf([...Object.keys(S.fr).filter(q => IM[q]), ...Object.keys(FAM)]); if (S.hid && S.fr[S.hid]) bush(S.hid); else S.hid = ''; all.filter(q => q !== S.hid).forEach((q, i) => put(q, 80 + (Ww - 160) * (i + Math.random()) / all.length)); }   // 한곳에 몰리지 않게 고루 흩어 놓는다
 G.cam = (Ww - vw) / 2; clampCam(); hud();
let lt = 0; const loop = t => { const d = Math.min(.05, (t - lt) / 1000 || 0); lt = t; if (!document.hidden && !$('dlg').open && !$('fam').open) step(d); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('../sw.js').catch(() => {});
Object.assign(G, { startBal, startFind, hitAni, step });
}
