import { navLinks } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-brand-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="max-w-sm">
            <p className="text-lg font-extrabold text-ink-900">
              نُموّ{" "}
              <span className="rounded-full bg-brand-50 px-2 py-0.5 align-middle text-xs font-bold text-brand-700">
                نموذج تجريبي
              </span>
            </p>
            <p className="mt-3 leading-8 text-ink-500">
              مشروع عرض أعمال مستقل لمطوّر واجهات أمامية: صفحة هبوط عربية
              سريعة لخدمة خيالية. لا توجد شركة أو عملاء أو أسعار حقيقية خلف
              هذا النموذج.
            </p>
          </div>
          <nav aria-label="روابط التذييل">
            <p className="font-bold text-ink-900">أقسام الصفحة</p>
            <ul className="mt-3 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-ink-500 transition hover:text-brand-700">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#lead-form" className="text-ink-500 transition hover:text-brand-700">
                  نموذج الطلب التجريبي
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-10 border-t border-brand-100 pt-6 text-sm text-ink-500">
          © {new Date().getFullYear()} Abd Elaziz Magdy — نموذج تجريبي ضمن
          معرض الأعمال. بُني بـ Next.js وTypeScript وTailwind CSS.
        </p>
      </div>
    </footer>
  );
}
