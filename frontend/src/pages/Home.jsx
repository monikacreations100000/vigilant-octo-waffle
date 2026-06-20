import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiStar, FiTruck, FiShield, FiGift } from 'react-icons/fi';
import API from '../api';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [featured, setFeatured] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    API.get('/products?featured=true').then(r => setFeatured(r.data)).catch(() => {});
    API.get('/products?sort=newest').then(r => setProducts(r.data.slice(0, 8))).catch(() => {});
  }, []);

  const handleAdd = (p) => { addToCart(p); toast.success(`${p.name} added to cart!`); };

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <motion.div className="hero-text" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h1>Handcrafted with Love, Made for You</h1>
              <p>Discover unique creations that blend tradition with modern aesthetics. Every piece is a masterpiece crafted with passion and precision.</p>
              <div className="hero-buttons">
                <Link to="/products" className="btn btn-primary">Shop Now <FiArrowRight /></Link>
                <Link to="/products" className="btn btn-outline">Explore Collection</Link>
              </div>
            </motion.div>
            <motion.div className="hero-image" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }}>
              <div className="hero-image-wrapper">
                <span className="hero-emoji">✨</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '30px' }}>
            {[
              { icon: <FiTruck />, title: 'Free Shipping', desc: 'On orders above ₹499' },
              { icon: <FiShield />, title: 'Secure Payment', desc: '100% safe UPI payments' },
              { icon: <FiGift />, title: 'Gift Wrapping', desc: 'Beautiful packaging available' },
              { icon: <FiStar />, title: 'Premium Quality', desc: 'Handcrafted with care' },
            ].map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                style={{ textAlign: 'center', padding: '30px', borderRadius: '20px', background: '#fdf2f8' }} whileHover={{ y: -5 }}>
                <div style={{ fontSize: '32px', color: '#d63384', marginBottom: '12px' }}>{f.icon}</div>
                <h4 style={{ fontFamily: 'Poppins', fontSize: '16px', marginBottom: '6px' }}>{f.title}</h4>
                <p style={{ color: '#6c757d', fontSize: '14px' }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="section">
          <div className="container">
            <motion.div className="section-header" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
              <h2>Featured Collection</h2>
              <p>Our most loved creations, handpicked for you</p>
            </motion.div>
            <div className="products-grid">
              {featured.map((p, i) => (
                <motion.div key={p._id} className="product-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <Link to={`/product/${p._id}`}>
                    <div className="product-image">
                      <img src={p.images[0] || 'https://via.placeholder.com/300'} alt={p.name} />
                      {p.featured && <span className="product-badge">Featured</span>}
                    </div>
                  </Link>
                  <div className="product-info">
                    <div className="product-category">{p.category}</div>
                    <Link to={`/product/${p._id}`}><h3>{p.name}</h3></Link>
                    <div className="product-price">
                      <span className="current">₹{p.price}</span>
                      {p.originalPrice > p.price && <span className="original">₹{p.originalPrice}</span>}
                    </div>
                    <div className="product-actions">
                      <button className="btn btn-primary" onClick={() => handleAdd(p)} disabled={p.quantity === 0}>
                        {p.quantity === 0 ? 'Sold Out' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <motion.div className="section-header" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
            <h2>New Arrivals</h2>
            <p>Fresh creations just added to our store</p>
          </motion.div>
          <div className="products-grid">
            {products.map((p, i) => (
              <motion.div key={p._id} className="product-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Link to={`/product/${p._id}`}>
                  <div className="product-image">
                    <img src={p.images[0] || 'https://via.placeholder.com/300'} alt={p.name} />
                    {p.originalPrice > p.price && <span className="product-badge" style={{ background: '#20c997' }}>Sale</span>}
                  </div>
                </Link>
                <div className="product-info">
                  <div className="product-category">{p.category}</div>
                  <Link to={`/product/${p._id}`}><h3>{p.name}</h3></Link>
                  <div className="product-price">
                    <span className="current">₹{p.price}</span>
                    {p.originalPrice > p.price && <span className="original">₹{p.originalPrice}</span>}
                  </div>
                  <div className="product-actions">
                    <button className="btn btn-primary" onClick={() => handleAdd(p)} disabled={p.quantity === 0}>
                      {p.quantity === 0 ? 'Sold Out' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          {products.length === 0 && (
            <div className="empty-state">
              <div className="icon">🛍️</div>
              <h3>No products yet</h3>
              <p>Check back soon for amazing creations!</p>
            </div>
          )}
        </div>
      </section>

      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #d63384, #6f42c1)', textAlign: 'center', color: 'white' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
            <h2 style={{ fontSize: '36px', marginBottom: '16px', color: 'white' }}>Ready to Discover Something Special?</h2>
            <p style={{ fontSize: '18px', opacity: 0.9, marginBottom: '30px' }}>Browse our complete collection</p>
            <Link to="/products" className="btn" style={{ background: 'white', color: '#d63384', fontWeight: 700 }}>
              View All Products <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
