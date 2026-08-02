import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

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

const ProductModal = ({ product, isOpen, onClose, activeTab, addToCart }) => {
  const [selections, setSelections] = useState({});
  const [counts, setCounts] = useState({});
  const navigate = useNavigate();

  // Modal her açıldığında state'i sıfırla
  useEffect(() => {
    if (isOpen) {
      setSelections({});
      setCounts({});
    }
  }, [isOpen, product]);

  if (!isOpen || !product) return null;

  const config = modalConfig[activeTab] || modalConfig.icecekler;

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
      category: activeTab,
    };
    addToCart(cartProduct);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-end md:items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-t-3xl md:rounded-3xl w-full md:max-w-lg p-8 z-10 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
        >
          ✕
        </button>

        <img
          src={product.image}
          alt={product.name}
          className="w-36 h-36 rounded-full object-cover mx-auto mb-6 bg-[#1E3932]"
        />

        <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
          {product.name}
        </h2>

        <div className="text-center mb-6">
          <button
            onClick={() => {
              onClose();
              navigate(`/product/${product.id}`);
            }}
            className="text-[#006241] font-bold text-sm hover:underline"
          >
            Ürün Detaylarını Gör
          </button>
        </div>

        {/* Dinamik Seçenekler */}
        {config.sections.map((section) => (
          <div key={section.title} className="mb-6">
            <p className="font-bold text-sm text-gray-700 mb-3">
              {section.title}
            </p>

            {/* Buton seçimi */}
            {section.type === "select" && (
              <div className="flex gap-3 flex-wrap">
                {section.options.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleSelect(section.title, option)}
                    className={`border-2 rounded-full px-5 py-2 text-sm font-bold transition-all ${
                      selections[section.title] === option
                        ? "border-[#006241] text-[#006241] bg-[#006241]/5"
                        : "border-gray-200 text-gray-600 hover:border-[#006241] hover:text-[#006241]"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {/* Sayaç */}
            {section.type === "counter" && (
              <div className="flex items-center gap-5">
                <button
                  onClick={() =>
                    handleCount(section.title, section.min, section.max, -1)
                  }
                  className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-xl font-bold text-gray-600 hover:border-[#006241] hover:text-[#006241] transition-all"
                >
                  −
                </button>
                <span className="text-xl font-bold text-gray-900 w-6 text-center">
                  {counts[section.title] || section.min}
                </span>
                <button
                  onClick={() =>
                    handleCount(section.title, section.min, section.max, 1)
                  }
                  className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-xl font-bold text-gray-600 hover:border-[#006241] hover:text-[#006241] transition-all"
                >
                  +
                </button>
              </div>
            )}
          </div>
        ))}

        <button
          onClick={handleAddToCart}
          className="w-full bg-[#006241] text-white font-bold py-4 rounded-full hover:bg-[#004d33] transition-all active:scale-95 mt-2"
        >
          Sepete Ekle
        </button>
      </div>
    </div>
  );
};

export default ProductModal;
