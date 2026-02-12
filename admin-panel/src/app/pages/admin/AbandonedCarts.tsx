import { useState } from 'react';
import { ShoppingCart, Clock, Send, Eye, X, MessageSquare, Sparkles, User, Package, Calendar } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  image?: string;
}

interface AbandonedCart {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  items: CartItem[];
  totalValue: number;
  abandonedAt: string;
  abandonedTime: string;
  daysSinceAbandoned: number;
  lastActivity: string;
}

const mockAbandonedCarts: AbandonedCart[] = [
  {
    id: 'cart-1',
    customerId: '1',
    customerName: 'محمد رضایی',
    customerPhone: '09123456789',
    items: [
      { id: 'item-1', name: 'گوشی سامسونگ Galaxy S23', quantity: 1, price: 28000000 },
      { id: 'item-2', name: 'کاور محافظ', quantity: 1, price: 150000 },
      { id: 'item-3', name: 'گلس محافظ صفحه', quantity: 2, price: 80000 }
    ],
    totalValue: 28310000,
    abandonedAt: '1402/12/25',
    abandonedTime: '14:30',
    daysSinceAbandoned: 2,
    lastActivity: 'مشاهده صفحه پرداخت'
  },
  {
    id: 'cart-2',
    customerId: '2',
    customerName: 'فاطمه احمدی',
    customerPhone: '09121234567',
    items: [
      { id: 'item-4', name: 'لپ تاپ ایسوس VivoBook', quantity: 1, price: 35000000 },
      { id: 'item-5', name: 'ماوس بی‌سیم', quantity: 1, price: 450000 }
    ],
    totalValue: 35450000,
    abandonedAt: '1402/12/24',
    abandonedTime: '18:45',
    daysSinceAbandoned: 3,
    lastActivity: 'افزودن به سبد خرید'
  },
  {
    id: 'cart-3',
    customerId: '3',
    customerName: 'علی کریمی',
    customerPhone: '09359876543',
    items: [
      { id: 'item-6', name: 'هدفون بلوتوث Sony', quantity: 1, price: 1800000 },
      { id: 'item-7', name: 'پاوربانک 20000', quantity: 1, price: 650000 }
    ],
    totalValue: 2450000,
    abandonedAt: '1402/12/23',
    abandonedTime: '10:15',
    daysSinceAbandoned: 4,
    lastActivity: 'ورود به صفحه سبد خرید'
  },
  {
    id: 'cart-4',
    customerId: '4',
    customerName: 'زهرا موسوی',
    customerPhone: '09198765432',
    items: [
      { id: 'item-8', name: 'ساعت هوشمند Apple Watch', quantity: 1, price: 12000000 }
    ],
    totalValue: 12000000,
    abandonedAt: '1402/12/22',
    abandonedTime: '20:30',
    daysSinceAbandoned: 5,
    lastActivity: 'مشاهده جزئیات محصول'
  },
  {
    id: 'cart-5',
    customerId: '5',
    customerName: 'رضا احمدی',
    customerPhone: '09357654321',
    items: [
      { id: 'item-9', name: 'تبلت سامسونگ Tab S9', quantity: 1, price: 18000000 },
      { id: 'item-10', name: 'کیبورد بلوتوث', quantity: 1, price: 950000 },
      { id: 'item-11', name: 'قلم لمسی', quantity: 1, price: 1200000 }
    ],
    totalValue: 20150000,
    abandonedAt: '1402/12/27',
    abandonedTime: '11:20',
    daysSinceAbandoned: 1,
    lastActivity: 'شروع فرآیند پرداخت'
  }
];

const smsTemplates = [
  {
    id: 'template-1',
    name: 'یادآوری استاندارد',
    message: 'سلام [نام]، سبد خرید شما در انتظار شماست! [مبلغ] تومان محصولات فوق‌العاده. همین حالا تکمیل کنید: [لینک]'
  },
  {
    id: 'template-2',
    name: 'یادآوری با تخفیف 10%',
    message: 'سلام [نام]! 🎁 10% تخفیف ویژه برای سبد خرید شما ([مبلغ] تومان). کد: COMEBACK10 - اعتبار تا 48 ساعت: [لینک]'
  },
  {
    id: 'template-3',
    name: 'یادآوری فوری (موجودی محدود)',
    message: '⚠️ سلام [نام]، تعدادی از محصولات سبد خرید شما رو به اتمام است! قبل از تمام شدن سفارش دهید: [لینک]'
  },
  {
    id: 'template-4',
    name: 'یادآوری دوستانه',
    message: 'سلام [نام] عزیز، متوجه شدیم خرید رو تکمیل نکردید. چیزی مشکل داره؟ ما اینجاییم کمکتون کنیم! پشتیبانی: 021-1234 یا ادامه خرید: [لینک]'
  },
  {
    id: 'template-5',
    name: 'یادآوری با ارسال رایگان',
    message: '📦 سلام [نام]، خبر خوب! ارسال رایگان برای سبد خرید شما ([مبلغ] تومان). همین الان تکمیل کنید: [لینک]'
  }
];

export default function AbandonedCarts() {
  const [selectedCart, setSelectedCart] = useState<AbandonedCart | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState(smsTemplates[0]);
  const [showSendModal, setShowSendModal] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fa-IR').format(amount);
  };

  const getUrgencyColor = (days: number) => {
    if (days <= 1) return 'text-red-600 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';
    if (days <= 3) return 'text-[#F97316] bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800';
    return 'text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700';
  };

  const getUrgencyLabel = (days: number) => {
    if (days <= 1) return 'فوری';
    if (days <= 3) return 'مهم';
    return 'عادی';
  };

  const generatePreviewMessage = (cart: AbandonedCart, template: typeof smsTemplates[0]) => {
    return template.message
      .replace('[نام]', cart.customerName)
      .replace('[مبلغ]', formatCurrency(cart.totalValue))
      .replace('[لینک]', 'shop.com/cart/' + cart.id);
  };

  const handleSendReminder = (cart: AbandonedCart) => {
    setSelectedCart(cart);
    setShowSendModal(true);
  };

  const handleConfirmSend = () => {
    console.log('Sending SMS to:', selectedCart?.customerPhone);
    console.log('Message:', selectedCart && generatePreviewMessage(selectedCart, selectedTemplate));
    setShowSendModal(false);
    setSelectedCart(null);
  };

  const totalAbandonedValue = mockAbandonedCarts.reduce((sum, cart) => sum + cart.totalValue, 0);
  const avgCartValue = totalAbandonedValue / mockAbandonedCarts.length;

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#F97316] to-[#EA580C] flex items-center justify-center">
            <ShoppingCart className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-1">
              سبدهای رها شده
            </h1>
            <p className="text-slate-600 dark:text-slate-400 font-medium">
              بازیابی مشتریان و افزایش فروش
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-[#1E293B] border-2 border-slate-200 dark:border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <ShoppingCart className="w-5 h-5 text-[#F97316]" />
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">سبدهای رها شده</p>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {mockAbandonedCarts.length}
          </p>
        </div>
        <div className="bg-white dark:bg-[#1E293B] border-2 border-slate-200 dark:border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-5 h-5 text-[#1E3A8A] dark:text-[#3B82F6]" />
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">ارزش کل</p>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {formatCurrency(totalAbandonedValue)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">تومان</p>
        </div>
        <div className="bg-white dark:bg-[#1E293B] border-2 border-slate-200 dark:border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-5 h-5 text-[#10B981]" />
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">میانگین ارزش سبد</p>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {formatCurrency(avgCartValue)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">تومان</p>
        </div>
      </div>

      <div className="space-y-4">
        {mockAbandonedCarts.map((cart) => (
          <div
            key={cart.id}
            className="bg-white dark:bg-[#1E293B] border-2 border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden"
          >
            <div className="p-5 bg-slate-50 dark:bg-slate-800 border-b-2 border-slate-200 dark:border-slate-700">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] flex items-center justify-center text-white font-black flex-shrink-0">
                    {cart.customerName.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-black text-slate-900 dark:text-white text-lg">
                        {cart.customerName}
                      </h3>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getUrgencyColor(cart.daysSinceAbandoned)}`}>
                        {getUrgencyLabel(cart.daysSinceAbandoned)}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {cart.customerPhone}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {cart.daysSinceAbandoned} روز پیش - {cart.abandonedAt} ساعت {cart.abandonedTime}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-left">
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                    ارزش سبد
                  </p>
                  <p className="text-2xl font-black text-[#F97316]">
                    {formatCurrency(cart.totalValue)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-500">تومان</p>
                </div>
              </div>
            </div>

            <div className="p-5">
              <div className="mb-4">
                <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">
                  محصولات سبد ({cart.items.length} آیتم)
                </h4>
                <div className="space-y-2">
                  {cart.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                          <Package className="w-5 h-5 text-slate-400" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white text-sm">
                            {item.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-500">
                            تعداد: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <p className="font-black text-slate-900 dark:text-white">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t-2 border-slate-200 dark:border-slate-700">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                    آخرین فعالیت
                  </p>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">
                    {cart.lastActivity}
                  </p>
                </div>
                <button
                  onClick={() => handleSendReminder(cart)}
                  className="flex items-center gap-2 px-6 py-3 bg-[#F97316] text-white font-bold rounded-lg hover:shadow-lg transition-all"
                >
                  <Send className="w-5 h-5" />
                  ارسال یادآوری
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showSendModal && selectedCart && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-[#1E293B] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-[#1E293B] border-b-2 border-slate-200 dark:border-slate-700 p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#F97316]/10 flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-[#F97316]" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-900 dark:text-white">
                    ارسال یادآوری به {selectedCart.customerName}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {selectedCart.customerPhone}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowSendModal(false)}
                className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">
                  انتخاب قالب پیام
                </label>
                <div className="space-y-2">
                  {smsTemplates.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => setSelectedTemplate(template)}
                      className={`w-full text-right p-4 rounded-lg border-2 transition-all ${
                        selectedTemplate.id === template.id
                          ? 'border-[#F97316] bg-[#F97316]/5'
                          : 'border-slate-200 dark:border-slate-700 hover:border-[#F97316]/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedTemplate.id === template.id
                            ? 'border-[#F97316] bg-[#F97316]'
                            : 'border-slate-300 dark:border-slate-600'
                        }`}>
                          {selectedTemplate.id === template.id && (
                            <div className="w-2.5 h-2.5 bg-white rounded-full" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-slate-900 dark:text-white mb-1">
                            {template.name}
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {template.message}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Eye className="w-5 h-5 text-[#1E3A8A] dark:text-[#3B82F6]" />
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                    پیش‌نمایش پیام
                  </label>
                </div>
                <div className="bg-gradient-to-br from-[#1E3A8A]/5 to-[#3B82F6]/5 dark:from-[#1E3A8A]/20 dark:to-[#3B82F6]/20 border-2 border-[#1E3A8A]/20 dark:border-[#3B82F6]/20 rounded-lg p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <Sparkles className="w-5 h-5 text-[#F97316] flex-shrink-0 mt-0.5" />
                    <p className="text-slate-900 dark:text-white leading-relaxed">
                      {generatePreviewMessage(selectedCart, selectedTemplate)}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 pt-3 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400">
                    <span>طول پیام: {generatePreviewMessage(selectedCart, selectedTemplate).length} کاراکتر</span>
                    <span>تعداد پیامک: {Math.ceil(generatePreviewMessage(selectedCart, selectedTemplate).length / 70)}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">
                  خلاصه سبد خرید
                </label>
                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4 space-y-2">
                  {selectedCart.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 dark:text-slate-400">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700">
                    <span className="font-bold text-slate-900 dark:text-white">مجموع:</span>
                    <span className="text-lg font-black text-[#F97316]">
                      {formatCurrency(selectedCart.totalValue)} تومان
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white dark:bg-[#1E293B] border-t-2 border-slate-200 dark:border-slate-700 p-6 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowSendModal(false)}
                className="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                انصراف
              </button>
              <button
                onClick={handleConfirmSend}
                className="flex items-center gap-2 px-8 py-3 bg-[#F97316] text-white font-bold rounded-lg hover:shadow-lg transition-all"
              >
                <Send className="w-5 h-5" />
                ارسال پیامک
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
