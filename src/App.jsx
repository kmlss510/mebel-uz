import "./App.css";

export default function App() {
  return (
    <div className="hero-wrapper">
      {/* HEADER */}
      <header className="header">
        <h1 className="logo">FURNITURE</h1>

        <nav className="nav">
          <a href="#">Home</a>
          <a href="#">About Us</a>
          <a href="#">Products</a>
          <a href="#" className="cart">Cart (4)</a>
          <button className="contact-btn">Contact Us</button>

          {/* Гамбургер — только на мобилке */}
          <button className="hamburger">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </header>

      <div className="hero-container">
        <div className="left-panel">
          <p className="we-are">we are <span className="line"></span></p>
          <h2 className="title">Modern <span className="green">Furniture</span> Center</h2>
          <p className="desc">
            We help you to create organize your room to be more cozy, design by professional interior designer
          </p>
          <button className="green-btn">See Our Product</button>
        </div>

        <div className="right-panel">
          <div className="slider-arrows">
            <button>&lt;</button>
            <button>&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
}