'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { ShieldCheck, Truck, Sparkles, CheckCircle2, PhoneCall, Crown, Award, ShoppingBag, MessageCircle } from 'lucide-react';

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

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [bundle, setBundle] = useState<number>(1);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [wilayaCode, setWilayaCode] = useState('16');
  const [commune, setCommune] = useState('');
  const [deliveryType, setDeliveryType] = useState<'home' | 'desk'>('home');
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const { data } = await supabase.from('products').select('*').eq('is_active', true).order('created_at', { ascending: false });
    if (data && data.length > 0) {
      setProducts(data);
      setSelectedProduct(data[0]);
    } else {
      // منتج افتراضي فاخر للعرض حتى تضيف منتجاتك من لوحة التحكم
      const demo = {
        id: 'demo-1',
        name: 'الإصدار الملكي الحصري — Maynard Signature Edition',
        description: 'جودة استثنائية وتصميم فريد مختار بعناية لعملاء Maynard’s Store. متوفر بكمية محدودة مع ضمان الفحص الكامل قبل الدفع.',
        price: 4500,
        old_price: 6800,
        badge: 'الأكثر مبيعاً',
        image_url: 'https://unsplash.com'
      };
      setProducts([demo]);
      setSelectedProduct(demo);
    }
  }

  const currentWilaya = WILAYAS.find((w) => w.code === wilayaCode) || WILAYAS[15];
  const unitPrice = selectedProduct ? Number(selectedProduct.price) : 0;

  // حساب العروض الذكية
  const subtotal = bundle === 1 ? unitPrice : bundle === 2 ? Math.round(unitPrice * 2 * 0.85) : Math.round(unitPrice * 3 * 0.80);
  const shippingCost = bundle === 3 ? 0 : deliveryType === 'home' ? currentWilaya.home : currentWilaya.desk;
  const totalPrice = subtotal + shippingCost;

  async function handleOrder(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');

    // التحقق من رقم الهاتف الجزائري
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!/^(05|06|07)[0-9]{8}$/.test(cleanPhone)) {
      setErrorMsg('يرجى إدخال رقم هاتف جزائري صحيح مكون من 10 أرقام (يبدأ بـ 05 أو 06 أو 07).');
      return;
    }

    // حماية ضد الطلبات المكررة
    const lastOrderTime = localStorage.getItem('maynard_last_order');
    if (lastOrderTime && Date.now() - Number(lastOrderTime) < 120000) {
      setErrorMsg('لقد قمت بإرسال طلب منذ لحظات. سيتصل بك فريقنا قريباً لتأكيده.');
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

  if (!selectedProduct) return null;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#08080A] text-white">
      {/* الشريط العلوي الفاخر */}
      <header className="sticky top-0 z-40 glass-card border-b border-[#D4AF37]/20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Crown className="w-7 h-7 text-[#D4AF37]" />
            <span className="text-xl md:text-2xl font-black tracking-wider gold-text uppercase">
              Maynard&apos;s Store
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs md:text-sm text-[#D4AF37] bg-[#D4AF37]/10 px-3 py-1.5 rounded-full border border-[#D4AF37]/30">
            <Truck className="w-4 h-4" />
            <span>توصيل سريع لـ 58 ولاية</span>
          </div>
        </div>
      </header>

      {/* شريط اختيار المنتجات إذا كان هناك أكثر من منتج */}
      {products.length > 1 && (
        <div className="max-w-6xl mx-auto px-4 pt-6">
          <p className="text-xs text-gray-400 mb-3 flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" /> اختر المنتج الذي ترغب في طلبه:
          </p>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {products.map((prod) => (
              <button
                key={prod.id}
                onClick={() => { setSelectedProduct(prod); setOrderSuccess(false); }}
                className={`px-4 py-2 rounded-xl border text-sm font-bold whitespace-nowrap transition ${
                  selectedProduct.id === prod.id
                    ? 'gold-gradient text-black border-transparent shadow-lg shadow-[#D4AF37]/20'
                    : 'glass-card text-gray-300 hover:border-[#D4AF37]/50'
                }`}
              >
                {prod.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* القسم الرئيسي للمنتج واستمارة الطلب */}
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* بطاقة عرض المنتج */}
        <div className="lg:col-span-6 space-y-6">
          <div className="relative rounded-3xl overflow-hidden glass-card p-2 border border-[#D4AF37]/30 shadow-2xl">
            {selectedProduct.badge && (
              <span className="absolute top-5 right-5 z-10 gold-gradient text-black text-xs font-black px-4 py-1.5 rounded-full shadow-lg">
                {selectedProduct.badge}
              </span>
            )}
            <img
              src={selectedProduct.image_url || 'https://unsplash.com'}
              alt={selectedProduct.name}
              className="w-full h-[360px] md:h-[460px] object-cover rounded-2xl"
            />
          </div>

          {/* شارات الثقة والضمان الملكي */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="glass-card p-4 rounded-2xl">
