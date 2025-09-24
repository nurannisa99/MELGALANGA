import React from "react";
import code from "../assets/code.png"; // QR Code legalitas
import jahe from "../assets/jahe.png"; // gambar jahe sesuai desain

const Informasi = () => {
  return (
    <div className="bg-[#FFF4BF] min-h-screen pt-24 pb-16 px-6 md:px-20 relative">
      {/* === Hiasan Gambar Jahe === */}
      <img
        src={jahe}
        alt="Hiasan Jahe"
        className="absolute top-10 right-0 w-70 opacity-80 hidden md:block"
      />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* === BENEFIT PRODUK === */}
        <section className="text-center">
          <h2 className="text-lg md:text-xl font-bold bg-[#F7C6A3] inline-block px-6 py-2 rounded-md mb-6">
            BENEFIT PRODUK
          </h2>
          <div className="flex flex-col md:flex-row md:items-start md:justify-between">
            {/* List Benefit */}
            <ul className="space-y-3 text-gray-800 text-base md:text-lg text-left mx-auto">
              <li>🌿 Jahe dan kencur yang dapat meningkatkan daya tahan tubuh</li>
              <li>💨 Mampu melegakan tenggorokan</li>
              <li>🔥 Memberikan sensasi hangat pada tenggorokan</li>
              <li>🍯 Madu yang bagus untuk kesehatan pencernaan</li>
              <li>🍬 Sebagai camilan rendah gula</li>
            </ul>
          </div>
        </section>

        {/* === KELEBIHAN PRODUK === */}
        <section className="text-center">
          <h2 className="text-xl md:text-2xl font-extrabold text-black mb-6">
            KELEBIHAN PRODUK
          </h2>

          <div className="bg-gradient-to-br from-[#FFD9B3] to-[#F7C6A3] border-2 border-[#F7C6A3] rounded-2xl p-8 max-w-3xl mx-auto shadow-lg transition-transform transform hover:scale-105">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-800 text-base md:text-lg text-left">
              <li className="flex items-center gap-3 bg-white/70 rounded-lg p-3 shadow-sm">
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-green-500 text-white font-bold">
                  ✔
                </span>
                <p>Terbuat dari 100% rempah alami</p>
              </li>
              <li className="flex items-center gap-3 bg-white/70 rounded-lg p-3 shadow-sm">
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-green-500 text-white font-bold">
                  ✔
                </span>
                <p>Tanpa tambahan pengawet kimia</p>
              </li>
              <li className="flex items-center gap-3 bg-white/70 rounded-lg p-3 shadow-sm">
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-green-500 text-white font-bold">
                  ✔
                </span>
                <p>Kandungan gula rendah</p>
              </li>
              <li className="flex items-center gap-3 bg-white/70 rounded-lg p-3 shadow-sm">
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-green-500 text-white font-bold">
                  ✔
                </span>
                <p>Proses pengolahan higienis</p>
              </li>
              <li className="flex items-center gap-3 bg-white/70 rounded-lg p-3 shadow-sm sm:col-span-2">
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-green-500 text-white font-bold">
                  ✔
                </span>
                <p>Dikemas secara praktis</p>
              </li>
            </ul>
          </div>
        </section>

        {/* === KANDUNGAN PRODUK === */}
        <section className="text-center">
          <h2 className="text-lg md:text-xl font-bold bg-[#F7C6A3] inline-block px-6 py-2 rounded-md mb-6">
            KANDUNGAN PADA PRODUK
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Card 1 */}
            <div className="bg-gradient-to-br from-[#FFD9B3] to-[#FFF4BF] rounded-xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300 border-l-4 border-green-500">
              <div className="w-14 h-14 mx-auto flex items-center justify-center bg-green-100 rounded-full text-3xl">
                🌿
              </div>
              <p className="text-lg font-semibold text-gray-800 mt-3">
                Bubuk jahe dan kencur
              </p>
              <p className="text-sm mt-1 text-gray-700">Diproses secara higienis</p>
            </div>

            {/* Card 2 */}
            <div className="bg-gradient-to-br from-[#FFF4BF] to-[#FFD9B3] rounded-xl p-6 text-center shadow-lg transform hover:-translate-y-2 transition duration-300 border-t-4 border-amber-500">
              <div className="w-14 h-14 mx-auto flex items-center justify-center bg-amber-100 rounded-full text-3xl">
                🍯
              </div>
              <p className="text-lg font-semibold text-gray-800 mt-3">
                Madu murni alami
              </p>
              <p className="text-sm mt-1 text-gray-700">
                Manis alami, baik untuk pencernaan
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-gradient-to-tr from-[#FFD9B3] to-[#FFE6CC] rounded-xl p-6 text-center shadow-lg transform hover:rotate-1 hover:scale-105 transition duration-300 border-r-4 border-red-400">
              <div className="w-14 h-14 mx-auto flex items-center justify-center bg-red-100 rounded-full text-3xl">
                🥩
              </div>
              <p className="text-lg font-semibold text-gray-800 mt-3">
                Gelatin sapi
              </p>
              <p className="text-sm mt-1 text-gray-700">Dengan kualitas unggul</p>
            </div>
          </div>
        </section>

        {/* === LEGALITAS MELGALANGA === */}
        <section className="text-center">
          <h2 className="text-xl md:text-2xl font-extrabold text-black mb-6">
            LEGALITAS MELGALANGA
          </h2>
          <div className="flex justify-center mb-4">
            <img
              src={code}
              alt="Legalitas Melgalanga QR"
              className="w-48 sm:w-56 md:w-64"
            />
          </div>
          <p className="font-semibold text-gray-800">
            SCAN BARCODE UNTUK MELIHAT LEGALITAS MELGALANGA
          </p>
        </section>
      </div>
    </div>
  );
};

export default Informasi;
