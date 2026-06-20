import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiPhone, FiMapPin } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', address: '', city: '', state: '', pincode: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
    setLoading(false);
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <section className="auth-page">
      <motion.div className="auth-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} style={{ maxWidth: '540px' }}>
        <h2>Create Account</h2>
        <p className="subtitle">Join Monika's Creation today</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <div style={{ position: 'relative' }}>
              <FiUser style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6c757d' }} />
              <input type="text" required value={form.name} onChange={update('name')} placeholder="Your full name" style={{ paddingLeft: '40px' }} />
            </div>
          </div>
          <div className="form-group">
            <label>Email</label>
            <div style={{ position: 'relative' }}>
              <FiMail style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6c757d' }} />
              <input type="email" required value={form.email} onChange={update('email')} placeholder="your@email.com" style={{ paddingLeft: '40px' }} />
            </div>
          </div>
          <div className="form-group">
            <label>Password</label>
            <div style={{ position: 'relative' }}>
              <FiLock style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6c757d' }} />
              <input type="password" required minLength={6} value={form.password} onChange={update('password')} placeholder="Min 6 characters" style={{ paddingLeft: '40px' }} />
            </div>
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <div style={{ position: 'relative' }}>
              <FiPhone style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6c757d' }} />
              <input type="tel" required value={form.phone} onChange={update('phone')} placeholder="+91 XXXXXXXXXX" style={{ paddingLeft: '40px' }} />
            </div>
          </div>
          <div className="form-group">
            <label>Address</label>
            <div style={{ position: 'relative' }}>
              <FiMapPin style={{ position: 'absolute', left: '14px', top: '14px', color: '#6c757d' }} />
              <textarea required rows={2} value={form.address} onChange={update('address')} placeholder="Full address" style={{ paddingLeft: '40px' }} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group"><label>City</label><input type="text" required value={form.city} onChange={update('city')} /></div>
            <div className="form-group"><label>State</label><input type="text" required value={form.state} onChange={update('state')} /></div>
          </div>
          <div className="form-group">
            <label>Pincode</label>
            <input type="text" required value={form.pincode} onChange={update('pincode')} placeholder="Postal code" style={{ maxWidth: '200px' }} />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Creating Account...' : 'Create Account'}</button>
        </form>
        <p className="auth-footer">Already have an account? <Link to="/login">Sign In</Link></p>
      </motion.div>
    </section>
  );
}
