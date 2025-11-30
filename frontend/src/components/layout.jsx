import React from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import TopBar from "./TopBar";
import Footer from "./Footer";
import { useCart } from "../context/CartContext";
import CartModal from "./CartModal";

const Layout = ({ children }) => {
  const { showCart } = useCart();

  return (
    <div className="layout-container">
      <TopBar />
      <Navbar />
      

      {showCart && <CartModal />}

      <main className="layout-content">{children}</main>

      <Footer />
    </div>
  );
};

export default Layout;


