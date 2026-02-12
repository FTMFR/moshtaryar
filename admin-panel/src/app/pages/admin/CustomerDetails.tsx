import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Mail, Phone, MapPin, ShoppingBag, Plus, X, Tag as TagIcon, Wallet } from 'lucide-react';

interface Tag {
  id: string;
  label: string;
  type: 'product' | 'behavior' | 'custom';
  color: string;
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
  tags: Tag[];
  purchasedProducts: string[];
}

const allTags: Tag[] = [
  { id: 'tag-1', label: 'گوشی موبایل', type: 'product', color: 'bg-slate-500/10 text-slate-600 dark:text-slate-400' },
  { id: 'tag-2', label: 'لپ تاپ', type: 'product', color: 'bg-slate-500/10 text-slate-600 dark:text-slate-400' },
  { id: 'tag-3', label: 'لوازم جانبی', type: 'product', color: 'bg-slate-500/10 text-slate-600 dark:text-slate-400' },
  { id: 'tag-4', label: 'ساعت هوشمند', type: 'product', color: 'bg-slate-500/10 text-slate-600 dark:text-slate-400' },
  { id: 'tag-11', label: 'تبلت', type: 'product', color: 'bg-slate-500/10 text-slate-600 dark:text-slate-400' },
  { id: 'tag-5', label: 'مشتری VIP', type: 'behavior', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
  { id: 'tag-6', label: 'خریدار مکرر', type: 'behavior', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
  { id: 'tag-7', label: 'غیرفعال', type: 'behavior', color: 'bg-slate-500/10 text-slate-600 dark:text-slate-400' },
  { id: 'tag-8', label: 'در معرض خطر', type: 'behavior', color: 'bg-red-500/10 text-red-600' },
  { id: 'tag-12', label: 'مشتری جدید', type: 'behavior', color: 'bg-blue-500/10 text-blue-600' },
  { id: 'tag-9', label: 'تهران', type: 'custom', color: 'bg-purple-500/10 text-purple-600' },
  { id: 'tag-10', label: 'عمده فروش', type: 'custom', color: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-500' },
  { id: 'tag-13', label: 'اصفهان', type: 'custom', color: 'bg-purple-500/10 text-purple-600' },
  { id: 'tag-14', label: 'شرکتی', type: 'custom', color: 'bg-indigo-500/10 text-indigo-600' },
];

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
    tags: [allTags[0], allTags[5], allTags[8]],
    purchasedProducts: ['گوشی سامسونگ A54', 'کاور محافظ', 'هندزفری بلوتوث']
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
    tags: [allTags[2], allTags[5]],
    purchasedProducts: ['هدفون JBL', 'کیف حمل', 'پاوربانک 20000']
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
    tags: [allTags[1], allTags[4], allTags[8]],
    purchasedProducts: ['لپ تاپ ایسوس', 'ماوس لاجیتک', 'کیف لپ تاپ']
  },
};

interface CustomerDetailsProps {
  customerId?: string;
  onBack?: () => void;
}

export default function CustomerDetails({ customerId = '1', onBack }: CustomerDetailsProps) {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<CustomerDetail>(
    mockCustomerDetails[customerId] || mockCustomerDetails['1']
  );
  const [showTagManager, setShowTagManager] = useState(false);
  const [newCustomTag, setNewCustomTag] = useState('');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fa-IR').format(amount) + ' تومان';
  };

  const handleBack = () => {
    if (onBack) onBack();
    else navigate('/admin/customers');
  };

  const handleViewWallet = () => {
    navigate(`/admin/customers/${customer.id}/wallet`);
  };

  const addTag = (tag: Tag) => {
    if (!customer.tags.find(t => t.id === tag.id)) {
      setCustomer({ ...customer, tags: [...customer.tags, tag] });
    }
  };

  const removeTag = (tagId: string) => {
    setCustomer({ ...customer, tags: customer.tags.filter(t => t.id !== tagId) });
  };

  const createCustomTag = () => {
    if (newCustomTag.trim()) {
      const newTag: Tag = {
        id: `custom-${Date.now()}`,
        label: newCustomTag.trim(),
        type: 'custom',
        color: 'bg-pink-500/10 text-pink-600'
      };
      addTag(newTag);
      setNewCustomTag('');
    }
  };

  const getTagsByType = (type: Tag['type']) => {
    return allTags.filter(tag => tag.type === type && !customer.tags.find(t => t.id === tag.id));
  };

  const productTags = getTagsByType('product');
  const behaviorTags = getTagsByType('behavior');
  const customTags = getTagsByType('custom');

  return (
    <>
      <div className="mb-8">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-bold mb-4 transition-colors"
        >
          <ArrowRight className="w-5 h-5" />
          بازگشت به لیست مشتریان
        </button>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">پروفایل مشتری</h1>
            <p className="text-slate-600 dark:text-slate-400 font-medium">مشاهده و مدیریت اطلاعات کامل مشتری</p>
          </div>
          <button
            onClick={handleViewWallet}
            className="flex items-center gap-2 px-5 py-3 bg-emerald-500 text-white font-bold rounded-lg hover:shadow-lg transition-all"
          >
            <Wallet className="w-5 h-5" />
            مشاهده کیف پول
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-slate-500 dark:bg-slate-600 flex items-center justify-center text-white font-black text-2xl flex-shrink-0">
              {customer.avatar}
            </div>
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

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <TagIcon className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h3 className="font-black text-slate-900 dark:text-white">مدیریت تگ‌های مشتری</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{customer.tags.length} تگ فعال</p>
            </div>
          </div>
          <button
            onClick={() => setShowTagManager(!showTagManager)}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white font-bold rounded-lg hover:shadow-lg transition-all"
          >
            <Plus className="w-4 h-4" />
            {showTagManager ? 'بستن' : 'افزودن تگ'}
          </button>
        </div>
        <div className="mb-6">
          <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">تگ‌های فعال</h4>
          <div className="flex flex-wrap gap-2">
            {customer.tags.length > 0 ? (
              customer.tags.map(tag => (
                <div key={tag.id} className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg font-bold ${tag.color}`}>
                  <span>{tag.label}</span>
                  <button onClick={() => removeTag(tag.id)} className="hover:bg-black/10 dark:hover:bg-white/10 rounded-full p-1 transition-colors">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-500 py-4">هیچ تگی اضافه نشده است</p>
            )}
          </div>
        </div>
        {showTagManager && (
          <div className="pt-6 border-t-2 border-slate-200 dark:border-slate-700 space-y-6">
            {productTags.length > 0 && (
              <div>
                <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">تگ‌های محصول</h4>
                <div className="flex flex-wrap gap-2">
                  {productTags.map(tag => (
                    <button key={tag.id} onClick={() => addTag(tag)} className={`px-3 py-2 rounded-lg font-bold transition-all hover:ring-2 hover:ring-slate-500 dark:hover:ring-slate-400 ${tag.color}`}>
                      + {tag.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {behaviorTags.length > 0 && (
              <div>
                <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">تگ‌های رفتاری</h4>
                <div className="flex flex-wrap gap-2">
                  {behaviorTags.map(tag => (
                    <button key={tag.id} onClick={() => addTag(tag)} className={`px-3 py-2 rounded-lg font-bold transition-all hover:ring-2 hover:ring-amber-500 ${tag.color}`}>
                      + {tag.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {customTags.length > 0 && (
              <div>
                <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">تگ‌های سفارشی موجود</h4>
                <div className="flex flex-wrap gap-2">
                  {customTags.map(tag => (
                    <button key={tag.id} onClick={() => addTag(tag)} className={`px-3 py-2 rounded-lg font-bold transition-all hover:ring-2 hover:ring-emerald-500 ${tag.color}`}>
                      + {tag.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div>
              <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">ایجاد تگ سفارشی جدید</h4>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="نام تگ جدید را وارد کنید..."
                  value={newCustomTag}
                  onChange={(e) => setNewCustomTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && createCustomTag()}
                  className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-slate-500 dark:focus:border-slate-400"
                />
                <button onClick={createCustomTag} disabled={!newCustomTag.trim()} className="px-6 py-2.5 bg-emerald-500 text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                  ایجاد
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-emerald-500" />
          </div>
          <div>
            <h3 className="font-black text-slate-900 dark:text-white">محصولات خریداری شده</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">{customer.purchasedProducts.length} محصول</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {customer.purchasedProducts.map((product, index) => (
            <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
              <div className="w-10 h-10 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
                <ShoppingBag className="w-5 h-5 text-slate-400" />
              </div>
              <p className="font-bold text-slate-900 dark:text-white text-sm">{product}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
