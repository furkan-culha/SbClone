import React, { useState } from "react";
import { Link } from "react-router-dom";
import loginBg from "../../assets/login-bg.png";

const LoginForm = ({ showImage = false }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div
      className={`flex w-full max-w-4xl bg-white rounded-2xl overflow-hidden ${showImage ? "flex-row" : "flex-col p-6"}`}
    >
      {/* FORM SECTION */}
      <div
        className={`flex-1 flex flex-col items-center justify-center p-8 md:p-12 ${showImage ? "w-1/2" : "w-full"}`}
      >
        {/* Starbucks Logo */}
        <div className="mb-6">
          <img
            src="https://upload.wikimedia.org/wikipedia/en/d/d3/Starbucks_Corporation_Logo_2011.svg"
            alt="Starbucks"
            className="w-24 h-24"
          />
        </div>

        {/* Title */}
        <h2 className="text-3xl font-black text-sb-green mb-2">Giriş Yap</h2>
        <p className="text-gray-600 font-bold text-center mb-8 max-w-[280px]">
          Hesabına giriş yapmak için lütfen bilgilerini gir.
        </p>

        {/* Form Inputs */}
        <form className="w-full space-y-4 max-w-sm">
          <div>
            <label className="block text-sb-gold font-bold text-sm mb-1 ml-1">
              Giriş Bilgileri
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="+90"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sb-green/20 focus:border-sb-green transition-all"
                defaultValue="+90"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                📞
              </span>
            </div>
            <p className="text-[11px] text-gray-500 mt-1 ml-1">
              (Örnek: (500) 123 45 67)
            </p>
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Şifre"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sb-green/20 focus:border-sb-green transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
            >
              {showPassword ? "👁️" : "👁️‍🗨️"}
            </button>
          </div>

          <div className="text-left">
            <button
              type="button"
              className="text-sb-green font-bold text-sm hover:underline cursor-pointer"
            >
              Şifremi Unuttum!
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-sb-light-green text-sb-green font-black py-4 rounded-full mt-6 transition-all hover:bg-sb-green hover:text-white cursor-pointer"
          >
            Giriş Yap
          </button>
        </form>

        <div className="mt-12 text-center text-sm">
          <span className="text-gray-600 font-bold">Hesabın yok mu? </span>
          <Link
            to="/register"
            className="text-sb-green font-black hover:underline"
          >
            Hemen aramıza katıl!
          </Link>
        </div>
      </div>

      {/* IMAGE SECTION (Full side for desktop/modal) */}
      {showImage && (
        <div className="hidden md:block w-1/2 relative bg-sb-green">
          <img
            src={loginBg}
            alt="Starbucks Coffee"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Overlay to match the green vibe if needed */}
          <div className="absolute inset-0 bg-sb-green/10 mix-blend-multiply" />
        </div>
      )}
    </div>
  );
};

export default LoginForm;
