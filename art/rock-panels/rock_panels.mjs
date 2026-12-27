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
  const ROCKS = {
    slate: {
      height: (u, v) =>
        9 * Math.floor(6 * fbm(u, v, 3, 4, 3, 9)) * 0.5 +
        9 * fbm(u, v, 5, 6, 5, 3) -
        4 * crack(u, v, 2, 2, 21, 0.008),
      colour: [36, 37, 39],
      tint: [4, 4, 5],
      gain: 0.4,
    },
    cave: {
      height: (u, v) => 40 * fbm(u, v, 3, 4, 6, 5) - 4 * crack(u, v, 2, 3, 31, 0.009),
      colour: [48, 36, 26],
      tint: [10, 6, 2],
      gain: 0.34,
    },
    granite: {
      height: (u, v) => 16 * fbm(u, v, 3, 3, 3, 8) + 7 * fbm(u, v, 48, 48, 3, 12),
      colour: [44, 40, 37],
      tint: [6, 5, 4],
      gain: 0.34,
    },
  };
  const out = {};
  const canvasOf = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  };
  for (const [name, rock] of Object.entries(ROCKS)) {
    const h = new Float32Array(N * N);
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) h[y * N + x] = rock.height(x / N, y / N);
    for (const [label, alpha] of [
      ["solid", 1],
      ["light", 0.9],
      ["more", 0.78],
    ]) {
      const c = canvasOf(N, N),
        g = c.getContext("2d"),
        img = g.createImageData(N, N);
      for (let y = 0; y < N; y++)
        for (let x = 0; x < N; x++) {
          const dx = h[y * N + ((x + 1) % N)] - h[y * N + ((x + N - 1) % N)],
            dy = h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x];
          const lit = 1 - rock.gain * Math.max(-1.1, Math.min(1.1, (dx * 0.45 + dy * 0.9) * 0.8));
          const patch = fbm(x / N, y / N, 3, 3, 3, 77),
            i = (y * N + x) * 4,
            dust = (hash(x, y, 5) - 0.5) * 5;
          for (let k = 0; k < 3; k++)
            img.data[i + k] = (rock.colour[k] + rock.tint[k] * patch * 2) * lit + dust;
          img.data[i + 3] = 255 * alpha;
        }
      g.putImageData(img, 0, 0);
      out[`${name}-${label}`] = c.toDataURL("image/webp", 0.8);
    }
  }
  const F = 360,
    c = canvasOf(F, F),
    g = c.getContext("2d"),
    img = g.createImageData(F, F),
    rim = 13;
  const depth = (x, y) => {
    const e = Math.min(x, y, F - 1 - x, F - 1 - y);
    return e + 9 * fbm(x / F, y / F, 14, 14, 4, 51);
  };
  for (let y = 0; y < F; y++)
    for (let x = 0; x < F; x++) {
      const e = depth(x, y),
        i = (y * F + x) * 4;
      if (e < 1.5 || e > rim + 5) continue;
      const bump = (a, b) => {
        const q = depth(a, b);
        return (
          Math.min(1, Math.max(0, (q - 1.5) / 4)) *
            Math.min(1, Math.max(0, (rim + 5 - q) / 5)) *
            9 +
          5 * fbm(a / F, b / F, 24, 24, 3, 61)
        );
      };
      const lit =
        1.12 -
        0.5 *
          Math.max(
            -1.4,
            Math.min(
              1.5,
              (bump(x + 1, y) - bump(x - 1, y)) * 0.25 + (bump(x, y + 1) - bump(x, y - 1)) * 0.4,
            ),
          );
      [78, 78, 80].forEach((v, k) => {
        img.data[i + k] = v * lit;
      });
      img.data[i + 3] = 255 * Math.min(1, (e - 1.5) / 1.2, (rim + 5 - e) / 3);
    }
  g.putImageData(img, 0, 0);
  out.edge = c.toDataURL("image/webp", 0.9);
  return out;
});
for (const [name, url] of Object.entries(pictures))
  writeFileSync(`${folder}/${name}.webp`, Buffer.from(url.split(",")[1], "base64"));
await browser.close();
