import React from 'react';
import { motion } from 'framer-motion';
import authBg from '../assets/auth_bg.png';
import brandLogo from '../assets/brand_logo.png';

export default function AuthLayout({ title, children }) {
  return (
    <section className="auth-page">
      <img src={authBg} alt="Background" className="auth-bg" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: -1 }} />
      <div className="brand-header">
        <img src={brandLogo} alt="Monika's Creation" className="brand-logo" />
        <p className="brand-tagline">Your gateway to curated creations</p>
      </div>
      <motion.div
        className="auth-card glass"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ maxWidth: '540px' }}
      >
        <h2>{title}</h2>
        {children}
      </motion.div>
    </section>
  );
}
