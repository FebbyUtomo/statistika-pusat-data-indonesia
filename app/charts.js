// Grafik canvas tanpa pustaka luar: garis, batang vertikal, dan batang
// horizontal. Setiap fungsi menerima canvas + deret {label, value} dan
// menggambar sumbu, grid, label nilai, serta tooltip saat kursor bergerak.
// Semua ukuran dihitung dari lebar canvas saat digambar, jadi grafik
// mengikuti lebar kartu dan tetap tajam di layar retina (devicePixelRatio).

const INK = "#16283c";
const MUTED = "#5d6f81";
const GRID = "#e2e8ef";
const BLUE = "#1e40af";
const TEAL = "#0d7a6f";
const AMBER = "#c26a06";
const RED = "#b42318";

function prep(canvas, heightPx) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || canvas.parentElement.clientWidth || 640;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(heightPx * dpr);
  canvas.style.height = heightPx + "px";
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h: heightPx };
}

// Rentang sumbu yang "bagus": dibulatkan ke kelipatan langkah yang wajar.
function axisRange(values, includeZero) {
  let lo = Math.min(...values);
  let hi = Math.max(...values);
  if (includeZero) lo = Math.min(0, lo);
  if (lo === hi) { lo -= 1; hi += 1; }
  const span = hi - lo;
  lo -= span * 0.1;
  hi += span * 0.16;
  return { lo, hi };
}

function gridlines(ctx, box, lo, hi, unit) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.lineWidth = 1;
  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  // Desimal sumbu mengikuti rentang, supaya label tidak kembar
  // (mis. dua gridline "1,0%" pada deret laju penduduk 0,92–1,13%).
  const span = hi - lo;
  const dec = span < 1 ? 2 : span < 10 ? 1 : 0;
  for (let i = 0; i <= 4; i++) {
    const v = lo + ((hi - lo) * i) / 4;
    const y = box.bottom - ((v - lo) / (hi - lo)) * box.height;
    ctx.beginPath();
    ctx.moveTo(box.left, y);
    ctx.lineTo(box.right, y);
    ctx.stroke();
    ctx.fillText(axisLabel(v, unit, dec), box.left - 8, y);
  }
}

function axisLabel(v, unit, dec = 1) {
  if (unit === "%") return v.toFixed(dec).replace(".", ",") + "%";
  if (unit === "jt") return trimNum(v);
  if (unit === "T") return "Rp" + Math.round(v).toLocaleString("id-ID") + " T";
  return trimNum(v);
}

function trimNum(v) {
  return Number.isInteger(v) ? String(v) : v.toFixed(1).replace(".", ",");
}

export function formatValue(v, unit) {
  if (unit === "%") return v.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "%";
  if (unit === "jt") return v.toLocaleString("id-ID", { maximumFractionDigits: 2 }) + " jt";
  if (unit === "T") return "Rp" + v.toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " T";
  if (unit === "Rp jt") return "Rp" + v.toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " jt";
  return v.toLocaleString("id-ID", { maximumFractionDigits: 2 });
}

function xLabels(ctx, box, labels) {
  ctx.fillStyle = MUTED;
  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  labels.forEach((lab, i) => {
    const x = box.left + (box.width * (labels.length === 1 ? 0.5 : i / (labels.length - 1)));
    ctx.fillText(String(lab), x, box.bottom + 9);
  });
}

function plotBox(w, h) {
  const box = { left: 58, right: w - 16, top: 16, bottom: h - 32 };
  box.width = box.right - box.left;
  box.height = box.bottom - box.top;
  return box;
}

// ---- Grafik garis ----
export function drawLineChart(canvas, points, options = {}) {
  const { unit = "", color = TEAL, area = true } = options;
  const { ctx, w, h } = prep(canvas, 264);
  const values = points.map((p) => p.value);
  const { lo, hi } = axisRange(values, false);
  const box = plotBox(w, h);
  const atX = (i) => box.left + (box.width * (points.length === 1 ? 0.5 : i / (points.length - 1)));
  const atY = (v) => box.bottom - ((v - lo) / (hi - lo)) * box.height;
  gridlines(ctx, box, lo, hi, unit);
  xLabels(ctx, box, points.map((p) => p.label));

  if (area) {
    const grad = ctx.createLinearGradient(0, box.top, 0, box.bottom);
    grad.addColorStop(0, color + "2e");
    grad.addColorStop(1, color + "00");
    ctx.beginPath();
    points.forEach((p, i) => (i === 0 ? ctx.moveTo(atX(i), atY(p.value)) : ctx.lineTo(atX(i), atY(p.value))));
    ctx.lineTo(atX(points.length - 1), box.bottom);
    ctx.lineTo(atX(0), box.bottom);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
  }
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(atX(i), atY(p.value)) : ctx.lineTo(atX(i), atY(p.value))));
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.font = "bold 12px system-ui, sans-serif";
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(atX(i), atY(p.value), 4.5, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(formatValue(p.value, unit), atX(i), atY(p.value) - 9);
  });
  attachTooltip(canvas, points, atX, atY, unit);
}

// ---- Grafik batang vertikal (menangani nilai negatif di bawah nol) ----
export function drawBarChart(canvas, items, options = {}) {
  const { unit = "", color = BLUE, highlightLast = false } = options;
  const { ctx, w, h } = prep(canvas, 264);
  const values = items.map((p) => p.value);
  const { lo, hi } = axisRange(values, true);
  const box = plotBox(w, h);
  const atY = (v) => box.bottom - ((v - lo) / (hi - lo)) * box.height;
  const yZero = atY(0);
  gridlines(ctx, box, lo, hi, unit);
  xLabels(ctx, box, items.map((p) => p.label));
  const slot = box.width / items.length;
  const barW = Math.min(48, slot * 0.6);
  ctx.font = "bold 12px system-ui, sans-serif";
  items.forEach((item, i) => {
    const x = box.left + slot * i + (slot - barW) / 2;
    const yVal = atY(item.value);
    const top = Math.min(yVal, yZero);
    const height = Math.max(Math.abs(yZero - yVal), 2);
    const isLast = highlightLast && i === items.length - 1;
    ctx.fillStyle = item.value < 0 ? RED : isLast ? AMBER : color;
    ctx.beginPath();
    ctx.roundRect(x, top, barW, height, [5, 5, 0, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.textBaseline = item.value < 0 ? "top" : "bottom";
    ctx.fillText(formatValue(item.value, unit), x + barW / 2, item.value < 0 ? yVal + 6 : yVal - 6);
  });
  attachTooltip(canvas, items, (i) => box.left + slot * i + slot / 2, atY, unit);
}

// ---- Grafik batang horizontal (untuk daftar panjang: provinsi, sektor) ----
// items: [{name, value}] atau [{label, value}]; options: {unit, color,
// labelWidth, rowHeight, valueText} — valueText(item) mengembalikan teks
// yang ditulis di ujung batang.
export function drawHBarChart(canvas, items, options = {}) {
  const {
    unit = "jt",
    color = TEAL,
    labelWidth = 150,
    rowHeight = 42,
    valueText = null,
  } = options;
  const height = items.length * rowHeight + 34;
  const { ctx, w } = prep(canvas, height);
  const max = Math.max(...items.map((p) => p.value)) * 1.15;
  const barX = labelWidth;
  const barW = w - barX - 92;
  ctx.font = "13px system-ui, sans-serif";
  items.forEach((item, i) => {
    const y = 16 + i * rowHeight;
    const label = item.name ?? item.label;
    ctx.fillStyle = INK;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(fitLabel(ctx, label, labelWidth - 12), barX - 10, y + 12);
    const bw = Math.max((item.value / max) * barW, 2);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(barX, y, bw, 24, [0, 5, 5, 0]);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    const text = valueText ? valueText(item) : formatValue(item.value, unit);
    ctx.fillText(text, barX + bw + 8, y + 12);
  });
}

// Potong label agar muat di kolomnya, dengan "…" di ujung.
function fitLabel(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let cut = text.length;
  while (cut > 1 && ctx.measureText(text.slice(0, cut) + "…").width > maxWidth) cut--;
  return text.slice(0, cut) + "…";
}

// ---- Tooltip hover (satu elemen bersama untuk semua grafik) ----
let tipEl = null;
function attachTooltip(canvas, points, atX, atY, unit) {
  canvas.addEventListener("mousemove", (ev) => {
    const rect = canvas.getBoundingClientRect();
    const mx = ev.clientX - rect.left;
    let best = 0;
    let bestD = Infinity;
    points.forEach((p, i) => {
      const d = Math.abs(atX(i) - mx);
      if (d < bestD) { bestD = d; best = i; }
    });
    if (bestD > 44) { hideTip(); return; }
    if (!tipEl) {
      tipEl = document.createElement("div");
      tipEl.className = "chart-tip";
      document.body.appendChild(tipEl);
    }
    const p = points[best];
    tipEl.textContent = (p.label ?? p.name ?? "") + ": " + formatValue(p.value, unit);
    tipEl.style.display = "block";
    tipEl.style.left = Math.min(window.innerWidth - 180, ev.clientX + 12) + "px";
    tipEl.style.top = ev.clientY - 36 + "px";
  });
  canvas.addEventListener("mouseleave", hideTip);
}
function hideTip() {
  if (tipEl) tipEl.style.display = "none";
}

export const CHART_COLORS = { blue: BLUE, teal: TEAL, amber: AMBER, red: RED };
