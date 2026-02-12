import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Wallet, TrendingUp, TrendingDown, Clock, CheckCircle, XCircle, Gift, ShoppingCart, Calendar } from 'lucide-react';

interface Transaction {
  id: string;
  type: 'received' | 'used' | 'expired';
  amount: number;
  campaignName: string;
  date: string;
  expirationDate?: string;
  orderId?: string;
  status: 'active' | 'used' | 'expired';
}

interface CustomerWallet {
  customerId: string;
  customerName: string;
  currentBalance: number;
  totalReceived: number;
  totalUsed: number;
  totalExpired: number;
  transactions: Transaction[];
}

const mockWalletData: Record<string, CustomerWallet> = {
  '1': {
    customerId: '1',
    customerName: 'محمد رضایی',
    currentBalance: 150000,
    totalReceived: 300000,
    totalUsed: 100000,
    totalExpired: 50000,
    transactions: [
      { id: 'txn-1', type: 'received', amount: 50000, campaignName: 'کشبک خرید بهاری', date: '1402/12/20', expirationDate: '1403/01/31', status: 'active' },
      { id: 'txn-2', type: 'used', amount: 100000, campaignName: 'کشبک مشتریان VIP', date: '1402/12/10', orderId: 'ORD-345', status: 'used' },
      { id: 'txn-3', type: 'received', amount: 100000, campaignName: 'کشبک مشتریان VIP', date: '1402/11/25', expirationDate: '1402/12/31', status: 'active' },
      { id: 'txn-4', type: 'expired', amount: 50000, campaignName: 'کشبک پاییزی', date: '1402/09/15', expirationDate: '1402/11/30', status: 'expired' },
      { id: 'txn-5', type: 'received', amount: 150000, campaignName: 'جشنواره خرید', date: '1402/08/10', expirationDate: '1402/10/10', status: 'expired' }
    ]
  },
  '2': {
    customerId: '2',
    customerName: 'فاطمه احمدی',
    currentBalance: 80000,
    totalReceived: 200000,
    totalUsed: 120000,
    totalExpired: 0,
    transactions: [
      { id: 'txn-6', type: 'received', amount: 80000, campaignName: 'کشبک خرید بهاری', date: '1402/12/20', expirationDate: '1403/01/31', status: 'active' },
      { id: 'txn-7', type: 'used', amount: 70000, campaignName: 'کشبک ویژه', date: '1402/11/15', orderId: 'ORD-234', status: 'used' },
      { id: 'txn-8', type: 'used', amount: 50000, campaignName: 'کشبک پاییزی', date: '1402/10/05', orderId: 'ORD-198', status: 'used' },
      { id: 'txn-9', type: 'received', amount: 120000, campaignName: 'کشبک ویژه', date: '1402/10/01', expirationDate: '1402/12/01', status: 'used' }
    ]
  },
  '3': {
    customerId: '3',
    customerName: 'علی کریمی',
    currentBalance: 250000,
    totalReceived: 450000,
    totalUsed: 150000,
    totalExpired: 50000,
    transactions: [
      { id: 'txn-10', type: 'received', amount: 150000, campaignName: 'کشبک VIP', date: '1402/12/25', expirationDate: '1403/02/15', status: 'active' },
      { id: 'txn-11', type: 'received', amount: 100000, campaignName: 'کشبک خرید بهاری', date: '1402/12/20', expirationDate: '1403/01/31', status: 'active' },
      { id: 'txn-12', type: 'used', amount: 150000, campaignName: 'کشبک تابستانی', date: '1402/06/20', orderId: 'ORD-156', status: 'used' }
    ]
  }
};

interface CustomerWalletProps {
  customerId?: string;
  onBack?: () => void;
}

export default function CustomerWallet({ customerId = '1', onBack }: CustomerWalletProps) {
  const navigate = useNavigate();
  const walletData = mockWalletData[customerId] || mockWalletData['1'];
  const [showCheckoutSimulator, setShowCheckoutSimulator] = useState(false);
  const [orderAmount, setOrderAmount] = useState('500000');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fa-IR').format(amount) + ' تومان';
  };

  const handleBack = () => {
    if (onBack) onBack();
    else navigate(`/admin/customers/${customerId}`);
  };

  const getTransactionIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'received': return <TrendingUp className="w-5 h-5 text-emerald-500" />;
      case 'used': return <TrendingDown className="w-5 h-5 text-amber-500" />;
      case 'expired': return <XCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getTransactionLabel = (type: Transaction['type']) => {
    switch (type) {
      case 'received': return 'دریافت کشبک';
      case 'used': return 'استفاده شده';
      case 'expired': return 'منقضی شده';
    }
  };

  const getStatusBadge = (status: Transaction['status']) => {
    const statusConfig = {
      active: { bg: 'bg-emerald-500/10', text: 'text-emerald-600 dark:text-emerald-400', label: 'فعال', icon: <CheckCircle className="w-4 h-4" /> },
      used: { bg: 'bg-slate-500/10', text: 'text-slate-600 dark:text-slate-400', label: 'استفاده شده', icon: <CheckCircle className="w-4 h-4" /> },
      expired: { bg: 'bg-red-500/10', text: 'text-red-500', label: 'منقضی شده', icon: <XCircle className="w-4 h-4" /> }
    };
    const config = statusConfig[status];
    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-1 ${config.bg} ${config.text} rounded-full text-xs font-bold`}>
        {config.icon}
        {config.label}
      </span>
    );
  };

  const activeCashbacks = walletData.transactions.filter(t => t.status === 'active');
  const orderAmountNum = parseFloat(orderAmount) || 0;
  const walletApplied = Math.min(walletData.currentBalance, orderAmountNum);
  const remainingAmount = Math.max(0, orderAmountNum - walletApplied);
  const discountPercentage = orderAmountNum > 0 ? Math.round((walletApplied / orderAmountNum) * 100) : 0;

  return (
    <>
      <div className="mb-8">
        <button onClick={handleBack} className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-bold mb-4 transition-colors">
          <ArrowRight className="w-5 h-5" />
          بازگشت به پروفایل
        </button>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-emerald-500 dark:bg-emerald-600 flex items-center justify-center">
            <Wallet className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-1">کیف پول {walletData.customerName}</h1>
            <p className="text-slate-600 dark:text-slate-400 font-medium">مدیریت موجودی و تاریخچه تراکنش‌ها</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-emerald-500 dark:bg-emerald-600 border-2 border-emerald-400 dark:border-emerald-500 rounded-xl p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="w-5 h-5" />
            <p className="text-sm font-medium opacity-90">موجودی فعلی</p>
          </div>
          <p className="text-3xl font-black">{formatCurrency(walletData.currentBalance)}</p>
        </div>
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">کل دریافتی</p>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{formatCurrency(walletData.totalReceived)}</p>
        </div>
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-5 h-5 text-amber-500" />
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">استفاده شده</p>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{formatCurrency(walletData.totalUsed)}</p>
        </div>
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <XCircle className="w-5 h-5 text-red-500" />
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">منقضی شده</p>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{formatCurrency(walletData.totalExpired)}</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl overflow-hidden mb-6">
        <button
          onClick={() => setShowCheckoutSimulator(!showCheckoutSimulator)}
          className="w-full px-6 py-4 flex items-center justify-between bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-amber-500" />
            </div>
            <div className="text-right">
              <h3 className="font-black text-slate-900 dark:text-white">شبیه‌ساز خرید</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">مشاهده نحوه اعمال خودکار تخفیف</p>
            </div>
          </div>
          <span className={`text-sm font-bold text-amber-500 transition-transform ${showCheckoutSimulator ? 'rotate-180' : ''}`}>▼</span>
        </button>
        {showCheckoutSimulator && (
          <div className="p-6 border-t-2 border-slate-200 dark:border-slate-700">
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">مبلغ سفارش (تومان)</label>
              <input
                type="number"
                value={orderAmount}
                onChange={(e) => setOrderAmount(e.target.value)}
                placeholder="500000"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-slate-500 dark:focus:border-slate-400"
              />
            </div>
            {orderAmountNum > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <span className="font-medium text-slate-600 dark:text-slate-400">مبلغ سفارش:</span>
                  <span className="font-black text-slate-900 dark:text-white">{formatCurrency(orderAmountNum)}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-emerald-500/10 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-emerald-500" />
                    <span className="font-medium text-emerald-600 dark:text-emerald-400">موجودی کیف پول اعمال شده:</span>
                  </div>
                  <span className="font-black text-emerald-600 dark:text-emerald-400">- {formatCurrency(walletApplied)}</span>
                </div>
                {discountPercentage > 0 && (
                  <div className="flex items-center justify-center p-3 bg-amber-500/10 rounded-lg">
                    <span className="text-sm font-bold text-amber-600 dark:text-amber-400">🎉 شما {discountPercentage}% تخفیف دریافت کردید!</span>
                  </div>
                )}
                <div className="flex items-center justify-between p-5 bg-slate-500 dark:bg-slate-600 rounded-lg">
                  <span className="font-bold text-white">مبلغ قابل پرداخت:</span>
                  <span className="text-2xl font-black text-white">{formatCurrency(remainingAmount)}</span>
                </div>
                {walletApplied < walletData.currentBalance && (
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                    <p className="text-sm text-blue-700 dark:text-blue-400">💡 {formatCurrency(walletData.currentBalance - walletApplied)} از موجودی کیف پول شما باقی می‌ماند</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl p-6 mb-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
            <Gift className="w-5 h-5 text-emerald-500" />
          </div>
          <div>
            <h3 className="font-black text-slate-900 dark:text-white">کشبک‌های فعال</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">{activeCashbacks.length} کشبک فعال</p>
          </div>
        </div>
        <div className="space-y-3">
          {activeCashbacks.length > 0 ? (
            activeCashbacks.map(transaction => (
              <div key={transaction.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border-2 border-emerald-500/20">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                      <Gift className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white mb-1">{transaction.campaignName}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-500">دریافت شده در {transaction.date}</p>
                    </div>
                  </div>
                  <div className="text-left">
                    <p className="text-xl font-black text-emerald-600 dark:text-emerald-400 mb-1">{formatCurrency(transaction.amount)}</p>
                    {getStatusBadge(transaction.status)}
                  </div>
                </div>
                {transaction.expirationDate && (
                  <div className="flex items-center gap-2 pt-3 border-t border-slate-200 dark:border-slate-700">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">اعتبار تا {transaction.expirationDate}</span>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Gift className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-slate-600 dark:text-slate-400">کشبک فعالی وجود ندارد</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-slate-500/10 dark:bg-slate-400/10 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          </div>
          <div>
            <h3 className="font-black text-slate-900 dark:text-white">تاریخچه تراکنش‌ها</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">{walletData.transactions.length} تراکنش</p>
          </div>
        </div>
        <div className="space-y-3">
          {walletData.transactions.map(transaction => (
            <div key={transaction.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${transaction.type === 'received' ? 'bg-emerald-500/10' : transaction.type === 'used' ? 'bg-amber-500/10' : 'bg-red-500/10'}`}>
                    {getTransactionIcon(transaction.type)}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white mb-1">{getTransactionLabel(transaction.type)}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-500 mb-1">{transaction.campaignName}</p>
                    <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-500">
                      <span>{transaction.date}</span>
                      {transaction.orderId && <span className="px-2 py-0.5 bg-slate-200 dark:bg-slate-700 rounded">سفارش: {transaction.orderId}</span>}
                      {transaction.expirationDate && transaction.status === 'active' && <span className="text-amber-500">⏰ تا {transaction.expirationDate}</span>}
                    </div>
                  </div>
                </div>
                <div className="text-left">
                  <p className={`text-xl font-black mb-2 ${transaction.type === 'received' ? 'text-emerald-600 dark:text-emerald-400' : transaction.type === 'used' ? 'text-amber-500' : 'text-red-500'}`}>
                    {transaction.type === 'received' ? '+' : '-'} {formatCurrency(transaction.amount)}
                  </p>
                  {getStatusBadge(transaction.status)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
