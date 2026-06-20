import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiHeart } from 'react-icons/fi';
import API from '../api';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState(0);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    API.get(`/products/${id}`).then(r => setProduct(r.data)).catch(() => {});
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return <div className="spinner" style={{ marginTop: '120px' }} />;

  const handleAdd = () => { addToCart(product, qty); toast.success(`${product.name} added!`); };

  return (
    <section className="product-detail">
      <div className="container">
        <div className="product-detail-grid">
          <motion.div className="product-gallery" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <div className="product-gallery-main">
              <img src={product.images[mainImage] || 'https://via.placeholder.com/500'} alt={product.name} />
            </div>
            {product.images.length > 1 && (
              <div className="product-gallery-thumbs">
                {product.images.map((img, i) => (
                  <img key={i} src={img} alt="" className={i === mainImage ? 'active' : ''} onClick={() => setMainImage(i)} />
                ))}
              </div>
            )}
          </motion.div>

          <motion.div className="product-detail-info" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <div className="category">{product.category}</div>
            <h1>{product.name}</h1>
            <div className="price">
              ₹{product.price}
              {product.originalPrice > product.price && (
                <span style={{ fontSize: '18px', color: '#6c757d', textDecoration: 'line-through', marginLeft: '12px' }}>₹{product.originalPrice}</span>
              )}
            </div>
            <p className="description">{product.description}</p>
            <div className={`stock ${product.quantity > 0 ? 'in-stock' : 'out-of-stock'}`}>
              {product.quantity > 0 ? `${product.quantity} in stock` : 'Out of Stock'}
            </div>

            {product.quantity > 0 && (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                  <span style={{ fontWeight: 500 }}>Quantity:</span>
                  <div className="qty-control">
                    <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
                    <span style={{ fontWeight: 600, fontSize: '16px', minWidth: '20px', textAlign: 'center' }}>{qty}</span>
                    <button className="qty-btn" onClick={() => setQty(Math.min(product.quantity, qty + 1))}>+</button>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', padding: '16px' }} onClick={handleAdd}>
                    <FiShoppingBag /> Add to Cart
                  </button>
                  <button className="btn btn-outline" style={{ padding: '16px' }}><FiHeart /></button>
                </div>
              </>
            )}

            <div style={{ marginTop: '30px', padding: '20px', background: '#fdf2f8', borderRadius: '12px' }}>
              <h4 style={{ fontFamily: 'Poppins', fontSize: '14px', marginBottom: '8px' }}>Why shop with us?</h4>
              <ul style={{ listStyle: 'none', fontSize: '13px', color: '#6c757d' }}>
                <li style={{ marginBottom: '6px' }}>✓ Handcrafted with premium materials</li>
                <li style={{ marginBottom: '6px' }}>✓ Secure UPI payment</li>
                <li style={{ marginBottom: '6px' }}>✓ Fast & safe delivery</li>
                <li>✓ Easy returns & exchange</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
