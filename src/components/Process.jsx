import { steps } from "../constants";

const Process = () => (
  <section id="process" className="container mx-auto px-5 pb-32 2xl:px-0">
    <h2 className="mx-auto max-w-3xl text-center text-3xl font-semibold text-neutral-900 lg:text-6xl">
      From brief to billboard in four steps.
    </h2>
    <ol className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((s) => (
        <li key={s.n} className="rounded-3xl bg-[#f5f5f7] p-8">
          <span className="text-5xl font-semibold text-brand">{s.n}</span>
          <h3 className="mt-6 text-2xl font-semibold text-neutral-900">{s.title}</h3>
          <p className="mt-3 text-dark-100">{s.text}</p>
        </li>
      ))}
    </ol>
  </section>
);

export default Process;
