import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductSkeleton from "../product/ProductSkeleton";
import ProductModal from "../product/ProductModal";
import { PRODUCTS } from "../../mockData";

const ProductList = ({ activeTab, addToCart }) => {
  const navigate = useNavigate();
  const currentProducts = PRODUCTS[activeTab] || [];
  const scrollRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Kategori değişince yükleme simülasyonu
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [activeTab]);
  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
  };
  if (loading) return <ProductSkeleton />;
  return (
    <section className="bg-white pb-20">
      <div className="container mx-auto px-6 relative">
        {/* Sol Ok */}
        <button
          onClick={() => scroll(-1)}
          className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 shadow w-10 h-10 rounded-full items-center justify-center hover:bg-gray-50 transition"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* Ürün Listesi */}
        <div
          ref={scrollRef}
          className="flex gap-10 md:gap-16 overflow-x-auto pb-4 px-2 md:px-10"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {currentProducts.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                navigate(`/product/${item.id}`);
              }}
              className="group flex flex-col items-center cursor-pointer flex-shrink-0 w-36 md:w-52"
            >
              <div className="w-36 h-36 md:w-52 md:h-52 rounded-full overflow-hidden bg-[#1E3932] flex-shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-sm">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="mt-4 text-center font-bold text-gray-900 text-sm md:text-base leading-tight group-hover:text-[#006241] transition-colors">
                {item.name}
              </h3>
            </div>
          ))}
        </div>

        {/* Sağ Ok */}
        <button
          onClick={() => scroll(1)}
          className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 shadow w-10 h-10 rounded-full items-center justify-center hover:bg-gray-50 transition"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        {/* Tüm Ürünleri Gör */}
        <div className="flex justify-center mt-12">
          <button className="border-2 border-[#006241] text-[#006241] px-10 py-3 rounded-full font-bold text-lg hover:bg-[#006241]/5 transition-all active:scale-95">
            Tüm Ürünleri Gör
          </button>
        </div>
      </div>

      {/* --- MODAL BİLEŞENİ --- */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        activeTab={activeTab}
        addToCart={addToCart}
      />
    </section>
  );
};

export default ProductList;
