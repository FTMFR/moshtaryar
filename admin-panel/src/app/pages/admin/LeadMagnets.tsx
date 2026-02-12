import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Gift, Plus, Users, TrendingUp, Link as LinkIcon, Calendar, Percent, CheckCircle, Trash2, X, Download, Target, Mail, Phone, Clock, Copy, ExternalLink } from 'lucide-react';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  signupDate: string;
  converted: boolean;
  conversionDate?: string;
  source: string;
}

interface LeadMagnet {
  id: string;
  name: string;
  type: 'discount' | 'cashback' | 'freebie';
  offer: string;
  description: string;
  targetAudience: string;
  landingUrl: string;
  signups: number;
  conversions: number;
  conversionRate: number;
  createdDate: string;
  status: 'active' | 'paused' | 'ended';
  expiryDate?: string;
  leads: Lead[];
}

interface CreateLeadMagnetForm {
  name: string;
  type: 'discount' | 'cashback' | 'freebie';
  offer: string;
  description: string;
  targetAudience: string;
  expiryDate: string;
}

const mockLeads: Lead[] = [
  { id: 'lead-1', name: 'رضا محمدی', email: 'reza.mohammadi@example.com', phone: '09123456789', signupDate: '1402/12/20', converted: true, conversionDate: '1402/12/22', source: 'لندینگ پیج' },
  { id: 'lead-2', name: 'سارا احمدی', email: 'sara.ahmadi@example.com', phone: '09121234567', signupDate: '1402/12/19', converted: true, conversionDate: '1402/12/20', source: 'لندینگ پیج' },
  { id: 'lead-3', name: 'علی کریمی', email: 'ali.karimi@example.com', phone: '09359876543', signupDate: '1402/12/18', converted: false, source: 'لندینگ پیج' },
  { id: 'lead-4', name: 'مریم رضایی', email: 'maryam.rezaei@example.com', phone: '09387654321', signupDate: '1402/12/17', converted: false, source: 'پاپ‌آپ' },
  { id: 'lead-5', name: 'حسین نوری', email: 'hossein.nouri@example.com', phone: '09191234567', signupDate: '1402/12/16', converted: true, conversionDate: '1402/12/18', source: 'لندینگ پیج' }
];

const mockLeadMagnets: LeadMagnet[] = [
  { id: 'lm-1', name: 'خوش‌آمدگویی - تخفیف 20%', type: 'discount', offer: '20% تخفیف برای اولین خرید', description: 'کد تخفیف 20 درصدی برای مشتریان جدید که ایمیل خود را ثبت کنند', targetAudience: 'بازدیدکنندگان جدید', landingUrl: 'https://shop.com/welcome', signups: 342, conversions: 156, conversionRate: 45.6, createdDate: '1402/11/15', status: 'active', leads: mockLeads },
  { id: 'lm-2', name: 'کشبک 50 هزار تومانی', type: 'cashback', offer: '50,000 تومان کشبک', description: 'کشبک 50 هزار تومانی برای خرید بالای 500 هزار تومان', targetAudience: 'مشتریان با سبد خرید بالا', landingUrl: 'https://shop.com/cashback-offer', signups: 218, conversions: 127, conversionRate: 58.3, createdDate: '1402/12/01', status: 'active', expiryDate: '1403/01/15', leads: mockLeads.slice(0, 3) },
  { id: 'lm-3', name: 'هدیه رایگان + ارسال رایگان', type: 'freebie', offer: 'هدیه رایگان + ارسال رایگان', description: 'دریافت یک هدیه رایگان و ارسال رایگان برای خریدهای بالای 300 هزار تومان', targetAudience: 'همه مشتریان', landingUrl: 'https://shop.com/free-gift', signups: 567, conversions: 234, conversionRate: 41.3, createdDate: '1402/10/20', status: 'active', leads: mockLeads.slice(1, 4) },
  { id: 'lm-4', name: 'جشنواره تابستانه - 30%', type: 'discount', offer: '30% تخفیف محصولات منتخب', description: 'کمپین تخفیف تابستانی برای محصولات الکترونیکی', targetAudience: 'مشتریان VIP', landingUrl: 'https://shop.com/summer-sale', signups: 189, conversions: 98, conversionRate: 51.9, createdDate: '1402/09/10', status: 'ended', expiryDate: '1402/10/30', leads: mockLeads.slice(2, 5) }
];

export default function LeadMagnets() {
  const navigate = useNavigate();
  const [leadMagnets, setLeadMagnets] = useState<LeadMagnet[]>(mockLeadMagnets);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showLeadsModal, setShowLeadsModal] = useState(false);
  const [selectedLeadMagnet, setSelectedLeadMagnet] = useState<LeadMagnet | null>(null);
  const [createForm, setCreateForm] = useState<CreateLeadMagnetForm>({
    name: '',
    type: 'discount',
    offer: '',
    description: '',
    targetAudience: '',
    expiryDate: ''
  });

  const formatNumber = (num: number) => new Intl.NumberFormat('fa-IR').format(num);
  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    alert('لینک کپی شد!');
  };

  const getTypeConfig = (type: LeadMagnet['type']) => ({
    discount: { icon: <Percent className="w-5 h-5" />, label: 'تخفیف', bg: 'bg-amber-500/10', text: 'text-amber-600 dark:text-amber-400' },
    cashback: { icon: <Gift className="w-5 h-5" />, label: 'کشبک', bg: 'bg-emerald-500/10', text: 'text-emerald-600 dark:text-emerald-400' },
    freebie: { icon: <Gift className="w-5 h-5" />, label: 'هدیه رایگان', bg: 'bg-slate-500/10', text: 'text-slate-600 dark:text-slate-400' }
  }[type]);

  const getStatusConfig = (status: LeadMagnet['status']) => ({
    active: { bg: 'bg-emerald-500/10', text: 'text-emerald-600 dark:text-emerald-400', label: 'فعال' },
    paused: { bg: 'bg-slate-500/10', text: 'text-slate-600 dark:text-slate-400', label: 'متوقف شده' },
    ended: { bg: 'bg-red-500/10', text: 'text-red-600', label: 'پایان یافته' }
  }[status]);

  const handleCreateLeadMagnet = () => {
    const newLeadMagnet: LeadMagnet = {
      id: `lm-${Date.now()}`,
      name: createForm.name,
      type: createForm.type,
      offer: createForm.offer,
      description: createForm.description,
      targetAudience: createForm.targetAudience,
      landingUrl: `https://shop.com/${createForm.name.toLowerCase().replace(/\s+/g, '-')}`,
      signups: 0,
      conversions: 0,
      conversionRate: 0,
      createdDate: '1402/12/25',
      status: 'active',
      expiryDate: createForm.expiryDate || undefined,
      leads: []
    };
    setLeadMagnets([newLeadMagnet, ...leadMagnets]);
    setShowCreateModal(false);
    setCreateForm({ name: '', type: 'discount', offer: '', description: '', targetAudience: '', expiryDate: '' });
  };

  const handleViewLeads = (leadMagnet: LeadMagnet) => {
    setSelectedLeadMagnet(leadMagnet);
    setShowLeadsModal(true);
  };

  const handleExportLeads = (leads: Lead[]) => {
    const csvContent = [
      ['نام', 'ایمیل', 'تلفن', 'تاریخ ثبت‌نام', 'تبدیل شده', 'تاریخ تبدیل', 'منبع'].join(','),
      ...leads.map(lead => [lead.name, lead.email, lead.phone, lead.signupDate, lead.converted ? 'بله' : 'خیر', lead.conversionDate || '-', lead.source].join(','))
    ].join('\n');
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `leads-${selectedLeadMagnet?.name}-${Date.now()}.csv`;
    link.click();
  };

  const handleTargetLeads = () => {
    navigate('/admin/create-campaign');
    setShowLeadsModal(false);
  };

  const handleDeleteLeadMagnet = (id: string) => {
    if (confirm('آیا از حذف این لید مگنت اطمینان دارید؟')) {
      setLeadMagnets(leadMagnets.filter(lm => lm.id !== id));
    }
  };

  const totalSignups = leadMagnets.reduce((sum, lm) => sum + lm.signups, 0);
  const totalConversions = leadMagnets.reduce((sum, lm) => sum + lm.conversions, 0);
  const avgConversionRate = totalSignups > 0 ? (totalConversions / totalSignups) * 100 : 0;
  const activeLeadMagnets = leadMagnets.filter(lm => lm.status === 'active').length;

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-slate-500 dark:bg-slate-600 flex items-center justify-center">
              <Gift className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-1">لید مگنت‌ها</h1>
              <p className="text-slate-600 dark:text-slate-400 font-medium">جذب و تبدیل مشتریان بالقوه قبل از خرید</p>
            </div>
          </div>
          <button onClick={() => setShowCreateModal(true)} className="flex items-center gap-2 px-6 py-3 bg-slate-600 dark:bg-slate-500 text-white font-bold rounded-lg hover:shadow-lg transition-all">
            <Plus className="w-5 h-5" />
            ایجاد لید مگنت جدید
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <Gift className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">لید مگنت فعال</p>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">{activeLeadMagnets}</p>
        </div>
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-5 h-5 text-emerald-500" />
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">کل ثبت‌نام‌ها</p>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">{formatNumber(totalSignups)}</p>
        </div>
        <div className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-amber-500" />
            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">تبدیل‌ها</p>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">{formatNumber(totalConversions)}</p>
        </div>
        <div className="bg-emerald-500 dark:bg-emerald-600 border-2 border-emerald-400 dark:border-emerald-500 rounded-xl p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <p className="text-sm font-medium opacity-90">نرخ تبدیل میانگین</p>
          </div>
          <p className="text-3xl font-black">{avgConversionRate.toFixed(1)}%</p>
        </div>
      </div>

      <div className="space-y-4">
        {leadMagnets.map((leadMagnet) => {
          const typeConfig = getTypeConfig(leadMagnet.type);
          const statusConfig = getStatusConfig(leadMagnet.status);
          return (
            <div key={leadMagnet.id} className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl overflow-hidden">
              <div className="p-5 bg-slate-50 dark:bg-slate-800 border-b-2 border-slate-200 dark:border-slate-700">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`w-12 h-12 rounded-xl ${typeConfig.bg} ${typeConfig.text} flex items-center justify-center flex-shrink-0`}>{typeConfig.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-black text-slate-900 dark:text-white">{leadMagnet.name}</h3>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${typeConfig.bg} ${typeConfig.text}`}>{typeConfig.label}</span>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${statusConfig.bg} ${statusConfig.text}`}>{statusConfig.label}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 font-medium mb-2">{leadMagnet.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1 text-slate-500 dark:text-slate-500"><Users className="w-4 h-4" />{leadMagnet.targetAudience}</span>
                        <span className="flex items-center gap-1 text-slate-500 dark:text-slate-500"><Calendar className="w-4 h-4" />ایجاد شده: {leadMagnet.createdDate}</span>
                        {leadMagnet.expiryDate && <span className="flex items-center gap-1 text-amber-500"><Calendar className="w-4 h-4" />انقضا: {leadMagnet.expiryDate}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleViewLeads(leadMagnet)} className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white font-bold rounded-lg hover:shadow-lg transition-all">
                      <Users className="w-4 h-4" />مشاهده لیدها
                    </button>
                    <button onClick={() => handleDeleteLeadMagnet(leadMagnet.id)} className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/20 flex items-center justify-center hover:bg-red-200 dark:hover:bg-red-900/30 transition-colors">
                      <Trash2 className="w-5 h-5 text-red-600" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-5">
                  <div className="bg-slate-500/5 dark:bg-slate-400/10 border-2 border-slate-300/30 dark:border-slate-500/30 rounded-lg p-4">
                    <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-2">پیشنهاد</p>
                    <p className="text-xl font-black text-slate-600 dark:text-slate-300">{leadMagnet.offer}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-3">
                      <p className="text-xs text-slate-500 dark:text-slate-500 mb-1">ثبت‌نام‌ها</p>
                      <p className="text-xl font-black text-slate-900 dark:text-white">{formatNumber(leadMagnet.signups)}</p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-3">
                      <p className="text-xs text-slate-500 dark:text-slate-500 mb-1">تبدیل‌ها</p>
                      <p className="text-xl font-black text-emerald-600 dark:text-emerald-400">{formatNumber(leadMagnet.conversions)}</p>
                    </div>
                  </div>
                  <div className="bg-emerald-500/10 border-2 border-emerald-500/20 rounded-lg p-4 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mb-1">نرخ تبدیل</p>
                      <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400">{leadMagnet.conversionRate.toFixed(1)}%</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <LinkIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  <input type="text" value={leadMagnet.landingUrl} readOnly className="flex-1 bg-transparent text-slate-900 dark:text-white font-medium focus:outline-none" />
                  <button onClick={() => copyToClipboard(leadMagnet.landingUrl)} className="flex items-center gap-2 px-4 py-2 bg-slate-600 dark:bg-slate-500 text-white text-sm font-bold rounded-lg hover:shadow-lg transition-all">
                    <Copy className="w-4 h-4" />کپی لینک
                  </button>
                  <a href={leadMagnet.landingUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-bold rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-all">
                    <ExternalLink className="w-4 h-4" />مشاهده
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white dark:bg-slate-700 rounded-2xl max-w-2xl w-full p-8 my-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">ایجاد لید مگنت جدید</h2>
              <button onClick={() => setShowCreateModal(false)} className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                <X className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </button>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">نام لید مگنت *</label>
                <input type="text" value={createForm.name} onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })} placeholder="مثال: خوش‌آمدگویی - تخفیف 20%" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-slate-500 dark:focus:border-slate-400" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">نوع پیشنهاد *</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['discount', 'cashback', 'freebie'] as const).map(type => (
                    <button key={type} onClick={() => setCreateForm({ ...createForm, type })} className={`p-4 rounded-lg border-2 transition-all ${createForm.type === type ? (type === 'discount' ? 'border-amber-500 bg-amber-500/10' : type === 'cashback' ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-500 bg-slate-500/10') : 'border-slate-200 dark:border-slate-700'}`}>
                      {type === 'discount' && <Percent className={`w-6 h-6 mx-auto mb-2 ${createForm.type === type ? 'text-amber-500' : 'text-slate-400'}`} />}
                      {type === 'cashback' && <Gift className={`w-6 h-6 mx-auto mb-2 ${createForm.type === type ? 'text-emerald-500' : 'text-slate-400'}`} />}
                      {type === 'freebie' && <Gift className={`w-6 h-6 mx-auto mb-2 ${createForm.type === type ? 'text-slate-600 dark:text-slate-400' : 'text-slate-400'}`} />}
                      <p className={`text-sm font-bold ${createForm.type === type ? (type === 'discount' ? 'text-amber-600 dark:text-amber-400' : type === 'cashback' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-400') : 'text-slate-600 dark:text-slate-400'}`}>{type === 'discount' ? 'تخفیف' : type === 'cashback' ? 'کشبک' : 'هدیه رایگان'}</p>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">متن پیشنهاد *</label>
                <input type="text" value={createForm.offer} onChange={(e) => setCreateForm({ ...createForm, offer: e.target.value })} placeholder="مثال: 20% تخفیف برای اولین خرید" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-slate-500 dark:focus:border-slate-400" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">توضیحات *</label>
                <textarea value={createForm.description} onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })} placeholder="توضیحات کامل پیشنهاد و شرایط استفاده" rows={3} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-slate-500 dark:focus:border-slate-400" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">مخاطب هدف *</label>
                <input type="text" value={createForm.targetAudience} onChange={(e) => setCreateForm({ ...createForm, targetAudience: e.target.value })} placeholder="مثال: بازدیدکنندگان جدید، مشتریان VIP" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-slate-500 dark:focus:border-slate-400" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">تاریخ انقضا (اختیاری)</label>
                <input type="text" value={createForm.expiryDate} onChange={(e) => setCreateForm({ ...createForm, expiryDate: e.target.value })} placeholder="1403/03/31" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-slate-500 dark:focus:border-slate-400" />
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={() => setShowCreateModal(false)} className="flex-1 px-6 py-3 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-all">انصراف</button>
              <button onClick={handleCreateLeadMagnet} disabled={!createForm.name || !createForm.offer || !createForm.description || !createForm.targetAudience} className="flex-1 px-6 py-3 bg-slate-600 dark:bg-slate-500 text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed">ایجاد لید مگنت</button>
            </div>
          </div>
        </div>
      )}

      {showLeadsModal && selectedLeadMagnet && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white dark:bg-slate-700 rounded-2xl max-w-5xl w-full p-8 my-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-1">لیدهای {selectedLeadMagnet.name}</h2>
                <p className="text-slate-600 dark:text-slate-400">{selectedLeadMagnet.leads.length} لید ثبت شده</p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => handleExportLeads(selectedLeadMagnet.leads)} className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white font-bold rounded-lg hover:shadow-lg transition-all">
                  <Download className="w-4 h-4" />خروجی CSV
                </button>
                <button onClick={handleTargetLeads} className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white font-bold rounded-lg hover:shadow-lg transition-all">
                  <Target className="w-4 h-4" />هدف‌گیری در کمپین
                </button>
                <button onClick={() => setShowLeadsModal(false)} className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                  <X className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
                <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">کل لیدها</p>
                <p className="text-2xl font-black text-slate-900 dark:text-white">{selectedLeadMagnet.leads.length}</p>
              </div>
              <div className="bg-emerald-500/10 rounded-lg p-4">
                <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mb-1">تبدیل شده</p>
                <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{selectedLeadMagnet.leads.filter(l => l.converted).length}</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
                <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">در انتظار</p>
                <p className="text-2xl font-black text-slate-900 dark:text-white">{selectedLeadMagnet.leads.filter(l => !l.converted).length}</p>
              </div>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {selectedLeadMagnet.leads.map((lead) => (
                <div key={lead.id} className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`w-12 h-12 rounded-lg ${lead.converted ? 'bg-emerald-500/10' : 'bg-slate-200 dark:bg-slate-700'} flex items-center justify-center flex-shrink-0`}>
                        {lead.converted ? <CheckCircle className="w-6 h-6 text-emerald-500" /> : <Clock className="w-6 h-6 text-slate-400" />}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-black text-slate-900 dark:text-white mb-2">{lead.name}</h4>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400"><Mail className="w-4 h-4" />{lead.email}</div>
                          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400"><Phone className="w-4 h-4" />{lead.phone}</div>
                          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-500"><Calendar className="w-4 h-4" />ثبت‌نام: {lead.signupDate}</div>
                          {lead.converted && lead.conversionDate && <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400"><CheckCircle className="w-4 h-4" />تبدیل: {lead.conversionDate}</div>}
                        </div>
                      </div>
                    </div>
                    <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${lead.converted ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'}`}>
                      {lead.converted ? 'تبدیل شده' : 'در انتظار'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
