import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PRODUCTS } from "../mockData";

const modalConfig = {
  icecekler: {
    sections: [
      {
        title: "Boyut",
        type: "select",
        options: ["Tall", "Grande", "Venti"],
      },
      {
        title: "Süt Seçimi",
        type: "select",
        options: ["Tam Yağlı", "Yağsız", "Oat Milk", "Badem Sütü"],
      },
    ],
  },
  yiyecekler: {
    sections: [
      {
        title: "Adet",
        type: "counter",
        min: 1,
        max: 5,
      },
    ],
  },
  kahveKeyfi: {
    sections: [
      {
        title: "Paket Sayısı",
        type: "counter",
        min: 1,
        max: 10,
      },
    ],
  },
};

const ProductDetailPage = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [category, setCategory] = useState("");
  const [selections, setSelections] = useState({});
  const [counts, setCounts] = useState({});

  useEffect(() => {
    // Find product in mockData
    for (const cat in PRODUCTS) {
      const found = PRODUCTS[cat].find((p) => p.id === parseInt(id));
      if (found) {
        setProduct(found);
        setCategory(cat);
        break;
      }
    }
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 pb-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#006241]"></div>
      </div>
    );
  }

  const config = modalConfig[category] || modalConfig.icecekler;

  const handleSelect = (title, option) => {
    setSelections((prev) => ({ ...prev, [title]: option }));
  };

  const handleCount = (title, min, max, dir) => {
    setCounts((prev) => {
      const current = prev[title] || min;
      const next = current + dir;
      if (next < min || next > max) return prev;
      return { ...prev, [title]: next };
    });
  };

  const handleAddToCart = () => {
    const cartProduct = {
      ...product,
      selections,
      counts,
      category,
    };
    addToCart(cartProduct);
    // Optionally show a toast or redirect to cart
    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="container mx-auto px-6 max-w-5xl">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-[#006241] mb-8 font-bold transition-colors"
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
          Geri Dön
        </button>

        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Ürün Görseli */}
          <div className="w-full md:w-1/2">
            <div className="aspect-square rounded-3xl overflow-hidden bg-[#1E3932] shadow-xl">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Ürün Bilgileri */}
          <div className="w-full md:w-1/2">
            <h1 className="text-4xl font-black text-gray-900 mb-4">
              {product.name}
            </h1>
            <p className="text-2xl font-bold text-[#006241] mb-6">
              {product.price} TL
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="bg-gray-50 rounded-3xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">
                Özelleştir
              </h3>

              {/* Dinamik Seçenekler */}
              {config.sections.map((section) => (
                <div key={section.title} className="mb-8 last:mb-0">
                  <p className="font-bold text-base text-gray-800 mb-4 uppercase tracking-wider text-xs">
                    {section.title}
                  </p>

                  {/* Buton seçimi */}
                  {section.type === "select" && (
                    <div className="flex gap-3 flex-wrap">
                      {section.options.map((option) => (
                        <button
                          key={option}
                          onClick={() => handleSelect(section.title, option)}
                          className={`border-2 rounded-full px-6 py-3 text-sm font-bold transition-all ${
                            selections[section.title] === option
                              ? "border-[#006241] text-[#006241] bg-white shadow-md scale-105"
                              : "border-gray-200 text-gray-600 hover:border-[#006241] hover:text-[#006241] bg-white"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Sayaç */}
                  {section.type === "counter" && (
                    <div className="flex items-center gap-6">
                      <button
                        onClick={() =>
                          handleCount(
                            section.title,
                            section.min,
                            section.max,
                            -1,
                          )
                        }
                        className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center text-2xl font-bold text-gray-600 hover:border-[#006241] hover:text-[#006241] hover:bg-white transition-all shadow-sm"
                      >
                        −
                      </button>
                      <span className="text-2xl font-bold text-gray-900 w-8 text-center">
                        {counts[section.title] || section.min}
                      </span>
                      <button
                        onClick={() =>
                          handleCount(
                            section.title,
                            section.min,
                            section.max,
                            1,
                          )
                        }
                        className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center text-2xl font-bold text-gray-600 hover:border-[#006241] hover:text-[#006241] hover:bg-white transition-all shadow-sm"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              ))}

              <button
                onClick={handleAddToCart}
                className="w-full bg-[#006241] text-white font-black py-5 rounded-full hover:bg-[#004d33] transition-all active:scale-95 mt-10 text-xl shadow-lg hover:shadow-[#006241]/20"
              >
                Sepete Ekle
              </button>
            </div>
          </div>
        </div>

        {/* Detay Bilgileri */}
        <div className="mt-20 border-t pt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Ürün Hakkında
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-bold text-gray-800 mb-4">Besin Değerleri</h3>
              <p className="text-gray-600">
                Besin değerleri porsiyon başına hesaplanmıştır. Alerjen
                bilgileri için mağaza personeline danışabilirsiniz.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <div className="bg-gray-100 px-4 py-2 rounded-lg text-sm font-bold text-gray-700">
                  Kcal: 250
                </div>
                <div className="bg-gray-100 px-4 py-2 rounded-lg text-sm font-bold text-gray-700">
                  Şeker: 12g
                </div>
                <div className="bg-gray-100 px-4 py-2 rounded-lg text-sm font-bold text-gray-700">
                  Yağ: 5g
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 mb-4">Hazırlanış</h3>
              <p className="text-gray-600">
                En kaliteli kahve çekirdekleri ve taze süt ile ustalarımız
                tarafından sevgiyle hazırlanır.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
