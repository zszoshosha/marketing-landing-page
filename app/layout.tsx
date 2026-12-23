import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

/**
 * SEO + social metadata.
 * This is an independent portfolio demo for a fictional service, and the
 * copy says so openly instead of pretending to be a real business.
 * Set NEXT_PUBLIC_SITE_URL when deploying so Open Graph URLs are absolute.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "نُموّ | صفحة هبوط تسويقية — نموذج تجريبي",
    template: "%s | نُموّ (نموذج تجريبي)",
  },
  description:
    "نموذج تجريبي لصفحة هبوط تسويقية سريعة بالعربية (RTL) مبنية بـ Next.js وTypeScript وTailwind CSS. خدمة خيالية لأغراض عرض أعمال المطوّر فقط.",
  keywords: ["صفحة هبوط", "تسويق رقمي", "Next.js", "RTL", "نموذج تجريبي"],
  authors: [{ name: "Abd Elaziz Magdy" }],
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: "/",
    siteName: "نُموّ — نموذج تجريبي",
    title: "نُموّ | صفحة هبوط تسويقية — نموذج تجريبي",
    description:
      "صفحة هبوط عربية سريعة وخفيفة: أقسام تسويقية، باقات توضيحية، أسئلة شائعة ونموذج طلب. مشروع عرض أعمال لخدمة خيالية.",
  },
  twitter: {
    card: "summary",
    title: "نُموّ | صفحة هبوط تسويقية — نموذج تجريبي",
    description:
      "نموذج تجريبي لصفحة هبوط عربية RTL بـ Next.js وTypeScript وTailwind CSS.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
