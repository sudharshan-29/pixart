import { formats } from "../constants";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };

const icons = {
  hoardings: (
    <>
      <rect x="10" y="12" width="76" height="38" rx="4" />
      <path d="M48 50v34M34 84h28M22 26h36M22 36h20" />
    </>
  ),
  metros: (
    <>
      <rect x="22" y="12" width="52" height="60" rx="12" />
      <rect x="30" y="22" width="36" height="18" rx="4" />
      <circle cx="34" cy="58" r="3" />
      <circle cx="62" cy="58" r="3" />
      <path d="M30 72l-6 12M66 72l6 12M18 84h60" />
    </>
  ),
  banners: (
    <>
      <path d="M24 14h56M30 14v64l22-12 22 12V14" />
      <path d="M20 8v82" />
    </>
  ),
  posters: (
    <>
      <rect x="22" y="10" width="52" height="76" rx="4" />
      <rect x="30" y="18" width="36" height="34" rx="2" />
      <path d="M30 62h36M30 72h22" />
    </>
  ),
  foodcarts: (
    <>
      <path d="M14 38Q48 6 82 38Z" />
      <path d="M48 38v10" />
      <rect x="24" y="48" width="48" height="24" rx="4" />
      <circle cx="34" cy="82" r="6" />
      <circle cx="62" cy="82" r="6" />
      <path d="M72 54l14-8" />
    </>
  ),
};

const Formats = () => (
  <section id="formats" className="container mx-auto px-5 pt-20 lg:pt-40 2xl:px-0">
    <h2 className="mx-auto max-w-3xl text-center text-3xl font-semibold text-neutral-900 lg:text-7xl">
      One city. Every format.
    </h2>
    <p className="mx-auto mt-6 max-w-xl text-center text-lg text-dark-100 lg:text-2xl">
      Mix and match to build a campaign that reaches people everywhere they go.
    </p>

    <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:mt-16">
      {formats.map((f) => (
        <article
          key={f.id}
          className={`flex w-[82vw] shrink-0 snap-center flex-col justify-between rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1 sm:w-[60vw] md:w-auto md:p-8 lg:p-10 ${
            f.wide ? "min-h-72 bg-gradient-to-br from-[#0b1a3a] to-[#17356b] text-white sm:min-h-80 md:col-span-2" : "min-h-72 bg-[#f5f5f7] text-neutral-900"
          }`}
        >
          <svg viewBox="0 0 96 96" className={`size-16 ${f.wide ? "text-brand" : "text-primary"}`} {...stroke} aria-hidden="true">
            {icons[f.id]}
          </svg>
          <div className="mt-10">
            <h3 className="text-3xl font-semibold">{f.title}</h3>
            <p className={`mt-3 max-w-sm text-lg ${f.wide ? "text-neutral-300" : "text-dark-100"}`}>{f.text}</p>
            <a href="#contact" className={`mt-5 inline-block font-semibold hover:underline ${f.wide ? "text-brand" : "text-primary"}`}>
              Enquire &rsaquo;
            </a>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Formats;
