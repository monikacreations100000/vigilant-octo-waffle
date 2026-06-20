import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUpload } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../api';
import toast from 'react-hot-toast';

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [settings, setSettings] = useState({});
  const [paymentScreenshot, setPaymentScreenshot] = useState(null);
  const [screenshotPreview, setScreenshotPreview] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    phone: user?.phone || '', address: user?.address || '',
    city: user?.city || '', state: user?.state || '', pincode: user?.pincode || ''
  });

  useEffect(() => {
    API.get('/settings').then(r => setSettings(r.data)).catch(() => {});
    window.scrollTo(0, 0);
  }, []);

  const handleScreenshot = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) { toast.error('File size must be under 50MB'); return; }
      setPaymentScreenshot(file);
      const reader = new FileReader();
      reader.onload = (ev) => setScreenshotPreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!paymentScreenshot) { toast.error('Please upload payment screenshot'); return; }
    setSubmitting(true);

    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const items = cart.map(i => ({ product: i._id, name: i.name, price: i.price, quantity: i.quantity, image: i.images?.[0] || '' }));
        await API.post('/orders', { items, shippingAddress: form, paymentMethod: 'UPI', paymentScreenshot: ev.target.result });
        clearCart();
        toast.success('Order placed successfully!');
        navigate('/orders');
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to place order');
      }
      setSubmitting(false);
    };
    reader.readAsDataURL(paymentScreenshot);
  };

  const finalTotal = total >= 499 ? total : total + 49;

  return (
    <section className="section" style={{ paddingTop: '100px', minHeight: '100vh' }}>
      <div className="container">
        <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '32px', marginBottom: '30px' }}>Checkout</motion.h2>
        <form onSubmit={handleSubmit}>
          <div className="checkout-grid">
            <div className="checkout-form">
              <h3>Shipping Address</h3>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="Enter phone number" />
              </div>
              <div className="form-group">
                <label>Address</label>
                <textarea required rows={3} value={form.address} onChange={e => setForm({...form, address: e.target.value})} placeholder="Full address" />
              </div>
              <div className="form-row">
                <div className="form-group"><label>City</label><input type="text" required value={form.city} onChange={e => setForm({...form, city: e.target.value})} /></div>
                <div className="form-group"><label>State</label><input type="text" required value={form.state} onChange={e => setForm({...form, state: e.target.value})} /></div>
              </div>
              <div className="form-group"><label>Pincode</label><input type="text" required value={form.pincode} onChange={e => setForm({...form, pincode: e.target.value})} style={{ maxWidth: '200px' }} /></div>
            </div>

            <div>
              <div className="payment-section">
                <h3 style={{ marginBottom: '16px' }}>Payment via UPI</h3>
                {settings.upiId && <p style={{ marginBottom: '8px', fontSize: '14px' }}>UPI ID: <strong>{settings.upiId}</strong></p>}
                {settings.upiQRCode && (
                  <div className="qr-code">
                    <p style={{ fontSize: '14px', color: '#6c757d', marginBottom: '8px' }}>Scan to pay ₹{finalTotal}</p>
                    <img src={settings.upiQRCode} alt="UPI QR Code" />
                  </div>
                )}
                {!settings.upiQRCode && (
                  <div style={{ padding: '20px', background: '#f0f0f0', borderRadius: '12px', textAlign: 'center', margin: '16px 0' }}>
                    <p style={{ color: '#6c757d' }}>QR code will appear here once admin sets it up</p>
                  </div>
                )}
                <div className="form-group" style={{ marginTop: '16px' }}>
                  <label>Upload Payment Screenshot</label>
                  <div className="image-upload-area" onClick={() => document.getElementById('payment-file').click()}>
                    <FiUpload style={{ fontSize: '24px', color: '#d63384', marginBottom: '8px' }} />
                    <p style={{ fontSize: '14px', color: '#6c757d' }}>Click to upload screenshot</p>
                    <p style={{ fontSize: '12px', color: '#aaa' }}>Max 50MB</p>
                    <input type="file" id="payment-file" accept="image/*" hidden onChange={handleScreenshot} />
                  </div>
                  {screenshotPreview && <img src={screenshotPreview} alt="Payment" style={{ width: '100%', borderRadius: '12px', marginTop: '12px' }} />}
                </div>
              </div>

              <div className="cart-summary" style={{ marginTop: '20px' }}>
                <div className="summary-row"><span>Items ({cart.length})</span><span>₹{total}</span></div>
                <div className="summary-row"><span>Shipping</span><span>{total >= 499 ? 'Free' : '₹49'}</span></div>
                <div className="summary-row total"><span>Total</span><span className="amount">₹{finalTotal}</span></div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '16px', padding: '14px' }} disabled={submitting}>
                  {submitting ? 'Placing Order...' : 'Place Order'}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
