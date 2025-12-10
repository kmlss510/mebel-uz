import { NavLink } from "react-router-dom";
import { useCart } from "./context/CartContext";
import "./Navbar.css";

export default function Navbar() {
  const { count } = useCart();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <NavLink to="/app" className="logo">
          FURNITURE
        </NavLink>

        <div className="nav-menu">
          <NavLink to="/app" className="nav-link">Home</NavLink>
          <NavLink to="/aboutus" className="nav-link">About Us</NavLink>
          <NavLink to="/products" className="nav-link">Products</NavLink>

          <div className="cart-icon">
            {count > 0 && <span className="cart-badge">{count}</span>}
          </div>

          <NavLink to="/contacts" className="nav-button">
            Contact Us
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
