import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Search, Filter, Plus, X } from 'lucide-react';

interface Tag {
  id: string;
  label: string;
  type: 'product' | 'behavior' | 'custom';
  color: string;
}

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  avatar: string;
  tags: Tag[];
  purchasedProducts: string[];
}

const allTags: Tag[] = [
  { id: 'tag-1', label: 'گوشی موبایل', type: 'product', color: 'bg-slate-500/10 text-slate-600 dark:text-slate-400' },
  { id: 'tag-2', label: 'لپ تاپ', type: 'product', color: 'bg-slate-500/10 text-slate-600 dark:text-slate-400' },
  { id: 'tag-3', label: 'لوازم جانبی', type: 'product', color: 'bg-slate-500/10 text-slate-600 dark:text-slate-400' },
  { id: 'tag-4', label: 'ساعت هوشمند', type: 'product', color: 'bg-slate-500/10 text-slate-600 dark:text-slate-400' },
  { id: 'tag-5', label: 'مشتری VIP', type: 'behavior', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
  { id: 'tag-6', label: 'خریدار مکرر', type: 'behavior', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
  { id: 'tag-7', label: 'غیرفعال', type: 'behavior', color: 'bg-slate-500/10 text-slate-600 dark:text-slate-400' },
  { id: 'tag-8', label: 'در معرض خطر', type: 'behavior', color: 'bg-red-500/10 text-red-600' },
  { id: 'tag-9', label: 'تهران', type: 'custom', color: 'bg-purple-500/10 text-purple-600' },
  { id: 'tag-10', label: 'عمده فروش', type: 'custom', color: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-500' },
];

const mockCustomers: Customer[] = [
  { id: '1', name: 'محمد رضایی', email: 'mohammad.rezaei@example.com', phone: '09123456789', totalOrders: 12, totalSpent: 4500000, lastOrderDate: '1402/10/15', avatar: 'م', tags: [allTags[0], allTags[5], allTags[8]], purchasedProducts: ['گوشی موبایل', 'لوازم جانبی'] },
  { id: '2', name: 'فاطمه احمدی', email: 'fatemeh.ahmadi@example.com', phone: '09121234567', totalOrders: 8, totalSpent: 3200000, lastOrderDate: '1402/10/14', avatar: 'ف', tags: [allTags[2], allTags[5]], purchasedProducts: ['لوازم جانبی'] },
  { id: '3', name: 'علی کریمی', email: 'ali.karimi@example.com', phone: '09359876543', totalOrders: 15, totalSpent: 6750000, lastOrderDate: '1402/10/13', avatar: 'ع', tags: [allTags[1], allTags[4], allTags[8]], purchasedProducts: ['لپ تاپ', 'گوشی موبایل'] },
  { id: '4', name: 'زهرا محمودی', email: 'zahra.mahmoudi@example.com', phone: '09381234567', totalOrders: 6, totalSpent: 2100000, lastOrderDate: '1402/10/12', avatar: 'ز', tags: [allTags[3], allTags[6]], purchasedProducts: ['ساعت هوشمند'] },
  { id: '5', name: 'حسین نوری', email: 'hosein.nouri@example.com', phone: '09121112233', totalOrders: 20, totalSpent: 8900000, lastOrderDate: '1402/10/11', avatar: 'ح', tags: [allTags[4], allTags[9]], purchasedProducts: ['لپ تاپ', 'گوشی موبایل', 'لوازم جانبی'] },
  { id: '6', name: 'سارا مرادی', email: 'sara.moradi@example.com', phone: '09133334455', totalOrders: 4, totalSpent: 1850000, lastOrderDate: '1402/10/10', avatar: 'س', tags: [allTags[2]], purchasedProducts: ['لوازم جانبی'] },
  { id: '7', name: 'رضا صادقی', email: 'reza.sadeghi@example.com', phone: '09355556677', totalOrders: 18, totalSpent: 7400000, lastOrderDate: '1402/10/09', avatar: 'ر', tags: [allTags[1], allTags[5], allTags[9]], purchasedProducts: ['لپ تاپ', 'ساعت هوشمند'] },
  { id: '8', name: 'مریم حسینی', email: 'maryam.hosseini@example.com', phone: '09127778899', totalOrders: 10, totalSpent: 4200000, lastOrderDate: '1402/10/08', avatar: 'م', tags: [allTags[0], allTags[3]], purchasedProducts: ['گوشی موبایل', 'ساعت هوشمند'] },
];

export default function Customers() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fa-IR').format(amount) + ' تومان';
  };

  const allProducts = Array.from(new Set(mockCustomers.flatMap(c => c.purchasedProducts)));

  const filteredCustomers = mockCustomers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTags = selectedTags.length === 0 || selectedTags.every(tagId => customer.tags.some(t => t.id === tagId));
    const matchesProducts = selectedProducts.length === 0 || selectedProducts.every(product => customer.purchasedProducts.includes(product));
    return matchesSearch && matchesTags && matchesProducts;
  });

  const handleViewDetails = (customerId: string) => {
    navigate(`/admin/customers/${customerId}`);
  };

  const toggleTag = (tagId: string) => {
    setSelectedTags(prev => prev.includes(tagId) ? prev.filter(id => id !== tagId) : [...prev, tagId]);
  };

  const toggleProduct = (product: string) => {
    setSelectedProducts(prev => prev.includes(product) ? prev.filter(p => p !== product) : [...prev, product]);
  };

  const clearFilters = () => {
    setSelectedTags([]);
    setSelectedProducts([]);
  };

  const activeFiltersCount = selectedTags.length + selectedProducts.length;

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2">مشتریان</h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-medium">مدیریت اطلاعات مشتریان و تعاملات</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 bg-emerald-500 text-white font-bold rounded-lg hover:shadow-lg transition-all text-sm sm:text-base whitespace-nowrap">
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="hidden sm:inline">افزودن مشتری جدید</span>
          <span className="sm:hidden">مشتری جدید</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-5">
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">کل مشتریان</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{mockCustomers.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-5">
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">فیلتر شده</p>
          <p className="text-2xl font-black text-slate-600 dark:text-slate-300">{filteredCustomers.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-5">
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">مشتریان VIP</p>
          <p className="text-2xl font-black text-amber-500">{mockCustomers.filter(c => c.tags.some(t => t.id === 'tag-5')).length}</p>
        </div>
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-5">
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">خریداران مکرر</p>
          <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{mockCustomers.filter(c => c.tags.some(t => t.id === 'tag-6')).length}</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="جستجوی مشتری..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-slate-500 dark:focus:border-slate-400"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 font-bold rounded-lg transition-all ${activeFiltersCount > 0 ? 'bg-slate-600 dark:bg-slate-500 text-white shadow-lg' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
          >
            <Filter className="w-5 h-5" />
            فیلتر
            {activeFiltersCount > 0 && <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs">{activeFiltersCount}</span>}
          </button>
        </div>
        {showFilters && (
          <div className="mt-4 pt-4 border-t-2 border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-black text-slate-900 dark:text-white">فیلترها</h3>
              {activeFiltersCount > 0 && (
                <button onClick={clearFilters} className="text-sm font-bold text-red-600 hover:text-red-700 transition-colors">پاک کردن همه</button>
              )}
            </div>
            <div className="mb-4">
              <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">فیلتر بر اساس تگ</h4>
              <div className="flex flex-wrap gap-2">
                {allTags.map(tag => (
                  <button
                    key={tag.id}
                    onClick={() => toggleTag(tag.id)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${selectedTags.includes(tag.id) ? 'ring-2 ring-offset-2 ring-slate-500 dark:ring-slate-400 ring-offset-white dark:ring-offset-slate-700' : ''} ${tag.color}`}
                  >
                    {tag.label}{selectedTags.includes(tag.id) && <span className="mr-1">✓</span>}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">فیلتر بر اساس محصول خریداری شده</h4>
              <div className="flex flex-wrap gap-2">
                {allProducts.map(product => (
                  <button
                    key={product}
                    onClick={() => toggleProduct(product)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${selectedProducts.includes(product) ? 'bg-emerald-500 text-white shadow-lg' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
                  >
                    {product}{selectedProducts.includes(product) && <span className="mr-1">✓</span>}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {activeFiltersCount > 0 && (
        <div className="mb-4 flex flex-wrap gap-2 items-center">
          <span className="text-sm font-bold text-slate-600 dark:text-slate-400">فیلترهای فعال:</span>
          {selectedTags.map(tagId => {
            const tag = allTags.find(t => t.id === tagId);
            return tag ? (
              <span key={tagId} className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-sm font-bold ${tag.color}`}>
                {tag.label}
                <button onClick={() => toggleTag(tagId)} className="hover:bg-black/10 rounded-full p-0.5"><X className="w-3 h-3" /></button>
              </span>
            ) : null;
          })}
          {selectedProducts.map(product => (
            <span key={product} className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-500 text-white rounded-lg text-sm font-bold">
              {product}
              <button onClick={() => toggleProduct(product)} className="hover:bg-black/10 rounded-full p-0.5"><X className="w-3 h-3" /></button>
            </span>
          ))}
        </div>
      )}

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800 border-b-2 border-slate-200 dark:border-slate-700">
                <th className="text-right px-6 py-4 text-sm font-black text-slate-900 dark:text-white">مشتری</th>
                <th className="text-right px-6 py-4 text-sm font-black text-slate-900 dark:text-white">تگ‌ها</th>
                <th className="text-right px-6 py-4 text-sm font-black text-slate-900 dark:text-white">تعداد سفارشات</th>
                <th className="text-right px-6 py-4 text-sm font-black text-slate-900 dark:text-white">مجموع خرید</th>
                <th className="text-center px-6 py-4 text-sm font-black text-slate-900 dark:text-white">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-500 dark:bg-slate-600 flex items-center justify-center text-white font-bold flex-shrink-0">{customer.avatar}</div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{customer.name}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">{customer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1.5">
                      {customer.tags.slice(0, 3).map(tag => (
                        <span key={tag.id} className={`px-2 py-1 rounded text-xs font-bold ${tag.color}`}>{tag.label}</span>
                      ))}
                      {customer.tags.length > 3 && <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded text-xs font-bold">+{customer.tags.length - 3}</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4"><span className="font-bold text-slate-900 dark:text-white">{customer.totalOrders}</span></td>
                  <td className="px-6 py-4"><span className="font-black text-slate-900 dark:text-white">{formatCurrency(customer.totalSpent)}</span></td>
                  <td className="px-6 py-4 text-center">
                    <button onClick={() => handleViewDetails(customer.id)} className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500 text-white font-bold rounded-lg hover:shadow-lg transition-all">
                      <Eye className="w-4 h-4" /> مشاهده
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredCustomers.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">موردی یافت نشد</h3>
            <p className="text-slate-600 dark:text-slate-400">فیلترها را تغییر دهید یا جستجوی دیگری انجام دهید</p>
          </div>
        )}
      </div>
    </>
  );
}
