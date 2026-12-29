// 네 게임과 첫 화면이 함께 쓰는 목소리. 기기에 있는 한국어 음성 가운데 가장 자연스러운 것을 고른다.
// 높낮이를 바꾸면 기계음이 심해지므로 pitch는 1로 둔다.
const VOICE = (() => {
  const KEY = 'hangulvoice', sy = window.speechSynthesis;
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const list = () => sy ? sy.getVoices().filter(v => /^ko/i.test(v.lang)) : [];
  const score = v => (/natural|neural|premium|enhanced|wavenet|프리미엄|고품질|향상/i.test(v.name + v.voiceURI) ? 4 : 0) + (/google/i.test(v.name) ? 2 : 0) + (v.localService ? 0 : 1) - (/compact|espeak/i.test(v.name + v.voiceURI) ? 4 : 0);
  // 인터넷이 있어야 나는 음성은 연결됐을 때만 쓴다
  const pick = () => { const a = list().filter(v => v.localService || navigator.onLine), want = load().v; return a.find(v => v.voiceURI === want) || a.slice().sort((p, q) => score(q) - score(p))[0]; };
  const speak = t => { if (!sy) return; sy.cancel(); const u = new SpeechSynthesisUtterance(t), v = pick(); u.lang = 'ko-KR'; if (v) u.voice = v; u.rate = +load().r || .9; u.pitch = 1; sy.speak(u); };
  const set = o => { try { localStorage.setItem(KEY, JSON.stringify({ ...load(), ...o })); } catch (e) {} };
  try { sy?.getVoices(); } catch (e) {}
  return { sy, load, list, pick, speak, set };
})();
