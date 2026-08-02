import React, { useState } from "react";
import { Link } from "react-router-dom";

const tabs = [
  {
    key: "icecekler",
    label: "İçecekler",
    subtitle: "Yepyeni içeceklerle tanışmak için harika bir gün!",
  },
  {
    key: "yiyecekler",
    label: "Yiyecekler",
    subtitle: "Lezzetli atıştırmalıklar ve taze sandviçler sizi bekliyor.",
  },
  {
    key: "kahveKeyfi",
    label: "Evde Kahve Keyfi",
    subtitle: "En sevdiğiniz Starbucks kahvelerini evinizde demleyin.",
  },
];

const Categories = ({ activeTab, setActiveTab }) => {
  const current = tabs.find((t) => t.key === activeTab);

  return (
    <section className="py-16 bg-white w-full relative z-[20]">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-between items-center mb-10 border-b border-gray-100 pb-6">
          <h2 className="text-2xl md:text-3xl font-black text-gray-900">
            Efsane Lezzetler
          </h2>

          <Link to="/menu">
            <button className="text-sb-green font-bold hover:bg-green-50 px-5 py-2 rounded-full transition-all cursor-pointer text-sm md:text-base">              Tüm ürünleri gör
            </button>
          </Link>
        </div>
        {/* Ana Başlık */}
        <h2 className="text-4xl md:text-5xl font-bold text-black mb-4 transition-all duration-300">
          {current.label}
        </h2>

        {/* Alt Başlık */}
        <p className="text-gray-600 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium">
          {current.subtitle}
        </p>

        {/* Tab Menü */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 border-b border-gray-100 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`text-lg md:text-xl font-bold pb-2 transition-all relative ${
                activeTab === tab.key
                  ? "text-sb-green]"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {tab.label}
              {activeTab === tab.key && (
                <div className="absolute bottom-0 left-0 w-full h-1 bg-sb-green rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
