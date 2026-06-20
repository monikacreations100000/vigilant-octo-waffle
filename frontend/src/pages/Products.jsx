import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';
import API from '../api';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [params] = useSearchParams();
  const { addToCart } = useCart();

  useEffect(() => { API.get('/products/categories').then(r => setCategories(r.data)).catch(() => {}); }, []);

  useEffect(() => {
    const category = params.get('category') || 'all';
    API.get(`/products?category=${category}&search=${search}&sort=${sort}`).then(r => setProducts(r.data)).catch(() => {});
  }, [params, search, sort]);

  const handleAdd = (p) => { addToCart(p); toast.success(`${p.name} added!`); };

  return (
    <section className="section" style={{ paddingTop: '100px', minHeight: '100vh' }}>
      <div className="container">
        <motion.div className="section-header" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2>Our Collection</h2>
          <p>Browse through our handcrafted creations</p>
        </motion.div>

        <div style={{ display: 'flex', gap: '16px', marginBottom: '30px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
            <FiSearch style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6c757d' }} />
            <input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '40px' }} />
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} style={{ width: 'auto', minWidth: '160px' }}>
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
          <Link to="/products" className="btn" style={{
            padding: '8px 20px', fontSize: '13px', borderRadius: '20px',
            background: !params.get('category') ? 'linear-gradient(135deg, #d63384, #6f42c1)' : '#f0f0f0',
            color: !params.get('category') ? 'white' : '#333'
          }}>All</Link>
          {categories.map(c => (
            <Link key={c} to={`/products?category=${c}`} className="btn" style={{
              padding: '8px 20px', fontSize: '13px', borderRadius: '20px',
              background: params.get('category') === c ? 'linear-gradient(135deg, #d63384, #6f42c1)' : '#f0f0f0',
              color: params.get('category') === c ? 'white' : '#333'
            }}>{c}</Link>
          ))}
        </div>

        <div className="products-grid">
          {products.map((p, i) => (
            <motion.div key={p._id} className="product-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Link to={`/product/${p._id}`}>
                <div className="product-image">
                  <img src={p.images[0] || 'https://via.placeholder.com/300'} alt={p.name} />
                  {p.featured && <span className="product-badge">Featured</span>}
                  {p.originalPrice > p.price && <span className="product-badge" style={{ background: '#20c997', top: '40px' }}>Sale</span>}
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
            <div className="icon">🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </section>
  );
}
