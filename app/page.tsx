'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import {
  ShieldCheck,
  Truck,
  Sparkles,
  CheckCircle2,
  PhoneCall,
  Crown,
  Award,
  ShoppingBag,
  MessageCircle,
} from 'lucide-react';

interface Wilaya {
  code: string;
  name: string;
  home: number;
  desk: number;
}

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  old_price?: number | null;
  image_url?: string | null;
  badge?: string | null;
}

const DEFAULT_IMG =
  'https://unsplash.com';

const DEMO_PRODUCT: Product = {
  id: 'demo-1',
  name: 'الإصدار الملكي الحصري — Maynard Signature Edition',
  description:
    'جودة استثنائية وتصميم فريد مختار بعناية لعملاء Maynard’s Store. متوفر بكمية محدودة مع ضمان الفحص الكامل قبل الدفع.',
  price: 4500,
  old_price: 6800,
  badge: 'الأكثر مبيعاً',
  image_url: DEFAULT_IMG,
};
const WILAYAS: Wilaya[] = [
  { code: '01', name: 'أدرار', home: 1400, desk: 900 },
  { code: '02', name: 'الشلف', home: 800, desk: 500 },
  { code: '03', name: 'الأغواط', home: 950, desk: 600 },
  { code: '04', name: 'أم البواقي', home: 850, desk: 500 },
  { code: '05', name: 'باتنة', home: 850, desk: 500 },
  { code: '06', name: 'بجاية', home: 800, desk: 500 },
  { code: '07', name: 'بسكرة', home: 950, desk: 600 },
  { code: '08', name: 'بشار', home: 1200, desk: 800 },
  { code: '09', name: 'البليدة', home: 600, desk: 400 },
  { code: '10', name: 'البويرة', home: 750, desk: 450 },
  { code: '11', name: 'تمنراست', home: 1600, desk: 1100 },
  { code: '12', name: 'تبسة', home: 900, desk: 550 },
  { code: '13', name: 'تلمسان', home: 900, desk: 550 },
  { code: '14', name: 'تيارت', home: 850, desk: 500 },
  { code: '15', name: 'تيزي وزو', home: 750, desk: 450 },
  { code: '16', name: 'الجزائر العاصمة', home: 500, desk: 350 },
  { code: '17', name: 'الجلفة', home: 950, desk: 600 },
  { code: '18', name: 'جيجل', home: 850, desk: 500 },
  { code: '19', name: 'سطيف', home: 800, desk: 500 },
  { code: '20', name: 'سعيدة', home: 900, desk: 550 },
  { code: '21', name: 'سكيكدة', home: 850, desk: 500 },
  { code: '22', name: 'سيدي بلعباس', home: 900, desk: 550 },
  { code: '23', name: 'عنابة', home: 850, desk: 500 },
  { code: '24', name: 'قالمة', home: 850, desk: 500 },
  { code: '25', name: 'قسنطينة', home: 800, desk: 500 },
  { code: '26', name: 'المدية', home: 750, desk: 450 },
  { code: '27', name: 'مستغانم', home: 850, desk: 500 },
  { code: '28', name: 'المسيلة', home: 850, desk: 500 },
  { code: '29', name: 'معسكر', home: 850, desk: 500 },
  { code: '30', name: 'ورقلة', home: 1100, desk: 700 },
];
const WILAYAS_PART2: Wilaya[] = [
  { code: '31', name: 'وهران', home: 800, desk: 500 },
  { code: '32', name: 'البيض', home: 1100, desk: 700 },
  { code: '33', name: 'إليزي', home: 1600, desk: 1100 },
  { code: '34', name: 'برج بوعريريج', home: 800, desk: 500 },
  { code: '35', name: 'بومرداس', home: 650, desk: 400 },
  { code: '36', name: 'الطارف', home: 900, desk: 550 },
  { code: '37', name: 'تندوف', home: 1600, desk: 1100 },
  { code: '38', name: 'تيسمسيلت', home: 850, desk: 500 },
  { code: '39', name: 'الوادي', home: 1000, desk: 650 },
  { code: '40', name: 'خنشلة', home: 900, desk: 550 },
  { code: '41', name: 'سوق أهراس', home: 900, desk: 550 },
  { code: '42', name: 'تيبازة', home: 650, desk: 400 },
  { code: '43', name: 'ميلة', home: 850, desk: 500 },
  { code: '44', name: 'عين الدفلى', home: 750, desk: 450 },
  { code: '45', name: 'النعامة', home: 1100, desk: 700 },
  { code: '46', name: 'عين تموشنت', home: 900, desk: 550 },
  { code: '47', name: 'غرداية', home: 1050, desk: 650 },
  { code: '48', name: 'غليزان', home: 850, desk: 500 },
  { code: '49', name: 'تيميمون', home: 1400, desk: 900 },
  { code: '50', name: 'برج باجي مختار', home: 1600, desk: 1100 },
  { code: '51', name: 'أولاد جلال', home: 950, desk: 600 },
  { code: '52', name: 'بني عباس', home: 1300, desk: 850 },
  { code: '53', name: 'عين صالح', home: 1500, desk: 1000 },
  { code: '54', name: 'عين قزام', home: 1600, desk: 1100 },
  { code: '55', name: 'تقرت', home: 1050, desk: 650 },
  { code: '56', name: 'جانت', home: 1600, desk: 1100 },
  { code: '57', name: 'المغير', home: 1000, desk: 650 },
  { code: '58', name: 'المنيعة', home: 1100, desk: 700 },
];

const ALL_WILAYAS = [...WILAYAS, ...WILAYAS_PART2];
export default function Home() {
  const [products, setProducts] = useState<Product[]>([DEMO_PRODUCT]);
  const [selectedProduct, setSelectedProduct] = useState<Product>(DEMO_PRODUCT);
  const [bundle, setBundle] = useState<number>(1);
  const [customerName, setCustomerName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [wilayaCode, setWilayaCode] = useState<string>('16');
  const [commune, setCommune] = useState<string>('');
  const [deliveryType, setDeliveryType] = useState<'home' | 'desk'>('home');
  const [loading, setLoading] = useState<boolean>(false);
  const [orderSuccess, setOrderSuccess] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data } = await supabase
          .from('products')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false });

        if (data && data.length > 0) {
          setProducts(data);
          setSelectedProduct(data[0]);
        }
      } catch {
        // الإبقاء على المنتج الافتراضي
      }
    }
    fetchProducts();
  }, []);

  const currentWilaya: Wilaya =
    ALL_WILAYAS.find((w) => w.code === wilayaCode) || ALL_WILAYAS[15];

  const unitPrice = Number(selectedProduct.price) || 0;
  const subtotal =
    bundle === 1
      ? unitPrice
      : bundle === 2
      ? Math.round(unitPrice * 2 * 0.85)
      : Math.round(unitPrice * 3 * 0.8);

  const shippingCost =
    bundle === 3
      ? 0
      : deliveryType === 'home'
      ? currentWilaya.home
      : currentWilaya.desk;

  const totalPrice = subtotal + shippingCost;
    async function handleOrder(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');

    const cleanPhone = phone.replace(/\s+/g, '');
    if (!/^(05|06|07)[0-9]{8}$/.test(cleanPhone)) {
      setErrorMsg('يرجى إدخال رقم هاتف جزائري صحيح من 10 أرقام (05 أو 06 أو 07).');
      return;
    }

    const lastOrderTime = localStorage.getItem('maynard_last_order');
    if (lastOrderTime && Date.now() - Number(lastOrderTime) < 120000) {
      setErrorMsg('لقد أرسلت طلباً منذ لحظات. سيتصل بك فريقنا قريباً لتأكيده.');
      return;
    }

    setLoading(true);
    const { error } = await supabase.from('orders').insert([
      {
        customer_name: customerName,
        phone: cleanPhone,
        wilaya: `${currentWilaya.code} - ${currentWilaya.name}`,
        commune,
        delivery_type: deliveryType,
        product_name: selectedProduct.name,
        quantity: bundle,
        total_price: totalPrice,
        status: 'جديد',
      },
    ]);

    setLoading(false);
    if (error) {
      setErrorMsg('حدث خطأ أثناء إرسال الطلب، يرجى المحاولة مرة أخرى.');
    } else {
      localStorage.setItem('maynard_last_order', String(Date.now()));
      setOrderSuccess(true);
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#08080A] text-white">
      <header className="sticky top-0 z-40 glass-card border-b border-[#D4AF37]/20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Crown className="w-7 h-7 text-[#D4AF37]" />
            <span className="text-xl md:text-2xl font-black tracking-wider gold-text uppercase">
              Maynard&apos;s Store
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs md:text-sm text-[#D4AF37] bg-[#D4AF37]/10 px-3 py-1.5 rounded-full border border-[#D4AF37]/30">
            <Truck className="w-4 h-4" />
            <span>توصيل سريع لـ 58 ولاية</span>
          </div>
        </div>
      </header>
            {products.length > 1 && (
        <div className="max-w-6xl mx-auto px-4 pt-6 w-full">
          <p className="text-xs text-gray-400 mb-3 flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" /> اختر المنتج الذي ترغب في طلبه:
          </p>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {products.map((prod) => (
              <button
                key={prod.id}
                type="button"
                onClick={() => { setSelectedProduct(prod); setOrderSuccess(false); }}
                className={`px-4 py-2 rounded-xl border text-sm font-bold whitespace-nowrap transition ${
                  selectedProduct.id === prod.id
                    ? 'gold-gradient text-black border-transparent shadow-lg'
                    : 'glass-card text-gray-300 hover:border-[#D4AF37]/50'
                }`}
              >
                {prod.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
        <div className="lg:col-span-6 space-y-6">
          <div className="relative rounded-3xl overflow-hidden glass-card p-2 border border-[#D4AF37]/30 shadow-2xl">
            {selectedProduct.badge && (
              <span className="absolute top-5 right-5 z-10 gold-gradient text-black text-xs font-black px-4 py-1.5 rounded-full shadow-lg">
                {selectedProduct.badge}
              </span>
            )}
            <img
              src={selectedProduct.image_url || DEFAULT_IMG}
              alt={selectedProduct.name}
              className="w-full h-[360px] md:h-[460px] object-cover rounded-2xl"
            />
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="glass-card p-4 rounded-2xl">
              <ShieldCheck className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
              <p className="text-xs font-bold">دفع عند الاستلام</p>
              <p className="text-[11px] text-gray-400">افحص منتجك أولاً</p>
            </div>
            <div className="glass-card p-4 rounded-2xl">
              <Award className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
              <p className="text-xs font-bold">ضمان Maynard</p>
              <p className="text-[11px] text-gray-400">جودة أصلية 100%</p>
            </div>
            <div className="glass-card p-4 rounded-2xl">
              <PhoneCall className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
              <p className="text-xs font-bold">تأكيد سريع</p>
              <p className="text-[11px] text-gray-400">خدمة زبائن 7/7</p>
            </div>
          </div>
        </div>
                <div className="lg:col-span-6 glass-card rounded-3xl p-6 md:p-8 border border-[#D4AF37]/30 shadow-2xl">
          <h1 className="text-2xl md:text-3xl font-black leading-snug mb-3">
            {selectedProduct.name}
          </h1>
          <p className="text-gray-300 text-sm leading-relaxed mb-5">
            {selectedProduct.description}
          </p>

          <div className="flex items-baseline gap-4 mb-6 pb-6 border-b border-white/10">
            <span className="text-3xl font-black gold-text">
              {unitPrice.toLocaleString()} دج
            </span>
            {selectedProduct.old_price && (
              <span className="text-lg text-gray-500 line-through">
                {Number(selectedProduct.old_price).toLocaleString()} دج
              </span>
            )}
          </div>

          {orderSuccess ? (
            <div className="text-center py-10 space-y-4">
              <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
              <h2 className="text-2xl font-black text-emerald-400">
                تم استلام طلبك بنجاح!
              </h2>
              <p className="text-gray-300 text-sm max-w-md mx-auto">
                شكراً لثقتك بـ <span className="text-[#D4AF37] font-bold">Maynard&apos;s Store</span>. سيتصل بك فريقنا على الرقم <span dir="ltr" className="font-bold text-white">{phone}</span> لتأكيد الطرد وإرساله فوراً.
              </p>
              <button
                type="button"
                onClick={() => setOrderSuccess(false)}
                className="mt-4 px-6 py-2.5 rounded-xl border border-[#D4AF37]/40 text-sm text-[#D4AF37] hover:bg-[#D4AF37]/10"
              >
                إجراء طلب جديد
              </button>
            </div>
          ) : (
            <form onSubmit={handleOrder} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-[#D4AF37] mb-2">
                  اختر العرض المناسب لك:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { qty: 1, label: 'قطعة واحدة', tag: 'السعر العادي' },
                    { qty: 2, label: 'قطعتين', tag: 'خصم 15%' },
                    { qty: 3, label: '3 قطع', tag: 'خصم 20% + توصيل مجاني' },
                  ].map((offer) => (
                    <button
                      type="button"
                      key={offer.qty}
                      onClick={() => setBundle(offer.qty)}
                      className={`p-3 rounded-xl border text-center transition ${
                        bundle === offer.qty
                          ? 'border-[#D4AF37] bg-[#D4AF37]/15 shadow-inner'
                          : 'border-white/10 bg-black/40 hover:border-white/30'
                      }`}
                    >
                      <div className="font-black text-sm">{offer.label}</div>
                      <div className="text-[10px] text-[#D4AF37] mt-1">{offer.tag}</div>
                    </button>
                  ))}
                </div>
              </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">الاسم الكامل *</label>
                  <input required type="text" placeholder="مثال: محمد بن علي" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm focus:border-[#D4AF37] outline-none" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">رقم الهاتف (10 أرقام) *</label>
                  <input required type="tel" dir="ltr" placeholder="0550 00 00 00" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-right focus:border-[#D4AF37] outline-none" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">الولاية (58 ولاية) *</label>
                  <select value={wilayaCode} onChange={(e) => setWilayaCode(e.target.value)} className="w-full bg-[#111116] border border-white/15 rounded-xl px-4 py-3 text-sm focus:border-[#D4AF37] outline-none">
                    {ALL_WILAYAS.map((w) => (
                      <option key={w.code} value={w.code}>{w.code} - {w.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">البلدية / العنوان *</label>
                  <input required type="text" placeholder="اسم بلديتك" value={commune} onChange={(e) => setCommune(e.target.value)} className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm focus:border-[#D4AF37] outline-none" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setDeliveryType('home')} className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-between ${deliveryType === 'home' ? 'border-[#D4AF37] bg-[#D4AF37]/15' : 'border-white/10 bg-black/40'}`}>
                  <span>توصيل للمنزل</span>
                  <span className="text-[#D4AF37]">{bundle === 3 ? 'مجاني' : `${currentWilaya.home} دج`}</span>
                </button>
                <button type="button" onClick={() => setDeliveryType('desk')} className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-between ${deliveryType === 'desk' ? 'border-[#D4AF37] bg-[#D4AF37]/15' : 'border-white/10 bg-black/40'}`}>
                  <span>مكتب التوصيل (Stop Desk)</span>
                  <span className="text-[#D4AF37]">{bundle === 3 ? 'مجاني' : `${currentWilaya.desk} دج`}</span>
                </button>
              </div>

              <div className="bg-black/60 rounded-2xl p-4 border border-[#D4AF37]/20 space-y-2 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>سعر المنتجات ({bundle} قطعة):</span>
                  <span>{subtotal.toLocaleString()} دج</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>تكلفة التوصيل إلى {currentWilaya.name}:</span>
                  <span>{shippingCost === 0 ? 'مجاني' : `${shippingCost.toLocaleString()} دج`}</span>
                </div>
                <div className="flex justify-between text-lg font-black pt-2 border-t border-white/10">
                  <span>المجموع الإجمالي:</span>
                  <span className="gold-text">{totalPrice.toLocaleString()} دج</span>
                </div>
              </div>

              {errorMsg && <p className="text-red-400 text-xs font-bold text-center">{errorMsg}</p>}

              <button type="submit" disabled={loading} className="w-full gold-gradient text-black font-black text-base py-4 rounded-2xl shadow-xl shadow-[#D4AF37]/25 hover:opacity-95 transition flex items-center justify-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                {loading ? 'جاري تسجيل طلبك...' : 'تأكيد الطلب الآن — الدفع عند الاستلام'}
              </button>
            </form>
          )}
        </div>
      </main>

      <footer className="border-t border-[#D4AF37]/20 bg-black/80 py-8 px-4 text-center space-y-2">
        <div className="flex items-center justify-center gap-2 text-[#D4AF37] font-black tracking-widest text-sm">
          <Crown className="w-4 h-4" />
          <span>MAYNARD&apos;S STORE SIGNATURE</span>
        </div>
        <p className="text-xs text-gray-400">
          صُمّم بمعايير استثنائية لمن يقدّر التفرد والفخامة. جميع الحقوق محفوظة © {new Date().getFullYear()}
        </p>
      </footer>

      <a href={`https://wa.me{encodeURIComponent(`مرحباً Maynard's Store، أرغب في الاستفسار عن: ${selectedProduct.name}`)}`} target="_blank" rel="noreferrer" className="fixed bottom-5 left-5 z-50 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl transition flex items-center gap-2" title="تواصل معنا عبر واتساب">
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
