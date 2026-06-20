import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiPackage, FiShoppingBag, FiSettings, FiBell, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout({ children }) {
  const location = useLocation();
  const { logout } = useAuth();

  const navItems = [
    { path: '/admin', icon: <FiHome />, label: 'Dashboard' },
    { path: '/admin/products', icon: <FiPackage />, label: 'Products' },
    { path: '/admin/orders', icon: <FiShoppingBag />, label: 'Orders' },
    { path: '/admin/notifications', icon: <FiBell />, label: 'Notifications' },
    { path: '/admin/settings', icon: <FiSettings />, label: 'Settings' },
  ];

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">MC Admin</div>
        {navItems.map(item => (
          <Link key={item.path} to={item.path}>
            <button className={`admin-nav-item ${location.pathname === item.path ? 'active' : ''}`}>
              {item.icon} <span>{item.label}</span>
            </button>
          </Link>
        ))}
        <Link to="/" onClick={() => logout()}>
          <button className="admin-nav-item" style={{ marginTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
            <FiLogOut /> <span>Logout</span>
          </button>
        </Link>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
