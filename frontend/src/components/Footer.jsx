import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Monika's Creation</h3>
            <p>Discover unique handmade creations crafted with love and passion. Each piece tells a story of artistry and dedication.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/products">Shop</Link>
            <Link to="/cart">Cart</Link>
          </div>
          <div className="footer-col">
            <h4>Categories</h4>
            <Link to="/products?category=Jewelry">Jewelry</Link>
            <Link to="/products?category=Handicraft">Handicraft</Link>
            <Link to="/products?category=Decor">Decor</Link>
            <Link to="/products?category=Accessories">Accessories</Link>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <a href="#">Contact Us</a>
            <a href="#">Shipping Info</a>
            <a href="#">Returns</a>
            <a href="#">FAQ</a>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} Monika's Creation. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
