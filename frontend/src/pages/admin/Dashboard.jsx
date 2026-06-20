import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPackage, FiShoppingBag, FiUsers, FiDollarSign, FiClock } from 'react-icons/fi';
import API from '../../api';
import AdminLayout from './AdminLayout';

export default function Dashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    API.get('/admin/stats').then(r => setStats(r.data)).catch(() => {});
  }, []);

  return (
    <AdminLayout>
      <div className="admin-header">
        <h1>Dashboard</h1>
        <div style={{ fontSize: '14px', color: '#6c757d' }}>Welcome back, Admin</div>
      </div>

      <div className="stats-grid">
        {[
          { icon: <FiDollarSign />, label: 'Total Revenue', value: `₹${(stats.totalRevenue || 0).toLocaleString()}`, color: 'pink' },
          { icon: <FiShoppingBag />, label: 'Total Orders', value: stats.totalOrders || 0, color: 'purple' },
          { icon: <FiPackage />, label: 'Products', value: stats.totalProducts || 0, color: 'green' },
          { icon: <FiUsers />, label: 'Customers', value: stats.totalCustomers || 0, color: 'orange' },
        ].map((stat, i) => (
          <motion.div key={i} className="stat-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
            <div className="stat-info">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {stats.pendingOrders > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          style={{ background: '#fff3cd', padding: '16px 20px', borderRadius: '12px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <FiClock style={{ color: '#856404', fontSize: '20px' }} />
          <span style={{ color: '#856404', fontWeight: 500 }}>{stats.pendingOrders} pending orders need attention</span>
        </motion.div>
      )}

      <div className="admin-card">
        <h3>Recent Orders</h3>
        {stats.recentOrders?.length > 0 ? (
          <table className="admin-table">
            <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {stats.recentOrders.map(order => (
                <tr key={order._id}>
                  <td>#{order._id.toString().slice(-6)}</td>
                  <td>{order.user?.name || 'Customer'}</td>
                  <td style={{ fontWeight: 600 }}>₹{order.totalAmount}</td>
                  <td><span className={`order-status ${order.status}`}>{order.status}</span></td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p style={{ color: '#6c757d', textAlign: 'center', padding: '30px' }}>No orders yet</p>
        )}
      </div>
    </AdminLayout>
  );
}
