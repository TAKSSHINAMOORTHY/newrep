const { sin, cos, PI, hypot } = Math;
const tau = 2 * PI,
  cyan = "#68e9ff",
  pink = "#ef95ff",
  purple = "#9984ff",
  mint = "#6cffc5",
  white = "#eaf6ff";
const colors = [cyan, purple, pink, mint];
const range = (n) => Array.from({ length: n }, (_, i) => i);
function dot(c, x, y, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.fill();
}
function line(c, x, y, X, Y, color, w = 1) {
  c.strokeStyle = color;
  c.lineWidth = w;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(X, Y);
  c.stroke();
}
function panel(c, x, y, w, h, r, color, edge) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = color;
  c.fill();
  if (edge) {
    c.lineWidth = 1.6;
    c.strokeStyle = edge;
    c.stroke();
  }
}
function text(c, s, x, y, size = 20, color = white) {
  c.fillStyle = color;
  c.font = "600 " + size + 'px "Manrope Variable",sans-serif';
  c.fillText(s, x, y);
}
function glow(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, color + "00");
  dot(c, x, y, r, g);
}
function field(c, t, a, p, age) {
  const nodes = range(89).map((i) => {
    const x = 37 + (i % 13) * 44 + 16 * sin(i * 18 + t * 0.61),
      y = 31 + Math.floor(i / 13) * 29 + 15 * cos(t * 0.47 + i * 7);
    const d = hypot(x - p.x, y - p.y);
    const force =
      (p.active ? Math.max(0, 1 - d / 96) * 0.54 : 0) -
      0.21 * Math.exp(-(((d - age * 420) / 39) ** 2));
    return [x + (p.x - x) * force, y + (p.y - y) * force, d];
  });
  nodes.forEach(([x, y, d], i) => {
    const bright =
      (p.active && d < 85) ||
      Math.abs(d - age * 420) < 44 ||
      Math.abs(x - (((t * 123 + 70) % 740) - 70)) < 32;
    for (let j = i + 1; j < nodes.length; j++) {
      const [u, v] = nodes[j],
        dist = hypot(x - u, y - v);
      if (dist > 74) continue;
      c.globalAlpha = (1 - dist / 74) * (bright ? 1 : 0.58);
      line(c, x, y, u, v, bright ? cyan : purple, 1.6);
    }
    c.globalAlpha = 1;
    const color = colors[(i + a) % 4];
    if (bright) glow(c, x, y, 16, color);
    dot(c, x, y, bright ? 4 : 2.5, bright ? white : color);
  });
}
function strands(c, t, a, p, helix) {
  const count = helix ? 2 : 24;
  const bend = p.active ? p.y - 119 : 0;
  const wave = (x, i) => {
    const phase = x * 0.022 + t * (a % 2 ? -1 : 1);
    const force = Math.exp(-(((x - p.x) / 102) ** 2)) * bend * 0.55;
    return (
      119 +
      force +
      (helix
        ? sin(phase + i * PI) * 67
        : sin(x * (0.012 + 0.005 * (a % 4)) + t + i * 0.09) * 48 +
          cos(x * 0.021 - t * 0.74 + i * 0.19) * 29)
    );
  };
  for (let i = 0; i < count; i++) {
    const color = i < count / 2 ? cyan : pink;
    c.globalAlpha = helix ? 1 : 0.54;
    for (let x = 22; x < 578; x += 3) {
      const y = wave(x, i);
      line(c, x, y, x + 3, wave(x + 3, i), color, helix ? 2.5 : 1.2);
      if (helix && x % 15 === 7) {
        if (!i) line(c, x, y, x, wave(x, 1), purple + "99", 1.5);
        dot(c, x, y, 4, color);
      }
    }
    if (!helix) {
      const x = 24 + ((t * 88 + i * 73) % 550);
      dot(c, x, wave(x, i), 2.7, white);
    }
  }
}
function network(c, t, a, p) {
  const layers = [4, 7, 6, 3].map((n, i) =>
    range(n).map((j) => [
      65 + i * 156 + 6 * cos(t + j),
      196 + (j - (n - 1) / 2) * 46 + 4 * sin(t + i + j),
    ]),
  );
  const picked = layers.map((l, i) =>
    p.active && i === 0
      ? Math.max(0, Math.min(3, Math.round((p.y - 127) / 46)))
      : (a * (i + 1) + i + Math.floor(t / 3.5)) % l.length,
  );
  layers.forEach((l, i) => {
    if (!i) return;
    l.forEach(([x, y], j) =>
      layers[i - 1].forEach(([u, v], k) => {
        const active = picked[i] === j && picked[i - 1] === k;
        line(c, u, v, x, y, active ? mint : "#707bba55", active ? 3 : 1.2);
        const phase = (t * 0.8 + i * 0.66) % 1;
        if (active || j === (k + a) % l.length)
          dot(
            c,
            u + (x - u) * phase,
            v + (y - v) * phase,
            active ? 6 : 3,
            active ? white : purple,
          );
      }),
    );
  });
  layers.forEach((l, i) =>
    l.forEach(([x, y], j) => {
      const on = j === picked[i];
      glow(c, x, y, on ? 38 : 17, on ? mint : purple);
      dot(c, x, y, 12, on ? white : colors[i]);
      dot(c, x, y, 8, on ? mint : "#161b44");
    }),
  );
  text(c, "Input", 36, 382);
  text(c, "Hidden layers", 231, 382);
  text(c, "Output", 495, 382);
}
function vision(c, t, a, p) {
  const cars = range(4).map((i) => [
    95 + 410 * (0.5 + 0.5 * sin(0.44 * t + i * 1.6)),
    72 + i * 83,
  ]);
  for (let i = 0; i < 4; i++) {
    const [x, y] = cars[i];
    c.setLineDash([23, 17]);
    line(c, 0, y + 41, 600, y + 41, "#50608b", 2);
    c.setLineDash([]);
    const selected = i === a % 4 || (p.active && hypot(x - p.x, y - p.y) < 66);
    const color = selected ? mint : colors[i];
    c.save();
    c.translate(x, y);
    if (cos(0.44 * t + i * 1.6) < 0) c.rotate(PI);
    for (const side of [-1, 1]) {
      for (const dx of [-31, 21])
        panel(c, dx, side * 21 - 4, 15, 8, 3, "#01030a");
      glow(c, 52, side * 13, 23, cyan);
    }
    panel(c, -49, -22, 98, 44, 12, colors[(i + 1) % 4]);
    panel(c, -29, -19, 55, 38, 9, "#101b37");
    panel(c, -19, -16, 31, 32, 4, colors[(i + 1) % 4]);
    for (const side of [-1, 1]) {
      panel(c, 43, side * 13 - 5, 6, 10, 3, white);
      panel(c, -49, side * 13 - 5, 5, 10, 2, "#ff6a72");
    }
    c.restore();
    panel(c, x - 59, y - 31, 118, 62, 3, "#00000000", color);
    if (selected) {
      text(c, "TRACK 0" + (i + 1), x - 52, y - 37, 17, mint);
      line(c, x, y + 31, 300, 392, mint + "80", 2);
    }
  }
  const scan = p.active ? p.x : 300 + 290 * sin(t * 1.7);
  line(c, scan, 0, scan, 400, cyan + "99", 2);
}
function browser(c, x, y, w, h, title) {
  panel(c, x, y, w, h, 18, "#131933", "#7779c4");
  for (let i = 0; i < 3; i++)
    dot(c, x + 24 + 18 * i, y + 25, 5, [pink, "#ffcf71", mint][i]);
  text(c, title, x + 89, y + 32, 19);
  line(c, x, y + 49, x + w, y + 49, "#444f78");
}
function storefront(c, t, a, p) {
  c.save();
  c.translate(0, 6 * sin(t));
  browser(c, 38, 47, 420, 285, "Storefront.jsx");
  for (let i = 0; i < 9; i++) {
    const x = 85 + (i % 3) * 19,
      y = 119 + i * 23;
    text(c, String(i + 1), 56, y + 5, 15, "#8999c6");
    const w = 45 + 30 * (1 + sin(i * 47 + a));
    panel(c, x, y - 4, w, 8, 4, colors[i % 4]);
    panel(
      c,
      x + w + 10,
      y - 4,
      86 * (0.6 + 0.39 * cos(t * 1.4 - i * 0.7)),
      8,
      4,
      "#515d99",
    );
  }
  c.restore();
  const dx = p.active ? (p.x - 300) * 0.08 : 10 * cos(t * 0.75);
  c.save();
  c.translate(dx, 8 * cos(t * 1.23));
  panel(c, 329, 66, 208, 302, 26, "#252c54", "#a7b6ff");
  panel(c, 341, 78, 184, 278, 18, "#10152c");
  panel(c, 405, 87, 56, 6, 3, "#58659a");
  const pick = (a + Math.floor(t / 4)) % 4;
  const color = colors[pick];
  glow(c, 432, 190, 85, color);
  c.save();
  c.translate(432, 188);
  c.rotate(0.12 * sin(t * 1.7));
  c.fillStyle = color;
  c.fill(
    new Path2D(
      "M-24 -60 Q0 -36 24 -60 L72 -35 54 -4 38 -13 38 60 -38 60 -38 -13 -54 -4 -72 -35Z",
    ),
  );
  text(c, "</>", -19, 6, 22, "#181f42");
  c.restore();
  for (let i = 0; i < 4; i++)
    dot(c, 397 + 24 * i, 275, i === pick ? 8 : 5, colors[i]);
  panel(c, 358, 295, 150, 42, 10, color);
  text(c, ["Arctic", "Iris", "Orchid", "Mint"][pick], 404, 323, 21, "#0e1032");
  c.restore();
}
function responsive(c, t, a, p) {
  const w = p.active
    ? 245 + 285 * ((p.x / 600 + a * 0.39) % 1)
    : 385 + (a % 2 ? -1 : 1) * 135 * cos(t * 0.75);
  const x = 300 - w / 2;
  browser(c, x, 34, w, 326, "Layout.jsx");
  const cols = w > 425 ? 3 : w > 320 ? 2 : 1;
  const gap = 13,
    cw = (w - 44 - (cols - 1) * gap) / cols;
  panel(c, x + 22, 105, w - 44, 93, 10, "#42328a");
  text(c, "Build for", x + 40, 141, 22);
  text(c, "every screen.", x + 40, 172, 22, cyan);
  for (let i = 0; i < cols; i++) {
    const left = x + 22 + i * (cw + gap);
    panel(c, left, 218, cw, 118, 10, "#222b51");
    for (let j = 0; j < 5; j++) {
      const h = 26 + 17 * sin(t * 1.8 + j * 0.75 + i);
      panel(
        c,
        left + 13 + (j * (cw - 24)) / 5,
        286 - h,
        (cw - 24) / 7,
        h,
        4,
        colors[(i + a) % 4],
      );
    }
    panel(c, left + 14, 302, cw * 0.65, 7, 3, "#a2aed8");
    panel(c, left + 14, 316, cw * 0.44, 5, 2, "#616d95");
  }
  line(c, x, 380, x + w, 380, purple, 2);
  dot(c, x, 380, 5, cyan);
  dot(c, x + w, 380, 5, cyan);
}
export function drawScene(c, title, t, a, p, age) {
  c.save();
  switch (title) {
    case "Neural field":
      field(c, t, a, p, age);
      break;
    case "Double helix":
      strands(c, t, a, p, true);
      break;
    case "Signal waves":
      strands(c, t, a, p, false);
      break;
    case "Storefront":
      storefront(c, t, a, p);
      break;
    case "Responsive UI":
      responsive(c, t, a, p);
      break;
    case "Computer vision":
      vision(c, t, a, p);
      break;
    case "Neural network":
      network(c, t, a, p);
      break;
  }
  c.restore();
}
