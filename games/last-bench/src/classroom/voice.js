// The teacher's voice: the browser's own speech synthesis, with an Indian
// English (or Hindi) voice where the device has one, plus on-screen subtitles.

const MALE = /rishi|ravi|hemant|prabhat|madhur|aarav|kunal|male|man\b/i;
const FEMALE = /veena|lekha|heera|kalpana|neerja|swara|aditi|raveena|female|woman|google/i;

function pickVoice(lang, gender) {
  const s = window.speechSynthesis;
  if (!s) return null;
  const all = s.getVoices();
  const base = lang.slice(0, 2);
  const exact = all.filter((v) => v.lang && v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase());
  const pool = exact.length ? exact : all.filter((v) => v.lang && v.lang.toLowerCase().startsWith(base) && (base !== 'en' || /gb|in/i.test(v.lang)));
  if (!pool.length) return null;
  const want = gender === 'male' ? MALE : FEMALE;
  const avoid = gender === 'male' ? FEMALE : MALE;
  return pool.find((v) => want.test(v.name)) || pool.find((v) => !avoid.test(v.name)) || pool[0];
}

export class Voice {
  constructor(isMuted) {
    this.isMuted = isMuted;
    this.el = null;
    this.hideT = null;
    this.speaking = false;
    if (window.speechSynthesis) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
  }

  mount(parent) {
    const el = document.createElement('div');
    el.id = 'lecture';
    el.className = 'lecture';
    el.innerHTML = '<b></b><span></span>';
    parent.appendChild(el);
    this.el = el;
  }

  // Say a line. Resolves when done (or after a reading-time estimate when the
  // device has no voice for the language, or sound is off).
  say(text, { who = '', lang = 'en-IN', gender = 'male', subtitle = true } = {}) {
    this.cancel();
    if (subtitle && this.el) {
      this.el.querySelector('b').textContent = who;
      this.el.querySelector('span').textContent = text;
      this.el.classList.add('show');
    }
    const readTime = Math.min(9, 1.6 + text.length / 15) * 1000;
    const done = () => {
      this.speaking = false;
      clearTimeout(this.hideT);
      this.hideT = setTimeout(() => this.el && this.el.classList.remove('show'), 900);
    };
    this.speaking = true;
    const s = window.speechSynthesis;
    const voice = s && !this.isMuted() ? pickVoice(lang, gender) : null;
    if (!voice) {
      return new Promise((r) => { this.timer = setTimeout(() => { done(); r(); }, readTime); });
    }
    return new Promise((r) => {
      const u = new SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = voice.lang || lang;
      u.rate = lang === 'hi-IN' ? 0.92 : 0.96;
      u.pitch = gender === 'male' ? 0.9 : 1.08;
      u.volume = 0.9;
      let finished = false;
      const end = () => { if (finished) return; finished = true; done(); r(); };
      u.onend = end;
      u.onerror = end;
      // some engines never fire onend; don't let the lecture stall
      this.timer = setTimeout(end, readTime + 6000);
      s.speak(u);
    });
  }

  cancel() {
    clearTimeout(this.timer);
    if (window.speechSynthesis && this.speaking) window.speechSynthesis.cancel();
    this.speaking = false;
  }
}
