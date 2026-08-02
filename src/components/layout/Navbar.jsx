import React, { useState } from "react";
import { Link } from "react-router-dom"; // Links gereksiz olduğu için sildim

const Navbar = ({ onOpenLogin, cartCount }) => {
  // 1. Buraya cartCount ekledik
  const [isOpen, setIsOpen] = useState(false);
  const [openSections, setOpenSections] = useState({});

  const toggle = (label) => {
    setOpenSections((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const dropdownItems = {
    Rewards: ["Kampanyalar", "E-Gift", "Öğrenci Kulübü", "Gelen Kutusu"],
    "Sosyal Sorumluluk": ["Community Store", "Projeler", "Yıldız Bağışı"],
  };

  const links = [
    { name: "Rewards", hasDropdown: true },
    { name: "Menü", hasDropdown: false, path: "/menu" }, // Menüye yol ekledik
    { name: "Kurumsal", hasDropdown: false },
    { name: "Sosyal Sorumluluk", hasDropdown: true },
    { name: "Kariyer", hasDropdown: false },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-[100] w-full border-b border-gray-100">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-4 md:px-10 h-24">
        {/* SOL TARAF: LOGO & LİNKLER */}
        <div className="flex items-center gap-8 h-full">
          <Link to="/">
            <img
              src="https://upload.wikimedia.org/wikipedia/en/d/d3/Starbucks_Corporation_Logo_2011.svg"
              className="w-12 h-12 cursor-pointer"
              alt="Starbucks"
            />
          </Link>

          <ul className="hidden lg:flex items-center gap-6 h-full font-bold tracking-widest text-[13px] uppercase">
            {links.map((link) => (
              <li key={link.name} className="h-full">
                <Link
                  to={link.path || "#"}
                  className="cursor-pointer hover:text-sb-green flex items-center gap-1 transition-colors h-full"
                >
                  {link.name}
                  {link.hasDropdown && (
                    <span className="text-[10px] opacity-70">▼</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* SAĞ TARAF: SEPET & BUTONLAR */}
        <div className="flex items-center gap-4">
          {/* 🛒 SEPET İKONU (Hem Mobil Hem Masaüstü İçin Görünür) */}
          <Link to="/cart" className="relative p-2 group">
            <svg
              className="w-8 h-8 text-gray-700 group-hover:text-sb-green transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            {/* Sepet Sayısı Baloncuğu */}
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-sb-green text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold border-2 border-white animate-bounce-short">
                {cartCount}
              </span>
            )}
          </Link>

          <div className="hidden lg:flex items-center gap-4 ml-2">
            <button
              onClick={onOpenLogin}
              className="border border-sb-green text-sb-green rounded-full px-5 py-1.5 font-bold text-sm cursor-pointer hover:bg-gray-50 transition-colors"
            >
              Giriş
            </button>
            <Link to="/register">
              <button className="bg-black text-white rounded-full px-5 py-1.5 font-bold text-sm cursor-pointer">
                Hemen Katıl
              </button>
            </Link>
          </div>

          {/* MOBİL MENÜ BUTONU */}
          <button
            onClick={() => setIsOpen(true)}
            className="lg:hidden p-2 text-gray-600 cursor-pointer"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* MOBİL DRAWER */}
      <div
        className={`fixed inset-0 z-[200] ${isOpen ? "visible" : "invisible"}`}
      >
        <div
          className={`absolute inset-0 bg-black/60 transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setIsOpen(false)}
        />

        <aside
          className={`absolute right-0 top-0 h-screen w-[85%] max-w-[400px] bg-white shadow-2xl transition-transform duration-300 ease-in-out transform ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex justify-between items-center p-6 h-24 border-b border-gray-100">
            <img
              src="https://upload.wikimedia.org/wikipedia/en/d/d3/Starbucks_Corporation_Logo_2011.svg"
              className="w-12 h-12"
              alt="Starbucks Logo"
            />
            <button
              onClick={() => setIsOpen(false)}
              className="text-sb-green cursor-pointer p-2 hover:bg-gray-50 rounded-full transition-colors"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="p-8 flex flex-col h-[calc(100vh-96px)] justify-between overflow-y-auto">
            {/* Link Grubu */}
            <nav className="flex flex-col gap-2">
              {/* Rewards Dropdown */}
              <div>
                <div
                  onClick={() => toggle("Rewards")}
                  className="flex justify-between items-center font-bold text-[20px] text-black cursor-pointer hover:text-sb-green transition-colors py-3"
                >
                  Rewards
                  <span
                    className="text-xs opacity-50 transition-transform duration-300"
                    style={{
                      display: "inline-block",
                      transform: openSections["Rewards"]
                        ? "rotate(180deg)"
                        : "rotate(0deg)",
                    }}
                  >
                    ▼
                  </span>
                </div>
                <div
                  className="overflow-hidden transition-all duration-300 ease-in-out"
                  style={{
                    maxHeight: openSections["Rewards"]
                      ? `${dropdownItems["Rewards"].length * 52}px`
                      : "0px",
                    opacity: openSections["Rewards"] ? 1 : 0,
                  }}
                >
                  <div className="flex flex-col gap-4 pb-4 pl-2">
                    {dropdownItems["Rewards"].map((item) => (
                      <div
                        key={item}
                        className="text-[17px] text-gray-400 cursor-pointer hover:text-sb-green transition-colors"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Menü */}
              <div className="font-bold text-[20px] text-black cursor-pointer hover:text-sb-green transition-colors py-3">
                Menü
              </div>

              {/* Kurumsal */}
              <div className="font-bold text-[20px] text-black cursor-pointer hover:text-sb-green transition-colors py-3">
                Kurumsal
              </div>

              {/* Sosyal Sorumluluk Dropdown */}
              <div>
                <div
                  onClick={() => toggle("Sosyal Sorumluluk")}
                  className="flex justify-between items-center font-bold text-[20px] text-black cursor-pointer hover:text-sb-green transition-colors py-3"
                >
                  Sosyal Sorumluluk
                  <span
                    className="text-xs opacity-50 transition-transform duration-300"
                    style={{
                      display: "inline-block",
                      transform: openSections["Sosyal Sorumluluk"]
                        ? "rotate(180deg)"
                        : "rotate(0deg)",
                    }}
                  >
                    ▼
                  </span>
                </div>
                <div
                  className="overflow-hidden transition-all duration-300 ease-in-out"
                  style={{
                    maxHeight: openSections["Sosyal Sorumluluk"]
                      ? `${dropdownItems["Sosyal Sorumluluk"].length * 52}px`
                      : "0px",
                    opacity: openSections["Sosyal Sorumluluk"] ? 1 : 0,
                  }}
                >
                  <div className="flex flex-col gap-4 pb-4 pl-2">
                    {dropdownItems["Sosyal Sorumluluk"].map((item) => (
                      <div
                        key={item}
                        className="text-[17px] text-gray-400 cursor-pointer hover:text-sb-green transition-colors"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Kariyer */}
              <div className="font-bold text-[20px] text-black cursor-pointer hover:text-sb-green transition-colors py-3">
                Kariyer
              </div>

              <hr className="border-gray-100 mt-2" />
            </nav>

            {/* ALT BUTONLAR */}
            <div className="flex flex-col gap-4 pb-4">
              <div className="flex gap-4">
                <Link to="/login" className="flex-1">
                  <button className="w-full border-2 border-sb-green text-sb-green rounded-full py-3 font-bold text-[15px]">
                    Giriş
                  </button>
                </Link>
                <Link to="/register" className="flex-1">
                  <button className="w-full bg-black text-white rounded-full py-3 font-bold text-[15px]">
                    Hemen Katıl
                  </button>
                </Link>
              </div>
              <button className="w-full bg-sb-green text-white rounded-full py-4 font-bold text-[15px] flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 transition-transform">
                Alışverişe Başla <span className="text-xl">→</span>
              </button>
              <button className="w-full border-2 border-sb-green text-sb-green rounded-full py-3 font-bold text-[15px] flex items-center justify-center gap-2 cursor-pointer hover:bg-sb-green/5 transition-all">
                <span className="text-xl">📍</span> Mağazalarımız
              </button>
            </div>
          </div>
        </aside>
      </div>
    </header>
  );
};

export default Navbar;
