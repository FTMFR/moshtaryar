import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Check, Cake, Bell, Gift, Users, DollarSign, Calendar, Clock, MessageSquare, Sparkles } from 'lucide-react';

interface Tag {
  id: string;
  label: string;
  type: 'product' | 'behavior' | 'custom';
}

const mockTags: Tag[] = [
  { id: 'tag-1', label: 'گوشی موبایل', type: 'product' },
  { id: 'tag-2', label: 'لپ تاپ', type: 'product' },
  { id: 'tag-5', label: 'مشتری VIP', type: 'behavior' },
  { id: 'tag-6', label: 'خریدار مکرر', type: 'behavior' },
  { id: 'tag-9', label: 'تهران', type: 'custom' },
];

interface CampaignData {
  type: 'birthday' | 'reminder' | 'cashback' | null;
  name: string;
  selectedTags: string[];
  cashbackAmount: string;
  expirationDate: string;
  expirationTime: string;
  customMessage: string;
  notificationEnabled: boolean;
  notificationSchedule: 'immediate' | 'scheduled';
  notificationDate: string;
  notificationTime: string;
}

export default function CreateCampaign() {
  const [currentStep, setCurrentStep] = useState(1);
  const [campaignData, setCampaignData] = useState<CampaignData>({
    type: null,
    name: '',
    selectedTags: [],
    cashbackAmount: '',
    expirationDate: '',
    expirationTime: '23:59',
    customMessage: '',
    notificationEnabled: true,
    notificationSchedule: 'immediate',
    notificationDate: '',
    notificationTime: '10:00'
  });

  const totalSteps = 7;

  const navigate = useNavigate();
  const handleBack = () => {
    navigate('/admin/campaigns');
  };

  const handleNext = () => {
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSaveAndActivate = () => {
    alert('کمپین با موفقیت ذخیره و فعال شد!');
    handleBack();
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return campaignData.type !== null && campaignData.name.trim() !== '';
      case 2:
        return campaignData.selectedTags.length > 0;
      case 3:
        return campaignData.type !== 'cashback' || (campaignData.cashbackAmount && parseFloat(campaignData.cashbackAmount) > 0);
      case 4:
        return campaignData.type !== 'cashback' || campaignData.expirationDate !== '';
      case 5:
      case 6:
      case 7:
        return true;
      default:
        return false;
    }
  };

  const toggleTag = (tagId: string) => {
    setCampaignData(prev => ({
      ...prev,
      selectedTags: prev.selectedTags.includes(tagId)
        ? prev.selectedTags.filter(id => id !== tagId)
        : [...prev.selectedTags, tagId]
    }));
  };

  const getDefaultMessage = () => {
    const customerName = '[نام مشتری]';
    switch (campaignData.type) {
      case 'birthday':
        return `سلام ${customerName} عزیز،\n\nتولدت مبارک! 🎂🎉\nبرای جشن تولدت، ۲۰٪ تخفیف ویژه برای شما در نظر گرفتیم.\n\nبا آرزوی سالی پر از شادی\nفروشگاه مشتریار`;
      case 'reminder':
        return `سلام ${customerName} عزیز،\n\nمدتی است که از شما خبری نداریم! 😊\nبرای خرید بعدی‌تان ۱۵٪ تخفیف ویژه در نظر گرفته‌ایم.\n\nمنتظر دیدار مجددتان هستیم\nفروشگاه مشتریار`;
      case 'cashback': {
        const amount = campaignData.cashbackAmount ? new Intl.NumberFormat('fa-IR').format(parseFloat(campaignData.cashbackAmount)) : '[مبلغ]';
        const expDate = campaignData.expirationDate || '[تاریخ انقضا]';
        return `سلام ${customerName} عزیز،\n\nخبر خوب! 🎁\n${amount} تومان کشبک برای شما فعال شد!\n\nاعتبار تا ${expDate} معتبر است.\nبرای استفاده از کشبک، خرید بعدی خود را انجام دهید.\n\nفروشگاه مشتریار`;
      }
      default:
        return '';
    }
  };

  const estimatedRecipients = campaignData.selectedTags.length * 15;

  const steps = [
    { step: 1, label: 'نوع کمپین' },
    { step: 2, label: 'مخاطبین' },
    { step: 3, label: 'مبلغ کشبک' },
    { step: 4, label: 'تاریخ انقضا' },
    { step: 5, label: 'پیش‌نمایش' },
    { step: 6, label: 'تنظیمات اطلاع‌رسانی' },
    { step: 7, label: 'تایید نهایی' }
  ];

  return (
    <>
      <div className="mb-8">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-bold mb-4 transition-colors"
        >
          <ArrowRight className="w-5 h-5" />
          بازگشت به کمپین‌ها
        </button>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">ایجاد کمپین جدید</h1>
        <p className="text-slate-600 dark:text-slate-400 font-medium">مرحله {currentStep} از {totalSteps}</p>
      </div>

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between">
          {steps.map((item, index) => (
            <div key={item.step} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                    currentStep > item.step
                      ? 'bg-emerald-500 text-white'
                      : currentStep === item.step
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
                  }`}
                >
                  {currentStep > item.step ? <Check className="w-5 h-5" /> : item.step}
                </div>
                <span className={`text-xs font-bold mt-2 text-center ${currentStep >= item.step ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
                  {item.label}
                </span>
              </div>
              {index < 6 && (
                <div className={`h-1 flex-1 mx-2 rounded transition-all ${currentStep > item.step ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-8">
        {currentStep === 1 && (
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">نوع کمپین را انتخاب کنید</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">بسته به هدف خود، یکی از انواع کمپین را انتخاب کنید</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <button
                onClick={() => setCampaignData({ ...campaignData, type: 'birthday' })}
                className={`p-6 rounded-xl border-2 transition-all text-right ${campaignData.type === 'birthday' ? 'border-amber-500 bg-amber-500/5' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'}`}
              >
                <div className="w-14 h-14 rounded-xl bg-pink-500/10 flex items-center justify-center mb-4">
                  <Cake className="w-7 h-7 text-pink-600" />
                </div>
                <h3 className="font-black text-slate-900 dark:text-white mb-2">پیام تولد</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">ارسال خودکار پیام تبریک تولد به مشتریان در روز تولدشان</p>
              </button>
              <button
                onClick={() => setCampaignData({ ...campaignData, type: 'reminder' })}
                className={`p-6 rounded-xl border-2 transition-all text-right ${campaignData.type === 'reminder' ? 'border-amber-500 bg-amber-500/5' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'}`}
              >
                <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                  <Bell className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="font-black text-slate-900 dark:text-white mb-2">یادآوری</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">یادآوری خرید مجدد به مشتریانی که مدتی خریدی نداشته‌اند</p>
              </button>
              <button
                onClick={() => setCampaignData({ ...campaignData, type: 'cashback' })}
                className={`p-6 rounded-xl border-2 transition-all text-right ${campaignData.type === 'cashback' ? 'border-amber-500 bg-amber-500/5' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'}`}
              >
                <div className="w-14 h-14 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4">
                  <Gift className="w-7 h-7 text-emerald-500" />
                </div>
                <h3 className="font-black text-slate-900 dark:text-white mb-2">کشبک</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">ارسال کد کشبک با مبلغ و تاریخ انقضای مشخص</p>
              </button>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">نام کمپین</label>
              <input
                type="text"
                placeholder="مثال: کمپین تولد بهمن ماه"
                value={campaignData.name}
                onChange={(e) => setCampaignData({ ...campaignData, name: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-slate-500 dark:focus:border-slate-400"
              />
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">مخاطبین هدف را مشخص کنید</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">تگ‌های مشتریانی که باید این کمپین را دریافت کنند انتخاب کنید</p>
            <div className="mb-6">
              <div className="flex items-center gap-3 p-4 bg-slate-500/5 dark:bg-slate-400/10 rounded-lg mb-6">
                <Users className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                <p className="font-bold text-slate-900 dark:text-white">
                  تعداد تخمینی مخاطبین: <span className="text-amber-500">{estimatedRecipients}</span> نفر
                </p>
              </div>
              {(['product', 'behavior', 'custom'] as const).map(type => (
                <div key={type} className="mb-6">
                  <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-4">
                    {type === 'product' ? 'تگ‌های محصول' : type === 'behavior' ? 'تگ‌های رفتاری' : 'تگ‌های سفارشی'}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {mockTags.filter(t => t.type === type).map(tag => (
                      <button
                        key={tag.id}
                        onClick={() => toggleTag(tag.id)}
                        className={`px-4 py-2.5 rounded-lg font-bold transition-all ${
                          campaignData.selectedTags.includes(tag.id)
                            ? type === 'product' ? 'bg-slate-600 dark:bg-slate-500 text-white shadow-lg'
                            : type === 'behavior' ? 'bg-emerald-500 text-white shadow-lg'
                            : 'bg-amber-500 text-white shadow-lg'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {campaignData.selectedTags.includes(tag.id) && '✓ '}{tag.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
              {campaignData.type === 'cashback' ? 'مبلغ کشبک را تعیین کنید' : 'تنظیمات پیام'}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              {campaignData.type === 'cashback' ? 'مبلغی که به عنوان کشبک به مشتریان اعطا می‌شود' : 'این کمپین نیازی به تنظیم مبلغ ندارد'}
            </p>
            {campaignData.type === 'cashback' ? (
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">مبلغ کشبک (تومان)</label>
                <div className="relative">
                  <DollarSign className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="number"
                    placeholder="مثال: 50000"
                    value={campaignData.cashbackAmount}
                    onChange={(e) => setCampaignData({ ...campaignData, cashbackAmount: e.target.value })}
                    className="w-full pr-10 pl-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-slate-500 dark:focus:border-slate-400"
                  />
                </div>
                {campaignData.cashbackAmount && parseFloat(campaignData.cashbackAmount) > 0 && (
                  <p className="mt-3 p-4 bg-emerald-500/10 rounded-lg">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      مبلغ کل: {new Intl.NumberFormat('fa-IR').format(parseFloat(campaignData.cashbackAmount) * estimatedRecipients)} تومان
                    </span>
                    <span className="text-sm text-slate-600 dark:text-slate-400 mr-2">
                      ({estimatedRecipients} مشتری × {new Intl.NumberFormat('fa-IR').format(parseFloat(campaignData.cashbackAmount))} تومان)
                    </span>
                  </p>
                )}
              </div>
            ) : (
              <div className="p-8 bg-slate-50 dark:bg-slate-800 rounded-xl text-center">
                <div className="w-16 h-16 bg-emerald-500/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Check className="w-8 h-8 text-emerald-500" />
                </div>
                <p className="font-bold text-slate-900 dark:text-white mb-2">این مرحله اختیاری است</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">کمپین‌های تولد و یادآوری نیازی به تنظیم مبلغ ندارند</p>
              </div>
            )}
          </div>
        )}

        {currentStep === 4 && (
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
              {campaignData.type === 'cashback' ? 'تاریخ و زمان انقضا' : 'زمان‌بندی کمپین'}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              {campaignData.type === 'cashback' ? 'تاریخ و ساعتی که کشبک منقضی می‌شود را مشخص کنید' : 'زمان‌بندی ارسال پیام‌ها'}
            </p>
            {campaignData.type === 'cashback' ? (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">تاریخ انقضا</label>
                  <div className="relative">
                    <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="1403/02/31"
                      value={campaignData.expirationDate}
                      onChange={(e) => setCampaignData({ ...campaignData, expirationDate: e.target.value })}
                      className="w-full pr-10 pl-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-slate-500 dark:focus:border-slate-400"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">ساعت انقضا</label>
                  <div className="relative">
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="time"
                      value={campaignData.expirationTime}
                      onChange={(e) => setCampaignData({ ...campaignData, expirationTime: e.target.value })}
                      className="w-full pr-10 pl-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-slate-500 dark:focus:border-slate-400"
                    />
                  </div>
                </div>
                {campaignData.expirationDate && (
                  <div className="p-4 bg-amber-500/10 rounded-lg">
                    <p className="font-bold text-amber-600 dark:text-amber-400">
                      کشبک تا {campaignData.expirationDate} ساعت {campaignData.expirationTime} معتبر خواهد بود
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-500/10 dark:bg-slate-400/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-slate-600 dark:text-slate-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white mb-2">ارسال خودکار</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {campaignData.type === 'birthday'
                        ? 'پیام‌ها به صورت خودکار در روز تولد هر مشتری ارسال می‌شوند'
                        : 'پیام‌ها بر اساس آخرین خرید مشتریان به صورت خودکار ارسال می‌شوند'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {currentStep === 5 && (
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">پیش‌نمایش و ویرایش پیام</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">پیام پیش‌فرض را مشاهده کنید یا آن را سفارشی کنید</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">متن پیام</label>
                <textarea
                  value={campaignData.customMessage || getDefaultMessage()}
                  onChange={(e) => setCampaignData({ ...campaignData, customMessage: e.target.value })}
                  rows={12}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-slate-500 dark:focus:border-slate-400 resize-none font-medium"
                  placeholder="متن پیام خود را بنویسید..."
                />
                <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">می‌توانید از [نام مشتری] برای شخصی‌سازی استفاده کنید</p>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">پیش‌نمایش پیامک</label>
                <div className="bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <MessageSquare className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    <span className="font-bold text-slate-900 dark:text-white">پیامک</span>
                  </div>
                  <div className="bg-white dark:bg-slate-900 rounded-lg p-4 shadow-sm">
                    <p className="text-sm text-slate-900 dark:text-white whitespace-pre-wrap leading-relaxed">
                      {(campaignData.customMessage || getDefaultMessage()).replace('[نام مشتری]', 'علی محمدی')}
                    </p>
                  </div>
                  <div className="mt-4 text-xs text-slate-500 dark:text-slate-500">
                    تعداد کاراکترها: {(campaignData.customMessage || getDefaultMessage()).length}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 6 && (
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">تنظیمات اطلاع‌رسانی</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">نحوه ارسال پیام‌ها را تنظیم کنید</p>

            <div className="space-y-8">
              {/* ارسال پیام‌ها – toggle block */}
              <div className="p-5 sm:p-6 rounded-xl border-2 border-slate-200 dark:border-slate-600 bg-slate-50/50 dark:bg-slate-800/30">
                <div className="flex items-center gap-4">
                  <input
                    type="checkbox"
                    id="notification-enabled"
                    checked={campaignData.notificationEnabled}
                    onChange={(e) => setCampaignData({ ...campaignData, notificationEnabled: e.target.checked })}
                    className="w-5 h-5 text-amber-500 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded focus:ring-2 focus:ring-amber-500/30"
                  />
                  <label htmlFor="notification-enabled" className="text-base font-bold text-slate-800 dark:text-slate-200 cursor-pointer">
                    ارسال پیام‌ها
                  </label>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 mr-9">
                  با فعال بودن، پس از تأیید کمپین پیام‌ها برای مخاطبین ارسال می‌شوند.
                </p>
              </div>

              {campaignData.notificationEnabled && (
                <>
                  {/* زمان ارسال – radio group */}
                  <div className="p-5 sm:p-6 rounded-xl border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800/50">
                    <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-4">زمان ارسال</h3>
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                      <label
                        className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                          campaignData.notificationSchedule === 'immediate'
                            ? 'border-amber-500 bg-amber-500/5 dark:bg-amber-500/10'
                            : 'border-slate-200 dark:border-slate-600 hover:border-amber-500/50 dark:hover:border-amber-500/50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="notificationSchedule"
                          value="immediate"
                          checked={campaignData.notificationSchedule === 'immediate'}
                          onChange={(e) => setCampaignData({ ...campaignData, notificationSchedule: e.target.value as 'immediate' | 'scheduled' })}
                          className="w-5 h-5 text-amber-500"
                        />
                        <div>
                          <span className="block font-bold text-slate-800 dark:text-slate-200">فوری</span>
                          <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">بلافاصله پس از فعال‌سازی</span>
                        </div>
                      </label>
                      <label
                        className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                          campaignData.notificationSchedule === 'scheduled'
                            ? 'border-amber-500 bg-amber-500/5 dark:bg-amber-500/10'
                            : 'border-slate-200 dark:border-slate-600 hover:border-amber-500/50 dark:hover:border-amber-500/50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="notificationSchedule"
                          value="scheduled"
                          checked={campaignData.notificationSchedule === 'scheduled'}
                          onChange={(e) => setCampaignData({ ...campaignData, notificationSchedule: e.target.value as 'immediate' | 'scheduled' })}
                          className="w-5 h-5 text-amber-500"
                        />
                        <div>
                          <span className="block font-bold text-slate-800 dark:text-slate-200">برنامه‌ریزی شده</span>
                          <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">در تاریخ و ساعت مشخص</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  {campaignData.notificationSchedule === 'scheduled' && (
                    <div className="p-5 sm:p-6 rounded-xl border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800/50">
                      <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-4">تاریخ و ساعت ارسال</h3>
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">تاریخ ارسال</label>
                          <input
                            type="text"
                            placeholder="1403/02/31"
                            value={campaignData.notificationDate}
                            onChange={(e) => setCampaignData({ ...campaignData, notificationDate: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">ساعت ارسال</label>
                          <input
                            type="time"
                            value={campaignData.notificationTime}
                            onChange={(e) => setCampaignData({ ...campaignData, notificationTime: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {currentStep === 7 && (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">بررسی نهایی و فعال‌سازی</h2>
                <p className="text-slate-600 dark:text-slate-400">اطلاعات کمپین را بررسی کنید</p>
              </div>
            </div>
            <div className="space-y-5">
              <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border-2 border-slate-200 dark:border-slate-600 shadow-md dark:shadow-none">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">اطلاعات کمپین</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">نام کمپین</p>
                    <p className="font-bold text-slate-900 dark:text-white">{campaignData.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">نوع کمپین</p>
                    <p className="font-bold text-slate-900 dark:text-white">
                      {campaignData.type === 'birthday' ? 'تولد' : campaignData.type === 'reminder' ? 'یادآوری' : 'کشبک'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">تعداد مخاطبین</p>
                    <p className="font-bold text-amber-500 dark:text-amber-400">{estimatedRecipients} نفر</p>
                  </div>
                  {campaignData.cashbackAmount && (
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">مبلغ کشبک</p>
                      <p className="font-bold text-emerald-600 dark:text-emerald-400">
                        {new Intl.NumberFormat('fa-IR').format(parseFloat(campaignData.cashbackAmount))} تومان
                      </p>
                    </div>
                  )}
                  {campaignData.expirationDate && (
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">تاریخ انقضا</p>
                      <p className="font-bold text-slate-900 dark:text-white">{campaignData.expirationDate} - {campaignData.expirationTime}</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border-2 border-slate-200 dark:border-slate-600 shadow-md dark:shadow-none">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">تگ‌های انتخاب شده</h3>
                <div className="flex flex-wrap gap-2">
                  {campaignData.selectedTags.map(tagId => {
                    const tag = mockTags.find(t => t.id === tagId);
                    return tag ? (
                      <span key={tagId} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-bold">
                        {tag.label}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
              <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border-2 border-slate-200 dark:border-slate-600 shadow-md dark:shadow-none">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">پیش‌نمایش پیام</h3>
                <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                  <p className="text-sm text-slate-900 dark:text-white whitespace-pre-wrap leading-relaxed">
                    {(campaignData.customMessage || getDefaultMessage()).replace('[نام مشتری]', 'علی محمدی')}
                  </p>
                </div>
              </div>
              <div className="p-5 bg-amber-50 dark:bg-amber-500/10 border-2 border-amber-200 dark:border-amber-500/30 rounded-xl shadow-sm dark:shadow-none">
                <p className="text-sm font-bold text-amber-700 dark:text-amber-400">
                  ⚠️ با فعال‌سازی این کمپین، پیام‌ها بر اساس تنظیمات انجام شده ارسال خواهند شد.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-6">
        <button
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className="flex items-center gap-2 px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ArrowRight className="w-5 h-5" />
          مرحله قبل
        </button>
        {currentStep < totalSteps ? (
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className="flex items-center gap-2 px-6 py-3 bg-amber-500 text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            مرحله بعد
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={handleSaveAndActivate}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white font-bold rounded-lg hover:shadow-lg transition-all"
          >
            <Check className="w-5 h-5" />
            ذخیره و فعال‌سازی
          </button>
        )}
      </div>
    </>
  );
}
