import { useState, useEffect } from 'react';
import { FiUpload, FiSave } from 'react-icons/fi';
import API from '../../api';
import toast from 'react-hot-toast';
import AdminLayout from './AdminLayout';

export default function AdminSettings() {
  const [form, setForm] = useState({ storeName: '', upiId: '', storeDescription: '', contactEmail: '', contactPhone: '' });
  const [qrFile, setQrFile] = useState(null);
  const [qrPreview, setQrPreview] = useState('');

  useEffect(() => {
    API.get('/settings').then(r => {
      setForm({ storeName: r.data.storeName || '', upiId: r.data.upiId || '', storeDescription: r.data.storeDescription || '', contactEmail: r.data.contactEmail || '', contactPhone: r.data.contactPhone || '' });
      if (r.data.upiQRCode) setQrPreview(r.data.upiQRCode);
    }).catch(() => {});
  }, []);

  const handleQRUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) { toast.error('File must be under 50MB'); return; }
      setQrFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setQrPreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    if (qrFile) formData.append('upiQRCode', qrFile);
    try {
      await API.put('/settings', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Settings saved!');
    } catch (err) { toast.error('Failed to save'); }
  };

  return (
    <AdminLayout>
      <div className="admin-header"><h1>Settings</h1></div>

      <div className="admin-card">
        <h3>Store Information</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label>Store Name</label><input type="text" value={form.storeName} onChange={e => setForm({...form, storeName: e.target.value})} /></div>
          <div className="form-group"><label>Store Description</label><textarea rows={3} value={form.storeDescription} onChange={e => setForm({...form, storeDescription: e.target.value})} /></div>
          <div className="form-row">
            <div className="form-group"><label>Contact Email</label><input type="email" value={form.contactEmail} onChange={e => setForm({...form, contactEmail: e.target.value})} /></div>
            <div className="form-group"><label>Contact Phone</label><input type="tel" value={form.contactPhone} onChange={e => setForm({...form, contactPhone: e.target.value})} /></div>
          </div>

          <hr style={{ margin: '24px 0', border: 'none', borderTop: '1px solid #eee' }} />

          <h3>UPI Payment Settings</h3>
          <div className="form-group"><label>UPI ID</label><input type="text" value={form.upiId} onChange={e => setForm({...form, upiId: e.target.value})} placeholder="yourname@upi" /></div>
          <div className="form-group">
            <label>UPI QR Code Image (Max 50MB)</label>
            <div className="image-upload-area" onClick={() => document.getElementById('qr-upload').click()}>
              <FiUpload style={{ fontSize: '24px', color: '#d63384', marginBottom: '8px' }} />
              <p style={{ fontSize: '14px', color: '#6c757d' }}>Click to upload QR code</p>
              <input type="file" id="qr-upload" accept="image/*" hidden onChange={handleQRUpload} />
            </div>
            {qrPreview && (
              <div style={{ marginTop: '12px', textAlign: 'center' }}>
                <img src={qrPreview} alt="UPI QR" style={{ maxWidth: '200px', borderRadius: '12px', border: '2px solid #eee' }} />
              </div>
            )}
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '16px' }}>
            <FiSave /> Save Settings
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}
