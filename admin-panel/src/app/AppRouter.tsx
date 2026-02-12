import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate, useParams, Outlet } from 'react-router-dom';
import { AdminLayout } from './components/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import Campaigns from './pages/admin/Campaigns';
import CreateCampaign from './pages/admin/CreateCampaign';
import Customers from './pages/admin/Customers';
import CustomerDetails from './pages/admin/CustomerDetails';
import CustomerWallet from './pages/admin/CustomerWallet';
import Automations from './pages/admin/Automations';
import AutomationDetail from './pages/admin/AutomationDetail';
import Analytics from './pages/admin/Analytics';
import Settings from './pages/admin/Settings';
import Orders from './pages/admin/Orders';
import OrderDetails from './pages/admin/OrderDetails';
import AbandonedCarts from './pages/admin/AbandonedCarts';
import Wallets from './pages/admin/Wallets';
import LeadMagnets from './pages/admin/LeadMagnets';
import Products from './pages/admin/Products';
import Inventory from './pages/admin/Inventory';
import Finance from './pages/admin/Finance';
import Reports from './pages/admin/Reports';
import Users from './pages/admin/Users';
import Support from './pages/admin/Support';
import Help from './pages/admin/Help';

function AdminLayoutWrapper() {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname.replace(/^\/admin\/?/, '') || 'dashboard';
  const segment = path.split('/')[0];
  const activePage = segment === 'orders' && path !== 'orders' ? 'order-details'
    : segment === 'customers' && (path.includes('/') && path !== 'customers') ? (path.includes('wallet') ? 'customer-wallet' : 'customer-details')
    : segment === 'create-campaign' ? 'create-campaign'
    : segment;

  const onPageChange = (page: string) => {
    navigate(`/admin/${page}`);
  };

  return (
    <AdminLayout activePage={activePage} onPageChange={onPageChange}>
      <Outlet />
    </AdminLayout>
  );
}

function OrderDetailsRoute() {
  const { customerId } = useParams<{ customerId: string }>();
  const navigate = useNavigate();
  return (
    <OrderDetails
      customerId={customerId || '1'}
      onBack={() => navigate('/admin/orders')}
    />
  );
}

function CustomerDetailsRoute() {
  const { customerId } = useParams<{ customerId: string }>();
  const navigate = useNavigate();
  return (
    <CustomerDetails
      customerId={customerId || '1'}
      onBack={() => navigate('/admin/customers')}
    />
  );
}

function CustomerWalletRoute() {
  const { customerId } = useParams<{ customerId: string }>();
  const navigate = useNavigate();
  return (
    <CustomerWallet
      customerId={customerId || '1'}
      onBack={() => navigate(`/admin/customers/${customerId}`)}
    />
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <React.Fragment>
      <Routes>
        {/* Public routes - redirect to admin for now if no public app */}
        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/login" element={<PlaceholderPage title="ورود" />} />
        <Route path="/signup" element={<PlaceholderPage title="ثبت‌نام" />} />
        <Route path="/forgot-password" element={<PlaceholderPage title="بازیابی رمز" />} />
        <Route path="/faq" element={<PlaceholderPage title="سوالات متداول" />} />
        <Route path="/about" element={<PlaceholderPage title="درباره ما" />} />
        <Route path="/contact" element={<PlaceholderPage title="تماس" />} />
        <Route path="/pricing" element={<PlaceholderPage title="قیمت‌گذاری" />} />
        <Route path="/privacy" element={<PlaceholderPage title="حریم خصوصی" />} />
        <Route path="/terms" element={<PlaceholderPage title="قوانین" />} />

        {/* Admin Panel Routes */}
        <Route path="/admin" element={<AdminLayoutWrapper />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="campaigns" element={<Campaigns />} />
          <Route path="create-campaign" element={<CreateCampaign />} />
          <Route path="customers" element={<Customers />} />
          <Route path="customers/:customerId" element={<CustomerDetailsRoute />} />
          <Route path="customers/:customerId/wallet" element={<CustomerWalletRoute />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:customerId" element={<OrderDetailsRoute />} />
          <Route path="abandoned-carts" element={<AbandonedCarts />} />
          <Route path="wallets" element={<Wallets />} />
          <Route path="lead-magnets" element={<LeadMagnets />} />
          <Route path="automations" element={<Automations />} />
          <Route path="automations/:slug" element={<AutomationDetail />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="products" element={<Products />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="finance" element={<Finance />} />
          <Route path="reports" element={<Reports />} />
          <Route path="users" element={<Users />} />
          <Route path="support" element={<Support />} />
          <Route path="help" element={<Help />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>
      </React.Fragment>
    </BrowserRouter>
  );
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-800" dir="rtl">
      <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-200">{title}</h1>
    </div>
  );
}
