import { TrendingUp, Users, Target, ShoppingBag } from 'lucide-react';

export const statsData = [
  { title: "Total Revenue", value: "$12,450", change: "+15.2%", isPositive: true, icon: TrendingUp },
  { title: "Active Customers", value: "842", change: "+5.4%", isPositive: true, icon: Users },
  { title: "Conversion Rate", value: "4.8%", change: "-1.2%", isPositive: false, icon: Target },
  { title: "Avg. Order Value", value: "$45.20", change: "+8.1%", isPositive: true, icon: ShoppingBag },
];

export const revenueDistribution7Days = [
  { name: 'Online Store', value: 6500, color: '#1e3a8a', darkColor: '#60a5fa', trend: '+12%' },
  { name: 'Social Media', value: 3200, color: '#1d4ed8', darkColor: '#3b82f6', trend: '+5%' },
  { name: 'Marketplaces', value: 1850, color: '#60a5fa', darkColor: '#93c5fd', trend: '-2%' },
  { name: 'Retail POS', value: 900, color: '#bfdbfe', darkColor: '#dbeafe', trend: '+8%' },
];

export const revenueDistributionMonth = [
  { name: 'Online Store', value: 24500, color: '#1e3a8a', darkColor: '#60a5fa', trend: '+18%' },
  { name: 'Social Media', value: 12800, color: '#1d4ed8', darkColor: '#3b82f6', trend: '+10%' },
  { name: 'Marketplaces', value: 8400, color: '#60a5fa', darkColor: '#93c5fd', trend: '+4%' },
  { name: 'Retail POS', value: 4100, color: '#bfdbfe', darkColor: '#dbeafe', trend: '-1%' },
];

export const revenueDistributionYear = [
  { name: 'Online Store', value: 285000, color: '#1e3a8a', darkColor: '#60a5fa', trend: '+24%' },
  { name: 'Social Media', value: 142000, color: '#1d4ed8', darkColor: '#3b82f6', trend: '+15%' },
  { name: 'Marketplaces', value: 98000, color: '#60a5fa', darkColor: '#93c5fd', trend: '+8%' },
  { name: 'Retail POS', value: 45000, color: '#bfdbfe', darkColor: '#dbeafe', trend: '+5%' },
];

export const customerSegments = [
  { name: 'Loyalists', percentage: 35, color: 'bg-blue-800 dark:bg-blue-500' },
  { name: 'New Customers', percentage: 25, color: 'bg-emerald-500 dark:bg-emerald-400' },
  { name: 'At Risk', percentage: 15, color: 'bg-amber-500 dark:bg-amber-400' },
  { name: 'One-time Buyers', percentage: 25, color: 'bg-slate-400 dark:bg-slate-500' },
];

export const salesByCategory = [
  { name: 'Apparel', revenue: '$5,240', percentage: 45, color: 'bg-blue-800 dark:bg-blue-500' },
  { name: 'Accessories', revenue: '$3,100', percentage: 25, color: 'bg-blue-600 dark:bg-blue-400' },
  { name: 'Home Goods', revenue: '$2,450', percentage: 20, color: 'bg-blue-400 dark:bg-blue-300' },
  { name: 'Others', revenue: '$1,660', percentage: 10, color: 'bg-slate-400 dark:bg-slate-600' },
];

export const customerAcquisition = [
  { channel: "Organic Social", users: 340, percentage: 40, color: "bg-blue-800 dark:bg-blue-500" },
  { channel: "Direct Traffic", users: 212, percentage: 25, color: "bg-emerald-500 dark:bg-emerald-400" },
  { channel: "Paid Ads", users: 170, percentage: 20, color: "bg-amber-500 dark:bg-amber-400" },
  { channel: "Referrals", users: 120, percentage: 15, color: "bg-rose-500 dark:bg-rose-400" },
];

export const topCustomersList = [
  { id: "#CUS-092", name: "Alex Johnson", email: "alex.j@example.com", spent: "$1,450.00", orders: 24, segment: "Loyalist" },
  { id: "#CUS-104", name: "Maria Garcia", email: "m.garcia@example.com", spent: "$980.50", orders: 12, segment: "New Customer" },
  { id: "#CUS-045", name: "David Chen", email: "david.c88@example.com", spent: "$850.00", orders: 9, segment: "Loyalist" },
  { id: "#CUS-211", name: "Emma Smith", email: "emma.s@example.com", spent: "$420.00", orders: 3, segment: "At Risk" },
];

export const aiInsights = [
  {
    id: 1, type: 'opportunity', title: "Weekend Surge Anticipated",
    description: "Based on historical data, your 'Organic Skincare' line sees a 40% increase in sales on weekends. Consider increasing inventory and running targeted social media ads starting Friday.",
  },
  {
    id: 2, type: 'warning', title: "Cart Abandonment Alert",
    description: "Your cart abandonment rate increased by 5% this week. We recommend setting up an automated recovery email offering a 5% discount for users who leave items in their cart.",
  },
  {
    id: 3, type: 'strategy', title: "Scale Your Loyalty Program",
    description: "Returning customers ('Loyalists') currently generate 60% of your total revenue. Introducing a point-based reward system could increase their purchase frequency by an estimated 1.5x.",
  },
  {
    id: 4, type: 'optimization', title: "Bundle Low-Moving Items",
    description: "The 'Ceramic Soap Dispenser' hasn't sold well this month. Try bundling it with your best-selling 'Organic Hand Soap' at a 15% combined discount to clear inventory.",
  },
];

export const topProducts = [
  { name: "Eco-Friendly Water Bottle", category: "Accessories", sales: 245, revenue: "$4,900" },
  { name: "Organic Cotton T-Shirt", category: "Apparel", sales: 190, revenue: "$3,800" },
  { name: "Handcrafted Ceramic Mug", category: "Home Goods", sales: 150, revenue: "$2,250" },
];

export const recentOrders = [
  { id: "#ORD-001", customer: "Michael Chen", date: "Today, 10:45 AM", amount: "$120.50", status: "Completed" },
  { id: "#ORD-002", customer: "Emma Wilson", date: "Today, 09:20 AM", amount: "$45.00", status: "Processing" },
  { id: "#ORD-003", customer: "James Rodriguez", date: "Yesterday", amount: "$89.99", status: "Completed" },
  { id: "#ORD-004", customer: "Sophia Patel", date: "Yesterday", amount: "$210.00", status: "Shipped" },
];

export const initialInventoryData = [
  { id: "PRD-001", name: "Eco-Friendly Water Bottle", category: "Accessories", price: "$20.00", stock: 145, status: "In Stock" },
  { id: "PRD-002", name: "Organic Cotton T-Shirt", category: "Apparel", price: "$25.00", stock: 12, status: "Low Stock" },
  { id: "PRD-003", name: "Handcrafted Ceramic Mug", category: "Home Goods", price: "$15.00", stock: 0, status: "Out of Stock" },
  { id: "PRD-004", name: "Bamboo Toothbrush (4-pack)", category: "Accessories", price: "$12.00", stock: 340, status: "In Stock" },
  { id: "PRD-005", name: "Linen Tote Bag", category: "Apparel", price: "$18.00", stock: 8, status: "Low Stock" },
  { id: "PRD-006", name: "Soy Wax Candle", category: "Home Goods", price: "$22.00", stock: 56, status: "In Stock" },
];

export const cashflowData6Months = [
  { month: 'Jan', income: 12500, expense: 8200 },
  { month: 'Feb', income: 14200, expense: 9100 },
  { month: 'Mar', income: 13800, expense: 8500 },
  { month: 'Apr', income: 16500, expense: 10200 },
  { month: 'May', income: 18400, expense: 11000 },
  { month: 'Jun', income: 21000, expense: 12500 },
];

export const cashflowDataYear = [
  { month: 'Jan', income: 12500, expense: 8200 },
  { month: 'Feb', income: 14200, expense: 9100 },
  { month: 'Mar', income: 13800, expense: 8500 },
  { month: 'Apr', income: 16500, expense: 10200 },
  { month: 'May', income: 18400, expense: 11000 },
  { month: 'Jun', income: 21000, expense: 12500 },
  { month: 'Jul', income: 22500, expense: 13000 },
  { month: 'Aug', income: 24000, expense: 14500 },
  { month: 'Sep', income: 21500, expense: 12800 },
  { month: 'Oct', income: 25000, expense: 15200 },
  { month: 'Nov', income: 28000, expense: 16500 },
  { month: 'Dec', income: 32000, expense: 18000 },
];

export const expenseCategories = [
  { name: 'Inventory & Supplies', amount: '$15,400', percentage: 45, color: 'bg-blue-600 dark:bg-blue-400' },
  { name: 'Marketing & Ads', amount: '$8,200', percentage: 25, color: 'bg-purple-500 dark:bg-purple-400' },
  { name: 'Shipping & Logistics', amount: '$5,100', percentage: 15, color: 'bg-amber-500 dark:bg-amber-400' },
  { name: 'Software & Tools', amount: '$3,400', percentage: 10, color: 'bg-rose-400 dark:bg-rose-500' },
  { name: 'Miscellaneous', amount: '$1,400', percentage: 5, color: 'bg-slate-400 dark:bg-slate-500' },
];

export const recentTransactions = [
  { id: 'TXN-092', date: 'Today, 10:45 AM', description: 'Stripe Payout', category: 'Sales', type: 'income', amount: '+$4,250.00', status: 'Completed' },
  { id: 'TXN-093', date: 'Today, 09:00 AM', description: 'Facebook Ads', category: 'Marketing', type: 'expense', amount: '-$450.00', status: 'Completed' },
  { id: 'TXN-094', date: 'Yesterday', description: 'Supplier Payment (Eco Bottles)', category: 'Inventory', type: 'expense', amount: '-$1,200.00', status: 'Processing' },
  { id: 'TXN-095', date: 'Yesterday', description: 'Shopify Subscription', category: 'Software', type: 'expense', amount: '-$299.00', status: 'Completed' },
  { id: 'TXN-096', date: 'Oct 24, 2023', description: 'PayPal Payout', category: 'Sales', type: 'income', amount: '+$1,840.00', status: 'Completed' },
  { id: 'TXN-097', date: 'Oct 23, 2023', description: 'Office Supplies', category: 'Miscellaneous', type: 'expense', amount: '-$125.50', status: 'Completed' },
];

export const initialCampaignsData = [
  { id: 'CMP-001', name: 'Summer Sale Retargeting', platform: 'Meta Ads', spend: '$450.00', revenue: '$1,850.00', roi: '311%', status: 'Active' },
  { id: 'CMP-002', name: 'Organic Skincare Search', platform: 'Google Ads', spend: '$320.00', revenue: '$890.00', roi: '178%', status: 'Active' },
  { id: 'CMP-003', name: 'Influencer Promo Code', platform: 'TikTok Shop', spend: '$150.00', revenue: '$600.00', roi: '300%', status: 'Completed' },
  { id: 'CMP-004', name: 'Cart Abandonment Flow', platform: 'Email Marketing', spend: '$0.00', revenue: '$440.00', roi: '∞', status: 'Active' },
  { id: 'CMP-005', name: 'New Customer Welcome', platform: 'Email Marketing', spend: '$0.00', revenue: '$210.00', roi: '∞', status: 'Active' },
];

export const initialPromoCodes = [
  { code: 'SUMMER20', uses: 145, discount: '20% OFF', revenue: '$4,350', status: 'Active' },
  { code: 'WELCOME10', uses: 382, discount: '10% OFF', revenue: '$12,400', status: 'Active' },
  { code: 'FLASH50', uses: 45, discount: '$50 OFF', revenue: '$4,500', status: 'Expired' },
];

export const initialIntegrations = [
  { id: 'int-1', name: 'Shopify', category: 'E-commerce', description: 'Sync products, orders, and inventory automatically.', isConnected: true },
  { id: 'int-2', name: 'WooCommerce', category: 'E-commerce', description: 'Connect your WooCommerce store to manage sales centrally.', isConnected: false },
  { id: 'int-3', name: 'Amazon', category: 'E-commerce', description: 'Integrate Amazon to track marketplace performance.', isConnected: true },
  { id: 'int-4', name: 'Meta Ads', category: 'Marketing', description: 'Import ad spend and campaign ROI data.', isConnected: true },
  { id: 'int-5', name: 'Google Analytics', category: 'Marketing', description: 'Track website traffic and conversion funnels.', isConnected: false },
  { id: 'int-6', name: 'TikTok Shop', category: 'E-commerce', description: 'Sync your TikTok Shop orders and affiliate data.', isConnected: false },
  { id: 'int-7', name: 'Stripe', category: 'Finance', description: 'Reconcile payments and track transaction fees.', isConnected: true },
  { id: 'int-8', name: 'Xero', category: 'Finance', description: 'Export daily sales data directly to your accounting software.', isConnected: false },
];
