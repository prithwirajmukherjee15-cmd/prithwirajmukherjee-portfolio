// The blackboard: a canvas texture the teacher writes on, a few characters at a time.
import * as THREE from 'three';

const W = 2048, H = 820;
const CHALK = 'rgba(238,238,228,0.88)';

function today() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}`;
}

export class Board {
  constructor(mesh, base) {
    this.mesh = mesh;
    this.base = base;
    this.canvas = document.createElement('canvas');
    this.canvas.width = W; this.canvas.height = H;
    this.ctx = this.canvas.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 4;
    mesh.material.map = this.tex;
    mesh.material.needsUpdate = true;
    this.items = [];
    this.cur = 0;
    this.chars = 0;
    this.dirty = false;
    this.sinceUpload = 0;
    this.ghosts = [];
  }

  // Wipe the board (leaving a faint smudge of the last lesson) and queue a new one.
  setLesson(lesson) {
    const c = this.ctx;
    c.globalAlpha = 1;
    c.drawImage(this.base, 0, 0, W, H);
    // duster smudges: what was written before, rubbed out
    c.save();
    c.globalAlpha = 0.045;
    c.fillStyle = '#e8e8e0';
    for (const g of this.ghosts) { c.font = g.font; c.fillText(g.text, g.x + 6, g.y + 3); }
    c.restore();
    c.save();
    c.globalAlpha = 0.05;
    for (let i = 0; i < 7; i++) {
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.ellipse(200 + Math.random() * 1600, 150 + Math.random() * 520, 160 + Math.random() * 120, 40 + Math.random() * 30, Math.random() * 0.4 - 0.2, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
    this.items = this.layout(lesson);
    this.ghosts = this.items.filter((i) => i.text).map((i) => ({ ...i }));
    this.cur = 0;
    this.chars = 0;
    this.diagram = lesson.diagram || null;
    this.diagramDone = false;
    // the date and the board-duty corner are already there when class starts
    this.drawWhole({ text: `Date: ${today()}`, x: 1470, y: 104, font: '58px Kalam, cursive', col: CHALK });
    this.drawWhole({ text: 'SILENCE', x: 1640, y: 770, font: '54px Kalam, cursive', col: 'rgba(240,210,120,0.8)' });
    this.dirty = true;
    this.flush();
  }

  layout(lesson) {
    const c = this.ctx;
    const maxW = lesson.diagram ? 1180 : 1820;
    const fit = (text, size, weight = '') => {
      let s = size;
      for (; s > 34; s -= 2) { c.font = `${weight}${s}px Kalam, cursive`; if (c.measureText(text).width <= maxW) break; }
      return `${weight}${s}px Kalam, cursive`;
    };
    const out = [{ text: lesson.title, x: 110, y: 150, font: fit(lesson.title, 84, '700 '), col: CHALK, underline: true }];
    let y = 262;
    const step = lesson.lines.length > 5 ? 82 : 92;
    for (const l of lesson.lines) { out.push({ text: l, x: 150, y, font: fit(l, 60), col: CHALK }); y += step; }
    if (lesson.homework) out.push({ text: lesson.homework, x: 150, y: Math.max(y + 18, 720), font: fit(lesson.homework, 52), col: 'rgba(235,235,225,0.55)' });
    return out;
  }

  drawWhole(it) {
    const c = this.ctx;
    c.font = it.font;
    c.fillStyle = it.col;
    c.fillText(it.text, it.x, it.y);
  }

  // how much is left to write, and where the chalk is (0..1 across the board)
  get done() { return this.cur >= this.items.length; }
  get lineIndex() { return this.cur; }
  head() {
    const it = this.items[Math.min(this.cur, this.items.length - 1)];
    if (!it) return { u: 0.5, v: 0.4 };
    const c = this.ctx; c.font = it.font;
    const w = c.measureText(it.text.slice(0, this.chars)).width;
    return { u: (it.x + w) / W, v: it.y / H };
  }

  // write n more characters of the current line; returns true when that line is finished
  write(n) {
    const it = this.items[this.cur];
    if (!it) return true;
    const c = this.ctx;
    c.font = it.font;
    const glyphs = Array.from(it.text);
    const end = Math.min(glyphs.length, this.chars + n);
    for (let i = this.chars; i < end; i++) {
      const x = it.x + c.measureText(glyphs.slice(0, i).join('')).width;
      const ch = glyphs[i];
      // chalk: a main stroke plus a dry, offset ghost
      c.fillStyle = it.col;
      c.globalAlpha = 0.86 + Math.random() * 0.14;
      c.fillText(ch, x, it.y + (Math.random() - 0.5) * 1.6);
      c.globalAlpha = 0.18;
      c.fillText(ch, x + 1.2, it.y - 1);
      c.globalAlpha = 1;
    }
    this.chars = end;
    this.dirty = true;
    if (end >= glyphs.length) {
      if (it.underline) {
        const w = c.measureText(it.text).width;
        c.strokeStyle = it.col; c.lineWidth = 4;
        c.beginPath(); c.moveTo(it.x, it.y + 18); c.lineTo(it.x + w, it.y + 14); c.stroke();
      }
      this.cur++;
      this.chars = 0;
      if (this.cur === this.items.length && this.diagram && !this.diagramDone) this.drawDiagram();
      return true;
    }
    return false;
  }

  // a few line-drawn figures, drawn in one go once the notes are complete
  drawDiagram() {
    this.diagramDone = true;
    const c = this.ctx;
    c.save();
    c.strokeStyle = 'rgba(235,235,225,0.8)'; c.fillStyle = 'rgba(235,235,225,0.8)';
    c.lineWidth = 6; c.lineCap = 'round';
    if (this.diagram === 'lever') {
      // a rod on a pivot with a force at the end
      c.beginPath(); c.moveTo(1380, 440); c.lineTo(1860, 360); c.stroke();
      c.beginPath(); c.moveTo(1590, 410); c.lineTo(1560, 470); c.lineTo(1620, 470); c.closePath(); c.stroke();
      c.beginPath(); c.moveTo(1840, 364); c.lineTo(1890, 250); c.stroke();
      c.beginPath(); c.moveTo(1890, 250); c.lineTo(1862, 282); c.moveTo(1890, 250); c.lineTo(1896, 290); c.stroke();
      c.font = '54px Kalam, cursive'; c.fillText('F', 1905, 262); c.fillText('r', 1720, 360);
      c.beginPath(); c.arc(1600, 400, 70, -0.9, -0.2); c.stroke();
      c.fillText('θ', 1680, 330);
    } else if (this.diagram === 'leaf') {
      // a leaf with the sun, CO2 in and O2 out
      c.beginPath(); c.moveTo(1450, 560); c.quadraticCurveTo(1560, 300, 1820, 330); c.quadraticCurveTo(1720, 560, 1450, 560); c.stroke();
      c.beginPath(); c.moveTo(1450, 560); c.lineTo(1760, 360); c.stroke();
      c.beginPath(); c.arc(1800, 180, 48, 0, Math.PI * 2); c.stroke();
      for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; c.beginPath(); c.moveTo(1800 + Math.cos(a) * 64, 180 + Math.sin(a) * 64); c.lineTo(1800 + Math.cos(a) * 88, 180 + Math.sin(a) * 88); c.stroke(); }
      c.font = '46px Kalam, cursive';
      c.fillText('CO₂ →', 1300, 430); c.fillText('→ O₂', 1820, 470);
    }
    c.restore();
    this.dirty = true;
  }

  // write everything at once (used when joining a class mid-lesson)
  finish() { while (!this.done) this.write(9999); this.flush(); }

  update(dt) {
    this.sinceUpload += dt;
    if (this.dirty && this.sinceUpload > 0.12) this.flush();
  }

  flush() { this.tex.needsUpdate = true; this.dirty = false; this.sinceUpload = 0; }
}
