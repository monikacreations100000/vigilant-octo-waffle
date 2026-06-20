import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import API from '../api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/orders/my').then(r => { setOrders(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner" style={{ marginTop: '120px' }} />;

  return (
    <section className="orders-page">
      <div className="container">
        <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '32px', marginBottom: '30px' }}>My Orders</motion.h2>
        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📦</div>
            <h3>No orders yet</h3>
            <p>Start shopping to see your orders here</p>
          </div>
        ) : (
          orders.map((order, i) => (
            <motion.div key={order._id} className="order-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <div className="order-header">
                <div>
                  <strong>Order #{order._id.toString().slice(-6)}</strong>
                  <div style={{ fontSize: '13px', color: '#6c757d', marginTop: '4px' }}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className={`order-status ${order.status}`}>{order.status}</span>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#d63384', marginTop: '8px' }}>₹{order.totalAmount}</div>
                </div>
              </div>
              <div className="order-items">
                {order.items.map((item, j) => (
                  <div key={j} className="order-item">
                    {item.image && <img src={item.image} alt={item.name} />}
                    <div>
                      <div style={{ fontWeight: 500, fontSize: '14px' }}>{item.name}</div>
                      <div style={{ fontSize: '12px', color: '#6c757d' }}>Qty: {item.quantity} × ₹{item.price}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '12px', fontSize: '13px', color: '#6c757d' }}>
                Shipping: {order.shippingAddress?.address}, {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </section>
  );
}
