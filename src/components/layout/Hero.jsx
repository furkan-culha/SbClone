import React, { useState } from 'react';

const slides = [
  {
    bg: "#006241",
    tag: "YENİ SEZON",
    title: "STARBUCKS®\nİyiye İşaret",
    desc: "Community Store Starbucks®\nElden Elden mağazası hayata geçti.",
    emoji: "👋🤘👌",
    cupColor: "#d4edda",
    accent: "#CBA258",
  },
  {
    bg: "#1E3932",
    tag: "ÖZEL LEZZET",
    title: "STARBUCKS®\nYaz Koleksiyonu",
    desc: "Sınırlı süre için özel\nyaz içecekleri sizinle.",
    emoji: "🌿🍃✨",
    cupColor: "#a8d5b5",
    accent: "#fff",
  },
  {
    bg: "#CBA258",
    tag: "KAMPANYA",
    title: "STARBUCKS®\nRewards Fırsatı",
    desc: "Her alışverişte yıldız kazan,\nödüllerini kullan.",
    emoji: "⭐🎁🌟",
    cupColor: "#f5e6c8",
    accent: "#006241",
  },
];

const Cup = ({ color, accent }) => (
  <svg viewBox="0 0 200 300" className="w-[220px] md:w-[340px] drop-shadow-2xl" fill="none">
    <ellipse cx="100" cy="40" rx="70" ry="18" fill={color} opacity="0.9"/>
    <path d="M30 40 Q20 160 40 260 Q60 290 100 290 Q140 290 160 260 Q180 160 170 40Z" fill={color}/>
    <path d="M50 80 Q100 100 150 80" stroke={accent} strokeWidth="3" opacity="0.4"/>
    <path d="M45 120 Q100 145 155 120" stroke={accent} strokeWidth="2" opacity="0.3"/>
    <ellipse cx="100" cy="40" rx="70" ry="18" fill="white" opacity="0.15"/>
    {/* Logo daire */}
    <circle cx="100" cy="170" r="28" fill="white" opacity="0.2"/>
    <circle cx="100" cy="170" r="20" fill={accent} opacity="0.5"/>
    {/* Straw */}
    <rect x="115" y="5" width="8" height="60" rx="4" fill={accent} opacity="0.7"/>
    {/* Kapak */}
    <ellipse cx="100" cy="40" rx="70" ry="18" fill="white" opacity="0.08"/>
    <path d="M40 40 Q100 25 160 40" stroke="white" strokeWidth="2" opacity="0.3"/>
  </svg>
);

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  const slide = slides[current];

  return (
    <section
      className="relative w-full h-[500px] md:h-[600px] overflow-hidden transition-colors duration-700"
      style={{ backgroundColor: slide.bg }}
    >
      {/* İçerik */}
      <div className="container mx-auto px-6 h-full flex flex-col md:flex-row items-center justify-between text-white">
        
        {/* Sol: Yazılar */}
        <div className="max-w-xl text-center md:text-left z-10 mt-8 md:mt-0">
          <div className="flex gap-2 mb-4 justify-center md:justify-start opacity-80">
            <span className="text-3xl">{slide.emoji}</span>
          </div>

          <span
            className="inline-block text-xs font-bold tracking-[0.2em] uppercase mb-3 px-3 py-1 rounded-full border border-white/30 bg-white/10"
          >
            {slide.tag}
          </span>

          <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight leading-tight whitespace-pre-line">
            {slide.title}
          </h1>

          <p className="text-base md:text-lg font-medium mb-8 opacity-90 whitespace-pre-line">
            {slide.desc}
          </p>

          <button
            className="bg-white font-bold text-sm px-8 py-3 rounded-full transition-all hover:scale-105 active:scale-95"
            style={{ color: slide.bg }}
          >
            Keşfet →
          </button>
        </div>

        {/* Sağ: SVG Bardak */}
        <div className="relative flex-shrink-0 mt-6 md:mt-0 flex items-end justify-center h-full pb-8">
          <Cup color={slide.cupColor} accent={slide.accent} />
        </div>
      </div>

      {/* Sol Ok */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white p-3 rounded-full transition-all"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Sağ Ok */}
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white p-3 rounded-full transition-all"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all duration-300 ${
              i === current ? "w-6 h-3 bg-white" : "w-3 h-3 bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;