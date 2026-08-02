import { useState } from "react";

const navItems = [
  {
    id: "home",
    label: "Ana Sayfa",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
      </svg>
    ),
  },
  {
    id: "rewards",
    label: "Rewards",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    id: "order",
    label: "Sipariş",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M18.6 7c-.5-2.3-2.5-4-4.9-4H6C3.8 3 2 4.8 2 7v1h2V7c0-1.1.9-2 2-2h7.7c1.2 0 2.2.8 2.5 2H5c-1.7 0-3 1.3-3 3v7c0 1.7 1.3 3 3 3h14c1.7 0 3-1.3 3-3v-5c0-2.4-1.5-4.5-3.4-5zM20 18c0 .6-.4 1-1 1H5c-.6 0-1-.4-1-1v-7c0-.6.4-1 1-1h14c.6 0 1 .4 1 1v7zm-5-4c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2z" />
      </svg>
    ),
  },
  {
    id: "stores",
    label: "Mağazalar",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
      </svg>
    ),
  },
];
const BottomNav = () => {
  const [active, setActive] = useState("home");
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 z-[150] shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="flex justify-around items-center max-w-md mx-auto px-2">
        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className="relative flex flex-col items-center gap-1 py-3 px-5 cursor-pointer group"
            >
              {/* Aktif Arka Plan Pill */}
              {isActive && (
                <span className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-8 bg-[#006241]/10 rounded-full" />
              )}

              {/* İkon */}
              <span
                className={`relative z-10 transition-all duration-200 ${
                  isActive
                    ? "text-[#006241] scale-110"
                    : "text-gray-400 group-active:scale-90"
                }`}
              >
                {item.icon}
              </span>

              {/* Label */}
              <span
                className={`text-[10px] font-bold tracking-tight transition-colors duration-200 ${isActive ? "text-[#006241]" : "text-gray-400"}`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
