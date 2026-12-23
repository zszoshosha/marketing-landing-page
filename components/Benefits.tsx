import { benefits } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Benefits() {
  return (
    <section id="benefits" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="لماذا صفحة هبوط مخصصة؟"
        title="مزايا مصممة للتحويل، لا للزينة"
        description="كل قرار في هذه الصفحة — من غياب الصور الثقيلة إلى قصر النموذج — هدفه أن يفهم الزائر العرض ويتصرف بسرعة."
      />
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit) => (
          <li
            key={benefit.title}
            className="rounded-3xl border border-brand-100 bg-white p-7 shadow-sm transition hover:shadow-md"
          >
            <span aria-hidden="true" className="text-3xl">
              {benefit.icon}
            </span>
            <h3 className="mt-4 text-xl font-bold text-ink-900">
              {benefit.title}
            </h3>
            <p className="mt-2 leading-8 text-ink-500">{benefit.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
