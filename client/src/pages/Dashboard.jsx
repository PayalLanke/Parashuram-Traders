import { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { DollarSign, Package, AlertTriangle, TrendingUp, Users, ShoppingBag } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { motion } from 'framer-motion';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

export const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const { user } = useAuth();
  
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await API.get('/dashboard');
        setData(response.data);
      } catch (error) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [user]);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  const { stats, salesData, topProducts, recentActivity } = data || {};

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  // --- CUSTOMER VIEW ---
  if (user?.role === 'customer') {
    const { customerStats, customerHistory } = data || {};
    
    return (
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6 pb-8">
        <motion.div variants={itemVariants}>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400">Welcome back, {user?.name || 'Customer'}!</p>
        </motion.div>
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard title="Total Purchases" value={customerStats?.totalPurchases || 0} icon={<ShoppingBag size={24} />} color="bg-cyan-500" />
          <StatCard title="Active Inquiries" value={customerStats?.activeInquiries || 0} icon={<Package size={24} />} color="bg-indigo-500" />
          <StatCard title="Total Spent" value={`₹${(customerStats?.totalSpent || 0).toLocaleString()}`} icon={<DollarSign size={24} />} color="bg-emerald-500" />
        </motion.div>
        <motion.div variants={itemVariants}>
           <Card glass className="p-8 text-center text-gray-500 dark:text-gray-400">
             <ShoppingBag size={48} className="mx-auto text-[var(--color-primary)] mb-4" />
             <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Purchase History</h3>
             
             {(!customerHistory || customerHistory.length === 0) ? (
               <p className="mt-2 text-slate-400">Your recent purchases will appear here.</p>
             ) : (
               <div className="overflow-x-auto">
                 <table className="w-full text-left border-collapse">
                   <thead>
                     <tr className="bg-gray-50 dark:bg-white/5 text-gray-500 dark:text-gray-400 text-sm border-b border-gray-100 dark:border-white/10">
                       <th className="p-4 font-medium">Invoice ID</th>
                       <th className="p-4 font-medium">Date</th>
                       <th className="p-4 font-medium">Items Count</th>
                       <th className="p-4 font-medium">Total Amount</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                     {customerHistory.map((h, i) => (
                       <tr key={i} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                         <td className="p-4 font-medium text-gray-900 dark:text-white">{h.id}</td>
                         <td className="p-4 text-gray-600 dark:text-slate-300">{h.date}</td>
                         <td className="p-4 text-gray-600 dark:text-slate-300">{h.itemsCount} items</td>
                         <td className="p-4 font-medium text-emerald-600 dark:text-emerald-400">{h.total}</td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
             )}
           </Card>
        </motion.div>
      </motion.div>
    );
  }

  // --- ADMIN VIEW ---
  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 pb-8"
    >
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
        <p className="text-gray-500 dark:text-gray-400">Welcome back! Here's what's happening today.</p>
      </motion.div>

      {/* Stat Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value={`₹${stats?.totalRevenue?.toLocaleString() || 0}`} icon={<DollarSign size={24} />} color="bg-blue-500" />
        <StatCard title="Total Orders" value={stats?.totalOrders || 0} icon={<ShoppingBag size={24} />} color="bg-green-500" />
        <StatCard title="Total Products" value={stats?.totalProducts || 0} icon={<Package size={24} />} color="bg-purple-500" />
        <StatCard title="Low Stock Items" value={stats?.lowStockCount || 0} icon={<AlertTriangle size={24} />} color="bg-red-500" trendDown={stats?.lowStockCount > 0} />
      </motion.div>

      {/* Charts */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card glass className="lg:col-span-2 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Revenue Overview (Last 6 Months)</h2>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'gray'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'gray'}} tickFormatter={(value) => `₹${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', borderRadius: '0.5rem' }}
                  itemStyle={{ color: 'var(--color-primary)' }}
                />
                <Area type="monotone" dataKey="total" stroke="var(--color-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card glass className="p-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Top Products</h2>
          {topProducts?.length === 0 ? (
            <div className="h-full flex items-center justify-center text-gray-500">No sales data yet</div>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topProducts} layout="vertical" margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border-color)" />
                  <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: 'gray'}} />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: 'gray'}} width={100} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)', borderRadius: '0.5rem' }} />
                  <Bar dataKey="sales" fill="var(--color-primary)" radius={[0, 4, 4, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      </motion.div>

      {/* Recent Activity Table */}
      <motion.div variants={itemVariants}>
        <Card glass className="p-0 overflow-hidden">
          <div className="p-6 border-b border-gray-100 dark:border-slate-700">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Recent Transactions</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-slate-800/50 text-gray-500 dark:text-gray-400 text-sm">
                  <th className="p-4 font-medium">Invoice ID</th>
                  <th className="p-4 font-medium">Customer</th>
                  <th className="p-4 font-medium">Amount</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                {recentActivity?.length === 0 ? (
                  <tr><td colSpan="5" className="p-4 text-center text-gray-500">No transactions yet</td></tr>
                ) : recentActivity?.map((activity) => (
                  <tr key={activity.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="p-4 font-medium text-gray-900 dark:text-white">{activity.id}</td>
                    <td className="p-4 text-gray-600 dark:text-gray-300">{activity.customer}</td>
                    <td className="p-4 font-medium text-gray-900 dark:text-white">{activity.amount}</td>
                    <td className="p-4 text-sm text-gray-500">{activity.date}</td>
                    <td className="p-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                        {activity.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};

const StatCard = ({ title, value, icon, color, trendDown }) => (
  <Card glass className="flex items-center p-6 gap-4 relative overflow-hidden group">
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg ${color} transform group-hover:scale-110 transition-transform duration-300`}>
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</h3>
    </div>
    
    <div className={`absolute -right-4 -bottom-4 opacity-5 text-gray-900 dark:text-white transform scale-150 rotate-12`}>
      {icon}
    </div>
  </Card>
);
