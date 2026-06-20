import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiImage } from 'react-icons/fi';
import API from '../../api';
import toast from 'react-hot-toast';
import AdminLayout from './AdminLayout';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', price: '', originalPrice: '', category: '', quantity: '', featured: false });
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try { const res = await API.get('/admin/products'); setProducts(res.data); } catch (e) {}
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const valid = files.filter(f => { if (f.size > 50 * 1024 * 1024) { toast.error(`${f.name} exceeds 50MB`); return false; } return true; });
    setImages(prev => [...prev, ...valid]);
    valid.forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => setPreviews(prev => [...prev, ev.target.result]);
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const openEdit = (product) => {
    setEditing(product);
    setForm({ name: product.name, description: product.description, price: product.price, originalPrice: product.originalPrice, category: product.category, quantity: product.quantity, featured: product.featured });
    setPreviews(product.images || []);
    setImages([]);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([key, val]) => formData.append(key, val));
    images.forEach(img => formData.append('images', img));

    try {
      if (editing) {
        await API.put(`/products/${editing._id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Product updated!');
      } else {
        await API.post('/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Product added!');
      }
      setShowModal(false);
      resetForm();
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    await API.delete(`/products/${id}`);
    toast.success('Deleted');
    fetchProducts();
  };

  const resetForm = () => {
    setEditing(null);
    setForm({ name: '', description: '', price: '', originalPrice: '', category: '', quantity: '', featured: false });
    setImages([]); setPreviews([]);
  };

  return (
    <AdminLayout>
      <div className="admin-header">
        <h1>Products</h1>
        <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
          <FiPlus /> Add Product
        </button>
      </div>

      <div className="admin-card">
        <table className="admin-table">
          <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {products.map(p => (
              <tr key={p._id}>
                <td><img src={p.images[0] || 'https://via.placeholder.com/50'} alt="" style={{ width: 50, height: 50, borderRadius: 8, objectFit: 'cover' }} /></td>
                <td style={{ fontWeight: 500 }}>{p.name}</td>
                <td>{p.category}</td>
                <td style={{ fontWeight: 600 }}>₹{p.price}</td>
                <td>{p.quantity}</td>
                <td><span style={{ color: p.active ? '#20c997' : '#dc3545', fontWeight: 600 }}>{p.active ? 'Active' : 'Inactive'}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="qty-btn" onClick={() => openEdit(p)} title="Edit"><FiEdit2 size={14} /></button>
                    <button className="qty-btn" onClick={() => handleDelete(p._id)} title="Delete" style={{ color: '#dc3545' }}><FiTrash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && <p style={{ textAlign: 'center', padding: '30px', color: '#6c757d' }}>No products yet. Add your first product!</p>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <motion.div className="modal" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2>{editing ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', fontSize: '20px' }}><FiX /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group"><label>Product Name</label><input type="text" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Enter product name" /></div>
              <div className="form-group"><label>Description</label><textarea required rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Product description" /></div>
              <div className="form-row">
                <div className="form-group"><label>Price (₹)</label><input type="number" required min="1" value={form.price} onChange={e => setForm({...form, price: e.target.value})} /></div>
                <div className="form-group"><label>Original Price (₹)</label><input type="number" min="0" value={form.originalPrice} onChange={e => setForm({...form, originalPrice: e.target.value})} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Category</label><input type="text" required value={form.category} onChange={e => setForm({...form, category: e.target.value})} placeholder="e.g. Jewelry" /></div>
                <div className="form-group"><label>Quantity</label><input type="number" required min="0" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} /></div>
              </div>
              <div className="form-group">
                <label>Product Images (Max 50MB each, multiple allowed)</label>
                <div className="image-upload-area" onClick={() => document.getElementById('product-images').click()}>
                  <FiImage style={{ fontSize: '28px', color: '#d63384', marginBottom: '8px' }} />
                  <p style={{ fontSize: '14px', color: '#6c757d' }}>Click to upload images</p>
                  <p style={{ fontSize: '12px', color: '#aaa' }}>Max 50MB per image • Multiple images allowed</p>
                  <input type="file" id="product-images" accept="image/*" multiple hidden onChange={handleImageChange} />
                </div>
                {previews.length > 0 && (
                  <div className="image-preview-grid">
                    {previews.map((p, i) => (
                      <div key={i} className="image-preview-item">
                        <img src={p} alt="" />
                        <button type="button" className="remove-btn" onClick={() => removeImage(i)}><FiX size={10} /></button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input type="checkbox" id="featured" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})} style={{ width: 'auto' }} />
                <label htmlFor="featured" style={{ marginBottom: 0 }}>Mark as Featured</label>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }}>
                {editing ? 'Update Product' : 'Add Product'}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AdminLayout>
  );
}
