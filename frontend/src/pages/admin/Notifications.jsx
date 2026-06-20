import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiTrash2, FiX, FiBell } from 'react-icons/fi';
import API from '../../api';
import toast from 'react-hot-toast';
import AdminLayout from './AdminLayout';

export default function AdminNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', message: '', type: 'general' });

  useEffect(() => { fetchNotifications(); }, []);

  const fetchNotifications = async () => {
    try { const res = await API.get('/notifications'); setNotifications(res.data); } catch (e) {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post('/notifications', form);
    toast.success('Notification sent!');
    setShowModal(false);
    setForm({ title: '', message: '', type: 'general' });
    fetchNotifications();
  };

  const handleDelete = async (id) => {
    await API.delete(`/notifications/${id}`);
    toast.success('Deleted');
    fetchNotifications();
  };

  return (
    <AdminLayout>
      <div className="admin-header">
        <h1>Notifications</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus /> Send Notification
        </button>
      </div>

      <div className="admin-card">
        {notifications.length === 0 ? (
          <p style={{ textAlign: 'center', padding: '30px', color: '#6c757d' }}>No notifications sent yet</p>
        ) : (
          notifications.map((n, i) => (
            <motion.div key={n._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #f0f0f0' }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(214,51,132,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiBell style={{ color: '#d63384', fontSize: '14px' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 500, fontSize: '14px' }}>{n.title || n.message}</div>
                  <div style={{ fontSize: '12px', color: '#6c757d' }}>{n.message}</div>
                  <div style={{ fontSize: '11px', color: '#aaa', marginTop: '2px' }}>{new Date(n.createdAt).toLocaleString()} • {n.type}</div>
                </div>
              </div>
              <button className="qty-btn" onClick={() => handleDelete(n._id)} style={{ color: '#dc3545' }}><FiTrash2 size={14} /></button>
            </motion.div>
          ))
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <motion.div className="modal" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} onClick={e => e.stopPropagation()} style={{ maxWidth: '450px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2>Send Notification</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', fontSize: '20px' }}><FiX /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group"><label>Title</label><input type="text" required value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Notification title" /></div>
              <div className="form-group"><label>Message</label><textarea required rows={3} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Notification message" /></div>
              <div className="form-group">
                <label>Type</label>
                <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                  <option value="general">General</option>
                  <option value="promo">Promotion</option>
                  <option value="order">Order Update</option>
                  <option value="product">New Product</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <FiBell /> Send to All Users
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AdminLayout>
  );
}
