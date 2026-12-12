// The back-benchers crowding round the fight: real photo cut-outs of the
// class (one AI-generated group photo, cut out per student) given depth from a
// depth map so they have relief and parallax, and animated in the vertex
// shader: breathing, weight shifts, nods, hops when someone wins, leaning in.
import * as THREE from 'three';

export const VERT = /* glsl */`
uniform sampler2D depthMap;
uniform float relief, time, phase, hop, lean, nod, calm, w, h;
varying vec2 vUv;
varying float vShade;
void main() {
  vUv = uv;
  vec3 p = position;                       // plane: x in [-w/2,w/2], y in [0,h]
  float yr = clamp(p.y / h, 0.0, 1.0);
  float d = texture2D(depthMap, uv).r;
  p.z += (d - 0.55) * relief;
  float t = time + phase;
  float live = 1.0 - 0.75 * calm;
  // breathing: chest rises a touch
  p.y += sin(t * 1.5) * 0.5 * smoothstep(0.45, 0.8, yr) * live;
  // weight shift from the feet up
  p.x += sin(t * 0.55) * 1.3 * pow(yr, 1.6) * live;
  // nod / head tilt
  float head = smoothstep(0.82, 0.9, yr);
  p.x += sin(t * 0.9 + 1.3) * 0.7 * head * live + nod * 2.5 * head;
  p.y -= abs(nod) * 1.2 * head;
  // lean towards the desk (bend from the hips)
  p.z += lean * 22.0 * smoothstep(0.35, 1.0, yr) * smoothstep(0.35, 1.0, yr);
  p.y -= lean * 4.0 * smoothstep(0.5, 1.0, yr);
  // hop: lift and a little stretch
  p.y += hop * (6.0 + 2.0 * yr);
  vShade = 0.92 + 0.08 * yr;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

export const FRAG = /* glsl */`
uniform sampler2D map;
uniform vec3 tint;
varying vec2 vUv;
varying float vShade;
void main() {
  vec4 c = texture2D(map, vUv);
  if (c.a < 0.5) discard;
  gl_FragColor = vec4(c.rgb * tint * vShade, 1.0);
  #include <colorspace_fragment>
}`;

// where the photo students stand, relative to the fight desk (cm, desk top
// is y=0, the player looks from +z): an arc behind the desk and two at the
// ends. `who` indexes the cut-outs; neighbours from the photo stay together.
const SPOTS = [
  { who: 's7', x: -82, z: -58 },
  { who: 's8', x: -46, z: -50 },
  { who: 's5', x: -8, z: -66 },
  { who: 's3', x: 30, z: -55 },
  { who: 's10', x: 64, z: -60 },
  { who: 's1', x: -96, z: 6 },
  { who: 's11', x: 98, z: 4 },
];
const SPOTS_LOW = SPOTS.filter((_, i) => i % 2 === 0);

export class Crowd {
  constructor(stage, floorY, base) {
    this.stage = stage;
    this.floorY = floorY;
    this.base = base;
    this.kids = [];
    this.group = new THREE.Group();
    this.group.name = 'crowd';
    stage.room.add(this.group);
    this.time = 0;
    this.calm = 0;
  }

  async load(low) {
    const meta = await (await fetch(this.base + 'crowd/crowd.json')).json();
    const loader = new THREE.TextureLoader();
    const tex = url => new Promise((res, rej) => loader.load(url, res, undefined, rej));
    const spots = low ? SPOTS_LOW : SPOTS;
    const shadowTex = this.shadowTexture();
    await Promise.all(spots.map(async (s, i) => {
      const m = meta[s.who];
      const [map, depth] = await Promise.all([tex(this.base + 'crowd/' + m.img), tex(this.base + 'crowd/' + m.depth)]);
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 4;
      depth.colorSpace = THREE.NoColorSpace;
      const h = m.heightCm, w = h * m.w / m.h;
      const geo = new THREE.PlaneGeometry(w, h, low ? 24 : 48, low ? 48 : 112);
      geo.translate(0, h / 2, 0);
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide,
        uniforms: {
          map: { value: map }, depthMap: { value: depth }, relief: { value: h * 0.11 },
          time: { value: 0 }, phase: { value: i * 1.7 }, hop: { value: 0 }, lean: { value: 0 }, nod: { value: 0 },
          calm: { value: 0 }, w: { value: w }, h: { value: h }, tint: { value: new THREE.Color(1.0, 0.95, 0.88) },
        },
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      const root = new THREE.Group();
      root.position.set(s.x, this.floorY, s.z);
      root.add(mesh);
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.1, w * 0.55), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.55 }));
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = 0.4;
      root.add(sh);
      this.group.add(root);
      this.kids.push({ root, mesh, u: mat.uniforms, home: Math.atan2(-s.x, -s.z), hopT: 0, hopV: 0, lean: 0, leanTo: 0, nod: 0, nodTo: 0 });
    }));
  }

  shadowTexture() {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 2, 32, 32, 32);
    r.addColorStop(0, 'rgba(0,0,0,0.75)'); r.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }

  // ---- reactions
  cheer(strength = 1) {
    for (const k of this.kids) if (Math.random() < 0.55 + 0.4 * strength) k.hopQueue = Math.random() * 0.35;
  }
  gasp() { for (const k of this.kids) { k.leanTo = 0.5 + Math.random() * 0.4; k.leanHold = 1.2 + Math.random(); } }
  leanIn() { for (const k of this.kids) if (Math.random() < 0.6) { k.leanTo = 0.3 + Math.random() * 0.3; k.leanHold = 0.9; } }
  shakeHeads() { for (const k of this.kids) if (Math.random() < 0.5) k.shake = 1.2; }
  setCalm(on) { this.calm = on ? 1 : 0; }
  setVisible(v) { this.group.visible = v; }

  update(dt, camera) {
    this.time += dt;
    const cam = camera.position;
    for (const k of this.kids) {
      const u = k.u;
      u.time.value = this.time;
      u.calm.value += (this.calm - u.calm.value) * Math.min(1, dt * 3);
      // hop: a little ballistic jump, sometimes twice
      if (k.hopQueue !== undefined) {
        k.hopQueue -= dt;
        if (k.hopQueue <= 0) { k.hopV = 1.9 + Math.random() * 0.5; k.hopQueue = undefined; k.hops = (k.hops || 0) + 1; }
      }
      if (k.hopV || k.hopT > 0) {
        k.hopT += k.hopV * dt;
        k.hopV -= 9 * dt;
        if (k.hopT <= 0) { k.hopT = 0; k.hopV = 0; if (k.hops < 2 && Math.random() < 0.5) k.hopQueue = 0.05; else k.hops = 0; }
      }
      u.hop.value = k.hopT;
      if (k.leanHold > 0) { k.leanHold -= dt; if (k.leanHold <= 0) k.leanTo = 0; }
      k.lean += (k.leanTo - k.lean) * Math.min(1, dt * 4);
      u.lean.value = k.lean;
      if (k.shake > 0) { k.shake -= dt; u.nod.value = Math.sin(k.shake * 18) * 0.6 * Math.min(1, k.shake); } else u.nod.value *= 0.9;
      // turn to face the camera, but only so far from where they stand
      const want = Math.atan2(cam.x - k.root.position.x, cam.z - k.root.position.z);
      const d = Math.atan2(Math.sin(want - k.home), Math.cos(want - k.home));
      const yaw = k.home + Math.max(-0.6, Math.min(0.6, d));
      k.root.rotation.y += (yaw - k.root.rotation.y) * Math.min(1, dt * 2.5);
      // hide anyone the camera is inside
      const dx = cam.x - k.root.position.x, dz = cam.z - k.root.position.z;
      k.root.visible = dx * dx + dz * dz > 30 * 30 || cam.y > this.floorY + 200;
    }
  }
}
