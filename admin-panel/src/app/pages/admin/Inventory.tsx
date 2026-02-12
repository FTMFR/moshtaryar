import { useState } from 'react';
import { Package, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../../components/admin/ui/Card';
import { Button } from '../../components/admin/ui/Button';
import { Badge } from '../../components/admin/ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Pagination } from '../../components/admin/ui/Table';
import { Modal } from '../../components/admin/ui/Modal';

type ActionType = 'in' | 'out' | 'transfer';

export default function Inventory() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [actionType, setActionType] = useState<ActionType>('in');

  const inventory = [
    { id: 1, name: 'تی‌شرت مشکی', sku: 'TS-001', current: 45, min: 20, status: 'good', image: '🎽' },
    { id: 2, name: 'شلوار جین', sku: 'SH-002', current: 23, min: 15, status: 'good', image: '👖' },
    { id: 3, name: 'کفش ورزشی', sku: 'KF-003', current: 12, min: 10, status: 'warning', image: '👟' },
    { id: 4, name: 'کیف دستی', sku: 'KF-004', current: 8, min: 15, status: 'danger', image: '👜' },
    { id: 5, name: 'عینک آفتابی', sku: 'EY-005', current: 0, min: 5, status: 'danger', image: '🕶️' },
    { id: 6, name: 'ساعت مچی', sku: 'SA-006', current: 34, min: 10, status: 'good', image: '⌚' },
    { id: 7, name: 'کوله پشتی', sku: 'KO-007', current: 19, min: 15, status: 'good', image: '🎒' },
    { id: 8, name: 'کلاه', sku: 'KL-008', current: 56, min: 20, status: 'good', image: '🧢' },
  ];

  const getProgressColor = (current: number, min: number) => {
    const percentage = (current / min) * 100;
    if (percentage === 0) return 'bg-red-500';
    if (percentage < 100) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getProgressPercentage = (current: number, min: number) => {
    const max = min * 3;
    return Math.min((current / max) * 100, 100);
  };

  const openActionModal = (type: ActionType) => {
    setActionType(type);
    setIsActionModalOpen(true);
  };

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">انبار</h1>
            <p className="text-base text-slate-600 dark:text-slate-400 font-medium">مدیریت موجودی محصولات</p>
          </div>
          <div className="flex gap-3">
            <Button variant="success" icon={<TrendingUp className="w-4 h-4" />} onClick={() => openActionModal('in')}>
              ورود کالا
            </Button>
            <Button variant="warning" icon={<TrendingDown className="w-4 h-4" />} onClick={() => openActionModal('out')}>
              خروج کالا
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="border-r-4 border-r-red-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">محصولات ناموجود</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">۱</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-r-4 border-r-yellow-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">موجودی کم</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">۲</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-r-4 border-r-green-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Package className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">موجودی مناسب</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">۵</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>لیست موجودی</CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>محصول</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>موجودی فعلی</TableHead>
                <TableHead>حداقل موجودی</TableHead>
                <TableHead>وضعیت</TableHead>
                <TableHead>عملیات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventory.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">{item.image}</div>
                      <span className="font-semibold">{item.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-sm text-slate-600 dark:text-slate-400">{item.sku}</span>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-2">
                      <span className="font-bold text-lg">{item.current}</span>
                      <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className={`h-full ${getProgressColor(item.current, item.min)} transition-all`} style={{ width: `${getProgressPercentage(item.current, item.min)}%` }} />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{item.min}</TableCell>
                  <TableCell>
                    {item.status === 'good' && <Badge variant="success" size="sm" dot>مناسب</Badge>}
                    {item.status === 'warning' && <Badge variant="warning" size="sm" dot>کم</Badge>}
                    {item.status === 'danger' && <Badge variant="danger" size="sm" dot>ناموجود</Badge>}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => openActionModal('in')}>
                        <TrendingUp className="w-4 h-4 text-green-600" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => openActionModal('out')}>
                        <TrendingDown className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="p-4">
            <Pagination currentPage={currentPage} totalPages={3} onPageChange={setCurrentPage} />
          </div>
        </CardContent>
      </Card>

      <Modal
        isOpen={isActionModalOpen}
        onClose={() => setIsActionModalOpen(false)}
        title={actionType === 'in' ? 'ورود کالا' : actionType === 'out' ? 'خروج کالا' : 'انتقال کالا'}
        size="md"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setIsActionModalOpen(false)}>انصراف</Button>
            <Button variant={actionType === 'in' ? 'success' : actionType === 'out' ? 'danger' : 'primary'}>
              ثبت عملیات
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">محصول</label>
            <select className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]">
              {inventory.map(item => (
                <option key={item.id} value={item.id}>{item.name} ({item.sku})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">تعداد</label>
            <input type="number" className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]" placeholder="۰" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">توضیحات</label>
            <textarea rows={3} className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]" placeholder="توضیحات..." />
          </div>
        </div>
      </Modal>
    </>
  );
}
