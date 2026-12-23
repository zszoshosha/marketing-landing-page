/**
 * Hero: one promise, one primary CTA, one secondary link.
 * Decoration is pure CSS gradients — no image downloads.
 */
export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_80%_-10%,#d7f2e3,transparent),radial-gradient(50rem_25rem_at_10%_0%,#eefaf4,transparent)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-28">
        <p className="inline-block rounded-full border border-brand-100 bg-white px-4 py-1.5 text-sm font-bold text-brand-700">
          صفحة هبوط عربية سريعة — نموذج لخدمة خيالية
        </p>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl leading-tight font-extrabold text-ink-900 sm:text-6xl sm:leading-tight">
          حوّل زوّار حملتك إلى{" "}
          <span className="text-brand-600">طلبات حقيقية</span> بصفحة واحدة
          واضحة
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-ink-500">
          صفحة هبوط خفيفة بالعربية واتجاه RTL: رسالة مباشرة، باقات مفهومة،
          ونموذج طلب قصير — بلا صور ثقيلة تبطئ التحميل وبلا ازدحام يشتت
          الزائر عن زر الإجراء.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#lead-form"
            className="rounded-full bg-brand-600 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700"
          >
            ابدأ طلبك الآن
          </a>
          <a
            href="#pricing"
            className="rounded-full border border-brand-100 bg-white px-8 py-4 text-lg font-bold text-ink-900 transition hover:border-brand-500 hover:text-brand-700"
          >
            شاهد الباقات التوضيحية
          </a>
        </div>
        <p className="mt-6 text-sm text-ink-500">
          نموذج تجريبي لعرض الأعمال — لا توجد خدمة فعلية ولا دفع ولا جمع
          بيانات.
        </p>
      </div>
    </section>
  );
}
