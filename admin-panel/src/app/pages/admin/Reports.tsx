import { useState } from 'react';
import { FileText, Download, Users, ShoppingCart, Package, DollarSign, TrendingUp } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardHeader, CardContent } from '../../components/admin/ui/Card';
import { Button } from '../../components/admin/ui/Button';
import { StatCard } from '../../components/admin/ui/StatCard';

type ReportType = 'overview' | 'sales' | 'customers' | 'products' | 'financial';

const salesData = [
  { date: '۱ مهر', فروش: 12500, سفارش: 45 },
  { date: '۲ مهر', فروش: 18000, سفارش: 52 },
  { date: '۳ مهر', فروش: 15600, سفارش: 48 },
  { date: '۴ مهر', فروش: 21000, سفارش: 61 },
  { date: '۵ مهر', فروش: 19500, سفارش: 58 },
  { date: '۶ مهر', فروش: 23400, سفارش: 67 },
  { date: '۷ مهر', فروش: 20800, سفارش: 55 },
];

const topProducts = [
  { name: 'تی‌شرت مشکی', sales: 145, revenue: 18125000 },
  { name: 'شلوار جین', sales: 98, revenue: 23030000 },
  { name: 'کفش ورزشی', sales: 76, revenue: 34200000 },
  { name: 'کیف دستی', sales: 54, revenue: 9990000 },
  { name: 'عینک آفتابی', sales: 132, revenue: 12540000 },
];

export default function Reports() {
  const [activeReport, setActiveReport] = useState<ReportType>('overview');
  const [dateRange, setDateRange] = useState('این ماه');

  const reportTypes = [
    { id: 'overview', label: 'دید کلی', icon: FileText },
    { id: 'sales', label: 'گزارش فروش', icon: ShoppingCart },
    { id: 'customers', label: 'گزارش مشتریان', icon: Users },
    { id: 'products', label: 'گزارش محصولات', icon: Package },
    { id: 'financial', label: 'گزارش مالی', icon: DollarSign },
  ];

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">گزارش‌ها</h1>
            <p className="text-base text-slate-600 dark:text-slate-400 font-medium">مشاهده و تحلیل گزارش‌های عملکرد</p>
          </div>
          <div className="flex gap-3">
            <select value={dateRange} onChange={(e) => setDateRange(e.target.value)} className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500">
              <option>امروز</option>
              <option>هفته جاری</option>
              <option>این ماه</option>
              <option>سه ماه اخیر</option>
              <option>امسال</option>
            </select>
            <Button variant="primary" icon={<Download className="w-4 h-4" />}>خروجی PDF</Button>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            return (
              <button
                key={report.id}
                onClick={() => setActiveReport(report.id as ReportType)}
                className={`p-4 rounded-lg border-2 transition-all ${activeReport === report.id ? 'border-slate-500 dark:border-slate-400 bg-slate-500/5 dark:bg-slate-400/10' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'}`}
              >
                <Icon className={`w-6 h-6 mx-auto mb-2 ${activeReport === report.id ? 'text-slate-600 dark:text-slate-300' : 'text-slate-600 dark:text-slate-400'}`} />
                <p className={`text-sm font-semibold ${activeReport === report.id ? 'text-slate-600 dark:text-slate-300' : 'text-slate-900 dark:text-white'}`}>{report.label}</p>
              </button>
            );
          })}
        </div>
      </div>

      {activeReport === 'overview' && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="کل فروش" value="۱۳۱,۳۰۰,۰۰۰ تومان" icon={DollarSign} iconColor="text-green-600" iconBg="bg-green-100 dark:bg-green-900/30" change={15.3} />
            <StatCard title="تعداد سفارش" value="۳۸۶" icon={ShoppingCart} iconColor="text-blue-600" iconBg="bg-blue-100 dark:bg-blue-900/30" change={8.7} />
            <StatCard title="مشتریان جدید" value="۱۲۴" icon={Users} iconColor="text-purple-600" iconBg="bg-purple-100 dark:bg-purple-900/30" change={12.1} />
            <StatCard title="محصولات فروخته شده" value="۵۰۵" icon={Package} iconColor="text-orange-600" iconBg="bg-orange-100 dark:bg-orange-900/30" change={5.4} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>روند فروش هفتگی</CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '11px' }} />
                    <YAxis stroke="#64748b" style={{ fontSize: '11px' }} tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`} />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Line type="monotone" dataKey="فروش" stroke="#64748b" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>تعداد سفارش روزانه</CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '11px' }} />
                    <YAxis stroke="#64748b" style={{ fontSize: '11px' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                    <Bar dataKey="سفارش" fill="#94a3b8" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {activeReport === 'sales' && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="فروش کل" value="۱۳۱,۳۰۰,۰۰۰ تومان" icon={DollarSign} iconColor="text-green-600" iconBg="bg-green-100 dark:bg-green-900/30" change={15.3} />
            <StatCard title="میانگین فروش روزانه" value="۱۸,۷۵۷,۱۴۳ تومان" icon={TrendingUp} iconColor="text-blue-600" iconBg="bg-blue-100 dark:bg-blue-900/30" change={8.7} />
            <StatCard title="بیشترین فروش روزانه" value="۲۳,۴۰۰,۰۰۰ تومان" icon={TrendingUp} iconColor="text-purple-600" iconBg="bg-purple-100 dark:bg-purple-900/30" />
            <StatCard title="نرخ بازگشت" value="۲.۳٪" icon={ShoppingCart} iconColor="text-orange-600" iconBg="bg-orange-100 dark:bg-orange-900/30" change={-1.2} />
          </div>
          <Card>
            <CardHeader>نمودار فروش تفصیلی</CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Legend />
                  <Line type="monotone" dataKey="فروش" stroke="#64748b" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </>
      )}

      {activeReport === 'products' && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <StatCard title="کل محصولات" value="۲۴۳" icon={Package} iconColor="text-indigo-600" iconBg="bg-indigo-100 dark:bg-indigo-900/30" change={5.2} />
            <StatCard title="محصولات فروخته شده" value="۵۰۵" icon={ShoppingCart} iconColor="text-green-600" iconBg="bg-green-100 dark:bg-green-900/30" change={12.8} />
            <StatCard title="میانگین قیمت" value="۲۶۰,۰۰۰ تومان" icon={DollarSign} iconColor="text-blue-600" iconBg="bg-blue-100 dark:bg-blue-900/30" change={3.4} />
          </div>
          <Card>
            <CardHeader>محصولات پرفروش</CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                    <div className="w-8 h-8 rounded-lg bg-slate-500/10 dark:bg-slate-400/10 flex items-center justify-center text-slate-600 dark:text-slate-300 font-bold">{index + 1}</div>
                    <div className="flex-1">
                      <p className="font-bold text-slate-900 dark:text-white mb-1">{product.name}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{product.sales} فروش • {product.revenue.toLocaleString()} تومان</p>
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-semibold text-green-600">+{((product.sales / 500) * 100).toFixed(1)}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {activeReport === 'customers' && (
        <Card>
          <CardHeader>گزارش مشتریان</CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <Users className="w-16 h-16 mx-auto text-slate-400 mb-4" />
              <p className="text-slate-600 dark:text-slate-400">گزارش مشتریان در حال آماده‌سازی است...</p>
            </div>
          </CardContent>
        </Card>
      )}

      {activeReport === 'financial' && (
        <Card>
          <CardHeader>گزارش مالی</CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <DollarSign className="w-16 h-16 mx-auto text-slate-400 mb-4" />
              <p className="text-slate-600 dark:text-slate-400">گزارش مالی تفصیلی در حال آماده‌سازی است...</p>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
