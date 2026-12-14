import { useMemo } from "react";
import { rng } from "../lib/rand";

// Procedural night skyline used behind the hero billboard
const Skyline = () => {
  const { stars, back, front, windows } = useMemo(() => {
    const r = rng(7);
    const stars = Array.from({ length: 46 }, () => ({ x: r() * 1200, y: r() * 280, r: 0.6 + r() * 1.4, o: 0.3 + r() * 0.7 }));
    const row = (minH, maxH, minW, maxW) => {
      const out = [];
      for (let x = -20; x < 1220; ) {
        const w = minW + r() * (maxW - minW);
        out.push({ x, w, h: minH + r() * (maxH - minH) });
        x += w + r() * 6;
      }
      return out;
    };
    const back = row(130, 300, 50, 110);
    const front = row(60, 190, 60, 130);
    const windows = [];
    front.forEach((b) => {
      for (let y = 600 - b.h + 14; y < 584; y += 20)
        for (let x = b.x + 9; x < b.x + b.w - 12; x += 16)
          if (r() > 0.62) windows.push({ x, y, c: r() > 0.8 ? "#39abf6" : "#fde68a", o: 0.45 + r() * 0.5 });
    });
    return { stars, back, front, windows };
  }, []);

  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
      ))}
      {back.map((b, i) => (
        <rect key={i} x={b.x} y={600 - b.h} width={b.w} height={b.h} fill="#12234d" />
      ))}
      {front.map((b, i) => (
        <rect key={i} x={b.x} y={600 - b.h} width={b.w} height={b.h} fill="#0a1330" />
      ))}
      {windows.map((w, i) => (
        <rect key={i} x={w.x} y={w.y} width="6" height="9" rx="1" fill={w.c} opacity={w.o} />
      ))}
    </svg>
  );
};

export default Skyline;
