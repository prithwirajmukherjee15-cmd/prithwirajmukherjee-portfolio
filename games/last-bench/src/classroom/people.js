// Classroom people: Quaternius Universal Base Characters (CC0) dressed in code
// as an Indian school class. Uniforms are painted into the skin texture and the
// cloth areas are smoothed and inflated a little so they read as fabric.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

const loader = new GLTFLoader();

export async function loadPeopleKit(base) {
  const g = (p) => loader.loadAsync(base + p);
  const [male, female, parted, buzzed, buns, long, beard, clips] = await Promise.all([
    g('male.glb'), g('female.glb'), g('hair-parted.glb'), g('hair-buzzed.glb'), g('hair-buns.glb'), g('hair-long.glb'), g('hair-beard.glb'),
    fetch(base + 'clips.json').then((r) => r.json()),
  ]);
  return {
    bodies: { m: male, f: female },
    hair: { parted, buzzed, buns, long, beard },
    clips: clips.map((c) => THREE.AnimationClip.parse(c)),
    cache: new Map(),
  };
}

// ---------- body analysis (once per gender) ----------
function bodyMesh(root) {
  let best = null;
  root.traverse((o) => { if (o.isSkinnedMesh && (!best || o.geometry.attributes.position.count > best.geometry.attributes.position.count)) best = o; });
  return best;
}
function analyse(kit, g) {
  const key = 'an:' + g;
  if (kit.cache.has(key)) return kit.cache.get(key);
  const scene = kit.bodies[g].scene;
  scene.updateMatrixWorld(true);
  const mesh = bodyMesh(scene);
  const bones = mesh.skeleton.bones;
  const by = Object.fromEntries(bones.map((b) => [b.name, b.getWorldPosition(new THREE.Vector3())]));
  const geo = mesh.geometry, pos = geo.attributes.position, si = geo.attributes.skinIndex, sw = geo.attributes.skinWeight;
  const n = pos.count, dom = new Array(n), P = [];
  for (let i = 0; i < n; i++) {
    let bi = 0, bw = -1;
    for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > bw) { bw = w; bi = si.getComponent(i, k); } }
    dom[i] = bones[bi].name;
    P.push(new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld));
  }
  const a = {
    mesh, dom, P,
    pelvis: by.pelvis.y, knee: (by.calf_l.y), ankle: by.foot_l.y, neck: by.neck_01.y, head: by.Head.y,
    chest: by.spine_03.y, shoulderX: Math.abs(by.upperarm_l.x), by,
  };
  kit.cache.set(key, a);
  return a;
}

// cloth class per vertex: mirrors region() in the outfit shader
const SKIN = 0, CLOTH = 1, SHOES = 2;
const SLEEVE = { shirt: 0.2, kurta: 0.5, teacher: 0.5, saree: 0.13, skirt: 0.2 };
const sleeveOf = (kind, o) => o.sleeve ?? (o.layer ? 0.5 : SLEEVE[kind]);
function classify(a, kind, sleeve, i) {
  const p = a.P[i], ax = Math.abs(p.x);
  if (ax > a.shoulderX - 0.02 && p.y > a.chest - 0.22) return ax - a.shoulderX < sleeve ? CLOTH : SKIN;
  if (kind === 'skirt' && p.y < a.knee + 0.06 && p.y > a.knee - 0.03) return SKIN;
  const vneck = kind === 'teacher' || kind === 'saree' ? 0.06 * (1 - Math.min(1, ax / 0.07)) * (p.z >= 0 ? 1 : 0) : 0;
  if (p.y > a.neck + 0.03 - vneck) return SKIN;
  if (p.y < a.ankle + 0.055) return SHOES;
  return CLOTH;
}

// ---------- geometry: smooth + inflate cloth ----------
function clothGeometry(kit, g, kind, sleeve = SLEEVE[kind]) {
  const key = `geo:${g}:${kind}:${sleeve}`;
  if (kit.cache.has(key)) return kit.cache.get(key);
  const a = analyse(kit, g), src = a.mesh.geometry, geo = src.clone();
  const pos = geo.attributes.position, n = pos.count;
  const cls = Int8Array.from({ length: n }, (_, i) => classify(a, kind, sleeve, i));
  // weld by position so smoothing crosses UV seams
  const keyOf = (i) => `${pos.getX(i).toFixed(4)},${pos.getY(i).toFixed(4)},${pos.getZ(i).toFixed(4)}`;
  const weld = new Map(), id = new Int32Array(n);
  for (let i = 0; i < n; i++) { const k = keyOf(i); if (!weld.has(k)) weld.set(k, weld.size); id[i] = weld.get(k); }
  const m = weld.size, nb = Array.from({ length: m }, () => new Set());
  const idx = geo.index.array;
  for (let t = 0; t < idx.length; t += 3) for (let e = 0; e < 3; e++) { const u = id[idx[t + e]], v = id[idx[t + (e + 1) % 3]]; nb[u].add(v); nb[v].add(u); }
  const P = new Float32Array(m * 3), cloth = new Uint8Array(m);
  for (let i = 0; i < n; i++) { P.set([pos.getX(i), pos.getY(i), pos.getZ(i)], id[i] * 3); if (cls[i] !== SKIN) cloth[id[i]] = cls[i]; }
  const iters = 8, Q = new Float32Array(P.length);
  for (let it = 0; it < iters; it++) {
    Q.set(P);
    for (let v = 0; v < m; v++) {
      if (cloth[v] !== 1) continue;
      let x = 0, y = 0, z = 0, c = 0;
      for (const u of nb[v]) { x += Q[u * 3]; y += Q[u * 3 + 1]; z += Q[u * 3 + 2]; c++; }
      if (!c) continue;
      const l = 0.5;
      P[v * 3] += (x / c - Q[v * 3]) * l; P[v * 3 + 1] += (y / c - Q[v * 3 + 1]) * l; P[v * 3 + 2] += (z / c - Q[v * 3 + 2]) * l;
    }
  }
  for (let i = 0; i < n; i++) pos.setXYZ(i, P[id[i] * 3], P[id[i] * 3 + 1], P[id[i] * 3 + 2]);
  geo.computeVertexNormals();
  // inflate along the smoothed normal (model units are metres)
  const nrm = geo.attributes.normal, push = { 1: 0.012, 2: 0.006 };
  const acc = new Float32Array(m * 3);
  for (let i = 0; i < n; i++) { acc[id[i] * 3] += nrm.getX(i); acc[id[i] * 3 + 1] += nrm.getY(i); acc[id[i] * 3 + 2] += nrm.getZ(i); }
  for (let i = 0; i < n; i++) {
    const v = id[i]; if (!cloth[v]) continue;
    const l = Math.hypot(acc[v * 3], acc[v * 3 + 1], acc[v * 3 + 2]) || 1, s = push[cloth[v]];
    pos.setXYZ(i, P[v * 3] + (acc[v * 3] / l) * s, P[v * 3 + 1] + (acc[v * 3 + 1] / l) * s, P[v * 3 + 2] + (acc[v * 3 + 2] / l) * s);
  }
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  const out = { geo, cls };
  kit.cache.set(key, out);
  return out;
}

// ---------- outfit painting (GPU, in UV space) ----------
// Each fragment of the body's UV layout is classified by its bind-pose (T-pose)
// position, so hems, collars and belts get clean edges.
const KIND = { shirt: 0, kurta: 1, teacher: 2, saree: 3, skirt: 4 };
const outfitVert = /* glsl */ `
  uniform mat4 bindMatrix4;
  varying vec3 vP; varying vec2 vUv;
  void main(){ vUv = uv; vP = (bindMatrix4 * vec4(position,1.0)).xyz; gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0); }`;
const outfitFrag = /* glsl */ `
  uniform sampler2D baseMap; uniform sampler2D baseNormal; uniform int mode; uniform int kind;
  uniform vec3 skinTint, topCol, bottomCol, shoeCol, bandCol, badgeCol, layerCol, stripeCol, socksCol;
  uniform float neckY, shoulderX, chestY, pelvisY, kneeY, ankleY, hasBand, bandBack, hasPocket, sleeve;
  uniform int layer; // 0 none, 1 v-neck sweater, 2 blazer
  float vBottom(){ return layer == 1 ? chestY - 0.03 : pelvisY + 0.13; }
  float layerBottom(){ return layer == 2 ? pelvisY - 0.08 : pelvisY + 0.07; }
  // half-width of the V opening at height y (0 below the V)
  float vHalf(float y){ float top = neckY + 0.03; return 0.075 * clamp((y - vBottom()) / (top - vBottom()), 0.0, 1.0); }
  varying vec3 vP; varying vec2 vUv;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
  // 0 skin, 1 top, 2 bottom, 3 shoes, 4 belt, 5 band, 6 layer (sweater/blazer), 7 socks
  int region(vec3 P, out float edge){
    edge = 1.0;
    float ax = abs(P.x);
    bool arm = ax > shoulderX - 0.02 && P.y > chestY - 0.22;
    if (arm) {
      float s = ax - shoulderX;
      edge = smoothstep(0.0, 0.012, sleeve - s);
      if (s >= sleeve) return 0;
      return layer > 0 ? 6 : 1;
    }
    float vneck = (kind == 2 || kind == 3) ? 0.06 * (1.0 - smoothstep(0.0, 0.07, ax)) * step(0.0, P.z) : 0.0;
    float neckline = neckY + 0.03 - vneck - (kind == 1 ? 0.012 * step(0.0, P.z) : 0.0);
    if (P.y > neckline) return 0;
    edge = smoothstep(0.0, 0.012, neckline - P.y);
    if (P.y < ankleY + 0.055) return 3;
    if (kind == 4 && P.y < kneeY + 0.06) return P.y < kneeY - 0.03 ? 7 : 0;
    if (layer > 0 && P.y > layerBottom() && !(P.z > 0.0 && ax < vHalf(P.y))) return 6;
    float beltY = pelvisY + 0.075;
    if (kind == 4) return P.y > beltY ? 1 : 2;
    if ((kind == 0 || kind == 2) && abs(P.y - beltY) < 0.02) return 4;
    if (kind == 3) {
      if (hasBand > 0.5) {
        float s = P.x * 0.85 + (P.y - chestY);
        if (P.y > pelvisY - 0.05 && (abs(s - 0.06) < 0.075 || (bandBack > 0.5 && P.z < 0.0 && abs(P.x + 0.08) < 0.1))) return 5;
      }
      return P.y > chestY - 0.12 ? 1 : 2;
    }
    if (kind == 1) {
      if (hasBand > 0.5 && P.y > chestY - 0.16 && P.z > 0.0 && abs(abs(P.x) * 1.1 - (neckY - P.y) * 0.75) < 0.045) return 5;
      return P.y > pelvisY - 0.02 ? 1 : 2;
    }
    return P.y > beltY ? 1 : 2;
  }
  void main(){
    vec3 P = vP; float edge;
    int r = region(P, edge);
    vec4 base = texture2D(baseMap, vUv);
    if (mode == 1) {
      vec4 n = texture2D(baseNormal, vUv);
      if (r == 0) { gl_FragColor = n; return; }
      float w = vnoise(vUv * 900.0) - 0.5, f = vnoise(P.xy * vec2(9.0, 22.0)) - 0.5;
      gl_FragColor = vec4(0.5 + w * 0.05 + f * 0.08, 0.5 + w * 0.05, 1.0, 1.0);
      return;
    }
    if (r == 0) {
      float l = dot(base.rgb, vec3(0.299, 0.587, 0.114));
      gl_FragColor = vec4(mix(vec3(l), base.rgb, 0.8) * skinTint * 1.15, 1.0);
      #include <colorspace_fragment>
      return;
    }
    vec3 c = r == 1 ? topCol : r == 2 ? bottomCol : r == 3 ? shoeCol : r == 4 ? vec3(0.02) : r == 6 ? layerCol : r == 7 ? socksCol : bandCol;
    float ax = abs(P.x);
    bool front = P.z > 0.0;
    if (r == 1) {
      // collar and hem shading near the edge
      c *= mix(0.82, 1.0, edge);
      if ((kind == 0 || kind == 2) && front && ax < 0.007 && P.y < neckY) {
        c *= 0.9;
        float b = mod(P.y - pelvisY, 0.075);
        if (abs(b - 0.0375) < 0.004 && ax < 0.004) c = mix(c, vec3(0.85), 0.6);
      }
      if (hasPocket > 0.5 && layer == 0 && front && P.x > 0.045 && P.x < 0.125 && P.y > chestY - 0.01 && P.y < chestY + 0.08) {
        float px = min(P.x - 0.045, 0.125 - P.x), py = P.y - (chestY - 0.01);
        if (px < 0.003 || py < 0.003) c *= 0.85;
        vec2 bq = vec2(P.x - 0.085, P.y - (chestY + 0.035));
        float shield = step(abs(bq.x), 0.022 - max(0.0, -bq.y) * 0.5) * step(abs(bq.y), 0.024);
        c = mix(c, badgeCol, shield);
        float inner = step(abs(bq.x), 0.012 - max(0.0, -bq.y) * 0.5) * step(abs(bq.y), 0.013);
        c = mix(c, vec3(0.85, 0.66, 0.24), inner * 0.9);
      }
    }
    if (r == 6) {
      bool arm = ax > shoulderX - 0.02 && P.y > chestY - 0.22;
      float vh = vHalf(P.y);
      bool vEdge = !arm && front && P.y > vBottom() - 0.012 && ax < vh + 0.014;
      if (layer == 1) {
        // sweater: striped V, hem and cuffs, ribbed knit
        bool hem = !arm && P.y < layerBottom() + 0.035;
        bool cuff = arm && (ax - shoulderX) > sleeve - 0.035;
        if (vEdge || hem || cuff) c = mix(c, stripeCol, step(0.5, fract((P.y + P.x) * 70.0)) * 0.6 + 0.2);
        c *= 0.94 + 0.06 * step(0.5, fract(P.x * 160.0));
      } else {
        // blazer: lapels, buttons and a badge on the left pocket
        if (vEdge) c *= 0.8;
        if (!arm && front && ax < 0.006 && P.y < vBottom() && P.y > layerBottom() + 0.04 && mod(P.y - pelvisY, 0.09) < 0.012) c = vec3(0.75, 0.62, 0.3);
        if (!arm && front && P.x > 0.05 && P.x < 0.13 && P.y > chestY - 0.01 && P.y < chestY + 0.075) {
          vec2 bq = vec2(P.x - 0.09, P.y - (chestY + 0.032));
          float shield = step(abs(bq.x), 0.024 - max(0.0, -bq.y) * 0.5) * step(abs(bq.y), 0.026);
          c = mix(c, badgeCol, shield);
          float inner = step(abs(bq.x), 0.013 - max(0.0, -bq.y) * 0.5) * step(abs(bq.y), 0.014);
          c = mix(c, vec3(0.85, 0.66, 0.24), inner * 0.9);
        }
        if (arm && (ax - shoulderX) > sleeve - 0.03 && (ax - shoulderX) < sleeve - 0.024) c = vec3(0.75, 0.62, 0.3);
      }
    }
    if (r == 2 && kind == 4) {
      // box pleats all round the skirt
      float a = atan(P.z, P.x);
      c *= 0.86 + 0.14 * smoothstep(0.2, 0.8, abs(sin(a * 13.0)));
    }
    if (r == 2 && front && kind != 3 && kind != 4 && P.y < pelvisY - 0.05) {
      // trouser crease down the middle of each leg
      float legX = abs(ax - 0.1);
      c *= 1.0 - 0.12 * (1.0 - smoothstep(0.0, 0.004, legX));
    }
    if (r == 3) c += vec3(0.05) * pow(max(0.0, P.z), 0.5);
    float weave = vnoise(vUv * 1400.0) * 0.08 + vnoise(P.xy * vec2(8.0, 20.0)) * 0.12;
    c *= 0.9 + weave;
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`;
const dilateFrag = /* glsl */ `
  uniform sampler2D src; uniform vec2 px; varying vec2 vUv;
  void main(){
    vec4 c = texture2D(src, vUv);
    if (c.a > 0.5) { gl_FragColor = c; return; }
    vec4 acc = vec4(0.0);
    for (int r = 1; r <= 6; r++) for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.7854; vec4 s = texture2D(src, vUv + vec2(cos(a), sin(a)) * px * float(r));
      if (s.a > 0.5 && acc.a < 0.5) acc = vec4(s.rgb, 1.0);
    }
    gl_FragColor = acc.a > 0.5 ? acc : vec4(0.5, 0.5, 1.0, 1.0);
  }`;

function uvPass(renderer, geo, matrix, uniforms, size, srgb) {
  const rt = new THREE.WebGLRenderTarget(size, size, { depthBuffer: false });
  if (srgb) rt.texture.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.ShaderMaterial({ vertexShader: outfitVert, fragmentShader: outfitFrag, uniforms: { ...uniforms, bindMatrix4: { value: matrix } }, side: THREE.DoubleSide });
  const scene = new THREE.Scene(), cam = new THREE.Camera();
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; scene.add(mesh);
  const prevRT = renderer.getRenderTarget(), prevClear = renderer.getClearAlpha(), prevCol = renderer.getClearColor(new THREE.Color());
  renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear();
  renderer.render(scene, cam);
  // dilate across UV island borders so mipmaps don't bleed
  const out = new THREE.WebGLRenderTarget(size, size, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  if (srgb) out.texture.colorSpace = THREE.SRGBColorSpace;
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: dilateFrag, uniforms: { src: { value: rt.texture }, px: { value: new THREE.Vector2(1 / size, 1 / size) } },
  }));
  const s2 = new THREE.Scene(); s2.add(quad);
  renderer.setRenderTarget(out); renderer.clear(); renderer.render(s2, cam);
  renderer.setRenderTarget(prevRT); renderer.setClearColor(prevCol, prevClear);
  rt.dispose(); mat.dispose(); quad.geometry.dispose(); quad.material.dispose();
  out.texture.flipY = false;
  return out.texture;
}

function outfitTextures(kit, g, kind, o, size) {
  const key = `tex:${g}:${kind}:${JSON.stringify(o)}:${size}`;
  if (kit.cache.has(key)) return kit.cache.get(key);
  const a = analyse(kit, g), src = a.mesh;
  const col = (c) => new THREE.Color(c);
  const u = {
    baseMap: { value: src.material.map }, baseNormal: { value: src.material.normalMap }, kind: { value: KIND[kind] }, mode: { value: 0 },
    skinTint: { value: col(o.skin) }, topCol: { value: col(o.top) }, bottomCol: { value: col(o.bottom) }, shoeCol: { value: col(o.shoes || '#111111') },
    bandCol: { value: col(o.band || o.top) }, badgeCol: { value: col(o.badge || '#1f2f5c') },
    neckY: { value: a.neck }, shoulderX: { value: a.shoulderX }, chestY: { value: a.chest }, pelvisY: { value: a.pelvis }, kneeY: { value: a.knee }, ankleY: { value: a.ankle },
    hasBand: { value: o.band ? 1 : 0 }, bandBack: { value: o.bandBack ? 1 : 0 }, hasPocket: { value: o.pocket ? 1 : 0 },
    sleeve: { value: sleeveOf(kind, o) },
    layer: { value: o.layer === 'sweater' ? 1 : o.layer === 'blazer' ? 2 : 0 }, layerCol: { value: col(o.layerCol || '#1d2a4a') },
    stripeCol: { value: col(o.stripe || '#8a1f2b') }, socksCol: { value: col(o.socks || '#1c2236') },
  };
  const map = uvPass(kit.renderer, src.geometry, src.matrixWorld, u, size, true);
  // the cloth normal map only depends on the body and the cut, so share it
  const nKey = `nrm:${g}:${kind}:${u.sleeve.value}:${size}`;
  if (!kit.cache.has(nKey)) { u.mode.value = 1; kit.cache.set(nKey, uvPass(kit.renderer, src.geometry, src.matrixWorld, u, size, false)); }
  const res = { map, normalMap: kit.cache.get(nKey) };
  kit.cache.set(key, res);
  return res;
}

// ---------- accessories ----------
function attachHair(person, gltf, colour, filter) {
  const src = SkeletonUtils.clone(gltf.scene);
  const bones = person.bones;
  const out = [];
  src.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    let geo = o.geometry;
    if (filter) geo = filter(geo);
    const mesh = new THREE.SkinnedMesh(geo, o.material.clone());
    mesh.material.color = new THREE.Color(colour);
    mesh.material.roughness = 0.55;
    mesh.castShadow = true;
    const skel = new THREE.Skeleton(o.skeleton.bones.map((b) => bones[b.name]), o.skeleton.boneInverses);
    person.armature.add(mesh);
    mesh.bind(skel, o.bindMatrix);
    out.push(mesh);
  });
  return out;
}

function headLocal(person, world) { return person.bones.Head.worldToLocal(world.clone()); }

function addGlasses(person, eyes) {
  const mat = new THREE.MeshStandardMaterial({ color: '#151515', roughness: 0.35, metalness: 0.4 });
  const lens = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.05, transmission: 0.0, transparent: true, opacity: 0.18 });
  const g = new THREE.Group();
  const r = 0.027, gap = Math.max(eyes.sep / 2, 0.031);
  for (const s of [-1, 1]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0026, 6, 28), mat); ring.scale.y = 0.8; ring.position.x = s * gap; g.add(ring);
    const l = new THREE.Mesh(new THREE.CircleGeometry(r, 20), lens); l.scale.y = 0.8; l.position.x = s * gap; g.add(l);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.0025, 0.0025, 0.11), mat); arm.position.set(s * (gap + r), 0.004, -0.055); g.add(arm);
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(gap * 2 - r * 2 + 0.004, 0.0025, 0.0025), mat); bridge.position.y = 0.006; g.add(bridge);
  g.position.copy(eyes.centre).add(new THREE.Vector3(0, 0.003, 0.024));
  person.root.updateMatrixWorld(true);
  const local = headLocal(person, g.position);
  const q = person.bones.Head.getWorldQuaternion(new THREE.Quaternion()).invert();
  g.position.copy(local); g.quaternion.copy(q);
  person.bones.Head.add(g);
}

function addTie(person, a, colour, stripe, length = 1) {
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 256;
  const c = cv.getContext('2d'); c.fillStyle = colour; c.fillRect(0, 0, 64, 256);
  c.strokeStyle = stripe; c.lineWidth = 7;
  for (let y = -64; y < 320; y += 30) { c.beginPath(); c.moveTo(0, y); c.lineTo(64, y + 40); c.stroke(); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const shape = new THREE.Shape();
  shape.moveTo(-0.012, 0); shape.lineTo(0.012, 0); shape.lineTo(0.008, -0.03); shape.lineTo(0.026, -0.3); shape.lineTo(0, -0.33); shape.lineTo(-0.026, -0.3); shape.lineTo(-0.008, -0.03); shape.closePath();
  const geo = new THREE.ShapeGeometry(shape);
  const uv = geo.attributes.uv, p = geo.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / 0.06 + 0.5, 1 + p.getY(i) / 0.33);
  const tie = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, side: THREE.DoubleSide }));
  tie.castShadow = true;
  // place at the collar, just in front of the chest surface
  let zf = 0;
  const top = new THREE.Vector3(0, a.neck - 0.005, 0);
  for (const P of a.P) if (Math.abs(P.x) < 0.03 && P.y > a.chest - 0.12 && P.y < a.neck) zf = Math.max(zf, P.z);
  top.z = zf + 0.03;
  person.root.updateMatrixWorld(true);
  const bone = person.bones.spine_03;
  tie.position.copy(bone.worldToLocal(top.clone()));
  tie.quaternion.copy(bone.getWorldQuaternion(new THREE.Quaternion()).invert());
  tie.rotateX(0.1);
  tie.scale.y = length;
  bone.add(tie);
}

function addBindi(person, eyes) {
  const b = new THREE.Mesh(new THREE.CircleGeometry(0.0035, 16), new THREE.MeshStandardMaterial({ color: '#b3122a', roughness: 0.4 }));
  const w = eyes.centre.clone().add(new THREE.Vector3(0, 0.032, 0.03));
  person.root.updateMatrixWorld(true);
  b.position.copy(headLocal(person, w));
  b.quaternion.copy(person.bones.Head.getWorldQuaternion(new THREE.Quaternion()).invert());
  person.bones.Head.add(b);
}

// a long saree skirt (pleated cone) that hangs from the pelvis
function addSkirt(person, a, colour, border, bottom, flare) {
  const pts = [];
  const top = a.pelvis + 0.1, h = top - bottom;
  for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector2(0.175 + t * t * (flare - 0.175) + Math.sin(t * Math.PI) * 0.03, top - t * h)); }
  const geo = new THREE.LatheGeometry(pts, 40);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const ang = Math.atan2(p.getZ(i), p.getX(i)); const r = 1 + 0.03 * Math.sin(ang * 14) * ((top - p.getY(i)) / h); p.setX(i, p.getX(i) * r); p.setZ(i, p.getZ(i) * r * 0.92); }
  geo.computeVertexNormals();
  const cv = document.createElement('canvas'); cv.width = 16; cv.height = 256;
  const c = cv.getContext('2d'); c.fillStyle = colour; c.fillRect(0, 0, 16, 256); if (border) { c.fillStyle = border; c.fillRect(0, 0, 16, 18); } c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(0, 250, 16, 6);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const skirt = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, side: THREE.DoubleSide }));
  skirt.castShadow = true;
  person.root.updateMatrixWorld(true);
  const bone = person.bones.pelvis;
  skirt.position.copy(bone.worldToLocal(new THREE.Vector3(0, 0, -0.01)));
  skirt.quaternion.copy(bone.getWorldQuaternion(new THREE.Quaternion()).invert());
  bone.add(skirt);
  (person.skirts ||= []).push(skirt);
}

// attach a rigid mesh to the head, placed in bind-pose world space
function onHead(person, mesh, worldPos) {
  person.root.updateMatrixWorld(true);
  const head = person.bones.Head;
  mesh.position.copy(head.worldToLocal(worldPos.clone()));
  mesh.quaternion.copy(head.getWorldQuaternion(new THREE.Quaternion()).invert());
  mesh.castShadow = true;
  head.add(mesh);
  return mesh;
}

function clothTex(colour, fold) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const c = cv.getContext('2d'); c.fillStyle = colour; c.fillRect(0, 0, 128, 128);
  c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 3;
  for (let i = -128; i < 256; i += fold) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + 70, 128); c.stroke(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// a Sikh boy's turban: wrapped layers over the crown, a little peaked at the front
function addTurban(person, eyes, colour) {
  const mat = new THREE.MeshStandardMaterial({ map: clothTex(colour, 18), roughness: 0.85 });
  const g = new THREE.Group();
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.105, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.6), mat);
  crown.scale.set(0.98, 0.95, 1.14); g.add(crown);
  for (const [rx, y, s] of [[0.32, -0.012, 1.0], [-0.22, 0.004, 0.97]]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.02, 10, 36), mat);
    band.rotation.x = Math.PI / 2 + rx; band.position.y = y; band.scale.set(s, 1.14 * s, 1); g.add(band);
  }
  onHead(person, g, eyes.centre.clone().add(new THREE.Vector3(0, 0.05, -0.05)));
}

// a hijab: a hood with the face left open, falling onto the shoulders
function addHijab(person, eyes, colour) {
  const mat = new THREE.MeshStandardMaterial({ color: colour, roughness: 0.9, side: THREE.DoubleSide });
  const hood = new THREE.SphereGeometry(0.112, 32, 24);
  const p = hood.attributes.position, idx = hood.index.array, keep = [];
  for (let t = 0; t < idx.length; t += 3) {
    let open = true;
    for (let e = 0; e < 3; e++) { const i = idx[t + e]; const z = p.getZ(i), y = p.getY(i), x = p.getX(i); if (!(z > 0.045 && y < 0.06 && y > -0.1 && Math.abs(x) < 0.07)) open = false; }
    if (!open) keep.push(idx[t], idx[t + 1], idx[t + 2]);
  }
  hood.setIndex(keep);
  const g = new THREE.Group();
  const h = new THREE.Mesh(hood, mat); h.scale.set(0.96, 1.08, 1.08); g.add(h);
  const pts = [];
  for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new THREE.Vector2(0.085 + t * t * 0.12, -0.08 - t * 0.2)); }
  const drape = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), mat); drape.scale.z = 0.85; g.add(drape);
  onHead(person, g, eyes.centre.clone().add(new THREE.Vector3(0, 0.025, -0.045)));
}

// two plaits hanging over the shoulders, tied with ribbons
function addPlaits(person, eyes, ribbon) {
  const hair = new THREE.MeshStandardMaterial({ color: '#120d0a', roughness: 0.5 });
  const rib = new THREE.MeshStandardMaterial({ color: ribbon, roughness: 0.6 });
  for (const s of [-1, 1]) {
    const g = new THREE.Group();
    for (let k = 0; k < 9; k++) {
      const r = 0.017 - k * 0.0008;
      const b = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), hair);
      b.scale.set(1, 1.35, 0.85); b.position.set(s * k * 0.0035, -k * 0.03, k * 0.006); b.rotation.z = (k % 2 ? 0.35 : -0.35);
      g.add(b);
    }
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.006, 6, 14), rib);
    bow.position.set(s * 0.03, -0.27, 0.05); g.add(bow);
    onHead(person, g, eyes.centre.clone().add(new THREE.Vector3(s * 0.075, -0.05, -0.05)));
  }
}

function eyeInfo(root) {
  let eyes = null;
  root.traverse((o) => { if (o.isSkinnedMesh && /eye/i.test(o.material.name) && !eyes) eyes = o; });
  const box = new THREE.Box3().setFromBufferAttribute(eyes.geometry.attributes.position);
  box.applyMatrix4(eyes.matrixWorld);
  return { centre: box.getCenter(new THREE.Vector3()), sep: (box.max.x - box.min.x) * 0.55 };
}

// ---------- person ----------
export function makePerson(kit, spec) {
  const g = spec.body || 'm';
  const kind = spec.kind || 'shirt'; // shirt | kurta | teacher | saree
  const a = analyse(kit, g);
  const root = SkeletonUtils.clone(kit.bodies[g].scene);
  const bones = {}; let armature = null;
  root.traverse((o) => { if (o.isBone) bones[o.name] = o; if (o.name === 'Armature') armature = o; });
  const person = { root, bones, armature: armature || root, spec };
  const eyes = eyeInfo(root);
  const size = spec.texSize || 1024;
  const body = bodyMesh(root);
  const { geo } = clothGeometry(kit, g, kind === 'saree' ? 'kurta' : kind, sleeveOf(kind === 'saree' ? 'kurta' : kind, spec.outfit));
  body.geometry = geo;
  const outfit = outfitTextures(kit, g, kind, spec.outfit, size);
  body.material = new THREE.MeshStandardMaterial({ map: outfit.map, normalMap: outfit.normalMap, roughness: 0.78, metalness: 0 });
  body.castShadow = true; body.receiveShadow = true;
  root.traverse((o) => {
    if (!o.isSkinnedMesh || o === body) return;
    o.castShadow = true;
    if (/hair/i.test(o.material.name)) { o.material = o.material.clone(); o.material.color = new THREE.Color('#141010'); }
  });
  for (const h of spec.hair || []) attachHair(person, kit.hair[h], spec.hairColour || '#17110d', h === 'beard' && spec.moustacheOnly ? moustacheFilter(eyes) : null);
  if (spec.glasses) addGlasses(person, eyes);
  if (spec.tie) addTie(person, a, spec.tie[0], spec.tie[1], spec.outfit.layer === 'sweater' ? 0.42 : spec.outfit.layer === 'blazer' ? 0.7 : 1);
  if (spec.bindi) addBindi(person, eyes);
  if (spec.turban) addTurban(person, eyes, spec.turban);
  if (spec.hijab) addHijab(person, eyes, spec.hijab);
  if (spec.plaits) addPlaits(person, eyes, spec.plaits);
  if (kind === 'saree') addSkirt(person, a, spec.outfit.bottom, spec.outfit.band || '#c9a227', 0, 0.26);
  if (kind === 'kurta') addSkirt(person, a, spec.outfit.top, null, a.knee - 0.02, 0.27);
  if (spec.headScale) bones.Head.scale.setScalar(spec.headScale);
  root.scale.setScalar(spec.scale || 1);

  const mixer = new THREE.AnimationMixer(root);
  const actions = {};
  let current = null;
  person.mixer = mixer;
  person.play = (name, opt = {}) => {
    const clip = kit.clips.find((c) => c.name === name);
    if (!clip) return null;
    const act = actions[name] || (actions[name] = mixer.clipAction(clip));
    act.reset();
    act.setLoop(opt.once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
    act.clampWhenFinished = !!opt.once;
    act.timeScale = opt.speed || 1;
    if (opt.offset) act.time = opt.offset * clip.duration;
    act.enabled = true; act.setEffectiveWeight(1);
    if (current && current !== act) act.crossFadeFrom(current, opt.fade ?? 0.35, true);
    act.play();
    current = act;
    return act;
  };
  person.update = (dt) => mixer.update(dt);
  return person;
}

// keep only the moustache part of the beard mesh: triangles above the upper lip
function moustacheFilter(eyes) {
  return (geo) => {
    const g = geo.clone(), p = g.attributes.position, idx = g.index.array, keep = [];
    const lip = eyes.centre.y - 0.058, low = eyes.centre.y - 0.08;
    for (let t = 0; t < idx.length; t += 3) {
      let ok = true, zmax = -1;
      for (let e = 0; e < 3; e++) { const i = idx[t + e]; const y = p.getY(i), x = p.getX(i), z = p.getZ(i); if (y < low || y > lip || Math.abs(x) > 0.04) ok = false; zmax = Math.max(zmax, z); }
      if (ok) keep.push(idx[t], idx[t + 1], idx[t + 2]);
    }
    g.setIndex(keep);
    return g;
  };
}
