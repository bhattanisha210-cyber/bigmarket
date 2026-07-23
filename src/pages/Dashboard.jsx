import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, TrendingUp, ShoppingBag, CreditCard, Sparkles, AlertTriangle, Tag, ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';
import { useGlobalContext } from '../context/GlobalContext';

const Dashboard = () => {
  const { inventory, salesHistory, activeOffers } = useGlobalContext();
  const [filter, setFilter] = useState('Today');
  const [expandedSaleId, setExpandedSaleId] = useState(salesHistory.length > 0 ? salesHistory[0].id : null);

  const shortageItems = inventory.filter(item => item.stock === 0 || item.stock < 10);

  const filteredSales = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return salesHistory.filter(sale => {
      const saleDate = new Date(sale.date);
      saleDate.setHours(0, 0, 0, 0);
      const diffTime = Math.abs(today - saleDate);
      const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24)); 
      if (filter === 'Today') return diffDays === 0;
      if (filter === 'This Week') return diffDays <= 7;
      if (filter === 'This Month') return diffDays <= 30;
      return true;
    });
  }, [salesHistory, filter]);

  const totalRevenue = filteredSales.reduce((sum, item) => sum + item.revenue, 0);
  const totalOrders = filteredSales.length;
  
  // Calculate daily average
  const days = filter === 'Today' ? 1 : filter === 'This Week' ? 7 : 30;
  const dailyAverage = totalRevenue / days;

  // Transform sales into daily chart data
  const chartData = useMemo(() => {
    if (filter === 'Today') {
      // Map transactions by time
      let result = filteredSales.map((sale) => ({
        name: sale.time,
        revenue: sale.revenue,
        profit: sale.profit
      })).reverse(); // Reverse to make it chronological (left to right)
      
      // Ensure at least 2 points for the AreaChart to draw properly
      if (result.length === 1) {
        return [{ name: 'Open', revenue: 0, profit: 0 }, ...result];
      } else if (result.length === 0) {
        return [{ name: 'Morning', revenue: 0, profit: 0 }, { name: 'Evening', revenue: 0, profit: 0 }];
      }
      return result;
    } else {
      // Map by day of week for Week/Month filters
      const daysMap = {};
      filteredSales.forEach(sale => {
        const d = new Date(sale.date);
        const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
        if (!daysMap[dayName]) daysMap[dayName] = { name: dayName, revenue: 0, profit: 0 };
        daysMap[dayName].revenue += sale.revenue;
        daysMap[dayName].profit += sale.profit;
      });
      const order = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      let result = Object.values(daysMap).sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));
      
      if (result.length === 1) {
        return [{ name: 'Start', revenue: 0, profit: 0 }, ...result];
      } else if (result.length === 0) {
        return [{ name: 'Mon', revenue: 0, profit: 0 }, { name: 'Sun', revenue: 0, profit: 0 }];
      }
      return result;
    }
  }, [filteredSales, filter]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2>Sales Dashboard</h2>
        <div style={{ display: 'flex', gap: 16 }}>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-color)', color: 'white', padding: '8px 16px', borderRadius: 8, outline: 'none', cursor: 'pointer' }}
          >
            <option>Today</option>
            <option>This Week</option>
            <option>This Month</option>
          </select>
          <div style={{ background: 'rgba(139, 92, 246, 0.1)', color: 'var(--accent-purple)', padding: '8px 16px', borderRadius: 20, display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 500 }}>
            <Sparkles size={16} />
            AI predicts a 20% increase in fresh vegetable sales this weekend
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="stat-title">Total Revenue ({filter})</span>
            <DollarSign size={20} color="var(--accent-green)" />
          </div>
          <span className="stat-value">Rs. {totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>
          <span style={{ fontSize: 12, color: 'var(--accent-green)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <TrendingUp size={12} /> Daily Avg: Rs. {dailyAverage.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="stat-title">Total Orders</span>
            <ShoppingBag size={20} color="var(--accent-purple)" />
          </div>
          <span className="stat-value">{totalOrders}</span>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
            In the selected period
          </span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="stat-card" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1))', borderColor: 'var(--accent-blue)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="stat-title" style={{ color: 'var(--accent-blue)' }}>Active Offers</span>
            <Tag size={20} color="var(--accent-blue)" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8, height: '60px', overflowY: 'auto' }}>
            {activeOffers.map(offer => (
              <div key={offer.id} style={{ fontSize: 12, color: 'white', display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                <span style={{ color: 'var(--accent-blue)', marginTop: 2 }}>•</span>
                <span>{offer.title}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="stat-card" style={{ background: 'rgba(239, 68, 68, 0.1)', borderColor: 'var(--accent-red)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="stat-title" style={{ color: 'var(--accent-red)' }}>Shortage Alerts</span>
            <AlertTriangle size={20} color="var(--accent-red)" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
            {shortageItems.slice(0,2).map(item => (
              <div key={item.id} style={{ fontSize: 13, color: 'white', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100px' }}>{item.name}</span>
                <span style={{ color: 'var(--accent-red)', fontWeight: 'bold' }}>{item.stock} left</span>
              </div>
            ))}
            {shortageItems.length > 2 && <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>+ {shortageItems.length - 2} more items</span>}
          </div>
        </motion.div>
      </div>

      <div className="chart-section">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }} className="chart-card">
          <h3 style={{ marginBottom: 24, fontSize: 16 }}>Revenue Overview (Rs.)</h3>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-purple)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--accent-purple)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-panel)', border: '1px solid var(--border-color)', borderRadius: 8 }}
                  itemStyle={{ color: 'white' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="var(--accent-purple)" fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 }} className="chart-card">
           <h3 style={{ marginBottom: 24, fontSize: 16 }}>Recent Transactions</h3>
           <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
             {salesHistory.slice(0, 5).map((sale) => (
               <div key={sale.id} style={{ paddingBottom: 16, borderBottom: '1px solid var(--border-color)' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }} onClick={() => setExpandedSaleId(expandedSaleId === sale.id ? null : sale.id)}>
                   <div>
                     <div style={{ fontWeight: 500, fontSize: 14 }}>Receipt #{sale.id} • {sale.customer}</div>
                     <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{sale.date} at {sale.time}</div>
                   </div>
                   <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                     <div style={{ fontWeight: 600, color: 'var(--accent-green)' }}>+Rs. {sale.revenue.toFixed(0)}</div>
                     {expandedSaleId === sale.id ? <ChevronUp size={16} color="var(--text-secondary)"/> : <ChevronDown size={16} color="var(--text-secondary)"/>}
                   </div>
                 </div>
                 
                 {expandedSaleId === sale.id && (
                    <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px dashed rgba(255,255,255,0.1)' }}>
                      <div style={{ marginBottom: 12, background: 'rgba(255,255,255,0.03)', padding: 10, borderRadius: 8 }}>
                        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6, fontWeight: 600 }}>Customer Details:</div>
                        <div style={{ fontSize: 12, display: 'grid', gridTemplateColumns: '80px 1fr', gap: 4 }}>
                          <span style={{ color: 'var(--text-secondary)' }}>Name:</span> <span>{sale.customer}</span>
                          <span style={{ color: 'var(--text-secondary)' }}>Phone:</span> <span>{sale.customerPhone || 'N/A'}</span>
                          <span style={{ color: 'var(--text-secondary)' }}>Address:</span> <span>{sale.customerAddress || 'N/A'}</span>
                        </div>
                      </div>
                      
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6, fontWeight: 600 }}>Purchased Items:</div>
                      {sale.products && sale.products.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          {sale.products.map((prod, idx) => (
                            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                              <span>{prod.qty}x {prod.name}</span>
                              <span style={{ color: 'var(--text-secondary)' }}>Rs. {prod.price * prod.qty}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontStyle: 'italic' }}>No product details recorded.</div>
                      )}
                    </div>
                 )}
               </div>
             ))}
             {salesHistory.length === 0 && (
               <div style={{ fontSize: 12, color: 'var(--text-secondary)', textAlign: 'center' }}>No recent transactions</div>
             )}
           </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
