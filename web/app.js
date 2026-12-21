// src/three/core.js
var Ii = { LEFT: 0, MIDDLE: 1, RIGHT: 2, ROTATE: 0, DOLLY: 1, PAN: 2 };
var Li = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 };
var Ku = 0;
var Ac = 1;
var Ju = 2;
var Wh = 1;
var Bl = 2;
var Nn = 3;
var si = 0;
var Fe = 1;
var $e = 2;
var ni = 0;
var is = 1;
var Rc = 2;
var Cc = 3;
var Pc = 4;
var Qu = 5;
var Si = 100;
var tf = 101;
var ef = 102;
var nf = 103;
var sf = 104;
var rf = 200;
var of = 201;
var af = 202;
var lf = 203;
var Ea = 204;
var Ta = 205;
var cf = 206;
var hf = 207;
var uf = 208;
var ff = 209;
var df = 210;
var pf = 211;
var mf = 212;
var gf = 213;
var _f = 214;
var Aa = 0;
var Ra = 1;
var Ca = 2;
var as = 3;
var Pa = 4;
var Ia = 5;
var La = 6;
var Da = 7;
var wo = 0;
var xf = 1;
var vf = 2;
var ii = 0;
var yf = 1;
var Mf = 2;
var bf = 3;
var kl = 4;
var Sf = 5;
var wf = 6;
var Ef = 7;
var Ic = "attached";
var Tf = "detached";
var Xh = 300;
var ls = 301;
var cs = 302;
var Ys = 303;
var Ua = 304;
var Eo = 306;
var kn = 1e3;
var Sn = 1001;
var Fa = 1002;
var Ne = 1003;
var Af = 1004;
var pr = 1005;
var wn = 1006;
var qo = 1007;
var Ti = 1008;
var Hn = 1009;
var qh = 1010;
var Yh = 1011;
var Zs = 1012;
var Hl = 1013;
var Ai = 1014;
var sn = 1015;
var Di = 1016;
var Vl = 1017;
var Gl = 1018;
var hs = 1020;
var Zh = 35902;
var $h = 1021;
var jh = 1022;
var ke = 1023;
var Kh = 1024;
var Jh = 1025;
var ss = 1026;
var us = 1027;
var Qh = 1028;
var Wl = 1029;
var tu = 1030;
var Xl = 1031;
var ql = 1033;
var Hr = 33776;
var Vr = 33777;
var Gr = 33778;
var Wr = 33779;
var Na = 35840;
var Oa = 35841;
var za = 35842;
var Ba = 35843;
var ka = 36196;
var Ha = 37492;
var Va = 37496;
var Ga = 37808;
var Wa = 37809;
var Xa = 37810;
var qa = 37811;
var Ya = 37812;
var Za = 37813;
var $a = 37814;
var ja = 37815;
var Ka = 37816;
var Ja = 37817;
var Qa = 37818;
var tl = 37819;
var el = 37820;
var nl = 37821;
var Xr = 36492;
var il = 36494;
var sl = 36495;
var eu = 36283;
var rl = 36284;
var ol = 36285;
var al = 36286;
var qr = 2300;
var ll = 2301;
var Yo = 2302;
var Lc = 2400;
var Dc = 2401;
var Uc = 2402;
var Rf = 2500;
var Cf = 3200;
var Pf = 3201;
var To = 0;
var If = 1;
var ei = "";
var Xt = "srgb";
var fi = "srgb-linear";
var Ao = "linear";
var ne = "srgb";
var ki = 7680;
var Fc = 519;
var Lf = 512;
var Df = 513;
var Uf = 514;
var nu = 515;
var Ff = 516;
var Nf = 517;
var Of = 518;
var zf = 519;
var Nc = 35044;
var Oc = "300 es";
var zn = 2e3;
var Yr = 2001;
var Vn = class {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    let n = this._listeners;
    n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e);
  }
  hasEventListener(t, e) {
    if (this._listeners === void 0) return false;
    let n = this._listeners;
    return n[t] !== void 0 && n[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    if (this._listeners === void 0) return;
    let i = this._listeners[t];
    if (i !== void 0) {
      let r = i.indexOf(e);
      r !== -1 && i.splice(r, 1);
    }
  }
  dispatchEvent(t) {
    if (this._listeners === void 0) return;
    let n = this._listeners[t.type];
    if (n !== void 0) {
      t.target = this;
      let i = n.slice(0);
      for (let r = 0, o = i.length; r < o; r++) i[r].call(this, t);
      t.target = null;
    }
  }
};
var De = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
var zc = 1234567;
var Ws = Math.PI / 180;
var fs = 180 / Math.PI;
function di() {
  let s18 = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (De[s18 & 255] + De[s18 >> 8 & 255] + De[s18 >> 16 & 255] + De[s18 >> 24 & 255] + "-" + De[t & 255] + De[t >> 8 & 255] + "-" + De[t >> 16 & 15 | 64] + De[t >> 24 & 255] + "-" + De[e & 63 | 128] + De[e >> 8 & 255] + "-" + De[e >> 16 & 255] + De[e >> 24 & 255] + De[n & 255] + De[n >> 8 & 255] + De[n >> 16 & 255] + De[n >> 24 & 255]).toLowerCase();
}
function Se(s18, t, e) {
  return Math.max(t, Math.min(e, s18));
}
function Yl(s18, t) {
  return (s18 % t + t) % t;
}
function Bf(s18, t, e, n, i) {
  return n + (s18 - t) * (i - n) / (e - t);
}
function kf(s18, t, e) {
  return s18 !== t ? (e - s18) / (t - s18) : 0;
}
function Xs(s18, t, e) {
  return (1 - e) * s18 + e * t;
}
function Hf(s18, t, e, n) {
  return Xs(s18, t, 1 - Math.exp(-e * n));
}
function Vf(s18, t = 1) {
  return t - Math.abs(Yl(s18, t * 2) - t);
}
function Gf(s18, t, e) {
  return s18 <= t ? 0 : s18 >= e ? 1 : (s18 = (s18 - t) / (e - t), s18 * s18 * (3 - 2 * s18));
}
function Wf(s18, t, e) {
  return s18 <= t ? 0 : s18 >= e ? 1 : (s18 = (s18 - t) / (e - t), s18 * s18 * s18 * (s18 * (s18 * 6 - 15) + 10));
}
function Xf(s18, t) {
  return s18 + Math.floor(Math.random() * (t - s18 + 1));
}
function qf(s18, t) {
  return s18 + Math.random() * (t - s18);
}
function Yf(s18) {
  return s18 * (0.5 - Math.random());
}
function Zf(s18) {
  s18 !== void 0 && (zc = s18);
  let t = zc += 1831565813;
  return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function $f(s18) {
  return s18 * Ws;
}
function jf(s18) {
  return s18 * fs;
}
function Kf(s18) {
  return (s18 & s18 - 1) === 0 && s18 !== 0;
}
function Jf(s18) {
  return Math.pow(2, Math.ceil(Math.log(s18) / Math.LN2));
}
function Qf(s18) {
  return Math.pow(2, Math.floor(Math.log(s18) / Math.LN2));
}
function td(s18, t, e, n, i) {
  let r = Math.cos, o = Math.sin, a = r(e / 2), l = o(e / 2), c = r((t + n) / 2), h = o((t + n) / 2), u = r((t - n) / 2), f = o((t - n) / 2), d = r((n - t) / 2), g = o((n - t) / 2);
  switch (i) {
    case "XYX":
      s18.set(a * h, l * u, l * f, a * c);
      break;
    case "YZY":
      s18.set(l * f, a * h, l * u, a * c);
      break;
    case "ZXZ":
      s18.set(l * u, l * f, a * h, a * c);
      break;
    case "XZX":
      s18.set(a * h, l * g, l * d, a * c);
      break;
    case "YXY":
      s18.set(l * d, a * h, l * g, a * c);
      break;
    case "ZYZ":
      s18.set(l * g, l * d, a * h, a * c);
      break;
    default:
      console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + i);
  }
}
function ts(s18, t) {
  switch (t.constructor) {
    case Float32Array:
      return s18;
    case Uint32Array:
      return s18 / 4294967295;
    case Uint16Array:
      return s18 / 65535;
    case Uint8Array:
      return s18 / 255;
    case Int32Array:
      return Math.max(s18 / 2147483647, -1);
    case Int16Array:
      return Math.max(s18 / 32767, -1);
    case Int8Array:
      return Math.max(s18 / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function ze(s18, t) {
  switch (t.constructor) {
    case Float32Array:
      return s18;
    case Uint32Array:
      return Math.round(s18 * 4294967295);
    case Uint16Array:
      return Math.round(s18 * 65535);
    case Uint8Array:
      return Math.round(s18 * 255);
    case Int32Array:
      return Math.round(s18 * 2147483647);
    case Int16Array:
      return Math.round(s18 * 32767);
    case Int8Array:
      return Math.round(s18 * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
var Ce = { DEG2RAD: Ws, RAD2DEG: fs, generateUUID: di, clamp: Se, euclideanModulo: Yl, mapLinear: Bf, inverseLerp: kf, lerp: Xs, damp: Hf, pingpong: Vf, smoothstep: Gf, smootherstep: Wf, randInt: Xf, randFloat: qf, randFloatSpread: Yf, seededRandom: Zf, degToRad: $f, radToDeg: jf, isPowerOfTwo: Kf, ceilPowerOfTwo: Jf, floorPowerOfTwo: Qf, setQuaternionFromProperEuler: td, normalize: ze, denormalize: ts };
var At = class s {
  constructor(t = 0, e = 0) {
    s.prototype.isVector2 = true, this.x = t, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    let e = this.x, n = this.y, i = t.elements;
    return this.x = i[0] * e + i[3] * n + i[6], this.y = i[1] * e + i[4] * n + i[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(t) {
    let e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    let n = this.dot(t) / e;
    return Math.acos(Se(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    let e = this.x - t.x, n = this.y - t.y;
    return e * e + n * n;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  rotateAround(t, e) {
    let n = Math.cos(e), i = Math.sin(e), r = this.x - t.x, o = this.y - t.y;
    return this.x = r * n - o * i + t.x, this.y = r * i + o * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
};
var Ft = class s2 {
  constructor(t, e, n, i, r, o, a, l, c) {
    s2.prototype.isMatrix3 = true, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], t !== void 0 && this.set(t, e, n, i, r, o, a, l, c);
  }
  set(t, e, n, i, r, o, a, l, c) {
    let h = this.elements;
    return h[0] = t, h[1] = i, h[2] = a, h[3] = e, h[4] = r, h[5] = l, h[6] = n, h[7] = o, h[8] = c, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(t) {
    let e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    let e = t.elements;
    return this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    let n = t.elements, i = e.elements, r = this.elements, o = n[0], a = n[3], l = n[6], c = n[1], h = n[4], u = n[7], f = n[2], d = n[5], g = n[8], _ = i[0], m = i[3], p = i[6], w = i[1], x = i[4], v = i[7], P = i[2], E = i[5], T = i[8];
    return r[0] = o * _ + a * w + l * P, r[3] = o * m + a * x + l * E, r[6] = o * p + a * v + l * T, r[1] = c * _ + h * w + u * P, r[4] = c * m + h * x + u * E, r[7] = c * p + h * v + u * T, r[2] = f * _ + d * w + g * P, r[5] = f * m + d * x + g * E, r[8] = f * p + d * v + g * T, this;
  }
  multiplyScalar(t) {
    let e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    let t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8];
    return e * o * h - e * a * c - n * r * h + n * a * l + i * r * c - i * o * l;
  }
  invert() {
    let t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8], u = h * o - a * c, f = a * l - h * r, d = c * r - o * l, g = e * u + n * f + i * d;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    let _ = 1 / g;
    return t[0] = u * _, t[1] = (i * c - h * n) * _, t[2] = (a * n - i * o) * _, t[3] = f * _, t[4] = (h * e - i * l) * _, t[5] = (i * r - a * e) * _, t[6] = d * _, t[7] = (n * l - c * e) * _, t[8] = (o * e - n * r) * _, this;
  }
  transpose() {
    let t, e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    let e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  setUvTransform(t, e, n, i, r, o, a) {
    let l = Math.cos(r), c = Math.sin(r);
    return this.set(n * l, n * c, -n * (l * o + c * a) + o + t, -i * c, i * l, -i * (-c * o + l * a) + a + e, 0, 0, 1), this;
  }
  scale(t, e) {
    return this.premultiply(Zo.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(Zo.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(Zo.makeTranslation(t, e)), this;
  }
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this;
  }
  makeRotation(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(e, -n, 0, n, e, 0, 0, 0, 1), this;
  }
  makeScale(t, e) {
    return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this;
  }
  equals(t) {
    let e = this.elements, n = t.elements;
    for (let i = 0; i < 9; i++) if (e[i] !== n[i]) return false;
    return true;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 9; n++) this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    let n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
};
var Zo = new Ft();
function iu(s18) {
  for (let t = s18.length - 1; t >= 0; --t) if (s18[t] >= 65535) return true;
  return false;
}
function $s(s18) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", s18);
}
function ed() {
  let s18 = $s("canvas");
  return s18.style.display = "block", s18;
}
var Bc = {};
function Vs(s18) {
  s18 in Bc || (Bc[s18] = true, console.warn(s18));
}
function nd(s18, t, e) {
  return new Promise(function(n, i) {
    function r() {
      switch (s18.clientWaitSync(t, s18.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case s18.WAIT_FAILED:
          i();
          break;
        case s18.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
function id(s18) {
  let t = s18.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function sd(s18) {
  let t = s18.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
var Nt = { enabled: true, workingColorSpace: fi, spaces: {}, convert: function(s18, t, e) {
  return this.enabled === false || t === e || !t || !e || (this.spaces[t].transfer === ne && (s18.r = Bn(s18.r), s18.g = Bn(s18.g), s18.b = Bn(s18.b)), this.spaces[t].primaries !== this.spaces[e].primaries && (s18.applyMatrix3(this.spaces[t].toXYZ), s18.applyMatrix3(this.spaces[e].fromXYZ)), this.spaces[e].transfer === ne && (s18.r = rs(s18.r), s18.g = rs(s18.g), s18.b = rs(s18.b))), s18;
}, fromWorkingColorSpace: function(s18, t) {
  return this.convert(s18, this.workingColorSpace, t);
}, toWorkingColorSpace: function(s18, t) {
  return this.convert(s18, t, this.workingColorSpace);
}, getPrimaries: function(s18) {
  return this.spaces[s18].primaries;
}, getTransfer: function(s18) {
  return s18 === ei ? Ao : this.spaces[s18].transfer;
}, getLuminanceCoefficients: function(s18, t = this.workingColorSpace) {
  return s18.fromArray(this.spaces[t].luminanceCoefficients);
}, define: function(s18) {
  Object.assign(this.spaces, s18);
}, _getMatrix: function(s18, t, e) {
  return s18.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ);
}, _getDrawingBufferColorSpace: function(s18) {
  return this.spaces[s18].outputColorSpaceConfig.drawingBufferColorSpace;
}, _getUnpackColorSpace: function(s18 = this.workingColorSpace) {
  return this.spaces[s18].workingColorSpaceConfig.unpackColorSpace;
} };
function Bn(s18) {
  return s18 < 0.04045 ? s18 * 0.0773993808 : Math.pow(s18 * 0.9478672986 + 0.0521327014, 2.4);
}
function rs(s18) {
  return s18 < 31308e-7 ? s18 * 12.92 : 1.055 * Math.pow(s18, 0.41666) - 0.055;
}
var kc = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06];
var Hc = [0.2126, 0.7152, 0.0722];
var Vc = [0.3127, 0.329];
var Gc = new Ft().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322);
var Wc = new Ft().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
Nt.define({ [fi]: { primaries: kc, whitePoint: Vc, transfer: Ao, toXYZ: Gc, fromXYZ: Wc, luminanceCoefficients: Hc, workingColorSpaceConfig: { unpackColorSpace: Xt }, outputColorSpaceConfig: { drawingBufferColorSpace: Xt } }, [Xt]: { primaries: kc, whitePoint: Vc, transfer: ne, toXYZ: Gc, fromXYZ: Wc, luminanceCoefficients: Hc, outputColorSpaceConfig: { drawingBufferColorSpace: Xt } } });
var Hi;
var cl = class {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
    let e;
    if (t instanceof HTMLCanvasElement) e = t;
    else {
      Hi === void 0 && (Hi = $s("canvas")), Hi.width = t.width, Hi.height = t.height;
      let n = Hi.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = Hi;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      let e = $s("canvas");
      e.width = t.width, e.height = t.height;
      let n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      let i = n.getImageData(0, 0, t.width, t.height), r = i.data;
      for (let o = 0; o < r.length; o++) r[o] = Bn(r[o] / 255) * 255;
      return n.putImageData(i, 0, 0), e;
    } else if (t.data) {
      let e = t.data.slice(0);
      for (let n = 0; n < e.length; n++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(Bn(e[n] / 255) * 255) : e[n] = Bn(e[n]);
      return { data: e, width: t.width, height: t.height };
    } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
};
var rd = 0;
var Zr = class {
  constructor(t = null) {
    this.isSource = true, Object.defineProperty(this, "id", { value: rd++ }), this.uuid = di(), this.data = t, this.dataReady = true, this.version = 0;
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
    let n = { uuid: this.uuid, url: "" }, i = this.data;
    if (i !== null) {
      let r;
      if (Array.isArray(i)) {
        r = [];
        for (let o = 0, a = i.length; o < a; o++) i[o].isDataTexture ? r.push($o(i[o].image)) : r.push($o(i[o]));
      } else r = $o(i);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
};
function $o(s18) {
  return typeof HTMLImageElement < "u" && s18 instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && s18 instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && s18 instanceof ImageBitmap ? cl.getDataURL(s18) : s18.data ? { data: Array.from(s18.data), width: s18.width, height: s18.height, type: s18.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
var od = 0;
var Ie = class s3 extends Vn {
  constructor(t = s3.DEFAULT_IMAGE, e = s3.DEFAULT_MAPPING, n = Sn, i = Sn, r = wn, o = Ti, a = ke, l = Hn, c = s3.DEFAULT_ANISOTROPY, h = ei) {
    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: od++ }), this.uuid = di(), this.name = "", this.source = new Zr(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = i, this.magFilter = r, this.minFilter = o, this.anisotropy = c, this.format = a, this.internalFormat = null, this.type = l, this.offset = new At(0, 0), this.repeat = new At(1, 1), this.center = new At(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Ft(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = false, this.pmremVersion = 0;
  }
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = true, this;
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
    let n = { metadata: { version: 4.6, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(t).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== Xh) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) {
      case kn:
        t.x = t.x - Math.floor(t.x);
        break;
      case Sn:
        t.x = t.x < 0 ? 0 : 1;
        break;
      case Fa:
        Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
        break;
    }
    if (t.y < 0 || t.y > 1) switch (this.wrapT) {
      case kn:
        t.y = t.y - Math.floor(t.y);
        break;
      case Sn:
        t.y = t.y < 0 ? 0 : 1;
        break;
      case Fa:
        Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
        break;
    }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  set needsUpdate(t) {
    t === true && (this.version++, this.source.needsUpdate = true);
  }
  set needsPMREMUpdate(t) {
    t === true && this.pmremVersion++;
  }
};
Ie.DEFAULT_IMAGE = null;
Ie.DEFAULT_MAPPING = Xh;
Ie.DEFAULT_ANISOTROPY = 1;
var Vt = class s4 {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    s4.prototype.isVector4 = true, this.x = t, this.y = e, this.z = n, this.w = i;
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, n, i) {
    return this.x = t, this.y = e, this.z = n, this.w = i, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setW(t) {
    return this.w = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  applyMatrix4(t) {
    let e = this.x, n = this.y, i = this.z, r = this.w, o = t.elements;
    return this.x = o[0] * e + o[4] * n + o[8] * i + o[12] * r, this.y = o[1] * e + o[5] * n + o[9] * i + o[13] * r, this.z = o[2] * e + o[6] * n + o[10] * i + o[14] * r, this.w = o[3] * e + o[7] * n + o[11] * i + o[15] * r, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    let e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, n, i, r, l = t.elements, c = l[0], h = l[4], u = l[8], f = l[1], d = l[5], g = l[9], _ = l[2], m = l[6], p = l[10];
    if (Math.abs(h - f) < 0.01 && Math.abs(u - _) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(h + f) < 0.1 && Math.abs(u + _) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(c + d + p - 3) < 0.1) return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      let x = (c + 1) / 2, v = (d + 1) / 2, P = (p + 1) / 2, E = (h + f) / 4, T = (u + _) / 4, C = (g + m) / 4;
      return x > v && x > P ? x < 0.01 ? (n = 0, i = 0.707106781, r = 0.707106781) : (n = Math.sqrt(x), i = E / n, r = T / n) : v > P ? v < 0.01 ? (n = 0.707106781, i = 0, r = 0.707106781) : (i = Math.sqrt(v), n = E / i, r = C / i) : P < 0.01 ? (n = 0.707106781, i = 0.707106781, r = 0) : (r = Math.sqrt(P), n = T / r, i = C / r), this.set(n, i, r, e), this;
    }
    let w = Math.sqrt((m - g) * (m - g) + (u - _) * (u - _) + (f - h) * (f - h));
    return Math.abs(w) < 1e-3 && (w = 1), this.x = (m - g) / w, this.y = (u - _) / w, this.z = (f - h) / w, this.w = Math.acos((c + d + p - 1) / 2), this;
  }
  setFromMatrixPosition(t) {
    let e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this.w = Math.max(t.w, Math.min(e.w, this.w)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this.w = Math.max(t, Math.min(e, this.w)), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this.w = t.w + (e.w - t.w) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
};
var hl = class extends Vn {
  constructor(t = 1, e = 1, n = {}) {
    super(), this.isRenderTarget = true, this.width = t, this.height = e, this.depth = 1, this.scissor = new Vt(0, 0, t, e), this.scissorTest = false, this.viewport = new Vt(0, 0, t, e);
    let i = { width: t, height: e, depth: 1 };
    n = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: wn, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true, resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1 }, n);
    let r = new Ie(i, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
    r.flipY = false, r.generateMipmaps = n.generateMipmaps, r.internalFormat = n.internalFormat, this.textures = [];
    let o = n.count;
    for (let a = 0; a < o; a++) this.textures[a] = r.clone(), this.textures[a].isRenderTargetTexture = true;
    this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this.depthTexture = n.depthTexture, this.samples = n.samples;
  }
  get texture() {
    return this.textures[0];
  }
  set texture(t) {
    this.textures[0] = t;
  }
  setSize(t, e, n = 1) {
    if (this.width !== t || this.height !== e || this.depth !== n) {
      this.width = t, this.height = e, this.depth = n;
      for (let i = 0, r = this.textures.length; i < r; i++) this.textures[i].image.width = t, this.textures[i].image.height = e, this.textures[i].image.depth = n;
      this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
    for (let n = 0, i = t.textures.length; n < i; n++) this.textures[n] = t.textures[n].clone(), this.textures[n].isRenderTargetTexture = true;
    let e = Object.assign({}, t.texture.image);
    return this.texture.source = new Zr(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
};
var rn = class extends hl {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = true;
  }
};
var $r = class extends Ie {
  constructor(t = null, e = 1, n = 1, i = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: t, width: e, height: n, depth: i }, this.magFilter = Ne, this.minFilter = Ne, this.wrapR = Sn, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
};
var ul = class extends Ie {
  constructor(t = null, e = 1, n = 1, i = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: t, width: e, height: n, depth: i }, this.magFilter = Ne, this.minFilter = Ne, this.wrapR = Sn, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
};
var ie = class {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    this.isQuaternion = true, this._x = t, this._y = e, this._z = n, this._w = i;
  }
  static slerpFlat(t, e, n, i, r, o, a) {
    let l = n[i + 0], c = n[i + 1], h = n[i + 2], u = n[i + 3], f = r[o + 0], d = r[o + 1], g = r[o + 2], _ = r[o + 3];
    if (a === 0) {
      t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (a === 1) {
      t[e + 0] = f, t[e + 1] = d, t[e + 2] = g, t[e + 3] = _;
      return;
    }
    if (u !== _ || l !== f || c !== d || h !== g) {
      let m = 1 - a, p = l * f + c * d + h * g + u * _, w = p >= 0 ? 1 : -1, x = 1 - p * p;
      if (x > Number.EPSILON) {
        let P = Math.sqrt(x), E = Math.atan2(P, p * w);
        m = Math.sin(m * E) / P, a = Math.sin(a * E) / P;
      }
      let v = a * w;
      if (l = l * m + f * v, c = c * m + d * v, h = h * m + g * v, u = u * m + _ * v, m === 1 - a) {
        let P = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= P, c *= P, h *= P, u *= P;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, i, r, o) {
    let a = n[i], l = n[i + 1], c = n[i + 2], h = n[i + 3], u = r[o], f = r[o + 1], d = r[o + 2], g = r[o + 3];
    return t[e] = a * g + h * u + l * d - c * f, t[e + 1] = l * g + h * f + c * u - a * d, t[e + 2] = c * g + h * d + a * f - l * u, t[e + 3] = h * g - a * u - l * f - c * d, t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, e, n, i) {
    return this._x = t, this._y = e, this._z = n, this._w = i, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = true) {
    let n = t._x, i = t._y, r = t._z, o = t._order, a = Math.cos, l = Math.sin, c = a(n / 2), h = a(i / 2), u = a(r / 2), f = l(n / 2), d = l(i / 2), g = l(r / 2);
    switch (o) {
      case "XYZ":
        this._x = f * h * u + c * d * g, this._y = c * d * u - f * h * g, this._z = c * h * g + f * d * u, this._w = c * h * u - f * d * g;
        break;
      case "YXZ":
        this._x = f * h * u + c * d * g, this._y = c * d * u - f * h * g, this._z = c * h * g - f * d * u, this._w = c * h * u + f * d * g;
        break;
      case "ZXY":
        this._x = f * h * u - c * d * g, this._y = c * d * u + f * h * g, this._z = c * h * g + f * d * u, this._w = c * h * u - f * d * g;
        break;
      case "ZYX":
        this._x = f * h * u - c * d * g, this._y = c * d * u + f * h * g, this._z = c * h * g - f * d * u, this._w = c * h * u + f * d * g;
        break;
      case "YZX":
        this._x = f * h * u + c * d * g, this._y = c * d * u + f * h * g, this._z = c * h * g - f * d * u, this._w = c * h * u - f * d * g;
        break;
      case "XZY":
        this._x = f * h * u - c * d * g, this._y = c * d * u - f * h * g, this._z = c * h * g + f * d * u, this._w = c * h * u + f * d * g;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return e === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    let n = e / 2, i = Math.sin(n);
    return this._x = t.x * i, this._y = t.y * i, this._z = t.z * i, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    let e = t.elements, n = e[0], i = e[4], r = e[8], o = e[1], a = e[5], l = e[9], c = e[2], h = e[6], u = e[10], f = n + a + u;
    if (f > 0) {
      let d = 0.5 / Math.sqrt(f + 1);
      this._w = 0.25 / d, this._x = (h - l) * d, this._y = (r - c) * d, this._z = (o - i) * d;
    } else if (n > a && n > u) {
      let d = 2 * Math.sqrt(1 + n - a - u);
      this._w = (h - l) / d, this._x = 0.25 * d, this._y = (i + o) / d, this._z = (r + c) / d;
    } else if (a > u) {
      let d = 2 * Math.sqrt(1 + a - n - u);
      this._w = (r - c) / d, this._x = (i + o) / d, this._y = 0.25 * d, this._z = (l + h) / d;
    } else {
      let d = 2 * Math.sqrt(1 + u - n - a);
      this._w = (o - i) / d, this._x = (r + c) / d, this._y = (l + h) / d, this._z = 0.25 * d;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(Se(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    let n = this.angleTo(t);
    if (n === 0) return this;
    let i = Math.min(1, e / n);
    return this.slerp(t, i), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    let n = t._x, i = t._y, r = t._z, o = t._w, a = e._x, l = e._y, c = e._z, h = e._w;
    return this._x = n * h + o * a + i * c - r * l, this._y = i * h + o * l + r * a - n * c, this._z = r * h + o * c + n * l - i * a, this._w = o * h - n * a - i * l - r * c, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    let n = this._x, i = this._y, r = this._z, o = this._w, a = o * t._w + n * t._x + i * t._y + r * t._z;
    if (a < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, a = -a) : this.copy(t), a >= 1) return this._w = o, this._x = n, this._y = i, this._z = r, this;
    let l = 1 - a * a;
    if (l <= Number.EPSILON) {
      let d = 1 - e;
      return this._w = d * o + e * this._w, this._x = d * n + e * this._x, this._y = d * i + e * this._y, this._z = d * r + e * this._z, this.normalize(), this;
    }
    let c = Math.sqrt(l), h = Math.atan2(c, a), u = Math.sin((1 - e) * h) / c, f = Math.sin(e * h) / c;
    return this._w = o * u + this._w * f, this._x = n * u + this._x * f, this._y = i * u + this._y * f, this._z = r * u + this._z * f, this._onChangeCallback(), this;
  }
  slerpQuaternions(t, e, n) {
    return this.copy(t).slerp(e, n);
  }
  random() {
    let t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), n = Math.random(), i = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(i * Math.sin(t), i * Math.cos(t), r * Math.sin(e), r * Math.cos(e));
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
};
var I = class s5 {
  constructor(t = 0, e = 0, n = 0) {
    s5.prototype.isVector3 = true, this.x = t, this.y = e, this.z = n;
  }
  set(t, e, n) {
    return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  applyEuler(t) {
    return this.applyQuaternion(Xc.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(Xc.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    let e = this.x, n = this.y, i = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * i, this.y = r[1] * e + r[4] * n + r[7] * i, this.z = r[2] * e + r[5] * n + r[8] * i, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    let e = this.x, n = this.y, i = this.z, r = t.elements, o = 1 / (r[3] * e + r[7] * n + r[11] * i + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * i + r[12]) * o, this.y = (r[1] * e + r[5] * n + r[9] * i + r[13]) * o, this.z = (r[2] * e + r[6] * n + r[10] * i + r[14]) * o, this;
  }
  applyQuaternion(t) {
    let e = this.x, n = this.y, i = this.z, r = t.x, o = t.y, a = t.z, l = t.w, c = 2 * (o * i - a * n), h = 2 * (a * e - r * i), u = 2 * (r * n - o * e);
    return this.x = e + l * c + o * u - a * h, this.y = n + l * h + a * c - r * u, this.z = i + l * u + r * h - o * c, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    let e = this.x, n = this.y, i = this.z, r = t.elements;
    return this.x = r[0] * e + r[4] * n + r[8] * i, this.y = r[1] * e + r[5] * n + r[9] * i, this.z = r[2] * e + r[6] * n + r[10] * i, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this;
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    let n = t.x, i = t.y, r = t.z, o = e.x, a = e.y, l = e.z;
    return this.x = i * l - r * a, this.y = r * o - n * l, this.z = n * a - i * o, this;
  }
  projectOnVector(t) {
    let e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    let n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return jo.copy(this).projectOnVector(t), this.sub(jo);
  }
  reflect(t) {
    return this.sub(jo.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    let e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    let n = this.dot(t) / e;
    return Math.acos(Se(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    let e = this.x - t.x, n = this.y - t.y, i = this.z - t.z;
    return e * e + n * n + i * i;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, n) {
    let i = Math.sin(e) * t;
    return this.x = i * Math.sin(n), this.y = Math.cos(e) * t, this.z = i * Math.cos(n), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, n) {
    return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this;
  }
  setFromMatrixPosition(t) {
    let e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  setFromMatrixScale(t) {
    let e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), i = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = n, this.z = i, this;
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    let t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, n = Math.sqrt(1 - e * e);
    return this.x = n * Math.cos(t), this.y = e, this.z = n * Math.sin(t), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
};
var jo = new I();
var Xc = new ie();
var ri = class {
  constructor(t = new I(1 / 0, 1 / 0, 1 / 0), e = new I(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3) this.expandByPoint(un.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++) this.expandByPoint(un.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    let n = un.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
  }
  setFromObject(t, e = false) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t, e = false) {
    t.updateWorldMatrix(false, false);
    let n = t.geometry;
    if (n !== void 0) {
      let r = n.getAttribute("position");
      if (e === true && r !== void 0 && t.isInstancedMesh !== true) for (let o = 0, a = r.count; o < a; o++) t.isMesh === true ? t.getVertexPosition(o, un) : un.fromBufferAttribute(r, o), un.applyMatrix4(t.matrixWorld), this.expandByPoint(un);
      else t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), mr.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), mr.copy(n.boundingBox)), mr.applyMatrix4(t.matrixWorld), this.union(mr);
    }
    let i = t.children;
    for (let r = 0, o = i.length; r < o; r++) this.expandByObject(i[r], e);
    return this;
  }
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, e) {
    return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y), (t.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center, un), un.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty()) return false;
    this.getCenter(Ns), gr.subVectors(this.max, Ns), Vi.subVectors(t.a, Ns), Gi.subVectors(t.b, Ns), Wi.subVectors(t.c, Ns), $n.subVectors(Gi, Vi), jn.subVectors(Wi, Gi), gi.subVectors(Vi, Wi);
    let e = [0, -$n.z, $n.y, 0, -jn.z, jn.y, 0, -gi.z, gi.y, $n.z, 0, -$n.x, jn.z, 0, -jn.x, gi.z, 0, -gi.x, -$n.y, $n.x, 0, -jn.y, jn.x, 0, -gi.y, gi.x, 0];
    return !Ko(e, Vi, Gi, Wi, gr) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Ko(e, Vi, Gi, Wi, gr)) ? false : (_r.crossVectors($n, jn), e = [_r.x, _r.y, _r.z], Ko(e, Vi, Gi, Wi, gr));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, un).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(un).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (Pn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Pn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Pn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Pn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Pn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Pn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Pn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Pn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Pn), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
};
var Pn = [new I(), new I(), new I(), new I(), new I(), new I(), new I(), new I()];
var un = new I();
var mr = new ri();
var Vi = new I();
var Gi = new I();
var Wi = new I();
var $n = new I();
var jn = new I();
var gi = new I();
var Ns = new I();
var gr = new I();
var _r = new I();
var _i = new I();
function Ko(s18, t, e, n, i) {
  for (let r = 0, o = s18.length - 3; r <= o; r += 3) {
    _i.fromArray(s18, r);
    let a = i.x * Math.abs(_i.x) + i.y * Math.abs(_i.y) + i.z * Math.abs(_i.z), l = t.dot(_i), c = e.dot(_i), h = n.dot(_i);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > a) return false;
  }
  return true;
}
var ad = new ri();
var Os = new I();
var Jo = new I();
var oi = class {
  constructor(t = new I(), e = -1) {
    this.isSphere = true, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    let n = this.center;
    e !== void 0 ? n.copy(e) : ad.setFromPoints(t).getCenter(n);
    let i = 0;
    for (let r = 0, o = t.length; r < o; r++) i = Math.max(i, n.distanceToSquared(t[r]));
    return this.radius = Math.sqrt(i), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    let e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    let n = this.center.distanceToSquared(t);
    return e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    if (this.isEmpty()) return this.center.copy(t), this.radius = 0, this;
    Os.subVectors(t, this.center);
    let e = Os.lengthSq();
    if (e > this.radius * this.radius) {
      let n = Math.sqrt(e), i = (n - this.radius) * 0.5;
      this.center.addScaledVector(Os, i / n), this.radius += i;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === true ? this.radius = Math.max(this.radius, t.radius) : (Jo.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Os.copy(t.center).add(Jo)), this.expandByPoint(Os.copy(t.center).sub(Jo))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var In = new I();
var Qo = new I();
var xr = new I();
var Kn = new I();
var ta = new I();
var vr = new I();
var ea = new I();
var Ri = class {
  constructor(t = new I(), e = new I(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  recast(t) {
    return this.origin.copy(this.at(t, In)), this;
  }
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    let n = e.dot(this.direction);
    return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    let e = In.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (In.copy(this.origin).addScaledVector(this.direction, e), In.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, i) {
    Qo.copy(t).add(e).multiplyScalar(0.5), xr.copy(e).sub(t).normalize(), Kn.copy(this.origin).sub(Qo);
    let r = t.distanceTo(e) * 0.5, o = -this.direction.dot(xr), a = Kn.dot(this.direction), l = -Kn.dot(xr), c = Kn.lengthSq(), h = Math.abs(1 - o * o), u, f, d, g;
    if (h > 0) if (u = o * l - a, f = o * a - l, g = r * h, u >= 0) if (f >= -g) if (f <= g) {
      let _ = 1 / h;
      u *= _, f *= _, d = u * (u + o * f + 2 * a) + f * (o * u + f + 2 * l) + c;
    } else f = r, u = Math.max(0, -(o * f + a)), d = -u * u + f * (f + 2 * l) + c;
    else f = -r, u = Math.max(0, -(o * f + a)), d = -u * u + f * (f + 2 * l) + c;
    else f <= -g ? (u = Math.max(0, -(-o * r + a)), f = u > 0 ? -r : Math.min(Math.max(-r, -l), r), d = -u * u + f * (f + 2 * l) + c) : f <= g ? (u = 0, f = Math.min(Math.max(-r, -l), r), d = f * (f + 2 * l) + c) : (u = Math.max(0, -(o * r + a)), f = u > 0 ? r : Math.min(Math.max(-r, -l), r), d = -u * u + f * (f + 2 * l) + c);
    else f = o > 0 ? -r : r, u = Math.max(0, -(o * f + a)), d = -u * u + f * (f + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), i && i.copy(Qo).addScaledVector(xr, f), d;
  }
  intersectSphere(t, e) {
    In.subVectors(t.center, this.origin);
    let n = In.dot(this.direction), i = In.dot(In) - n * n, r = t.radius * t.radius;
    if (i > r) return null;
    let o = Math.sqrt(r - i), a = n - o, l = n + o;
    return l < 0 ? null : a < 0 ? this.at(l, e) : this.at(a, e);
  }
  intersectsSphere(t) {
    return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    let e = t.normal.dot(this.direction);
    if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    let n = -(this.origin.dot(t.normal) + t.constant) / e;
    return n >= 0 ? n : null;
  }
  intersectPlane(t, e) {
    let n = this.distanceToPlane(t);
    return n === null ? null : this.at(n, e);
  }
  intersectsPlane(t) {
    let e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let n, i, r, o, a, l, c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, f = this.origin;
    return c >= 0 ? (n = (t.min.x - f.x) * c, i = (t.max.x - f.x) * c) : (n = (t.max.x - f.x) * c, i = (t.min.x - f.x) * c), h >= 0 ? (r = (t.min.y - f.y) * h, o = (t.max.y - f.y) * h) : (r = (t.max.y - f.y) * h, o = (t.min.y - f.y) * h), n > o || r > i || ((r > n || isNaN(n)) && (n = r), (o < i || isNaN(i)) && (i = o), u >= 0 ? (a = (t.min.z - f.z) * u, l = (t.max.z - f.z) * u) : (a = (t.max.z - f.z) * u, l = (t.min.z - f.z) * u), n > l || a > i) || ((a > n || n !== n) && (n = a), (l < i || i !== i) && (i = l), i < 0) ? null : this.at(n >= 0 ? n : i, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, In) !== null;
  }
  intersectTriangle(t, e, n, i, r) {
    ta.subVectors(e, t), vr.subVectors(n, t), ea.crossVectors(ta, vr);
    let o = this.direction.dot(ea), a;
    if (o > 0) {
      if (i) return null;
      a = 1;
    } else if (o < 0) a = -1, o = -o;
    else return null;
    Kn.subVectors(this.origin, t);
    let l = a * this.direction.dot(vr.crossVectors(Kn, vr));
    if (l < 0) return null;
    let c = a * this.direction.dot(ta.cross(Kn));
    if (c < 0 || l + c > o) return null;
    let h = -a * Kn.dot(ea);
    return h < 0 ? null : this.at(h / o, r);
  }
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var St = class s6 {
  constructor(t, e, n, i, r, o, a, l, c, h, u, f, d, g, _, m) {
    s6.prototype.isMatrix4 = true, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], t !== void 0 && this.set(t, e, n, i, r, o, a, l, c, h, u, f, d, g, _, m);
  }
  set(t, e, n, i, r, o, a, l, c, h, u, f, d, g, _, m) {
    let p = this.elements;
    return p[0] = t, p[4] = e, p[8] = n, p[12] = i, p[1] = r, p[5] = o, p[9] = a, p[13] = l, p[2] = c, p[6] = h, p[10] = u, p[14] = f, p[3] = d, p[7] = g, p[11] = _, p[15] = m, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new s6().fromArray(this.elements);
  }
  copy(t) {
    let e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9], e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this;
  }
  copyPosition(t) {
    let e = this.elements, n = t.elements;
    return e[12] = n[12], e[13] = n[13], e[14] = n[14], this;
  }
  setFromMatrix3(t) {
    let e = t.elements;
    return this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(t, e, n) {
    return this.set(t.x, e.x, n.x, 0, t.y, e.y, n.y, 0, t.z, e.z, n.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(t) {
    let e = this.elements, n = t.elements, i = 1 / Xi.setFromMatrixColumn(t, 0).length(), r = 1 / Xi.setFromMatrixColumn(t, 1).length(), o = 1 / Xi.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * i, e[1] = n[1] * i, e[2] = n[2] * i, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * o, e[9] = n[9] * o, e[10] = n[10] * o, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    let e = this.elements, n = t.x, i = t.y, r = t.z, o = Math.cos(n), a = Math.sin(n), l = Math.cos(i), c = Math.sin(i), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      let f = o * h, d = o * u, g = a * h, _ = a * u;
      e[0] = l * h, e[4] = -l * u, e[8] = c, e[1] = d + g * c, e[5] = f - _ * c, e[9] = -a * l, e[2] = _ - f * c, e[6] = g + d * c, e[10] = o * l;
    } else if (t.order === "YXZ") {
      let f = l * h, d = l * u, g = c * h, _ = c * u;
      e[0] = f + _ * a, e[4] = g * a - d, e[8] = o * c, e[1] = o * u, e[5] = o * h, e[9] = -a, e[2] = d * a - g, e[6] = _ + f * a, e[10] = o * l;
    } else if (t.order === "ZXY") {
      let f = l * h, d = l * u, g = c * h, _ = c * u;
      e[0] = f - _ * a, e[4] = -o * u, e[8] = g + d * a, e[1] = d + g * a, e[5] = o * h, e[9] = _ - f * a, e[2] = -o * c, e[6] = a, e[10] = o * l;
    } else if (t.order === "ZYX") {
      let f = o * h, d = o * u, g = a * h, _ = a * u;
      e[0] = l * h, e[4] = g * c - d, e[8] = f * c + _, e[1] = l * u, e[5] = _ * c + f, e[9] = d * c - g, e[2] = -c, e[6] = a * l, e[10] = o * l;
    } else if (t.order === "YZX") {
      let f = o * l, d = o * c, g = a * l, _ = a * c;
      e[0] = l * h, e[4] = _ - f * u, e[8] = g * u + d, e[1] = u, e[5] = o * h, e[9] = -a * h, e[2] = -c * h, e[6] = d * u + g, e[10] = f - _ * u;
    } else if (t.order === "XZY") {
      let f = o * l, d = o * c, g = a * l, _ = a * c;
      e[0] = l * h, e[4] = -u, e[8] = c * h, e[1] = f * u + _, e[5] = o * h, e[9] = d * u - g, e[2] = g * u - d, e[6] = a * h, e[10] = _ * u + f;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(ld, t, cd);
  }
  lookAt(t, e, n) {
    let i = this.elements;
    return Ye.subVectors(t, e), Ye.lengthSq() === 0 && (Ye.z = 1), Ye.normalize(), Jn.crossVectors(n, Ye), Jn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Ye.x += 1e-4 : Ye.z += 1e-4, Ye.normalize(), Jn.crossVectors(n, Ye)), Jn.normalize(), yr.crossVectors(Ye, Jn), i[0] = Jn.x, i[4] = yr.x, i[8] = Ye.x, i[1] = Jn.y, i[5] = yr.y, i[9] = Ye.y, i[2] = Jn.z, i[6] = yr.z, i[10] = Ye.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    let n = t.elements, i = e.elements, r = this.elements, o = n[0], a = n[4], l = n[8], c = n[12], h = n[1], u = n[5], f = n[9], d = n[13], g = n[2], _ = n[6], m = n[10], p = n[14], w = n[3], x = n[7], v = n[11], P = n[15], E = i[0], T = i[4], C = i[8], M = i[12], y = i[1], R = i[5], z = i[9], L = i[13], k = i[2], X = i[6], B = i[10], q = i[14], V = i[3], tt = i[7], ot = i[11], gt = i[15];
    return r[0] = o * E + a * y + l * k + c * V, r[4] = o * T + a * R + l * X + c * tt, r[8] = o * C + a * z + l * B + c * ot, r[12] = o * M + a * L + l * q + c * gt, r[1] = h * E + u * y + f * k + d * V, r[5] = h * T + u * R + f * X + d * tt, r[9] = h * C + u * z + f * B + d * ot, r[13] = h * M + u * L + f * q + d * gt, r[2] = g * E + _ * y + m * k + p * V, r[6] = g * T + _ * R + m * X + p * tt, r[10] = g * C + _ * z + m * B + p * ot, r[14] = g * M + _ * L + m * q + p * gt, r[3] = w * E + x * y + v * k + P * V, r[7] = w * T + x * R + v * X + P * tt, r[11] = w * C + x * z + v * B + P * ot, r[15] = w * M + x * L + v * q + P * gt, this;
  }
  multiplyScalar(t) {
    let e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    let t = this.elements, e = t[0], n = t[4], i = t[8], r = t[12], o = t[1], a = t[5], l = t[9], c = t[13], h = t[2], u = t[6], f = t[10], d = t[14], g = t[3], _ = t[7], m = t[11], p = t[15];
    return g * (+r * l * u - i * c * u - r * a * f + n * c * f + i * a * d - n * l * d) + _ * (+e * l * d - e * c * f + r * o * f - i * o * d + i * c * h - r * l * h) + m * (+e * c * u - e * a * d - r * o * u + n * o * d + r * a * h - n * c * h) + p * (-i * a * h - e * l * u + e * a * f + i * o * u - n * o * f + n * l * h);
  }
  transpose() {
    let t = this.elements, e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, n) {
    let i = this.elements;
    return t.isVector3 ? (i[12] = t.x, i[13] = t.y, i[14] = t.z) : (i[12] = t, i[13] = e, i[14] = n), this;
  }
  invert() {
    let t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8], u = t[9], f = t[10], d = t[11], g = t[12], _ = t[13], m = t[14], p = t[15], w = u * m * c - _ * f * c + _ * l * d - a * m * d - u * l * p + a * f * p, x = g * f * c - h * m * c - g * l * d + o * m * d + h * l * p - o * f * p, v = h * _ * c - g * u * c + g * a * d - o * _ * d - h * a * p + o * u * p, P = g * u * l - h * _ * l - g * a * f + o * _ * f + h * a * m - o * u * m, E = e * w + n * x + i * v + r * P;
    if (E === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    let T = 1 / E;
    return t[0] = w * T, t[1] = (_ * f * r - u * m * r - _ * i * d + n * m * d + u * i * p - n * f * p) * T, t[2] = (a * m * r - _ * l * r + _ * i * c - n * m * c - a * i * p + n * l * p) * T, t[3] = (u * l * r - a * f * r - u * i * c + n * f * c + a * i * d - n * l * d) * T, t[4] = x * T, t[5] = (h * m * r - g * f * r + g * i * d - e * m * d - h * i * p + e * f * p) * T, t[6] = (g * l * r - o * m * r - g * i * c + e * m * c + o * i * p - e * l * p) * T, t[7] = (o * f * r - h * l * r + h * i * c - e * f * c - o * i * d + e * l * d) * T, t[8] = v * T, t[9] = (g * u * r - h * _ * r - g * n * d + e * _ * d + h * n * p - e * u * p) * T, t[10] = (o * _ * r - g * a * r + g * n * c - e * _ * c - o * n * p + e * a * p) * T, t[11] = (h * a * r - o * u * r - h * n * c + e * u * c + o * n * d - e * a * d) * T, t[12] = P * T, t[13] = (h * _ * i - g * u * i + g * n * f - e * _ * f - h * n * m + e * u * m) * T, t[14] = (g * a * i - o * _ * i - g * n * l + e * _ * l + o * n * m - e * a * m) * T, t[15] = (o * u * i - h * a * i + h * n * l - e * u * l - o * n * f + e * a * f) * T, this;
  }
  scale(t) {
    let e = this.elements, n = t.x, i = t.y, r = t.z;
    return e[0] *= n, e[4] *= i, e[8] *= r, e[1] *= n, e[5] *= i, e[9] *= r, e[2] *= n, e[6] *= i, e[10] *= r, e[3] *= n, e[7] *= i, e[11] *= r, this;
  }
  getMaxScaleOnAxis() {
    let t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], i = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, i));
  }
  makeTranslation(t, e, n) {
    return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0, 0, 1), this;
  }
  makeRotationX(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(t, e) {
    let n = Math.cos(e), i = Math.sin(e), r = 1 - n, o = t.x, a = t.y, l = t.z, c = r * o, h = r * a;
    return this.set(c * o + n, c * a - i * l, c * l + i * a, 0, c * a + i * l, h * a + n, h * l - i * o, 0, c * l - i * a, h * l + i * o, r * l * l + n, 0, 0, 0, 0, 1), this;
  }
  makeScale(t, e, n) {
    return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
  }
  makeShear(t, e, n, i, r, o) {
    return this.set(1, n, r, 0, t, 1, o, 0, e, i, 1, 0, 0, 0, 0, 1), this;
  }
  compose(t, e, n) {
    let i = this.elements, r = e._x, o = e._y, a = e._z, l = e._w, c = r + r, h = o + o, u = a + a, f = r * c, d = r * h, g = r * u, _ = o * h, m = o * u, p = a * u, w = l * c, x = l * h, v = l * u, P = n.x, E = n.y, T = n.z;
    return i[0] = (1 - (_ + p)) * P, i[1] = (d + v) * P, i[2] = (g - x) * P, i[3] = 0, i[4] = (d - v) * E, i[5] = (1 - (f + p)) * E, i[6] = (m + w) * E, i[7] = 0, i[8] = (g + x) * T, i[9] = (m - w) * T, i[10] = (1 - (f + _)) * T, i[11] = 0, i[12] = t.x, i[13] = t.y, i[14] = t.z, i[15] = 1, this;
  }
  decompose(t, e, n) {
    let i = this.elements, r = Xi.set(i[0], i[1], i[2]).length(), o = Xi.set(i[4], i[5], i[6]).length(), a = Xi.set(i[8], i[9], i[10]).length();
    this.determinant() < 0 && (r = -r), t.x = i[12], t.y = i[13], t.z = i[14], fn.copy(this);
    let c = 1 / r, h = 1 / o, u = 1 / a;
    return fn.elements[0] *= c, fn.elements[1] *= c, fn.elements[2] *= c, fn.elements[4] *= h, fn.elements[5] *= h, fn.elements[6] *= h, fn.elements[8] *= u, fn.elements[9] *= u, fn.elements[10] *= u, e.setFromRotationMatrix(fn), n.x = r, n.y = o, n.z = a, this;
  }
  makePerspective(t, e, n, i, r, o, a = zn) {
    let l = this.elements, c = 2 * r / (e - t), h = 2 * r / (n - i), u = (e + t) / (e - t), f = (n + i) / (n - i), d, g;
    if (a === zn) d = -(o + r) / (o - r), g = -2 * o * r / (o - r);
    else if (a === Yr) d = -o / (o - r), g = -o * r / (o - r);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return l[0] = c, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = h, l[9] = f, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = d, l[14] = g, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, i, r, o, a = zn) {
    let l = this.elements, c = 1 / (e - t), h = 1 / (n - i), u = 1 / (o - r), f = (e + t) * c, d = (n + i) * h, g, _;
    if (a === zn) g = (o + r) * u, _ = -2 * u;
    else if (a === Yr) g = r * u, _ = -1 * u;
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -f, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -d, l[2] = 0, l[6] = 0, l[10] = _, l[14] = -g, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(t) {
    let e = this.elements, n = t.elements;
    for (let i = 0; i < 16; i++) if (e[i] !== n[i]) return false;
    return true;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 16; n++) this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    let n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15], t;
  }
};
var Xi = new I();
var fn = new St();
var ld = new I(0, 0, 0);
var cd = new I(1, 1, 1);
var Jn = new I();
var yr = new I();
var Ye = new I();
var qc = new St();
var Yc = new ie();
var be = class s7 {
  constructor(t = 0, e = 0, n = 0, i = s7.DEFAULT_ORDER) {
    this.isEuler = true, this._x = t, this._y = e, this._z = n, this._order = i;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  set(t, e, n, i = this._order) {
    return this._x = t, this._y = e, this._z = n, this._order = i, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e = this._order, n = true) {
    let i = t.elements, r = i[0], o = i[4], a = i[8], l = i[1], c = i[5], h = i[9], u = i[2], f = i[6], d = i[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Se(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-h, d), this._z = Math.atan2(-o, r)) : (this._x = Math.atan2(f, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Se(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(a, d), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Se(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-u, d), this._z = Math.atan2(-o, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Se(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(f, d), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-o, c));
        break;
      case "YZX":
        this._z = Math.asin(Se(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(a, d));
        break;
      case "XZY":
        this._z = Math.asin(-Se(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(f, c), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-h, d), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return qc.makeRotationFromQuaternion(t), this.setFromRotationMatrix(qc, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return Yc.setFromEuler(this), this.setFromQuaternion(Yc, t);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
};
be.DEFAULT_ORDER = "XYZ";
var jr = class {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
};
var hd = 0;
var Zc = new I();
var qi = new ie();
var Ln = new St();
var Mr = new I();
var zs = new I();
var ud = new I();
var fd = new ie();
var $c = new I(1, 0, 0);
var jc = new I(0, 1, 0);
var Kc = new I(0, 0, 1);
var Jc = { type: "added" };
var dd = { type: "removed" };
var Yi = { type: "childadded", child: null };
var na = { type: "childremoved", child: null };
var de = class s8 extends Vn {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: hd++ }), this.uuid = di(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = s8.DEFAULT_UP.clone();
    let t = new I(), e = new be(), n = new ie(), i = new I(1, 1, 1);
    function r() {
      n.setFromEuler(e, false);
    }
    function o() {
      e.setFromQuaternion(n, void 0, false);
    }
    e._onChange(r), n._onChange(o), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: t }, rotation: { configurable: true, enumerable: true, value: e }, quaternion: { configurable: true, enumerable: true, value: n }, scale: { configurable: true, enumerable: true, value: i }, modelViewMatrix: { value: new St() }, normalMatrix: { value: new Ft() } }), this.matrix = new St(), this.matrixWorld = new St(), this.matrixAutoUpdate = s8.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = s8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false, this.layers = new jr(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, true);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, e) {
    return qi.setFromAxisAngle(t, e), this.quaternion.multiply(qi), this;
  }
  rotateOnWorldAxis(t, e) {
    return qi.setFromAxisAngle(t, e), this.quaternion.premultiply(qi), this;
  }
  rotateX(t) {
    return this.rotateOnAxis($c, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(jc, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(Kc, t);
  }
  translateOnAxis(t, e) {
    return Zc.copy(t).applyQuaternion(this.quaternion), this.position.add(Zc.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis($c, t);
  }
  translateY(t) {
    return this.translateOnAxis(jc, t);
  }
  translateZ(t) {
    return this.translateOnAxis(Kc, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(true, false), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(true, false), t.applyMatrix4(Ln.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? Mr.copy(t) : Mr.set(t, e, n);
    let i = this.parent;
    this.updateWorldMatrix(true, false), zs.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Ln.lookAt(zs, Mr, this.up) : Ln.lookAt(Mr, zs, this.up), this.quaternion.setFromRotationMatrix(Ln), i && (Ln.extractRotation(i.matrixWorld), qi.setFromRotationMatrix(Ln), this.quaternion.premultiply(qi.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(Jc), Yi.child = t, this.dispatchEvent(Yi), Yi.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
      return this;
    }
    let e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(dd), na.child = t, this.dispatchEvent(na), na.child = null), this;
  }
  removeFromParent() {
    let t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(true, false), Ln.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(true, false), Ln.multiply(t.parent.matrixWorld)), t.applyMatrix4(Ln), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(false, true), t.dispatchEvent(Jc), Yi.child = t, this.dispatchEvent(Yi), Yi.child = null, this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, i = this.children.length; n < i; n++) {
      let o = this.children[n].getObjectByProperty(t, e);
      if (o !== void 0) return o;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    let i = this.children;
    for (let r = 0, o = i.length; r < o; r++) i[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(true, false), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(zs, t, ud), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(zs, fd, t), t;
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(true, false);
    let e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {
  }
  traverse(t) {
    t(this);
    let e = this.children;
    for (let n = 0, i = e.length; n < i; n++) e[n].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === false) return;
    t(this);
    let e = this.children;
    for (let n = 0, i = e.length; n < i; n++) e[n].traverseVisible(t);
  }
  traverseAncestors(t) {
    let e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = true;
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, t = true);
    let e = this.children;
    for (let n = 0, i = e.length; n < i; n++) e[n].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e) {
    let n = this.parent;
    if (t === true && n !== null && n.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), e === true) {
      let i = this.children;
      for (let r = 0, o = i.length; r < o; r++) i[r].updateWorldMatrix(false, true);
    }
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string", n = {};
    e && (t = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n.metadata = { version: 4.6, type: "Object", generator: "Object3D.toJSON" });
    let i = {};
    i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.castShadow === true && (i.castShadow = true), this.receiveShadow === true && (i.receiveShadow = true), this.visible === false && (i.visible = false), this.frustumCulled === false && (i.frustumCulled = false), this.renderOrder !== 0 && (i.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(), this.matrixAutoUpdate === false && (i.matrixAutoUpdate = false), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (i.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled, i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, i.visibility = this._visibility, i.active = this._active, i.bounds = this._bounds.map((a) => ({ boxInitialized: a.boxInitialized, boxMin: a.box.min.toArray(), boxMax: a.box.max.toArray(), sphereInitialized: a.sphereInitialized, sphereRadius: a.sphere.radius, sphereCenter: a.sphere.center.toArray() })), i.maxInstanceCount = this._maxInstanceCount, i.maxVertexCount = this._maxVertexCount, i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, i.geometryCount = this._geometryCount, i.matricesTexture = this._matricesTexture.toJSON(t), this._colorsTexture !== null && (i.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (i.boundingSphere = { center: i.boundingSphere.center.toArray(), radius: i.boundingSphere.radius }), this.boundingBox !== null && (i.boundingBox = { min: i.boundingBox.min.toArray(), max: i.boundingBox.max.toArray() }));
    function r(a, l) {
      return a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(t)), l.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (i.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      i.geometry = r(t.geometries, this.geometry);
      let a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        let l = a.shapes;
        if (Array.isArray(l)) for (let c = 0, h = l.length; c < h; c++) {
          let u = l[c];
          r(t.shapes, u);
        }
        else r(t.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      let a = [];
      for (let l = 0, c = this.material.length; l < c; l++) a.push(r(t.materials, this.material[l]));
      i.material = a;
    } else i.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      i.children = [];
      for (let a = 0; a < this.children.length; a++) i.children.push(this.children[a].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      i.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        let l = this.animations[a];
        i.animations.push(r(t.animations, l));
      }
    }
    if (e) {
      let a = o(t.geometries), l = o(t.materials), c = o(t.textures), h = o(t.images), u = o(t.shapes), f = o(t.skeletons), d = o(t.animations), g = o(t.nodes);
      a.length > 0 && (n.geometries = a), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), f.length > 0 && (n.skeletons = f), d.length > 0 && (n.animations = d), g.length > 0 && (n.nodes = g);
    }
    return n.object = i, n;
    function o(a) {
      let l = [];
      for (let c in a) {
        let h = a[c];
        delete h.metadata, l.push(h);
      }
      return l;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, e = true) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === true) for (let n = 0; n < t.children.length; n++) {
      let i = t.children[n];
      this.add(i.clone());
    }
    return this;
  }
};
de.DEFAULT_UP = new I(0, 1, 0);
de.DEFAULT_MATRIX_AUTO_UPDATE = true;
de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
var dn = new I();
var Dn = new I();
var ia = new I();
var Un = new I();
var Zi = new I();
var $i = new I();
var Qc = new I();
var sa = new I();
var ra = new I();
var oa = new I();
var aa = new Vt();
var la = new Vt();
var ca = new Vt();
var wi = class s9 {
  constructor(t = new I(), e = new I(), n = new I()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, i) {
    i.subVectors(n, e), dn.subVectors(t, e), i.cross(dn);
    let r = i.lengthSq();
    return r > 0 ? i.multiplyScalar(1 / Math.sqrt(r)) : i.set(0, 0, 0);
  }
  static getBarycoord(t, e, n, i, r) {
    dn.subVectors(i, e), Dn.subVectors(n, e), ia.subVectors(t, e);
    let o = dn.dot(dn), a = dn.dot(Dn), l = dn.dot(ia), c = Dn.dot(Dn), h = Dn.dot(ia), u = o * c - a * a;
    if (u === 0) return r.set(0, 0, 0), null;
    let f = 1 / u, d = (c * l - a * h) * f, g = (o * h - a * l) * f;
    return r.set(1 - d - g, g, d);
  }
  static containsPoint(t, e, n, i) {
    return this.getBarycoord(t, e, n, i, Un) === null ? false : Un.x >= 0 && Un.y >= 0 && Un.x + Un.y <= 1;
  }
  static getInterpolation(t, e, n, i, r, o, a, l) {
    return this.getBarycoord(t, e, n, i, Un) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, Un.x), l.addScaledVector(o, Un.y), l.addScaledVector(a, Un.z), l);
  }
  static getInterpolatedAttribute(t, e, n, i, r, o) {
    return aa.setScalar(0), la.setScalar(0), ca.setScalar(0), aa.fromBufferAttribute(t, e), la.fromBufferAttribute(t, n), ca.fromBufferAttribute(t, i), o.setScalar(0), o.addScaledVector(aa, r.x), o.addScaledVector(la, r.y), o.addScaledVector(ca, r.z), o;
  }
  static isFrontFacing(t, e, n, i) {
    return dn.subVectors(n, e), Dn.subVectors(t, e), dn.cross(Dn).dot(i) < 0;
  }
  set(t, e, n) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
  }
  setFromPointsAndIndices(t, e, n, i) {
    return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[i]), this;
  }
  setFromAttributeAndIndices(t, e, n, i) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, i), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return dn.subVectors(this.c, this.b), Dn.subVectors(this.a, this.b), dn.cross(Dn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return s9.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return s9.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, i, r) {
    return s9.getInterpolation(t, this.a, this.b, this.c, e, n, i, r);
  }
  containsPoint(t) {
    return s9.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return s9.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    let n = this.a, i = this.b, r = this.c, o, a;
    Zi.subVectors(i, n), $i.subVectors(r, n), sa.subVectors(t, n);
    let l = Zi.dot(sa), c = $i.dot(sa);
    if (l <= 0 && c <= 0) return e.copy(n);
    ra.subVectors(t, i);
    let h = Zi.dot(ra), u = $i.dot(ra);
    if (h >= 0 && u <= h) return e.copy(i);
    let f = l * u - h * c;
    if (f <= 0 && l >= 0 && h <= 0) return o = l / (l - h), e.copy(n).addScaledVector(Zi, o);
    oa.subVectors(t, r);
    let d = Zi.dot(oa), g = $i.dot(oa);
    if (g >= 0 && d <= g) return e.copy(r);
    let _ = d * c - l * g;
    if (_ <= 0 && c >= 0 && g <= 0) return a = c / (c - g), e.copy(n).addScaledVector($i, a);
    let m = h * g - d * u;
    if (m <= 0 && u - h >= 0 && d - g >= 0) return Qc.subVectors(r, i), a = (u - h) / (u - h + (d - g)), e.copy(i).addScaledVector(Qc, a);
    let p = 1 / (m + _ + f);
    return o = _ * p, a = f * p, e.copy(n).addScaledVector(Zi, o).addScaledVector($i, a);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
};
var su = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 };
var Qn = { h: 0, s: 0, l: 0 };
var br = { h: 0, s: 0, l: 0 };
function ha(s18, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? s18 + (t - s18) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? s18 + (t - s18) * 6 * (2 / 3 - e) : s18;
}
var bt = class {
  constructor(t, e, n) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
  }
  set(t, e, n) {
    if (e === void 0 && n === void 0) {
      let i = t;
      i && i.isColor ? this.copy(i) : typeof i == "number" ? this.setHex(i) : typeof i == "string" && this.setStyle(i);
    } else this.setRGB(t, e, n);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = Xt) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, Nt.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, i = Nt.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, Nt.toWorkingColorSpace(this, i), this;
  }
  setHSL(t, e, n, i = Nt.workingColorSpace) {
    if (t = Yl(t, 1), e = Se(e, 0, 1), n = Se(n, 0, 1), e === 0) this.r = this.g = this.b = n;
    else {
      let r = n <= 0.5 ? n * (1 + e) : n + e - n * e, o = 2 * n - r;
      this.r = ha(o, r, t + 1 / 3), this.g = ha(o, r, t), this.b = ha(o, r, t - 1 / 3);
    }
    return Nt.toWorkingColorSpace(this, i), this;
  }
  setStyle(t, e = Xt) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let i;
    if (i = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r, o = i[1], a = i[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, e);
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setRGB(Math.min(100, parseInt(r[1], 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, e);
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e);
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if (i = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      let r = i[1], o = r.length;
      if (o === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, e);
      if (o === 6) return this.setHex(parseInt(r, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0) return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = Xt) {
    let n = su[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = Bn(t.r), this.g = Bn(t.g), this.b = Bn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = rs(t.r), this.g = rs(t.g), this.b = rs(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Xt) {
    return Nt.fromWorkingColorSpace(Ue.copy(this), t), Math.round(Se(Ue.r * 255, 0, 255)) * 65536 + Math.round(Se(Ue.g * 255, 0, 255)) * 256 + Math.round(Se(Ue.b * 255, 0, 255));
  }
  getHexString(t = Xt) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = Nt.workingColorSpace) {
    Nt.fromWorkingColorSpace(Ue.copy(this), e);
    let n = Ue.r, i = Ue.g, r = Ue.b, o = Math.max(n, i, r), a = Math.min(n, i, r), l, c, h = (a + o) / 2;
    if (a === o) l = 0, c = 0;
    else {
      let u = o - a;
      switch (c = h <= 0.5 ? u / (o + a) : u / (2 - o - a), o) {
        case n:
          l = (i - r) / u + (i < r ? 6 : 0);
          break;
        case i:
          l = (r - n) / u + 2;
          break;
        case r:
          l = (n - i) / u + 4;
          break;
      }
      l /= 6;
    }
    return t.h = l, t.s = c, t.l = h, t;
  }
  getRGB(t, e = Nt.workingColorSpace) {
    return Nt.fromWorkingColorSpace(Ue.copy(this), e), t.r = Ue.r, t.g = Ue.g, t.b = Ue.b, t;
  }
  getStyle(t = Xt) {
    Nt.fromWorkingColorSpace(Ue.copy(this), t);
    let e = Ue.r, n = Ue.g, i = Ue.b;
    return t !== Xt ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(i * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(Qn), this.setHSL(Qn.h + t, Qn.s + e, Qn.l + n);
  }
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  lerpColors(t, e, n) {
    return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this;
  }
  lerpHSL(t, e) {
    this.getHSL(Qn), t.getHSL(br);
    let n = Xs(Qn.h, br.h, e), i = Xs(Qn.s, br.s, e), r = Xs(Qn.l, br.l, e);
    return this.setHSL(n, i, r), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    let e = this.r, n = this.g, i = this.b, r = t.elements;
    return this.r = r[0] * e + r[3] * n + r[6] * i, this.g = r[1] * e + r[4] * n + r[7] * i, this.b = r[2] * e + r[5] * n + r[8] * i, this;
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
};
var Ue = new bt();
bt.NAMES = su;
var pd = 0;
var En = class extends Vn {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(t) {
  }
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: pd++ }), this.uuid = di(), this.name = "", this.blending = is, this.side = si, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = Ea, this.blendDst = Ta, this.blendEquation = Si, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new bt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = as, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = Fc, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = ki, this.stencilZFail = ki, this.stencilZPass = ki, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(t) {
    if (t !== void 0) for (let e in t) {
      let n = t[e];
      if (n === void 0) {
        console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
        continue;
      }
      let i = this[e];
      if (i === void 0) {
        console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
        continue;
      }
      i && i.isColor ? i.set(n) : i && i.isVector3 && n && n.isVector3 ? i.copy(n) : this[e] = n;
    }
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    e && (t = { textures: {}, images: {} });
    let n = { metadata: { version: 4.6, type: "Material", generator: "Material.toJSON" } };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(t).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(t).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(t).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(t).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(t).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== is && (n.blending = this.blending), this.side !== si && (n.side = this.side), this.vertexColors === true && (n.vertexColors = true), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === true && (n.transparent = true), this.blendSrc !== Ea && (n.blendSrc = this.blendSrc), this.blendDst !== Ta && (n.blendDst = this.blendDst), this.blendEquation !== Si && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== as && (n.depthFunc = this.depthFunc), this.depthTest === false && (n.depthTest = this.depthTest), this.depthWrite === false && (n.depthWrite = this.depthWrite), this.colorWrite === false && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== Fc && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== ki && (n.stencilFail = this.stencilFail), this.stencilZFail !== ki && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== ki && (n.stencilZPass = this.stencilZPass), this.stencilWrite === true && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === true && (n.polygonOffset = true), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === true && (n.dithering = true), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === true && (n.alphaHash = true), this.alphaToCoverage === true && (n.alphaToCoverage = true), this.premultipliedAlpha === true && (n.premultipliedAlpha = true), this.forceSinglePass === true && (n.forceSinglePass = true), this.wireframe === true && (n.wireframe = true), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === true && (n.flatShading = true), this.visible === false && (n.visible = false), this.toneMapped === false && (n.toneMapped = false), this.fog === false && (n.fog = false), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function i(r) {
      let o = [];
      for (let a in r) {
        let l = r[a];
        delete l.metadata, o.push(l);
      }
      return o;
    }
    if (e) {
      let r = i(t.textures), o = i(t.images);
      r.length > 0 && (n.textures = r), o.length > 0 && (n.images = o);
    }
    return n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    let e = t.clippingPlanes, n = null;
    if (e !== null) {
      let i = e.length;
      n = new Array(i);
      for (let r = 0; r !== i; ++r) n[r] = e[r].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
  onBuild() {
    console.warn("Material: onBuild() has been removed.");
  }
};
var mn = class extends En {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(t) {
    super(), this.isMeshBasicMaterial = true, this.color = new bt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new be(), this.combine = wo, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
};
var On = md();
function md() {
  let s18 = new ArrayBuffer(4), t = new Float32Array(s18), e = new Uint32Array(s18), n = new Uint32Array(512), i = new Uint32Array(512);
  for (let l = 0; l < 256; ++l) {
    let c = l - 127;
    c < -27 ? (n[l] = 0, n[l | 256] = 32768, i[l] = 24, i[l | 256] = 24) : c < -14 ? (n[l] = 1024 >> -c - 14, n[l | 256] = 1024 >> -c - 14 | 32768, i[l] = -c - 1, i[l | 256] = -c - 1) : c <= 15 ? (n[l] = c + 15 << 10, n[l | 256] = c + 15 << 10 | 32768, i[l] = 13, i[l | 256] = 13) : c < 128 ? (n[l] = 31744, n[l | 256] = 64512, i[l] = 24, i[l | 256] = 24) : (n[l] = 31744, n[l | 256] = 64512, i[l] = 13, i[l | 256] = 13);
  }
  let r = new Uint32Array(2048), o = new Uint32Array(64), a = new Uint32Array(64);
  for (let l = 1; l < 1024; ++l) {
    let c = l << 13, h = 0;
    for (; (c & 8388608) === 0; ) c <<= 1, h -= 8388608;
    c &= -8388609, h += 947912704, r[l] = c | h;
  }
  for (let l = 1024; l < 2048; ++l) r[l] = 939524096 + (l - 1024 << 13);
  for (let l = 1; l < 31; ++l) o[l] = l << 23;
  o[31] = 1199570944, o[32] = 2147483648;
  for (let l = 33; l < 63; ++l) o[l] = 2147483648 + (l - 32 << 23);
  o[63] = 3347054592;
  for (let l = 1; l < 64; ++l) l !== 32 && (a[l] = 1024);
  return { floatView: t, uint32View: e, baseTable: n, shiftTable: i, mantissaTable: r, exponentTable: o, offsetTable: a };
}
function gd(s18) {
  Math.abs(s18) > 65504 && console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."), s18 = Se(s18, -65504, 65504), On.floatView[0] = s18;
  let t = On.uint32View[0], e = t >> 23 & 511;
  return On.baseTable[e] + ((t & 8388607) >> On.shiftTable[e]);
}
function _d(s18) {
  let t = s18 >> 10;
  return On.uint32View[0] = On.mantissaTable[On.offsetTable[t] + (s18 & 1023)] + On.exponentTable[t], On.floatView[0];
}
var ru = { toHalfFloat: gd, fromHalfFloat: _d };
var ye = new I();
var Sr = new At();
var He = class {
  constructor(t, e, n = false) {
    if (Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = true, this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = n, this.usage = Nc, this.updateRanges = [], this.gpuType = sn, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  copyAt(t, e, n) {
    t *= this.itemSize, n *= e.itemSize;
    for (let i = 0, r = this.itemSize; i < r; i++) this.array[t + i] = e.array[n + i];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2) for (let e = 0, n = this.count; e < n; e++) Sr.fromBufferAttribute(this, e), Sr.applyMatrix3(t), this.setXY(e, Sr.x, Sr.y);
    else if (this.itemSize === 3) for (let e = 0, n = this.count; e < n; e++) ye.fromBufferAttribute(this, e), ye.applyMatrix3(t), this.setXYZ(e, ye.x, ye.y, ye.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++) ye.fromBufferAttribute(this, e), ye.applyMatrix4(t), this.setXYZ(e, ye.x, ye.y, ye.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++) ye.fromBufferAttribute(this, e), ye.applyNormalMatrix(t), this.setXYZ(e, ye.x, ye.y, ye.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++) ye.fromBufferAttribute(this, e), ye.transformDirection(t), this.setXYZ(e, ye.x, ye.y, ye.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = ts(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = ze(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = ts(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = ze(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = ts(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = ze(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = ts(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = ze(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = ts(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = ze(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = ze(e, this.array), n = ze(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t *= this.itemSize, this.normalized && (e = ze(e, this.array), n = ze(n, this.array), i = ze(i, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t *= this.itemSize, this.normalized && (e = ze(e, this.array), n = ze(n, this.array), i = ze(i, this.array), r = ze(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this.array[t + 3] = r, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    let t = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return this.name !== "" && (t.name = this.name), this.usage !== Nc && (t.usage = this.usage), t;
  }
};
var ds = class extends He {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
};
var Kr = class extends He {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
};
var me = class extends He {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
};
var xd = 0;
var nn = new St();
var ua = new de();
var ji = new I();
var Ze = new ri();
var Bs = new ri();
var Re = new I();
var Oe = class s10 extends Vn {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: xd++ }), this.uuid = di(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (iu(t) ? Kr : ds)(t, 1) : this.index = t, this;
  }
  setIndirect(t) {
    return this.indirect = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, e, n = 0) {
    this.groups.push({ start: t, count: e, materialIndex: n });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  applyMatrix4(t) {
    let e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = true);
    let n = this.attributes.normal;
    if (n !== void 0) {
      let r = new Ft().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = true;
    }
    let i = this.attributes.tangent;
    return i !== void 0 && (i.transformDirection(t), i.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return nn.makeRotationFromQuaternion(t), this.applyMatrix4(nn), this;
  }
  rotateX(t) {
    return nn.makeRotationX(t), this.applyMatrix4(nn), this;
  }
  rotateY(t) {
    return nn.makeRotationY(t), this.applyMatrix4(nn), this;
  }
  rotateZ(t) {
    return nn.makeRotationZ(t), this.applyMatrix4(nn), this;
  }
  translate(t, e, n) {
    return nn.makeTranslation(t, e, n), this.applyMatrix4(nn), this;
  }
  scale(t, e, n) {
    return nn.makeScale(t, e, n), this.applyMatrix4(nn), this;
  }
  lookAt(t) {
    return ua.lookAt(t), ua.updateMatrix(), this.applyMatrix4(ua.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(ji).negate(), this.translate(ji.x, ji.y, ji.z), this;
  }
  setFromPoints(t) {
    let e = this.getAttribute("position");
    if (e === void 0) {
      let n = [];
      for (let i = 0, r = t.length; i < r; i++) {
        let o = t[i];
        n.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new me(n, 3));
    } else {
      for (let n = 0, i = e.count; n < i; n++) {
        let r = t[n];
        e.setXYZ(n, r.x, r.y, r.z || 0);
      }
      t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new ri());
    let t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new I(-1 / 0, -1 / 0, -1 / 0), new I(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e) for (let n = 0, i = e.length; n < i; n++) {
        let r = e[n];
        Ze.setFromBufferAttribute(r), this.morphTargetsRelative ? (Re.addVectors(this.boundingBox.min, Ze.min), this.boundingBox.expandByPoint(Re), Re.addVectors(this.boundingBox.max, Ze.max), this.boundingBox.expandByPoint(Re)) : (this.boundingBox.expandByPoint(Ze.min), this.boundingBox.expandByPoint(Ze.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new oi());
    let t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new I(), 1 / 0);
      return;
    }
    if (t) {
      let n = this.boundingSphere.center;
      if (Ze.setFromBufferAttribute(t), e) for (let r = 0, o = e.length; r < o; r++) {
        let a = e[r];
        Bs.setFromBufferAttribute(a), this.morphTargetsRelative ? (Re.addVectors(Ze.min, Bs.min), Ze.expandByPoint(Re), Re.addVectors(Ze.max, Bs.max), Ze.expandByPoint(Re)) : (Ze.expandByPoint(Bs.min), Ze.expandByPoint(Bs.max));
      }
      Ze.getCenter(n);
      let i = 0;
      for (let r = 0, o = t.count; r < o; r++) Re.fromBufferAttribute(t, r), i = Math.max(i, n.distanceToSquared(Re));
      if (e) for (let r = 0, o = e.length; r < o; r++) {
        let a = e[r], l = this.morphTargetsRelative;
        for (let c = 0, h = a.count; c < h; c++) Re.fromBufferAttribute(a, c), l && (ji.fromBufferAttribute(t, c), Re.add(ji)), i = Math.max(i, n.distanceToSquared(Re));
      }
      this.boundingSphere.radius = Math.sqrt(i), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    let t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    let n = e.position, i = e.normal, r = e.uv;
    this.hasAttribute("tangent") === false && this.setAttribute("tangent", new He(new Float32Array(4 * n.count), 4));
    let o = this.getAttribute("tangent"), a = [], l = [];
    for (let C = 0; C < n.count; C++) a[C] = new I(), l[C] = new I();
    let c = new I(), h = new I(), u = new I(), f = new At(), d = new At(), g = new At(), _ = new I(), m = new I();
    function p(C, M, y) {
      c.fromBufferAttribute(n, C), h.fromBufferAttribute(n, M), u.fromBufferAttribute(n, y), f.fromBufferAttribute(r, C), d.fromBufferAttribute(r, M), g.fromBufferAttribute(r, y), h.sub(c), u.sub(c), d.sub(f), g.sub(f);
      let R = 1 / (d.x * g.y - g.x * d.y);
      isFinite(R) && (_.copy(h).multiplyScalar(g.y).addScaledVector(u, -d.y).multiplyScalar(R), m.copy(u).multiplyScalar(d.x).addScaledVector(h, -g.x).multiplyScalar(R), a[C].add(_), a[M].add(_), a[y].add(_), l[C].add(m), l[M].add(m), l[y].add(m));
    }
    let w = this.groups;
    w.length === 0 && (w = [{ start: 0, count: t.count }]);
    for (let C = 0, M = w.length; C < M; ++C) {
      let y = w[C], R = y.start, z = y.count;
      for (let L = R, k = R + z; L < k; L += 3) p(t.getX(L + 0), t.getX(L + 1), t.getX(L + 2));
    }
    let x = new I(), v = new I(), P = new I(), E = new I();
    function T(C) {
      P.fromBufferAttribute(i, C), E.copy(P);
      let M = a[C];
      x.copy(M), x.sub(P.multiplyScalar(P.dot(M))).normalize(), v.crossVectors(E, M);
      let R = v.dot(l[C]) < 0 ? -1 : 1;
      o.setXYZW(C, x.x, x.y, x.z, R);
    }
    for (let C = 0, M = w.length; C < M; ++C) {
      let y = w[C], R = y.start, z = y.count;
      for (let L = R, k = R + z; L < k; L += 3) T(t.getX(L + 0)), T(t.getX(L + 1)), T(t.getX(L + 2));
    }
  }
  computeVertexNormals() {
    let t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0) n = new He(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else for (let f = 0, d = n.count; f < d; f++) n.setXYZ(f, 0, 0, 0);
      let i = new I(), r = new I(), o = new I(), a = new I(), l = new I(), c = new I(), h = new I(), u = new I();
      if (t) for (let f = 0, d = t.count; f < d; f += 3) {
        let g = t.getX(f + 0), _ = t.getX(f + 1), m = t.getX(f + 2);
        i.fromBufferAttribute(e, g), r.fromBufferAttribute(e, _), o.fromBufferAttribute(e, m), h.subVectors(o, r), u.subVectors(i, r), h.cross(u), a.fromBufferAttribute(n, g), l.fromBufferAttribute(n, _), c.fromBufferAttribute(n, m), a.add(h), l.add(h), c.add(h), n.setXYZ(g, a.x, a.y, a.z), n.setXYZ(_, l.x, l.y, l.z), n.setXYZ(m, c.x, c.y, c.z);
      }
      else for (let f = 0, d = e.count; f < d; f += 3) i.fromBufferAttribute(e, f + 0), r.fromBufferAttribute(e, f + 1), o.fromBufferAttribute(e, f + 2), h.subVectors(o, r), u.subVectors(i, r), h.cross(u), n.setXYZ(f + 0, h.x, h.y, h.z), n.setXYZ(f + 1, h.x, h.y, h.z), n.setXYZ(f + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = true;
    }
  }
  normalizeNormals() {
    let t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++) Re.fromBufferAttribute(t, e), Re.normalize(), t.setXYZ(e, Re.x, Re.y, Re.z);
  }
  toNonIndexed() {
    function t(a, l) {
      let c = a.array, h = a.itemSize, u = a.normalized, f = new c.constructor(l.length * h), d = 0, g = 0;
      for (let _ = 0, m = l.length; _ < m; _++) {
        a.isInterleavedBufferAttribute ? d = l[_] * a.data.stride + a.offset : d = l[_] * h;
        for (let p = 0; p < h; p++) f[g++] = c[d++];
      }
      return new He(f, h, u);
    }
    if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    let e = new s10(), n = this.index.array, i = this.attributes;
    for (let a in i) {
      let l = i[a], c = t(l, n);
      e.setAttribute(a, c);
    }
    let r = this.morphAttributes;
    for (let a in r) {
      let l = [], c = r[a];
      for (let h = 0, u = c.length; h < u; h++) {
        let f = c[h], d = t(f, n);
        l.push(d);
      }
      e.morphAttributes[a] = l;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    let o = this.groups;
    for (let a = 0, l = o.length; a < l; a++) {
      let c = o[a];
      e.addGroup(c.start, c.count, c.materialIndex);
    }
    return e;
  }
  toJSON() {
    let t = { metadata: { version: 4.6, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
      let l = this.parameters;
      for (let c in l) l[c] !== void 0 && (t[c] = l[c]);
      return t;
    }
    t.data = { attributes: {} };
    let e = this.index;
    e !== null && (t.data.index = { type: e.array.constructor.name, array: Array.prototype.slice.call(e.array) });
    let n = this.attributes;
    for (let l in n) {
      let c = n[l];
      t.data.attributes[l] = c.toJSON(t.data);
    }
    let i = {}, r = false;
    for (let l in this.morphAttributes) {
      let c = this.morphAttributes[l], h = [];
      for (let u = 0, f = c.length; u < f; u++) {
        let d = c[u];
        h.push(d.toJSON(t.data));
      }
      h.length > 0 && (i[l] = h, r = true);
    }
    r && (t.data.morphAttributes = i, t.data.morphTargetsRelative = this.morphTargetsRelative);
    let o = this.groups;
    o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
    let a = this.boundingSphere;
    return a !== null && (t.data.boundingSphere = { center: a.center.toArray(), radius: a.radius }), t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    let e = {};
    this.name = t.name;
    let n = t.index;
    n !== null && this.setIndex(n.clone(e));
    let i = t.attributes;
    for (let c in i) {
      let h = i[c];
      this.setAttribute(c, h.clone(e));
    }
    let r = t.morphAttributes;
    for (let c in r) {
      let h = [], u = r[c];
      for (let f = 0, d = u.length; f < d; f++) h.push(u[f].clone(e));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    let o = t.groups;
    for (let c = 0, h = o.length; c < h; c++) {
      let u = o[c];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    let a = t.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    let l = t.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
};
var th = new St();
var xi = new Ri();
var wr = new oi();
var eh = new I();
var Er = new I();
var Tr = new I();
var Ar = new I();
var fa = new I();
var Rr = new I();
var nh = new I();
var Cr = new I();
var Lt = class extends de {
  constructor(t = new Oe(), e = new mn()) {
    super(), this.isMesh = true, this.type = "Mesh", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      let i = e[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = i.length; r < o; r++) {
          let a = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    let n = this.geometry, i = n.attributes.position, r = n.morphAttributes.position, o = n.morphTargetsRelative;
    e.fromBufferAttribute(i, t);
    let a = this.morphTargetInfluences;
    if (r && a) {
      Rr.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        let h = a[l], u = r[l];
        h !== 0 && (fa.fromBufferAttribute(u, t), o ? Rr.addScaledVector(fa, h) : Rr.addScaledVector(fa.sub(e), h));
      }
      e.add(Rr);
    }
    return e;
  }
  raycast(t, e) {
    let n = this.geometry, i = this.material, r = this.matrixWorld;
    i !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), wr.copy(n.boundingSphere), wr.applyMatrix4(r), xi.copy(t.ray).recast(t.near), !(wr.containsPoint(xi.origin) === false && (xi.intersectSphere(wr, eh) === null || xi.origin.distanceToSquared(eh) > (t.far - t.near) ** 2)) && (th.copy(r).invert(), xi.copy(t.ray).applyMatrix4(th), !(n.boundingBox !== null && xi.intersectsBox(n.boundingBox) === false) && this._computeIntersections(t, e, xi)));
  }
  _computeIntersections(t, e, n) {
    let i, r = this.geometry, o = this.material, a = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, f = r.groups, d = r.drawRange;
    if (a !== null) if (Array.isArray(o)) for (let g = 0, _ = f.length; g < _; g++) {
      let m = f[g], p = o[m.materialIndex], w = Math.max(m.start, d.start), x = Math.min(a.count, Math.min(m.start + m.count, d.start + d.count));
      for (let v = w, P = x; v < P; v += 3) {
        let E = a.getX(v), T = a.getX(v + 1), C = a.getX(v + 2);
        i = Pr(this, p, t, n, c, h, u, E, T, C), i && (i.faceIndex = Math.floor(v / 3), i.face.materialIndex = m.materialIndex, e.push(i));
      }
    }
    else {
      let g = Math.max(0, d.start), _ = Math.min(a.count, d.start + d.count);
      for (let m = g, p = _; m < p; m += 3) {
        let w = a.getX(m), x = a.getX(m + 1), v = a.getX(m + 2);
        i = Pr(this, o, t, n, c, h, u, w, x, v), i && (i.faceIndex = Math.floor(m / 3), e.push(i));
      }
    }
    else if (l !== void 0) if (Array.isArray(o)) for (let g = 0, _ = f.length; g < _; g++) {
      let m = f[g], p = o[m.materialIndex], w = Math.max(m.start, d.start), x = Math.min(l.count, Math.min(m.start + m.count, d.start + d.count));
      for (let v = w, P = x; v < P; v += 3) {
        let E = v, T = v + 1, C = v + 2;
        i = Pr(this, p, t, n, c, h, u, E, T, C), i && (i.faceIndex = Math.floor(v / 3), i.face.materialIndex = m.materialIndex, e.push(i));
      }
    }
    else {
      let g = Math.max(0, d.start), _ = Math.min(l.count, d.start + d.count);
      for (let m = g, p = _; m < p; m += 3) {
        let w = m, x = m + 1, v = m + 2;
        i = Pr(this, o, t, n, c, h, u, w, x, v), i && (i.faceIndex = Math.floor(m / 3), e.push(i));
      }
    }
  }
};
function vd(s18, t, e, n, i, r, o, a) {
  let l;
  if (t.side === Fe ? l = n.intersectTriangle(o, r, i, true, a) : l = n.intersectTriangle(i, r, o, t.side === si, a), l === null) return null;
  Cr.copy(a), Cr.applyMatrix4(s18.matrixWorld);
  let c = e.ray.origin.distanceTo(Cr);
  return c < e.near || c > e.far ? null : { distance: c, point: Cr.clone(), object: s18 };
}
function Pr(s18, t, e, n, i, r, o, a, l, c) {
  s18.getVertexPosition(a, Er), s18.getVertexPosition(l, Tr), s18.getVertexPosition(c, Ar);
  let h = vd(s18, t, e, n, Er, Tr, Ar, nh);
  if (h) {
    let u = new I();
    wi.getBarycoord(nh, Er, Tr, Ar, u), i && (h.uv = wi.getInterpolatedAttribute(i, a, l, c, u, new At())), r && (h.uv1 = wi.getInterpolatedAttribute(r, a, l, c, u, new At())), o && (h.normal = wi.getInterpolatedAttribute(o, a, l, c, u, new I()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    let f = { a, b: l, c, normal: new I(), materialIndex: 0 };
    wi.getNormal(Er, Tr, Ar, f.normal), h.face = f, h.barycoord = u;
  }
  return h;
}
var je = class s11 extends Oe {
  constructor(t = 1, e = 1, n = 1, i = 1, r = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: t, height: e, depth: n, widthSegments: i, heightSegments: r, depthSegments: o };
    let a = this;
    i = Math.floor(i), r = Math.floor(r), o = Math.floor(o);
    let l = [], c = [], h = [], u = [], f = 0, d = 0;
    g("z", "y", "x", -1, -1, n, e, t, o, r, 0), g("z", "y", "x", 1, -1, n, e, -t, o, r, 1), g("x", "z", "y", 1, 1, t, n, e, i, o, 2), g("x", "z", "y", 1, -1, t, n, -e, i, o, 3), g("x", "y", "z", 1, -1, t, e, n, i, r, 4), g("x", "y", "z", -1, -1, t, e, -n, i, r, 5), this.setIndex(l), this.setAttribute("position", new me(c, 3)), this.setAttribute("normal", new me(h, 3)), this.setAttribute("uv", new me(u, 2));
    function g(_, m, p, w, x, v, P, E, T, C, M) {
      let y = v / T, R = P / C, z = v / 2, L = P / 2, k = E / 2, X = T + 1, B = C + 1, q = 0, V = 0, tt = new I();
      for (let ot = 0; ot < B; ot++) {
        let gt = ot * R - L;
        for (let Tt = 0; Tt < X; Tt++) {
          let Ht = Tt * y - z;
          tt[_] = Ht * w, tt[m] = gt * x, tt[p] = k, c.push(tt.x, tt.y, tt.z), tt[_] = 0, tt[m] = 0, tt[p] = E > 0 ? 1 : -1, h.push(tt.x, tt.y, tt.z), u.push(Tt / T), u.push(1 - ot / C), q += 1;
        }
      }
      for (let ot = 0; ot < C; ot++) for (let gt = 0; gt < T; gt++) {
        let Tt = f + gt + X * ot, Ht = f + gt + X * (ot + 1), Z = f + (gt + 1) + X * (ot + 1), J = f + (gt + 1) + X * ot;
        l.push(Tt, Ht, J), l.push(Ht, Z, J), V += 6;
      }
      a.addGroup(d, V, M), d += V, f += q;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s11(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
};
function ps(s18) {
  let t = {};
  for (let e in s18) {
    t[e] = {};
    for (let n in s18[e]) {
      let i = s18[e][n];
      i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion) ? i.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][n] = null) : t[e][n] = i.clone() : Array.isArray(i) ? t[e][n] = i.slice() : t[e][n] = i;
    }
  }
  return t;
}
function Be(s18) {
  let t = {};
  for (let e = 0; e < s18.length; e++) {
    let n = ps(s18[e]);
    for (let i in n) t[i] = n[i];
  }
  return t;
}
function yd(s18) {
  let t = [];
  for (let e = 0; e < s18.length; e++) t.push(s18[e].clone());
  return t;
}
function ou(s18) {
  let t = s18.getRenderTarget();
  return t === null ? s18.outputColorSpace : t.isXRRenderTarget === true ? t.texture.colorSpace : Nt.workingColorSpace;
}
var Md = { clone: ps, merge: Be };
var bd = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`;
var Sd = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
var on = class extends En {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(t) {
    super(), this.isShaderMaterial = true, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = bd, this.fragmentShader = Sd, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = ps(t.uniforms), this.uniformsGroups = yd(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (let i in this.uniforms) {
      let o = this.uniforms[i].value;
      o && o.isTexture ? e.uniforms[i] = { type: "t", value: o.toJSON(t).uuid } : o && o.isColor ? e.uniforms[i] = { type: "c", value: o.getHex() } : o && o.isVector2 ? e.uniforms[i] = { type: "v2", value: o.toArray() } : o && o.isVector3 ? e.uniforms[i] = { type: "v3", value: o.toArray() } : o && o.isVector4 ? e.uniforms[i] = { type: "v4", value: o.toArray() } : o && o.isMatrix3 ? e.uniforms[i] = { type: "m3", value: o.toArray() } : o && o.isMatrix4 ? e.uniforms[i] = { type: "m4", value: o.toArray() } : e.uniforms[i] = { value: o };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    let n = {};
    for (let i in this.extensions) this.extensions[i] === true && (n[i] = true);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
};
var Jr = class extends de {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new St(), this.projectionMatrix = new St(), this.projectionMatrixInverse = new St(), this.coordinateSystem = zn;
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this;
  }
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(t, e) {
    super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var ti = new I();
var ih = new At();
var sh = new At();
var xe = class extends Jr {
  constructor(t = 50, e = 1, n = 0.1, i = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = i, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  setFocalLength(t) {
    let e = 0.5 * this.getFilmHeight() / t;
    this.fov = fs * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  getFocalLength() {
    let t = Math.tan(Ws * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return fs * 2 * Math.atan(Math.tan(Ws * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(t, e, n) {
    ti.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(ti.x, ti.y).multiplyScalar(-t / ti.z), ti.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(ti.x, ti.y).multiplyScalar(-t / ti.z);
  }
  getViewSize(t, e) {
    return this.getViewBounds(t, ih, sh), e.subVectors(sh, ih);
  }
  setViewOffset(t, e, n, i, r, o) {
    this.aspect = t / e, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let t = this.near, e = t * Math.tan(Ws * 0.5 * this.fov) / this.zoom, n = 2 * e, i = this.aspect * n, r = -0.5 * i, o = this.view;
    if (this.view !== null && this.view.enabled) {
      let l = o.fullWidth, c = o.fullHeight;
      r += o.offsetX * i / l, e -= o.offsetY * n / c, i *= o.width / l, n *= o.height / c;
    }
    let a = this.filmOffset;
    a !== 0 && (r += t * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + i, e, e - n, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
};
var Ki = -90;
var Ji = 1;
var fl = class extends de {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    let i = new xe(Ki, Ji, t, e);
    i.layers = this.layers, this.add(i);
    let r = new xe(Ki, Ji, t, e);
    r.layers = this.layers, this.add(r);
    let o = new xe(Ki, Ji, t, e);
    o.layers = this.layers, this.add(o);
    let a = new xe(Ki, Ji, t, e);
    a.layers = this.layers, this.add(a);
    let l = new xe(Ki, Ji, t, e);
    l.layers = this.layers, this.add(l);
    let c = new xe(Ki, Ji, t, e);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    let t = this.coordinateSystem, e = this.children.concat(), [n, i, r, o, a, l] = e;
    for (let c of e) this.remove(c);
    if (t === zn) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), i.up.set(0, 1, 0), i.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (t === Yr) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), i.up.set(0, -1, 0), i.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (let c of e) this.add(c), c.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    let { renderTarget: n, activeMipmapLevel: i } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    let [r, o, a, l, c, h] = this.children, u = t.getRenderTarget(), f = t.getActiveCubeFace(), d = t.getActiveMipmapLevel(), g = t.xr.enabled;
    t.xr.enabled = false;
    let _ = n.texture.generateMipmaps;
    n.texture.generateMipmaps = false, t.setRenderTarget(n, 0, i), t.render(e, r), t.setRenderTarget(n, 1, i), t.render(e, o), t.setRenderTarget(n, 2, i), t.render(e, a), t.setRenderTarget(n, 3, i), t.render(e, l), t.setRenderTarget(n, 4, i), t.render(e, c), n.texture.generateMipmaps = _, t.setRenderTarget(n, 5, i), t.render(e, h), t.setRenderTarget(u, f, d), t.xr.enabled = g, n.texture.needsPMREMUpdate = true;
  }
};
var Qr = class extends Ie {
  constructor(t, e, n, i, r, o, a, l, c, h) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : ls, super(t, e, n, i, r, o, a, l, c, h), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
};
var dl = class extends rn {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = true;
    let n = { width: t, height: t, depth: 1 }, i = [n, n, n, n, n, n];
    this.texture = new Qr(i, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = true, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : false, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : wn;
  }
  fromEquirectangularTexture(t, e) {
    this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
    let n = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, i = new je(5, 5, 5), r = new on({ name: "CubemapFromEquirect", uniforms: ps(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader, side: Fe, blending: ni });
    r.uniforms.tEquirect.value = e;
    let o = new Lt(i, r), a = e.minFilter;
    return e.minFilter === Ti && (e.minFilter = wn), new fl(1, 10, this).update(t, o), e.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
  }
  clear(t, e, n, i) {
    let r = t.getRenderTarget();
    for (let o = 0; o < 6; o++) t.setRenderTarget(this, o), t.clear(e, n, i);
    t.setRenderTarget(r);
  }
};
var da = new I();
var wd = new I();
var Ed = new Ft();
var pn = class {
  constructor(t = new I(1, 0, 0), e = 0) {
    this.isPlane = true, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, n, i) {
    return this.normal.set(t, e, n), this.constant = i, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, n) {
    let i = da.subVectors(n, e).cross(wd.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(i, t), this;
  }
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  normalize() {
    let t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  intersectLine(t, e) {
    let n = t.delta(da), i = this.normal.dot(n);
    if (i === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    let r = -(t.start.dot(this.normal) + this.constant) / i;
    return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
  }
  intersectsLine(t) {
    let e = this.distanceToPoint(t.start), n = this.distanceToPoint(t.end);
    return e < 0 && n > 0 || n < 0 && e > 0;
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    let n = e || Ed.getNormalMatrix(t), i = this.coplanarPoint(da).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -i.dot(r), this;
  }
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var vi = new oi();
var Ir = new I();
var js = class {
  constructor(t = new pn(), e = new pn(), n = new pn(), i = new pn(), r = new pn(), o = new pn()) {
    this.planes = [t, e, n, i, r, o];
  }
  set(t, e, n, i, r, o) {
    let a = this.planes;
    return a[0].copy(t), a[1].copy(e), a[2].copy(n), a[3].copy(i), a[4].copy(r), a[5].copy(o), this;
  }
  copy(t) {
    let e = this.planes;
    for (let n = 0; n < 6; n++) e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = zn) {
    let n = this.planes, i = t.elements, r = i[0], o = i[1], a = i[2], l = i[3], c = i[4], h = i[5], u = i[6], f = i[7], d = i[8], g = i[9], _ = i[10], m = i[11], p = i[12], w = i[13], x = i[14], v = i[15];
    if (n[0].setComponents(l - r, f - c, m - d, v - p).normalize(), n[1].setComponents(l + r, f + c, m + d, v + p).normalize(), n[2].setComponents(l + o, f + h, m + g, v + w).normalize(), n[3].setComponents(l - o, f - h, m - g, v - w).normalize(), n[4].setComponents(l - a, f - u, m - _, v - x).normalize(), e === zn) n[5].setComponents(l + a, f + u, m + _, v + x).normalize();
    else if (e === Yr) n[5].setComponents(a, u, _, x).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0) t.boundingSphere === null && t.computeBoundingSphere(), vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      let e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(vi);
  }
  intersectsSprite(t) {
    return vi.center.set(0, 0, 0), vi.radius = 0.7071067811865476, vi.applyMatrix4(t.matrixWorld), this.intersectsSphere(vi);
  }
  intersectsSphere(t) {
    let e = this.planes, n = t.center, i = -t.radius;
    for (let r = 0; r < 6; r++) if (e[r].distanceToPoint(n) < i) return false;
    return true;
  }
  intersectsBox(t) {
    let e = this.planes;
    for (let n = 0; n < 6; n++) {
      let i = e[n];
      if (Ir.x = i.normal.x > 0 ? t.max.x : t.min.x, Ir.y = i.normal.y > 0 ? t.max.y : t.min.y, Ir.z = i.normal.z > 0 ? t.max.z : t.min.z, i.distanceToPoint(Ir) < 0) return false;
    }
    return true;
  }
  containsPoint(t) {
    let e = this.planes;
    for (let n = 0; n < 6; n++) if (e[n].distanceToPoint(t) < 0) return false;
    return true;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
function au() {
  let s18 = null, t = false, e = null, n = null;
  function i(r, o) {
    e(r, o), n = s18.requestAnimationFrame(i);
  }
  return { start: function() {
    t !== true && e !== null && (n = s18.requestAnimationFrame(i), t = true);
  }, stop: function() {
    s18.cancelAnimationFrame(n), t = false;
  }, setAnimationLoop: function(r) {
    e = r;
  }, setContext: function(r) {
    s18 = r;
  } };
}
function Td(s18) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(a, l) {
    let c = a.array, h = a.usage, u = c.byteLength, f = s18.createBuffer();
    s18.bindBuffer(l, f), s18.bufferData(l, c, h), a.onUploadCallback();
    let d;
    if (c instanceof Float32Array) d = s18.FLOAT;
    else if (c instanceof Uint16Array) a.isFloat16BufferAttribute ? d = s18.HALF_FLOAT : d = s18.UNSIGNED_SHORT;
    else if (c instanceof Int16Array) d = s18.SHORT;
    else if (c instanceof Uint32Array) d = s18.UNSIGNED_INT;
    else if (c instanceof Int32Array) d = s18.INT;
    else if (c instanceof Int8Array) d = s18.BYTE;
    else if (c instanceof Uint8Array) d = s18.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray) d = s18.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return { buffer: f, type: d, bytesPerElement: c.BYTES_PER_ELEMENT, version: a.version, size: u };
  }
  function n(a, l, c) {
    let h = l.array, u = l.updateRanges;
    if (s18.bindBuffer(c, a), u.length === 0) s18.bufferSubData(c, 0, h);
    else {
      u.sort((d, g) => d.start - g.start);
      let f = 0;
      for (let d = 1; d < u.length; d++) {
        let g = u[f], _ = u[d];
        _.start <= g.start + g.count + 1 ? g.count = Math.max(g.count, _.start + _.count - g.start) : (++f, u[f] = _);
      }
      u.length = f + 1;
      for (let d = 0, g = u.length; d < g; d++) {
        let _ = u[d];
        s18.bufferSubData(c, _.start * h.BYTES_PER_ELEMENT, h, _.start, _.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function i(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), t.get(a);
  }
  function r(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    let l = t.get(a);
    l && (s18.deleteBuffer(l.buffer), t.delete(a));
  }
  function o(a, l) {
    if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
      let h = t.get(a);
      (!h || h.version < a.version) && t.set(a, { buffer: a.buffer, type: a.type, bytesPerElement: a.elementSize, version: a.version });
      return;
    }
    let c = t.get(a);
    if (c === void 0) t.set(a, e(a, l));
    else if (c.version < a.version) {
      if (c.size !== a.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, a, l), c.version = a.version;
    }
  }
  return { get: i, remove: r, update: o };
}
var Ke = class s12 extends Oe {
  constructor(t = 1, e = 1, n = 1, i = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: t, height: e, widthSegments: n, heightSegments: i };
    let r = t / 2, o = e / 2, a = Math.floor(n), l = Math.floor(i), c = a + 1, h = l + 1, u = t / a, f = e / l, d = [], g = [], _ = [], m = [];
    for (let p = 0; p < h; p++) {
      let w = p * f - o;
      for (let x = 0; x < c; x++) {
        let v = x * u - r;
        g.push(v, -w, 0), _.push(0, 0, 1), m.push(x / a), m.push(1 - p / l);
      }
    }
    for (let p = 0; p < l; p++) for (let w = 0; w < a; w++) {
      let x = w + c * p, v = w + c * (p + 1), P = w + 1 + c * (p + 1), E = w + 1 + c * p;
      d.push(x, v, E), d.push(v, P, E);
    }
    this.setIndex(d), this.setAttribute("position", new me(g, 3)), this.setAttribute("normal", new me(_, 3)), this.setAttribute("uv", new me(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s12(t.width, t.height, t.widthSegments, t.heightSegments);
  }
};
var Ad = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`;
var Rd = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`;
var Cd = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`;
var Pd = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`;
var Id = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`;
var Ld = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`;
var Dd = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`;
var Ud = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`;
var Fd = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`;
var Nd = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`;
var Od = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`;
var zd = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`;
var Bd = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`;
var kd = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`;
var Hd = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`;
var Vd = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`;
var Gd = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`;
var Wd = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`;
var Xd = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`;
var qd = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`;
var Yd = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`;
var Zd = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`;
var $d = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`;
var jd = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`;
var Kd = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`;
var Jd = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`;
var Qd = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`;
var tp = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`;
var ep = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`;
var np = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`;
var ip = "gl_FragColor = linearToOutputTexel( gl_FragColor );";
var sp = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`;
var rp = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`;
var op = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`;
var ap = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`;
var lp = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`;
var cp = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`;
var hp = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`;
var up = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`;
var fp = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`;
var dp = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`;
var pp = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`;
var mp = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`;
var gp = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`;
var _p = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`;
var xp = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`;
var vp = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`;
var yp = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`;
var Mp = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`;
var bp = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`;
var Sp = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`;
var wp = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`;
var Ep = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`;
var Tp = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`;
var Ap = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`;
var Rp = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`;
var Cp = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`;
var Pp = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`;
var Ip = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`;
var Lp = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`;
var Dp = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`;
var Up = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`;
var Fp = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`;
var Np = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`;
var Op = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`;
var zp = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`;
var Bp = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`;
var kp = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`;
var Hp = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`;
var Vp = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`;
var Gp = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`;
var Wp = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`;
var Xp = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`;
var qp = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`;
var Yp = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`;
var Zp = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`;
var $p = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`;
var jp = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`;
var Kp = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`;
var Jp = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`;
var Qp = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`;
var tm = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`;
var em = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`;
var nm = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`;
var im = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`;
var sm = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`;
var rm = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`;
var om = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`;
var am = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`;
var lm = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`;
var cm = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`;
var hm = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`;
var um = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`;
var fm = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`;
var dm = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`;
var pm = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`;
var mm = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`;
var gm = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`;
var _m = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`;
var xm = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`;
var vm = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`;
var ym = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`;
var Mm = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`;
var bm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`;
var Sm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`;
var wm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`;
var Em = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
var Tm = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`;
var Am = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`;
var Rm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`;
var Cm = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`;
var Pm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`;
var Im = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`;
var Lm = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`;
var Dm = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`;
var Um = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`;
var Fm = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`;
var Nm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`;
var Om = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`;
var zm = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`;
var Bm = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`;
var km = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`;
var Hm = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`;
var Vm = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`;
var Gm = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`;
var Wm = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`;
var Xm = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`;
var qm = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`;
var Ym = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`;
var Zm = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`;
var $m = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`;
var jm = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`;
var Km = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`;
var Jm = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`;
var Qm = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`;
var tg = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`;
var eg = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`;
var ng = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`;
var ig = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`;
var sg = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`;
var rg = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`;
var kt = { alphahash_fragment: Ad, alphahash_pars_fragment: Rd, alphamap_fragment: Cd, alphamap_pars_fragment: Pd, alphatest_fragment: Id, alphatest_pars_fragment: Ld, aomap_fragment: Dd, aomap_pars_fragment: Ud, batching_pars_vertex: Fd, batching_vertex: Nd, begin_vertex: Od, beginnormal_vertex: zd, bsdfs: Bd, iridescence_fragment: kd, bumpmap_pars_fragment: Hd, clipping_planes_fragment: Vd, clipping_planes_pars_fragment: Gd, clipping_planes_pars_vertex: Wd, clipping_planes_vertex: Xd, color_fragment: qd, color_pars_fragment: Yd, color_pars_vertex: Zd, color_vertex: $d, common: jd, cube_uv_reflection_fragment: Kd, defaultnormal_vertex: Jd, displacementmap_pars_vertex: Qd, displacementmap_vertex: tp, emissivemap_fragment: ep, emissivemap_pars_fragment: np, colorspace_fragment: ip, colorspace_pars_fragment: sp, envmap_fragment: rp, envmap_common_pars_fragment: op, envmap_pars_fragment: ap, envmap_pars_vertex: lp, envmap_physical_pars_fragment: vp, envmap_vertex: cp, fog_vertex: hp, fog_pars_vertex: up, fog_fragment: fp, fog_pars_fragment: dp, gradientmap_pars_fragment: pp, lightmap_pars_fragment: mp, lights_lambert_fragment: gp, lights_lambert_pars_fragment: _p, lights_pars_begin: xp, lights_toon_fragment: yp, lights_toon_pars_fragment: Mp, lights_phong_fragment: bp, lights_phong_pars_fragment: Sp, lights_physical_fragment: wp, lights_physical_pars_fragment: Ep, lights_fragment_begin: Tp, lights_fragment_maps: Ap, lights_fragment_end: Rp, logdepthbuf_fragment: Cp, logdepthbuf_pars_fragment: Pp, logdepthbuf_pars_vertex: Ip, logdepthbuf_vertex: Lp, map_fragment: Dp, map_pars_fragment: Up, map_particle_fragment: Fp, map_particle_pars_fragment: Np, metalnessmap_fragment: Op, metalnessmap_pars_fragment: zp, morphinstance_vertex: Bp, morphcolor_vertex: kp, morphnormal_vertex: Hp, morphtarget_pars_vertex: Vp, morphtarget_vertex: Gp, normal_fragment_begin: Wp, normal_fragment_maps: Xp, normal_pars_fragment: qp, normal_pars_vertex: Yp, normal_vertex: Zp, normalmap_pars_fragment: $p, clearcoat_normal_fragment_begin: jp, clearcoat_normal_fragment_maps: Kp, clearcoat_pars_fragment: Jp, iridescence_pars_fragment: Qp, opaque_fragment: tm, packing: em, premultiplied_alpha_fragment: nm, project_vertex: im, dithering_fragment: sm, dithering_pars_fragment: rm, roughnessmap_fragment: om, roughnessmap_pars_fragment: am, shadowmap_pars_fragment: lm, shadowmap_pars_vertex: cm, shadowmap_vertex: hm, shadowmask_pars_fragment: um, skinbase_vertex: fm, skinning_pars_vertex: dm, skinning_vertex: pm, skinnormal_vertex: mm, specularmap_fragment: gm, specularmap_pars_fragment: _m, tonemapping_fragment: xm, tonemapping_pars_fragment: vm, transmission_fragment: ym, transmission_pars_fragment: Mm, uv_pars_fragment: bm, uv_pars_vertex: Sm, uv_vertex: wm, worldpos_vertex: Em, background_vert: Tm, background_frag: Am, backgroundCube_vert: Rm, backgroundCube_frag: Cm, cube_vert: Pm, cube_frag: Im, depth_vert: Lm, depth_frag: Dm, distanceRGBA_vert: Um, distanceRGBA_frag: Fm, equirect_vert: Nm, equirect_frag: Om, linedashed_vert: zm, linedashed_frag: Bm, meshbasic_vert: km, meshbasic_frag: Hm, meshlambert_vert: Vm, meshlambert_frag: Gm, meshmatcap_vert: Wm, meshmatcap_frag: Xm, meshnormal_vert: qm, meshnormal_frag: Ym, meshphong_vert: Zm, meshphong_frag: $m, meshphysical_vert: jm, meshphysical_frag: Km, meshtoon_vert: Jm, meshtoon_frag: Qm, points_vert: tg, points_frag: eg, shadow_vert: ng, shadow_frag: ig, sprite_vert: sg, sprite_frag: rg };
var rt = { common: { diffuse: { value: new bt(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Ft() }, alphaMap: { value: null }, alphaMapTransform: { value: new Ft() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Ft() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new Ft() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Ft() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Ft() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new Ft() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Ft() }, normalScale: { value: new At(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Ft() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Ft() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Ft() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Ft() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new bt(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new bt(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Ft() }, alphaTest: { value: 0 }, uvTransform: { value: new Ft() } }, sprite: { diffuse: { value: new bt(16777215) }, opacity: { value: 1 }, center: { value: new At(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Ft() }, alphaMap: { value: null }, alphaMapTransform: { value: new Ft() }, alphaTest: { value: 0 } } };
var bn = { basic: { uniforms: Be([rt.common, rt.specularmap, rt.envmap, rt.aomap, rt.lightmap, rt.fog]), vertexShader: kt.meshbasic_vert, fragmentShader: kt.meshbasic_frag }, lambert: { uniforms: Be([rt.common, rt.specularmap, rt.envmap, rt.aomap, rt.lightmap, rt.emissivemap, rt.bumpmap, rt.normalmap, rt.displacementmap, rt.fog, rt.lights, { emissive: { value: new bt(0) } }]), vertexShader: kt.meshlambert_vert, fragmentShader: kt.meshlambert_frag }, phong: { uniforms: Be([rt.common, rt.specularmap, rt.envmap, rt.aomap, rt.lightmap, rt.emissivemap, rt.bumpmap, rt.normalmap, rt.displacementmap, rt.fog, rt.lights, { emissive: { value: new bt(0) }, specular: { value: new bt(1118481) }, shininess: { value: 30 } }]), vertexShader: kt.meshphong_vert, fragmentShader: kt.meshphong_frag }, standard: { uniforms: Be([rt.common, rt.envmap, rt.aomap, rt.lightmap, rt.emissivemap, rt.bumpmap, rt.normalmap, rt.displacementmap, rt.roughnessmap, rt.metalnessmap, rt.fog, rt.lights, { emissive: { value: new bt(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: kt.meshphysical_vert, fragmentShader: kt.meshphysical_frag }, toon: { uniforms: Be([rt.common, rt.aomap, rt.lightmap, rt.emissivemap, rt.bumpmap, rt.normalmap, rt.displacementmap, rt.gradientmap, rt.fog, rt.lights, { emissive: { value: new bt(0) } }]), vertexShader: kt.meshtoon_vert, fragmentShader: kt.meshtoon_frag }, matcap: { uniforms: Be([rt.common, rt.bumpmap, rt.normalmap, rt.displacementmap, rt.fog, { matcap: { value: null } }]), vertexShader: kt.meshmatcap_vert, fragmentShader: kt.meshmatcap_frag }, points: { uniforms: Be([rt.points, rt.fog]), vertexShader: kt.points_vert, fragmentShader: kt.points_frag }, dashed: { uniforms: Be([rt.common, rt.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: kt.linedashed_vert, fragmentShader: kt.linedashed_frag }, depth: { uniforms: Be([rt.common, rt.displacementmap]), vertexShader: kt.depth_vert, fragmentShader: kt.depth_frag }, normal: { uniforms: Be([rt.common, rt.bumpmap, rt.normalmap, rt.displacementmap, { opacity: { value: 1 } }]), vertexShader: kt.meshnormal_vert, fragmentShader: kt.meshnormal_frag }, sprite: { uniforms: Be([rt.sprite, rt.fog]), vertexShader: kt.sprite_vert, fragmentShader: kt.sprite_frag }, background: { uniforms: { uvTransform: { value: new Ft() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: kt.background_vert, fragmentShader: kt.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new Ft() } }, vertexShader: kt.backgroundCube_vert, fragmentShader: kt.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: kt.cube_vert, fragmentShader: kt.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: kt.equirect_vert, fragmentShader: kt.equirect_frag }, distanceRGBA: { uniforms: Be([rt.common, rt.displacementmap, { referencePosition: { value: new I() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: kt.distanceRGBA_vert, fragmentShader: kt.distanceRGBA_frag }, shadow: { uniforms: Be([rt.lights, rt.fog, { color: { value: new bt(0) }, opacity: { value: 1 } }]), vertexShader: kt.shadow_vert, fragmentShader: kt.shadow_frag } };
bn.physical = { uniforms: Be([bn.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Ft() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Ft() }, clearcoatNormalScale: { value: new At(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Ft() }, dispersion: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Ft() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Ft() }, sheen: { value: 0 }, sheenColor: { value: new bt(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Ft() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Ft() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new Ft() }, transmissionSamplerSize: { value: new At() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Ft() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new bt(0) }, specularColor: { value: new bt(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Ft() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Ft() }, anisotropyVector: { value: new At() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Ft() } }]), vertexShader: kt.meshphysical_vert, fragmentShader: kt.meshphysical_frag };
var Lr = { r: 0, b: 0, g: 0 };
var yi = new be();
var og = new St();
function ag(s18, t, e, n, i, r, o) {
  let a = new bt(0), l = r === true ? 0 : 1, c, h, u = null, f = 0, d = null;
  function g(w) {
    let x = w.isScene === true ? w.background : null;
    return x && x.isTexture && (x = (w.backgroundBlurriness > 0 ? e : t).get(x)), x;
  }
  function _(w) {
    let x = false, v = g(w);
    v === null ? p(a, l) : v && v.isColor && (p(v, 1), x = true);
    let P = s18.xr.getEnvironmentBlendMode();
    P === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : P === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o), (s18.autoClear || x) && (n.buffers.depth.setTest(true), n.buffers.depth.setMask(true), n.buffers.color.setMask(true), s18.clear(s18.autoClearColor, s18.autoClearDepth, s18.autoClearStencil));
  }
  function m(w, x) {
    let v = g(x);
    v && (v.isCubeTexture || v.mapping === Eo) ? (h === void 0 && (h = new Lt(new je(1, 1, 1), new on({ name: "BackgroundCubeMaterial", uniforms: ps(bn.backgroundCube.uniforms), vertexShader: bn.backgroundCube.vertexShader, fragmentShader: bn.backgroundCube.fragmentShader, side: Fe, depthTest: false, depthWrite: false, fog: false })), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(P, E, T) {
      this.matrixWorld.copyPosition(T.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), i.update(h)), yi.copy(x.backgroundRotation), yi.x *= -1, yi.y *= -1, yi.z *= -1, v.isCubeTexture && v.isRenderTargetTexture === false && (yi.y *= -1, yi.z *= -1), h.material.uniforms.envMap.value = v, h.material.uniforms.flipEnvMap.value = v.isCubeTexture && v.isRenderTargetTexture === false ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = x.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = x.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(og.makeRotationFromEuler(yi)), h.material.toneMapped = Nt.getTransfer(v.colorSpace) !== ne, (u !== v || f !== v.version || d !== s18.toneMapping) && (h.material.needsUpdate = true, u = v, f = v.version, d = s18.toneMapping), h.layers.enableAll(), w.unshift(h, h.geometry, h.material, 0, 0, null)) : v && v.isTexture && (c === void 0 && (c = new Lt(new Ke(2, 2), new on({ name: "BackgroundMaterial", uniforms: ps(bn.background.uniforms), vertexShader: bn.background.vertexShader, fragmentShader: bn.background.fragmentShader, side: si, depthTest: false, depthWrite: false, fog: false })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), i.update(c)), c.material.uniforms.t2D.value = v, c.material.uniforms.backgroundIntensity.value = x.backgroundIntensity, c.material.toneMapped = Nt.getTransfer(v.colorSpace) !== ne, v.matrixAutoUpdate === true && v.updateMatrix(), c.material.uniforms.uvTransform.value.copy(v.matrix), (u !== v || f !== v.version || d !== s18.toneMapping) && (c.material.needsUpdate = true, u = v, f = v.version, d = s18.toneMapping), c.layers.enableAll(), w.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function p(w, x) {
    w.getRGB(Lr, ou(s18)), n.buffers.color.setClear(Lr.r, Lr.g, Lr.b, x, o);
  }
  return { getClearColor: function() {
    return a;
  }, setClearColor: function(w, x = 1) {
    a.set(w), l = x, p(a, l);
  }, getClearAlpha: function() {
    return l;
  }, setClearAlpha: function(w) {
    l = w, p(a, l);
  }, render: _, addToRenderList: m };
}
function lg(s18, t) {
  let e = s18.getParameter(s18.MAX_VERTEX_ATTRIBS), n = {}, i = f(null), r = i, o = false;
  function a(y, R, z, L, k) {
    let X = false, B = u(L, z, R);
    r !== B && (r = B, c(r.object)), X = d(y, L, z, k), X && g(y, L, z, k), k !== null && t.update(k, s18.ELEMENT_ARRAY_BUFFER), (X || o) && (o = false, v(y, R, z, L), k !== null && s18.bindBuffer(s18.ELEMENT_ARRAY_BUFFER, t.get(k).buffer));
  }
  function l() {
    return s18.createVertexArray();
  }
  function c(y) {
    return s18.bindVertexArray(y);
  }
  function h(y) {
    return s18.deleteVertexArray(y);
  }
  function u(y, R, z) {
    let L = z.wireframe === true, k = n[y.id];
    k === void 0 && (k = {}, n[y.id] = k);
    let X = k[R.id];
    X === void 0 && (X = {}, k[R.id] = X);
    let B = X[L];
    return B === void 0 && (B = f(l()), X[L] = B), B;
  }
  function f(y) {
    let R = [], z = [], L = [];
    for (let k = 0; k < e; k++) R[k] = 0, z[k] = 0, L[k] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: R, enabledAttributes: z, attributeDivisors: L, object: y, attributes: {}, index: null };
  }
  function d(y, R, z, L) {
    let k = r.attributes, X = R.attributes, B = 0, q = z.getAttributes();
    for (let V in q) if (q[V].location >= 0) {
      let ot = k[V], gt = X[V];
      if (gt === void 0 && (V === "instanceMatrix" && y.instanceMatrix && (gt = y.instanceMatrix), V === "instanceColor" && y.instanceColor && (gt = y.instanceColor)), ot === void 0 || ot.attribute !== gt || gt && ot.data !== gt.data) return true;
      B++;
    }
    return r.attributesNum !== B || r.index !== L;
  }
  function g(y, R, z, L) {
    let k = {}, X = R.attributes, B = 0, q = z.getAttributes();
    for (let V in q) if (q[V].location >= 0) {
      let ot = X[V];
      ot === void 0 && (V === "instanceMatrix" && y.instanceMatrix && (ot = y.instanceMatrix), V === "instanceColor" && y.instanceColor && (ot = y.instanceColor));
      let gt = {};
      gt.attribute = ot, ot && ot.data && (gt.data = ot.data), k[V] = gt, B++;
    }
    r.attributes = k, r.attributesNum = B, r.index = L;
  }
  function _() {
    let y = r.newAttributes;
    for (let R = 0, z = y.length; R < z; R++) y[R] = 0;
  }
  function m(y) {
    p(y, 0);
  }
  function p(y, R) {
    let z = r.newAttributes, L = r.enabledAttributes, k = r.attributeDivisors;
    z[y] = 1, L[y] === 0 && (s18.enableVertexAttribArray(y), L[y] = 1), k[y] !== R && (s18.vertexAttribDivisor(y, R), k[y] = R);
  }
  function w() {
    let y = r.newAttributes, R = r.enabledAttributes;
    for (let z = 0, L = R.length; z < L; z++) R[z] !== y[z] && (s18.disableVertexAttribArray(z), R[z] = 0);
  }
  function x(y, R, z, L, k, X, B) {
    B === true ? s18.vertexAttribIPointer(y, R, z, k, X) : s18.vertexAttribPointer(y, R, z, L, k, X);
  }
  function v(y, R, z, L) {
    _();
    let k = L.attributes, X = z.getAttributes(), B = R.defaultAttributeValues;
    for (let q in X) {
      let V = X[q];
      if (V.location >= 0) {
        let tt = k[q];
        if (tt === void 0 && (q === "instanceMatrix" && y.instanceMatrix && (tt = y.instanceMatrix), q === "instanceColor" && y.instanceColor && (tt = y.instanceColor)), tt !== void 0) {
          let ot = tt.normalized, gt = tt.itemSize, Tt = t.get(tt);
          if (Tt === void 0) continue;
          let Ht = Tt.buffer, Z = Tt.type, J = Tt.bytesPerElement, ft = Z === s18.INT || Z === s18.UNSIGNED_INT || tt.gpuType === Hl;
          if (tt.isInterleavedBufferAttribute) {
            let it = tt.data, xt = it.stride, _t = tt.offset;
            if (it.isInstancedInterleavedBuffer) {
              for (let It = 0; It < V.locationSize; It++) p(V.location + It, it.meshPerAttribute);
              y.isInstancedMesh !== true && L._maxInstanceCount === void 0 && (L._maxInstanceCount = it.meshPerAttribute * it.count);
            } else for (let It = 0; It < V.locationSize; It++) m(V.location + It);
            s18.bindBuffer(s18.ARRAY_BUFFER, Ht);
            for (let It = 0; It < V.locationSize; It++) x(V.location + It, gt / V.locationSize, Z, ot, xt * J, (_t + gt / V.locationSize * It) * J, ft);
          } else {
            if (tt.isInstancedBufferAttribute) {
              for (let it = 0; it < V.locationSize; it++) p(V.location + it, tt.meshPerAttribute);
              y.isInstancedMesh !== true && L._maxInstanceCount === void 0 && (L._maxInstanceCount = tt.meshPerAttribute * tt.count);
            } else for (let it = 0; it < V.locationSize; it++) m(V.location + it);
            s18.bindBuffer(s18.ARRAY_BUFFER, Ht);
            for (let it = 0; it < V.locationSize; it++) x(V.location + it, gt / V.locationSize, Z, ot, gt * J, gt / V.locationSize * it * J, ft);
          }
        } else if (B !== void 0) {
          let ot = B[q];
          if (ot !== void 0) switch (ot.length) {
            case 2:
              s18.vertexAttrib2fv(V.location, ot);
              break;
            case 3:
              s18.vertexAttrib3fv(V.location, ot);
              break;
            case 4:
              s18.vertexAttrib4fv(V.location, ot);
              break;
            default:
              s18.vertexAttrib1fv(V.location, ot);
          }
        }
      }
    }
    w();
  }
  function P() {
    C();
    for (let y in n) {
      let R = n[y];
      for (let z in R) {
        let L = R[z];
        for (let k in L) h(L[k].object), delete L[k];
        delete R[z];
      }
      delete n[y];
    }
  }
  function E(y) {
    if (n[y.id] === void 0) return;
    let R = n[y.id];
    for (let z in R) {
      let L = R[z];
      for (let k in L) h(L[k].object), delete L[k];
      delete R[z];
    }
    delete n[y.id];
  }
  function T(y) {
    for (let R in n) {
      let z = n[R];
      if (z[y.id] === void 0) continue;
      let L = z[y.id];
      for (let k in L) h(L[k].object), delete L[k];
      delete z[y.id];
    }
  }
  function C() {
    M(), o = true, r !== i && (r = i, c(r.object));
  }
  function M() {
    i.geometry = null, i.program = null, i.wireframe = false;
  }
  return { setup: a, reset: C, resetDefaultState: M, dispose: P, releaseStatesOfGeometry: E, releaseStatesOfProgram: T, initAttributes: _, enableAttribute: m, disableUnusedAttributes: w };
}
function cg(s18, t, e) {
  let n;
  function i(c) {
    n = c;
  }
  function r(c, h) {
    s18.drawArrays(n, c, h), e.update(h, n, 1);
  }
  function o(c, h, u) {
    u !== 0 && (s18.drawArraysInstanced(n, c, h, u), e.update(h, n, u));
  }
  function a(c, h, u) {
    if (u === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, u);
    let d = 0;
    for (let g = 0; g < u; g++) d += h[g];
    e.update(d, n, 1);
  }
  function l(c, h, u, f) {
    if (u === 0) return;
    let d = t.get("WEBGL_multi_draw");
    if (d === null) for (let g = 0; g < c.length; g++) o(c[g], h[g], f[g]);
    else {
      d.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, f, 0, u);
      let g = 0;
      for (let _ = 0; _ < u; _++) g += h[_] * f[_];
      e.update(g, n, 1);
    }
  }
  this.setMode = i, this.render = r, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = l;
}
function hg(s18, t, e, n) {
  let i;
  function r() {
    if (i !== void 0) return i;
    if (t.has("EXT_texture_filter_anisotropic") === true) {
      let T = t.get("EXT_texture_filter_anisotropic");
      i = s18.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else i = 0;
    return i;
  }
  function o(T) {
    return !(T !== ke && n.convert(T) !== s18.getParameter(s18.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(T) {
    let C = T === Di && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(T !== Hn && n.convert(T) !== s18.getParameter(s18.IMPLEMENTATION_COLOR_READ_TYPE) && T !== sn && !C);
  }
  function l(T) {
    if (T === "highp") {
      if (s18.getShaderPrecisionFormat(s18.VERTEX_SHADER, s18.HIGH_FLOAT).precision > 0 && s18.getShaderPrecisionFormat(s18.FRAGMENT_SHADER, s18.HIGH_FLOAT).precision > 0) return "highp";
      T = "mediump";
    }
    return T === "mediump" && s18.getShaderPrecisionFormat(s18.VERTEX_SHADER, s18.MEDIUM_FLOAT).precision > 0 && s18.getShaderPrecisionFormat(s18.FRAGMENT_SHADER, s18.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = e.precision !== void 0 ? e.precision : "highp", h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  let u = e.logarithmicDepthBuffer === true, f = e.reverseDepthBuffer === true && t.has("EXT_clip_control"), d = s18.getParameter(s18.MAX_TEXTURE_IMAGE_UNITS), g = s18.getParameter(s18.MAX_VERTEX_TEXTURE_IMAGE_UNITS), _ = s18.getParameter(s18.MAX_TEXTURE_SIZE), m = s18.getParameter(s18.MAX_CUBE_MAP_TEXTURE_SIZE), p = s18.getParameter(s18.MAX_VERTEX_ATTRIBS), w = s18.getParameter(s18.MAX_VERTEX_UNIFORM_VECTORS), x = s18.getParameter(s18.MAX_VARYING_VECTORS), v = s18.getParameter(s18.MAX_FRAGMENT_UNIFORM_VECTORS), P = g > 0, E = s18.getParameter(s18.MAX_SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: l, textureFormatReadable: o, textureTypeReadable: a, precision: c, logarithmicDepthBuffer: u, reverseDepthBuffer: f, maxTextures: d, maxVertexTextures: g, maxTextureSize: _, maxCubemapSize: m, maxAttributes: p, maxVertexUniforms: w, maxVaryings: x, maxFragmentUniforms: v, vertexTextures: P, maxSamples: E };
}
function ug(s18) {
  let t = this, e = null, n = 0, i = false, r = false, o = new pn(), a = new Ft(), l = { value: null, needsUpdate: false };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, f) {
    let d = u.length !== 0 || f || n !== 0 || i;
    return i = f, n = u.length, d;
  }, this.beginShadows = function() {
    r = true, h(null);
  }, this.endShadows = function() {
    r = false;
  }, this.setGlobalState = function(u, f) {
    e = h(u, f, 0);
  }, this.setState = function(u, f, d) {
    let g = u.clippingPlanes, _ = u.clipIntersection, m = u.clipShadows, p = s18.get(u);
    if (!i || g === null || g.length === 0 || r && !m) r ? h(null) : c();
    else {
      let w = r ? 0 : n, x = w * 4, v = p.clippingState || null;
      l.value = v, v = h(g, f, x, d);
      for (let P = 0; P !== x; ++P) v[P] = e[P];
      p.clippingState = v, this.numIntersection = _ ? this.numPlanes : 0, this.numPlanes += w;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, f, d, g) {
    let _ = u !== null ? u.length : 0, m = null;
    if (_ !== 0) {
      if (m = l.value, g !== true || m === null) {
        let p = d + _ * 4, w = f.matrixWorldInverse;
        a.getNormalMatrix(w), (m === null || m.length < p) && (m = new Float32Array(p));
        for (let x = 0, v = d; x !== _; ++x, v += 4) o.copy(u[x]).applyMatrix4(w, a), o.normal.toArray(m, v), m[v + 3] = o.constant;
      }
      l.value = m, l.needsUpdate = true;
    }
    return t.numPlanes = _, t.numIntersection = 0, m;
  }
}
function fg(s18) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(o, a) {
    return a === Ys ? o.mapping = ls : a === Ua && (o.mapping = cs), o;
  }
  function n(o) {
    if (o && o.isTexture) {
      let a = o.mapping;
      if (a === Ys || a === Ua) if (t.has(o)) {
        let l = t.get(o).texture;
        return e(l, o.mapping);
      } else {
        let l = o.image;
        if (l && l.height > 0) {
          let c = new dl(l.height);
          return c.fromEquirectangularTexture(s18, o), t.set(o, c), o.addEventListener("dispose", i), e(c.texture, o.mapping);
        } else return null;
      }
    }
    return o;
  }
  function i(o) {
    let a = o.target;
    a.removeEventListener("dispose", i);
    let l = t.get(a);
    l !== void 0 && (t.delete(a), l.dispose());
  }
  function r() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return { get: n, dispose: r };
}
var to = class extends Jr {
  constructor(t = -1, e = 1, n = 1, i = -1, r = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = i, this.near = r, this.far = o, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, i, r, o) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, i = (this.top + this.bottom) / 2, r = n - t, o = n + t, a = i + e, l = i - e;
    if (this.view !== null && this.view.enabled) {
      let c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += c * this.view.offsetX, o = r + c * this.view.width, a -= h * this.view.offsetY, l = a - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, o, a, l, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
};
var es = 4;
var rh = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582];
var Ei = 20;
var pa = new to();
var oh = new bt();
var ma = null;
var ga = 0;
var _a = 0;
var xa = false;
var bi = (1 + Math.sqrt(5)) / 2;
var Qi = 1 / bi;
var ah = [new I(-bi, Qi, 0), new I(bi, Qi, 0), new I(-Qi, 0, bi), new I(Qi, 0, bi), new I(0, bi, -Qi), new I(0, bi, Qi), new I(-1, 1, -1), new I(1, 1, -1), new I(-1, 1, 1), new I(1, 1, 1)];
var ms = class {
  constructor(t) {
    this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  fromScene(t, e = 0, n = 0.1, i = 100) {
    ma = this._renderer.getRenderTarget(), ga = this._renderer.getActiveCubeFace(), _a = this._renderer.getActiveMipmapLevel(), xa = this._renderer.xr.enabled, this._renderer.xr.enabled = false, this._setSize(256);
    let r = this._allocateTargets();
    return r.depthBuffer = true, this._sceneToCubeUV(t, n, i, r), e > 0 && this._blur(r, 0, 0, e), this._applyPMREM(r), this._cleanup(r), r;
  }
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = hh(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = ch(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  _setSize(t) {
    this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let t = 0; t < this._lodPlanes.length; t++) this._lodPlanes[t].dispose();
  }
  _cleanup(t) {
    this._renderer.setRenderTarget(ma, ga, _a), this._renderer.xr.enabled = xa, t.scissorTest = false, Dr(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === ls || t.mapping === cs ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), ma = this._renderer.getRenderTarget(), ga = this._renderer.getActiveCubeFace(), _a = this._renderer.getActiveMipmapLevel(), xa = this._renderer.xr.enabled, this._renderer.xr.enabled = false;
    let n = e || this._allocateTargets();
    return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    let t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, n = { magFilter: wn, minFilter: wn, generateMipmaps: false, type: Di, format: ke, colorSpace: fi, depthBuffer: false }, i = lh(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = lh(t, e, n);
      let { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = dg(r)), this._blurMaterial = pg(r, t, e);
    }
    return i;
  }
  _compileMaterial(t) {
    let e = new Lt(this._lodPlanes[0], t);
    this._renderer.compile(e, pa);
  }
  _sceneToCubeUV(t, e, n, i) {
    let a = new xe(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, f = h.toneMapping;
    h.getClearColor(oh), h.toneMapping = ii, h.autoClear = false;
    let d = new mn({ name: "PMREM.Background", side: Fe, depthWrite: false, depthTest: false }), g = new Lt(new je(), d), _ = false, m = t.background;
    m ? m.isColor && (d.color.copy(m), t.background = null, _ = true) : (d.color.copy(oh), _ = true);
    for (let p = 0; p < 6; p++) {
      let w = p % 3;
      w === 0 ? (a.up.set(0, l[p], 0), a.lookAt(c[p], 0, 0)) : w === 1 ? (a.up.set(0, 0, l[p]), a.lookAt(0, c[p], 0)) : (a.up.set(0, l[p], 0), a.lookAt(0, 0, c[p]));
      let x = this._cubeSize;
      Dr(i, w * x, p > 2 ? x : 0, x, x), h.setRenderTarget(i), _ && h.render(g, a), h.render(t, a);
    }
    g.geometry.dispose(), g.material.dispose(), h.toneMapping = f, h.autoClear = u, t.background = m;
  }
  _textureToCubeUV(t, e) {
    let n = this._renderer, i = t.mapping === ls || t.mapping === cs;
    i ? (this._cubemapMaterial === null && (this._cubemapMaterial = hh()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === false ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = ch());
    let r = i ? this._cubemapMaterial : this._equirectMaterial, o = new Lt(this._lodPlanes[0], r), a = r.uniforms;
    a.envMap.value = t;
    let l = this._cubeSize;
    Dr(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(o, pa);
  }
  _applyPMREM(t) {
    let e = this._renderer, n = e.autoClear;
    e.autoClear = false;
    let i = this._lodPlanes.length;
    for (let r = 1; r < i; r++) {
      let o = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), a = ah[(i - r - 1) % ah.length];
      this._blur(t, r - 1, r, o, a);
    }
    e.autoClear = n;
  }
  _blur(t, e, n, i, r) {
    let o = this._pingPongRenderTarget;
    this._halfBlur(t, o, e, n, i, "latitudinal", r), this._halfBlur(o, t, n, n, i, "longitudinal", r);
  }
  _halfBlur(t, e, n, i, r, o, a) {
    let l = this._renderer, c = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
    let h = 3, u = new Lt(this._lodPlanes[i], c), f = c.uniforms, d = this._sizeLods[n] - 1, g = isFinite(r) ? Math.PI / (2 * d) : 2 * Math.PI / (2 * Ei - 1), _ = r / g, m = isFinite(r) ? 1 + Math.floor(h * _) : Ei;
    m > Ei && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);
    let p = [], w = 0;
    for (let T = 0; T < Ei; ++T) {
      let C = T / _, M = Math.exp(-C * C / 2);
      p.push(M), T === 0 ? w += M : T < m && (w += 2 * M);
    }
    for (let T = 0; T < p.length; T++) p[T] = p[T] / w;
    f.envMap.value = t.texture, f.samples.value = m, f.weights.value = p, f.latitudinal.value = o === "latitudinal", a && (f.poleAxis.value = a);
    let { _lodMax: x } = this;
    f.dTheta.value = g, f.mipInt.value = x - n;
    let v = this._sizeLods[i], P = 3 * v * (i > x - es ? i - x + es : 0), E = 4 * (this._cubeSize - v);
    Dr(e, P, E, 3 * v, 2 * v), l.setRenderTarget(e), l.render(u, pa);
  }
};
function dg(s18) {
  let t = [], e = [], n = [], i = s18, r = s18 - es + 1 + rh.length;
  for (let o = 0; o < r; o++) {
    let a = Math.pow(2, i);
    e.push(a);
    let l = 1 / a;
    o > s18 - es ? l = rh[o - s18 + es - 1] : o === 0 && (l = 0), n.push(l);
    let c = 1 / (a - 2), h = -c, u = 1 + c, f = [h, h, u, h, u, u, h, h, u, u, h, u], d = 6, g = 6, _ = 3, m = 2, p = 1, w = new Float32Array(_ * g * d), x = new Float32Array(m * g * d), v = new Float32Array(p * g * d);
    for (let E = 0; E < d; E++) {
      let T = E % 3 * 2 / 3 - 1, C = E > 2 ? 0 : -1, M = [T, C, 0, T + 2 / 3, C, 0, T + 2 / 3, C + 1, 0, T, C, 0, T + 2 / 3, C + 1, 0, T, C + 1, 0];
      w.set(M, _ * g * E), x.set(f, m * g * E);
      let y = [E, E, E, E, E, E];
      v.set(y, p * g * E);
    }
    let P = new Oe();
    P.setAttribute("position", new He(w, _)), P.setAttribute("uv", new He(x, m)), P.setAttribute("faceIndex", new He(v, p)), t.push(P), i > es && i--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function lh(s18, t, e) {
  let n = new rn(s18, t, e);
  return n.texture.mapping = Eo, n.texture.name = "PMREM.cubeUv", n.scissorTest = true, n;
}
function Dr(s18, t, e, n, i) {
  s18.viewport.set(t, e, n, i), s18.scissor.set(t, e, n, i);
}
function pg(s18, t, e) {
  let n = new Float32Array(Ei), i = new I(0, 1, 0);
  return new on({ name: "SphericalGaussianBlur", defines: { n: Ei, CUBEUV_TEXEL_WIDTH: 1 / t, CUBEUV_TEXEL_HEIGHT: 1 / e, CUBEUV_MAX_MIP: `${s18}.0` }, uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: n }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: { value: 0 }, poleAxis: { value: i } }, vertexShader: Zl(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`, blending: ni, depthTest: false, depthWrite: false });
}
function ch() {
  return new on({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: Zl(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`, blending: ni, depthTest: false, depthWrite: false });
}
function hh() {
  return new on({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: Zl(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: ni, depthTest: false, depthWrite: false });
}
function Zl() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
function mg(s18) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(a) {
    if (a && a.isTexture) {
      let l = a.mapping, c = l === Ys || l === Ua, h = l === ls || l === cs;
      if (c || h) {
        let u = t.get(a), f = u !== void 0 ? u.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== f) return e === null && (e = new ms(s18)), u = c ? e.fromEquirectangular(a, u) : e.fromCubemap(a, u), u.texture.pmremVersion = a.pmremVersion, t.set(a, u), u.texture;
        if (u !== void 0) return u.texture;
        {
          let d = a.image;
          return c && d && d.height > 0 || h && d && i(d) ? (e === null && (e = new ms(s18)), u = c ? e.fromEquirectangular(a) : e.fromCubemap(a), u.texture.pmremVersion = a.pmremVersion, t.set(a, u), a.addEventListener("dispose", r), u.texture) : null;
        }
      }
    }
    return a;
  }
  function i(a) {
    let l = 0, c = 6;
    for (let h = 0; h < c; h++) a[h] !== void 0 && l++;
    return l === c;
  }
  function r(a) {
    let l = a.target;
    l.removeEventListener("dispose", r);
    let c = t.get(l);
    c !== void 0 && (t.delete(l), c.dispose());
  }
  function o() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return { get: n, dispose: o };
}
function gg(s18) {
  let t = {};
  function e(n) {
    if (t[n] !== void 0) return t[n];
    let i;
    switch (n) {
      case "WEBGL_depth_texture":
        i = s18.getExtension("WEBGL_depth_texture") || s18.getExtension("MOZ_WEBGL_depth_texture") || s18.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        i = s18.getExtension("EXT_texture_filter_anisotropic") || s18.getExtension("MOZ_EXT_texture_filter_anisotropic") || s18.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        i = s18.getExtension("WEBGL_compressed_texture_s3tc") || s18.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || s18.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        i = s18.getExtension("WEBGL_compressed_texture_pvrtc") || s18.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        i = s18.getExtension(n);
    }
    return t[n] = i, i;
  }
  return { has: function(n) {
    return e(n) !== null;
  }, init: function() {
    e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"), e("WEBGL_render_shared_exponent");
  }, get: function(n) {
    let i = e(n);
    return i === null && Vs("THREE.WebGLRenderer: " + n + " extension not supported."), i;
  } };
}
function _g(s18, t, e, n) {
  let i = {}, r = /* @__PURE__ */ new WeakMap();
  function o(u) {
    let f = u.target;
    f.index !== null && t.remove(f.index);
    for (let g in f.attributes) t.remove(f.attributes[g]);
    for (let g in f.morphAttributes) {
      let _ = f.morphAttributes[g];
      for (let m = 0, p = _.length; m < p; m++) t.remove(_[m]);
    }
    f.removeEventListener("dispose", o), delete i[f.id];
    let d = r.get(f);
    d && (t.remove(d), r.delete(f)), n.releaseStatesOfGeometry(f), f.isInstancedBufferGeometry === true && delete f._maxInstanceCount, e.memory.geometries--;
  }
  function a(u, f) {
    return i[f.id] === true || (f.addEventListener("dispose", o), i[f.id] = true, e.memory.geometries++), f;
  }
  function l(u) {
    let f = u.attributes;
    for (let g in f) t.update(f[g], s18.ARRAY_BUFFER);
    let d = u.morphAttributes;
    for (let g in d) {
      let _ = d[g];
      for (let m = 0, p = _.length; m < p; m++) t.update(_[m], s18.ARRAY_BUFFER);
    }
  }
  function c(u) {
    let f = [], d = u.index, g = u.attributes.position, _ = 0;
    if (d !== null) {
      let w = d.array;
      _ = d.version;
      for (let x = 0, v = w.length; x < v; x += 3) {
        let P = w[x + 0], E = w[x + 1], T = w[x + 2];
        f.push(P, E, E, T, T, P);
      }
    } else if (g !== void 0) {
      let w = g.array;
      _ = g.version;
      for (let x = 0, v = w.length / 3 - 1; x < v; x += 3) {
        let P = x + 0, E = x + 1, T = x + 2;
        f.push(P, E, E, T, T, P);
      }
    } else return;
    let m = new (iu(f) ? Kr : ds)(f, 1);
    m.version = _;
    let p = r.get(u);
    p && t.remove(p), r.set(u, m);
  }
  function h(u) {
    let f = r.get(u);
    if (f) {
      let d = u.index;
      d !== null && f.version < d.version && c(u);
    } else c(u);
    return r.get(u);
  }
  return { get: a, update: l, getWireframeAttribute: h };
}
function xg(s18, t, e) {
  let n;
  function i(f) {
    n = f;
  }
  let r, o;
  function a(f) {
    r = f.type, o = f.bytesPerElement;
  }
  function l(f, d) {
    s18.drawElements(n, d, r, f * o), e.update(d, n, 1);
  }
  function c(f, d, g) {
    g !== 0 && (s18.drawElementsInstanced(n, d, r, f * o, g), e.update(d, n, g));
  }
  function h(f, d, g) {
    if (g === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, d, 0, r, f, 0, g);
    let m = 0;
    for (let p = 0; p < g; p++) m += d[p];
    e.update(m, n, 1);
  }
  function u(f, d, g, _) {
    if (g === 0) return;
    let m = t.get("WEBGL_multi_draw");
    if (m === null) for (let p = 0; p < f.length; p++) c(f[p] / o, d[p], _[p]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, d, 0, r, f, 0, _, 0, g);
      let p = 0;
      for (let w = 0; w < g; w++) p += d[w] * _[w];
      e.update(p, n, 1);
    }
  }
  this.setMode = i, this.setIndex = a, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function vg(s18) {
  let t = { geometries: 0, textures: 0 }, e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, o, a) {
    switch (e.calls++, o) {
      case s18.TRIANGLES:
        e.triangles += a * (r / 3);
        break;
      case s18.LINES:
        e.lines += a * (r / 2);
        break;
      case s18.LINE_STRIP:
        e.lines += a * (r - 1);
        break;
      case s18.LINE_LOOP:
        e.lines += a * r;
        break;
      case s18.POINTS:
        e.points += a * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function i() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return { memory: t, render: e, programs: null, autoReset: true, reset: i, update: n };
}
function yg(s18, t, e) {
  let n = /* @__PURE__ */ new WeakMap(), i = new Vt();
  function r(o, a, l) {
    let c = o.morphTargetInfluences, h = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, u = h !== void 0 ? h.length : 0, f = n.get(a);
    if (f === void 0 || f.count !== u) {
      let M = function() {
        T.dispose(), n.delete(a), a.removeEventListener("dispose", M);
      };
      f !== void 0 && f.texture.dispose();
      let d = a.morphAttributes.position !== void 0, g = a.morphAttributes.normal !== void 0, _ = a.morphAttributes.color !== void 0, m = a.morphAttributes.position || [], p = a.morphAttributes.normal || [], w = a.morphAttributes.color || [], x = 0;
      d === true && (x = 1), g === true && (x = 2), _ === true && (x = 3);
      let v = a.attributes.position.count * x, P = 1;
      v > t.maxTextureSize && (P = Math.ceil(v / t.maxTextureSize), v = t.maxTextureSize);
      let E = new Float32Array(v * P * 4 * u), T = new $r(E, v, P, u);
      T.type = sn, T.needsUpdate = true;
      let C = x * 4;
      for (let y = 0; y < u; y++) {
        let R = m[y], z = p[y], L = w[y], k = v * P * 4 * y;
        for (let X = 0; X < R.count; X++) {
          let B = X * C;
          d === true && (i.fromBufferAttribute(R, X), E[k + B + 0] = i.x, E[k + B + 1] = i.y, E[k + B + 2] = i.z, E[k + B + 3] = 0), g === true && (i.fromBufferAttribute(z, X), E[k + B + 4] = i.x, E[k + B + 5] = i.y, E[k + B + 6] = i.z, E[k + B + 7] = 0), _ === true && (i.fromBufferAttribute(L, X), E[k + B + 8] = i.x, E[k + B + 9] = i.y, E[k + B + 10] = i.z, E[k + B + 11] = L.itemSize === 4 ? i.w : 1);
        }
      }
      f = { count: u, texture: T, size: new At(v, P) }, n.set(a, f), a.addEventListener("dispose", M);
    }
    if (o.isInstancedMesh === true && o.morphTexture !== null) l.getUniforms().setValue(s18, "morphTexture", o.morphTexture, e);
    else {
      let d = 0;
      for (let _ = 0; _ < c.length; _++) d += c[_];
      let g = a.morphTargetsRelative ? 1 : 1 - d;
      l.getUniforms().setValue(s18, "morphTargetBaseInfluence", g), l.getUniforms().setValue(s18, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(s18, "morphTargetsTexture", f.texture, e), l.getUniforms().setValue(s18, "morphTargetsTextureSize", f.size);
  }
  return { update: r };
}
function Mg(s18, t, e, n) {
  let i = /* @__PURE__ */ new WeakMap();
  function r(l) {
    let c = n.render.frame, h = l.geometry, u = t.get(l, h);
    if (i.get(u) !== c && (t.update(u), i.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", a) === false && l.addEventListener("dispose", a), i.get(l) !== c && (e.update(l.instanceMatrix, s18.ARRAY_BUFFER), l.instanceColor !== null && e.update(l.instanceColor, s18.ARRAY_BUFFER), i.set(l, c))), l.isSkinnedMesh) {
      let f = l.skeleton;
      i.get(f) !== c && (f.update(), i.set(f, c));
    }
    return u;
  }
  function o() {
    i = /* @__PURE__ */ new WeakMap();
  }
  function a(l) {
    let c = l.target;
    c.removeEventListener("dispose", a), e.remove(c.instanceMatrix), c.instanceColor !== null && e.remove(c.instanceColor);
  }
  return { update: r, dispose: o };
}
var eo = class extends Ie {
  constructor(t, e, n, i, r, o, a, l, c, h = ss) {
    if (h !== ss && h !== us) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && h === ss && (n = Ai), n === void 0 && h === us && (n = hs), super(null, i, r, o, a, l, h, n, c), this.isDepthTexture = true, this.image = { width: t, height: e }, this.magFilter = a !== void 0 ? a : Ne, this.minFilter = l !== void 0 ? l : Ne, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
};
var lu = new Ie();
var uh = new eo(1, 1);
var cu = new $r();
var hu = new ul();
var uu = new Qr();
var fh = [];
var dh = [];
var ph = new Float32Array(16);
var mh = new Float32Array(9);
var gh = new Float32Array(4);
function Ms(s18, t, e) {
  let n = s18[0];
  if (n <= 0 || n > 0) return s18;
  let i = t * e, r = fh[i];
  if (r === void 0 && (r = new Float32Array(i), fh[i] = r), t !== 0) {
    n.toArray(r, 0);
    for (let o = 1, a = 0; o !== t; ++o) a += e, s18[o].toArray(r, a);
  }
  return r;
}
function we(s18, t) {
  if (s18.length !== t.length) return false;
  for (let e = 0, n = s18.length; e < n; e++) if (s18[e] !== t[e]) return false;
  return true;
}
function Ee(s18, t) {
  for (let e = 0, n = t.length; e < n; e++) s18[e] = t[e];
}
function Ro(s18, t) {
  let e = dh[t];
  e === void 0 && (e = new Int32Array(t), dh[t] = e);
  for (let n = 0; n !== t; ++n) e[n] = s18.allocateTextureUnit();
  return e;
}
function bg(s18, t) {
  let e = this.cache;
  e[0] !== t && (s18.uniform1f(this.addr, t), e[0] = t);
}
function Sg(s18, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (s18.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (we(e, t)) return;
    s18.uniform2fv(this.addr, t), Ee(e, t);
  }
}
function wg(s18, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s18.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0) (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (s18.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (we(e, t)) return;
    s18.uniform3fv(this.addr, t), Ee(e, t);
  }
}
function Eg(s18, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s18.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (we(e, t)) return;
    s18.uniform4fv(this.addr, t), Ee(e, t);
  }
}
function Tg(s18, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (we(e, t)) return;
    s18.uniformMatrix2fv(this.addr, false, t), Ee(e, t);
  } else {
    if (we(e, n)) return;
    gh.set(n), s18.uniformMatrix2fv(this.addr, false, gh), Ee(e, n);
  }
}
function Ag(s18, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (we(e, t)) return;
    s18.uniformMatrix3fv(this.addr, false, t), Ee(e, t);
  } else {
    if (we(e, n)) return;
    mh.set(n), s18.uniformMatrix3fv(this.addr, false, mh), Ee(e, n);
  }
}
function Rg(s18, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (we(e, t)) return;
    s18.uniformMatrix4fv(this.addr, false, t), Ee(e, t);
  } else {
    if (we(e, n)) return;
    ph.set(n), s18.uniformMatrix4fv(this.addr, false, ph), Ee(e, n);
  }
}
function Cg(s18, t) {
  let e = this.cache;
  e[0] !== t && (s18.uniform1i(this.addr, t), e[0] = t);
}
function Pg(s18, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (s18.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (we(e, t)) return;
    s18.uniform2iv(this.addr, t), Ee(e, t);
  }
}
function Ig(s18, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s18.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (we(e, t)) return;
    s18.uniform3iv(this.addr, t), Ee(e, t);
  }
}
function Lg(s18, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s18.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (we(e, t)) return;
    s18.uniform4iv(this.addr, t), Ee(e, t);
  }
}
function Dg(s18, t) {
  let e = this.cache;
  e[0] !== t && (s18.uniform1ui(this.addr, t), e[0] = t);
}
function Ug(s18, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (s18.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (we(e, t)) return;
    s18.uniform2uiv(this.addr, t), Ee(e, t);
  }
}
function Fg(s18, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s18.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (we(e, t)) return;
    s18.uniform3uiv(this.addr, t), Ee(e, t);
  }
}
function Ng(s18, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s18.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (we(e, t)) return;
    s18.uniform4uiv(this.addr, t), Ee(e, t);
  }
}
function Og(s18, t, e) {
  let n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s18.uniform1i(this.addr, i), n[0] = i);
  let r;
  this.type === s18.SAMPLER_2D_SHADOW ? (uh.compareFunction = nu, r = uh) : r = lu, e.setTexture2D(t || r, i);
}
function zg(s18, t, e) {
  let n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s18.uniform1i(this.addr, i), n[0] = i), e.setTexture3D(t || hu, i);
}
function Bg(s18, t, e) {
  let n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s18.uniform1i(this.addr, i), n[0] = i), e.setTextureCube(t || uu, i);
}
function kg(s18, t, e) {
  let n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s18.uniform1i(this.addr, i), n[0] = i), e.setTexture2DArray(t || cu, i);
}
function Hg(s18) {
  switch (s18) {
    case 5126:
      return bg;
    case 35664:
      return Sg;
    case 35665:
      return wg;
    case 35666:
      return Eg;
    case 35674:
      return Tg;
    case 35675:
      return Ag;
    case 35676:
      return Rg;
    case 5124:
    case 35670:
      return Cg;
    case 35667:
    case 35671:
      return Pg;
    case 35668:
    case 35672:
      return Ig;
    case 35669:
    case 35673:
      return Lg;
    case 5125:
      return Dg;
    case 36294:
      return Ug;
    case 36295:
      return Fg;
    case 36296:
      return Ng;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Og;
    case 35679:
    case 36299:
    case 36307:
      return zg;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Bg;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return kg;
  }
}
function Vg(s18, t) {
  s18.uniform1fv(this.addr, t);
}
function Gg(s18, t) {
  let e = Ms(t, this.size, 2);
  s18.uniform2fv(this.addr, e);
}
function Wg(s18, t) {
  let e = Ms(t, this.size, 3);
  s18.uniform3fv(this.addr, e);
}
function Xg(s18, t) {
  let e = Ms(t, this.size, 4);
  s18.uniform4fv(this.addr, e);
}
function qg(s18, t) {
  let e = Ms(t, this.size, 4);
  s18.uniformMatrix2fv(this.addr, false, e);
}
function Yg(s18, t) {
  let e = Ms(t, this.size, 9);
  s18.uniformMatrix3fv(this.addr, false, e);
}
function Zg(s18, t) {
  let e = Ms(t, this.size, 16);
  s18.uniformMatrix4fv(this.addr, false, e);
}
function $g(s18, t) {
  s18.uniform1iv(this.addr, t);
}
function jg(s18, t) {
  s18.uniform2iv(this.addr, t);
}
function Kg(s18, t) {
  s18.uniform3iv(this.addr, t);
}
function Jg(s18, t) {
  s18.uniform4iv(this.addr, t);
}
function Qg(s18, t) {
  s18.uniform1uiv(this.addr, t);
}
function t0(s18, t) {
  s18.uniform2uiv(this.addr, t);
}
function e0(s18, t) {
  s18.uniform3uiv(this.addr, t);
}
function n0(s18, t) {
  s18.uniform4uiv(this.addr, t);
}
function i0(s18, t, e) {
  let n = this.cache, i = t.length, r = Ro(e, i);
  we(n, r) || (s18.uniform1iv(this.addr, r), Ee(n, r));
  for (let o = 0; o !== i; ++o) e.setTexture2D(t[o] || lu, r[o]);
}
function s0(s18, t, e) {
  let n = this.cache, i = t.length, r = Ro(e, i);
  we(n, r) || (s18.uniform1iv(this.addr, r), Ee(n, r));
  for (let o = 0; o !== i; ++o) e.setTexture3D(t[o] || hu, r[o]);
}
function r0(s18, t, e) {
  let n = this.cache, i = t.length, r = Ro(e, i);
  we(n, r) || (s18.uniform1iv(this.addr, r), Ee(n, r));
  for (let o = 0; o !== i; ++o) e.setTextureCube(t[o] || uu, r[o]);
}
function o0(s18, t, e) {
  let n = this.cache, i = t.length, r = Ro(e, i);
  we(n, r) || (s18.uniform1iv(this.addr, r), Ee(n, r));
  for (let o = 0; o !== i; ++o) e.setTexture2DArray(t[o] || cu, r[o]);
}
function a0(s18) {
  switch (s18) {
    case 5126:
      return Vg;
    case 35664:
      return Gg;
    case 35665:
      return Wg;
    case 35666:
      return Xg;
    case 35674:
      return qg;
    case 35675:
      return Yg;
    case 35676:
      return Zg;
    case 5124:
    case 35670:
      return $g;
    case 35667:
    case 35671:
      return jg;
    case 35668:
    case 35672:
      return Kg;
    case 35669:
    case 35673:
      return Jg;
    case 5125:
      return Qg;
    case 36294:
      return t0;
    case 36295:
      return e0;
    case 36296:
      return n0;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return i0;
    case 35679:
    case 36299:
    case 36307:
      return s0;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return r0;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return o0;
  }
}
var pl = class {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = Hg(e.type);
  }
};
var ml = class {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = a0(e.type);
  }
};
var gl = class {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    let i = this.seq;
    for (let r = 0, o = i.length; r !== o; ++r) {
      let a = i[r];
      a.setValue(t, e[a.id], n);
    }
  }
};
var va = /(\w+)(\])?(\[|\.)?/g;
function _h(s18, t) {
  s18.seq.push(t), s18.map[t.id] = t;
}
function l0(s18, t, e) {
  let n = s18.name, i = n.length;
  for (va.lastIndex = 0; ; ) {
    let r = va.exec(n), o = va.lastIndex, a = r[1], l = r[2] === "]", c = r[3];
    if (l && (a = a | 0), c === void 0 || c === "[" && o + 2 === i) {
      _h(e, c === void 0 ? new pl(a, s18, t) : new ml(a, s18, t));
      break;
    } else {
      let u = e.map[a];
      u === void 0 && (u = new gl(a), _h(e, u)), e = u;
    }
  }
}
var os = class {
  constructor(t, e) {
    this.seq = [], this.map = {};
    let n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; ++i) {
      let r = t.getActiveUniform(e, i), o = t.getUniformLocation(e, r.name);
      l0(r, o, this);
    }
  }
  setValue(t, e, n, i) {
    let r = this.map[e];
    r !== void 0 && r.setValue(t, n, i);
  }
  setOptional(t, e, n) {
    let i = e[n];
    i !== void 0 && this.setValue(t, n, i);
  }
  static upload(t, e, n, i) {
    for (let r = 0, o = e.length; r !== o; ++r) {
      let a = e[r], l = n[a.id];
      l.needsUpdate !== false && a.setValue(t, l.value, i);
    }
  }
  static seqWithValue(t, e) {
    let n = [];
    for (let i = 0, r = t.length; i !== r; ++i) {
      let o = t[i];
      o.id in e && n.push(o);
    }
    return n;
  }
};
function xh(s18, t, e) {
  let n = s18.createShader(t);
  return s18.shaderSource(n, e), s18.compileShader(n), n;
}
var c0 = 37297;
var h0 = 0;
function u0(s18, t) {
  let e = s18.split(`
`), n = [], i = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let o = i; o < r; o++) {
    let a = o + 1;
    n.push(`${a === t ? ">" : " "} ${a}: ${e[o]}`);
  }
  return n.join(`
`);
}
var vh = new Ft();
function f0(s18) {
  Nt._getMatrix(vh, Nt.workingColorSpace, s18);
  let t = `mat3( ${vh.elements.map((e) => e.toFixed(4))} )`;
  switch (Nt.getTransfer(s18)) {
    case Ao:
      return [t, "LinearTransferOETF"];
    case ne:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", s18), [t, "LinearTransferOETF"];
  }
}
function yh(s18, t, e) {
  let n = s18.getShaderParameter(t, s18.COMPILE_STATUS), i = s18.getShaderInfoLog(t).trim();
  if (n && i === "") return "";
  let r = /ERROR: 0:(\d+)/.exec(i);
  if (r) {
    let o = parseInt(r[1]);
    return e.toUpperCase() + `

` + i + `

` + u0(s18.getShaderSource(t), o);
  } else return i;
}
function d0(s18, t) {
  let e = f0(t);
  return [`vec4 ${s18}( vec4 value ) {`, `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`, "}"].join(`
`);
}
function p0(s18, t) {
  let e;
  switch (t) {
    case yf:
      e = "Linear";
      break;
    case Mf:
      e = "Reinhard";
      break;
    case bf:
      e = "Cineon";
      break;
    case kl:
      e = "ACESFilmic";
      break;
    case wf:
      e = "AgX";
      break;
    case Ef:
      e = "Neutral";
      break;
    case Sf:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
  }
  return "vec3 " + s18 + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
var Ur = new I();
function m0() {
  Nt.getLuminanceCoefficients(Ur);
  let s18 = Ur.x.toFixed(4), t = Ur.y.toFixed(4), e = Ur.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${s18}, ${t}, ${e} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function g0(s18) {
  return [s18.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", s18.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Gs).join(`
`);
}
function _0(s18) {
  let t = [];
  for (let e in s18) {
    let n = s18[e];
    n !== false && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function x0(s18, t) {
  let e = {}, n = s18.getProgramParameter(t, s18.ACTIVE_ATTRIBUTES);
  for (let i = 0; i < n; i++) {
    let r = s18.getActiveAttrib(t, i), o = r.name, a = 1;
    r.type === s18.FLOAT_MAT2 && (a = 2), r.type === s18.FLOAT_MAT3 && (a = 3), r.type === s18.FLOAT_MAT4 && (a = 4), e[o] = { type: r.type, location: s18.getAttribLocation(t, o), locationSize: a };
  }
  return e;
}
function Gs(s18) {
  return s18 !== "";
}
function Mh(s18, t) {
  let e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return s18.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function bh(s18, t) {
  return s18.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var v0 = /^[ \t]*#include +<([\w\d./]+)>/gm;
function _l(s18) {
  return s18.replace(v0, M0);
}
var y0 = /* @__PURE__ */ new Map();
function M0(s18, t) {
  let e = kt[t];
  if (e === void 0) {
    let n = y0.get(t);
    if (n !== void 0) e = kt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else throw new Error("Can not resolve #include <" + t + ">");
  }
  return _l(e);
}
var b0 = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Sh(s18) {
  return s18.replace(b0, S0);
}
function S0(s18, t, e, n) {
  let i = "";
  for (let r = parseInt(t); r < parseInt(e); r++) i += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return i;
}
function wh(s18) {
  let t = `precision ${s18.precision} float;
	precision ${s18.precision} int;
	precision ${s18.precision} sampler2D;
	precision ${s18.precision} samplerCube;
	precision ${s18.precision} sampler3D;
	precision ${s18.precision} sampler2DArray;
	precision ${s18.precision} sampler2DShadow;
	precision ${s18.precision} samplerCubeShadow;
	precision ${s18.precision} sampler2DArrayShadow;
	precision ${s18.precision} isampler2D;
	precision ${s18.precision} isampler3D;
	precision ${s18.precision} isamplerCube;
	precision ${s18.precision} isampler2DArray;
	precision ${s18.precision} usampler2D;
	precision ${s18.precision} usampler3D;
	precision ${s18.precision} usamplerCube;
	precision ${s18.precision} usampler2DArray;
	`;
  return s18.precision === "highp" ? t += `
#define HIGH_PRECISION` : s18.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : s18.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function w0(s18) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return s18.shadowMapType === Wh ? t = "SHADOWMAP_TYPE_PCF" : s18.shadowMapType === Bl ? t = "SHADOWMAP_TYPE_PCF_SOFT" : s18.shadowMapType === Nn && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function E0(s18) {
  let t = "ENVMAP_TYPE_CUBE";
  if (s18.envMap) switch (s18.envMapMode) {
    case ls:
    case cs:
      t = "ENVMAP_TYPE_CUBE";
      break;
    case Eo:
      t = "ENVMAP_TYPE_CUBE_UV";
      break;
  }
  return t;
}
function T0(s18) {
  let t = "ENVMAP_MODE_REFLECTION";
  return s18.envMap && s18.envMapMode === cs && (t = "ENVMAP_MODE_REFRACTION"), t;
}
function A0(s18) {
  let t = "ENVMAP_BLENDING_NONE";
  if (s18.envMap) switch (s18.combine) {
    case wo:
      t = "ENVMAP_BLENDING_MULTIPLY";
      break;
    case xf:
      t = "ENVMAP_BLENDING_MIX";
      break;
    case vf:
      t = "ENVMAP_BLENDING_ADD";
      break;
  }
  return t;
}
function R0(s18) {
  let t = s18.envMapCubeUVHeight;
  if (t === null) return null;
  let e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function C0(s18, t, e, n) {
  let i = s18.getContext(), r = e.defines, o = e.vertexShader, a = e.fragmentShader, l = w0(e), c = E0(e), h = T0(e), u = A0(e), f = R0(e), d = g0(e), g = _0(r), _ = i.createProgram(), m, p, w = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (m = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, g].filter(Gs).join(`
`), m.length > 0 && (m += `
`), p = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, g].filter(Gs).join(`
`), p.length > 0 && (p += `
`)) : (m = [wh(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, g, e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", e.batching ? "#define USE_BATCHING" : "", e.batchingColor ? "#define USE_BATCHING_COLOR" : "", e.instancing ? "#define USE_INSTANCING" : "", e.instancingColor ? "#define USE_INSTANCING_COLOR" : "", e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", e.useFog && e.fog ? "#define USE_FOG" : "", e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.map ? "#define USE_MAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + h : "", e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.mapUv ? "#define MAP_UV " + e.mapUv : "", e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "", e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "", e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "", e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "", e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "", e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "", e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "", e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "", e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "", e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "", e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "", e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "", e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "", e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "", e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "", e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "", e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "", e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "", e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "", e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "", e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "", e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "", e.vertexTangents && e.flatShading === false ? "#define USE_TANGENT" : "", e.vertexColors ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.skinning ? "#define USE_SKINNING" : "", e.morphTargets ? "#define USE_MORPHTARGETS" : "", e.morphNormals && e.flatShading === false ? "#define USE_MORPHNORMALS" : "", e.morphColors ? "#define USE_MORPHCOLORS" : "", e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "", e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "", e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + l : "", e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(Gs).join(`
`), p = [wh(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, g, e.useFog && e.fog ? "#define USE_FOG" : "", e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", e.map ? "#define USE_MAP" : "", e.matcap ? "#define USE_MATCAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + c : "", e.envMap ? "#define " + h : "", e.envMap ? "#define " + u : "", f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "", f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "", f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "", e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoat ? "#define USE_CLEARCOAT" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.dispersion ? "#define USE_DISPERSION" : "", e.iridescence ? "#define USE_IRIDESCENCE" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaTest ? "#define USE_ALPHATEST" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.sheen ? "#define USE_SHEEN" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.vertexTangents && e.flatShading === false ? "#define USE_TANGENT" : "", e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.gradientMap ? "#define USE_GRADIENTMAP" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + l : "", e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", e.toneMapping !== ii ? "#define TONE_MAPPING" : "", e.toneMapping !== ii ? kt.tonemapping_pars_fragment : "", e.toneMapping !== ii ? p0("toneMapping", e.toneMapping) : "", e.dithering ? "#define DITHERING" : "", e.opaque ? "#define OPAQUE" : "", kt.colorspace_pars_fragment, d0("linearToOutputTexel", e.outputColorSpace), m0(), e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "", `
`].filter(Gs).join(`
`)), o = _l(o), o = Mh(o, e), o = bh(o, e), a = _l(a), a = Mh(a, e), a = bh(a, e), o = Sh(o), a = Sh(a), e.isRawShaderMaterial !== true && (w = `#version 300 es
`, m = [d, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + m, p = ["#define varying in", e.glslVersion === Oc ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", e.glslVersion === Oc ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + p);
  let x = w + m + o, v = w + p + a, P = xh(i, i.VERTEX_SHADER, x), E = xh(i, i.FRAGMENT_SHADER, v);
  i.attachShader(_, P), i.attachShader(_, E), e.index0AttributeName !== void 0 ? i.bindAttribLocation(_, 0, e.index0AttributeName) : e.morphTargets === true && i.bindAttribLocation(_, 0, "position"), i.linkProgram(_);
  function T(R) {
    if (s18.debug.checkShaderErrors) {
      let z = i.getProgramInfoLog(_).trim(), L = i.getShaderInfoLog(P).trim(), k = i.getShaderInfoLog(E).trim(), X = true, B = true;
      if (i.getProgramParameter(_, i.LINK_STATUS) === false) if (X = false, typeof s18.debug.onShaderError == "function") s18.debug.onShaderError(i, _, P, E);
      else {
        let q = yh(i, P, "vertex"), V = yh(i, E, "fragment");
        console.error("THREE.WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(_, i.VALIDATE_STATUS) + `

Material Name: ` + R.name + `
Material Type: ` + R.type + `

Program Info Log: ` + z + `
` + q + `
` + V);
      }
      else z !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", z) : (L === "" || k === "") && (B = false);
      B && (R.diagnostics = { runnable: X, programLog: z, vertexShader: { log: L, prefix: m }, fragmentShader: { log: k, prefix: p } });
    }
    i.deleteShader(P), i.deleteShader(E), C = new os(i, _), M = x0(i, _);
  }
  let C;
  this.getUniforms = function() {
    return C === void 0 && T(this), C;
  };
  let M;
  this.getAttributes = function() {
    return M === void 0 && T(this), M;
  };
  let y = e.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return y === false && (y = i.getProgramParameter(_, c0)), y;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), i.deleteProgram(_), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = h0++, this.cacheKey = t, this.usedTimes = 1, this.program = _, this.vertexShader = P, this.fragmentShader = E, this;
}
var P0 = 0;
var xl = class {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    let e = t.vertexShader, n = t.fragmentShader, i = this._getShaderStage(e), r = this._getShaderStage(n), o = this._getShaderCacheForMaterial(t);
    return o.has(i) === false && (o.add(i), i.usedTimes++), o.has(r) === false && (o.add(r), r.usedTimes++), this;
  }
  remove(t) {
    let e = this.materialCache.get(t);
    for (let n of e) n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(t), this;
  }
  getVertexShaderID(t) {
    return this._getShaderStage(t.vertexShader).id;
  }
  getFragmentShaderID(t) {
    return this._getShaderStage(t.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(t) {
    let e = this.materialCache, n = e.get(t);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), e.set(t, n)), n;
  }
  _getShaderStage(t) {
    let e = this.shaderCache, n = e.get(t);
    return n === void 0 && (n = new vl(t), e.set(t, n)), n;
  }
};
var vl = class {
  constructor(t) {
    this.id = P0++, this.code = t, this.usedTimes = 0;
  }
};
function I0(s18, t, e, n, i, r, o) {
  let a = new jr(), l = new xl(), c = /* @__PURE__ */ new Set(), h = [], u = i.logarithmicDepthBuffer, f = i.vertexTextures, d = i.precision, g = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function _(M) {
    return c.add(M), M === 0 ? "uv" : `uv${M}`;
  }
  function m(M, y, R, z, L) {
    let k = z.fog, X = L.geometry, B = M.isMeshStandardMaterial ? z.environment : null, q = (M.isMeshStandardMaterial ? e : t).get(M.envMap || B), V = q && q.mapping === Eo ? q.image.height : null, tt = g[M.type];
    M.precision !== null && (d = i.getMaxPrecision(M.precision), d !== M.precision && console.warn("THREE.WebGLProgram.getParameters:", M.precision, "not supported, using", d, "instead."));
    let ot = X.morphAttributes.position || X.morphAttributes.normal || X.morphAttributes.color, gt = ot !== void 0 ? ot.length : 0, Tt = 0;
    X.morphAttributes.position !== void 0 && (Tt = 1), X.morphAttributes.normal !== void 0 && (Tt = 2), X.morphAttributes.color !== void 0 && (Tt = 3);
    let Ht, Z, J, ft;
    if (tt) {
      let te = bn[tt];
      Ht = te.vertexShader, Z = te.fragmentShader;
    } else Ht = M.vertexShader, Z = M.fragmentShader, l.update(M), J = l.getVertexShaderID(M), ft = l.getFragmentShaderID(M);
    let it = s18.getRenderTarget(), xt = s18.state.buffers.depth.getReversed(), _t = L.isInstancedMesh === true, It = L.isBatchedMesh === true, oe = !!M.map, Wt = !!M.matcap, fe = !!q, O = !!M.aoMap, tn = !!M.lightMap, qt = !!M.bumpMap, Yt = !!M.normalMap, Ct = !!M.displacementMap, ce = !!M.emissiveMap, Rt = !!M.metalnessMap, A = !!M.roughnessMap, b = M.anisotropy > 0, H = M.clearcoat > 0, j = M.dispersion > 0, Q2 = M.iridescence > 0, $2 = M.sheen > 0, wt = M.transmission > 0, lt = b && !!M.anisotropyMap, dt = H && !!M.clearcoatMap, $t = H && !!M.clearcoatNormalMap, et = H && !!M.clearcoatRoughnessMap, pt = Q2 && !!M.iridescenceMap, Pt = Q2 && !!M.iridescenceThicknessMap, Dt = $2 && !!M.sheenColorMap, mt = $2 && !!M.sheenRoughnessMap, Zt = !!M.specularMap, Bt = !!M.specularColorMap, ae = !!M.specularIntensityMap, D = wt && !!M.transmissionMap, at = wt && !!M.thicknessMap, Y = !!M.gradientMap, K = !!M.alphaMap, ut = M.alphaTest > 0, ct = !!M.alphaHash, Ot = !!M.extensions, _e = ii;
    M.toneMapped && (it === null || it.isXRRenderTarget === true) && (_e = s18.toneMapping);
    let Le = { shaderID: tt, shaderType: M.type, shaderName: M.name, vertexShader: Ht, fragmentShader: Z, defines: M.defines, customVertexShaderID: J, customFragmentShaderID: ft, isRawShaderMaterial: M.isRawShaderMaterial === true, glslVersion: M.glslVersion, precision: d, batching: It, batchingColor: It && L._colorsTexture !== null, instancing: _t, instancingColor: _t && L.instanceColor !== null, instancingMorph: _t && L.morphTexture !== null, supportsVertexTextures: f, outputColorSpace: it === null ? s18.outputColorSpace : it.isXRRenderTarget === true ? it.texture.colorSpace : fi, alphaToCoverage: !!M.alphaToCoverage, map: oe, matcap: Wt, envMap: fe, envMapMode: fe && q.mapping, envMapCubeUVHeight: V, aoMap: O, lightMap: tn, bumpMap: qt, normalMap: Yt, displacementMap: f && Ct, emissiveMap: ce, normalMapObjectSpace: Yt && M.normalMapType === If, normalMapTangentSpace: Yt && M.normalMapType === To, metalnessMap: Rt, roughnessMap: A, anisotropy: b, anisotropyMap: lt, clearcoat: H, clearcoatMap: dt, clearcoatNormalMap: $t, clearcoatRoughnessMap: et, dispersion: j, iridescence: Q2, iridescenceMap: pt, iridescenceThicknessMap: Pt, sheen: $2, sheenColorMap: Dt, sheenRoughnessMap: mt, specularMap: Zt, specularColorMap: Bt, specularIntensityMap: ae, transmission: wt, transmissionMap: D, thicknessMap: at, gradientMap: Y, opaque: M.transparent === false && M.blending === is && M.alphaToCoverage === false, alphaMap: K, alphaTest: ut, alphaHash: ct, combine: M.combine, mapUv: oe && _(M.map.channel), aoMapUv: O && _(M.aoMap.channel), lightMapUv: tn && _(M.lightMap.channel), bumpMapUv: qt && _(M.bumpMap.channel), normalMapUv: Yt && _(M.normalMap.channel), displacementMapUv: Ct && _(M.displacementMap.channel), emissiveMapUv: ce && _(M.emissiveMap.channel), metalnessMapUv: Rt && _(M.metalnessMap.channel), roughnessMapUv: A && _(M.roughnessMap.channel), anisotropyMapUv: lt && _(M.anisotropyMap.channel), clearcoatMapUv: dt && _(M.clearcoatMap.channel), clearcoatNormalMapUv: $t && _(M.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: et && _(M.clearcoatRoughnessMap.channel), iridescenceMapUv: pt && _(M.iridescenceMap.channel), iridescenceThicknessMapUv: Pt && _(M.iridescenceThicknessMap.channel), sheenColorMapUv: Dt && _(M.sheenColorMap.channel), sheenRoughnessMapUv: mt && _(M.sheenRoughnessMap.channel), specularMapUv: Zt && _(M.specularMap.channel), specularColorMapUv: Bt && _(M.specularColorMap.channel), specularIntensityMapUv: ae && _(M.specularIntensityMap.channel), transmissionMapUv: D && _(M.transmissionMap.channel), thicknessMapUv: at && _(M.thicknessMap.channel), alphaMapUv: K && _(M.alphaMap.channel), vertexTangents: !!X.attributes.tangent && (Yt || b), vertexColors: M.vertexColors, vertexAlphas: M.vertexColors === true && !!X.attributes.color && X.attributes.color.itemSize === 4, pointsUvs: L.isPoints === true && !!X.attributes.uv && (oe || K), fog: !!k, useFog: M.fog === true, fogExp2: !!k && k.isFogExp2, flatShading: M.flatShading === true, sizeAttenuation: M.sizeAttenuation === true, logarithmicDepthBuffer: u, reverseDepthBuffer: xt, skinning: L.isSkinnedMesh === true, morphTargets: X.morphAttributes.position !== void 0, morphNormals: X.morphAttributes.normal !== void 0, morphColors: X.morphAttributes.color !== void 0, morphTargetsCount: gt, morphTextureStride: Tt, numDirLights: y.directional.length, numPointLights: y.point.length, numSpotLights: y.spot.length, numSpotLightMaps: y.spotLightMap.length, numRectAreaLights: y.rectArea.length, numHemiLights: y.hemi.length, numDirLightShadows: y.directionalShadowMap.length, numPointLightShadows: y.pointShadowMap.length, numSpotLightShadows: y.spotShadowMap.length, numSpotLightShadowsWithMaps: y.numSpotLightShadowsWithMaps, numLightProbes: y.numLightProbes, numClippingPlanes: o.numPlanes, numClipIntersection: o.numIntersection, dithering: M.dithering, shadowMapEnabled: s18.shadowMap.enabled && R.length > 0, shadowMapType: s18.shadowMap.type, toneMapping: _e, decodeVideoTexture: oe && M.map.isVideoTexture === true && Nt.getTransfer(M.map.colorSpace) === ne, decodeVideoTextureEmissive: ce && M.emissiveMap.isVideoTexture === true && Nt.getTransfer(M.emissiveMap.colorSpace) === ne, premultipliedAlpha: M.premultipliedAlpha, doubleSided: M.side === $e, flipSided: M.side === Fe, useDepthPacking: M.depthPacking >= 0, depthPacking: M.depthPacking || 0, index0AttributeName: M.index0AttributeName, extensionClipCullDistance: Ot && M.extensions.clipCullDistance === true && n.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (Ot && M.extensions.multiDraw === true || It) && n.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"), customProgramCacheKey: M.customProgramCacheKey() };
    return Le.vertexUv1s = c.has(1), Le.vertexUv2s = c.has(2), Le.vertexUv3s = c.has(3), c.clear(), Le;
  }
  function p(M) {
    let y = [];
    if (M.shaderID ? y.push(M.shaderID) : (y.push(M.customVertexShaderID), y.push(M.customFragmentShaderID)), M.defines !== void 0) for (let R in M.defines) y.push(R), y.push(M.defines[R]);
    return M.isRawShaderMaterial === false && (w(y, M), x(y, M), y.push(s18.outputColorSpace)), y.push(M.customProgramCacheKey), y.join();
  }
  function w(M, y) {
    M.push(y.precision), M.push(y.outputColorSpace), M.push(y.envMapMode), M.push(y.envMapCubeUVHeight), M.push(y.mapUv), M.push(y.alphaMapUv), M.push(y.lightMapUv), M.push(y.aoMapUv), M.push(y.bumpMapUv), M.push(y.normalMapUv), M.push(y.displacementMapUv), M.push(y.emissiveMapUv), M.push(y.metalnessMapUv), M.push(y.roughnessMapUv), M.push(y.anisotropyMapUv), M.push(y.clearcoatMapUv), M.push(y.clearcoatNormalMapUv), M.push(y.clearcoatRoughnessMapUv), M.push(y.iridescenceMapUv), M.push(y.iridescenceThicknessMapUv), M.push(y.sheenColorMapUv), M.push(y.sheenRoughnessMapUv), M.push(y.specularMapUv), M.push(y.specularColorMapUv), M.push(y.specularIntensityMapUv), M.push(y.transmissionMapUv), M.push(y.thicknessMapUv), M.push(y.combine), M.push(y.fogExp2), M.push(y.sizeAttenuation), M.push(y.morphTargetsCount), M.push(y.morphAttributeCount), M.push(y.numDirLights), M.push(y.numPointLights), M.push(y.numSpotLights), M.push(y.numSpotLightMaps), M.push(y.numHemiLights), M.push(y.numRectAreaLights), M.push(y.numDirLightShadows), M.push(y.numPointLightShadows), M.push(y.numSpotLightShadows), M.push(y.numSpotLightShadowsWithMaps), M.push(y.numLightProbes), M.push(y.shadowMapType), M.push(y.toneMapping), M.push(y.numClippingPlanes), M.push(y.numClipIntersection), M.push(y.depthPacking);
  }
  function x(M, y) {
    a.disableAll(), y.supportsVertexTextures && a.enable(0), y.instancing && a.enable(1), y.instancingColor && a.enable(2), y.instancingMorph && a.enable(3), y.matcap && a.enable(4), y.envMap && a.enable(5), y.normalMapObjectSpace && a.enable(6), y.normalMapTangentSpace && a.enable(7), y.clearcoat && a.enable(8), y.iridescence && a.enable(9), y.alphaTest && a.enable(10), y.vertexColors && a.enable(11), y.vertexAlphas && a.enable(12), y.vertexUv1s && a.enable(13), y.vertexUv2s && a.enable(14), y.vertexUv3s && a.enable(15), y.vertexTangents && a.enable(16), y.anisotropy && a.enable(17), y.alphaHash && a.enable(18), y.batching && a.enable(19), y.dispersion && a.enable(20), y.batchingColor && a.enable(21), M.push(a.mask), a.disableAll(), y.fog && a.enable(0), y.useFog && a.enable(1), y.flatShading && a.enable(2), y.logarithmicDepthBuffer && a.enable(3), y.reverseDepthBuffer && a.enable(4), y.skinning && a.enable(5), y.morphTargets && a.enable(6), y.morphNormals && a.enable(7), y.morphColors && a.enable(8), y.premultipliedAlpha && a.enable(9), y.shadowMapEnabled && a.enable(10), y.doubleSided && a.enable(11), y.flipSided && a.enable(12), y.useDepthPacking && a.enable(13), y.dithering && a.enable(14), y.transmission && a.enable(15), y.sheen && a.enable(16), y.opaque && a.enable(17), y.pointsUvs && a.enable(18), y.decodeVideoTexture && a.enable(19), y.decodeVideoTextureEmissive && a.enable(20), y.alphaToCoverage && a.enable(21), M.push(a.mask);
  }
  function v(M) {
    let y = g[M.type], R;
    if (y) {
      let z = bn[y];
      R = Md.clone(z.uniforms);
    } else R = M.uniforms;
    return R;
  }
  function P(M, y) {
    let R;
    for (let z = 0, L = h.length; z < L; z++) {
      let k = h[z];
      if (k.cacheKey === y) {
        R = k, ++R.usedTimes;
        break;
      }
    }
    return R === void 0 && (R = new C0(s18, y, M, r), h.push(R)), R;
  }
  function E(M) {
    if (--M.usedTimes === 0) {
      let y = h.indexOf(M);
      h[y] = h[h.length - 1], h.pop(), M.destroy();
    }
  }
  function T(M) {
    l.remove(M);
  }
  function C() {
    l.dispose();
  }
  return { getParameters: m, getProgramCacheKey: p, getUniforms: v, acquireProgram: P, releaseProgram: E, releaseShaderCache: T, programs: h, dispose: C };
}
function L0() {
  let s18 = /* @__PURE__ */ new WeakMap();
  function t(o) {
    return s18.has(o);
  }
  function e(o) {
    let a = s18.get(o);
    return a === void 0 && (a = {}, s18.set(o, a)), a;
  }
  function n(o) {
    s18.delete(o);
  }
  function i(o, a, l) {
    s18.get(o)[a] = l;
  }
  function r() {
    s18 = /* @__PURE__ */ new WeakMap();
  }
  return { has: t, get: e, remove: n, update: i, dispose: r };
}
function D0(s18, t) {
  return s18.groupOrder !== t.groupOrder ? s18.groupOrder - t.groupOrder : s18.renderOrder !== t.renderOrder ? s18.renderOrder - t.renderOrder : s18.material.id !== t.material.id ? s18.material.id - t.material.id : s18.z !== t.z ? s18.z - t.z : s18.id - t.id;
}
function Eh(s18, t) {
  return s18.groupOrder !== t.groupOrder ? s18.groupOrder - t.groupOrder : s18.renderOrder !== t.renderOrder ? s18.renderOrder - t.renderOrder : s18.z !== t.z ? t.z - s18.z : s18.id - t.id;
}
function Th() {
  let s18 = [], t = 0, e = [], n = [], i = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, i.length = 0;
  }
  function o(u, f, d, g, _, m) {
    let p = s18[t];
    return p === void 0 ? (p = { id: u.id, object: u, geometry: f, material: d, groupOrder: g, renderOrder: u.renderOrder, z: _, group: m }, s18[t] = p) : (p.id = u.id, p.object = u, p.geometry = f, p.material = d, p.groupOrder = g, p.renderOrder = u.renderOrder, p.z = _, p.group = m), t++, p;
  }
  function a(u, f, d, g, _, m) {
    let p = o(u, f, d, g, _, m);
    d.transmission > 0 ? n.push(p) : d.transparent === true ? i.push(p) : e.push(p);
  }
  function l(u, f, d, g, _, m) {
    let p = o(u, f, d, g, _, m);
    d.transmission > 0 ? n.unshift(p) : d.transparent === true ? i.unshift(p) : e.unshift(p);
  }
  function c(u, f) {
    e.length > 1 && e.sort(u || D0), n.length > 1 && n.sort(f || Eh), i.length > 1 && i.sort(f || Eh);
  }
  function h() {
    for (let u = t, f = s18.length; u < f; u++) {
      let d = s18[u];
      if (d.id === null) break;
      d.id = null, d.object = null, d.geometry = null, d.material = null, d.group = null;
    }
  }
  return { opaque: e, transmissive: n, transparent: i, init: r, push: a, unshift: l, finish: h, sort: c };
}
function U0() {
  let s18 = /* @__PURE__ */ new WeakMap();
  function t(n, i) {
    let r = s18.get(n), o;
    return r === void 0 ? (o = new Th(), s18.set(n, [o])) : i >= r.length ? (o = new Th(), r.push(o)) : o = r[i], o;
  }
  function e() {
    s18 = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: e };
}
function F0() {
  let s18 = {};
  return { get: function(t) {
    if (s18[t.id] !== void 0) return s18[t.id];
    let e;
    switch (t.type) {
      case "DirectionalLight":
        e = { direction: new I(), color: new bt() };
        break;
      case "SpotLight":
        e = { position: new I(), direction: new I(), color: new bt(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        e = { position: new I(), color: new bt(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        e = { direction: new I(), skyColor: new bt(), groundColor: new bt() };
        break;
      case "RectAreaLight":
        e = { color: new bt(), position: new I(), halfWidth: new I(), halfHeight: new I() };
        break;
    }
    return s18[t.id] = e, e;
  } };
}
function N0() {
  let s18 = {};
  return { get: function(t) {
    if (s18[t.id] !== void 0) return s18[t.id];
    let e;
    switch (t.type) {
      case "DirectionalLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new At() };
        break;
      case "SpotLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new At() };
        break;
      case "PointLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new At(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return s18[t.id] = e, e;
  } };
}
var O0 = 0;
function z0(s18, t) {
  return (t.castShadow ? 2 : 0) - (s18.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (s18.map ? 1 : 0);
}
function B0(s18) {
  let t = new F0(), e = N0(), n = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let c = 0; c < 9; c++) n.probe.push(new I());
  let i = new I(), r = new St(), o = new St();
  function a(c) {
    let h = 0, u = 0, f = 0;
    for (let M = 0; M < 9; M++) n.probe[M].set(0, 0, 0);
    let d = 0, g = 0, _ = 0, m = 0, p = 0, w = 0, x = 0, v = 0, P = 0, E = 0, T = 0;
    c.sort(z0);
    for (let M = 0, y = c.length; M < y; M++) {
      let R = c[M], z = R.color, L = R.intensity, k = R.distance, X = R.shadow && R.shadow.map ? R.shadow.map.texture : null;
      if (R.isAmbientLight) h += z.r * L, u += z.g * L, f += z.b * L;
      else if (R.isLightProbe) {
        for (let B = 0; B < 9; B++) n.probe[B].addScaledVector(R.sh.coefficients[B], L);
        T++;
      } else if (R.isDirectionalLight) {
        let B = t.get(R);
        if (B.color.copy(R.color).multiplyScalar(R.intensity), R.castShadow) {
          let q = R.shadow, V = e.get(R);
          V.shadowIntensity = q.intensity, V.shadowBias = q.bias, V.shadowNormalBias = q.normalBias, V.shadowRadius = q.radius, V.shadowMapSize = q.mapSize, n.directionalShadow[d] = V, n.directionalShadowMap[d] = X, n.directionalShadowMatrix[d] = R.shadow.matrix, w++;
        }
        n.directional[d] = B, d++;
      } else if (R.isSpotLight) {
        let B = t.get(R);
        B.position.setFromMatrixPosition(R.matrixWorld), B.color.copy(z).multiplyScalar(L), B.distance = k, B.coneCos = Math.cos(R.angle), B.penumbraCos = Math.cos(R.angle * (1 - R.penumbra)), B.decay = R.decay, n.spot[_] = B;
        let q = R.shadow;
        if (R.map && (n.spotLightMap[P] = R.map, P++, q.updateMatrices(R), R.castShadow && E++), n.spotLightMatrix[_] = q.matrix, R.castShadow) {
          let V = e.get(R);
          V.shadowIntensity = q.intensity, V.shadowBias = q.bias, V.shadowNormalBias = q.normalBias, V.shadowRadius = q.radius, V.shadowMapSize = q.mapSize, n.spotShadow[_] = V, n.spotShadowMap[_] = X, v++;
        }
        _++;
      } else if (R.isRectAreaLight) {
        let B = t.get(R);
        B.color.copy(z).multiplyScalar(L), B.halfWidth.set(R.width * 0.5, 0, 0), B.halfHeight.set(0, R.height * 0.5, 0), n.rectArea[m] = B, m++;
      } else if (R.isPointLight) {
        let B = t.get(R);
        if (B.color.copy(R.color).multiplyScalar(R.intensity), B.distance = R.distance, B.decay = R.decay, R.castShadow) {
          let q = R.shadow, V = e.get(R);
          V.shadowIntensity = q.intensity, V.shadowBias = q.bias, V.shadowNormalBias = q.normalBias, V.shadowRadius = q.radius, V.shadowMapSize = q.mapSize, V.shadowCameraNear = q.camera.near, V.shadowCameraFar = q.camera.far, n.pointShadow[g] = V, n.pointShadowMap[g] = X, n.pointShadowMatrix[g] = R.shadow.matrix, x++;
        }
        n.point[g] = B, g++;
      } else if (R.isHemisphereLight) {
        let B = t.get(R);
        B.skyColor.copy(R.color).multiplyScalar(L), B.groundColor.copy(R.groundColor).multiplyScalar(L), n.hemi[p] = B, p++;
      }
    }
    m > 0 && (s18.has("OES_texture_float_linear") === true ? (n.rectAreaLTC1 = rt.LTC_FLOAT_1, n.rectAreaLTC2 = rt.LTC_FLOAT_2) : (n.rectAreaLTC1 = rt.LTC_HALF_1, n.rectAreaLTC2 = rt.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = f;
    let C = n.hash;
    (C.directionalLength !== d || C.pointLength !== g || C.spotLength !== _ || C.rectAreaLength !== m || C.hemiLength !== p || C.numDirectionalShadows !== w || C.numPointShadows !== x || C.numSpotShadows !== v || C.numSpotMaps !== P || C.numLightProbes !== T) && (n.directional.length = d, n.spot.length = _, n.rectArea.length = m, n.point.length = g, n.hemi.length = p, n.directionalShadow.length = w, n.directionalShadowMap.length = w, n.pointShadow.length = x, n.pointShadowMap.length = x, n.spotShadow.length = v, n.spotShadowMap.length = v, n.directionalShadowMatrix.length = w, n.pointShadowMatrix.length = x, n.spotLightMatrix.length = v + P - E, n.spotLightMap.length = P, n.numSpotLightShadowsWithMaps = E, n.numLightProbes = T, C.directionalLength = d, C.pointLength = g, C.spotLength = _, C.rectAreaLength = m, C.hemiLength = p, C.numDirectionalShadows = w, C.numPointShadows = x, C.numSpotShadows = v, C.numSpotMaps = P, C.numLightProbes = T, n.version = O0++);
  }
  function l(c, h) {
    let u = 0, f = 0, d = 0, g = 0, _ = 0, m = h.matrixWorldInverse;
    for (let p = 0, w = c.length; p < w; p++) {
      let x = c[p];
      if (x.isDirectionalLight) {
        let v = n.directional[u];
        v.direction.setFromMatrixPosition(x.matrixWorld), i.setFromMatrixPosition(x.target.matrixWorld), v.direction.sub(i), v.direction.transformDirection(m), u++;
      } else if (x.isSpotLight) {
        let v = n.spot[d];
        v.position.setFromMatrixPosition(x.matrixWorld), v.position.applyMatrix4(m), v.direction.setFromMatrixPosition(x.matrixWorld), i.setFromMatrixPosition(x.target.matrixWorld), v.direction.sub(i), v.direction.transformDirection(m), d++;
      } else if (x.isRectAreaLight) {
        let v = n.rectArea[g];
        v.position.setFromMatrixPosition(x.matrixWorld), v.position.applyMatrix4(m), o.identity(), r.copy(x.matrixWorld), r.premultiply(m), o.extractRotation(r), v.halfWidth.set(x.width * 0.5, 0, 0), v.halfHeight.set(0, x.height * 0.5, 0), v.halfWidth.applyMatrix4(o), v.halfHeight.applyMatrix4(o), g++;
      } else if (x.isPointLight) {
        let v = n.point[f];
        v.position.setFromMatrixPosition(x.matrixWorld), v.position.applyMatrix4(m), f++;
      } else if (x.isHemisphereLight) {
        let v = n.hemi[_];
        v.direction.setFromMatrixPosition(x.matrixWorld), v.direction.transformDirection(m), _++;
      }
    }
  }
  return { setup: a, setupView: l, state: n };
}
function Ah(s18) {
  let t = new B0(s18), e = [], n = [];
  function i(h) {
    c.camera = h, e.length = 0, n.length = 0;
  }
  function r(h) {
    e.push(h);
  }
  function o(h) {
    n.push(h);
  }
  function a() {
    t.setup(e);
  }
  function l(h) {
    t.setupView(e, h);
  }
  let c = { lightsArray: e, shadowsArray: n, camera: null, lights: t, transmissionRenderTarget: {} };
  return { init: i, state: c, setupLights: a, setupLightsView: l, pushLight: r, pushShadow: o };
}
function k0(s18) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(i, r = 0) {
    let o = t.get(i), a;
    return o === void 0 ? (a = new Ah(s18), t.set(i, [a])) : r >= o.length ? (a = new Ah(s18), o.push(a)) : a = o[r], a;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: n };
}
var yl = class extends En {
  static get type() {
    return "MeshDepthMaterial";
  }
  constructor(t) {
    super(), this.isMeshDepthMaterial = true, this.depthPacking = Cf, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
};
var Ml = class extends En {
  static get type() {
    return "MeshDistanceMaterial";
  }
  constructor(t) {
    super(), this.isMeshDistanceMaterial = true, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
};
var H0 = `void main() {
	gl_Position = vec4( position, 1.0 );
}`;
var V0 = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function G0(s18, t, e) {
  let n = new js(), i = new At(), r = new At(), o = new Vt(), a = new yl({ depthPacking: Pf }), l = new Ml(), c = {}, h = e.maxTextureSize, u = { [si]: Fe, [Fe]: si, [$e]: $e }, f = new on({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new At() }, radius: { value: 4 } }, vertexShader: H0, fragmentShader: V0 }), d = f.clone();
  d.defines.HORIZONTAL_PASS = 1;
  let g = new Oe();
  g.setAttribute("position", new He(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let _ = new Lt(g, f), m = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = Wh;
  let p = this.type;
  this.render = function(E, T, C) {
    if (m.enabled === false || m.autoUpdate === false && m.needsUpdate === false || E.length === 0) return;
    let M = s18.getRenderTarget(), y = s18.getActiveCubeFace(), R = s18.getActiveMipmapLevel(), z = s18.state;
    z.setBlending(ni), z.buffers.color.setClear(1, 1, 1, 1), z.buffers.depth.setTest(true), z.setScissorTest(false);
    let L = p !== Nn && this.type === Nn, k = p === Nn && this.type !== Nn;
    for (let X = 0, B = E.length; X < B; X++) {
      let q = E[X], V = q.shadow;
      if (V === void 0) {
        console.warn("THREE.WebGLShadowMap:", q, "has no shadow.");
        continue;
      }
      if (V.autoUpdate === false && V.needsUpdate === false) continue;
      i.copy(V.mapSize);
      let tt = V.getFrameExtents();
      if (i.multiply(tt), r.copy(V.mapSize), (i.x > h || i.y > h) && (i.x > h && (r.x = Math.floor(h / tt.x), i.x = r.x * tt.x, V.mapSize.x = r.x), i.y > h && (r.y = Math.floor(h / tt.y), i.y = r.y * tt.y, V.mapSize.y = r.y)), V.map === null || L === true || k === true) {
        let gt = this.type !== Nn ? { minFilter: Ne, magFilter: Ne } : {};
        V.map !== null && V.map.dispose(), V.map = new rn(i.x, i.y, gt), V.map.texture.name = q.name + ".shadowMap", V.camera.updateProjectionMatrix();
      }
      s18.setRenderTarget(V.map), s18.clear();
      let ot = V.getViewportCount();
      for (let gt = 0; gt < ot; gt++) {
        let Tt = V.getViewport(gt);
        o.set(r.x * Tt.x, r.y * Tt.y, r.x * Tt.z, r.y * Tt.w), z.viewport(o), V.updateMatrices(q, gt), n = V.getFrustum(), v(T, C, V.camera, q, this.type);
      }
      V.isPointLightShadow !== true && this.type === Nn && w(V, C), V.needsUpdate = false;
    }
    p = this.type, m.needsUpdate = false, s18.setRenderTarget(M, y, R);
  };
  function w(E, T) {
    let C = t.update(_);
    f.defines.VSM_SAMPLES !== E.blurSamples && (f.defines.VSM_SAMPLES = E.blurSamples, d.defines.VSM_SAMPLES = E.blurSamples, f.needsUpdate = true, d.needsUpdate = true), E.mapPass === null && (E.mapPass = new rn(i.x, i.y)), f.uniforms.shadow_pass.value = E.map.texture, f.uniforms.resolution.value = E.mapSize, f.uniforms.radius.value = E.radius, s18.setRenderTarget(E.mapPass), s18.clear(), s18.renderBufferDirect(T, null, C, f, _, null), d.uniforms.shadow_pass.value = E.mapPass.texture, d.uniforms.resolution.value = E.mapSize, d.uniforms.radius.value = E.radius, s18.setRenderTarget(E.map), s18.clear(), s18.renderBufferDirect(T, null, C, d, _, null);
  }
  function x(E, T, C, M) {
    let y = null, R = C.isPointLight === true ? E.customDistanceMaterial : E.customDepthMaterial;
    if (R !== void 0) y = R;
    else if (y = C.isPointLight === true ? l : a, s18.localClippingEnabled && T.clipShadows === true && Array.isArray(T.clippingPlanes) && T.clippingPlanes.length !== 0 || T.displacementMap && T.displacementScale !== 0 || T.alphaMap && T.alphaTest > 0 || T.map && T.alphaTest > 0) {
      let z = y.uuid, L = T.uuid, k = c[z];
      k === void 0 && (k = {}, c[z] = k);
      let X = k[L];
      X === void 0 && (X = y.clone(), k[L] = X, T.addEventListener("dispose", P)), y = X;
    }
    if (y.visible = T.visible, y.wireframe = T.wireframe, M === Nn ? y.side = T.shadowSide !== null ? T.shadowSide : T.side : y.side = T.shadowSide !== null ? T.shadowSide : u[T.side], y.alphaMap = T.alphaMap, y.alphaTest = T.alphaTest, y.map = T.map, y.clipShadows = T.clipShadows, y.clippingPlanes = T.clippingPlanes, y.clipIntersection = T.clipIntersection, y.displacementMap = T.displacementMap, y.displacementScale = T.displacementScale, y.displacementBias = T.displacementBias, y.wireframeLinewidth = T.wireframeLinewidth, y.linewidth = T.linewidth, C.isPointLight === true && y.isMeshDistanceMaterial === true) {
      let z = s18.properties.get(y);
      z.light = C;
    }
    return y;
  }
  function v(E, T, C, M, y) {
    if (E.visible === false) return;
    if (E.layers.test(T.layers) && (E.isMesh || E.isLine || E.isPoints) && (E.castShadow || E.receiveShadow && y === Nn) && (!E.frustumCulled || n.intersectsObject(E))) {
      E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse, E.matrixWorld);
      let L = t.update(E), k = E.material;
      if (Array.isArray(k)) {
        let X = L.groups;
        for (let B = 0, q = X.length; B < q; B++) {
          let V = X[B], tt = k[V.materialIndex];
          if (tt && tt.visible) {
            let ot = x(E, tt, M, y);
            E.onBeforeShadow(s18, E, T, C, L, ot, V), s18.renderBufferDirect(C, null, L, ot, E, V), E.onAfterShadow(s18, E, T, C, L, ot, V);
          }
        }
      } else if (k.visible) {
        let X = x(E, k, M, y);
        E.onBeforeShadow(s18, E, T, C, L, X, null), s18.renderBufferDirect(C, null, L, X, E, null), E.onAfterShadow(s18, E, T, C, L, X, null);
      }
    }
    let z = E.children;
    for (let L = 0, k = z.length; L < k; L++) v(z[L], T, C, M, y);
  }
  function P(E) {
    E.target.removeEventListener("dispose", P);
    for (let C in c) {
      let M = c[C], y = E.target.uuid;
      y in M && (M[y].dispose(), delete M[y]);
    }
  }
}
var W0 = { [Aa]: Ra, [Ca]: La, [Pa]: Da, [as]: Ia, [Ra]: Aa, [La]: Ca, [Da]: Pa, [Ia]: as };
function X0(s18, t) {
  function e() {
    let D = false, at = new Vt(), Y = null, K = new Vt(0, 0, 0, 0);
    return { setMask: function(ut) {
      Y !== ut && !D && (s18.colorMask(ut, ut, ut, ut), Y = ut);
    }, setLocked: function(ut) {
      D = ut;
    }, setClear: function(ut, ct, Ot, _e, Le) {
      Le === true && (ut *= _e, ct *= _e, Ot *= _e), at.set(ut, ct, Ot, _e), K.equals(at) === false && (s18.clearColor(ut, ct, Ot, _e), K.copy(at));
    }, reset: function() {
      D = false, Y = null, K.set(-1, 0, 0, 0);
    } };
  }
  function n() {
    let D = false, at = false, Y = null, K = null, ut = null;
    return { setReversed: function(ct) {
      if (at !== ct) {
        let Ot = t.get("EXT_clip_control");
        at ? Ot.clipControlEXT(Ot.LOWER_LEFT_EXT, Ot.ZERO_TO_ONE_EXT) : Ot.clipControlEXT(Ot.LOWER_LEFT_EXT, Ot.NEGATIVE_ONE_TO_ONE_EXT);
        let _e = ut;
        ut = null, this.setClear(_e);
      }
      at = ct;
    }, getReversed: function() {
      return at;
    }, setTest: function(ct) {
      ct ? it(s18.DEPTH_TEST) : xt(s18.DEPTH_TEST);
    }, setMask: function(ct) {
      Y !== ct && !D && (s18.depthMask(ct), Y = ct);
    }, setFunc: function(ct) {
      if (at && (ct = W0[ct]), K !== ct) {
        switch (ct) {
          case Aa:
            s18.depthFunc(s18.NEVER);
            break;
          case Ra:
            s18.depthFunc(s18.ALWAYS);
            break;
          case Ca:
            s18.depthFunc(s18.LESS);
            break;
          case as:
            s18.depthFunc(s18.LEQUAL);
            break;
          case Pa:
            s18.depthFunc(s18.EQUAL);
            break;
          case Ia:
            s18.depthFunc(s18.GEQUAL);
            break;
          case La:
            s18.depthFunc(s18.GREATER);
            break;
          case Da:
            s18.depthFunc(s18.NOTEQUAL);
            break;
          default:
            s18.depthFunc(s18.LEQUAL);
        }
        K = ct;
      }
    }, setLocked: function(ct) {
      D = ct;
    }, setClear: function(ct) {
      ut !== ct && (at && (ct = 1 - ct), s18.clearDepth(ct), ut = ct);
    }, reset: function() {
      D = false, Y = null, K = null, ut = null, at = false;
    } };
  }
  function i() {
    let D = false, at = null, Y = null, K = null, ut = null, ct = null, Ot = null, _e = null, Le = null;
    return { setTest: function(te) {
      D || (te ? it(s18.STENCIL_TEST) : xt(s18.STENCIL_TEST));
    }, setMask: function(te) {
      at !== te && !D && (s18.stencilMask(te), at = te);
    }, setFunc: function(te, cn, Rn) {
      (Y !== te || K !== cn || ut !== Rn) && (s18.stencilFunc(te, cn, Rn), Y = te, K = cn, ut = Rn);
    }, setOp: function(te, cn, Rn) {
      (ct !== te || Ot !== cn || _e !== Rn) && (s18.stencilOp(te, cn, Rn), ct = te, Ot = cn, _e = Rn);
    }, setLocked: function(te) {
      D = te;
    }, setClear: function(te) {
      Le !== te && (s18.clearStencil(te), Le = te);
    }, reset: function() {
      D = false, at = null, Y = null, K = null, ut = null, ct = null, Ot = null, _e = null, Le = null;
    } };
  }
  let r = new e(), o = new n(), a = new i(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), h = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), d = [], g = null, _ = false, m = null, p = null, w = null, x = null, v = null, P = null, E = null, T = new bt(0, 0, 0), C = 0, M = false, y = null, R = null, z = null, L = null, k = null, X = s18.getParameter(s18.MAX_COMBINED_TEXTURE_IMAGE_UNITS), B = false, q = 0, V = s18.getParameter(s18.VERSION);
  V.indexOf("WebGL") !== -1 ? (q = parseFloat(/^WebGL (\d)/.exec(V)[1]), B = q >= 1) : V.indexOf("OpenGL ES") !== -1 && (q = parseFloat(/^OpenGL ES (\d)/.exec(V)[1]), B = q >= 2);
  let tt = null, ot = {}, gt = s18.getParameter(s18.SCISSOR_BOX), Tt = s18.getParameter(s18.VIEWPORT), Ht = new Vt().fromArray(gt), Z = new Vt().fromArray(Tt);
  function J(D, at, Y, K) {
    let ut = new Uint8Array(4), ct = s18.createTexture();
    s18.bindTexture(D, ct), s18.texParameteri(D, s18.TEXTURE_MIN_FILTER, s18.NEAREST), s18.texParameteri(D, s18.TEXTURE_MAG_FILTER, s18.NEAREST);
    for (let Ot = 0; Ot < Y; Ot++) D === s18.TEXTURE_3D || D === s18.TEXTURE_2D_ARRAY ? s18.texImage3D(at, 0, s18.RGBA, 1, 1, K, 0, s18.RGBA, s18.UNSIGNED_BYTE, ut) : s18.texImage2D(at + Ot, 0, s18.RGBA, 1, 1, 0, s18.RGBA, s18.UNSIGNED_BYTE, ut);
    return ct;
  }
  let ft = {};
  ft[s18.TEXTURE_2D] = J(s18.TEXTURE_2D, s18.TEXTURE_2D, 1), ft[s18.TEXTURE_CUBE_MAP] = J(s18.TEXTURE_CUBE_MAP, s18.TEXTURE_CUBE_MAP_POSITIVE_X, 6), ft[s18.TEXTURE_2D_ARRAY] = J(s18.TEXTURE_2D_ARRAY, s18.TEXTURE_2D_ARRAY, 1, 1), ft[s18.TEXTURE_3D] = J(s18.TEXTURE_3D, s18.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), it(s18.DEPTH_TEST), o.setFunc(as), qt(false), Yt(Ac), it(s18.CULL_FACE), O(ni);
  function it(D) {
    h[D] !== true && (s18.enable(D), h[D] = true);
  }
  function xt(D) {
    h[D] !== false && (s18.disable(D), h[D] = false);
  }
  function _t(D, at) {
    return u[D] !== at ? (s18.bindFramebuffer(D, at), u[D] = at, D === s18.DRAW_FRAMEBUFFER && (u[s18.FRAMEBUFFER] = at), D === s18.FRAMEBUFFER && (u[s18.DRAW_FRAMEBUFFER] = at), true) : false;
  }
  function It(D, at) {
    let Y = d, K = false;
    if (D) {
      Y = f.get(at), Y === void 0 && (Y = [], f.set(at, Y));
      let ut = D.textures;
      if (Y.length !== ut.length || Y[0] !== s18.COLOR_ATTACHMENT0) {
        for (let ct = 0, Ot = ut.length; ct < Ot; ct++) Y[ct] = s18.COLOR_ATTACHMENT0 + ct;
        Y.length = ut.length, K = true;
      }
    } else Y[0] !== s18.BACK && (Y[0] = s18.BACK, K = true);
    K && s18.drawBuffers(Y);
  }
  function oe(D) {
    return g !== D ? (s18.useProgram(D), g = D, true) : false;
  }
  let Wt = { [Si]: s18.FUNC_ADD, [tf]: s18.FUNC_SUBTRACT, [ef]: s18.FUNC_REVERSE_SUBTRACT };
  Wt[nf] = s18.MIN, Wt[sf] = s18.MAX;
  let fe = { [rf]: s18.ZERO, [of]: s18.ONE, [af]: s18.SRC_COLOR, [Ea]: s18.SRC_ALPHA, [df]: s18.SRC_ALPHA_SATURATE, [uf]: s18.DST_COLOR, [cf]: s18.DST_ALPHA, [lf]: s18.ONE_MINUS_SRC_COLOR, [Ta]: s18.ONE_MINUS_SRC_ALPHA, [ff]: s18.ONE_MINUS_DST_COLOR, [hf]: s18.ONE_MINUS_DST_ALPHA, [pf]: s18.CONSTANT_COLOR, [mf]: s18.ONE_MINUS_CONSTANT_COLOR, [gf]: s18.CONSTANT_ALPHA, [_f]: s18.ONE_MINUS_CONSTANT_ALPHA };
  function O(D, at, Y, K, ut, ct, Ot, _e, Le, te) {
    if (D === ni) {
      _ === true && (xt(s18.BLEND), _ = false);
      return;
    }
    if (_ === false && (it(s18.BLEND), _ = true), D !== Qu) {
      if (D !== m || te !== M) {
        if ((p !== Si || v !== Si) && (s18.blendEquation(s18.FUNC_ADD), p = Si, v = Si), te) switch (D) {
          case is:
            s18.blendFuncSeparate(s18.ONE, s18.ONE_MINUS_SRC_ALPHA, s18.ONE, s18.ONE_MINUS_SRC_ALPHA);
            break;
          case Rc:
            s18.blendFunc(s18.ONE, s18.ONE);
            break;
          case Cc:
            s18.blendFuncSeparate(s18.ZERO, s18.ONE_MINUS_SRC_COLOR, s18.ZERO, s18.ONE);
            break;
          case Pc:
            s18.blendFuncSeparate(s18.ZERO, s18.SRC_COLOR, s18.ZERO, s18.SRC_ALPHA);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", D);
            break;
        }
        else switch (D) {
          case is:
            s18.blendFuncSeparate(s18.SRC_ALPHA, s18.ONE_MINUS_SRC_ALPHA, s18.ONE, s18.ONE_MINUS_SRC_ALPHA);
            break;
          case Rc:
            s18.blendFunc(s18.SRC_ALPHA, s18.ONE);
            break;
          case Cc:
            s18.blendFuncSeparate(s18.ZERO, s18.ONE_MINUS_SRC_COLOR, s18.ZERO, s18.ONE);
            break;
          case Pc:
            s18.blendFunc(s18.ZERO, s18.SRC_COLOR);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", D);
            break;
        }
        w = null, x = null, P = null, E = null, T.set(0, 0, 0), C = 0, m = D, M = te;
      }
      return;
    }
    ut = ut || at, ct = ct || Y, Ot = Ot || K, (at !== p || ut !== v) && (s18.blendEquationSeparate(Wt[at], Wt[ut]), p = at, v = ut), (Y !== w || K !== x || ct !== P || Ot !== E) && (s18.blendFuncSeparate(fe[Y], fe[K], fe[ct], fe[Ot]), w = Y, x = K, P = ct, E = Ot), (_e.equals(T) === false || Le !== C) && (s18.blendColor(_e.r, _e.g, _e.b, Le), T.copy(_e), C = Le), m = D, M = false;
  }
  function tn(D, at) {
    D.side === $e ? xt(s18.CULL_FACE) : it(s18.CULL_FACE);
    let Y = D.side === Fe;
    at && (Y = !Y), qt(Y), D.blending === is && D.transparent === false ? O(ni) : O(D.blending, D.blendEquation, D.blendSrc, D.blendDst, D.blendEquationAlpha, D.blendSrcAlpha, D.blendDstAlpha, D.blendColor, D.blendAlpha, D.premultipliedAlpha), o.setFunc(D.depthFunc), o.setTest(D.depthTest), o.setMask(D.depthWrite), r.setMask(D.colorWrite);
    let K = D.stencilWrite;
    a.setTest(K), K && (a.setMask(D.stencilWriteMask), a.setFunc(D.stencilFunc, D.stencilRef, D.stencilFuncMask), a.setOp(D.stencilFail, D.stencilZFail, D.stencilZPass)), ce(D.polygonOffset, D.polygonOffsetFactor, D.polygonOffsetUnits), D.alphaToCoverage === true ? it(s18.SAMPLE_ALPHA_TO_COVERAGE) : xt(s18.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function qt(D) {
    y !== D && (D ? s18.frontFace(s18.CW) : s18.frontFace(s18.CCW), y = D);
  }
  function Yt(D) {
    D !== Ku ? (it(s18.CULL_FACE), D !== R && (D === Ac ? s18.cullFace(s18.BACK) : D === Ju ? s18.cullFace(s18.FRONT) : s18.cullFace(s18.FRONT_AND_BACK))) : xt(s18.CULL_FACE), R = D;
  }
  function Ct(D) {
    D !== z && (B && s18.lineWidth(D), z = D);
  }
  function ce(D, at, Y) {
    D ? (it(s18.POLYGON_OFFSET_FILL), (L !== at || k !== Y) && (s18.polygonOffset(at, Y), L = at, k = Y)) : xt(s18.POLYGON_OFFSET_FILL);
  }
  function Rt(D) {
    D ? it(s18.SCISSOR_TEST) : xt(s18.SCISSOR_TEST);
  }
  function A(D) {
    D === void 0 && (D = s18.TEXTURE0 + X - 1), tt !== D && (s18.activeTexture(D), tt = D);
  }
  function b(D, at, Y) {
    Y === void 0 && (tt === null ? Y = s18.TEXTURE0 + X - 1 : Y = tt);
    let K = ot[Y];
    K === void 0 && (K = { type: void 0, texture: void 0 }, ot[Y] = K), (K.type !== D || K.texture !== at) && (tt !== Y && (s18.activeTexture(Y), tt = Y), s18.bindTexture(D, at || ft[D]), K.type = D, K.texture = at);
  }
  function H() {
    let D = ot[tt];
    D !== void 0 && D.type !== void 0 && (s18.bindTexture(D.type, null), D.type = void 0, D.texture = void 0);
  }
  function j() {
    try {
      s18.compressedTexImage2D.apply(s18, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Q2() {
    try {
      s18.compressedTexImage3D.apply(s18, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function $2() {
    try {
      s18.texSubImage2D.apply(s18, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function wt() {
    try {
      s18.texSubImage3D.apply(s18, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function lt() {
    try {
      s18.compressedTexSubImage2D.apply(s18, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function dt() {
    try {
      s18.compressedTexSubImage3D.apply(s18, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function $t() {
    try {
      s18.texStorage2D.apply(s18, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function et() {
    try {
      s18.texStorage3D.apply(s18, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function pt() {
    try {
      s18.texImage2D.apply(s18, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Pt() {
    try {
      s18.texImage3D.apply(s18, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Dt(D) {
    Ht.equals(D) === false && (s18.scissor(D.x, D.y, D.z, D.w), Ht.copy(D));
  }
  function mt(D) {
    Z.equals(D) === false && (s18.viewport(D.x, D.y, D.z, D.w), Z.copy(D));
  }
  function Zt(D, at) {
    let Y = c.get(at);
    Y === void 0 && (Y = /* @__PURE__ */ new WeakMap(), c.set(at, Y));
    let K = Y.get(D);
    K === void 0 && (K = s18.getUniformBlockIndex(at, D.name), Y.set(D, K));
  }
  function Bt(D, at) {
    let K = c.get(at).get(D);
    l.get(at) !== K && (s18.uniformBlockBinding(at, K, D.__bindingPointIndex), l.set(at, K));
  }
  function ae() {
    s18.disable(s18.BLEND), s18.disable(s18.CULL_FACE), s18.disable(s18.DEPTH_TEST), s18.disable(s18.POLYGON_OFFSET_FILL), s18.disable(s18.SCISSOR_TEST), s18.disable(s18.STENCIL_TEST), s18.disable(s18.SAMPLE_ALPHA_TO_COVERAGE), s18.blendEquation(s18.FUNC_ADD), s18.blendFunc(s18.ONE, s18.ZERO), s18.blendFuncSeparate(s18.ONE, s18.ZERO, s18.ONE, s18.ZERO), s18.blendColor(0, 0, 0, 0), s18.colorMask(true, true, true, true), s18.clearColor(0, 0, 0, 0), s18.depthMask(true), s18.depthFunc(s18.LESS), o.setReversed(false), s18.clearDepth(1), s18.stencilMask(4294967295), s18.stencilFunc(s18.ALWAYS, 0, 4294967295), s18.stencilOp(s18.KEEP, s18.KEEP, s18.KEEP), s18.clearStencil(0), s18.cullFace(s18.BACK), s18.frontFace(s18.CCW), s18.polygonOffset(0, 0), s18.activeTexture(s18.TEXTURE0), s18.bindFramebuffer(s18.FRAMEBUFFER, null), s18.bindFramebuffer(s18.DRAW_FRAMEBUFFER, null), s18.bindFramebuffer(s18.READ_FRAMEBUFFER, null), s18.useProgram(null), s18.lineWidth(1), s18.scissor(0, 0, s18.canvas.width, s18.canvas.height), s18.viewport(0, 0, s18.canvas.width, s18.canvas.height), h = {}, tt = null, ot = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), d = [], g = null, _ = false, m = null, p = null, w = null, x = null, v = null, P = null, E = null, T = new bt(0, 0, 0), C = 0, M = false, y = null, R = null, z = null, L = null, k = null, Ht.set(0, 0, s18.canvas.width, s18.canvas.height), Z.set(0, 0, s18.canvas.width, s18.canvas.height), r.reset(), o.reset(), a.reset();
  }
  return { buffers: { color: r, depth: o, stencil: a }, enable: it, disable: xt, bindFramebuffer: _t, drawBuffers: It, useProgram: oe, setBlending: O, setMaterial: tn, setFlipSided: qt, setCullFace: Yt, setLineWidth: Ct, setPolygonOffset: ce, setScissorTest: Rt, activeTexture: A, bindTexture: b, unbindTexture: H, compressedTexImage2D: j, compressedTexImage3D: Q2, texImage2D: pt, texImage3D: Pt, updateUBOMapping: Zt, uniformBlockBinding: Bt, texStorage2D: $t, texStorage3D: et, texSubImage2D: $2, texSubImage3D: wt, compressedTexSubImage2D: lt, compressedTexSubImage3D: dt, scissor: Dt, viewport: mt, reset: ae };
}
function Rh(s18, t, e, n) {
  let i = q0(n);
  switch (e) {
    case $h:
      return s18 * t;
    case Kh:
      return s18 * t;
    case Jh:
      return s18 * t * 2;
    case Qh:
      return s18 * t / i.components * i.byteLength;
    case Wl:
      return s18 * t / i.components * i.byteLength;
    case tu:
      return s18 * t * 2 / i.components * i.byteLength;
    case Xl:
      return s18 * t * 2 / i.components * i.byteLength;
    case jh:
      return s18 * t * 3 / i.components * i.byteLength;
    case ke:
      return s18 * t * 4 / i.components * i.byteLength;
    case ql:
      return s18 * t * 4 / i.components * i.byteLength;
    case Hr:
    case Vr:
      return Math.floor((s18 + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case Gr:
    case Wr:
      return Math.floor((s18 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Oa:
    case Ba:
      return Math.max(s18, 16) * Math.max(t, 8) / 4;
    case Na:
    case za:
      return Math.max(s18, 8) * Math.max(t, 8) / 2;
    case ka:
    case Ha:
      return Math.floor((s18 + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case Va:
      return Math.floor((s18 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Ga:
      return Math.floor((s18 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Wa:
      return Math.floor((s18 + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case Xa:
      return Math.floor((s18 + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case qa:
      return Math.floor((s18 + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case Ya:
      return Math.floor((s18 + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case Za:
      return Math.floor((s18 + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case $a:
      return Math.floor((s18 + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case ja:
      return Math.floor((s18 + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case Ka:
      return Math.floor((s18 + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case Ja:
      return Math.floor((s18 + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case Qa:
      return Math.floor((s18 + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case tl:
      return Math.floor((s18 + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case el:
      return Math.floor((s18 + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case nl:
      return Math.floor((s18 + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case Xr:
    case il:
    case sl:
      return Math.ceil(s18 / 4) * Math.ceil(t / 4) * 16;
    case eu:
    case rl:
      return Math.ceil(s18 / 4) * Math.ceil(t / 4) * 8;
    case ol:
    case al:
      return Math.ceil(s18 / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${e} format.`);
}
function q0(s18) {
  switch (s18) {
    case Hn:
    case qh:
      return { byteLength: 1, components: 1 };
    case Zs:
    case Yh:
    case Di:
      return { byteLength: 2, components: 1 };
    case Vl:
    case Gl:
      return { byteLength: 2, components: 4 };
    case Ai:
    case Hl:
    case sn:
      return { byteLength: 4, components: 1 };
    case Zh:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${s18}.`);
}
function Y0(s18, t, e, n, i, r, o) {
  let a = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent), c = new At(), h = /* @__PURE__ */ new WeakMap(), u, f = /* @__PURE__ */ new WeakMap(), d = false;
  try {
    d = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(A, b) {
    return d ? new OffscreenCanvas(A, b) : $s("canvas");
  }
  function _(A, b, H) {
    let j = 1, Q2 = Rt(A);
    if ((Q2.width > H || Q2.height > H) && (j = H / Math.max(Q2.width, Q2.height)), j < 1) if (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && A instanceof ImageBitmap || typeof VideoFrame < "u" && A instanceof VideoFrame) {
      let $2 = Math.floor(j * Q2.width), wt = Math.floor(j * Q2.height);
      u === void 0 && (u = g($2, wt));
      let lt = b ? g($2, wt) : u;
      return lt.width = $2, lt.height = wt, lt.getContext("2d").drawImage(A, 0, 0, $2, wt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + Q2.width + "x" + Q2.height + ") to (" + $2 + "x" + wt + ")."), lt;
    } else return "data" in A && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + Q2.width + "x" + Q2.height + ")."), A;
    return A;
  }
  function m(A) {
    return A.generateMipmaps;
  }
  function p(A) {
    s18.generateMipmap(A);
  }
  function w(A) {
    return A.isWebGLCubeRenderTarget ? s18.TEXTURE_CUBE_MAP : A.isWebGL3DRenderTarget ? s18.TEXTURE_3D : A.isWebGLArrayRenderTarget || A.isCompressedArrayTexture ? s18.TEXTURE_2D_ARRAY : s18.TEXTURE_2D;
  }
  function x(A, b, H, j, Q2 = false) {
    if (A !== null) {
      if (s18[A] !== void 0) return s18[A];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + A + "'");
    }
    let $2 = b;
    if (b === s18.RED && (H === s18.FLOAT && ($2 = s18.R32F), H === s18.HALF_FLOAT && ($2 = s18.R16F), H === s18.UNSIGNED_BYTE && ($2 = s18.R8)), b === s18.RED_INTEGER && (H === s18.UNSIGNED_BYTE && ($2 = s18.R8UI), H === s18.UNSIGNED_SHORT && ($2 = s18.R16UI), H === s18.UNSIGNED_INT && ($2 = s18.R32UI), H === s18.BYTE && ($2 = s18.R8I), H === s18.SHORT && ($2 = s18.R16I), H === s18.INT && ($2 = s18.R32I)), b === s18.RG && (H === s18.FLOAT && ($2 = s18.RG32F), H === s18.HALF_FLOAT && ($2 = s18.RG16F), H === s18.UNSIGNED_BYTE && ($2 = s18.RG8)), b === s18.RG_INTEGER && (H === s18.UNSIGNED_BYTE && ($2 = s18.RG8UI), H === s18.UNSIGNED_SHORT && ($2 = s18.RG16UI), H === s18.UNSIGNED_INT && ($2 = s18.RG32UI), H === s18.BYTE && ($2 = s18.RG8I), H === s18.SHORT && ($2 = s18.RG16I), H === s18.INT && ($2 = s18.RG32I)), b === s18.RGB_INTEGER && (H === s18.UNSIGNED_BYTE && ($2 = s18.RGB8UI), H === s18.UNSIGNED_SHORT && ($2 = s18.RGB16UI), H === s18.UNSIGNED_INT && ($2 = s18.RGB32UI), H === s18.BYTE && ($2 = s18.RGB8I), H === s18.SHORT && ($2 = s18.RGB16I), H === s18.INT && ($2 = s18.RGB32I)), b === s18.RGBA_INTEGER && (H === s18.UNSIGNED_BYTE && ($2 = s18.RGBA8UI), H === s18.UNSIGNED_SHORT && ($2 = s18.RGBA16UI), H === s18.UNSIGNED_INT && ($2 = s18.RGBA32UI), H === s18.BYTE && ($2 = s18.RGBA8I), H === s18.SHORT && ($2 = s18.RGBA16I), H === s18.INT && ($2 = s18.RGBA32I)), b === s18.RGB && H === s18.UNSIGNED_INT_5_9_9_9_REV && ($2 = s18.RGB9_E5), b === s18.RGBA) {
      let wt = Q2 ? Ao : Nt.getTransfer(j);
      H === s18.FLOAT && ($2 = s18.RGBA32F), H === s18.HALF_FLOAT && ($2 = s18.RGBA16F), H === s18.UNSIGNED_BYTE && ($2 = wt === ne ? s18.SRGB8_ALPHA8 : s18.RGBA8), H === s18.UNSIGNED_SHORT_4_4_4_4 && ($2 = s18.RGBA4), H === s18.UNSIGNED_SHORT_5_5_5_1 && ($2 = s18.RGB5_A1);
    }
    return ($2 === s18.R16F || $2 === s18.R32F || $2 === s18.RG16F || $2 === s18.RG32F || $2 === s18.RGBA16F || $2 === s18.RGBA32F) && t.get("EXT_color_buffer_float"), $2;
  }
  function v(A, b) {
    let H;
    return A ? b === null || b === Ai || b === hs ? H = s18.DEPTH24_STENCIL8 : b === sn ? H = s18.DEPTH32F_STENCIL8 : b === Zs && (H = s18.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : b === null || b === Ai || b === hs ? H = s18.DEPTH_COMPONENT24 : b === sn ? H = s18.DEPTH_COMPONENT32F : b === Zs && (H = s18.DEPTH_COMPONENT16), H;
  }
  function P(A, b) {
    return m(A) === true || A.isFramebufferTexture && A.minFilter !== Ne && A.minFilter !== wn ? Math.log2(Math.max(b.width, b.height)) + 1 : A.mipmaps !== void 0 && A.mipmaps.length > 0 ? A.mipmaps.length : A.isCompressedTexture && Array.isArray(A.image) ? b.mipmaps.length : 1;
  }
  function E(A) {
    let b = A.target;
    b.removeEventListener("dispose", E), C(b), b.isVideoTexture && h.delete(b);
  }
  function T(A) {
    let b = A.target;
    b.removeEventListener("dispose", T), y(b);
  }
  function C(A) {
    let b = n.get(A);
    if (b.__webglInit === void 0) return;
    let H = A.source, j = f.get(H);
    if (j) {
      let Q2 = j[b.__cacheKey];
      Q2.usedTimes--, Q2.usedTimes === 0 && M(A), Object.keys(j).length === 0 && f.delete(H);
    }
    n.remove(A);
  }
  function M(A) {
    let b = n.get(A);
    s18.deleteTexture(b.__webglTexture);
    let H = A.source, j = f.get(H);
    delete j[b.__cacheKey], o.memory.textures--;
  }
  function y(A) {
    let b = n.get(A);
    if (A.depthTexture && (A.depthTexture.dispose(), n.remove(A.depthTexture)), A.isWebGLCubeRenderTarget) for (let j = 0; j < 6; j++) {
      if (Array.isArray(b.__webglFramebuffer[j])) for (let Q2 = 0; Q2 < b.__webglFramebuffer[j].length; Q2++) s18.deleteFramebuffer(b.__webglFramebuffer[j][Q2]);
      else s18.deleteFramebuffer(b.__webglFramebuffer[j]);
      b.__webglDepthbuffer && s18.deleteRenderbuffer(b.__webglDepthbuffer[j]);
    }
    else {
      if (Array.isArray(b.__webglFramebuffer)) for (let j = 0; j < b.__webglFramebuffer.length; j++) s18.deleteFramebuffer(b.__webglFramebuffer[j]);
      else s18.deleteFramebuffer(b.__webglFramebuffer);
      if (b.__webglDepthbuffer && s18.deleteRenderbuffer(b.__webglDepthbuffer), b.__webglMultisampledFramebuffer && s18.deleteFramebuffer(b.__webglMultisampledFramebuffer), b.__webglColorRenderbuffer) for (let j = 0; j < b.__webglColorRenderbuffer.length; j++) b.__webglColorRenderbuffer[j] && s18.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);
      b.__webglDepthRenderbuffer && s18.deleteRenderbuffer(b.__webglDepthRenderbuffer);
    }
    let H = A.textures;
    for (let j = 0, Q2 = H.length; j < Q2; j++) {
      let $2 = n.get(H[j]);
      $2.__webglTexture && (s18.deleteTexture($2.__webglTexture), o.memory.textures--), n.remove(H[j]);
    }
    n.remove(A);
  }
  let R = 0;
  function z() {
    R = 0;
  }
  function L() {
    let A = R;
    return A >= i.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + A + " texture units while this GPU supports only " + i.maxTextures), R += 1, A;
  }
  function k(A) {
    let b = [];
    return b.push(A.wrapS), b.push(A.wrapT), b.push(A.wrapR || 0), b.push(A.magFilter), b.push(A.minFilter), b.push(A.anisotropy), b.push(A.internalFormat), b.push(A.format), b.push(A.type), b.push(A.generateMipmaps), b.push(A.premultiplyAlpha), b.push(A.flipY), b.push(A.unpackAlignment), b.push(A.colorSpace), b.join();
  }
  function X(A, b) {
    let H = n.get(A);
    if (A.isVideoTexture && Ct(A), A.isRenderTargetTexture === false && A.version > 0 && H.__version !== A.version) {
      let j = A.image;
      if (j === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (j.complete === false) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        Z(H, A, b);
        return;
      }
    }
    e.bindTexture(s18.TEXTURE_2D, H.__webglTexture, s18.TEXTURE0 + b);
  }
  function B(A, b) {
    let H = n.get(A);
    if (A.version > 0 && H.__version !== A.version) {
      Z(H, A, b);
      return;
    }
    e.bindTexture(s18.TEXTURE_2D_ARRAY, H.__webglTexture, s18.TEXTURE0 + b);
  }
  function q(A, b) {
    let H = n.get(A);
    if (A.version > 0 && H.__version !== A.version) {
      Z(H, A, b);
      return;
    }
    e.bindTexture(s18.TEXTURE_3D, H.__webglTexture, s18.TEXTURE0 + b);
  }
  function V(A, b) {
    let H = n.get(A);
    if (A.version > 0 && H.__version !== A.version) {
      J(H, A, b);
      return;
    }
    e.bindTexture(s18.TEXTURE_CUBE_MAP, H.__webglTexture, s18.TEXTURE0 + b);
  }
  let tt = { [kn]: s18.REPEAT, [Sn]: s18.CLAMP_TO_EDGE, [Fa]: s18.MIRRORED_REPEAT }, ot = { [Ne]: s18.NEAREST, [Af]: s18.NEAREST_MIPMAP_NEAREST, [pr]: s18.NEAREST_MIPMAP_LINEAR, [wn]: s18.LINEAR, [qo]: s18.LINEAR_MIPMAP_NEAREST, [Ti]: s18.LINEAR_MIPMAP_LINEAR }, gt = { [Lf]: s18.NEVER, [zf]: s18.ALWAYS, [Df]: s18.LESS, [nu]: s18.LEQUAL, [Uf]: s18.EQUAL, [Of]: s18.GEQUAL, [Ff]: s18.GREATER, [Nf]: s18.NOTEQUAL };
  function Tt(A, b) {
    if (b.type === sn && t.has("OES_texture_float_linear") === false && (b.magFilter === wn || b.magFilter === qo || b.magFilter === pr || b.magFilter === Ti || b.minFilter === wn || b.minFilter === qo || b.minFilter === pr || b.minFilter === Ti) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), s18.texParameteri(A, s18.TEXTURE_WRAP_S, tt[b.wrapS]), s18.texParameteri(A, s18.TEXTURE_WRAP_T, tt[b.wrapT]), (A === s18.TEXTURE_3D || A === s18.TEXTURE_2D_ARRAY) && s18.texParameteri(A, s18.TEXTURE_WRAP_R, tt[b.wrapR]), s18.texParameteri(A, s18.TEXTURE_MAG_FILTER, ot[b.magFilter]), s18.texParameteri(A, s18.TEXTURE_MIN_FILTER, ot[b.minFilter]), b.compareFunction && (s18.texParameteri(A, s18.TEXTURE_COMPARE_MODE, s18.COMPARE_REF_TO_TEXTURE), s18.texParameteri(A, s18.TEXTURE_COMPARE_FUNC, gt[b.compareFunction])), t.has("EXT_texture_filter_anisotropic") === true) {
      if (b.magFilter === Ne || b.minFilter !== pr && b.minFilter !== Ti || b.type === sn && t.has("OES_texture_float_linear") === false) return;
      if (b.anisotropy > 1 || n.get(b).__currentAnisotropy) {
        let H = t.get("EXT_texture_filter_anisotropic");
        s18.texParameterf(A, H.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(b.anisotropy, i.getMaxAnisotropy())), n.get(b).__currentAnisotropy = b.anisotropy;
      }
    }
  }
  function Ht(A, b) {
    let H = false;
    A.__webglInit === void 0 && (A.__webglInit = true, b.addEventListener("dispose", E));
    let j = b.source, Q2 = f.get(j);
    Q2 === void 0 && (Q2 = {}, f.set(j, Q2));
    let $2 = k(b);
    if ($2 !== A.__cacheKey) {
      Q2[$2] === void 0 && (Q2[$2] = { texture: s18.createTexture(), usedTimes: 0 }, o.memory.textures++, H = true), Q2[$2].usedTimes++;
      let wt = Q2[A.__cacheKey];
      wt !== void 0 && (Q2[A.__cacheKey].usedTimes--, wt.usedTimes === 0 && M(b)), A.__cacheKey = $2, A.__webglTexture = Q2[$2].texture;
    }
    return H;
  }
  function Z(A, b, H) {
    let j = s18.TEXTURE_2D;
    (b.isDataArrayTexture || b.isCompressedArrayTexture) && (j = s18.TEXTURE_2D_ARRAY), b.isData3DTexture && (j = s18.TEXTURE_3D);
    let Q2 = Ht(A, b), $2 = b.source;
    e.bindTexture(j, A.__webglTexture, s18.TEXTURE0 + H);
    let wt = n.get($2);
    if ($2.version !== wt.__version || Q2 === true) {
      e.activeTexture(s18.TEXTURE0 + H);
      let lt = Nt.getPrimaries(Nt.workingColorSpace), dt = b.colorSpace === ei ? null : Nt.getPrimaries(b.colorSpace), $t = b.colorSpace === ei || lt === dt ? s18.NONE : s18.BROWSER_DEFAULT_WEBGL;
      s18.pixelStorei(s18.UNPACK_FLIP_Y_WEBGL, b.flipY), s18.pixelStorei(s18.UNPACK_PREMULTIPLY_ALPHA_WEBGL, b.premultiplyAlpha), s18.pixelStorei(s18.UNPACK_ALIGNMENT, b.unpackAlignment), s18.pixelStorei(s18.UNPACK_COLORSPACE_CONVERSION_WEBGL, $t);
      let et = _(b.image, false, i.maxTextureSize);
      et = ce(b, et);
      let pt = r.convert(b.format, b.colorSpace), Pt = r.convert(b.type), Dt = x(b.internalFormat, pt, Pt, b.colorSpace, b.isVideoTexture);
      Tt(j, b);
      let mt, Zt = b.mipmaps, Bt = b.isVideoTexture !== true, ae = wt.__version === void 0 || Q2 === true, D = $2.dataReady, at = P(b, et);
      if (b.isDepthTexture) Dt = v(b.format === us, b.type), ae && (Bt ? e.texStorage2D(s18.TEXTURE_2D, 1, Dt, et.width, et.height) : e.texImage2D(s18.TEXTURE_2D, 0, Dt, et.width, et.height, 0, pt, Pt, null));
      else if (b.isDataTexture) if (Zt.length > 0) {
        Bt && ae && e.texStorage2D(s18.TEXTURE_2D, at, Dt, Zt[0].width, Zt[0].height);
        for (let Y = 0, K = Zt.length; Y < K; Y++) mt = Zt[Y], Bt ? D && e.texSubImage2D(s18.TEXTURE_2D, Y, 0, 0, mt.width, mt.height, pt, Pt, mt.data) : e.texImage2D(s18.TEXTURE_2D, Y, Dt, mt.width, mt.height, 0, pt, Pt, mt.data);
        b.generateMipmaps = false;
      } else Bt ? (ae && e.texStorage2D(s18.TEXTURE_2D, at, Dt, et.width, et.height), D && e.texSubImage2D(s18.TEXTURE_2D, 0, 0, 0, et.width, et.height, pt, Pt, et.data)) : e.texImage2D(s18.TEXTURE_2D, 0, Dt, et.width, et.height, 0, pt, Pt, et.data);
      else if (b.isCompressedTexture) if (b.isCompressedArrayTexture) {
        Bt && ae && e.texStorage3D(s18.TEXTURE_2D_ARRAY, at, Dt, Zt[0].width, Zt[0].height, et.depth);
        for (let Y = 0, K = Zt.length; Y < K; Y++) if (mt = Zt[Y], b.format !== ke) if (pt !== null) if (Bt) {
          if (D) if (b.layerUpdates.size > 0) {
            let ut = Rh(mt.width, mt.height, b.format, b.type);
            for (let ct of b.layerUpdates) {
              let Ot = mt.data.subarray(ct * ut / mt.data.BYTES_PER_ELEMENT, (ct + 1) * ut / mt.data.BYTES_PER_ELEMENT);
              e.compressedTexSubImage3D(s18.TEXTURE_2D_ARRAY, Y, 0, 0, ct, mt.width, mt.height, 1, pt, Ot);
            }
            b.clearLayerUpdates();
          } else e.compressedTexSubImage3D(s18.TEXTURE_2D_ARRAY, Y, 0, 0, 0, mt.width, mt.height, et.depth, pt, mt.data);
        } else e.compressedTexImage3D(s18.TEXTURE_2D_ARRAY, Y, Dt, mt.width, mt.height, et.depth, 0, mt.data, 0, 0);
        else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else Bt ? D && e.texSubImage3D(s18.TEXTURE_2D_ARRAY, Y, 0, 0, 0, mt.width, mt.height, et.depth, pt, Pt, mt.data) : e.texImage3D(s18.TEXTURE_2D_ARRAY, Y, Dt, mt.width, mt.height, et.depth, 0, pt, Pt, mt.data);
      } else {
        Bt && ae && e.texStorage2D(s18.TEXTURE_2D, at, Dt, Zt[0].width, Zt[0].height);
        for (let Y = 0, K = Zt.length; Y < K; Y++) mt = Zt[Y], b.format !== ke ? pt !== null ? Bt ? D && e.compressedTexSubImage2D(s18.TEXTURE_2D, Y, 0, 0, mt.width, mt.height, pt, mt.data) : e.compressedTexImage2D(s18.TEXTURE_2D, Y, Dt, mt.width, mt.height, 0, mt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Bt ? D && e.texSubImage2D(s18.TEXTURE_2D, Y, 0, 0, mt.width, mt.height, pt, Pt, mt.data) : e.texImage2D(s18.TEXTURE_2D, Y, Dt, mt.width, mt.height, 0, pt, Pt, mt.data);
      }
      else if (b.isDataArrayTexture) if (Bt) {
        if (ae && e.texStorage3D(s18.TEXTURE_2D_ARRAY, at, Dt, et.width, et.height, et.depth), D) if (b.layerUpdates.size > 0) {
          let Y = Rh(et.width, et.height, b.format, b.type);
          for (let K of b.layerUpdates) {
            let ut = et.data.subarray(K * Y / et.data.BYTES_PER_ELEMENT, (K + 1) * Y / et.data.BYTES_PER_ELEMENT);
            e.texSubImage3D(s18.TEXTURE_2D_ARRAY, 0, 0, 0, K, et.width, et.height, 1, pt, Pt, ut);
          }
          b.clearLayerUpdates();
        } else e.texSubImage3D(s18.TEXTURE_2D_ARRAY, 0, 0, 0, 0, et.width, et.height, et.depth, pt, Pt, et.data);
      } else e.texImage3D(s18.TEXTURE_2D_ARRAY, 0, Dt, et.width, et.height, et.depth, 0, pt, Pt, et.data);
      else if (b.isData3DTexture) Bt ? (ae && e.texStorage3D(s18.TEXTURE_3D, at, Dt, et.width, et.height, et.depth), D && e.texSubImage3D(s18.TEXTURE_3D, 0, 0, 0, 0, et.width, et.height, et.depth, pt, Pt, et.data)) : e.texImage3D(s18.TEXTURE_3D, 0, Dt, et.width, et.height, et.depth, 0, pt, Pt, et.data);
      else if (b.isFramebufferTexture) {
        if (ae) if (Bt) e.texStorage2D(s18.TEXTURE_2D, at, Dt, et.width, et.height);
        else {
          let Y = et.width, K = et.height;
          for (let ut = 0; ut < at; ut++) e.texImage2D(s18.TEXTURE_2D, ut, Dt, Y, K, 0, pt, Pt, null), Y >>= 1, K >>= 1;
        }
      } else if (Zt.length > 0) {
        if (Bt && ae) {
          let Y = Rt(Zt[0]);
          e.texStorage2D(s18.TEXTURE_2D, at, Dt, Y.width, Y.height);
        }
        for (let Y = 0, K = Zt.length; Y < K; Y++) mt = Zt[Y], Bt ? D && e.texSubImage2D(s18.TEXTURE_2D, Y, 0, 0, pt, Pt, mt) : e.texImage2D(s18.TEXTURE_2D, Y, Dt, pt, Pt, mt);
        b.generateMipmaps = false;
      } else if (Bt) {
        if (ae) {
          let Y = Rt(et);
          e.texStorage2D(s18.TEXTURE_2D, at, Dt, Y.width, Y.height);
        }
        D && e.texSubImage2D(s18.TEXTURE_2D, 0, 0, 0, pt, Pt, et);
      } else e.texImage2D(s18.TEXTURE_2D, 0, Dt, pt, Pt, et);
      m(b) && p(j), wt.__version = $2.version, b.onUpdate && b.onUpdate(b);
    }
    A.__version = b.version;
  }
  function J(A, b, H) {
    if (b.image.length !== 6) return;
    let j = Ht(A, b), Q2 = b.source;
    e.bindTexture(s18.TEXTURE_CUBE_MAP, A.__webglTexture, s18.TEXTURE0 + H);
    let $2 = n.get(Q2);
    if (Q2.version !== $2.__version || j === true) {
      e.activeTexture(s18.TEXTURE0 + H);
      let wt = Nt.getPrimaries(Nt.workingColorSpace), lt = b.colorSpace === ei ? null : Nt.getPrimaries(b.colorSpace), dt = b.colorSpace === ei || wt === lt ? s18.NONE : s18.BROWSER_DEFAULT_WEBGL;
      s18.pixelStorei(s18.UNPACK_FLIP_Y_WEBGL, b.flipY), s18.pixelStorei(s18.UNPACK_PREMULTIPLY_ALPHA_WEBGL, b.premultiplyAlpha), s18.pixelStorei(s18.UNPACK_ALIGNMENT, b.unpackAlignment), s18.pixelStorei(s18.UNPACK_COLORSPACE_CONVERSION_WEBGL, dt);
      let $t = b.isCompressedTexture || b.image[0].isCompressedTexture, et = b.image[0] && b.image[0].isDataTexture, pt = [];
      for (let K = 0; K < 6; K++) !$t && !et ? pt[K] = _(b.image[K], true, i.maxCubemapSize) : pt[K] = et ? b.image[K].image : b.image[K], pt[K] = ce(b, pt[K]);
      let Pt = pt[0], Dt = r.convert(b.format, b.colorSpace), mt = r.convert(b.type), Zt = x(b.internalFormat, Dt, mt, b.colorSpace), Bt = b.isVideoTexture !== true, ae = $2.__version === void 0 || j === true, D = Q2.dataReady, at = P(b, Pt);
      Tt(s18.TEXTURE_CUBE_MAP, b);
      let Y;
      if ($t) {
        Bt && ae && e.texStorage2D(s18.TEXTURE_CUBE_MAP, at, Zt, Pt.width, Pt.height);
        for (let K = 0; K < 6; K++) {
          Y = pt[K].mipmaps;
          for (let ut = 0; ut < Y.length; ut++) {
            let ct = Y[ut];
            b.format !== ke ? Dt !== null ? Bt ? D && e.compressedTexSubImage2D(s18.TEXTURE_CUBE_MAP_POSITIVE_X + K, ut, 0, 0, ct.width, ct.height, Dt, ct.data) : e.compressedTexImage2D(s18.TEXTURE_CUBE_MAP_POSITIVE_X + K, ut, Zt, ct.width, ct.height, 0, ct.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Bt ? D && e.texSubImage2D(s18.TEXTURE_CUBE_MAP_POSITIVE_X + K, ut, 0, 0, ct.width, ct.height, Dt, mt, ct.data) : e.texImage2D(s18.TEXTURE_CUBE_MAP_POSITIVE_X + K, ut, Zt, ct.width, ct.height, 0, Dt, mt, ct.data);
          }
        }
      } else {
        if (Y = b.mipmaps, Bt && ae) {
          Y.length > 0 && at++;
          let K = Rt(pt[0]);
          e.texStorage2D(s18.TEXTURE_CUBE_MAP, at, Zt, K.width, K.height);
        }
        for (let K = 0; K < 6; K++) if (et) {
          Bt ? D && e.texSubImage2D(s18.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, 0, 0, pt[K].width, pt[K].height, Dt, mt, pt[K].data) : e.texImage2D(s18.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, Zt, pt[K].width, pt[K].height, 0, Dt, mt, pt[K].data);
          for (let ut = 0; ut < Y.length; ut++) {
            let Ot = Y[ut].image[K].image;
            Bt ? D && e.texSubImage2D(s18.TEXTURE_CUBE_MAP_POSITIVE_X + K, ut + 1, 0, 0, Ot.width, Ot.height, Dt, mt, Ot.data) : e.texImage2D(s18.TEXTURE_CUBE_MAP_POSITIVE_X + K, ut + 1, Zt, Ot.width, Ot.height, 0, Dt, mt, Ot.data);
          }
        } else {
          Bt ? D && e.texSubImage2D(s18.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, 0, 0, Dt, mt, pt[K]) : e.texImage2D(s18.TEXTURE_CUBE_MAP_POSITIVE_X + K, 0, Zt, Dt, mt, pt[K]);
          for (let ut = 0; ut < Y.length; ut++) {
            let ct = Y[ut];
            Bt ? D && e.texSubImage2D(s18.TEXTURE_CUBE_MAP_POSITIVE_X + K, ut + 1, 0, 0, Dt, mt, ct.image[K]) : e.texImage2D(s18.TEXTURE_CUBE_MAP_POSITIVE_X + K, ut + 1, Zt, Dt, mt, ct.image[K]);
          }
        }
      }
      m(b) && p(s18.TEXTURE_CUBE_MAP), $2.__version = Q2.version, b.onUpdate && b.onUpdate(b);
    }
    A.__version = b.version;
  }
  function ft(A, b, H, j, Q2, $2) {
    let wt = r.convert(H.format, H.colorSpace), lt = r.convert(H.type), dt = x(H.internalFormat, wt, lt, H.colorSpace), $t = n.get(b), et = n.get(H);
    if (et.__renderTarget = b, !$t.__hasExternalTextures) {
      let pt = Math.max(1, b.width >> $2), Pt = Math.max(1, b.height >> $2);
      Q2 === s18.TEXTURE_3D || Q2 === s18.TEXTURE_2D_ARRAY ? e.texImage3D(Q2, $2, dt, pt, Pt, b.depth, 0, wt, lt, null) : e.texImage2D(Q2, $2, dt, pt, Pt, 0, wt, lt, null);
    }
    e.bindFramebuffer(s18.FRAMEBUFFER, A), Yt(b) ? a.framebufferTexture2DMultisampleEXT(s18.FRAMEBUFFER, j, Q2, et.__webglTexture, 0, qt(b)) : (Q2 === s18.TEXTURE_2D || Q2 >= s18.TEXTURE_CUBE_MAP_POSITIVE_X && Q2 <= s18.TEXTURE_CUBE_MAP_NEGATIVE_Z) && s18.framebufferTexture2D(s18.FRAMEBUFFER, j, Q2, et.__webglTexture, $2), e.bindFramebuffer(s18.FRAMEBUFFER, null);
  }
  function it(A, b, H) {
    if (s18.bindRenderbuffer(s18.RENDERBUFFER, A), b.depthBuffer) {
      let j = b.depthTexture, Q2 = j && j.isDepthTexture ? j.type : null, $2 = v(b.stencilBuffer, Q2), wt = b.stencilBuffer ? s18.DEPTH_STENCIL_ATTACHMENT : s18.DEPTH_ATTACHMENT, lt = qt(b);
      Yt(b) ? a.renderbufferStorageMultisampleEXT(s18.RENDERBUFFER, lt, $2, b.width, b.height) : H ? s18.renderbufferStorageMultisample(s18.RENDERBUFFER, lt, $2, b.width, b.height) : s18.renderbufferStorage(s18.RENDERBUFFER, $2, b.width, b.height), s18.framebufferRenderbuffer(s18.FRAMEBUFFER, wt, s18.RENDERBUFFER, A);
    } else {
      let j = b.textures;
      for (let Q2 = 0; Q2 < j.length; Q2++) {
        let $2 = j[Q2], wt = r.convert($2.format, $2.colorSpace), lt = r.convert($2.type), dt = x($2.internalFormat, wt, lt, $2.colorSpace), $t = qt(b);
        H && Yt(b) === false ? s18.renderbufferStorageMultisample(s18.RENDERBUFFER, $t, dt, b.width, b.height) : Yt(b) ? a.renderbufferStorageMultisampleEXT(s18.RENDERBUFFER, $t, dt, b.width, b.height) : s18.renderbufferStorage(s18.RENDERBUFFER, dt, b.width, b.height);
      }
    }
    s18.bindRenderbuffer(s18.RENDERBUFFER, null);
  }
  function xt(A, b) {
    if (b && b.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(s18.FRAMEBUFFER, A), !(b.depthTexture && b.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    let j = n.get(b.depthTexture);
    j.__renderTarget = b, (!j.__webglTexture || b.depthTexture.image.width !== b.width || b.depthTexture.image.height !== b.height) && (b.depthTexture.image.width = b.width, b.depthTexture.image.height = b.height, b.depthTexture.needsUpdate = true), X(b.depthTexture, 0);
    let Q2 = j.__webglTexture, $2 = qt(b);
    if (b.depthTexture.format === ss) Yt(b) ? a.framebufferTexture2DMultisampleEXT(s18.FRAMEBUFFER, s18.DEPTH_ATTACHMENT, s18.TEXTURE_2D, Q2, 0, $2) : s18.framebufferTexture2D(s18.FRAMEBUFFER, s18.DEPTH_ATTACHMENT, s18.TEXTURE_2D, Q2, 0);
    else if (b.depthTexture.format === us) Yt(b) ? a.framebufferTexture2DMultisampleEXT(s18.FRAMEBUFFER, s18.DEPTH_STENCIL_ATTACHMENT, s18.TEXTURE_2D, Q2, 0, $2) : s18.framebufferTexture2D(s18.FRAMEBUFFER, s18.DEPTH_STENCIL_ATTACHMENT, s18.TEXTURE_2D, Q2, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function _t(A) {
    let b = n.get(A), H = A.isWebGLCubeRenderTarget === true;
    if (b.__boundDepthTexture !== A.depthTexture) {
      let j = A.depthTexture;
      if (b.__depthDisposeCallback && b.__depthDisposeCallback(), j) {
        let Q2 = () => {
          delete b.__boundDepthTexture, delete b.__depthDisposeCallback, j.removeEventListener("dispose", Q2);
        };
        j.addEventListener("dispose", Q2), b.__depthDisposeCallback = Q2;
      }
      b.__boundDepthTexture = j;
    }
    if (A.depthTexture && !b.__autoAllocateDepthBuffer) {
      if (H) throw new Error("target.depthTexture not supported in Cube render targets");
      xt(b.__webglFramebuffer, A);
    } else if (H) {
      b.__webglDepthbuffer = [];
      for (let j = 0; j < 6; j++) if (e.bindFramebuffer(s18.FRAMEBUFFER, b.__webglFramebuffer[j]), b.__webglDepthbuffer[j] === void 0) b.__webglDepthbuffer[j] = s18.createRenderbuffer(), it(b.__webglDepthbuffer[j], A, false);
      else {
        let Q2 = A.stencilBuffer ? s18.DEPTH_STENCIL_ATTACHMENT : s18.DEPTH_ATTACHMENT, $2 = b.__webglDepthbuffer[j];
        s18.bindRenderbuffer(s18.RENDERBUFFER, $2), s18.framebufferRenderbuffer(s18.FRAMEBUFFER, Q2, s18.RENDERBUFFER, $2);
      }
    } else if (e.bindFramebuffer(s18.FRAMEBUFFER, b.__webglFramebuffer), b.__webglDepthbuffer === void 0) b.__webglDepthbuffer = s18.createRenderbuffer(), it(b.__webglDepthbuffer, A, false);
    else {
      let j = A.stencilBuffer ? s18.DEPTH_STENCIL_ATTACHMENT : s18.DEPTH_ATTACHMENT, Q2 = b.__webglDepthbuffer;
      s18.bindRenderbuffer(s18.RENDERBUFFER, Q2), s18.framebufferRenderbuffer(s18.FRAMEBUFFER, j, s18.RENDERBUFFER, Q2);
    }
    e.bindFramebuffer(s18.FRAMEBUFFER, null);
  }
  function It(A, b, H) {
    let j = n.get(A);
    b !== void 0 && ft(j.__webglFramebuffer, A, A.texture, s18.COLOR_ATTACHMENT0, s18.TEXTURE_2D, 0), H !== void 0 && _t(A);
  }
  function oe(A) {
    let b = A.texture, H = n.get(A), j = n.get(b);
    A.addEventListener("dispose", T);
    let Q2 = A.textures, $2 = A.isWebGLCubeRenderTarget === true, wt = Q2.length > 1;
    if (wt || (j.__webglTexture === void 0 && (j.__webglTexture = s18.createTexture()), j.__version = b.version, o.memory.textures++), $2) {
      H.__webglFramebuffer = [];
      for (let lt = 0; lt < 6; lt++) if (b.mipmaps && b.mipmaps.length > 0) {
        H.__webglFramebuffer[lt] = [];
        for (let dt = 0; dt < b.mipmaps.length; dt++) H.__webglFramebuffer[lt][dt] = s18.createFramebuffer();
      } else H.__webglFramebuffer[lt] = s18.createFramebuffer();
    } else {
      if (b.mipmaps && b.mipmaps.length > 0) {
        H.__webglFramebuffer = [];
        for (let lt = 0; lt < b.mipmaps.length; lt++) H.__webglFramebuffer[lt] = s18.createFramebuffer();
      } else H.__webglFramebuffer = s18.createFramebuffer();
      if (wt) for (let lt = 0, dt = Q2.length; lt < dt; lt++) {
        let $t = n.get(Q2[lt]);
        $t.__webglTexture === void 0 && ($t.__webglTexture = s18.createTexture(), o.memory.textures++);
      }
      if (A.samples > 0 && Yt(A) === false) {
        H.__webglMultisampledFramebuffer = s18.createFramebuffer(), H.__webglColorRenderbuffer = [], e.bindFramebuffer(s18.FRAMEBUFFER, H.__webglMultisampledFramebuffer);
        for (let lt = 0; lt < Q2.length; lt++) {
          let dt = Q2[lt];
          H.__webglColorRenderbuffer[lt] = s18.createRenderbuffer(), s18.bindRenderbuffer(s18.RENDERBUFFER, H.__webglColorRenderbuffer[lt]);
          let $t = r.convert(dt.format, dt.colorSpace), et = r.convert(dt.type), pt = x(dt.internalFormat, $t, et, dt.colorSpace, A.isXRRenderTarget === true), Pt = qt(A);
          s18.renderbufferStorageMultisample(s18.RENDERBUFFER, Pt, pt, A.width, A.height), s18.framebufferRenderbuffer(s18.FRAMEBUFFER, s18.COLOR_ATTACHMENT0 + lt, s18.RENDERBUFFER, H.__webglColorRenderbuffer[lt]);
        }
        s18.bindRenderbuffer(s18.RENDERBUFFER, null), A.depthBuffer && (H.__webglDepthRenderbuffer = s18.createRenderbuffer(), it(H.__webglDepthRenderbuffer, A, true)), e.bindFramebuffer(s18.FRAMEBUFFER, null);
      }
    }
    if ($2) {
      e.bindTexture(s18.TEXTURE_CUBE_MAP, j.__webglTexture), Tt(s18.TEXTURE_CUBE_MAP, b);
      for (let lt = 0; lt < 6; lt++) if (b.mipmaps && b.mipmaps.length > 0) for (let dt = 0; dt < b.mipmaps.length; dt++) ft(H.__webglFramebuffer[lt][dt], A, b, s18.COLOR_ATTACHMENT0, s18.TEXTURE_CUBE_MAP_POSITIVE_X + lt, dt);
      else ft(H.__webglFramebuffer[lt], A, b, s18.COLOR_ATTACHMENT0, s18.TEXTURE_CUBE_MAP_POSITIVE_X + lt, 0);
      m(b) && p(s18.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (wt) {
      for (let lt = 0, dt = Q2.length; lt < dt; lt++) {
        let $t = Q2[lt], et = n.get($t);
        e.bindTexture(s18.TEXTURE_2D, et.__webglTexture), Tt(s18.TEXTURE_2D, $t), ft(H.__webglFramebuffer, A, $t, s18.COLOR_ATTACHMENT0 + lt, s18.TEXTURE_2D, 0), m($t) && p(s18.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let lt = s18.TEXTURE_2D;
      if ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) && (lt = A.isWebGL3DRenderTarget ? s18.TEXTURE_3D : s18.TEXTURE_2D_ARRAY), e.bindTexture(lt, j.__webglTexture), Tt(lt, b), b.mipmaps && b.mipmaps.length > 0) for (let dt = 0; dt < b.mipmaps.length; dt++) ft(H.__webglFramebuffer[dt], A, b, s18.COLOR_ATTACHMENT0, lt, dt);
      else ft(H.__webglFramebuffer, A, b, s18.COLOR_ATTACHMENT0, lt, 0);
      m(b) && p(lt), e.unbindTexture();
    }
    A.depthBuffer && _t(A);
  }
  function Wt(A) {
    let b = A.textures;
    for (let H = 0, j = b.length; H < j; H++) {
      let Q2 = b[H];
      if (m(Q2)) {
        let $2 = w(A), wt = n.get(Q2).__webglTexture;
        e.bindTexture($2, wt), p($2), e.unbindTexture();
      }
    }
  }
  let fe = [], O = [];
  function tn(A) {
    if (A.samples > 0) {
      if (Yt(A) === false) {
        let b = A.textures, H = A.width, j = A.height, Q2 = s18.COLOR_BUFFER_BIT, $2 = A.stencilBuffer ? s18.DEPTH_STENCIL_ATTACHMENT : s18.DEPTH_ATTACHMENT, wt = n.get(A), lt = b.length > 1;
        if (lt) for (let dt = 0; dt < b.length; dt++) e.bindFramebuffer(s18.FRAMEBUFFER, wt.__webglMultisampledFramebuffer), s18.framebufferRenderbuffer(s18.FRAMEBUFFER, s18.COLOR_ATTACHMENT0 + dt, s18.RENDERBUFFER, null), e.bindFramebuffer(s18.FRAMEBUFFER, wt.__webglFramebuffer), s18.framebufferTexture2D(s18.DRAW_FRAMEBUFFER, s18.COLOR_ATTACHMENT0 + dt, s18.TEXTURE_2D, null, 0);
        e.bindFramebuffer(s18.READ_FRAMEBUFFER, wt.__webglMultisampledFramebuffer), e.bindFramebuffer(s18.DRAW_FRAMEBUFFER, wt.__webglFramebuffer);
        for (let dt = 0; dt < b.length; dt++) {
          if (A.resolveDepthBuffer && (A.depthBuffer && (Q2 |= s18.DEPTH_BUFFER_BIT), A.stencilBuffer && A.resolveStencilBuffer && (Q2 |= s18.STENCIL_BUFFER_BIT)), lt) {
            s18.framebufferRenderbuffer(s18.READ_FRAMEBUFFER, s18.COLOR_ATTACHMENT0, s18.RENDERBUFFER, wt.__webglColorRenderbuffer[dt]);
            let $t = n.get(b[dt]).__webglTexture;
            s18.framebufferTexture2D(s18.DRAW_FRAMEBUFFER, s18.COLOR_ATTACHMENT0, s18.TEXTURE_2D, $t, 0);
          }
          s18.blitFramebuffer(0, 0, H, j, 0, 0, H, j, Q2, s18.NEAREST), l === true && (fe.length = 0, O.length = 0, fe.push(s18.COLOR_ATTACHMENT0 + dt), A.depthBuffer && A.resolveDepthBuffer === false && (fe.push($2), O.push($2), s18.invalidateFramebuffer(s18.DRAW_FRAMEBUFFER, O)), s18.invalidateFramebuffer(s18.READ_FRAMEBUFFER, fe));
        }
        if (e.bindFramebuffer(s18.READ_FRAMEBUFFER, null), e.bindFramebuffer(s18.DRAW_FRAMEBUFFER, null), lt) for (let dt = 0; dt < b.length; dt++) {
          e.bindFramebuffer(s18.FRAMEBUFFER, wt.__webglMultisampledFramebuffer), s18.framebufferRenderbuffer(s18.FRAMEBUFFER, s18.COLOR_ATTACHMENT0 + dt, s18.RENDERBUFFER, wt.__webglColorRenderbuffer[dt]);
          let $t = n.get(b[dt]).__webglTexture;
          e.bindFramebuffer(s18.FRAMEBUFFER, wt.__webglFramebuffer), s18.framebufferTexture2D(s18.DRAW_FRAMEBUFFER, s18.COLOR_ATTACHMENT0 + dt, s18.TEXTURE_2D, $t, 0);
        }
        e.bindFramebuffer(s18.DRAW_FRAMEBUFFER, wt.__webglMultisampledFramebuffer);
      } else if (A.depthBuffer && A.resolveDepthBuffer === false && l) {
        let b = A.stencilBuffer ? s18.DEPTH_STENCIL_ATTACHMENT : s18.DEPTH_ATTACHMENT;
        s18.invalidateFramebuffer(s18.DRAW_FRAMEBUFFER, [b]);
      }
    }
  }
  function qt(A) {
    return Math.min(i.maxSamples, A.samples);
  }
  function Yt(A) {
    let b = n.get(A);
    return A.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === true && b.__useRenderToTexture !== false;
  }
  function Ct(A) {
    let b = o.render.frame;
    h.get(A) !== b && (h.set(A, b), A.update());
  }
  function ce(A, b) {
    let H = A.colorSpace, j = A.format, Q2 = A.type;
    return A.isCompressedTexture === true || A.isVideoTexture === true || H !== fi && H !== ei && (Nt.getTransfer(H) === ne ? (j !== ke || Q2 !== Hn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", H)), b;
  }
  function Rt(A) {
    return typeof HTMLImageElement < "u" && A instanceof HTMLImageElement ? (c.width = A.naturalWidth || A.width, c.height = A.naturalHeight || A.height) : typeof VideoFrame < "u" && A instanceof VideoFrame ? (c.width = A.displayWidth, c.height = A.displayHeight) : (c.width = A.width, c.height = A.height), c;
  }
  this.allocateTextureUnit = L, this.resetTextureUnits = z, this.setTexture2D = X, this.setTexture2DArray = B, this.setTexture3D = q, this.setTextureCube = V, this.rebindTextures = It, this.setupRenderTarget = oe, this.updateRenderTargetMipmap = Wt, this.updateMultisampleRenderTarget = tn, this.setupDepthRenderbuffer = _t, this.setupFrameBufferTexture = ft, this.useMultisampledRTT = Yt;
}
function Z0(s18, t) {
  function e(n, i = ei) {
    let r, o = Nt.getTransfer(i);
    if (n === Hn) return s18.UNSIGNED_BYTE;
    if (n === Vl) return s18.UNSIGNED_SHORT_4_4_4_4;
    if (n === Gl) return s18.UNSIGNED_SHORT_5_5_5_1;
    if (n === Zh) return s18.UNSIGNED_INT_5_9_9_9_REV;
    if (n === qh) return s18.BYTE;
    if (n === Yh) return s18.SHORT;
    if (n === Zs) return s18.UNSIGNED_SHORT;
    if (n === Hl) return s18.INT;
    if (n === Ai) return s18.UNSIGNED_INT;
    if (n === sn) return s18.FLOAT;
    if (n === Di) return s18.HALF_FLOAT;
    if (n === $h) return s18.ALPHA;
    if (n === jh) return s18.RGB;
    if (n === ke) return s18.RGBA;
    if (n === Kh) return s18.LUMINANCE;
    if (n === Jh) return s18.LUMINANCE_ALPHA;
    if (n === ss) return s18.DEPTH_COMPONENT;
    if (n === us) return s18.DEPTH_STENCIL;
    if (n === Qh) return s18.RED;
    if (n === Wl) return s18.RED_INTEGER;
    if (n === tu) return s18.RG;
    if (n === Xl) return s18.RG_INTEGER;
    if (n === ql) return s18.RGBA_INTEGER;
    if (n === Hr || n === Vr || n === Gr || n === Wr) if (o === ne) if (r = t.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
      if (n === Hr) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (n === Vr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (n === Gr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (n === Wr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (r = t.get("WEBGL_compressed_texture_s3tc"), r !== null) {
      if (n === Hr) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (n === Vr) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (n === Gr) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (n === Wr) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (n === Na || n === Oa || n === za || n === Ba) if (r = t.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
      if (n === Na) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (n === Oa) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (n === za) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (n === Ba) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (n === ka || n === Ha || n === Va) if (r = t.get("WEBGL_compressed_texture_etc"), r !== null) {
      if (n === ka || n === Ha) return o === ne ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
      if (n === Va) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
    } else return null;
    if (n === Ga || n === Wa || n === Xa || n === qa || n === Ya || n === Za || n === $a || n === ja || n === Ka || n === Ja || n === Qa || n === tl || n === el || n === nl) if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
      if (n === Ga) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (n === Wa) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (n === Xa) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (n === qa) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (n === Ya) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (n === Za) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (n === $a) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (n === ja) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (n === Ka) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (n === Ja) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (n === Qa) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (n === tl) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (n === el) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (n === nl) return o === ne ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (n === Xr || n === il || n === sl) if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
      if (n === Xr) return o === ne ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (n === il) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (n === sl) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (n === eu || n === rl || n === ol || n === al) if (r = t.get("EXT_texture_compression_rgtc"), r !== null) {
      if (n === Xr) return r.COMPRESSED_RED_RGTC1_EXT;
      if (n === rl) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (n === ol) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (n === al) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return n === hs ? s18.UNSIGNED_INT_24_8 : s18[n] !== void 0 ? s18[n] : null;
  }
  return { convert: e };
}
var bl = class extends xe {
  constructor(t = []) {
    super(), this.isArrayCamera = true, this.cameras = t;
  }
};
var Me = class extends de {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
};
var $0 = { type: "move" };
var qs = class {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new Me(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Me(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new I(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new I()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new Me(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new I(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new I()), this._grip;
  }
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this;
  }
  connect(t) {
    if (t && t.hand) {
      let e = this._hand;
      if (e) for (let n of t.hand.values()) this._getHandJoint(e, n);
    }
    return this.dispatchEvent({ type: "connected", data: t }), this;
  }
  disconnect(t) {
    return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false), this._hand !== null && (this._hand.visible = false), this;
  }
  update(t, e, n) {
    let i = null, r = null, o = null, a = this._targetRay, l = this._grip, c = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (c && t.hand) {
        o = true;
        for (let _ of t.hand.values()) {
          let m = e.getJointPose(_, n), p = this._getHandJoint(c, _);
          m !== null && (p.matrix.fromArray(m.transform.matrix), p.matrix.decompose(p.position, p.rotation, p.scale), p.matrixWorldNeedsUpdate = true, p.jointRadius = m.radius), p.visible = m !== null;
        }
        let h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], f = h.position.distanceTo(u.position), d = 0.02, g = 5e-3;
        c.inputState.pinching && f > d + g ? (c.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: t.handedness, target: this })) : !c.inputState.pinching && f <= d - g && (c.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: t.handedness, target: this }));
      } else l !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = true, r.linearVelocity ? (l.hasLinearVelocity = true, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = false, r.angularVelocity ? (l.hasAngularVelocity = true, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = false));
      a !== null && (i = e.getPose(t.targetRaySpace, n), i === null && r !== null && (i = r), i !== null && (a.matrix.fromArray(i.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = true, i.linearVelocity ? (a.hasLinearVelocity = true, a.linearVelocity.copy(i.linearVelocity)) : a.hasLinearVelocity = false, i.angularVelocity ? (a.hasAngularVelocity = true, a.angularVelocity.copy(i.angularVelocity)) : a.hasAngularVelocity = false, this.dispatchEvent($0)));
    }
    return a !== null && (a.visible = i !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = o !== null), this;
  }
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      let n = new Me();
      n.matrixAutoUpdate = false, n.visible = false, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
};
var j0 = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`;
var K0 = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
var Sl = class {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, n) {
    if (this.texture === null) {
      let i = new Ie(), r = t.properties.get(i);
      r.__webglTexture = e.texture, (e.depthNear != n.depthNear || e.depthFar != n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = i;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      let e = t.cameras[0].viewport, n = new on({ vertexShader: j0, fragmentShader: K0, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: e.z }, depthHeight: { value: e.w } } });
      this.mesh = new Lt(new Ke(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
};
var wl = class extends Vn {
  constructor(t, e) {
    super();
    let n = this, i = null, r = 1, o = null, a = "local-floor", l = 1, c = null, h = null, u = null, f = null, d = null, g = null, _ = new Sl(), m = e.getContextAttributes(), p = null, w = null, x = [], v = [], P = new At(), E = null, T = new xe();
    T.viewport = new Vt();
    let C = new xe();
    C.viewport = new Vt();
    let M = [T, C], y = new bl(), R = null, z = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(Z) {
      let J = x[Z];
      return J === void 0 && (J = new qs(), x[Z] = J), J.getTargetRaySpace();
    }, this.getControllerGrip = function(Z) {
      let J = x[Z];
      return J === void 0 && (J = new qs(), x[Z] = J), J.getGripSpace();
    }, this.getHand = function(Z) {
      let J = x[Z];
      return J === void 0 && (J = new qs(), x[Z] = J), J.getHandSpace();
    };
    function L(Z) {
      let J = v.indexOf(Z.inputSource);
      if (J === -1) return;
      let ft = x[J];
      ft !== void 0 && (ft.update(Z.inputSource, Z.frame, c || o), ft.dispatchEvent({ type: Z.type, data: Z.inputSource }));
    }
    function k() {
      i.removeEventListener("select", L), i.removeEventListener("selectstart", L), i.removeEventListener("selectend", L), i.removeEventListener("squeeze", L), i.removeEventListener("squeezestart", L), i.removeEventListener("squeezeend", L), i.removeEventListener("end", k), i.removeEventListener("inputsourceschange", X);
      for (let Z = 0; Z < x.length; Z++) {
        let J = v[Z];
        J !== null && (v[Z] = null, x[Z].disconnect(J));
      }
      R = null, z = null, _.reset(), t.setRenderTarget(p), d = null, f = null, u = null, i = null, w = null, Ht.stop(), n.isPresenting = false, t.setPixelRatio(E), t.setSize(P.width, P.height, false), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Z) {
      r = Z, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Z) {
      a = Z, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || o;
    }, this.setReferenceSpace = function(Z) {
      c = Z;
    }, this.getBaseLayer = function() {
      return f !== null ? f : d;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return i;
    }, this.setSession = async function(Z) {
      if (i = Z, i !== null) {
        if (p = t.getRenderTarget(), i.addEventListener("select", L), i.addEventListener("selectstart", L), i.addEventListener("selectend", L), i.addEventListener("squeeze", L), i.addEventListener("squeezestart", L), i.addEventListener("squeezeend", L), i.addEventListener("end", k), i.addEventListener("inputsourceschange", X), m.xrCompatible !== true && await e.makeXRCompatible(), E = t.getPixelRatio(), t.getSize(P), i.renderState.layers === void 0) {
          let J = { antialias: m.antialias, alpha: true, depth: m.depth, stencil: m.stencil, framebufferScaleFactor: r };
          d = new XRWebGLLayer(i, e, J), i.updateRenderState({ baseLayer: d }), t.setPixelRatio(1), t.setSize(d.framebufferWidth, d.framebufferHeight, false), w = new rn(d.framebufferWidth, d.framebufferHeight, { format: ke, type: Hn, colorSpace: t.outputColorSpace, stencilBuffer: m.stencil });
        } else {
          let J = null, ft = null, it = null;
          m.depth && (it = m.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, J = m.stencil ? us : ss, ft = m.stencil ? hs : Ai);
          let xt = { colorFormat: e.RGBA8, depthFormat: it, scaleFactor: r };
          u = new XRWebGLBinding(i, e), f = u.createProjectionLayer(xt), i.updateRenderState({ layers: [f] }), t.setPixelRatio(1), t.setSize(f.textureWidth, f.textureHeight, false), w = new rn(f.textureWidth, f.textureHeight, { format: ke, type: Hn, depthTexture: new eo(f.textureWidth, f.textureHeight, ft, void 0, void 0, void 0, void 0, void 0, void 0, J), stencilBuffer: m.stencil, colorSpace: t.outputColorSpace, samples: m.antialias ? 4 : 0, resolveDepthBuffer: f.ignoreDepthValues === false });
        }
        w.isXRRenderTarget = true, this.setFoveation(l), c = null, o = await i.requestReferenceSpace(a), Ht.setContext(i), Ht.start(), n.isPresenting = true, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (i !== null) return i.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return _.getDepthTexture();
    };
    function X(Z) {
      for (let J = 0; J < Z.removed.length; J++) {
        let ft = Z.removed[J], it = v.indexOf(ft);
        it >= 0 && (v[it] = null, x[it].disconnect(ft));
      }
      for (let J = 0; J < Z.added.length; J++) {
        let ft = Z.added[J], it = v.indexOf(ft);
        if (it === -1) {
          for (let _t = 0; _t < x.length; _t++) if (_t >= v.length) {
            v.push(ft), it = _t;
            break;
          } else if (v[_t] === null) {
            v[_t] = ft, it = _t;
            break;
          }
          if (it === -1) break;
        }
        let xt = x[it];
        xt && xt.connect(ft);
      }
    }
    let B = new I(), q = new I();
    function V(Z, J, ft) {
      B.setFromMatrixPosition(J.matrixWorld), q.setFromMatrixPosition(ft.matrixWorld);
      let it = B.distanceTo(q), xt = J.projectionMatrix.elements, _t = ft.projectionMatrix.elements, It = xt[14] / (xt[10] - 1), oe = xt[14] / (xt[10] + 1), Wt = (xt[9] + 1) / xt[5], fe = (xt[9] - 1) / xt[5], O = (xt[8] - 1) / xt[0], tn = (_t[8] + 1) / _t[0], qt = It * O, Yt = It * tn, Ct = it / (-O + tn), ce = Ct * -O;
      if (J.matrixWorld.decompose(Z.position, Z.quaternion, Z.scale), Z.translateX(ce), Z.translateZ(Ct), Z.matrixWorld.compose(Z.position, Z.quaternion, Z.scale), Z.matrixWorldInverse.copy(Z.matrixWorld).invert(), xt[10] === -1) Z.projectionMatrix.copy(J.projectionMatrix), Z.projectionMatrixInverse.copy(J.projectionMatrixInverse);
      else {
        let Rt = It + Ct, A = oe + Ct, b = qt - ce, H = Yt + (it - ce), j = Wt * oe / A * Rt, Q2 = fe * oe / A * Rt;
        Z.projectionMatrix.makePerspective(b, H, j, Q2, Rt, A), Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert();
      }
    }
    function tt(Z, J) {
      J === null ? Z.matrixWorld.copy(Z.matrix) : Z.matrixWorld.multiplyMatrices(J.matrixWorld, Z.matrix), Z.matrixWorldInverse.copy(Z.matrixWorld).invert();
    }
    this.updateCamera = function(Z) {
      if (i === null) return;
      let J = Z.near, ft = Z.far;
      _.texture !== null && (_.depthNear > 0 && (J = _.depthNear), _.depthFar > 0 && (ft = _.depthFar)), y.near = C.near = T.near = J, y.far = C.far = T.far = ft, (R !== y.near || z !== y.far) && (i.updateRenderState({ depthNear: y.near, depthFar: y.far }), R = y.near, z = y.far), T.layers.mask = Z.layers.mask | 2, C.layers.mask = Z.layers.mask | 4, y.layers.mask = T.layers.mask | C.layers.mask;
      let it = Z.parent, xt = y.cameras;
      tt(y, it);
      for (let _t = 0; _t < xt.length; _t++) tt(xt[_t], it);
      xt.length === 2 ? V(y, T, C) : y.projectionMatrix.copy(T.projectionMatrix), ot(Z, y, it);
    };
    function ot(Z, J, ft) {
      ft === null ? Z.matrix.copy(J.matrixWorld) : (Z.matrix.copy(ft.matrixWorld), Z.matrix.invert(), Z.matrix.multiply(J.matrixWorld)), Z.matrix.decompose(Z.position, Z.quaternion, Z.scale), Z.updateMatrixWorld(true), Z.projectionMatrix.copy(J.projectionMatrix), Z.projectionMatrixInverse.copy(J.projectionMatrixInverse), Z.isPerspectiveCamera && (Z.fov = fs * 2 * Math.atan(1 / Z.projectionMatrix.elements[5]), Z.zoom = 1);
    }
    this.getCamera = function() {
      return y;
    }, this.getFoveation = function() {
      if (!(f === null && d === null)) return l;
    }, this.setFoveation = function(Z) {
      l = Z, f !== null && (f.fixedFoveation = Z), d !== null && d.fixedFoveation !== void 0 && (d.fixedFoveation = Z);
    }, this.hasDepthSensing = function() {
      return _.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return _.getMesh(y);
    };
    let gt = null;
    function Tt(Z, J) {
      if (h = J.getViewerPose(c || o), g = J, h !== null) {
        let ft = h.views;
        d !== null && (t.setRenderTargetFramebuffer(w, d.framebuffer), t.setRenderTarget(w));
        let it = false;
        ft.length !== y.cameras.length && (y.cameras.length = 0, it = true);
        for (let _t = 0; _t < ft.length; _t++) {
          let It = ft[_t], oe = null;
          if (d !== null) oe = d.getViewport(It);
          else {
            let fe = u.getViewSubImage(f, It);
            oe = fe.viewport, _t === 0 && (t.setRenderTargetTextures(w, fe.colorTexture, f.ignoreDepthValues ? void 0 : fe.depthStencilTexture), t.setRenderTarget(w));
          }
          let Wt = M[_t];
          Wt === void 0 && (Wt = new xe(), Wt.layers.enable(_t), Wt.viewport = new Vt(), M[_t] = Wt), Wt.matrix.fromArray(It.transform.matrix), Wt.matrix.decompose(Wt.position, Wt.quaternion, Wt.scale), Wt.projectionMatrix.fromArray(It.projectionMatrix), Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(), Wt.viewport.set(oe.x, oe.y, oe.width, oe.height), _t === 0 && (y.matrix.copy(Wt.matrix), y.matrix.decompose(y.position, y.quaternion, y.scale)), it === true && y.cameras.push(Wt);
        }
        let xt = i.enabledFeatures;
        if (xt && xt.includes("depth-sensing")) {
          let _t = u.getDepthInformation(ft[0]);
          _t && _t.isValid && _t.texture && _.init(t, _t, i.renderState);
        }
      }
      for (let ft = 0; ft < x.length; ft++) {
        let it = v[ft], xt = x[ft];
        it !== null && xt !== void 0 && xt.update(it, J, c || o);
      }
      gt && gt(Z, J), J.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: J }), g = null;
    }
    let Ht = new au();
    Ht.setAnimationLoop(Tt), this.setAnimationLoop = function(Z) {
      gt = Z;
    }, this.dispose = function() {
    };
  }
};
var Mi = new be();
var J0 = new St();
function Q0(s18, t) {
  function e(m, p) {
    m.matrixAutoUpdate === true && m.updateMatrix(), p.value.copy(m.matrix);
  }
  function n(m, p) {
    p.color.getRGB(m.fogColor.value, ou(s18)), p.isFog ? (m.fogNear.value = p.near, m.fogFar.value = p.far) : p.isFogExp2 && (m.fogDensity.value = p.density);
  }
  function i(m, p, w, x, v) {
    p.isMeshBasicMaterial || p.isMeshLambertMaterial ? r(m, p) : p.isMeshToonMaterial ? (r(m, p), u(m, p)) : p.isMeshPhongMaterial ? (r(m, p), h(m, p)) : p.isMeshStandardMaterial ? (r(m, p), f(m, p), p.isMeshPhysicalMaterial && d(m, p, v)) : p.isMeshMatcapMaterial ? (r(m, p), g(m, p)) : p.isMeshDepthMaterial ? r(m, p) : p.isMeshDistanceMaterial ? (r(m, p), _(m, p)) : p.isMeshNormalMaterial ? r(m, p) : p.isLineBasicMaterial ? (o(m, p), p.isLineDashedMaterial && a(m, p)) : p.isPointsMaterial ? l(m, p, w, x) : p.isSpriteMaterial ? c(m, p) : p.isShadowMaterial ? (m.color.value.copy(p.color), m.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = false);
  }
  function r(m, p) {
    m.opacity.value = p.opacity, p.color && m.diffuse.value.copy(p.color), p.emissive && m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity), p.map && (m.map.value = p.map, e(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, e(p.alphaMap, m.alphaMapTransform)), p.bumpMap && (m.bumpMap.value = p.bumpMap, e(p.bumpMap, m.bumpMapTransform), m.bumpScale.value = p.bumpScale, p.side === Fe && (m.bumpScale.value *= -1)), p.normalMap && (m.normalMap.value = p.normalMap, e(p.normalMap, m.normalMapTransform), m.normalScale.value.copy(p.normalScale), p.side === Fe && m.normalScale.value.negate()), p.displacementMap && (m.displacementMap.value = p.displacementMap, e(p.displacementMap, m.displacementMapTransform), m.displacementScale.value = p.displacementScale, m.displacementBias.value = p.displacementBias), p.emissiveMap && (m.emissiveMap.value = p.emissiveMap, e(p.emissiveMap, m.emissiveMapTransform)), p.specularMap && (m.specularMap.value = p.specularMap, e(p.specularMap, m.specularMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
    let w = t.get(p), x = w.envMap, v = w.envMapRotation;
    x && (m.envMap.value = x, Mi.copy(v), Mi.x *= -1, Mi.y *= -1, Mi.z *= -1, x.isCubeTexture && x.isRenderTargetTexture === false && (Mi.y *= -1, Mi.z *= -1), m.envMapRotation.value.setFromMatrix4(J0.makeRotationFromEuler(Mi)), m.flipEnvMap.value = x.isCubeTexture && x.isRenderTargetTexture === false ? -1 : 1, m.reflectivity.value = p.reflectivity, m.ior.value = p.ior, m.refractionRatio.value = p.refractionRatio), p.lightMap && (m.lightMap.value = p.lightMap, m.lightMapIntensity.value = p.lightMapIntensity, e(p.lightMap, m.lightMapTransform)), p.aoMap && (m.aoMap.value = p.aoMap, m.aoMapIntensity.value = p.aoMapIntensity, e(p.aoMap, m.aoMapTransform));
  }
  function o(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, p.map && (m.map.value = p.map, e(p.map, m.mapTransform));
  }
  function a(m, p) {
    m.dashSize.value = p.dashSize, m.totalSize.value = p.dashSize + p.gapSize, m.scale.value = p.scale;
  }
  function l(m, p, w, x) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.size.value = p.size * w, m.scale.value = x * 0.5, p.map && (m.map.value = p.map, e(p.map, m.uvTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, e(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function c(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.rotation.value = p.rotation, p.map && (m.map.value = p.map, e(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, e(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function h(m, p) {
    m.specular.value.copy(p.specular), m.shininess.value = Math.max(p.shininess, 1e-4);
  }
  function u(m, p) {
    p.gradientMap && (m.gradientMap.value = p.gradientMap);
  }
  function f(m, p) {
    m.metalness.value = p.metalness, p.metalnessMap && (m.metalnessMap.value = p.metalnessMap, e(p.metalnessMap, m.metalnessMapTransform)), m.roughness.value = p.roughness, p.roughnessMap && (m.roughnessMap.value = p.roughnessMap, e(p.roughnessMap, m.roughnessMapTransform)), p.envMap && (m.envMapIntensity.value = p.envMapIntensity);
  }
  function d(m, p, w) {
    m.ior.value = p.ior, p.sheen > 0 && (m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), m.sheenRoughness.value = p.sheenRoughness, p.sheenColorMap && (m.sheenColorMap.value = p.sheenColorMap, e(p.sheenColorMap, m.sheenColorMapTransform)), p.sheenRoughnessMap && (m.sheenRoughnessMap.value = p.sheenRoughnessMap, e(p.sheenRoughnessMap, m.sheenRoughnessMapTransform))), p.clearcoat > 0 && (m.clearcoat.value = p.clearcoat, m.clearcoatRoughness.value = p.clearcoatRoughness, p.clearcoatMap && (m.clearcoatMap.value = p.clearcoatMap, e(p.clearcoatMap, m.clearcoatMapTransform)), p.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap, e(p.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (m.clearcoatNormalMap.value = p.clearcoatNormalMap, e(p.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === Fe && m.clearcoatNormalScale.value.negate())), p.dispersion > 0 && (m.dispersion.value = p.dispersion), p.iridescence > 0 && (m.iridescence.value = p.iridescence, m.iridescenceIOR.value = p.iridescenceIOR, m.iridescenceThicknessMinimum.value = p.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = p.iridescenceThicknessRange[1], p.iridescenceMap && (m.iridescenceMap.value = p.iridescenceMap, e(p.iridescenceMap, m.iridescenceMapTransform)), p.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = p.iridescenceThicknessMap, e(p.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), p.transmission > 0 && (m.transmission.value = p.transmission, m.transmissionSamplerMap.value = w.texture, m.transmissionSamplerSize.value.set(w.width, w.height), p.transmissionMap && (m.transmissionMap.value = p.transmissionMap, e(p.transmissionMap, m.transmissionMapTransform)), m.thickness.value = p.thickness, p.thicknessMap && (m.thicknessMap.value = p.thicknessMap, e(p.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = p.attenuationDistance, m.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (m.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation), p.anisotropy * Math.sin(p.anisotropyRotation)), p.anisotropyMap && (m.anisotropyMap.value = p.anisotropyMap, e(p.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = p.specularIntensity, m.specularColor.value.copy(p.specularColor), p.specularColorMap && (m.specularColorMap.value = p.specularColorMap, e(p.specularColorMap, m.specularColorMapTransform)), p.specularIntensityMap && (m.specularIntensityMap.value = p.specularIntensityMap, e(p.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function g(m, p) {
    p.matcap && (m.matcap.value = p.matcap);
  }
  function _(m, p) {
    let w = t.get(p).light;
    m.referencePosition.value.setFromMatrixPosition(w.matrixWorld), m.nearDistance.value = w.shadow.camera.near, m.farDistance.value = w.shadow.camera.far;
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: i };
}
function t_(s18, t, e, n) {
  let i = {}, r = {}, o = [], a = s18.getParameter(s18.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(w, x) {
    let v = x.program;
    n.uniformBlockBinding(w, v);
  }
  function c(w, x) {
    let v = i[w.id];
    v === void 0 && (g(w), v = h(w), i[w.id] = v, w.addEventListener("dispose", m));
    let P = x.program;
    n.updateUBOMapping(w, P);
    let E = t.render.frame;
    r[w.id] !== E && (f(w), r[w.id] = E);
  }
  function h(w) {
    let x = u();
    w.__bindingPointIndex = x;
    let v = s18.createBuffer(), P = w.__size, E = w.usage;
    return s18.bindBuffer(s18.UNIFORM_BUFFER, v), s18.bufferData(s18.UNIFORM_BUFFER, P, E), s18.bindBuffer(s18.UNIFORM_BUFFER, null), s18.bindBufferBase(s18.UNIFORM_BUFFER, x, v), v;
  }
  function u() {
    for (let w = 0; w < a; w++) if (o.indexOf(w) === -1) return o.push(w), w;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function f(w) {
    let x = i[w.id], v = w.uniforms, P = w.__cache;
    s18.bindBuffer(s18.UNIFORM_BUFFER, x);
    for (let E = 0, T = v.length; E < T; E++) {
      let C = Array.isArray(v[E]) ? v[E] : [v[E]];
      for (let M = 0, y = C.length; M < y; M++) {
        let R = C[M];
        if (d(R, E, M, P) === true) {
          let z = R.__offset, L = Array.isArray(R.value) ? R.value : [R.value], k = 0;
          for (let X = 0; X < L.length; X++) {
            let B = L[X], q = _(B);
            typeof B == "number" || typeof B == "boolean" ? (R.__data[0] = B, s18.bufferSubData(s18.UNIFORM_BUFFER, z + k, R.__data)) : B.isMatrix3 ? (R.__data[0] = B.elements[0], R.__data[1] = B.elements[1], R.__data[2] = B.elements[2], R.__data[3] = 0, R.__data[4] = B.elements[3], R.__data[5] = B.elements[4], R.__data[6] = B.elements[5], R.__data[7] = 0, R.__data[8] = B.elements[6], R.__data[9] = B.elements[7], R.__data[10] = B.elements[8], R.__data[11] = 0) : (B.toArray(R.__data, k), k += q.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          s18.bufferSubData(s18.UNIFORM_BUFFER, z, R.__data);
        }
      }
    }
    s18.bindBuffer(s18.UNIFORM_BUFFER, null);
  }
  function d(w, x, v, P) {
    let E = w.value, T = x + "_" + v;
    if (P[T] === void 0) return typeof E == "number" || typeof E == "boolean" ? P[T] = E : P[T] = E.clone(), true;
    {
      let C = P[T];
      if (typeof E == "number" || typeof E == "boolean") {
        if (C !== E) return P[T] = E, true;
      } else if (C.equals(E) === false) return C.copy(E), true;
    }
    return false;
  }
  function g(w) {
    let x = w.uniforms, v = 0, P = 16;
    for (let T = 0, C = x.length; T < C; T++) {
      let M = Array.isArray(x[T]) ? x[T] : [x[T]];
      for (let y = 0, R = M.length; y < R; y++) {
        let z = M[y], L = Array.isArray(z.value) ? z.value : [z.value];
        for (let k = 0, X = L.length; k < X; k++) {
          let B = L[k], q = _(B), V = v % P, tt = V % q.boundary, ot = V + tt;
          v += tt, ot !== 0 && P - ot < q.storage && (v += P - ot), z.__data = new Float32Array(q.storage / Float32Array.BYTES_PER_ELEMENT), z.__offset = v, v += q.storage;
        }
      }
    }
    let E = v % P;
    return E > 0 && (v += P - E), w.__size = v, w.__cache = {}, this;
  }
  function _(w) {
    let x = { boundary: 0, storage: 0 };
    return typeof w == "number" || typeof w == "boolean" ? (x.boundary = 4, x.storage = 4) : w.isVector2 ? (x.boundary = 8, x.storage = 8) : w.isVector3 || w.isColor ? (x.boundary = 16, x.storage = 12) : w.isVector4 ? (x.boundary = 16, x.storage = 16) : w.isMatrix3 ? (x.boundary = 48, x.storage = 48) : w.isMatrix4 ? (x.boundary = 64, x.storage = 64) : w.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", w), x;
  }
  function m(w) {
    let x = w.target;
    x.removeEventListener("dispose", m);
    let v = o.indexOf(x.__bindingPointIndex);
    o.splice(v, 1), s18.deleteBuffer(i[x.id]), delete i[x.id], delete r[x.id];
  }
  function p() {
    for (let w in i) s18.deleteBuffer(i[w]);
    o = [], i = {}, r = {};
  }
  return { bind: l, update: c, dispose: p };
}
var no = class {
  constructor(t = {}) {
    let { canvas: e = ed(), context: n = null, depth: i = true, stencil: r = false, alpha: o = false, antialias: a = false, premultipliedAlpha: l = true, preserveDrawingBuffer: c = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: u = false, reverseDepthBuffer: f = false } = t;
    this.isWebGLRenderer = true;
    let d;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      d = n.getContextAttributes().alpha;
    } else d = o;
    let g = new Uint32Array(4), _ = new Int32Array(4), m = null, p = null, w = [], x = [];
    this.domElement = e, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this._outputColorSpace = Xt, this.toneMapping = ii, this.toneMappingExposure = 1;
    let v = this, P = false, E = 0, T = 0, C = null, M = -1, y = null, R = new Vt(), z = new Vt(), L = null, k = new bt(0), X = 0, B = e.width, q = e.height, V = 1, tt = null, ot = null, gt = new Vt(0, 0, B, q), Tt = new Vt(0, 0, B, q), Ht = false, Z = new js(), J = false, ft = false, it = new St(), xt = new St(), _t = new I(), It = new Vt(), oe = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, Wt = false;
    function fe() {
      return C === null ? V : 1;
    }
    let O = n;
    function tn(S, U) {
      return e.getContext(S, U);
    }
    try {
      let S = { alpha: true, depth: i, stencil: r, antialias: a, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: h, failIfMajorPerformanceCaveat: u };
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r170"), e.addEventListener("webglcontextlost", K, false), e.addEventListener("webglcontextrestored", ut, false), e.addEventListener("webglcontextcreationerror", ct, false), O === null) {
        let U = "webgl2";
        if (O = tn(U, S), O === null) throw tn(U) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (S) {
      throw console.error("THREE.WebGLRenderer: " + S.message), S;
    }
    let qt, Yt, Ct, ce, Rt, A, b, H, j, Q2, $2, wt, lt, dt, $t, et, pt, Pt, Dt, mt, Zt, Bt, ae, D;
    function at() {
      qt = new gg(O), qt.init(), Bt = new Z0(O, qt), Yt = new hg(O, qt, t, Bt), Ct = new X0(O, qt), Yt.reverseDepthBuffer && f && Ct.buffers.depth.setReversed(true), ce = new vg(O), Rt = new L0(), A = new Y0(O, qt, Ct, Rt, Yt, Bt, ce), b = new fg(v), H = new mg(v), j = new Td(O), ae = new lg(O, j), Q2 = new _g(O, j, ce, ae), $2 = new Mg(O, Q2, j, ce), Dt = new yg(O, Yt, A), et = new ug(Rt), wt = new I0(v, b, H, qt, Yt, ae, et), lt = new Q0(v, Rt), dt = new U0(), $t = new k0(qt), Pt = new ag(v, b, H, Ct, $2, d, l), pt = new G0(v, $2, Yt), D = new t_(O, ce, Yt, Ct), mt = new cg(O, qt, ce), Zt = new xg(O, qt, ce), ce.programs = wt.programs, v.capabilities = Yt, v.extensions = qt, v.properties = Rt, v.renderLists = dt, v.shadowMap = pt, v.state = Ct, v.info = ce;
    }
    at();
    let Y = new wl(v, O);
    this.xr = Y, this.getContext = function() {
      return O;
    }, this.getContextAttributes = function() {
      return O.getContextAttributes();
    }, this.forceContextLoss = function() {
      let S = qt.get("WEBGL_lose_context");
      S && S.loseContext();
    }, this.forceContextRestore = function() {
      let S = qt.get("WEBGL_lose_context");
      S && S.restoreContext();
    }, this.getPixelRatio = function() {
      return V;
    }, this.setPixelRatio = function(S) {
      S !== void 0 && (V = S, this.setSize(B, q, false));
    }, this.getSize = function(S) {
      return S.set(B, q);
    }, this.setSize = function(S, U, G = true) {
      if (Y.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      B = S, q = U, e.width = Math.floor(S * V), e.height = Math.floor(U * V), G === true && (e.style.width = S + "px", e.style.height = U + "px"), this.setViewport(0, 0, S, U);
    }, this.getDrawingBufferSize = function(S) {
      return S.set(B * V, q * V).floor();
    }, this.setDrawingBufferSize = function(S, U, G) {
      B = S, q = U, V = G, e.width = Math.floor(S * G), e.height = Math.floor(U * G), this.setViewport(0, 0, S, U);
    }, this.getCurrentViewport = function(S) {
      return S.copy(R);
    }, this.getViewport = function(S) {
      return S.copy(gt);
    }, this.setViewport = function(S, U, G, W) {
      S.isVector4 ? gt.set(S.x, S.y, S.z, S.w) : gt.set(S, U, G, W), Ct.viewport(R.copy(gt).multiplyScalar(V).round());
    }, this.getScissor = function(S) {
      return S.copy(Tt);
    }, this.setScissor = function(S, U, G, W) {
      S.isVector4 ? Tt.set(S.x, S.y, S.z, S.w) : Tt.set(S, U, G, W), Ct.scissor(z.copy(Tt).multiplyScalar(V).round());
    }, this.getScissorTest = function() {
      return Ht;
    }, this.setScissorTest = function(S) {
      Ct.setScissorTest(Ht = S);
    }, this.setOpaqueSort = function(S) {
      tt = S;
    }, this.setTransparentSort = function(S) {
      ot = S;
    }, this.getClearColor = function(S) {
      return S.copy(Pt.getClearColor());
    }, this.setClearColor = function() {
      Pt.setClearColor.apply(Pt, arguments);
    }, this.getClearAlpha = function() {
      return Pt.getClearAlpha();
    }, this.setClearAlpha = function() {
      Pt.setClearAlpha.apply(Pt, arguments);
    }, this.clear = function(S = true, U = true, G = true) {
      let W = 0;
      if (S) {
        let N = false;
        if (C !== null) {
          let nt = C.texture.format;
          N = nt === ql || nt === Xl || nt === Wl;
        }
        if (N) {
          let nt = C.texture.type, ht = nt === Hn || nt === Ai || nt === Zs || nt === hs || nt === Vl || nt === Gl, vt = Pt.getClearColor(), yt = Pt.getClearAlpha(), Ut = vt.r, zt = vt.g, Mt = vt.b;
          ht ? (g[0] = Ut, g[1] = zt, g[2] = Mt, g[3] = yt, O.clearBufferuiv(O.COLOR, 0, g)) : (_[0] = Ut, _[1] = zt, _[2] = Mt, _[3] = yt, O.clearBufferiv(O.COLOR, 0, _));
        } else W |= O.COLOR_BUFFER_BIT;
      }
      U && (W |= O.DEPTH_BUFFER_BIT), G && (W |= O.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), O.clear(W);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", K, false), e.removeEventListener("webglcontextrestored", ut, false), e.removeEventListener("webglcontextcreationerror", ct, false), dt.dispose(), $t.dispose(), Rt.dispose(), b.dispose(), H.dispose(), $2.dispose(), ae.dispose(), D.dispose(), wt.dispose(), Y.dispose(), Y.removeEventListener("sessionstart", vc), Y.removeEventListener("sessionend", yc), mi.stop();
    };
    function K(S) {
      S.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), P = true;
    }
    function ut() {
      console.log("THREE.WebGLRenderer: Context Restored."), P = false;
      let S = ce.autoReset, U = pt.enabled, G = pt.autoUpdate, W = pt.needsUpdate, N = pt.type;
      at(), ce.autoReset = S, pt.enabled = U, pt.autoUpdate = G, pt.needsUpdate = W, pt.type = N;
    }
    function ct(S) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", S.statusMessage);
    }
    function Ot(S) {
      let U = S.target;
      U.removeEventListener("dispose", Ot), _e(U);
    }
    function _e(S) {
      Le(S), Rt.remove(S);
    }
    function Le(S) {
      let U = Rt.get(S).programs;
      U !== void 0 && (U.forEach(function(G) {
        wt.releaseProgram(G);
      }), S.isShaderMaterial && wt.releaseShaderCache(S));
    }
    this.renderBufferDirect = function(S, U, G, W, N, nt) {
      U === null && (U = oe);
      let ht = N.isMesh && N.matrixWorld.determinant() < 0, vt = Zu(S, U, G, W, N);
      Ct.setMaterial(W, ht);
      let yt = G.index, Ut = 1;
      if (W.wireframe === true) {
        if (yt = Q2.getWireframeAttribute(G), yt === void 0) return;
        Ut = 2;
      }
      let zt = G.drawRange, Mt = G.attributes.position, jt = zt.start * Ut, le = (zt.start + zt.count) * Ut;
      nt !== null && (jt = Math.max(jt, nt.start * Ut), le = Math.min(le, (nt.start + nt.count) * Ut)), yt !== null ? (jt = Math.max(jt, 0), le = Math.min(le, yt.count)) : Mt != null && (jt = Math.max(jt, 0), le = Math.min(le, Mt.count));
      let he = le - jt;
      if (he < 0 || he === 1 / 0) return;
      ae.setup(N, W, vt, G, yt);
      let We, Jt = mt;
      if (yt !== null && (We = j.get(yt), Jt = Zt, Jt.setIndex(We)), N.isMesh) W.wireframe === true ? (Ct.setLineWidth(W.wireframeLinewidth * fe()), Jt.setMode(O.LINES)) : Jt.setMode(O.TRIANGLES);
      else if (N.isLine) {
        let Et = W.linewidth;
        Et === void 0 && (Et = 1), Ct.setLineWidth(Et * fe()), N.isLineSegments ? Jt.setMode(O.LINES) : N.isLineLoop ? Jt.setMode(O.LINE_LOOP) : Jt.setMode(O.LINE_STRIP);
      } else N.isPoints ? Jt.setMode(O.POINTS) : N.isSprite && Jt.setMode(O.TRIANGLES);
      if (N.isBatchedMesh) if (N._multiDrawInstances !== null) Jt.renderMultiDrawInstances(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount, N._multiDrawInstances);
      else if (qt.get("WEBGL_multi_draw")) Jt.renderMultiDraw(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount);
      else {
        let Et = N._multiDrawStarts, Cn = N._multiDrawCounts, Qt = N._multiDrawCount, hn = yt ? j.get(yt).bytesPerElement : 1, Bi = Rt.get(W).currentProgram.getUniforms();
        for (let qe = 0; qe < Qt; qe++) Bi.setValue(O, "_gl_DrawID", qe), Jt.render(Et[qe] / hn, Cn[qe]);
      }
      else if (N.isInstancedMesh) Jt.renderInstances(jt, he, N.count);
      else if (G.isInstancedBufferGeometry) {
        let Et = G._maxInstanceCount !== void 0 ? G._maxInstanceCount : 1 / 0, Cn = Math.min(G.instanceCount, Et);
        Jt.renderInstances(jt, he, Cn);
      } else Jt.render(jt, he);
    };
    function te(S, U, G) {
      S.transparent === true && S.side === $e && S.forceSinglePass === false ? (S.side = Fe, S.needsUpdate = true, dr(S, U, G), S.side = si, S.needsUpdate = true, dr(S, U, G), S.side = $e) : dr(S, U, G);
    }
    this.compile = function(S, U, G = null) {
      G === null && (G = S), p = $t.get(G), p.init(U), x.push(p), G.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (p.pushLight(N), N.castShadow && p.pushShadow(N));
      }), S !== G && S.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (p.pushLight(N), N.castShadow && p.pushShadow(N));
      }), p.setupLights();
      let W = /* @__PURE__ */ new Set();
      return S.traverse(function(N) {
        if (!(N.isMesh || N.isPoints || N.isLine || N.isSprite)) return;
        let nt = N.material;
        if (nt) if (Array.isArray(nt)) for (let ht = 0; ht < nt.length; ht++) {
          let vt = nt[ht];
          te(vt, G, N), W.add(vt);
        }
        else te(nt, G, N), W.add(nt);
      }), x.pop(), p = null, W;
    }, this.compileAsync = function(S, U, G = null) {
      let W = this.compile(S, U, G);
      return new Promise((N) => {
        function nt() {
          if (W.forEach(function(ht) {
            Rt.get(ht).currentProgram.isReady() && W.delete(ht);
          }), W.size === 0) {
            N(S);
            return;
          }
          setTimeout(nt, 10);
        }
        qt.get("KHR_parallel_shader_compile") !== null ? nt() : setTimeout(nt, 10);
      });
    };
    let cn = null;
    function Rn(S) {
      cn && cn(S);
    }
    function vc() {
      mi.stop();
    }
    function yc() {
      mi.start();
    }
    let mi = new au();
    mi.setAnimationLoop(Rn), typeof self < "u" && mi.setContext(self), this.setAnimationLoop = function(S) {
      cn = S, Y.setAnimationLoop(S), S === null ? mi.stop() : mi.start();
    }, Y.addEventListener("sessionstart", vc), Y.addEventListener("sessionend", yc), this.render = function(S, U) {
      if (U !== void 0 && U.isCamera !== true) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (P === true) return;
      if (S.matrixWorldAutoUpdate === true && S.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === true && U.updateMatrixWorld(), Y.enabled === true && Y.isPresenting === true && (Y.cameraAutoUpdate === true && Y.updateCamera(U), U = Y.getCamera()), S.isScene === true && S.onBeforeRender(v, S, U, C), p = $t.get(S, x.length), p.init(U), x.push(p), xt.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), Z.setFromProjectionMatrix(xt), ft = this.localClippingEnabled, J = et.init(this.clippingPlanes, ft), m = dt.get(S, w.length), m.init(), w.push(m), Y.enabled === true && Y.isPresenting === true) {
        let nt = v.xr.getDepthSensingMesh();
        nt !== null && Xo(nt, U, -1 / 0, v.sortObjects);
      }
      Xo(S, U, 0, v.sortObjects), m.finish(), v.sortObjects === true && m.sort(tt, ot), Wt = Y.enabled === false || Y.isPresenting === false || Y.hasDepthSensing() === false, Wt && Pt.addToRenderList(m, S), this.info.render.frame++, J === true && et.beginShadows();
      let G = p.state.shadowsArray;
      pt.render(G, S, U), J === true && et.endShadows(), this.info.autoReset === true && this.info.reset();
      let W = m.opaque, N = m.transmissive;
      if (p.setupLights(), U.isArrayCamera) {
        let nt = U.cameras;
        if (N.length > 0) for (let ht = 0, vt = nt.length; ht < vt; ht++) {
          let yt = nt[ht];
          bc(W, N, S, yt);
        }
        Wt && Pt.render(S);
        for (let ht = 0, vt = nt.length; ht < vt; ht++) {
          let yt = nt[ht];
          Mc(m, S, yt, yt.viewport);
        }
      } else N.length > 0 && bc(W, N, S, U), Wt && Pt.render(S), Mc(m, S, U);
      C !== null && (A.updateMultisampleRenderTarget(C), A.updateRenderTargetMipmap(C)), S.isScene === true && S.onAfterRender(v, S, U), ae.resetDefaultState(), M = -1, y = null, x.pop(), x.length > 0 ? (p = x[x.length - 1], J === true && et.setGlobalState(v.clippingPlanes, p.state.camera)) : p = null, w.pop(), w.length > 0 ? m = w[w.length - 1] : m = null;
    };
    function Xo(S, U, G, W) {
      if (S.visible === false) return;
      if (S.layers.test(U.layers)) {
        if (S.isGroup) G = S.renderOrder;
        else if (S.isLOD) S.autoUpdate === true && S.update(U);
        else if (S.isLight) p.pushLight(S), S.castShadow && p.pushShadow(S);
        else if (S.isSprite) {
          if (!S.frustumCulled || Z.intersectsSprite(S)) {
            W && It.setFromMatrixPosition(S.matrixWorld).applyMatrix4(xt);
            let ht = $2.update(S), vt = S.material;
            vt.visible && m.push(S, ht, vt, G, It.z, null);
          }
        } else if ((S.isMesh || S.isLine || S.isPoints) && (!S.frustumCulled || Z.intersectsObject(S))) {
          let ht = $2.update(S), vt = S.material;
          if (W && (S.boundingSphere !== void 0 ? (S.boundingSphere === null && S.computeBoundingSphere(), It.copy(S.boundingSphere.center)) : (ht.boundingSphere === null && ht.computeBoundingSphere(), It.copy(ht.boundingSphere.center)), It.applyMatrix4(S.matrixWorld).applyMatrix4(xt)), Array.isArray(vt)) {
            let yt = ht.groups;
            for (let Ut = 0, zt = yt.length; Ut < zt; Ut++) {
              let Mt = yt[Ut], jt = vt[Mt.materialIndex];
              jt && jt.visible && m.push(S, ht, jt, G, It.z, Mt);
            }
          } else vt.visible && m.push(S, ht, vt, G, It.z, null);
        }
      }
      let nt = S.children;
      for (let ht = 0, vt = nt.length; ht < vt; ht++) Xo(nt[ht], U, G, W);
    }
    function Mc(S, U, G, W) {
      let N = S.opaque, nt = S.transmissive, ht = S.transparent;
      p.setupLightsView(G), J === true && et.setGlobalState(v.clippingPlanes, G), W && Ct.viewport(R.copy(W)), N.length > 0 && fr(N, U, G), nt.length > 0 && fr(nt, U, G), ht.length > 0 && fr(ht, U, G), Ct.buffers.depth.setTest(true), Ct.buffers.depth.setMask(true), Ct.buffers.color.setMask(true), Ct.setPolygonOffset(false);
    }
    function bc(S, U, G, W) {
      if ((G.isScene === true ? G.overrideMaterial : null) !== null) return;
      p.state.transmissionRenderTarget[W.id] === void 0 && (p.state.transmissionRenderTarget[W.id] = new rn(1, 1, { generateMipmaps: true, type: qt.has("EXT_color_buffer_half_float") || qt.has("EXT_color_buffer_float") ? Di : Hn, minFilter: Ti, samples: 4, stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, colorSpace: Nt.workingColorSpace }));
      let nt = p.state.transmissionRenderTarget[W.id], ht = W.viewport || R;
      nt.setSize(ht.z, ht.w);
      let vt = v.getRenderTarget();
      v.setRenderTarget(nt), v.getClearColor(k), X = v.getClearAlpha(), X < 1 && v.setClearColor(16777215, 0.5), v.clear(), Wt && Pt.render(G);
      let yt = v.toneMapping;
      v.toneMapping = ii;
      let Ut = W.viewport;
      if (W.viewport !== void 0 && (W.viewport = void 0), p.setupLightsView(W), J === true && et.setGlobalState(v.clippingPlanes, W), fr(S, G, W), A.updateMultisampleRenderTarget(nt), A.updateRenderTargetMipmap(nt), qt.has("WEBGL_multisampled_render_to_texture") === false) {
        let zt = false;
        for (let Mt = 0, jt = U.length; Mt < jt; Mt++) {
          let le = U[Mt], he = le.object, We = le.geometry, Jt = le.material, Et = le.group;
          if (Jt.side === $e && he.layers.test(W.layers)) {
            let Cn = Jt.side;
            Jt.side = Fe, Jt.needsUpdate = true, Sc(he, G, W, We, Jt, Et), Jt.side = Cn, Jt.needsUpdate = true, zt = true;
          }
        }
        zt === true && (A.updateMultisampleRenderTarget(nt), A.updateRenderTargetMipmap(nt));
      }
      v.setRenderTarget(vt), v.setClearColor(k, X), Ut !== void 0 && (W.viewport = Ut), v.toneMapping = yt;
    }
    function fr(S, U, G) {
      let W = U.isScene === true ? U.overrideMaterial : null;
      for (let N = 0, nt = S.length; N < nt; N++) {
        let ht = S[N], vt = ht.object, yt = ht.geometry, Ut = W === null ? ht.material : W, zt = ht.group;
        vt.layers.test(G.layers) && Sc(vt, U, G, yt, Ut, zt);
      }
    }
    function Sc(S, U, G, W, N, nt) {
      S.onBeforeRender(v, U, G, W, N, nt), S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse, S.matrixWorld), S.normalMatrix.getNormalMatrix(S.modelViewMatrix), N.onBeforeRender(v, U, G, W, S, nt), N.transparent === true && N.side === $e && N.forceSinglePass === false ? (N.side = Fe, N.needsUpdate = true, v.renderBufferDirect(G, U, W, N, S, nt), N.side = si, N.needsUpdate = true, v.renderBufferDirect(G, U, W, N, S, nt), N.side = $e) : v.renderBufferDirect(G, U, W, N, S, nt), S.onAfterRender(v, U, G, W, N, nt);
    }
    function dr(S, U, G) {
      U.isScene !== true && (U = oe);
      let W = Rt.get(S), N = p.state.lights, nt = p.state.shadowsArray, ht = N.state.version, vt = wt.getParameters(S, N.state, nt, U, G), yt = wt.getProgramCacheKey(vt), Ut = W.programs;
      W.environment = S.isMeshStandardMaterial ? U.environment : null, W.fog = U.fog, W.envMap = (S.isMeshStandardMaterial ? H : b).get(S.envMap || W.environment), W.envMapRotation = W.environment !== null && S.envMap === null ? U.environmentRotation : S.envMapRotation, Ut === void 0 && (S.addEventListener("dispose", Ot), Ut = /* @__PURE__ */ new Map(), W.programs = Ut);
      let zt = Ut.get(yt);
      if (zt !== void 0) {
        if (W.currentProgram === zt && W.lightsStateVersion === ht) return Ec(S, vt), zt;
      } else vt.uniforms = wt.getUniforms(S), S.onBeforeCompile(vt, v), zt = wt.acquireProgram(vt, yt), Ut.set(yt, zt), W.uniforms = vt.uniforms;
      let Mt = W.uniforms;
      return (!S.isShaderMaterial && !S.isRawShaderMaterial || S.clipping === true) && (Mt.clippingPlanes = et.uniform), Ec(S, vt), W.needsLights = ju(S), W.lightsStateVersion = ht, W.needsLights && (Mt.ambientLightColor.value = N.state.ambient, Mt.lightProbe.value = N.state.probe, Mt.directionalLights.value = N.state.directional, Mt.directionalLightShadows.value = N.state.directionalShadow, Mt.spotLights.value = N.state.spot, Mt.spotLightShadows.value = N.state.spotShadow, Mt.rectAreaLights.value = N.state.rectArea, Mt.ltc_1.value = N.state.rectAreaLTC1, Mt.ltc_2.value = N.state.rectAreaLTC2, Mt.pointLights.value = N.state.point, Mt.pointLightShadows.value = N.state.pointShadow, Mt.hemisphereLights.value = N.state.hemi, Mt.directionalShadowMap.value = N.state.directionalShadowMap, Mt.directionalShadowMatrix.value = N.state.directionalShadowMatrix, Mt.spotShadowMap.value = N.state.spotShadowMap, Mt.spotLightMatrix.value = N.state.spotLightMatrix, Mt.spotLightMap.value = N.state.spotLightMap, Mt.pointShadowMap.value = N.state.pointShadowMap, Mt.pointShadowMatrix.value = N.state.pointShadowMatrix), W.currentProgram = zt, W.uniformsList = null, zt;
    }
    function wc(S) {
      if (S.uniformsList === null) {
        let U = S.currentProgram.getUniforms();
        S.uniformsList = os.seqWithValue(U.seq, S.uniforms);
      }
      return S.uniformsList;
    }
    function Ec(S, U) {
      let G = Rt.get(S);
      G.outputColorSpace = U.outputColorSpace, G.batching = U.batching, G.batchingColor = U.batchingColor, G.instancing = U.instancing, G.instancingColor = U.instancingColor, G.instancingMorph = U.instancingMorph, G.skinning = U.skinning, G.morphTargets = U.morphTargets, G.morphNormals = U.morphNormals, G.morphColors = U.morphColors, G.morphTargetsCount = U.morphTargetsCount, G.numClippingPlanes = U.numClippingPlanes, G.numIntersection = U.numClipIntersection, G.vertexAlphas = U.vertexAlphas, G.vertexTangents = U.vertexTangents, G.toneMapping = U.toneMapping;
    }
    function Zu(S, U, G, W, N) {
      U.isScene !== true && (U = oe), A.resetTextureUnits();
      let nt = U.fog, ht = W.isMeshStandardMaterial ? U.environment : null, vt = C === null ? v.outputColorSpace : C.isXRRenderTarget === true ? C.texture.colorSpace : fi, yt = (W.isMeshStandardMaterial ? H : b).get(W.envMap || ht), Ut = W.vertexColors === true && !!G.attributes.color && G.attributes.color.itemSize === 4, zt = !!G.attributes.tangent && (!!W.normalMap || W.anisotropy > 0), Mt = !!G.morphAttributes.position, jt = !!G.morphAttributes.normal, le = !!G.morphAttributes.color, he = ii;
      W.toneMapped && (C === null || C.isXRRenderTarget === true) && (he = v.toneMapping);
      let We = G.morphAttributes.position || G.morphAttributes.normal || G.morphAttributes.color, Jt = We !== void 0 ? We.length : 0, Et = Rt.get(W), Cn = p.state.lights;
      if (J === true && (ft === true || S !== y)) {
        let en = S === y && W.id === M;
        et.setState(W, S, en);
      }
      let Qt = false;
      W.version === Et.__version ? (Et.needsLights && Et.lightsStateVersion !== Cn.state.version || Et.outputColorSpace !== vt || N.isBatchedMesh && Et.batching === false || !N.isBatchedMesh && Et.batching === true || N.isBatchedMesh && Et.batchingColor === true && N.colorTexture === null || N.isBatchedMesh && Et.batchingColor === false && N.colorTexture !== null || N.isInstancedMesh && Et.instancing === false || !N.isInstancedMesh && Et.instancing === true || N.isSkinnedMesh && Et.skinning === false || !N.isSkinnedMesh && Et.skinning === true || N.isInstancedMesh && Et.instancingColor === true && N.instanceColor === null || N.isInstancedMesh && Et.instancingColor === false && N.instanceColor !== null || N.isInstancedMesh && Et.instancingMorph === true && N.morphTexture === null || N.isInstancedMesh && Et.instancingMorph === false && N.morphTexture !== null || Et.envMap !== yt || W.fog === true && Et.fog !== nt || Et.numClippingPlanes !== void 0 && (Et.numClippingPlanes !== et.numPlanes || Et.numIntersection !== et.numIntersection) || Et.vertexAlphas !== Ut || Et.vertexTangents !== zt || Et.morphTargets !== Mt || Et.morphNormals !== jt || Et.morphColors !== le || Et.toneMapping !== he || Et.morphTargetsCount !== Jt) && (Qt = true) : (Qt = true, Et.__version = W.version);
      let hn = Et.currentProgram;
      Qt === true && (hn = dr(W, U, N));
      let Bi = false, qe = false, Us = false, ue = hn.getUniforms(), Mn = Et.uniforms;
      if (Ct.useProgram(hn.program) && (Bi = true, qe = true, Us = true), W.id !== M && (M = W.id, qe = true), Bi || y !== S) {
        Ct.buffers.depth.getReversed() ? (it.copy(S.projectionMatrix), id(it), sd(it), ue.setValue(O, "projectionMatrix", it)) : ue.setValue(O, "projectionMatrix", S.projectionMatrix), ue.setValue(O, "viewMatrix", S.matrixWorldInverse);
        let Yn = ue.map.cameraPosition;
        Yn !== void 0 && Yn.setValue(O, _t.setFromMatrixPosition(S.matrixWorld)), Yt.logarithmicDepthBuffer && ue.setValue(O, "logDepthBufFC", 2 / (Math.log(S.far + 1) / Math.LN2)), (W.isMeshPhongMaterial || W.isMeshToonMaterial || W.isMeshLambertMaterial || W.isMeshBasicMaterial || W.isMeshStandardMaterial || W.isShaderMaterial) && ue.setValue(O, "isOrthographic", S.isOrthographicCamera === true), y !== S && (y = S, qe = true, Us = true);
      }
      if (N.isSkinnedMesh) {
        ue.setOptional(O, N, "bindMatrix"), ue.setOptional(O, N, "bindMatrixInverse");
        let en = N.skeleton;
        en && (en.boneTexture === null && en.computeBoneTexture(), ue.setValue(O, "boneTexture", en.boneTexture, A));
      }
      N.isBatchedMesh && (ue.setOptional(O, N, "batchingTexture"), ue.setValue(O, "batchingTexture", N._matricesTexture, A), ue.setOptional(O, N, "batchingIdTexture"), ue.setValue(O, "batchingIdTexture", N._indirectTexture, A), ue.setOptional(O, N, "batchingColorTexture"), N._colorsTexture !== null && ue.setValue(O, "batchingColorTexture", N._colorsTexture, A));
      let Fs = G.morphAttributes;
      if ((Fs.position !== void 0 || Fs.normal !== void 0 || Fs.color !== void 0) && Dt.update(N, G, hn), (qe || Et.receiveShadow !== N.receiveShadow) && (Et.receiveShadow = N.receiveShadow, ue.setValue(O, "receiveShadow", N.receiveShadow)), W.isMeshGouraudMaterial && W.envMap !== null && (Mn.envMap.value = yt, Mn.flipEnvMap.value = yt.isCubeTexture && yt.isRenderTargetTexture === false ? -1 : 1), W.isMeshStandardMaterial && W.envMap === null && U.environment !== null && (Mn.envMapIntensity.value = U.environmentIntensity), qe && (ue.setValue(O, "toneMappingExposure", v.toneMappingExposure), Et.needsLights && $u(Mn, Us), nt && W.fog === true && lt.refreshFogUniforms(Mn, nt), lt.refreshMaterialUniforms(Mn, W, V, q, p.state.transmissionRenderTarget[S.id]), os.upload(O, wc(Et), Mn, A)), W.isShaderMaterial && W.uniformsNeedUpdate === true && (os.upload(O, wc(Et), Mn, A), W.uniformsNeedUpdate = false), W.isSpriteMaterial && ue.setValue(O, "center", N.center), ue.setValue(O, "modelViewMatrix", N.modelViewMatrix), ue.setValue(O, "normalMatrix", N.normalMatrix), ue.setValue(O, "modelMatrix", N.matrixWorld), W.isShaderMaterial || W.isRawShaderMaterial) {
        let en = W.uniformsGroups;
        for (let Yn = 0, Zn = en.length; Yn < Zn; Yn++) {
          let Tc = en[Yn];
          D.update(Tc, hn), D.bind(Tc, hn);
        }
      }
      return hn;
    }
    function $u(S, U) {
      S.ambientLightColor.needsUpdate = U, S.lightProbe.needsUpdate = U, S.directionalLights.needsUpdate = U, S.directionalLightShadows.needsUpdate = U, S.pointLights.needsUpdate = U, S.pointLightShadows.needsUpdate = U, S.spotLights.needsUpdate = U, S.spotLightShadows.needsUpdate = U, S.rectAreaLights.needsUpdate = U, S.hemisphereLights.needsUpdate = U;
    }
    function ju(S) {
      return S.isMeshLambertMaterial || S.isMeshToonMaterial || S.isMeshPhongMaterial || S.isMeshStandardMaterial || S.isShadowMaterial || S.isShaderMaterial && S.lights === true;
    }
    this.getActiveCubeFace = function() {
      return E;
    }, this.getActiveMipmapLevel = function() {
      return T;
    }, this.getRenderTarget = function() {
      return C;
    }, this.setRenderTargetTextures = function(S, U, G) {
      Rt.get(S.texture).__webglTexture = U, Rt.get(S.depthTexture).__webglTexture = G;
      let W = Rt.get(S);
      W.__hasExternalTextures = true, W.__autoAllocateDepthBuffer = G === void 0, W.__autoAllocateDepthBuffer || qt.has("WEBGL_multisampled_render_to_texture") === true && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), W.__useRenderToTexture = false);
    }, this.setRenderTargetFramebuffer = function(S, U) {
      let G = Rt.get(S);
      G.__webglFramebuffer = U, G.__useDefaultFramebuffer = U === void 0;
    }, this.setRenderTarget = function(S, U = 0, G = 0) {
      C = S, E = U, T = G;
      let W = true, N = null, nt = false, ht = false;
      if (S) {
        let yt = Rt.get(S);
        if (yt.__useDefaultFramebuffer !== void 0) Ct.bindFramebuffer(O.FRAMEBUFFER, null), W = false;
        else if (yt.__webglFramebuffer === void 0) A.setupRenderTarget(S);
        else if (yt.__hasExternalTextures) A.rebindTextures(S, Rt.get(S.texture).__webglTexture, Rt.get(S.depthTexture).__webglTexture);
        else if (S.depthBuffer) {
          let Mt = S.depthTexture;
          if (yt.__boundDepthTexture !== Mt) {
            if (Mt !== null && Rt.has(Mt) && (S.width !== Mt.image.width || S.height !== Mt.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            A.setupDepthRenderbuffer(S);
          }
        }
        let Ut = S.texture;
        (Ut.isData3DTexture || Ut.isDataArrayTexture || Ut.isCompressedArrayTexture) && (ht = true);
        let zt = Rt.get(S).__webglFramebuffer;
        S.isWebGLCubeRenderTarget ? (Array.isArray(zt[U]) ? N = zt[U][G] : N = zt[U], nt = true) : S.samples > 0 && A.useMultisampledRTT(S) === false ? N = Rt.get(S).__webglMultisampledFramebuffer : Array.isArray(zt) ? N = zt[G] : N = zt, R.copy(S.viewport), z.copy(S.scissor), L = S.scissorTest;
      } else R.copy(gt).multiplyScalar(V).floor(), z.copy(Tt).multiplyScalar(V).floor(), L = Ht;
      if (Ct.bindFramebuffer(O.FRAMEBUFFER, N) && W && Ct.drawBuffers(S, N), Ct.viewport(R), Ct.scissor(z), Ct.setScissorTest(L), nt) {
        let yt = Rt.get(S.texture);
        O.framebufferTexture2D(O.FRAMEBUFFER, O.COLOR_ATTACHMENT0, O.TEXTURE_CUBE_MAP_POSITIVE_X + U, yt.__webglTexture, G);
      } else if (ht) {
        let yt = Rt.get(S.texture), Ut = U || 0;
        O.framebufferTextureLayer(O.FRAMEBUFFER, O.COLOR_ATTACHMENT0, yt.__webglTexture, G || 0, Ut);
      }
      M = -1;
    }, this.readRenderTargetPixels = function(S, U, G, W, N, nt, ht) {
      if (!(S && S.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let vt = Rt.get(S).__webglFramebuffer;
      if (S.isWebGLCubeRenderTarget && ht !== void 0 && (vt = vt[ht]), vt) {
        Ct.bindFramebuffer(O.FRAMEBUFFER, vt);
        try {
          let yt = S.texture, Ut = yt.format, zt = yt.type;
          if (!Yt.textureFormatReadable(Ut)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!Yt.textureTypeReadable(zt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          U >= 0 && U <= S.width - W && G >= 0 && G <= S.height - N && O.readPixels(U, G, W, N, Bt.convert(Ut), Bt.convert(zt), nt);
        } finally {
          let yt = C !== null ? Rt.get(C).__webglFramebuffer : null;
          Ct.bindFramebuffer(O.FRAMEBUFFER, yt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(S, U, G, W, N, nt, ht) {
      if (!(S && S.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let vt = Rt.get(S).__webglFramebuffer;
      if (S.isWebGLCubeRenderTarget && ht !== void 0 && (vt = vt[ht]), vt) {
        let yt = S.texture, Ut = yt.format, zt = yt.type;
        if (!Yt.textureFormatReadable(Ut)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!Yt.textureTypeReadable(zt)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (U >= 0 && U <= S.width - W && G >= 0 && G <= S.height - N) {
          Ct.bindFramebuffer(O.FRAMEBUFFER, vt);
          let Mt = O.createBuffer();
          O.bindBuffer(O.PIXEL_PACK_BUFFER, Mt), O.bufferData(O.PIXEL_PACK_BUFFER, nt.byteLength, O.STREAM_READ), O.readPixels(U, G, W, N, Bt.convert(Ut), Bt.convert(zt), 0);
          let jt = C !== null ? Rt.get(C).__webglFramebuffer : null;
          Ct.bindFramebuffer(O.FRAMEBUFFER, jt);
          let le = O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return O.flush(), await nd(O, le, 4), O.bindBuffer(O.PIXEL_PACK_BUFFER, Mt), O.getBufferSubData(O.PIXEL_PACK_BUFFER, 0, nt), O.deleteBuffer(Mt), O.deleteSync(le), nt;
        } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(S, U = null, G = 0) {
      S.isTexture !== true && (Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."), U = arguments[0] || null, S = arguments[1]);
      let W = Math.pow(2, -G), N = Math.floor(S.image.width * W), nt = Math.floor(S.image.height * W), ht = U !== null ? U.x : 0, vt = U !== null ? U.y : 0;
      A.setTexture2D(S, 0), O.copyTexSubImage2D(O.TEXTURE_2D, G, 0, 0, ht, vt, N, nt), Ct.unbindTexture();
    }, this.copyTextureToTexture = function(S, U, G = null, W = null, N = 0) {
      S.isTexture !== true && (Vs("WebGLRenderer: copyTextureToTexture function signature has changed."), W = arguments[0] || null, S = arguments[1], U = arguments[2], N = arguments[3] || 0, G = null);
      let nt, ht, vt, yt, Ut, zt, Mt, jt, le, he = S.isCompressedTexture ? S.mipmaps[N] : S.image;
      G !== null ? (nt = G.max.x - G.min.x, ht = G.max.y - G.min.y, vt = G.isBox3 ? G.max.z - G.min.z : 1, yt = G.min.x, Ut = G.min.y, zt = G.isBox3 ? G.min.z : 0) : (nt = he.width, ht = he.height, vt = he.depth || 1, yt = 0, Ut = 0, zt = 0), W !== null ? (Mt = W.x, jt = W.y, le = W.z) : (Mt = 0, jt = 0, le = 0);
      let We = Bt.convert(U.format), Jt = Bt.convert(U.type), Et;
      U.isData3DTexture ? (A.setTexture3D(U, 0), Et = O.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (A.setTexture2DArray(U, 0), Et = O.TEXTURE_2D_ARRAY) : (A.setTexture2D(U, 0), Et = O.TEXTURE_2D), O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL, U.flipY), O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha), O.pixelStorei(O.UNPACK_ALIGNMENT, U.unpackAlignment);
      let Cn = O.getParameter(O.UNPACK_ROW_LENGTH), Qt = O.getParameter(O.UNPACK_IMAGE_HEIGHT), hn = O.getParameter(O.UNPACK_SKIP_PIXELS), Bi = O.getParameter(O.UNPACK_SKIP_ROWS), qe = O.getParameter(O.UNPACK_SKIP_IMAGES);
      O.pixelStorei(O.UNPACK_ROW_LENGTH, he.width), O.pixelStorei(O.UNPACK_IMAGE_HEIGHT, he.height), O.pixelStorei(O.UNPACK_SKIP_PIXELS, yt), O.pixelStorei(O.UNPACK_SKIP_ROWS, Ut), O.pixelStorei(O.UNPACK_SKIP_IMAGES, zt);
      let Us = S.isDataArrayTexture || S.isData3DTexture, ue = U.isDataArrayTexture || U.isData3DTexture;
      if (S.isRenderTargetTexture || S.isDepthTexture) {
        let Mn = Rt.get(S), Fs = Rt.get(U), en = Rt.get(Mn.__renderTarget), Yn = Rt.get(Fs.__renderTarget);
        Ct.bindFramebuffer(O.READ_FRAMEBUFFER, en.__webglFramebuffer), Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER, Yn.__webglFramebuffer);
        for (let Zn = 0; Zn < vt; Zn++) Us && O.framebufferTextureLayer(O.READ_FRAMEBUFFER, O.COLOR_ATTACHMENT0, Rt.get(S).__webglTexture, N, zt + Zn), S.isDepthTexture ? (ue && O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER, O.COLOR_ATTACHMENT0, Rt.get(U).__webglTexture, N, le + Zn), O.blitFramebuffer(yt, Ut, nt, ht, Mt, jt, nt, ht, O.DEPTH_BUFFER_BIT, O.NEAREST)) : ue ? O.copyTexSubImage3D(Et, N, Mt, jt, le + Zn, yt, Ut, nt, ht) : O.copyTexSubImage2D(Et, N, Mt, jt, le + Zn, yt, Ut, nt, ht);
        Ct.bindFramebuffer(O.READ_FRAMEBUFFER, null), Ct.bindFramebuffer(O.DRAW_FRAMEBUFFER, null);
      } else ue ? S.isDataTexture || S.isData3DTexture ? O.texSubImage3D(Et, N, Mt, jt, le, nt, ht, vt, We, Jt, he.data) : U.isCompressedArrayTexture ? O.compressedTexSubImage3D(Et, N, Mt, jt, le, nt, ht, vt, We, he.data) : O.texSubImage3D(Et, N, Mt, jt, le, nt, ht, vt, We, Jt, he) : S.isDataTexture ? O.texSubImage2D(O.TEXTURE_2D, N, Mt, jt, nt, ht, We, Jt, he.data) : S.isCompressedTexture ? O.compressedTexSubImage2D(O.TEXTURE_2D, N, Mt, jt, he.width, he.height, We, he.data) : O.texSubImage2D(O.TEXTURE_2D, N, Mt, jt, nt, ht, We, Jt, he);
      O.pixelStorei(O.UNPACK_ROW_LENGTH, Cn), O.pixelStorei(O.UNPACK_IMAGE_HEIGHT, Qt), O.pixelStorei(O.UNPACK_SKIP_PIXELS, hn), O.pixelStorei(O.UNPACK_SKIP_ROWS, Bi), O.pixelStorei(O.UNPACK_SKIP_IMAGES, qe), N === 0 && U.generateMipmaps && O.generateMipmap(Et), Ct.unbindTexture();
    }, this.copyTextureToTexture3D = function(S, U, G = null, W = null, N = 0) {
      return S.isTexture !== true && (Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."), G = arguments[0] || null, W = arguments[1] || null, S = arguments[2], U = arguments[3], N = arguments[4] || 0), Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(S, U, G, W, N);
    }, this.initRenderTarget = function(S) {
      Rt.get(S).__webglFramebuffer === void 0 && A.setupRenderTarget(S);
    }, this.initTexture = function(S) {
      S.isCubeTexture ? A.setTextureCube(S, 0) : S.isData3DTexture ? A.setTexture3D(S, 0) : S.isDataArrayTexture || S.isCompressedArrayTexture ? A.setTexture2DArray(S, 0) : A.setTexture2D(S, 0), Ct.unbindTexture();
    }, this.resetState = function() {
      E = 0, T = 0, C = null, Ct.reset(), ae.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return zn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    let e = this.getContext();
    e.drawingBufferColorspace = Nt._getDrawingBufferColorSpace(t), e.unpackColorSpace = Nt._getUnpackColorSpace();
  }
};
var gs = class extends de {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new be(), this.environmentIntensity = 1, this.environmentRotation = new be(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
};
var Ch = new I();
var Ph = new Vt();
var Ih = new Vt();
var e_ = new I();
var Lh = new St();
var Fr = new I();
var ya = new oi();
var Dh = new St();
var Ma = new Ri();
var io = class extends Lt {
  constructor(t, e) {
    super(t, e), this.isSkinnedMesh = true, this.type = "SkinnedMesh", this.bindMode = Ic, this.bindMatrix = new St(), this.bindMatrixInverse = new St(), this.boundingBox = null, this.boundingSphere = null;
  }
  computeBoundingBox() {
    let t = this.geometry;
    this.boundingBox === null && (this.boundingBox = new ri()), this.boundingBox.makeEmpty();
    let e = t.getAttribute("position");
    for (let n = 0; n < e.count; n++) this.getVertexPosition(n, Fr), this.boundingBox.expandByPoint(Fr);
  }
  computeBoundingSphere() {
    let t = this.geometry;
    this.boundingSphere === null && (this.boundingSphere = new oi()), this.boundingSphere.makeEmpty();
    let e = t.getAttribute("position");
    for (let n = 0; n < e.count; n++) this.getVertexPosition(n, Fr), this.boundingSphere.expandByPoint(Fr);
  }
  copy(t, e) {
    return super.copy(t, e), this.bindMode = t.bindMode, this.bindMatrix.copy(t.bindMatrix), this.bindMatrixInverse.copy(t.bindMatrixInverse), this.skeleton = t.skeleton, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  raycast(t, e) {
    let n = this.material, i = this.matrixWorld;
    n !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), ya.copy(this.boundingSphere), ya.applyMatrix4(i), t.ray.intersectsSphere(ya) !== false && (Dh.copy(i).invert(), Ma.copy(t.ray).applyMatrix4(Dh), !(this.boundingBox !== null && Ma.intersectsBox(this.boundingBox) === false) && this._computeIntersections(t, e, Ma)));
  }
  getVertexPosition(t, e) {
    return super.getVertexPosition(t, e), this.applyBoneTransform(t, e), e;
  }
  bind(t, e) {
    this.skeleton = t, e === void 0 && (this.updateMatrixWorld(true), this.skeleton.calculateInverses(), e = this.matrixWorld), this.bindMatrix.copy(e), this.bindMatrixInverse.copy(e).invert();
  }
  pose() {
    this.skeleton.pose();
  }
  normalizeSkinWeights() {
    let t = new Vt(), e = this.geometry.attributes.skinWeight;
    for (let n = 0, i = e.count; n < i; n++) {
      t.fromBufferAttribute(e, n);
      let r = 1 / t.manhattanLength();
      r !== 1 / 0 ? t.multiplyScalar(r) : t.set(1, 0, 0, 0), e.setXYZW(n, t.x, t.y, t.z, t.w);
    }
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.bindMode === Ic ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === Tf ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode);
  }
  applyBoneTransform(t, e) {
    let n = this.skeleton, i = this.geometry;
    Ph.fromBufferAttribute(i.attributes.skinIndex, t), Ih.fromBufferAttribute(i.attributes.skinWeight, t), Ch.copy(e).applyMatrix4(this.bindMatrix), e.set(0, 0, 0);
    for (let r = 0; r < 4; r++) {
      let o = Ih.getComponent(r);
      if (o !== 0) {
        let a = Ph.getComponent(r);
        Lh.multiplyMatrices(n.bones[a].matrixWorld, n.boneInverses[a]), e.addScaledVector(e_.copy(Ch).applyMatrix4(Lh), o);
      }
    }
    return e.applyMatrix4(this.bindMatrixInverse);
  }
};
var _s = class extends de {
  constructor() {
    super(), this.isBone = true, this.type = "Bone";
  }
};
var El = class extends Ie {
  constructor(t = null, e = 1, n = 1, i, r, o, a, l, c = Ne, h = Ne, u, f) {
    super(null, o, a, l, c, h, i, r, u, f), this.isDataTexture = true, this.image = { data: t, width: e, height: n }, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
};
var Uh = new St();
var n_ = new St();
var so = class s13 {
  constructor(t = [], e = []) {
    this.uuid = di(), this.bones = t.slice(0), this.boneInverses = e, this.boneMatrices = null, this.boneTexture = null, this.init();
  }
  init() {
    let t = this.bones, e = this.boneInverses;
    if (this.boneMatrices = new Float32Array(t.length * 16), e.length === 0) this.calculateInverses();
    else if (t.length !== e.length) {
      console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."), this.boneInverses = [];
      for (let n = 0, i = this.bones.length; n < i; n++) this.boneInverses.push(new St());
    }
  }
  calculateInverses() {
    this.boneInverses.length = 0;
    for (let t = 0, e = this.bones.length; t < e; t++) {
      let n = new St();
      this.bones[t] && n.copy(this.bones[t].matrixWorld).invert(), this.boneInverses.push(n);
    }
  }
  pose() {
    for (let t = 0, e = this.bones.length; t < e; t++) {
      let n = this.bones[t];
      n && n.matrixWorld.copy(this.boneInverses[t]).invert();
    }
    for (let t = 0, e = this.bones.length; t < e; t++) {
      let n = this.bones[t];
      n && (n.parent && n.parent.isBone ? (n.matrix.copy(n.parent.matrixWorld).invert(), n.matrix.multiply(n.matrixWorld)) : n.matrix.copy(n.matrixWorld), n.matrix.decompose(n.position, n.quaternion, n.scale));
    }
  }
  update() {
    let t = this.bones, e = this.boneInverses, n = this.boneMatrices, i = this.boneTexture;
    for (let r = 0, o = t.length; r < o; r++) {
      let a = t[r] ? t[r].matrixWorld : n_;
      Uh.multiplyMatrices(a, e[r]), Uh.toArray(n, r * 16);
    }
    i !== null && (i.needsUpdate = true);
  }
  clone() {
    return new s13(this.bones, this.boneInverses);
  }
  computeBoneTexture() {
    let t = Math.sqrt(this.bones.length * 4);
    t = Math.ceil(t / 4) * 4, t = Math.max(t, 4);
    let e = new Float32Array(t * t * 4);
    e.set(this.boneMatrices);
    let n = new El(e, t, t, ke, sn);
    return n.needsUpdate = true, this.boneMatrices = e, this.boneTexture = n, this;
  }
  getBoneByName(t) {
    for (let e = 0, n = this.bones.length; e < n; e++) {
      let i = this.bones[e];
      if (i.name === t) return i;
    }
  }
  dispose() {
    this.boneTexture !== null && (this.boneTexture.dispose(), this.boneTexture = null);
  }
  fromJSON(t, e) {
    this.uuid = t.uuid;
    for (let n = 0, i = t.bones.length; n < i; n++) {
      let r = t.bones[n], o = e[r];
      o === void 0 && (console.warn("THREE.Skeleton: No bone found with UUID:", r), o = new _s()), this.bones.push(o), this.boneInverses.push(new St().fromArray(t.boneInverses[n]));
    }
    return this.init(), this;
  }
  toJSON() {
    let t = { metadata: { version: 4.6, type: "Skeleton", generator: "Skeleton.toJSON" }, bones: [], boneInverses: [] };
    t.uuid = this.uuid;
    let e = this.bones, n = this.boneInverses;
    for (let i = 0, r = e.length; i < r; i++) {
      let o = e[i];
      t.bones.push(o.uuid);
      let a = n[i];
      t.boneInverses.push(a.toArray());
    }
    return t;
  }
};
var Ks = class extends En {
  static get type() {
    return "LineBasicMaterial";
  }
  constructor(t) {
    super(), this.isLineBasicMaterial = true, this.color = new bt(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin, this.fog = t.fog, this;
  }
};
var ro = new I();
var oo = new I();
var Fh = new St();
var ks = new Ri();
var Nr = new oi();
var ba = new I();
var Nh = new I();
var ao = class extends de {
  constructor(t = new Oe(), e = new Ks()) {
    super(), this.isLine = true, this.type = "Line", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  computeLineDistances() {
    let t = this.geometry;
    if (t.index === null) {
      let e = t.attributes.position, n = [0];
      for (let i = 1, r = e.count; i < r; i++) ro.fromBufferAttribute(e, i - 1), oo.fromBufferAttribute(e, i), n[i] = n[i - 1], n[i] += ro.distanceTo(oo);
      t.setAttribute("lineDistance", new me(n, 1));
    } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(t, e) {
    let n = this.geometry, i = this.matrixWorld, r = t.params.Line.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Nr.copy(n.boundingSphere), Nr.applyMatrix4(i), Nr.radius += r, t.ray.intersectsSphere(Nr) === false) return;
    Fh.copy(i).invert(), ks.copy(t.ray).applyMatrix4(Fh);
    let a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = this.isLineSegments ? 2 : 1, h = n.index, f = n.attributes.position;
    if (h !== null) {
      let d = Math.max(0, o.start), g = Math.min(h.count, o.start + o.count);
      for (let _ = d, m = g - 1; _ < m; _ += c) {
        let p = h.getX(_), w = h.getX(_ + 1), x = Or(this, t, ks, l, p, w);
        x && e.push(x);
      }
      if (this.isLineLoop) {
        let _ = h.getX(g - 1), m = h.getX(d), p = Or(this, t, ks, l, _, m);
        p && e.push(p);
      }
    } else {
      let d = Math.max(0, o.start), g = Math.min(f.count, o.start + o.count);
      for (let _ = d, m = g - 1; _ < m; _ += c) {
        let p = Or(this, t, ks, l, _, _ + 1);
        p && e.push(p);
      }
      if (this.isLineLoop) {
        let _ = Or(this, t, ks, l, g - 1, d);
        _ && e.push(_);
      }
    }
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      let i = e[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = i.length; r < o; r++) {
          let a = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
};
function Or(s18, t, e, n, i, r) {
  let o = s18.geometry.attributes.position;
  if (ro.fromBufferAttribute(o, i), oo.fromBufferAttribute(o, r), e.distanceSqToSegment(ro, oo, ba, Nh) > n) return;
  ba.applyMatrix4(s18.matrixWorld);
  let l = t.ray.origin.distanceTo(ba);
  if (!(l < t.near || l > t.far)) return { distance: l, point: Nh.clone().applyMatrix4(s18.matrixWorld), index: i, face: null, faceIndex: null, barycoord: null, object: s18 };
}
var lo = class extends Ie {
  constructor(t, e, n, i, r, o, a, l, c) {
    super(t, e, n, i, r, o, a, l, c), this.isCanvasTexture = true, this.needsUpdate = true;
  }
};
var co = class {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200;
  }
  getPoint() {
    return console.warn("THREE.Curve: .getPoint() not implemented."), null;
  }
  getPointAt(t, e) {
    let n = this.getUtoTmapping(t);
    return this.getPoint(n, e);
  }
  getPoints(t = 5) {
    let e = [];
    for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
    return e;
  }
  getSpacedPoints(t = 5) {
    let e = [];
    for (let n = 0; n <= t; n++) e.push(this.getPointAt(n / t));
    return e;
  }
  getLength() {
    let t = this.getLengths();
    return t[t.length - 1];
  }
  getLengths(t = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate) return this.cacheArcLengths;
    this.needsUpdate = false;
    let e = [], n, i = this.getPoint(0), r = 0;
    e.push(0);
    for (let o = 1; o <= t; o++) n = this.getPoint(o / t), r += n.distanceTo(i), e.push(r), i = n;
    return this.cacheArcLengths = e, e;
  }
  updateArcLengths() {
    this.needsUpdate = true, this.getLengths();
  }
  getUtoTmapping(t, e) {
    let n = this.getLengths(), i = 0, r = n.length, o;
    e ? o = e : o = t * n[r - 1];
    let a = 0, l = r - 1, c;
    for (; a <= l; ) if (i = Math.floor(a + (l - a) / 2), c = n[i] - o, c < 0) a = i + 1;
    else if (c > 0) l = i - 1;
    else {
      l = i;
      break;
    }
    if (i = l, n[i] === o) return i / (r - 1);
    let h = n[i], f = n[i + 1] - h, d = (o - h) / f;
    return (i + d) / (r - 1);
  }
  getTangent(t, e) {
    let i = t - 1e-4, r = t + 1e-4;
    i < 0 && (i = 0), r > 1 && (r = 1);
    let o = this.getPoint(i), a = this.getPoint(r), l = e || (o.isVector2 ? new At() : new I());
    return l.copy(a).sub(o).normalize(), l;
  }
  getTangentAt(t, e) {
    let n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    let n = new I(), i = [], r = [], o = [], a = new I(), l = new St();
    for (let d = 0; d <= t; d++) {
      let g = d / t;
      i[d] = this.getTangentAt(g, new I());
    }
    r[0] = new I(), o[0] = new I();
    let c = Number.MAX_VALUE, h = Math.abs(i[0].x), u = Math.abs(i[0].y), f = Math.abs(i[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), f <= c && n.set(0, 0, 1), a.crossVectors(i[0], n).normalize(), r[0].crossVectors(i[0], a), o[0].crossVectors(i[0], r[0]);
    for (let d = 1; d <= t; d++) {
      if (r[d] = r[d - 1].clone(), o[d] = o[d - 1].clone(), a.crossVectors(i[d - 1], i[d]), a.length() > Number.EPSILON) {
        a.normalize();
        let g = Math.acos(Se(i[d - 1].dot(i[d]), -1, 1));
        r[d].applyMatrix4(l.makeRotationAxis(a, g));
      }
      o[d].crossVectors(i[d], r[d]);
    }
    if (e === true) {
      let d = Math.acos(Se(r[0].dot(r[t]), -1, 1));
      d /= t, i[0].dot(a.crossVectors(r[0], r[t])) > 0 && (d = -d);
      for (let g = 1; g <= t; g++) r[g].applyMatrix4(l.makeRotationAxis(i[g], d * g)), o[g].crossVectors(i[g], r[g]);
    }
    return { tangents: i, normals: r, binormals: o };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
  toJSON() {
    let t = { metadata: { version: 4.6, type: "Curve", generator: "Curve.toJSON" } };
    return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t;
  }
  fromJSON(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
};
var Js = class s14 extends Oe {
  constructor(t = 1, e = 1, n = 1, i = 32, r = 1, o = false, a = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: t, radiusBottom: e, height: n, radialSegments: i, heightSegments: r, openEnded: o, thetaStart: a, thetaLength: l };
    let c = this;
    i = Math.floor(i), r = Math.floor(r);
    let h = [], u = [], f = [], d = [], g = 0, _ = [], m = n / 2, p = 0;
    w(), o === false && (t > 0 && x(true), e > 0 && x(false)), this.setIndex(h), this.setAttribute("position", new me(u, 3)), this.setAttribute("normal", new me(f, 3)), this.setAttribute("uv", new me(d, 2));
    function w() {
      let v = new I(), P = new I(), E = 0, T = (e - t) / n;
      for (let C = 0; C <= r; C++) {
        let M = [], y = C / r, R = y * (e - t) + t;
        for (let z = 0; z <= i; z++) {
          let L = z / i, k = L * l + a, X = Math.sin(k), B = Math.cos(k);
          P.x = R * X, P.y = -y * n + m, P.z = R * B, u.push(P.x, P.y, P.z), v.set(X, T, B).normalize(), f.push(v.x, v.y, v.z), d.push(L, 1 - y), M.push(g++);
        }
        _.push(M);
      }
      for (let C = 0; C < i; C++) for (let M = 0; M < r; M++) {
        let y = _[M][C], R = _[M + 1][C], z = _[M + 1][C + 1], L = _[M][C + 1];
        (t > 0 || M !== 0) && (h.push(y, R, L), E += 3), (e > 0 || M !== r - 1) && (h.push(R, z, L), E += 3);
      }
      c.addGroup(p, E, 0), p += E;
    }
    function x(v) {
      let P = g, E = new At(), T = new I(), C = 0, M = v === true ? t : e, y = v === true ? 1 : -1;
      for (let z = 1; z <= i; z++) u.push(0, m * y, 0), f.push(0, y, 0), d.push(0.5, 0.5), g++;
      let R = g;
      for (let z = 0; z <= i; z++) {
        let k = z / i * l + a, X = Math.cos(k), B = Math.sin(k);
        T.x = M * B, T.y = m * y, T.z = M * X, u.push(T.x, T.y, T.z), f.push(0, y, 0), E.x = X * 0.5 + 0.5, E.y = B * 0.5 * y + 0.5, d.push(E.x, E.y), g++;
      }
      for (let z = 0; z < i; z++) {
        let L = P + z, k = R + z;
        v === true ? h.push(k, k + 1, L) : h.push(k + 1, k, L), C += 3;
      }
      c.addGroup(p, C, v === true ? 1 : 2), p += C;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s14(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
};
var i_ = { triangulate: function(s18, t, e = 2) {
  let n = t && t.length, i = n ? t[0] * e : s18.length, r = fu(s18, 0, i, e, true), o = [];
  if (!r || r.next === r.prev) return o;
  let a, l, c, h, u, f, d;
  if (n && (r = l_(s18, t, r, e)), s18.length > 80 * e) {
    a = c = s18[0], l = h = s18[1];
    for (let g = e; g < i; g += e) u = s18[g], f = s18[g + 1], u < a && (a = u), f < l && (l = f), u > c && (c = u), f > h && (h = f);
    d = Math.max(c - a, h - l), d = d !== 0 ? 32767 / d : 0;
  }
  return Qs(r, o, e, a, l, d, 0), o;
} };
function fu(s18, t, e, n, i) {
  let r, o;
  if (i === v_(s18, t, e, n) > 0) for (r = t; r < e; r += n) o = Oh(r, s18[r], s18[r + 1], o);
  else for (r = e - n; r >= t; r -= n) o = Oh(r, s18[r], s18[r + 1], o);
  return o && Co(o, o.next) && (er(o), o = o.next), o;
}
function Ci(s18, t) {
  if (!s18) return s18;
  t || (t = s18);
  let e = s18, n;
  do
    if (n = false, !e.steiner && (Co(e, e.next) || pe(e.prev, e, e.next) === 0)) {
      if (er(e), e = t = e.prev, e === e.next) break;
      n = true;
    } else e = e.next;
  while (n || e !== t);
  return t;
}
function Qs(s18, t, e, n, i, r, o) {
  if (!s18) return;
  !o && r && d_(s18, n, i, r);
  let a = s18, l, c;
  for (; s18.prev !== s18.next; ) {
    if (l = s18.prev, c = s18.next, r ? r_(s18, n, i, r) : s_(s18)) {
      t.push(l.i / e | 0), t.push(s18.i / e | 0), t.push(c.i / e | 0), er(s18), s18 = c.next, a = c.next;
      continue;
    }
    if (s18 = c, s18 === a) {
      o ? o === 1 ? (s18 = o_(Ci(s18), t, e), Qs(s18, t, e, n, i, r, 2)) : o === 2 && a_(s18, t, e, n, i, r) : Qs(Ci(s18), t, e, n, i, r, 1);
      break;
    }
  }
}
function s_(s18) {
  let t = s18.prev, e = s18, n = s18.next;
  if (pe(t, e, n) >= 0) return false;
  let i = t.x, r = e.x, o = n.x, a = t.y, l = e.y, c = n.y, h = i < r ? i < o ? i : o : r < o ? r : o, u = a < l ? a < c ? a : c : l < c ? l : c, f = i > r ? i > o ? i : o : r > o ? r : o, d = a > l ? a > c ? a : c : l > c ? l : c, g = n.next;
  for (; g !== t; ) {
    if (g.x >= h && g.x <= f && g.y >= u && g.y <= d && ns(i, a, r, l, o, c, g.x, g.y) && pe(g.prev, g, g.next) >= 0) return false;
    g = g.next;
  }
  return true;
}
function r_(s18, t, e, n) {
  let i = s18.prev, r = s18, o = s18.next;
  if (pe(i, r, o) >= 0) return false;
  let a = i.x, l = r.x, c = o.x, h = i.y, u = r.y, f = o.y, d = a < l ? a < c ? a : c : l < c ? l : c, g = h < u ? h < f ? h : f : u < f ? u : f, _ = a > l ? a > c ? a : c : l > c ? l : c, m = h > u ? h > f ? h : f : u > f ? u : f, p = Tl(d, g, t, e, n), w = Tl(_, m, t, e, n), x = s18.prevZ, v = s18.nextZ;
  for (; x && x.z >= p && v && v.z <= w; ) {
    if (x.x >= d && x.x <= _ && x.y >= g && x.y <= m && x !== i && x !== o && ns(a, h, l, u, c, f, x.x, x.y) && pe(x.prev, x, x.next) >= 0 || (x = x.prevZ, v.x >= d && v.x <= _ && v.y >= g && v.y <= m && v !== i && v !== o && ns(a, h, l, u, c, f, v.x, v.y) && pe(v.prev, v, v.next) >= 0)) return false;
    v = v.nextZ;
  }
  for (; x && x.z >= p; ) {
    if (x.x >= d && x.x <= _ && x.y >= g && x.y <= m && x !== i && x !== o && ns(a, h, l, u, c, f, x.x, x.y) && pe(x.prev, x, x.next) >= 0) return false;
    x = x.prevZ;
  }
  for (; v && v.z <= w; ) {
    if (v.x >= d && v.x <= _ && v.y >= g && v.y <= m && v !== i && v !== o && ns(a, h, l, u, c, f, v.x, v.y) && pe(v.prev, v, v.next) >= 0) return false;
    v = v.nextZ;
  }
  return true;
}
function o_(s18, t, e) {
  let n = s18;
  do {
    let i = n.prev, r = n.next.next;
    !Co(i, r) && du(i, n, n.next, r) && tr(i, r) && tr(r, i) && (t.push(i.i / e | 0), t.push(n.i / e | 0), t.push(r.i / e | 0), er(n), er(n.next), n = s18 = r), n = n.next;
  } while (n !== s18);
  return Ci(n);
}
function a_(s18, t, e, n, i, r) {
  let o = s18;
  do {
    let a = o.next.next;
    for (; a !== o.prev; ) {
      if (o.i !== a.i && g_(o, a)) {
        let l = pu(o, a);
        o = Ci(o, o.next), l = Ci(l, l.next), Qs(o, t, e, n, i, r, 0), Qs(l, t, e, n, i, r, 0);
        return;
      }
      a = a.next;
    }
    o = o.next;
  } while (o !== s18);
}
function l_(s18, t, e, n) {
  let i = [], r, o, a, l, c;
  for (r = 0, o = t.length; r < o; r++) a = t[r] * n, l = r < o - 1 ? t[r + 1] * n : s18.length, c = fu(s18, a, l, n, false), c === c.next && (c.steiner = true), i.push(m_(c));
  for (i.sort(c_), r = 0; r < i.length; r++) e = h_(i[r], e);
  return e;
}
function c_(s18, t) {
  return s18.x - t.x;
}
function h_(s18, t) {
  let e = u_(s18, t);
  if (!e) return t;
  let n = pu(e, s18);
  return Ci(n, n.next), Ci(e, e.next);
}
function u_(s18, t) {
  let e = t, n = -1 / 0, i, r = s18.x, o = s18.y;
  do {
    if (o <= e.y && o >= e.next.y && e.next.y !== e.y) {
      let f = e.x + (o - e.y) * (e.next.x - e.x) / (e.next.y - e.y);
      if (f <= r && f > n && (n = f, i = e.x < e.next.x ? e : e.next, f === r)) return i;
    }
    e = e.next;
  } while (e !== t);
  if (!i) return null;
  let a = i, l = i.x, c = i.y, h = 1 / 0, u;
  e = i;
  do
    r >= e.x && e.x >= l && r !== e.x && ns(o < c ? r : n, o, l, c, o < c ? n : r, o, e.x, e.y) && (u = Math.abs(o - e.y) / (r - e.x), tr(e, s18) && (u < h || u === h && (e.x > i.x || e.x === i.x && f_(i, e))) && (i = e, h = u)), e = e.next;
  while (e !== a);
  return i;
}
function f_(s18, t) {
  return pe(s18.prev, s18, t.prev) < 0 && pe(t.next, s18, s18.next) < 0;
}
function d_(s18, t, e, n) {
  let i = s18;
  do
    i.z === 0 && (i.z = Tl(i.x, i.y, t, e, n)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next;
  while (i !== s18);
  i.prevZ.nextZ = null, i.prevZ = null, p_(i);
}
function p_(s18) {
  let t, e, n, i, r, o, a, l, c = 1;
  do {
    for (e = s18, s18 = null, r = null, o = 0; e; ) {
      for (o++, n = e, a = 0, t = 0; t < c && (a++, n = n.nextZ, !!n); t++) ;
      for (l = c; a > 0 || l > 0 && n; ) a !== 0 && (l === 0 || !n || e.z <= n.z) ? (i = e, e = e.nextZ, a--) : (i = n, n = n.nextZ, l--), r ? r.nextZ = i : s18 = i, i.prevZ = r, r = i;
      e = n;
    }
    r.nextZ = null, c *= 2;
  } while (o > 1);
  return s18;
}
function Tl(s18, t, e, n, i) {
  return s18 = (s18 - e) * i | 0, t = (t - n) * i | 0, s18 = (s18 | s18 << 8) & 16711935, s18 = (s18 | s18 << 4) & 252645135, s18 = (s18 | s18 << 2) & 858993459, s18 = (s18 | s18 << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, s18 | t << 1;
}
function m_(s18) {
  let t = s18, e = s18;
  do
    (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next;
  while (t !== s18);
  return e;
}
function ns(s18, t, e, n, i, r, o, a) {
  return (i - o) * (t - a) >= (s18 - o) * (r - a) && (s18 - o) * (n - a) >= (e - o) * (t - a) && (e - o) * (r - a) >= (i - o) * (n - a);
}
function g_(s18, t) {
  return s18.next.i !== t.i && s18.prev.i !== t.i && !__(s18, t) && (tr(s18, t) && tr(t, s18) && x_(s18, t) && (pe(s18.prev, s18, t.prev) || pe(s18, t.prev, t)) || Co(s18, t) && pe(s18.prev, s18, s18.next) > 0 && pe(t.prev, t, t.next) > 0);
}
function pe(s18, t, e) {
  return (t.y - s18.y) * (e.x - t.x) - (t.x - s18.x) * (e.y - t.y);
}
function Co(s18, t) {
  return s18.x === t.x && s18.y === t.y;
}
function du(s18, t, e, n) {
  let i = Br(pe(s18, t, e)), r = Br(pe(s18, t, n)), o = Br(pe(e, n, s18)), a = Br(pe(e, n, t));
  return !!(i !== r && o !== a || i === 0 && zr(s18, e, t) || r === 0 && zr(s18, n, t) || o === 0 && zr(e, s18, n) || a === 0 && zr(e, t, n));
}
function zr(s18, t, e) {
  return t.x <= Math.max(s18.x, e.x) && t.x >= Math.min(s18.x, e.x) && t.y <= Math.max(s18.y, e.y) && t.y >= Math.min(s18.y, e.y);
}
function Br(s18) {
  return s18 > 0 ? 1 : s18 < 0 ? -1 : 0;
}
function __(s18, t) {
  let e = s18;
  do {
    if (e.i !== s18.i && e.next.i !== s18.i && e.i !== t.i && e.next.i !== t.i && du(e, e.next, s18, t)) return true;
    e = e.next;
  } while (e !== s18);
  return false;
}
function tr(s18, t) {
  return pe(s18.prev, s18, s18.next) < 0 ? pe(s18, t, s18.next) >= 0 && pe(s18, s18.prev, t) >= 0 : pe(s18, t, s18.prev) < 0 || pe(s18, s18.next, t) < 0;
}
function x_(s18, t) {
  let e = s18, n = false, i = (s18.x + t.x) / 2, r = (s18.y + t.y) / 2;
  do
    e.y > r != e.next.y > r && e.next.y !== e.y && i < (e.next.x - e.x) * (r - e.y) / (e.next.y - e.y) + e.x && (n = !n), e = e.next;
  while (e !== s18);
  return n;
}
function pu(s18, t) {
  let e = new Al(s18.i, s18.x, s18.y), n = new Al(t.i, t.x, t.y), i = s18.next, r = t.prev;
  return s18.next = t, t.prev = s18, e.next = i, i.prev = e, n.next = e, e.prev = n, r.next = n, n.prev = r, n;
}
function Oh(s18, t, e, n) {
  let i = new Al(s18, t, e);
  return n ? (i.next = n.next, i.prev = n, n.next.prev = i, n.next = i) : (i.prev = i, i.next = i), i;
}
function er(s18) {
  s18.next.prev = s18.prev, s18.prev.next = s18.next, s18.prevZ && (s18.prevZ.nextZ = s18.nextZ), s18.nextZ && (s18.nextZ.prevZ = s18.prevZ);
}
function Al(s18, t, e) {
  this.i = s18, this.x = t, this.y = e, this.prev = null, this.next = null, this.z = 0, this.prevZ = null, this.nextZ = null, this.steiner = false;
}
function v_(s18, t, e, n) {
  let i = 0;
  for (let r = t, o = e - n; r < e; r += n) i += (s18[o] - s18[r]) * (s18[r + 1] + s18[o + 1]), o = r;
  return i;
}
var uo = class s15 {
  static area(t) {
    let e = t.length, n = 0;
    for (let i = e - 1, r = 0; r < e; i = r++) n += t[i].x * t[r].y - t[r].x * t[i].y;
    return n * 0.5;
  }
  static isClockWise(t) {
    return s15.area(t) < 0;
  }
  static triangulateShape(t, e) {
    let n = [], i = [], r = [];
    zh(t), Bh(n, t);
    let o = t.length;
    e.forEach(zh);
    for (let l = 0; l < e.length; l++) i.push(o), o += e[l].length, Bh(n, e[l]);
    let a = i_.triangulate(n, i);
    for (let l = 0; l < a.length; l += 3) r.push(a.slice(l, l + 3));
    return r;
  }
};
function zh(s18) {
  let t = s18.length;
  t > 2 && s18[t - 1].equals(s18[0]) && s18.pop();
}
function Bh(s18, t) {
  for (let e = 0; e < t.length; e++) s18.push(t[e].x), s18.push(t[e].y);
}
var fo = class s16 extends Oe {
  constructor(t = 1, e = 32, n = 16, i = 0, r = Math.PI * 2, o = 0, a = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: t, widthSegments: e, heightSegments: n, phiStart: i, phiLength: r, thetaStart: o, thetaLength: a }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
    let l = Math.min(o + a, Math.PI), c = 0, h = [], u = new I(), f = new I(), d = [], g = [], _ = [], m = [];
    for (let p = 0; p <= n; p++) {
      let w = [], x = p / n, v = 0;
      p === 0 && o === 0 ? v = 0.5 / e : p === n && l === Math.PI && (v = -0.5 / e);
      for (let P = 0; P <= e; P++) {
        let E = P / e;
        u.x = -t * Math.cos(i + E * r) * Math.sin(o + x * a), u.y = t * Math.cos(o + x * a), u.z = t * Math.sin(i + E * r) * Math.sin(o + x * a), g.push(u.x, u.y, u.z), f.copy(u).normalize(), _.push(f.x, f.y, f.z), m.push(E + v, 1 - x), w.push(c++);
      }
      h.push(w);
    }
    for (let p = 0; p < n; p++) for (let w = 0; w < e; w++) {
      let x = h[p][w + 1], v = h[p][w], P = h[p + 1][w], E = h[p + 1][w + 1];
      (p !== 0 || o > 0) && d.push(x, v, E), (p !== n - 1 || l < Math.PI) && d.push(v, P, E);
    }
    this.setIndex(d), this.setAttribute("position", new me(g, 3)), this.setAttribute("normal", new me(_, 3)), this.setAttribute("uv", new me(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s16(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
};
var Te = class extends En {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(t) {
    super(), this.isMeshStandardMaterial = true, this.defines = { STANDARD: "" }, this.color = new bt(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new bt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = To, this.normalScale = new At(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new be(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
};
var xs = class extends En {
  static get type() {
    return "MeshPhongMaterial";
  }
  constructor(t) {
    super(), this.isMeshPhongMaterial = true, this.color = new bt(16777215), this.specular = new bt(1118481), this.shininess = 30, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new bt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = To, this.normalScale = new At(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new be(), this.combine = wo, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.specular.copy(t.specular), this.shininess = t.shininess, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
};
var po = class extends En {
  static get type() {
    return "MeshLambertMaterial";
  }
  constructor(t) {
    super(), this.isMeshLambertMaterial = true, this.color = new bt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new bt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = To, this.normalScale = new At(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new be(), this.combine = wo, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
};
function kr(s18, t, e) {
  return !s18 || !e && s18.constructor === t ? s18 : typeof t.BYTES_PER_ELEMENT == "number" ? new t(s18) : Array.prototype.slice.call(s18);
}
function y_(s18) {
  return ArrayBuffer.isView(s18) && !(s18 instanceof DataView);
}
function M_(s18) {
  function t(i, r) {
    return s18[i] - s18[r];
  }
  let e = s18.length, n = new Array(e);
  for (let i = 0; i !== e; ++i) n[i] = i;
  return n.sort(t), n;
}
function kh(s18, t, e) {
  let n = s18.length, i = new s18.constructor(n);
  for (let r = 0, o = 0; o !== n; ++r) {
    let a = e[r] * t;
    for (let l = 0; l !== t; ++l) i[o++] = s18[a + l];
  }
  return i;
}
function mu(s18, t, e, n) {
  let i = 1, r = s18[0];
  for (; r !== void 0 && r[n] === void 0; ) r = s18[i++];
  if (r === void 0) return;
  let o = r[n];
  if (o !== void 0) if (Array.isArray(o)) do
    o = r[n], o !== void 0 && (t.push(r.time), e.push.apply(e, o)), r = s18[i++];
  while (r !== void 0);
  else if (o.toArray !== void 0) do
    o = r[n], o !== void 0 && (t.push(r.time), o.toArray(e, e.length)), r = s18[i++];
  while (r !== void 0);
  else do
    o = r[n], o !== void 0 && (t.push(r.time), e.push(o)), r = s18[i++];
  while (r !== void 0);
}
var vs = class {
  constructor(t, e, n, i) {
    this.parameterPositions = t, this._cachedIndex = 0, this.resultBuffer = i !== void 0 ? i : new e.constructor(n), this.sampleValues = e, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(t) {
    let e = this.parameterPositions, n = this._cachedIndex, i = e[n], r = e[n - 1];
    n: {
      t: {
        let o;
        e: {
          i: if (!(t < i)) {
            for (let a = n + 2; ; ) {
              if (i === void 0) {
                if (t < r) break i;
                return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
              }
              if (n === a) break;
              if (r = i, i = e[++n], t < i) break t;
            }
            o = e.length;
            break e;
          }
          if (!(t >= r)) {
            let a = e[1];
            t < a && (n = 2, r = a);
            for (let l = n - 2; ; ) {
              if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
              if (n === l) break;
              if (i = r, r = e[--n - 1], t >= r) break t;
            }
            o = n, n = 0;
            break e;
          }
          break n;
        }
        for (; n < o; ) {
          let a = n + o >>> 1;
          t < e[a] ? o = a : n = a + 1;
        }
        if (i = e[n], r = e[n - 1], r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
        if (i === void 0) return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
      }
      this._cachedIndex = n, this.intervalChanged_(n, r, i);
    }
    return this.interpolate_(n, r, t, i);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(t) {
    let e = this.resultBuffer, n = this.sampleValues, i = this.valueSize, r = t * i;
    for (let o = 0; o !== i; ++o) e[o] = n[r + o];
    return e;
  }
  interpolate_() {
    throw new Error("call to abstract method");
  }
  intervalChanged_() {
  }
};
var Rl = class extends vs {
  constructor(t, e, n, i) {
    super(t, e, n, i), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = { endingStart: Lc, endingEnd: Lc };
  }
  intervalChanged_(t, e, n) {
    let i = this.parameterPositions, r = t - 2, o = t + 1, a = i[r], l = i[o];
    if (a === void 0) switch (this.getSettings_().endingStart) {
      case Dc:
        r = t, a = 2 * e - n;
        break;
      case Uc:
        r = i.length - 2, a = e + i[r] - i[r + 1];
        break;
      default:
        r = t, a = n;
    }
    if (l === void 0) switch (this.getSettings_().endingEnd) {
      case Dc:
        o = t, l = 2 * n - e;
        break;
      case Uc:
        o = 1, l = n + i[1] - i[0];
        break;
      default:
        o = t - 1, l = e;
    }
    let c = (n - e) * 0.5, h = this.valueSize;
    this._weightPrev = c / (e - a), this._weightNext = c / (l - n), this._offsetPrev = r * h, this._offsetNext = o * h;
  }
  interpolate_(t, e, n, i) {
    let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = t * a, c = l - a, h = this._offsetPrev, u = this._offsetNext, f = this._weightPrev, d = this._weightNext, g = (n - e) / (i - e), _ = g * g, m = _ * g, p = -f * m + 2 * f * _ - f * g, w = (1 + f) * m + (-1.5 - 2 * f) * _ + (-0.5 + f) * g + 1, x = (-1 - d) * m + (1.5 + d) * _ + 0.5 * g, v = d * m - d * _;
    for (let P = 0; P !== a; ++P) r[P] = p * o[h + P] + w * o[c + P] + x * o[l + P] + v * o[u + P];
    return r;
  }
};
var Cl = class extends vs {
  constructor(t, e, n, i) {
    super(t, e, n, i);
  }
  interpolate_(t, e, n, i) {
    let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = t * a, c = l - a, h = (n - e) / (i - e), u = 1 - h;
    for (let f = 0; f !== a; ++f) r[f] = o[c + f] * u + o[l + f] * h;
    return r;
  }
};
var Pl = class extends vs {
  constructor(t, e, n, i) {
    super(t, e, n, i);
  }
  interpolate_(t) {
    return this.copySampleValue_(t - 1);
  }
};
var an = class {
  constructor(t, e, n, i) {
    if (t === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (e === void 0 || e.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
    this.name = t, this.times = kr(e, this.TimeBufferType), this.values = kr(n, this.ValueBufferType), this.setInterpolation(i || this.DefaultInterpolation);
  }
  static toJSON(t) {
    let e = t.constructor, n;
    if (e.toJSON !== this.toJSON) n = e.toJSON(t);
    else {
      n = { name: t.name, times: kr(t.times, Array), values: kr(t.values, Array) };
      let i = t.getInterpolation();
      i !== t.DefaultInterpolation && (n.interpolation = i);
    }
    return n.type = t.ValueTypeName, n;
  }
  InterpolantFactoryMethodDiscrete(t) {
    return new Pl(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodLinear(t) {
    return new Cl(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodSmooth(t) {
    return new Rl(this.times, this.values, this.getValueSize(), t);
  }
  setInterpolation(t) {
    let e;
    switch (t) {
      case qr:
        e = this.InterpolantFactoryMethodDiscrete;
        break;
      case ll:
        e = this.InterpolantFactoryMethodLinear;
        break;
      case Yo:
        e = this.InterpolantFactoryMethodSmooth;
        break;
    }
    if (e === void 0) {
      let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (this.createInterpolant === void 0) if (t !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
      else throw new Error(n);
      return console.warn("THREE.KeyframeTrack:", n), this;
    }
    return this.createInterpolant = e, this;
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return qr;
      case this.InterpolantFactoryMethodLinear:
        return ll;
      case this.InterpolantFactoryMethodSmooth:
        return Yo;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(t) {
    if (t !== 0) {
      let e = this.times;
      for (let n = 0, i = e.length; n !== i; ++n) e[n] += t;
    }
    return this;
  }
  scale(t) {
    if (t !== 1) {
      let e = this.times;
      for (let n = 0, i = e.length; n !== i; ++n) e[n] *= t;
    }
    return this;
  }
  trim(t, e) {
    let n = this.times, i = n.length, r = 0, o = i - 1;
    for (; r !== i && n[r] < t; ) ++r;
    for (; o !== -1 && n[o] > e; ) --o;
    if (++o, r !== 0 || o !== i) {
      r >= o && (o = Math.max(o, 1), r = o - 1);
      let a = this.getValueSize();
      this.times = n.slice(r, o), this.values = this.values.slice(r * a, o * a);
    }
    return this;
  }
  validate() {
    let t = true, e = this.getValueSize();
    e - Math.floor(e) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), t = false);
    let n = this.times, i = this.values, r = n.length;
    r === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), t = false);
    let o = null;
    for (let a = 0; a !== r; a++) {
      let l = n[a];
      if (typeof l == "number" && isNaN(l)) {
        console.error("THREE.KeyframeTrack: Time is not a valid number.", this, a, l), t = false;
        break;
      }
      if (o !== null && o > l) {
        console.error("THREE.KeyframeTrack: Out of order keys.", this, a, l, o), t = false;
        break;
      }
      o = l;
    }
    if (i !== void 0 && y_(i)) for (let a = 0, l = i.length; a !== l; ++a) {
      let c = i[a];
      if (isNaN(c)) {
        console.error("THREE.KeyframeTrack: Value is not a valid number.", this, a, c), t = false;
        break;
      }
    }
    return t;
  }
  optimize() {
    let t = this.times.slice(), e = this.values.slice(), n = this.getValueSize(), i = this.getInterpolation() === Yo, r = t.length - 1, o = 1;
    for (let a = 1; a < r; ++a) {
      let l = false, c = t[a], h = t[a + 1];
      if (c !== h && (a !== 1 || c !== t[0])) if (i) l = true;
      else {
        let u = a * n, f = u - n, d = u + n;
        for (let g = 0; g !== n; ++g) {
          let _ = e[u + g];
          if (_ !== e[f + g] || _ !== e[d + g]) {
            l = true;
            break;
          }
        }
      }
      if (l) {
        if (a !== o) {
          t[o] = t[a];
          let u = a * n, f = o * n;
          for (let d = 0; d !== n; ++d) e[f + d] = e[u + d];
        }
        ++o;
      }
    }
    if (r > 0) {
      t[o] = t[r];
      for (let a = r * n, l = o * n, c = 0; c !== n; ++c) e[l + c] = e[a + c];
      ++o;
    }
    return o !== t.length ? (this.times = t.slice(0, o), this.values = e.slice(0, o * n)) : (this.times = t, this.values = e), this;
  }
  clone() {
    let t = this.times.slice(), e = this.values.slice(), n = this.constructor, i = new n(this.name, t, e);
    return i.createInterpolant = this.createInterpolant, i;
  }
};
an.prototype.TimeBufferType = Float32Array;
an.prototype.ValueBufferType = Float32Array;
an.prototype.DefaultInterpolation = ll;
var ai = class extends an {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
ai.prototype.ValueTypeName = "bool";
ai.prototype.ValueBufferType = Array;
ai.prototype.DefaultInterpolation = qr;
ai.prototype.InterpolantFactoryMethodLinear = void 0;
ai.prototype.InterpolantFactoryMethodSmooth = void 0;
var mo = class extends an {
};
mo.prototype.ValueTypeName = "color";
var li = class extends an {
};
li.prototype.ValueTypeName = "number";
var Il = class extends vs {
  constructor(t, e, n, i) {
    super(t, e, n, i);
  }
  interpolate_(t, e, n, i) {
    let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = (n - e) / (i - e), c = t * a;
    for (let h = c + a; c !== h; c += 4) ie.slerpFlat(r, 0, o, c - a, o, c, l);
    return r;
  }
};
var Gn = class extends an {
  InterpolantFactoryMethodLinear(t) {
    return new Il(this.times, this.values, this.getValueSize(), t);
  }
};
Gn.prototype.ValueTypeName = "quaternion";
Gn.prototype.InterpolantFactoryMethodSmooth = void 0;
var ci = class extends an {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
ci.prototype.ValueTypeName = "string";
ci.prototype.ValueBufferType = Array;
ci.prototype.DefaultInterpolation = qr;
ci.prototype.InterpolantFactoryMethodLinear = void 0;
ci.prototype.InterpolantFactoryMethodSmooth = void 0;
var hi = class extends an {
};
hi.prototype.ValueTypeName = "vector";
var go = class {
  constructor(t = "", e = -1, n = [], i = Rf) {
    this.name = t, this.tracks = n, this.duration = e, this.blendMode = i, this.uuid = di(), this.duration < 0 && this.resetDuration();
  }
  static parse(t) {
    let e = [], n = t.tracks, i = 1 / (t.fps || 1);
    for (let o = 0, a = n.length; o !== a; ++o) e.push(S_(n[o]).scale(i));
    let r = new this(t.name, t.duration, e, t.blendMode);
    return r.uuid = t.uuid, r;
  }
  static toJSON(t) {
    let e = [], n = t.tracks, i = { name: t.name, duration: t.duration, tracks: e, uuid: t.uuid, blendMode: t.blendMode };
    for (let r = 0, o = n.length; r !== o; ++r) e.push(an.toJSON(n[r]));
    return i;
  }
  static CreateFromMorphTargetSequence(t, e, n, i) {
    let r = e.length, o = [];
    for (let a = 0; a < r; a++) {
      let l = [], c = [];
      l.push((a + r - 1) % r, a, (a + 1) % r), c.push(0, 1, 0);
      let h = M_(l);
      l = kh(l, 1, h), c = kh(c, 1, h), !i && l[0] === 0 && (l.push(r), c.push(c[0])), o.push(new li(".morphTargetInfluences[" + e[a].name + "]", l, c).scale(1 / n));
    }
    return new this(t, -1, o);
  }
  static findByName(t, e) {
    let n = t;
    if (!Array.isArray(t)) {
      let i = t;
      n = i.geometry && i.geometry.animations || i.animations;
    }
    for (let i = 0; i < n.length; i++) if (n[i].name === e) return n[i];
    return null;
  }
  static CreateClipsFromMorphTargetSequences(t, e, n) {
    let i = {}, r = /^([\w-]*?)([\d]+)$/;
    for (let a = 0, l = t.length; a < l; a++) {
      let c = t[a], h = c.name.match(r);
      if (h && h.length > 1) {
        let u = h[1], f = i[u];
        f || (i[u] = f = []), f.push(c);
      }
    }
    let o = [];
    for (let a in i) o.push(this.CreateFromMorphTargetSequence(a, i[a], e, n));
    return o;
  }
  static parseAnimation(t, e) {
    if (!t) return console.error("THREE.AnimationClip: No animation in JSONLoader data."), null;
    let n = function(u, f, d, g, _) {
      if (d.length !== 0) {
        let m = [], p = [];
        mu(d, m, p, g), m.length !== 0 && _.push(new u(f, m, p));
      }
    }, i = [], r = t.name || "default", o = t.fps || 30, a = t.blendMode, l = t.length || -1, c = t.hierarchy || [];
    for (let u = 0; u < c.length; u++) {
      let f = c[u].keys;
      if (!(!f || f.length === 0)) if (f[0].morphTargets) {
        let d = {}, g;
        for (g = 0; g < f.length; g++) if (f[g].morphTargets) for (let _ = 0; _ < f[g].morphTargets.length; _++) d[f[g].morphTargets[_]] = -1;
        for (let _ in d) {
          let m = [], p = [];
          for (let w = 0; w !== f[g].morphTargets.length; ++w) {
            let x = f[g];
            m.push(x.time), p.push(x.morphTarget === _ ? 1 : 0);
          }
          i.push(new li(".morphTargetInfluence[" + _ + "]", m, p));
        }
        l = d.length * o;
      } else {
        let d = ".bones[" + e[u].name + "]";
        n(hi, d + ".position", f, "pos", i), n(Gn, d + ".quaternion", f, "rot", i), n(hi, d + ".scale", f, "scl", i);
      }
    }
    return i.length === 0 ? null : new this(r, l, i, a);
  }
  resetDuration() {
    let t = this.tracks, e = 0;
    for (let n = 0, i = t.length; n !== i; ++n) {
      let r = this.tracks[n];
      e = Math.max(e, r.times[r.times.length - 1]);
    }
    return this.duration = e, this;
  }
  trim() {
    for (let t = 0; t < this.tracks.length; t++) this.tracks[t].trim(0, this.duration);
    return this;
  }
  validate() {
    let t = true;
    for (let e = 0; e < this.tracks.length; e++) t = t && this.tracks[e].validate();
    return t;
  }
  optimize() {
    for (let t = 0; t < this.tracks.length; t++) this.tracks[t].optimize();
    return this;
  }
  clone() {
    let t = [];
    for (let e = 0; e < this.tracks.length; e++) t.push(this.tracks[e].clone());
    return new this.constructor(this.name, this.duration, t, this.blendMode);
  }
  toJSON() {
    return this.constructor.toJSON(this);
  }
};
function b_(s18) {
  switch (s18.toLowerCase()) {
    case "scalar":
    case "double":
    case "float":
    case "number":
    case "integer":
      return li;
    case "vector":
    case "vector2":
    case "vector3":
    case "vector4":
      return hi;
    case "color":
      return mo;
    case "quaternion":
      return Gn;
    case "bool":
    case "boolean":
      return ai;
    case "string":
      return ci;
  }
  throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + s18);
}
function S_(s18) {
  if (s18.type === void 0) throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
  let t = b_(s18.type);
  if (s18.times === void 0) {
    let e = [], n = [];
    mu(s18.keys, e, n, "value"), s18.times = e, s18.values = n;
  }
  return t.parse !== void 0 ? t.parse(s18) : new t(s18.name, s18.times, s18.values, s18.interpolation);
}
var _o = { enabled: false, files: {}, add: function(s18, t) {
  this.enabled !== false && (this.files[s18] = t);
}, get: function(s18) {
  if (this.enabled !== false) return this.files[s18];
}, remove: function(s18) {
  delete this.files[s18];
}, clear: function() {
  this.files = {};
} };
var Ll = class {
  constructor(t, e, n) {
    let i = this, r = false, o = 0, a = 0, l, c = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this.itemStart = function(h) {
      a++, r === false && i.onStart !== void 0 && i.onStart(h, o, a), r = true;
    }, this.itemEnd = function(h) {
      o++, i.onProgress !== void 0 && i.onProgress(h, o, a), o === a && (r = false, i.onLoad !== void 0 && i.onLoad());
    }, this.itemError = function(h) {
      i.onError !== void 0 && i.onError(h);
    }, this.resolveURL = function(h) {
      return l ? l(h) : h;
    }, this.setURLModifier = function(h) {
      return l = h, this;
    }, this.addHandler = function(h, u) {
      return c.push(h, u), this;
    }, this.removeHandler = function(h) {
      let u = c.indexOf(h);
      return u !== -1 && c.splice(u, 2), this;
    }, this.getHandler = function(h) {
      for (let u = 0, f = c.length; u < f; u += 2) {
        let d = c[u], g = c[u + 1];
        if (d.global && (d.lastIndex = 0), d.test(h)) return g;
      }
      return null;
    };
  }
};
var w_ = new Ll();
var Tn = class {
  constructor(t) {
    this.manager = t !== void 0 ? t : w_, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {};
  }
  load() {
  }
  loadAsync(t, e) {
    let n = this;
    return new Promise(function(i, r) {
      n.load(t, i, e, r);
    });
  }
  parse() {
  }
  setCrossOrigin(t) {
    return this.crossOrigin = t, this;
  }
  setWithCredentials(t) {
    return this.withCredentials = t, this;
  }
  setPath(t) {
    return this.path = t, this;
  }
  setResourcePath(t) {
    return this.resourcePath = t, this;
  }
  setRequestHeader(t) {
    return this.requestHeader = t, this;
  }
};
Tn.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var Fn = {};
var Dl = class extends Error {
  constructor(t, e) {
    super(t), this.response = e;
  }
};
var xo = class extends Tn {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    t === void 0 && (t = ""), this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    let r = _o.get(t);
    if (r !== void 0) return this.manager.itemStart(t), setTimeout(() => {
      e && e(r), this.manager.itemEnd(t);
    }, 0), r;
    if (Fn[t] !== void 0) {
      Fn[t].push({ onLoad: e, onProgress: n, onError: i });
      return;
    }
    Fn[t] = [], Fn[t].push({ onLoad: e, onProgress: n, onError: i });
    let o = new Request(t, { headers: new Headers(this.requestHeader), credentials: this.withCredentials ? "include" : "same-origin" }), a = this.mimeType, l = this.responseType;
    fetch(o).then((c) => {
      if (c.status === 200 || c.status === 0) {
        if (c.status === 0 && console.warn("THREE.FileLoader: HTTP Status 0 received."), typeof ReadableStream > "u" || c.body === void 0 || c.body.getReader === void 0) return c;
        let h = Fn[t], u = c.body.getReader(), f = c.headers.get("X-File-Size") || c.headers.get("Content-Length"), d = f ? parseInt(f) : 0, g = d !== 0, _ = 0, m = new ReadableStream({ start(p) {
          w();
          function w() {
            u.read().then(({ done: x, value: v }) => {
              if (x) p.close();
              else {
                _ += v.byteLength;
                let P = new ProgressEvent("progress", { lengthComputable: g, loaded: _, total: d });
                for (let E = 0, T = h.length; E < T; E++) {
                  let C = h[E];
                  C.onProgress && C.onProgress(P);
                }
                p.enqueue(v), w();
              }
            }, (x) => {
              p.error(x);
            });
          }
        } });
        return new Response(m);
      } else throw new Dl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`, c);
    }).then((c) => {
      switch (l) {
        case "arraybuffer":
          return c.arrayBuffer();
        case "blob":
          return c.blob();
        case "document":
          return c.text().then((h) => new DOMParser().parseFromString(h, a));
        case "json":
          return c.json();
        default:
          if (a === void 0) return c.text();
          {
            let u = /charset="?([^;"\s]*)"?/i.exec(a), f = u && u[1] ? u[1].toLowerCase() : void 0, d = new TextDecoder(f);
            return c.arrayBuffer().then((g) => d.decode(g));
          }
      }
    }).then((c) => {
      _o.add(t, c);
      let h = Fn[t];
      delete Fn[t];
      for (let u = 0, f = h.length; u < f; u++) {
        let d = h[u];
        d.onLoad && d.onLoad(c);
      }
    }).catch((c) => {
      let h = Fn[t];
      if (h === void 0) throw this.manager.itemError(t), c;
      delete Fn[t];
      for (let u = 0, f = h.length; u < f; u++) {
        let d = h[u];
        d.onError && d.onError(c);
      }
      this.manager.itemError(t);
    }).finally(() => {
      this.manager.itemEnd(t);
    }), this.manager.itemStart(t);
  }
  setResponseType(t) {
    return this.responseType = t, this;
  }
  setMimeType(t) {
    return this.mimeType = t, this;
  }
};
var Ul = class extends Tn {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    let r = this, o = _o.get(t);
    if (o !== void 0) return r.manager.itemStart(t), setTimeout(function() {
      e && e(o), r.manager.itemEnd(t);
    }, 0), o;
    let a = $s("img");
    function l() {
      h(), _o.add(t, this), e && e(this), r.manager.itemEnd(t);
    }
    function c(u) {
      h(), i && i(u), r.manager.itemError(t), r.manager.itemEnd(t);
    }
    function h() {
      a.removeEventListener("load", l, false), a.removeEventListener("error", c, false);
    }
    return a.addEventListener("load", l, false), a.addEventListener("error", c, false), t.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (a.crossOrigin = this.crossOrigin), r.manager.itemStart(t), a.src = t, a;
  }
};
var ui = class extends Tn {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    let r = new Ie(), o = new Ul(this.manager);
    return o.setCrossOrigin(this.crossOrigin), o.setPath(this.path), o.load(t, function(a) {
      r.image = a, r.needsUpdate = true, e !== void 0 && e(r);
    }, n, i), r;
  }
};
var Pi = class extends de {
  constructor(t, e = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new bt(t), this.intensity = e;
  }
  dispose() {
  }
  copy(t, e) {
    return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (e.object.target = this.target.uuid), e;
  }
};
var vo = class extends Pi {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(de.DEFAULT_UP), this.updateMatrix(), this.groundColor = new bt(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
};
var Sa = new St();
var Hh = new I();
var Vh = new I();
var nr = class {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new At(512, 512), this.map = null, this.mapPass = null, this.matrix = new St(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new js(), this._frameExtents = new At(1, 1), this._viewportCount = 1, this._viewports = [new Vt(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    let e = this.camera, n = this.matrix;
    Hh.setFromMatrixPosition(t.matrixWorld), e.position.copy(Hh), Vh.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(Vh), e.updateMatrixWorld(), Sa.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Sa), n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), n.multiply(Sa);
  }
  getViewport(t) {
    return this._viewports[t];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(t) {
    return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.mapSize.copy(t.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    let t = {};
    return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(false).object, delete t.camera.matrix, t;
  }
};
var Fl = class extends nr {
  constructor() {
    super(new xe(50, 1, 0.5, 500)), this.isSpotLightShadow = true, this.focus = 1;
  }
  updateMatrices(t) {
    let e = this.camera, n = fs * 2 * t.angle * this.focus, i = this.mapSize.width / this.mapSize.height, r = t.distance || e.far;
    (n !== e.fov || i !== e.aspect || r !== e.far) && (e.fov = n, e.aspect = i, e.far = r, e.updateProjectionMatrix()), super.updateMatrices(t);
  }
  copy(t) {
    return super.copy(t), this.focus = t.focus, this;
  }
};
var yo = class extends Pi {
  constructor(t, e, n = 0, i = Math.PI / 3, r = 0, o = 2) {
    super(t, e), this.isSpotLight = true, this.type = "SpotLight", this.position.copy(de.DEFAULT_UP), this.updateMatrix(), this.target = new de(), this.distance = n, this.angle = i, this.penumbra = r, this.decay = o, this.map = null, this.shadow = new Fl();
  }
  get power() {
    return this.intensity * Math.PI;
  }
  set power(t) {
    this.intensity = t / Math.PI;
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t, e) {
    return super.copy(t, e), this.distance = t.distance, this.angle = t.angle, this.penumbra = t.penumbra, this.decay = t.decay, this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
};
var Gh = new St();
var Hs = new I();
var wa = new I();
var Nl = class extends nr {
  constructor() {
    super(new xe(90, 1, 0.5, 500)), this.isPointLightShadow = true, this._frameExtents = new At(4, 2), this._viewportCount = 6, this._viewports = [new Vt(2, 1, 1, 1), new Vt(0, 1, 1, 1), new Vt(3, 1, 1, 1), new Vt(1, 1, 1, 1), new Vt(3, 0, 1, 1), new Vt(1, 0, 1, 1)], this._cubeDirections = [new I(1, 0, 0), new I(-1, 0, 0), new I(0, 0, 1), new I(0, 0, -1), new I(0, 1, 0), new I(0, -1, 0)], this._cubeUps = [new I(0, 1, 0), new I(0, 1, 0), new I(0, 1, 0), new I(0, 1, 0), new I(0, 0, 1), new I(0, 0, -1)];
  }
  updateMatrices(t, e = 0) {
    let n = this.camera, i = this.matrix, r = t.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), Hs.setFromMatrixPosition(t.matrixWorld), n.position.copy(Hs), wa.copy(n.position), wa.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(wa), n.updateMatrixWorld(), i.makeTranslation(-Hs.x, -Hs.y, -Hs.z), Gh.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Gh);
  }
};
var Wn = class extends Pi {
  constructor(t, e, n = 0, i = 2) {
    super(t, e), this.isPointLight = true, this.type = "PointLight", this.distance = n, this.decay = i, this.shadow = new Nl();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(t) {
    this.intensity = t / (4 * Math.PI);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t, e) {
    return super.copy(t, e), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), this;
  }
};
var Ol = class extends nr {
  constructor() {
    super(new to(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
};
var ys = class extends Pi {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(de.DEFAULT_UP), this.updateMatrix(), this.target = new de(), this.shadow = new Ol();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
};
var Mo = class extends Pi {
  constructor(t, e) {
    super(t, e), this.isAmbientLight = true, this.type = "AmbientLight";
  }
};
var bo = class {
  static decodeText(t) {
    if (console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."), typeof TextDecoder < "u") return new TextDecoder().decode(t);
    let e = "";
    for (let n = 0, i = t.length; n < i; n++) e += String.fromCharCode(t[n]);
    try {
      return decodeURIComponent(escape(e));
    } catch {
      return e;
    }
  }
  static extractUrlBase(t) {
    let e = t.lastIndexOf("/");
    return e === -1 ? "./" : t.slice(0, e + 1);
  }
  static resolveURL(t, e) {
    return typeof t != "string" || t === "" ? "" : (/^https?:\/\//i.test(e) && /^\//.test(t) && (e = e.replace(/(^https?:\/\/[^\/]+).*/i, "$1")), /^(https?:)?\/\//i.test(t) || /^data:.*,.*$/i.test(t) || /^blob:.*$/i.test(t) ? t : e + t);
  }
};
var $l = "\\[\\]\\.:\\/";
var E_ = new RegExp("[" + $l + "]", "g");
var jl = "[^" + $l + "]";
var T_ = "[^" + $l.replace("\\.", "") + "]";
var A_ = /((?:WC+[\/:])*)/.source.replace("WC", jl);
var R_ = /(WCOD+)?/.source.replace("WCOD", T_);
var C_ = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", jl);
var P_ = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", jl);
var I_ = new RegExp("^" + A_ + R_ + C_ + P_ + "$");
var L_ = ["material", "materials", "bones", "map"];
var zl = class {
  constructor(t, e, n) {
    let i = n || ee.parseTrackName(e);
    this._targetGroup = t, this._bindings = t.subscribe_(e, i);
  }
  getValue(t, e) {
    this.bind();
    let n = this._targetGroup.nCachedObjects_, i = this._bindings[n];
    i !== void 0 && i.getValue(t, e);
  }
  setValue(t, e) {
    let n = this._bindings;
    for (let i = this._targetGroup.nCachedObjects_, r = n.length; i !== r; ++i) n[i].setValue(t, e);
  }
  bind() {
    let t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].bind();
  }
  unbind() {
    let t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].unbind();
  }
};
var ee = class s17 {
  constructor(t, e, n) {
    this.path = e, this.parsedPath = n || s17.parseTrackName(e), this.node = s17.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
  static create(t, e, n) {
    return t && t.isAnimationObjectGroup ? new s17.Composite(t, e, n) : new s17(t, e, n);
  }
  static sanitizeNodeName(t) {
    return t.replace(/\s/g, "_").replace(E_, "");
  }
  static parseTrackName(t) {
    let e = I_.exec(t);
    if (e === null) throw new Error("PropertyBinding: Cannot parse trackName: " + t);
    let n = { nodeName: e[2], objectName: e[3], objectIndex: e[4], propertyName: e[5], propertyIndex: e[6] }, i = n.nodeName && n.nodeName.lastIndexOf(".");
    if (i !== void 0 && i !== -1) {
      let r = n.nodeName.substring(i + 1);
      L_.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, i), n.objectName = r);
    }
    if (n.propertyName === null || n.propertyName.length === 0) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t);
    return n;
  }
  static findNode(t, e) {
    if (e === void 0 || e === "" || e === "." || e === -1 || e === t.name || e === t.uuid) return t;
    if (t.skeleton) {
      let n = t.skeleton.getBoneByName(e);
      if (n !== void 0) return n;
    }
    if (t.children) {
      let n = function(r) {
        for (let o = 0; o < r.length; o++) {
          let a = r[o];
          if (a.name === e || a.uuid === e) return a;
          let l = n(a.children);
          if (l) return l;
        }
        return null;
      }, i = n(t.children);
      if (i) return i;
    }
    return null;
  }
  _getValue_unavailable() {
  }
  _setValue_unavailable() {
  }
  _getValue_direct(t, e) {
    t[e] = this.targetObject[this.propertyName];
  }
  _getValue_array(t, e) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) t[e++] = n[i];
  }
  _getValue_arrayElement(t, e) {
    t[e] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(t, e) {
    this.resolvedProperty.toArray(t, e);
  }
  _setValue_direct(t, e) {
    this.targetObject[this.propertyName] = t[e];
  }
  _setValue_direct_setNeedsUpdate(t, e) {
    this.targetObject[this.propertyName] = t[e], this.targetObject.needsUpdate = true;
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
    this.targetObject[this.propertyName] = t[e], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_array(t, e) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) n[i] = t[e++];
  }
  _setValue_array_setNeedsUpdate(t, e) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) n[i] = t[e++];
    this.targetObject.needsUpdate = true;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) n[i] = t[e++];
    this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_arrayElement(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e];
  }
  _setValue_arrayElement_setNeedsUpdate(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.needsUpdate = true;
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_fromArray(t, e) {
    this.resolvedProperty.fromArray(t, e);
  }
  _setValue_fromArray_setNeedsUpdate(t, e) {
    this.resolvedProperty.fromArray(t, e), this.targetObject.needsUpdate = true;
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
    this.resolvedProperty.fromArray(t, e), this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _getValue_unbound(t, e) {
    this.bind(), this.getValue(t, e);
  }
  _setValue_unbound(t, e) {
    this.bind(), this.setValue(t, e);
  }
  bind() {
    let t = this.node, e = this.parsedPath, n = e.objectName, i = e.propertyName, r = e.propertyIndex;
    if (t || (t = s17.findNode(this.rootNode, e.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t) {
      console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
      return;
    }
    if (n) {
      let c = e.objectIndex;
      switch (n) {
        case "materials":
          if (!t.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!t.material.materials) {
            console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
            return;
          }
          t = t.material.materials;
          break;
        case "bones":
          if (!t.skeleton) {
            console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            return;
          }
          t = t.skeleton.bones;
          for (let h = 0; h < t.length; h++) if (t[h].name === c) {
            c = h;
            break;
          }
          break;
        case "map":
          if ("map" in t) {
            t = t.map;
            break;
          }
          if (!t.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!t.material.map) {
            console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
            return;
          }
          t = t.material.map;
          break;
        default:
          if (t[n] === void 0) {
            console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
            return;
          }
          t = t[n];
      }
      if (c !== void 0) {
        if (t[c] === void 0) {
          console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
          return;
        }
        t = t[c];
      }
    }
    let o = t[i];
    if (o === void 0) {
      let c = e.nodeName;
      console.error("THREE.PropertyBinding: Trying to update property for track: " + c + "." + i + " but it wasn't found.", t);
      return;
    }
    let a = this.Versioning.None;
    this.targetObject = t, t.needsUpdate !== void 0 ? a = this.Versioning.NeedsUpdate : t.matrixWorldNeedsUpdate !== void 0 && (a = this.Versioning.MatrixWorldNeedsUpdate);
    let l = this.BindingType.Direct;
    if (r !== void 0) {
      if (i === "morphTargetInfluences") {
        if (!t.geometry) {
          console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
          return;
        }
        if (!t.geometry.morphAttributes) {
          console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
          return;
        }
        t.morphTargetDictionary[r] !== void 0 && (r = t.morphTargetDictionary[r]);
      }
      l = this.BindingType.ArrayElement, this.resolvedProperty = o, this.propertyIndex = r;
    } else o.fromArray !== void 0 && o.toArray !== void 0 ? (l = this.BindingType.HasFromToArray, this.resolvedProperty = o) : Array.isArray(o) ? (l = this.BindingType.EntireArray, this.resolvedProperty = o) : this.propertyName = i;
    this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][a];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
};
ee.Composite = zl;
ee.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
ee.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
ee.prototype.GetterByBindingType = [ee.prototype._getValue_direct, ee.prototype._getValue_array, ee.prototype._getValue_arrayElement, ee.prototype._getValue_toArray];
ee.prototype.SetterByBindingTypeAndVersioning = [[ee.prototype._setValue_direct, ee.prototype._setValue_direct_setNeedsUpdate, ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate], [ee.prototype._setValue_array, ee.prototype._setValue_array_setNeedsUpdate, ee.prototype._setValue_array_setMatrixWorldNeedsUpdate], [ee.prototype._setValue_arrayElement, ee.prototype._setValue_arrayElement_setNeedsUpdate, ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [ee.prototype._setValue_fromArray, ee.prototype._setValue_fromArray_setNeedsUpdate, ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
var Ox = new Float32Array(1);
var ir = class {
  constructor(t = 1, e = 0, n = 0) {
    return this.radius = t, this.phi = e, this.theta = n, this;
  }
  set(t, e, n) {
    return this.radius = t, this.phi = e, this.theta = n, this;
  }
  copy(t) {
    return this.radius = t.radius, this.phi = t.phi, this.theta = t.theta, this;
  }
  makeSafe() {
    return this.phi = Math.max(1e-6, Math.min(Math.PI - 1e-6, this.phi)), this;
  }
  setFromVector3(t) {
    return this.setFromCartesianCoords(t.x, t.y, t.z);
  }
  setFromCartesianCoords(t, e, n) {
    return this.radius = Math.sqrt(t * t + e * e + n * n), this.radius === 0 ? (this.theta = 0, this.phi = 0) : (this.theta = Math.atan2(t, n), this.phi = Math.acos(Se(e / this.radius, -1, 1))), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var So = class extends Vn {
  constructor(t, e = null) {
    super(), this.object = t, this.domElement = e, this.enabled = true, this.state = -1, this.keys = {}, this.mouseButtons = { LEFT: null, MIDDLE: null, RIGHT: null }, this.touches = { ONE: null, TWO: null };
  }
  connect() {
  }
  disconnect() {
  }
  dispose() {
  }
  update() {
  }
};
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "170" } }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "170");
var gu = { type: "change" };
var Jl = { type: "start" };
var xu = { type: "end" };
var Po = new Ri();
var _u = new pn();
var D_ = Math.cos(70 * Ce.DEG2RAD);
var Ae = new I();
var Xe = 2 * Math.PI;
var se = { NONE: -1, ROTATE: 0, DOLLY: 1, PAN: 2, TOUCH_ROTATE: 3, TOUCH_PAN: 4, TOUCH_DOLLY_PAN: 5, TOUCH_DOLLY_ROTATE: 6 };
var Kl = 1e-6;
var Io = class extends So {
  constructor(t, e = null) {
    super(t, e), this.state = se.NONE, this.enabled = true, this.target = new I(), this.cursor = new I(), this.minDistance = 0, this.maxDistance = 1 / 0, this.minZoom = 0, this.maxZoom = 1 / 0, this.minTargetRadius = 0, this.maxTargetRadius = 1 / 0, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -1 / 0, this.maxAzimuthAngle = 1 / 0, this.enableDamping = false, this.dampingFactor = 0.05, this.enableZoom = true, this.zoomSpeed = 1, this.enableRotate = true, this.rotateSpeed = 1, this.enablePan = true, this.panSpeed = 1, this.screenSpacePanning = true, this.keyPanSpeed = 7, this.zoomToCursor = false, this.autoRotate = false, this.autoRotateSpeed = 2, this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" }, this.mouseButtons = { LEFT: Ii.ROTATE, MIDDLE: Ii.DOLLY, RIGHT: Ii.PAN }, this.touches = { ONE: Li.ROTATE, TWO: Li.DOLLY_PAN }, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._domElementKeyEvents = null, this._lastPosition = new I(), this._lastQuaternion = new ie(), this._lastTargetPosition = new I(), this._quat = new ie().setFromUnitVectors(t.up, new I(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new ir(), this._sphericalDelta = new ir(), this._scale = 1, this._panOffset = new I(), this._rotateStart = new At(), this._rotateEnd = new At(), this._rotateDelta = new At(), this._panStart = new At(), this._panEnd = new At(), this._panDelta = new At(), this._dollyStart = new At(), this._dollyEnd = new At(), this._dollyDelta = new At(), this._dollyDirection = new I(), this._mouse = new At(), this._performCursorZoom = false, this._pointers = [], this._pointerPositions = {}, this._controlActive = false, this._onPointerMove = F_.bind(this), this._onPointerDown = U_.bind(this), this._onPointerUp = N_.bind(this), this._onContextMenu = G_.bind(this), this._onMouseWheel = B_.bind(this), this._onKeyDown = k_.bind(this), this._onTouchStart = H_.bind(this), this._onTouchMove = V_.bind(this), this._onMouseDown = O_.bind(this), this._onMouseMove = z_.bind(this), this._interceptControlDown = W_.bind(this), this._interceptControlUp = X_.bind(this), this.domElement !== null && this.connect(), this.update();
  }
  connect() {
    this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: false }), this.domElement.getRootNode().addEventListener("keydown", this._interceptControlDown, { passive: true, capture: true }), this.domElement.style.touchAction = "none";
  }
  disconnect() {
    this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents(), this.domElement.getRootNode().removeEventListener("keydown", this._interceptControlDown, { capture: true }), this.domElement.style.touchAction = "auto";
  }
  dispose() {
    this.disconnect();
  }
  getPolarAngle() {
    return this._spherical.phi;
  }
  getAzimuthalAngle() {
    return this._spherical.theta;
  }
  getDistance() {
    return this.object.position.distanceTo(this.target);
  }
  listenToKeyEvents(t) {
    t.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = t;
  }
  stopListenToKeyEvents() {
    this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null);
  }
  saveState() {
    this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom;
  }
  reset() {
    this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this.object.updateProjectionMatrix(), this.dispatchEvent(gu), this.update(), this.state = se.NONE;
  }
  update(t = null) {
    let e = this.object.position;
    Ae.copy(e).sub(this.target), Ae.applyQuaternion(this._quat), this._spherical.setFromVector3(Ae), this.autoRotate && this.state === se.NONE && this._rotateLeft(this._getAutoRotationAngle(t)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
    let n = this.minAzimuthAngle, i = this.maxAzimuthAngle;
    isFinite(n) && isFinite(i) && (n < -Math.PI ? n += Xe : n > Math.PI && (n -= Xe), i < -Math.PI ? i += Xe : i > Math.PI && (i -= Xe), n <= i ? this._spherical.theta = Math.max(n, Math.min(i, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (n + i) / 2 ? Math.max(n, this._spherical.theta) : Math.min(i, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === true ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
    let r = false;
    if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera) this._spherical.radius = this._clampDistance(this._spherical.radius);
    else {
      let o = this._spherical.radius;
      this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), r = o != this._spherical.radius;
    }
    if (Ae.setFromSpherical(this._spherical), Ae.applyQuaternion(this._quatInverse), e.copy(this.target).add(Ae), this.object.lookAt(this.target), this.enableDamping === true ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
      let o = null;
      if (this.object.isPerspectiveCamera) {
        let a = Ae.length();
        o = this._clampDistance(a * this._scale);
        let l = a - o;
        this.object.position.addScaledVector(this._dollyDirection, l), this.object.updateMatrixWorld(), r = !!l;
      } else if (this.object.isOrthographicCamera) {
        let a = new I(this._mouse.x, this._mouse.y, 0);
        a.unproject(this.object);
        let l = this.object.zoom;
        this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), r = l !== this.object.zoom;
        let c = new I(this._mouse.x, this._mouse.y, 0);
        c.unproject(this.object), this.object.position.sub(c).add(a), this.object.updateMatrixWorld(), o = Ae.length();
      } else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = false;
      o !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position) : (Po.origin.copy(this.object.position), Po.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(Po.direction)) < D_ ? this.object.lookAt(this.target) : (_u.setFromNormalAndCoplanarPoint(this.object.up, this.target), Po.intersectPlane(_u, this.target))));
    } else if (this.object.isOrthographicCamera) {
      let o = this.object.zoom;
      this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), o !== this.object.zoom && (this.object.updateProjectionMatrix(), r = true);
    }
    return this._scale = 1, this._performCursorZoom = false, r || this._lastPosition.distanceToSquared(this.object.position) > Kl || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > Kl || this._lastTargetPosition.distanceToSquared(this.target) > Kl ? (this.dispatchEvent(gu), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), true) : false;
  }
  _getAutoRotationAngle(t) {
    return t !== null ? Xe / 60 * this.autoRotateSpeed * t : Xe / 60 / 60 * this.autoRotateSpeed;
  }
  _getZoomScale(t) {
    let e = Math.abs(t * 0.01);
    return Math.pow(0.95, this.zoomSpeed * e);
  }
  _rotateLeft(t) {
    this._sphericalDelta.theta -= t;
  }
  _rotateUp(t) {
    this._sphericalDelta.phi -= t;
  }
  _panLeft(t, e) {
    Ae.setFromMatrixColumn(e, 0), Ae.multiplyScalar(-t), this._panOffset.add(Ae);
  }
  _panUp(t, e) {
    this.screenSpacePanning === true ? Ae.setFromMatrixColumn(e, 1) : (Ae.setFromMatrixColumn(e, 0), Ae.crossVectors(this.object.up, Ae)), Ae.multiplyScalar(t), this._panOffset.add(Ae);
  }
  _pan(t, e) {
    let n = this.domElement;
    if (this.object.isPerspectiveCamera) {
      let i = this.object.position;
      Ae.copy(i).sub(this.target);
      let r = Ae.length();
      r *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * t * r / n.clientHeight, this.object.matrix), this._panUp(2 * e * r / n.clientHeight, this.object.matrix);
    } else this.object.isOrthographicCamera ? (this._panLeft(t * (this.object.right - this.object.left) / this.object.zoom / n.clientWidth, this.object.matrix), this._panUp(e * (this.object.top - this.object.bottom) / this.object.zoom / n.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = false);
  }
  _dollyOut(t) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= t : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = false);
  }
  _dollyIn(t) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= t : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = false);
  }
  _updateZoomParameters(t, e) {
    if (!this.zoomToCursor) return;
    this._performCursorZoom = true;
    let n = this.domElement.getBoundingClientRect(), i = t - n.left, r = e - n.top, o = n.width, a = n.height;
    this._mouse.x = i / o * 2 - 1, this._mouse.y = -(r / a) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
  }
  _clampDistance(t) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, t));
  }
  _handleMouseDownRotate(t) {
    this._rotateStart.set(t.clientX, t.clientY);
  }
  _handleMouseDownDolly(t) {
    this._updateZoomParameters(t.clientX, t.clientX), this._dollyStart.set(t.clientX, t.clientY);
  }
  _handleMouseDownPan(t) {
    this._panStart.set(t.clientX, t.clientY);
  }
  _handleMouseMoveRotate(t) {
    this._rotateEnd.set(t.clientX, t.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    let e = this.domElement;
    this._rotateLeft(Xe * this._rotateDelta.x / e.clientHeight), this._rotateUp(Xe * this._rotateDelta.y / e.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update();
  }
  _handleMouseMoveDolly(t) {
    this._dollyEnd.set(t.clientX, t.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.update();
  }
  _handleMouseMovePan(t) {
    this._panEnd.set(t.clientX, t.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update();
  }
  _handleMouseWheel(t) {
    this._updateZoomParameters(t.clientX, t.clientY), t.deltaY < 0 ? this._dollyIn(this._getZoomScale(t.deltaY)) : t.deltaY > 0 && this._dollyOut(this._getZoomScale(t.deltaY)), this.update();
  }
  _handleKeyDown(t) {
    let e = false;
    switch (t.code) {
      case this.keys.UP:
        t.ctrlKey || t.metaKey || t.shiftKey ? this._rotateUp(Xe * this.rotateSpeed / this.domElement.clientHeight) : this._pan(0, this.keyPanSpeed), e = true;
        break;
      case this.keys.BOTTOM:
        t.ctrlKey || t.metaKey || t.shiftKey ? this._rotateUp(-Xe * this.rotateSpeed / this.domElement.clientHeight) : this._pan(0, -this.keyPanSpeed), e = true;
        break;
      case this.keys.LEFT:
        t.ctrlKey || t.metaKey || t.shiftKey ? this._rotateLeft(Xe * this.rotateSpeed / this.domElement.clientHeight) : this._pan(this.keyPanSpeed, 0), e = true;
        break;
      case this.keys.RIGHT:
        t.ctrlKey || t.metaKey || t.shiftKey ? this._rotateLeft(-Xe * this.rotateSpeed / this.domElement.clientHeight) : this._pan(-this.keyPanSpeed, 0), e = true;
        break;
    }
    e && (t.preventDefault(), this.update());
  }
  _handleTouchStartRotate(t) {
    if (this._pointers.length === 1) this._rotateStart.set(t.pageX, t.pageY);
    else {
      let e = this._getSecondPointerPosition(t), n = 0.5 * (t.pageX + e.x), i = 0.5 * (t.pageY + e.y);
      this._rotateStart.set(n, i);
    }
  }
  _handleTouchStartPan(t) {
    if (this._pointers.length === 1) this._panStart.set(t.pageX, t.pageY);
    else {
      let e = this._getSecondPointerPosition(t), n = 0.5 * (t.pageX + e.x), i = 0.5 * (t.pageY + e.y);
      this._panStart.set(n, i);
    }
  }
  _handleTouchStartDolly(t) {
    let e = this._getSecondPointerPosition(t), n = t.pageX - e.x, i = t.pageY - e.y, r = Math.sqrt(n * n + i * i);
    this._dollyStart.set(0, r);
  }
  _handleTouchStartDollyPan(t) {
    this.enableZoom && this._handleTouchStartDolly(t), this.enablePan && this._handleTouchStartPan(t);
  }
  _handleTouchStartDollyRotate(t) {
    this.enableZoom && this._handleTouchStartDolly(t), this.enableRotate && this._handleTouchStartRotate(t);
  }
  _handleTouchMoveRotate(t) {
    if (this._pointers.length == 1) this._rotateEnd.set(t.pageX, t.pageY);
    else {
      let n = this._getSecondPointerPosition(t), i = 0.5 * (t.pageX + n.x), r = 0.5 * (t.pageY + n.y);
      this._rotateEnd.set(i, r);
    }
    this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    let e = this.domElement;
    this._rotateLeft(Xe * this._rotateDelta.x / e.clientHeight), this._rotateUp(Xe * this._rotateDelta.y / e.clientHeight), this._rotateStart.copy(this._rotateEnd);
  }
  _handleTouchMovePan(t) {
    if (this._pointers.length === 1) this._panEnd.set(t.pageX, t.pageY);
    else {
      let e = this._getSecondPointerPosition(t), n = 0.5 * (t.pageX + e.x), i = 0.5 * (t.pageY + e.y);
      this._panEnd.set(n, i);
    }
    this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd);
  }
  _handleTouchMoveDolly(t) {
    let e = this._getSecondPointerPosition(t), n = t.pageX - e.x, i = t.pageY - e.y, r = Math.sqrt(n * n + i * i);
    this._dollyEnd.set(0, r), this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
    let o = (t.pageX + e.x) * 0.5, a = (t.pageY + e.y) * 0.5;
    this._updateZoomParameters(o, a);
  }
  _handleTouchMoveDollyPan(t) {
    this.enableZoom && this._handleTouchMoveDolly(t), this.enablePan && this._handleTouchMovePan(t);
  }
  _handleTouchMoveDollyRotate(t) {
    this.enableZoom && this._handleTouchMoveDolly(t), this.enableRotate && this._handleTouchMoveRotate(t);
  }
  _addPointer(t) {
    this._pointers.push(t.pointerId);
  }
  _removePointer(t) {
    delete this._pointerPositions[t.pointerId];
    for (let e = 0; e < this._pointers.length; e++) if (this._pointers[e] == t.pointerId) {
      this._pointers.splice(e, 1);
      return;
    }
  }
  _isTrackingPointer(t) {
    for (let e = 0; e < this._pointers.length; e++) if (this._pointers[e] == t.pointerId) return true;
    return false;
  }
  _trackPointer(t) {
    let e = this._pointerPositions[t.pointerId];
    e === void 0 && (e = new At(), this._pointerPositions[t.pointerId] = e), e.set(t.pageX, t.pageY);
  }
  _getSecondPointerPosition(t) {
    let e = t.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[e];
  }
  _customWheelEvent(t) {
    let e = t.deltaMode, n = { clientX: t.clientX, clientY: t.clientY, deltaY: t.deltaY };
    switch (e) {
      case 1:
        n.deltaY *= 16;
        break;
      case 2:
        n.deltaY *= 100;
        break;
    }
    return t.ctrlKey && !this._controlActive && (n.deltaY *= 10), n;
  }
};
function U_(s18) {
  this.enabled !== false && (this._pointers.length === 0 && (this.domElement.setPointerCapture(s18.pointerId), this.domElement.addEventListener("pointermove", this._onPointerMove), this.domElement.addEventListener("pointerup", this._onPointerUp)), !this._isTrackingPointer(s18) && (this._addPointer(s18), s18.pointerType === "touch" ? this._onTouchStart(s18) : this._onMouseDown(s18)));
}
function F_(s18) {
  this.enabled !== false && (s18.pointerType === "touch" ? this._onTouchMove(s18) : this._onMouseMove(s18));
}
function N_(s18) {
  switch (this._removePointer(s18), this._pointers.length) {
    case 0:
      this.domElement.releasePointerCapture(s18.pointerId), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(xu), this.state = se.NONE;
      break;
    case 1:
      let t = this._pointers[0], e = this._pointerPositions[t];
      this._onTouchStart({ pointerId: t, pageX: e.x, pageY: e.y });
      break;
  }
}
function O_(s18) {
  let t;
  switch (s18.button) {
    case 0:
      t = this.mouseButtons.LEFT;
      break;
    case 1:
      t = this.mouseButtons.MIDDLE;
      break;
    case 2:
      t = this.mouseButtons.RIGHT;
      break;
    default:
      t = -1;
  }
  switch (t) {
    case Ii.DOLLY:
      if (this.enableZoom === false) return;
      this._handleMouseDownDolly(s18), this.state = se.DOLLY;
      break;
    case Ii.ROTATE:
      if (s18.ctrlKey || s18.metaKey || s18.shiftKey) {
        if (this.enablePan === false) return;
        this._handleMouseDownPan(s18), this.state = se.PAN;
      } else {
        if (this.enableRotate === false) return;
        this._handleMouseDownRotate(s18), this.state = se.ROTATE;
      }
      break;
    case Ii.PAN:
      if (s18.ctrlKey || s18.metaKey || s18.shiftKey) {
        if (this.enableRotate === false) return;
        this._handleMouseDownRotate(s18), this.state = se.ROTATE;
      } else {
        if (this.enablePan === false) return;
        this._handleMouseDownPan(s18), this.state = se.PAN;
      }
      break;
    default:
      this.state = se.NONE;
  }
  this.state !== se.NONE && this.dispatchEvent(Jl);
}
function z_(s18) {
  switch (this.state) {
    case se.ROTATE:
      if (this.enableRotate === false) return;
      this._handleMouseMoveRotate(s18);
      break;
    case se.DOLLY:
      if (this.enableZoom === false) return;
      this._handleMouseMoveDolly(s18);
      break;
    case se.PAN:
      if (this.enablePan === false) return;
      this._handleMouseMovePan(s18);
      break;
  }
}
function B_(s18) {
  this.enabled === false || this.enableZoom === false || this.state !== se.NONE || (s18.preventDefault(), this.dispatchEvent(Jl), this._handleMouseWheel(this._customWheelEvent(s18)), this.dispatchEvent(xu));
}
function k_(s18) {
  this.enabled === false || this.enablePan === false || this._handleKeyDown(s18);
}
function H_(s18) {
  switch (this._trackPointer(s18), this._pointers.length) {
    case 1:
      switch (this.touches.ONE) {
        case Li.ROTATE:
          if (this.enableRotate === false) return;
          this._handleTouchStartRotate(s18), this.state = se.TOUCH_ROTATE;
          break;
        case Li.PAN:
          if (this.enablePan === false) return;
          this._handleTouchStartPan(s18), this.state = se.TOUCH_PAN;
          break;
        default:
          this.state = se.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case Li.DOLLY_PAN:
          if (this.enableZoom === false && this.enablePan === false) return;
          this._handleTouchStartDollyPan(s18), this.state = se.TOUCH_DOLLY_PAN;
          break;
        case Li.DOLLY_ROTATE:
          if (this.enableZoom === false && this.enableRotate === false) return;
          this._handleTouchStartDollyRotate(s18), this.state = se.TOUCH_DOLLY_ROTATE;
          break;
        default:
          this.state = se.NONE;
      }
      break;
    default:
      this.state = se.NONE;
  }
  this.state !== se.NONE && this.dispatchEvent(Jl);
}
function V_(s18) {
  switch (this._trackPointer(s18), this.state) {
    case se.TOUCH_ROTATE:
      if (this.enableRotate === false) return;
      this._handleTouchMoveRotate(s18), this.update();
      break;
    case se.TOUCH_PAN:
      if (this.enablePan === false) return;
      this._handleTouchMovePan(s18), this.update();
      break;
    case se.TOUCH_DOLLY_PAN:
      if (this.enableZoom === false && this.enablePan === false) return;
      this._handleTouchMoveDollyPan(s18), this.update();
      break;
    case se.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === false && this.enableRotate === false) return;
      this._handleTouchMoveDollyRotate(s18), this.update();
      break;
    default:
      this.state = se.NONE;
  }
}
function G_(s18) {
  this.enabled !== false && s18.preventDefault();
}
function W_(s18) {
  s18.key === "Control" && (this._controlActive = true, this.domElement.getRootNode().addEventListener("keyup", this._interceptControlUp, { passive: true, capture: true }));
}
function X_(s18) {
  s18.key === "Control" && (this._controlActive = false, this.domElement.getRootNode().removeEventListener("keyup", this._interceptControlUp, { passive: true, capture: true }));
}
var ln = Uint8Array;
var Ss = Uint16Array;
var q_ = Int32Array;
var vu = new ln([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]);
var yu = new ln([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]);
var Y_ = new ln([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var Mu = function(s18, t) {
  for (var e = new Ss(31), n = 0; n < 31; ++n) e[n] = t += 1 << s18[n - 1];
  for (var i = new q_(e[30]), n = 1; n < 30; ++n) for (var r = e[n]; r < e[n + 1]; ++r) i[r] = r - e[n] << 5 | n;
  return { b: e, r: i };
};
var bu = Mu(vu, 2);
var Su = bu.b;
var Z_ = bu.r;
Su[28] = 258, Z_[258] = 28;
var wu = Mu(yu, 0);
var $_ = wu.b;
var kx = wu.r;
var ec = new Ss(32768);
for (Kt = 0; Kt < 32768; ++Kt) Xn = (Kt & 43690) >> 1 | (Kt & 21845) << 1, Xn = (Xn & 52428) >> 2 | (Xn & 13107) << 2, Xn = (Xn & 61680) >> 4 | (Xn & 3855) << 4, ec[Kt] = ((Xn & 65280) >> 8 | (Xn & 255) << 8) >> 1;
var Xn;
var Kt;
var sr = (function(s18, t, e) {
  for (var n = s18.length, i = 0, r = new Ss(t); i < n; ++i) s18[i] && ++r[s18[i] - 1];
  var o = new Ss(t);
  for (i = 1; i < t; ++i) o[i] = o[i - 1] + r[i - 1] << 1;
  var a;
  if (e) {
    a = new Ss(1 << t);
    var l = 15 - t;
    for (i = 0; i < n; ++i) if (s18[i]) for (var c = i << 4 | s18[i], h = t - s18[i], u = o[s18[i] - 1]++ << h, f = u | (1 << h) - 1; u <= f; ++u) a[ec[u] >> l] = c;
  } else for (a = new Ss(n), i = 0; i < n; ++i) s18[i] && (a[i] = ec[o[s18[i] - 1]++] >> 15 - s18[i]);
  return a;
});
var rr = new ln(288);
for (Kt = 0; Kt < 144; ++Kt) rr[Kt] = 8;
var Kt;
for (Kt = 144; Kt < 256; ++Kt) rr[Kt] = 9;
var Kt;
for (Kt = 256; Kt < 280; ++Kt) rr[Kt] = 7;
var Kt;
for (Kt = 280; Kt < 288; ++Kt) rr[Kt] = 8;
var Kt;
var Eu = new ln(32);
for (Kt = 0; Kt < 32; ++Kt) Eu[Kt] = 5;
var Kt;
var j_ = sr(rr, 9, 1);
var K_ = sr(Eu, 5, 1);
var Ql = function(s18) {
  for (var t = s18[0], e = 1; e < s18.length; ++e) s18[e] > t && (t = s18[e]);
  return t;
};
var gn = function(s18, t, e) {
  var n = t / 8 | 0;
  return (s18[n] | s18[n + 1] << 8) >> (t & 7) & e;
};
var tc = function(s18, t) {
  var e = t / 8 | 0;
  return (s18[e] | s18[e + 1] << 8 | s18[e + 2] << 16) >> (t & 7);
};
var J_ = function(s18) {
  return (s18 + 7) / 8 | 0;
};
var Q_ = function(s18, t, e) {
  return (t == null || t < 0) && (t = 0), (e == null || e > s18.length) && (e = s18.length), new ln(s18.subarray(t, e));
};
var tx = ["unexpected EOF", "invalid block type", "invalid length/literal", "invalid distance", "stream finished", "no stream handler", , "no callback", "invalid UTF-8 data", "extra field too long", "date not in range 1980-2099", "filename too long", "stream finishing", "invalid zip data"];
var _n = function(s18, t, e) {
  var n = new Error(t || tx[s18]);
  if (n.code = s18, Error.captureStackTrace && Error.captureStackTrace(n, _n), !e) throw n;
  return n;
};
var ex = function(s18, t, e, n) {
  var i = s18.length, r = n ? n.length : 0;
  if (!i || t.f && !t.l) return e || new ln(0);
  var o = !e, a = o || t.i != 2, l = t.i;
  o && (e = new ln(i * 3));
  var c = function(oe) {
    var Wt = e.length;
    if (oe > Wt) {
      var fe = new ln(Math.max(Wt * 2, oe));
      fe.set(e), e = fe;
    }
  }, h = t.f || 0, u = t.p || 0, f = t.b || 0, d = t.l, g = t.d, _ = t.m, m = t.n, p = i * 8;
  do {
    if (!d) {
      h = gn(s18, u, 1);
      var w = gn(s18, u + 1, 3);
      if (u += 3, w) if (w == 1) d = j_, g = K_, _ = 9, m = 5;
      else if (w == 2) {
        var E = gn(s18, u, 31) + 257, T = gn(s18, u + 10, 15) + 4, C = E + gn(s18, u + 5, 31) + 1;
        u += 14;
        for (var M = new ln(C), y = new ln(19), R = 0; R < T; ++R) y[Y_[R]] = gn(s18, u + R * 3, 7);
        u += T * 3;
        for (var z = Ql(y), L = (1 << z) - 1, k = sr(y, z, 1), R = 0; R < C; ) {
          var X = k[gn(s18, u, L)];
          u += X & 15;
          var x = X >> 4;
          if (x < 16) M[R++] = x;
          else {
            var B = 0, q = 0;
            for (x == 16 ? (q = 3 + gn(s18, u, 3), u += 2, B = M[R - 1]) : x == 17 ? (q = 3 + gn(s18, u, 7), u += 3) : x == 18 && (q = 11 + gn(s18, u, 127), u += 7); q--; ) M[R++] = B;
          }
        }
        var V = M.subarray(0, E), tt = M.subarray(E);
        _ = Ql(V), m = Ql(tt), d = sr(V, _, 1), g = sr(tt, m, 1);
      } else _n(1);
      else {
        var x = J_(u) + 4, v = s18[x - 4] | s18[x - 3] << 8, P = x + v;
        if (P > i) {
          l && _n(0);
          break;
        }
        a && c(f + v), e.set(s18.subarray(x, P), f), t.b = f += v, t.p = u = P * 8, t.f = h;
        continue;
      }
      if (u > p) {
        l && _n(0);
        break;
      }
    }
    a && c(f + 131072);
    for (var ot = (1 << _) - 1, gt = (1 << m) - 1, Tt = u; ; Tt = u) {
      var B = d[tc(s18, u) & ot], Ht = B >> 4;
      if (u += B & 15, u > p) {
        l && _n(0);
        break;
      }
      if (B || _n(2), Ht < 256) e[f++] = Ht;
      else if (Ht == 256) {
        Tt = u, d = null;
        break;
      } else {
        var Z = Ht - 254;
        if (Ht > 264) {
          var R = Ht - 257, J = vu[R];
          Z = gn(s18, u, (1 << J) - 1) + Su[R], u += J;
        }
        var ft = g[tc(s18, u) & gt], it = ft >> 4;
        ft || _n(3), u += ft & 15;
        var tt = $_[it];
        if (it > 3) {
          var J = yu[it];
          tt += tc(s18, u) & (1 << J) - 1, u += J;
        }
        if (u > p) {
          l && _n(0);
          break;
        }
        a && c(f + 131072);
        var xt = f + Z;
        if (f < tt) {
          var _t = r - tt, It = Math.min(tt, xt);
          for (_t + f < 0 && _n(3); f < It; ++f) e[f] = n[_t + f];
        }
        for (; f < xt; ++f) e[f] = e[f - tt];
      }
    }
    t.l = d, t.p = Tt, t.b = f, t.f = h, d && (h = 1, t.m = _, t.d = g, t.n = m);
  } while (!h);
  return f != e.length && o ? Q_(e, 0, f) : e.subarray(0, f);
};
var nx = new ln(0);
var ix = function(s18, t) {
  return ((s18[0] & 15) != 8 || s18[0] >> 4 > 7 || (s18[0] << 8 | s18[1]) % 31) && _n(6, "invalid zlib data"), (s18[1] >> 5 & 1) == +!t && _n(6, "invalid zlib data: " + (s18[1] & 32 ? "need" : "unexpected") + " dictionary"), (s18[1] >> 3 & 4) + 2;
};
function Tu(s18, t) {
  return ex(s18.subarray(ix(s18, t && t.dictionary), -4), { i: 2 }, t && t.out, t && t.dictionary);
}
var sx = typeof TextDecoder < "u" && new TextDecoder();
var rx = 0;
try {
  sx.decode(nx, { stream: true }), rx = 1;
} catch {
}
function Au(s18, t, e) {
  let n = e.length - s18 - 1;
  if (t >= e[n]) return n - 1;
  if (t <= e[s18]) return s18;
  let i = s18, r = n, o = Math.floor((i + r) / 2);
  for (; t < e[o] || t >= e[o + 1]; ) t < e[o] ? r = o : i = o, o = Math.floor((i + r) / 2);
  return o;
}
function ax(s18, t, e, n) {
  let i = [], r = [], o = [];
  i[0] = 1;
  for (let a = 1; a <= e; ++a) {
    r[a] = t - n[s18 + 1 - a], o[a] = n[s18 + a] - t;
    let l = 0;
    for (let c = 0; c < a; ++c) {
      let h = o[c + 1], u = r[a - c], f = i[c] / (h + u);
      i[c] = l + h * f, l = u * f;
    }
    i[a] = l;
  }
  return i;
}
function Ru(s18, t, e, n) {
  let i = Au(s18, n, t), r = ax(i, n, s18, t), o = new Vt(0, 0, 0, 0);
  for (let a = 0; a <= s18; ++a) {
    let l = e[i - s18 + a], c = r[a], h = l.w * c;
    o.x += l.x * h, o.y += l.y * h, o.z += l.z * h, o.w += l.w * c;
  }
  return o;
}
function lx(s18, t, e, n, i) {
  let r = [];
  for (let u = 0; u <= e; ++u) r[u] = 0;
  let o = [];
  for (let u = 0; u <= n; ++u) o[u] = r.slice(0);
  let a = [];
  for (let u = 0; u <= e; ++u) a[u] = r.slice(0);
  a[0][0] = 1;
  let l = r.slice(0), c = r.slice(0);
  for (let u = 1; u <= e; ++u) {
    l[u] = t - i[s18 + 1 - u], c[u] = i[s18 + u] - t;
    let f = 0;
    for (let d = 0; d < u; ++d) {
      let g = c[d + 1], _ = l[u - d];
      a[u][d] = g + _;
      let m = a[d][u - 1] / a[u][d];
      a[d][u] = f + g * m, f = _ * m;
    }
    a[u][u] = f;
  }
  for (let u = 0; u <= e; ++u) o[0][u] = a[u][e];
  for (let u = 0; u <= e; ++u) {
    let f = 0, d = 1, g = [];
    for (let _ = 0; _ <= e; ++_) g[_] = r.slice(0);
    g[0][0] = 1;
    for (let _ = 1; _ <= n; ++_) {
      let m = 0, p = u - _, w = e - _;
      u >= _ && (g[d][0] = g[f][0] / a[w + 1][p], m = g[d][0] * a[p][w]);
      let x = p >= -1 ? 1 : -p, v = u - 1 <= w ? _ - 1 : e - u;
      for (let E = x; E <= v; ++E) g[d][E] = (g[f][E] - g[f][E - 1]) / a[w + 1][p + E], m += g[d][E] * a[p + E][w];
      u <= w && (g[d][_] = -g[f][_ - 1] / a[w + 1][u], m += g[d][_] * a[u][w]), o[_][u] = m;
      let P = f;
      f = d, d = P;
    }
  }
  let h = e;
  for (let u = 1; u <= n; ++u) {
    for (let f = 0; f <= e; ++f) o[u][f] *= h;
    h *= e - u;
  }
  return o;
}
function cx(s18, t, e, n, i) {
  let r = i < s18 ? i : s18, o = [], a = Au(s18, n, t), l = lx(a, n, s18, r, t), c = [];
  for (let h = 0; h < e.length; ++h) {
    let u = e[h].clone(), f = u.w;
    u.x *= f, u.y *= f, u.z *= f, c[h] = u;
  }
  for (let h = 0; h <= r; ++h) {
    let u = c[a - s18].clone().multiplyScalar(l[h][0]);
    for (let f = 1; f <= s18; ++f) u.add(c[a - s18 + f].clone().multiplyScalar(l[h][f]));
    o[h] = u;
  }
  for (let h = r + 1; h <= i + 1; ++h) o[h] = new Vt(0, 0, 0);
  return o;
}
function hx(s18, t) {
  let e = 1;
  for (let i = 2; i <= s18; ++i) e *= i;
  let n = 1;
  for (let i = 2; i <= t; ++i) n *= i;
  for (let i = 2; i <= s18 - t; ++i) n *= i;
  return e / n;
}
function ux(s18) {
  let t = s18.length, e = [], n = [];
  for (let r = 0; r < t; ++r) {
    let o = s18[r];
    e[r] = new I(o.x, o.y, o.z), n[r] = o.w;
  }
  let i = [];
  for (let r = 0; r < t; ++r) {
    let o = e[r].clone();
    for (let a = 1; a <= r; ++a) o.sub(i[r - a].clone().multiplyScalar(hx(r, a) * n[a]));
    i[r] = o.divideScalar(n[0]);
  }
  return i;
}
function Cu(s18, t, e, n, i) {
  let r = cx(s18, t, e, n, i);
  return ux(r);
}
var Lo = class extends co {
  constructor(t, e, n, i, r) {
    super();
    let o = e ? e.length - 1 : 0, a = n ? n.length : 0;
    this.degree = t, this.knots = e, this.controlPoints = [], this.startKnot = i || 0, this.endKnot = r || o;
    for (let l = 0; l < a; ++l) {
      let c = n[l];
      this.controlPoints[l] = new Vt(c.x, c.y, c.z, c.w);
    }
  }
  getPoint(t, e = new I()) {
    let n = e, i = this.knots[this.startKnot] + t * (this.knots[this.endKnot] - this.knots[this.startKnot]), r = Ru(this.degree, this.knots, this.controlPoints, i);
    return r.w !== 1 && r.divideScalar(r.w), n.set(r.x, r.y, r.z);
  }
  getTangent(t, e = new I()) {
    let n = e, i = this.knots[0] + t * (this.knots[this.knots.length - 1] - this.knots[0]), r = Cu(this.degree, this.knots, this.controlPoints, i, 1);
    return n.copy(r[1]).normalize(), n;
  }
  toJSON() {
    let t = super.toJSON();
    return t.degree = this.degree, t.knots = [...this.knots], t.controlPoints = this.controlPoints.map((e) => e.toArray()), t.startKnot = this.startKnot, t.endKnot = this.endKnot, t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.degree = t.degree, this.knots = [...t.knots], this.controlPoints = t.controlPoints.map((e) => new Vt(e[0], e[1], e[2], e[3])), this.startKnot = t.startKnot, this.endKnot = t.endKnot, this;
  }
};
var Gt;
var ve;
var Ve;
var Uo = class extends Tn {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    let r = this, o = r.path === "" ? bo.extractUrlBase(t) : r.path, a = new xo(this.manager);
    a.setPath(r.path), a.setResponseType("arraybuffer"), a.setRequestHeader(r.requestHeader), a.setWithCredentials(r.withCredentials), a.load(t, function(l) {
      try {
        e(r.parse(l, o));
      } catch (c) {
        i ? i(c) : console.error(c), r.manager.itemError(t);
      }
    }, n, i);
  }
  parse(t, e) {
    if (dx(t)) Gt = new lc().parse(t);
    else {
      let i = Lu(t);
      if (!px(i)) throw new Error("THREE.FBXLoader: Unknown format.");
      if (Pu(i) < 7e3) throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: " + Pu(i));
      Gt = new ac().parse(i);
    }
    let n = new ui(this.manager).setPath(this.resourcePath || e).setCrossOrigin(this.crossOrigin);
    return new sc(n, this.manager).parse(Gt);
  }
};
var sc = class {
  constructor(t, e) {
    this.textureLoader = t, this.manager = e;
  }
  parse() {
    ve = this.parseConnections();
    let t = this.parseImages(), e = this.parseTextures(t), n = this.parseMaterials(e), i = this.parseDeformers(), r = new rc().parse(i);
    return this.parseScene(i, r, n), Ve;
  }
  parseConnections() {
    let t = /* @__PURE__ */ new Map();
    return "Connections" in Gt && Gt.Connections.connections.forEach(function(n) {
      let i = n[0], r = n[1], o = n[2];
      t.has(i) || t.set(i, { parents: [], children: [] });
      let a = { ID: r, relationship: o };
      t.get(i).parents.push(a), t.has(r) || t.set(r, { parents: [], children: [] });
      let l = { ID: i, relationship: o };
      t.get(r).children.push(l);
    }), t;
  }
  parseImages() {
    let t = {}, e = {};
    if ("Video" in Gt.Objects) {
      let n = Gt.Objects.Video;
      for (let i in n) {
        let r = n[i], o = parseInt(i);
        if (t[o] = r.RelativeFilename || r.Filename, "Content" in r) {
          let a = r.Content instanceof ArrayBuffer && r.Content.byteLength > 0, l = typeof r.Content == "string" && r.Content !== "";
          if (a || l) {
            let c = this.parseImage(n[i]);
            e[r.RelativeFilename || r.Filename] = c;
          }
        }
      }
    }
    for (let n in t) {
      let i = t[n];
      e[i] !== void 0 ? t[n] = e[i] : t[n] = t[n].split("\\").pop();
    }
    return t;
  }
  parseImage(t) {
    let e = t.Content, n = t.RelativeFilename || t.Filename, i = n.slice(n.lastIndexOf(".") + 1).toLowerCase(), r;
    switch (i) {
      case "bmp":
        r = "image/bmp";
        break;
      case "jpg":
      case "jpeg":
        r = "image/jpeg";
        break;
      case "png":
        r = "image/png";
        break;
      case "tif":
        r = "image/tiff";
        break;
      case "tga":
        this.manager.getHandler(".tga") === null && console.warn("FBXLoader: TGA loader not found, skipping ", n), r = "image/tga";
        break;
      default:
        console.warn('FBXLoader: Image type "' + i + '" is not supported.');
        return;
    }
    if (typeof e == "string") return "data:" + r + ";base64," + e;
    {
      let o = new Uint8Array(e);
      return window.URL.createObjectURL(new Blob([o], { type: r }));
    }
  }
  parseTextures(t) {
    let e = /* @__PURE__ */ new Map();
    if ("Texture" in Gt.Objects) {
      let n = Gt.Objects.Texture;
      for (let i in n) {
        let r = this.parseTexture(n[i], t);
        e.set(parseInt(i), r);
      }
    }
    return e;
  }
  parseTexture(t, e) {
    let n = this.loadTexture(t, e);
    n.ID = t.id, n.name = t.attrName;
    let i = t.WrapModeU, r = t.WrapModeV, o = i !== void 0 ? i.value : 0, a = r !== void 0 ? r.value : 0;
    if (n.wrapS = o === 0 ? kn : Sn, n.wrapT = a === 0 ? kn : Sn, "Scaling" in t) {
      let l = t.Scaling.value;
      n.repeat.x = l[0], n.repeat.y = l[1];
    }
    if ("Translation" in t) {
      let l = t.Translation.value;
      n.offset.x = l[0], n.offset.y = l[1];
    }
    return n;
  }
  loadTexture(t, e) {
    let n = /* @__PURE__ */ new Set(["tga", "tif", "tiff", "exr", "dds", "hdr", "ktx2"]), i = t.FileName.split(".").pop().toLowerCase(), r = n.has(i) ? this.manager.getHandler(`.${i}`) : this.textureLoader;
    if (!r) return console.warn(`FBXLoader: ${i.toUpperCase()} loader not found, creating placeholder texture for`, t.RelativeFilename), new Ie();
    let o = r.path;
    o || r.setPath(this.textureLoader.path);
    let a = ve.get(t.id).children, l;
    a !== void 0 && a.length > 0 && e[a[0].ID] !== void 0 && (l = e[a[0].ID], (l.indexOf("blob:") === 0 || l.indexOf("data:") === 0) && r.setPath(void 0));
    let c = r.load(l);
    return r.setPath(o), c;
  }
  parseMaterials(t) {
    let e = /* @__PURE__ */ new Map();
    if ("Material" in Gt.Objects) {
      let n = Gt.Objects.Material;
      for (let i in n) {
        let r = this.parseMaterial(n[i], t);
        r !== null && e.set(parseInt(i), r);
      }
    }
    return e;
  }
  parseMaterial(t, e) {
    let n = t.id, i = t.attrName, r = t.ShadingModel;
    if (typeof r == "object" && (r = r.value), !ve.has(n)) return null;
    let o = this.parseParameters(t, e, n), a;
    switch (r.toLowerCase()) {
      case "phong":
        a = new xs();
        break;
      case "lambert":
        a = new po();
        break;
      default:
        console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.', r), a = new xs();
        break;
    }
    return a.setValues(o), a.name = i, a;
  }
  parseParameters(t, e, n) {
    let i = {};
    t.BumpFactor && (i.bumpScale = t.BumpFactor.value), t.Diffuse ? i.color = Nt.toWorkingColorSpace(new bt().fromArray(t.Diffuse.value), Xt) : t.DiffuseColor && (t.DiffuseColor.type === "Color" || t.DiffuseColor.type === "ColorRGB") && (i.color = Nt.toWorkingColorSpace(new bt().fromArray(t.DiffuseColor.value), Xt)), t.DisplacementFactor && (i.displacementScale = t.DisplacementFactor.value), t.Emissive ? i.emissive = Nt.toWorkingColorSpace(new bt().fromArray(t.Emissive.value), Xt) : t.EmissiveColor && (t.EmissiveColor.type === "Color" || t.EmissiveColor.type === "ColorRGB") && (i.emissive = Nt.toWorkingColorSpace(new bt().fromArray(t.EmissiveColor.value), Xt)), t.EmissiveFactor && (i.emissiveIntensity = parseFloat(t.EmissiveFactor.value)), i.opacity = 1 - (t.TransparencyFactor ? parseFloat(t.TransparencyFactor.value) : 0), (i.opacity === 1 || i.opacity === 0) && (i.opacity = t.Opacity ? parseFloat(t.Opacity.value) : null, i.opacity === null && (i.opacity = 1 - (t.TransparentColor ? parseFloat(t.TransparentColor.value[0]) : 0))), i.opacity < 1 && (i.transparent = true), t.ReflectionFactor && (i.reflectivity = t.ReflectionFactor.value), t.Shininess && (i.shininess = t.Shininess.value), t.Specular ? i.specular = Nt.toWorkingColorSpace(new bt().fromArray(t.Specular.value), Xt) : t.SpecularColor && t.SpecularColor.type === "Color" && (i.specular = Nt.toWorkingColorSpace(new bt().fromArray(t.SpecularColor.value), Xt));
    let r = this;
    return ve.get(n).children.forEach(function(o) {
      let a = o.relationship;
      switch (a) {
        case "Bump":
          i.bumpMap = r.getTexture(e, o.ID);
          break;
        case "Maya|TEX_ao_map":
          i.aoMap = r.getTexture(e, o.ID);
          break;
        case "DiffuseColor":
        case "Maya|TEX_color_map":
          i.map = r.getTexture(e, o.ID), i.map !== void 0 && (i.map.colorSpace = Xt);
          break;
        case "DisplacementColor":
          i.displacementMap = r.getTexture(e, o.ID);
          break;
        case "EmissiveColor":
          i.emissiveMap = r.getTexture(e, o.ID), i.emissiveMap !== void 0 && (i.emissiveMap.colorSpace = Xt);
          break;
        case "NormalMap":
        case "Maya|TEX_normal_map":
          i.normalMap = r.getTexture(e, o.ID);
          break;
        case "ReflectionColor":
          i.envMap = r.getTexture(e, o.ID), i.envMap !== void 0 && (i.envMap.mapping = Ys, i.envMap.colorSpace = Xt);
          break;
        case "SpecularColor":
          i.specularMap = r.getTexture(e, o.ID), i.specularMap !== void 0 && (i.specularMap.colorSpace = Xt);
          break;
        case "TransparentColor":
        case "TransparencyFactor":
          i.alphaMap = r.getTexture(e, o.ID), i.transparent = true;
          break;
        default:
          console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.", a);
          break;
      }
    }), i;
  }
  getTexture(t, e) {
    return "LayeredTexture" in Gt.Objects && e in Gt.Objects.LayeredTexture && (console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."), e = ve.get(e).children[0].ID), t.get(e);
  }
  parseDeformers() {
    let t = {}, e = {};
    if ("Deformer" in Gt.Objects) {
      let n = Gt.Objects.Deformer;
      for (let i in n) {
        let r = n[i], o = ve.get(parseInt(i));
        if (r.attrType === "Skin") {
          let a = this.parseSkeleton(o, n);
          a.ID = i, o.parents.length > 1 && console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."), a.geometryID = o.parents[0].ID, t[i] = a;
        } else if (r.attrType === "BlendShape") {
          let a = { id: i };
          a.rawTargets = this.parseMorphTargets(o, n), a.id = i, o.parents.length > 1 && console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."), e[i] = a;
        }
      }
    }
    return { skeletons: t, morphTargets: e };
  }
  parseSkeleton(t, e) {
    let n = [];
    return t.children.forEach(function(i) {
      let r = e[i.ID];
      if (r.attrType !== "Cluster") return;
      let o = { ID: i.ID, indices: [], weights: [], transformLink: new St().fromArray(r.TransformLink.a) };
      "Indexes" in r && (o.indices = r.Indexes.a, o.weights = r.Weights.a), n.push(o);
    }), { rawBones: n, bones: [] };
  }
  parseMorphTargets(t, e) {
    let n = [];
    for (let i = 0; i < t.children.length; i++) {
      let r = t.children[i], o = e[r.ID], a = { name: o.attrName, initialWeight: o.DeformPercent, id: o.id, fullWeights: o.FullWeights.a };
      if (o.attrType !== "BlendShapeChannel") return;
      a.geoID = ve.get(parseInt(r.ID)).children.filter(function(l) {
        return l.relationship === void 0;
      })[0].ID, n.push(a);
    }
    return n;
  }
  parseScene(t, e, n) {
    Ve = new Me();
    let i = this.parseModels(t.skeletons, e, n), r = Gt.Objects.Model, o = this;
    i.forEach(function(l) {
      let c = r[l.ID];
      o.setLookAtProperties(l, c), ve.get(l.ID).parents.forEach(function(u) {
        let f = i.get(u.ID);
        f !== void 0 && f.add(l);
      }), l.parent === null && Ve.add(l);
    }), this.bindSkeleton(t.skeletons, e, i), this.addGlobalSceneSettings(), Ve.traverse(function(l) {
      if (l.userData.transformData) {
        l.parent && (l.userData.transformData.parentMatrix = l.parent.matrix, l.userData.transformData.parentMatrixWorld = l.parent.matrixWorld);
        let c = Iu(l.userData.transformData);
        l.applyMatrix4(c), l.updateWorldMatrix();
      }
    });
    let a = new oc().parse();
    Ve.children.length === 1 && Ve.children[0].isGroup && (Ve.children[0].animations = a, Ve = Ve.children[0]), Ve.animations = a;
  }
  parseModels(t, e, n) {
    let i = /* @__PURE__ */ new Map(), r = Gt.Objects.Model;
    for (let o in r) {
      let a = parseInt(o), l = r[o], c = ve.get(a), h = this.buildSkeleton(c, t, a, l.attrName);
      if (!h) {
        switch (l.attrType) {
          case "Camera":
            h = this.createCamera(c);
            break;
          case "Light":
            h = this.createLight(c);
            break;
          case "Mesh":
            h = this.createMesh(c, e, n);
            break;
          case "NurbsCurve":
            h = this.createCurve(c, e);
            break;
          case "LimbNode":
          case "Root":
            h = new _s();
            break;
          default:
            h = new Me();
            break;
        }
        h.name = l.attrName ? ee.sanitizeNodeName(l.attrName) : "", h.userData.originalName = l.attrName, h.ID = a;
      }
      this.getTransformData(h, l), i.set(a, h);
    }
    return i;
  }
  buildSkeleton(t, e, n, i) {
    let r = null;
    return t.parents.forEach(function(o) {
      for (let a in e) {
        let l = e[a];
        l.rawBones.forEach(function(c, h) {
          if (c.ID === o.ID) {
            let u = r;
            r = new _s(), r.matrixWorld.copy(c.transformLink), r.name = i ? ee.sanitizeNodeName(i) : "", r.userData.originalName = i, r.ID = n, l.bones[h] = r, u !== null && r.add(u);
          }
        });
      }
    }), r;
  }
  createCamera(t) {
    let e, n;
    if (t.children.forEach(function(i) {
      let r = Gt.Objects.NodeAttribute[i.ID];
      r !== void 0 && (n = r);
    }), n === void 0) e = new de();
    else {
      let i = 0;
      n.CameraProjectionType !== void 0 && n.CameraProjectionType.value === 1 && (i = 1);
      let r = 1;
      n.NearPlane !== void 0 && (r = n.NearPlane.value / 1e3);
      let o = 1e3;
      n.FarPlane !== void 0 && (o = n.FarPlane.value / 1e3);
      let a = window.innerWidth, l = window.innerHeight;
      n.AspectWidth !== void 0 && n.AspectHeight !== void 0 && (a = n.AspectWidth.value, l = n.AspectHeight.value);
      let c = a / l, h = 45;
      n.FieldOfView !== void 0 && (h = n.FieldOfView.value);
      let u = n.FocalLength ? n.FocalLength.value : null;
      switch (i) {
        case 0:
          e = new xe(h, c, r, o), u !== null && e.setFocalLength(u);
          break;
        case 1:
          console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."), e = new de();
          break;
        default:
          console.warn("THREE.FBXLoader: Unknown camera type " + i + "."), e = new de();
          break;
      }
    }
    return e;
  }
  createLight(t) {
    let e, n;
    if (t.children.forEach(function(i) {
      let r = Gt.Objects.NodeAttribute[i.ID];
      r !== void 0 && (n = r);
    }), n === void 0) e = new de();
    else {
      let i;
      n.LightType === void 0 ? i = 0 : i = n.LightType.value;
      let r = 16777215;
      n.Color !== void 0 && (r = Nt.toWorkingColorSpace(new bt().fromArray(n.Color.value), Xt));
      let o = n.Intensity === void 0 ? 1 : n.Intensity.value / 100;
      n.CastLightOnObject !== void 0 && n.CastLightOnObject.value === 0 && (o = 0);
      let a = 0;
      n.FarAttenuationEnd !== void 0 && (n.EnableFarAttenuation !== void 0 && n.EnableFarAttenuation.value === 0 ? a = 0 : a = n.FarAttenuationEnd.value);
      let l = 1;
      switch (i) {
        case 0:
          e = new Wn(r, o, a, l);
          break;
        case 1:
          e = new ys(r, o);
          break;
        case 2:
          let c = Math.PI / 3;
          n.InnerAngle !== void 0 && (c = Ce.degToRad(n.InnerAngle.value));
          let h = 0;
          n.OuterAngle !== void 0 && (h = Ce.degToRad(n.OuterAngle.value), h = Math.max(h, 1)), e = new yo(r, o, a, c, h, l);
          break;
        default:
          console.warn("THREE.FBXLoader: Unknown light type " + n.LightType.value + ", defaulting to a PointLight."), e = new Wn(r, o);
          break;
      }
      n.CastShadows !== void 0 && n.CastShadows.value === 1 && (e.castShadow = true);
    }
    return e;
  }
  createMesh(t, e, n) {
    let i, r = null, o = null, a = [];
    return t.children.forEach(function(l) {
      e.has(l.ID) && (r = e.get(l.ID)), n.has(l.ID) && a.push(n.get(l.ID));
    }), a.length > 1 ? o = a : a.length > 0 ? o = a[0] : (o = new xs({ name: Tn.DEFAULT_MATERIAL_NAME, color: 13421772 }), a.push(o)), "color" in r.attributes && a.forEach(function(l) {
      l.vertexColors = true;
    }), r.FBX_Deformer ? (i = new io(r, o), i.normalizeSkinWeights()) : i = new Lt(r, o), i;
  }
  createCurve(t, e) {
    let n = t.children.reduce(function(r, o) {
      return e.has(o.ID) && (r = e.get(o.ID)), r;
    }, null), i = new Ks({ name: Tn.DEFAULT_MATERIAL_NAME, color: 3342591, linewidth: 1 });
    return new ao(n, i);
  }
  getTransformData(t, e) {
    let n = {};
    "InheritType" in e && (n.inheritType = parseInt(e.InheritType.value)), "RotationOrder" in e ? n.eulerOrder = or(e.RotationOrder.value) : n.eulerOrder = or(0), "Lcl_Translation" in e && (n.translation = e.Lcl_Translation.value), "PreRotation" in e && (n.preRotation = e.PreRotation.value), "Lcl_Rotation" in e && (n.rotation = e.Lcl_Rotation.value), "PostRotation" in e && (n.postRotation = e.PostRotation.value), "Lcl_Scaling" in e && (n.scale = e.Lcl_Scaling.value), "ScalingOffset" in e && (n.scalingOffset = e.ScalingOffset.value), "ScalingPivot" in e && (n.scalingPivot = e.ScalingPivot.value), "RotationOffset" in e && (n.rotationOffset = e.RotationOffset.value), "RotationPivot" in e && (n.rotationPivot = e.RotationPivot.value), t.userData.transformData = n;
  }
  setLookAtProperties(t, e) {
    "LookAtProperty" in e && ve.get(t.ID).children.forEach(function(i) {
      if (i.relationship === "LookAtProperty") {
        let r = Gt.Objects.Model[i.ID];
        if ("Lcl_Translation" in r) {
          let o = r.Lcl_Translation.value;
          t.target !== void 0 ? (t.target.position.fromArray(o), Ve.add(t.target)) : t.lookAt(new I().fromArray(o));
        }
      }
    });
  }
  bindSkeleton(t, e, n) {
    let i = this.parsePoseNodes();
    for (let r in t) {
      let o = t[r];
      ve.get(parseInt(o.ID)).parents.forEach(function(l) {
        if (e.has(l.ID)) {
          let c = l.ID;
          ve.get(c).parents.forEach(function(u) {
            n.has(u.ID) && n.get(u.ID).bind(new so(o.bones), i[u.ID]);
          });
        }
      });
    }
  }
  parsePoseNodes() {
    let t = {};
    if ("Pose" in Gt.Objects) {
      let e = Gt.Objects.Pose;
      for (let n in e) if (e[n].attrType === "BindPose" && e[n].NbPoseNodes > 0) {
        let i = e[n].PoseNode;
        Array.isArray(i) ? i.forEach(function(r) {
          t[r.Node] = new St().fromArray(r.Matrix.a);
        }) : t[i.Node] = new St().fromArray(i.Matrix.a);
      }
    }
    return t;
  }
  addGlobalSceneSettings() {
    if ("GlobalSettings" in Gt) {
      if ("AmbientColor" in Gt.GlobalSettings) {
        let t = Gt.GlobalSettings.AmbientColor.value, e = t[0], n = t[1], i = t[2];
        if (e !== 0 || n !== 0 || i !== 0) {
          let r = new bt().setRGB(e, n, i, Xt);
          Ve.add(new Mo(r, 1));
        }
      }
      "UnitScaleFactor" in Gt.GlobalSettings && (Ve.userData.unitScaleFactor = Gt.GlobalSettings.UnitScaleFactor.value);
    }
  }
};
var rc = class {
  constructor() {
    this.negativeMaterialIndices = false;
  }
  parse(t) {
    let e = /* @__PURE__ */ new Map();
    if ("Geometry" in Gt.Objects) {
      let n = Gt.Objects.Geometry;
      for (let i in n) {
        let r = ve.get(parseInt(i)), o = this.parseGeometry(r, n[i], t);
        e.set(parseInt(i), o);
      }
    }
    return this.negativeMaterialIndices === true && console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."), e;
  }
  parseGeometry(t, e, n) {
    switch (e.attrType) {
      case "Mesh":
        return this.parseMeshGeometry(t, e, n);
      case "NurbsCurve":
        return this.parseNurbsGeometry(e);
    }
  }
  parseMeshGeometry(t, e, n) {
    let i = n.skeletons, r = [], o = t.parents.map(function(u) {
      return Gt.Objects.Model[u.ID];
    });
    if (o.length === 0) return;
    let a = t.children.reduce(function(u, f) {
      return i[f.ID] !== void 0 && (u = i[f.ID]), u;
    }, null);
    t.children.forEach(function(u) {
      n.morphTargets[u.ID] !== void 0 && r.push(n.morphTargets[u.ID]);
    });
    let l = o[0], c = {};
    "RotationOrder" in l && (c.eulerOrder = or(l.RotationOrder.value)), "InheritType" in l && (c.inheritType = parseInt(l.InheritType.value)), "GeometricTranslation" in l && (c.translation = l.GeometricTranslation.value), "GeometricRotation" in l && (c.rotation = l.GeometricRotation.value), "GeometricScaling" in l && (c.scale = l.GeometricScaling.value);
    let h = Iu(c);
    return this.genGeometry(e, a, r, h);
  }
  genGeometry(t, e, n, i) {
    let r = new Oe();
    t.attrName && (r.name = t.attrName);
    let o = this.parseGeoNode(t, e), a = this.genBuffers(o), l = new me(a.vertex, 3);
    if (l.applyMatrix4(i), r.setAttribute("position", l), a.colors.length > 0 && r.setAttribute("color", new me(a.colors, 3)), e && (r.setAttribute("skinIndex", new ds(a.weightsIndices, 4)), r.setAttribute("skinWeight", new me(a.vertexWeights, 4)), r.FBX_Deformer = e), a.normal.length > 0) {
      let c = new Ft().getNormalMatrix(i), h = new me(a.normal, 3);
      h.applyNormalMatrix(c), r.setAttribute("normal", h);
    }
    if (a.uvs.forEach(function(c, h) {
      let u = h === 0 ? "uv" : `uv${h}`;
      r.setAttribute(u, new me(a.uvs[h], 2));
    }), o.material && o.material.mappingType !== "AllSame") {
      let c = a.materialIndex[0], h = 0;
      if (a.materialIndex.forEach(function(u, f) {
        u !== c && (r.addGroup(h, f - h, c), c = u, h = f);
      }), r.groups.length > 0) {
        let u = r.groups[r.groups.length - 1], f = u.start + u.count;
        f !== a.materialIndex.length && r.addGroup(f, a.materialIndex.length - f, c);
      }
      r.groups.length === 0 && r.addGroup(0, a.materialIndex.length, a.materialIndex[0]);
    }
    return this.addMorphTargets(r, t, n, i), r;
  }
  parseGeoNode(t, e) {
    let n = {};
    if (n.vertexPositions = t.Vertices !== void 0 ? t.Vertices.a : [], n.vertexIndices = t.PolygonVertexIndex !== void 0 ? t.PolygonVertexIndex.a : [], t.LayerElementColor && (n.color = this.parseVertexColors(t.LayerElementColor[0])), t.LayerElementMaterial && (n.material = this.parseMaterialIndices(t.LayerElementMaterial[0])), t.LayerElementNormal && (n.normal = this.parseNormals(t.LayerElementNormal[0])), t.LayerElementUV) {
      n.uv = [];
      let i = 0;
      for (; t.LayerElementUV[i]; ) t.LayerElementUV[i].UV && n.uv.push(this.parseUVs(t.LayerElementUV[i])), i++;
    }
    return n.weightTable = {}, e !== null && (n.skeleton = e, e.rawBones.forEach(function(i, r) {
      i.indices.forEach(function(o, a) {
        n.weightTable[o] === void 0 && (n.weightTable[o] = []), n.weightTable[o].push({ id: r, weight: i.weights[a] });
      });
    })), n;
  }
  genBuffers(t) {
    let e = { vertex: [], normal: [], colors: [], uvs: [], materialIndex: [], vertexWeights: [], weightsIndices: [] }, n = 0, i = 0, r = false, o = [], a = [], l = [], c = [], h = [], u = [], f = this;
    return t.vertexIndices.forEach(function(d, g) {
      let _, m = false;
      d < 0 && (d = d ^ -1, m = true);
      let p = [], w = [];
      if (o.push(d * 3, d * 3 + 1, d * 3 + 2), t.color) {
        let x = Do(g, n, d, t.color);
        l.push(x[0], x[1], x[2]);
      }
      if (t.skeleton) {
        if (t.weightTable[d] !== void 0 && t.weightTable[d].forEach(function(x) {
          w.push(x.weight), p.push(x.id);
        }), w.length > 4) {
          r || (console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."), r = true);
          let x = [0, 0, 0, 0], v = [0, 0, 0, 0];
          w.forEach(function(P, E) {
            let T = P, C = p[E];
            v.forEach(function(M, y, R) {
              if (T > M) {
                R[y] = T, T = M;
                let z = x[y];
                x[y] = C, C = z;
              }
            });
          }), p = x, w = v;
        }
        for (; w.length < 4; ) w.push(0), p.push(0);
        for (let x = 0; x < 4; ++x) h.push(w[x]), u.push(p[x]);
      }
      if (t.normal) {
        let x = Do(g, n, d, t.normal);
        a.push(x[0], x[1], x[2]);
      }
      t.material && t.material.mappingType !== "AllSame" && (_ = Do(g, n, d, t.material)[0], _ < 0 && (f.negativeMaterialIndices = true, _ = 0)), t.uv && t.uv.forEach(function(x, v) {
        let P = Do(g, n, d, x);
        c[v] === void 0 && (c[v] = []), c[v].push(P[0]), c[v].push(P[1]);
      }), i++, m && (f.genFace(e, t, o, _, a, l, c, h, u, i), n++, i = 0, o = [], a = [], l = [], c = [], h = [], u = []);
    }), e;
  }
  getNormalNewell(t) {
    let e = new I(0, 0, 0);
    for (let n = 0; n < t.length; n++) {
      let i = t[n], r = t[(n + 1) % t.length];
      e.x += (i.y - r.y) * (i.z + r.z), e.y += (i.z - r.z) * (i.x + r.x), e.z += (i.x - r.x) * (i.y + r.y);
    }
    return e.normalize(), e;
  }
  getNormalTangentAndBitangent(t) {
    let e = this.getNormalNewell(t), i = (Math.abs(e.z) > 0.5 ? new I(0, 1, 0) : new I(0, 0, 1)).cross(e).normalize(), r = e.clone().cross(i).normalize();
    return { normal: e, tangent: i, bitangent: r };
  }
  flattenVertex(t, e, n) {
    return new At(t.dot(e), t.dot(n));
  }
  genFace(t, e, n, i, r, o, a, l, c, h) {
    let u;
    if (h > 3) {
      let f = [], d = e.baseVertexPositions || e.vertexPositions;
      for (let p = 0; p < n.length; p += 3) f.push(new I(d[n[p]], d[n[p + 1]], d[n[p + 2]]));
      let { tangent: g, bitangent: _ } = this.getNormalTangentAndBitangent(f), m = [];
      for (let p of f) m.push(this.flattenVertex(p, g, _));
      u = uo.triangulateShape(m, []);
    } else u = [[0, 1, 2]];
    for (let [f, d, g] of u) t.vertex.push(e.vertexPositions[n[f * 3]]), t.vertex.push(e.vertexPositions[n[f * 3 + 1]]), t.vertex.push(e.vertexPositions[n[f * 3 + 2]]), t.vertex.push(e.vertexPositions[n[d * 3]]), t.vertex.push(e.vertexPositions[n[d * 3 + 1]]), t.vertex.push(e.vertexPositions[n[d * 3 + 2]]), t.vertex.push(e.vertexPositions[n[g * 3]]), t.vertex.push(e.vertexPositions[n[g * 3 + 1]]), t.vertex.push(e.vertexPositions[n[g * 3 + 2]]), e.skeleton && (t.vertexWeights.push(l[f * 4]), t.vertexWeights.push(l[f * 4 + 1]), t.vertexWeights.push(l[f * 4 + 2]), t.vertexWeights.push(l[f * 4 + 3]), t.vertexWeights.push(l[d * 4]), t.vertexWeights.push(l[d * 4 + 1]), t.vertexWeights.push(l[d * 4 + 2]), t.vertexWeights.push(l[d * 4 + 3]), t.vertexWeights.push(l[g * 4]), t.vertexWeights.push(l[g * 4 + 1]), t.vertexWeights.push(l[g * 4 + 2]), t.vertexWeights.push(l[g * 4 + 3]), t.weightsIndices.push(c[f * 4]), t.weightsIndices.push(c[f * 4 + 1]), t.weightsIndices.push(c[f * 4 + 2]), t.weightsIndices.push(c[f * 4 + 3]), t.weightsIndices.push(c[d * 4]), t.weightsIndices.push(c[d * 4 + 1]), t.weightsIndices.push(c[d * 4 + 2]), t.weightsIndices.push(c[d * 4 + 3]), t.weightsIndices.push(c[g * 4]), t.weightsIndices.push(c[g * 4 + 1]), t.weightsIndices.push(c[g * 4 + 2]), t.weightsIndices.push(c[g * 4 + 3])), e.color && (t.colors.push(o[f * 3]), t.colors.push(o[f * 3 + 1]), t.colors.push(o[f * 3 + 2]), t.colors.push(o[d * 3]), t.colors.push(o[d * 3 + 1]), t.colors.push(o[d * 3 + 2]), t.colors.push(o[g * 3]), t.colors.push(o[g * 3 + 1]), t.colors.push(o[g * 3 + 2])), e.material && e.material.mappingType !== "AllSame" && (t.materialIndex.push(i), t.materialIndex.push(i), t.materialIndex.push(i)), e.normal && (t.normal.push(r[f * 3]), t.normal.push(r[f * 3 + 1]), t.normal.push(r[f * 3 + 2]), t.normal.push(r[d * 3]), t.normal.push(r[d * 3 + 1]), t.normal.push(r[d * 3 + 2]), t.normal.push(r[g * 3]), t.normal.push(r[g * 3 + 1]), t.normal.push(r[g * 3 + 2])), e.uv && e.uv.forEach(function(_, m) {
      t.uvs[m] === void 0 && (t.uvs[m] = []), t.uvs[m].push(a[m][f * 2]), t.uvs[m].push(a[m][f * 2 + 1]), t.uvs[m].push(a[m][d * 2]), t.uvs[m].push(a[m][d * 2 + 1]), t.uvs[m].push(a[m][g * 2]), t.uvs[m].push(a[m][g * 2 + 1]);
    });
  }
  addMorphTargets(t, e, n, i) {
    if (n.length === 0) return;
    t.morphTargetsRelative = true, t.morphAttributes.position = [];
    let r = this;
    n.forEach(function(o) {
      o.rawTargets.forEach(function(a) {
        let l = Gt.Objects.Geometry[a.geoID];
        l !== void 0 && r.genMorphGeometry(t, e, l, i, a.name);
      });
    });
  }
  genMorphGeometry(t, e, n, i, r) {
    let o = e.Vertices !== void 0 ? e.Vertices.a : [], a = e.PolygonVertexIndex !== void 0 ? e.PolygonVertexIndex.a : [], l = n.Vertices !== void 0 ? n.Vertices.a : [], c = n.Indexes !== void 0 ? n.Indexes.a : [], h = t.attributes.position.count * 3, u = new Float32Array(h);
    for (let _ = 0; _ < c.length; _++) {
      let m = c[_] * 3;
      u[m] = l[_ * 3], u[m + 1] = l[_ * 3 + 1], u[m + 2] = l[_ * 3 + 2];
    }
    let f = { vertexIndices: a, vertexPositions: u, baseVertexPositions: o }, d = this.genBuffers(f), g = new me(d.vertex, 3);
    g.name = r || n.attrName, g.applyMatrix4(i), t.morphAttributes.position.push(g);
  }
  parseNormals(t) {
    let e = t.MappingInformationType, n = t.ReferenceInformationType, i = t.Normals.a, r = [];
    return n === "IndexToDirect" && ("NormalIndex" in t ? r = t.NormalIndex.a : "NormalsIndex" in t && (r = t.NormalsIndex.a)), { dataSize: 3, buffer: i, indices: r, mappingType: e, referenceType: n };
  }
  parseUVs(t) {
    let e = t.MappingInformationType, n = t.ReferenceInformationType, i = t.UV.a, r = [];
    return n === "IndexToDirect" && (r = t.UVIndex.a), { dataSize: 2, buffer: i, indices: r, mappingType: e, referenceType: n };
  }
  parseVertexColors(t) {
    let e = t.MappingInformationType, n = t.ReferenceInformationType, i = t.Colors.a, r = [];
    n === "IndexToDirect" && (r = t.ColorIndex.a);
    for (let o = 0, a = new bt(); o < i.length; o += 4) a.fromArray(i, o), Nt.toWorkingColorSpace(a, Xt), a.toArray(i, o);
    return { dataSize: 4, buffer: i, indices: r, mappingType: e, referenceType: n };
  }
  parseMaterialIndices(t) {
    let e = t.MappingInformationType, n = t.ReferenceInformationType;
    if (e === "NoMappingInformation") return { dataSize: 1, buffer: [0], indices: [0], mappingType: "AllSame", referenceType: n };
    let i = t.Materials.a, r = [];
    for (let o = 0; o < i.length; ++o) r.push(o);
    return { dataSize: 1, buffer: i, indices: r, mappingType: e, referenceType: n };
  }
  parseNurbsGeometry(t) {
    let e = parseInt(t.Order);
    if (isNaN(e)) return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s", t.Order, t.id), new Oe();
    let n = e - 1, i = t.KnotVector.a, r = [], o = t.Points.a;
    for (let u = 0, f = o.length; u < f; u += 4) r.push(new Vt().fromArray(o, u));
    let a, l;
    if (t.Form === "Closed") r.push(r[0]);
    else if (t.Form === "Periodic") {
      a = n, l = i.length - 1 - a;
      for (let u = 0; u < n; ++u) r.push(r[u]);
    }
    let h = new Lo(n, i, r, a, l).getPoints(r.length * 12);
    return new Oe().setFromPoints(h);
  }
};
var oc = class {
  parse() {
    let t = [], e = this.parseClips();
    if (e !== void 0) for (let n in e) {
      let i = e[n], r = this.addClip(i);
      t.push(r);
    }
    return t;
  }
  parseClips() {
    if (Gt.Objects.AnimationCurve === void 0) return;
    let t = this.parseAnimationCurveNodes();
    this.parseAnimationCurves(t);
    let e = this.parseAnimationLayers(t);
    return this.parseAnimStacks(e);
  }
  parseAnimationCurveNodes() {
    let t = Gt.Objects.AnimationCurveNode, e = /* @__PURE__ */ new Map();
    for (let n in t) {
      let i = t[n];
      if (i.attrName.match(/S|R|T|DeformPercent/) !== null) {
        let r = { id: i.id, attr: i.attrName, curves: {} };
        e.set(r.id, r);
      }
    }
    return e;
  }
  parseAnimationCurves(t) {
    let e = Gt.Objects.AnimationCurve;
    for (let n in e) {
      let i = { id: e[n].id, times: e[n].KeyTime.a.map(mx), values: e[n].KeyValueFloat.a }, r = ve.get(i.id);
      if (r !== void 0) {
        let o = r.parents[0].ID, a = r.parents[0].relationship;
        a.match(/X/) ? t.get(o).curves.x = i : a.match(/Y/) ? t.get(o).curves.y = i : a.match(/Z/) ? t.get(o).curves.z = i : a.match(/DeformPercent/) && t.has(o) && (t.get(o).curves.morph = i);
      }
    }
  }
  parseAnimationLayers(t) {
    let e = Gt.Objects.AnimationLayer, n = /* @__PURE__ */ new Map();
    for (let i in e) {
      let r = [], o = ve.get(parseInt(i));
      o !== void 0 && (o.children.forEach(function(l, c) {
        if (t.has(l.ID)) {
          let h = t.get(l.ID);
          if (h.curves.x !== void 0 || h.curves.y !== void 0 || h.curves.z !== void 0) {
            if (r[c] === void 0) {
              let u = ve.get(l.ID).parents.filter(function(f) {
                return f.relationship !== void 0;
              })[0].ID;
              if (u !== void 0) {
                let f = Gt.Objects.Model[u.toString()];
                if (f === void 0) {
                  console.warn("THREE.FBXLoader: Encountered a unused curve.", l);
                  return;
                }
                let d = { modelName: f.attrName ? ee.sanitizeNodeName(f.attrName) : "", ID: f.id, initialPosition: [0, 0, 0], initialRotation: [0, 0, 0], initialScale: [1, 1, 1] };
                Ve.traverse(function(g) {
                  g.ID === f.id && (d.transform = g.matrix, g.userData.transformData && (d.eulerOrder = g.userData.transformData.eulerOrder));
                }), d.transform || (d.transform = new St()), "PreRotation" in f && (d.preRotation = f.PreRotation.value), "PostRotation" in f && (d.postRotation = f.PostRotation.value), r[c] = d;
              }
            }
            r[c] && (r[c][h.attr] = h);
          } else if (h.curves.morph !== void 0) {
            if (r[c] === void 0) {
              let u = ve.get(l.ID).parents.filter(function(p) {
                return p.relationship !== void 0;
              })[0].ID, f = ve.get(u).parents[0].ID, d = ve.get(f).parents[0].ID, g = ve.get(d).parents[0].ID, _ = Gt.Objects.Model[g], m = { modelName: _.attrName ? ee.sanitizeNodeName(_.attrName) : "", morphName: Gt.Objects.Deformer[u].attrName };
              r[c] = m;
            }
            r[c][h.attr] = h;
          }
        }
      }), n.set(parseInt(i), r));
    }
    return n;
  }
  parseAnimStacks(t) {
    let e = Gt.Objects.AnimationStack, n = {};
    for (let i in e) {
      let r = ve.get(parseInt(i)).children;
      r.length > 1 && console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");
      let o = t.get(r[0].ID);
      n[i] = { name: e[i].attrName, layer: o };
    }
    return n;
  }
  addClip(t) {
    let e = [], n = this;
    return t.layer.forEach(function(i) {
      e = e.concat(n.generateTracks(i));
    }), new go(t.name, -1, e);
  }
  generateTracks(t) {
    let e = [], n = new I(), i = new I();
    if (t.transform && t.transform.decompose(n, new ie(), i), n = n.toArray(), i = i.toArray(), t.T !== void 0 && Object.keys(t.T.curves).length > 0) {
      let r = this.generateVectorTrack(t.modelName, t.T.curves, n, "position");
      r !== void 0 && e.push(r);
    }
    if (t.R !== void 0 && Object.keys(t.R.curves).length > 0) {
      let r = this.generateRotationTrack(t.modelName, t.R.curves, t.preRotation, t.postRotation, t.eulerOrder);
      r !== void 0 && e.push(r);
    }
    if (t.S !== void 0 && Object.keys(t.S.curves).length > 0) {
      let r = this.generateVectorTrack(t.modelName, t.S.curves, i, "scale");
      r !== void 0 && e.push(r);
    }
    if (t.DeformPercent !== void 0) {
      let r = this.generateMorphTrack(t);
      r !== void 0 && e.push(r);
    }
    return e;
  }
  generateVectorTrack(t, e, n, i) {
    let r = this.getTimesForAllAxes(e), o = this.getKeyframeTrackValues(r, e, n);
    return new hi(t + "." + i, r, o);
  }
  generateRotationTrack(t, e, n, i, r) {
    let o, a;
    if (e.x !== void 0 && e.y !== void 0 && e.z !== void 0) {
      let f = this.interpolateRotations(e.x, e.y, e.z, r);
      o = f[0], a = f[1];
    }
    let l = or(0);
    n !== void 0 && (n = n.map(Ce.degToRad), n.push(l), n = new be().fromArray(n), n = new ie().setFromEuler(n)), i !== void 0 && (i = i.map(Ce.degToRad), i.push(l), i = new be().fromArray(i), i = new ie().setFromEuler(i).invert());
    let c = new ie(), h = new be(), u = [];
    if (!a || !o) return new Gn(t + ".quaternion", [0], [0]);
    for (let f = 0; f < a.length; f += 3) h.set(a[f], a[f + 1], a[f + 2], r), c.setFromEuler(h), n !== void 0 && c.premultiply(n), i !== void 0 && c.multiply(i), f > 2 && new ie().fromArray(u, (f - 3) / 3 * 4).dot(c) < 0 && c.set(-c.x, -c.y, -c.z, -c.w), c.toArray(u, f / 3 * 4);
    return new Gn(t + ".quaternion", o, u);
  }
  generateMorphTrack(t) {
    let e = t.DeformPercent.curves.morph, n = e.values.map(function(r) {
      return r / 100;
    }), i = Ve.getObjectByName(t.modelName).morphTargetDictionary[t.morphName];
    return new li(t.modelName + ".morphTargetInfluences[" + i + "]", e.times, n);
  }
  getTimesForAllAxes(t) {
    let e = [];
    if (t.x !== void 0 && (e = e.concat(t.x.times)), t.y !== void 0 && (e = e.concat(t.y.times)), t.z !== void 0 && (e = e.concat(t.z.times)), e = e.sort(function(n, i) {
      return n - i;
    }), e.length > 1) {
      let n = 1, i = e[0];
      for (let r = 1; r < e.length; r++) {
        let o = e[r];
        o !== i && (e[n] = o, i = o, n++);
      }
      e = e.slice(0, n);
    }
    return e;
  }
  getKeyframeTrackValues(t, e, n) {
    let i = n, r = [], o = -1, a = -1, l = -1;
    return t.forEach(function(c) {
      if (e.x && (o = e.x.times.indexOf(c)), e.y && (a = e.y.times.indexOf(c)), e.z && (l = e.z.times.indexOf(c)), o !== -1) {
        let h = e.x.values[o];
        r.push(h), i[0] = h;
      } else r.push(i[0]);
      if (a !== -1) {
        let h = e.y.values[a];
        r.push(h), i[1] = h;
      } else r.push(i[1]);
      if (l !== -1) {
        let h = e.z.values[l];
        r.push(h), i[2] = h;
      } else r.push(i[2]);
    }), r;
  }
  interpolateRotations(t, e, n, i) {
    let r = [], o = [];
    r.push(t.times[0]), o.push(Ce.degToRad(t.values[0])), o.push(Ce.degToRad(e.values[0])), o.push(Ce.degToRad(n.values[0]));
    for (let a = 1; a < t.values.length; a++) {
      let l = [t.values[a - 1], e.values[a - 1], n.values[a - 1]];
      if (isNaN(l[0]) || isNaN(l[1]) || isNaN(l[2])) continue;
      let c = l.map(Ce.degToRad), h = [t.values[a], e.values[a], n.values[a]];
      if (isNaN(h[0]) || isNaN(h[1]) || isNaN(h[2])) continue;
      let u = h.map(Ce.degToRad), f = [h[0] - l[0], h[1] - l[1], h[2] - l[2]], d = [Math.abs(f[0]), Math.abs(f[1]), Math.abs(f[2])];
      if (d[0] >= 180 || d[1] >= 180 || d[2] >= 180) {
        let _ = Math.max(...d) / 180, m = new be(...c, i), p = new be(...u, i), w = new ie().setFromEuler(m), x = new ie().setFromEuler(p);
        w.dot(x) && x.set(-x.x, -x.y, -x.z, -x.w);
        let v = t.times[a - 1], P = t.times[a] - v, E = new ie(), T = new be();
        for (let C = 0; C < 1; C += 1 / _) E.copy(w.clone().slerp(x.clone(), C)), r.push(v + C * P), T.setFromQuaternion(E, i), o.push(T.x), o.push(T.y), o.push(T.z);
      } else r.push(t.times[a]), o.push(Ce.degToRad(t.values[a])), o.push(Ce.degToRad(e.values[a])), o.push(Ce.degToRad(n.values[a]));
    }
    return [r, o];
  }
};
var ac = class {
  getPrevNode() {
    return this.nodeStack[this.currentIndent - 2];
  }
  getCurrentNode() {
    return this.nodeStack[this.currentIndent - 1];
  }
  getCurrentProp() {
    return this.currentProp;
  }
  pushStack(t) {
    this.nodeStack.push(t), this.currentIndent += 1;
  }
  popStack() {
    this.nodeStack.pop(), this.currentIndent -= 1;
  }
  setCurrentProp(t, e) {
    this.currentProp = t, this.currentPropName = e;
  }
  parse(t) {
    this.currentIndent = 0, this.allNodes = new No(), this.nodeStack = [], this.currentProp = [], this.currentPropName = "";
    let e = this, n = t.split(/[\r\n]+/);
    return n.forEach(function(i, r) {
      let o = i.match(/^[\s\t]*;/), a = i.match(/^[\s\t]*$/);
      if (o || a) return;
      let l = i.match("^\\t{" + e.currentIndent + "}(\\w+):(.*){", ""), c = i.match("^\\t{" + e.currentIndent + "}(\\w+):[\\s\\t\\r\\n](.*)"), h = i.match("^\\t{" + (e.currentIndent - 1) + "}}");
      l ? e.parseNodeBegin(i, l) : c ? e.parseNodeProperty(i, c, n[++r]) : h ? e.popStack() : i.match(/^[^\s\t}]/) && e.parseNodePropertyContinued(i);
    }), this.allNodes;
  }
  parseNodeBegin(t, e) {
    let n = e[1].trim().replace(/^"/, "").replace(/"$/, ""), i = e[2].split(",").map(function(l) {
      return l.trim().replace(/^"/, "").replace(/"$/, "");
    }), r = { name: n }, o = this.parseNodeAttr(i), a = this.getCurrentNode();
    this.currentIndent === 0 ? this.allNodes.add(n, r) : n in a ? (n === "PoseNode" ? a.PoseNode.push(r) : a[n].id !== void 0 && (a[n] = {}, a[n][a[n].id] = a[n]), o.id !== "" && (a[n][o.id] = r)) : typeof o.id == "number" ? (a[n] = {}, a[n][o.id] = r) : n !== "Properties70" && (n === "PoseNode" ? a[n] = [r] : a[n] = r), typeof o.id == "number" && (r.id = o.id), o.name !== "" && (r.attrName = o.name), o.type !== "" && (r.attrType = o.type), this.pushStack(r);
  }
  parseNodeAttr(t) {
    let e = t[0];
    t[0] !== "" && (e = parseInt(t[0]), isNaN(e) && (e = t[0]));
    let n = "", i = "";
    return t.length > 1 && (n = t[1].replace(/^(\w+)::/, ""), i = t[2]), { id: e, name: n, type: i };
  }
  parseNodeProperty(t, e, n) {
    let i = e[1].replace(/^"/, "").replace(/"$/, "").trim(), r = e[2].replace(/^"/, "").replace(/"$/, "").trim();
    i === "Content" && r === "," && (r = n.replace(/"/g, "").replace(/,$/, "").trim());
    let o = this.getCurrentNode();
    if (o.name === "Properties70") {
      this.parseNodeSpecialProperty(t, i, r);
      return;
    }
    if (i === "C") {
      let l = r.split(",").slice(1), c = parseInt(l[0]), h = parseInt(l[1]), u = r.split(",").slice(3);
      u = u.map(function(f) {
        return f.trim().replace(/^"/, "");
      }), i = "connections", r = [c, h], _x(r, u), o[i] === void 0 && (o[i] = []);
    }
    i === "Node" && (o.id = r), i in o && Array.isArray(o[i]) ? o[i].push(r) : i !== "a" ? o[i] = r : o.a = r, this.setCurrentProp(o, i), i === "a" && r.slice(-1) !== "," && (o.a = ic(r));
  }
  parseNodePropertyContinued(t) {
    let e = this.getCurrentNode();
    e.a += t, t.slice(-1) !== "," && (e.a = ic(e.a));
  }
  parseNodeSpecialProperty(t, e, n) {
    let i = n.split('",').map(function(h) {
      return h.trim().replace(/^\"/, "").replace(/\s/, "_");
    }), r = i[0], o = i[1], a = i[2], l = i[3], c = i[4];
    switch (o) {
      case "int":
      case "enum":
      case "bool":
      case "ULongLong":
      case "double":
      case "Number":
      case "FieldOfView":
        c = parseFloat(c);
        break;
      case "Color":
      case "ColorRGB":
      case "Vector3D":
      case "Lcl_Translation":
      case "Lcl_Rotation":
      case "Lcl_Scaling":
        c = ic(c);
        break;
    }
    this.getPrevNode()[r] = { type: o, type2: a, flag: l, value: c }, this.setCurrentProp(this.getPrevNode(), r);
  }
};
var lc = class {
  parse(t) {
    let e = new Fo(t);
    e.skip(23);
    let n = e.getUint32();
    if (n < 6400) throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: " + n);
    let i = new No();
    for (; !this.endOfContent(e); ) {
      let r = this.parseNode(e, n);
      r !== null && i.add(r.name, r);
    }
    return i;
  }
  endOfContent(t) {
    return t.size() % 16 === 0 ? (t.getOffset() + 160 + 16 & -16) >= t.size() : t.getOffset() + 160 + 16 >= t.size();
  }
  parseNode(t, e) {
    let n = {}, i = e >= 7500 ? t.getUint64() : t.getUint32(), r = e >= 7500 ? t.getUint64() : t.getUint32();
    e >= 7500 ? t.getUint64() : t.getUint32();
    let o = t.getUint8(), a = t.getString(o);
    if (i === 0) return null;
    let l = [];
    for (let f = 0; f < r; f++) l.push(this.parseProperty(t));
    let c = l.length > 0 ? l[0] : "", h = l.length > 1 ? l[1] : "", u = l.length > 2 ? l[2] : "";
    for (n.singleProperty = r === 1 && t.getOffset() === i; i > t.getOffset(); ) {
      let f = this.parseNode(t, e);
      f !== null && this.parseSubNode(a, n, f);
    }
    return n.propertyList = l, typeof c == "number" && (n.id = c), h !== "" && (n.attrName = h), u !== "" && (n.attrType = u), a !== "" && (n.name = a), n;
  }
  parseSubNode(t, e, n) {
    if (n.singleProperty === true) {
      let i = n.propertyList[0];
      Array.isArray(i) ? (e[n.name] = n, n.a = i) : e[n.name] = i;
    } else if (t === "Connections" && n.name === "C") {
      let i = [];
      n.propertyList.forEach(function(r, o) {
        o !== 0 && i.push(r);
      }), e.connections === void 0 && (e.connections = []), e.connections.push(i);
    } else if (n.name === "Properties70") Object.keys(n).forEach(function(r) {
      e[r] = n[r];
    });
    else if (t === "Properties70" && n.name === "P") {
      let i = n.propertyList[0], r = n.propertyList[1], o = n.propertyList[2], a = n.propertyList[3], l;
      i.indexOf("Lcl ") === 0 && (i = i.replace("Lcl ", "Lcl_")), r.indexOf("Lcl ") === 0 && (r = r.replace("Lcl ", "Lcl_")), r === "Color" || r === "ColorRGB" || r === "Vector" || r === "Vector3D" || r.indexOf("Lcl_") === 0 ? l = [n.propertyList[4], n.propertyList[5], n.propertyList[6]] : l = n.propertyList[4], e[i] = { type: r, type2: o, flag: a, value: l };
    } else e[n.name] === void 0 ? typeof n.id == "number" ? (e[n.name] = {}, e[n.name][n.id] = n) : e[n.name] = n : n.name === "PoseNode" ? (Array.isArray(e[n.name]) || (e[n.name] = [e[n.name]]), e[n.name].push(n)) : e[n.name][n.id] === void 0 && (e[n.name][n.id] = n);
  }
  parseProperty(t) {
    let e = t.getString(1), n;
    switch (e) {
      case "C":
        return t.getBoolean();
      case "D":
        return t.getFloat64();
      case "F":
        return t.getFloat32();
      case "I":
        return t.getInt32();
      case "L":
        return t.getInt64();
      case "R":
        return n = t.getUint32(), t.getArrayBuffer(n);
      case "S":
        return n = t.getUint32(), t.getString(n);
      case "Y":
        return t.getInt16();
      case "b":
      case "c":
      case "d":
      case "f":
      case "i":
      case "l":
        let i = t.getUint32(), r = t.getUint32(), o = t.getUint32();
        if (r === 0) switch (e) {
          case "b":
          case "c":
            return t.getBooleanArray(i);
          case "d":
            return t.getFloat64Array(i);
          case "f":
            return t.getFloat32Array(i);
          case "i":
            return t.getInt32Array(i);
          case "l":
            return t.getInt64Array(i);
        }
        let a = Tu(new Uint8Array(t.getArrayBuffer(o))), l = new Fo(a.buffer);
        switch (e) {
          case "b":
          case "c":
            return l.getBooleanArray(i);
          case "d":
            return l.getFloat64Array(i);
          case "f":
            return l.getFloat32Array(i);
          case "i":
            return l.getInt32Array(i);
          case "l":
            return l.getInt64Array(i);
        }
        break;
      default:
        throw new Error("THREE.FBXLoader: Unknown property type " + e);
    }
  }
};
var Fo = class {
  constructor(t, e) {
    this.dv = new DataView(t), this.offset = 0, this.littleEndian = e !== void 0 ? e : true, this._textDecoder = new TextDecoder();
  }
  getOffset() {
    return this.offset;
  }
  size() {
    return this.dv.buffer.byteLength;
  }
  skip(t) {
    this.offset += t;
  }
  getBoolean() {
    return (this.getUint8() & 1) === 1;
  }
  getBooleanArray(t) {
    let e = [];
    for (let n = 0; n < t; n++) e.push(this.getBoolean());
    return e;
  }
  getUint8() {
    let t = this.dv.getUint8(this.offset);
    return this.offset += 1, t;
  }
  getInt16() {
    let t = this.dv.getInt16(this.offset, this.littleEndian);
    return this.offset += 2, t;
  }
  getInt32() {
    let t = this.dv.getInt32(this.offset, this.littleEndian);
    return this.offset += 4, t;
  }
  getInt32Array(t) {
    let e = [];
    for (let n = 0; n < t; n++) e.push(this.getInt32());
    return e;
  }
  getUint32() {
    let t = this.dv.getUint32(this.offset, this.littleEndian);
    return this.offset += 4, t;
  }
  getInt64() {
    let t, e;
    return this.littleEndian ? (t = this.getUint32(), e = this.getUint32()) : (e = this.getUint32(), t = this.getUint32()), e & 2147483648 ? (e = ~e & 4294967295, t = ~t & 4294967295, t === 4294967295 && (e = e + 1 & 4294967295), t = t + 1 & 4294967295, -(e * 4294967296 + t)) : e * 4294967296 + t;
  }
  getInt64Array(t) {
    let e = [];
    for (let n = 0; n < t; n++) e.push(this.getInt64());
    return e;
  }
  getUint64() {
    let t, e;
    return this.littleEndian ? (t = this.getUint32(), e = this.getUint32()) : (e = this.getUint32(), t = this.getUint32()), e * 4294967296 + t;
  }
  getFloat32() {
    let t = this.dv.getFloat32(this.offset, this.littleEndian);
    return this.offset += 4, t;
  }
  getFloat32Array(t) {
    let e = [];
    for (let n = 0; n < t; n++) e.push(this.getFloat32());
    return e;
  }
  getFloat64() {
    let t = this.dv.getFloat64(this.offset, this.littleEndian);
    return this.offset += 8, t;
  }
  getFloat64Array(t) {
    let e = [];
    for (let n = 0; n < t; n++) e.push(this.getFloat64());
    return e;
  }
  getArrayBuffer(t) {
    let e = this.dv.buffer.slice(this.offset, this.offset + t);
    return this.offset += t, e;
  }
  getString(t) {
    let e = this.offset, n = new Uint8Array(this.dv.buffer, e, t);
    this.skip(t);
    let i = n.indexOf(0);
    return i >= 0 && (n = new Uint8Array(this.dv.buffer, e, i)), this._textDecoder.decode(n);
  }
};
var No = class {
  add(t, e) {
    this[t] = e;
  }
};
function dx(s18) {
  let t = "Kaydara FBX Binary  \0";
  return s18.byteLength >= t.length && t === Lu(s18, 0, t.length);
}
function px(s18) {
  let t = ["K", "a", "y", "d", "a", "r", "a", "\\", "F", "B", "X", "\\", "B", "i", "n", "a", "r", "y", "\\", "\\"], e = 0;
  function n(i) {
    let r = s18[i - 1];
    return s18 = s18.slice(e + i), e++, r;
  }
  for (let i = 0; i < t.length; ++i) if (n(1) === t[i]) return false;
  return true;
}
function Pu(s18) {
  let t = /FBXVersion: (\d+)/, e = s18.match(t);
  if (e) return parseInt(e[1]);
  throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.");
}
function mx(s18) {
  return s18 / 46186158e3;
}
var gx = [];
function Do(s18, t, e, n) {
  let i;
  switch (n.mappingType) {
    case "ByPolygonVertex":
      i = s18;
      break;
    case "ByPolygon":
      i = t;
      break;
    case "ByVertice":
      i = e;
      break;
    case "AllSame":
      i = n.indices[0];
      break;
    default:
      console.warn("THREE.FBXLoader: unknown attribute mapping type " + n.mappingType);
  }
  n.referenceType === "IndexToDirect" && (i = n.indices[i]);
  let r = i * n.dataSize, o = r + n.dataSize;
  return xx(gx, n.buffer, r, o);
}
var nc = new be();
var ws = new I();
function Iu(s18) {
  let t = new St(), e = new St(), n = new St(), i = new St(), r = new St(), o = new St(), a = new St(), l = new St(), c = new St(), h = new St(), u = new St(), f = new St(), d = s18.inheritType ? s18.inheritType : 0;
  s18.translation && t.setPosition(ws.fromArray(s18.translation));
  let g = or(0);
  if (s18.preRotation) {
    let R = s18.preRotation.map(Ce.degToRad);
    R.push(g), e.makeRotationFromEuler(nc.fromArray(R));
  }
  if (s18.rotation) {
    let R = s18.rotation.map(Ce.degToRad);
    R.push(s18.eulerOrder || g), n.makeRotationFromEuler(nc.fromArray(R));
  }
  if (s18.postRotation) {
    let R = s18.postRotation.map(Ce.degToRad);
    R.push(g), i.makeRotationFromEuler(nc.fromArray(R)), i.invert();
  }
  s18.scale && r.scale(ws.fromArray(s18.scale)), s18.scalingOffset && a.setPosition(ws.fromArray(s18.scalingOffset)), s18.scalingPivot && o.setPosition(ws.fromArray(s18.scalingPivot)), s18.rotationOffset && l.setPosition(ws.fromArray(s18.rotationOffset)), s18.rotationPivot && c.setPosition(ws.fromArray(s18.rotationPivot)), s18.parentMatrixWorld && (u.copy(s18.parentMatrix), h.copy(s18.parentMatrixWorld));
  let _ = e.clone().multiply(n).multiply(i), m = new St();
  m.extractRotation(h);
  let p = new St();
  p.copyPosition(h);
  let w = p.clone().invert().multiply(h), x = m.clone().invert().multiply(w), v = r, P = new St();
  if (d === 0) P.copy(m).multiply(_).multiply(x).multiply(v);
  else if (d === 1) P.copy(m).multiply(x).multiply(_).multiply(v);
  else {
    let z = new St().scale(new I().setFromMatrixScale(u)).clone().invert(), L = x.clone().multiply(z);
    P.copy(m).multiply(_).multiply(L).multiply(v);
  }
  let E = c.clone().invert(), T = o.clone().invert(), C = t.clone().multiply(l).multiply(c).multiply(e).multiply(n).multiply(i).multiply(E).multiply(a).multiply(o).multiply(r).multiply(T), M = new St().copyPosition(C), y = h.clone().multiply(M);
  return f.copyPosition(y), C = f.clone().multiply(P), C.premultiply(h.invert()), C;
}
function or(s18) {
  s18 = s18 || 0;
  let t = ["ZYX", "YZX", "XZY", "ZXY", "YXZ", "XYZ"];
  return s18 === 6 ? (console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."), t[0]) : t[s18];
}
function ic(s18) {
  return s18.split(",").map(function(e) {
    return parseFloat(e);
  });
}
function Lu(s18, t, e) {
  return t === void 0 && (t = 0), e === void 0 && (e = s18.byteLength), new TextDecoder().decode(new Uint8Array(s18, t, e));
}
function _x(s18, t) {
  for (let e = 0, n = s18.length, i = t.length; e < i; e++, n++) s18[n] = t[e];
}
function xx(s18, t, e, n) {
  for (let i = e, r = 0; i < n; i++, r++) s18[r] = t[i];
  return s18;
}
var zo = class extends gs {
  constructor() {
    super();
    let t = new je();
    t.deleteAttribute("uv");
    let e = new Te({ side: Fe }), n = new Te(), i = new Wn(16777215, 900, 28, 2);
    i.position.set(0.418, 16.199, 0.3), this.add(i);
    let r = new Lt(t, e);
    r.position.set(-0.757, 13.219, 0.717), r.scale.set(31.713, 28.305, 28.591), this.add(r);
    let o = new Lt(t, n);
    o.position.set(-10.906, 2.009, 1.846), o.rotation.set(0, -0.195, 0), o.scale.set(2.328, 7.905, 4.651), this.add(o);
    let a = new Lt(t, n);
    a.position.set(-5.607, -0.754, -0.758), a.rotation.set(0, 0.994, 0), a.scale.set(1.97, 1.534, 3.955), this.add(a);
    let l = new Lt(t, n);
    l.position.set(6.167, 0.857, 7.803), l.rotation.set(0, 0.561, 0), l.scale.set(3.927, 6.285, 3.687), this.add(l);
    let c = new Lt(t, n);
    c.position.set(-2.017, 0.018, 6.124), c.rotation.set(0, 0.333, 0), c.scale.set(2.002, 4.566, 2.064), this.add(c);
    let h = new Lt(t, n);
    h.position.set(2.291, -0.756, -2.621), h.rotation.set(0, -0.286, 0), h.scale.set(1.546, 1.552, 1.496), this.add(h);
    let u = new Lt(t, n);
    u.position.set(-2.193, -0.369, -5.547), u.rotation.set(0, 0.516, 0), u.scale.set(3.875, 3.487, 2.986), this.add(u);
    let f = new Lt(t, Ts(50));
    f.position.set(-16.116, 14.37, 8.208), f.scale.set(0.1, 2.428, 2.739), this.add(f);
    let d = new Lt(t, Ts(50));
    d.position.set(-16.109, 18.021, -8.207), d.scale.set(0.1, 2.425, 2.751), this.add(d);
    let g = new Lt(t, Ts(17));
    g.position.set(14.904, 12.198, -1.832), g.scale.set(0.15, 4.265, 6.331), this.add(g);
    let _ = new Lt(t, Ts(43));
    _.position.set(-0.462, 8.89, 14.52), _.scale.set(4.38, 5.441, 0.088), this.add(_);
    let m = new Lt(t, Ts(20));
    m.position.set(3.235, 11.486, -12.541), m.scale.set(2.5, 2, 0.1), this.add(m);
    let p = new Lt(t, Ts(100));
    p.position.set(0, 20, 0), p.scale.set(1, 0.1, 1), this.add(p);
  }
  dispose() {
    let t = /* @__PURE__ */ new Set();
    this.traverse((e) => {
      e.isMesh && (t.add(e.geometry), t.add(e.material));
    });
    for (let e of t) e.dispose();
  }
};
function Ts(s18) {
  let t = new mn();
  return t.color.setScalar(s18), t;
}

// src/three/index.js
var DoubleSide = 2;
var SRGBColorSpace = "srgb";
var LinearSRGBColorSpace = "srgb-linear";
var RepeatWrapping = 1e3;
var NearestFilter = 1003;
var FloatType = 1015;
var HalfFloatType = 1016;
var RGBAFormat = 1023;
var PCFSoftShadowMap = 2;
var ACESFilmicToneMapping = 4;

// src/avatar.js
var b64f32 = (s18) => {
  const b = atob(s18);
  const u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return new Float32Array(u.buffer);
};
var b64bytes = (s18) => {
  const b = atob(s18);
  const u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return u;
};
var ClipLib = class {
  constructor(json) {
    this.hip = json.hip;
    this.bones = json.bones;
    this.nb = json.bones.length;
    this.clips = {};
    this.byAction = {};
    for (const c of json.clips) {
      const clip = { ...c, quat: b64f32(c.quat), pos: b64f32(c.pos), root: b64f32(c.root) };
      this.clips[c.name] = clip;
      (this.byAction[c.action] ||= []).push(clip);
    }
  }
  get(name) {
    const c = this.clips[name];
    if (!c) throw new Error("no clip " + name);
    return c;
  }
};
function sampleClip(clip, t, nb, quat, pos, root) {
  const ft = Math.max(0, Math.min(clip.frames - 1, t * clip.fps));
  const f02 = Math.min(clip.frames - 2, Math.floor(ft)), a = ft - f02, f1 = f02 + 1;
  const q = clip.quat, o02 = f02 * nb * 4, o1 = f1 * nb * 4;
  for (let i = 0; i < nb * 4; i += 4) {
    let x02 = q[o02 + i], y02 = q[o02 + i + 1], z02 = q[o02 + i + 2], w02 = q[o02 + i + 3];
    let x1 = q[o1 + i], y1 = q[o1 + i + 1], z1 = q[o1 + i + 2], w1 = q[o1 + i + 3];
    if (x02 * x1 + y02 * y1 + z02 * z1 + w02 * w1 < 0) {
      x1 = -x1;
      y1 = -y1;
      z1 = -z1;
      w1 = -w1;
    }
    const x = x02 + (x1 - x02) * a, y = y02 + (y1 - y02) * a, z = z02 + (z1 - z02) * a, w = w02 + (w1 - w02) * a;
    const l = 1 / Math.hypot(x, y, z, w);
    quat[i] = x * l;
    quat[i + 1] = y * l;
    quat[i + 2] = z * l;
    quat[i + 3] = w * l;
  }
  for (let k = 0; k < 3; k++) {
    pos[k] = clip.pos[f02 * 3 + k] + (clip.pos[f1 * 3 + k] - clip.pos[f02 * 3 + k]) * a;
    root[k] = clip.root[f02 * 3 + k] + (clip.root[f1 * 3 + k] - clip.root[f02 * 3 + k]) * a;
  }
}
var fbxCache = /* @__PURE__ */ new Map();
var texCache = /* @__PURE__ */ new Map();
async function loadJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + " " + r.status);
  return r.json();
}
function loadTex(url, srgb = true) {
  if (texCache.has(url)) return texCache.get(url);
  const t = new ui().load(url);
  if (srgb) t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  texCache.set(url, t);
  return t;
}
var JOINTS = [
  ["head", "Bip01_Head"],
  ["neck", "Bip01_Neck"],
  ["l_shoulder", "Bip01_L_UpperArm"],
  ["r_shoulder", "Bip01_R_UpperArm"],
  ["l_elbow", "Bip01_L_Forearm"],
  ["r_elbow", "Bip01_R_Forearm"],
  ["l_wrist", "Bip01_L_Hand"],
  ["r_wrist", "Bip01_R_Hand"],
  ["pelvis", "Bip01_Pelvis"],
  ["l_hip", "Bip01_L_Thigh"],
  ["r_hip", "Bip01_R_Thigh"],
  ["l_knee", "Bip01_L_Calf"],
  ["r_knee", "Bip01_R_Calf"],
  ["l_ankle", "Bip01_L_Foot"],
  ["r_ankle", "Bip01_R_Foot"],
  ["l_toe", "Bip01_L_Toe0"],
  ["r_toe", "Bip01_R_Toe0"],
  ["chest", "Bip01_Spine2"]
];
var Avatar = class _Avatar {
  // base: asset folder, name: Rocketbox avatar name, height: target standing height in metres (or null)
  static async load(base, name, lib, height = null) {
    let buf = fbxCache.get(name);
    if (!buf) {
      buf = b64bytes((await loadJSON(`${base}/${name}.fbx.json`)).b64).buffer;
      fbxCache.set(name, buf);
    }
    const warn = console.warn;
    console.warn = () => {
    };
    const obj = new Uo().parse(buf, "");
    console.warn = warn;
    const a = new _Avatar();
    a.name = name;
    a.lib = lib;
    a.obj = obj;
    const tex = (k, ext) => loadTex(`${base}/${name}/${k}.${ext}`);
    obj.traverse((o) => {
      if (!o.isSkinnedMesh) return;
      o.frustumCulled = false;
      o.castShadow = true;
      o.receiveShadow = false;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      const nm2 = mats.map((m) => {
        const n = m.name.toLowerCase();
        if (n.includes("opacity")) return new Te({ map: tex("opacity", "png"), transparent: false, alphaTest: 0.45, side: DoubleSide, roughness: 0.8, name: m.name });
        if (n.includes("head")) return new Te({ map: tex("head", "jpg"), roughness: 0.65, name: m.name });
        return new Te({ map: tex("body", "jpg"), roughness: 0.85, name: m.name });
      });
      o.material = Array.isArray(o.material) ? nm2 : nm2[0];
      a.mesh = o;
    });
    const bone = {};
    obj.traverse((o) => {
      if (o.isBone) bone[o.name] = o;
    });
    a.bone = bone;
    a.B = lib.bones.map((n) => bone[n]);
    obj.updateMatrixWorld(true);
    const head = bone.Bip01_Head.getWorldPosition(new I()).y;
    a.nativeHeight = (head + 17) / 100;
    a.hipCm = bone.Bip01.getWorldPosition(new I()).y;
    a.s = height ? height / a.nativeHeight : 1;
    a.height = a.nativeHeight * a.s;
    obj.scale.setScalar(0.01 * a.s);
    a.group = new Me();
    a.group.add(obj);
    a.motionScale = a.hipCm / 100 * a.s / lib.hip;
    const nb = lib.nb;
    a.q = new Float32Array(nb * 4);
    a.p = new Float32Array(3);
    a.r = new Float32Array(3);
    a.fromQ = new Float32Array(nb * 4);
    a.fromP = new Float32Array(3);
    a.curQ = new Float32Array(nb * 4);
    a.curP = new Float32Array([0, lib.hip, 0]);
    for (let i = 0; i < nb; i++) {
      const qq = a.B[i].quaternion;
      a.curQ.set([qq.x, qq.y, qq.z, qq.w], i * 4);
    }
    a.blend = 1;
    a.blendDur = 0;
    a.joints = JOINTS.map(([, bn2]) => bone[bn2]);
    return a;
  }
  // Begin blending from the current pose into whatever setPose() is fed next.
  startBlend(dur) {
    this.fromQ.set(this.curQ);
    this.fromP.set(this.curP);
    this.blend = dur > 0 ? 0 : 1;
    this.blendDur = dur;
  }
  // Apply a sampled clip pose (with blending). dt advances the blend.
  setPose(clip, t, dt = 0) {
    const nb = this.lib.nb;
    sampleClip(clip, t, nb, this.q, this.p, this.r);
    if (this.blend < 1) {
      this.blend = Math.min(1, this.blend + dt / this.blendDur);
      const a = this.blend * this.blend * (3 - 2 * this.blend);
      const f = this.fromQ, q = this.q;
      for (let i = 0; i < nb * 4; i += 4) {
        let d = f[i] * q[i] + f[i + 1] * q[i + 1] + f[i + 2] * q[i + 2] + f[i + 3] * q[i + 3];
        const s18 = d < 0 ? -1 : 1;
        const x = f[i] + (s18 * q[i] - f[i]) * a, y = f[i + 1] + (s18 * q[i + 1] - f[i + 1]) * a, z = f[i + 2] + (s18 * q[i + 2] - f[i + 2]) * a, w = f[i + 3] + (s18 * q[i + 3] - f[i + 3]) * a;
        const l = 1 / Math.hypot(x, y, z, w);
        q[i] = x * l;
        q[i + 1] = y * l;
        q[i + 2] = z * l;
        q[i + 3] = w * l;
      }
      for (let k2 = 0; k2 < 3; k2++) this.p[k2] = this.fromP[k2] + (this.p[k2] - this.fromP[k2]) * a;
    }
    this.curQ.set(this.q);
    this.curP.set(this.p);
    for (let i = 0; i < nb; i++) this.B[i].quaternion.set(this.q[i * 4], this.q[i * 4 + 1], this.q[i * 4 + 2], this.q[i * 4 + 3]);
    const k = this.hipCm / this.lib.hip;
    this.B[0].position.set(this.p[0] * k, this.p[1] * k, this.p[2] * k);
  }
  jointWorld(out) {
    const v = _Avatar._v;
    for (let i = 0; i < this.joints.length; i++) {
      v.setFromMatrixPosition(this.joints[i].matrixWorld);
      out[i * 3] = v.x;
      out[i * 3 + 1] = v.y;
      out[i * 3 + 2] = v.z;
    }
    return out;
  }
};
Avatar._v = new I();

// src/hospital.js
var CLS = { none: 0, person: 1, robot: 2, furniture: 3, medical: 4, mobility: 5 };
var CLS_NAMES = ["background", "person", "robot", "furniture", "medical_equipment", "wheelchair_or_gurney"];
var FLOOR = { detail: 1 };
var BOUNDS = { x0: -12, x1: 12, z0: -8, z1: 8, h: 2.8 };
var CZ = 1.5;
var ROOMS = {
  corridor: { x0: -12, x1: 12, z0: -CZ, z1: CZ, label: "Corridor" },
  room_101: { x0: -12, x1: -6, z0: -8, z1: -CZ, label: "Room 101" },
  room_102: { x0: -6, x1: 0, z0: -8, z1: -CZ, label: "Room 102" },
  room_103: { x0: 0, x1: 6, z0: -8, z1: -CZ, label: "Room 103" },
  room_104: { x0: 6, x1: 12, z0: -8, z1: -CZ, label: "Room 104" },
  waiting: { x0: -12, x1: -4, z0: CZ, z1: 8, label: "Reception & waiting" },
  station: { x0: -4, x1: 3, z0: CZ, z1: 5, label: "Nurses' station" },
  staff: { x0: -4, x1: 3, z0: 5, z1: 8, label: "Staff room" },
  pharmacy: { x0: 3, x1: 7.5, z0: CZ, z1: 8, label: "Pharmacy & supplies" },
  treatment: { x0: 7.5, x1: 12, z0: CZ, z1: 8, label: "Treatment room" }
};
var roomOf = (x, z) => {
  for (const [n, r] of Object.entries(ROOMS)) if (n !== "corridor" && x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1) return n;
  return "corridor";
};
var DOORS_N = [[-10.7, -9.3], [-4.7, -3.3], [1.3, 2.7], [7.3, 8.7]];
var DOORS_S = [[3.6, 5], [8, 9.4]];
var DOORWAYS = [
  ...DOORS_N.map(([a, b], i) => ({ id: "door_" + (101 + i), x: (a + b) / 2, z: -CZ, room: "room_" + (101 + i) })),
  { id: "door_pharmacy", x: 4.3, z: CZ, room: "pharmacy" },
  { id: "door_treatment", x: 8.7, z: CZ, room: "treatment" },
  { id: "door_staff", x: 0.6, z: 5, room: "staff" }
];
var BEDS = [
  { id: "bed_101a", room: "room_101", x: -10.4, z: -6.85 },
  { id: "bed_101b", room: "room_101", x: -7.6, z: -6.85 },
  { id: "bed_102", room: "room_102", x: -2.6, z: -6.85 },
  { id: "bed_103a", room: "room_103", x: 1.6, z: -6.85 },
  { id: "bed_103b", room: "room_103", x: 4.4, z: -6.85 },
  { id: "bed_104", room: "room_104", x: 9.4, z: -6.85 }
];
for (const b of BEDS) {
  b.side = { x: b.x - 0.95, z: -6.4, yaw: Math.PI / 2 };
  b.drop = { x: b.x, z: -4.95 };
  b.h = 0.62;
}
var SEATS = [];
var seat = (id2, room, x, z, yaw, h = 0.46, kind = "chair") => SEATS.push({ id: id2, room, x, z, yaw, h, kind });
for (let i = 0; i < 6; i++) seat("wait_w" + i, "waiting", -11.55, 2.9 + i * 0.7, Math.PI / 2);
for (let i = 0; i < 5; i++) {
  seat("wait_iw" + i, "waiting", -9.3, 3.3 + i * 0.7, -Math.PI / 2);
  seat("wait_ie" + i, "waiting", -8.7, 3.3 + i * 0.7, Math.PI / 2);
}
seat("station_1", "station", -1.8, 3.45, Math.PI, 0.5, "office");
seat("station_2", "station", 0.7, 3.45, Math.PI, 0.5, "office");
seat("staff_1", "staff", -1.85, 6.5, Math.PI / 2);
seat("staff_2", "staff", 0.85, 6.5, -Math.PI / 2);
seat("staff_3", "staff", -0.5, 7.35, Math.PI);
seat("corr_1", "corridor", 6.4, 1.12, Math.PI);
seat("corr_2", "corridor", 7, 1.12, Math.PI);
seat("corr_3", "corridor", -2, -1.12, 0);
for (const b of BEDS) seat("visit_" + b.id, b.room, b.x + 1.15, -5.6, -Math.PI / 2 - 0.5, 0.46, "visitor");
var SPOTS = {
  reception: { x: -6.2, z: 1.75, yaw: 0, room: "waiting" },
  receptionist: { x: -6.2, z: 3.25, yaw: Math.PI, room: "waiting" },
  station_a: { x: -0.6, z: 4, yaw: Math.PI, room: "station" },
  station_b: { x: 1.65, z: 3.9, yaw: -Math.PI / 2, room: "station" },
  station_front: { x: -0.6, z: 1.85, yaw: 0, room: "corridor" },
  pharmacy_shelf: { x: 5.2, z: 7, yaw: 0, room: "pharmacy" },
  pharmacy_cart: { x: 6.6, z: 4.6, yaw: Math.PI / 2, room: "pharmacy" },
  treatment: { x: 10, z: 4.6, yaw: Math.PI / 2, room: "treatment" },
  treatment_sink: { x: 11.3, z: 2.4, yaw: Math.PI / 2, room: "treatment" },
  staff_fridge: { x: 2.2, z: 7.2, yaw: Math.PI / 2, room: "staff" },
  elevator: { x: -11, z: 0, yaw: Math.PI / 2, room: "corridor" },
  window_end: { x: 11, z: 0.2, yaw: Math.PI / 2, room: "corridor" }
};
var CORRIDOR_WAYPOINTS = [[-10.5, 0.4], [-7.5, -0.5], [-4.5, 0.3], [-1.5, -0.4], [1.5, 0.4], [4.5, -0.4], [7.5, 0.3], [10.5, -0.3]];
var ROBOT = {
  dock: { x: -4.75, z: 5.2, yaw: Math.PI / 2 },
  pickup: { x: 5.3, z: 3.55, yaw: 0, label: "pharmacy pick-up" },
  dropStation: { x: -0.6, z: 1.6, yaw: 0, label: "nurses' station" },
  dropTreatment: { x: 9.4, z: 3.4, yaw: Math.PI / 2, label: "treatment room" },
  patrol: [[-10.5, 0], [-10, -3.2], [-10, -0.2], [-4, 0.2], [-4, -3.4], [-4, -0.2], [2, 0.2], [2, -3.4], [2, -0.2], [8, 0.2], [8, -3.4], [8, -0.2], [10.8, 0], [8.7, 3.2], [8.7, 0.5], [4.3, 0.2], [4.3, 3], [4.3, 0.4], [-2, 0.5], [-8, 2.2], [-10.5, 0.3]]
};
var MOUNTS = {
  corridor_east: { label: "Corridor ceiling, east end, looking west", pos: [11.7, 2.62, 1.2], look: [2, 0.7, -0.2] },
  corridor_west: { label: "Corridor ceiling, west end, looking east", pos: [-11.7, 2.62, -1.2], look: [-2, 0.7, 0.2] },
  station: { label: "Nurses' station wall, looking at the corridor", pos: [-0.6, 2.4, 4.9], look: [-0.6, 0.6, -1.2] },
  room_101: { label: "Room 101 ceiling corner", pos: [-6.25, 2.62, -1.75], look: [-9, 0.6, -6] },
  room_103: { label: "Room 103 ceiling corner", pos: [5.75, 2.62, -1.75], look: [3, 0.6, -6] },
  waiting: { label: "Waiting area ceiling corner", pos: [-4.3, 2.62, 7.7], look: [-9, 0.6, 2] },
  corridor_low_east: { label: "Corridor east end, 1.4 m high, looking west (frontal view)", pos: [11.6, 1.4, 0.3], look: [3, 0.85, 0] },
  corridor_low_west: { label: "Corridor west end, 1.4 m high, looking east (frontal view)", pos: [-11.6, 1.4, -0.3], look: [-3, 0.85, 0] },
  robot_mono: { label: "On the robot dog, centre of the head (mono rig)", robot: true }
};
function canvasTex(draw, w = 256, h = 256, repeat = null) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new lo(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) {
    t.wrapS = t.wrapT = RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
}
function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var Hospital = class {
  constructor(renderer2) {
    this.scene = new gs();
    this.scene.background = new bt(790291);
    const pm2 = new ms(renderer2);
    this.scene.environment = pm2.fromScene(new zo(), 0.04).texture;
    this.obstacles = [];
    this.mats = /* @__PURE__ */ new Map();
    this.geo = /* @__PURE__ */ new Map();
    this.emissive = [];
    this.build();
    this.buildGrid();
  }
  mat(color, rough = 0.8, extra = {}) {
    const key = color + "|" + rough + "|" + JSON.stringify(extra);
    if (!this.mats.has(key)) this.mats.set(key, new Te({ color, roughness: rough, ...extra }));
    return this.mats.get(key);
  }
  bgeo(w, h, d) {
    const k = `b${w},${h},${d}`;
    if (!this.geo.has(k)) this.geo.set(k, new je(w, h, d));
    return this.geo.get(k);
  }
  cgeo(r02, r1, h, n = 16) {
    const k = `c${r02},${r1},${h},${n}`;
    if (!this.geo.has(k)) this.geo.set(k, new Js(r02, r1, h, n));
    return this.geo.get(k);
  }
  // Box with its base at y; x, z is the centre. opts: rot, cls, block, parent, cast
  box(w, h, d, x, y, z, material, opts = {}) {
    const m = new Lt(this.bgeo(w, h, d), typeof material === "number" ? this.mat(material) : material);
    m.position.set(x, y + h / 2, z);
    m.castShadow = opts.cast !== false;
    m.receiveShadow = true;
    if (opts.rot) m.rotation.y = opts.rot;
    if (opts.cls !== void 0) m.userData.stuff = opts.cls;
    (opts.parent || this.scene).add(m);
    if (opts.block) this.block(x - w / 2, z - d / 2, x + w / 2, z + d / 2, y + h);
    return m;
  }
  cyl(r, h, x, y, z, material, opts = {}) {
    const m = new Lt(this.cgeo(opts.r1 ?? r, r, h, opts.n || 16), typeof material === "number" ? this.mat(material) : material);
    m.position.set(x, opts.rz || opts.rx ? y + r : y + h / 2, z);
    m.castShadow = opts.cast !== false;
    m.receiveShadow = true;
    if (opts.rx) m.rotation.x = opts.rx;
    if (opts.rz) m.rotation.z = opts.rz;
    if (opts.cls !== void 0) m.userData.stuff = opts.cls;
    (opts.parent || this.scene).add(m);
    return m;
  }
  block(x02, z02, x1, z1, h = 1) {
    this.obstacles.push({ x0: Math.min(x02, x1), x1: Math.max(x02, x1), z0: Math.min(z02, z1), z1: Math.max(z02, z1), h });
  }
  group(x, z, yaw = 0, cls) {
    const g = new Me();
    g.position.set(x, 0, z);
    g.rotation.y = yaw;
    if (cls !== void 0) g.userData.stuff = cls;
    this.scene.add(g);
    return g;
  }
  // footprint of a rotated local rectangle (w along local x, d along local z) as an obstacle
  blockRot(x, z, yaw, w, d, h) {
    const c = Math.abs(Math.cos(yaw)), s18 = Math.abs(Math.sin(yaw)), hw = (w * c + d * s18) / 2, hd2 = (w * s18 + d * c) / 2;
    this.block(x - hw, z - hd2, x + hw, z + hd2, h);
  }
  glow(mesh, day, evening, night) {
    mesh.material = mesh.material.clone();
    this.emissive.push({ mesh, day, evening, night });
    return mesh;
  }
  build() {
    const S = this.scene, B = BOUNDS, H = B.h, T = 0.15, F = CLS.furniture, M = CLS.medical;
    const rnd = seeded(7);
    const vinyl = canvasTex((g, w, h) => {
      g.fillStyle = "#cfcabd";
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 2600; i++) {
        const v = 150 + rnd() * 70 | 0;
        g.fillStyle = `rgba(${v},${v - 6},${v - 18},${(0.25 + rnd() * 0.35) * FLOOR.detail})`;
        g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2);
      }
      g.strokeStyle = `rgba(120,114,100,${0.35 * FLOOR.detail})`;
      g.lineWidth = 1;
      g.strokeRect(0.5, 0.5, w - 1, h - 1);
    }, 256, 256, [24, 16]);
    const floor = new Lt(new Ke(24, 16), new Te({ map: vinyl, roughness: 0.42 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    S.add(floor);
    const corr = new Lt(new Ke(24, 2 * CZ), new Te({ map: canvasTex((g, w, h) => {
      g.fillStyle = "#b9c2be";
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 1800; i++) {
        const v = 150 + rnd() * 60 | 0;
        g.fillStyle = `rgba(${v - 10},${v},${v - 4},${0.35 * FLOOR.detail})`;
        g.fillRect(rnd() * w, rnd() * h, 2, 2);
      }
      g.fillStyle = `rgba(95,143,134,${FLOOR.detail})`;
      g.fillRect(0, h * 0.06, w, h * 0.035);
      g.fillRect(0, h * 0.905, w, h * 0.035);
    }, 512, 128, [6, 1]), roughness: 0.38 }));
    corr.rotation.x = -Math.PI / 2;
    corr.position.y = 3e-3;
    corr.receiveShadow = true;
    S.add(corr);
    this.ceiling = new Me();
    this.ceiling.visible = false;
    S.add(this.ceiling);
    const tiles = canvasTex((g, w, h) => {
      g.fillStyle = "#ecebe6";
      g.fillRect(0, 0, w, h);
      g.strokeStyle = "#c9c7c0";
      g.lineWidth = 3;
      g.strokeRect(0, 0, w, h);
      for (let i = 0; i < 300; i++) {
        g.fillStyle = "rgba(160,158,150,.3)";
        g.fillRect(rnd() * w, rnd() * h, 1.5, 1.5);
      }
    }, 128, 128, [40, 27]);
    const cp2 = new Lt(new Ke(24, 16), new Te({ map: tiles, roughness: 0.95 }));
    cp2.rotation.x = Math.PI / 2;
    cp2.position.y = H;
    this.ceiling.add(cp2);
    const wallM = this.mat(15197404, 0.9), accent = this.mat(12572368, 0.9), guard = this.mat(8365982, 0.6), wood = this.mat(10122834, 0.55);
    const wall = (x02, z02, x1, z1, m = wallM, guardRail = false) => {
      const horiz = z02 === z1, len = Math.abs(horiz ? x1 - x02 : z1 - z02);
      if (len < 0.01) return;
      const w = horiz ? len : T, d = horiz ? T : len, cx2 = (x02 + x1) / 2, cz = (z02 + z1) / 2;
      this.box(w + (horiz ? T : 0), H, d + (horiz ? 0 : T), cx2, 0, cz, m, { block: true });
      if (guardRail) {
        for (const sgn of [-1, 1]) {
          const ox = horiz ? 0 : sgn * (T / 2 + 0.02), oz = horiz ? sgn * (T / 2 + 0.02) : 0;
          this.box(horiz ? len : 0.03, 0.2, horiz ? 0.03 : len, cx2 + ox, 0.18, cz + oz, guard, { cast: false });
          const r = this.cyl(0.025, len, cx2 + (horiz ? 0 : sgn * (T / 2 + 0.07)), 0.88, cz + (horiz ? sgn * (T / 2 + 0.07) : 0), wood, { cast: false });
          r.rotation.set(horiz ? 0 : Math.PI / 2, 0, horiz ? Math.PI / 2 : 0);
          r.position.y = 0.9;
        }
      }
    };
    wall(B.x0, B.z0, B.x1, B.z0);
    wall(B.x0, B.z1, B.x1, B.z1);
    wall(B.x0, B.z0, B.x0, B.z1);
    wall(B.x1, B.z0, B.x1, B.z1);
    let x = B.x0;
    for (const [a, b] of DOORS_N) {
      wall(x, -CZ, a, -CZ, accent, true);
      x = b;
    }
    wall(x, -CZ, B.x1, -CZ, accent, true);
    for (const xr2 of [-6, 0, 6]) wall(xr2, B.z0, xr2, -CZ);
    wall(3, CZ, DOORS_S[0][0], CZ, accent, true);
    wall(DOORS_S[0][1], CZ, DOORS_S[1][0], CZ, accent, true);
    wall(DOORS_S[1][1], CZ, B.x1, CZ, accent, true);
    wall(3, CZ, 3, B.z1);
    wall(7.5, CZ, 7.5, B.z1);
    wall(-4, 5, 0, 5);
    wall(1.2, 5, 3, 5);
    wall(-4, 4.4, -4, B.z1);
    const frame2 = (x02, x1, z, horiz = true) => {
      const cx2 = (x02 + x1) / 2, w = x1 - x02;
      if (horiz) {
        this.box(w, H - 2.15, T, cx2, 2.15, z, wallM, { cast: false });
        this.box(0.06, 2.15, T + 0.04, x02 + 0.03, 0, z, wood, { cast: false });
        this.box(0.06, 2.15, T + 0.04, x1 - 0.03, 0, z, wood, { cast: false });
        this.box(w, 0.06, T + 0.04, cx2, 2.12, z, wood, { cast: false });
      }
    };
    for (const [a, b] of DOORS_N) frame2(a, b, -CZ);
    for (const [a, b] of DOORS_S) frame2(a, b, CZ);
    frame2(0, 1.2, 5);
    DOORS_N.forEach(([a, b], i) => this.sign((a + b) / 2, 2.42, -CZ + T / 2 + 0.012, 0, String(101 + i)));
    this.sign(4.3, 2.42, CZ - T / 2 - 0.012, Math.PI, "Pharmacy");
    this.sign(8.7, 2.42, CZ - T / 2 - 0.012, Math.PI, "Treatment");
    this.sign(-0.6, 2.35, 4.95 - T / 2 - 0.012, Math.PI, "Nurses");
    this.windows = [];
    const win = (x2, z, ry, w, h = 1.3, y = 1.55) => {
      const wd2 = new Lt(new Ke(w, h), new mn({ color: 14674677 }));
      wd2.position.set(x2, y, z);
      wd2.rotation.y = ry;
      S.add(wd2);
      this.windows.push(wd2);
      const fr = new Lt(new Ke(w + 0.14, h + 0.14), this.mat(16053488, 0.5));
      fr.position.copy(wd2.position);
      fr.rotation.y = ry;
      fr.translateZ(-4e-3);
      S.add(fr);
      for (let k = 1; k < 3; k++) {
        const mul = new Lt(new Ke(0.04, h), this.mat(16053488, 0.5));
        mul.position.copy(wd2.position);
        mul.rotation.y = ry;
        mul.translateX(-w / 2 + k * w / 3);
        mul.translateZ(3e-3);
        S.add(mul);
      }
    };
    for (const xc of [-9, -3, 3, 9]) win(xc, B.z0 + T / 2 + 0.01, 0, 1.6);
    win(B.x1 - T / 2 - 0.01, 0, -Math.PI / 2, 1.8, 1.6, 1.5);
    win(-0.5, B.z1 - T / 2 - 0.01, Math.PI, 1.6);
    this.hemi = new vo(16777215, 10130570, 0.8);
    S.add(this.hemi);
    this.sun = new ys(16773596, 1.6);
    this.sun.position.set(3, 9, -14);
    this.sun.target.position.set(0, 0, -2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const sc2 = this.sun.shadow.camera;
    sc2.left = -14;
    sc2.right = 14;
    sc2.top = 10;
    sc2.bottom = -10;
    sc2.near = 1;
    sc2.far = 32;
    this.sun.shadow.bias = -6e-4;
    this.sun.shadow.normalBias = 0.03;
    S.add(this.sun, this.sun.target);
    this.lamps = [];
    const lamp = (x2, z, zone, len = 1.2) => {
      const l = new Wn(16774374, 8, 11, 1.7);
      l.position.set(x2, H - 0.15, z);
      S.add(l);
      this.lamps.push({ light: l, zone });
      const fx = new Lt(this.bgeo(len, 0.03, 0.3), new mn({ color: 16775920 }));
      fx.position.set(x2, H - 0.02, z);
      this.ceiling.add(fx);
      this.emissive.push({ mesh: fx, day: 16775920, evening: 16774108, night: zone === "station" ? 16774108 : zone === "corridor" ? 7301728 : 1381914 });
    };
    for (const xc of [-9, -3, 3, 9]) lamp(xc, 0, "corridor");
    for (const xc of [-9, -3, 3, 9]) lamp(xc, -4.6, "room");
    lamp(-8, 4.8, "waiting");
    lamp(-0.6, 3.2, "station");
    lamp(5.2, 4.8, "room");
    lamp(9.8, 4.8, "room");
    lamp(-0.5, 6.6, "room");
    for (const xc of [-6, 0, 6]) {
      const fx = new Lt(this.bgeo(1.2, 0.03, 0.3), new mn({ color: 16775920 }));
      fx.position.set(xc, H - 0.02, 0);
      this.ceiling.add(fx);
      this.emissive.push({ mesh: fx, day: 16775920, evening: 16774108, night: 1381914 });
    }
    for (const b of BEDS) this.bed(b);
    this.curtain(-9, -7.9, -5.95);
    this.curtain(3, -7.9, -5.95);
    for (const [i, xr2] of [-12, -6, 0, 6].entries()) {
      this.sink(xr2 + 5.55, -2.05, -Math.PI / 2);
      this.box(0.55, 1.95, 0.6, xr2 + 5.6, 0, -4.3, this.mat(14209732, 0.6), { block: true, cls: F });
      this.sanitizer(DOORS_N[i][1] + 0.25, -CZ - T / 2 - 0.02, Math.PI);
      this.sanitizer(DOORS_N[i][0] - 0.25, -CZ + T / 2 + 0.02, 0);
    }
    const desk = this.mat(11570532, 0.5), counter = this.mat(15328992, 0.35);
    this.box(2.6, 1.05, 0.45, -6.2, 0, 2.35, desk, { block: true, cls: F });
    this.box(2.7, 0.05, 0.6, -6.2, 1.05, 2.35, counter, { cls: F });
    this.box(0.45, 1.05, 1.1, -7.3, 0, 3, desk, { block: true, cls: F });
    this.box(1.6, 0.04, 0.6, -6, 0.74, 2.9, counter, { cls: F });
    this.monitor(-6, 0.78, 2.75, Math.PI);
    this.officeChair(-6.2, 3.3, Math.PI);
    for (const s18 of SEATS.filter((q) => q.room === "waiting")) this.waitChair(s18.x, s18.z, s18.yaw);
    this.block(-11.85, 2.5, -11.25, 6.9, 0.9);
    this.block(-9.62, 2.95, -8.38, 6.45, 0.9);
    this.box(0.9, 0.42, 0.5, -10.4, 0, 6.9, this.mat(7176058, 0.6), { block: true, cls: F });
    this.tv(-8.8, 1.8, B.z1 - T / 2 - 0.03, Math.PI);
    for (const [px2, pz] of [[-11.5, 7.5], [-4.6, 7.5], [-11.5, 1.95]]) this.plant(px2, pz);
    this.box(0.35, 1.25, 0.35, -4.5, 0, 6.4, this.mat(14673642, 0.3), { block: true, cls: F });
    const steel = this.mat(12172996, 0.25, { metalness: 0.75 });
    for (const zc2 of [-0.65, 0.65]) {
      this.box(0.05, 2.1, 1, B.x0 + T / 2 + 0.03, 0, zc2, steel, { cast: false });
      this.box(0.02, 2.1, 0.01, B.x0 + T / 2 + 0.06, 0, zc2, this.mat(7106936, 0.4), { cast: false });
    }
    this.box(0.04, 2.2, 2.5, B.x0 + T / 2 + 0.01, 0, 0, this.mat(9212310, 0.5), { cast: false });
    this.box(5.4, 1.1, 0.35, -0.5, 0, 2.3, desk, { block: true, cls: F });
    this.box(5.5, 0.04, 0.45, -0.5, 1.1, 2.3, counter, { cls: F });
    this.box(0.35, 1.1, 1.4, -3.25, 0, 2.85, desk, { block: true, cls: F });
    this.box(0.35, 1.1, 1.4, 2.25, 0, 2.85, desk, { block: true, cls: F });
    this.box(5, 0.04, 0.6, -0.5, 0.74, 2.55, counter, { cls: F });
    this.monitor(-1.8, 0.78, 2.4, Math.PI);
    this.monitor(0.7, 0.78, 2.4, Math.PI);
    this.monitor(-0.5, 0.78, 2.4, Math.PI);
    this.officeChair(-1.8, 3.45, Math.PI);
    this.officeChair(0.7, 3.45, Math.PI);
    this.box(2.4, 0.9, 0.55, -1.4, 0, 4.6, this.mat(14209732, 0.6), { block: true, cls: F });
    this.box(0.5, 1.9, 0.5, 2.6, 0, 4.6, this.mat(14209732, 0.6), { block: true, cls: F });
    this.whiteboard(-1.4, 1.5, 5 - T / 2 - 0.02, Math.PI);
    this.box(0.8, 0.03, 0.62, ROBOT.dock.x + 0.1, 0, ROBOT.dock.z, this.mat(2896184, 0.5), { cast: false });
    this.box(0.08, 0.35, 0.5, -4.12, 0, ROBOT.dock.z, this.mat(2896184, 0.5), { cls: M, block: true });
    this.glow(this.box(0.01, 0.03, 0.2, -4.165, 0.25, ROBOT.dock.z, new mn({ color: 4638900 }), { cast: false }), 4638900, 4638900, 4638900);
    this.box(1.4, 0.04, 0.8, -0.5, 0.72, 6.5, wood, { cls: F });
    this.cyl(0.05, 0.72, -0.5, 0, 6.5, this.mat(3159098, 0.4));
    this.block(-1.2, 6.1, 0.2, 6.9, 0.76);
    for (const s18 of SEATS.filter((q) => q.room === "staff")) this.chair(s18.x, s18.z, s18.yaw + Math.PI);
    this.box(0.65, 1.8, 0.65, 2.55, 0, 7.55, this.mat(15658734, 0.3), { block: true, cls: F });
    this.box(1.8, 0.9, 0.6, -2.9, 0, 7.6, this.mat(14209732, 0.6), { block: true, cls: F });
    this.box(1.9, 0.04, 0.64, -2.9, 0.9, 7.6, counter);
    this.box(0.9, 0.42, 1.9, -3.5, 0, 5.9, this.mat(6123390, 0.95), { block: true, cls: F });
    for (let k = 0; k < 3; k++) this.shelf(3.65 + k * 1.25, 7.7, 0);
    this.shelf(7.15, 6, -Math.PI / 2);
    this.shelf(7.15, 4.6, -Math.PI / 2);
    this.box(1.8, 0.9, 0.6, 5.3, 0, 4.45, this.mat(14209732, 0.6), { block: true, cls: F });
    this.box(1.9, 0.04, 0.66, 5.3, 0.9, 4.45, counter);
    this.box(0.55, 0.03, 0.75, ROBOT.pickup.x, 0, ROBOT.pickup.z, this.mat(14070075, 0.5), { cast: false });
    this.medCart(6.6, 5.4, 0);
    this.sanitizer(DOORS_S[0][0] - 0.25, CZ - T / 2 - 0.02, Math.PI);
    this.examTable(10.4, 5.2);
    this.box(0.5, 0.9, 1.6, 11.6, 0, 6.4, this.mat(14209732, 0.6), { block: true, cls: F });
    this.sink(11.6, 2.4, -Math.PI / 2);
    this.cyl(0.18, 0.5, 9.2, 0, 5.6, this.mat(3159098, 0.4), { cls: F });
    this.block(9, 5.4, 9.4, 5.8, 0.55);
    this.ivPole(11, 3.6);
    this.curtainX(9.9, 11.85, 3.95);
    for (const s18 of SEATS.filter((q) => q.room === "corridor")) this.chair(s18.x, s18.z, s18.yaw + Math.PI);
    this.wheelchair(10.8, 1, Math.PI, true);
    this.gurney(-6.9, -1.08);
    this.crashCart(2.75, 1.85);
    this.linenCart(-10.4, 1.15);
    for (const [xx2, zz] of [[11.5, -1.2], [-5.2, 1.2]]) this.plant(xx2, zz);
    this.sanitizer(-4.2, CZ + 0.1 - 0.02, Math.PI);
    this.sanitizer(11.92 - T / 2, 1, -Math.PI / 2);
  }
  sign(x, y, z, ry, text) {
    const t = canvasTex((g, w, h) => {
      g.fillStyle = "#2f5b62";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#ffffff";
      g.font = `600 ${text.length > 4 ? 44 : 64}px sans-serif`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(text, w / 2, h / 2 + 2);
    }, 256, 96);
    const m = new Lt(new Ke(0.62, 0.23), new Te({ map: t, roughness: 0.5 }));
    m.position.set(x, y, z);
    m.rotation.y = ry;
    this.scene.add(m);
  }
  bed(b) {
    const g = this.group(b.x, b.z, 0);
    g.userData.stuff = CLS.medical;
    const frameM = this.mat(10134443, 0.35, { metalness: 0.5 }), panel = this.mat(14278370, 0.4), mattress = this.mat(15659507, 0.85), blanket = this.mat([9417673, 10470325, 13218447][BEDS.indexOf(b) % 3], 0.95);
    const o = { parent: g, cls: CLS.medical };
    this.box(0.92, 0.12, 2, 0, 0.3, 0, frameM, o);
    for (const [dx2, dz] of [[-0.38, -0.88], [0.38, -0.88], [-0.38, 0.88], [0.38, 0.88]]) {
      this.box(0.05, 0.26, 0.05, dx2, 0.06, dz, frameM, o);
      this.cyl(0.05, 0.035, dx2, 0, dz, this.mat(2303531, 0.6), { ...o, rz: Math.PI / 2, n: 12 });
    }
    this.box(0.9, 0.2, 1.96, 0, 0.42, 0, mattress, o);
    this.box(0.6, 0.12, 0.38, 0, 0.6, -0.72, this.mat(16448250, 0.95), o);
    this.box(0.94, 0.05, 1.25, 0, 0.6, 0.35, blanket, o);
    this.box(0.96, 0.62, 0.05, 0, 0.36, -1, panel, o);
    this.box(0.96, 0.32, 0.05, 0, 0.36, 1, panel, o);
    for (const sx2 of [-1, 1]) {
      this.box(0.03, 0.18, 0.8, sx2 * 0.47, 0.62, -0.45, frameM, o);
    }
    this.block(b.x - 0.5, b.z - 1.05, b.x + 0.5, b.z + 1.05, 0.98);
    this.box(1.6, 0.25, 0.06, b.x, 1.25, -7.9, this.mat(14147040, 0.4), { cast: false, cls: CLS.medical });
    for (const dx2 of [-0.5, -0.35, 0.35, 0.5]) this.cyl(0.025, 0.04, b.x + dx2, 1.36, -7.86, this.mat([2849341, 3104703, 14540253, 11747392][Math.abs(Math.round(dx2 * 10)) % 4], 0.4), { rx: Math.PI / 2, n: 10, cast: false });
    const mon = this.box(0.42, 0.32, 0.06, b.x + 0.75, 1.7, -7.88, this.mat(2303531, 0.4), { cast: false, cls: CLS.medical });
    const scr = new Lt(new Ke(0.36, 0.25), new mn({ map: canvasTex((g2, w, h) => {
      g2.fillStyle = "#05080a";
      g2.fillRect(0, 0, w, h);
      const cols = ["#3ddc84", "#ffd54f", "#4fc3f7"];
      cols.forEach((c, k) => {
        g2.strokeStyle = c;
        g2.lineWidth = 3;
        g2.beginPath();
        for (let i = 0; i < w; i += 4) {
          const y = h * (0.2 + k * 0.28) + Math.sin(i * 0.15 + k) * 8 * (k === 0 && i % 60 < 8 ? 3 : 1);
          i ? g2.lineTo(i, y) : g2.moveTo(i, y);
        }
        g2.stroke();
      });
      g2.fillStyle = "#3ddc84";
      g2.font = "bold 30px monospace";
      g2.fillText("72", w - 60, 40);
    }, 256, 180) }));
    scr.position.set(b.x + 0.75, 1.86, -7.845);
    this.scene.add(scr);
    this.emissive.push({ mesh: scr, day: 16777215, evening: 16777215, night: 16777215 });
    mon.userData.stuff = CLS.medical;
    this.box(0.45, 0.75, 0.45, b.x + 0.8, 0, -7.55, this.mat(14209732, 0.6), { block: true, cls: CLS.furniture });
    this.box(0.1, 0.18, 0.1, b.x + 0.75, 0.75, -7.5, this.mat(8369880, 0.2, { transparent: true, opacity: 0.8 }), { cls: CLS.furniture });
    this.ivPole(b.x - 0.75, -7.45);
    const ot = this.group(b.x + 0.75, -6.95, 0, CLS.furniture);
    this.box(0.08, 0.85, 0.08, 0.2, 0, 0, frameM, { parent: ot, cls: CLS.furniture });
    this.box(0.5, 0.05, 0.6, 0.2, 0, 0, frameM, { parent: ot, cls: CLS.furniture });
    this.box(0.4, 0.03, 0.75, 0, 0.85, 0, this.mat(13217930, 0.5), { parent: ot, cls: CLS.furniture });
    this.block(b.x + 0.53, -7.33, b.x + 1, -6.57, 0.9);
    this.chair(b.x + 1.15, -5.6, SEATS.find((s18) => s18.id === "visit_" + b.id).yaw + Math.PI, true);
  }
  ivPole(x, z) {
    const steel = this.mat(12896718, 0.25, { metalness: 0.7 }), M = CLS.medical;
    this.cyl(0.015, 1.9, x, 0.05, z, steel, { cls: M, n: 8 });
    for (let k = 0; k < 5; k++) {
      const a = k * Math.PI * 2 / 5;
      const leg = this.box(0.3, 0.025, 0.025, x + Math.cos(a) * 0.14, 0.03, z + Math.sin(a) * 0.14, steel, { cls: M, cast: false });
      leg.rotation.y = -a;
    }
    this.box(0.36, 0.015, 0.015, x, 1.9, z, steel, { cls: M });
    this.box(0.11, 0.2, 0.04, x - 0.12, 1.66, z, this.mat(15267066, 0.15, { transparent: true, opacity: 0.85 }), { cls: M });
    this.block(x - 0.18, z - 0.18, x + 0.18, z + 0.18, 1.95);
  }
  curtain(x, z02, z1) {
    const m = this.mat(11126998, 0.95, { side: DoubleSide }), n = 7, len = Math.abs(z1 - z02), g = this.group(0, 0, 0, CLS.furniture);
    for (let i = 0; i < n; i++) {
      const w = len / n, p = new Lt(this.bgeo(0.02, 2, w * 1.02), m);
      p.castShadow = true;
      p.receiveShadow = true;
      p.position.set(x + (i % 2 ? 0.05 : -0.05), 1.2, Math.min(z02, z1) + (i + 0.5) * w);
      g.add(p);
    }
    this.box(0.03, 0.03, len, x, 2.25, (z02 + z1) / 2, this.mat(12896718, 0.3), { cast: false });
    this.block(x - 0.08, Math.min(z02, z1), x + 0.08, Math.max(z02, z1), 2.2);
  }
  curtainX(x02, x1, z) {
    const m = this.mat(11126998, 0.95, { side: DoubleSide }), n = 6, len = x1 - x02, g = this.group(0, 0, 0, CLS.furniture);
    for (let i = 0; i < n; i++) {
      const w = len / n, p = new Lt(this.bgeo(w * 1.02, 2, 0.02), m);
      p.castShadow = true;
      p.receiveShadow = true;
      p.position.set(x02 + (i + 0.5) * w, 1.2, z + (i % 2 ? 0.05 : -0.05));
      g.add(p);
    }
    this.box(len, 0.03, 0.03, (x02 + x1) / 2, 2.25, z, this.mat(12896718, 0.3), { cast: false });
    this.block(x02, z - 0.08, x1, z + 0.08, 2.2);
  }
  sink(x, z, yaw) {
    const g = this.group(x, z, yaw, CLS.furniture), o = { parent: g, cls: CLS.furniture };
    this.box(0.55, 0.15, 0.45, 0, 0.72, 0, this.mat(15921904, 0.2), o);
    this.box(0.08, 0.72, 0.08, 0, 0, -0.12, this.mat(15066595, 0.3), o);
    this.cyl(0.015, 0.2, 0, 0.87, -0.15, this.mat(12896718, 0.2, { metalness: 0.8 }), { parent: g, cast: false });
    this.box(0.5, 0.6, 0.02, 0, 1, -0.23, this.mat(12109516, 0.05, { metalness: 0.9 }), { ...o, cast: false });
    this.blockRot(x, z, yaw, 0.55, 0.45, 0.9);
  }
  sanitizer(x, z, ry) {
    const m = this.box(0.12, 0.22, 0.08, x, 1.15, z, this.mat(15921904, 0.3), { cast: false, cls: CLS.medical });
    m.rotation.y = ry;
  }
  chair(x, z, yaw, arm = false) {
    const g = this.group(x, z, yaw, CLS.furniture), m = this.mat(7310486, 0.7), fr = this.mat(10134443, 0.35, { metalness: 0.5 }), o = { parent: g, cls: CLS.furniture };
    this.box(0.48, 0.08, 0.46, 0, 0.38, 0, m, o);
    this.box(0.48, 0.48, 0.07, 0, 0.5, 0.2, m, o);
    for (const [dx2, dz] of [[-0.21, -0.19], [0.21, -0.19], [-0.21, 0.19], [0.21, 0.19]]) this.box(0.03, 0.38, 0.03, dx2, 0, dz, fr, o);
    if (arm) for (const sx2 of [-1, 1]) this.box(0.05, 0.04, 0.42, sx2 * 0.25, 0.62, 0, fr, o);
    this.block(x - 0.27, z - 0.27, x + 0.27, z + 0.27, 0.98);
  }
  waitChair(x, z, faceYaw) {
    const g = this.group(x, z, faceYaw + Math.PI, CLS.furniture), m = this.mat(4157322, 0.7), fr = this.mat(3159098, 0.4), o = { parent: g, cls: CLS.furniture };
    this.box(0.5, 0.07, 0.46, 0, 0.4, 0, m, o);
    this.box(0.5, 0.45, 0.06, 0, 0.47, 0.22, m, o);
    this.box(0.04, 0.4, 0.04, 0, 0, 0.05, fr, o);
    this.box(0.05, 0.03, 0.5, 0.27, 0.6, 0, fr, o);
  }
  officeChair(x, z, faceYaw) {
    const g = this.group(x, z, faceYaw + Math.PI, CLS.furniture), m = this.mat(2961976, 0.6), o = { parent: g, cls: CLS.furniture };
    this.box(0.5, 0.08, 0.48, 0, 0.44, 0, m, o);
    this.box(0.46, 0.55, 0.06, 0, 0.55, 0.23, m, o);
    this.cyl(0.03, 0.4, 0, 0.04, 0, this.mat(9080983, 0.3), o);
    for (let k = 0; k < 5; k++) {
      const a = k * Math.PI * 2 / 5, leg = this.box(0.3, 0.03, 0.04, Math.cos(a) * 0.14, 0.03, Math.sin(a) * 0.14, m, o);
      leg.rotation.y = -a;
    }
    this.block(x - 0.28, z - 0.28, x + 0.28, z + 0.28, 1);
  }
  monitor(x, y, z, ry) {
    const g = this.group(x, z, ry, CLS.furniture);
    g.position.y = y;
    this.box(0.5, 0.32, 0.03, 0, 0.12, 0, this.mat(1711393, 0.4), { parent: g, cls: CLS.furniture, cast: false });
    this.box(0.05, 0.12, 0.05, 0, 0, 0.02, this.mat(1711393, 0.4), { parent: g, cast: false });
    const s18 = new Lt(new Ke(0.46, 0.28), new mn({ color: 10470620 }));
    s18.position.set(0, 0.28, -0.017);
    s18.rotation.y = Math.PI;
    g.add(s18);
    this.emissive.push({ mesh: s18, day: 10470620, evening: 10470620, night: 7311012 });
  }
  tv(x, y, z, ry) {
    const m = this.box(1.3, 0.75, 0.06, x, y, z, this.mat(1382170, 0.3), { cast: false, cls: CLS.furniture });
    m.rotation.y = ry;
    const s18 = new Lt(new Ke(1.22, 0.68), new mn({ map: canvasTex((g, w, h) => {
      const gr2 = g.createLinearGradient(0, 0, w, h);
      gr2.addColorStop(0, "#3b6e8f");
      gr2.addColorStop(1, "#a6c9a0");
      g.fillStyle = gr2;
      g.fillRect(0, 0, w, h);
      g.fillStyle = "rgba(255,255,255,.85)";
      g.font = "600 26px sans-serif";
      g.fillText("Visiting hours 10\u201320", 20, h - 30);
    }, 256, 144) }));
    s18.position.set(x, y + 0.375, z - 0.035);
    s18.rotation.y = ry;
    this.scene.add(s18);
    this.emissive.push({ mesh: s18, day: 16777215, evening: 16777215, night: 7829367 });
  }
  whiteboard(x, y, z, ry) {
    const s18 = new Lt(new Ke(1.8, 0.9), new Te({ roughness: 0.3, map: canvasTex((g, w, h) => {
      g.fillStyle = "#f7f7f4";
      g.fillRect(0, 0, w, h);
      g.strokeStyle = "#2a4a8a";
      g.lineWidth = 2;
      for (let r = 1; r < 6; r++) {
        g.beginPath();
        g.moveTo(10, r * h / 6);
        g.lineTo(w - 10, r * h / 6);
        g.stroke();
      }
      g.fillStyle = "#1d3d7a";
      g.font = "20px sans-serif";
      ["101 A  \u2014 obs 4h", "101 B  \u2014 discharge", "102    \u2014 NPO", "103 A  \u2014 fall risk", "104    \u2014 iso"].forEach((t, i) => g.fillText(t, 16, (i + 0.75) * h / 6));
    }, 320, 160) }));
    s18.position.set(x, y, z);
    s18.rotation.y = ry;
    this.scene.add(s18);
  }
  plant(x, z) {
    this.cyl(0.18, 0.4, x, 0, z, this.mat(9075302, 0.8), { r1: 0.22, cls: CLS.furniture });
    const p = new Lt(new fo(0.35, 12, 9), this.mat(5013322, 0.9));
    p.position.set(x, 0.85, z);
    p.scale.set(1, 1.3, 1);
    p.castShadow = true;
    p.userData.stuff = CLS.furniture;
    this.scene.add(p);
    this.block(x - 0.3, z - 0.3, x + 0.3, z + 0.3, 1.3);
  }
  shelf(x, z, yaw) {
    const g = this.group(x, z, yaw, CLS.furniture), fr = this.mat(12041409, 0.35, { metalness: 0.5 }), o = { parent: g, cls: CLS.furniture };
    for (let k = 0; k < 5; k++) this.box(1.15, 0.03, 0.45, 0, 0.15 + k * 0.42, 0, fr, o);
    for (const sx2 of [-0.56, 0.56]) this.box(0.03, 1.95, 0.45, sx2, 0, 0, fr, o);
    const cols = [5214143, 14737632, 14198344, 6989930, 12603469];
    for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) this.box(0.22, 0.22, 0.32, -0.4 + j * 0.27, 0.18 + k * 0.42, 0.02, this.mat(cols[(k * 3 + j * 2 + Math.round(x)) % 5], 0.7), { ...o, cast: false });
    this.blockRot(x, z, yaw, 1.2, 0.5, 2);
  }
  medCart(x, z, yaw) {
    const g = this.group(x, z, yaw, CLS.medical), o = { parent: g, cls: CLS.medical };
    this.box(0.6, 0.85, 0.45, 0, 0.1, 0, this.mat(6000569, 0.5), o);
    this.box(0.64, 0.03, 0.5, 0, 0.95, 0, this.mat(14737632, 0.4), o);
    for (let k = 0; k < 4; k++) this.box(0.56, 0.01, 0.01, 0, 0.25 + k * 0.18, -0.23, this.mat(15658734, 0.4), { ...o, cast: false });
    for (const [dx2, dz] of [[-0.25, -0.18], [0.25, -0.18], [-0.25, 0.18], [0.25, 0.18]]) this.cyl(0.05, 0.03, dx2, 0, dz, this.mat(2303531, 0.6), { parent: g, rz: Math.PI / 2, n: 10 });
    this.blockRot(x, z, yaw, 0.64, 0.5, 1);
  }
  crashCart(x, z) {
    const g = this.group(x, z, 0, CLS.medical), o = { parent: g, cls: CLS.medical };
    this.box(0.62, 0.95, 0.5, 0, 0.1, 0, this.mat(12729138, 0.45), o);
    this.box(0.66, 0.03, 0.54, 0, 1.05, 0, this.mat(3159098, 0.4), o);
    this.box(0.35, 0.18, 0.3, 0.1, 1.08, 0, this.mat(15254586, 0.5), o);
    for (let k = 0; k < 5; k++) this.box(0.58, 0.01, 0.01, 0, 0.25 + k * 0.17, -0.255, this.mat(15658734, 0.4), { ...o, cast: false });
    for (const [dx2, dz] of [[-0.26, -0.2], [0.26, -0.2], [-0.26, 0.2], [0.26, 0.2]]) this.cyl(0.05, 0.03, dx2, 0, dz, this.mat(2303531, 0.6), { parent: g, rz: Math.PI / 2, n: 10 });
    this.block(x - 0.34, z - 0.28, x + 0.34, z + 0.28, 1.1);
  }
  linenCart(x, z) {
    const g = this.group(x, z, 0, CLS.medical), o = { parent: g, cls: CLS.medical };
    this.box(0.9, 0.04, 0.55, 0, 0.15, 0, this.mat(10134443, 0.35, { metalness: 0.5 }), o);
    this.box(0.88, 0.6, 0.53, 0, 0.2, 0, this.mat(7114675, 0.95), o);
    this.box(0.9, 0.04, 0.55, 0, 0.95, 0, this.mat(10134443, 0.35, { metalness: 0.5 }), o);
    for (const sx2 of [-0.43, 0.43]) for (const sz of [-0.25, 0.25]) this.box(0.025, 1, 0.025, sx2, 0, sz, this.mat(10134443, 0.35), o);
    this.block(x - 0.47, z - 0.3, x + 0.47, z + 0.3, 1);
  }
  gurney(x, z) {
    const g = this.group(x, z, Math.PI / 2, CLS.mobility), fr = this.mat(11778495, 0.3, { metalness: 0.6 }), o = { parent: g, cls: CLS.mobility };
    this.box(0.62, 0.06, 1.9, 0, 0.62, 0, fr, o);
    this.box(0.6, 0.1, 1.85, 0, 0.68, 0, this.mat(4026255, 0.6), o);
    this.box(0.5, 0.1, 0.3, 0, 0.78, -0.75, this.mat(16448250, 0.9), o);
    for (const dz of [-0.7, 0.7]) {
      this.box(0.05, 0.56, 0.05, 0, 0.06, dz, fr, o);
      this.box(0.55, 0.04, 0.05, 0, 0.08, dz, fr, o);
    }
    for (const [dx2, dz] of [[-0.25, -0.75], [0.25, -0.75], [-0.25, 0.75], [0.25, 0.75]]) this.cyl(0.06, 0.035, dx2, 0, dz, this.mat(2303531, 0.6), { parent: g, rz: Math.PI / 2, n: 12 });
    this.block(x - 0.98, z - 0.34, x + 0.98, z + 0.34, 0.85);
  }
  // A wheelchair mesh (returns the group). parked: adds an obstacle.
  wheelchair(x, z, yaw, parked = false) {
    const g = this.group(x, z, yaw, CLS.mobility);
    g.userData.stuff = CLS.mobility;
    makeWheelchair(g, this);
    if (parked) this.blockRot(x, z, yaw, 0.66, 1, 0.95);
    return g;
  }
  examTable(x, z) {
    const g = this.group(x, z, 0, CLS.medical), o = { parent: g, cls: CLS.medical };
    this.box(0.6, 0.7, 1.7, 0, 0, 0, this.mat(14737630, 0.5), o);
    this.box(0.7, 0.1, 1.9, 0, 0.7, 0, this.mat(4026255, 0.6), o);
    const back = this.box(0.7, 0.08, 0.6, 0, 0.82, -0.7, this.mat(4026255, 0.6), o);
    back.rotation.x = 0.5;
    this.block(x - 0.38, z - 1, x + 0.38, z + 1, 1);
  }
  // ---- lighting presets ----
  setLighting(mode) {
    const day = mode === "day", night = mode === "night";
    this.sun.intensity = day ? 1.6 : 0;
    this.hemi.intensity = day ? 0.8 : night ? 0.02 : 0.25;
    for (const { light, zone } of this.lamps) light.intensity = day ? 7 : night ? zone === "station" ? 6 : zone === "corridor" ? 0.9 : 0 : 11;
    this.windows.forEach((w) => w.material.color.set(day ? 14674677 : night ? 329484 : 1778739));
    for (const e of this.emissive) e.mesh.material.color.set(day ? e.day : night ? e.night : e.evening);
    this.scene.environmentIntensity = day ? 0.35 : night ? 0.012 : 0.12;
    this.lux = day ? 300 : night ? 8 : 120;
  }
  // ---- navigation grid ----
  buildGrid() {
    const C = 0.1;
    this.C = C;
    this.gw = Math.round((BOUNDS.x1 - BOUNDS.x0) / C);
    this.gh = Math.round((BOUNDS.z1 - BOUNDS.z0) / C);
    this.grids = {};
    for (const [key, r] of [["person", 0.24], ["dog", 0.36], ["chair", 0.42]]) {
      const g = new Uint8Array(this.gw * this.gh);
      for (let j = 0; j < this.gh; j++) for (let i = 0; i < this.gw; i++) {
        const x = BOUNDS.x0 + (i + 0.5) * C, z = BOUNDS.z0 + (j + 0.5) * C;
        let b = x < BOUNDS.x0 + r || x > BOUNDS.x1 - r || z < BOUNDS.z0 + r || z > BOUNDS.z1 - r;
        if (!b) {
          for (const o of this.obstacles) if (x > o.x0 - r && x < o.x1 + r && z > o.z0 - r && z < o.z1 + r) {
            b = true;
            break;
          }
        }
        g[j * this.gw + i] = b ? 1 : 0;
      }
      this.grids[key] = g;
    }
  }
  cell(x, z) {
    return [Math.max(0, Math.min(this.gw - 1, Math.floor((x - BOUNDS.x0) / this.C))), Math.max(0, Math.min(this.gh - 1, Math.floor((z - BOUNDS.z0) / this.C)))];
  }
  blocked(kind, x, z) {
    const [i, j] = this.cell(x, z);
    return this.grids[kind][j * this.gw + i] === 1;
  }
  nearestFree(kind, x, z) {
    if (!this.blocked(kind, x, z)) return [x, z];
    for (let r = 0.1; r < 2.5; r += 0.1) for (let a = 0; a < 16; a++) {
      const px2 = x + Math.cos(a * Math.PI / 8) * r, pz = z + Math.sin(a * Math.PI / 8) * r;
      if (!this.blocked(kind, px2, pz)) return [px2, pz];
    }
    return [x, z];
  }
  los(kind, ax2, az, bx, bz) {
    const d = Math.hypot(bx - ax2, bz - az), n = Math.ceil(d / (this.C * 0.5));
    for (let k = 0; k <= n; k++) {
      const t = n ? k / n : 0;
      if (this.blocked(kind, ax2 + (bx - ax2) * t, az + (bz - az) * t)) return false;
    }
    return true;
  }
  // distance along a ray until the grid is blocked (for time to collision with walls and furniture)
  rayFree(kind, x, z, dx2, dz, max = 6) {
    const n = Math.hypot(dx2, dz) || 1;
    dx2 /= n;
    dz /= n;
    for (let s18 = 0; s18 <= max; s18 += 0.05) if (this.blocked(kind, x + dx2 * s18, z + dz * s18)) return s18;
    return max;
  }
  // A* on the grid followed by string pulling. Returns [[x,z],...] ending at the goal.
  path(kind, ax2, az, bx, bz) {
    [ax2, az] = this.nearestFree(kind, ax2, az);
    [bx, bz] = this.nearestFree(kind, bx, bz);
    if (this.los(kind, ax2, az, bx, bz)) return [[bx, bz]];
    const g = this.grids[kind], W = this.gw, H = this.gh, [si2, sj] = this.cell(ax2, az), [ti2, tj] = this.cell(bx, bz);
    const N = W * H, cost = new Float32Array(N).fill(Infinity), from = new Int32Array(N).fill(-1), closed = new Uint8Array(N);
    const heap = [];
    const push = (f, n) => {
      heap.push([f, n]);
      let i2 = heap.length - 1;
      while (i2 > 0) {
        const p = i2 - 1 >> 1;
        if (heap[p][0] <= heap[i2][0]) break;
        [heap[p], heap[i2]] = [heap[i2], heap[p]];
        i2 = p;
      }
    };
    const pop = () => {
      const top = heap[0], last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        let i2 = 0;
        for (; ; ) {
          const l = 2 * i2 + 1, r = l + 1;
          let m = i2;
          if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
          if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
          if (m === i2) break;
          [heap[m], heap[i2]] = [heap[i2], heap[m]];
          i2 = m;
        }
      }
      return top;
    };
    const s18 = sj * W + si2, t = tj * W + ti2;
    cost[s18] = 0;
    push(0, s18);
    while (heap.length) {
      const [, n] = pop();
      if (closed[n]) continue;
      closed[n] = 1;
      if (n === t) break;
      const ni2 = n % W, nj = n / W | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di2 = -1; di2 <= 1; di2++) {
        if (!di2 && !dj) continue;
        const i2 = ni2 + di2, j = nj + dj;
        if (i2 < 0 || j < 0 || i2 >= W || j >= H) continue;
        const m = j * W + i2;
        if (g[m] || closed[m]) continue;
        if (di2 && dj && (g[nj * W + i2] || g[j * W + ni2])) continue;
        const c = cost[n] + (di2 && dj ? 1.414 : 1);
        if (c < cost[m]) {
          cost[m] = c;
          from[m] = n;
          push(c + Math.hypot(ti2 - i2, tj - j), m);
        }
      }
    }
    if (from[t] < 0) return [[bx, bz]];
    const pts = [];
    for (let n = t; n !== s18 && n >= 0; n = from[n]) pts.push([BOUNDS.x0 + (n % W + 0.5) * this.C, BOUNDS.z0 + ((n / W | 0) + 0.5) * this.C]);
    pts.reverse();
    pts[pts.length - 1] = [bx, bz];
    const out = [];
    let cx2 = ax2, cz = az, i = 0;
    while (i < pts.length) {
      let j = pts.length - 1;
      while (j > i && !this.los(kind, cx2, cz, pts[j][0], pts[j][1])) j--;
      out.push(pts[j]);
      [cx2, cz] = pts[j];
      i = j + 1;
    }
    return out;
  }
};
function makeWheelchair(g, w) {
  const fr = w.mat(10134443, 0.3, { metalness: 0.6 }), seatM = w.mat(2832970, 0.7), tyre = w.mat(1908514, 0.7), o = { parent: g, cls: CLS.mobility };
  w.box(0.46, 0.05, 0.44, 0, 0.45, 0, seatM, o);
  w.box(0.46, 0.42, 0.04, 0, 0.5, -0.24, seatM, o);
  for (const sx2 of [-1, 1]) {
    w.cyl(0.3, 0.035, sx2 * 0.29, 0.3 - 0.0175, -0.08, tyre, { parent: g, cls: CLS.mobility, rz: Math.PI / 2, n: 24 }).position.y = 0.3;
    w.cyl(0.24, 0.04, sx2 * 0.31, 0.3, -0.08, fr, { parent: g, cls: CLS.mobility, rz: Math.PI / 2, n: 20, cast: false }).position.y = 0.3;
    w.cyl(0.07, 0.03, sx2 * 0.2, 0, 0.28, tyre, { parent: g, cls: CLS.mobility, rz: Math.PI / 2, n: 12 }).position.y = 0.07;
    w.box(0.03, 0.03, 0.62, sx2 * 0.24, 0.42, 0.02, fr, o);
    w.box(0.03, 0.55, 0.03, sx2 * 0.24, 0.42, -0.26, fr, o);
    w.box(0.03, 0.03, 0.18, sx2 * 0.24, 0.95, -0.33, fr, o);
    w.box(0.03, 0.35, 0.03, sx2 * 0.2, 0.08, 0.3, fr, o);
    w.box(0.05, 0.03, 0.3, sx2 * 0.25, 0.68, -0.02, fr, o);
    w.box(0.14, 0.02, 0.12, sx2 * 0.1, 0.1, 0.36, fr, o);
  }
}

// src/people.js
function rng(seed) {
  let a = seed >>> 0;
  const f = () => {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  f.range = (lo2, hi2) => lo2 + (hi2 - lo2) * f();
  f.pick = (arr) => arr[Math.floor(f() * arr.length)];
  f.shuffle = (arr) => {
    const a2 = arr.slice();
    for (let i = a2.length - 1; i > 0; i--) {
      const j = Math.floor(f() * (i + 1));
      [a2[i], a2[j]] = [a2[j], a2[i]];
    }
    return a2;
  };
  f.gauss = () => Math.sqrt(-2 * Math.log(1 - f())) * Math.cos(2 * Math.PI * f());
  return f;
}
var wrap = (a) => {
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a < -Math.PI) a += 2 * Math.PI;
  return a;
};
var ROLES = ["nurse", "doctor", "patient", "visitor", "porter", "wheelchair_patient", "bed_patient"];
var LABELS = [
  "walking",
  "running",
  "standing",
  "talking",
  "checking_patient",
  "sitting_down",
  "sitting",
  "getting_up",
  "picking_up",
  "bending",
  "drinking",
  "waving",
  "turning_around",
  "falling",
  "fallen",
  "getting_up_floor",
  "lying_in_bed",
  "pushing_wheelchair",
  "sitting_in_wheelchair",
  "following_robot",
  "waiting_for_robot",
  "giving_way_to_robot"
];
var PAIR = { fall_2: ["floorup_2", "floorup_1"], fall_2_m: ["floorup_2_m", "floorup_1_m"], fall_1: ["floorup_prone"], fall_1_m: ["floorup_prone_m"] };
var AVATARS = { m: [["Male_Adult_01", 1.8], ["Male_Adult_05", 1.74], ["Male_Adult_08", 1.84]], f: [["Female_Adult_01", 1.66], ["Female_Adult_05", 1.62], ["Female_Adult_02", 1.7]] };
var Person = class {
  constructor(id2, avatar, sim2, sex, role) {
    this.id = id2;
    this.av = avatar;
    this.sim = sim2;
    this.sex = sex;
    this.role = role;
    this.inst = id2 + 1;
    this.x = 0;
    this.z = 0;
    this.y = 0;
    this.yaw = 0;
    this.label = "standing";
    this.clipName = "";
    this.phase = "";
    this.fallen = false;
    this.gesture = null;
    this.goal = null;
    this.speed = 0;
    this.aware = true;
    this.push = null;
    this.av.group.userData.label = { cls: CLS.person, inst: this.inst };
    const slow = role === "patient";
    this.walkClip = sim2.lib.get(slow ? "walk_slow" : sex === "f" ? "walk_f" : "walk_m");
    this.runClip = sim2.lib.get(sex === "f" ? "run_f" : "run_m");
    this.idleClip = sim2.lib.get(sex === "f" ? "idle_f" : "idle_m");
    this.pace = role === "porter" ? 0.78 : role === "visitor" ? sim2.rand.range(0.85, 1) : role === "patient" ? sim2.rand.range(0.8, 1) : sim2.rand.range(0.95, 1.08);
    this.loopT = sim2.rand() * 5;
    this.script = null;
    this.op = null;
    this.task = "";
    this.hri = null;
    this.partner = null;
    this.arm = null;
    this.joints = new Float32Array(avatar.joints.length * 3);
    this.vx = 0;
    this.vz = 0;
  }
  place(x, z, yaw) {
    this.x = x;
    this.z = z;
    this.yaw = yaw;
    this.sync();
  }
  sync() {
    const g = this.av.group;
    g.position.set(this.x, this.y, this.z);
    g.rotation.y = this.yaw;
  }
  setLabel(action, clip = "", phase = "") {
    if (action === this.label && clip === this.clipName) {
      this.phase = phase;
      return;
    }
    this.sim.closeInterval(this);
    this.label = action;
    this.clipName = clip;
    this.phase = phase;
    this.sim.openInterval(this);
  }
  update(dt) {
    const px2 = this.x, pz = this.z;
    if (this.script) {
      let guard = 0;
      while (guard++ < 4) {
        if (!this.op) {
          const n = this.script.next();
          this.op = n.value;
          if (!this.op) break;
        }
        if (this.op(dt)) {
          this.op = null;
          continue;
        }
        break;
      }
    }
    this.sync();
    if (this.push) this.pushChair();
    if (this.arm && this.arm.w > 0) {
      this.av.group.updateMatrixWorld(true);
      this.armIK(this.arm.side, this.arm.target(), this.arm.w, this.arm.pole);
    }
    this.av.group.updateMatrixWorld(true);
    this.av.jointWorld(this.joints);
    this.vx = (this.x - px2) / dt;
    this.vz = (this.z - pz) / dt;
    this.speed = Math.hypot(this.vx, this.vz);
  }
  // Wheelchair in front of a porter: the chair follows the porter's heading, the rider sits in it, both hands hold the handles.
  pushChair() {
    const P = this.push, ch2 = P.chair, k = 0.15;
    P.yaw += wrap(this.yaw - P.yaw) * k;
    const d = 0.78;
    ch2.position.set(this.x + Math.sin(P.yaw) * d, 0, this.z + Math.cos(P.yaw) * d);
    ch2.rotation.y = P.yaw;
    ch2.updateMatrixWorld(true);
    const r = P.rider;
    if (r) {
      r.x = ch2.position.x + Math.sin(P.yaw) * 0.02;
      r.z = ch2.position.z + Math.cos(P.yaw) * 0.02;
      r.yaw = P.yaw;
    }
    this.av.group.updateMatrixWorld(true);
    for (const side of ["L", "R"]) {
      const hx2 = side === "L" ? 0.22 : -0.22;
      const T = new I(hx2, 0.95, -0.42).applyMatrix4(ch2.matrixWorld);
      this.armIK(side, T, 1, 0.5);
    }
  }
  // ---- primitive operations (each returns a function(dt) -> done) ----
  opIdle(dur, label = "standing") {
    let t = 0, first = true;
    return (dt) => {
      if (first) {
        this.av.startBlend(0.35);
        this.setLabel(label, this.idleClip.name);
        first = false;
      }
      t += dt;
      this.loopT += dt;
      this.av.setPose(this.idleClip, this.loopT % this.idleClip.duration, dt);
      return t >= (typeof dur === "function" ? dur() : dur);
    };
  }
  opFace(yaw) {
    let first = true;
    return (dt) => {
      if (first) {
        this.av.startBlend(0.3);
        first = false;
      }
      const e = wrap(yaw - this.yaw), s18 = 2.4 * dt;
      this.loopT += dt;
      this.av.setPose(this.idleClip, this.loopT % this.idleClip.duration, dt);
      if (Math.abs(e) <= s18) {
        this.yaw = yaw;
        return true;
      }
      this.yaw += Math.sign(e) * s18;
      return false;
    };
  }
  // Walk along a planned path. People give way to each other; "aware" people also give way to an approaching robot dog.
  opWalk(gx2, gz, { run = false, exact = false, label = null, grid = "person" } = {}) {
    const w = this.sim.world;
    let path = null, i = 0, wait = 0, moving = true, first = true, yielding = false;
    const clip = run ? this.runClip : this.walkClip, pace = run ? 1 : this.pace, v02 = clip.end[1] / clip.duration * this.av.motionScale * pace;
    const lab = label || (this.push ? "pushing_wheelchair" : run ? "running" : "walking");
    return (dt) => {
      if (first) {
        first = false;
        path = w.path(grid, this.x, this.z, gx2, gz);
        const last = path[path.length - 1];
        if (exact && Math.hypot(last[0] - gx2, last[1] - gz) > 0.02) path.push([gx2, gz]);
        this.goal = [gx2, gz];
        this.av.startBlend(0.3);
        this.setLabel(lab, clip.name);
      }
      const [tx2, tz] = path[i], dx2 = tx2 - this.x, dz = tz - this.z, d = Math.hypot(dx2, dz);
      if (d < 0.06 || i < path.length - 1 && d < 0.25) {
        i++;
        if (i >= path.length) {
          this.goal = null;
          return true;
        }
        return false;
      }
      const want = Math.atan2(dx2, dz), e = wrap(want - this.yaw), fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
      const reach = this.push ? 1.25 : 0.75;
      let blockedBy = false, dogBlock = false;
      for (const o of this.sim.people) {
        if (o === this || o.role === "bed_patient" || o === (this.push && this.push.rider)) continue;
        const ox = o.x - this.x, oz = o.z - this.z, od2 = Math.hypot(ox, oz);
        if (od2 < reach && (ox * fx + oz * fz) / (od2 + 1e-6) > 0.5 && (o.speed < 0.2 ? wait < 1.2 : o.id < this.id || wait < 0.6)) blockedBy = true;
      }
      if (this.aware && !run) for (const g of this.sim.dogs) {
        const ox = g.x - this.x, oz = g.z - this.z, od2 = Math.hypot(ox, oz), toward = g.vx * ox + g.vz * oz < -0.05 * od2;
        if (od2 < reach + 0.45 && (ox * fx + oz * fz) / (od2 + 1e-6) > 0.5 && toward && wait < 2) {
          dogBlock = true;
          blockedBy = true;
        }
      }
      if (blockedBy) {
        wait += dt;
        if (moving) {
          moving = false;
          this.av.startBlend(0.3);
        }
        if (dogBlock && !yielding) {
          yielding = true;
          this.setLabel("giving_way_to_robot", this.idleClip.name);
        }
        this.loopT += dt;
        this.av.setPose(this.idleClip, this.loopT % this.idleClip.duration, dt);
        return false;
      }
      if (yielding) {
        yielding = false;
        this.setLabel(lab, clip.name);
      }
      if (!moving) {
        moving = true;
        this.av.startBlend(0.3);
      }
      wait = Math.max(0, wait - dt * 0.3);
      let avoid = 0;
      for (const g of this.sim.dogs) {
        const ox = g.x - this.x, oz = g.z - this.z, f = ox * fx + oz * fz, l = ox * fz - oz * fx, range = this.aware ? 2.2 : 1.2;
        if (f > -0.1 && f < range && Math.abs(l) < 0.8 && d > 0.3) {
          const a = -(l >= 0 ? 1 : -1) * (0.8 - Math.abs(l)) / 0.8 * 1 * (1 - Math.max(0, f) / range * 0.4);
          if (Math.abs(a) > Math.abs(avoid)) avoid = a;
        }
      }
      if (avoid) {
        const ny = this.yaw + avoid;
        if (w.blocked(grid, this.x + Math.sin(ny) * 0.3, this.z + Math.cos(ny) * 0.3)) avoid = -avoid * 0.5;
      }
      const e2 = wrap(want + avoid - this.yaw);
      const turn = (run ? 4.5 : this.push ? 1.6 : 3.2) * dt;
      this.yaw += Math.abs(e2) < turn ? e2 : Math.sign(e2) * turn;
      const k = Math.max(0.15, Math.cos(Math.min(Math.PI / 2, Math.abs(e) * 1.3))) * Math.min(1, 0.45 + d / 0.5);
      const step2 = Math.min(d, v02 * k * dt);
      this.x += Math.sin(this.yaw) * step2;
      this.z += Math.cos(this.yaw) * step2;
      this.loopT += dt * (0.55 + 0.45 * k) * pace;
      this.av.setPose(clip, this.loopT % clip.duration, dt);
      return false;
    };
  }
  // Play a clip with its root motion. opts: rate, blend, label, t0, t1, at: [[time, fn]]
  opPlay(clip, { rate = 1, blend = 0.3, label = null, at = [], t0: t02 = 0, t1 = null, gesture = null } = {}) {
    let t = t02, first = true, bx, bz, byaw;
    const s18 = this.av.motionScale, end = t1 ?? clip.duration;
    const fired = at.map(() => false);
    const r02 = [0, 0, 0];
    return (dt) => {
      if (first) {
        first = false;
        this.av.startBlend(blend);
        bx = this.x;
        bz = this.z;
        byaw = this.yaw;
        this.setLabel(label || clip.action, clip.name);
        this.gesture = gesture;
        if (t02 > 0) {
          const f = Math.round(t02 * clip.fps);
          r02[0] = clip.root[f * 3];
          r02[1] = clip.root[f * 3 + 1];
          r02[2] = clip.root[f * 3 + 2];
        }
      }
      t = Math.min(end, t + dt * rate);
      this.av.setPose(clip, t, dt);
      const r = this.av.r, dx2 = r[0] - r02[0], dz = r[1] - r02[1], c02 = Math.cos(-r02[2]), s02 = Math.sin(-r02[2]);
      const lx2 = (dx2 * c02 + dz * s02) * s18, lz = (-dx2 * s02 + dz * c02) * s18, c = Math.cos(byaw), sn2 = Math.sin(byaw);
      this.x = bx + lx2 * c + lz * sn2;
      this.z = bz - lx2 * sn2 + lz * c;
      this.yaw = byaw + (r[2] - r02[2]);
      at.forEach(([ta2, fn2], k) => {
        if (!fired[k] && t >= ta2) {
          fired[k] = true;
          fn2();
        }
      });
      if (t >= end) {
        this.gesture = null;
        return true;
      }
      return false;
    };
  }
  opHold(clip, tPose, dur, label) {
    let t = 0, first = true;
    return (dt) => {
      if (first) {
        first = false;
        this.setLabel(label, clip.name);
      }
      t += dt;
      this.av.setPose(clip, tPose, dt);
      return t >= dur();
    };
  }
  // Does the clip's path stay on free floor when started here?
  fits(clip, x, z, yaw, margin = 0) {
    const s18 = this.av.motionScale, c = Math.cos(yaw), sn2 = Math.sin(yaw), w = this.sim.world;
    for (let k = 0; k <= 8; k++) {
      const f = Math.round((clip.frames - 1) * k / 8), lx2 = clip.root[f * 3] * s18, lz = clip.root[f * 3 + 1] * s18;
      const px2 = x + lx2 * c + lz * sn2, pz = z - lx2 * sn2 + lz * c;
      if (w.blocked("person", px2, pz)) return false;
      if (margin) {
        const y2 = yaw + clip.root[f * 3 + 2];
        for (const m of [margin, -margin]) if (w.blocked("person", px2 + Math.sin(y2) * m, pz + Math.cos(y2) * m)) return false;
      }
    }
    return true;
  }
  // Two-bone arm IK: bring the hand of one arm to a world target, blended by w.
  armIK(side, T, w, poleOut = 0.9) {
    const b = this.av.bone, sgn = side === "L" ? 1 : -1;
    const fw = new I(Math.sin(this.yaw), 0, Math.cos(this.yaw)), left = new I(fw.z, 0, -fw.x);
    const U = b[`Bip01_${side}_UpperArm`], F = b[`Bip01_${side}_Forearm`], H = b[`Bip01_${side}_Hand`];
    const S = new I().setFromMatrixPosition(U.matrixWorld), E = new I().setFromMatrixPosition(F.matrixWorld), Hd2 = new I().setFromMatrixPosition(H.matrixWorld);
    const l1 = S.distanceTo(E), l2 = E.distanceTo(Hd2);
    const d = Math.min(l1 + l2 - 0.01, S.distanceTo(T)), dir = T.clone().sub(S).normalize();
    const a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
    const pole = new I(0, -1, 0).addScaledVector(left, sgn * poleOut).addScaledVector(fw, 0.25);
    pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    const E2 = S.clone().addScaledVector(dir, Math.cos(a) * l1).addScaledVector(pole, Math.sin(a) * l1), Tr2 = S.clone().addScaledVector(dir, d);
    const aim = (bone, from, to2, cur) => {
      const q = new ie().setFromUnitVectors(cur.clone().sub(from).normalize(), to2.clone().sub(from).normalize());
      const nw = q.multiply(bone.getWorldQuaternion(new ie())), pq = bone.parent.getWorldQuaternion(new ie()).invert();
      bone.quaternion.slerp(pq.multiply(nw), w);
      bone.updateMatrixWorld(true);
    };
    aim(U, S, E2, E);
    const E3 = new I().setFromMatrixPosition(F.matrixWorld), H3 = new I().setFromMatrixPosition(H.matrixWorld);
    aim(F, E3, w >= 1 ? Tr2 : H3.clone().lerp(Tr2, w), H3);
  }
  // Walk after a moving target, keeping `gap` metres away, until done() is true.
  opFollow(target, gap, done, label) {
    let sub = null, re = 0, first = true;
    return (dt) => {
      if (first) {
        first = false;
        this.setLabel(label, this.walkClip.name);
      }
      if (done()) return true;
      const [tx2, tz] = target(), d = Math.hypot(tx2 - this.x, tz - this.z);
      re -= dt;
      if (d > gap + 0.25) {
        if (!sub || re <= 0) {
          const k = (d - gap) / d;
          sub = this.opWalk(this.x + (tx2 - this.x) * k, this.z + (tz - this.z) * k, { label });
          re = 0.7;
        }
        if (sub(dt)) sub = null;
      } else {
        if (sub) {
          sub = null;
          this.av.startBlend(0.3);
          this.setLabel(label, this.idleClip.name);
        }
        this.loopT += dt;
        this.av.setPose(this.idleClip, this.loopT % this.idleClip.duration, dt);
      }
      return false;
    };
  }
};
var HospitalCrowd = class _HospitalCrowd {
  constructor(sim2) {
    this.sim = sim2;
  }
  static async create(sim2, onProgress) {
    const c = new _HospitalCrowd(sim2), cfg = sim2.cfg, r = sim2.rand;
    sim2.people = [];
    sim2.chairs = [];
    const roles = [];
    for (let i = 0; i < cfg.nurses; i++) roles.push("nurse");
    for (let i = 0; i < cfg.doctors; i++) roles.push("doctor");
    for (let i = 0; i < cfg.patients; i++) roles.push("patient");
    for (let i = 0; i < cfg.visitors; i++) roles.push("visitor");
    for (let i = 0; i < cfg.wheelchairs; i++) roles.push("porter", "wheelchair_patient");
    for (let i = 0; i < cfg.bedPatients; i++) roles.push("bed_patient");
    const used = { m: r.shuffle(AVATARS.m), f: r.shuffle(AVATARS.f) }, cnt = { m: 0, f: 0 };
    const beds = r.shuffle(BEDS);
    for (let i = 0; i < roles.length; i++) {
      const role = roles[i], sex = role === "nurse" ? r() < 0.7 ? "f" : "m" : r() < 0.5 ? "f" : "m";
      const [name, h] = used[sex][cnt[sex]++ % used[sex].length];
      const av = await Avatar.load("assets/av", name, sim2.lib, h + r.range(-0.03, 0.03));
      const p = new Person(i, av, sim2, sex, role);
      p.avatarName = name;
      sim2.world.scene.add(av.group);
      p.aware = !(role === "patient" || role === "visitor") || r() >= cfg.distracted;
      if (role === "nurse" || role === "doctor") p.aware = r() >= cfg.distracted * 0.5;
      sim2.people.push(p);
      onProgress && onProgress(i + 1, roles.length);
    }
    let bedK = 0;
    for (const p of sim2.people) {
      if (p.role === "bed_patient") {
        c.putInBed(p, beds[bedK++ % beds.length]);
        continue;
      }
      if (p.role === "wheelchair_patient") continue;
      if (p.role === "porter") {
        const rider = sim2.people.find((q) => q.role === "wheelchair_patient" && !q.porter);
        rider.porter = p;
        const ch2 = new Me();
        ch2.userData.stuff = CLS.mobility;
        ch2.userData.label = { cls: CLS.mobility, inst: 60 + sim2.chairs.length };
        makeWheelchair(ch2, sim2.world);
        sim2.world.scene.add(ch2);
        sim2.chairs.push(ch2);
        p.push = { chair: ch2, rider, yaw: 0 };
        rider.inChair = ch2;
        const wp2 = r.pick(CORRIDOR_WAYPOINTS);
        p.place(wp2[0], wp2[1], Math.PI / 2);
        p.push.yaw = p.yaw;
        rider.script = c.ride(rider);
        p.script = c.porter(p);
        continue;
      }
      const start = c.startSpot(p);
      p.place(start[0], start[1], r.range(-Math.PI, Math.PI));
      p.bag = [];
      p.script = c[p.role](p);
    }
    for (const p of sim2.people) if (p.role === "wheelchair_patient") {
      p.place(p.porter.x, p.porter.z + 0.8, 0);
    }
    return c;
  }
  startSpot(p) {
    const r = this.sim.rand, w = this.sim.world;
    const pool = p.role === "visitor" ? [[SPOTS.elevator.x + 0.4, SPOTS.elevator.z], [-8, 2.2], [-6.5, 4.5]] : p.role === "patient" ? CORRIDOR_WAYPOINTS : [[SPOTS.station_a.x, SPOTS.station_a.z], [SPOTS.station_b.x, SPOTS.station_b.z], ...CORRIDOR_WAYPOINTS];
    for (let k = 0; k < 20; k++) {
      const s18 = r.pick(pool), x = s18[0] + r.range(-0.4, 0.4), z = s18[1] + r.range(-0.4, 0.4);
      if (!w.blocked("person", x, z) && !this.sim.people.some((o) => o !== p && o.x !== 0 && Math.hypot(o.x - x, o.z - z) < 0.9)) return [x, z];
    }
    return w.nearestFree("person", pool[0][0], pool[0][1]);
  }
  // Lying pose on the mattress, head to the north wall.
  putInBed(p, bed) {
    const lib = this.sim.lib, clip = lib.get(this.sim.rand() < 0.5 ? "lie_1" : "lie_1_m"), av = p.av;
    p.bed = bed;
    bed.occupant = p.id;
    av.setPose(clip, clip.duration);
    av.group.position.set(0, 0, 0);
    av.group.rotation.y = 0;
    av.group.updateMatrixWorld(true);
    const j = av.jointWorld(new Float32Array(av.joints.length * 3)), hx2 = j[0], hz = j[2], px2 = j[24], pz = j[26];
    let minY = 1e9;
    for (let i = 1; i < j.length; i += 3) minY = Math.min(minY, j[i]);
    const yaw = Math.PI - Math.atan2(hx2 - px2, hz - pz), c = Math.cos(yaw), s18 = Math.sin(yaw);
    const mx2 = (hx2 + px2) / 2, mz = (hz + pz) / 2, rx2 = mx2 * c + mz * s18, rz = -mx2 * s18 + mz * c;
    p.yaw = yaw;
    p.x = bed.x - rx2;
    p.z = bed.z - 0.1 - rz;
    p.y = bed.h - minY + 0.02;
    p.sync();
    p.setLabel("lying_in_bed", clip.name);
    p.script = (function* () {
      yield p.opHold(clip, clip.duration, () => 1e9, "lying_in_bed");
    })();
  }
  reserve(list, p, near = null) {
    const sim2 = this.sim, r = sim2.rand;
    let free = list.filter((s19) => !sim2.reserved.has(s19.id) && !sim2.people.some((o) => o !== p && o.role !== "bed_patient" && Math.hypot(o.x - s19.x, o.z - s19.z) < 0.7));
    if (!free.length) return null;
    if (near) {
      free.sort((a, b) => Math.hypot(a.x - near[0], a.z - near[1]) - Math.hypot(b.x - near[0], b.z - near[1]));
      free = free.slice(0, 3);
    }
    const s18 = r.pick(free);
    sim2.reserved.set(s18.id, p.id);
    return s18;
  }
  release(s18) {
    if (s18) this.sim.reserved.delete(s18.id);
  }
  // ---- reusable pieces ----
  *sit(p, seat2, hold) {
    const lib = this.sim.lib, r = this.sim.rand, sit = lib.get("sit_down"), up2 = lib.get("stand_up"), d = -sit.end[1] * p.av.motionScale;
    yield p.opWalk(seat2.x + Math.sin(seat2.yaw) * d, seat2.z + Math.cos(seat2.yaw) * d, { exact: true });
    yield p.opFace(seat2.yaw);
    yield p.opPlay(sit, { rate: r.range(0.95, 1.1) });
    const idle = lib.get("sit_idle");
    let t = 0;
    while (t < hold) {
      const seg = Math.min(idle.duration, hold - t);
      yield p.opPlay(idle, { label: "sitting", t1: seg, blend: 0.4 });
      t += seg;
    }
    yield p.opPlay(up2, { rate: r.range(0.95, 1.1), blend: 0.4 });
  }
  *standAt(p, spot, dur, label = "standing", clip = null) {
    yield p.opWalk(spot.x, spot.z, { exact: true });
    yield p.opFace(spot.yaw);
    if (clip) yield p.opPlay(clip, { label, rate: this.sim.rand.range(0.9, 1.1) });
    else yield p.opIdle(dur, label);
  }
  *bedside(p, bed, label = "checking_patient") {
    const r = this.sim.rand, lib = this.sim.lib;
    yield p.opWalk(bed.side.x + r.range(-0.1, 0.1), bed.side.z + r.range(-0.4, 0.4), { exact: true });
    yield p.opFace(Math.atan2(bed.x - p.x, bed.z - 0.4 - p.z));
    yield p.opIdle(r.range(2.5, 5), label);
    if (r() < 0.5) {
      const c = lib.get(r.pick(["bend_1", "bend_3"]));
      yield p.opPlay(c, { label: "bending", rate: r.range(0.9, 1.1) });
    }
    yield p.opIdle(r.range(1.5, 4), label);
  }
  *fall(p) {
    const sim2 = this.sim, r = sim2.rand, lib = sim2.lib;
    let clip = null, yaw = null;
    for (const c of r.shuffle(lib.byAction.falling)) for (let k = 0; k < 10 && !clip; k++) {
      const a = r.range(-Math.PI, Math.PI);
      if (p.fits(c, p.x, p.z, a, 0.7)) {
        clip = c;
        yaw = a;
      }
    }
    if (!clip) return false;
    yield p.opFace(yaw);
    const ev = { type: "fall", person: p.id, role: p.role, t_start: sim2.t, t_down: null, t_up: null, room: roomOf(p.x, p.z), robot_arrived: null };
    sim2.appEvents.push(ev);
    yield p.opPlay(clip, { rate: 1, blend: 0.25, at: [[clip.ev.tDown ?? clip.duration * 0.6, () => {
      ev.t_down = sim2.t;
      p.fallen = true;
      p.fallEvent = ev;
    }]] });
    const minHold = r.range(6, 11);
    yield p.opHold(clip, clip.duration, () => sim2.dogsRespond() && !(ev.robot_arrived && sim2.t - ev.robot_arrived > 4) ? 30 : minHold, "fallen");
    const upc = lib.get(r.pick(PAIR[clip.name] || ["floorup_1"]));
    p.fallen = false;
    ev.t_up = sim2.t;
    yield p.opPlay(upc, { rate: r.range(0.9, 1.05), blend: 0.7, label: "getting_up_floor" });
    return true;
  }
  *maybeWave(p) {
    const sim2 = this.sim, r = sim2.rand, dog = sim2.dogs.find((d) => {
      const dd2 = Math.hypot(d.x - p.x, d.z - p.z);
      return dd2 > 1.2 && dd2 < 4.5 && sim2.world.los("person", p.x, p.z, d.x, d.z);
    });
    if (!dog || r() > sim2.cfg.waveRate) return;
    yield p.opFace(Math.atan2(dog.x - p.x, dog.z - p.z));
    sim2.appEvents.push({ type: "gesture", kind: "wave", person: p.id, robot: dog.id, t: sim2.t, distance: +Math.hypot(dog.x - p.x, dog.z - p.z).toFixed(2) });
    p.hri = "waving";
    p.partner = dog.id;
    yield p.opPlay(sim2.lib.get(r.pick(["wave_1", "wave_1_m"])), { gesture: "wave", label: "waving" });
    p.hri = null;
    p.partner = null;
  }
  occupiedBeds() {
    const b = BEDS.filter((q) => q.occupant !== void 0);
    return b.length ? b : BEDS;
  }
  // ---- role scripts ----
  *nurse(p) {
    const sim2 = this.sim, r = sim2.rand, lib = sim2.lib;
    yield p.opIdle(r.range(0.3, 2));
    for (; ; ) {
      const urgent = sim2.urgent.shift();
      const task = urgent ? "urgent" : r.pick(["rounds", "rounds", "rounds", "station", "supplies", "station_talk", "break", "treatment"]);
      p.task = task;
      if (task === "urgent" || task === "rounds" && r() < sim2.cfg.hurry) {
        const bed = urgent || r.pick(this.occupiedBeds());
        yield p.opWalk(bed.side.x, bed.side.z + 0.3, { run: true });
        yield* this.bedside(p, bed);
      } else if (task === "rounds") {
        const n = 1 + (r() < 0.5);
        for (const bed of r.shuffle(this.occupiedBeds()).slice(0, n)) yield* this.bedside(p, bed);
      } else if (task === "station") {
        const s18 = this.reserve(SEATS.filter((q) => q.room === "station"), p);
        if (s18) {
          yield* this.sit(p, s18, r.range(5, 14));
          this.release(s18);
        } else yield* this.standAt(p, SPOTS.station_a, r.range(3, 6), "talking");
      } else if (task === "station_talk") yield* this.standAt(p, r() < 0.5 ? SPOTS.station_b : SPOTS.station_front, r.range(3, 7), "talking");
      else if (task === "supplies") {
        yield* this.standAt(p, SPOTS.pharmacy_shelf, 0, "picking_up", lib.get(r.pick(["pick_1", "pick_2", "pick_6"])));
        yield* this.standAt(p, SPOTS.pharmacy_cart, r.range(2, 4), "checking_patient");
      } else if (task === "break") {
        yield* this.standAt(p, SPOTS.staff_fridge, 0, "drinking", lib.get(r.pick(["drink_1", "drink_1_m"])));
        const s18 = this.reserve(SEATS.filter((q) => q.room === "staff"), p);
        if (s18) {
          yield* this.sit(p, s18, r.range(6, 15));
          this.release(s18);
        }
      } else if (task === "treatment") yield* this.standAt(p, SPOTS.treatment, r.range(4, 8), "checking_patient");
      yield* this.maybeWave(p);
      p.task = "";
      yield p.opIdle(r.range(0.5, 2));
    }
  }
  *doctor(p) {
    const sim2 = this.sim, r = sim2.rand, lib = sim2.lib;
    yield p.opIdle(r.range(0.5, 3));
    for (; ; ) {
      const task = r.pick(["rounds", "rounds", "station_talk", "station", "treatment", "corridor"]);
      p.task = task;
      if (task === "rounds") {
        for (const bed of r.shuffle(this.occupiedBeds()).slice(0, 2)) {
          yield* this.bedside(p, bed);
          if (r() < 0.3) yield p.opPlay(lib.get(r.pick(["turn_l", "turn_r"])), { label: "turning_around" });
        }
      } else if (task === "station_talk") yield* this.standAt(p, SPOTS.station_front, r.range(4, 9), "talking");
      else if (task === "station") {
        const s18 = this.reserve(SEATS.filter((q) => q.room === "station"), p);
        if (s18) {
          yield* this.sit(p, s18, r.range(5, 12));
          this.release(s18);
        }
      } else if (task === "treatment") yield* this.standAt(p, r() < 0.5 ? SPOTS.treatment : SPOTS.treatment_sink, r.range(4, 9), "checking_patient");
      else {
        const w = r.pick(CORRIDOR_WAYPOINTS);
        yield p.opWalk(w[0], w[1]);
        yield p.opIdle(r.range(1, 3), "talking");
      }
      yield* this.maybeWave(p);
      p.task = "";
      yield p.opIdle(r.range(0.5, 2));
    }
  }
  // ---- fall staging (opt-in, URL fallstage=1): falls and look-alike actions happen in front of the fixed camera ----
  stageZone() {
    if (this._zone !== void 0) return this._zone;
    const m = MOUNTS[this.sim.cfg.mono], w = this.sim.world;
    this._zone = null;
    if (!m || m.robot || !m.pos) return null;
    const [cx2, , cz] = m.pos, dx0 = m.look[0] - cx2, dz0 = m.look[2] - cz, n = Math.hypot(dx0, dz0) || 1, dx2 = dx0 / n, dz = dz0 / n;
    const half = (this.sim.cfg.monoHfov / 2 - 10) * Math.PI / 180, dMin = this.sim.cfg.stageNear, dMax = this.sim.cfg.stageFar;
    const sx2 = cx2 + dx2 * 0.6, sz = cz + dz * 0.6;
    const ok = (x, z) => {
      const vx = x - cx2, vz = z - cz, d = vx * dx2 + vz * dz;
      if (d < dMin || d > dMax) return false;
      if (Math.abs(Math.atan2(vx * dz - vz * dx2, d)) > half) return false;
      return !w.blocked("person", x, z) && w.los("person", w.nearestFree("person", sx2, sz)[0], w.nearestFree("person", sx2, sz)[1], x, z);
    };
    const pts = [];
    for (let x = -12; x <= 12; x += 0.25) for (let z = -8; z <= 8; z += 0.25) if (ok(x, z)) pts.push([x, z]);
    if (pts.length) this._zone = { pts, ok };
    return this._zone;
  }
  *staged(p) {
    const sim2 = this.sim, r = sim2.rand, lib = sim2.lib, Z = this.stageZone();
    if (!Z) return false;
    const [x, z] = r.pick(Z.pts);
    yield p.opWalk(x + r.range(-0.1, 0.1), z + r.range(-0.1, 0.1));
    if (!Z.ok(p.x, p.z)) return true;
    if (r() < sim2.cfg.falls) {
      p.task = "falling";
      yield* this.fall(p);
      return true;
    }
    if (r() < sim2.cfg.confuse) {
      const k = r.pick(["bend", "pick", "pick", "drink", "turn", "idle"]);
      if (k === "bend") yield p.opPlay(lib.get(r.pick(["bend_1", "bend_3"])), { label: "bending", rate: r.range(0.85, 1.15) });
      else if (k === "pick") yield p.opPlay(lib.get(r.pick(["pick_1", "pick_2", "pick_6"])), { label: "picking_up", rate: r.range(0.85, 1.15) });
      else if (k === "drink") yield p.opPlay(lib.get(r.pick(["drink_1", "drink_1_m"])), { label: "drinking", rate: r.range(0.9, 1.1) });
      else if (k === "turn") yield p.opPlay(lib.get(r.pick(["turn_l", "turn_r"])), { label: "turning_around" });
      else yield p.opIdle(r.range(1.5, 4), "standing");
    }
    return true;
  }
  *patient(p) {
    const sim2 = this.sim, r = sim2.rand;
    yield p.opIdle(r.range(0.5, 2));
    for (; ; ) {
      if (p.bag.length) {
        const a = p.bag.pop();
        if (a === "falling") {
          p.task = "falling";
          yield* this.fall(p);
          p.task = "";
          continue;
        }
      }
      if (sim2.cfg.fallStage && r() < 0.75) {
        p.task = "staged_walk";
        const done = yield* this.staged(p);
        p.task = "";
        if (done) {
          yield p.opIdle(r.range(0.4, 1.5));
          continue;
        }
      }
      const task = r.pick(["corridor_walk", "corridor_walk", "rest", "window", "waiting"]);
      p.task = task;
      if (task === "corridor_walk") {
        let k = CORRIDOR_WAYPOINTS.reduce((b, w, i) => Math.hypot(w[0] - p.x, w[1] - p.z) < Math.hypot(CORRIDOR_WAYPOINTS[b][0] - p.x, CORRIDOR_WAYPOINTS[b][1] - p.z) ? i : b, 0);
        const dir = r() < 0.5 ? 1 : -1, n = 2 + Math.floor(r() * 4);
        for (let j = 0; j < n; j++) {
          k = Math.max(0, Math.min(CORRIDOR_WAYPOINTS.length - 1, k + dir));
          const w = CORRIDOR_WAYPOINTS[k];
          yield p.opWalk(w[0] + r.range(-0.3, 0.3), w[1] + r.range(-0.3, 0.3));
          if (r() < sim2.cfg.falls && !(sim2.cfg.fallStage && this.stageZone())) {
            p.task = "falling";
            if (yield* this.fall(p)) break;
          }
          if (r() < 0.25) yield p.opIdle(r.range(1, 3));
        }
      } else if (task === "rest") {
        const s18 = this.reserve(SEATS.filter((q) => q.room === "corridor"), p, [p.x, p.z]);
        if (s18) {
          yield* this.sit(p, s18, r.range(6, 15));
          this.release(s18);
        }
      } else if (task === "window") yield* this.standAt(p, SPOTS.window_end, r.range(3, 7));
      else {
        const s18 = this.reserve(SEATS.filter((q) => q.room === "waiting"), p);
        if (s18) {
          yield* this.sit(p, s18, r.range(5, 12));
          this.release(s18);
        }
      }
      if (r() < 0.25) yield p.opPlay(sim2.lib.get(r.pick(["turn_l", "turn_r"])), { label: "turning_around" });
      yield* this.maybeWave(p);
      p.task = "";
      yield p.opIdle(r.range(0.6, 2));
    }
  }
  *visitor(p) {
    const sim2 = this.sim, r = sim2.rand;
    for (; ; ) {
      p.task = "arrive";
      yield* this.standAt(p, { x: SPOTS.reception.x + r.range(-0.4, 0.4), z: SPOTS.reception.z, yaw: 0 }, r.range(2, 4), "talking");
      p.task = "wait";
      const s18 = this.reserve(SEATS.filter((q) => q.room === "waiting"), p);
      if (s18) {
        yield* this.sit(p, s18, r.range(4, 10));
        this.release(s18);
      }
      const bed = r.pick(this.occupiedBeds()), vs2 = SEATS.find((q) => q.id === "visit_" + bed.id);
      p.task = "visit";
      p.target = bed.room;
      const dog = sim2.dogs.find((d) => d.available() && Math.hypot(d.x - p.x, d.z - p.z) < 14);
      if (dog && sim2.cfg.guide && r() < 0.7) yield* this.guided(p, dog, vs2);
      if (!sim2.reserved.has(vs2.id)) {
        sim2.reserved.set(vs2.id, p.id);
        yield* this.sit(p, vs2, r.range(8, 18));
        this.release(vs2);
      } else yield* this.bedside(p, bed, "talking");
      yield* this.maybeWave(p);
      p.task = "leave";
      p.target = null;
      yield p.opWalk(SPOTS.elevator.x + r.range(0.2, 0.8), SPOTS.elevator.z + r.range(-0.6, 0.6));
      yield p.opFace(-Math.PI / 2);
      yield p.opIdle(r.range(2, 5), "standing");
    }
  }
  // The robot dog fetches the visitor and leads them to the patient room; the visitor follows.
  *guided(p, dog, seat2) {
    const sim2 = this.sim, goal = [seat2.x + Math.sin(seat2.yaw) * 1.3, seat2.z + Math.cos(seat2.yaw) * 1.3], g2 = sim2.world.nearestFree("dog", goal[0], goal[1]);
    const ev = { type: "guide", person: p.id, robot: dog.id, t_start: sim2.t, goal: g2.map((v) => +v.toFixed(2)), room: seat2.room, t_arrived: null, t_end: null };
    sim2.appEvents.push(ev);
    p.hri = "following_robot";
    p.partner = dog.id;
    dog.job = { type: "fetch_visitor", goal: () => [p.x, p.z], standOff: 1, until: sim2.t + 25, person: p.id, face: p };
    const t02 = sim2.t;
    yield p.opFollow(() => [p.x, p.z], 0, () => !dog.job || dog.job.arrived || sim2.t - t02 > 20, "waiting_for_robot");
    if (dog.job && dog.job.arrived) {
      dog.job = { type: "guide_visitor", goal: g2, standOff: 0, until: sim2.t + 60, person: p.id, lead: p, vmax: 0.7 };
      yield p.opFollow(() => [dog.x, dog.z], 1.2, () => !dog.job || dog.job.arrived || sim2.t > dog.job.until, "following_robot");
      ev.t_arrived = sim2.t;
    }
    ev.t_end = sim2.t;
    if (dog.job && dog.job.person === p.id) dog.job = null;
    p.hri = null;
    p.partner = null;
  }
  *porter(p) {
    const sim2 = this.sim, r = sim2.rand, stops = [[SPOTS.elevator.x + 1.6, 0], [-6, 0.2], [SPOTS.station_front.x, 0.55], [8.7, 0.4], [10.2, -0.2], [-1.5, -0.3]];
    yield p.opIdle(r.range(0.5, 2), "standing");
    for (; ; ) {
      const s18 = r.pick(stops);
      p.task = "wheelchair_transport";
      yield p.opWalk(s18[0] + r.range(-0.3, 0.3), s18[1] + r.range(-0.3, 0.3), { grid: "chair" });
      yield p.opIdle(r.range(2, 7), "standing");
    }
  }
  *ride(p) {
    const clip = this.sim.lib.get("sit_idle");
    let t = this.sim.rand() * clip.duration;
    p.av.startBlend(0);
    p.setLabel("sitting_in_wheelchair", clip.name);
    const D = clip.duration - 0.05;
    yield (dt) => {
      t = (t + dt) % (2 * D);
      p.av.setPose(clip, t < D ? t : 2 * D - t, dt);
      return false;
    };
  }
};

// src/dog.js
var b64 = (s18, T) => {
  const b = atob(s18);
  const u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return new T(u.buffer);
};
var LEGS = ["FL", "FR", "RL", "RR"];
var HIPX = 0.1934;
var HIPY = 0.0465;
var L1 = 0.0955;
var L2 = 0.213;
var L3 = 0.213;
var FOOT_R = 0.022;
var MJ2THREE = new ie().setFromRotationMatrix(new St().makeBasis(new I(0, 0, 1), new I(1, 0, 0), new I(0, 1, 0)));
var PERSON_RADIUS = 0.22;
var DOG_HALF = 0.2;
var DOG_R = 0.19;
function capsuleGap(x, z, yaw, px2, pz) {
  const fx = Math.sin(yaw), fz = Math.cos(yaw), ox = px2 - x, oz = pz - z;
  let s18 = ox * fx + oz * fz;
  s18 = s18 < -DOG_HALF ? -DOG_HALF : s18 > DOG_HALF ? DOG_HALF : s18;
  return Math.hypot(ox - fx * s18, oz - fz * s18) - DOG_R - PERSON_RADIUS;
}
function ttcCapsule(d, p) {
  const vx = p.vx - d.vx, vz = p.vz - d.vz, gap = (t) => capsuleGap(d.x, d.z, d.yaw, p.x + vx * t, p.z + vz * t);
  if (gap(0) <= 0) return 0;
  const t02 = ttcOf(p.x - d.x, p.z - d.z, vx, vz, DOG_HALF + DOG_R + PERSON_RADIUS);
  if (t02 === null || t02 > 8) return null;
  let a = t02, step2 = 0.02;
  for (let t = t02; t <= 8; t += step2) {
    if (gap(t) <= 0) {
      let lo2 = Math.max(t02, t - step2), hi2 = t;
      for (let k = 0; k < 8; k++) {
        const m = (lo2 + hi2) / 2;
        if (gap(m) <= 0) hi2 = m;
        else lo2 = m;
      }
      return hi2;
    }
    a = t;
    if (gap(t) > 1.5 && t > t02 + 0.5) {
      const tc2 = -((p.x - d.x) * vx + (p.z - d.z) * vz) / (vx * vx + vz * vz + 1e-9);
      if (t > tc2) break;
    }
  }
  return null;
}
var modelCache = null;
var Dog = class _Dog {
  static async load(id2, sim2) {
    if (!modelCache) modelCache = await (await fetch("assets/robot/go2.json")).json();
    return new _Dog(id2, sim2, modelCache);
  }
  constructor(id2, sim2, model) {
    this.id = id2;
    this.sim = sim2;
    this.inst = 20 + id2;
    this.group = new Me();
    this.group.userData.label = { cls: CLS.robot, inst: this.inst };
    this.body = new Me();
    this.group.add(this.body);
    const holder = new Me();
    holder.quaternion.copy(MJ2THREE);
    this.body.add(holder);
    const geo = {}, mats = {};
    this.parts = {};
    for (const b of model.bodies) {
      const g = new Me();
      g.position.fromArray(b.pos);
      const rq = new ie(b.quat[1], b.quat[2], b.quat[3], b.quat[0]);
      g.quaternion.copy(rq);
      g.userData.rest = rq;
      if (b.name === "base") g.position.set(0, 0, 0);
      (b.parent ? this.parts[b.parent] : holder).add(g);
      this.parts[b.name] = g;
      for (const gm2 of b.geoms) {
        if (!geo[gm2.mesh]) {
          const m = model.meshes[gm2.mesh];
          const bg2 = new Oe();
          bg2.setAttribute("position", new He(b64(m.pos, Float32Array), 3));
          bg2.setIndex(new He(b64(m.idx, Uint32Array), 1));
          bg2.computeVertexNormals();
          geo[gm2.mesh] = bg2;
        }
        const key = gm2.color.join(",");
        if (!mats[key]) {
          const c = new bt().setRGB(...gm2.color.map((v) => Math.max(0.03, v * 0.85)), SRGBColorSpace);
          mats[key] = new Te({ color: c, roughness: 0.45, metalness: gm2.color[0] > 0.85 && gm2.color[1] > 0.9 ? 0.6 : 0.1 });
        }
        const mesh = new Lt(geo[gm2.mesh], mats[key]);
        mesh.position.fromArray(gm2.pos);
        mesh.quaternion.set(gm2.quat[1], gm2.quat[2], gm2.quat[3], gm2.quat[0]);
        mesh.castShadow = true;
        g.add(mesh);
      }
    }
    this.led = new Lt(new je(0.03, 0.012, 0.16), new mn({ color: 4638900 }));
    this.led.position.set(0, 0.062, 0.02);
    this.body.add(this.led);
    this.camMount = new Me();
    this.camMount.position.set(0, 0.06, 0.33);
    this.body.add(this.camMount);
    const rigM = new Te({ color: 1777444, roughness: 0.4 }), lensM = new Te({ color: 658446, roughness: 0.15, metalness: 0.5 });
    const bar = new Lt(new je(0.2, 0.04, 0.045), rigM);
    bar.position.set(0, -5e-3, -0.02);
    bar.castShadow = true;
    this.camMount.add(bar);
    this.lenses = [];
    for (const sx2 of [1, -1]) {
      const l = new Lt(new Js(0.014, 0.016, 0.022, 14), lensM);
      l.rotation.x = Math.PI / 2;
      l.position.set(sx2 * 0.06, -5e-3, 0.01);
      this.camMount.add(l);
      this.lenses.push(l);
    }
    const post = new Lt(new je(0.03, 0.04, 0.03), rigM);
    post.position.set(0, -0.04, -0.03);
    this.camMount.add(post);
    this.cargo = new Me();
    this.cargo.visible = false;
    this.body.add(this.cargo);
    const crate = new Lt(new je(0.26, 0.14, 0.32), new Te({ color: 15921902, roughness: 0.6 }));
    crate.position.set(0, 0.135, -0.04);
    crate.castShadow = true;
    this.cargo.add(crate);
    const cross = new Lt(new je(0.262, 0.05, 0.05), new mn({ color: 12729138 }));
    cross.position.set(0, 0.17, -0.04);
    this.cargo.add(cross);
    const cross2 = new Lt(new je(0.05, 0.05, 0.322), new mn({ color: 12729138 }));
    cross2.position.set(0, 0.17, -0.04);
    this.cargo.add(cross2);
    this.x = 0;
    this.z = 0;
    this.yaw = 0;
    this.h = 0.3;
    this.vf = 0;
    this.vl = 0;
    this.w = 0;
    this.phase = id2 * 0.37;
    this.T = 0.46;
    this.duty = 0.56;
    this.q = new Float32Array(12);
    this.contact = [1, 1, 1, 1];
    this.feet = LEGS.map(() => ({ pos: new I(), from: new I(), to: new I(), swing: false, s: 0 }));
    this.mode = "idle";
    this.path = [];
    this.goal = null;
    this.repath = 0;
    this.wp = id2 * 5;
    this.attending = null;
    this.job = null;
    this.task = null;
    this.taskLog = [];
    this.prevV = new I();
    this.imu = new Float32Array(6);
    this.cmd = [0, 0, 0];
    this.vx = 0;
    this.vz = 0;
    this.speed = 0;
    this.limit = 1;
    this.limitReason = "clear";
    this.estop = false;
    this.encounters = /* @__PURE__ */ new Map();
    this.minTTC = null;
  }
  place(x, z, yaw) {
    this.x = x;
    this.z = z;
    this.yaw = yaw;
    this.feet.forEach((f, i) => {
      f.pos.copy(this.defaultFoot(i, 0, 0, 0));
      f.swing = false;
    });
    this.pose(0);
  }
  defaultFoot(i, df2, dl2, dyaw) {
    const sx2 = i < 2 ? 1 : -1, sy = i % 2 === 0 ? 1 : -1;
    const yaw = this.yaw + dyaw, c = Math.cos(yaw), s18 = Math.sin(yaw);
    const cx2 = this.x + Math.sin(this.yaw) * df2 + Math.cos(this.yaw) * dl2, cz = this.z + Math.cos(this.yaw) * df2 - Math.sin(this.yaw) * dl2;
    const lf2 = sx2 * HIPX + (i < 2 ? 0 : -0.01), ll2 = sy * (HIPY + L1 + 0.012);
    return new I(cx2 + s18 * lf2 + c * ll2, FOOT_R, cz + c * lf2 - s18 * ll2);
  }
  available() {
    return !this.job && !this.attending && (!this.task || this.task.type !== "delivery" || this.task.stage === "to_pickup");
  }
  log(text) {
    this.taskLog.unshift({ t: +this.sim.t.toFixed(1), text });
    this.taskLog.length = Math.min(this.taskLog.length, 8);
  }
  // ---- behaviour ----
  decide(dt) {
    const sim2 = this.sim, w = sim2.world, cfg = sim2.cfg;
    const fallen = cfg.dogFall ? sim2.people.filter((p) => p.fallen && !sim2.dogs.some((d) => d !== this && d.attending === p && d.id < this.id)) : [];
    if (fallen.length) {
      const p = fallen.sort((a, b) => Math.hypot(a.x - this.x, a.z - this.z) - Math.hypot(b.x - this.x, b.z - this.z))[0];
      if (this.attending !== p) this.log(`going to person ${p.id + 1} who fell`);
      this.attending = p;
      const px2 = p.joints[24], pz = p.joints[26];
      const d = Math.hypot(px2 - this.x, pz - this.z);
      if (d < 1.2 && w.los("person", this.x, this.z, px2, pz)) {
        this.mode = "attend_fall";
        this.faceTo(px2, pz);
        if (p.fallEvent && !p.fallEvent.robot_arrived) {
          p.fallEvent.robot_arrived = sim2.t;
          p.fallEvent.robot = this.id;
          sim2.appEvents.push({ type: "alert_staff", robot: this.id, person: p.id, t: sim2.t, room: roomOf(px2, pz) });
          sim2.urgent.push(BEDS.slice().sort((a, b) => Math.hypot(a.x - px2, a.z - pz) - Math.hypot(b.x - px2, b.z - pz))[0]);
          this.log("at the fallen person, staff alerted");
        }
        return;
      }
      this.mode = "to_fallen";
      this.navTo(px2, pz, dt, 1, cfg.dogSpeed * 1.2);
      return;
    }
    this.attending = null;
    if (this.job) {
      const j = this.job;
      if (sim2.t > j.until) this.job = null;
      else {
        this.mode = j.type;
        const g = typeof j.goal === "function" ? j.goal() : j.goal, d = Math.hypot(g[0] - this.x, g[1] - this.z);
        if (d < j.standOff + 0.2 || j.standOff === 0 && d < 0.3) {
          if (!j.arrived) this.log(j.type === "guide_visitor" ? "visitor delivered to the room" : "met the visitor");
          j.arrived = true;
          if (j.face) this.faceTo(j.face.x, j.face.z);
          else this.cmd = [0, 0, 0];
          return;
        }
        j.arrived = false;
        if (j.lead && Math.hypot(j.lead.x - this.x, j.lead.z - this.z) > 2.3) {
          this.faceTo(j.lead.x, j.lead.z);
          this.mode = "wait_for_visitor";
          return;
        }
        this.navTo(g[0], g[1], dt, j.standOff, j.vmax || cfg.dogSpeed);
        return;
      }
    }
    if (cfg.dogTask === "idle") {
      this.mode = "stand";
      this.cmd = [0, 0, 0];
      return;
    }
    if (cfg.dogTask === "follow") {
      const p = sim2.people.find((q) => q.role === "nurse") || sim2.people.find((q) => q.role !== "bed_patient");
      this.mode = "follow_nurse";
      if (!p) {
        this.cmd = [0, 0, 0];
        return;
      }
      if (Math.hypot(p.x - this.x, p.z - this.z) < 1.5) {
        this.faceTo(p.x, p.z);
        return;
      }
      this.navTo(p.x, p.z, dt, 1.3, cfg.dogSpeed);
      return;
    }
    if (!this.task) this.task = this.nextTask();
    const T = this.task;
    this.mode = T.type === "delivery" ? "delivery_" + T.stage : T.type;
    if (T.type === "delivery") {
      const g = T.stage === "to_pickup" || T.stage === "loading" ? ROBOT.pickup : T.drop;
      if (T.stage === "to_pickup" || T.stage === "to_drop") {
        if (Math.hypot(g.x - this.x, g.z - this.z) < 0.25) {
          T.stage = T.stage === "to_pickup" ? "loading" : "unloading";
          T.until = sim2.t + 3.5;
        } else this.navTo(g.x, g.z, dt, 0, cfg.dogSpeed);
      }
      if (T.stage === "loading" || T.stage === "unloading") {
        this.faceYaw(g.yaw ?? Math.atan2(g.fx - this.x, g.fz - this.z));
        if (sim2.t > T.until) {
          if (T.stage === "loading") {
            this.cargo.visible = true;
            T.ev.t_pickup = sim2.t;
            T.stage = "to_drop";
            this.log(`picked up medication for ${T.drop.label}`);
          } else {
            this.cargo.visible = false;
            T.ev.t_drop = sim2.t;
            this.log(`delivered to ${T.drop.label}`);
            this.task = null;
          }
        }
      }
    } else if (T.type === "patrol") {
      const g = ROBOT.patrol[this.wp % ROBOT.patrol.length];
      if (Math.hypot(g[0] - this.x, g[1] - this.z) < 0.35) {
        this.wp++;
        T.left--;
        if (T.left <= 0) {
          this.task = null;
          this.log("patrol round done");
        }
      } else this.navTo(g[0], g[1], dt, 0, cfg.dogSpeed * 0.85);
    } else if (T.type === "dock") {
      const g = ROBOT.dock;
      if (T.stage === "go") {
        if (Math.hypot(g.x - this.x, g.z - this.z) < 0.2) {
          T.stage = "charge";
          T.until = sim2.t + T.dur;
          this.log("charging at the dock");
        } else this.navTo(g.x, g.z, dt, 0, cfg.dogSpeed * 0.7);
      } else {
        this.faceYaw(g.yaw);
        if (sim2.t > T.until) this.task = null;
      }
    }
  }
  nextTask() {
    const sim2 = this.sim, r = sim2.rand, mode = sim2.cfg.dogTask;
    const kind = mode === "mixed" ? r.pick(["delivery", "delivery", "delivery", "patrol", "patrol", "dock"]) : mode;
    if (kind === "delivery") {
      const beds = BEDS.filter((b) => b.occupant !== void 0), opts = [...(beds.length ? beds : BEDS).map((b) => ({ x: b.drop.x, z: b.drop.z, fx: b.x, fz: b.z - 0.3, label: b.room.replace("_", " ") + " bedside" })), { ...ROBOT.dropStation }, { ...ROBOT.dropTreatment }];
      const drop = r.pick(opts);
      [drop.x, drop.z] = sim2.world.nearestFree("dog", drop.x, drop.z);
      const ev = { type: "delivery", robot: this.id, t_start: sim2.t, destination: drop.label, t_pickup: null, t_drop: null };
      sim2.appEvents.push(ev);
      this.log(`new delivery: pharmacy \u2192 ${drop.label}`);
      return { type: "delivery", stage: "to_pickup", drop, ev };
    }
    if (kind === "patrol") {
      this.log("patrolling the ward");
      return { type: "patrol", left: 6 + Math.floor(r() * 8) };
    }
    this.log("going to the dock");
    return { type: "dock", stage: "go", dur: r.range(8, 16) };
  }
  faceYaw(yaw) {
    const e = wrap(yaw - this.yaw);
    this.cmd = [0, 0, Math.abs(e) < 0.05 ? 0 : Math.max(-1.8, Math.min(1.8, e * 3))];
  }
  faceTo(x, z) {
    this.faceYaw(Math.atan2(x - this.x, z - this.z));
  }
  navTo(gx2, gz, dt, standOff, vmax) {
    const sim2 = this.sim, w = sim2.world;
    this.repath -= dt;
    if (this.detour) {
      const D = this.detour, dd2 = Math.hypot(D.x - this.x, D.z - this.z);
      if (dd2 < 0.25 || sim2.t > D.until) {
        this.detour = null;
        this.path = [];
      } else {
        const e2 = wrap(Math.atan2(D.x - this.x, D.z - this.z) - this.yaw);
        this.cmd = [Math.min(vmax, 0.45) * Math.max(0, Math.cos(Math.min(Math.PI / 2, Math.abs(e2) * 1.6))), 0, Math.max(-2.2, Math.min(2.2, e2 * 3.2))];
        return;
      }
    }
    if (!this.path.length || this.repath <= 0 || Math.hypot(this.navGoal[0] - gx2, this.navGoal[1] - gz) > 0.4) {
      this.path = w.path("dog", this.x, this.z, gx2, gz);
      this.navGoal = [gx2, gz];
      this.repath = 0.6;
    }
    while (this.path.length > 1 && Math.hypot(this.path[0][0] - this.x, this.path[0][1] - this.z) < 0.3) this.path.shift();
    const [tx2, tz] = this.path[0], dGoal = Math.hypot(gx2 - this.x, gz - this.z), d = Math.hypot(tx2 - this.x, tz - this.z);
    if (dGoal < standOff + 0.05 || this.path.length === 1 && d < 0.12) {
      this.cmd = [0, 0, 0];
      return;
    }
    const e = wrap(Math.atan2(tx2 - this.x, tz - this.z) - this.yaw);
    const v = Math.min(vmax, 0.2 + d * 1.2) * Math.max(0, Math.cos(Math.min(Math.PI / 2, Math.abs(e) * 1.6)));
    this.cmd = [v, 0, Math.max(-2.2, Math.min(2.2, e * 3.2))];
  }
  // Speed and separation monitoring on ground truth: slow down near people ahead, stop if a collision is imminent.
  safetyLimit() {
    const sim2 = this.sim, cfg = sim2.cfg, fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    let k = 1, reason = "clear", minTTC = null;
    this.blocker = null;
    for (const p of sim2.people) {
      if (p.role === "bed_patient") continue;
      const ox = p.x - this.x, oz = p.z - this.z, od2 = Math.hypot(ox, oz), surf = capsuleGap(this.x, this.z, this.yaw, p.x, p.z);
      const ttc = ttcCapsule(this, p);
      if (ttc !== null && (minTTC === null || ttc < minTTC)) minTTC = ttc;
      if (!cfg.safety) continue;
      const ahead = (ox * fx + oz * fz) / (od2 + 1e-6);
      if (this.detour && this.detour.person === p.id && surf > 0.12) {
        const kk = 0.5;
        if (kk < k) {
          k = kk;
          reason = "slow";
        }
        continue;
      }
      if (ahead > 0.25 || ttc !== null && ttc < cfg.ttcStop * 1.5) {
        if (surf < cfg.stopDist || ttc !== null && ttc < cfg.ttcStop) {
          k = 0;
          reason = ttc !== null && ttc < cfg.ttcStop ? "stop_ttc" : "stop_distance";
          if (surf < cfg.stopDist && p.speed < 0.15 && ahead > 0.25) this.blocker = p;
        } else if (surf < cfg.slowDist) {
          const kk = Math.max(0.15, (surf - cfg.stopDist) / (cfg.slowDist - cfg.stopDist));
          if (kk < k) {
            k = kk;
            reason = "slow";
          }
        }
      } else if (od2 < 1) {
        const kk = Math.max(0.4, od2 / 1);
        if (kk < k) {
          k = kk;
          reason = "slow";
        }
      }
    }
    for (const o of sim2.dogs) {
      if (o === this) continue;
      const ox = o.x - this.x, oz = o.z - this.z, od2 = Math.hypot(ox, oz);
      if (od2 < 1.2 && (ox * fx + oz * fz) / (od2 + 1e-6) > 0.3 && (o.id < this.id || o.speed < 0.05)) {
        const kk = Math.max(0, (od2 - 0.8) / 0.4);
        if (kk < k) {
          k = kk;
          reason = "robot_ahead";
        }
      }
    }
    this.minTTC = minTTC;
    return [k, reason];
  }
  // ---- motion ----
  update(dt) {
    this.decide(dt);
    const sim2 = this.sim;
    const [k, reason] = this.safetyLimit();
    if (reason.startsWith("stop") && !this.limitReason.startsWith("stop") && this.speed > 0.25 && sim2.t - (this.lastStopLog ?? -9) > 1.5) {
      this.lastStopLog = sim2.t;
      sim2.appEvents.push({ type: "emergency_stop", robot: this.id, t: sim2.t, reason, speed: +this.speed.toFixed(2), min_ttc: this.minTTC === null ? null : +this.minTTC.toFixed(2) });
    }
    this.blockedT = this.blocker && this.cmd[0] > 0.05 ? (this.blockedT || 0) + dt : 0;
    if (this.blockedT > 1.5 && !this.detour) {
      const p = this.blocker, lx2 = Math.cos(this.yaw), lz = -Math.sin(this.yaw), w = sim2.world;
      for (const side of [1, -1]) {
        const x = p.x + lx2 * side * 1 + Math.sin(this.yaw) * 0.4, z = p.z + lz * side * 1 + Math.cos(this.yaw) * 0.4;
        if (!w.blocked("dog", x, z) && w.los("dog", this.x, this.z, x, z)) {
          this.detour = { x, z, until: sim2.t + 6, person: p.id };
          this.log(`stepping around person ${p.id + 1}`);
          break;
        }
      }
      this.blockedT = 0;
    }
    this.limit = k;
    this.limitReason = reason;
    this.estop = reason.startsWith("stop");
    const cmdV = this.cmd[0] * k, decel = sim2.cfg.decel;
    const dv = cmdV - this.vf;
    this.vf += Math.sign(dv) * Math.min(Math.abs(dv), (dv < 0 ? decel : 1.2) * dt);
    this.vl += (this.cmd[1] - this.vl) * Math.min(1, dt * 14);
    this.w += (this.cmd[2] - this.w) * Math.min(1, dt * 6);
    const s18 = Math.sin(this.yaw), c = Math.cos(this.yaw);
    let dx2 = (s18 * this.vf + c * this.vl) * dt, dz = (c * this.vf - s18 * this.vl) * dt;
    if (sim2.world.blocked("dog", this.x + dx2, this.z)) dx2 = 0;
    if (sim2.world.blocked("dog", this.x, this.z + dz)) dz = 0;
    for (const p of sim2.people) {
      if (p.role === "bed_patient") continue;
      const g1 = capsuleGap(this.x + dx2, this.z + dz, this.yaw, p.x, p.z);
      if (g1 < 0.01 && g1 < capsuleGap(this.x, this.z, this.yaw, p.x, p.z)) {
        dx2 = 0;
        dz = 0;
        this.vf *= 0.5;
      }
    }
    const px2 = this.x, pz = this.z, pyaw = this.yaw;
    this.x += dx2;
    this.z += dz;
    this.yaw = wrap(this.yaw + this.w * dt);
    const vx = (this.x - px2) / dt, vz = (this.z - pz) / dt, speed = Math.hypot(vx, vz);
    this.vx = vx;
    this.vz = vz;
    this.speed = speed;
    this.encounterLog();
    const moving = speed > 0.03 || Math.abs(this.w) > 0.08;
    const off = this.feet.some((f, i) => Math.hypot(f.pos.x - this.defaultFoot(i, 0, 0, 0).x, f.pos.z - this.defaultFoot(i, 0, 0, 0).z) > 0.035);
    const stepping = moving || off || this.feet.some((f) => f.swing);
    if (stepping) this.phase = (this.phase + dt / this.T) % 1;
    const swingDur = this.T * (1 - this.duty), stanceDur = this.T * this.duty;
    for (let i = 0; i < 4; i++) {
      const f = this.feet[i], ph2 = (this.phase + (i === 0 || i === 3 ? 0 : 0.5)) % 1, wantSwing = ph2 >= this.duty;
      if (!f.swing && wantSwing && stepping && (moving || off)) {
        f.swing = true;
        f.from.copy(f.pos);
      }
      if (f.swing) {
        f.s = Math.min(1, (ph2 - this.duty) / (1 - this.duty));
        if (!wantSwing) f.s = 1;
        const tRem = (1 - f.s) * swingDur + stanceDur * 0.5;
        f.to.copy(this.defaultFoot(i, this.vf * tRem, this.vl * tRem, this.w * tRem));
        const u = f.s * f.s * (3 - 2 * f.s);
        f.pos.lerpVectors(f.from, f.to, u);
        f.pos.y = FOOT_R + 0.065 * Math.sin(Math.PI * f.s) * Math.min(1, 0.4 + speed);
        if (f.s >= 1) {
          f.swing = false;
          f.pos.y = FOOT_R;
        }
      }
      this.contact[i] = f.swing ? 0 : 1;
    }
    this.pose(stepping ? 1 : 0);
    const ax2 = (vx - this.prevV.x) / dt, az = (vz - this.prevV.z) / dt;
    this.prevV.set(vx, 0, vz);
    const g = sim2.noise;
    const bob = stepping ? Math.sin(this.phase * 4 * Math.PI) : 0;
    this.imu[0] = s18 * ax2 + c * az + g() * 0.06;
    this.imu[1] = c * ax2 - s18 * az + g() * 0.06;
    this.imu[2] = 9.81 + bob * 0.9 * Math.min(1, speed + 0.3) + g() * 0.08;
    this.imu[3] = (this.roll - (this.prevRoll ?? this.roll)) / dt + g() * 4e-3;
    this.imu[4] = (this.pitch - (this.prevPitch ?? this.pitch)) / dt + g() * 4e-3;
    this.imu[5] = wrap(this.yaw - pyaw) / dt + g() * 4e-3;
    this.prevRoll = this.roll;
    this.prevPitch = this.pitch;
    const col = this.estop ? 15033434 : this.limitReason === "slow" ? 14723130 : this.mode.startsWith("attend") || this.mode === "to_fallen" ? 15033434 : 4638900;
    this.led.material.color.setHex(col);
  }
  // near misses and contacts with people, logged once per encounter
  encounterLog() {
    const sim2 = this.sim;
    for (const p of sim2.people) {
      if (p.role === "bed_patient") continue;
      const surf = capsuleGap(this.x, this.z, this.yaw, p.x, p.z);
      let e = this.encounters.get(p.id);
      if (surf < 0.3) {
        if (!e) {
          e = { type: "near_miss", robot: this.id, person: p.id, role: p.role, t: sim2.t, min_distance: surf, robot_speed: this.speed, person_speed: p.speed, contact: false, safety_on: !!sim2.cfg.safety };
          this.encounters.set(p.id, e);
          sim2.appEvents.push(e);
        }
        if (surf < e.min_distance) {
          e.min_distance = surf;
          e.t_min = sim2.t;
        }
        if (surf < 0.02 && !e.contact) {
          e.contact = true;
          e.type = "contact";
          e.t_contact = sim2.t;
        }
        e.robot_speed = Math.max(e.robot_speed, this.speed);
        e.person_speed = Math.max(e.person_speed, p.speed);
      } else if (e && surf > 0.6) {
        e.t_end = sim2.t;
        for (const k of ["min_distance", "robot_speed", "person_speed"]) e[k] = +e[k].toFixed(3);
        this.encounters.delete(p.id);
      }
    }
  }
  pose(k) {
    const sp2 = Math.min(1, Math.hypot(this.vf, this.vl) + Math.abs(this.w) * 0.2) * k;
    this.roll = 0.018 * Math.sin(this.phase * 2 * Math.PI) * sp2;
    this.pitch = 0.012 * Math.sin(this.phase * 4 * Math.PI + 0.6) * sp2;
    const sit = this.task && this.task.type === "dock" && this.task.stage === "charge" ? -0.08 : 0;
    this.group.position.set(this.x, 0, this.z);
    this.group.rotation.y = this.yaw;
    this.body.position.set(0, this.h + 4e-3 * Math.sin(this.phase * 4 * Math.PI) * sp2 + sit, 0);
    this.body.rotation.set(-this.pitch, 0, this.roll, "YXZ");
    this.group.updateMatrixWorld(true);
    const inv = new St().copy(this.body.matrixWorld).invert(), v = new I();
    for (let i = 0; i < 4; i++) {
      v.copy(this.feet[i].pos).applyMatrix4(inv);
      const sx2 = i < 2 ? 1 : -1, sy = i % 2 === 0 ? 1 : -1;
      const x = v.z - sx2 * HIPX, y = v.x - sy * HIPY, z = v.y;
      const l1 = sy * L1, r2 = Math.max(y * y + z * z - l1 * l1, 1e-6), Lp2 = Math.sqrt(r2);
      const qa2 = Math.atan2(z, y) + Math.atan2(Lp2, l1);
      const D = Math.min(L2 + L3 - 4e-3, Math.max(0.08, Math.hypot(x, Lp2)));
      const qc2 = -(Math.PI - Math.acos(Math.max(-1, Math.min(1, (L2 * L2 + L3 * L3 - D * D) / (2 * L2 * L3)))));
      const qt = Math.atan2(-x, Lp2) + Math.acos(Math.max(-1, Math.min(1, (L2 * L2 + D * D - L3 * L3) / (2 * L2 * D))));
      this.q[i * 3] = qa2;
      this.q[i * 3 + 1] = qt;
      this.q[i * 3 + 2] = qc2;
      const n = LEGS[i], X = _Dog._x, Y = _Dog._y, tq = _Dog._q;
      this.parts[n + "_hip"].quaternion.copy(this.parts[n + "_hip"].userData.rest).multiply(tq.setFromAxisAngle(X, qa2));
      this.parts[n + "_thigh"].quaternion.copy(this.parts[n + "_thigh"].userData.rest).multiply(tq.setFromAxisAngle(Y, qt));
      this.parts[n + "_calf"].quaternion.copy(this.parts[n + "_calf"].userData.rest).multiply(tq.setFromAxisAngle(Y, qc2));
    }
    this.group.updateMatrixWorld(true);
  }
};
Dog._x = new I(1, 0, 0);
Dog._y = new I(0, 1, 0);
Dog._q = new ie();
function ttcOf(ox, oz, vx, vz, R) {
  const c = ox * ox + oz * oz - R * R;
  if (c <= 0) return 0;
  const a = vx * vx + vz * vz, b = 2 * (ox * vx + oz * vz);
  if (a < 1e-9 || b >= 0) return null;
  const disc = b * b - 4 * a * c;
  if (disc < 0) return null;
  const t = (-b - Math.sqrt(disc)) / (2 * a);
  return t >= 0 && t < 30 ? t : null;
}

// src/sensors.js
var SENSOR = {
  name: "Prophesee EVK4 HD (Sony IMX636), simulated",
  width: 1280,
  height: 720,
  pixelPitchUm: 4.86,
  contrast: 0.25,
  thresholdMismatch: 0.03,
  latencyUs1klux: 220,
  latencyUs5lux: 1e3,
  lowLightCutoffLux: 0.08,
  refractoryUs: 1e3,
  noiseHz: 0.1,
  sceneLux: 400,
  // realism settings calibrated against real EVK4 Go2 recordings (compare_real_sim.py):
  onOffRatio: 1,
  // ON threshold / OFF threshold (default symmetric; 2.0 matched real EVK4 Go2 data, about 37-39 % ON)
  thrNoise: 0,
  // per-event threshold noise (fraction of the threshold), grows in dark pixels (default off; 0.15 in the calibrated setting)
  thrNoiseDarkLux: 50,
  noiseOnShare: 0.7
};
var latSlope = () => Math.log(SENSOR.latencyUs5lux / SENSOR.latencyUs1klux) / Math.log(1e3 / 5);
var HALF = new Float32Array(65536);
for (let i = 0; i < 65536; i++) HALF[i] = ru.fromHalfFloat(i);
var KEY = 4194304;
var EventCam = class {
  constructor(renderer2, W, H, seed) {
    this.r = renderer2;
    this.W = W;
    this.H = H;
    this.N = W * H;
    this.seed = seed;
    this.rng = rng(seed);
    this.rt = new rn(W, H, { type: HalfFloatType, format: RGBAFormat, samples: 4, depthBuffer: true, colorSpace: LinearSRGBColorSpace });
    const N = this.N;
    this.buf = new Uint16Array(N * 4);
    this.prev = new Uint16Array(N * 4);
    this.settled = new Uint8Array(N);
    this.Lf = new Float32Array(N);
    this.ref = new Float32Array(N);
    this.lum = new Float32Array(N);
    this.cOn = new Float32Array(N);
    this.cOff = new Float32Array(N);
    this.lastT = new Float64Array(N).fill(-1e9);
    this.tOn = new Float32Array(N).fill(-1e9);
    this.tOff = new Float32Array(N).fill(-1e9);
    this.keys = new Float64Array(65536);
    this.nEv = 0;
    this.init = false;
    this.total = 0;
    this.rateEma = 0;
    this.lp = new Float32Array(1152);
    this.setThreshold(SENSOR.contrast);
  }
  dispose() {
    this.rt.dispose();
  }
  setThreshold(c) {
    const m = SENSOR.thresholdMismatch, g = rng(this.seed ^ 1540483477), base = Math.log(1 + c), r = Math.sqrt(Math.max(0.2, SENSOR.onOffRatio));
    for (let i = 0; i < this.N; i++) {
      this.cOn[i] = base * r * Math.max(0.5, 1 + m * g.gauss());
      this.cOff[i] = base / r * Math.max(0.5, 1 + m * g.gauss());
    }
    this.settled.fill(0);
  }
  reset() {
    this.init = false;
    this.lastT.fill(-1e9);
    this.tOn.fill(-1e9);
    this.tOff.fill(-1e9);
    this.total = 0;
    this.settled.fill(0);
  }
  render(scene, cam) {
    const r = this.r;
    r.setRenderTarget(this.rt);
    r.render(scene, cam);
    r.setRenderTarget(null);
    r.readRenderTargetPixels(this.rt, 0, 0, this.W, this.H, this.buf);
  }
  push(k) {
    if (this.nEv >= this.keys.length) {
      const n = new Float64Array(this.keys.length * 2);
      n.set(this.keys);
      this.keys = n;
    }
    this.keys[this.nEv++] = k;
  }
  // Advance the pixel model over [t, t+dt]; returns the number of events, sorted in this.keys.
  step(t, dt) {
    const { W, H, N, buf, prev, settled, Lf: Lf2, ref, lastT, lum, cOn, cOff, tOn, tOff, lp: lp2 } = this;
    const lux = SENSOR.sceneLux, cut = SENSOR.lowLightCutoffLux, tau1k = SENSOR.latencyUs1klux * 1e-6, refr = SENSOR.refractoryUs * 1e-6, l1k = Math.log(1e3), us2 = dt * 1e6, rand = this.rng, slope = latSlope(), tn = SENSOR.thrNoise, tnd = SENSOR.thrNoiseDarkLux;
    this.nEv = 0;
    if (!this.init) {
      for (let y = 0; y < H; y++) {
        const row = (H - 1 - y) * W * 4;
        for (let x = 0; x < W; x++) {
          const o = row + x * 4, i = y * W + x;
          const L = 0.2126 * HALF[buf[o]] + 0.7152 * HALF[buf[o + 1]] + 0.0722 * HALF[buf[o + 2]];
          lum[i] = L;
          Lf2[i] = ref[i] = Math.log(L * lux + cut);
        }
      }
      prev.set(buf);
      this.init = true;
      return 0;
    }
    for (let k = 0; k < 1152; k++) {
      const tau = tau1k * Math.exp(-slope * ((k + 0.5) / 64 - 4 - l1k));
      lp2[k] = dt / (dt + tau);
    }
    for (let y = 0; y < H; y++) {
      const row = (H - 1 - y) * W * 4;
      for (let x = 0; x < W; x++) {
        const o = row + x * 4, i = y * W + x;
        if (settled[i] && buf[o] === prev[o] && buf[o + 1] === prev[o + 1] && buf[o + 2] === prev[o + 2]) continue;
        const L = 0.2126 * HALF[buf[o]] + 0.7152 * HALF[buf[o + 1]] + 0.0722 * HALF[buf[o + 2]];
        lum[i] = L;
        const lg2 = Math.log(L * lux + cut);
        let b = (lg2 + 4) * 64 | 0;
        b = b < 0 ? 0 : b > 1151 ? 1151 : b;
        const f02 = Lf2[i], f1 = f02 + (lg2 - f02) * lp2[b];
        Lf2[i] = f1;
        const d = f1 - ref[i];
        if (d >= cOn[i]) {
          const c = cOn[i];
          let n2 = Math.floor(d / c);
          if (n2 > 12) n2 = 12;
          const span = f1 - f02, start = ref[i] - f02;
          for (let k = 1; k <= n2; k++) {
            let a = span > 1e-9 ? (start + k * c) / span : 1;
            a = a < 0 ? 0 : a > 1 ? 1 : a;
            const te = t + a * dt;
            if (te - lastT[i] >= refr) {
              lastT[i] = te;
              tOn[i] = te;
              this.push(Math.min(us2 - 1, Math.floor(a * us2)) * KEY + (y << 12 | x << 1 | 1));
            }
          }
          ref[i] += n2 * c;
          if (f1 - ref[i] >= c) ref[i] = f1;
          if (tn > 0) {
            const E = L * lux + cut, k = Math.min(4, Math.max(1, Math.sqrt(tnd / E)));
            ref[i] += tn * k * c * rand.gauss();
          }
        } else if (-d >= cOff[i]) {
          const c = cOff[i];
          let n2 = Math.floor(-d / c);
          if (n2 > 12) n2 = 12;
          const span = f02 - f1, start = f02 - ref[i];
          for (let k = 1; k <= n2; k++) {
            let a = span > 1e-9 ? (k * c - start) / span : 1;
            a = a < 0 ? 0 : a > 1 ? 1 : a;
            const te = t + a * dt;
            if (te - lastT[i] >= refr) {
              lastT[i] = te;
              tOff[i] = te;
              this.push(Math.min(us2 - 1, Math.floor(a * us2)) * KEY + (y << 12 | x << 1));
            }
          }
          ref[i] -= n2 * c;
          if (ref[i] - f1 >= c) ref[i] = f1;
          if (tn > 0) {
            const E = L * lux + cut, k = Math.min(4, Math.max(1, Math.sqrt(tnd / E)));
            ref[i] += tn * k * c * rand.gauss();
          }
        }
        settled[i] = Math.abs(lg2 - f1) < 1e-4 ? 1 : 0;
      }
    }
    prev.set(buf);
    const exp = SENSOR.noiseHz * N * dt * 2;
    let n = Math.floor(exp) + (rand() < exp - Math.floor(exp) ? 1 : 0);
    while (n-- > 0) {
      const i = rand() * N | 0, E = lum[i] * lux + cut;
      let w = Math.sqrt(10 / E);
      w = w < 0.25 ? 0.25 : w > 2 ? 2 : w;
      if (rand() * 2 > w) continue;
      const a = rand(), te = t + a * dt;
      if (te - lastT[i] < refr) continue;
      const p = rand() < SENSOR.noiseOnShare ? 1 : 0;
      lastT[i] = te;
      (p ? tOn : tOff)[i] = te;
      ref[i] = Lf2[i];
      this.push(Math.floor(a * us2) * KEY + ((i / W | 0) << 12 | i % W << 1 | p));
    }
    const cnt = this.nEv;
    this.keys.subarray(0, cnt).sort();
    this.total += cnt;
    this.rateEma += (cnt / dt - this.rateEma) * Math.min(1, dt * 4);
    return cnt;
  }
  // Count this step's events per instance id of a (smaller) label map: inst is Uint8Array(LW*LH), scale = W / LW.
  countByInstance(inst, LW, scale, counts) {
    counts.fill(0);
    const keys = this.keys, n = this.nEv;
    for (let i = 0; i < n; i++) {
      const k = keys[i], low = k % KEY, y = low >> 12, x = low >> 1 & 2047;
      counts[inst[(y / scale | 0) * LW + (x / scale | 0)]]++;
    }
    return counts;
  }
  // Paint the events of the last `win` seconds into an ImageData of size (W/s, H/s).
  draw(img, t, win, s18) {
    const d = img.data, { W, tOn, tOff } = this, lim = t - win, w = W / s18, h = this.H / s18;
    for (let y = 0, o = 0; y < h; y++) for (let x = 0; x < w; x++, o += 4) {
      let on2 = -1e9, off = -1e9;
      for (let j = 0; j < s18; j++) {
        const r = (y * s18 + j) * W + x * s18;
        for (let k = 0; k < s18; k++) {
          if (tOn[r + k] > on2) on2 = tOn[r + k];
          if (tOff[r + k] > off) off = tOff[r + k];
        }
      }
      if (on2 > lim && on2 >= off) {
        d[o] = 0;
        d[o + 1] = 235;
        d[o + 2] = 0;
      } else if (off > lim) {
        d[o] = 235;
        d[o + 1] = 0;
        d[o + 2] = 0;
      } else {
        d[o] = 0;
        d[o + 1] = 0;
        d[o + 2] = 0;
      }
      d[o + 3] = 255;
    }
  }
};
var LUM = [0.2126, 0.7152, 0.0722];
var GAMMA = new Uint8ClampedArray(4097);
for (let i = 0; i <= 4096; i++) {
  const v = i / 4096;
  GAMMA[i] = Math.round(255 * (v <= 31308e-7 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055));
}
var RGB = { fps: 30, maxGain: 16, readNoiseE: 3, fullWellE: 1e4, readoutMs: 8, k: 0.75, target: 0.2, minExpUs: 50 };
var RGBCam = class {
  constructor(ev, seed) {
    this.ev = ev;
    this.W = ev.W;
    this.H = ev.H;
    this.N = ev.N;
    this.rng = rng(seed);
    this.acc = new Float32Array(this.N * 3);
    this.n = 0;
    this.img = new Uint8ClampedArray(this.N * 4);
    this.val = new Float32Array(this.N);
    this.e = new Float32Array(this.N);
    this.exp = 4e-3;
    this.gain = 1;
    this.meanE = 60;
    this.frame = -1;
    this.tStart = 0;
    this.open = false;
    this.ready = null;
    this.count = 0;
  }
  reset() {
    this.frame = -1;
    this.open = false;
    this.n = 0;
    this.acc.fill(0);
  }
  // Called after the event camera rendered the scene at time te (end of the step). Returns a finished frame or null.
  step(te, lux) {
    const period = 1 / RGB.fps;
    let out = null;
    if (!this.open) {
      const k = Math.floor(te / period + 1e-9);
      if (k > this.frame) {
        this.frame = k;
        this.tStart = k * period;
        this.open = true;
        this.n = 0;
        this.acc.fill(0);
        this.plan(lux);
      }
    }
    if (this.open) {
      if (te <= this.tStart + this.exp + 1e-9 || this.n === 0) this.add(lux);
      if (te >= this.tStart + this.exp - 1e-9) {
        out = this.finish(lux);
        this.open = false;
      }
    }
    return out;
  }
  plan() {
    const maxExp = 0.9 / RGB.fps, need = RGB.target / (RGB.k * Math.max(1e-4, this.meanE));
    const exp = Math.min(maxExp, Math.max(RGB.minExpUs * 1e-6, need));
    const gain = Math.min(RGB.maxGain, Math.max(1, need / exp));
    this.exp += (exp - this.exp) * 0.5;
    this.gain += (gain - this.gain) * 0.5;
  }
  add(lux) {
    const b = this.ev.buf, acc = this.acc, W = this.W, H = this.H;
    for (let y = 0; y < H; y++) {
      const row = (H - 1 - y) * W * 4;
      for (let x = 0; x < W; x++) {
        const o = row + x * 4, i = (y * W + x) * 3;
        acc[i] += HALF[b[o]] * lux;
        acc[i + 1] += HALF[b[o + 1]] * lux;
        acc[i + 2] += HALF[b[o + 2]] * lux;
      }
    }
    this.n++;
  }
  finish(lux) {
    const { acc, img, val, e, N } = this, n = Math.max(1, this.n), g = this.rng, FW = RGB.fullWellE, rn2 = RGB.readNoiseE, toE = this.exp * RGB.k * FW / n;
    let sum = 0;
    for (let i = 0; i < N; i++) {
      let lum = 0;
      for (let c = 0; c < 3; c++) {
        const el2 = acc[i * 3 + c] * toE;
        let q = el2 + Math.sqrt(Math.max(el2, 0)) * g.gauss() + rn2 * g.gauss();
        q = q > FW ? FW : q < 0 ? 0 : q;
        let v = q / FW * this.gain;
        v = v > 1 ? 1 : v;
        lum += LUM[c] * v;
        img[i * 4 + c] = GAMMA[v * 4096 | 0];
      }
      img[i * 4 + 3] = 255;
      val[i] = lum;
      e[i] = (0.2126 * acc[i * 3] + 0.7152 * acc[i * 3 + 1] + 0.0722 * acc[i * 3 + 2]) * toE;
      sum += (acc[i * 3] + acc[i * 3 + 1] + acc[i * 3 + 2]) / (3 * n);
    }
    this.meanE = sum / N;
    this.count++;
    return { index: this.frame, t_start: this.tStart, t_end: this.tStart + this.exp, t_available: this.tStart + this.exp + RGB.readoutMs / 1e3, exposure_ms: this.exp * 1e3, gain: this.gain, samples: this.n };
  }
};
var LV = `
#include <common>
#include <skinning_pars_vertex>
varying float vZ;
void main(){
  #include <skinbase_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  #include <project_vertex>
  vZ = -mvPosition.z;
}`;
var LF = "uniform vec2 uId; varying float vZ; void main(){ gl_FragColor = vec4(vZ, uId.x, uId.y, 1.0); }";
var LabelRenderer = class {
  constructor(renderer2, scene, W, H) {
    this.r = renderer2;
    this.scene = scene;
    this.W = W;
    this.H = H;
    this.N = W * H;
    this.rt = new rn(W, H, { type: FloatType, format: RGBAFormat, minFilter: NearestFilter, magFilter: NearestFilter });
    this.raw = new Float32Array(this.N * 4);
    this.meshes = [];
    this.mats = /* @__PURE__ */ new Map();
    this.depth = new Float32Array(this.N);
    this.cls = new Uint8Array(this.N);
    this.inst = new Uint8Array(this.N);
  }
  dispose() {
    this.rt.dispose();
  }
  mat(c, i) {
    const k = c * 256 + i;
    let m = this.mats.get(k);
    if (!m) {
      m = new on({ vertexShader: LV, fragmentShader: LF, uniforms: { uId: { value: new At(c, i) } }, side: DoubleSide });
      this.mats.set(k, m);
    }
    return m;
  }
  collect() {
    this.meshes.length = 0;
    this.scene.traverse((o) => {
      if (!o.isMesh) return;
      let c = 0, i = 0, p = o;
      while (p) {
        if (p.userData.label) {
          c = p.userData.label.cls;
          i = p.userData.label.inst;
          break;
        }
        if (p.userData.stuff !== void 0) {
          c = p.userData.stuff;
          break;
        }
        p = p.parent;
      }
      this.meshes.push({ o, orig: o.material, lm: this.mat(c, i) });
    });
  }
  render(cam) {
    const r = this.r, ms2 = this.meshes;
    for (const m of ms2) m.o.material = m.lm;
    const bg2 = this.scene.background;
    this.scene.background = null;
    const cc = r.getClearColor(new bt()), ca2 = r.getClearAlpha();
    r.setClearColor(0, 0);
    r.setRenderTarget(this.rt);
    r.render(this.scene, cam);
    r.setRenderTarget(null);
    r.setClearColor(cc, ca2);
    this.scene.background = bg2;
    for (const m of ms2) m.o.material = m.orig;
    r.readRenderTargetPixels(this.rt, 0, 0, this.W, this.H, this.raw);
    const { W, H, raw, depth, cls, inst } = this;
    for (let y = 0; y < H; y++) {
      const row = (H - 1 - y) * W * 4;
      for (let x = 0; x < W; x++) {
        const o = row + x * 4, i = y * W + x;
        depth[i] = raw[o];
        cls[i] = raw[o + 1] + 0.5;
        inst[i] = raw[o + 2] + 0.5;
      }
    }
  }
  // visible boxes per instance: {inst: {cls,x0,y0,x1,y1,pixels,depth}}
  boxes(minPix = 25) {
    const m = /* @__PURE__ */ new Map(), { W, N, cls, inst, depth } = this;
    for (let i = 0; i < N; i++) {
      const id2 = inst[i];
      if (!id2) continue;
      const x = i % W, y = i / W | 0;
      let b = m.get(id2);
      if (!b) {
        b = { inst: id2, cls: cls[i], x0: x, y0: y, x1: x, y1: y, n: 0, z: 0 };
        m.set(id2, b);
      }
      if (x < b.x0) b.x0 = x;
      if (x > b.x1) b.x1 = x;
      if (y < b.y0) b.y0 = y;
      if (y > b.y1) b.y1 = y;
      b.n++;
      b.z += depth[i];
    }
    const out = [];
    for (const b of m.values()) if (b.n >= minPix) out.push({ inst: b.inst, cls: b.cls, box: [b.x0, b.y0, b.x1 + 1, b.y1 + 1], pixels: b.n, depth: +(b.z / b.n).toFixed(3) });
    return out;
  }
};
var SensorCam = class _SensorCam {
  constructor(name, renderer2, W, H, hfovDeg, seed) {
    this.name = name;
    this.W = W;
    this.H = H;
    this.hfov = hfovDeg;
    const vfov = 2 * Math.atan(Math.tan(hfovDeg * Math.PI / 360) * H / W) * 180 / Math.PI;
    this.cam = new xe(vfov, W / H, 0.05, 40);
    this.fx = W / 2 / Math.tan(hfovDeg * Math.PI / 360);
    this.fy = this.fx;
    this.cx = W / 2;
    this.cy = H / 2;
    this.ev = new EventCam(renderer2, W, H, seed);
    this.img = null;
    this.boxes = [];
  }
  project(v, out) {
    const p = _SensorCam._v.copy(v).applyMatrix4(this.cam.matrixWorldInverse);
    const z = -p.z;
    out[0] = this.cx + this.fx * p.x / z;
    out[1] = this.cy - this.fy * p.y / z;
    out[2] = z;
    return out;
  }
  pose() {
    const e = this.cam.matrixWorld.elements;
    return Array.from(e).map((v) => +v.toFixed(5));
  }
  describe() {
    const d = { name: this.name, kind: this.kind || "event", sensor: SENSOR.name, width: this.W, height: this.H, hfov_deg: this.hfov, fx: this.fx, fy: this.fy, cx: this.cx, cy: this.cy, fixed: !!this.fixed, mount: this.mountLabel || "" };
    if (this.fixed) d.matrix_world = this.pose();
    else {
      d.on_robot = 0;
      d.matrix_in_robot_body = Array.from(this.cam.matrix.clone().premultiply(this.cam.parent.matrix).elements).map((v) => +v.toFixed(5));
    }
    if (this.stereo) Object.assign(d, this.stereo);
    return d;
  }
};
SensorCam._v = new I();

// src/safety.js
var SAFETY = {
  evWindowMs: 10,
  evProcMs: 5,
  rgbProcMs: 30,
  minEvents: 60,
  minVisPx: 400,
  maxBlurPx: 12,
  minSNR: 5,
  minVal: 0.03,
  maxVal: 0.97,
  contactMargin: 0.1,
  episodeGap: 0.3,
  slowSpeed: 0.3
};
var CHEST = 17;
var SafetyMonitor = class {
  constructor(sim2, dog, cam, rgb, label, scale) {
    this.sim = sim2;
    this.dog = dog;
    this.cam = cam;
    this.rgb = rgb;
    this.lab = label;
    this.scale = scale;
    this.LW = label.W;
    this.pxScale = cam.W * cam.H / (640 * 360);
    this.evStep = new Int32Array(256);
    this.visStep = new Int32Array(256);
    this.ring = [];
    this.evWin = new Int32Array(256);
    this.state = /* @__PURE__ */ new Map();
    this.episodes = /* @__PURE__ */ new Map();
    this.done = [];
    this.v = new I();
    this.uv = [0, 0, 0];
    this.stats = { episodes: 0, latEv: [], latRgb: [], missEv: 0, missRgb: 0, violEvT: 0, violRgbT: 0, closeT: 0 };
  }
  // reaction time of each pipeline (seconds): sensing + data available + processing
  reaction() {
    const lux = SENSOR.sceneLux, slope = Math.log(SENSOR.latencyUs5lux / SENSOR.latencyUs1klux) / Math.log(1e3 / 5);
    const pix = SENSOR.latencyUs1klux * Math.pow(1e3 / Math.max(lux, 0.5), slope) * 1e-6;
    const ev = pix + SAFETY.evWindowMs / 1e3 + SAFETY.evProcMs / 1e3;
    const rgb = 1 / RGB.fps + this.rgb.exp + RGB.readoutMs / 1e3 + SAFETY.rgbProcMs / 1e3;
    return { ev, rgb, pixelLatency: pix };
  }
  // Called once per simulation step after the sensors have been stepped.
  step(dt) {
    const sim2 = this.sim, dog = this.dog, cam = this.cam, t = sim2.t;
    cam.cam.updateMatrixWorld(true);
    cam.cam.matrixWorldInverse.copy(cam.cam.matrixWorld).invert();
    this.lab.render(cam.cam);
    const inst = this.lab.inst, vis = this.visStep;
    vis.fill(0);
    for (let i = 0; i < inst.length; i++) vis[inst[i]]++;
    cam.ev.countByInstance(inst, this.LW, this.scale, this.evStep);
    const nWin = Math.max(1, Math.round(SAFETY.evWindowMs / 1e3 / dt));
    this.ring.push(Int32Array.from(this.evStep));
    for (let i = 0; i < 256; i++) this.evWin[i] += this.evStep[i];
    while (this.ring.length > nWin) {
      const old = this.ring.shift();
      for (let i = 0; i < 256; i++) this.evWin[i] -= old[i];
    }
    const R = this.reaction(), a = sim2.cfg.decel, s22 = this.scale * this.scale, minEv = SAFETY.minEvents * this.pxScale, minVis = SAFETY.minVisPx * this.pxScale;
    for (const p of sim2.people) {
      let st = this.state.get(p.id);
      if (!st) {
        st = { prevUV: null };
        this.state.set(p.id, st);
      }
      const ox = p.x - dog.x, oz = p.z - dog.z, d = Math.hypot(ox, oz), surf = capsuleGap(dog.x, dog.z, dog.yaw, p.x, p.z);
      const rvx = p.vx - dog.vx, rvz = p.vz - dog.vz, ttc = p.role === "bed_patient" ? null : ttcCapsule(dog, p);
      const ux2 = ox / (d || 1), uz = oz / (d || 1), vh2 = Math.max(0, -(p.vx * ux2 + p.vz * uz)), vr2 = Math.max(0, dog.vx * ux2 + dog.vz * uz);
      const sep = (T) => vh2 * (T + vr2 / a) + vr2 * T + vr2 * vr2 / (2 * a) + SAFETY.contactMargin;
      cam.project(this.v.fromArray(p.joints, CHEST * 3), this.uv);
      const u = this.uv[0], vv = this.uv[1], z = this.uv[2];
      const inFov = z > 0.05 && u >= 0 && u < cam.W && vv >= 0 && vv < cam.H;
      let spd = 0;
      if (st.prevUV && inFov && st.prevUV[2] > 0.05) spd = Math.hypot(u - st.prevUV[0], vv - st.prevUV[1]) / dt;
      st.prevUV = [u, vv, z];
      st.imgSpeed = st.imgSpeed === void 0 ? spd : st.imgSpeed + (spd - st.imgSpeed) * 0.3;
      Object.assign(st, { d, surf, ttc, vh: vh2, vr: vr2, inFov, visPx: vis[p.inst] * s22, ev: this.evWin[p.inst], sepEv: sep(R.ev), sepRgb: sep(R.rgb), closing: -(rvx * ux2 + rvz * uz) });
      st.violEv = p.role !== "bed_patient" && surf < st.sepEv;
      st.violRgb = p.role !== "bed_patient" && surf < st.sepRgb;
      st.zone = surf < sim2.cfg.stopDist ? "stop" : surf < sim2.cfg.slowDist ? "slow" : "clear";
      if (p.role !== "bed_patient" && surf < 3) {
        this.stats.closeT += dt;
        if (st.violEv) this.stats.violEvT += dt;
        if (st.violRgb) this.stats.violRgbT += dt;
      }
      const visible = st.visPx >= minVis;
      let ep2 = this.episodes.get(p.id);
      if (visible) {
        if (!ep2) {
          ep2 = { type: "detection", camera: cam.name, person: p.id, role: p.role, action_at_visible: p.label, t_visible: t, distance_at_visible: +d.toFixed(2), ttc_at_visible: ttc === null ? null : +ttc.toFixed(2), robot_speed: +dog.speed.toFixed(2), lux: SENSOR.sceneLux, t_event: null, t_rgb: null, last: t, max_visible_px: 0 };
          this.episodes.set(p.id, ep2);
        }
        ep2.last = t;
        ep2.max_visible_px = Math.max(ep2.max_visible_px, Math.round(st.visPx));
        if (ep2.t_event === null && st.ev >= minEv) {
          ep2.t_event = t + SAFETY.evProcMs / 1e3;
          ep2.events_at_detection = st.ev;
          ep2.distance_at_event = +d.toFixed(2);
        }
      } else if (ep2 && t - ep2.last > SAFETY.episodeGap) this.closeEpisode(p.id, ep2);
    }
  }
  // Called when the RGB camera finishes a frame (with the label map of the same step).
  rgbFrame(f) {
    const sim2 = this.sim, inst = this.lab.inst, LW = this.LW, LH = this.lab.H, sc2 = this.scale, W = this.cam.W, val = this.rgb.val, el2 = this.rgb.e;
    const n = new Int32Array(256), sv = new Float64Array(256), se2 = new Float64Array(256);
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) {
      const id2 = inst[y * LW + x];
      if (!id2) continue;
      const i = (y * sc2 + (sc2 >> 1)) * W + x * sc2 + (sc2 >> 1);
      n[id2]++;
      sv[id2] += val[i];
      se2[id2] += el2[i];
    }
    const minVis = SAFETY.minVisPx * this.pxScale, maxBlur = SAFETY.maxBlurPx * Math.sqrt(this.pxScale);
    for (const p of sim2.people) {
      const st = this.state.get(p.id);
      if (!st) continue;
      const k = n[p.inst], mean = k ? sv[p.inst] / k : 0, e = k ? se2[p.inst] / k : 0, snr = e > 0 ? e / Math.sqrt(e + RGB.readNoiseE ** 2) : 0;
      const blur = (st.imgSpeed || 0) * f.exposure_ms / 1e3, visPx = k * sc2 * sc2;
      const ok = visPx >= minVis && blur <= maxBlur && mean >= SAFETY.minVal && mean <= SAFETY.maxVal && snr >= SAFETY.minSNR;
      st.rgb = {
        frame: f.index,
        visible_px: visPx,
        mean: +mean.toFixed(3),
        snr: +snr.toFixed(1),
        blur_px: +blur.toFixed(1),
        detectable: ok,
        why: ok ? "ok" : visPx < minVis ? "not_visible" : blur > maxBlur ? "motion_blur" : mean < SAFETY.minVal ? "underexposed" : mean > SAFETY.maxVal ? "saturated" : "noise"
      };
      const ep2 = this.episodes.get(p.id);
      if (ep2 && ok && ep2.t_rgb === null) {
        ep2.t_rgb = f.t_available + SAFETY.rgbProcMs / 1e3;
        ep2.rgb_frame = f.index;
        ep2.distance_at_rgb = +st.d.toFixed(2);
      }
      if (ep2 && !ok && visPx >= minVis) ep2["rgb_fail_" + st.rgb.why] = (ep2["rgb_fail_" + st.rgb.why] || 0) + 1;
    }
  }
  closeEpisode(id2, ep2) {
    this.episodes.delete(id2);
    const dur = ep2.last - ep2.t_visible;
    if (dur < 0.1) return;
    const out = { ...ep2, t_end: ep2.last, duration: +dur.toFixed(3) };
    delete out.last;
    out.latency_event = ep2.t_event === null ? null : +(ep2.t_event - ep2.t_visible).toFixed(4);
    out.latency_rgb = ep2.t_rgb === null ? null : +(ep2.t_rgb - ep2.t_visible).toFixed(4);
    out.missed_by_event = ep2.t_event === null;
    out.missed_by_rgb = ep2.t_rgb === null;
    this.sim.appEvents.push(out);
    this.done.push(out);
    const S = this.stats;
    S.episodes++;
    if (out.latency_event !== null) S.latEv.push(out.latency_event);
    else S.missEv++;
    if (out.latency_rgb !== null) S.latRgb.push(out.latency_rgb);
    else S.missRgb++;
  }
  flush() {
    for (const [id2, ep2] of [...this.episodes]) this.closeEpisode(id2, ep2);
  }
  // per-person safety record for a label frame
  record() {
    const R = this.reaction(), out = { robot: this.dog.id, camera: this.cam.name, lux: SENSOR.sceneLux, reaction_event_ms: +(R.ev * 1e3).toFixed(2), reaction_rgb_ms: +(R.rgb * 1e3).toFixed(2), robot_speed: +this.dog.speed.toFixed(3), speed_limit: +this.dog.limit.toFixed(2), limit_reason: this.dog.limitReason, people: [] };
    for (const p of this.sim.people) {
      const s18 = this.state.get(p.id);
      if (!s18) continue;
      out.people.push({
        id: p.id,
        role: p.role,
        distance: +s18.d.toFixed(3),
        surface_distance: +s18.surf.toFixed(3),
        ttc: s18.ttc === null ? null : +s18.ttc.toFixed(3),
        closing_speed: +s18.closing.toFixed(3),
        in_fov: s18.inFov,
        visible_px: Math.round(s18.visPx),
        events_window: s18.ev,
        image_speed_px_s: +(s18.imgSpeed || 0).toFixed(1),
        rgb: s18.rgb || null,
        sep_event: +s18.sepEv.toFixed(3),
        sep_rgb: +s18.sepRgb.toFixed(3),
        violation_event: s18.violEv,
        violation_rgb: s18.violRgb,
        zone: s18.zone
      });
    }
    return out;
  }
  summary() {
    const S = this.stats, med = (a) => {
      if (!a.length) return null;
      const b = a.slice().sort((x, y) => x - y);
      return b[b.length >> 1];
    };
    return {
      episodes: S.episodes,
      median_latency_event_ms: med(S.latEv) === null ? null : med(S.latEv) * 1e3,
      median_latency_rgb_ms: med(S.latRgb) === null ? null : med(S.latRgb) * 1e3,
      missed_event: S.missEv,
      missed_rgb: S.missRgb,
      violation_share_event: S.closeT ? S.violEvT / S.closeT : 0,
      violation_share_rgb: S.closeT ? S.violRgbT / S.closeT : 0
    };
  }
};

// src/recorder.js
var Recorder = class {
  constructor(sim2, ui3) {
    this.sim = sim2;
    this.ui = ui3;
    this.active = false;
    this.queue = Promise.resolve();
    this.pending = 0;
    this.server = false;
  }
  async probe() {
    try {
      const r = await fetch("api/ping", { cache: "no-store" });
      this.server = r.ok && (await r.text()).includes("evact");
    } catch {
      this.server = false;
    }
    return this.server;
  }
  send(file, data) {
    const body = data instanceof Uint8Array ? data : new TextEncoder().encode(data);
    this.pending += body.length;
    this.queue = this.queue.then(() => fetch(`api/append/${this.session}/${file}`, { method: "POST", body })).then((r) => {
      this.pending -= body.length;
      if (!r.ok) throw new Error("write failed");
    }).catch((e) => {
      this.error = e.message;
    });
  }
  sendJPEG(file, img, W, H) {
    const cv = this.cv || (this.cv = document.createElement("canvas"));
    if (cv.width !== W) {
      cv.width = W;
      cv.height = H;
    }
    cv.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(img), W, H), 0, 0);
    const blob = new Promise((res) => cv.toBlob(res, "image/jpeg", 0.92)).then((b) => b.arrayBuffer());
    this.pending += W * H;
    this.queue = this.queue.then(() => blob).then((buf) => fetch(`api/append/${this.session}/${file}`, { method: "POST", body: new Uint8Array(buf) })).then((r) => {
      this.pending -= W * H;
      if (!r.ok) throw new Error("write failed");
    }).catch((e) => {
      this.error = e.message;
    });
  }
  sendGz(file, data) {
    const gz = new Response(new Blob([data]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
    this.pending += data.length;
    this.queue = this.queue.then(() => gz).then((buf) => fetch(`api/append/${this.session}/${file}`, { method: "POST", body: new Uint8Array(buf) })).then((r) => {
      this.pending -= data.length;
      if (!r.ok) throw new Error("write failed");
    }).catch((e) => {
      this.error = e.message;
    });
  }
  start({ duration, gt, maskEvery, rgb, windows, maskScale = 1, maskCams = null, evCams = null, meta }) {
    this.evCams = evCams;
    this.windows = windows;
    this.maskScale = Math.max(1, maskScale | 0);
    this.maskCams = maskCams;
    const sim2 = this.sim, d = /* @__PURE__ */ new Date(), pad = (n) => String(n).padStart(2, "0");
    this.session = `evhosp_${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}_seed${sim2.cfg.seed}_${sim2.cfg.lighting}`;
    this.t0 = sim2.t;
    this.duration = duration;
    this.gt = gt;
    this.maskEvery = maskEvery;
    this.rgb = rgb;
    this.error = null;
    this.frames = 0;
    this.nEvents = 0;
    this.nRgb = 0;
    this.nGt = 0;
    this.ev = sim2.cams.map(() => ({ buf: new Uint8Array(1 << 20), n: 0 }));
    this.imu = sim2.dogs.map(() => ({ buf: new Float32Array(7 * 4096), n: 0 }));
    this.firstInterval = sim2.intervals.length;
    this.firstEvent = sim2.appEvents.length;
    this.send("meta.json", JSON.stringify({
      format: "evhosp-1",
      session: this.session,
      t0: this.t0,
      dt: sim2.dt,
      label_hz: sim2.cfg.labelHz,
      width: sim2.W,
      height: sim2.H,
      config: sim2.cfg,
      gt: !!gt,
      mask_every_n_label_frames: maskEvery,
      mask_scale: this.maskScale,
      mask_width: Math.floor(sim2.W / this.maskScale),
      mask_height: Math.floor(sim2.H / this.maskScale),
      mask_cameras: maskCams || sim2.cams.map((c) => c.name),
      event_cameras: evCams || sim2.cams.map((c) => c.name),
      mask_files: "gt_<camera>_<mask_index:06d>.bin.gz",
      cameras: sim2.cams.map((c) => c.describe()),
      rgb_camera: sim2.rgbCam ? sim2.rgbCam.describe() : null,
      event_record: "uint32 t_us, uint16 x, uint16 y | polarity << 15",
      imu_record: "float32 t, ax, ay, az, gx, gy, gz (robot frame: x forward, y left, z up)",
      gt_record: "gzip per mask frame: uint16 depth_mm[MH*MW], uint8 class[MH*MW], uint8 instance[MH*MW] (instance = person id + 1, robot 20+, wheelchair 60+)",
      ...meta
    }));
    this.active = true;
    this.ui.status("Recording\u2026");
  }
  rgbFrame(f, img) {
    if (!this.active || !this.rgb) return;
    const name = `rgb_${String(this.nRgb).padStart(6, "0")}.jpg`;
    this.sendJPEG(name, img, this.sim.W, this.sim.H);
    this.send("rgb_frames.jsonl", JSON.stringify({ ...f, file: name, t_start: +(f.t_start - this.t0).toFixed(6), t_end: +(f.t_end - this.t0).toFixed(6), t_available: +(f.t_available - this.t0).toFixed(6), exposure_ms: +f.exposure_ms.toFixed(3), gain: +f.gain.toFixed(3) }) + "\n");
    this.nRgb++;
  }
  step(doLabels) {
    const sim2 = this.sim, t = sim2.t - this.t0, base = Math.round((t - sim2.dt) * 1e6);
    sim2.cams.forEach((c, k) => {
      if (this.evCams && !this.evCams.includes(c.name)) return;
      const e = this.ev[k], keys = c.ev.keys, n = c.n;
      if (e.n + n * 8 > e.buf.length) {
        this.send(`events_${c.name}.bin`, e.buf.slice(0, e.n));
        e.n = 0;
        if (n * 8 > e.buf.length) e.buf = new Uint8Array(n * 16);
      }
      const dv = new DataView(e.buf.buffer);
      for (let i = 0; i < n; i++) {
        const key = keys[i], tu2 = Math.floor(key / KEY), low = key - tu2 * KEY, y = low >> 12, x = low >> 1 & 2047, p = low & 1;
        dv.setUint32(e.n, base + tu2, true);
        dv.setUint16(e.n + 4, x, true);
        dv.setUint16(e.n + 6, y | p << 15, true);
        e.n += 8;
      }
      this.nEvents += n;
    });
    sim2.dogs.forEach((d, k) => {
      const m = this.imu[k];
      m.buf.set([t, ...d.imu], m.n * 7);
      m.n++;
      if (m.n === 4096) {
        this.send(`imu_dog${d.id}.bin`, new Uint8Array(m.buf.buffer.slice(0)));
        m.n = 0;
      }
    });
    if (doLabels) {
      const N = sim2.W * sim2.H, withMask = this.gt && this.frames % this.maskEvery === 0;
      const idx = this.nGt, sc2 = this.maskScale, MW = Math.floor(sim2.W / sc2), MH = Math.floor(sim2.H / sc2), M = MW * MH;
      const f = sim2.labelFrame(withMask ? (c, L) => {
        if (this.maskCams && !this.maskCams.includes(c.name)) return;
        const out = new Uint8Array(M * 4), dv = new Uint16Array(out.buffer, 0, M);
        for (let y = 0, k = 0; y < MH; y++) {
          const row = (y * sc2 + (sc2 >> 1)) * sim2.W;
          for (let x = 0; x < MW; x++, k++) {
            const i = row + x * sc2 + (sc2 >> 1);
            dv[k] = Math.min(65535, L.depth[i] * 1e3);
            out[M * 2 + k] = L.cls[i];
            out[M * 3 + k] = L.inst[i];
          }
        }
        this.sendGz(`gt_${c.name}_${String(idx).padStart(6, "0")}.bin.gz`, out);
      } : null);
      f.t = +(f.t - this.t0).toFixed(4);
      f.frame = this.frames;
      f.mask_index = withMask ? this.nGt++ : null;
      f.rgb_frames_so_far = this.nRgb;
      this.send("frames.jsonl", JSON.stringify(f) + "\n");
      this.frames++;
      this.ui.status(`Recording ${t.toFixed(1)} of ${this.duration} s \xB7 ${(this.nEvents / 1e6).toFixed(1)} M events \xB7 ${this.nRgb} RGB frames \xB7 ${this.frames} label frames${this.pending > 3e7 ? " \xB7 writing\u2026" : ""}`);
    }
    if (t >= this.duration || this.error) this.stop();
  }
  stop() {
    if (!this.active) return;
    this.active = false;
    const sim2 = this.sim;
    if (sim2.safety) sim2.safety.flush();
    sim2.cams.forEach((c, k) => {
      const e = this.ev[k];
      if (e.n) this.send(`events_${c.name}.bin`, e.buf.slice(0, e.n));
    });
    sim2.dogs.forEach((d, k) => {
      const m = this.imu[k];
      if (m.n) this.send(`imu_dog${d.id}.bin`, new Uint8Array(m.buf.buffer.slice(0, m.n * 28)));
    });
    const rel = (v) => v == null ? v : +(v - this.t0).toFixed(4);
    const ivs = sim2.intervals.slice(this.firstInterval).concat([...sim2.open.values()].map((iv) => ({ ...iv, t_end: sim2.t, open: true }))).map((iv) => ({ ...iv, t_start: Math.max(0, rel(iv.t_start)), t_end: rel(iv.t_end) })).filter((iv) => iv.t_end > 0);
    const keys = ["t", "t_start", "t_down", "t_up", "robot_arrived", "t_pickup", "t_drop", "t_arrived", "t_end", "t_visible", "t_event", "t_rgb", "t_min", "t_contact"];
    const evs = sim2.appEvents.slice(this.firstEvent).map((e) => {
      const o = { ...e };
      for (const k of keys) if (k in o) o[k] = rel(o[k]);
      return o;
    });
    this.send("actions.json", JSON.stringify({ duration: +(sim2.t - this.t0).toFixed(4), intervals: ivs, events: evs, safety_summary: sim2.safety ? sim2.safety.summary() : null }));
    const s18 = this.session, n = this.nEvents;
    const msg = `recordings/${s18} \xB7 ${(n / 1e6).toFixed(1)} M events \xB7 ${this.nRgb} RGB frames \xB7 ${this.frames} label frames`, win = this.windows;
    this.queue.then(async () => {
      if (this.error) {
        this.ui.status(`Recording stopped: ${this.error}`);
        this.ui.done();
        return;
      }
      if (win) {
        this.ui.status(`Saved ${msg} \xB7 building event frames for ${win} ms\u2026`);
        try {
          const r = await (await fetch(`api/finish/${s18}?windows=${encodeURIComponent(win)}`, { method: "POST" })).json();
          this.ui.status(`Saved ${msg} \xB7 ${r.ok ? `event frames for ${win} ms in event_frames/` : "event-frame export failed: " + r.log}`);
        } catch (e) {
          this.ui.status(`Saved ${msg} \xB7 event-frame export failed (${e.message}); run python evtools.py export`);
        }
      } else this.ui.status(`Saved ${msg}`);
      this.ui.done();
    });
  }
};

// src/main.js
var $ = (id2) => document.getElementById(id2);
var Q = new URLSearchParams(location.search);
var canvas = $("view");
var renderer = new no({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
renderer.shadowMap.enabled = !Q.get("noshadow");
renderer.shadowMap.type = PCFSoftShadowMap;
renderer.toneMapping = ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.82;
renderer.outputColorSpace = SRGBColorSpace;
var num = (k, d) => Q.has(k) ? +Q.get(k) : d;
var sim = {
  headless: Q.get("headless") === "1",
  t: 0,
  dt: 5e-3,
  people: [],
  dogs: [],
  cams: [],
  chairs: [],
  reserved: /* @__PURE__ */ new Map(),
  appEvents: [],
  intervals: [],
  open: /* @__PURE__ */ new Map(),
  urgent: [],
  running: true,
  fast: 1,
  counts: {},
  cfg: {
    nurses: num("nurses", 2),
    doctors: num("doctors", 1),
    patients: num("patients", 1),
    visitors: num("visitors", 2),
    wheelchairs: num("wheelchairs", 1),
    bedPatients: num("bed", 3),
    seed: num("seed", 1),
    lighting: Q.get("light") || "day",
    distracted: num("distracted", 0.3),
    falls: num("falls", 0.06),
    fallStage: num("fallstage", 0) > 0,
    confuse: num("confuse", 0.5),
    stageNear: num("stagenear", 3),
    stageFar: num("stagefar", 10),
    hurry: 0.15,
    waveRate: 0.25,
    dogs: num("dogs", 1),
    dogTask: Q.get("task") || "mixed",
    dogSpeed: 0.8,
    safety: Q.get("safety") !== "0",
    dogFall: true,
    guide: true,
    stopDist: 0.35,
    slowDist: 1.2,
    ttcStop: 1,
    decel: 2,
    res: num("res", 2),
    baseline: num("baseline", 0.12),
    stereoHfov: num("hfov", 90),
    stereoPitch: num("tilt", 10),
    camUp: num("camup", 0),
    camFwd: num("camfwd", 0),
    mono: Q.get("mono") || "corridor_east",
    monoHfov: 82,
    rgbFps: 30,
    labelHz: 20,
    win: 0.02,
    safetyOn: true
  },
  dogsRespond() {
    return sim.cfg.dogFall && sim.dogs.length > 0;
  },
  openInterval(p) {
    sim.open.set(p.id, { person: p.id, role: p.role, action: p.label, clip: p.clipName, t_start: +sim.t.toFixed(4), room: roomOf(p.x, p.z), x: +p.x.toFixed(3), z: +p.z.toFixed(3), yaw: +p.yaw.toFixed(3) });
  },
  closeInterval(p) {
    const iv = sim.open.get(p.id);
    if (iv) {
      iv.t_end = +sim.t.toFixed(4);
      if (iv.t_end - iv.t_start > 0.02) {
        sim.intervals.push(iv);
        sim.counts[iv.action] = (sim.counts[iv.action] || 0) + 1;
      }
      sim.open.delete(p.id);
    }
  },
  intervalStart(p) {
    const iv = sim.open.get(p.id);
    return iv ? iv.t_start : 0;
  }
};
window.SIM = sim;
for (const [k, key] of [["onoff", "onOffRatio"], ["thrnoise", "thrNoise"], ["noisehz", "noiseHz"], ["contrast", "contrast"], ["noiseon", "noiseOnShare"]]) if (Q.has(k)) SENSOR[key] = +Q.get(k);
if (Q.has("floor")) FLOOR.detail = +Q.get("floor");
try {
  const gl2 = renderer.getContext(), ext = gl2.getExtension("WEBGL_debug_renderer_info");
  sim.gpu = ext ? gl2.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl2.getParameter(gl2.RENDERER);
} catch {
  sim.gpu = "unknown";
}
var world;
var labels;
var labSmall;
var orbit;
var viewCam;
var recorder;
var followIdx = 0;
var lastRgb = null;
var tmpV = new I();
var uv = [0, 0, 0];
var CAM_TITLE = { ev_left: "Stereo event camera, left (robot)", ev_right: "Stereo event camera, right (robot)", ev_mono: "Single event camera", rgb: "RGB camera (robot, aligned with left)" };
function setMsg(m, f) {
  $("loadMsg").textContent = m;
  if (f !== void 0) $("loadBar").style.width = Math.round(f * 100) + "%";
}
async function build() {
  setMsg("Loading motion clips", 0.05);
  if (!sim.lib) sim.lib = new ClipLib(await (await fetch("assets/clips.json")).json());
  sim.rand = rng(sim.cfg.seed * 7919 + 13);
  sim.noise = rng(sim.cfg.seed * 104729 + 7).gauss;
  sim.t = 0;
  sim.reserved.clear();
  sim.appEvents.length = 0;
  sim.intervals.length = 0;
  sim.open.clear();
  sim.counts = {};
  sim.urgent = [];
  for (const b of BEDS) delete b.occupant;
  if (world) {
    sim.cams.forEach((c) => c.ev.dispose());
    labels.dispose();
    labSmall.dispose();
  }
  setMsg("Building the ward", 0.1);
  world = new Hospital(renderer);
  sim.world = world;
  world.setLighting(sim.cfg.lighting);
  SENSOR.sceneLux = world.lux;
  for (const k of ["dock", "pickup", "dropStation", "dropTreatment"]) {
    const p = ROBOT[k];
    [p.x, p.z] = world.nearestFree("dog", p.x, p.z);
  }
  setMsg("Loading people", 0.15);
  await HospitalCrowd.create(sim, (i, n) => setMsg(`Loading people (${i} of ${n})`, 0.15 + 0.5 * i / n));
  setMsg("Loading the robot dog", 0.7);
  sim.dogs = [];
  const starts = [[ROBOT.dock.x, ROBOT.dock.z, ROBOT.dock.yaw], [6, 0, -Math.PI / 2]];
  for (let i = 0; i < sim.cfg.dogs; i++) {
    const d = await Dog.load(i, sim);
    d.place(...starts[i]);
    world.scene.add(d.group);
    sim.dogs.push(d);
  }
  const W = SENSOR.width / sim.cfg.res, H = SENSOR.height / sim.cfg.res;
  sim.W = W;
  sim.H = H;
  sim.cams = [];
  const seed = sim.cfg.seed * 31, pitch = sim.cfg.stereoPitch * Math.PI / 180, B = sim.cfg.baseline;
  if (sim.dogs.length) {
    const d = sim.dogs[0];
    d.lenses[0].position.x = B / 2;
    d.lenses[1].position.x = -B / 2;
    for (const [name, sx2] of [["ev_left", 1], ["ev_right", -1]]) {
      const c = new SensorCam(name, renderer, W, H, sim.cfg.stereoHfov, seed + sim.cams.length);
      c.fixed = false;
      c.dog = d;
      c.mountLabel = "robot dog 0 head, stereo " + (sx2 > 0 ? "left" : "right");
      c.cam.position.set(sx2 * B / 2, sim.cfg.camUp, 0.022 + sim.cfg.camFwd);
      c.cam.rotation.set(pitch, Math.PI, 0, "YXZ");
      d.camMount.add(c.cam);
      c.stereo = { stereo_pair: "ev_left/ev_right", baseline_m: B, rectified: true, note: "parallel optical axes, identical intrinsics: disparity_px = fx * baseline / depth" };
      sim.cams.push(c);
    }
  }
  const mono = MOUNTS[sim.cfg.mono];
  if (mono && (!mono.robot || sim.dogs.length)) {
    const c = new SensorCam("ev_mono", renderer, W, H, sim.cfg.monoHfov, seed + 7);
    c.mountLabel = mono.label;
    c.mount = sim.cfg.mono;
    if (mono.robot) {
      c.fixed = false;
      c.dog = sim.dogs[0];
      c.cam.position.set(0, 0.045, 0);
      c.cam.rotation.set(pitch, Math.PI, 0, "YXZ");
      sim.dogs[0].camMount.add(c.cam);
    } else {
      c.fixed = true;
      c.cam.position.fromArray(mono.pos);
      c.cam.lookAt(...mono.look);
      c.cam.updateMatrixWorld(true);
      world.scene.add(c.cam);
      const body = new Lt(new je(0.07, 0.07, 0.1), new Te({ color: 1777444 }));
      body.position.z = 0.07;
      c.cam.add(body);
    }
    sim.cams.push(c);
  }
  for (const c of sim.cams) {
    c.canvas = $({ ev_left: "evL", ev_right: "evR", ev_mono: "evM" }[c.name]);
    c.canvas.width = W;
    c.canvas.height = H;
    c.ctx = c.canvas.getContext("2d");
    c.img = c.ctx.createImageData(W, H);
  }
  for (const id2 of ["evL", "evR", "evM"]) $(id2).closest("figure").style.opacity = sim.cams.some((c) => c.canvas && c.canvas.id === id2) ? 1 : 0.35;
  const left = sim.cams.find((c) => c.name === "ev_left");
  RGB.fps = sim.cfg.rgbFps;
  sim.rgbCam = null;
  sim.safety = null;
  if (left) {
    sim.rgbCam = new RGBCam(left.ev, seed + 99);
    sim.rgbCam.describe = () => ({ name: "rgb", kind: "frame", aligned_with: "ev_left", width: W, height: H, fx: left.fx, fy: left.fy, cx: left.cx, cy: left.cy, hfov_deg: left.hfov, fps: RGB.fps, shutter: "global", exposure: "auto (longest exposure first, then gain)", max_exposure_ms: 900 / RGB.fps, max_gain: RGB.maxGain, full_well_e: RGB.fullWellE, read_noise_e: RGB.readNoiseE, readout_ms: RGB.readoutMs, file_pattern: "rgb_%06d.jpg", index: "rgb_frames.jsonl" });
    $("rgb").width = W;
    $("rgb").height = H;
    sim.rgbCtx = $("rgb").getContext("2d");
    sim.rgbImg = sim.rgbCtx.createImageData(W, H);
  }
  labels = new LabelRenderer(renderer, world.scene, W, H);
  labels.collect();
  const sc2 = 4;
  labSmall = new LabelRenderer(renderer, world.scene, W / sc2, H / sc2);
  labSmall.collect();
  if (left && sim.cfg.safetyOn) sim.safety = new SafetyMonitor(sim, sim.dogs[0], left, sim.rgbCam, labSmall, sc2);
  $("gt").width = W;
  $("gt").height = H;
  world.scene.updateMatrixWorld(true);
  for (const p of sim.people) p.update(1e-3);
  sim.labelEvery = Math.max(1, Math.round(1 / sim.cfg.labelHz / sim.dt));
  sim.stepN = 0;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  setMsg("Ready", 1);
  $("loading").classList.add("done");
  refreshStatic();
}
function step() {
  const dt = sim.dt;
  sim.t += dt;
  sim.stepN++;
  for (const p of sim.people) p.update(dt);
  for (const d of sim.dogs) d.update(dt);
  if (sim.noSensors) return;
  world.ceiling.visible = true;
  const env = world.scene.background;
  world.scene.background = sim.bgSensor || (sim.bgSensor = new bt(0));
  renderer.shadowMap.needsUpdate = true;
  for (const c of sim.cams) {
    c.cam.updateMatrixWorld(true);
    c.ev.render(world.scene, c.cam);
    renderer.shadowMap.needsUpdate = false;
    c.n = c.ev.step(sim.t - dt, dt);
    if (c.name === "ev_left" && sim.rgbCam) c.rgbFrame = sim.rgbCam.step(sim.t, SENSOR.sceneLux);
  }
  world.scene.background = env;
  if (sim.safety) sim.safety.step(dt);
  const left = sim.cams.find((c) => c.name === "ev_left");
  if (left && left.rgbFrame) {
    const f = left.rgbFrame;
    left.rgbFrame = null;
    lastRgb = f;
    if (sim.safety) sim.safety.rgbFrame(f);
    if (recorder && recorder.active) recorder.rgbFrame(f, sim.rgbCam.img);
    sim.rgbDirty = true;
  }
  const doLabels = sim.stepN % sim.labelEvery === 0;
  if (recorder && recorder.active) recorder.step(doLabels);
  else if (doLabels && sim.showBoxes) for (const c of sim.cams) {
    c.cam.matrixWorldInverse.copy(c.cam.matrixWorld).invert();
    labels.render(c.cam);
    c.boxes = labels.boxes();
  }
  world.ceiling.visible = false;
}
sim.advance = (seconds) => {
  const n = Math.round(seconds / sim.dt);
  for (let i = 0; i < n; i++) step();
  return sim;
};
sim.until = (cond, max = 120) => {
  const n = Math.round(max / sim.dt);
  for (let i = 0; i < n && !cond(sim); i++) step();
  return sim.t;
};
sim.look = (px2, py, pz, tx2, ty, tz) => {
  viewCam.position.set(px2, py, pz);
  orbit.target.set(tx2, ty, tz);
  orbit.update();
};
var r3 = (v) => +v.toFixed(3);
sim.labelFrame = (withGT) => {
  const f = { t: +sim.t.toFixed(4), people: [], robots: [], wheelchairs: [], cams: {} };
  for (const p of sim.people) f.people.push({ id: p.id, role: p.role, action: p.label, clip: p.clipName, task: p.task, room: roomOf(p.x, p.z), pos: [r3(p.x), r3(p.z)], y: r3(p.y), yaw: r3(p.yaw), vel: [+p.vx.toFixed(2), +p.vz.toFixed(2)], speed: +p.speed.toFixed(2), goal: p.goal, fallen: p.fallen, gesture: p.gesture, hri: p.hri, partner: p.partner, aware_of_robot: p.aware, avatar: p.avatarName, height: r3(p.av.height), joints: Array.from(p.joints, r3) });
  for (const d of sim.dogs) f.robots.push({ id: d.id, mode: d.mode, task: d.task ? d.task.type : null, stage: d.task ? d.task.stage || null : null, job: d.job ? d.job.type : null, pos: [r3(d.x), r3(d.z)], yaw: +d.yaw.toFixed(4), vel: [r3(d.vf), r3(d.vl), r3(d.w)], speed: r3(d.speed), cmd: d.cmd.map(r3), speed_limit: r3(d.limit), limit_reason: d.limitReason, min_ttc: d.minTTC === null ? null : r3(d.minTTC), cargo: d.cargo.visible, q: Array.from(d.q, r3), contact: d.contact.slice(), imu: Array.from(d.imu, r3) });
  for (const [i, ch2] of sim.chairs.entries()) f.wheelchairs.push({ id: i, inst: 60 + i, pos: [r3(ch2.position.x), r3(ch2.position.z)], yaw: r3(ch2.rotation.y) });
  for (const c of sim.cams) {
    c.cam.updateMatrixWorld(true);
    c.cam.matrixWorldInverse.copy(c.cam.matrixWorld).invert();
    labels.render(c.cam);
    c.boxes = labels.boxes();
    if (c.stereo) for (const b of c.boxes) b.disparity = +(c.fx * c.stereo.baseline_m / Math.max(0.05, b.depth)).toFixed(2);
    const j2 = {}, amodal = {};
    sim.people.forEach((p) => {
      const o = [];
      let x02 = 1e9, y02 = 1e9, x1 = -1e9, y1 = -1e9, ok = true;
      for (let i = 0; i < JOINTS.length; i++) {
        c.project(tmpV.fromArray(p.joints, i * 3), uv);
        o.push(+uv[0].toFixed(1), +uv[1].toFixed(1), +uv[2].toFixed(3));
        if (uv[2] < 0.05) ok = false;
        else {
          x02 = Math.min(x02, uv[0]);
          x1 = Math.max(x1, uv[0]);
          y02 = Math.min(y02, uv[1]);
          y1 = Math.max(y1, uv[1]);
        }
      }
      j2[p.id] = o;
      if (ok && x1 > 0 && y1 > 0 && x02 < c.W && y02 < c.H) {
        const pad = 0.12 * Math.max(x1 - x02, y1 - y02);
        amodal[p.id] = [x02 - pad, y02 - pad * 1.4, x1 + pad, y1 + pad * 0.4].map((v) => +v.toFixed(1));
      }
    });
    f.cams[c.name] = { boxes: c.boxes, amodal_boxes: amodal, joints2d: j2, pose: c.fixed ? void 0 : c.pose() };
    if (withGT) withGT(c, labels);
  }
  if (sim.safety) f.safety = sim.safety.record();
  if (lastRgb) f.rgb_last_frame = lastRgb.index;
  return f;
};
var PAL = [[30, 37, 48], [70, 200, 180], [224, 168, 58], [110, 122, 140], [150, 120, 200], [229, 100, 90]];
var INST = (i) => [i * 97 % 200 + 55, i * 57 % 200 + 55, i * 37 % 200 + 55];
function drawSensors() {
  for (const c of sim.cams) {
    c.ev.draw(c.img, sim.t, sim.cfg.win, 1);
    c.ctx.putImageData(c.img, 0, 0);
    if (sim.showBoxes) drawBoxes(c.ctx, c.boxes || []);
  }
  if (sim.rgbCam && sim.rgbDirty) {
    sim.rgbImg.data.set(sim.rgbCam.img);
    sim.rgbCtx.putImageData(sim.rgbImg, 0, 0);
    sim.rgbDirty = false;
    if (sim.showBoxes) {
      const L = sim.cams.find((c) => c.name === "ev_left");
      drawBoxes(sim.rgbCtx, L && L.boxes || []);
    }
  }
  const g = $("gt").getContext("2d"), cam = sim.cams.find((c) => c.name === $("gtCam").value) || sim.cams[0], mode = $("gtMode").value;
  if (!cam) return;
  cam.cam.updateMatrixWorld(true);
  cam.cam.matrixWorldInverse.copy(cam.cam.matrixWorld).invert();
  world.ceiling.visible = true;
  labels.render(cam.cam);
  world.ceiling.visible = false;
  const img = sim.gtImg && sim.gtImg.width === sim.W ? sim.gtImg : sim.gtImg = g.createImageData(sim.W, sim.H), d = img.data, N = sim.W * sim.H;
  for (let i = 0, o = 0; i < N; i++, o += 4) {
    if (mode === "depth") {
      const z = labels.depth[i], v = z > 0 ? 255 * Math.max(0, 1 - z / 12) : 0;
      d[o] = v;
      d[o + 1] = v * 0.85;
      d[o + 2] = 255 - v * 0.6;
    } else if (mode === "disparity") {
      const z = labels.depth[i], disp = z > 0 ? cam.fx * sim.cfg.baseline / z : 0, v = Math.min(255, disp * 6);
      d[o] = v;
      d[o + 1] = v * 0.6;
      d[o + 2] = 80 + v * 0.3;
    } else if (mode === "seg") {
      const cc = PAL[Math.min(5, labels.cls[i])];
      d[o] = cc[0];
      d[o + 1] = cc[1];
      d[o + 2] = cc[2];
    } else if (mode === "inst") {
      const id2 = labels.inst[i];
      if (id2 && labels.cls[i] === CLS.person) {
        const cc = INST(id2);
        d[o] = cc[0];
        d[o + 1] = cc[1];
        d[o + 2] = cc[2];
      } else {
        const v = labels.cls[i] ? 45 : 22;
        d[o] = d[o + 1] = d[o + 2] = v;
      }
    } else {
      const v = Math.min(255, Math.pow(Math.min(1, cam.ev.lum[i] * 0.9), 1 / 2.2) * 255);
      d[o] = d[o + 1] = d[o + 2] = v;
    }
    d[o + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  if (mode === "pose") {
    g.fillStyle = "#46c8b4";
    for (const p of sim.people) for (let i = 0; i < JOINTS.length; i++) {
      cam.project(tmpV.fromArray(p.joints, i * 3), uv);
      if (uv[2] > 0.1) g.fillRect(uv[0] - 2, uv[1] - 2, 4, 4);
    }
  }
}
function drawBoxes(ctx, boxes) {
  ctx.lineWidth = 1.5;
  ctx.font = "11px monospace";
  for (const b of boxes) {
    if (b.cls !== CLS.person && b.cls !== CLS.robot && b.cls !== CLS.mobility) continue;
    const col = b.cls === CLS.person ? "#40c4ff" : b.cls === CLS.robot ? "#e0a83a" : "#a98ee0";
    ctx.strokeStyle = col;
    ctx.strokeRect(b.box[0], b.box[1], b.box[2] - b.box[0], b.box[3] - b.box[1]);
    if (b.cls === CLS.person) {
      const p = sim.people[b.inst - 1];
      if (p) {
        ctx.fillStyle = col;
        ctx.fillText(`${p.id + 1} ${p.label.replace(/_/g, " ")}`, b.box[0] + 2, Math.max(10, b.box[1] - 3));
      }
    }
  }
}
function drawRadar() {
  const cv = $("radar"), g = cv.getContext("2d"), W = cv.width, H = cv.height, d = sim.dogs[0];
  g.fillStyle = "#12161c";
  g.fillRect(0, 0, W, H);
  if (!d) return;
  const S = H / 7.5, cx2 = W / 2, cy = H * 0.78, c = Math.cos(d.yaw), s18 = Math.sin(d.yaw);
  const P = (x, z) => {
    const dx2 = x - d.x, dz = z - d.z, f = dx2 * s18 + dz * c, l = dx2 * c - dz * s18;
    return [cx2 - l * S, cy - f * S];
  };
  g.fillStyle = "#232c36";
  for (const o of world.obstacles) {
    if (Math.max(Math.abs((o.x0 + o.x1) / 2 - d.x), Math.abs((o.z0 + o.z1) / 2 - d.z)) > 12) continue;
    const pts = [P(o.x0, o.z0), P(o.x1, o.z0), P(o.x1, o.z1), P(o.x0, o.z1)];
    g.beginPath();
    g.moveTo(...pts[0]);
    for (const q of pts.slice(1)) g.lineTo(...q);
    g.fill();
  }
  const L = sim.cams.find((q) => q.name === "ev_left");
  if (L) {
    const h = L.hfov * Math.PI / 360;
    g.fillStyle = "rgba(70,200,180,.08)";
    g.beginPath();
    g.moveTo(cx2, cy);
    g.lineTo(cx2 - Math.sin(h) * 9 * S, cy - Math.cos(h) * 9 * S);
    g.lineTo(cx2 + Math.sin(h) * 9 * S, cy - Math.cos(h) * 9 * S);
    g.fill();
  }
  g.strokeStyle = "#2f3a46";
  g.lineWidth = 1;
  g.font = "10px IBM Plex Mono, monospace";
  g.fillStyle = "#56616d";
  for (const r of [1, 2, 3, 4, 5]) {
    g.beginPath();
    g.arc(cx2, cy, r * S, 0, 7);
    g.stroke();
    g.fillText(r + " m", cx2 + 3, cy - r * S - 2);
  }
  const R02 = 0.36;
  g.strokeStyle = "#e5645a";
  g.setLineDash([3, 3]);
  g.beginPath();
  g.arc(cx2, cy, (R02 + 0.25 + sim.cfg.stopDist) * S, 0, 7);
  g.stroke();
  g.strokeStyle = "#e0a83a";
  g.beginPath();
  g.arc(cx2, cy, (R02 + 0.25 + sim.cfg.slowDist) * S, 0, 7);
  g.stroke();
  g.setLineDash([]);
  g.fillStyle = "#e0a83a";
  g.fillRect(cx2 - 0.155 * S, cy - 0.35 * S, 0.31 * S, 0.7 * S);
  const st = sim.safety ? sim.safety.state : /* @__PURE__ */ new Map();
  for (const p of sim.people) {
    const [x, y] = P(p.x, p.z);
    if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
    const q = st.get(p.id) || {}, evOk = q.ev >= SAFETY.minEvents * (sim.safety ? sim.safety.pxScale : 1) && q.visPx > 0, rgbOk = q.rgb && q.rgb.detectable;
    g.fillStyle = p.fallen ? "#e5645a" : q.zone === "stop" ? "#e5645a" : q.zone === "slow" ? "#e0a83a" : "#8b97a3";
    g.beginPath();
    g.arc(x, y, 0.25 * S, 0, 7);
    g.fill();
    g.lineWidth = 2;
    if (evOk) {
      g.strokeStyle = "#46c8b4";
      g.beginPath();
      g.arc(x, y, 0.25 * S + 3, 0, 7);
      g.stroke();
    }
    if (rgbOk) {
      g.strokeStyle = "#f0f0f0";
      g.beginPath();
      g.arc(x, y, 0.25 * S + 7, 0, 7);
      g.stroke();
    }
    g.lineWidth = 1;
    const vx = p.vx - d.vx, vz = p.vz - d.vz, [x2, y2] = P(p.x + vx, p.z + vz);
    g.strokeStyle = "#e6ebf0";
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (x2 - x), y + (y2 - y));
    g.stroke();
    g.fillStyle = "#e6ebf0";
    g.fillText(`${p.id + 1}${q.ttc != null ? " " + q.ttc.toFixed(1) + "s" : ""}`, x + 0.25 * S + 8, y + 3);
  }
  g.fillStyle = "#8b97a3";
  g.fillText("teal ring: detectable in events \xB7 white ring: detectable in RGB", 8, H - 8);
}
function drawMap() {
  const cv = $("map"), g = cv.getContext("2d"), W = cv.width, H = cv.height, sx2 = W / 24, sz = H / 16, X = (x) => (x - BOUNDS.x0) * sx2, Z = (z) => (z - BOUNDS.z0) * sz;
  g.fillStyle = "#141920";
  g.fillRect(0, 0, W, H);
  g.fillStyle = "#2a333e";
  for (const o of world.obstacles) g.fillRect(X(o.x0), Z(o.z0), (o.x1 - o.x0) * sx2, (o.z1 - o.z0) * sz);
  g.font = "10px sans-serif";
  g.fillStyle = "#56616d";
  for (const [n, r] of Object.entries(ROOMS)) if (n !== "corridor") g.fillText(r.label, X(r.x0) + 4, Z(r.z0) + 12);
  for (const c of sim.cams) {
    const p = c.cam.getWorldPosition(tmpV).clone(), dir = c.cam.getWorldDirection(new I()), a = Math.atan2(dir.x, dir.z), h = c.hfov * Math.PI / 360;
    g.fillStyle = c.fixed ? "rgba(169,142,224,.16)" : "rgba(70,200,180,.14)";
    g.beginPath();
    g.moveTo(X(p.x), Z(p.z));
    const R = c.fixed ? 9 : 4;
    g.lineTo(X(p.x + Math.sin(a - h) * R), Z(p.z + Math.cos(a - h) * R));
    g.lineTo(X(p.x + Math.sin(a + h) * R), Z(p.z + Math.cos(a + h) * R));
    g.fill();
  }
  for (const p of sim.people) {
    g.fillStyle = p.fallen ? "#e5645a" : p.role === "bed_patient" ? "#56616d" : "#46c8b4";
    g.beginPath();
    g.arc(X(p.x), Z(p.z), 4.5, 0, 7);
    g.fill();
    g.strokeStyle = "#e6ebf0";
    g.beginPath();
    g.moveTo(X(p.x), Z(p.z));
    g.lineTo(X(p.x + Math.sin(p.yaw) * 0.5), Z(p.z + Math.cos(p.yaw) * 0.5));
    g.stroke();
    g.fillStyle = "#e6ebf0";
    g.fillText(p.id + 1, X(p.x) + 6, Z(p.z) - 5);
  }
  for (const d of sim.dogs) {
    g.save();
    g.translate(X(d.x), Z(d.z));
    g.rotate(-d.yaw);
    g.fillStyle = "#e0a83a";
    g.fillRect(-3.5, -7, 7, 14);
    g.restore();
    if (d.path.length) {
      g.strokeStyle = "rgba(224,168,58,.5)";
      g.beginPath();
      g.moveTo(X(d.x), Z(d.z));
      for (const [x, z] of d.path) g.lineTo(X(x), Z(z));
      g.stroke();
    }
  }
}
var fmt = (v, d = 2, u = "") => v === null || v === void 0 ? "\u2013" : v.toFixed(d) + u;
function refreshTables() {
  const st = sim.safety ? sim.safety.state : /* @__PURE__ */ new Map();
  $("pplRows").innerHTML = sim.people.map((p) => `<tr><td>${p.id + 1}</td><td>${p.role.replace(/_/g, " ")}</td><td class="${p.fallen ? "z-stop" : ""}">${p.label.replace(/_/g, " ")}</td><td>${p.task.replace(/_/g, " ") || "\u2013"}</td><td>${ROOMS[roomOf(p.x, p.z)].label}</td></tr>`).join("");
  $("safeRows").innerHTML = sim.people.filter((p) => p.role !== "bed_patient" || (st.get(p.id) || {}).visPx > 0).map((p) => {
    const q = st.get(p.id) || {}, ev2 = q.visPx > 0 ? q.ev : "\u2013", rgb = q.rgb ? q.rgb.detectable ? "yes" : q.rgb.why.replace(/_/g, " ") : "\u2013";
    return `<tr><td>${p.id + 1}</td><td>${fmt(q.surf, 2, " m")}</td><td class="${q.ttc != null && q.ttc < 1.5 ? "z-stop" : q.ttc != null && q.ttc < 3 ? "z-slow" : ""}">${fmt(q.ttc, 2, " s")}</td><td class="z-${q.zone || "clear"}">${q.zone || "\u2013"}</td><td>${q.visPx ? Math.round(q.visPx) : 0}</td><td>${ev2}</td><td>${rgb}</td><td>${fmt(q.sepEv, 2)} / ${fmt(q.sepRgb, 2)}</td></tr>`;
  }).join("");
  if (sim.safety) {
    const S = sim.safety.summary(), R = sim.safety.reaction();
    $("safeStat").innerHTML = `Reaction time: events <b>${(R.ev * 1e3).toFixed(0)} ms</b>, RGB <b>${(R.rgb * 1e3).toFixed(0)} ms</b> (exposure ${(sim.rgbCam.exp * 1e3).toFixed(1)} ms, gain ${sim.rgbCam.gain.toFixed(1)}\xD7). Detection episodes ${S.episodes}: median latency events ${fmt(S.median_latency_event_ms, 0, " ms")}, RGB ${fmt(S.median_latency_rgb_ms, 0, " ms")}; missed by events ${S.missed_event}, by RGB ${S.missed_rgb}. Within 3 m, separation too small for the RGB reaction time ${(S.violation_share_rgb * 100).toFixed(1)} % of the time, for events ${(S.violation_share_event * 100).toFixed(1)} %.`;
  }
  $("dogRows").innerHTML = sim.dogs.map((d) => `<tr><td>${d.id + 1}</td><td class="${d.estop ? "z-stop" : d.limitReason === "slow" ? "z-slow" : "z-clear"}">${d.mode.replace(/_/g, " ")}</td><td>${d.speed.toFixed(2)} m/s</td><td>${d.limitReason.replace(/_/g, " ")}</td><td>${fmt(d.minTTC, 2, " s")}</td><td>${d.cargo.visible ? "medication" : "\u2013"}</td></tr>`).join("") || '<tr><td colspan="6">No robot dog in the scene</td></tr>';
  const d02 = sim.dogs[0];
  $("taskLog").innerHTML = d02 ? d02.taskLog.map((e) => `<div><span>${e.t.toFixed(1)} s</span> ${e.text}</div>`).join("") : "";
  const ev = sim.appEvents.filter((e) => e.type !== "detection").slice(-4).reverse().map((e) => `${e.type.replace(/_/g, " ")}${e.person !== void 0 ? " (person " + (e.person + 1) + ")" : ""} at ${(e.t ?? e.t_start).toFixed(1)} s`).join(" \xB7 ");
  $("appStat").textContent = ev ? "Latest: " + ev : "Deliveries, falls, emergency stops, near misses and guiding are listed here as they happen.";
  $("counts").textContent = Object.entries(sim.counts).filter(([k]) => k !== "standing").map(([k, v]) => `${k.replace(/_/g, " ")} ${v}`).join(" \xB7 ") || "No completed actions yet.";
  $("sT").textContent = sim.t.toFixed(2) + " s";
  $("sRate").textContent = sim.cams.map((c) => (c.ev.rateEma / 1e3).toFixed(0)).join(" / ") + " kev/s";
}
function refreshStatic() {
  $("gtCam").innerHTML = sim.cams.map((c) => `<option value="${c.name}">${CAM_TITLE[c.name]}</option>`).join("");
  const m = sim.cams.find((c) => c.name === "ev_mono");
  $("capM").textContent = m ? "Single event camera \xB7 " + m.mountLabel : "Single event camera \xB7 off";
  $("capL").textContent = `Stereo left \xB7 baseline ${(sim.cfg.baseline * 100).toFixed(0)} cm`;
  const vm2 = $("viewmode"), keep = vm2.value;
  vm2.innerHTML = `<option value="orbit">Free orbit</option><option value="top">Top down</option><option value="dog">Follow the robot dog</option><option value="person">Follow a person</option>` + sim.cams.map((c) => `<option value="${c.name}">From the ${CAM_TITLE[c.name].toLowerCase()}</option>`).join("");
  vm2.value = [...vm2.options].some((o) => o.value === keep) ? keep : "orbit";
}
var hlCh = new MessageChannel();
var hlHist = [];
function headlessLoop() {
  if (world && $("loading").classList.contains("done") && sim.running) {
    const t02 = performance.now();
    while (performance.now() - t02 < 200) step();
  }
  const now = performance.now();
  hlHist.push([now, sim.t]);
  while (hlHist.length > 2 && now - hlHist[0][0] > 5e3) hlHist.shift();
  const [w02, s02] = hlHist[0];
  if (now - w02 > 500 && sim.t >= s02) sim.rtf = (sim.t - s02) / ((now - w02) / 1e3);
  if (recorder && recorder.pending > 2e8) setTimeout(headlessLoop, 50);
  else hlCh.port2.postMessage(0);
}
hlCh.port1.onmessage = headlessLoop;
sim.uploadPending = () => recorder ? recorder.pending : 0;
var lastWall = performance.now();
var simDebt = 0;
var rtfEma = 0;
var frameN = 0;
function frame() {
  requestAnimationFrame(frame);
  const now = performance.now(), wall = Math.min(0.1, (now - lastWall) / 1e3);
  lastWall = now;
  if (!world || !$("loading").classList.contains("done")) return;
  let done = 0;
  if (sim.headless) return;
  if (sim.running) {
    simDebt = Math.min(0.05, simDebt + wall * sim.fast);
    const t02 = performance.now();
    while (simDebt >= sim.dt && performance.now() - t02 < 40) {
      step();
      simDebt -= sim.dt;
      done++;
    }
    if (performance.now() - t02 >= 40) simDebt = 0;
  }
  rtfEma += (done * sim.dt / Math.max(1e-3, wall) - rtfEma) * 0.1;
  $("sRtf").textContent = rtfEma.toFixed(2) + "\xD7";
  const mode = $("viewmode").value, w = canvas.clientWidth, h = canvas.clientHeight;
  if (canvas.width !== Math.floor(w * renderer.getPixelRatio()) || canvas.height !== Math.floor(h * renderer.getPixelRatio())) {
    renderer.setSize(w, h, false);
    viewCam.aspect = w / h;
    viewCam.updateProjectionMatrix();
  }
  world.ceiling.visible = false;
  renderer.shadowMap.needsUpdate = true;
  const sc2 = sim.cams.find((c) => c.name === mode);
  if (sc2) {
    const cam = sc2.cam;
    world.ceiling.visible = true;
    const a = cam.aspect;
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    renderer.render(world.scene, cam);
    cam.aspect = a;
    cam.updateProjectionMatrix();
  } else {
    if (mode === "top") {
      viewCam.position.set(0, 24, 0.01);
      orbit.target.set(0, 0, 0);
    } else if (mode === "person" && sim.people.length) {
      const p = sim.people[followIdx % sim.people.length];
      orbit.target.lerp(tmpV.set(p.x, 0.9, p.z), 0.1);
    } else if (mode === "dog" && sim.dogs.length) {
      const d = sim.dogs[followIdx % sim.dogs.length];
      orbit.target.lerp(tmpV.set(d.x, 0.3, d.z), 0.1);
    }
    orbit.update();
    renderer.render(world.scene, viewCam);
  }
  world.ceiling.visible = false;
  if (frameN++ % 2 === 0) {
    drawSensors();
    drawMap();
    drawRadar();
  }
  if (frameN % 6 === 0) refreshTables();
}
function bindRange(id2, fmtf, set) {
  const el2 = $(id2), out = $(id2 + "V");
  const f = () => {
    out.textContent = fmtf(+el2.value);
    set(+el2.value);
  };
  el2.addEventListener("input", f);
  f();
}
function ui2() {
  viewCam = new xe(40, 1, 0.1, 120);
  viewCam.position.set(-2, 19, 17);
  orbit = new Io(viewCam, canvas);
  orbit.target.set(0, 0.3, 0.5);
  orbit.maxPolarAngle = Math.PI / 2 - 0.02;
  orbit.enableDamping = true;
  $("mono").innerHTML = Object.entries(MOUNTS).map(([k, m]) => `<option value="${k}">${m.label}</option>`).join("") + '<option value="none">None</option>';
  const C = sim.cfg;
  for (const [id2, k] of [["nNurses", "nurses"], ["nDoctors", "doctors"], ["nPatients", "patients"], ["nVisitors", "visitors"], ["nWheel", "wheelchairs"], ["nBed", "bedPatients"], ["nDogs", "dogs"], ["seed", "seed"]]) $(id2).value = C[k];
  $("lighting").value = C.lighting;
  $("dogTask").value = C.dogTask;
  $("res").value = C.res;
  $("mono").value = C.mono;
  $("baseline").value = C.baseline * 100;
  $("rgbFps").value = C.rgbFps;
  $("dSafety").checked = C.safety;
  $("apply").addEventListener("click", async () => {
    if (recorder && recorder.active) return;
    const n = (id2, lo2, hi2) => Math.max(lo2, Math.min(hi2, Math.round(+$(id2).value || 0)));
    Object.assign(C, {
      nurses: n("nNurses", 0, 3),
      doctors: n("nDoctors", 0, 2),
      patients: n("nPatients", 0, 3),
      visitors: n("nVisitors", 0, 3),
      wheelchairs: n("nWheel", 0, 1),
      bedPatients: n("nBed", 0, 6),
      dogs: n("nDogs", 0, 2),
      seed: +$("seed").value,
      lighting: $("lighting").value,
      res: +$("res").value,
      mono: $("mono").value,
      baseline: Math.max(0.04, Math.min(0.3, +$("baseline").value / 100)),
      rgbFps: +$("rgbFps").value
    });
    $("loading").classList.remove("done");
    await build();
  });
  $("lighting").addEventListener("change", () => {
    C.lighting = $("lighting").value;
    world.setLighting(C.lighting);
    SENSOR.sceneLux = world.lux;
  });
  $("dogTask").addEventListener("change", () => {
    C.dogTask = $("dogTask").value;
    sim.dogs.forEach((d) => {
      d.task = null;
      d.cargo.visible = false;
      d.path = [];
    });
  });
  for (const [id2, key] of [["dSafety", "safety"], ["dFall", "dogFall"], ["dGuide", "guide"]]) $(id2).addEventListener("change", (e) => {
    C[key] = e.target.checked;
  });
  $("boxes").addEventListener("change", (e) => {
    sim.showBoxes = e.target.checked;
  });
  sim.showBoxes = true;
  $("pause").addEventListener("click", () => {
    sim.running = !sim.running;
    $("pause").textContent = sim.running ? "Pause" : "Resume";
  });
  $("next").addEventListener("click", () => {
    followIdx++;
  });
  $("fallNow").addEventListener("click", () => {
    const ps2 = sim.people.filter((p2) => p2.role === "patient");
    const p = ps2.find((q) => q === sim.people[followIdx % sim.people.length]) || ps2[0];
    if (p) {
      p.bag.push("falling");
      p.op = null;
    }
  });
  bindRange("win", (v) => v + " ms", (v) => {
    C.win = v / 1e3;
  });
  $("thr").value = Math.round(SENSOR.contrast * 100);
  $("noise").value = SENSOR.noiseHz;
  bindRange("thr", (v) => v + " %", (v) => {
    SENSOR.contrast = v / 100;
    sim.cams.forEach((c) => c.ev.setThreshold(v / 100));
  });
  bindRange("noise", (v) => v.toFixed(2) + " Hz/px", (v) => {
    SENSOR.noiseHz = v;
  });
  bindRange("refr", (v) => v + " \xB5s", (v) => {
    SENSOR.refractoryUs = v;
  });
  bindRange("speed", (v) => v.toFixed(1) + " m/s", (v) => {
    C.dogSpeed = v;
  });
  $("distract").value = C.distracted;
  $("fallP").value = Math.min(0.4, C.falls);
  bindRange("distract", (v) => Math.round(v * 100) + " %", (v) => {
    C.distracted = v;
  });
  bindRange("fallP", (v) => Math.round(v * 100) + " %", (v) => {
    C.falls = v;
  });
  if (num("falls", 0.06) > 0.4) C.falls = num("falls", 0.06);
  bindRange("evProc", (v) => v + " ms", (v) => {
    SAFETY.evProcMs = v;
  });
  bindRange("evWin", (v) => v + " ms", (v) => {
    SAFETY.evWindowMs = v;
  });
  bindRange("rgbProc", (v) => v + " ms", (v) => {
    SAFETY.rgbProcMs = v;
  });
  bindRange("ttcStop", (v) => v.toFixed(1) + " s", (v) => {
    C.ttcStop = v;
  });
  $("dt").addEventListener("change", () => {
    sim.dt = +$("dt").value / 1e3;
    sim.labelEvery = Math.max(1, Math.round(1 / C.labelHz / sim.dt));
  });
  $("labelHz").addEventListener("change", () => {
    C.labelHz = +$("labelHz").value;
    sim.labelEvery = Math.max(1, Math.round(1 / C.labelHz / sim.dt));
  });
  recorder = new Recorder(sim, { status: (m) => {
    $("recStatus").textContent = m;
  }, done: () => {
    $("recBtn").textContent = "Record labelled clip";
    $("recBtn").classList.remove("on");
    $("apply").disabled = false;
    const f = sim.onRecDone;
    sim.onRecDone = null;
    if (f) f();
  } });
  sim.recorder = recorder;
  recorder.probe().then((ok) => {
    $("recMode").textContent = ok ? "Recordings are written by the local server into recordings/<session>/." : 'This page is a live preview. To record, run "python serve.py" and open http://localhost:8000.';
    $("recBtn").disabled = !ok;
  });
  $("recBtn").addEventListener("click", () => {
    if (recorder.active) {
      recorder.stop();
      return;
    }
    startRecording();
  });
  $("batchBtn").addEventListener("click", () => {
    if (sim.batch) {
      sim.batch.cancel = true;
      $("batchBtn").textContent = "Stopping after this clip\u2026";
      return;
    }
    const lights = ["day", "evening", "night"].filter((l) => $("b_" + l).checked), seeds = $("batchSeeds").value.split(",").map(Number).filter((v) => Number.isFinite(v));
    runBatch(lights, seeds.length ? seeds : [sim.cfg.seed]);
  });
}
function recOptions() {
  return {
    duration: +$("recDur").value,
    gt: $("recGT").value !== "0",
    maskEvery: Math.max(1, +$("recGT").value || 1),
    rgb: $("recRGB").checked,
    maskScale: num("maskscale", 1),
    maskCams: Q.get("maskcams") ? Q.get("maskcams").split(",") : null,
    evCams: Q.get("evcams") ? Q.get("evcams").split(",") : null,
    windows: $("recWin").checked ? $("winList").value.replace(/[^0-9.,]/g, "") : null,
    meta: {
      sensor: SENSOR,
      rgb: RGB,
      safety: SAFETY,
      joints: JOINTS.map((j) => j[0]),
      labels: LABELS,
      roles: ROLES,
      classes: CLS_NAMES,
      rooms: ROOMS,
      mounts: MOUNTS,
      clips: Object.values(sim.lib.clips).map((c) => ({ name: c.name, action: c.action, source: c.source, tags: c.tags }))
    }
  };
}
function startRecording() {
  recorder.start(recOptions());
  $("recBtn").textContent = "Stop recording";
  $("recBtn").classList.add("on");
  $("apply").disabled = true;
}
async function runBatch(lights, seeds) {
  if (!recorder.server || !lights.length) return;
  const jobs = [];
  for (const seed of seeds) for (const light of lights) jobs.push({ seed, light });
  sim.batch = { cancel: false };
  $("batchBtn").textContent = "Stop batch";
  $("batchBtn").classList.add("on");
  $("recBtn").disabled = true;
  const warm = +$("batchWarm").value;
  for (const [k, j] of jobs.entries()) {
    if (sim.batch.cancel) break;
    $("batchStatus").textContent = `Batch clip ${k + 1} of ${jobs.length}: ${j.light}, seed ${j.seed}`;
    sim.cfg.lighting = j.light;
    sim.cfg.seed = j.seed;
    $("lighting").value = j.light;
    $("seed").value = j.seed;
    $("loading").classList.remove("done");
    await build();
    hlHist = [];
    sim.noSensors = true;
    sim.advance(warm);
    sim.noSensors = false;
    sim.running = true;
    await new Promise((res) => {
      sim.onRecDone = res;
      startRecording();
    });
  }
  $("batchStatus").textContent = sim.batch.cancel ? "Batch stopped." : `Batch done: ${jobs.length} clips in recordings/.`;
  sim.batch = null;
  $("batchBtn").textContent = "Record batch";
  $("batchBtn").classList.remove("on");
  $("recBtn").disabled = false;
}
sim.runBatch = runBatch;
ui2();
build().then(async () => {
  if (Q.get("paused")) sim.running = false;
  requestAnimationFrame(frame);
  if (sim.headless) headlessLoop();
  if (Q.get("batch")) {
    const setSel = (id2, v) => {
      const el2 = $(id2);
      if (![...el2.options].some((o) => o.value === v)) el2.add(new Option(v, v));
      el2.value = v;
    };
    if (Q.get("dur")) setSel("recDur", Q.get("dur"));
    if (Q.get("masks")) setSel("recGT", Q.get("masks"));
    if (Q.get("warm")) setSel("batchWarm", Q.get("warm"));
    if (Q.get("labelhz")) {
      setSel("labelHz", Q.get("labelhz"));
      $("labelHz").dispatchEvent(new Event("change"));
    }
    if (Q.get("dtms")) {
      setSel("dt", Q.get("dtms"));
      $("dt").dispatchEvent(new Event("change"));
    }
    if (Q.has("rgb")) $("recRGB").checked = Q.get("rgb") !== "0";
    if (Q.has("windows")) {
      $("recWin").checked = Q.get("windows") !== "0";
      if (Q.get("windows") !== "0") $("winList").value = Q.get("windows");
    }
    await recorder.probe();
    runBatch(Q.get("batch").split(","), (Q.get("seeds") || String(sim.cfg.seed)).split(",").map(Number));
  }
}).catch((e) => {
  setMsg("Could not start: " + e.message);
  console.error(e);
});
