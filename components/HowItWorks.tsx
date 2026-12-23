import { steps } from "@/data/content";

export default function HowItWorks() {
  return (
    <section id="how" className="bg-brand-900 py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold tracking-wide text-brand-100">
            كيف يعمل؟
          </p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            ثلاث خطوات من الفكرة إلى القياس
          </h2>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-3xl bg-white/5 p-7 ring-1 ring-white/10"
            >
              <span
                aria-hidden="true"
                className="grid h-11 w-11 place-items-center rounded-full bg-brand-500 text-lg font-extrabold text-white"
              >
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 leading-8 text-brand-100">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
