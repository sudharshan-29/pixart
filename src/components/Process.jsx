import { steps } from "../constants";

const Process = () => (
  <section id="process" className="container mx-auto px-5 pb-20 lg:pb-32 2xl:px-0">
    <h2 className="mx-auto max-w-3xl text-center text-3xl font-semibold text-neutral-900 lg:text-6xl">
      From brief to billboard in four steps.
    </h2>
    <ol className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:mt-16 lg:grid-cols-4">
      {steps.map((s) => (
        <li key={s.n} className="w-[76vw] shrink-0 snap-center rounded-3xl bg-[#f5f5f7] p-7 sm:w-[55vw] md:w-auto md:p-8">
          <span className="text-5xl font-semibold text-brand">{s.n}</span>
          <h3 className="mt-6 text-2xl font-semibold text-neutral-900">{s.title}</h3>
          <p className="mt-3 text-dark-100">{s.text}</p>
        </li>
      ))}
    </ol>
  </section>
);

export default Process;
