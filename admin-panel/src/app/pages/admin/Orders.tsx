import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Search, Filter, Download } from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  avatar: string;
}

const mockCustomers: Customer[] = [
  { id: '1', name: 'محمد رضایی', totalOrders: 12, totalSpent: 4500000, lastOrderDate: '1402/10/15', avatar: 'م' },
  { id: '2', name: 'فاطمه احمدی', totalOrders: 8, totalSpent: 3200000, lastOrderDate: '1402/10/14', avatar: 'ف' },
  { id: '3', name: 'علی کریمی', totalOrders: 15, totalSpent: 6750000, lastOrderDate: '1402/10/13', avatar: 'ع' },
  { id: '4', name: 'زهرا محمودی', totalOrders: 6, totalSpent: 2100000, lastOrderDate: '1402/10/12', avatar: 'ز' },
  { id: '5', name: 'حسین نوری', totalOrders: 20, totalSpent: 8900000, lastOrderDate: '1402/10/11', avatar: 'ح' },
  { id: '6', name: 'سارا مرادی', totalOrders: 4, totalSpent: 1850000, lastOrderDate: '1402/10/10', avatar: 'س' },
  { id: '7', name: 'رضا صادقی', totalOrders: 18, totalSpent: 7400000, lastOrderDate: '1402/10/09', avatar: 'ر' },
  { id: '8', name: 'مریم حسینی', totalOrders: 10, totalSpent: 4200000, lastOrderDate: '1402/10/08', avatar: 'م' }
];

export default function Orders() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [, setSelectedCustomer] = useState<string | null>(null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fa-IR').format(amount) + ' تومان';
  };

  const filteredCustomers = mockCustomers.filter(customer =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleViewDetails = (customerId: string) => {
    setSelectedCustomer(customerId);
    navigate(`/admin/orders/${customerId}`);
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">سفارشات مشتریان</h1>
        <p className="text-slate-600 dark:text-slate-400 font-medium">مشاهده و مدیریت سفارشات تمام مشتریان</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-5">
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">کل مشتریان</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{mockCustomers.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-5">
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">کل سفارشات</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{mockCustomers.reduce((sum, c) => sum + c.totalOrders, 0)}</p>
        </div>
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-5">
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">کل فروش</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{formatCurrency(mockCustomers.reduce((sum, c) => sum + c.totalSpent, 0))}</p>
        </div>
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-5">
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">میانگین سفارش</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {formatCurrency(Math.round(mockCustomers.reduce((sum, c) => sum + c.totalSpent, 0) / mockCustomers.reduce((sum, c) => sum + c.totalOrders, 0)))}
          </p>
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
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              <Filter className="w-5 h-5" />
              فیلتر
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500 text-white font-bold rounded-lg hover:shadow-lg transition-all">
              <Download className="w-5 h-5" />
              خروجی Excel
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800 border-b-2 border-slate-200 dark:border-slate-700">
                <th className="text-right px-6 py-4 text-sm font-black text-slate-900 dark:text-white">مشتری</th>
                <th className="text-right px-6 py-4 text-sm font-black text-slate-900 dark:text-white">تعداد سفارشات</th>
                <th className="text-right px-6 py-4 text-sm font-black text-slate-900 dark:text-white">مجموع خرید</th>
                <th className="text-right px-6 py-4 text-sm font-black text-slate-900 dark:text-white">آخرین سفارش</th>
                <th className="text-center px-6 py-4 text-sm font-black text-slate-900 dark:text-white">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-500 dark:bg-slate-600 flex items-center justify-center text-white font-bold flex-shrink-0">{customer.avatar}</div>
                      <span className="font-bold text-slate-900 dark:text-white">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-slate-500/10 dark:bg-slate-400/10 text-slate-600 dark:text-slate-300 rounded-full text-sm font-bold">{customer.totalOrders} سفارش</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-black text-slate-900 dark:text-white">{formatCurrency(customer.totalSpent)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-600 dark:text-slate-400 font-medium">{customer.lastOrderDate}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button onClick={() => handleViewDetails(customer.id)} className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500 text-white font-bold rounded-lg hover:shadow-lg transition-all">
                      <Eye className="w-4 h-4" />
                      مشاهده جزئیات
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
            <p className="text-slate-600 dark:text-slate-400">با کلمات کلیدی دیگری جستجو کنید</p>
          </div>
        )}
      </div>
    </>
  );
}
