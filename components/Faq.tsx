import { faqs } from "@/data/content";
import SectionHeading from "./SectionHeading";

/**
 * FAQ accordion built on native <details>/<summary>:
 * keyboard-accessible and functional with zero client JavaScript.
 */
export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="الأسئلة الشائعة"
        title="أسئلة تتكرر قبل البدء"
      />
      <div className="mt-12 space-y-4">
        {faqs.map((faq) => (
          <details
            key={faq.q}
            className="faq rounded-2xl border border-brand-100 bg-white px-6 py-5 shadow-sm"
          >
            <summary className="flex items-center justify-between gap-4 text-lg font-bold text-ink-900">
              {faq.q}
              <span aria-hidden="true" className="faq-chevron shrink-0 text-brand-600">
                ▾
              </span>
            </summary>
            <p className="mt-3 leading-8 text-ink-500">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
