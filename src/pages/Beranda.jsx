import React from "react";
import { Link } from "react-router-dom";
import bg from "../assets/bg.png"; // background sesuai desain

const Beranda = () => {
  return (
    <div
      className="relative w-full h-screen bg-cover bg-center flex flex-col justify-between"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* Overlay agar teks lebih jelas */}
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 sm:px-12 h-full">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
          MELGALANGA
        </h1>
        <p className="mt-4 text-lg sm:text-xl md:text-2xl text-white font-medium drop-shadow-md">
          Legakan tenggorokan dengan <br className="hidden sm:block" />
          kehangatan alami
        </p>

        {/* Tombol */}
        <div className="mt-6 flex space-x-4">
          <Link
            to="/produk"
            className="bg-[#d68f53] text-white font-semibold px-5 py-2 sm:px-6 sm:py-3 rounded-md shadow hover:bg-[#b8733f] transition"
          >
            PRODUK
          </Link>
          <Link
            to="/informasi"
            className="bg-[#d68f53] text-white font-semibold px-5 py-2 sm:px-6 sm:py-3 rounded-md shadow hover:bg-[#b8733f] transition"
          >
            INFORMASI
          </Link>
        </div>
      </div>

      {/* Copyright
      <div className="relative z-10 bg-[#d68f53] w-full text-center py-3">
        <p className="text-sm font-semibold text-black">
          Copyright © {new Date().getFullYear()} Melgalanga Marshmallow. All
          rights reserved.
        </p>
      </div> */}
    </div>
  );
};

export default Beranda;
