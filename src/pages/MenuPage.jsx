import React, { useState } from 'react';

const categories = [
  {
    title: "İçecekler",
    subs: [
      { name: "Sıcak Kahveler", img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=300&h=300&fit=crop" },
      { name: "Soğuk Kahveler", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=300&fit=crop" },
      { name: "Frappuccino®", img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&h=300&fit=crop" },
      { name: "Çaylar", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=300&fit=crop" },
      { name: "Refreshers®", img: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=300&h=300&fit=crop" },
    ],
  },
  {
    title: "Yiyecekler",
    subs: [
      { name: "Fırın Ürünleri", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop" },
      { name: "Sandviçler", img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300&h=300&fit=crop" },
      { name: "Tatlılar", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&h=300&fit=crop" },
      { name: "Salatalar", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=300&fit=crop" },
    ],
  },
  {
    title: "Evde Kahve Keyfi",
    subs: [
      { name: "Paketli Kahveler", img: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=300&h=300&fit=crop" },
      { name: "Via® Instant", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop" },
      { name: "Aksesuar & Ekipman", img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&h=300&fit=crop" },
    ],
  },
];

const MenuPage = () => {
  const [activeItem, setActiveItem] = useState(null);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="container mx-auto px-6 flex flex-col md:flex-row gap-12">

        {/* SOL: Kategori Navigasyonu */}
        <aside className="md:w-1/4 sticky top-24 h-fit">
          <h2 className="text-xl font-bold mb-6 text-gray-900">Menü</h2>
          <div className="flex flex-col gap-6">
            {categories.map((cat) => (
              <div key={cat.title}>
                <h3 className="font-bold text-gray-400 text-xs uppercase tracking-widest mb-3">
                  {cat.title}
                </h3>
                <ul className="flex flex-col gap-2">
                  {cat.subs.map((sub) => (
                    <li
                      key={sub.name}
                      onClick={() => {
                        setActiveItem(sub.name);
                        scrollToSection(sub.name);
                      }}
                      className={`cursor-pointer font-medium transition-colors text-sm ${
                        activeItem === sub.name
                          ? 'text-[#006241] font-bold'
                          : 'text-gray-600 hover:text-[#006241]'
                      }`}
                    >
                      {sub.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>

        {/* SAĞ: Ürün Grupları */}
        <main className="md:w-3/4">
          <h1 className="text-3xl font-black mb-10 border-b pb-4 text-gray-900">Tüm Ürünler</h1>

          <div className="flex flex-col gap-16">
            {categories.map((cat) => (
              <section key={cat.title}>
                <h2 className="text-2xl font-bold mb-8 text-gray-900">{cat.title}</h2>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                  {cat.subs.map((sub) => (
                    <div
                      id={sub.name}
                      key={sub.name}
                      onClick={() => setActiveItem(sub.name)}
                      className="flex flex-col items-center group cursor-pointer"
                    >
                      <div className="w-32 h-32 md:w-44 md:h-44 rounded-full overflow-hidden bg-[#1E3932] shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                        <img
                          src={sub.img}
                          alt={sub.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="mt-4 font-bold text-center text-sm text-gray-900 group-hover:text-[#006241] transition-colors leading-tight">
                        {sub.name}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </main>

      </div>
    </div>
  );
};

export default MenuPage;