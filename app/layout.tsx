import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import './globals.css';

const cairo = Cairo({ subsets: ['arabic'], weight: ['400', '600', '700', '900'] });

export const metadata: Metadata = {
  title: "Maynard's Store | الفخامة والتميز في كل تفصيل",
  description: "المتجر الرسمي لـ Maynard's Store - منتجات مختارة بعناية مع توصيل سريع لـ 58 ولاية جزائرية.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body className={`${cairo.className} bg-[#08080A] text-white antialiased selection:bg-[#D4AF37] selection:text-black`}>
        {children}
      </body>
    </html>
  );
}
