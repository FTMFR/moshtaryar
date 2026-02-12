import { useNavigate } from 'react-router-dom';
import { ArrowRight, Mail, Phone, MapPin, Calendar, Package, ShoppingBag } from 'lucide-react';

interface OrderItem {
  id: string;
  productName: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: 'completed' | 'pending' | 'cancelled';
}

interface CustomerDetail {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  registeredDate: string;
  avatar: string;
  totalOrders: number;
  totalSpent: number;
  orders: Order[];
}

const mockCustomerDetails: Record<string, CustomerDetail> = {
  '1': {
    id: '1',
    name: 'محمد رضایی',
    email: 'mohammad.rezaei@example.com',
    phone: '09123456789',
    address: 'تهران، خیابان ولیعصر، پلاک 123',
    registeredDate: '1402/05/10',
    avatar: 'م',
    totalOrders: 12,
    totalSpent: 4500000,
    orders: [
      { id: 'ORD-001', date: '1402/10/15', status: 'completed', total: 450000, items: [{ id: '1', productName: 'گوشی سامسونگ A54', quantity: 1, price: 350000 }, { id: '2', productName: 'کاور محافظ', quantity: 2, price: 50000 }] },
      { id: 'ORD-002', date: '1402/09/20', status: 'completed', total: 650000, items: [{ id: '3', productName: 'ساعت هوشمند شیائومی', quantity: 1, price: 550000 }, { id: '4', productName: 'بند اضافی', quantity: 1, price: 100000 }] },
      { id: 'ORD-003', date: '1402/08/12', status: 'completed', total: 1200000, items: [{ id: '5', productName: 'تبلت لنوو Tab P11', quantity: 1, price: 1200000 }] }
    ]
  },
  '2': {
    id: '2',
    name: 'فاطمه احمدی',
    email: 'fatemeh.ahmadi@example.com',
    phone: '09121234567',
    address: 'اصفهان، خیابان چهارباغ، پلاک 45',
    registeredDate: '1402/03/15',
    avatar: 'ف',
    totalOrders: 8,
    totalSpent: 3200000,
    orders: [
      { id: 'ORD-004', date: '1402/10/14', status: 'completed', total: 850000, items: [{ id: '6', productName: 'هدفون بلوتوث JBL', quantity: 1, price: 750000 }, { id: '7', productName: 'کیف حمل', quantity: 1, price: 100000 }] },
      { id: 'ORD-005', date: '1402/09/05', status: 'pending', total: 420000, items: [{ id: '8', productName: 'پاوربانک 20000', quantity: 2, price: 210000 }] }
    ]
  },
  '3': {
    id: '3',
    name: 'علی کریمی',
    email: 'ali.karimi@example.com',
    phone: '09359876543',
    address: 'شیراز، خیابان زند، پلاک 78',
    registeredDate: '1402/01/20',
    avatar: 'ع',
    totalOrders: 15,
    totalSpent: 6750000,
    orders: [
      { id: 'ORD-006', date: '1402/10/13', status: 'completed', total: 2500000, items: [{ id: '9', productName: 'لپ تاپ ایسوس Vivobook', quantity: 1, price: 2500000 }] }
    ]
  }
};

interface OrderDetailsProps {
  customerId?: string;
  onBack?: () => void;
}

export default function OrderDetails({ customerId = '1', onBack }: OrderDetailsProps) {
  const navigate = useNavigate();
  const customer = mockCustomerDetails[customerId] || mockCustomerDetails['1'];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fa-IR').format(amount) + ' تومان';
  };

  const getStatusBadge = (status: Order['status']) => {
    const statusConfig = {
      completed: { bg: 'bg-emerald-500/10', text: 'text-emerald-600 dark:text-emerald-400', label: 'تکمیل شده' },
      pending: { bg: 'bg-amber-500/10', text: 'text-amber-600 dark:text-amber-400', label: 'در انتظار' },
      cancelled: { bg: 'bg-red-500/10', text: 'text-red-500', label: 'لغو شده' }
    };
    const config = statusConfig[status];
    return <span className={`px-3 py-1 ${config.bg} ${config.text} rounded-full text-sm font-bold`}>{config.label}</span>;
  };

  const handleBack = () => {
    if (onBack) onBack();
    else navigate('/admin/orders');
  };

  return (
    <>
      <div className="mb-8">
        <button onClick={handleBack} className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-bold mb-4 transition-colors">
          <ArrowRight className="w-5 h-5" />
          بازگشت به لیست سفارشات
        </button>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">جزئیات سفارشات مشتری</h1>
        <p className="text-slate-600 dark:text-slate-400 font-medium">مشاهده کامل سفارشات و اطلاعات مشتری</p>
      </div>

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-slate-500 dark:bg-slate-600 flex items-center justify-center text-white font-black text-2xl flex-shrink-0">{customer.avatar}</div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-1">{customer.name}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">عضو از {customer.registeredDate}</p>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-500 font-medium">ایمیل</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{customer.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-500 font-medium">تلفن</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{customer.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 md:col-span-2">
              <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-500 font-medium">آدرس</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{customer.address}</p>
              </div>
            </div>
          </div>
          <div className="flex lg:flex-col gap-4 lg:border-r-2 lg:pr-6 border-slate-200 dark:border-slate-700">
            <div className="text-center lg:text-right">
              <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">تعداد سفارشات</p>
              <p className="text-2xl font-black text-slate-600 dark:text-slate-300">{customer.totalOrders}</p>
            </div>
            <div className="text-center lg:text-right">
              <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">مجموع خرید</p>
              <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{formatCurrency(customer.totalSpent)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-black text-slate-900 dark:text-white">لیست سفارشات ({customer.orders.length})</h2>

        {customer.orders.map((order) => (
          <div key={order.id} className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl overflow-hidden">
            <div className="bg-slate-50 dark:bg-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b-2 border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                  <span className="font-black text-slate-900 dark:text-white">{order.id}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">{order.date}</span>
                </div>
                {getStatusBadge(order.status)}
              </div>
              <div className="text-left">
                <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">مجموع سفارش</p>
                <p className="text-xl font-black text-slate-900 dark:text-white">{formatCurrency(order.total)}</p>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
                        <Package className="w-6 h-6 text-slate-400" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{item.productName}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">تعداد: {item.quantity}</p>
                      </div>
                    </div>
                    <div className="text-left">
                      <p className="font-black text-slate-900 dark:text-white">{formatCurrency(item.price)}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">قیمت واحد</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t-2 border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">جمع کل:</span>
                  <span className="text-2xl font-black text-slate-600 dark:text-slate-300">{formatCurrency(order.total)}</span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {customer.orders.length === 0 && (
          <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl p-12 text-center">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full mx-auto mb-4 flex items-center justify-center">
              <ShoppingBag className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">سفارشی ثبت نشده</h3>
            <p className="text-slate-600 dark:text-slate-400">این مشتری هنوز سفارشی ثبت نکرده است</p>
          </div>
        )}
      </div>
    </>
  );
}
