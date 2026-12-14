import { useEffect, useState } from "react";
import { rng } from "./rand";

// Sample (fictional) campaign creatives, drawn with canvas so the site needs
// no image assets. Swap these for real client work whenever it's available.
export const AD_W = 1200;
export const AD_H = 600;

const ADS = [
  { brand: "Brew & Co.", head: ["Wake the", "city."], sub: "Fresh roast on every corner.", c: ["#431407", "#c2410c"], accent: "#fdba74", art: "sun" },
  { brand: "Volt", head: ["Charge", "ahead."], sub: "The all-electric city car.", c: ["#022c22", "#047857"], accent: "#a3e635", art: "bolt" },
  { brand: "Zest", head: ["Fresh. Loud.", "Local."], sub: "Cold-pressed juice, daily.", c: ["#be185d", "#f59e0b"], accent: "#fef08a", art: "dots" },
  { brand: "Skyline Homes", head: ["Home,", "finally."], sub: "Bookings now open.", c: ["#172554", "#4338ca"], accent: "#fbbf24", art: "towers" },
  { brand: "Pulse Fitness", head: ["No days", "off."], sub: "Your first week is free.", c: ["#111827", "#b91c1c"], accent: "#f87171", art: "stripes" },
  { brand: "Aero Holidays", head: ["Go where", "it’s warm."], sub: "Fares that feel like a holiday.", c: ["#0c4a6e", "#38bdf8"], accent: "#fde047", art: "wave" },
  { brand: "Pixart", head: ["Your brand", "here."], sub: "Hoardings · Metro · Banners · Posters", c: ["#0b3a66", "#39abf6"], accent: "#ffffff", art: "pixels" },
];

const ART = {
  sun(ctx, a) {
    ctx.globalAlpha = 0.28;
    ctx.strokeStyle = a.accent;
    ctx.lineWidth = 3;
    [250, 310, 370].forEach((r) => {
      ctx.beginPath();
      ctx.arc(900, 320, r, 0, 7);
      ctx.stroke();
    });
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = a.accent;
    ctx.beginPath();
    ctx.arc(900, 320, 190, 0, 7);
    ctx.fill();
  },
  bolt(ctx, a) {
    ctx.globalAlpha = 0.15;
    ctx.fillStyle = a.accent;
    ctx.beginPath();
    ctx.arc(860, 300, 280, 0, 7);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    [[880, 60], [700, 340], [830, 340], [760, 550], [1030, 240], [890, 240], [980, 60]].forEach(([x, y], i) =>
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
    );
    ctx.closePath();
    ctx.fill();
  },
  dots(ctx, a) {
    const r = rng(3);
    ctx.fillStyle = a.accent;
    for (let x = 640; x < 1200; x += 56)
      for (let y = 30; y < 600; y += 56) {
        ctx.globalAlpha = 0.15 + r() * 0.7;
        ctx.beginPath();
        ctx.arc(x, y, 6 + r() * 16, 0, 7);
        ctx.fill();
      }
  },
  towers(ctx, a) {
    const r = rng(8);
    for (let i = 0; i < 7; i++) {
      const w = 70 + r() * 40, h = 200 + r() * 300, x = 640 + i * 80;
      ctx.globalAlpha = 0.25 + r() * 0.35;
      ctx.fillStyle = "#fff";
      ctx.fillRect(x, 600 - h, w, h);
      ctx.globalAlpha = 0.8;
      ctx.fillStyle = a.accent;
      for (let y = 600 - h + 20; y < 580; y += 34)
        for (let wx = x + 12; wx < x + w - 14; wx += 24) if (r() > 0.45) ctx.fillRect(wx, y, 10, 14);
    }
  },
  stripes(ctx, a) {
    ctx.fillStyle = a.accent;
    for (let i = 0; i < 7; i++) {
      ctx.globalAlpha = 0.14 + i * 0.07;
      ctx.beginPath();
      const x = 600 + i * 90;
      ctx.moveTo(x + 160, 0);
      ctx.lineTo(x + 250, 0);
      ctx.lineTo(x + 90, 600);
      ctx.lineTo(x, 600);
      ctx.closePath();
      ctx.fill();
    }
  },
  wave(ctx, a) {
    ctx.strokeStyle = a.accent;
    ctx.lineWidth = 6;
    for (let k = 0; k < 6; k++) {
      ctx.globalAlpha = 0.9 - k * 0.14;
      ctx.beginPath();
      for (let x = 560; x <= 1200; x += 8) {
        const y = 330 + k * 36 + Math.sin(x / 70 + k) * 34;
        x === 560 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = a.accent;
    ctx.beginPath();
    ctx.arc(980, 130, 70, 0, 7);
    ctx.fill();
  },
  pixels(ctx, a) {
    const r = rng(21), s = 50;
    ctx.fillStyle = a.accent;
    for (let x = 640; x < 1200; x += s)
      for (let y = 0; y < 600; y += s) {
        const v = r();
        if (v > 0.35) {
          ctx.globalAlpha = 0.1 + v * 0.7;
          ctx.fillRect(x + 3, y + 3, s - 6, s - 6);
        }
      }
  },
};

function drawAd(ctx, i) {
  const a = ADS[i % ADS.length];
  const g = ctx.createLinearGradient(0, 0, AD_W, AD_H);
  g.addColorStop(0, a.c[0]);
  g.addColorStop(1, a.c[1]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, AD_W, AD_H);

  ctx.save();
  ART[a.art](ctx, a);
  ctx.restore();
  ctx.globalAlpha = 1;

  const font = (w, s) => `${w} ${s}px "Inter Variable", Inter, system-ui, sans-serif`;
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  ctx.font = font(700, 26);
  const bw = ctx.measureText(a.brand.toUpperCase()).width + 44;
  ctx.beginPath();
  ctx.roundRect(100, 56, bw, 48, 24);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.fillText(a.brand.toUpperCase(), 122, 90);

  ctx.font = font(800, 110);
  a.head.forEach((line, n) => ctx.fillText(line, 100, 260 + n * 112));
  ctx.globalAlpha = 0.85;
  ctx.font = font(500, 34);
  ctx.fillText(a.sub, 102, 540);
  ctx.globalAlpha = 1;
}

let cache = null;
export function loadAds() {
  if (!cache) {
    cache = (async () => {
      try {
        await Promise.all([document.fonts.load('800 60px "Inter Variable"'), document.fonts.load('500 30px "Inter Variable"')]);
      } catch {
        /* fall back to system font */
      }
      return ADS.map((_, i) => {
        const canvas = document.createElement("canvas");
        canvas.width = AD_W;
        canvas.height = AD_H;
        drawAd(canvas.getContext("2d"), i);
        return { canvas, url: canvas.toDataURL("image/jpeg", 0.9), ...ADS[i] };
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
