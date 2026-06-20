import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import API from '../../api';
import toast from 'react-hot-toast';
import AdminLayout from './AdminLayout';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get('/orders').then(r => setOrders(r.data)).catch(() => {});
  }, []);

  const updateStatus = async (id, status) => {
    await API.put(`/orders/${id}/status`, { status });
    toast.success(`Order marked as ${status}`);
    const res = await API.get('/orders');
    setOrders(res.data);
  };

  return (
    <AdminLayout>
      <div className="admin-header"><h1>Orders</h1></div>

      {orders.length === 0 ? (
        <div className="admin-card" style={{ textAlign: 'center', padding: '50px' }}>
          <p style={{ color: '#6c757d' }}>No orders yet</p>
        </div>
      ) : (
        orders.map((order, i) => (
          <motion.div key={order._id} className="admin-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h4 style={{ fontFamily: 'Poppins', fontSize: '16px' }}>Order #{order._id.toString().slice(-6)}</h4>
                <p style={{ fontSize: '13px', color: '#6c757d' }}>
                  {order.user?.name || 'Customer'} • {order.user?.phone || ''} • {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '20px', fontWeight: 700, color: '#d63384' }}>₹{order.totalAmount}</div>
                <select value={order.status} onChange={e => updateStatus(order._id, e.target.value)}
                  style={{ marginTop: '6px', padding: '6px 12px', fontSize: '12px', borderRadius: '8px', width: 'auto' }}>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            <div className="order-items">
              {order.items.map((item, j) => (
                <div key={j} className="order-item">
                  {item.image && <img src={item.image} alt="" />}
                  <div>
                    <div style={{ fontWeight: 500, fontSize: '14px' }}>{item.name}</div>
                    <div style={{ fontSize: '12px', color: '#6c757d' }}>Qty: {item.quantity} × ₹{item.price}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '12px', fontSize: '13px', color: '#6c757d', padding: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
              <strong>Shipping:</strong> {order.shippingAddress?.address}, {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode} | Phone: {order.shippingAddress?.phone}
            </div>
            {order.paymentScreenshot && (
              <div style={{ marginTop: '12px' }}>
                <p style={{ fontSize: '13px', fontWeight: 500, marginBottom: '6px' }}>Payment Screenshot:</p>
                <img src={order.paymentScreenshot} alt="Payment proof" style={{ maxWidth: '200px', borderRadius: '8px', border: '1px solid #eee' }} />
              </div>
            )}
          </motion.div>
        ))
      )}
    </AdminLayout>
  );
}
