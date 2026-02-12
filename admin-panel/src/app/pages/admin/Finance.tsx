import { useState } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Wallet, Download, Calendar } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { StatCard } from '../../components/admin/ui/StatCard';
import { Card, CardHeader, CardContent } from '../../components/admin/ui/Card';
import { Badge } from '../../components/admin/ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Pagination } from '../../components/admin/ui/Table';
import { Button } from '../../components/admin/ui/Button';
import { Modal } from '../../components/admin/ui/Modal';

const revenueData = [
  { month: 'فروردین', درآمد: 24500000, هزینه: 12000000, سود: 12500000 },
  { month: 'اردیبهشت', درآمد: 28000000, هزینه: 13500000, سود: 14500000 },
  { month: 'خرداد', درآمد: 31000000, هزینه: 14000000, سود: 17000000 },
  { month: 'تیر', درآمد: 27500000, هزینه: 15000000, سود: 12500000 },
  { month: 'مرداد', درآمد: 33000000, هزینه: 16000000, سود: 17000000 },
  { month: 'شهریور', درآمد: 35500000, هزینه: 17000000, سود: 18500000 },
];

export default function Finance() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isSettlementModalOpen, setIsSettlementModalOpen] = useState(false);

  const transactions = [
    { id: '#T12345', date: '۱۴۰۳/۰۷/۱۵', type: 'درآمد', amount: 1250000, description: 'فروش محصولات', status: 'موفق' },
    { id: '#T12344', date: '۱۴۰۳/۰۷/۱۵', type: 'هزینه', amount: -450000, description: 'خرید موجودی', status: 'موفق' },
    { id: '#T12343', date: '۱۴۰۳/۰۷/۱۴', type: 'درآمد', amount: 780000, description: 'فروش آنلاین', status: 'موفق' },
    { id: '#T12342', date: '۱۴۰۳/۰۷/۱۴', type: 'هزینه', amount: -230000, description: 'هزینه حمل', status: 'موفق' },
    { id: '#T12341', date: '۱۴۰۳/۰۷/۱۳', type: 'درآمد', amount: 1560000, description: 'فروش عمده', status: 'در انتظار' },
  ];

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">مالی</h1>
            <p className="text-base text-slate-600 dark:text-slate-400 font-medium">مدیریت امور مالی و تراکنش‌ها</p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" icon={<Calendar className="w-4 h-4" />}>
              انتخاب بازه زمانی
            </Button>
            <Button variant="primary" icon={<Download className="w-4 h-4" />}>
              دانلود گزارش
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="کل درآمد" value="۳۵,۵۰۰,۰۰۰ تومان" icon={DollarSign} iconColor="text-green-600" iconBg="bg-green-100 dark:bg-green-900/30" change={12.5} changeLabel="از ماه گذشته" />
        <StatCard title="کل هزینه" value="۱۷,۰۰۰,۰۰۰ تومان" icon={TrendingDown} iconColor="text-red-600" iconBg="bg-red-100 dark:bg-red-900/30" change={-3.2} changeLabel="از ماه گذشته" />
        <StatCard title="سود خالص" value="۱۸,۵۰۰,۰۰۰ تومان" icon={TrendingUp} iconColor="text-blue-600" iconBg="bg-blue-100 dark:bg-blue-900/30" change={15.8} changeLabel="از ماه گذشته" />
        <StatCard title="موجودی حساب" value="۴۲,۳۰۰,۰۰۰ تومان" icon={Wallet} iconColor="text-purple-600" iconBg="bg-purple-100 dark:bg-purple-900/30" change={8.4} changeLabel="از ماه گذشته" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>نمودار درآمد و هزینه</CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: '11px' }} />
                <YAxis stroke="#64748b" style={{ fontSize: '11px' }} tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="درآمد" stroke="#34d399" strokeWidth={2} />
                <Line type="monotone" dataKey="هزینه" stroke="#f87171" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>نمودار سود ماهانه</CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: '11px' }} />
                <YAxis stroke="#64748b" style={{ fontSize: '11px' }} tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                <Bar dataKey="سود" fill="#64748b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader
          action={
            <Button variant="primary" size="sm" onClick={() => setIsSettlementModalOpen(true)}>
              ایجاد تسویه جدید
            </Button>
          }
        >
          تراکنش‌های اخیر
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>شناسه</TableHead>
                <TableHead>تاریخ</TableHead>
                <TableHead>نوع</TableHead>
                <TableHead>شرح</TableHead>
                <TableHead>مبلغ</TableHead>
                <TableHead>وضعیت</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <span className="font-mono text-sm font-semibold text-slate-600 dark:text-slate-300">{transaction.id}</span>
                  </TableCell>
                  <TableCell className="text-slate-600 dark:text-slate-400">{transaction.date}</TableCell>
                  <TableCell>
                    <Badge variant={transaction.type === 'درآمد' ? 'success' : 'warning'} size="sm">
                      {transaction.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{transaction.description}</TableCell>
                  <TableCell>
                    <span className={`font-bold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.amount > 0 ? '+' : ''}{transaction.amount.toLocaleString()} تومان
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={transaction.status === 'موفق' ? 'success' : 'warning'} size="sm" dot>
                      {transaction.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="p-4">
            <Pagination currentPage={currentPage} totalPages={5} onPageChange={setCurrentPage} />
          </div>
        </CardContent>
      </Card>

      <Modal
        isOpen={isSettlementModalOpen}
        onClose={() => setIsSettlementModalOpen(false)}
        title="ایجاد تسویه حساب جدید"
        size="md"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setIsSettlementModalOpen(false)}>انصراف</Button>
            <Button variant="primary">ثبت تسویه</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">نوع تراکنش</label>
            <select className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]">
              <option>درآمد</option>
              <option>هزینه</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">مبلغ (تومان)</label>
            <input type="text" className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]" placeholder="۰" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">شرح تراکنش</label>
            <input type="text" className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]" placeholder="توضیحات..." />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">تاریخ</label>
            <input type="text" className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]" placeholder="۱۴۰۳/۰۷/۱۵" />
          </div>
        </div>
      </Modal>
    </>
  );
}
