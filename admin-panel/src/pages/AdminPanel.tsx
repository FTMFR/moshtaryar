import { useState, useEffect } from 'react';
import { AdminLayout } from '../components/admin/AdminLayout';
import Dashboard from './admin/Dashboard';
import Campaigns from './admin/Campaigns';
import Customers from './admin/Customers';
import Automations from './admin/Automations';
import Analytics from './admin/Analytics';
import Settings from './admin/Settings';
import Orders from './admin/Orders';
import OrderDetails from './admin/OrderDetails';
import CustomerDetails from './admin/CustomerDetails';
import CreateCampaign from './admin/CreateCampaign';
import CustomerWallet from './admin/CustomerWallet';
import AbandonedCarts from './admin/AbandonedCarts';
import Wallets from './admin/Wallets';
import LeadMagnets from './admin/LeadMagnets';
import Products from './admin/Products';
import Inventory from './admin/Inventory';
import Finance from './admin/Finance';
import Reports from './admin/Reports';
import Users from './admin/Users';
import Support from './admin/Support';

export default function AdminPanel() {
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);

  useEffect(() => {
    // Listen for navigation events from Orders page
    const handleNavigateToOrderDetails = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      setSelectedCustomerId(customEvent.detail);
      setActivePage('order-details');
    };

    const handleNavigateToOrders = () => {
      setSelectedCustomerId(null);
      setActivePage('orders');
    };

    // Listen for navigation events from Customers page
    const handleNavigateToCustomerDetails = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      setSelectedCustomerId(customEvent.detail);
      setActivePage('customer-details');
    };

    const handleNavigateToCustomers = () => {
      setSelectedCustomerId(null);
      setActivePage('customers');
    };

    // Listen for navigation to Customer Wallet
    const handleNavigateToCustomerWallet = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      setSelectedCustomerId(customEvent.detail);
      setActivePage('customer-wallet');
    };

    // Listen for navigation events from Campaigns page
    const handleNavigateToCreateCampaign = () => {
      setActivePage('create-campaign');
    };

    const handleNavigateToCampaigns = () => {
      setActivePage('campaigns');
    };

    window.addEventListener('navigate-to-order-details', handleNavigateToOrderDetails);
    window.addEventListener('navigate-to-orders', handleNavigateToOrders);
    window.addEventListener('navigate-to-customer-details', handleNavigateToCustomerDetails);
    window.addEventListener('navigate-to-customers', handleNavigateToCustomers);
    window.addEventListener('navigate-to-customer-wallet', handleNavigateToCustomerWallet);
    window.addEventListener('navigate-to-create-campaign', handleNavigateToCreateCampaign);
    window.addEventListener('navigate-to-campaigns', handleNavigateToCampaigns);

    return () => {
      window.removeEventListener('navigate-to-order-details', handleNavigateToOrderDetails);
      window.removeEventListener('navigate-to-orders', handleNavigateToOrders);
      window.removeEventListener('navigate-to-customer-details', handleNavigateToCustomerDetails);
      window.removeEventListener('navigate-to-customers', handleNavigateToCustomers);
      window.removeEventListener('navigate-to-customer-wallet', handleNavigateToCustomerWallet);
      window.removeEventListener('navigate-to-create-campaign', handleNavigateToCreateCampaign);
      window.removeEventListener('navigate-to-campaigns', handleNavigateToCampaigns);
    };
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'campaigns':
        return <Campaigns />;
      case 'create-campaign':
        return <CreateCampaign />;
      case 'customers':
        return <Customers />;
      case 'customer-details':
        return (
          <CustomerDetails 
            customerId={selectedCustomerId || '1'}
            onBack={() => setActivePage('customers')}
          />
        );
      case 'customer-wallet':
        return (
          <CustomerWallet 
            customerId={selectedCustomerId || '1'}
            onBack={() => setActivePage('customer-details')}
          />
        );
      case 'orders':
        return <Orders />;
      case 'order-details':
        return (
          <OrderDetails 
            customerId={selectedCustomerId || '1'}
            onBack={() => setActivePage('orders')}
          />
        );
      case 'abandoned-carts':
        return <AbandonedCarts />;
      case 'wallets':
        return <Wallets />;
      case 'lead-magnets':
        return <LeadMagnets />;
      case 'automations':
        return <Automations />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      case 'products':
        return <Products />;
      case 'inventory':
        return <Inventory />;
      case 'finance':
        return <Finance />;
      case 'reports':
        return <Reports />;
      case 'users':
        return <Users />;
      case 'support':
        return <Support />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AdminLayout activePage={activePage} onPageChange={setActivePage}>
      {renderPage()}
    </AdminLayout>
  );
}
