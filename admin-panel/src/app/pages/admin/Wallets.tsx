import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wallet, TrendingUp, TrendingDown, Search, Users, Gift } from 'lucide-react';

interface CustomerWalletSummary {
  customerId: string;
  customerName: string;
  customerPhone: string;
  currentBalance: number;
  totalReceived: number;
  totalUsed: number;
  activeCashbacks: number;
  lastActivity: string;
  customerType: 'VIP' | 'Regular' | 'New';
}

const mockWalletsSummary: CustomerWalletSummary[] = [
  { customerId: '1', customerName: 'محمد رضایی', customerPhone: '09123456789', currentBalance: 150000, totalReceived: 300000, totalUsed: 100000, activeCashbacks: 2, lastActivity: '1402/12/25', customerType: 'VIP' },
  { customerId: '2', customerName: 'فاطمه احمدی', customerPhone: '09121234567', currentBalance: 80000, totalReceived: 200000, totalUsed: 120000, activeCashbacks: 1, lastActivity: '1402/12/20', customerType: 'Regular' },
  { customerId: '3', customerName: 'علی کریمی', customerPhone: '09359876543', currentBalance: 250000, totalReceived: 450000, totalUsed: 150000, activeCashbacks: 3, lastActivity: '1402/12/27', customerType: 'VIP' },
  { customerId: '4', customerName: 'زهرا موسوی', customerPhone: '09198765432', currentBalance: 0, totalReceived: 150000, totalUsed: 150000, activeCashbacks: 0, lastActivity: '1402/12/15', customerType: 'Regular' },
  { customerId: '5', customerName: 'رضا احمدی', customerPhone: '09357654321', currentBalance: 120000, totalReceived: 120000, totalUsed: 0, activeCashbacks: 1, lastActivity: '1402/12/26', customerType: 'New' },
  { customerId: '6', customerName: 'مریم حسینی', customerPhone: '09124567890', currentBalance: 200000, totalReceived: 350000, totalUsed: 150000, activeCashbacks: 2, lastActivity: '1402/12/24', customerType: 'VIP' },
  { customerId: '7', customerName: 'حسین نوری', customerPhone: '09131234567', currentBalance: 50000, totalReceived: 100000, totalUsed: 50000, activeCashbacks: 1, lastActivity: '1402/12/18', customerType: 'Regular' },
  { customerId: '8', customerName: 'سارا محمدی', customerPhone: '09367654321', currentBalance: 180000, totalReceived: 280000, totalUsed: 100000, activeCashbacks: 2, lastActivity: '1402/12/27', customerType: 'VIP' }
];

export default function Wallets() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'VIP' | 'Regular' | 'New'>('all');

  const formatCurrency = (amount: number) => new Intl.NumberFormat('fa-IR').format(amount);

  const handleViewWallet = (customerId: string) => {
    navigate(`/admin/customers/${customerId}/wallet`);
  };

  const getCustomerTypeConfig = (type: CustomerWalletSummary['customerType']) => ({
    VIP: { bg: 'bg-amber-500/10', text: 'text-amber-600 dark:text-amber-400', label: 'VIP' },
    Regular: { bg: 'bg-emerald-500/10', text: 'text-emerald-600 dark:text-emerald-400', label: 'عادی' },
    New: { bg: 'bg-blue-500/10', text: 'text-blue-600', label: 'جدید' }
  }[type]);

  const filteredWallets = mockWalletsSummary.filter(wallet => {
    const matchesSearch = wallet.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || wallet.customerPhone.includes(searchQuery);
    const matchesFilter = filterType === 'all' || wallet.customerType === filterType;
    return matchesSearch && matchesFilter;
  });

  const totalBalance = filteredWallets.reduce((sum, w) => sum + w.currentBalance, 0);
  const totalDistributed = filteredWallets.reduce((sum, w) => sum + w.totalReceived, 0);
  const totalRedeemed = filteredWallets.reduce((sum, w) => sum + w.totalUsed, 0);
  const activeWallets = filteredWallets.filter(w => w.currentBalance > 0).length;

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-xl bg-emerald-500 dark:bg-emerald-600 flex items-center justify-center">
            <Wallet className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-1">مدیریت کیف پول‌ها</h1>
            <p className="text-slate-600 dark:text-slate-400 font-medium">نمای کلی موجودی و تراکنش‌های مشتریان</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-emerald-500 dark:bg-emerald-600 border-2 border-emerald-400 dark:border-emerald-500 rounded-xl p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="w-5 h-5" />
            <p className="text-sm font-medium opacity-90">مجموع موجودی</p>
          </div>
          <p className="text-3xl font-black mb-1">{formatCurrency(totalBalance)}</p>
          <p className="text-xs opacity-75">تومان</p>
        </div>
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">کیف پول فعال</p>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">{activeWallets}</p>
        </div>
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">کل توزیع شده</p>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{formatCurrency(totalDistributed)}</p>
          <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">تومان</p>
        </div>
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-5 h-5 text-amber-500" />
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">استفاده شده</p>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{formatCurrency(totalRedeemed)}</p>
          <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">تومان</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="جستجو بر اساس نام یا شماره تماس..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-12 pl-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'VIP', 'Regular', 'New'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-3 font-bold rounded-lg transition-all ${filterType === type ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
              >
                {type === 'all' ? 'همه' : type === 'VIP' ? 'VIP' : type === 'Regular' ? 'عادی' : 'جدید'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800 border-b-2 border-slate-200 dark:border-slate-700">
                <th className="text-right px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-300">مشتری</th>
                <th className="text-right px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-300">نوع</th>
                <th className="text-right px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-300">موجودی فعلی</th>
                <th className="text-right px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-300">دریافتی</th>
                <th className="text-right px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-300">استفاده شده</th>
                <th className="text-right px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-300">کشبک فعال</th>
                <th className="text-right px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-300">آخرین فعالیت</th>
                <th className="text-right px-6 py-4 text-sm font-bold text-slate-700 dark:text-slate-300">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {filteredWallets.map((wallet) => {
                const typeConfig = getCustomerTypeConfig(wallet.customerType);
                return (
                  <tr key={wallet.customerId} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-500 dark:bg-slate-600 flex items-center justify-center text-white font-black flex-shrink-0">{wallet.customerName.charAt(0)}</div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white text-sm">{wallet.customerName}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-500">{wallet.customerPhone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 ${typeConfig.bg} ${typeConfig.text} rounded-full text-xs font-bold`}>{typeConfig.label}</span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-black text-emerald-600 dark:text-emerald-400">{formatCurrency(wallet.currentBalance)}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900 dark:text-white">{formatCurrency(wallet.totalReceived)}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900 dark:text-white">{formatCurrency(wallet.totalUsed)}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Gift className="w-4 h-4 text-amber-500" />
                        <span className="font-bold text-slate-900 dark:text-white">{wallet.activeCashbacks}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-600 dark:text-slate-400">{wallet.lastActivity}</p>
                    </td>
                    <td className="px-6 py-4">
                      <button onClick={() => handleViewWallet(wallet.customerId)} className="px-4 py-2 bg-emerald-500 text-white text-sm font-bold rounded-lg hover:shadow-lg transition-all">مشاهده</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredWallets.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Wallet className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600 dark:text-slate-400 font-medium">کیف پولی یافت نشد</p>
          </div>
        )}
      </div>
    </>
  );
}
