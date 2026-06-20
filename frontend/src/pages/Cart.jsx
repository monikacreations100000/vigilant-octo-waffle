import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiTrash2, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateQty, total } = useCart();

  if (cart.length === 0) {
    return (
      <section className="cart-page">
        <div className="container">
          <div className="empty-state">
            <div className="icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added anything yet</p>
            <Link to="/products" className="btn btn-primary">Start Shopping</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="container">
        <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '32px', marginBottom: '30px' }}>Shopping Cart</motion.h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '30px', alignItems: 'start' }}>
          <div className="cart-items">
            {cart.map((item, i) => (
              <motion.div key={item._id} className="cart-item" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                <div className="cart-item-image">
                  <img src={item.images?.[0] || 'https://via.placeholder.com/100'} alt={item.name} />
                </div>
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <div className="price">₹{item.price}</div>
                </div>
                <div className="qty-control">
                  <button className="qty-btn" onClick={() => updateQty(item._id, item.quantity - 1)}>-</button>
                  <span style={{ fontWeight: 600 }}>{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateQty(item._id, item.quantity + 1)}>+</button>
                </div>
                <div style={{ fontWeight: 700, fontSize: '16px', minWidth: '80px', textAlign: 'right' }}>₹{item.price * item.quantity}</div>
                <button className="qty-btn" onClick={() => removeFromCart(item._id)} style={{ color: '#dc3545' }}><FiTrash2 /></button>
              </motion.div>
            ))}
          </div>

          <div className="cart-summary" style={{ position: 'sticky', top: '100px' }}>
            <h3>Order Summary</h3>
            <div className="summary-row"><span>Subtotal</span><span>₹{total}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{total >= 499 ? 'Free' : '₹49'}</span></div>
            <div className="summary-row total"><span>Total</span><span className="amount">₹{total >= 499 ? total : total + 49}</span></div>
            <Link to="/checkout" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '20px', padding: '16px' }}>
              <FiShoppingBag /> Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
