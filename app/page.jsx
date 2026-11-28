'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import SpinningLogo from '../components/SpinningLogo';
import {
  ShieldCheck,
  Truck,
  CheckCircle2,
  PhoneCall,
  Crown,
  Award,
  ShoppingBag,
  MessageCircle,
  Search,
  Sparkles,
  Clock,
  Star,
  ChevronUp,
  Eye,
} from 'lucide-react';

const WILAYAS = [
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

const DEFAULT_IMG =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80';

const DEMO = {
  id: '1',
  name: 'الإصدار الملكي الحصري — Maynard Signature',
  description:
    'جودة استثنائية وتصميم فريد مختار بعناية لعملاء Maynard’s Store مع ضمان الفحص الكامل قبل الدفع.',
  price: 4500,
  old_price: 6800,
  badge: 'الأكثر مبيعاً',
  image_url: DEFAULT_IMG,
};

export default function Home() {
  const [products, setProducts] = useState([DEMO]);
  const [selected, setSelected] = useState(DEMO);
  const [searchQuery, setSearchQuery] = useState('');
  const [bundle, setBundle] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [wilayaCode, setWilayaCode] = useState('16');
  const [commune, setCommune] = useState('');
  const [deliveryType, setDeliveryType] = useState('home');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [viewers, setViewers] = useState(14);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data && data.length > 0) {
          setProducts(data);
          setSelected(data[0]);
        }
      });

    const interval = setInterval(() => {
      setViewers((prev) => {
        const delta = Math.random() > 0.5 ? 1 : -1;
        return Math.min(24, Math.max(9, prev + delta));
      });
    }, 8000);

    const onScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const w = WILAYAS.find((item) => item.code === wilayaCode) || WILAYAS[0];
  const unit = Number(selected.price) || 0;
  const sub =
    bundle === 1
      ? unit
      : bundle === 2
      ? Math.round(unit * 2 * 0.85)
      : Math.round(unit * 3 * 0.8);
  const ship = bundle === 3 ? 0 : deliveryType === 'home' ? w.home : w.desk;
  const total = sub + ship;
  const savings =
    selected.old_price && Number(selected.old_price) > unit
      ? (Number(selected.old_price) - unit) * bundle + (unit * bundle - sub)
      : unit * bundle - sub;

  async function handleOrder(e) {
    e.preventDefault();
    setErrorMsg('');
    const clean = phone.replace(/\s+/g, '');
    if (!/^(05|06|07)[0-9]{8}$/.test(clean)) {
      return setErrorMsg('يرجى إدخال رقم هاتف جزائري صحيح من 10 أرقام.');
    }
    const last = localStorage.getItem('maynard_last');
    if (last && Date.now() - Number(last) < 120000) {
      return setErrorMsg('لقد أرسلت طلباً منذ لحظات، سيتصل بك فريقنا قريباً.');
    }
    setLoading(true);
    const { error } = await supabase.from('orders').insert([
      {
        customer_name: name,
        phone: clean,
        wilaya: `${w.code} - ${w.name}`,
        commune,
        delivery_type: deliveryType,
        product_name: selected.name,
        quantity: bundle,
        total_price: total,
        status: 'جديد',
      },
    ]);
    setLoading(false);
    if (error) {
      setErrorMsg('حدث خطأ أثناء الإرسال، حاول مجدداً.');
    } else {
      localStorage.setItem('maynard_last', String(Date.now()));
      setSuccess(true);
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#08080A] text-white">
      {/* شريط إعلاني ملكي علوي خفيف */}
      <div className="bg-gradient-to-r from-[#AA7C11] via-[#F9E29C] to-[#AA7C11] text-black text-[11px] sm:text-xs font-black py-1.5 px-3 text-center flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 shrink-0" />
        <span>توصيل مجاني عند طلب 3 قطع + الدفع عند الاستلام بعد المعاينة</span>
      </div>

      {/* الهيدر */}
      <header className="sticky top-0 z-40 glass-card border-b border-[#D4AF37]/20 backdrop-blur-md bg-[#08080A]/90">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <SpinningLogo size="md" showText={true} />
          <div className="flex items-center gap-2 text-xs text-[#D4AF37] bg-[#D4AF37]/10 px-3 py-1.5 rounded-full border border-[#D4AF37]/30 shrink-0">
            <Truck className="w-4 h-4" />
            <span>توصيل لـ 58 ولاية</span>
          </div>
        </div>
      </header>

      {/* شريط المنتجات والبحث السريع (يظهر تلقائياً عند إضافة أكثر من منتج) */}
      {products.length > 1 && (
        <div className="max-w-6xl mx-auto px-4 pt-5 w-full space-y-3">
          {products.length > 4 && (
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-[#D4AF37] absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن منتج في المتجر..."
                className="w-full bg-black/60 border border-[#D4AF37]/30 rounded-xl pr-10 pl-4 py-2 text-xs outline-none focus:border-[#D4AF37]"
              />
            </div>
          )}
          <div className="flex gap-2.5 overflow-x-auto pb-2">
            {filteredProducts.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSelected(p);
                  setSuccess(false);
                }}
                className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                  selected.id === p.id
                    ? 'gold-gradient text-black border-transparent shadow-lg'
                    : 'glass-card text-gray-300 border-white/10 hover:border-[#D4AF37]/40'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* المحتوى الرئيسي */}
      <main className="max-w-6xl mx-auto px-4 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
        {/* قسم صورة المنتج ومزايا الثقة */}
        <div className="lg:col-span-6 space-y-5">
          <div className="relative rounded-3xl overflow-hidden glass-card p-2 border border-[#D4AF37]/30">
            {selected.badge && (
              <span className="absolute top-5 right-5 z-10 gold-gradient text-black text-xs font-black px-4 py-1.5 rounded-full shadow-md">
                {selected.badge}
              </span>
            )}
            <img
              src={selected.image_url || DEFAULT_IMG}
              alt={selected.name}
              loading="lazy"
              className="w-full h-[350px] md:h-[440px] object-cover rounded-2xl"
            />
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="glass-card p-3.5 rounded-2xl border border-white/5">
              <ShieldCheck className="w-6 h-6 text-[#D4AF37] mx-auto mb-1" />
              <p className="text-xs font-bold">دفع عند الاستلام</p>
            </div>
            <div className="glass-card p-3.5 rounded-2xl border border-white/5">
              <Award className="w-6 h-6 text-[#D4AF37] mx-auto mb-1" />
              <p className="text-xs font-bold">ضمان Maynard</p>
            </div>
            <div className="glass-card p-3.5 rounded-2xl border border-white/5">
              <PhoneCall className="w-6 h-6 text-[#D4AF37] mx-auto mb-1" />
              <p className="text-xs font-bold">تأكيد سريع</p>
            </div>
          </div>

          {/* تقييمات العملاء الملكية */}
          <div className="glass-card p-4 rounded-2xl border border-[#D4AF37]/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                ))}
              </div>
              <span className="text-xs font-bold text-gray-200">4.9 / 5</span>
            </div>
            <span className="text-[11px] text-gray-400">
              أكثر من +1,200 عميل راضٍ عبر 58 ولاية
            </span>
          </div>
        </div>

        {/* قسم استمارة الطلب */}
        <div
          id="order-form"
          className="lg:col-span-6 glass-card rounded-3xl p-5 md:p-8 border border-[#D4AF37]/30"
        >
          {/* شريط التفاعل الحي */}
          <div className="flex items-center justify-between text-[11px] text-amber-300/90 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-xl px-3 py-2 mb-4">
            <span className="flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
              يشاهد هذا العرض الآن <strong>{viewers}</strong> أشخاص
            </span>
            <span className="flex items-center gap-1 text-emerald-400 font-bold">
              <Clock className="w-3.5 h-3.5" />
              متوفر في المخزون
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-black mb-2.5">{selected.name}</h1>
          <p className="text-gray-300 text-sm mb-5 leading-relaxed">
            {selected.description}
          </p>

          <div className="flex flex-wrap items-baseline gap-3 mb-6 pb-5 border-b border-white/10">
            <span className="text-3xl font-black gold-text">
              {unit.toLocaleString()} دج
            </span>
            {selected.old_price && (
              <span className="text-lg text-gray-500 line-through">
                {Number(selected.old_price).toLocaleString()} دج
              </span>
            )}
            {savings > 0 && (
              <span className="mr-auto text-xs bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded-lg font-bold">
                توفير {savings.toLocaleString()} دج
              </span>
            )}
          </div>

          {success ? (
            <div className="text-center py-10 space-y-4">
              <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto" />
              <h2 className="text-2xl font-black text-emerald-400">
                تم استلام طلبك بنجاح!
              </h2>
              <p className="text-gray-300 text-sm">
                شكراً لثقتك بـ Maynard&apos;s Store. سيتصل بك فريقنا على الرقم{' '}
                <span dir="ltr" className="font-bold text-white">
                  {phone}
                </span>{' '}
                لتأكيد الطرد.
              </p>
              <button
                type="button"
                onClick={() => setSuccess(false)}
                className="px-6 py-2.5 rounded-xl border border-[#D4AF37]/40 text-sm text-[#D4AF37]"
              >
                إجراء طلب جديد
              </button>
            </div>
          ) : (
            <form onSubmit={handleOrder} className="space-y-4">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { q: 1, l: 'قطعة واحدة', t: 'السعر العادي' },
                  { q: 2, l: 'قطعتين', t: 'خصم 15%' },
                  { q: 3, l: '3 قطع', t: 'خصم 20% + مجاني' },
                ].map((o) => (
                  <button
                    type="button"
                    key={o.q}
                    onClick={() => setBundle(o.q)}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      bundle === o.q
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 shadow-[0_0_12px_rgba(212,175,55,0.2)]'
                        : 'border-white/10 bg-black/40'
                    }`}
                  >
                    <div className="font-black text-sm">{o.l}</div>
                    <div className="text-[10px] text-[#D4AF37]">{o.t}</div>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  required
                  placeholder="الاسم الكامل *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF37]"
                />
                <input
                  required
                  type="tel"
                  dir="ltr"
                  placeholder="رقم الهاتف (05/06/07) *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-right outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <select
                  value={wilayaCode}
                  onChange={(e) => setWilayaCode(e.target.value)}
                  className="w-full bg-[#111116] border border-white/15 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF37]"
                >
                  {WILAYAS.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.code} - {item.name}
                    </option>
                  ))}
                </select>
                <input
                  required
                  placeholder="البلدية / العنوان *"
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryType('home')}
                  className={`p-3 rounded-xl border text-xs font-bold flex justify-between ${
                    deliveryType === 'home'
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15'
                      : 'border-white/10 bg-black/40'
                  }`}
                >
                  <span>توصيل للمنزل</span>
                  <span className="text-[#D4AF37]">
                    {bundle === 3 ? 'مجاني' : `${w.home} دج`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryType('desk')}
                  className={`p-3 rounded-xl border text-xs font-bold flex justify-between ${
                    deliveryType === 'desk'
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15'
                      : 'border-white/10 bg-black/40'
                  }`}
                >
                  <span>مكتب التوصيل</span>
                  <span className="text-[#D4AF37]">
                    {bundle === 3 ? 'مجاني' : `${w.desk} دج`}
                  </span>
                </button>
              </div>

              <div className="bg-black/60 rounded-2xl p-4 border border-[#D4AF37]/20 space-y-1.5 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>المنتجات ({bundle}):</span>
                  <span>{sub.toLocaleString()} دج</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>التوصيل ({w.name}):</span>
                  <span>
                    {ship === 0 ? 'مجاني' : `${ship.toLocaleString()} دج`}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-black pt-2 border-t border-white/10">
                  <span>المجموع:</span>
                  <span className="gold-text">
                    {total.toLocaleString()} دج
                  </span>
                </div>
              </div>

              {errorMsg && (
                <p className="text-red-400 text-xs font-bold text-center">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full gold-gradient text-black font-black py-4 rounded-2xl shadow-xl flex items-center justify-center gap-2 hover:brightness-110 transition-all"
              >
                <ShoppingBag className="w-5 h-5" />
                {loading
                  ? 'جاري التسجيل...'
                  : 'تأكيد الطلب الآن — الدفع عند الاستلام'}
              </button>
            </form>
          )}
        </div>
      </main>

      {/* الفوتر مع العملة الدوارة الكبيرة في المنتصف */}
      <footer className="border-t border-[#D4AF37]/20 bg-black/90 py-10 px-4 text-center space-y-4">
        <div className="flex justify-center">
          <SpinningLogo size="lg" showText={false} />
        </div>
        <div className="flex items-center justify-center gap-2 text-[#D4AF37] font-black tracking-widest text-sm">
          <Crown className="w-4 h-4" />
          <span>MAYNARD&apos;S STORE SIGNATURE</span>
        </div>
        <p className="text-xs text-gray-400 max-w-md mx-auto leading-relaxed">
          صُمّم بمعايير استثنائية لمن يقدّر التفرد والفخامة. جميع الحقوق محفوظة ©{' '}
          {new Date().getFullYear()}
        </p>
      </footer>

      {/* أزرار عائمة خفيفة (واتساب + صعود للأعلى) */}
      <a
        href={`https://wa.me/?text=${encodeURIComponent(
          `مرحباً Maynard's Store، أستفسر عن: ${selected.name}`
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="تواصل عبر واتساب"
        className="fixed bottom-5 left-5 z-50 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl transition-transform hover:scale-105"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="العودة للأعلى"
          className="fixed bottom-5 right-5 z-50 bg-[#141418] border border-[#D4AF37]/50 text-[#D4AF37] p-3 rounded-full shadow-2xl hover:bg-[#D4AF37] hover:text-black transition-all"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
