import { proofPlaceholders } from "@/data/content";
import SectionHeading from "./SectionHeading";

/**
 * Social-proof layout with HONEST placeholders.
 * Deliberately no invented names, quotes, logos, or star ratings:
 * a real page fills these slots only with verified, permitted proof.
 */
export default function SocialProof() {
  return (
    <section
      id="proof"
      aria-label="قسم الإثبات الاجتماعي (أماكن مخصصة تجريبية)"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6"
    >
      <SectionHeading
        eyebrow="الإثبات الاجتماعي"
        title="أماكن مخصصة — بلا شهادات مختلقة"
        description="هذا القسم يعرض تخطيط الإثبات الاجتماعي كما سيظهر في صفحة حقيقية، لكن محتواه عناصر نائبة مُعلّمة بوضوح لأن الخدمة خيالية ولا يوجد عملاء فعليون."
      />
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {proofPlaceholders.map((item) => (
          <li
            key={item.label}
            className="rounded-3xl border-2 border-dashed border-brand-100 bg-brand-50/60 p-7 text-center"
          >
            <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-700">
              عنصر نائب تجريبي
            </span>
            <h3 className="mt-4 text-lg font-bold text-ink-900">{item.label}</h3>
            <p className="mt-2 leading-8 text-ink-500">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
