import { writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const [folder] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage();
const pictures = await page.evaluate(() => {
  const N = 640;
  const hash = (x, y, s) => {
    let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  };
  const noise = (u, v, fx, fy, s) => {
    const x = u * fx,
      y = v * fy,
      x0 = Math.floor(x),
      y0 = Math.floor(y),
      a = x - x0,
      b = y - y0;
    const at = (i, j) => {
      const t = hash((x0 + i) % fx, (y0 + j) % fy, s) * 6.2832;
      return Math.cos(t) * (a - i) + Math.sin(t) * (b - j);
    };
    const w = (t) => t * t * t * (t * (t * 6 - 15) + 10),
      p = w(a),
      q = w(b);
    return (at(0, 0) * (1 - p) + at(1, 0) * p) * (1 - q) + (at(0, 1) * (1 - p) + at(1, 1) * p) * q;
  };
  const fbm = (u, v, fx, fy, n, s) => {
    let t = 0,
      k = 1;
    for (let i = 0; i < n; i++) {
      t += k * noise(u, v, fx << i, fy << i, s + i);
      k *= 0.52;
    }
    return t;
  };
  const crack = (u, v, fx, fy, s, width) =>
    Math.max(0, 1 - Math.abs(fbm(u, v, fx, fy, 4, s)) / width);
  const canvasOf = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
    out = {};
  const paint = (name, w, h, height, colourAt, gain) => {
    const map = new Float32Array(w * h),
      c = canvasOf(w, h),
      g = c.getContext("2d"),
      img = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) map[y * w + x] = height(x / w, y / h);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const dx = map[y * w + ((x + 1) % w)] - map[y * w + ((x + w - 1) % w)],
          dy = map[((y + 1) % h) * w + x] - map[((y + h - 1) % h) * w + x];
        const lit = 1 - gain * clamp((dx * 0.5 + dy * 0.9) * 0.8, -1.1, 1.1),
          i = (y * w + x) * 4,
          col = colourAt(x / w, y / h),
          dust = (hash(x, y, 5) - 0.5) * 5;
        for (let k = 0; k < 3; k++) img.data[i + k] = col[k] * lit + dust;
        img.data[i + 3] = 255;
      }
    g.putImageData(img, 0, 0);
    out[name] = c.toDataURL("image/webp", 0.82);
  };
  const mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * clamp(t, 0, 1));
  paint(
    "leather",
    N,
    N,
    (u, v) =>
      5 * fbm(u, v, 60, 60, 2, 3) + 16 * fbm(u, v, 3, 3, 4, 8) - 3 * crack(u, v, 5, 4, 17, 0.05),
    (u, v) => mix([62, 36, 22], [40, 23, 15], 0.5 + 1.1 * fbm(u, v, 2, 3, 4, 40)),
    0.3,
  );
  paint(
    "hide",
    N,
    N,
    (u, v) =>
      2.2 * fbm(u, v, 70, 70, 2, 3) + 18 * fbm(u, v, 3, 2, 4, 8) - 2 * crack(u, v, 4, 3, 17, 0.03),
    (u, v) => mix([222, 196, 152], [208, 177, 130], 0.45 + 1.2 * fbm(u, v, 2, 2, 5, 40)),
    0.16,
  );
  const PLANKS = 5;
  const plank = (v) => {
    const p = v * PLANKS,
      k = Math.floor(p);
    return [k, p - k];
  };
  const wave = (u, v) => 0.012 * fbm(u, v, 4, 4, 2, 90);
  paint(
    "wood",
    N,
    N,
    (u, v) => {
      const [k, t] = plank((v + wave(u, v) + 1) % 1);
      const e = Math.min(t, 1 - t);
      return 14 * Math.min(1, e / 0.07) + 11 * fbm(u, v, 2, 46, 4, 11 + k);
    },
    (u, v) => {
      const [k, t] = plank((v + wave(u, v) + 1) % 1);
      const e = Math.min(t, 1 - t);
      const base = mix([70, 45, 27], [50, 31, 19], hash(k, 3, 7));
      return mix(
        [18, 11, 7],
        mix(base, [38, 23, 14], 0.45 + 1.3 * fbm(u, v, 1, 38, 4, 60 + k)),
        0.15 + e / 0.05,
      );
    },
    0.34,
  );
  const F = 480,
    S = 60;
  const edge = (name, draw) => {
    const c = canvasOf(F, F),
      g = c.getContext("2d");
    draw(g);
    out[name] = c.toDataURL("image/webp", 0.9);
  };
  const ragged = (inset, seed, amount) => {
    const p = [];
    const step = 5,
      L = F - 2 * inset;
    const j = (k, s) => amount * fbm((k % 720) / 720, 0.37, 24, 3, 4, s) * 2.2;
    for (let d = 0; d < L; d += step) p.push([inset + d, inset + j(d, seed)]);
    for (let d = 0; d < L; d += step) p.push([F - inset + j(d, seed + 9), inset + d]);
    for (let d = 0; d < L; d += step) p.push([F - inset - d, F - inset + j(d, seed + 18)]);
    for (let d = 0; d < L; d += step) p.push([inset + j(d, seed + 27), F - inset - d]);
    return p;
  };
  const trace = (g, p) => {
    g.beginPath();
    p.forEach(([x, y], k) => (k === 0 ? g.moveTo(x, y) : g.lineTo(x, y)));
    g.closePath();
  };
  const lacing = (g, at, long, gap, cord, hole) => {
    for (let d = S + gap / 2; d < F - S; d += gap)
      for (const [x, y, a] of [
        [d, at, 0],
        [d, F - at, 0],
        [at, d, 1],
        [F - at, d, 1],
      ]) {
        g.save();
        g.translate(x, y);
        if (a === 1) g.rotate(Math.PI / 2);
        g.rotate(-0.5);
        g.lineCap = "round";
        g.fillStyle = hole;
        for (const s of [-1, 1]) {
          g.beginPath();
          g.arc((s * long) / 2, 0, 5, 0, 7);
          g.fill();
        }
        g.strokeStyle = "rgba(0,0,0,.55)";
        g.lineWidth = 8;
        g.beginPath();
        g.moveTo(-long / 2, 2.5);
        g.lineTo(long / 2, 2.5);
        g.stroke();
        g.strokeStyle = cord;
        g.lineWidth = 6;
        g.beginPath();
        g.moveTo(-long / 2, 0);
        g.lineTo(long / 2, 0);
        g.stroke();
        g.strokeStyle = "rgba(255,240,205,.35)";
        g.lineWidth = 1.6;
        g.beginPath();
        g.moveTo(-long / 2, -1.5);
        g.lineTo(long / 2, -1.5);
        g.stroke();
        g.restore();
      }
  };
  const skin = (g, dark, mid, light) => {
    trace(g, ragged(9, 3, 7));
    g.fillStyle = dark;
    g.fill();
    trace(g, ragged(12, 3, 7));
    g.fillStyle = mid;
    g.fill();
    trace(g, ragged(16, 5, 5));
    g.strokeStyle = light;
    g.lineWidth = 2;
    g.stroke();
    g.globalCompositeOperation = "destination-out";
    trace(g, ragged(50, 7, 3));
    g.shadowColor = "#000";
    g.shadowBlur = 9;
    g.fill();
    g.shadowBlur = 0;
    g.globalCompositeOperation = "source-over";
  };
  edge("leather-edge", (g) => {
    skin(g, "#1c0f08", "#6b4226", "rgba(205,150,96,.45)");
    lacing(g, 32, 24, 45, "#d9b77c", "#160b06");
  });
  edge("hide-edge", (g) => {
    skin(g, "#5b3a1e", "#a87c4c", "rgba(255,236,196,.6)");
    lacing(g, 32, 24, 45, "#6b3d1f", "#3a2110");
  });
  edge("wood-edge", (g) => {
    const log = (x0, y0, w, h, flat, seed) => {
      const im = g.getImageData(x0, y0, w, h);
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const along = flat ? x / w : y / h,
            a0 = flat ? y / h : x / w,
            wob = 0.05 * fbm(along, 0.2, 8, 3, 3, seed),
            t = (a0 + wob - 0.5) * 2;
          if (Math.abs(t) > 0.92) continue;
          const round = Math.sqrt(1 - t * t),
            bark =
              fbm(along, a0, 10, 7, 4, seed + 3) -
              1.6 * crack(along, a0, 7, 3, seed + 8, 0.06) * 0.22,
            l = 0.28 + 0.75 * round - 0.28 * t + 0.6 * bark,
            i = (y * w + x) * 4;
          [106, 72, 44].forEach((v, k) => {
            im.data[i + k] = v * l;
          });
          im.data[i + 3] = 255 * clamp((0.92 - Math.abs(t)) / 0.06, 0, 1);
        }
      g.putImageData(im, x0, y0);
    };
    log(0, 7, F, 42, true, 5);
    log(0, F - 49, F, 42, true, 15);
    const v = canvasOf(F, F),
      keep = g;
    void v;
    void keep;
    const side = canvasOf(F, F),
      sg = side.getContext("2d");
    const old = g;
    g = sg;
    log(7, 0, 42, F, false, 25);
    log(F - 49, 0, 42, F, false, 35);
    g = old;
    g.drawImage(side, 0, 0);
    for (const cx of [28, F - 28])
      for (const cy of [28, F - 28])
        for (let k = -3; k <= 3; k++)
          for (const a of [0.785, -0.785]) {
            g.save();
            g.translate(cx, cy);
            g.rotate(a);
            g.strokeStyle = "rgba(0,0,0,.6)";
            g.lineWidth = 6;
            g.beginPath();
            g.moveTo(-25, k * 5.5 + 1.5);
            g.lineTo(25, k * 5.5 + 1.5);
            g.stroke();
            g.strokeStyle = k % 2 === 0 ? "#cfae74" : "#b8955c";
            g.lineWidth = 4.2;
            g.beginPath();
            g.moveTo(-25, k * 5.5);
            g.lineTo(25, k * 5.5);
            g.stroke();
            g.restore();
          }
  });
  return out;
});
for (const [name, url] of Object.entries(pictures))
  writeFileSync(`${folder}/${name}.webp`, Buffer.from(url.split(",")[1], "base64"));
await browser.close();
