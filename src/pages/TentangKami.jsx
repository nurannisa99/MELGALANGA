import React from "react";
import produk1 from "../assets/produk1.png";
import produk2 from "../assets/produk2.png";
import produk3 from "../assets/produk3.png";
import logo from "../assets/logo.png"; // logo Melgalanga


const TentangKami = () => {
  return (
    <div className="bg-[#FFF4BF] min-h-screen flex flex-col justify-between">
      
      {/* Konten Utama */}
      <section className="px-6 md:px-20 py-16">
        <div className="max-w-5xl mx-auto">
          {/* Judul */}
          <h1 className="text-3xl md:text-4xl font-extrabold text-center text-black mb-8">
            MELGALANGA MARSHMALLOW
          </h1>

          {/* Deskripsi + Logo */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <p className="text-justify text-gray-800 leading-relaxed md:text-lg">
              MELGALANGA Marshmallow merupakan inovasi marshmallow lembut
              berbahan dasar rempah pilihan, yakni jahe dan kencur juga disertai
              madu yang dapat melegakan tenggorokan dengan kehangatan rempah
              alami. Produk ini juga sebagai alternatif camilan sehat, bebas
              sukrosa, dan rendah indeks glikemik.
            </p>

            <div className="flex justify-center md:justify-end">
              <img
                src={logo}
                alt="Logo Melgalanga"
                className="w-48 sm:w-56 md:w-64"
              />
            </div>
          </div>

          {/* Gambar Produk */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="flex justify-center">
              <img
                src={produk1}
                alt="Produk Melgalanga 1"
                className="rounded-lg shadow-md w-full max-w-xs"
              />
            </div>
            <div className="flex justify-center">
              <img
                src={produk2}
                alt="Produk Melgalanga 2"
                className="rounded-lg shadow-md w-full max-w-xs"
              />
            </div>
            <div className="flex justify-center">
              <img
                src={produk3}
                alt="Produk Melgalanga 3"
                className="rounded-lg shadow-md w-full max-w-xs"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TentangKami;
