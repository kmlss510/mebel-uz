import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="newsletter-section">
          <div className="newsletter-text">
            <h2>Sign up to our newsletter</h2>
            <p>Stay up to date with the latest news, announcements, and articles.</p>
          </div>

          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
              className="email-input"
            />
            <button type="submit" className="subscribe-btn">
              Subscribe
            </button>
          </form>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <div className="footer-logo">FURNITURE</div>

          <nav className="footer-links">
            <a href="/app">Home</a>
            <a href="/aboutus">About</a>
            <a href="/products">Projects</a>
            <a href="/contacts">Contact</a>
          </nav>

          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"></a>
              <i className="fab fa-facebook-f"></i>
            
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>

        </div>
    </footer>
  );
}