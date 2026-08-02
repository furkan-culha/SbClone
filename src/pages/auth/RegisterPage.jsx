import React, { useState } from "react";

const RegisterPage = () => {
  const [form, setForm] = useState({
    ad: "",
    soyad: "",
    telefon: "+90",
    email: "",
    sifre: "",
    sifreTekrar: "",
    davetKodu: "",
    kvkk: false,
    sozlesme: false,
    tercih: false,
    sms: false,
    eposta: false,
  });

  const [showSifre, setShowSifre] = useState(false);
  const [showSifreTekrar, setShowSifreTekrar] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };
  const sifreKurallari = [
    {
      label: "Uzunluğu 12 ile 25 karakter arasında olan",
      check: form.sifre.length >= 12 && form.sifre.length <= 25,
    },
    { label: "En az bir sayı", check: /\d/.test(form.sifre) },
    { label: "En az bir büyük harf", check: /[A-Z]/.test(form.sifre) },
    { label: "En az bir küçük harf", check: /[a-z]/.test(form.sifre) },
    {
      label: "En az bir özel karakter veya sembol",
      check: /[^a-zA-Z0-9]/.test(form.sifre),
    },
  ];
   const canSubmit = form.kvkk && form.sozlesme;
  const inputClass =
    "w-full p-4 border border-gray-300 rounded-xl outline-none focus:border-[#006241] transition-colors text-sm";

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Başlık */}
      <div className=" flex  flex-col text-center pt-16 pb-12 gap-5">
        <h1 className="text-4xl font-bold text-sb-green">Kayıt Ol</h1>
        <p className="text-lg font-medium text-gray-800">
          Seni aramızda görmeyi çok isteriz!
        </p>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="flex flex-col gap-10">
          {/* Kişisel Bilgiler */}
          <section>
            <h3 className="text-sb-gold font-bold text-sm mb-4 uppercase tracking-widest">
              Kişisel Bilgiler
            </h3>
            <div className="flex flex-col gap-4">
              <input
                name="ad"
                value={form.ad}
                onChange={handleChange}
                type="text"
                placeholder="Ad"
                className={inputClass}
              />
              <input
                name="soyad"
                value={form.soyad}
                onChange={handleChange}
                type="text"
                placeholder="Soyad"
                className={inputClass}
              />
            </div>
          </section>

          {/* Güvenlik */}
          <section>
            <h3 className="text-sb-gold font-bold text-sm mb-4 uppercase tracking-widest">
              Güvenlik
            </h3>
            <div className="flex flex-col gap-4">
              <div className="relative">
                <input
                  name="telefon"
                  value={form.telefon}
                  onChange={handleChange}
                  type="text"
                  className={inputClass + " pr-12"}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                  📞
                </span>
              </div>
              <div className="relative">
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="E-posta Adresi"
                  className={inputClass + " pr-12"}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                  ✉️
                </span>
              </div>
            </div>
          </section>

          {/* Şifre */}
          <section>
            <h3 className="text-sb-gold  font-bold text-sm mb-4 uppercase tracking-widest">
              Şifre
            </h3>
            <div className="flex flex-col gap-4">
              <div className="relative">
                <input
                  name="sifre"
                  value={form.sifre}
                  onChange={handleChange}
                  type={showSifre ? "text" : "password"}
                  placeholder="Şifre"
                  className={inputClass + " pr-12"}
                />
                <button
                  type="button"
                  onClick={() => setShowSifre((p) => !p)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"
                >
                  {showSifre ? "🙈" : "👁️"}
                </button>
              </div>
              <div className="relative">
                <input
                  name="sifreTekrar"
                  value={form.sifreTekrar}
                  onChange={handleChange}
                  type={showSifreTekrar ? "text" : "password"}
                  placeholder="Şifre tekrar"
                  className={inputClass + " pr-12"}
                />
                <button
                  type="button"
                  onClick={() => setShowSifreTekrar((p) => !p)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"
                >
                  {showSifreTekrar ? "🙈" : "👁️"}
                </button>
              </div>
              {/* Şifre Kuralları */}
              <div className="flex flex-col gap-2 mt-1">
                {sifreKurallari.map((k) => (
                  <p
                    key={k.label}
                    className={`text-[13px] font-medium flex items-center gap-2 ${k.check ? "text-sb-green" : "text-red-500"}`}
                  >
                    <span>{k.check ? "✓" : "✕"}</span> {k.label}
                  </p>
                ))}
              </div>
            </div>
          </section>
          {/* Davet Kodu */}
          <section>
            <h3 className="text-sb-gold font-bold text-sm mb-4 uppercase tracking-widest">
              Yıldızlı Davet Kodu (Varsa)
            </h3>
            <input
              name="davetKodu"
              value={form.davetKodu}
              onChange={handleChange}
              type="text"
              placeholder="Kod"
              className={inputClass}
            />
          </section>
          {/* KVKK */}
          <section>
            <h3 className="text-sb-green font-bold text-sm mb-4 uppercase tracking-widest">
              Kişisel Veri Aydınlatma Metni
            </h3>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="kvkk"
                checked={form.kvkk}
                onChange={handleChange}
                className="w-5 h-5 mt-0.5 accent-sb-green"
              />
              <span className="text-sm text-gray-600">
                Lütfen{" "}
                <span className="text-sb-green font-bold underline cursor-pointer">
                  Bilgilendirme Metni
                </span>
                'ni onaylayınız.
              </span>
            </label>
          </section>

          {/* Tercihler */}
          <section>
            <h3 className="font-bold text-sm mb-4 uppercase tracking-widest text-gray-800">
              Tercihler
            </h3>
            <div className="flex flex-col gap-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="tercih"
                  checked={form.tercih}
                  onChange={handleChange}
                  className="w-5 h-5 mt-0.5 accent-sb-green"
                />
                <span className="text-sm text-gray-600">
                  Kişisel verilerimin aşağıdaki tercihlerim doğrultusunda
                  reklam, promosyon, tanıtım vb. amaçlarla ticari elektronik
                  ileti gönderilmek üzere işlenmesini, bu amaçla kullanılmasını,
                  saklanmasını ve ticari elektronik ileti gönderilmesini,{" "}
                  <span className="text-sb-green underline cursor-pointer">
                    açıklanan kurallar çerçevesinde
                  </span>{" "}
                  kabul ediyorum.
                </span>
              </label>

              {form.tercih && (
                <div className="ml-8 flex flex-col gap-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="sms"
                      checked={form.sms}
                      onChange={handleChange}
                      className="w-5 h-5 accent-sb-green"
                    />
                    <span className="text-sm text-gray-600">
                      Evet, Starbucks'tan SMS almak istiyorum.
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="eposta"
                      checked={form.eposta}
                      onChange={handleChange}
                      className="w-5 h-5 accent-sb-green"
                    />
                    <span className="text-sm text-gray-600">
                      Evet, Starbucks'tan e-mail almak istiyorum.
                    </span>
                  </label>
                </div>
              )}
            </div>
          </section>

            {/* Alt Bilgi + Buton */}
            <section className="flex flex-col gap-4">
                <p className="text-xs text-gray-500 leading-relaxed">
                    Mağazalarımızda Starbucks Mobil Uygulaması, nakit veya kredi kartı ile alışveriş yapabilir, ürün ve hizmetlerimizden faydalanabilirsiniz.
                </p>
                <button disabled={!canSubmit} className={`w-full py-4 rounded-full font-bold text-sm tracking-widest uppercase transition-all ${canSubmit ? "bg-sb-green text-white hover:bg-[#004d33] active:scale-95 cursor-pointer " : "bg-[#d4e2d4] text-white cursor-not-allowed"}`}> Hemen Katıl</button>
            </section>
        </div>

        {/* Sağ Görsel */}
        <div className="hidden lg:block">
            <div className="sticky top-32 rounded-3xl overflow-hidden">
                  <img
              src="https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800"
              className="w-full h-[600px] object-cover"
              alt="Starbucks"
            />
            </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
