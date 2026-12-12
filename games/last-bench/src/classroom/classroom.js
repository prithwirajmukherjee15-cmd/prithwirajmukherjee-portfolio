// The class around the last bench: a teacher lecturing at the blackboard,
// students on their benches, back-benchers crowding round the pen fight, and
// a camera that sometimes lifts from the desk to the board.
import * as THREE from 'three';
import { loadPeopleKit, makePerson } from './people.js';
import { Board } from './board.js';
import { Voice } from './voice.js';
import { Crowd } from './crowd.js';
import { loadPhotoPerson } from './photoperson.js';
import { LESSONS, LINES, TEACHERS } from './lessons.js';

// students are teenagers on superhero-built base meshes: slim them down
const person = (kit, spec, slim) => { const p = makePerson(kit, spec); p.root.scale.multiplyScalar(100); if (slim) { p.root.scale.x *= 0.84; p.root.scale.z *= 0.9; } return p; };

// people are modelled in metres; the room is in centimetres (see person())
const BOARD_Z = -518, BOARD_HALF = 190, STAND_Z = -474;
const SKIN = ['#e6c4a8', '#dab295', '#cda184', '#bd8f72', '#ab7d62', '#986a52', '#86593f'];
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3(), _v2 = new THREE.Vector3();
const UP = v3(0, 1, 0);

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const pick = (r, a) => a[Math.floor(r() * a.length)];
const angDiff = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

export class Classroom {
  constructor(stage, opts) {
    this.stage = stage;
    this.floorY = opts.floorY;
    this.base = opts.base;
    this.audio = opts.audio;
    this.ready = false;
    this.people = [];
    this.students = [];
    this.match = null;
    this.look = null;
    this.caught = 0;
    this.time = 0;
    this.voice = new Voice(() => this.audio.muted || !this.inMatch());
    this.board = new Board(stage.board, opts.boardBase);
    this.addFans();
    this.wrapRig();
    this.lessonIndex = (+localStorage.getItem('lastbench.period') || 0) % LESSONS.length;
    this.board.setLesson(LESSONS[this.lessonIndex]);
  }

  inMatch() { return document.body.classList.contains('in-match') && this.match && !this.match.paused; }

  // ---------- room extras ----------
  addFans() {
    const room = this.stage.room, ceil = this.floorY + 320;
    const metal = new THREE.MeshStandardMaterial({ color: '#d9d6cc', roughness: 0.45, metalness: 0.5 });
    const blade = new THREE.MeshStandardMaterial({ color: '#e8e4da', roughness: 0.6, metalness: 0.2 });
    this.fans = [];
    for (const [x, z] of [[-110, -330], [110, -330], [-110, -90], [110, -90]]) {
      const g = new THREE.Group();
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 34, 8), metal); rod.position.y = -17; g.add(rod);
      const spin = new THREE.Group(); spin.position.y = -36; g.add(spin);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(9, 7, 7, 20), metal); spin.add(hub);
      for (let k = 0; k < 3; k++) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(62, 0.8, 11), blade);
        b.position.x = 38; b.rotation.x = 0.12;
        const arm = new THREE.Group(); arm.rotation.y = (k / 3) * Math.PI * 2; arm.add(b); spin.add(arm);
      }
      g.position.set(x, ceil, z);
      room.add(g);
      this.fans.push({ spin, speed: 9 + Math.random() * 2 });
    }
  }

  // Any shot the match asks for cancels a look-up in progress.
  wrapRig() {
    const rig = this.stage.rig;
    const shot = rig.shot.bind(rig), orbit = rig.orbitAround.bind(rig);
    this.rawShot = shot;
    rig.shot = (...a) => { this.look = null; return shot(...a); };
    rig.orbitAround = (...a) => { this.look = null; return orbit(...a); };
  }

  // ---------- loading ----------
  async load() {
    const kit = await loadPeopleKit(this.base);
    kit.renderer = this.stage.renderer;
    this.kit = kit;
    const low = this.stage.quality !== 'high';
    const tex = low ? 512 : 1024, stex = 512;
    const r = rng(1857);
    const room = this.stage.room;

    // teachers: a photo cut-out where there is one, else a modelled person
    const cam = this.stage.camera;
    const [psir, pmaam] = await Promise.all(['sir', 'maam'].map(id => loadPhotoPerson(this.base, id, cam).catch(() => null)));
    this.teachers = {
      sir: psir || person(kit, { body: 'm', kind: 'teacher', scale: 1, hair: ['parted', 'beard'], moustacheOnly: true, glasses: true, texSize: tex,
        outfit: { top: '#bcd0e6', bottom: '#3b3a36', skin: '#c49c82' } }),
      maam: pmaam || person(kit, { body: 'f', kind: 'saree', scale: 0.96, hair: ['buns'], bindi: true, glasses: true, texSize: tex,
        outfit: { top: '#7d1d3a', bottom: '#7d1d3a', band: '#d4a23c', skin: '#cfa68c' } }),
    };
    for (const t of Object.values(this.teachers)) { t.root.visible = false; room.add(t.root); this.people.push(t); }

    // students on the benches, facing the board
    const desks = [];
    for (const z of [-150, -280, -410]) for (const x of [-120, 0, 120]) desks.push({ x, z });
    for (const d of desks) {
      const seats = low ? [r() < 0.5 ? -20 : 20] : [-20, 20];
      for (const dx of seats) this.addStudent(r, d.x + dx, d.z + 47, Math.PI, stex);
    }
    // the back-benchers crowding round the fight: photo cut-outs of the class
    this.crowd = new Crowd(this.stage, this.floorY, this.base);
    await this.crowd.load(low);
    this.ui();
    this.ready = true;
    this.startLesson(this.lessonIndex, false);
  }

  studentSpec(r, gender, tex) {
    const skin = pick(r, SKIN);
    if (gender === 'girl') {
      return { body: 'f', kind: 'kurta', scale: 0.8 + r() * 0.04, headScale: 1.06, hair: [r() < 0.6 ? 'long' : 'buns'], texSize: tex,
        outfit: { top: '#dfe3e6', bottom: '#27365c', band: '#27365c', skin } };
    }
    return { body: 'm', scale: 0.81 + r() * 0.05, headScale: 1.07, hair: [r() < 0.65 ? 'parted' : 'buzzed'], tie: ['#7b1e2c', '#d8b04a'], texSize: tex,
      outfit: { top: '#e2e0d8', bottom: '#4a4f5a', skin, pocket: 1, badge: '#22325e' } };
  }

  addStudent(r, x, z, rot, tex, gender) {
    const p = person(this.kit, this.studentSpec(r, gender || (r() < 0.42 ? 'girl' : 'boy'), tex), true);
    this.stage.room.add(p.root);
    p.play('Sitting_Idle_Loop', { fade: 0, offset: r() });
    p.update(0);
    // put the pelvis on the bench: measure where the sitting pose puts it
    p.root.position.set(0, 0, 0); p.root.rotation.y = 0; p.root.updateMatrixWorld(true);
    const off = p.bones.pelvis.getWorldPosition(new THREE.Vector3());
    const seatTop = this.floorY + 45.5;
    off.applyAxisAngle(UP, rot);
    p.root.rotation.y = rot;
    p.root.position.set(x - off.x, seatTop + 6 * p.spec.scale - off.y, z + (rot === Math.PI ? 2 : 0) - off.z);
    p.home = { rot, talkT: 2 + r() * 8, talking: false };
    p.rand = r;
    this.students.push(p);
    this.people.push(p);
    return p;
  }

  ui() {
    const hud = document.getElementById('hud');
    this.voice.mount(hud);
    const watch = document.createElement('div');
    watch.id = 'watch'; watch.className = 'watch';
    watch.innerHTML = '<i></i><span>Teacher’s watching</span>';
    hud.appendChild(watch);
    this.watchEl = watch;
    const controls = document.getElementById('controls');
    const btn = document.createElement('button');
    btn.id = 'look-up'; btn.className = 'view';
    btn.innerHTML = '<b>Look up</b><span>B</span>';
    btn.onclick = () => this.lookUp(3.2, true);
    controls.appendChild(btn);
    window.addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 'b' && this.match) this.lookUp(3.2, true); });
  }

  // ---------- lessons ----------
  startLesson(i, speak) {
    this.lessonIndex = i % LESSONS.length;
    this.lesson = LESSONS[this.lessonIndex];
    // a teacher without a photo hands the period to one with a photo, so a
    // modelled person never stands next to the photographed class
    let tKey = this.lesson.teacher;
    if (!this.teachers[tKey].spec.photo) tKey = Object.keys(this.teachers).find(k => this.teachers[k].spec.photo) || tKey;
    for (const [k, t] of Object.entries(this.teachers)) t.root.visible = k === tKey;
    this.teacher = this.teachers[tKey];
    this.tInfo = TEACHERS[tKey];
    this.lines = LINES[this.lesson.lang] || LINES['en-IN'];
    this.board.setLesson(this.lesson);
    this.sayIdx = 0;
    const t = this.teacher;
    t.root.position.set(60, this.floorY, STAND_Z + 6);
    t.root.rotation.y = 0;
    t.walk = null; t.facing = 0;
    t.play('Idle_Loop', { fade: 0 });
    this.task = this.lecture(speak);
    this.wait = 0; this.waitFor = null;
  }

  nextLesson() {
    const i = (this.lessonIndex + 1) % LESSONS.length;
    localStorage.setItem('lastbench.period', String(i));
    this.startLesson(i, true);
  }

  boardX(u) { return -BOARD_HALF + u * 2 * BOARD_HALF; }

  // The lecture is a generator: it yields seconds to wait, or a promise.
  *lecture(greet) {
    const t = this.teacher;
    if (greet) yield* this.speak(this.lines.start(this.lesson.subject), 'Idle_Talking_Loop');
    while (!this.board.done) {
      const line = this.board.lineIndex;
      const h = this.board.head();
      // a modelled teacher writes with their back to us; a photo teacher
      // stands just past the chalk so the words come out beside them
      const side = t.spec.photo ? 42 : -30;
      yield* this.walkTo(Math.min(this.boardX(h.u) + side, BOARD_HALF + 30), STAND_Z);
      yield* this.turnTo(Math.PI);
      t.play('Interact', { speed: 0.55 });
      // write, sliding along the line with the chalk
      let acc = 0, finished = false;
      while (!finished) {
        const dt = yield 0;
        acc += dt * 11;
        const n = Math.floor(acc);
        if (n > 0) { acc -= n; finished = this.board.write(n); }
        const hx = this.boardX(this.board.head().u) + side;
        t.root.position.x += (Math.min(hx, t.spec.photo ? BOARD_HALF + 30 : BOARD_HALF - 20) - t.root.position.x) * Math.min(1, dt * 1.5);
      }
      t.play('Idle_Loop');
      yield 0.4;
      const isNote = line > 0 && line <= this.lesson.lines.length;
      if (isNote && this.sayIdx < this.lesson.say.length) {
        yield* this.turnTo(0);
        if (Math.random() < 0.35) { t.play('Spell_Simple_Shoot', { once: true, speed: 0.8 }); yield 0.9; }
        yield* this.speak(this.lesson.say[this.sayIdx++], 'Idle_Talking_Loop');
      }
      if (Math.random() < 0.3) yield* this.watchClass(3 + Math.random() * 3);
    }
    // notes done: patrol, watch, and revise
    for (;;) {
      yield* this.watchClass(5 + Math.random() * 5);
      if (Math.random() < 0.6) {
        yield* this.walkTo(-120 + Math.random() * 240, STAND_Z + 20 + Math.random() * 40);
        yield* this.turnTo(0);
        yield* this.speak(pick(Math.random, this.lesson.say), 'Idle_Talking_Loop');
      }
    }
  }

  *watchClass(secs) {
    const t = this.teacher;
    if (Math.random() < 0.5) yield* this.walkTo(110 + (Math.random() - 0.5) * 60, -486);
    yield* this.turnTo(0);
    t.play('Idle_FoldArms_Loop');
    yield secs;
    t.play('Idle_Loop');
  }

  *speak(text, anim) {
    const t = this.teacher;
    yield* this.turnTo(0);
    t.play(anim);
    const p = this.voice.say(text, { who: this.tInfo.name, lang: this.lesson.lang, gender: this.tInfo.gender, subtitle: this.inMatch() });
    yield p;
    t.play('Idle_Loop');
    yield 0.6;
  }

  *walkTo(x, z) {
    const t = this.teacher;
    const d = Math.hypot(x - t.root.position.x, z - t.root.position.z);
    if (d < 6) return;
    t.walk = { x, z };
    t.play('Walk_Formal_Loop', { speed: 0.9 });
    while (t.walk) yield 0;
    t.play('Idle_Loop', { fade: 0.25 });
  }

  *turnTo(a) {
    const t = this.teacher;
    t.facing = a;
    while (Math.abs(angDiff(t.root.rotation.y, a)) > 0.06) yield 0;
  }

  // ---------- events from the match ----------
  matchStart(match) {
    this.match = match;
    this.caught = 0;
    this.firstAi = true;
    this.clearChalk();
    if (!this.ready) return;
    this.nextLesson();
  }
  matchEnd() {
    this.match = null;
    this.voice.cancel();
    this.look = null;
  }
  roundStart() { this.clearChalk(); }
  turnStart(match, ai) {
    if (!this.ready || !ai) return;
    if (this.firstAi || Math.random() < 0.3) {
      this.firstAi = false;
      if (this.lookUp(2.8)) match.thinkT -= 2.8;
    }
  }
  flick(match, human) {
    if (!this.ready || !human) return;
    this.crowd.leanIn();
    if (this.watching()) {
      this.caught++;
      this.crowd.shakeHeads();
      this.interrupt(this.caught >= 2 && !this.chalk ? this.chalkThrow() : this.scold());
    }
  }
  roundEnd(match, winner, reason) {
    if (!this.ready) return;
    const humanWon = !match.players[winner].ai;
    const cheer = match.opts.mode === 'local' || humanWon;
    if (cheer) this.crowd.cheer(humanWon ? 1 : 0.5); else { this.crowd.gasp(); this.crowd.shakeHeads(); }
    if (reason !== 'teacher' && Math.random() < 0.35 && !this.voice.speaking) this.interrupt(this.gasp());
  }
  bell() {
    if (!this.ready) return;
    this.interrupt(this.bellTalk());
    this.lookUp(2.3);
  }

  // run a short scene now, then carry on with the lecture
  interrupt(gen) {
    const self = this;
    this.voice.cancel();
    this.task = (function* () { yield* gen; yield* self.lecture(false); })();
    this.wait = 0; this.waitFor = null;
  }

  *scold() {
    const t = this.teacher;
    t.walk = null;
    t.facing = Math.atan2(-t.root.position.x, -t.root.position.z);
    t.play('Idle_No_Loop');
    const line = pick(Math.random, this.lines.scold);
    yield this.voice.say(line, { who: this.tInfo.name, lang: this.lesson.lang, gender: this.tInfo.gender, subtitle: this.inMatch() });
    t.play('Spell_Simple_Shoot', { once: true, speed: 0.8 });
    yield 1;
  }

  *gasp() {
    yield* this.turnTo(0);
    yield* this.speak(pick(Math.random, this.lines.gasp), 'Idle_Talking_Loop');
  }

  *bellTalk() {
    yield* this.speak(pick(Math.random, this.lines.bell), 'Idle_Talking_Loop');
  }

  *chalkThrow() {
    const t = this.teacher;
    t.walk = null;
    t.facing = Math.atan2(-t.root.position.x, -t.root.position.z);
    yield* this.turnTo(t.facing);
    t.play('OverhandThrow', { once: true, speed: 0.9 });
    yield 0.55;
    const hand = t.bones.hand_r.getWorldPosition(new THREE.Vector3());
    this.launchChalk(hand);
    this.audio.whoosh && this.audio.whoosh();
    yield 1.2;
    yield this.voice.say(pick(Math.random, this.lines.chalk), { who: this.tInfo.name, lang: this.lesson.lang, gender: this.tInfo.gender, subtitle: this.inMatch() });
    t.play('Idle_Loop');
    yield 0.5;
  }

  launchChalk(from) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 5.5, 10), new THREE.MeshStandardMaterial({ color: '#f4f2ea', roughness: 1 }));
    mesh.castShadow = true;
    const W = this.match ? this.match.desk.W : 60, H = this.match ? this.match.desk.H : 40;
    const to = v3((Math.random() - 0.5) * W * 0.5, 0.5, (Math.random() - 0.5) * H * 0.4);
    this.stage.scene.add(mesh);
    this.chalk = { mesh, from: from.clone(), to, t: 0, dur: 1.05, spin: v3(Math.random() * 20, Math.random() * 20, Math.random() * 20) };
  }
  clearChalk() {
    if (this.chalk) { this.stage.scene.remove(this.chalk.mesh); this.chalk.mesh.geometry.dispose(); }
    this.chalk = null;
  }

  watching() {
    const t = this.teacher;
    if (!t || !t.root.visible) return false;
    const toDesk = Math.atan2(-t.root.position.x, -t.root.position.z);
    return Math.abs(angDiff(t.root.rotation.y, toDesk)) < 1.0 && !t.walk;
  }

  // Lift the camera from the desk to the board for a moment.
  lookUp(secs, user) {
    const m = this.match;
    if (!this.ready || this.look || !m || m.over || m.paused) return false;
    if (user && !(m.state === 'aim' || m.state === 'ai-think')) return false;
    if (m.aim) return false;
    const rig = this.stage.rig;
    const save = { pos: rig.dPos.clone(), tgt: rig.dTgt.clone(), fov: rig.dFov, lambda: rig.lambda, orbit: rig.orbit };
    const tx = this.teacher ? this.teacher.root.position.x * 0.35 : 0;
    this.rawShot(v3(tx * 0.2, 142, 60), v3(tx, this.floorY + 128, BOARD_Z + 10), { fov: 30, lambda: 1.4 });
    this.look = { t: secs, save };
    return true;
  }
  cancelLook() {
    if (!this.look) return;
    this.endLook();
  }
  endLook() {
    const rig = this.stage.rig, s = this.look.save;
    this.look = null;
    rig.dPos.copy(s.pos); rig.dTgt.copy(s.tgt); rig.dFov = s.fov; rig.lambda = 2.2; rig.orbit = s.orbit;
  }

  // ---------- per frame ----------
  update(dt) {
    this.time += dt;
    for (const f of this.fans) f.spin.rotation.y += f.speed * dt;
    this.board.update(dt);
    if (!this.ready) return;
    if (this.look && (this.look.t -= dt) <= 0) this.endLook();
    this.runTask(dt);
    this.moveTeacher(dt);
    this.updateStudents(dt);
    this.crowd.setCalm(this.watching());
    this.crowd.update(dt, this.stage.camera);
    this.updateChalk(dt);
    const cam = this.stage.camera.position;
    for (const p of this.people) {
      const teacher = this.isTeacher(p);
      if (teacher && p !== this.teacher) continue;
      if (!teacher) {
        // never let someone's head fill the lens
        const chest = _v.copy(p.root.position); chest.y += 115 * p.spec.scale;
        p.root.visible = chest.distanceTo(cam) > 60;
        if (!p.root.visible) continue;
      }
      p.update(dt);
      if (p.lookTarget) this.aimHead(p, p.lookTarget, p.lookW || 1);
    }
    const w = this.match && this.watching() && this.inMatch();
    this.watchEl && this.watchEl.classList.toggle('show', !!w);
  }

  isTeacher(p) { return p === this.teachers.sir || p === this.teachers.maam; }

  runTask(dt) {
    if (!this.task) return;
    if (this.waitFor) { if (!this.waitFor.done) return; this.waitFor = null; }
    if (this.wait > 0) { this.wait -= dt; if (this.wait > 0) return; }
    const r = this.task.next(dt);
    if (r.done) { this.task = this.lecture(false); return; }
    const v = r.value;
    if (v && typeof v.then === 'function') { const box = { done: false }; v.then(() => (box.done = true)); this.waitFor = box; }
    else this.wait = v || 0;
  }

  moveTeacher(dt) {
    const t = this.teacher;
    if (!t) return;
    if (t.walk) {
      const dx = t.walk.x - t.root.position.x, dz = t.walk.z - t.root.position.z, d = Math.hypot(dx, dz);
      const sp = 92 * dt;
      if (d <= sp) { t.root.position.x = t.walk.x; t.root.position.z = t.walk.z; t.walk = null; }
      else { t.root.position.x += (dx / d) * sp; t.root.position.z += (dz / d) * sp; t.facing = Math.atan2(dx, dz); }
    }
    const da = angDiff(t.root.rotation.y, t.facing);
    t.root.rotation.y += da * Math.min(1, dt * 5);
    // while talking to the class, glance at the back bench now and then
    const talking = this.voice.speaking;
    t.lookTarget = talking || this.watching() ? _v2.set(0, 20, 0).clone() : null;
    t.lookW = 0.6;
  }

  updateStudents(dt) {
    const t = this.teacher, tp = t ? t.root.position : v3(0, 0, -480);
    const strict = this.watching();
    for (const s of this.students) {
      s.lookTarget = v3(tp.x, this.floorY + 150, tp.z); s.lookW = 0.8;
      s.home.talkT -= dt;
      if (s.home.talkT <= 0) {
        const chat = !strict && !s.home.talking && s.rand() < 0.35;
        if (chat !== s.home.talking) { s.home.talking = chat; s.play(chat ? 'Sitting_Talking_Loop' : 'Sitting_Idle_Loop', { offset: s.rand() }); }
        s.home.talkT = 3 + s.rand() * 7;
      }
      if (strict && s.home.talking) { s.home.talking = false; s.play('Sitting_Idle_Loop', { offset: s.rand() }); }
    }
  }

  updateChalk(dt) {
    const c = this.chalk;
    if (!c || c.t >= c.dur) return;
    c.t = Math.min(c.dur, c.t + dt);
    const k = c.t / c.dur;
    c.mesh.position.lerpVectors(c.from, c.to, k);
    c.mesh.position.y += Math.sin(k * Math.PI) * 70;
    c.mesh.rotation.x += c.spin.x * dt; c.mesh.rotation.y += c.spin.y * dt;
    if (c.t >= c.dur) {
      c.mesh.rotation.set(0, Math.random() * 3, Math.PI / 2);
      this.stage.rig.shake = Math.max(this.stage.rig.shake, 0.35);
      this.audio.ui && this.audio.ui();
    }
  }

  // turn the neck and head (about world up) toward a point
  aimHead(p, target, w) {
    const head = p.bones.Head, neck = p.bones.neck_01;
    if (!head || !neck) return;
    p.root.updateMatrixWorld(true);
    const hp = head.getWorldPosition(_v);
    const want = Math.atan2(target.x - hp.x, target.z - hp.z);
    let a = angDiff(p.root.rotation.y, want);
    a = Math.max(-1.25, Math.min(1.25, a)) * w;
    if (Math.abs(a) < 0.01) return;
    for (const [b, share] of [[neck, 0.4], [head, 0.6]]) {
      _q.setFromAxisAngle(UP, a * share);
      const wq = b.getWorldQuaternion(_q2);
      wq.premultiply(_q);
      const pq = b.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
      b.quaternion.copy(pq.multiply(wq));
      b.updateMatrixWorld(true);
    }
  }
}
