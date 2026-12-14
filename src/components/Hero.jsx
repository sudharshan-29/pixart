import { useEffect, useState } from "react";
import { useAds } from "../lib/ads";
import Skyline from "./Skyline";

const SLIDES = 5;

const Hero = () => {
  const ads = useAds();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((v) => (v + 1) % SLIDES), 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="hero" className="mt-[7vh] flex min-h-[93vh] flex-col items-center px-5 pt-14 pb-16 text-center">
      <p className="text-sm font-semibold tracking-wide text-primary">Outdoor advertising</p>
      <h1 className="mt-3 text-5xl font-semibold tracking-tight text-neutral-900 lg:text-8xl">
        Be impossible
        <br />
        to <span className="text-brand">miss.</span>
      </h1>
      <p className="mt-5 max-w-xl text-lg text-dark-100 lg:text-2xl">
        Hoardings, metro, banners, posters and food carts, placed exactly where your city looks.
      </p>

      <div className="mt-8 flex items-center gap-6">
        <a href="#contact" className="rounded-full bg-primary px-6 py-2.5 text-lg font-semibold text-white transition-colors duration-300 hover:bg-neutral-900">
          Get a quote
        </a>
        <a href="#performance" className="text-lg font-semibold text-primary hover:underline">
          See our work &rsaquo;
        </a>
      </div>

      <div className="relative mt-14 aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#030712] via-[#0b1a3a] to-[#17356b] md:aspect-[2/1]">
        <Skyline />
        <div className="absolute bottom-0 left-1/2 flex w-[52%] -translate-x-1/2 flex-col items-center">
          <div className="relative aspect-[2/1] w-full rounded-sm border-[6px] border-[#1b2437] bg-[#1b2437] shadow-[0_0_90px_14px_rgba(57,171,246,0.45)]">
            {ads?.slice(0, SLIDES).map((a, i) => (
              <img
                key={a.brand}
                src={a.url}
                alt={`${a.brand} sample advertisement`}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
          <div className="h-[clamp(48px,9vw,120px)] w-[2.2%] min-w-[6px] bg-gradient-to-r from-[#1f2937] to-[#374151]" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
