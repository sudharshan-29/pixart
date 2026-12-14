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
    <section id="hero" className="mt-[7vh] flex flex-col items-center px-5 pt-8 pb-8 text-center sm:min-h-[93vh] sm:pt-14 sm:pb-16">
      <p className="text-sm font-semibold tracking-wide text-primary">Outdoor advertising</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-neutral-900 sm:text-6xl lg:text-8xl">
        Be impossible
        <br />
        to <span className="text-brand">miss.</span>
      </h1>
      <p className="mt-4 max-w-xl text-base text-dark-100 sm:mt-5 sm:text-lg lg:text-2xl">
        Hoardings, metro, banners, posters and food carts, placed exactly where your city looks.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:mt-8 sm:gap-6">
        <a href="#contact" className="rounded-full bg-primary px-5 py-2.5 text-base font-semibold text-white transition-colors duration-300 hover:bg-neutral-900 sm:px-6 sm:text-lg">
          Get a quote
        </a>
        <a href="#performance" className="text-base font-semibold text-primary hover:underline sm:text-lg">
          See our work &rsaquo;
        </a>
      </div>

      <div className="relative mt-10 aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-2xl bg-gradient-to-b from-[#030712] via-[#0b1a3a] to-[#17356b] sm:mt-14 sm:aspect-[16/9] sm:rounded-[2rem] md:aspect-[2/1]">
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
