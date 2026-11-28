import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maynard's Store | الإصدار الملكي الحصري",
  description: "متجر Maynard's Store الفاخر — توصيل سريع لـ 58 ولاية مع الدفع عند الاستلام.",
  icons: {
    icon: "/logo-lion.png",
    shortcut: "/logo-lion.png",
    apple: "/logo-lion.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-[#08080A] text-white antialiased">{children}</body>
    </html>
  );
}
