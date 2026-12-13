import { useEffect, useState } from "react";
import { rng } from "./rand";

export const AD_W = 2400;
export const AD_H = 1200;

const ADS = [
  {
    brand: "Brew & Co.",
    tag: "CRAFT ROASTERY · EST. 2019",
    head: ["Wake the", "city."],
    sub: "Single-origin espresso on every corner.",
    cta: "Find a bar near you",
    c: ["#1c0a04", "#6b1d09", "#c2410c"],
    accent: "#fdba74",
    art: "sun",
  },
  {
    brand: "Volt",
    tag: "SERIES E · ZERO EMISSION",
    head: ["Charge", "ahead."],
    sub: "480 km range. 18-minute fast charge.",
    cta: "Book a city test drive",
    c: ["#021c16", "#064e3b", "#059669"],
    accent: "#a3e635",
    art: "bolt",
  },
  {
    brand: "Zest",
    tag: "100% COLD-PRESSED",
    head: ["Fresh. Loud.", "Local."],
    sub: "Pressed at 5 AM. Delivered by 8.",
    cta: "Order your daily crate",
    c: ["#500724", "#be185d", "#ea580c"],
    accent: "#fef08a",
    art: "dots",
  },
  {
    brand: "Skyline Homes",
    tag: "SKYLINE RESIDENCES · PHASE II",
    head: ["Home,", "finally."],
    sub: "Panoramic 3 & 4 BHKs above the park.",
    cta: "Schedule a private tour",
    c: ["#090d24", "#1e1b4b", "#3730a3"],
    accent: "#fbbf24",
    art: "towers",
  },
  {
    brand: "Pulse Fitness",
    tag: "PERFORMANCE CLUBS",
    head: ["No days", "off."],
    sub: "24/7 strength, recovery & turf studios.",
    cta: "Claim your free 7-day pass",
    c: ["#09090b", "#450a0a", "#b91c1c"],
    accent: "#f87171",
    art: "stripes",
  },
  {
    brand: "Aero Holidays",
    tag: "DIRECT COASTAL ROUTES",
    head: ["Go where", "it’s warm."],
    sub: "Weekend escapes starting at ₹6,499.",
    cta: "Explore summer fares",
    c: ["#082f49", "#0369a1", "#0ea5e9"],
    accent: "#fde047",
    art: "wave",
  },
  {
    brand: "Pixart",
    tag: "OUTDOOR & TRANSIT MEDIA",
    head: ["Your brand", "here."],
    sub: "Hoardings · Metro · Banners · Foodcarts",
    cta: "Launch in 48 hours",
    c: ["#061c36", "#0b3a66", "#1d8fe1"],
    accent: "#7dd3fc",
    art: "pixels",
  },
];

const ART = {
  sun(ctx, a) {
    const rg = ctx.createRadialGradient(1780, 620, 40, 1780, 620, 680);
    rg.addColorStop(0, "rgba(253, 186, 116, 0.55)");
    rg.addColorStop(0.5, "rgba(251, 146, 60, 0.16)");
    rg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rg;
    ctx.fillRect(900, 0, 1500, AD_H);

    ctx.strokeStyle = a.accent;
    ctx.lineWidth = 4;
    [420, 520, 620, 720].forEach((r, idx) => {
      ctx.globalAlpha = 0.35 - idx * 0.06;
      ctx.beginPath();
      ctx.arc(1780, 620, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = a.accent;
    ctx.beginPath();
    ctx.arc(1780, 620, 320, 0, Math.PI * 2);
    ctx.fill();
  },
  bolt(ctx, a) {
    const rg = ctx.createRadialGradient(1720, 600, 40, 1720, 600, 620);
    rg.addColorStop(0, "rgba(163, 230, 53, 0.32)");
    rg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rg;
    ctx.fillRect(900, 0, 1500, AD_H);

    ctx.globalAlpha = 0.96;
    ctx.fillStyle = a.accent;
    ctx.beginPath();
    [
      [1760, 120],
      [1400, 680],
      [1660, 680],
      [1520, 1100],
      [2060, 480],
      [1780, 480],
      [1960, 120],
    ].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fill();
  },
  dots(ctx, a) {
    const r = rng(3);
    ctx.fillStyle = a.accent;
    for (let x = 1280; x < AD_W; x += 96)
      for (let y = 60; y < AD_H; y += 96) {
        ctx.globalAlpha = 0.14 + r() * 0.65;
        ctx.beginPath();
        ctx.arc(x, y, 10 + r() * 28, 0, Math.PI * 2);
        ctx.fill();
      }
  },
  towers(ctx, a) {
    const r = rng(8);
    for (let i = 0; i < 8; i++) {
      const w = 120 + r() * 70,
        h = 380 + r() * 600,
        x = 1220 + i * 145;
      ctx.globalAlpha = 0.22 + r() * 0.3;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, AD_H - h, w, h);
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = a.accent;
      for (let y = AD_H - h + 36; y < AD_H - 40; y += 56)
        for (let wx = x + 22; wx < x + w - 26; wx += 40)
          if (r() > 0.42) ctx.fillRect(wx, y, 16, 24);
    }
  },
  stripes(ctx, a) {
    ctx.fillStyle = a.accent;
    for (let i = 0; i < 7; i++) {
      ctx.globalAlpha = 0.1 + i * 0.065;
      ctx.beginPath();
      const x = 1140 + i * 185;
      ctx.moveTo(x + 320, 0);
      ctx.lineTo(x + 500, 0);
      ctx.lineTo(x + 180, AD_H);
      ctx.lineTo(x, AD_H);
      ctx.closePath();
      ctx.fill();
    }
  },
  wave(ctx, a) {
    ctx.strokeStyle = a.accent;
    ctx.lineWidth = 10;
    for (let k = 0; k < 6; k++) {
      ctx.globalAlpha = 0.9 - k * 0.14;
      ctx.beginPath();
      for (let x = 1120; x <= AD_W; x += 14) {
        const y = 660 + k * 68 + Math.sin(x / 140 + k) * 62;
        x === 1120 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = a.accent;
    ctx.beginPath();
    ctx.arc(1960, 260, 130, 0, Math.PI * 2);
    ctx.fill();
  },
  pixels(ctx, a) {
    const r = rng(21),
      s = 86;
    ctx.fillStyle = a.accent;
    for (let x = 1280; x < AD_W; x += s)
      for (let y = 0; y < AD_H; y += s) {
        const v = r();
        if (v > 0.35) {
          ctx.globalAlpha = 0.1 + v * 0.65;
          ctx.beginPath();
          ctx.roundRect(x + 6, y + 6, s - 12, s - 12, 12);
          ctx.fill();
        }
      }
  },
};

function drawAd(ctx, i) {
  const a = ADS[i % ADS.length];
  const g = ctx.createLinearGradient(0, 0, AD_W, AD_H);
  g.addColorStop(0, a.c[0]);
  g.addColorStop(0.55, a.c[1]);
  g.addColorStop(1, a.c[2]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, AD_W, AD_H);

  // Subtle top floodlight illumination falloff
  const topLight = ctx.createLinearGradient(0, 0, 0, AD_H);
  topLight.addColorStop(0, "rgba(255,248,225,0.16)");
  topLight.addColorStop(0.45, "rgba(255,255,255,0.0)");
  topLight.addColorStop(1, "rgba(0,0,0,0.28)");
  ctx.fillStyle = topLight;
  ctx.fillRect(0, 0, AD_W, AD_H);

  ctx.save();
  ART[a.art](ctx, a);
  ctx.restore();
  ctx.globalAlpha = 1;

  // Fine architectural grid lines
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 2;
  ctx.strokeRect(84, 72, AD_W - 168, AD_H - 144);

  const font = (w, s) =>
    `${w} ${s}px "Inter Variable", -apple-system, BlinkMacSystemFont, Inter, system-ui, sans-serif`;
  ctx.textBaseline = "alphabetic";

  // Brand pill
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.font = font(700, 40);
  const bw = ctx.measureText(a.brand.toUpperCase()).width + 76;
  ctx.beginPath();
  ctx.roundRect(160, 120, bw, 76, 38);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.fillText(a.brand.toUpperCase(), 198, 172);

  // Tagline beside pill
  ctx.globalAlpha = 0.65;
  ctx.font = font(600, 28);
  ctx.fillText(a.tag, 160 + bw + 32, 168);
  ctx.globalAlpha = 1;

  // Main headline
  ctx.shadowColor = "rgba(0,0,0,0.28)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  ctx.font = font(800, 210);
  a.head.forEach((line, n) => ctx.fillText(line, 156, 480 + n * 212));
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  // Subhead
  ctx.globalAlpha = 0.88;
  ctx.font = font(500, 54);
  ctx.fillText(a.sub, 160, 910);
  ctx.globalAlpha = 1;

  // CTA pill
  ctx.font = font(700, 38);
  const cw = ctx.measureText(a.cta).width + 88;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(160, 965, cw, 82, 41);
  ctx.fill();
  ctx.fillStyle = a.c[0];
  ctx.fillText(a.cta, 204, 1020);
}

let cache = null;
export function loadAds() {
  if (!cache) {
    cache = (async () => {
      try {
        await Promise.all([
          document.fonts.load('800 120px "Inter Variable"'),
          document.fonts.load('500 50px "Inter Variable"'),
        ]);
      } catch {
        /* fall back to system font */
      }
      return ADS.map((_, i) => {
        const canvas = document.createElement("canvas");
        canvas.width = AD_W;
        canvas.height = AD_H;
        drawAd(canvas.getContext("2d"), i);
        return { canvas, url: canvas.toDataURL("image/jpeg", 0.92), ...ADS[i] };
      });
    })();
  }
  return cache;
}

export function useAds() {
  const [ads, setAds] = useState(null);
  useEffect(() => {
    let live = true;
    loadAds().then((v) => live && setAds(v));
    return () => {
      live = false;
    };
  }, []);
  return ads;
}
