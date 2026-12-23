import { navLinks } from "@/data/content";

/**
 * Sticky header. Pure server component: anchor links + CSS smooth scroll,
 * so navigation costs zero client-side JavaScript.
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2 font-extrabold text-ink-900">
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-lg text-white"
          >
            ن
          </span>
          <span className="text-lg">
            نُموّ
            <span className="ms-2 rounded-full bg-brand-50 px-2 py-0.5 align-middle text-xs font-bold text-brand-700">
              نموذج تجريبي
            </span>
          </span>
        </a>

        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-medium text-ink-700 transition hover:text-brand-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#lead-form"
          className="rounded-full bg-brand-600 px-5 py-2.5 font-bold text-white shadow-sm transition hover:bg-brand-700"
        >
          اطلب صفحتك
        </a>
      </div>
    </header>
  );
}
