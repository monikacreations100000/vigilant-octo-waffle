import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingBag, FiUser, FiBell, FiMenu, FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNotifications } from '../context/NotificationContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const { count } = useCart();
  const { unreadCount, showPanel, setShowPanel, notifications, markAllRead } = useNotifications();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); setMobileOpen(false); };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-content">
          <Link to="/" className="nav-logo">Monika's Creation</Link>
          <div className="nav-links" style={mobileOpen ? { display: 'flex', flexDirection: 'column', position: 'absolute', top: '100%', left: 0, right: 0, background: 'white', padding: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', zIndex: 999 } : {}}>
            <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/products" onClick={() => setMobileOpen(false)}>Shop</Link>
            {user && <Link to="/orders" onClick={() => setMobileOpen(false)}>My Orders</Link>}
            {user?.role === 'admin' && <Link to="/admin" onClick={() => setMobileOpen(false)}>Admin</Link>}
          </div>
          <div className="nav-icons">
            <button className="nav-icon" onClick={() => setShowPanel(!showPanel)} style={{ position: 'relative' }}>
              <FiBell />
              {unreadCount > 0 && <span className="cart-badge">{unreadCount}</span>}
            </button>
            <Link to="/cart" className="nav-icon">
              <FiShoppingBag />
              {count > 0 && <span className="cart-badge">{count}</span>}
            </Link>
            {user ? (
              <button className="nav-icon" onClick={handleLogout} title="Logout"><FiUser /></button>
            ) : (
              <Link to="/login" className="nav-icon"><FiUser /></Link>
            )}
            <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </nav>

      {showPanel && (
        <div className="notification-panel animate-fadeIn">
          <div className="notification-header">
            <h4 style={{ fontFamily: 'Poppins', fontSize: '16px' }}>Notifications</h4>
            <button className="btn" style={{ padding: '4px 12px', fontSize: '12px' }} onClick={markAllRead}>Mark all read</button>
          </div>
          {notifications.length === 0 ? (
            <div style={{ padding: '30px', textAlign: 'center', color: '#6c757d' }}>No notifications yet</div>
          ) : (
            notifications.slice(0, 15).map(n => (
              <div key={n._id} className={`notification-item ${!n.read ? 'unread' : ''}`}>
                {!n.read && <div className="notification-dot" />}
                <div className="notification-content">
                  <h4>{n.title || n.message}</h4>
                  <p>{n.message}</p>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </>
  );
}
