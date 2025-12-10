import "./Products.css";

export default function Products() {
  return (
    <section className="products">
      <div className="container">
        <div className="products-header">
          <h2>
            Our <span>Products</span>
          </h2>
          <a href="#" className="see-all">
            See All →
          </a>
        </div>
        

        <ul className="products-filter">
          <li className="active">All</li>
          <li>Bed</li>
          <li>Chair</li>
          <li>Light</li>
          <li>Sofa</li>
        </ul>

        {/* GRID */}
        <div className="products-grid">
          <div className="product-card">
            <div className="badge">Chair</div>
            <button className="cart">🛒</button>
            <img alt="" className="product-img chair" />
            <h4>Glossy Cube</h4>
            <div className="price">Uzs 300.000</div>
          </div>

          <div className="product-card">
            <div className="badge">Table</div>
            <button className="cart">🛒</button>
            <img alt="" className="product-img table" />
            <h4>Wooden Side</h4>
            <div className="price">Uzs 200.000</div>
          </div>

          <div className="product-card">
            <div className="badge">Sofa</div>
            <button className="cart">🛒</button>
            <img alt="" className="product-img sofa" />
            <h4>Upholstery Sotka</h4>
            <div className="price">Uzs 700.000</div>
          </div>

          <div className="product-card">
            <div className="badge">Bed</div>
            <button className="cart">🛒</button>
            <img alt="" className="product-img bed" />
            <h4>Headboard</h4>
            <div className="price">Uzs 900.000</div>
          </div>
        </div>
      </div>
    </section>
  );
}
