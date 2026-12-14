import React, { useState } from "react";

const Hero = () => {
  const [cursor, setCursor] = useState({ x: 0, y: 0, px: 50, py: 50, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setCursor({
      x: nx,
      y: ny,
      px: ((e.clientX - rect.left) / rect.width) * 100,
      py: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCursor({ x: 0, y: 0, px: 50, py: 50, active: false });
  };

  return (
    <section
      id="hero"
      className="group"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <img
        src="/hero-bg.png"
        alt="Pixart Outdoor Media"
        style={{
          transform: cursor.active
            ? `translate3d(${-cursor.x * 14}px, ${-cursor.y * 10}px, 0) scale(1.04)`
            : "translate3d(0, 0, 0) scale(1.025)",
        }}
        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out will-change-transform"
      />

      {/* Subtle cursor light sheen */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(520px circle at ${cursor.px}% ${cursor.py}%, rgba(255,255,255,0.28), transparent 65%)`,
        }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div
        style={{
          transform: cursor.active
            ? `translate3d(${cursor.x * 6}px, ${cursor.y * 4}px, 0)`
            : "translate3d(0, 0, 0)",
        }}
        className="absolute inset-x-0 bottom-8 sm:bottom-12 lg:bottom-16 z-10 flex flex-col items-center text-center px-5 transition-transform duration-500 ease-out"
      >
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#1d1d1f] transition-transform duration-300 ease-out hover:-translate-y-0.5">
          Big ideas start here.
        </h1>

        <p className="mt-2 sm:mt-3 text-base sm:text-xl lg:text-2xl font-regular text-[#1d1d1f]/80">
          Pixart Outdoor &amp; Transit Media.
        </p>

        <a
          href="#features"
          className="mt-5 inline-flex items-center justify-center rounded-full bg-[#0071e3] px-6 py-2.5 text-sm sm:text-base font-medium text-white transition-all duration-300 ease-out hover:bg-[#0077ed] hover:scale-[1.04] hover:-translate-y-0.5 hover:shadow-lg"
        >
          Learn more
        </a>
      </div>
    </section>
  );
};

export default Hero;
