# نُموّ — صفحة هبوط تسويقية (نموذج تجريبي) | Marketing Landing Page (Demo)

## العربية

### ما هذا المشروع؟

نموذج تجريبي مستقل ضمن معرض أعمال **Abd Elaziz Magdy** (مطوّر واجهات أمامية، جدة):
صفحة هبوط تسويقية سريعة بالعربية واتجاه RTL لخدمة **خيالية** اسمها «نُموّ».

**الإطار الصادق للنموذج:**

- لا توجد شركة أو خدمة حقيقية خلف «نُموّ»، ولا عملاء فعليون.
- الباقات والأسعار توضيحية ومُعلّمة كتجريبية داخل الصفحة نفسها.
- قسم الإثبات الاجتماعي عناصر نائبة مُعلّمة بوضوح (أماكن مخصصة لشهادات/شعارات/أرقام موثّقة) — بلا شهادات أو تقييمات مختلقة.
- نموذج الطلب يتحقق من المدخلات في المتصفح ويعرض حالة نجاح تجريبية فقط؛ لا يُرسل أو يُحفظ أي بيان، ولا يوجد خادم خلفي.

### المزايا

- ترويسة لاصقة (sticky header) مع تنقل بالروابط وتمرير سلس.
- قسم بطل (hero) برسالة واضحة ودعوة لاتخاذ إجراء.
- أقسام: المزايا، كيف يعمل؟، إثبات اجتماعي (عناصر نائبة)، باقات توضيحية، أسئلة شائعة، نموذج طلب، تذييل.
- أسئلة شائعة بأكورديون أصلي `<details>` — يعمل بلا جافاسكريبت ومتاح للوحة المفاتيح.
- نموذج طلب مع تحقق كامل (الاسم، بريد إلكتروني أو جوال سعودي، نوع النشاط، رسالة اختيارية) ورسائل خطأ مرتبطة بالحقول عبر `aria-describedby`.
- أداء: بلا صور خارجية وبلا خطوط ويب (خطوط نظام التشغيل + زخارف CSS)، وأغلب الصفحة مكوّنات خادم؛ المكوّن العميل الوحيد هو نموذج الطلب.
- SEO: عنوان ووصف وكلمات مفتاحية وبيانات Open Graph وTwitter في `app/layout.tsx`.
- إمكانية وصول: HTML دلالي، تسميات حقول، حالات تركيز مرئية، رابط «تخطَّ إلى المحتوى»، واحترام `prefers-reduced-motion`.

### التقنيات

Next.js (App Router) + TypeScript + Tailwind CSS v4. بلا مكتبات واجهة إضافية.

### بنية المشروع

```
app/          التخطيط (metadata/RTL) والصفحة الرئيسية والأنماط العامة
components/   مكوّن صغير لكل قسم (Header, Hero, Benefits, …)
data/         كل نصوص الصفحة في مكان واحد (content.ts)
lib/          منطق التحقق من نموذج الطلب (validateLead.ts)
```

### التشغيل

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # بناء الإنتاج
npm run start      # تشغيل بناء الإنتاج
npm run lint       # ESLint
npm run typecheck  # فحص TypeScript
```

عند النشر، عيّن `NEXT_PUBLIC_SITE_URL` على رابط الموقع الفعلي حتى تكون روابط Open Graph مطلقة وصحيحة.

---

## English

### What is this?

An independent portfolio demo by **Abd Elaziz Magdy** (frontend developer, Jeddah):
a fast Arabic RTL marketing landing page for a **fictional** service called «نُموّ» (Numuww).

**Honest demo framing:**

- There is no real company, service, or customer behind «نُموّ».
- Pricing plans are illustrative and labeled as demo inside the page itself.
- The social-proof section uses clearly labeled placeholders (slots for verified testimonials/logos/metrics) — no invented testimonials or ratings.
- The lead form validates in the browser and shows a demo success state only; nothing is sent or stored, and there is no backend.

### Features

- Sticky header with anchor navigation and smooth scrolling.
- Hero with a clear promise and CTA.
- Sections: benefits, how it works, social proof (placeholders), demo pricing, FAQ, lead form, footer.
- FAQ accordion on native `<details>` — zero JavaScript, keyboard accessible.
- Lead form with full validation (name, email or Saudi mobile, business type, optional message) and errors wired via `aria-describedby`.
- Performance-minded: no external images, no web-font downloads (system font stack + CSS decoration), server components everywhere except the lead form.
- SEO: title/description/keywords plus Open Graph and Twitter metadata in `app/layout.tsx`.
- Accessible: semantic HTML, labeled fields, visible focus states, skip-to-content link, `prefers-reduced-motion` respected.

### Stack

Next.js (App Router) + TypeScript + Tailwind CSS v4. No extra UI libraries.

### Project structure

```
app/          layout (metadata/RTL), home page, global styles
components/   one small component per section (Header, Hero, Benefits, …)
data/         all page copy in one place (content.ts)
lib/          lead-form validation logic (validateLead.ts)
```

### Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript check
```

When deploying, set `NEXT_PUBLIC_SITE_URL` to the real site URL so Open Graph URLs are absolute.
