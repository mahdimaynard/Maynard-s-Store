'use client';

import React, { useState, useMemo } from 'react';
import { supabase } from '../../lib/supabase';
import {
  Lock,
  Plus,
  Download,
  Trash2,
  Package,
  ShoppingCart,
  Crown,
  Upload,
  Search,
  TrendingUp,
  Eye,
  EyeOff,
  KeyRound,
  CheckCircle,
  Edit3,
  X
} from 'lucide-react';

export default function AdminDashboard() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [tab, setTab] = useState<'orders' | 'products' | 'settings'>('orders');

  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('الكل');

  // Product Form states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [oldPrice, setOldPrice] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [existingImageUrl, setExistingImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [badge, setBadge] = useState('الأكثر مبيعاً');
  const [description, setDescription] = useState('');

  // Settings states
  const [newPassword, setNewPassword] = useState('');

  function getSavedPassword() {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('maynard_admin_pass') || 'maynard2026';
    }
    return 'maynard2026';
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (password === getSavedPassword()) {
      setAuthenticated(true);
      loadData();
    } else {
      alert('كلمة المرور غير صحيحة');
    }
  }

  async function loadData() {
    const { data: ord } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    const { data: prod } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    if (ord) setOrders(ord);
    if (prod) setProducts(prod);
  }

  // Financial & Order Statistics
  const stats = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== 'ملغى');
    const totalRevenue = validOrders.reduce(
      (sum, o) => sum + (Number(o.total_price) || 0),
      0
    );
    const newCount = orders.filter((o) => o.status === 'جديد').length;
    const confirmedCount = orders.filter((o) => o.status === 'مؤكد').length;
    return { totalRevenue, newCount, confirmedCount, totalCount: orders.length };
  }, [orders]);

  // Filtered Orders
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesStatus =
        statusFilter === 'الكل' || o.status === statusFilter;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        (o.customer_name && o.customer_name.toLowerCase().includes(q)) ||
        (o.phone && o.phone.includes(q)) ||
        (o.wilaya && o.wilaya.toLowerCase().includes(q));
      return matchesStatus && matchesSearch;
    });
  }, [orders, searchQuery, statusFilter]);

  function startEditProduct(p: any) {
    setEditingId(p.id);
    setName(p.name);
    setPrice(String(p.price));
    setOldPrice(p.old_price ? String(p.old_price) : '');
    setExistingImageUrl(p.image_url || '');
    setBadge(p.badge || '');
    setDescription(p.description || '');
    setImageFile(null);
  }

  function resetProductForm() {
    setEditingId(null);
    setName('');
    setPrice('');
    setOldPrice('');
    setImageFile(null);
    setExistingImageUrl('');
    setBadge('الأكثر مبيعاً');
    setDescription('');
  }

  async function saveProduct(e: React.FormEvent) {
    e.preventDefault();
    setUploading(true);
    let finalImageUrl = existingImageUrl;

    if (imageFile) {
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(fileName, imageFile);
      if (uploadError) {
        alert('حدث خطأ أثناء رفع الصورة، تأكد من إنشاء product-images في Supabase.');
        setUploading(false);
        return;
      }
      const { data: urlData } = supabase.storage
        .from('product-images')
        .getPublicUrl(fileName);
      finalImageUrl = urlData.publicUrl;
    }

    const payload = {
      name,
      price: Number(price),
      old_price: oldPrice ? Number(oldPrice) : null,
      image_url: finalImageUrl,
      badge,
      description,
    };

    if (editingId) {
      await supabase.from('products').update(payload).eq('id', editingId);
      alert('تم تحديث المنتج بنجاح!');
    } else {
      await supabase.from('products').insert([{ ...payload, is_active: true }]);
      alert('تم رفع الصورة ونشر المنتج في متجرك بنجاح!');
    }

    resetProductForm();
    setUploading(false);
    loadData();
  }

  async function toggleProductActive(id: string, currentStatus: boolean) {
    await supabase
      .from('products')
      .update({ is_active: !currentStatus })
      .eq('id', id);
    loadData();
  }

  async function deleteProduct(id: string) {
    if (!confirm('هل أنت متأكد من حذف هذا المنتج نهائياً؟')) return;
    await supabase.from('products').delete().eq('id', id);
    loadData();
  }

  async function updateStatus(id: string, status: string) {
    await supabase.from('orders').update({ status }).eq('id', id);
    loadData();
  }

  function exportCSV() {
    const targetOrders =
      statusFilter === 'الكل' ? orders : filteredOrders;
    const headers = [
      'الاسم الكامل,الهاتف,الولاية,البلدية,نوع التوصيل,المنتج,الكمية,المجموع,الحالة',
    ];
    const rows = targetOrders.map(
      (o) =>
        `"${o.customer_name}","${o.phone}","${o.wilaya}","${
          o.commune || ''
        }","${o.delivery_type === 'home' ? 'منزل' : 'مكتب'}","${
          o.product_name
        }",${o.quantity},${o.total_price},"${o.status}"`
    );
    const csvContent = '\uFEFF' + [headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `maynard-orders-${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    if (newPassword.length < 4) {
      alert('يجب أن تتكون كلمة المرور من 4 أحرف على الأقل');
      return;
    }
    localStorage.setItem('maynard_admin_pass', newPassword);
    setNewPassword('');
    alert('تم تحديث رمز الدخول السري بنجاح!');
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#08080A] px-4">
        <form
          onSubmit={handleLogin}
          className="glass-card p-8 rounded-3xl max-w-sm w-full text-center space-y-5 border border-[#D4AF37]/30"
        >
          <Lock className="w-12 h-12 text-[#D4AF37] mx-auto" />
          <h1 className="text-xl font-black gold-text">
            لوحة قيادة Maynard&apos;s Store
          </h1>
          <input
            type="password"
            placeholder="أدخل رمز الدخول السري"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-center text-sm focus:border-[#D4AF37] outline-none"
          />
          <button
            type="submit"
            className="w-full gold-gradient text-black font-black py-3 rounded-xl"
          >
            دخول الإدارة
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#08080A] text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header & Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 glass-card p-5 rounded-2xl">
          <div className="flex items-center gap-2">
            <Crown className="w-6 h-6 text-[#D4AF37]" />
            <h1 className="text-lg font-black gold-text">
              إدارة Maynard&apos;s Store
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setTab('orders')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 ${
                tab === 'orders' ? 'gold-gradient text-black' : 'bg-white/5'
              }`}
            >
              <ShoppingCart className="w-4 h-4" /> الطلبيات ({orders.length})
            </button>
            <button
              onClick={() => setTab('products')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 ${
                tab === 'products' ? 'gold-gradient text-black' : 'bg-white/5'
              }`}
            >
              <Package className="w-4 h-4" /> المنتجات ({products.length})
            </button>
            <button
              onClick={() => setTab('settings')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 ${
                tab === 'settings' ? 'gold-gradient text-black' : 'bg-white/5'
              }`}
            >
              <KeyRound className="w-4 h-4" /> الإعدادات
            </button>
          </div>
        </div>

        {/* Live KPI Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-4 rounded-2xl border border-[#D4AF37]/20">
            <div className="flex items-center justify-between text-gray-400 text-xs mb-1">
              <span>إجمالي المبيعات</span>
              <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <p className="text-xl font-black gold-text">
              {stats.totalRevenue.toLocaleString()} دج
            </p>
          </div>
          <div className="glass-card p-4 rounded-2xl">
            <p className="text-gray-400 text-xs mb-1">طلبيات جديدة</p>
            <p className="text-xl font-black text-amber-400">{stats.newCount}</p>
          </div>
          <div className="glass-card p-4 rounded-2xl">
            <div className="flex items-center justify-between text-gray-400 text-xs mb-1">
              <span>طلبيات مؤكدة</span>
              <CheckCircle className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-xl font-black text-emerald-400">
              {stats.confirmedCount}
            </p>
          </div>
          <div className="glass-card p-4 rounded-2xl">
            <p className="text-gray-400 text-xs mb-1">إجمالي الطلبات</p>
            <p className="text-xl font-black text-white">{stats.totalCount}</p>
          </div>
        </div>

        {tab === 'orders' && (
          <div className="glass-card p-6 rounded-2xl space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <div className="flex flex-wrap items-center gap-2 flex-1">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-gray-400 absolute right-3 top-3" />
                  <input
                    type="text"
                    placeholder="بحث بالاسم، الهاتف، أو الولاية..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl pr-9 pl-4 py-2 text-xs outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-xs outline-none focus:border-[#D4AF37]"
                >
                  <option value="الكل">كل الحالات</option>
                  <option value="جديد">جديد</option>
                  <option value="مؤكد">مؤكد</option>
                  <option value="قيد التوصيل">قيد التوصيل</option>
                  <option value="تم التسليم">تم التسليم</option>
                  <option value="ملغى">ملغى</option>
                </select>
              </div>
              <button
                onClick={exportCSV}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> تصدير Excel لشركات التوصيل
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="border-b border-white/10 text-[#D4AF37]">
                  <tr>
                    <th className="py-3">الزبون</th>
                    <th>الهاتف</th>
                    <th>الولاية والبلدية</th>
                    <th>المنتج والكمية</th>
                    <th>المجموع</th>
                    <th>الحالة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredOrders.map((o) => (
                    <tr key={o.id}>
                      <td className="py-3 font-bold">{o.customer_name}</td>
                      <td dir="ltr" className="text-right font-mono">
                        {o.phone}
                      </td>
                      <td>
                        {o.wilaya} - {o.commune} (
                        {o.delivery_type === 'home' ? 'منزل' : 'مكتب'})
                      </td>
                      <td>
                        {o.product_name} × {o.quantity}
                      </td>
                      <td className="font-bold text-[#D4AF37]">
                        {o.total_price} دج
                      </td>
                      <td>
                        <select
                          value={o.status}
                          onChange={(e) => updateStatus(o.id, e.target.value)}
                          className="bg-black border border-white/20 rounded-lg px-2 py-1"
                        >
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
        )}

        {tab === 'products' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <form
              onSubmit={saveProduct}
              className="glass-card p-6 rounded-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-base flex items-center gap-2">
                  <Plus className="w-5 h-5 text-[#D4AF37]" />
                  {editingId ? 'تعديل المنتج' : 'إضافة منتج جديد'}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetProductForm}
                    className="text-xs text-gray-400 flex items-center gap-1"
                  >
                    <X className="w-4 h-4" /> إلغاء التعديل
                  </button>
                )}
              </div>

              <input
                required
                placeholder="اسم المنتج"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  type="number"
                  placeholder="السعر (دج)"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm"
                />
                <input
                  type="number"
                  placeholder="السعر القديم (اختياري)"
                  value={oldPrice}
                  onChange={(e) => setOldPrice(e.target.value)}
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm"
                />
              </div>

              <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-[#D4AF37]/40 rounded-xl cursor-pointer bg-black/40 hover:border-[#D4AF37]">
                <Upload className="w-6 h-6 text-[#D4AF37] mb-1" />
                <span className="text-xs text-gray-300 text-center px-2">
                  {imageFile
                    ? imageFile.name
                    : editingId
                    ? 'اضغط لتغيير صورة المنتج (اختياري)'
                    : 'اضغط لاختيار صورة المنتج من هاتفك'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  className="hidden"
                />
              </label>

              <input
                placeholder="شارة مميزة (مثال: عرض محدود)"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm"
              />
              <textarea
                placeholder="وصف مقنع للمنتج..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm h-24"
              />
              <button
                type="submit"
                disabled={uploading}
                className="w-full gold-gradient text-black font-black py-3 rounded-xl"
              >
                {uploading
                  ? 'جاري الحفظ والرفع...'
                  : editingId
                  ? 'حفظ التعديلات'
                  : 'نشر المنتج الآن'}
              </button>
            </form>

            <div className="glass-card p-6 rounded-2xl space-y-3">
              <h2 className="font-bold text-base">المنتجات المعروضة حالياً</h2>
              {products.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between bg-black/50 p-3 rounded-xl border border-white/10 gap-2"
                >
                  <div className="flex items-center gap-3">
                    {p.image_url && (
                      <img
                        src={p.image_url}
                        alt={p.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    )}
                    <div>
                      <p className="font-bold text-sm">{p.name}</p>
                      <p className="text-xs text-[#D4AF37]">{p.price} دج</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => toggleProductActive(p.id, p.is_active)}
                      title={p.is_active ? 'إخفاء المنتج' : 'إظهار المنتج'}
                      className={`p-2 rounded-lg ${
                        p.is_active ? 'text-emerald-400' : 'text-gray-500'
                      }`}
                    >
                      {p.is_active ? (
                        <Eye className="w-4 h-4" />
                      ) : (
                        <EyeOff className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={() => startEditProduct(p)}
                      title="تعديل"
                      className="text-amber-400 hover:bg-amber-500/10 p-2 rounded-lg"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteProduct(p.id)}
                      title="حذف"
                      className="text-red-400 hover:bg-red-500/10 p-2 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'settings' && (
          <div className="glass-card p-6 rounded-2xl max-w-md space-y-4">
            <h2 className="font-bold text-base flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-[#D4AF37]" /> تغيير رمز الدخول السري
            </h2>
            <form onSubmit={handleChangePassword} className="space-y-3">
              <input
                type="password"
                required
                placeholder="أدخل رمز الدخول الجديد"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF37]"
              />
              <button
                type="submit"
                className="w-full gold-gradient text-black font-black py-3 rounded-xl"
              >
                حفظ الرمز الجديد
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
