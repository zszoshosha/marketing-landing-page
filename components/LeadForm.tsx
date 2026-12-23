"use client";

/**
 * The only client component on the page (keeps shipped JS minimal).
 * Demo only: validates in the browser and shows a success state.
 * Nothing is sent anywhere — there is no backend in this portfolio demo.
 */
import { useState } from "react";
import type { FormEvent } from "react";
import { businessTypes } from "@/data/content";
import { validateLead } from "@/lib/validateLead";
import type { LeadErrors, LeadValues } from "@/lib/validateLead";

const initialValues: LeadValues = {
  name: "",
  contact: "",
  businessType: "",
  message: "",
};

const inputClass =
  "w-full rounded-2xl border border-brand-100 bg-white px-4 py-3 text-ink-900 placeholder:text-ink-500/70 transition focus:border-brand-500";
const labelClass = "mb-2 block font-bold text-ink-900";
const errorClass = "mt-2 text-sm font-medium text-red-700";

export default function LeadForm() {
  const [values, setValues] = useState<LeadValues>(initialValues);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function update(field: keyof LeadValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Clear that field's error as soon as the user starts fixing it.
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateLead(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  }

  function reset() {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
  }

  return (
    <section id="lead-form" className="bg-brand-50 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-bold tracking-wide text-brand-700">
            نموذج الطلب
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-ink-900 sm:text-4xl">
            جرّب نموذج طلب قصيراً
          </h2>
          <p className="mt-4 leading-8 text-ink-500">
            نموذج تجريبي: التحقق يعمل في متصفحك فقط، ولا تُرسل أي بيانات إلى
            خادم أو تُحفظ في أي مكان.
          </p>
        </div>

        {submitted ? (
          <div
            role="status"
            className="mt-12 rounded-3xl border border-brand-100 bg-white p-10 text-center shadow-sm"
          >
            <span aria-hidden="true" className="text-5xl">
              ✅
            </span>
            <h3 className="mt-4 text-2xl font-extrabold text-ink-900">
              شكراً {values.name.trim()}! وصل طلبك (تجريبياً)
            </h3>
            <p className="mx-auto mt-3 max-w-md leading-8 text-ink-500">
              في صفحة حقيقية كانت هذه الخطوة سترسل بياناتك لفريق المبيعات.
              هنا لم يغادر أي شيء متصفحك، لأن الخدمة خيالية والنموذج للعرض
              فقط.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-8 rounded-full border border-brand-100 px-6 py-3 font-bold text-ink-900 transition hover:border-brand-500 hover:text-brand-700"
            >
              إرسال طلب تجريبي آخر
            </button>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={handleSubmit}
            className="mt-12 rounded-3xl border border-brand-100 bg-white p-7 shadow-sm sm:p-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="lead-name" className={labelClass}>
                  الاسم <span aria-hidden="true" className="text-red-700">*</span>
                </label>
                <input
                  id="lead-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="مثال: سارة العتيبي"
                  value={values.name}
                  onChange={(e) => update("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "lead-name-error" : undefined}
                  className={inputClass}
                />
                {errors.name ? (
                  <p id="lead-name-error" role="alert" className={errorClass}>
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="lead-contact" className={labelClass}>
                  البريد الإلكتروني أو رقم الجوال{" "}
                  <span aria-hidden="true" className="text-red-700">*</span>
                </label>
                <input
                  id="lead-contact"
                  name="contact"
                  type="text"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="name@example.com أو 05xxxxxxxx"
                  value={values.contact}
                  onChange={(e) => update("contact", e.target.value)}
                  aria-invalid={Boolean(errors.contact)}
                  aria-describedby={
                    errors.contact ? "lead-contact-error" : undefined
                  }
                  className={inputClass}
                />
                {errors.contact ? (
                  <p id="lead-contact-error" role="alert" className={errorClass}>
                    {errors.contact}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="lead-business" className={labelClass}>
                نوع النشاط <span aria-hidden="true" className="text-red-700">*</span>
              </label>
              <select
                id="lead-business"
                name="businessType"
                value={values.businessType}
                onChange={(e) => update("businessType", e.target.value)}
                aria-invalid={Boolean(errors.businessType)}
                aria-describedby={
                  errors.businessType ? "lead-business-error" : undefined
                }
                className={inputClass}
              >
                <option value="">اختر نوع نشاطك…</option>
                {businessTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.businessType ? (
                <p id="lead-business-error" role="alert" className={errorClass}>
                  {errors.businessType}
                </p>
              ) : null}
            </div>

            <div className="mt-6">
              <label htmlFor="lead-message" className={labelClass}>
                رسالتك <span className="font-medium text-ink-500">(اختياري)</span>
              </label>
              <textarea
                id="lead-message"
                name="message"
                rows={4}
                maxLength={600}
                placeholder="ما هدف صفحتك؟ مثال: زيادة حجوزات العيادة من إعلانات الجوال."
                value={values.message}
                onChange={(e) => update("message", e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "lead-message-error" : undefined
                }
                className={inputClass}
              />
              {errors.message ? (
                <p id="lead-message-error" role="alert" className={errorClass}>
                  {errors.message}
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              className="mt-8 w-full rounded-full bg-brand-600 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700"
            >
              أرسل الطلب التجريبي
            </button>
            <p className="mt-4 text-center text-sm text-ink-500">
              بالضغط على الإرسال أنت تجرّب التحقق من المدخلات فقط — لا تُجمع
              بيانات ولا يصلك أي تواصل.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
