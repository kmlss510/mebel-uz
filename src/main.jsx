import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./main.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import App from "./App.jsx";
import AboutUs from "./AboutUs.jsx";
import Products from "./Products.jsx";
import Contacts from "./Contacts.jsx";

import { CartProvider } from "./context/CartContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CartProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/app" element={<App />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </CartProvider>
  </StrictMode>
);
