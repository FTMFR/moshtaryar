import { useState } from 'react';
import { Plus, Search, Shield, Edit, Trash2, Lock } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../../components/admin/ui/Card';
import { Button } from '../../components/admin/ui/Button';
import { Badge } from '../../components/admin/ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Pagination } from '../../components/admin/ui/Table';
import { Modal } from '../../components/admin/ui/Modal';

type UserRole = 'admin' | 'manager' | 'staff' | 'viewer';

interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'inactive';
  lastLogin: string;
}

export default function Users() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [isRolesModalOpen, setIsRolesModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const users: User[] = [
    { id: 1, name: 'علی محمدی', email: 'ali@example.com', role: 'admin', status: 'active', lastLogin: '۵ دقیقه پیش' },
    { id: 2, name: 'زهرا احمدی', email: 'zahra@example.com', role: 'manager', status: 'active', lastLogin: '۲ ساعت پیش' },
    { id: 3, name: 'محمد رضایی', email: 'mohammad@example.com', role: 'staff', status: 'active', lastLogin: '۱ روز پیش' },
    { id: 4, name: 'فاطمه کریمی', email: 'fatemeh@example.com', role: 'viewer', status: 'inactive', lastLogin: '۳ روز پیش' },
    { id: 5, name: 'حسین نوری', email: 'hossein@example.com', role: 'staff', status: 'active', lastLogin: '۳۰ دقیقه پیش' },
  ];

  const roles = [
    { id: 'admin', name: 'مدیر کل', color: 'danger', permissions: ['همه دسترسی‌ها', 'مدیریت کاربران', 'تنظیمات سیستم', 'گزارش‌ها'] },
    { id: 'manager', name: 'مدیر', color: 'warning', permissions: ['مدیریت محصولات', 'مدیریت سفارشات', 'مشاهده گزارش‌ها'] },
    { id: 'staff', name: 'کارمند', color: 'info', permissions: ['مشاهده سفارشات', 'مدیریت مشتریان'] },
    { id: 'viewer', name: 'بیننده', color: 'default', permissions: ['فقط مشاهده'] },
  ];

  const getRoleBadgeVariant = (role: UserRole): 'success' | 'warning' | 'danger' | 'info' | 'default' => {
    switch (role) {
      case 'admin': return 'danger';
      case 'manager': return 'warning';
      case 'staff': return 'info';
      default: return 'default';
    }
  };

  const getRoleLabel = (role: UserRole) => {
    const roleObj = roles.find(r => r.id === role);
    return roleObj ? roleObj.name : role;
  };

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">کاربران</h1>
            <p className="text-base text-slate-600 dark:text-slate-400 font-medium">مدیریت کاربران و نقش‌های دسترسی</p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" icon={<Shield className="w-4 h-4" />} onClick={() => setIsRolesModalOpen(true)}>مدیریت نقش‌ها</Button>
            <Button variant="primary" icon={<Plus className="w-4 h-4" />} onClick={() => setIsAddUserModalOpen(true)}>افزودن کاربر</Button>
          </div>
        </div>
        <div className="relative max-w-md">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="جستجوی کاربر..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pr-10 pl-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-500 dark:focus:ring-slate-400"
          />
        </div>
      </div>

      <Card>
        <CardHeader>لیست کاربران</CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>کاربر</TableHead>
                <TableHead>ایمیل</TableHead>
                <TableHead>نقش</TableHead>
                <TableHead>وضعیت</TableHead>
                <TableHead>آخرین ورود</TableHead>
                <TableHead>عملیات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-500 dark:bg-slate-600 flex items-center justify-center text-white font-bold">{user.name.charAt(0)}</div>
                      <span className="font-semibold">{user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-600 dark:text-slate-400">{user.email}</TableCell>
                  <TableCell>
                    <Badge variant={getRoleBadgeVariant(user.role)} size="sm">{getRoleLabel(user.role)}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={user.status === 'active' ? 'success' : 'default'} size="sm" dot>{user.status === 'active' ? 'فعال' : 'غیرفعال'}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-slate-600 dark:text-slate-400">{user.lastLogin}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="sm"><Lock className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="sm"><Trash2 className="w-4 h-4 text-red-600" /></Button>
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

      <Modal isOpen={isAddUserModalOpen} onClose={() => setIsAddUserModalOpen(false)} title="افزودن کاربر جدید" size="md" footer={
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={() => setIsAddUserModalOpen(false)}>انصراف</Button>
          <Button variant="primary">ایجاد کاربر</Button>
        </div>
      }>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">نام و نام خانوادگی</label>
            <input type="text" className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500" placeholder="نام کاربر" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">ایمیل</label>
            <input type="email" className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500" placeholder="email@example.com" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">رمز عبور</label>
            <input type="password" className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500" placeholder="••••••••" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">نقش کاربری</label>
            <select className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500">
              {roles.map(role => <option key={role.id} value={role.id}>{role.name}</option>)}
            </select>
          </div>
        </div>
      </Modal>

      <Modal isOpen={isRolesModalOpen} onClose={() => setIsRolesModalOpen(false)} title="مدیریت نقش‌ها و دسترسی‌ها" size="lg">
        <div className="space-y-4">
          {roles.map((role) => (
            <Card key={role.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white">{role.name}</h3>
                      <Badge variant={role.color as 'success' | 'warning' | 'danger' | 'info' | 'default'} size="sm" className="mt-1">{role.id}</Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">دسترسی‌ها:</p>
                  <div className="flex flex-wrap gap-2">
                    {role.permissions.map((permission, index) => (
                      <Badge key={index} variant="info" size="sm">{permission}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Modal>
    </>
  );
}
