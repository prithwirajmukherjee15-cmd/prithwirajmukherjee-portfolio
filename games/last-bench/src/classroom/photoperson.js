// A teacher made from a full-length photo cut-out instead of a rigged mesh.
// It keeps the small part of the person API the classroom uses (root, play,
// update, bones.hand_r, spec.scale) so the lecture script drives it the same
// way. The picture always faces the class; root.rotation.y still says where
// the teacher is "looking", which the game uses to decide if they're watching.
// Moods are vertex-shader motion: talking nods, walking bobs, a head shake for
// "no", a lean for writing on the board and a wind-up for throwing chalk.
import * as THREE from 'three';
import { VERT, FRAG } from './crowd.js';

export async function loadPhotoPerson(base, id, camera) {
  const meta = (await (await fetch(base + 'crowd/crowd.json')).json())[id];
  if (!meta) return null;
  const loader = new THREE.TextureLoader();
  const tex = url => new Promise((res, rej) => loader.load(url, res, undefined, rej));
  const [map, depth] = await Promise.all([tex(base + 'crowd/' + meta.img), tex(base + 'crowd/' + meta.depth)]);
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  depth.colorSpace = THREE.NoColorSpace;
  return new PhotoPerson(meta, map, depth, camera);
}

class PhotoPerson {
  constructor(meta, map, depth, camera) {
    const h = meta.heightCm, w = h * meta.w / meta.h;
    this.camera = camera;
    this.spec = { scale: 1, photo: true };
    this.root = new THREE.Group();
    this.pivot = new THREE.Group();          // undoes root yaw, then turns to the camera
    this.root.add(this.pivot);
    const geo = new THREE.PlaneGeometry(w, h, 40, 120);
    geo.translate(0, h / 2, 0);
    this.u = {
      map: { value: map }, depthMap: { value: depth }, relief: { value: h * 0.1 },
      time: { value: 0 }, phase: { value: Math.random() * 6 }, hop: { value: 0 }, lean: { value: 0 }, nod: { value: 0 },
      calm: { value: 0.4 }, w: { value: w }, h: { value: h }, tint: { value: new THREE.Color(1.0, 0.96, 0.9) },
    };
    this.mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: this.u, side: THREE.DoubleSide }));
    this.mesh.frustumCulled = false;
    this.pivot.add(this.mesh);
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 2, 32, 32, 32);
    r.addColorStop(0, 'rgba(0,0,0,0.7)'); r.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
    const st = new THREE.CanvasTexture(c); st.colorSpace = THREE.SRGBColorSpace;
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.2, w * 0.6), new THREE.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false, opacity: 0.5 }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = 0.4;
    this.root.add(sh);
    // where the chalk leaves the hand (right hand, at the side of the body)
    this.bones = { hand_r: new THREE.Object3D() };
    this.bones.hand_r.position.set(-w * 0.32, h * 0.62, 6);
    this.pivot.add(this.bones.hand_r);
    this.state = 'idle'; this.t = 0; this.once = null;
    this.lean = 0; this.nod = 0; this.bob = 0; this.yaw = 0;
  }

  play(name, opts = {}) {
    const n = name.toLowerCase();
    const st = n.includes('walk') ? 'walk' : n.includes('talk') ? 'talk' : n.includes('_no') ? 'no'
      : n.includes('throw') || n.includes('shoot') ? 'throw' : n.includes('interact') ? 'write' : 'idle';
    if (opts.once) { this.once = { st, t: 0, dur: st === 'throw' ? 0.9 : 0.8, prev: this.state }; return; }
    this.state = st;
  }

  update(dt) {
    this.t += dt;
    const u = this.u, t = this.t;
    u.time.value = t;
    let st = this.state;
    if (this.once) { this.once.t += dt; st = this.once.st; if (this.once.t >= this.once.dur) this.once = null; }
    let lean = 0, nod = 0, bob = 0;
    if (st === 'talk') nod = Math.sin(t * 5.3) * 0.18 + Math.sin(t * 2.1) * 0.12;
    else if (st === 'no') nod = Math.sin(t * 13) * 0.55;
    else if (st === 'walk') bob = Math.abs(Math.sin(t * 6.2)) * 0.022;
    else if (st === 'write') lean = 0.12 + Math.sin(t * 3) * 0.03;
    else if (st === 'throw') { const k = this.once ? this.once.t / this.once.dur : 1; lean = k < 0.5 ? -0.25 * (k / 0.5) : 0.45 * Math.sin((k - 0.5) / 0.5 * Math.PI); }
    this.lean += (lean - this.lean) * Math.min(1, dt * 8);
    this.nod += (nod - this.nod) * Math.min(1, dt * 12);
    u.lean.value = this.lean; u.nod.value = this.nod; u.hop.value = bob;
    u.calm.value = st === 'walk' ? 0.9 : 0.35;
    // face the camera, whatever way the teacher is "looking"
    const cam = this.camera.position, p = this.root.position;
    const want = Math.atan2(cam.x - p.x, cam.z - p.z);
    const yaw = Math.max(-0.9, Math.min(0.9, want));
    this.yaw += (yaw - this.yaw) * Math.min(1, dt * 4);
    this.pivot.rotation.y = this.yaw - this.root.rotation.y;
  }
}
