import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Layout Bileşenleri
import Navbar from "./components/layout/Navbar";
import Hero from "./components/layout/Hero";
import Categories from "./components/layout/Categories";
import Footer from "./components/layout/Footer";
import BottomNav from "./components/layout/BottomNav";

// Modal & Auth
import LoginModal from "./components/ui/LoginModal";

// Product & Pages
import ProductList from "./components/layout/ProductList";
import MenuPage from "./pages/MenuPage";
import CartPage from "./pages/CartPage";
import RegisterPage from "./pages/auth/RegisterPage";
import LoginPage from "./pages/auth/LoginPage";
import ProductDetailPage from "./pages/ProductDetailPage"; // NEW
import CheckoutPage from "./pages/CheckoutPage";

const App = () => {
  // 1. STATE TANIMLAMALARI
  const [activeTab, setActiveTab] = useState("icecekler");
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // SEPET STATE'İ (Eksik olan kısım buydu)
  const [cartItems, setCartItems] = useState([]);

  // 2. SEPETE EKLEME FONKSİYONU
  const addToCart = (product) => {
    const newItem = { ...product, cartId: Date.now() };
    setCartItems((prev) => [...prev, newItem]);
  };
  const clearCart = () => {
    setCartItems([]); // Bu bir nevi "CLEAR_CART" action'ıdır.
  };
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">
        {/* Navbar'a sepet sayısını gönderiyoruz */}
        <Navbar
          onOpenLogin={() => setIsLoginModalOpen(true)}
          cartCount={cartItems.length}
        />

        <Routes>
          {/* ANA SAYFA */}
          <Route
            path="/"
            element={
              <main className="flex-grow">
                <Hero />
                <Categories activeTab={activeTab} setActiveTab={setActiveTab} />
                {/* ProductList'e addToCart fonksiyonunu prop olarak geçiyoruz */}
                <ProductList activeTab={activeTab} addToCart={addToCart} />
              </main>
            }
          />

          {/* MENÜ SAYFASI */}
          <Route path="/menu" element={<MenuPage />} />

          {/* SEPET SAYFASI (Verileri buraya paslıyoruz) */}
          <Route
            path="/cart"
            element={
              <CartPage cartItems={cartItems} setCartItems={setCartItems} />
            }
          />

          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/product/:id"
            element={<ProductDetailPage addToCart={addToCart} />}
          />
          <Route
            path="/checkout"
            element={
              <CheckoutPage cartItems={cartItems} clearCart={clearCart} />
            }
          />
        </Routes>

        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
        />

        <Footer />
        {/* BottomNav'a da sepet sayısını veriyoruz (Mobilde gözüksün diye) */}
        <BottomNav cartCount={cartItems.length} />
      </div>
    </Router>
  );
};

export default App;
