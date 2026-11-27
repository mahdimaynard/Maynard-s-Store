import { Cairo } from 'next/font/google';
import './globals.css';

const cairo = Cairo({ subsets: ['arabic'], weight: ['400', '600', '700', '900'] });

export const metadata = {
  title: "Maynard's Store | الفخامة والتميز في كل تفصيل",
  description: "المتجر الرسمي لـ Maynard's Store - توصيل سريع لـ 58 ولاية جزائرية.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body className={`${cairo.className} bg-[#08080A] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
