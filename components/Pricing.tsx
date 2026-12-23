import { plans } from "@/data/content";
import SectionHeading from "./SectionHeading";

/** Fictional, clearly-labeled demo pricing — not a real offer. */
export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="الباقات"
          title="باقات توضيحية (أسعار تجريبية)"
          description="الأسعار التالية خيالية ومُعلّمة كتجريبية، وهدفها عرض تخطيط قسم التسعير فقط — لا يوجد اشتراك أو دفع في هذا النموذج."
        />
        <ul className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <li
              key={plan.name}
              className={
                plan.featured
                  ? "relative rounded-3xl border-2 border-brand-600 bg-brand-50 p-8 shadow-lg shadow-brand-600/10"
                  : "rounded-3xl border border-brand-100 bg-white p-8 shadow-sm"
              }
            >
              {plan.featured ? (
                <span className="absolute -top-3.5 start-8 rounded-full bg-brand-600 px-4 py-1 text-sm font-bold text-white">
                  الأكثر اختياراً في العرض التجريبي
                </span>
              ) : null}
              <h3 className="text-xl font-bold text-ink-900">{plan.name}</h3>
              <p className="mt-4">
                <span className="text-4xl font-extrabold text-ink-900">
                  {plan.price}
                </span>{" "}
                <span className="text-ink-500">{plan.period}</span>
              </p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-ink-700">
                    <span aria-hidden="true" className="mt-0.5 font-bold text-brand-600">
                      ✓
                    </span>
                    <span className="leading-7">{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#lead-form"
                className={
                  plan.featured
                    ? "mt-8 block rounded-full bg-brand-600 px-6 py-3.5 text-center font-bold text-white transition hover:bg-brand-700"
                    : "mt-8 block rounded-full border border-brand-100 px-6 py-3.5 text-center font-bold text-ink-900 transition hover:border-brand-500 hover:text-brand-700"
                }
                aria-label={`اختيار باقة ${plan.name} التوضيحية والانتقال لنموذج الطلب`}
              >
                اختر {plan.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
