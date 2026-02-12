import {
  DollarSign,
  ShoppingCart,
  Users,
  TrendingUp,
  Package,
  CreditCard,
  ArrowUpRight,
  Download,
  Eye,
  CheckCircle,
  Clock
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { StatCard } from '../../components/admin/ui/StatCard';
import { Card, CardHeader, CardContent } from '../../components/admin/ui/Card';
import { Badge } from '../../components/admin/ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../components/admin/ui/Table';
import { Button } from '../../components/admin/ui/Button';

const salesData = [
  { name: 'فروردین', فروش: 4000, سود: 2400 },
  { name: 'اردیبهشت', فروش: 3000, سود: 1398 },
  { name: 'خرداد', فروش: 2000, سود: 9800 },
  { name: 'تیر', فروش: 2780, سود: 3908 },
  { name: 'مرداد', فروش: 1890, سود: 4800 },
  { name: 'شهریور', فروش: 2390, سود: 3800 },
  { name: 'مهر', فروش: 3490, سود: 4300 },
];

const categoryData = [
  { name: 'لباس', value: 4000 },
  { name: 'الکترونیک', value: 3000 },
  { name: 'کتاب', value: 2000 },
  { name: 'لوازم خانه', value: 2780 },
  { name: 'سایر', value: 1890 },
];

const statusData = [
  { name: 'تکمیل شده', value: 400, color: '#34d399' },
  { name: 'در حال پردازش', value: 300, color: '#fbbf24' },
  { name: 'لغو شده', value: 100, color: '#f87171' },
  { name: 'در انتظار', value: 200, color: '#94a3b8' },
];

export default function Dashboard() {
  return (
    <div className="min-w-0 w-full max-w-full box-border">
      {/* Header: full width */}
      <div className="w-full max-w-full mb-6 sm:mb-8">
        <div className="w-full max-w-full flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex-1 w-full">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 dark:text-slate-50 mb-1 sm:mb-2 truncate">داشبورد</h1>
            <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300 truncate">خلاصه عملکرد و آمار کلی سیستم</p>
          </div>
          <Button variant="primary" icon={<Download className="w-4 h-4 flex-shrink-0" />} className="w-full sm:w-auto flex-shrink-0">
            دانلود گزارش
          </Button>
        </div>
      </div>

      {/* Stat cards: auto-fit grid so cards wrap and resize */}
      <div
        className="grid gap-4 sm:gap-6 mb-6 sm:mb-8"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))' }}
      >
        <StatCard title="درآمد امروز" value="۱۲۵,۳۴۰ تومان" icon={DollarSign} iconColor="text-green-600" iconBg="bg-green-100 dark:bg-green-900/30" change={12.5} />
        <StatCard title="سفارشات امروز" value="۴۸" icon={ShoppingCart} iconColor="text-blue-600" iconBg="bg-blue-100 dark:bg-blue-900/30" change={8.2} />
        <StatCard title="مشتریان جدید" value="۱۶" icon={Users} iconColor="text-purple-600" iconBg="bg-purple-100 dark:bg-purple-900/30" change={-3.1} />
        <StatCard title="نرخ تبدیل" value="۶۸٪" icon={TrendingUp} iconColor="text-orange-600" iconBg="bg-orange-100 dark:bg-orange-900/30" change={5.4} />
        <StatCard title="محصولات فعال" value="۲۴۳" icon={Package} iconColor="text-indigo-600" iconBg="bg-indigo-100 dark:bg-indigo-900/30" change={2.3} />
        <StatCard title="میانگین ارزش سفارش" value="۲,۶۱۵ تومان" icon={CreditCard} iconColor="text-pink-600" iconBg="bg-pink-100 dark:bg-pink-900/30" change={7.8} />
        <StatCard title="نرخ بازگشت" value="۱۲٪" icon={ArrowUpRight} iconColor="text-cyan-600" iconBg="bg-cyan-100 dark:bg-cyan-900/30" change={-1.2} />
        <StatCard title="بازدیدهای امروز" value="۳,۲۴۵" icon={Eye} iconColor="text-yellow-600" iconBg="bg-yellow-100 dark:bg-yellow-900/30" change={15.3} />
        <StatCard title="سفارشات تکمیل شده" value="۱۲۴" icon={CheckCircle} iconColor="text-emerald-600" iconBg="bg-emerald-100 dark:bg-emerald-900/30" change={9.1} />
        <StatCard title="زمان پاسخگویی" value="۲.۴ دقیقه" icon={Clock} iconColor="text-red-600" iconBg="bg-red-100 dark:bg-red-900/30" change={-4.2} />
      </div>

      {/* Charts: auto-fit so they wrap to next row */}
      <div
        className="grid gap-4 sm:gap-6 mb-6 sm:mb-8"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))' }}
      >
        <Card className="min-w-0 rounded-lg">
          <CardHeader action={<Button variant="ghost" size="sm">مشاهده همه</Button>}>
            نمودار فروش ماهانه
          </CardHeader>
          <CardContent className="min-w-0">
            <div className="w-full min-w-0 h-[220px] sm:h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: '11px' }} />
                <YAxis stroke="#64748b" style={{ fontSize: '11px' }} tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="فروش" stroke="#64748b" strokeWidth={2} />
                <Line type="monotone" dataKey="سود" stroke="#34d399" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="min-w-0 rounded-lg">
          <CardHeader action={<Button variant="ghost" size="sm" icon={<Download className="w-4 h-4" />}>خروجی</Button>}>
            فروش بر اساس دسته‌بندی
          </CardHeader>
          <CardContent className="min-w-0">
            <div className="w-full min-w-0 h-[220px] sm:h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: '11px' }} />
                <YAxis stroke="#64748b" style={{ fontSize: '11px' }} tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                <Bar dataKey="value" fill="#94a3b8" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Order status pie + Recent activity: 1 col + 2 col on large */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <Card className="min-w-0 rounded-lg">
          <CardHeader>وضعیت سفارش‌ها</CardHeader>
          <CardContent className="min-w-0">
            <div className="w-full min-w-0 h-[220px] sm:h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  style={{ fontSize: '11px' }}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
              </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {statusData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-slate-600 dark:text-slate-300">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="min-w-0 rounded-lg lg:col-span-2">
          <CardHeader>فعالیت‌های اخیر</CardHeader>
          <CardContent className="min-w-0">
            <div className="space-y-4">
              {[
                { type: 'success', title: 'سفارش جدید ثبت شد', desc: 'سفارش #۱۲۳۴۵ توسط علی محمدی', time: '۵ دقیقه پیش' },
                { type: 'info', title: 'مشتری جدید ثبت‌نام کرد', desc: 'محمد رضایی به سیستم اضافه شد', time: '۱۰ دقیقه پیش' },
                { type: 'warning', title: 'موجودی کم شده است', desc: 'محصول "تی‌شرت مشکی" کمتر از ۵ عدد', time: '۲۰ دقیقه پیش' },
                { type: 'success', title: 'پرداخت موفق', desc: 'مبلغ ۱۲۵,۰۰۰ تومان واریز شد', time: '۳۰ دقیقه پیش' },
                { type: 'danger', title: 'سفارش لغو شد', desc: 'سفارش #۱۲۳۴۰ توسط مشتری لغو شد', time: '۱ ساعت پیش' },
              ].map((activity, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${activity.type === 'success' ? 'bg-green-500' : ''} ${activity.type === 'info' ? 'bg-blue-500' : ''} ${activity.type === 'warning' ? 'bg-yellow-500' : ''} ${activity.type === 'danger' ? 'bg-red-500' : ''}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">{activity.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{activity.desc}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tables */}
      <div
        className="grid gap-4 sm:gap-6 mb-6 sm:mb-8"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))' }}
      >
        <Card className="min-w-0 rounded-lg">
          <CardHeader action={<Button variant="ghost" size="sm">مشاهده همه</Button>}>
            سفارش‌های اخیر
          </CardHeader>
          <CardContent className="min-w-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>شماره سفارش</TableHead>
                  <TableHead>مشتری</TableHead>
                  <TableHead>مبلغ</TableHead>
                  <TableHead>وضعیت</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { id: '#۱۲۳۴۵', customer: 'علی محمدی', amount: '۱۲۵,۰۰۰', status: 'success' },
                  { id: '#۱۲۳۴۴', customer: 'زهرا احمدی', amount: '۲۳۵,۰۰۰', status: 'warning' },
                  { id: '#۱۲۳۴۳', customer: 'محمد رضایی', amount: '۸۵,۰۰۰', status: 'success' },
                  { id: '#۱۲۳۴۲', customer: 'فاطمه کریمی', amount: '۳۴۵,۰۰۰', status: 'danger' },
                  { id: '#۱۲۳۴۱', customer: 'حسین نوری', amount: '۱۵۵,۰۰۰', status: 'success' },
                ].map((order, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <span className="font-semibold text-slate-600 dark:text-slate-300">{order.id}</span>
                    </TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>{order.amount} تومان</TableCell>
                    <TableCell>
                      <Badge variant={order.status === 'success' ? 'success' : order.status === 'warning' ? 'warning' : 'danger'} size="sm">
                        {order.status === 'success' ? 'تکمیل شده' : order.status === 'warning' ? 'در حال پردازش' : 'لغو شده'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="min-w-0 rounded-lg">
          <CardHeader action={<Button variant="ghost" size="sm">مشاهده همه</Button>}>
            مشتریان جدید
          </CardHeader>
          <CardContent className="min-w-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>نام</TableHead>
                  <TableHead>ایمیل</TableHead>
                  <TableHead>تعداد خرید</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { name: 'علی محمدی', email: 'ali@example.com', orders: 3 },
                  { name: 'زهرا احمدی', email: 'zahra@example.com', orders: 1 },
                  { name: 'محمد رضایی', email: 'mohammad@example.com', orders: 5 },
                  { name: 'فاطمه کریمی', email: 'fatemeh@example.com', orders: 2 },
                  { name: 'حسین نوری', email: 'hossein@example.com', orders: 4 },
                ].map((customer, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                        <div className="w-8 h-8 flex-shrink-0 rounded-full bg-slate-500 dark:bg-slate-600 flex items-center justify-center text-white text-xs font-bold">{customer.name.charAt(0)}</div>
                        <span className="font-semibold truncate">{customer.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-600 dark:text-slate-300">{customer.email}</TableCell>
                    <TableCell>
                      <Badge variant="info" size="sm">{customer.orders} سفارش</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Card className="min-w-0 rounded-lg">
        <CardHeader>وضعیت سیستم</CardHeader>
        <CardContent className="min-w-0">
          <div
            className="grid gap-4 sm:gap-6"
            style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))' }}
          >
            {[
              { label: 'سرور اصلی', status: 'success', value: '۹۹.۹٪ آپتایم' },
              { label: 'پایگاه داده', status: 'success', value: 'عملکرد عالی' },
              { label: 'API', status: 'warning', value: 'کندی جزئی' },
              { label: 'پشتیبان‌گیری', status: 'success', value: 'به‌روز' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3 ${item.status === 'success' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-yellow-100 dark:bg-yellow-900/30'}`}>
                  <div className={`w-8 h-8 rounded-full ${item.status === 'success' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-50 mb-1">{item.label}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300">{item.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
