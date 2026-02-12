import { useState } from 'react';
import { MessageSquare, Send, Paperclip, Filter, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../../components/admin/ui/Card';
import { Button } from '../../components/admin/ui/Button';
import { Badge } from '../../components/admin/ui/Badge';

type TicketStatus = 'open' | 'in_progress' | 'closed';
type TicketPriority = 'low' | 'medium' | 'high';

interface Ticket {
  id: string;
  customer: string;
  subject: string;
  status: TicketStatus;
  priority: TicketPriority;
  lastUpdate: string;
}

interface Message {
  id: number;
  sender: 'customer' | 'support';
  text: string;
  time: string;
}

export default function Support() {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');

  const tickets: Ticket[] = [
    { id: '#T12345', customer: 'علی محمدی', subject: 'مشکل در پرداخت', status: 'open', priority: 'high', lastUpdate: '۵ دقیقه پیش' },
    { id: '#T12344', customer: 'زهرا احمدی', subject: 'سوال درباره محصول', status: 'in_progress', priority: 'medium', lastUpdate: '۱۵ دقیقه پیش' },
    { id: '#T12343', customer: 'محمد رضایی', subject: 'تغییر آدرس تحویل', status: 'in_progress', priority: 'low', lastUpdate: '۳۰ دقیقه پیش' },
    { id: '#T12342', customer: 'فاطمه کریمی', subject: 'بازگشت وجه', status: 'closed', priority: 'high', lastUpdate: '۱ ساعت پیش' },
    { id: '#T12341', customer: 'حسین نوری', subject: 'سوال عمومی', status: 'closed', priority: 'low', lastUpdate: '۲ ساعت پیش' },
  ];

  const messages: Message[] = [
    { id: 1, sender: 'customer', text: 'سلام، من در هنگام پرداخت با خطا مواجه می‌شوم.', time: '۱۰:۳۰' },
    { id: 2, sender: 'support', text: 'سلام، لطفاً اطلاعات بیشتری در مورد خطا ارائه دهید.', time: '۱۰:۳۵' },
    { id: 3, sender: 'customer', text: 'بعد از وارد کردن اطلاعات کارت، صفحه پرداخت بسته می‌شود.', time: '۱۰:۳۷' },
    { id: 4, sender: 'support', text: 'متشکرم. لطفاً مرورگر خود را عوض کنید و دوباره امتحان کنید.', time: '۱۰:۴۰' },
  ];

  const getStatusBadge = (status: TicketStatus) => {
    switch (status) {
      case 'open':
        return <Badge variant="warning" size="sm" dot>باز</Badge>;
      case 'in_progress':
        return <Badge variant="info" size="sm" dot>در حال بررسی</Badge>;
      case 'closed':
        return <Badge variant="success" size="sm" dot>بسته شده</Badge>;
    }
  };

  const getPriorityBadge = (priority: TicketPriority) => {
    switch (priority) {
      case 'high':
        return <Badge variant="danger" size="sm">فوری</Badge>;
      case 'medium':
        return <Badge variant="warning" size="sm">متوسط</Badge>;
      case 'low':
        return <Badge variant="default" size="sm">کم</Badge>;
    }
  };

  const handleSendMessage = () => {
    if (messageText.trim()) setMessageText('');
  };

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">پشتیبانی</h1>
            <p className="text-base text-slate-600 dark:text-slate-400 font-medium">مدیریت تیکت‌ها و درخواست‌های پشتیبانی</p>
          </div>
          <Button variant="secondary" icon={<Filter className="w-4 h-4" />}>فیلترها</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border-r-4 border-r-yellow-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">تیکت‌های باز</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">۱</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-r-4 border-r-blue-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">در حال بررسی</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">۲</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-r-4 border-r-green-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">بسته شده امروز</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">۲</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-r-4 border-r-purple-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">کل تیکت‌ها</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">۵</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>لیست تیکت‌ها</CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-200 dark:divide-slate-700">
                {tickets.map((ticket) => (
                  <button
                    key={ticket.id}
                    onClick={() => setSelectedTicket(ticket.id)}
                    className={`w-full p-4 text-right hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${selectedTicket === ticket.id ? 'bg-slate-50 dark:bg-slate-800/50' : ''}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="font-mono text-sm font-semibold text-slate-600 dark:text-slate-300">{ticket.id}</span>
                      {getPriorityBadge(ticket.priority)}
                    </div>
                    <p className="font-semibold text-slate-900 dark:text-white mb-1">{ticket.subject}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{ticket.customer}</p>
                    <div className="flex items-center justify-between">
                      {getStatusBadge(ticket.status)}
                      <span className="text-xs text-slate-400">{ticket.lastUpdate}</span>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          {selectedTicket ? (
            <Card className="h-[600px] flex flex-col">
              <CardHeader action={<div className="flex gap-2"><Button variant="success" size="sm">بستن تیکت</Button></div>}>
                جزئیات تیکت {selectedTicket}
              </CardHeader>
              <CardContent className="flex-1 flex flex-col p-0">
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.sender === 'support' ? 'justify-start' : 'justify-end'}`}>
                      <div className={`max-w-[70%] rounded-lg p-3 ${message.sender === 'support' ? 'bg-slate-100 dark:bg-slate-800' : 'bg-slate-600 dark:bg-slate-500 text-white'}`}>
                        <p className="text-sm">{message.text}</p>
                        <span className={`text-xs mt-1 block ${message.sender === 'support' ? 'text-slate-500 dark:text-slate-400' : 'text-white/80'}`}>{message.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-slate-200 dark:border-slate-700 p-4">
                  <div className="flex gap-3">
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                      <Paperclip className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    </button>
                    <input
                      type="text"
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="پیام خود را بنویسید..."
                      className="flex-1 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-500"
                    />
                    <Button variant="primary" icon={<Send className="w-4 h-4" />} onClick={handleSendMessage}>ارسال</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="h-[600px]">
              <CardContent className="h-full flex items-center justify-center">
                <div className="text-center">
                  <MessageSquare className="w-16 h-16 mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-600 dark:text-slate-400">یک تیکت را برای مشاهده جزئیات انتخاب کنید</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
