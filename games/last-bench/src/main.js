import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import './style.css';
import { Classroom } from './classroom/classroom.js';
let LB = null;
const lbHook = (n, ...a) => { try { LB && LB.ready !== undefined && LB[n] && LB[n](...a); } catch (err) { console.warn('classroom', n, err); } };
function Ru(e) {
  let t = new Uint8Array(512),
    n = new Uint8Array(256),
    r = e >>> 0 || 1,
    i = () => (r = (r * 1664525 + 0x3c6ef35f) >>> 0) / 4294967296;
  for (let e = 0; e < 256; e++) n[e] = e;
  for (let e = 255; e > 0; e--) {
    let t = (i() * (e + 1)) | 0;
    [n[e], n[t]] = [n[t], n[e]];
  }
  for (let e = 0; e < 512; e++) t[e] = n[e & 255];
  let a = new Float32Array(256);
  for (let e = 0; e < 256; e++) a[e] = i() * 2 - 1;
  let o = (e) => e * e * e * (e * (e * 6 - 15) + 10);
  function s(e, n) {
    let r = Math.floor(e),
      i = Math.floor(n),
      s = e - r,
      c = n - i,
      l = r & 255,
      u = i & 255,
      d = a[t[l + t[u]]],
      f = a[t[l + 1 + t[u]]],
      p = a[t[l + t[u + 1]]],
      m = a[t[l + 1 + t[u + 1]]],
      h = o(s),
      g = o(c);
    return d + (f - d) * h + (p + (m - p) * h - (d + (f - d) * h)) * g;
  }
  function c(e, t, n) {
    let r = 0,
      i = 0.5,
      a = 1;
    for (let o = 0; o < n; o++)
      ((r += i * s(e * a, t * a)), (a *= 2.03), (i *= 0.5));
    return r;
  }
  return { n2: s, fbm: c, rnd: i };
}
function zu(e) {
  return Ru(e).rnd;
}
var Bu = [
  [
    [150, 92, 52],
    [86, 48, 24],
    [1, 0.92, 0.8],
  ],
  [
    [168, 118, 74],
    [104, 66, 36],
    [1, 0.95, 0.86],
  ],
  [
    [128, 80, 48],
    [66, 38, 22],
    [1, 0.9, 0.78],
  ],
  [
    [140, 96, 62],
    [80, 52, 32],
    [0.98, 0.94, 0.88],
  ],
];
function Vu(e, n) {
  let r = e.W,
    i = e.H,
    a = Math.min(n || 2048, 2048),
    o = Math.round((a * i) / r),
    s = a / r,
    c = Ru(e.seed * 7919 + 13),
    l = c.rnd,
    u = Bu[e.tone || 0],
    d = new Float32Array(a * o * 3),
    f = new Float32Array(a * o),
    p = new Float32Array(a * o),
    m = Array.from({ length: 3 }, () => [
      l() * 100,
      l() * 100,
      0.85 + l() * 0.3,
      l() * 0.4 - 0.2,
    ]);
  for (let e = 0; e < o; e++) {
    let t = e / s,
      n = Math.min(2, Math.floor((e / o) * 3)),
      [r, l, h, g] = m[n],
      _ = t - (n * i) / 3;
    for (let t = 0; t < a; t++) {
      let n = t / s,
        i = c.fbm(n * 0.012 + r, _ * 0.08 + l, 4) * 4,
        o = _ * 0.9 + i + Math.sin(n * 0.02 + r) * 0.5 + n * g * 0.015,
        m = o - Math.floor(o),
        v = Math.max(0, Math.sin(m * Math.PI)) ** 4,
        y = c.n2(n * 2.2 + r, _ * 2.4) * 0.5 + c.n2(n * 7 + l, _ * 6) * 0.3,
        b = c.fbm(n * 0.03 + l, _ * 1.6 + r, 3),
        x = c.n2(n * 1.2, _ * 22 + r),
        S = 0.42 + v * 0.3 + y * 0.14 + b * 0.35 + (x > 0.55 ? 0.08 : 0);
      S = Math.max(0, Math.min(1, S));
      let C = e * a + t,
        w = u[0],
        T = u[1];
      ((d[C * 3] = (w[0] + (T[0] - w[0]) * S) * h),
        (d[C * 3 + 1] = (w[1] + (T[1] - w[1]) * S) * h),
        (d[C * 3 + 2] = (w[2] + (T[2] - w[2]) * S) * h),
        (f[C] = -v * 0.25 + y * 0.08 + (x > 0.6 ? -0.25 : 0)),
        (p[C] = 0.3 + y * 0.05));
    }
  }
  for (let e = 0; e < o; e++)
    for (let t = 0; t < a; t++) {
      let n = t / a,
        r = e / o,
        i = e * a + t,
        s =
          Math.max(0, 1 - Math.hypot((n - 0.28) * 1.6, (r - 0.72) * 1.4)) +
          Math.max(0, 1 - Math.hypot((n - 0.72) * 1.6, (r - 0.72) * 1.4)),
        l = c.fbm(t * 0.01, e * 0.01, 3),
        u = Math.max(0, Math.min(1, s * 0.7 + l * 0.6));
      ((d[i * 3] += u * 14),
        (d[i * 3 + 1] += u * 12),
        (d[i * 3 + 2] += u * 10),
        (p[i] += u * 0.28));
      let f = Math.min(n, r, 1 - n, 1 - r);
      if (f < 0.04) {
        let e = 1 - f / 0.04;
        ((d[i * 3] *= 1 - e * 0.25),
          (d[i * 3 + 1] *= 1 - e * 0.27),
          (d[i * 3 + 2] *= 1 - e * 0.3),
          (p[i] += e * 0.1));
      }
    }
  for (let e = 1; e < 3; e++) {
    let t = Math.round((e * o) / 3);
    for (let e = -2; e <= 2; e++) {
      let n = t + e;
      if (n < 0 || n >= o) continue;
      let r = 1 - Math.abs(e) / 3;
      for (let e = 0; e < a; e++) {
        let t = n * a + e;
        ((f[t] -= r * 1.2),
          (d[t * 3] *= 1 - r * 0.5),
          (d[t * 3 + 1] *= 1 - r * 0.5),
          (d[t * 3 + 2] *= 1 - r * 0.5),
          (p[t] += r * 0.2));
      }
    }
  }
  let h = (e, t, n, r, i) => {
    let s = Math.ceil(n),
      c = e,
      u = t,
      m = r;
    for (let e = 0; e < s; e++) {
      ((m += (l() - 0.5) * 0.04), (c += Math.cos(m)), (u += Math.sin(m)));
      let e = c | 0,
        t = u | 0;
      if (e < 1 || t < 1 || e >= a - 1 || t >= o - 1) break;
      let n = t * a + e;
      ((f[n] -= i),
        (p[n] = Math.min(0.9, p[n] + 0.25)),
        (d[n * 3] += 18 * i),
        (d[n * 3 + 1] += 16 * i),
        (d[n * 3 + 2] += 12 * i));
    }
  };
  for (let e = 0; e < 160; e++)
    h(l() * a, l() * o, 20 + l() * 220, l() * Math.PI * 2, 0.3 + l() * 0.6);
  let g = (e) => {
      let t = document.createElement(`canvas`);
      ((t.width = a), (t.height = o));
      let n = t.getContext(`2d`),
        r = n.createImageData(a, o);
      return (e(r.data), n.putImageData(r, 0, 0), t);
    },
    _ = g((e) => {
      for (let t = 0; t < a * o; t++)
        ((e[t * 4] = Math.min(255, d[t * 3] * u[2][0])),
          (e[t * 4 + 1] = Math.min(255, d[t * 3 + 1] * u[2][1])),
          (e[t * 4 + 2] = Math.min(255, d[t * 3 + 2] * u[2][2])),
          (e[t * 4 + 3] = 255));
    }),
    v = document.createElement(`canvas`);
  ((v.width = a), (v.height = o));
  let y = v.getContext(`2d`);
  ((y.fillStyle = `#000`), y.fillRect(0, 0, a, o));
  let b = _.getContext(`2d`),
    x = g((e) => {
      for (let t = 0; t < a * o; t++) {
        let n = Math.min(255, p[t] * 255);
        ((e[t * 4] = n),
          (e[t * 4 + 1] = n),
          (e[t * 4 + 2] = n),
          (e[t * 4 + 3] = 255));
      }
    }),
    S = x.getContext(`2d`),
    C = (e, t, n, r, i) => {
      for (let [a, o, c, l] of [
        [b, `rgba(40,20,8,0.55)`, 0.09, 1],
        [y, `#fff`, 0.12, 1],
      ])
        (a.save(),
          a.translate(t * s, n * s),
          a.rotate(i),
          (a.font = `${r * s}px Kalam, "Patrick Hand", cursive`),
          (a.textAlign = `center`),
          (a.textBaseline = `middle`),
          (a.lineWidth = c * s),
          (a.strokeStyle = o),
          (a.globalAlpha = l),
          (a.lineJoin = `round`),
          a.strokeText(e, 0, 0),
          a.restore());
      (b.save(),
        b.translate(t * s + 1, n * s + 1),
        b.rotate(i),
        (b.font = `${r * s}px Kalam, cursive`),
        (b.textAlign = `center`),
        (b.textBaseline = `middle`),
        (b.lineWidth = 0.03 * s),
        (b.strokeStyle = `rgba(210,160,110,0.35)`),
        b.strokeText(e, 0, 0),
        b.restore(),
        S.save(),
        S.translate(t * s, n * s),
        S.rotate(i),
        (S.font = `${r * s}px Kalam, cursive`),
        (S.textAlign = `center`),
        (S.textBaseline = `middle`),
        (S.lineWidth = 0.12 * s),
        (S.strokeStyle = `#e6e6e6`),
        S.strokeText(e, 0, 0),
        S.restore());
    },
    w = (e, t, n) => {
      (b.save(),
        (b.strokeStyle = t),
        (b.lineWidth = n * s),
        (b.lineCap = `round`),
        (b.lineJoin = `round`),
        (b.globalAlpha = 0.55),
        b.beginPath(),
        e.forEach(([e, t], n) =>
          n ? b.lineTo(e * s, t * s) : b.moveTo(e * s, t * s),
        ),
        b.stroke(),
        b.restore(),
        S.save(),
        (S.strokeStyle = `#555`),
        (S.lineWidth = n * s),
        (S.globalAlpha = 0.5),
        S.beginPath(),
        e.forEach(([e, t], n) =>
          n ? S.lineTo(e * s, t * s) : S.moveTo(e * s, t * s),
        ),
        S.stroke(),
        S.restore());
    },
    T = [
      `R + P`,
      `BUNTY`,
      `Roll No. 23`,
      `8-B`,
      `EXAM KAB HAI`,
      `SACHIN 100*`,
      `BOARDS 2027`,
      `A ♥ S`,
    ],
    E = [
      [0.12, 0.2],
      [0.82, 0.82],
      [0.86, 0.18],
      [0.18, 0.86],
      [0.56, 0.12],
      [0.45, 0.9],
      [0.07, 0.52],
      [0.93, 0.5],
    ];
  T.forEach((e, t) => {
    let [n, a] = E[t];
    C(e, n * r, a * i, 1.6 + l() * 1.4, (l() - 0.5) * 0.6);
  });
  for (let e = 0; e < 3; e++) {
    let e = (0.15 + l() * 0.7) * r,
      t = (0.15 + l() * 0.7) * i,
      n = 1.2 + l() * 2.5;
    ((y.strokeStyle = `#999`),
      (y.lineWidth = 0.05 * s),
      y.beginPath(),
      y.arc(e * s, t * s, n * s, 0, Math.PI * (1.2 + l())),
      y.stroke(),
      (b.strokeStyle = `rgba(220,175,125,0.4)`),
      (b.lineWidth = 0.04 * s),
      b.beginPath(),
      b.arc(e * s, t * s, n * s, 0, Math.PI * (1.2 + l())),
      b.stroke(),
      (y.fillStyle = `#fff`),
      y.beginPath(),
      y.arc(e * s, t * s, 0.08 * s, 0, 7),
      y.fill(),
      (b.fillStyle = `rgba(20,10,4,0.8)`),
      b.beginPath(),
      b.arc(e * s, t * s, 0.07 * s, 0, 7),
      b.fill());
  }
  let D = r * 0.66,
    O = i * 0.3;
  for (let e = 1; e < 3; e++)
    (w(
      [
        [D + e * 1.4, O],
        [D + e * 1.4 + 0.1, O + 4.2],
      ],
      `#1d3c9c`,
      0.06,
    ),
      w(
        [
          [D, O + e * 1.4],
          [D + 4.2, O + e * 1.4 - 0.1],
        ],
        `#1d3c9c`,
        0.06,
      ));
  (w(
    [
      [D + 0.3, O + 0.3],
      [D + 1.1, O + 1.1],
    ],
    `#1d3c9c`,
    0.06,
  ),
    w(
      [
        [D + 1.1, O + 0.3],
        [D + 0.3, O + 1.1],
      ],
      `#1d3c9c`,
      0.06,
    ));
  let k = [],
    A = r * 0.3,
    ee = i * 0.35;
  for (let e = 0; e < 40; e++)
    ((A += Math.cos(e * 0.7) * 0.5 + 0.15),
      (ee += Math.sin(e * 1.3) * 0.35),
      k.push([A, ee]));
  w(k, `#16307a`, 0.05);
  let j = (e, t, n, r) => {
    for (let i = 0; i < 18; i++) {
      let i = l() * Math.PI * 2,
        a = l() * n;
      ((b.fillStyle = r),
        (b.globalAlpha = 0.18 + l() * 0.2),
        b.beginPath(),
        b.ellipse(
          (e + Math.cos(i) * a) * s,
          (t + Math.sin(i) * a) * s,
          (0.2 + l() * n * 0.5) * s,
          (0.2 + l() * n * 0.4) * s,
          l() * 3,
          0,
          7,
        ),
        b.fill());
    }
    ((b.globalAlpha = 1),
      (S.fillStyle = `#3a3a3a`),
      (S.globalAlpha = 0.6),
      S.beginPath(),
      S.arc(e * s, t * s, n * 0.9 * s, 0, 7),
      S.fill(),
      (S.globalAlpha = 1));
  };
  (j(r * (0.35 + l() * 0.3), i * (0.68 + l() * 0.15), 1.1, `#162a75`),
    j(r * 0.9, i * 0.38, 0.6, `#0d1a4a`),
    (b.strokeStyle = `rgba(255,240,220,0.12)`),
    (b.lineWidth = 0.35 * s),
    b.beginPath(),
    b.arc(r * 0.9 * s, i * 0.75 * s, 3.4 * s, 0, 7),
    b.stroke(),
    (S.strokeStyle = `rgba(200,200,200,0.5)`),
    (S.lineWidth = 0.35 * s),
    S.beginPath(),
    S.arc(r * 0.9 * s, i * 0.75 * s, 3.4 * s, 0, 7),
    S.stroke());
  let M = y.getImageData(0, 0, a, o).data;
  for (let e = 0; e < a * o; e++) f[e] -= (M[e * 4] / 255) * 2.2;
  let N = g((e) => {
      let t = 2.2;
      for (let n = 0; n < o; n++)
        for (let r = 0; r < a; r++) {
          let i = n * a + r,
            s = f[n * a + Math.max(0, r - 1)],
            c = f[n * a + Math.min(a - 1, r + 1)],
            l = f[Math.max(0, n - 1) * a + r],
            u = f[Math.min(o - 1, n + 1) * a + r],
            d = (s - c) * t,
            p = (u - l) * t,
            m = Math.hypot(d, p, 1);
          ((e[i * 4] = ((d / m) * 0.5 + 0.5) * 255),
            (e[i * 4 + 1] = ((p / m) * 0.5 + 0.5) * 255),
            (e[i * 4 + 2] = ((1 / m) * 0.5 + 0.5) * 255),
            (e[i * 4 + 3] = 255));
        }
    }),
    P = (e, n) => {
      let r = new THREE.CanvasTexture(e);
      return (
        (r.colorSpace = n ? THREE.SRGBColorSpace : ``),
        (r.anisotropy = 8),
        (r.wrapS = r.wrapT = THREE.ClampToEdgeWrapping),
        r
      );
    };
  return { map: P(_, !0), roughnessMap: P(x, !1), normalMap: P(N, !1) };
}
function Hu() {
  let t = 1024,
    n = Ru(99),
    r = n.rnd,
    i = document.createElement(`canvas`);
  i.width = i.height = t;
  let a = i.getContext(`2d`),
    o = a.createImageData(t, t);
  for (let e = 0; e < t; e++)
    for (let r = 0; r < t; r++) {
      let i = n.fbm(r * 0.01, e * 0.01, 4) * 18 + n.n2(r * 0.3, e * 0.3) * 6,
        a = (e * t + r) * 4;
      ((o.data[a] = 150 + i),
        (o.data[a + 1] = 146 + i),
        (o.data[a + 2] = 138 + i),
        (o.data[a + 3] = 255));
    }
  a.putImageData(o, 0, 0);
  let s = [
    `#e8e2d6`,
    `#3b3936`,
    `#8e8172`,
    `#b9a48a`,
    `#d9d4cb`,
    `#6a5d50`,
    `#a7743f`,
  ];
  for (let e = 0; e < 2600; e++) {
    let e = r() * t,
      n = r() * t,
      i = 1 + r() * r() * 9;
    ((a.fillStyle = s[(r() * s.length) | 0]), a.beginPath());
    let o = 5 + ((r() * 4) | 0);
    for (let t = 0; t < o; t++) {
      let s = (t / o) * Math.PI * 2,
        c = i * (0.6 + r() * 0.5),
        l = e + Math.cos(s) * c,
        u = n + Math.sin(s) * c;
      t ? a.lineTo(l, u) : a.moveTo(l, u);
    }
    (a.closePath(), a.fill());
  }
  ((a.fillStyle = `#9a7a3c`), a.fillRect(0, 0, t, 3), a.fillRect(0, 0, 3, t));
  let c = new THREE.CanvasTexture(i);
  ((c.colorSpace = THREE.SRGBColorSpace), (c.wrapS = c.wrapT = THREE.RepeatWrapping), (c.anisotropy = 8));
  let l = document.createElement(`canvas`);
  l.width = l.height = 256;
  let u = l.getContext(`2d`),
    d = u.createImageData(256, 256);
  for (let e = 0; e < 65536; e++) {
    let t = 55 + n.n2((e % 256) * 0.05, Math.floor(e / 256) * 0.05) * 40;
    ((d.data[e * 4] = d.data[e * 4 + 1] = d.data[e * 4 + 2] = t),
      (d.data[e * 4 + 3] = 255));
  }
  u.putImageData(d, 0, 0);
  let f = new THREE.CanvasTexture(l);
  return ((f.wrapS = f.wrapT = THREE.RepeatWrapping), { map: c, roughnessMap: f });
}
function Uu(t, n) {
  let r = Ru(5),
    i = document.createElement(`canvas`);
  i.width = i.height = 512;
  let a = i.getContext(`2d`),
    o = a.createImageData(512, 512),
    s = new THREE.Color(t),
    c = new THREE.Color(n);
  for (let e = 0; e < 512; e++)
    for (let t = 0; t < 512; t++) {
      let n =
          r.fbm(t * 0.02, e * 0.02, 4) * 0.08 + r.n2(t * 0.4, e * 0.4) * 0.02,
        i = e > 317.44 ? s : c,
        a = (e * 512 + t) * 4;
      ((o.data[a] = Math.min(255, (i.r + n) * 255)),
        (o.data[a + 1] = Math.min(255, (i.g + n) * 255)),
        (o.data[a + 2] = Math.min(255, (i.b + n) * 255)),
        (o.data[a + 3] = 255));
    }
  (a.putImageData(o, 0, 0),
    (a.fillStyle = `rgba(30,30,30,0.5)`),
    a.fillRect(0, 315.44, 512, 3));
  let l = new THREE.CanvasTexture(i);
  return ((l.colorSpace = THREE.SRGBColorSpace), (l.wrapS = THREE.RepeatWrapping), l);
}
function Wu() {
  let e = 2048,
    t = Ru(77),
    n = document.createElement(`canvas`);
  ((n.width = e), (n.height = 820));
  let r = n.getContext(`2d`),
    i = r.createImageData(e, 820);
  for (let n = 0; n < 820; n++)
    for (let r = 0; r < e; r++) {
      let a = t.fbm(r * 0.004, n * 0.006, 4),
        o = Math.max(0, t.fbm(r * 0.0015 + 3, n * 0.004, 3)) * 50,
        s = (n * e + r) * 4;
      ((i.data[s] = 30 + a * 10 + o * 0.8),
        (i.data[s + 1] = 52 + a * 12 + o),
        (i.data[s + 2] = 42 + a * 10 + o * 0.85),
        (i.data[s + 3] = 255));
    }
  (r.putImageData(i, 0, 0),
    (Wu.base = (() => { let c = document.createElement(`canvas`); c.width = e; c.height = 820; c.getContext(`2d`).drawImage(n, 0, 0); return c; })()),
    (r.fillStyle = `rgba(235,235,225,0.82)`),
    (r.font = `64px Kalam, cursive`),
    r.fillText(`Date: 30/11/2026`, 1408, 110),
    (r.font = `84px Kalam, cursive`),
    r.fillText(`PHYSICS — Rotational Motion`, 120, 150),
    (r.font = `62px Kalam, cursive`),
    r.fillText(`Torque  τ = r × F`, 160, 300),
    r.fillText(`I (rod) = mL² / 12`, 160, 400),
    r.fillText(`Friction  f = μ N`, 160, 500),
    (r.fillStyle = `rgba(235,235,225,0.5)`),
    r.fillText(`Homework: Ex 7.2 Q1–Q14`, 160, 640),
    (r.fillStyle = `rgba(240,210,120,0.8)`),
    r.fillText(`SILENCE`, 1528, 640),
    (r.strokeStyle = `rgba(235,235,225,0.75)`),
    (r.lineWidth = 6),
    r.beginPath(),
    r.moveTo(1250, 420),
    r.lineTo(1700, 340),
    r.stroke(),
    r.beginPath(),
    r.arc(1475, 380, 10, 0, 7),
    r.fill(),
    r.beginPath(),
    r.moveTo(1680, 344),
    r.lineTo(1730, 240),
    r.stroke(),
    r.beginPath(),
    r.moveTo(1730, 240),
    r.lineTo(1705, 270),
    r.moveTo(1730, 240),
    r.lineTo(1735, 278),
    r.stroke());
  let a = new THREE.CanvasTexture(n);
  return ((a.colorSpace = THREE.SRGBColorSpace), a);
}
function Gu(e, t, n) {
  n ||= {};
  let r = 2048,
    i = document.createElement(`canvas`);
  ((i.width = 512), (i.height = r));
  let a = i.getContext(`2d`);
  (a.clearRect(0, 0, 512, r),
    a.save(),
    a.translate(512 * (n.u ?? 0.75), r / 2),
    a.rotate(-Math.PI / 2),
    (a.fillStyle = t));
  let o = n.ring ? 34 : 44;
  ((a.font = `${n.ring ? 600 : 700} ${o}px "Inter", "Helvetica Neue", Arial, sans-serif`),
    (a.textAlign = `center`),
    (a.textBaseline = `middle`),
    n.engraved && (a.globalAlpha = 0.85),
    a.fillText(e, 0, 0),
    a.restore());
  let s = new THREE.CanvasTexture(i);
  return ((s.colorSpace = THREE.SRGBColorSpace), (s.anisotropy = 8), s);
}
function Ku(e) {
  let t = document.createElement(`canvas`);
  ((t.width = 64), (t.height = 512));
  let n = t.getContext(`2d`);
  ((n.fillStyle = e), n.fillRect(0, 0, 64, 512));
  for (let e = 0; e < 512; e += 22)
    ((n.fillStyle = `rgba(200,205,212,0.85)`), n.fillRect(0, e, 64, 5));
  let r = new THREE.CanvasTexture(t);
  return ((r.colorSpace = THREE.SRGBColorSpace), r);
}
function qu() {
  let t = Ru(4242).rnd,
    n = document.createElement(`canvas`);
  n.width = n.height = 256;
  let r = n.getContext(`2d`);
  ((r.fillStyle = `#000`), r.fillRect(0, 0, 256, 256));
  for (let e = 0; e < 900; e++) {
    let e = 120 + t() * 135;
    ((r.fillStyle = `rgb(${e},${e},${e})`),
      r.fillRect(t() * 256, t() * 256, 1.5, 1.5));
  }
  let i = new THREE.CanvasTexture(n);
  return ((i.wrapS = i.wrapT = THREE.RepeatWrapping), i.repeat.set(1, 6), i);
}
var Q = {
    reynolds045: {
      name: `Reynolds 045 Fine Carbure`,
      short: `045`,
      price: 10,
      rarity: `common`,
      mass: 5.6,
      len: 14.4,
      section: `round`,
      control: 0.55,
      blurb: `White barrel, blue cap. Light and twitchy. The plastic clip stops it rolling far.`,
      parts: [
        { k: `end`, z0: 0, z1: 0.55, r0: 0.34, r1: 0.4, m: `gloss:#1c47b2` },
        {
          k: `body`,
          z0: 0.5,
          z1: 9.9,
          r0: 0.4,
          r1: 0.42,
          m: `gloss:#f3f2ec`,
          print: { text: `Reynolds   045   FINE CARBURE`, color: `#1c47b2` },
        },
        { k: `ring`, z0: 9.55, z1: 9.85, r0: 0.475, m: `gloss:#163b95` },
        {
          k: `cap`,
          z0: 9.55,
          z1: 14.4,
          r0: 0.465,
          r1: 0.44,
          m: `gloss:#1c47b2`,
          clip: { z0: 10.1, z1: 13.9, m: `gloss:#1c47b2`, w: 0.28, t: 0.09 },
        },
      ],
    },
    butterflow: {
      name: `Cello Butterflow`,
      short: `Butterflow`,
      price: 10,
      rarity: `common`,
      mass: 6.2,
      len: 14.5,
      section: `round`,
      control: 0.6,
      blurb: `Clear barrel with the refill showing. A smooth slider and a dependable first fighter.`,
      parts: [
        { k: `end`, z0: 0, z1: 0.5, r0: 0.36, r1: 0.42, m: `gloss:#2a62d3` },
        {
          k: `body`,
          z0: 0.45,
          z1: 9.8,
          r0: 0.43,
          m: `clear:#e8f0ff`,
          refill: { ink: `#2a62d3` },
          print: { text: `cello   BUTTERFLOW`, color: `#2a62d3` },
        },
        { k: `body`, z0: 7.6, z1: 9.8, r0: 0.455, m: `frost:#b7ccf7` },
        {
          k: `cap`,
          z0: 9.6,
          z1: 14.5,
          r0: 0.47,
          r1: 0.45,
          m: `gloss:#2a62d3`,
          clip: { z0: 10.1, z1: 14, m: `gloss:#2a62d3`, w: 0.27, t: 0.09 },
        },
      ],
    },
    writometer: {
      name: `Flair Writometer`,
      short: `Writometer`,
      price: 10,
      rarity: `common`,
      mass: 6.6,
      len: 15.6,
      section: `round`,
      control: 0.62,
      blurb: `The famously long refill makes a long pen. A long lever spins hard when you hit an end.`,
      parts: [
        { k: `end`, z0: 0, z1: 0.5, r0: 0.34, r1: 0.4, m: `gloss:#13286b` },
        {
          k: `body`,
          z0: 0.45,
          z1: 10.9,
          r0: 0.41,
          m: `clear:#eef3f8`,
          refill: { ink: `#13286b`, long: !0 },
          print: { text: `FLAIR   WRITOMETER   10,000 m`, color: `#c62828` },
        },
        {
          k: `cap`,
          z0: 10.6,
          z1: 15.6,
          r0: 0.45,
          r1: 0.43,
          m: `gloss:#13286b`,
          clip: { z0: 11.1, z1: 15.1, m: `gloss:#13286b`, w: 0.26, t: 0.09 },
        },
      ],
    },
    pentonic: {
      name: `Linc Pentonic`,
      short: `Pentonic`,
      price: 10,
      rarity: `common`,
      mass: 5.4,
      len: 14.6,
      section: `round`,
      control: 0.52,
      blurb: `Matte black and perfectly round with no grip. It rolls like a marble and is slippery to control.`,
      parts: [
        { k: `end`, z0: 0, z1: 0.45, r0: 0.33, r1: 0.39, m: `gloss:#111216` },
        {
          k: `body`,
          z0: 0.4,
          z1: 9.9,
          r0: 0.4,
          m: `matte:#17181c`,
          print: { text: `LINC   PENTONIC   0.7`, color: `#d4d8de` },
        },
        {
          k: `cap`,
          z0: 9.7,
          z1: 14.6,
          r0: 0.43,
          r1: 0.41,
          m: `gloss:#111216`,
          clip: {
            z0: 10.2,
            z1: 14,
            m: `gloss:#111216`,
            w: 0.22,
            t: 0.07,
            low: !0,
          },
        },
      ],
    },
    gripper: {
      name: `Cello Gripper`,
      short: `Gripper`,
      price: 10,
      rarity: `common`,
      mass: 7.4,
      len: 14.3,
      section: `round`,
      control: 0.75,
      blurb: `The ribbed rubber grip is as thick as the cap, so the rubber touches the desk. It stops where you aim it.`,
      parts: [
        { k: `end`, z0: 0, z1: 0.5, r0: 0.38, r1: 0.44, m: `gloss:#1e48ad` },
        {
          k: `body`,
          z0: 0.45,
          z1: 10,
          r0: 0.45,
          m: `clear:#eef4fb`,
          refill: { ink: `#1e48ad` },
          print: { text: `cello   GRIPPER`, color: `#1e48ad` },
        },
        { k: `ribbed`, z0: 6.3, z1: 10, r0: 0.51, m: `rubber:#2457c9` },
        {
          k: `cap`,
          z0: 9.7,
          z1: 14.3,
          r0: 0.52,
          r1: 0.49,
          m: `gloss:#1e48ad`,
          clip: { z0: 10.2, z1: 13.8, m: `gloss:#1e48ad`, w: 0.28, t: 0.1 },
        },
      ],
    },
    hauser: {
      name: `Hauser XO`,
      short: `XO`,
      price: 10,
      rarity: `common`,
      mass: 7.8,
      len: 14.4,
      section: `round`,
      control: 0.66,
      blurb: `Dark navy with a chrome ring and a metal clip. A little heavier than it looks.`,
      parts: [
        { k: `end`, z0: 0, z1: 0.5, r0: 0.36, r1: 0.43, m: `gloss:#1b2547` },
        {
          k: `body`,
          z0: 0.45,
          z1: 9.8,
          r0: 0.44,
          m: `matte:#1d2a52`,
          print: { text: `HAUSER   XO`, color: `#cfd5e2` },
        },
        { k: `ring`, z0: 9.5, z1: 9.8, r0: 0.46, m: `chrome` },
        {
          k: `cap`,
          z0: 9.75,
          z1: 14.4,
          r0: 0.48,
          r1: 0.46,
          m: `gloss:#1b2547`,
          clip: { z0: 10.2, z1: 13.9, m: `chrome`, w: 0.26, t: 0.08 },
        },
      ],
    },
    natraj: {
      name: `Nataraj 621 HB Pencil`,
      short: `Nataraj`,
      price: 5,
      rarity: `common`,
      mass: 4.6,
      len: 17.5,
      section: `hex`,
      control: 0.5,
      blurb: `17.5 cm of lacquered hexagon. It can't roll, it's feather-light, and it is the easiest thing on the desk to spin.`,
      parts: [
        {
          k: `hex`,
          z0: 0,
          z1: 15.3,
          r0: 0.36,
          m: `hexstripe`,
          print: { text: `NATARAJ   621   HB`, color: `#e7bb53` },
        },
        { k: `cone`, z0: 15.3, z1: 17.15, r0: 0.36, r1: 0.1, m: `wood` },
        { k: `cone`, z0: 17.15, z1: 17.5, r0: 0.1, r1: 0.025, m: `graphite` },
      ],
    },
    addgel: {
      name: `Add Gel Glitter`,
      short: `Add Gel`,
      price: 20,
      rarity: `uncommon`,
      mass: 8.2,
      len: 14.6,
      section: `round`,
      control: 0.7,
      blurb: `Glitter barrel and a soft rubber grip. Hits land with a dull thud, not a crack.`,
      parts: [
        { k: `end`, z0: 0, z1: 0.5, r0: 0.38, r1: 0.45, m: `gloss:#c2306f` },
        {
          k: `body`,
          z0: 0.45,
          z1: 9.9,
          r0: 0.46,
          m: `glitter:#ff6aa8`,
          print: { text: `add gel`, color: `#ffffff` },
        },
        {
          k: `ribbed`,
          z0: 6.5,
          z1: 9.9,
          r0: 0.5,
          m: `rubber:#d94189`,
          soft: !0,
        },
        {
          k: `cap`,
          z0: 9.6,
          z1: 14.6,
          r0: 0.52,
          r1: 0.49,
          m: `gloss:#c2306f`,
          clip: { z0: 10.1, z1: 14.1, m: `chrome`, w: 0.26, t: 0.07 },
        },
      ],
    },
    trimax: {
      name: `Reynolds Trimax`,
      short: `Trimax`,
      price: 40,
      rarity: `uncommon`,
      mass: 10.2,
      len: 14.7,
      section: `round`,
      control: 0.78,
      blurb: `Metallic blue barrel, thick black rubber grip, chrome clip. The heavyweight of the middle bench.`,
      parts: [
        { k: `end`, z0: 0, z1: 0.6, r0: 0.42, r1: 0.5, m: `gloss:#13245c` },
        {
          k: `body`,
          z0: 0.55,
          z1: 10,
          r0: 0.5,
          m: `metallic:#2b47a8`,
          print: { text: `Reynolds   TRIMAX`, color: `#e8ecf5` },
        },
        { k: `ribbed`, z0: 6.4, z1: 10, r0: 0.555, m: `rubber:#16171b` },
        { k: `ring`, z0: 9.9, z1: 10.15, r0: 0.565, m: `chrome` },
        {
          k: `cap`,
          z0: 10.05,
          z1: 14.7,
          r0: 0.555,
          r1: 0.53,
          m: `gloss:#13245c`,
          clip: { z0: 10.6, z1: 14.2, m: `chrome`, w: 0.3, t: 0.09 },
        },
      ],
    },
    pilotv5: {
      name: `Pilot V5 Hi-Tecpoint`,
      short: `V5`,
      price: 60,
      rarity: `rare`,
      mass: 10,
      len: 13.5,
      section: `round`,
      control: 0.8,
      blurb: `135 mm, Ø10 mm, 10 g. Liquid ink sloshes in the finned window. Balanced and precise.`,
      parts: [
        { k: `end`, z0: 0, z1: 0.5, r0: 0.4, r1: 0.47, m: `gloss:#141518` },
        {
          k: `body`,
          z0: 0.45,
          z1: 8.7,
          r0: 0.48,
          m: `satin:#aab0b9`,
          print: {
            text: `PILOT   Hi-Tecpoint V5   EXTRA FINE`,
            color: `#1b1c1f`,
          },
        },
        {
          k: `window`,
          z0: 2.6,
          z1: 7.4,
          r0: 0.485,
          m: `clear:#f2f5f8`,
          ink: `#101114`,
        },
        { k: `ring`, z0: 8.45, z1: 8.7, r0: 0.505, m: `chrome` },
        {
          k: `cap`,
          z0: 8.6,
          z1: 13.5,
          r0: 0.5,
          r1: 0.47,
          m: `gloss:#141518`,
          clip: { z0: 9, z1: 13, m: `chrome`, w: 0.27, t: 0.08 },
        },
      ],
    },
    pilotv7: {
      name: `Pilot V7 Hi-Tecpoint`,
      short: `V7`,
      price: 70,
      rarity: `rare`,
      mass: 10.5,
      len: 13.5,
      section: `round`,
      control: 0.83,
      blurb: `The V5's bigger-tipped brother. Same body, a touch heavier and noticeably steadier.`,
      parts: [
        { k: `end`, z0: 0, z1: 0.5, r0: 0.4, r1: 0.47, m: `gloss:#1a3bb0` },
        {
          k: `body`,
          z0: 0.45,
          z1: 8.7,
          r0: 0.48,
          m: `satin:#aab0b9`,
          print: { text: `PILOT   Hi-Tecpoint V7   FINE`, color: `#1a3bb0` },
        },
        {
          k: `window`,
          z0: 2.6,
          z1: 7.4,
          r0: 0.485,
          m: `clear:#f2f5f8`,
          ink: `#1a3bb0`,
        },
        { k: `ring`, z0: 8.45, z1: 8.7, r0: 0.505, m: `chrome` },
        {
          k: `cap`,
          z0: 8.6,
          z1: 13.5,
          r0: 0.5,
          r1: 0.47,
          m: `gloss:#1a3bb0`,
          clip: { z0: 9, z1: 13, m: `chrome`, w: 0.27, t: 0.08 },
        },
      ],
    },
    uniball: {
      name: `Uni-ball Eye Fine`,
      short: `Uni-ball`,
      price: 50,
      rarity: `rare`,
      mass: 11,
      len: 13.7,
      section: `round`,
      control: 0.8,
      blurb: `Compact and dense. A short pen spins less and hits in a straight line.`,
      parts: [
        { k: `end`, z0: 0, z1: 0.5, r0: 0.4, r1: 0.47, m: `gloss:#1b1c1f` },
        {
          k: `body`,
          z0: 0.45,
          z1: 8.8,
          r0: 0.48,
          m: `matte:#25262a`,
          print: { text: `uni-ball   eye   fine`, color: `#f2f2f2` },
        },
        {
          k: `window`,
          z0: 2.4,
          z1: 6.8,
          r0: 0.485,
          m: `clear:#f2f5f8`,
          ink: `#b3121f`,
        },
        { k: `ring`, z0: 8.5, z1: 8.75, r0: 0.505, m: `gloss:#b3121f` },
        {
          k: `cap`,
          z0: 8.7,
          z1: 13.7,
          r0: 0.5,
          r1: 0.47,
          m: `gloss:#1b1c1f`,
          clip: { z0: 9.1, z1: 13.2, m: `chrome`, w: 0.26, t: 0.08 },
        },
      ],
    },
    parker: {
      name: `Parker Vector Stainless`,
      short: `Parker`,
      price: 350,
      rarity: `epic`,
      mass: 17,
      len: 12.9,
      section: `round`,
      control: 0.72,
      blurb: `125 mm of brushed stainless steel, 17 g. Slippery on wood, and it rings when it hits.`,
      parts: [
        { k: `end`, z0: 0, z1: 0.35, r0: 0.36, r1: 0.41, m: `gloss:#121214` },
        {
          k: `body`,
          z0: 0.3,
          z1: 8.2,
          r0: 0.42,
          m: `steel`,
          print: { text: `PARKER   VECTOR`, color: `#3d424a`, engraved: !0 },
        },
        {
          k: `cap`,
          z0: 7.9,
          z1: 12.65,
          r0: 0.465,
          m: `steel`,
          clip: { z0: 8.3, z1: 12.3, m: `chrome`, w: 0.3, t: 0.08, arrow: !0 },
        },
        {
          k: `end`,
          z0: 12.6,
          z1: 12.9,
          r0: 0.44,
          r1: 0.36,
          m: `gloss:#121214`,
          front: !0,
        },
      ],
    },
    montblanc: {
      name: `Montblanc Meisterstück 146`,
      short: `Montblanc`,
      price: 0,
      rarity: `legendary`,
      mass: 25.9,
      len: 14.58,
      section: `round`,
      control: 0.9,
      blurb: `145.8 mm of black precious resin with gold rings, 25.9 g. Fat, heavy and steady. Costs more than your cycle.`,
      parts: [
        { k: `end`, z0: 0, z1: 1.35, r0: 0.5, r1: 0.6, m: `resin` },
        { k: `ring`, z0: 1.3, z1: 1.45, r0: 0.615, m: `gold` },
        { k: `body`, z0: 1.4, z1: 9.6, r0: 0.62, r1: 0.64, m: `resin` },
        {
          k: `cap`,
          z0: 9.15,
          z1: 14.58,
          r0: 0.67,
          r1: 0.6,
          m: `resin`,
          star: !0,
          clip: { z0: 10.2, z1: 14, m: `gold`, w: 0.34, t: 0.1 },
        },
        {
          k: `ring`,
          z0: 9.15,
          z1: 9.55,
          r0: 0.68,
          m: `gold`,
          print: {
            text: `MEISTERSTÜCK  ·  4810`,
            color: `#5a4413`,
            engraved: !0,
            ring: !0,
          },
        },
        { k: `ring`, z0: 9.65, z1: 9.72, r0: 0.675, m: `gold` },
        { k: `ring`, z0: 9.8, z1: 9.87, r0: 0.675, m: `gold` },
      ],
    },
    tapemonster: {
      name: `Tape Monster (2× Trimax)`,
      short: `Tape Monster`,
      price: 0,
      rarity: `legendary`,
      mass: 21,
      len: 14.7,
      section: `flat`,
      control: 0.62,
      blurb: `Two Trimaxes taped side by side by a senior with too much free time. Wide, heavy, and it cannot roll. Probably against the rules.`,
      twin: `trimax`,
      tape: [2.2, 7.4, 12.4],
    },
  },
  Ju = {
    common: { label: `Common`, color: `#a3acb7` },
    uncommon: { label: `Uncommon`, color: `#5fd39b` },
    rare: { label: `Rare`, color: `#5ea0ff` },
    epic: { label: `Epic`, color: `#b383ff` },
    legendary: { label: `Legendary`, color: `#f3b74f` },
  },
  Yu = {
    classic: { name: `Class 8-B, last bench`, W: 84, H: 46, seed: 11, tone: 0 },
    exam: { name: `Exam hall desk`, W: 72, H: 38, seed: 23, tone: 1 },
    library: { name: `Library table`, W: 96, H: 54, seed: 37, tone: 2 },
    staffroom: {
      name: `Staffroom table (forbidden)`,
      W: 90,
      H: 50,
      seed: 51,
      tone: 3,
    },
  },
  Xu = [
    {
      id: `chintu`,
      name: `Chintu`,
      title: `Class 5-B · tiny but loud`,
      initials: `C`,
      color: `#4fb6ff`,
      pen: `reynolds045`,
      desk: `classic`,
      reward: 30,
      ai: {
        samples: 18,
        angleNoise: 0.22,
        powerNoise: 0.25,
        pMin: 0.3,
        pMax: 0.8,
        safety: 0.5,
        aggression: 0.6,
        shove: 0.1,
        think: 0.9,
      },
      lines: {
        intro: [
          `My 045 has never lost. Well, not this week.`,
          `Bhaiya, please go easy… just kidding, I'm going to win!`,
        ],
        hit: [`Hehe! Did you see that?!`, `Ooooh, close!`],
        gotHit: [`Arre! Not fair!`, `My pen is shaking!`],
        nearMiss: [`Phew… that was close.`, `Mummy!!`],
        winRound: [`YESSS!`, `Told you!`],
        loseRound: [`That was practice.`, `Ok ok, one more!`],
        winMatch: [`I'm telling the whole class!`],
        loseMatch: [`Fine, take it… but I want a rematch tomorrow.`],
      },
    },
    {
      id: `pinky`,
      name: `Pinky`,
      title: `The gel pen queen`,
      initials: `P`,
      color: `#ff6fae`,
      pen: `addgel`,
      desk: `classic`,
      reward: 40,
      ai: {
        samples: 32,
        angleNoise: 0.15,
        powerNoise: 0.18,
        pMin: 0.35,
        pMax: 0.85,
        safety: 0.7,
        aggression: 0.6,
        shove: 0.15,
        think: 1,
      },
      lines: {
        intro: [
          `My pen has GLITTER. Yours has… ink stains.`,
          `Careful, this one's limited edition.`,
        ],
        hit: [`Sparkle attack!`, `Glitter in your eyes!`],
        gotHit: [`Eww, you scratched it!`, `Do you know how much this cost?!`],
        nearMiss: [`Not the glitter!`, `Okay, that was scary.`],
        winRound: [`Pretty AND powerful.`, `Slay.`],
        loseRound: [`Hmph.`, `My nail paint is wet, that's why.`],
        winMatch: [`Add it to my collection, thanks!`],
        loseMatch: [`Ugh. Take it. It doesn't match your bag anyway.`],
      },
    },
    {
      id: `bunty`,
      name: `Bunty`,
      title: `Last bench legend`,
      initials: `B`,
      color: `#ffb347`,
      pen: `gripper`,
      desk: `classic`,
      reward: 50,
      ai: {
        samples: 14,
        angleNoise: 0.2,
        powerNoise: 0.08,
        pMin: 0.85,
        pMax: 1,
        safety: 0.15,
        aggression: 1,
        shove: 0,
        think: 0.5,
      },
      lines: {
        intro: [
          `Full power or nothing, bro.`,
          `I chewed this cap myself. Respect it.`,
        ],
        hit: [`BOOM!`, `Feel the backbench energy!`],
        gotHit: [`Lucky shot.`, `Oye, easy!`],
        nearMiss: [`Hahaha, it's fine, it's fine!`, `Living on the edge!`],
        winRound: [`EZ!`, `Backbenchers rule!`],
        loseRound: [`Bro, that was a warm-up.`, `I wasn't even trying.`],
        winMatch: [`Respect the last bench.`],
        loseMatch: [`Okay you're legit. Keep the chewed one.`],
      },
    },
    {
      id: `manav`,
      name: `Manav`,
      title: `Class monitor`,
      initials: `M`,
      color: `#7bd389`,
      pen: `writometer`,
      desk: `exam`,
      reward: 70,
      ai: {
        samples: 80,
        angleNoise: 0.06,
        powerNoise: 0.08,
        pMin: 0.2,
        pMax: 0.7,
        safety: 1,
        aggression: 0.55,
        shove: 0.35,
        think: 1.2,
      },
      lines: {
        intro: [
          `I'm writing your name on the board.`,
          `This is the exam desk. Narrow. Disciplined. Like me.`,
        ],
        hit: [`Order in the class!`, `Noted.`],
        gotHit: [`That's going in the register.`, `Unacceptable.`],
        nearMiss: [`Steady… steady.`, `Within the rules.`],
        winRound: [`As expected.`, `Silence, please.`],
        loseRound: [`I'll allow it.`, `Recalculating.`],
        winMatch: [`Your name stays on the board.`],
        loseMatch: [`…Fine. Don't tell Ma'am.`],
      },
    },
    {
      id: `tanya`,
      name: `Tanya`,
      title: `Topper · 99.2%`,
      initials: `T`,
      color: `#a28bff`,
      pen: `pilotv7`,
      desk: `library`,
      reward: 90,
      ai: {
        samples: 110,
        angleNoise: 0.045,
        powerNoise: 0.06,
        pMin: 0.25,
        pMax: 0.9,
        safety: 0.9,
        aggression: 0.75,
        shove: 0.2,
        think: 1.4,
      },
      lines: {
        intro: [
          `I calculated the angle. You didn't.`,
          `Torque equals r cross F. Look it up.`,
        ],
        hit: [`Textbook.`, `Physics is undefeated.`],
        gotHit: [`Statistically improbable.`, `Hm. Interesting.`],
        nearMiss: [
          `Within tolerance.`,
          `Centre of mass is still on the desk. Relax.`,
        ],
        winRound: [`Q.E.D.`, `Full marks.`],
        loseRound: [`I'll be revising this.`, `Outlier.`],
        winMatch: [`Better luck next semester.`],
        loseMatch: [`Fine. But I'm topping the finals.`],
      },
    },
    {
      id: `rohan`,
      name: `Rohan`,
      title: `The rich kid`,
      initials: `R`,
      color: `#f5c542`,
      pen: `montblanc`,
      desk: `library`,
      reward: 150,
      ai: {
        samples: 28,
        angleNoise: 0.17,
        powerNoise: 0.2,
        pMin: 0.55,
        pMax: 1,
        safety: 0.2,
        aggression: 0.95,
        shove: 0.25,
        think: 1.1,
      },
      lines: {
        intro: [
          `Papa got it from Dubai. It costs more than your cycle.`,
          `You can touch it… after you lose.`,
        ],
        hit: [`That's what money feels like.`, `Gold rings, baby.`],
        gotHit: [
          `Do NOT scratch the resin!`,
          `My driver will hear about this.`,
        ],
        nearMiss: [`It's insured. Probably.`, `Uh… Papa?`],
        winRound: [`Too rich for you.`, `Premium performance.`],
        loseRound: [`I'll just buy another round.`, `Whatever.`],
        winMatch: [`Keep the change.`],
        loseMatch: [`WHAT. Fine. I have three more at home.`],
      },
    },
    {
      id: `vikram`,
      name: `Vikram Bhaiya`,
      title: `12th B · undefeated since 2019`,
      initials: `V`,
      color: `#ff5a5a`,
      pen: `tapemonster`,
      desk: `staffroom`,
      reward: 250,
      ai: {
        samples: 90,
        angleNoise: 0.08,
        powerNoise: 0.09,
        pMin: 0.3,
        pMax: 1,
        safety: 0.85,
        aggression: 0.95,
        shove: 0.4,
        think: 1.5,
      },
      lines: {
        intro: [
          `Junior, put the pen down and walk away.`,
          `Two Trimaxes. One roll of tape. Zero losses.`,
        ],
        hit: [`Bulldozer.`, `Did you think tape was a joke?`],
        gotHit: [`Hm. You've got guts.`, `Not bad, junior.`],
        nearMiss: [`Doesn't roll. Never rolls.`, `Nice try.`],
        winRound: [`Next.`, `Seniors > juniors.`],
        loseRound: [`…okay.`, `Lucky.`],
        winMatch: [`Come back when you're in 12th.`],
        loseMatch: [`…Take it. You're the king of the bench now.`],
      },
    },
  ],
  Zu = { reynolds045: 1, butterflow: 1 },
  Qu = [
    `natraj`,
    `reynolds045`,
    `butterflow`,
    `writometer`,
    `pentonic`,
    `gripper`,
    `hauser`,
    `addgel`,
    `trimax`,
    `uniball`,
    `pilotv5`,
    `pilotv7`,
    `parker`,
  ],
  $u = 833.85,
  ed = 18,
  td = 215,
  nd = 25,
  rd = 8e4,
  id = 0.62,
  ad = 1.05,
  od = 1.4,
  sd = 0.8,
  cd = (e, t, n) => (e < t ? t : e > n ? n : e),
  ld = (e) => {
    for (; e > Math.PI;) e -= 2 * Math.PI;
    for (; e < -Math.PI;) e += 2 * Math.PI;
    return e;
  },
  ud = {
    plastic: { rho: 1.15, mu: 0.27, e: 0.56, wall: 0.075, sound: `plastic` },
    rubber: { rho: 1.1, mu: 0.72, e: 0.22, wall: 0.06, sound: `rubber` },
    metal: { rho: 7.9, mu: 0.19, e: 0.72, wall: 0.035, sound: `metal` },
    resin: { rho: 1.35, mu: 0.24, e: 0.6, wall: 0.11, sound: `resin` },
    wood: { rho: 0.6, mu: 0.4, e: 0.45, wall: 0, sound: `wood` },
    graphite: { rho: 2.2, mu: 0.3, e: 0.3, wall: 0, sound: `wood` },
  };
function dd(e) {
  if (!e) return `plastic`;
  let t = e.split(`:`)[0];
  return t === `rubber`
    ? `rubber`
    : t === `chrome` || t === `steel` || t === `gold`
      ? `metal`
      : t === `resin`
        ? `resin`
        : t === `wood` || t === `hexstripe`
          ? `wood`
          : t === `graphite`
            ? `graphite`
            : `plastic`;
}
function fd(e) {
  if (e._phys) return e._phys;
  let t;
  if (e.twin) {
    let n = fd(Q[e.twin]),
      r = n.L,
      i = n.rmax;
    t = {
      L: r,
      zc: n.zc,
      mass: e.mass,
      I: (e.mass / n.mass) * n.I + e.mass * i * i,
      segs: [
        { s0: -n.zc + 0.4, s1: r - n.zc - 0.4, r: i * 2.02, cat: `plastic` },
      ],
      contacts: pd(
        [0.6, r * 0.35, r * 0.65, r - 0.6].map((e) => ({ z: e, mu: 0.4 })),
        n.zc,
      ),
      rTail: i * 2,
      rFront: i * 2,
      rmax: i * 2,
      rroll: i,
      section: `flat`,
      clipStop: 0,
    };
  } else {
    let n = e.len,
      r = 0,
      i = 0,
      a = [];
    for (let t of e.parts) {
      let e = ud[dd(t.m)],
        n = t.r0,
        i = t.r1 ?? t.r0,
        o = t.z1 - t.z0,
        s = (n + i) / 2,
        c =
          e.wall === 0 || t.k === `hex` || t.k === `cone`
            ? Math.PI * s * s * (t.k === `hex` ? 0.83 / 0.785 : 1)
            : Math.PI * (s * s - Math.max(0, s - e.wall) ** 2),
        l = e.rho * c * o;
      if (t.clip) {
        let e = t.clip;
        l += ud[dd(e.m)].rho * e.w * e.t * (e.z1 - e.z0) * 1.15;
      }
      (a.push({ z: (t.z0 + t.z1) / 2, m: l, len: o, p: t }), (r += l));
    }
    let o = r * 0.35;
    (a.push({ z: n * 0.45, m: o * 0.75, len: n * 0.7 }),
      a.push({ z: n * 0.82, m: o * 0.25, len: 1.2 }),
      (r += o));
    let s = e.mass / r;
    for (let e of a) ((e.m *= s), (i += e.m * e.z));
    let c = i / e.mass,
      l = 0;
    for (let e of a) l += e.m * ((e.len * e.len) / 12 + (e.z - c) ** 2);
    let u = e.parts.filter((e) => e.k !== `window` && e.k !== `ring`),
      d = Math.max(...u.map((e) => Math.max(e.r0, e.r1 ?? e.r0))),
      f = u.map((e) => ({
        s0: e.z0 - c,
        s1: e.z1 - c,
        r:
          e.k === `cone`
            ? (e.r0 + (e.r1 ?? e.r0)) * 0.42
            : Math.max(e.r0, e.r1 ?? e.r0),
        cat: dd(e.m),
      }));
    for (let t of e.parts)
      t.k === `ring` &&
        t.r0 >= d - 0.02 &&
        f.push({ s0: t.z0 - c, s1: t.z1 - c, r: t.r0, cat: dd(t.m) });
    let p = [];
    for (let t of e.parts) {
      let e = Math.max(t.r0, t.r1 ?? t.r0);
      if (t.k !== `window` && e >= d - 0.025) {
        let e = Math.max(1, Math.round((t.z1 - t.z0) / 2.2));
        for (let n = 0; n < e; n++)
          p.push({
            z: t.z0 + ((t.z1 - t.z0) * (n + 0.5)) / e,
            mu: ud[dd(t.m)].mu,
          });
      }
    }
    Math.min(...p.map((e) => e.z)) > n * 0.3 &&
      p.push({ z: 0.3, mu: ud[dd(e.parts[0].m)].mu });
    let m = e.parts.find((e) => e.k === `cap`) || e.parts[e.parts.length - 1],
      h = e.parts.find((e) => e.clip),
      g = Math.max(m.r0, m.r1 ?? m.r0),
      _ = Math.max(e.parts[0].r0, e.parts[0].r1 ?? e.parts[0].r0),
      v = 0;
    if (h) {
      let e = h.clip.t + (h.clip.low ? 0.02 : 0.05);
      v = Math.PI - Math.acos(g / (g + e));
    }
    t = {
      L: n,
      zc: c,
      mass: e.mass,
      I: l,
      segs: f,
      contacts: pd(p, c),
      rmax: d,
      rTail: _,
      rFront: g,
      rroll: d,
      section: e.section || `round`,
      clipStop: v,
    };
  }
  return ((e._phys = t), t);
}
function pd(e, t) {
  let n = e.length,
    r = e.reduce((e, t) => e + t.z, 0) / n,
    i = 0;
  for (let t of e) i += (t.z - r) ** 2;
  let a = i > 1e-6 ? (t - r) / i : 0,
    o = e.map((e) => Math.max(0, 1 / n + a * (e.z - r))),
    s = o.reduce((e, t) => e + t, 0) || 1;
  return (
    (o = o.map((e) => e / s)),
    e.map((e, n) => ({ s: e.z - t, w: o[n], mu: e.mu }))
  );
}
var md = class e {
  constructor(e, t, n, r, i, a) {
    let o = fd(e);
    ((this.def = e),
      (this.id = a || e.short),
      (this.P = o),
      (this.x = t),
      (this.y = n),
      (this.a = r),
      (this.vx = 0),
      (this.vy = 0),
      (this.w = 0),
      (this.m = o.mass),
      (this.I = o.I),
      (this.L = o.L),
      (this.r = o.rmax),
      (this.zc = o.zc),
      (this.owner = i),
      (this.state = `alive`),
      (this.rollA = (Math.random() - 0.5) * 0.4),
      (this.wr = 0),
      (this.touched = !1),
      (this.fall = null));
  }
  get t0() {
    return -this.zc;
  }
  get t1() {
    return this.L - this.zc;
  }
  clone() {
    let t = Object.create(e.prototype);
    return (Object.assign(t, this), (t.fall = null), t);
  }
  pointAt(e) {
    return [this.x + Math.cos(this.a) * e, this.y + Math.sin(this.a) * e];
  }
  speed() {
    return Math.hypot(this.vx, this.vy);
  }
  moving() {
    return this.vx !== 0 || this.vy !== 0 || this.w !== 0 || this.wr !== 0;
  }
  applyImpulse(e, t, n, r) {
    let i = e - this.x,
      a = t - this.y;
    ((this.vx += n / this.m),
      (this.vy += r / this.m),
      (this.w += (i * r - a * n) / this.I));
  }
  surfaceDist(e, t) {
    let n = Math.cos(this.a),
      r = Math.sin(this.a),
      i = 1 / 0;
    for (let a of this.P.segs) {
      let [o, s] = hd(
        this.x + n * a.s0,
        this.y + r * a.s0,
        this.x + n * a.s1,
        this.y + r * a.s1,
        e,
        t,
        e,
        t,
      );
      i = Math.min(i, Math.hypot(e - o, t - s) - a.r);
    }
    return i;
  }
};
function hd(e, t, n, r, i, a, o, s) {
  let c = n - e,
    l = r - t,
    u = o - i,
    d = s - a,
    f = e - i,
    p = t - a,
    m = c * c + l * l,
    h = u * u + d * d,
    g = u * f + d * p,
    _ = c * f + l * p,
    v = c * u + l * d,
    y,
    b;
  if (h < 1e-9) ((y = m > 1e-9 ? cd(-_ / m, 0, 1) : 0), (b = 0));
  else if (m < 1e-9) ((y = 0), (b = cd(g / h, 0, 1)));
  else {
    let n = m * h - v * v;
    if (n > 1e-4 * m * h)
      ((y = cd((v * g - _ * h) / n, 0, 1)),
        (b = (v * y + g) / h),
        b < 0
          ? ((b = 0), (y = cd(-_ / m, 0, 1)))
          : b > 1 && ((b = 1), (y = cd((v - _) / m, 0, 1))));
    else {
      y = (cd(-_ / m, 0, 1) + cd((c * (o - e) + l * (s - t)) / m, 0, 1)) / 2;
      let n = e + c * y - i,
        r = t + l * y - a;
      b = cd((n * u + r * d) / h, 0, 1);
    }
  }
  return [e + c * y, t + l * y, i + u * b, a + d * b];
}
var gd = (e, t) =>
    e === `rubber` || t === `rubber` ? 0.24 : (ud[e].e + ud[t].e) / 2,
  _d = class e {
    constructor(e, t) {
      ((this.W = e),
        (this.H = t),
        (this.bodies = []),
        (this.drives = []),
        (this.events = []),
        (this.quiet = !1),
        (this.t = 0));
    }
    clone() {
      let t = new e(this.W, this.H);
      return (
        (t.bodies = this.bodies.map((e) => e.clone())),
        (t.drives = this.drives.map((e) => ({
          ...e,
          body: t.bodies[this.bodies.indexOf(e.body)],
        }))),
        (t.quiet = !0),
        t
      );
    }
    add(e) {
      return (this.bodies.push(e), e);
    }
    settled() {
      if (this.drives.length) return !1;
      for (let e of this.bodies)
        if (e.state === `falling` || (e.state === `alive` && e.moving()))
          return !1;
      return !0;
    }
    step(e, t) {
      let n = e / t;
      for (let e = 0; e < t; e++) this.substep(n);
      this.t += e;
      for (let t of this.bodies) t.state === `falling` && this.stepFall(t, e);
    }
    substep(e) {
      let t = this.bodies;
      for (let t = this.drives.length - 1; t >= 0; t--) {
        let n = this.drives[t],
          r = n.body;
        if (r.state !== `alive` || n.t <= 0) {
          this.drives.splice(t, 1);
          continue;
        }
        let i = Math.cos(r.a),
          a = Math.sin(r.a),
          o = i * n.s,
          s = a * n.s,
          c = (r.vx - r.w * s) * n.nx + (r.vy + r.w * o) * n.ny;
        if (c < n.u) {
          let t = o * n.ny - s * n.nx,
            i = 1 / r.m + (t * t) / r.I,
            a = Math.min((n.u - c) / i, rd * e);
          ((r.vx += (a * n.nx) / r.m),
            (r.vy += (a * n.ny) / r.m),
            (r.w += (t * a) / r.I));
        }
        n.t -= e;
      }
      for (let n of t) n.state === `alive` && n.moving() && this.friction(n, e);
      for (let e = 0; e < t.length; e++) {
        let n = t[e];
        if (n.state === `alive`)
          for (let r = e + 1; r < t.length; r++) {
            let e = t[r];
            if (e.state !== `alive` || (!n.moving() && !e.moving())) continue;
            let i = n.L + e.L;
            Math.abs(n.x - e.x) > i ||
              Math.abs(n.y - e.y) > i ||
              this.collide(n, e);
          }
      }
      for (let n of t)
        n.state === `alive` &&
          n.moving() &&
          ((n.x += n.vx * e),
          (n.y += n.vy * e),
          (n.a += n.w * e),
          (n.rollA += n.wr * e),
          this.clipAndFaces(n),
          (n.x < 0 || n.x > this.W || n.y < 0 || n.y > this.H) &&
            this.startFall(n));
    }
    friction(e, t) {
      let n = e.P,
        r = Math.cos(e.a),
        i = Math.sin(e.a),
        a = -e.vx * i + e.vy * r,
        o = Math.abs(a),
        s = Math.abs(e.w) * e.L * 0.5,
        c = s / (o + s + 0.001),
        l = n.rroll,
        u = n.section === `round` || n.section === `hex`,
        d;
      if (!u) d = 1;
      else {
        let r = a - e.wr * l,
          i = Math.min(1, Math.abs(r) / (o + 1)),
          s = n.section === `hex` ? 0.8 : 0.05;
        if (((d = s + (1 - s) * Math.max(c, i)), Math.abs(r) > 0.4)) {
          let n = (Math.sign(r) * 0.3 * $u * t) / (sd * l),
            i = a / l;
          e.wr = Math.abs(n) >= Math.abs(i - e.wr) ? i : e.wr + n;
        } else e.wr = a / l;
      }
      let f = 0,
        p = 0,
        m = 0,
        h = e.m * $u;
      for (let t of n.contacts) {
        if (t.w <= 0) continue;
        let n = r * t.s,
          a = i * t.s,
          o = e.vx - e.w * a,
          s = e.vy + e.w * n,
          c = o * r + s * i,
          l = -o * i + s * r,
          u = Math.hypot(c, l);
        if (u < 1e-5) continue;
        let g = h * t.w,
          _ = (-t.mu * c) / u,
          v = (-t.mu * d * l) / u,
          y = (_ * r - v * i) * g,
          b = (_ * i + v * r) * g;
        ((f += y), (p += b), (m += n * b - a * y));
      }
      let g = e.vx + (f / e.m) * t,
        _ = e.vy + (p / e.m) * t;
      g * e.vx + _ * e.vy <= 0
        ? ((e.vx = 0), (e.vy = 0))
        : ((e.vx = g), (e.vy = _));
      let v = e.w + (m / e.I) * t;
      if (
        ((e.w = v * e.w <= 0 ? 0 : v),
        n.section === `round` && Math.abs(e.wr) > 0.5 && c < 0.5)
      ) {
        let r = n.L * 0.85,
          i = (e.wr * (n.rFront - n.rTail)) / r;
        e.w += (i - e.w) * Math.min(1, t * 12);
      }
      Math.abs(e.vx) + Math.abs(e.vy) < 0.6 &&
        Math.abs(e.w) < 0.06 &&
        !this.drives.some((t) => t.body === e) &&
        ((e.vx = 0), (e.vy = 0), (e.w = 0), (e.wr = 0));
    }
    clipAndFaces(e) {
      let t = e.P;
      if (t.clipStop > 0) {
        let n = ld(e.rollA);
        if (Math.abs(n) > t.clipStop) {
          let r = Math.sign(n);
          ((e.rollA = r * t.clipStop),
            e.wr * r > 0 &&
              ((e.wr = -e.wr * 0.18),
              !this.quiet &&
                Math.abs(e.wr) > 2 &&
                this.events.push({ type: `clip`, body: e })));
        }
      }
      if (t.section === `hex` && Math.abs(e.wr) < 1.5) {
        let t = Math.PI / 3,
          n = Math.round(e.rollA / t) * t;
        e.rollA += (n - e.rollA) * 0.02;
      }
    }
    collide(e, t) {
      let n = Math.cos(e.a),
        r = Math.sin(e.a),
        i = Math.cos(t.a),
        a = Math.sin(t.a),
        o = null;
      for (let s of e.P.segs) {
        let c = e.x + n * s.s0,
          l = e.y + r * s.s0,
          u = e.x + n * s.s1,
          d = e.y + r * s.s1;
        for (let e of t.P.segs) {
          let [n, r, f, p] = hd(
              c,
              l,
              u,
              d,
              t.x + i * e.s0,
              t.y + a * e.s0,
              t.x + i * e.s1,
              t.y + a * e.s1,
            ),
            m = Math.hypot(n - f, r - p),
            h = s.r + e.r - m;
          h > 0 &&
            (!o || h > o.pen) &&
            (o = { pen: h, d: m, px: n, py: r, qx: f, qy: p, ga: s, gb: e });
        }
      }
      if (!o) return;
      let { pen: s, d: c, px: l, py: u, qx: d, qy: f, ga: p, gb: m } = o,
        h,
        g;
      c < 1e-6 ? ((h = -a), (g = i)) : ((h = (l - d) / c), (g = (u - f) / c));
      let _ = (l - h * p.r + d + h * m.r) / 2,
        v = (u - g * p.r + f + g * m.r) / 2,
        y = _ - e.x,
        b = v - e.y,
        x = _ - t.x,
        S = v - t.y,
        C =
          (e.vx - e.w * b - (t.vx - t.w * S)) * h +
          (e.vy + e.w * y - (t.vy + t.w * x)) * g;
      if (C < 0) {
        let n = y * g - b * h,
          r = x * g - S * h,
          i = 1 / e.m + 1 / t.m + (n * n) / e.I + (r * r) / t.I,
          a = (-(1 + (Math.abs(C) < 6 ? 0 : gd(p.cat, m.cat))) * C) / i;
        (e.applyImpulse(_, v, a * h, a * g),
          t.applyImpulse(_, v, -a * h, -a * g));
        let o = -g,
          s = h,
          c =
            (e.vx - e.w * b - (t.vx - t.w * S)) * o +
            (e.vy + e.w * y - (t.vy + t.w * x)) * s,
          l = y * s - b * o,
          u = x * s - S * o,
          d = 1 / e.m + 1 / t.m + (l * l) / e.I + (u * u) / t.I,
          f = (ud[p.cat].mu + ud[m.cat].mu) * 0.45,
          w = cd(-c / d, -f * a, f * a);
        (e.applyImpulse(_, v, w * o, w * s),
          t.applyImpulse(_, v, -w * o, -w * s),
          (e.wr += (w / e.m / e.P.rroll) * 0.5),
          (t.wr -= (w / t.m / t.P.rroll) * 0.5),
          (e.touched = t.touched = !0),
          !this.quiet &&
            a > 15 &&
            this.events.push({
              type: `hit`,
              x: _,
              y: v,
              j: a,
              a: e,
              b: t,
              ca: p.cat,
              cb: m.cat,
            }));
      }
      if (s > 0.01) {
        let n = (s - 0.01) * 0.85,
          r = 1 / e.m,
          i = 1 / t.m,
          a = r + i;
        ((e.x += h * n * (r / a)),
          (e.y += g * n * (r / a)),
          (t.x -= h * n * (i / a)),
          (t.y -= g * n * (i / a)),
          !t.moving() && C < 0 && (t.vx += 0.001),
          !e.moving() && C < 0 && (e.vx += 0.001));
      }
    }
    startFall(e) {
      if (
        ((e.state = `falling`),
        (this.drives = this.drives.filter((t) => t.body !== e)),
        this.quiet || this.events.push({ type: `fall`, body: e }),
        this.quiet)
      )
        return;
      let t = 0,
        n = 0;
      (e.x < 0 ? (t = -1) : e.x > this.W && (t = 1),
        e.y < 0 ? (n = -1) : e.y > this.H && (n = 1));
      let r = Math.hypot(t, n) || 1;
      ((t /= r), (n /= r));
      let i = Math.cos(e.a),
        a = Math.sin(e.a),
        o = n,
        s = -t,
        c = Math.abs(i * t + a * n);
      e.fall = {
        x: e.x,
        y: e.r,
        z: e.y,
        vx: e.vx,
        vy: 0,
        vz: e.vy,
        ax: i,
        ay: 0,
        az: a,
        roll: e.rollA,
        wx: o * (3 + 4 * (1 - c)),
        wy: -e.w,
        wz: s * (3 + 4 * (1 - c)),
        wroll: e.wr + (1 - c) * 6 * Math.sign(e.vx * t + e.vy * n || 1),
        t: 0,
        bounces: 0,
        rest: !1,
      };
    }
    stepFall(e, t) {
      let n = e.fall;
      if (!n) {
        ((e.fallT = (e.fallT || 0) + t), e.fallT > 0.6 && (e.state = `out`));
        return;
      }
      n.t += t;
      let r = -76 + e.r;
      if (n.rest) {
        n.ay *= 0.85;
        let e = Math.hypot(n.ax, n.ay, n.az) || 1;
        ((n.ax /= e),
          (n.ay /= e),
          (n.az /= e),
          (n.y += (r - n.y) * 0.25),
          (n.x += n.vx * t),
          (n.z += n.vz * t),
          (n.vx *= 0.9),
          (n.vz *= 0.9),
          (n.roll += n.wroll * t),
          (n.wroll *= 0.9));
      } else {
        ((n.vy -= 981 * t),
          (n.x += n.vx * t),
          (n.y += n.vy * t),
          (n.z += n.vz * t));
        let { wx: i, wy: a, wz: o } = n,
          s = n.ax + (a * n.az - o * n.ay) * t,
          c = n.ay + (o * n.ax - i * n.az) * t,
          l = n.az + (i * n.ay - a * n.ax) * t,
          u = Math.hypot(s, c, l) || 1;
        ((n.ax = s / u),
          (n.ay = c / u),
          (n.az = l / u),
          (n.roll += n.wroll * t));
        let d = e.L / 2,
          f = n.y - Math.abs(n.ay) * d;
        if (f <= r && n.vy < 0) {
          (n.bounces++, (n.y += r - f));
          let t = -n.vy;
          ((n.vy = t * (n.bounces === 1 ? 0.32 : 0.22)),
            (n.wx = n.wx * 0.4 + (Math.random() - 0.5) * t * 0.04),
            (n.wz = n.wz * 0.4 + (Math.random() - 0.5) * t * 0.04),
            (n.wy = n.wy * 0.5 + (Math.random() - 0.5) * t * 0.03),
            (n.vx *= 0.55),
            (n.vz *= 0.55),
            (n.wroll *= 0.5),
            this.events.push({ type: `floor`, body: e, v: t, n: n.bounces }),
            (t < 70 || n.bounces > 4) && (n.rest = !0));
        }
      }
      (n.t > 2.2 || (n.rest && n.t > 1.2)) && (e.state = `out`);
    }
  };
function vd(e, t, n) {
  let r = ld(n - e.a),
    i = [
      [Math.PI / 2, id],
      [-Math.PI / 2, id],
    ];
  (t > e.t1 - od && i.push([Math.PI, ad]), t < e.t0 + od && i.push([0, ad]));
  for (let [e, t] of i)
    if (Math.abs(ld(r - e)) <= t) return { dir: n, clamped: !1 };
  let a = r,
    o = 1 / 0;
  for (let [e, t] of i)
    for (let n of [e - t, e + t]) {
      let e = Math.abs(ld(r - n));
      e < o && ((o = e), (a = n));
    }
  return { dir: e.a + a, clamped: !0 };
}
function yd(e, t) {
  let n = e.def.control;
  return { ang: 0.34 * t ** 3 * (1 - n), s: t * t * (1 - n) };
}
function bd(e) {
  let t = 1 - e(),
    n = e();
  return Math.sqrt(-2 * Math.log(t)) * Math.cos(2 * Math.PI * n);
}
function xd(e, t, n, r) {
  let i = Math.cos(n),
    a = Math.sin(n),
    o = Math.cos(e.a) * t,
    s = Math.sin(e.a) * t,
    c = o * a - s * i,
    l = 1 / (1 / e.m + (c * c) / e.I),
    u = ((1.55 * ed * l) / (ed + l)) * td * r;
  return { v: u / e.m, w: (c * u) / e.I };
}
function Sd(e, t, n, r) {
  let { s: i, dir: a, power: o, mode: s } = n,
    c = 0;
  if (r) {
    let e = yd(t, o);
    ((c = bd(r) * e.ang), (a += c), (i += bd(r) * e.s));
  }
  ((i = cd(i, t.t0 + 0.15, t.t1 - 0.15)), (a = vd(t, i, a).dir));
  let l = Math.cos(a),
    u = Math.sin(a),
    d = Math.cos(t.a) * i,
    f = Math.sin(t.a) * i;
  if (s === `shove`) {
    let n = nd + 65 * o;
    e.drives.push({
      body: t,
      s: i,
      nx: l,
      ny: u,
      u: n,
      t: (2.5 + 5.5 * o) / n,
    });
  } else {
    let e = d * u - f * l,
      n = 1 / (1 / t.m + (e * e) / t.I),
      r = ((1.55 * ed * n) / (ed + n)) * td * o;
    ((t.vx += (r * l) / t.m),
      (t.vy += (r * u) / t.m),
      (t.w += (e * r) / t.I),
      t.vx === 0 && t.vy === 0 && (t.vx = 0.001));
  }
  return { s: i, dir: a, power: o, mode: s, slip: c };
}
var Cd = (e, t, n) => Math.min(t, n, e.W - t, e.H - n),
  wd = 40,
  Td = new Map(),
  Ed = null;
function Dd(e) {
  if (Td.has(e)) return Td.get(e);
  let [t, n] = e.split(`:`),
    r,
    i = n ? new THREE.Color(n) : null;
  switch (t) {
    case `gloss`:
      r = new THREE.MeshPhysicalMaterial({
        color: i,
        roughness: 0.24,
        clearcoat: 0.7,
        clearcoatRoughness: 0.08,
      });
      break;
    case `matte`:
      r = new THREE.MeshPhysicalMaterial({ color: i, roughness: 0.62, clearcoat: 0.05 });
      break;
    case `satin`:
      r = new THREE.MeshPhysicalMaterial({
        color: i,
        roughness: 0.38,
        clearcoat: 0.35,
        clearcoatRoughness: 0.2,
      });
      break;
    case `metallic`:
      r = new THREE.MeshPhysicalMaterial({
        color: i,
        metalness: 0.6,
        roughness: 0.32,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
      });
      break;
    case `clear`:
      r = new THREE.MeshPhysicalMaterial({
        color: i,
        roughness: 0.06,
        transmission: 1,
        thickness: 0.12,
        ior: 1.49,
        clearcoat: 0.6,
        clearcoatRoughness: 0.04,
        transparent: !0,
      });
      break;
    case `frost`:
      r = new THREE.MeshPhysicalMaterial({
        color: i,
        roughness: 0.45,
        transmission: 0.85,
        thickness: 0.15,
        ior: 1.49,
        transparent: !0,
      });
      break;
    case `glitter`:
      ((Ed ||= qu()),
        (r = new THREE.MeshPhysicalMaterial({
          color: i,
          roughness: 0.32,
          metalness: 0.35,
          metalnessMap: Ed,
          clearcoat: 1,
          clearcoatRoughness: 0.03,
        })));
      break;
    case `rubber`:
      r = new THREE.MeshPhysicalMaterial({
        color: i,
        roughness: 0.88,
        sheen: 0.4,
        sheenRoughness: 0.8,
        sheenColor: new THREE.Color(4473924),
      });
      break;
    case `chrome`:
      r = new THREE.MeshPhysicalMaterial({
        color: 0xc9ccd1,
        metalness: 1,
        roughness: 0.14,
        envMapIntensity: 0.7,
      });
      break;
    case `steel`:
      r = new THREE.MeshPhysicalMaterial({
        color: 0x9a9ea5,
        metalness: 1,
        roughness: 0.4,
        anisotropy: 0.5,
        envMapIntensity: 0.55,
      });
      break;
    case `gold`:
      r = new THREE.MeshPhysicalMaterial({ color: 0xe9c46e, metalness: 1, roughness: 0.16 });
      break;
    case `resin`:
      r = new THREE.MeshPhysicalMaterial({
        color: 328966,
        roughness: 0.07,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
      });
      break;
    case `wood`:
      r = new THREE.MeshPhysicalMaterial({ color: 0xe0b27a, roughness: 0.78 });
      break;
    case `graphite`:
      r = new THREE.MeshPhysicalMaterial({ color: 2894894, metalness: 0.55, roughness: 0.35 });
      break;
    case `hexstripe`:
      r = new THREE.MeshPhysicalMaterial({
        vertexColors: !0,
        roughness: 0.28,
        clearcoat: 0.6,
        clearcoatRoughness: 0.12,
        flatShading: !0,
      });
      break;
    case `white`:
      r = new THREE.MeshPhysicalMaterial({ color: 0xf6f6f2, roughness: 0.3, clearcoat: 0.8 });
      break;
    case `tape`:
      r = new THREE.MeshPhysicalMaterial({ color: 0xe9e3d2, roughness: 0.42, clearcoat: 0.3, side: 2 });
      break;
    default:
      r = new THREE.MeshPhysicalMaterial({ color: i || 8947848, roughness: 0.4 });
  }
  return (Td.set(e, r), r);
}
function Od(e) {
  let t = new THREE.LatheGeometry(
    e.map(([e, t]) => new THREE.Vector2(Math.max(0, e), t)),
    wd,
  );
  return (t.rotateZ(-Math.PI / 2), t);
}
function kd(e) {
  let t = e.r0,
    n = e.r1 ?? e.r0,
    r = e.z0,
    i = e.z1,
    a = [],
    o = Math.min(0.06, (i - r) * 0.2);
  if (e.k === `end` && !e.front) {
    for (let e = 0; e <= 7; e++) {
      let n = (e / 7) * (Math.PI / 2);
      a.push([t * 0.25 + t * 0.75 * Math.sin(n), r + 0.18 * (1 - Math.cos(n))]);
    }
    return (a.unshift([0, r]), a.push([n, i - o], [n * 0.96, i], [0, i]), a);
  }
  if (e.k === `end` && e.front) {
    let e = Math.max(0.05, i - r - o);
    a.push([0, r], [t * 0.97, r], [t, r + o]);
    for (let n = 0; n <= 8; n++) {
      let r = (n / 8) * (Math.PI / 2);
      a.push([t * Math.cos(r), i - e + e * Math.sin(r)]);
    }
    return a;
  }
  if (e.k === `cap`) {
    a.push([0, r], [t - 0.03, r], [t, r + 0.04]);
    let o = Math.min(0.55, n * 0.9);
    a.push([n, i - o]);
    for (let t = 1; t <= 10; t++) {
      let r = (t / 10) * (Math.PI / 2);
      a.push([
        n * Math.cos(r) * (e.star, 1),
        i - o + o * Math.sin(r) * (e.star ? 0.7 : 0.55),
      ]);
    }
    return (a.push([0, i - o * (e.star ? 0.3 : 0.45)]), a);
  }
  if (e.k === `ribbed`) {
    a.push([0, r], [t - 0.05, r], [t - 0.02, r + 0.05]);
    let n = Math.round((i - r) / (e.soft ? 0.32 : 0.2));
    for (let e = 0; e <= n * 4; e++) {
      let o = e / (n * 4),
        s = r + 0.06 + o * (i - r - 0.12);
      a.push([t - 0.035 + 0.035 * Math.abs(Math.sin(o * n * Math.PI)), s]);
    }
    return (a.push([t - 0.05, i], [0, i]), a);
  }
  return e.k === `ring`
    ? [
        [0, r],
        [t - 0.02, r],
        [t, r + 0.025],
        [t, i - 0.025],
        [t - 0.02, i],
        [0, i],
      ]
    : e.k === `cone`
      ? [
          [0, r],
          [t, r],
          [n, i],
          [0, i],
        ]
      : [
          [0, r],
          [t * 0.97, r],
          [t, r + o],
          [n, i - o],
          [n * 0.97, i],
          [0, i],
        ];
}
function Ad(e, t, n) {
  let r = new THREE.Group(),
    i = Dd(e.m),
    a = e.low ? 0.03 : 0.06;
  e.z1 - e.z0;
  let o = new THREE.Shape(),
    s = e.w / 2;
  e.arrow
    ? (o.moveTo(e.z0, 0),
      o.lineTo(e.z0 + 0.55, s * 1.35),
      o.lineTo(e.z0 + 0.5, s * 0.55),
      o.lineTo(e.z1 - 0.9, s * 0.55),
      o.lineTo(e.z1 - 0.5, s * 1.25),
      o.lineTo(e.z1, s * 1.25),
      o.lineTo(e.z1, -s * 1.25),
      o.lineTo(e.z1 - 0.5, -s * 1.25),
      o.lineTo(e.z1 - 0.9, -s * 0.55),
      o.lineTo(e.z0 + 0.5, -s * 0.55),
      o.lineTo(e.z0 + 0.55, -s * 1.35),
      o.closePath())
    : (o.moveTo(e.z0 + s, -s * 0.85),
      o.absarc(e.z0 + s, 0, s * 0.85, -Math.PI / 2, Math.PI / 2, !0),
      o.lineTo(e.z1, s),
      o.lineTo(e.z1, -s),
      o.closePath());
  let c = new THREE.ExtrudeGeometry(o, {
    depth: e.t,
    bevelEnabled: !0,
    bevelThickness: 0.015,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 10,
  });
  c.rotateX(-Math.PI / 2);
  let l = new THREE.Mesh(c, i);
  ((l.position.y = t + a), (l.castShadow = !0), r.add(l));
  let u = new THREE.Mesh(new THREE.BoxGeometry(0.5, a + 0.04, e.w * 0.8), i);
  (u.position.set(e.z1 - 0.25, t + a / 2 - 0.01, 0), r.add(u));
  let d = new THREE.Mesh(new THREE.SphereGeometry(e.w * 0.32, 12, 8), i);
  return (
    d.position.set(e.z0 + 0.22, t + a * 0.4, 0),
    (d.scale.y = 0.6),
    r.add(d),
    r
  );
}
function jd(e, t) {
  let n = new THREE.Shape();
  for (let t = 0; t <= 12; t++) {
    let r = (t / 12) * Math.PI * 2,
      i = t % 2 ? e * 0.55 : e,
      a = Math.cos(r) * i,
      o = Math.sin(r) * i;
    t ? n.lineTo(a, o) : n.moveTo(a, o);
  }
  let r = new THREE.ExtrudeGeometry(n, {
    depth: 0.02,
    bevelEnabled: !0,
    bevelSize: 0.03,
    bevelThickness: 0.01,
    bevelSegments: 2,
  });
  r.rotateY(Math.PI / 2);
  let i = new THREE.Mesh(r, Dd(`white`));
  return ((i.position.x = t), i);
}
function Md(e) {
  let t = e.r0 / Math.cos(Math.PI / 6),
    n = new THREE.CylinderGeometry(t, t, e.z1 - e.z0, 6, 1, !1).toNonIndexed(),
    r = n.attributes.position,
    i = new Float32Array(r.count * 3),
    a = new THREE.Color(`#c3161d`),
    o = new THREE.Color(`#111112`),
    s = new THREE.Color(`#e3b680`);
  for (let t = 0; t < r.count; t += 3) {
    let n = (r.getX(t) + r.getX(t + 1) + r.getX(t + 2)) / 3,
      c = (r.getZ(t) + r.getZ(t + 1) + r.getZ(t + 2)) / 3,
      l = (r.getY(t) + r.getY(t + 1) + r.getY(t + 2)) / 3,
      u,
      d = (e.z1 - e.z0) / 2;
    u =
      Math.abs(Math.abs(l) - d) < 0.001 &&
      Math.abs(r.getY(t) - r.getY(t + 1)) < 1e-4 &&
      Math.abs(r.getY(t) - r.getY(t + 2)) < 1e-4
        ? s
        : (Math.floor(
              ((Math.atan2(c, n) + Math.PI) / (Math.PI * 2)) * 6 + 0.5,
            ) %
              6) %
            2
          ? a
          : o;
    for (let e = 0; e < 3; e++)
      ((i[(t + e) * 3] = u.r),
        (i[(t + e) * 3 + 1] = u.g),
        (i[(t + e) * 3 + 2] = u.b));
  }
  (n.setAttribute(`color`, new THREE.BufferAttribute(i, 3)),
    n.rotateZ(-Math.PI / 2),
    n.translate((e.z0 + e.z1) / 2, 0, 0),
    n.rotateX(Math.PI / 6),
    n.computeVertexNormals());
  let c = new THREE.Mesh(n, Dd(`hexstripe`)),
    l = new THREE.Mesh(new THREE.CircleGeometry(0.1, 16), Dd(`graphite`));
  ((l.rotation.y = -Math.PI / 2), (l.position.x = e.z0 - 0.002));
  let u = new THREE.Group();
  return (u.add(c, l), u);
}
function Nd(e, t) {
  let n = e.print,
    r = Gu(n.text, n.color, { engraved: n.engraved, ring: n.ring }),
    i = e.z0 + (n.ring ? 0.02 : 0.6),
    a = e.z1 - (n.ring ? 0.02 : 0.6),
    o = new THREE.LatheGeometry([new THREE.Vector2(t, i), new THREE.Vector2(t, a)], wd, 0, Math.PI * 2);
  o.rotateZ(-Math.PI / 2);
  let s = new THREE.Mesh(
    o,
    new THREE.MeshPhysicalMaterial({
      map: r,
      transparent: !0,
      roughness: 0.35,
      clearcoat: 0.5,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
    }),
  );
  return ((s.renderOrder = 2), s);
}
function Pd(e) {
  let t = new THREE.Group();
  for (let n of e.parts) {
    let e;
    ((e = n.k === `hex` ? Md(n) : new THREE.Mesh(Od(kd(n)), Dd(n.m))),
      e.traverse((e) => {
        e.isMesh && ((e.castShadow = !0), (e.receiveShadow = !0));
      }),
      t.add(e));
    let r = Math.max(n.r0, n.r1 ?? n.r0);
    if (n.refill) {
      let e = n.z1 - n.z0,
        r = e * (n.refill.long ? 0.92 : 0.7),
        i = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.11, r, 16).rotateZ(-Math.PI / 2),
          new THREE.MeshPhysicalMaterial({
            color: n.refill.ink,
            roughness: 0.25,
            transmission: 0.25,
            thickness: 0.2,
          }),
        );
      i.position.x = n.z0 + 0.6 + r / 2;
      let a = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, e - r, 16).rotateZ(-Math.PI / 2),
        Dd(`frost:#f4f4f4`),
      );
      ((a.position.x = n.z0 + 0.6 + r + (e - r) / 2 - 0.3), t.add(i, a));
    }
    if (n.k === `window`) {
      let e = n.z1 - n.z0,
        i = new THREE.Mesh(
          new THREE.CylinderGeometry(r * 0.78, r * 0.78, e - 0.1, 24).rotateZ(-Math.PI / 2),
          new THREE.MeshPhysicalMaterial({ map: Ku(n.ink), roughness: 0.2 }),
        );
      ((i.position.x = (n.z0 + n.z1) / 2), t.add(i));
    }
    (n.print && t.add(Nd(n, r + 0.004)),
      n.clip && t.add(Ad(n.clip, Math.max(n.r0, n.r1 ?? n.r0), n.z1)),
      n.star &&
        t.add(
          jd(0.17, n.z1 + 0.002 - Math.min(0.55, (n.r1 ?? n.r0) * 0.9) * 0.3),
        ));
  }
  return t;
}
function Fd(e) {
  let t = fd(e),
    n = new THREE.Group(),
    r = new THREE.Group(),
    i = new THREE.Group();
  (n.add(r), r.add(i));
  let a;
  if (e.twin) {
    let t = Q[e.twin];
    a = new THREE.Group();
    let n = fd(t).rmax,
      r = Pd(t),
      i = Pd(t);
    ((r.position.z = -n * 1.01),
      (i.position.z = n * 1.01),
      (i.rotation.x = 2.3),
      a.add(r, i));
    for (let t of e.tape) {
      let e = new THREE.Mesh(
        new THREE.CylinderGeometry(1, 1, 1.6, 40, 1, !0).rotateZ(-Math.PI / 2),
        Dd(`tape`),
      );
      (e.scale.set(1, n * 1.06, n * 2.15),
        (e.position.x = t),
        (e.castShadow = !0),
        a.add(e));
    }
  } else a = Pd(e);
  ((a.position.x = -t.zc), i.add(a));
  let o = e.twin ? 0 : Math.atan2(t.rFront - t.rTail, t.L * 0.85);
  return (
    (r.rotation.z = o),
    (n.userData = {
      tilt: r,
      roll: i,
      body: a,
      P: t,
      def: e,
      baseY: e.twin ? fd(Q[e.twin]).rmax : t.rTail + t.zc * Math.tan(o),
    }),
    n
  );
}
var Id = -76,
  Ld = {
    uniforms: {
      tDiffuse: { value: null },
      time: { value: 0 },
      vignette: { value: 0.32 },
      grain: { value: 0.035 },
      letterbox: { value: 0 },
      aspect: { value: 1.6 },
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
    uniform sampler2D tDiffuse; uniform float time, vignette, grain, letterbox, aspect; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 uv = vUv; vec2 c = uv - 0.5;
      float d = length(c * vec2(aspect, 1.0)) / aspect * 1.6;
      // gentle chromatic fringe toward the corners, like a real lens
      float ca = 0.0012 * d * d;
      vec3 col = vec3(texture2D(tDiffuse, uv + c * ca).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - c * ca).b);
      col *= 1.0 - vignette * smoothstep(0.25, 1.1, d);
      col += (hash(uv * 1000.0 + time) - 0.5) * grain;
      float lb = letterbox * 0.11;
      if (uv.y < lb || uv.y > 1.0 - lb) col = vec3(0.0);
      gl_FragColor = vec4(col, 1.0);
    }`,
  },
  Rd = class {
    constructor() {
      ((this.pos = new THREE.Vector3(0, 60, 90)),
        (this.tgt = new THREE.Vector3()),
        (this.dPos = this.pos.clone()),
        (this.dTgt = this.tgt.clone()),
        (this.fov = 30),
        (this.dFov = 30),
        (this.lambda = 3),
        (this.shake = 0),
        (this.t = 0),
        (this.handheld = 1),
        (this.orbit = null));
    }
    shot(e, t, n = {}) {
      ((this.orbit = null),
        this.dPos.copy(e),
        this.dTgt.copy(t),
        n.fov && (this.dFov = n.fov),
        (this.lambda = n.lambda ?? 3),
        n.snap && (this.pos.copy(e), this.tgt.copy(t), (this.fov = this.dFov)));
    }
    orbitAround(e, t, n, r, i) {
      ((this.orbit = {
        center: e.clone(),
        radius: t,
        height: n,
        speed: r,
        ang: this.orbit
          ? this.orbit.ang
          : Math.atan2(this.pos.x - e.x, this.pos.z - e.z),
      }),
        (this.dFov = i || this.dFov),
        (this.lambda = 1.6));
    }
    update(e) {
      if (((this.t += e), this.orbit)) {
        let t = this.orbit;
        ((t.ang += t.speed * e),
          this.dPos.set(
            t.center.x + Math.sin(t.ang) * t.radius,
            t.center.y + t.height,
            t.center.z + Math.cos(t.ang) * t.radius,
          ),
          this.dTgt.copy(t.center));
      }
      let t = 1 - Math.exp(-this.lambda * e);
      (this.pos.lerp(this.dPos, t),
        this.tgt.lerp(this.dTgt, t),
        (this.fov += (this.dFov - this.fov) * t),
        (this.shake *= Math.exp(-e * 7)));
    }
    apply(e) {
      let t = this.t,
        n = this.handheld,
        r = (Math.sin(t * 0.7) * 0.12 + Math.sin(t * 1.9) * 0.05) * n,
        i = (Math.sin(t * 0.9 + 1) * 0.1 + Math.sin(t * 2.3) * 0.04) * n,
        a = this.shake;
      (e.position.set(
        this.pos.x + r + (Math.random() - 0.5) * a,
        this.pos.y + i + (Math.random() - 0.5) * a,
        this.pos.z + (Math.random() - 0.5) * a,
      ),
        e.lookAt(this.tgt.x + r * 0.3, this.tgt.y, this.tgt.z),
        Math.abs(e.fov - this.fov) > 0.01 &&
          ((e.fov = this.fov), e.updateProjectionMatrix()));
    }
  },
  zd = class {
    constructor(e) {
      this.canvas = e;
      let t =
        /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) ||
        Math.min(innerWidth, innerHeight) < 600;
      this.quality = t ? `low` : `high`;
      let n = (this.renderer = new THREE.WebGLRenderer({
        canvas: e,
        antialias: !0,
        powerPreference: `high-performance`,
      }));
      (n.setPixelRatio(
        Math.min(window.devicePixelRatio, this.quality === `high` ? 2 : 1.5),
      ),
        (n.shadowMap.enabled = !0),
        (n.shadowMap.type = 2),
        (n.toneMapping = 4),
        (n.toneMappingExposure = 1),
        (n.outputColorSpace = THREE.SRGBColorSpace),
        (this.scene = new THREE.Scene()),
        (this.scene.background = new THREE.Color(`#15171a`)),
        (this.camera = new THREE.PerspectiveCamera(30, 1, 2, 4e3)),
        (this.rig = new Rd()));
      let r = new THREE.PMREMGenerator(n);
      ((this.scene.environment = r.fromScene(new RoomEnvironment(), 0.04).texture),
        (this.scene.environmentIntensity = 0.22),
        this.buildLights(),
        this.buildRoom(),
        this.buildGizmos(),
        this.buildComposer(),
        (this.pens = new Map()),
        (this.showcase = []),
        (this.deskId = null),
        (this.time = 0),
        (this.frameTimes = []),
        this.resize(),
        window.addEventListener(`resize`, () => this.resize()));
    }
    buildLights() {
      let e = (this.sun = new THREE.DirectionalLight(`#ffe0b8`, 3.4));
      (e.position.set(-240, 190, -70),
        e.target.position.set(0, 0, 0),
        (e.castShadow = !0));
      let t = e.shadow;
      (t.mapSize.set(
        this.quality === `high` ? 2048 : 1024,
        this.quality === `high` ? 2048 : 1024,
      ),
        (t.camera.left = -70),
        (t.camera.right = 70),
        (t.camera.top = 55),
        (t.camera.bottom = -55),
        (t.camera.near = 50),
        (t.camera.far = 700),
        (t.bias = -4e-4),
        (t.normalBias = 0.025),
        this.scene.add(e, e.target),
        this.scene.add(new THREE.HemisphereLight(`#d6e2ff`, `#5e4b3a`, 0.32)));
      let n = new THREE.DirectionalLight(`#fff1dc`, 0.3);
      (n.position.set(40, 120, 160), this.scene.add(n));
    }
    buildRoom() {
      let e = this.scene,
        t = (this.room = new THREE.Group());
      e.add(t);
      let n = Hu();
      (n.map.repeat.set(14, 14), n.roughnessMap.repeat.set(14, 14));
      let r = new THREE.Mesh(
        new THREE.PlaneGeometry(1600, 1600),
        new THREE.MeshPhysicalMaterial({
          map: n.map,
          roughnessMap: n.roughnessMap,
          roughness: 0.55,
          clearcoat: 0.35,
          clearcoatRoughness: 0.18,
        }),
      );
      ((r.rotation.x = -Math.PI / 2),
        (r.position.y = Id),
        (r.receiveShadow = !0),
        t.add(r));
      let i = Uu(`#6f9584`, `#e9e2d1`),
        a = (e) => {
          let t = i.clone();
          return (
            (t.needsUpdate = !0),
            t.repeat.set(e, 1),
            new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 })
          );
        },
        o = new THREE.Mesh(new THREE.PlaneGeometry(1e3, 320), a(4));
      (o.position.set(0, Id + 160, -520), t.add(o));
      let s = new THREE.Mesh(new THREE.PlaneGeometry(1e3, 320), a(4));
      (s.position.set(0, Id + 160, 300), (s.rotation.y = Math.PI), t.add(s));
      let c = new THREE.Mesh(new THREE.PlaneGeometry(900, 320), a(4));
      (c.position.set(380, Id + 160, -110),
        (c.rotation.y = -Math.PI / 2),
        t.add(c));
      let l = new THREE.Mesh(
        new THREE.PlaneGeometry(1e3, 900),
        new THREE.MeshStandardMaterial({ color: `#efece4`, roughness: 1 }),
      );
      ((l.rotation.x = Math.PI / 2),
        l.position.set(0, Id + 320, -110),
        t.add(l));
      let u = new THREE.Group();
      t.add(u);
      let d = [-380, -180, 20, 210],
        f = Id + 100,
        p = a(1),
        m = (e, t, n, r) => {
          let i = new THREE.Mesh(new THREE.PlaneGeometry(t - e, r - n), p);
          (i.position.set(-360, (n + r) / 2, (e + t) / 2),
            (i.rotation.y = Math.PI / 2),
            u.add(i));
        },
        h = -560;
      for (let e of d)
        (m(h, e - 65, Id, Id + 320),
          m(e - 65, e + 65, Id, f),
          m(e - 65, e + 65, f + 160, Id + 320),
          (h = e + 65));
      m(h, 340, Id, Id + 320);
      let g = new THREE.MeshBasicMaterial({ color: new THREE.Color(`#fff6e6`).multiplyScalar(2.6) }),
        _ = new THREE.MeshStandardMaterial({ color: `#2d4b3c`, roughness: 0.6, metalness: 0.3 });
      for (let e of d) {
        let t = new THREE.Mesh(new THREE.PlaneGeometry(130, 160), g);
        (t.position.set(-366, f + 80, e),
          (t.rotation.y = Math.PI / 2),
          u.add(t));
        for (let t = 1; t < 6; t++) {
          let n = new THREE.Mesh(new THREE.BoxGeometry(2, 160, 1.6), _);
          (n.position.set(-361, f + 80, e - 65 + (t * 130) / 6), u.add(n));
        }
        for (let t of [0, 80, 160]) {
          let n = new THREE.Mesh(new THREE.BoxGeometry(3, 3, 130), _);
          (n.position.set(-361, f + t, e), u.add(n));
        }
      }
      let v = new THREE.MeshBasicMaterial({
          map: (() => {
            let e = document.createElement(`canvas`);
            ((e.width = 64), (e.height = 256));
            let t = e.getContext(`2d`),
              n = t.createLinearGradient(0, 0, 0, 256);
            (n.addColorStop(0, `rgba(255,240,215,0.9)`),
              n.addColorStop(1, `rgba(255,240,215,0)`),
              (t.fillStyle = n),
              t.fillRect(0, 0, 64, 256));
            let r = t.createLinearGradient(0, 0, 64, 0);
            return (
              r.addColorStop(0, `rgba(0,0,0,1)`),
              r.addColorStop(0.2, `rgba(0,0,0,0)`),
              r.addColorStop(0.8, `rgba(0,0,0,0)`),
              r.addColorStop(1, `rgba(0,0,0,1)`),
              (t.globalCompositeOperation = `destination-out`),
              (t.fillStyle = r),
              t.fillRect(0, 0, 64, 256),
              new THREE.CanvasTexture(e)
            );
          })(),
          transparent: !0,
          opacity: 0.07,
          blending: 2,
          depthWrite: !1,
          side: 2,
        }),
        y = new THREE.Vector3(240, -190, 70).normalize();
      for (let e of d)
        for (let n = 0; n < 2; n++) {
          let r = new THREE.Mesh(new THREE.PlaneGeometry(117, 520), v),
            i = new THREE.Vector3(-355, f + 96, e);
          (r.position.copy(i).addScaledVector(y, 260),
            r.lookAt(r.position.clone().add(new THREE.Vector3(0, 0, 1))),
            r.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), y),
            r.rotateY(n ? Math.PI / 2 : 0),
            t.add(r));
        }
      let b = this.quality === `high` ? 700 : 300,
        x = new Float32Array(b * 3),
        S = zu(3);
      for (let e = 0; e < b; e++)
        ((x[e * 3] = -260 + S() * 330),
          (x[e * 3 + 1] = Id + 20 + S() * 220),
          (x[e * 3 + 2] = -350 + S() * 420));
      let C = new THREE.BufferGeometry();
      C.setAttribute(`position`, new THREE.BufferAttribute(x, 3));
      let w = (() => {
        let e = document.createElement(`canvas`);
        e.width = e.height = 32;
        let t = e.getContext(`2d`),
          n = t.createRadialGradient(16, 16, 0, 16, 16, 16);
        return (
          n.addColorStop(0, `rgba(255,255,255,1)`),
          n.addColorStop(1, `rgba(255,255,255,0)`),
          (t.fillStyle = n),
          t.fillRect(0, 0, 32, 32),
          new THREE.CanvasTexture(e)
        );
      })();
      ((this.dust = new THREE.Points(
        C,
        new THREE.PointsMaterial({
          size: 0.55,
          map: w,
          transparent: !0,
          opacity: 0.5,
          color: `#fff0d6`,
          depthWrite: !1,
          blending: 2,
        }),
      )),
        t.add(this.dust));
      let T = new THREE.Mesh(new THREE.PlaneGeometry(380, 152), new THREE.MeshStandardMaterial({ map: Wu(), roughness: 0.85 }));
      (T.position.set(0, Id + 150, -518), t.add(T), (this.board = T));
      let E = new THREE.MeshStandardMaterial({ color: `#5b3a20`, roughness: 0.6 });
      for (let [e, n, r, i] of [
        [392, 6, 0, 76],
        [392, 6, 0, -76],
        [6, 158, -193, 0],
        [6, 158, 193, 0],
      ]) {
        let a = new THREE.Mesh(new THREE.BoxGeometry(e, n, 4), E);
        (a.position.set(r, Id + 150 + i, -516), t.add(a));
      }
      let D = new THREE.Mesh(new THREE.BoxGeometry(380, 2, 8), E);
      (D.position.set(0, Id + 72, -514), t.add(D));
      for (let e = 0; e < 4; e++) {
        let n = new THREE.Mesh(
          new THREE.CylinderGeometry(0.5, 0.5, 6, 8),
          new THREE.MeshStandardMaterial({ color: `#f4f2ea`, roughness: 1 }),
        );
        ((n.rotation.z = Math.PI / 2),
          n.position.set(-120 + e * 14, Id + 73.5, -512),
          t.add(n));
      }
      for (let e of [-350, -150, 50])
        for (let n of [-120, 120]) {
          let r = new THREE.Mesh(
            new THREE.CylinderGeometry(1.6, 1.6, 120, 12),
            new THREE.MeshBasicMaterial({ color: new THREE.Color(`#f4fbff`).multiplyScalar(1.6) }),
          );
          ((r.rotation.z = Math.PI / 2),
            r.position.set(n, Id + 320 - 6, e),
            t.add(r));
        }
      let O = new THREE.Mesh(
        new RoundedBoxGeometry(150, 6, 70, 2, 1),
        new THREE.MeshStandardMaterial({ color: `#6b4325`, roughness: 0.45 }),
      );
      (O.position.set(110, Id + 78, -440),
        (O.castShadow = !0),
        t.add(O),
        (this.otherDesks = new THREE.Group()),
        t.add(this.otherDesks));
      for (let [e] of [
        [-150, -1],
        [-280, -1],
        [-410, 1],
      ])
        for (let t of [-120, 0, 120])
          (t !== 0 || e !== 0) && this.otherDesks.add(this.simpleDesk(t, e));
      for (let e of [-120, 120]) this.otherDesks.add(this.simpleDesk(e, 0));
      let k = new THREE.Mesh(
        new RoundedBoxGeometry(32, 40, 16, 4, 5),
        new THREE.MeshStandardMaterial({ color: `#23324f`, roughness: 0.9 }),
      );
      (k.position.set(62, Id + 20, 40),
        (k.rotation.y = 0.4),
        (k.castShadow = !0),
        t.add(k));
      let A = new THREE.MeshStandardMaterial({ color: `#b98d5d`, roughness: 0.85 });
      for (let e = 0; e < 3; e++) {
        let n = new THREE.Mesh(new THREE.BoxGeometry(17, 0.8, 24), A);
        (n.position.set(-118 + e * 1.2, 0.4 + e * 0.85, -4 + e * 0.6),
          (n.rotation.y = 0.15 * e - 0.2),
          (n.castShadow = !0),
          (n.receiveShadow = !0),
          t.add(n));
        let r = new THREE.Mesh(
          new THREE.PlaneGeometry(9, 4),
          new THREE.MeshStandardMaterial({ color: `#f5f1e6`, roughness: 0.9 }),
        );
        ((r.rotation.x = -Math.PI / 2), r.position.set(0, 0.41, -5), n.add(r));
      }
      let ee = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 24, 32), Dd(`steel`));
      (ee.position.set(108, 12, -10), (ee.castShadow = !0), t.add(ee));
      let j = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, 3, 32), Dd(`gloss:#1b4fae`));
      (j.position.set(108, 25.5, -10), t.add(j));
      let M = new THREE.Mesh(
        new RoundedBoxGeometry(18, 2.2, 9, 2, 0.6),
        new THREE.MeshPhysicalMaterial({
          color: `#c0392b`,
          metalness: 0.6,
          roughness: 0.35,
          clearcoat: 1,
        }),
      );
      (M.position.set(-130, 1.1, 12),
        (M.rotation.y = -0.3),
        (M.castShadow = !0),
        t.add(M));
    }
    simpleDesk(e, t) {
      let n = new THREE.Group();
      if (!this._deskMat) {
        let e = Vu({ W: 84, H: 46, seed: 99, tone: 2 }, 512);
        ((this._deskMat = new THREE.MeshPhysicalMaterial({
          map: e.map,
          roughness: 0.5,
          clearcoat: 0.3,
        })),
          (this._frameMat = new THREE.MeshStandardMaterial({
            color: `#2f4a3b`,
            roughness: 0.55,
            metalness: 0.35,
          })));
      }
      let r = new THREE.Mesh(new RoundedBoxGeometry(84, 3, 46, 2, 0.6), this._deskMat);
      return (
        (r.position.y = -1.5),
        (r.castShadow = r.receiveShadow = !0),
        n.add(r),
        this.frame(n, 84, 46, this._frameMat),
        n.position.set(e, 0, t),
        n
      );
    }
    frame(e, t, n, r) {
      let i = new THREE.CylinderGeometry(1.4, 1.4, 73, 10);
      for (let a of [-1, 1])
        for (let o of [-1, 1]) {
          let s = new THREE.Mesh(i, r);
          (s.position.set(a * (t / 2 - 4), Id + 36.5, o * (n / 2 - 4)),
            (s.castShadow = !0),
            e.add(s));
        }
      let a = new THREE.CylinderGeometry(1, 1, t - 8, 10);
      for (let t of [-1, 1]) {
        let i = new THREE.Mesh(a, r);
        ((i.rotation.z = Math.PI / 2),
          i.position.set(0, Id + 14, t * (n / 2 - 4)),
          e.add(i));
      }
      let o = new THREE.Mesh(new THREE.BoxGeometry(t - 6, 1.2, n - 12), r);
      (o.position.set(0, -16, -3), (o.receiveShadow = !0), e.add(o));
      let s = new THREE.Mesh(new RoundedBoxGeometry(t, 3, 26, 2, 0.6), this._deskMat || r);
      (s.position.set(0, Id + 44, n / 2 + 24),
        (s.castShadow = s.receiveShadow = !0),
        e.add(s));
      for (let i of [-1, 1]) {
        let a = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 43, 8), r);
        (a.position.set(i * (t / 2 - 5), Id + 21.5, n / 2 + 24), e.add(a));
      }
    }
    setDesk(e, t) {
      if (this.deskId === t) return;
      ((this.deskId = t), this.desk && this.room.remove(this.desk));
      let n = (this.desk = new THREE.Group()),
        r = Vu(e, this.quality === `high` ? 2048 : 1280),
        i = new THREE.MeshPhysicalMaterial({
          map: r.map,
          roughnessMap: r.roughnessMap,
          roughness: 1,
          normalMap: r.normalMap,
          normalScale: new THREE.Vector2(0.7, 0.7),
          clearcoat: 0.55,
          clearcoatRoughness: 0.2,
          clearcoatRoughnessMap: r.roughnessMap,
        }),
        a = new THREE.Mesh(new THREE.PlaneGeometry(e.W, e.H), i);
      ((a.rotation.x = -Math.PI / 2), (a.receiveShadow = !0), n.add(a));
      let o = new THREE.MeshPhysicalMaterial({ map: r.map, roughness: 0.55, clearcoat: 0.4 }),
        s = new THREE.Mesh(new RoundedBoxGeometry(e.W + 0.3, 3, e.H + 0.3, 3, 0.7), o);
      ((s.position.y = -1.52),
        (s.castShadow = !0),
        (s.receiveShadow = !0),
        n.add(s),
        (this._deskMat = this._deskMat || o),
        (this._frameMat =
          this._frameMat ||
          new THREE.MeshStandardMaterial({ color: `#2f4a3b`, roughness: 0.55, metalness: 0.35 })),
        this.frame(n, e.W, e.H, this._frameMat),
        this.room.add(n),
        (this.W = e.W),
        (this.H = e.H));
      let c = this.sun.shadow.camera;
      ((c.left = -e.W * 0.75),
        (c.right = e.W * 0.75),
        (c.top = e.H * 1.1),
        (c.bottom = -e.H * 1.1),
        c.updateProjectionMatrix(),
        this.otherDesks.children.forEach((t) => {
          t.visible = !(
            Math.abs(t.position.z) < 10 && Math.abs(t.position.x) < e.W / 2 + 46
          );
        }));
    }
    penMesh(e) {
      let t = this.pens.get(e);
      return (
        t ||
          ((t = Fd(e.def)),
          t.add(this.contactShadow(e.P)),
          this.pens.set(e, t),
          this.scene.add(t)),
        t
      );
    }
    contactShadow(e) {
      if (!this._aoTex) {
        let e = document.createElement(`canvas`);
        ((e.width = 256), (e.height = 64));
        let t = e.getContext(`2d`);
        ((t.filter = `blur(10px)`),
          (t.fillStyle = `rgba(0,0,0,1)`),
          t.beginPath(),
          t.roundRect(24, 22, 208, 20, 10),
          t.fill(),
          (this._aoTex = new THREE.CanvasTexture(e)));
      }
      let t = e.rmax * 2 + 1.4,
        n = new THREE.PlaneGeometry(e.L * 1.12, t * 2.2);
      (n.rotateX(-Math.PI / 2), n.translate(e.L / 2 - e.zc, 0, 0));
      let r = new THREE.Mesh(
        n,
        new THREE.MeshBasicMaterial({
          map: this._aoTex,
          transparent: !0,
          opacity: 0.55,
          depthWrite: !1,
          toneMapped: !1,
          color: 0,
        }),
      );
      return (
        (r.material.alphaMap = this._aoTex),
        (r.material.map = null),
        (r.renderOrder = 1),
        (r.name = `ao`),
        r
      );
    }
    clearPens() {
      for (let e of this.pens.values()) this.scene.remove(e);
      this.pens.clear();
    }
    syncPen(e) {
      let t = this.penMesh(e),
        n = t.userData;
      if (e.state === `alive`)
        ((t.visible = !0),
          (n.ao ||= t.getObjectByName(`ao`)),
          n.ao && ((n.ao.visible = !0), (n.ao.position.y = 0.03 - n.baseY)),
          t.position.set(e.x - this.W / 2, n.baseY, e.y - this.H / 2),
          t.quaternion.setFromAxisAngle(Vd, -e.a),
          (n.tilt.rotation.z =
            n.tilt.userData.base ?? (n.tilt.userData.base = n.tilt.rotation.z)),
          (n.roll.rotation.x = e.rollA));
      else if (e.fall) {
        let r = e.fall;
        (t.position.set(r.x - this.W / 2, r.y, r.z - this.H / 2),
          Hd.set(r.ax, r.ay, r.az).normalize(),
          t.quaternion.setFromUnitVectors(Bd, Hd),
          n.ao && (n.ao.visible = !1),
          (n.tilt.rotation.z = 0),
          (n.roll.rotation.x = r.roll));
      } else e.state === `out` && (t.visible = !1);
    }
    setShowcase(e) {
      for (let e of this.showcase) this.scene.remove(e);
      this.showcase = [];
      for (let t of e) {
        let e = Fd(Q[t.id]),
          n = this.contactShadow(e.userData.P);
        ((n.position.y = 0.03 - e.userData.baseY),
          e.add(n),
          e.position.set(t.x, e.userData.baseY, t.z),
          e.quaternion.setFromAxisAngle(Vd, t.yaw || 0),
          (e.userData.roll.rotation.x = t.roll || 0),
          (e.userData.spin = t.spin || 0),
          this.scene.add(e),
          this.showcase.push(e));
      }
    }
    buildGizmos() {
      let e = (this.giz = new THREE.Group());
      this.scene.add(e);
      let t = (e, t) =>
          new THREE.MeshBasicMaterial({
            color: e,
            transparent: !0,
            opacity: t,
            depthWrite: !1,
            toneMapped: !1,
          }),
        n = new THREE.Shape();
      (n.moveTo(0, -0.12),
        n.lineTo(0.78, -0.12),
        n.lineTo(0.78, -0.34),
        n.lineTo(1, 0),
        n.lineTo(0.78, 0.34),
        n.lineTo(0.78, 0.12),
        n.lineTo(0, 0.12),
        n.closePath());
      let r = new THREE.ShapeGeometry(n);
      (r.rotateX(-Math.PI / 2),
        (this.arrow = new THREE.Mesh(r, t(`#ffffff`, 0.9))),
        (this.arrow.renderOrder = 10),
        e.add(this.arrow));
      let i = new THREE.PlaneGeometry(1, 0.1);
      (i.rotateX(-Math.PI / 2),
        i.translate(0.5, 0, 0),
        (this.band = new THREE.Mesh(i, t(`#ffffff`, 0.35))),
        (this.band.renderOrder = 10),
        e.add(this.band),
        (this.tip = new THREE.Mesh(
          new THREE.RingGeometry(0.55, 0.75, 32).rotateX(-Math.PI / 2),
          t(`#ffffff`, 0.7),
        )),
        (this.tip.renderOrder = 10),
        e.add(this.tip),
        (this.dots = new THREE.InstancedMesh(
          new THREE.CircleGeometry(0.2, 12).rotateX(-Math.PI / 2),
          t(`#ffffff`, 0.75),
          90,
        )),
        (this.dots.renderOrder = 10),
        (this.dots.count = 0),
        e.add(this.dots),
        (this.ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 8, 40), t(`#ffffff`, 0.95))),
        (this.ring.renderOrder = 11),
        e.add(this.ring),
        (this.spinArc = new THREE.Mesh(new THREE.BufferGeometry(), t(`#b9a6ff`, 0.85))),
        (this.spinArc.renderOrder = 10),
        e.add(this.spinArc),
        (this.slipCone = new THREE.Mesh(new THREE.BufferGeometry(), t(`#ff6b6b`, 0.16))),
        (this.slipCone.renderOrder = 9),
        e.add(this.slipCone),
        (this.coms = [0, 1].map(() => {
          let n = new THREE.Mesh(
            new THREE.RingGeometry(0.28, 0.42, 24).rotateX(-Math.PI / 2),
            t(`#ffffff`, 0.75),
          );
          return ((n.renderOrder = 10), (n.visible = !1), e.add(n), n);
        })));
      let a = (() => {
        let e = document.createElement(`canvas`);
        ((e.width = 128), (e.height = 32));
        let t = e.getContext(`2d`),
          n = t.createLinearGradient(0, 32, 0, 0);
        (n.addColorStop(0, `rgba(255,70,60,0.95)`),
          n.addColorStop(1, `rgba(255,70,60,0)`),
          (t.fillStyle = n),
          t.fillRect(0, 0, 128, 32));
        let r = t.createLinearGradient(0, 0, 128, 0);
        return (
          r.addColorStop(0, `rgba(0,0,0,1)`),
          r.addColorStop(0.3, `rgba(0,0,0,0)`),
          r.addColorStop(0.7, `rgba(0,0,0,0)`),
          r.addColorStop(1, `rgba(0,0,0,1)`),
          (t.globalCompositeOperation = `destination-out`),
          (t.fillStyle = r),
          t.fillRect(0, 0, 128, 32),
          new THREE.CanvasTexture(e)
        );
      })();
      ((this.glows = [0, 1].map(() => {
        let e = new THREE.PlaneGeometry(16, 3);
        (e.rotateX(-Math.PI / 2), e.translate(0, 0, -1.5));
        let t = new THREE.Mesh(
          e,
          new THREE.MeshBasicMaterial({
            map: a,
            transparent: !0,
            opacity: 0,
            depthWrite: !1,
            toneMapped: !1,
            blending: 2,
          }),
        );
        return ((t.renderOrder = 9), this.scene.add(t), t);
      })),
        this.hideAim());
    }
    hideAim() {
      for (let e of [
        this.arrow,
        this.band,
        this.tip,
        this.dots,
        this.ring,
        this.spinArc,
        this.slipCone,
      ])
        e.visible = !1;
    }
    showComs(e, t) {
      this.coms.forEach((n, r) => {
        let i = e[r];
        ((n.visible = !!(t && i && i.state === `alive`)),
          n.visible &&
            n.position.set(i.x - this.W / 2, 0.06, i.y - this.H / 2));
      });
    }
    edgeGlow(e, t, n) {
      let r = this.glows[e];
      if (!t || t.state !== `alive` || n <= 0) {
        r.material.opacity = 0;
        return;
      }
      let i = this.W,
        a = this.H,
        o = [t.x, i - t.x, t.y, a - t.y],
        s = o.indexOf(Math.min(...o)),
        c = t.x - i / 2,
        l = t.y - a / 2;
      (s === 0 &&
        (r.position.set(-i / 2, 0.08, l), (r.rotation.y = -Math.PI / 2)),
        s === 1 &&
          (r.position.set(i / 2, 0.08, l), (r.rotation.y = Math.PI / 2)),
        s === 2 && (r.position.set(c, 0.08, -a / 2), (r.rotation.y = Math.PI)),
        s === 3 && (r.position.set(c, 0.08, a / 2), (r.rotation.y = 0)),
        (r.material.opacity = n));
    }
    showAim(e) {
      let t = this.W / 2,
        n = this.H / 2,
        r = 0.07,
        i = new THREE.Color(e.color),
        a = 2.5 + e.power * 12;
      if (
        ((this.arrow.visible = !0),
        this.arrow.material.color.copy(i),
        this.arrow.position.set(e.px - t, 0.08, e.py - n),
        this.arrow.rotation.set(0, -e.dir, 0),
        this.arrow.scale.set(a, 1, 1 + e.power * 0.6),
        e.fx != null)
      ) {
        let i = e.fx - e.px,
          a = e.fy - e.py,
          o = Math.hypot(i, a);
        ((this.band.visible = o > 0.3),
          this.band.position.set(e.px - t, r, e.py - n),
          this.band.rotation.set(0, -Math.atan2(a, i), 0),
          this.band.scale.set(o, 1, 1),
          (this.tip.visible = !0),
          this.tip.position.set(e.fx - t, r, e.fy - n));
      } else ((this.band.visible = !1), (this.tip.visible = !1));
      let o = e.body,
        s = o.P.rmax + 0.1;
      ((this.ring.visible = !0),
        this.ring.scale.setScalar(s),
        this.ring.material.color.copy(i),
        this.ring.position.set(
          e.px - t,
          this.pens.get(o) ? this.pens.get(o).userData.baseY : s,
          e.py - n,
        ),
        this.ring.rotation.set(0, Math.PI / 2 - o.a, 0));
      let c = e.path || [],
        l = 0,
        u = new THREE.Object3D(),
        d = 0,
        f = 0;
      for (let i = 1; i < c.length && l < 90; i++) {
        let a = Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]);
        for (; f <= d + a && l < 90 && f <= (e.pathLimit ?? 1 / 0);) {
          let o = a ? (f - d) / a : 0;
          u.position.set(
            c[i - 1][0] + (c[i][0] - c[i - 1][0]) * o - t,
            r,
            c[i - 1][1] + (c[i][1] - c[i - 1][1]) * o - n,
          );
          let s = 1 - (f / Math.max(1, e.pathLimit || 60)) * 0.6;
          (u.scale.setScalar(Math.max(0.3, s)),
            u.updateMatrix(),
            this.dots.setMatrixAt(l++, u.matrix),
            (f += 1.3));
        }
        d += a;
      }
      if (
        ((this.dots.count = l),
        (this.dots.visible = l > 0),
        (this.dots.instanceMatrix.needsUpdate = !0),
        Math.abs(e.omega || 0) > 1.5)
      ) {
        let i = Math.min(Math.PI * 1.6, Math.abs(e.omega) / 12),
          a = o.L * 0.34;
        this.spinArc.geometry.dispose();
        let s = -o.a + Math.PI / 2,
          c = new THREE.RingGeometry(a - 0.12, a + 0.12, 48, 1, e.omega > 0 ? s - i : s, i);
        (c.rotateX(-Math.PI / 2),
          (this.spinArc.geometry = c),
          this.spinArc.position.set(o.x - t, r, o.y - n),
          (this.spinArc.visible = !0));
      } else this.spinArc.visible = !1;
      if (e.slip > 0.01) {
        this.slipCone.geometry.dispose();
        let r = new THREE.CircleGeometry(6 + e.power * 12, 24, -e.dir - e.slip * 2, e.slip * 4);
        (r.rotateX(-Math.PI / 2),
          (this.slipCone.geometry = r),
          this.slipCone.position.set(e.px - t, 0.060000000000000005, e.py - n),
          (this.slipCone.visible = !0));
      } else this.slipCone.visible = !1;
    }
    buildComposer() {
      let e = this.renderer,
        t = (this.composer = new EffectComposer(e));
      (t.addPass(new RenderPass(this.scene, this.camera)),
        (this.bokeh = new BokehPass(this.scene, this.camera, {
          focus: 80,
          aperture: 18e-6,
          maxblur: 0.007,
        })),
        t.addPass(this.bokeh),
        (this.bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.16, 0.5, 0.97)),
        t.addPass(this.bloom),
        t.addPass(new OutputPass()),
        (this.final = new ShaderPass(Ld)),
        t.addPass(this.final),
        this.applyQuality());
    }
    applyQuality() {
      let e = this.quality === `high`;
      ((this.bokeh.enabled = e),
        (this.bloom.enabled = e),
        this.renderer.setPixelRatio(
          Math.min(window.devicePixelRatio, e ? 2 : 1.25),
        ),
        this.resize());
    }
    resize() {
      let e = window.innerWidth,
        t = window.innerHeight;
      (this.renderer.setSize(e, t, !1),
        this.composer.setSize(e, t),
        (this.camera.aspect = e / t),
        this.camera.updateProjectionMatrix(),
        this.final && (this.final.uniforms.aspect.value = e / t),
        (this.view = { w: e, h: t }));
    }
    ray(e, t) {
      let n = this.canvas.getBoundingClientRect();
      return (
        Ud.set(
          ((e - n.left) / n.width) * 2 - 1,
          -((t - n.top) / n.height) * 2 + 1,
        ),
        Wd.setFromCamera(Ud, this.camera),
        Wd.ray
      );
    }
    pick(e, t, n = 0.45) {
      let r = this.ray(e, t);
      return (
        Gd.set(Vd, -n),
        r.intersectPlane(Gd, Hd) ? [Hd.x + this.W / 2, Hd.z + this.H / 2] : null
      );
    }
    toScreen(e, t, n = 0.45) {
      return (
        Hd.set(e - this.W / 2, n, t - this.H / 2).project(this.camera),
        [(Hd.x * 0.5 + 0.5) * this.view.w, (-Hd.y * 0.5 + 0.5) * this.view.h]
      );
    }
    worldToScreen(e) {
      return (
        Hd.copy(e).project(this.camera),
        [(Hd.x * 0.5 + 0.5) * this.view.w, (-Hd.y * 0.5 + 0.5) * this.view.h]
      );
    }
    cmPerPx(e) {
      return (
        (2 * e * Math.tan((this.camera.fov * Math.PI) / 360)) / this.view.h
      );
    }
    render(e) {
      if (
        ((this.time += e),
        this.rig.update(e),
        this.rig.apply(this.camera),
        this.bokeh.enabled)
      ) {
        let e = this.camera.position.distanceTo(this.rig.tgt);
        ((this.bokeh.uniforms.focus.value = e),
          (this.bokeh.uniforms.aperture.value = this.aperture ?? 18e-6));
      }
      this.final.uniforms.time.value = this.time;
      let t = +!!this.letterbox;
      this.final.uniforms.letterbox.value +=
        (t - this.final.uniforms.letterbox.value) * Math.min(1, e * 5);
      let n = this.dust.geometry.attributes.position;
      for (let e = 0; e < n.count; e++)
        ((n.array[e * 3 + 1] += Math.sin(this.time * 0.3 + e) * 0.006),
          (n.array[e * 3] += Math.cos(this.time * 0.2 + e * 1.7) * 0.005));
      n.needsUpdate = !0;
      for (let t of this.showcase)
        t.userData.spin && t.rotateY(t.userData.spin * e);
      if (
        (this.composer.render(e),
        this.frameTimes.push(e),
        this.frameTimes.length > 120)
      ) {
        let e =
          this.frameTimes.reduce((e, t) => e + t, 0) / this.frameTimes.length;
        ((this.frameTimes = []),
          e > 1 / 38 &&
            this.quality === `high` &&
            ((this.quality = `low`), this.applyQuality()));
      }
    }
    thumbnails(e, t = 300, n = 70) {
      let r = new THREE.WebGLRenderer({ antialias: !0, alpha: !0, preserveDrawingBuffer: !0 });
      (r.setPixelRatio(2),
        r.setSize(t, n, !1),
        (r.toneMapping = 4),
        (r.outputColorSpace = THREE.SRGBColorSpace));
      let i = new THREE.Scene();
      ((i.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture),
        (i.environmentIntensity = 0.8));
      let a = new THREE.DirectionalLight(`#ffffff`, 2.2);
      (a.position.set(-20, 40, 30), i.add(a));
      let o = new THREE.OrthographicCamera(-t / 2, t / 2, n / 2, -n / 2, 0.1, 100);
      (o.position.set(0, 30, 6), o.lookAt(0, 0, 0));
      let s = {};
      for (let a of e) {
        let e = Fd(Q[a]),
          c = e.userData.P,
          l = (t * 0.86) / (c.L + 0.5);
        ((o.left = -t / 2 / l),
          (o.right = t / 2 / l),
          (o.top = n / 2 / l),
          (o.bottom = -n / 2 / l),
          o.updateProjectionMatrix(),
          e.position.set(-(c.L / 2 - c.zc), 0, 0),
          (e.userData.tilt.rotation.z = 0),
          (e.userData.roll.rotation.x = -0.35),
          i.add(e),
          r.render(i, o),
          (s[a] = r.domElement.toDataURL(`image/png`)),
          i.remove(e));
      }
      return (r.dispose(), s);
    }
  },
  Bd = new THREE.Vector3(1, 0, 0),
  Vd = new THREE.Vector3(0, 1, 0),
  Hd = new THREE.Vector3(),
  Ud = new THREE.Vector2(),
  Wd = new THREE.Raycaster(),
  Gd = new THREE.Plane();
function Kd(e, t, n, r) {
  let i = e.clone();
  for (let e of i.bodies) e.touched = !1;
  Sd(i, i.bodies[t], n, null);
  let a = 1 / 60;
  for (let e = 0; e < r && (i.step(a, 4), !i.settled()); e += a);
  for (let e of i.bodies)
    if (e.state === `alive` && e.moving()) {
      let t = e.speed();
      if (t > 0) {
        let n = (t * t) / 450.36,
          r = e.x + (e.vx / t) * n,
          a = e.y + (e.vy / t) * n;
        (r < 0 || a < 0 || r > i.W || a > i.H) && (e.state = `out`);
      }
    }
  return i;
}
function qd(e, t, n, r, i, a) {
  let o = t.bodies[n],
    s = t.bodies[r],
    c = o.state !== `alive`,
    l = s.state !== `alive`,
    u = Math.min(t.W, t.H) / 2;
  if (c) return -2e3 * (0.4 + i.safety) + (l ? 300 : 0);
  let d = 0;
  if (l) d += 1200;
  else {
    let n = Cd(t, s.x, s.y);
    d += (1 - Math.min(1, n / u)) * 220 * i.aggression;
    let a = e.bodies[r];
    d += Math.max(0, Cd(e, a.x, a.y) - n) * 6 * i.aggression;
  }
  let f = Cd(t, o.x, o.y);
  if (
    ((d += Math.min(1, f / u) * 180 * i.safety),
    f < 4 && (d -= (4 - f) * 60 * i.safety),
    !l)
  ) {
    let e = Math.hypot(o.x - s.x, o.y - s.y);
    e < 10 && (d -= (10 - e) * 4 * i.safety);
  }
  return (o.touched && (d += 15), d + a() * 25);
}
var Jd = class {
    constructor(e, t, n, r, i) {
      (Object.assign(this, { world: e, idx: t, oppIdx: n, ai: r, rng: i }),
        (this.best = null),
        (this.bestScore = -1 / 0),
        (this.done = 0),
        (this.total = r.samples),
        (this.me = e.bodies[t]),
        (this.opp = e.bodies[n]));
    }
    candidate() {
      let { me: e, opp: t, ai: n, rng: r } = this,
        i,
        a = r();
      i =
        a < 0.35
          ? e.t1 - r() * 1.3
          : a < 0.6
            ? e.t0 + r() * 1.3
            : e.t0 + 0.5 + r() * (e.L - 1);
      let [o, s] = e.pointAt(i),
        c;
      if (r() < 0.78) {
        let [e, n] = t.pointAt(t.t0 + r() * t.L);
        c = Math.atan2(n - s, e - o) + bd(r) * 0.25;
      } else c = r() * Math.PI * 2;
      c = vd(e, i, c).dir;
      let l = Math.hypot(e.x - t.x, e.y - t.y);
      return {
        s: i,
        dir: c,
        power: n.pMin + r() * (n.pMax - n.pMin),
        mode: l < 22 && r() < n.shove ? `shove` : `flick`,
      };
    }
    work(e) {
      for (let t = 0; t < e && this.done < this.total; t++, this.done++) {
        let e = this.candidate(),
          t = qd(
            this.world,
            Kd(this.world, this.idx, e, 5),
            this.idx,
            this.oppIdx,
            this.ai,
            this.rng,
          );
        t > this.bestScore && ((this.bestScore = t), (this.best = e));
      }
      return this.done >= this.total;
    }
    final() {
      let { ai: e, rng: t } = this,
        n = this.best || this.candidate();
      return {
        s: n.s,
        dir: n.dir + bd(t) * e.angleNoise,
        power: Math.max(
          0.08,
          Math.min(1, n.power * (1 + bd(t) * e.powerNoise)),
        ),
        mode: n.mode,
      };
    }
  },
  $ = null,
  Yd = null,
  Xd = null,
  Zd = null,
  Qd = null,
  $d = null,
  ef = !1,
  tf = 0;
function nf() {
  if ($) return $;
  let e = window.AudioContext || window.webkitAudioContext;
  if (!e) return null;
  (($ = new e()),
    (Yd = $.createGain()),
    (Yd.gain.value = 0.8),
    Yd.connect($.destination),
    (Xd = $.createGain()),
    (Xd.gain.value = 1),
    Xd.connect(Yd));
  let t = $.createConvolver(),
    n = $.sampleRate * 1.3,
    r = $.createBuffer(2, n, $.sampleRate);
  for (let e = 0; e < 2; e++) {
    let t = r.getChannelData(e);
    for (let e = 0; e < n; e++) {
      let r = e / $.sampleRate;
      t[e] =
        (Math.random() * 2 - 1) *
        (1 - e / n) ** 3.2 *
        (r < 0.012 ? 0 : 1) *
        (1 + (r < 0.06 ? 1.5 * Math.random() : 0));
    }
  }
  ((t.buffer = r),
    (Zd = $.createGain()),
    (Zd.gain.value = 0.22),
    t.connect(Zd),
    Zd.connect(Yd),
    (Xd.conv = t),
    (Qd = $.createBuffer(1, $.sampleRate, $.sampleRate)));
  let i = Qd.getChannelData(0);
  for (let e = 0; e < i.length; e++) i[e] = Math.random() * 2 - 1;
  return $;
}
var rf = (e, t) => {
  e.connect(Xd);
  let n = $.createGain();
  ((n.gain.value = t ?? 1), e.connect(n), n.connect(Xd.conv));
};
function af(e, t, n, r, i, a, o) {
  let s = $.createBufferSource();
  s.buffer = Qd;
  let c = $.createBiquadFilter();
  ((c.type = a || `bandpass`), (c.frequency.value = n), (c.Q.value = r));
  let l = $.createGain();
  (l.gain.setValueAtTime(i, e),
    l.gain.exponentialRampToValueAtTime(1e-4, e + t),
    s.connect(c),
    c.connect(l),
    rf(l, o),
    s.start(e, Math.random() * 0.5),
    s.stop(e + t + 0.05));
}
function of(e, t, n, r, i, a) {
  let o = $.createOscillator();
  ((o.type = i || `sine`), o.frequency.setValueAtTime(t, e));
  let s = $.createGain();
  (s.gain.setValueAtTime(1e-4, e),
    s.gain.exponentialRampToValueAtTime(r, e + 0.003),
    s.gain.exponentialRampToValueAtTime(1e-4, e + n),
    o.connect(s),
    rf(s, a),
    o.start(e),
    o.stop(e + n + 0.05));
}
var sf = {
    plastic: (e, t, n) => {
      (af(e, 0.03 + t * 0.02, 2400 * n, 2.5, 0.25 + t * 0.7),
        of(e, 1700 * n, 0.045, 0.07 * (0.3 + t), `triangle`),
        of(e, 3900 * n, 0.025, 0.03 * t, `sine`));
    },
    rubber: (e, t) => {
      (af(e, 0.05, 520, 1.2, 0.35 + t * 0.6, `lowpass`),
        of(e, 180, 0.06, 0.1 * (0.3 + t)));
    },
    metal: (e, t, n) => {
      (af(e, 0.02, 5200, 4, 0.3 + t * 0.5),
        [1, 2.76, 5.4, 8.93].forEach((r, i) =>
          of(e, 1850 * n * r, 0.5 / (i + 1), (0.09 * (0.3 + t)) / (i + 1)),
        ));
    },
    resin: (e, t, n) => {
      (af(e, 0.04, 1500 * n, 2, 0.3 + t * 0.6),
        of(e, 900 * n, 0.09, 0.08 * (0.3 + t), `triangle`));
    },
    wood: (e, t, n) => {
      (af(e, 0.04, 1100 * n, 3, 0.3 + t * 0.6),
        of(e, 620 * n, 0.08, 0.1 * (0.3 + t), `triangle`));
    },
  },
  cf = {
    unlock() {
      let e = nf();
      e && e.state === `suspended` && e.resume();
    },
    get muted() {
      return ef;
    },
    setMuted(e) {
      ((ef = e), Yd && (Yd.gain.value = e ? 0 : 0.8));
    },
    hit(e, t, n, r, i) {
      if (!nf() || ef) return;
      let a = $.currentTime;
      if (a - tf < 0.025) return;
      tf = a;
      let o = Math.min(1, e / 2600),
        s = (8 / Math.max(r || 8, i || 8)) ** 0.25;
      (sf[t] ? sf[t](a, o, s) : sf.plastic(a, o, s),
        n !== t && (sf[n] || sf.plastic)(a + 0.002, o * 0.7, s * 1.05));
    },
    flick(e) {
      if (!nf() || ef) return;
      let t = $.currentTime;
      (af(t, 0.02, 3200, 3, 0.3 + e * 0.6),
        of(t, 230 + e * 120, 0.05, 0.18 * (0.3 + e)));
    },
    clip(e) {
      if (!nf() || ef) return;
      let t = $.currentTime;
      (af(t, 0.025, 3400, 5, 0.15 * e),
        of(t, 2600, 0.04, 0.03 * e, `triangle`));
    },
    roll(e) {
      nf() && !ef && af($.currentTime, 0.05, 700, 0.8, 0.04 * e, `lowpass`);
    },
    floor(e, t) {
      if (!nf() || ef) return;
      let n = $.currentTime,
        r = Math.min(1, e / 450);
      (af(
        n,
        0.035,
        t === `metal` ? 5200 : 3e3,
        3,
        0.4 + r * 0.8,
        `bandpass`,
        1.8,
      ),
        t === `metal`
          ? [1, 2.76, 5.4].forEach((e, t) =>
              of(n, 2100 * e, 0.7 / (t + 1), (0.12 * r) / (t + 1), `sine`, 1.8),
            )
          : of(n, 1900 + Math.random() * 400, 0.06, 0.12 * r, `triangle`, 1.8));
    },
    whoosh() {
      if (!nf() || ef) return;
      let e = $.currentTime,
        t = $.createBufferSource();
      t.buffer = Qd;
      let n = $.createBiquadFilter();
      ((n.type = `bandpass`),
        (n.Q.value = 0.7),
        n.frequency.setValueAtTime(300, e),
        n.frequency.exponentialRampToValueAtTime(1800, e + 0.6));
      let r = $.createGain();
      (r.gain.setValueAtTime(1e-4, e),
        r.gain.exponentialRampToValueAtTime(0.12, e + 0.4),
        r.gain.exponentialRampToValueAtTime(1e-4, e + 0.9),
        t.connect(n),
        n.connect(r),
        rf(r, 1),
        t.start(e),
        t.stop(e + 1));
    },
    bell() {
      if (!nf() || ef) return;
      let e = $.currentTime;
      for (let t = 0; t < 26; t++)
        (of(e + t * 0.045, 1180, 0.05, 0.08, `square`, 1.2),
          of(e + t * 0.045, 2360, 0.04, 0.03, `square`, 1.2));
    },
    ui() {
      nf() && !ef && af($.currentTime, 0.015, 2600, 4, 0.12);
    },
    sting(e) {
      if (!nf() || ef) return;
      let t = $.currentTime;
      (e ? [392, 523, 659, 784] : [392, 349, 311, 262]).forEach((e, n) => {
        (of(t + n * 0.09, e, 0.9, 0.06, `triangle`, 1.5),
          of(t + n * 0.09, e * 2, 0.5, 0.02, `sine`, 1.5));
      });
    },
    coin() {
      if (!nf() || ef) return;
      let e = $.currentTime;
      (of(e, 1568, 0.12, 0.07, `sine`, 0.8),
        of(e + 0.07, 2093, 0.35, 0.07, `sine`, 0.8));
    },
    ambience(e) {
      if (nf()) {
        if (e && !$d) {
          let e = $.createBufferSource();
          ((e.buffer = Qd), (e.loop = !0));
          let t = $.createBiquadFilter();
          ((t.type = `lowpass`), (t.frequency.value = 380));
          let n = $.createGain();
          n.gain.value = 0;
          let r = $.createOscillator();
          r.frequency.value = 96;
          let i = $.createGain();
          i.gain.value = 0.006;
          let a = $.createOscillator();
          a.frequency.value = 4.2;
          let o = $.createGain();
          ((o.gain.value = 0.004),
            a.connect(o),
            o.connect(i.gain),
            e.connect(t),
            t.connect(n),
            n.connect(Yd),
            r.connect(i),
            i.connect(Yd),
            e.start(),
            r.start(),
            a.start(),
            n.gain.linearRampToValueAtTime(0.05, $.currentTime + 2),
            ($d = { src: e, fan: r, lfo: a, g: n }));
        } else if (!e && $d) {
          let e = $d;
          (($d = null),
            e.g.gain.linearRampToValueAtTime(0, $.currentTime + 0.5),
            setTimeout(() => {
              (e.src.stop(), e.fan.stop(), e.lfo.stop());
            }, 600));
        }
      }
    },
  },
  lf = 24,
  uf = 2,
  df = 1 / 120,
  ff = [`#5fe0a8`, `#ff7a6b`],
  pf = (e) => document.getElementById(e),
  mf = (e, t, n) => new THREE.Vector3(e, t, n),
  hf = class {
    constructor(e, t) {
      ((this.stage = e),
        (this.opts = t),
        (this.players = t.players),
        (this.desk = Yu[t.desk] || Yu.classic),
        e.setDesk(this.desk, t.desk),
        e.setShowcase([]),
        (this.rng = Math.random),
        (this.wins = [0, 0]),
        (this.round = 0),
        (this.modes = [`flick`, `flick`]),
        (this.timeScale = 1),
        (this.acc = 0),
        (this.hitStop = 0),
        (this.aim = null),
        (this.over = !1),
        (this.paused = !1),
        (this.topView = !1),
        (this.starter = Math.random() < 0.5 ? 0 : 1),
        (this.koCam = null),
        lbHook(`matchStart`, this),
        this.setupHud(),
        cf.ambience(!0),
        this.startRound(),
        t.opp && setTimeout(() => this.say(`intro`), 1400));
    }
    W2() {
      return this.desk.W / 2;
    }
    H2() {
      return this.desk.H / 2;
    }
    wpos(e) {
      return mf(e.x - this.W2(), 0, e.y - this.H2());
    }
    startRound() {
      this.round++;
      lbHook(`roundStart`, this);
      let { W: e, H: t } = this.desk,
        n = new _d(e, t),
        r = (e, t) => e + Math.random() * (t - e);
      (this.players.forEach((i, a) => {
        let o = (a === 0 ? 0.3 : 0.7) * e,
          s =
            Math.PI / 2 + r(-0.45, 0.45) + (Math.random() < 0.5 ? Math.PI : 0);
        n.add(
          new md(Q[i.penId], o + r(-2, 2), t * 0.5 + r(-0.1, 0.1) * t, s, a),
        );
      }),
        (this.world = n),
        this.stage.clearPens());
      for (let e of n.bodies) this.stage.syncPen(e);
      ((this.turnsTaken = 0),
        (this.turn = this.starter),
        (this.state = `intro`),
        (this.koCam = null),
        (this.stage.letterbox = !0));
      let i = this.round % 2 ? 1 : -1;
      (this.stage.rig.shot(mf(i * (e / 2 + 26), 7, 6), mf(0, 0, 0), {
        snap: !0,
        fov: 28,
      }),
        this.stage.rig.shot(mf(i * 20, 20, 30), mf(0, 0, 0), {
          lambda: 1.2,
          fov: 30,
        }),
        cf.whoosh());
      let a = this.players[this.turn];
      (this.banner(
        `Round ${this.round}`,
        `${a.name} ${a.name === `You` ? `go` : `goes`} first · ${this.desk.name}`,
        2,
        () => {
          ((this.stage.letterbox = !1), this.beginTurn());
        },
      ),
        this.updateHud());
    }
    beginTurn() {
      if (this.over) return;
      let e = this.players[this.turn];
      ((this.aim = null),
        this.world.bodies.forEach((e) => (e.touched = !1)),
        e.ai
          ? ((this.state = `ai-think`),
            (this.thinkT = 0),
            (this.thinker = new Jd(
              this.world,
              this.turn,
              1 - this.turn,
              e.ai,
              this.rng,
            )))
          : ((this.state = `aim`),
            this.opts.mode === `local` && this.toast(`${e.name}, your flick`)),
        this.frameAim(),
        this.updateHud(),
        lbHook(`turnStart`, this, !!e.ai));
    }
    frameAim() {
      let e = this.stage,
        { W: t, H: n } = this.desk,
        r = e.view.w / e.view.h,
        i = r < 0.9;
      if (this.topView) {
        let a = i ? n : t,
          o = i ? t : n,
          s =
            (Math.max(a / Math.max(0.4, r), o) * 0.58) /
            Math.tan((30 * Math.PI) / 360);
        e.rig.shot(i ? mf(-0.01, s, 0) : mf(0, s, 0.01), mf(0, 0, 0), {
          lambda: 3,
          fov: 30,
        });
        return;
      }
      let a = this.world.bodies.filter((e) => e.state === `alive`),
        o = this.world.bodies[this.turn],
        s = mf(0, 0, 0);
      (a.forEach((e) => s.add(this.wpos(e))),
        s.multiplyScalar(1 / Math.max(1, a.length)),
        o.state === `alive` && s.lerp(this.wpos(o), 0.35));
      let c = 20;
      a.length === 2 && (c = this.wpos(a[0]).distanceTo(this.wpos(a[1])));
      let l = cd(c * 1.15 + 48, 62, 125),
        u = this.players[this.turn].ai;
      if (i) {
        l = cd(c * 1.25 + 40, 60, 120) * (1 + (0.9 - r) * 0.5);
        let t = (58 * Math.PI) / 180;
        e.rig.shot(
          mf(s.x - l * Math.cos(t), l * Math.sin(t), s.z * 0.6 + 4),
          s,
          { lambda: 2.4, fov: 34 },
        );
        return;
      }
      let d = (54 * Math.PI) / 180,
        f = u ? s.x * 0.6 + 6 : s.x * 0.6 - 6;
      e.rig.shot(mf(f, l * Math.sin(d), s.z + l * Math.cos(d)), s, {
        lambda: 2.4,
        fov: 30,
      });
    }
    frameAction() {
      let e = this.world.bodies.filter(
          (e) => e.state === `alive` && e.moving(),
        ),
        t = e.length ? e : this.world.bodies.filter((e) => e.state === `alive`);
      if (!t.length) return;
      let n = mf(0, 0, 0);
      (t.forEach((e) => n.add(this.wpos(e))),
        n.multiplyScalar(1 / t.length),
        this.stage.view.w / this.stage.view.h < 0.9
          ? this.stage.rig.shot(mf(n.x - 44, 67.2, n.z * 0.6 + 3), n, {
              lambda: 2.2,
              fov: 34,
            })
          : this.stage.rig.shot(mf(n.x * 0.75, 39.68, n.z + 49.92), n, {
              lambda: 2.2,
              fov: 30,
            }));
    }
    startKoCam(e) {
      let { W: t, H: n } = this.desk,
        r = 0,
        i = 0;
      (e.x < 0 ? (r = -1) : e.x > t && (r = 1),
        e.y < 0 ? (i = -1) : e.y > n && (i = 1));
      let a = mf(r, 0, i).normalize(),
        o = mf(-a.z, 0, a.x);
      o.z < 0 && o.multiplyScalar(-1);
      let s = mf(cd(e.x, 0, t) - t / 2, 0, cd(e.y, 0, n) - n / 2);
      ((this.koCam = {
        body: e,
        pos: s
          .clone()
          .addScaledVector(a, 58)
          .addScaledVector(o, 38)
          .add(mf(0, 6, 0)),
        t: 0,
      }),
        this.stage.rig.shot(this.koCam.pos, s.clone().add(mf(0, -14, 0)), {
          lambda: 4,
          fov: 36,
        }),
        (this.stage.letterbox = !0),
        (this.stage.aperture = 4e-5),
        cf.whoosh());
    }
    fire(e) {
      lbHook(`flick`, this, !this.players[this.turn].ai);
      let t = this.world.bodies[this.turn],
        n = Sd(this.world, t, e, this.rng);
      (cf.flick(e.power),
        Math.abs(n.slip) > 0.07 && this.toast(`Finger slipped!`),
        (this.state = `moving`),
        (this.moveT = 0),
        (this.lastShooter = this.turn),
        (this.aim = null),
        this.stage.hideAim(),
        this.stage.showComs(this.world.bodies, !1),
        (this.stage.rig.handheld = 1),
        this.hidePowerTag(),
        !this.players[this.turn].ai &&
          this.opts.onTutorial &&
          this.opts.onTutorial(),
        this.updateHud());
    }
    resolveTurn() {
      let [e, t] = this.world.bodies,
        n = e.state !== `alive`,
        r = t.state !== `alive`,
        i = this.lastShooter;
      if (n || r) {
        let e, t;
        (n && r
          ? ((e = i), (t = `both`))
          : ((e = +!n), (t = e === i ? `self` : `knock`)),
          this.endRound(1 - e, t));
      } else {
        if (this.opts.opp) {
          let e = this.players.findIndex((e) => e.ai),
            t = 1 - e,
            n = this.world.bodies[e],
            r = this.world.bodies[t];
          i === t && n.touched
            ? Cd(this.world, n.x, n.y) < 6
              ? this.say(`nearMiss`)
              : Math.random() < 0.5 && this.say(`gotHit`)
            : i === e &&
              r.touched &&
              Cd(this.world, r.x, r.y) < 8 &&
              this.say(`hit`);
        }
        if ((this.turnsTaken++, this.turnsTaken >= lf)) {
          cf.bell();
          lbHook(`bell`, this);
          let n = Cd(this.world, e.x, e.y) < Cd(this.world, t.x, t.y) ? 0 : 1;
          ((this.state = `banner`),
            (this.stage.letterbox = !0),
            this.banner(
              `The bell!`,
              `Teacher's coming. The pen closest to the edge loses.`,
              2.4,
              () => this.endRound(1 - n, `teacher`),
            ));
        } else ((this.turn = 1 - this.turn), this.beginTurn());
      }
    }
    endRound(e, t) {
      (this.wins[e]++, (this.state = `roundover`));
      lbHook(`roundEnd`, this, e, t);
      let n = this.players[e],
        r = this.players[1 - e],
        i = {
          knock: `${n.name} knocked ${r.name === `You` ? `you` : r.name} off the desk`,
          self: `${r.name === `You` ? `You` : r.name} flew off the desk alone`,
          both: `Both pens fell, so the striker loses`,
          teacher: `${r.name === `You` ? `You were` : r.name + ` was`} closest to the edge`,
        },
        a = !n.ai && this.opts.mode === `career`,
        o =
          this.opts.mode === `local`
            ? `${n.name} takes the round`
            : a
              ? `Round won`
              : `Round lost`;
      (cf.sting(this.opts.mode === `local` || a),
        this.opts.opp && this.say(n.ai ? `winRound` : `loseRound`),
        this.updateHud());
      let s = this.world.bodies[e];
      (s.state === `alive` &&
        this.stage.rig.orbitAround(this.wpos(s), 34, 15, 0.35, 28),
        (this.stage.letterbox = !0));
      let c = this.wins[e] >= uf;
      this.banner(o, i[t], 2.8, () => {
        ((this.stage.aperture = null),
          c
            ? ((this.over = !0),
              (this.state = `over`),
              cf.ambience(!1),
              this.opts.onEnd &&
                this.opts.onEnd({ winner: e, wins: this.wins.slice() }))
            : ((this.starter = 1 - e), this.startRound()));
      });
    }
    humanTurn() {
      return (
        this.state === `aim` && !this.players[this.turn].ai && !this.paused
      );
    }
    pointerDown(e, t) {
      if (!this.humanTurn()) return !1;
      let n = this.world.bodies[this.turn],
        r = this.stage.pick(e, t, n.P.rmax);
      if (!r) return !1;
      let i = this.stage.camera.position.distanceTo(this.stage.rig.tgt),
        a = Math.max(0.8, 34 * this.stage.cmPerPx(i));
      if (n.surfaceDist(r[0], r[1]) > a) return !1;
      let o = Math.cos(n.a),
        s = Math.sin(n.a),
        c = (r[0] - n.x) * o + (r[1] - n.y) * s;
      return (
        (this.aim = {
          s: cd(c, n.t0 + 0.2, n.t1 - 0.2),
          sx: e,
          sy: t,
          power: 0,
        }),
        (this.stage.rig.handheld = 0.15),
        this.updateAim(),
        !0
      );
    }
    pointerMove(e, t) {
      if (this.aim) ((this.aim.sx = e), (this.aim.sy = t), this.updateAim());
      else if (this.humanTurn()) {
        let n = this.world.bodies[this.turn],
          r = this.stage.pick(e, t, n.P.rmax),
          i = this.stage.camera.position.distanceTo(this.stage.rig.tgt);
        this.hover =
          !!r &&
          n.surfaceDist(r[0], r[1]) < Math.max(0.8, 34 * this.stage.cmPerPx(i));
      } else this.hover = !1;
    }
    pointerUp() {
      if (!this.aim) return;
      let e = this.aim;
      ((this.aim = null),
        (this.stage.rig.handheld = 1),
        e.power >= 0.05 && this.humanTurn()
          ? this.fire({
              s: e.s,
              dir: e.dir,
              power: e.power,
              mode: this.modes[this.turn],
            })
          : (this.stage.hideAim(), this.hidePowerTag()));
    }
    cancelAim() {
      ((this.aim = null),
        this.stage.hideAim(),
        this.hidePowerTag(),
        (this.stage.rig.handheld = 1));
    }
    updateAim() {
      let e = this.aim,
        t = this.world.bodies[this.turn],
        [n, r] = t.pointAt(e.s),
        [i, a] = this.stage.toScreen(n, r, t.P.rmax),
        o = cd(Math.min(this.stage.view.w, this.stage.view.h) * 0.3, 130, 300);
      e.power = Math.min(1, Math.hypot(i - e.sx, a - e.sy) / o);
      let s = this.stage.pick(e.sx, e.sy, t.P.rmax) || [n, r];
      ((e.fx = s[0]),
        (e.fy = s[1]),
        (e.rawDir = Math.atan2(r - s[1], n - s[0])));
      let c = vd(t, e.s, e.rawDir);
      ((e.dir = c.dir),
        (e.clamped = c.clamped && e.power > 0.05),
        (e.px = n),
        (e.py = r),
        this.preview(t, e),
        this.drawAim(t, e, !0),
        this.showPowerTag(e));
    }
    preview(e, t) {
      let n = this.opts.aimGuide || `short`;
      if (
        ((t.path = null),
        (t.omega = xd(e, t.s, t.dir, t.power).w),
        n === `off` || t.power < 0.05)
      )
        return;
      let r;
      n === `full`
        ? (r = this.world.clone())
        : ((r = new _d(this.world.W, this.world.H)),
          (r.quiet = !0),
          (r.bodies = [e.clone()]));
      let i = r.bodies[n === `full` ? this.turn : 0];
      Sd(
        r,
        i,
        { s: t.s, dir: t.dir, power: t.power, mode: this.modes[this.turn] },
        null,
      );
      let a = [[i.x, i.y]];
      for (
        let e = 0;
        e < 300 &&
        (r.step(1 / 60, 4),
        e % 2 == 0 && a.push([i.x, i.y]),
        !(r.settled() || i.state !== `alive`));
        e++
      );
      a.push([i.x, i.y]);
      let o = 0;
      for (let e = 1; e < a.length; e++)
        o += Math.hypot(a[e][0] - a[e - 1][0], a[e][1] - a[e - 1][1]);
      ((t.path = a), (t.pathLimit = n === `short` ? o * 0.55 : o));
    }
    drawAim(e, t) {
      let n = t.power < 0.5 ? `#5fe0a8` : t.power < 0.8 ? `#ffd166` : `#ff6b6b`;
      (this.stage.showAim({
        ...t,
        body: e,
        color: n,
        slip: yd(e, t.power).ang,
      }),
        this.stage.showComs(this.world.bodies, !0));
    }
    showPowerTag(e) {
      let t = pf(`powertag`);
      t.style.display = `block`;
      let n = cd(e.sx, 64, this.stage.view.w - 64),
        r = cd(e.sy + 30, 60, this.stage.view.h - 150);
      t.style.transform = `translate(${n}px, ${r}px)`;
      let i = Math.abs(e.omega || 0),
        a = e.clamped
          ? `finger slides`
          : i > 25
            ? `big spin`
            : i > 8
              ? `spin + slide`
              : `straight`;
      ((t.querySelector(`b`).textContent = Math.round(e.power * 100) + `%`),
        (t.querySelector(`span`).textContent = a),
        (t.querySelector(`i`).style.width = e.power * 100 + `%`),
        (t.dataset.level =
          e.power < 0.5 ? `low` : e.power < 0.8 ? `mid` : `high`));
    }
    hidePowerTag() {
      pf(`powertag`).style.display = `none`;
    }
    setMode(e) {
      this.players[this.turn].ai ||
        ((this.modes[this.turn] = e),
        cf.ui(),
        this.updateHud(),
        this.aim && this.updateAim());
    }
    toggleView() {
      ((this.topView = !this.topView),
        cf.ui(),
        (this.state === `aim` ||
          this.state === `ai-think` ||
          this.state === `ai-act`) &&
          this.frameAim(),
        this.updateHud());
    }
    update(e) {
      if (this.paused) return;
      if (
        this.bannerT &&
        ((this.bannerT.t += e), this.bannerT.t >= this.bannerT.dur)
      ) {
        let e = this.bannerT.cb;
        ((this.bannerT = null),
          pf(`banner`).classList.remove(`show`),
          e && e());
      }
      if (this.state === `ai-think`)
        ((this.thinkT += e),
          this.thinker.work(10) &&
            this.thinkT >= this.players[this.turn].ai.think &&
            ((this.aiShot = this.thinker.final()),
            (this.state = `ai-act`),
            (this.actT = 0)));
      else if (this.state === `ai-act`) {
        this.actT += e;
        let t = this.world.bodies[this.turn],
          n = this.aiShot,
          r = vd(t, n.s, n.dir).dir,
          i = 1 - (1 - cd((this.actT - 0.2) / 0.7, 0, 1)) ** 3,
          [a, o] = t.pointAt(n.s),
          s = i * n.power * 9;
        (this.stage.showAim({
          px: a,
          py: o,
          dir: r,
          power: n.power * i,
          fx: a - Math.cos(r) * s,
          fy: o - Math.sin(r) * s,
          body: t,
          omega: 0,
          color: this.players[this.turn].color || ff[1],
          slip: 0,
        }),
          this.actT >= 1.1 && this.fire(n));
      }
      let t = 1;
      if (
        this.koCam &&
        this.koCam.body.fall &&
        this.koCam.body.fall.bounces === 0
      )
        t = 0.28;
      else if (this.state === `moving`)
        for (let e of this.world.bodies)
          e.state === `alive` &&
            e.moving() &&
            Cd(this.world, e.x, e.y) < 3.5 &&
            e.speed() > 8 &&
            (e.x < 3.5 ? -e.vx : 0) +
              (e.x > this.world.W - 3.5 ? e.vx : 0) +
              (e.y < 3.5 ? -e.vy : 0) +
              (e.y > this.world.H - 3.5 ? e.vy : 0) >
              0 &&
            (t = 0.35);
      if (
        ((this.timeScale += (t - this.timeScale) * Math.min(1, e * 8)),
        this.hitStop > 0)
      )
        this.hitStop -= e;
      else
        for (this.acc += Math.min(e, 0.05) * this.timeScale; this.acc >= df;)
          (this.world.step(df, 2), (this.acc -= df));
      this.handleEvents();
      for (let e of this.world.bodies) this.stage.syncPen(e);
      if (
        (this.state === `moving` &&
          ((this.moveT += e),
          this.koCam || this.frameAction(),
          ((this.world.settled() && this.moveT > 0.35) || this.moveT > 14) &&
            (this.moveT > 14 &&
              this.world.bodies.forEach((e) => {
                e.vx = e.vy = e.w = e.wr = 0;
              }),
            this.resolveTurn())),
        this.koCam)
      ) {
        let e = this.koCam.body;
        if (e.fall) {
          let t = mf(e.fall.x - this.W2(), e.fall.y, e.fall.z - this.H2());
          this.stage.rig.dTgt.lerp(t, 0.25);
        }
      }
      (this.world.bodies.forEach((e, t) => {
        let n = e.state === `alive` ? Cd(this.world, e.x, e.y) : 99;
        this.stage.edgeGlow(t, e, n < 6 ? (1 - n / 6) * 0.9 : 0);
      }),
        this.humanTurn() &&
          !this.aim &&
          this.stage.showComs(
            this.world.bodies,
            this.hover || this.opts.showHint,
          ));
    }
    handleEvents() {
      let e = this.world.events;
      this.world.events = [];
      for (let t of e)
        t.type === `hit`
          ? (cf.hit(t.j, t.ca, t.cb, t.a.m, t.b.m),
            t.j > 900 &&
              (this.stage.rig.shake = Math.min(
                1.6,
                this.stage.rig.shake + t.j / 2500,
              )),
            t.j > 2200 && (this.hitStop = 0.05))
          : t.type === `fall`
            ? this.koCam || this.startKoCam(t.body)
            : t.type === `floor`
              ? (cf.floor(t.v, t.body.P.segs[0].cat),
                t.n === 1 && (this.stage.rig.shake = 0.6))
              : t.type === `clip` && cf.clip(0.6);
    }
    banner(e, t, n, r) {
      let i = pf(`banner`);
      ((i.querySelector(`h1`).textContent = e),
        (i.querySelector(`p`).textContent = t || ``),
        i.classList.remove(`show`),
        i.offsetWidth,
        i.classList.add(`show`),
        (this.bannerT = { t: 0, dur: n, cb: r }));
    }
    toast(e) {
      let t = pf(`toast`);
      ((t.textContent = e),
        t.classList.remove(`show`),
        t.offsetWidth,
        t.classList.add(`show`));
    }
    say(e) {
      let t = this.opts.opp,
        n = t && t.lines[e];
      if (!n) return;
      let r = pf(`bubble`);
      ((r.querySelector(`.who`).textContent = t.name),
        (r.querySelector(`.line`).textContent =
          n[Math.floor(Math.random() * n.length)]),
        r.style.setProperty(`--oc`, t.color),
        r.classList.remove(`show`),
        r.offsetWidth,
        r.classList.add(`show`),
        clearTimeout(this._bt),
        (this._bt = setTimeout(() => r.classList.remove(`show`), 3200)));
    }
    setupHud() {
      this.players.forEach((e, t) => {
        let n = t === 0 ? `p1` : `p2`;
        ((pf(`hud-${n}-name`).textContent = e.name),
          (pf(`hud-${n}-pen`).textContent = Q[e.penId].name),
          (pf(`hud-${n}-av`).textContent = e.initials || e.name[0]),
          pf(`hud-${n}`).style.setProperty(`--pc`, e.color || ff[t]));
      });
    }
    updateHud() {
      let e = (e) =>
        Array.from(
          { length: uf },
          (t, n) => `<i class="${n < this.wins[e] ? `on` : ``}"></i>`,
        ).join(``);
      ((pf(`hud-p1-pips`).innerHTML = e(0)),
        (pf(`hud-p2-pips`).innerHTML = e(1)),
        pf(`hud-p1`).classList.toggle(`active`, this.turn === 0),
        pf(`hud-p2`).classList.toggle(`active`, this.turn === 1));
      let t = Math.ceil((lf - (this.turnsTaken || 0)) / 2);
      ((pf(`hud-teacher`).textContent =
        `Bell in ${t} turn${t === 1 ? `` : `s`}`),
        pf(`hud-teacher`).classList.toggle(`warn`, t <= 2));
      let n = this.players[this.turn],
        r = ``;
      (this.state === `aim`
        ? (r = this.opts.mode === `local` ? `${n.name} to flick` : `Your flick`)
        : (this.state === `ai-think` || this.state === `ai-act`) &&
          (r = `${n.name} is lining up`),
        (pf(`hud-turn`).textContent = r),
        pf(`controls`).classList.toggle(
          `disabled`,
          !!n.ai || this.state !== `aim`,
        ),
        pf(`mode-flick`).classList.toggle(
          `on`,
          this.modes[this.turn] === `flick`,
        ),
        pf(`mode-shove`).classList.toggle(
          `on`,
          this.modes[this.turn] === `shove`,
        ),
        pf(`view-toggle`).classList.toggle(`on`, this.topView));
    }
    destroy() {
      (this.stage.clearPens(),
        this.stage.hideAim(),
        this.stage.showComs([], !1),
        this.stage.edgeGlow(0, null, 0),
        this.stage.edgeGlow(1, null, 0),
        (this.stage.letterbox = !1),
        (this.stage.aperture = null),
        this.hidePowerTag(),
        pf(`bubble`).classList.remove(`show`),
        pf(`banner`).classList.remove(`show`),
        lbHook(`matchEnd`, this),
        cf.ambience(!1));
    }
  },
  gf = `lastbench.save.v2`,
  _f = (e) =>
    String(e).replace(
      /[&<>"']/g,
      (e) =>
        ({
          "&": `&amp;`,
          "<": `&lt;`,
          ">": `&gt;`,
          '"': `&quot;`,
          "'": `&#39;`,
        })[e],
    ),
  vf = (e, t, n) => new THREE.Vector3(e, t, n),
  yf = {
    data: null,
    load() {
      try {
        this.data = JSON.parse(localStorage.getItem(gf));
      } catch {
        this.data = null;
      }
      (this.data && this.data.pens) ||
        (this.data = {
          coins: 40,
          pens: { ...Zu },
          beaten: {},
          record: { w: 0, l: 0 },
          seen: {},
          settings: { aimGuide: `short`, sound: !0 },
          tutorialDone: !1,
        });
      for (let e of Object.keys(this.data.pens))
        !Q[e] || this.data.pens[e] <= 0
          ? delete this.data.pens[e]
          : (this.data.seen[e] = !0);
    },
    write() {
      try {
        localStorage.setItem(gf, JSON.stringify(this.data));
      } catch {}
    },
    addPen(e, t) {
      let n = this.data;
      ((n.pens[e] = (n.pens[e] || 0) + t),
        (n.seen[e] = !0),
        n.pens[e] <= 0 && delete n.pens[e],
        this.write());
    },
    total() {
      return Object.values(this.data.pens).reduce((e, t) => e + t, 0);
    },
  };
function bf(e) {
  let t = fd(e),
    n = t.contacts.map((e) => e.mu * e.w).reduce((e, t) => e + t, 0),
    r = t.segs.reduce((e, t) => e + ud[t.cat].e, 0) / t.segs.length,
    i =
      t.section === `hex`
        ? `Hexagonal. Tips face to face, barely rolls`
        : t.section === `flat`
          ? `Taped flat. Cannot roll`
          : t.clipStop
            ? `Round. Rolls until the clip catches`
            : `Round. Rolls freely`;
  return {
    mass: e.mass,
    len: t.L,
    balance: (t.zc / t.L) * 100,
    grip: n,
    bounce: r,
    roll: i,
    control: e.control,
    curve:
      t.section === `round` && Math.abs(t.rFront - t.rTail) > 0.04
        ? `Fatter cap than tail, so it rolls in a curve`
        : null,
    contacts: t.contacts.length,
  };
}
function xf(e, t, n, r) {
  return `<div class="stat"><span>${e}</span><div class="bar"><b style="width:${Math.max(4, Math.min(100, n * 100))}%"></b>${r == null ? `` : `<i style="left:${Math.max(0, Math.min(100, r * 100))}%"></i>`}</div><em>${t}</em></div>`;
}
function Sf(e, t) {
  let n = bf(e),
    r = t ? bf(t) : null;
  return `<div class="stats">
    ${xf(`Weight`, n.mass.toFixed(1) + ` g`, n.mass / 27, r && r.mass / 27)}
    ${xf(`Length`, n.len.toFixed(1) + ` cm`, (n.len - 12) / 6, r && (r.len - 12) / 6)}
    ${xf(`Grip`, `μ ` + n.grip.toFixed(2), (n.grip - 0.15) / 0.45, r && (r.grip - 0.15) / 0.45)}
    ${xf(`Control`, Math.round(n.control * 100), (n.control - 0.45) / 0.5, r && (r.control - 0.45) / 0.5)}
    ${xf(`Bounce`, `e ` + n.bounce.toFixed(2), (n.bounce - 0.2) / 0.55, r && (r.bounce - 0.2) / 0.55)}
    ${xf(`Balance`, n.balance.toFixed(0) + `% to cap`, (n.balance - 45) / 15, r && (r.balance - 45) / 15)}
  </div>
  <div class="facts"><span>${n.roll}</span>${n.curve ? `<span>${n.curve}</span>` : ``}</div>`;
}
var Cf = (e) => {
    let t = Ju[e.rarity];
    return `<span class="rarity" style="--rc:${t.color}">${t.label}</span>`;
  },
  wf = class {
    constructor(e, t) {
      ((this.stage = e),
        (this.startMatchCb = t),
        (this.root = document.getElementById(`ui`)),
        (this.thumbs = {}),
        (this.stack = []),
        this.root.addEventListener(`click`, (e) => {
          let t = e.target.closest(`[data-act]`);
          t &&
            !t.disabled &&
            (cf.unlock(), cf.ui(), this.act(t.dataset.act, t));
        }),
        this.root.addEventListener(`pointerover`, (e) => {
          let t = e.target.closest(`[data-hover]`);
          t && this.hover(t.dataset.hover);
        }));
    }
    img(e, t) {
      return `<img class="${t || `thumb`}" src="${this.thumbs[e] || ``}" alt="${_f(Q[e].name)}" draggable="false">`;
    }
    show(e, t, n = {}) {
      (!n.replace && this.current && this.stack.push(this.current),
        (this.current = { name: e, arg: t }),
        this.render());
    }
    back() {
      ((this.current = this.stack.pop() || { name: `title` }), this.render());
    }
    home() {
      ((this.stack = []), (this.current = { name: `title` }), this.render());
    }
    render() {
      let { name: e, arg: t } = this.current;
      ((this.root.innerHTML = `<div class="screen screen-${e}">${this[e](t)}</div>`),
        this.root.classList.remove(`hidden`),
        this.scene(e, t));
    }
    hide() {
      (this.root.classList.add(`hidden`), (this.root.innerHTML = ``));
    }
    scene(e, t) {
      let n = this.stage,
        r = Yu.classic;
      if (e !== `pause` && e !== `result`) {
        if (
          (n.setDesk(r, `classic`),
          (n.letterbox = !1),
          e === `title` || e === `howto`)
        ) {
          ((n.aperture = 3e-5),
            n.setShowcase([
              { id: `trimax`, x: -14, z: 4, yaw: 0.5, roll: 0.3 },
              { id: `pilotv5`, x: 9, z: -3, yaw: -0.9, roll: -0.6 },
              { id: `reynolds045`, x: 22, z: 9, yaw: 2.2, roll: 0.2 },
              { id: `natraj`, x: -4, z: -12, yaw: 0.1, roll: 0 },
            ]));
          let e = window.innerWidth < window.innerHeight;
          (n.rig.shot(vf(-40, 22, 52), vf(2, 0, 0), { fov: 28 }),
            e
              ? n.rig.orbitAround(vf(2, 0, -2), 52, 44, 0.05, 34)
              : n.rig.orbitAround(vf(2, 0, -1), 62, 22, 0.05, 28));
        } else if (e === `career`) this.hover(this.hoverId || Xu[0].pen);
        else if (e === `prematch`) {
          let e = Xu.find((e) => e.id === t);
          ((n.aperture = 5e-5),
            n.setShowcase([
              {
                id: this.pick,
                x: -6,
                z: 0,
                yaw: Math.PI / 2 + 0.25,
                roll: 0.3,
              },
              { id: e.pen, x: 6, z: 0, yaw: Math.PI / 2 - 0.25, roll: -0.3 },
            ]),
            n.rig.shot(vf(0, 13, 30), vf(0, 0.5, 0), { fov: 30, lambda: 2 }));
        } else
          (e === `collection` || e === `shop` || e === `local`) &&
            this.hover(this.sel || `trimax`);
      }
    }
    hover(e) {
      if (!Q[e]) return;
      let t = this.current && this.current.name;
      if (
        ![`career`, `collection`, `shop`, `local`].includes(t) ||
        (this.shown === e && this.stage.showcase.length === 1)
      )
        return;
      ((this.shown = e), (this.hoverId = e));
      let n = this.stage;
      ((n.aperture = 12e-5),
        n.setShowcase([{ id: e, x: 0, z: 0, yaw: 0, roll: 0, spin: 0.25 }]));
      let r = window.innerWidth > 820,
        i = Q[e].len || 14.7,
        a = r ? 30 + i * 0.9 : 34 + i * 1.4;
      n.rig.shot(
        vf(r ? 1.5 : 0, a * 0.42, a * 0.9),
        vf(r ? 1.2 : 0, 0.4, r ? 0 : 4),
        { fov: 26, lambda: 2.5 },
      );
    }
    title() {
      let e = yf.data,
        t = { off: `Off`, short: `Short`, full: `Full` }[e.settings.aimGuide];
      return `
    <div class="title-wrap">
      <div class="kicker">A pen fight on the last bench</div>
      <h1 class="logo">Last Bench</h1>
      <p class="tag">Two pens. One desk. Knock theirs off, keep yours on.</p>
      <nav class="menu">
        <button class="item primary" data-act="career"><b>Challenge the class</b><span>Win their pens or lose yours</span></button>
        <button class="item" data-act="local"><b>Two players</b><span>Same device, pass the desk</span></button>
        <button class="item" data-act="collection"><b>Pencil box</b><span>${yf.total()} pens · inspect them up close</span></button>
        <button class="item" data-act="shop"><b>Canteen shop</b><span>₹${e.coins} pocket money</span></button>
        <button class="item" data-act="howto"><b>How it works</b><span>The physics and the rules</span></button>
      </nav>
      <div class="settings">
        <button class="chip" data-act="toggleSound">${e.settings.sound ? `Sound on` : `Sound off`}</button>
        <button class="chip" data-act="cycleGuide">Aim guide: ${t}</button>
        <button class="chip" data-act="quality">Graphics: ${this.stage.quality === `high` ? `Cinematic` : `Fast`}</button>
        <span class="record">${e.record.w}W · ${e.record.l}L</span>
      </div>
    </div>`;
    }
    topbar(e) {
      return `<header class="topbar"><button class="back" data-act="back">‹ Back</button><h2>${e}</h2><div class="coins">₹ ${yf.data.coins}</div></header>`;
    }
    career() {
      let e = yf.data,
        t = !0,
        n = Xu.map((n, r) => {
          let i = Q[n.pen],
            a = !!e.beaten[n.id],
            o = !t;
          return (
            a || (t = !1),
            `<button class="opp ${o ? `locked` : ``} ${a ? `beaten` : ``}" ${o ? `disabled` : ``} data-act="prematch" data-id="${n.id}" data-hover="${n.pen}" style="--oc:${n.color}">
        <div class="mono">${o ? `–` : n.initials}</div>
        <div class="opp-main"><div class="opp-name">${_f(n.name)} ${a ? `<span class="tick">Beaten</span>` : ``}</div><div class="opp-title">${_f(n.title)}</div></div>
        <div class="opp-pen">${o ? `<span class="lock">Beat the kid above</span>` : `${this.img(n.pen)}<span>${_f(i.short)}</span>`}</div>
        <div class="opp-reward">₹${n.reward}</div>
      </button>`
          );
        }).join(``);
      return `${this.topbar(`Challenge the class`)}<div class="side-panel"><p class="lead">Every fight is for keeps. Win and you take their pen. Lose and they keep the one you brought.</p><div class="opps">${n}</div></div>`;
    }
    prematch(e) {
      let t = Xu.find((t) => t.id === e),
        n = Q[t.pen],
        r = yf.data,
        i = Object.keys(r.pens);
      (this.pick && r.pens[this.pick]) ||
        (this.pick = i
          .slice()
          .sort(
            (e, t) => Q[t].mass * Q[t].control - Q[e].mass * Q[e].control,
          )[0]);
      let a = Q[this.pick],
        o = Yu[t.desk],
        s = t.lines.intro[Math.floor(Math.random() * t.lines.intro.length)];
      return `${this.topbar(`Pen fight`)}
    <div class="versus">
      <section class="vs-col">
        <div class="label">You bring</div>
        <h3>${_f(a.name)} ${Cf(a)}</h3>
        ${Sf(a, n)}
        <div class="label">Choose your fighter · this pen is your bet</div>
        <div class="picker">${i.map((e) => `<button class="pick ${e === this.pick ? `on` : ``}" data-act="pick" data-id="${e}">${this.img(e)}<span>${_f(Q[e].short)}${r.pens[e] > 1 ? ` ×${r.pens[e]}` : ``}</span></button>`).join(``)}</div>
      </section>
      <section class="vs-col them" style="--oc:${t.color}">
        <div class="label">${_f(t.name)} brings</div>
        <h3>${_f(n.name)} ${Cf(n)}</h3>
        ${Sf(n, a)}
        <blockquote><b>${_f(t.name)}:</b> “${_f(s)}”</blockquote>
        <div class="desk-info">${_f(o.name)} · ${o.W} × ${o.H} cm</div>
      </section>
    </div>
    <footer class="fight-bar">
      <p>Win: <b>${_f(n.short)}</b> + ₹${t.reward} &nbsp;·&nbsp; Lose: your <b>${_f(a.short)}</b> stays with ${_f(t.name)}</p>
      <button class="cta" data-act="fight" data-id="${t.id}">Fight</button>
    </footer>`;
    }
    local() {
      let e = Object.keys(Q);
      ((this.lp = this.lp || [`trimax`, `pilotv5`]),
        (this.ldesk = this.ldesk || `classic`));
      let t = (t) => `<section class="vs-col" style="--oc:${ff[t]}">
      <div class="label">Player ${t + 1}</div><h3>${_f(Q[this.lp[t]].name)}</h3>
      ${Sf(Q[this.lp[t]], Q[this.lp[1 - t]])}
      <div class="picker small">${e.map((e) => `<button class="pick ${e === this.lp[t] ? `on` : ``}" data-act="lpick" data-i="${t}" data-id="${e}" data-hover="${e}">${this.img(e)}<span>${_f(Q[e].short)}</span></button>`).join(``)}</div>
    </section>`;
      return `${this.topbar(`Two players`)}
    <div class="versus">${t(0)}${t(1)}</div>
    <footer class="fight-bar"><div class="chips">${Object.entries(Yu)
      .map(
        ([e, t]) =>
          `<button class="chip ${this.ldesk === e ? `on` : ``}" data-act="ldesk" data-id="${e}">${_f(t.name)}</button>`,
      )
      .join(
        ``,
      )}</div><button class="cta" data-act="localFight">Fight</button></footer>`;
    }
    collection() {
      let e = yf.data,
        t = Object.keys(Q);
      this.sel = this.sel && Q[this.sel] ? this.sel : Object.keys(e.pens)[0];
      let n = Q[this.sel],
        r = e.pens[this.sel] || 0,
        i = r > 0 || e.seen[this.sel];
      return `${this.topbar(`Pencil box`)}
    <div class="inspect">
      <aside class="list">${t
        .map((t) => {
          let n = e.pens[t] || 0,
            r = n || e.seen[t];
          return `<button class="row ${t === this.sel ? `on` : ``} ${n ? `` : `missing`}" data-act="sel" data-id="${t}" data-hover="${t}">${this.img(t, `thumb` + (r ? `` : ` dark`))}<span class="nm">${r ? _f(Q[t].short) : `???`}</span>${n ? `<em>×${n}</em>` : ``}</button>`;
        })
        .join(``)}</aside>
      <section class="detail">
        <div class="label">${
          r
            ? `In your pencil box ×${r}`
            : _f(
                ((e) => {
                  let t = Xu.find((t) => t.pen === e);
                  return Qu.includes(e)
                    ? `Canteen · ₹${Q[e].price}`
                    : t
                      ? `Win it from ${t.name}`
                      : ``;
                })(this.sel),
              )
        }</div>
        <h3>${i ? _f(n.name) : `Unknown pen`} ${Cf(n)}</h3>
        <p class="blurb">${i ? _f(n.blurb) : `You haven't held this one yet.`}</p>
        ${i ? Sf(n) : ``}
      </section>
    </div>`;
    }
    shop() {
      let e = yf.data;
      this.sel = Qu.includes(this.sel) ? this.sel : `trimax`;
      let t = Q[this.sel],
        n = e.coins >= t.price;
      return `${this.topbar(`Canteen shop`)}
    <div class="inspect">
      <aside class="list">${Qu.map((e) => `<button class="row ${e === this.sel ? `on` : ``}" data-act="sel" data-id="${e}" data-hover="${e}">${this.img(e)}<span class="nm">${_f(Q[e].short)}</span><em>₹${Q[e].price}</em></button>`).join(``)}</aside>
      <section class="detail">
        <div class="label">Kaka's canteen · the good stuff has to be won</div>
        <h3>${_f(t.name)} ${Cf(t)}</h3>
        <p class="blurb">${_f(t.blurb)}</p>
        ${Sf(t)}
        <button class="cta" data-act="buy" data-id="${this.sel}" ${n ? `` : `disabled`}>${n ? `Buy for ₹${t.price}` : `Need ₹${t.price - e.coins} more`}</button>
        ${e.pens[this.sel] ? `<div class="owned">You own ${e.pens[this.sel]}</div>` : ``}
      </section>
    </div>`;
    }
    howto() {
      return `${this.topbar(`How it works`)}
    <div class="howto">
      <article><h4>Flick</h4><p>Press on your pen where your finger should strike it, pull back like a slingshot, and let go. The further you pull, the harder the flick.</p></article>
      <article><h4>Where you hit is everything</h4><p>Strike at the centre of mass (the ring under the pen) and it shoots straight. Strike near an end and it spins. A spinning pen sweeps the desk and slides further.</p></article>
      <article><h4>A real finger</h4><p>From the side, a finger can only push roughly sideways. To send a pen lengthwise, hit the cap or the tail. Hard flicks can slip: the red wedge shows how far. Pens with more Control slip less.</p></article>
      <article><h4>Built like the real thing</h4><p>Each pen's weight and balance come from its parts: cap, rings, clip, grip and refill. It rests on its thickest parts, so a rubber grip that touches the desk bites, and steel slides.</p></article>
      <article><h4>Rolling</h4><p>Hit from the side, a round pen skids, then rolls. A clip stops the roll when it swings down. A hex pencil just tips face to face. A pen with a fatter cap than tail rolls in a curve.</p></article>
      <article><h4>Falling off</h4><p>A pen only falls when its centre of mass passes the edge, so it can hang half off and survive. Knock theirs off and keep yours on to win the round. If both fall, the striker loses. Best of three.</p></article>
      <article><h4>The bell</h4><p>After 12 flicks each the bell rings, and the pen closest to the edge loses the round.</p></article>
      <article><h4>Stakes</h4><p>In Challenge the Class, the pen you bring is your bet. If your box ever runs empty, Mummy buys you a new 045.</p></article>
    </div>`;
    }
    result(e) {
      let t = e.opp;
      if (e.mode === `local`)
        return `<div class="result"><div class="label">Match over · ${e.wins[0]}–${e.wins[1]}</div><h1 style="color:${ff[e.winner]}">${_f(e.winnerName)} wins</h1>
        <div class="row-btns"><button class="cta" data-act="localFight">Rematch</button><button class="ghost" data-act="home">Menu</button></div></div>`;
      let n = e.youWon,
        r = Q[n ? t.pen : e.myPen],
        i = t.lines[n ? `loseMatch` : `winMatch`][0];
      return `<div class="result ${n ? `win` : `lose`}">
      <div class="label">${e.wins[0]}–${e.wins[1]} against ${_f(t.name)}</div>
      <h1>${n ? `You won` : `You lost`}</h1>
      <p class="loot">${n ? `+ ${_f(r.name)} &nbsp;·&nbsp; + ₹${t.reward}` : `− ${_f(r.name)}`}</p>
      <blockquote><b>${_f(t.name)}:</b> “${_f(i)}”</blockquote>
      ${e.gift ? `<p class="gift">Your pencil box was empty, so Mummy bought you a new Reynolds 045. <i>“Don't lose this one too.”</i></p>` : ``}
      <div class="row-btns"><button class="cta" data-act="prematch" data-id="${t.id}">${n ? `Play again` : `Rematch`}</button><button class="ghost" data-act="careerHome">Back to class</button></div>
    </div>`;
    }
    pause() {
      let e = this.match,
        t = e && e.opts.mode === `career`;
      return `<div class="modal"><h2>Paused</h2>
      <button class="cta" data-act="resume">Resume</button>
      <button class="ghost" data-act="cycleGuide">Aim guide: ${{ off: `Off`, short: `Short`, full: `Full` }[yf.data.settings.aimGuide]}</button>
      <button class="ghost" data-act="toggleSound">${yf.data.settings.sound ? `Sound on` : `Sound off`}</button>
      <button class="ghost danger" data-act="forfeit">${t ? `Run away (you lose your pen)` : `Quit match`}</button></div>`;
    }
    act(e, t) {
      let n = t.dataset.id,
        r = yf.data;
      switch (e) {
        case `back`:
          this.back();
          break;
        case `home`:
          this.home();
          break;
        case `careerHome`:
          ((this.stack = [{ name: `title` }]),
            (this.current = { name: `career` }),
            this.render());
          break;
        case `career`:
        case `local`:
        case `collection`:
        case `shop`:
        case `howto`:
          this.show(e);
          break;
        case `prematch`:
          this.show(`prematch`, n);
          break;
        case `pick`:
          ((this.pick = n), this.render());
          break;
        case `lpick`:
          ((this.lp[+t.dataset.i] = n), this.render());
          break;
        case `ldesk`:
          ((this.ldesk = n), this.render());
          break;
        case `sel`:
          ((this.sel = n), this.render());
          break;
        case `toggleSound`:
          ((r.settings.sound = !r.settings.sound),
            cf.setMuted(!r.settings.sound),
            yf.write(),
            this.render());
          break;
        case `cycleGuide`: {
          let e = [`short`, `full`, `off`];
          ((r.settings.aimGuide = e[(e.indexOf(r.settings.aimGuide) + 1) % 3]),
            this.match && (this.match.opts.aimGuide = r.settings.aimGuide),
            yf.write(),
            this.render());
          break;
        }
        case `quality`:
          ((this.stage.quality =
            this.stage.quality === `high` ? `low` : `high`),
            this.stage.applyQuality(),
            this.render());
          break;
        case `buy`: {
          let e = Q[n];
          r.coins >= e.price &&
            ((r.coins -= e.price), yf.addPen(n, 1), cf.coin(), this.render());
          break;
        }
        case `fight`:
          this.startCareer(n);
          break;
        case `localFight`:
          this.startLocal();
          break;
        case `resume`:
          ((this.match.paused = !1), this.hide());
          break;
        case `forfeit`: {
          let e = this.match;
          ((e.paused = !1),
            e.opts.mode === `career`
              ? ((e.over = !0),
                e.opts.onEnd({
                  winner: e.players.findIndex((e) => e.ai),
                  wins: e.wins.slice(),
                  forfeit: !0,
                }))
              : (this.endMatch(), this.home()));
          break;
        }
      }
    }
    startCareer(e) {
      let t = Xu.find((t) => t.id === e),
        n = this.pick;
      yf.data.pens[n] &&
        (this.hide(),
        (this.match = this.startMatchCb({
          mode: `career`,
          opp: t,
          desk: t.desk,
          aimGuide: yf.data.settings.aimGuide,
          showHint: !yf.data.tutorialDone,
          onTutorial: () => {
            ((yf.data.tutorialDone = !0),
              yf.write(),
              this.match && (this.match.opts.showHint = !1));
          },
          players: [
            { name: `You`, penId: n, initials: `You`, color: ff[0] },
            {
              name: t.name,
              penId: t.pen,
              ai: t.ai,
              initials: t.initials,
              color: t.color,
            },
          ],
          onEnd: (e) => {
            let r = e.winner === 0,
              i = yf.data,
              a = !1;
            (r
              ? (yf.addPen(t.pen, 1),
                (i.coins += t.reward),
                (i.beaten[t.id] = !0),
                i.record.w++)
              : (yf.addPen(n, -1),
                i.record.l++,
                yf.total() === 0 && (yf.addPen(`reynolds045`, 1), (a = !0))),
              yf.write(),
              setTimeout(
                () => {
                  (this.endMatch(),
                    cf.sting(r),
                    r && setTimeout(() => cf.coin(), 600),
                    (this.stack = [{ name: `title` }, { name: `career` }]),
                    (this.current = {
                      name: `result`,
                      arg: {
                        mode: `career`,
                        opp: t,
                        youWon: r,
                        myPen: n,
                        wins: e.wins,
                        gift: a,
                      },
                    }),
                    this.render(),
                    this.resultShot(r ? t.pen : n));
                },
                e.forfeit ? 0 : 200,
              ));
          },
        })));
    }
    startLocal() {
      this.hide();
      let e = this.lp || [`trimax`, `pilotv5`];
      this.match = this.startMatchCb({
        mode: `local`,
        desk: this.ldesk || `classic`,
        aimGuide: yf.data.settings.aimGuide,
        players: [
          { name: `Player 1`, penId: e[0], initials: `1`, color: ff[0] },
          { name: `Player 2`, penId: e[1], initials: `2`, color: ff[1] },
        ],
        onEnd: (t) =>
          setTimeout(() => {
            (this.endMatch(),
              (this.stack = [{ name: `title` }, { name: `local` }]),
              (this.current = {
                name: `result`,
                arg: {
                  mode: `local`,
                  winner: t.winner,
                  winnerName: `Player ${t.winner + 1}`,
                  winnerPen: e[t.winner],
                  wins: t.wins,
                },
              }),
              this.render(),
              this.resultShot(e[t.winner]));
          }, 200),
      });
    }
    resultShot(e) {
      let t = this.stage;
      (t.setDesk(Yu.classic, `classic`),
        (t.aperture = 12e-5),
        t.setShowcase([{ id: e, x: 0, z: 0, yaw: 0, roll: 0, spin: 0.35 }]),
        t.rig.shot(vf(0, 10, 30), vf(0, 0.4, 5.5), { fov: 26, lambda: 1.6 }));
    }
    endMatch() {
      ((this.match &&= (this.match.destroy(), null)),
        document.body.classList.remove(`in-match`));
    }
  },
  Tf = document.getElementById(`game`),
  Ef = document.getElementById(`loader`),
  Df = (e) => (
    (Ef.querySelector(`.ld-sub`).textContent = e),
    new Promise((e) => setTimeout(e, 30))
  );
async function Of() {
  try {
    await Promise.race([
      document.fonts.ready,
      new Promise((e) => setTimeout(e, 2500)),
    ]);
  } catch {}
  await Df(`Varnishing the desk…`);
  let e = new zd(Tf);
  LB = new Classroom(e, { floorY: Id, base: `/play/pen-fight/people/`, boardBase: Wu.base, audio: cf });
  (yf.load(),
    cf.setMuted(!yf.data.settings.sound),
    await Df(`Polishing the pens…`));
  let t = new wf(e, (t) => {
    let n = new hf(e, t);
    return (document.body.classList.add(`in-match`), n);
  });
  ((t.thumbs = e.thumbnails(Object.keys(Q))),
    t.home(),
    (window.__lb = { stage: e, ui: t, save: yf, classroom: LB }));
  let n = null;
  (Tf.addEventListener(`pointerdown`, (e) => {
    cf.unlock();
    LB.cancelLook();
    let r = t.match;
    r &&
      (n === null
        ? r.pointerDown(e.clientX, e.clientY) &&
          ((n = e.pointerId), Tf.setPointerCapture(e.pointerId))
        : (r.cancelAim(), (n = null)));
  }),
    Tf.addEventListener(`pointermove`, (e) => {
      let r = t.match;
      !r ||
        (n !== null && e.pointerId !== n) ||
        (r.pointerMove(e.clientX, e.clientY),
        (Tf.style.cursor = r.aim ? `grabbing` : r.hover ? `grab` : `default`));
    }),
    Tf.addEventListener(`pointerup`, (e) => {
      n === e.pointerId && ((n = null), t.match && t.match.pointerUp());
    }),
    Tf.addEventListener(`pointercancel`, () => {
      ((n = null), t.match && t.match.cancelAim());
    }),
    Tf.addEventListener(`contextmenu`, (e) => {
      (e.preventDefault(), (n = null), t.match && t.match.cancelAim());
    }));
  let r = (e) => document.getElementById(e);
  ((r(`mode-flick`).onclick = () => t.match && t.match.setMode(`flick`)),
    (r(`mode-shove`).onclick = () => t.match && t.match.setMode(`shove`)),
    (r(`view-toggle`).onclick = () => t.match && t.match.toggleView()));
  let i = () => {
    let e = t.match;
    !e ||
      e.over ||
      e.paused ||
      ((e.paused = !0),
      e.cancelAim(),
      (t.current = { name: `pause` }),
      t.render());
  };
  ((r(`btn-pause`).onclick = i),
    window.addEventListener(`keydown`, (e) => {
      let n = t.match;
      if (!n) return;
      let r = e.key.toLowerCase();
      (r === `escape` &&
        (n.aim ? n.cancelAim() : n.paused ? ((n.paused = !1), t.hide()) : i()),
        (r === `1` || r === `f`) && n.setMode(`flick`),
        (r === `2` || r === `s`) && n.setMode(`shove`),
        r === `v` && n.toggleView());
    }),
    document.addEventListener(`visibilitychange`, () => {
      document.hidden && i();
    }));
  let a = performance.now(),
    o = (n) => {
      let r = Math.min(0.05, (n - a) / 1e3);
      ((a = n),
        t.match && t.match.update(r),
        LB.update(r),
        e.render(r),
        requestAnimationFrame(o));
    };
  (!/noclass/.test(location.search) && LB.load().catch((e) => console.warn(`Classroom failed to load`, e)),
    requestAnimationFrame(o),
    Ef.classList.add(`done`),
    setTimeout(() => Ef.remove(), 900));
}
Of();
