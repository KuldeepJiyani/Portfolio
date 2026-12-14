// Procedural "UI screen" covers drawn on canvas. Used as WebGL textures in the hero
// and as fallback art when a project image can't load.
function rng(seed) {
  let s = 0;
  for (const ch of seed) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };

export function drawCover(p, CW = 640, CH = 480) {
  const c = document.createElement('canvas');
  c.width = CW; c.height = CH;
  const x = c.getContext('2d');
  x.scale(CW / 640, CH / 480);
  const W = 640, H = 480;
  const r = rng(p.t);
  const acc = p.c;
  // backdrop
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, acc); g.addColorStop(1, '#111');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.globalAlpha = 0.18; x.fillStyle = '#fff';
  for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(r() * W, r() * H, 80 + r() * 160, 0, 7); x.fill(); }
  x.globalAlpha = 1;

  if (p.kind === 'mobile') {
    const pw = W * 0.3, ph = pw * 2.05;
    [[-0.7, 0.12], [0.7, 0.12], [0, 0]].forEach(([o, dy]) => {
      const px = W / 2 - pw / 2 + o * pw * 0.95, py = H * 0.14 + dy * H;
      x.fillStyle = '#0d0d0d'; rr(x, px - 6, py - 6, pw + 12, ph + 12, 30);
      x.fillStyle = '#f6f5f2'; rr(x, px, py, pw, ph, 24);
      x.fillStyle = acc; rr(x, px + 12, py + 30, pw - 24, ph * 0.28, 14);
      x.fillStyle = '#d9d7d2';
      for (let k = 0; k < 4; k++) rr(x, px + 12, py + 40 + ph * 0.3 + k * 34, (pw - 24) * (0.5 + r() * 0.5), 20, 8);
    });
  } else if (p.kind === 'brand') {
    x.fillStyle = '#f6f5f2'; rr(x, W * 0.18, H * 0.2, W * 0.64, H * 0.6, 18);
    x.fillStyle = acc; x.beginPath(); x.arc(W / 2, H / 2 - 20, 70, 0, 7); x.fill();
    x.fillStyle = '#111'; x.font = '700 40px Inter Tight, sans-serif'; x.textAlign = 'center';
    x.fillText(p.t.split(' ')[0].toUpperCase(), W / 2, H / 2 + 100);
  } else {
    // dashboard / web: browser window
    const bx = W * 0.08, by = H * 0.12, bw = W * 0.84, bh = H * 0.9;
    x.fillStyle = '#f6f5f2'; rr(x, bx, by, bw, bh, 16);
    x.fillStyle = '#e4e2dd'; rr(x, bx, by, bw, 28, 16);
    ['#ff5f57', '#febc2e', '#28c840'].forEach((cl, i) => { x.fillStyle = cl; x.beginPath(); x.arc(bx + 20 + i * 16, by + 14, 5, 0, 7); x.fill(); });
    if (p.kind === 'dash') {
      x.fillStyle = '#1a1a1a'; rr(x, bx + 10, by + 38, bw * 0.17, bh - 48, 10);
      const cx = bx + bw * 0.2;
      for (let k = 0; k < 3; k++) { x.fillStyle = k === 0 ? acc : '#e9e7e2'; rr(x, cx + k * (bw * 0.26), by + 40, bw * 0.24, 70, 10); }
      x.fillStyle = '#e9e7e2'; rr(x, cx, by + 122, bw * 0.5, bh - 132, 10);
      x.fillStyle = acc;
      const n = 9, bwid = (bw * 0.5 - 40) / n;
      for (let k = 0; k < n; k++) { const h = 30 + r() * (bh - 200); rr(x, cx + 20 + k * bwid, by + bh - 20 - h, bwid * 0.6, h, 4); }
      x.fillStyle = '#e9e7e2'; rr(x, cx + bw * 0.52, by + 122, bw * 0.26, bh - 132, 10);
      x.strokeStyle = acc; x.lineWidth = 16; x.beginPath();
      x.arc(cx + bw * 0.65, by + 122 + (bh - 132) / 2, 46, -1.5, -1.5 + 6.28 * (0.4 + r() * 0.5)); x.stroke();
    } else {
      x.fillStyle = '#111'; x.font = '700 34px Inter Tight, sans-serif';
      x.fillText(p.t, bx + 30, by + 90);
      x.fillStyle = '#bdbab3'; rr(x, bx + 30, by + 110, bw * 0.4, 14, 6); rr(x, bx + 30, by + 132, bw * 0.32, 14, 6);
      x.fillStyle = acc; rr(x, bx + 30, by + 162, 120, 36, 18);
      x.fillStyle = '#e9e7e2';
      for (let k = 0; k < 3; k++) rr(x, bx + 30 + k * (bw - 60) / 3, by + 220, (bw - 60) / 3 - 14, bh - 240, 12);
      x.fillStyle = acc; x.globalAlpha = 0.85; rr(x, bx + bw * 0.55, by + 50, bw * 0.38, 150, 14); x.globalAlpha = 1;
    }
  }
  return c;
}

const cache = new Map();
export function coverURL(p) {
  if (!cache.has(p.t)) cache.set(p.t, drawCover(p, 1000, 750).toDataURL('image/jpeg', 0.86));
  return cache.get(p.t);
}
