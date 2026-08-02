import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CheckoutPage = ({ cartItems, clearCart }) => {
  const [isOrdered, setIsOrdered] = useState(false);
  const navigate = useNavigate();
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleOrder = (e) => {
    e.preventDefault();
    setIsOrdered(true);
    // 3 saniye sonra sepeti boşalt ve ana sayfaya dön
    setTimeout(() => {
      clearCart();
      navigate("/");
    }, 3000);
  };

  if (isOrdered) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white p-6 text-center">
        <div className="w-24 h-24 bg-sb-green rounded-full flex items-center justify-center mb-6 animate-bounce">
          <span className="text-white text-4xl">✓</span>
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-2">
          Siparişiniz Alındı!
        </h2>
        <p className="text-gray-600">
          Kahveniz hazırlanıyor, 3 saniye içinde ana sayfaya
          yönlendiriliyorsunuz...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f7f7] pt-28 pb-20">
      <div className="container mx-auto px-6 max-w-2xl">
        <h1 className="text-3xl font-black mb-8">Ödeme Bilgileri</h1>
        <form
          onSubmit={handleOrder}
          className="bg-white p-8 rounded-[32px] shadow-sm flex flex-col gap-6"
        >
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Ad"
              className="border-b-2 p-3 outline-none focus:border-sb-green"
              required
            />
            <input
              type="text"
              placeholder="Soyad"
              className="border-b-2 p-3 outline-none focus:border-sb-green"
              required
            />
          </div>
          <input
            type="text"
            placeholder="Kart Numarası (0000 0000 0000 0000)"
            className="border-b-2 p-3 outline-none focus:border-sb-green"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="AA/YY"
              className="border-b-2 p-3 outline-none focus:border-sb-green"
              required
            />
            <input
              type="text"
              placeholder="CVC"
              className="border-b-2 p-3 outline-none focus:border-sb-green"
              required
            />
          </div>
          <div className="mt-6 flex justify-between items-center border-t pt-6">
            <span className="text-xl font-bold">Toplam: {total} TL</span>
            <button
              type="submit"
              className="bg-sb-green text-white px-10 py-4 rounded-full font-black shadow-lg"
            >
              Siparişi Onayla
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
