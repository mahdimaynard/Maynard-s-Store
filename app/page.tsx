'use client';

import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Lock, Plus, Download, Trash2, Package, ShoppingCart, Crown, Upload } from 'lucide-react';

export default function AdminDashboard() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [tab, setTab] = useState<'orders' | 'products'>('orders');

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [oldPrice, setOldPrice] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [badge, setBadge] = useState('الأكثر مبيعاً');
  const [description, setDescription] = useState('');

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (password === 'maynard2026') {
      setAuthenticated(true);
      loadData();
    } else {
      alert('كلمة المرور غير صحيحة');
    }
  }

  async function loadData() {
    const { data: ord } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
    const { data: prod } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (ord) setOrders(ord);
    if (prod) setProducts(prod);
  }

  async function addProduct(e: React.FormEvent) {
    e.preventDefault();
    setUploading(true);
    let finalImageUrl = '';

    if (imageFile) {
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from('product-images').upload(fileName, imageFile);
      if (uploadError) {
        alert('حدث خطأ أثناء رفع الصورة، تأكد من إعداد product-images في Supabase.');
        setUploading(false);
        return;
      }
      const { data: urlData } = supabase.storage.from('product-images').getPublicUrl(fileName);
      finalImageUrl = urlData.publicUrl;
    }

    await supabase.from('products').insert([{
      name,
      price: Number(price),
      old_price: oldPrice ? Number(oldPrice) : null,
      image_url: finalImageUrl,
      badge,
      description,
    }]);

    setName(''); setPrice(''); setOldPrice(''); setImageFile(null); setDescription('');
    setUploading(false);
    loadData();
    alert('تم رفع الصورة ونشر المنتج في متجرك بنجاح!');
  }

  async function deleteProduct(id: string) {
    await supabase.from('products').delete().eq('id', id);
    loadData();
  }

  async function updateStatus(id: string, status: string) {
    await supabase.from('orders').update({ status }).eq('id', id);
    loadData();
  }

  function exportCSV() {
    const headers = ['الاسم الكامل,الهاتف,الولاية,البلدية,نوع التوصيل,المنتج,الكمية,المجموع,الحالة'];
    const rows = orders.map((o) =>
      `"${o.customer_name}","${o.phone}","${o.wilaya}","${o.commune || ''}","${o.delivery_type === 'home' ? 'منزل' : 'مكتب'}","${o.product_name}",${o.quantity},${o.total_price},"${o.status}"`
    );
    const csvContent = '\uFEFF' + [headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `maynard-orders-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#08080A] px-4">
        <form onSubmit={handleLogin} className="glass-card p-8 rounded-3xl max-w-sm w-full text-center space-y-5 border border-[#D4AF37]/30">
          <Lock className="w-12 h-12 text-[#D4AF37] mx-auto" />
          <h1 className="text-xl font-black gold-text">لوحة قيادة Maynard&apos;s Store</h1>
          <input type="password" placeholder="أدخل رمز الدخول السري" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-center text-sm focus:border-[#D4AF37] outline-none" />
          <button type="submit" className="w-full gold-gradient text-black font-black py-3 rounded-xl">دخول الإدارة</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#08080A] text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 glass-card p-5 rounded-2xl">
          <div className="flex items-center gap-2">
            <Crown className="w-6 h-6 text-[#D4AF37]" />
            <h1 className="text-lg font-black gold-text">إدارة Maynard&apos;s Store</h1>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setTab('orders')} className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 ${tab === 'orders' ? 'gold-gradient text-black' : 'bg-white/5'}`}>
              <ShoppingCart className="w-4 h-4" /> الطلبيات ({orders.length})
            </button>
            <button onClick={() => setTab('products')} className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 ${tab === 'products' ? 'gold-gradient text-black' : 'bg-white/5'}`}>
              <Package className="w-4 h-4" /> المنتجات ({products.length})
            </button>
          </div>
        </div>

        {tab === 'orders' ? (
          <div className="glass-card p-6 rounded-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-base">سجل طلبيات الزبائن</h2>
              <button onClick={exportCSV} className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2">
                <Download className="w-4 h-4" /> تصدير Excel لشركات التوصيل
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="border-b border-white/10 text-[#D4AF37]">
                  <tr>
                    <th className="py-3">الزبون</th>
                    <th>الهاتف</th>
                    <th>الولاية</th>
                    <th>المنتج والكمية</th>
                    <th>المجموع</th>
                    <th>الحالة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="py-3 font-bold">{o.customer_name}</td>
                      <td dir="ltr" className="text-right font-mono">{o.phone}</td>
                      <td>{o.wilaya} ({o.delivery_type === 'home' ? 'منزل' : 'مكتب'})</td>
                      <td>{o.product_name} × {o.quantity}</td>
                      <td className="font-bold text-[#D4AF37]">{o.total_price} دج</td>
                      <td>
                        <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)} className="bg-black border border-white/20 rounded-lg px-2 py-1">
                          <option value="جديد">جديد</option>
                          <option value="مؤكد">مؤكد</option>
                          <option value="قيد التوصيل">قيد التوصيل</option>
                          <option value="تم التسليم">تم التسليم</option>
                          <option value="ملغى">ملغى</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <form onSubmit={addProduct} className="glass-card p-6 rounded-2xl space-y-4">
              <h2 className="font-bold text-base flex items-center gap-2"><Plus className="w-5 h-5 text-[#D4AF37]" /> إضافة منتج جديد</h2>
              <input required placeholder="اسم المنتج" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <input required type="number" placeholder="السعر (دج)" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm" />
                <input type="number" placeholder="السعر القديم (اختياري)" value={oldPrice} onChange={(e) => setOldPrice(e.target.value)} className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm" />
              </div>
              <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-[#D4AF37]/40 rounded-xl cursor-pointer bg-black/40 hover:border-[#D4AF37]">
                <Upload className="w-6 h-6 text-[#D4AF37] mb-1" />
                <span className="text-xs text-gray-300">{imageFile ? imageFile.name : 'اضغط لاختيار صورة المنتج من هاتفك'}</span>
                <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} className="hidden" />
              </label>
              <input placeholder="شارة مميزة (مثال: عرض محدود)" value={badge} onChange={(e) => setBadge(e.target.value)} className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm" />
              <textarea placeholder="وصف مقنع للمنتج..." value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm h-24" />
              <button type="submit" disabled={uploading} className="w-full gold-gradient text-black font-black py-3 rounded-xl">
                {uploading ? 'جاري رفع الصورة ونشر المنتج...' : 'نشر المنتج الآن'}
              </button>
            </form>

            <div className="glass-card p-6 rounded-2xl space-y-3">
              <h2 className="font-bold text-base">المنتجات المعروضة حالياً</h2>
              {products.map((p) => (
                <div key={p.id} className="flex items-center justify-between bg-black/50 p-3 rounded-xl border border-white/10">
                  <div>
                    <p className="font-bold text-sm">{p.name}</p>
                    <p className="text-xs text-[#D4AF37]">{p.price} دج</p>
                  </div>
                  <button onClick={() => deleteProduct(p.id)} className="text-red-400 hover:bg-red-500/10 p-2 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
