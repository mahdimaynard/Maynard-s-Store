import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maynard's Store | الفخامة والتميز",
  description:
    "المتجر الرسمي Maynard's Store — منتجات حصرية مختارة بعناية فائقة مع توصيل سريع لـ 58 ولاية والدفع عند الاستلام.",
  icons: {
    icon: "/logo-lion.png",
    shortcut: "/logo-lion.png",
    apple: "/logo-lion.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-[#08080A] text-white antialiased">{children}</body>
    </html>
  );
}
