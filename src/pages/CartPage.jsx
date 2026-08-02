import React from "react";
import { Link } from "react-router-dom";

const CartPage = ({ cartItems, setCartItems }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const removeItem = (cartId) => {
    setCartItems(cartItems.filter((item) => item.cartId !== cartId));
  };

  return (
    <div className="min-h-screen bg-[#f7f7f7] pt-28 pb-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-3xl font-black mb-8 text-gray-900">Sepetim</h1>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm">
            <p className="text-xl text-gray-500 mb-8">
              Sepetin şu an boş. Bir kahveye ne dersin? ☕
            </p>
            <Link
              to="/"
              className="bg-sb-green text-white px-8 py-4 rounded-full font-bold"
            >
              Alışverişe Başla
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Ürün Listesi */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {cartItems.map((item) => (
                <div
                  key={item.cartId}
                  className="bg-white p-6 rounded-3xl flex items-center gap-6 shadow-sm"
                >
                  <img
                    src={item.image}
                    className="w-20 h-20 rounded-full object-cover"
                    alt={item.name}
                  />
                  <div className="flex-grow">
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <p className="text-sb-green font-black">{item.price} TL</p>
                  </div>
                  <button
                    onClick={() => removeItem(item.cartId)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    Kaldır
                  </button>
                </div>
              ))}
            </div>

            {/* Sipariş Özeti */}
            <div className="bg-white p-8 rounded-3xl shadow-sm h-fit sticky top-28">
              <h2 className="text-xl font-bold mb-6 border-b pb-4">
                Sipariş Özeti
              </h2>
              <div className="flex justify-between mb-4">
                <span className="text-gray-500">Ara Toplam</span>
                <span className="font-bold">{total} TL</span>
              </div>

              <div className="flex justify-between mb-8 text-xl">
                <span className="font-black">Toplam</span>
                <span className="font-black text-sb-green">{total} TL</span>
              </div>
              <Link to="/checkout" className="w-full block">
                <button className="w-full bg-sb-green text-white py-5 rounded-full font-black text-lg shadow-xl hover:bg-[#00754a] hover:scale-[1.02] transition-all active:scale-95 shadow-sb-green/20">
                  Ödemeye Geç
                </button>
              </Link>
              <p className="text-center text-[12px] text-gray-400 mt-6 leading-relaxed">
                "Ödemeye Geç" butonuna basarak Starbucks® dünyasının
                ayrıcalıklarına bir adım daha yaklaşın.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
