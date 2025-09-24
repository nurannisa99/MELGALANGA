import React from "react";
import promo from "../assets/promo.png";
import logo from "../assets/logo.png"; // logo kecil di flyer
import sp from "../assets/sp.png"; // logo shopee custom
import jahe from "../assets/jahe.png"; // gambar jahe sesuai desain

const Kontak = () => {
  return (
  <div className="bg-[#FFF4BF] min-h-screen pt-24 pb-16 px-6 md:px-20">
    <div className="max-w-5xl mx-auto text-center space-y-16">
      <img
              src={jahe}
              alt="Hiasan Jahe"
              className="absolute top-10 right-0 w-70 opacity-80 hidden md:block"
            />
      {/* === PROMO === */}
      <section>
        <h1 className="text-5xl md:text-6xl font-extrabold text-red-600 animate-bounce leading-snug">
          PROMO! <br /> PROMO! <br /> PROMO!
        </h1>

        {/* Flyer promo */}
        <div className="mt-8 flex justify-center">
          <img
            src={promo}
            alt="PCS"
            className="w-full max-w-md md:max-w-lg lg:max-w-xl object-contain rounded-xl shadow-lg"
          />
              </div>
        </section>

        {/* === PESAN SEKARANG === */}
        <section>
          <h2 className="text-3xl font-extrabold text-black mb-6">
            PESAN SEKARANG
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {/* WhatsApp */}
            <a
              href="https://wa.me/6282134073466"
              className="flex items-center gap-2 bg-[#E48243] text-white px-4 py-2 rounded-lg shadow hover:bg-green-500"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/124/124034.png"
                alt="WhatsApp"
                className="w-6 h-6"
              />
              Klik Di Sini
            </a>
            {/* Shopee */}
            <a
              href="https://id.shp.ee/miHsgap"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#E48243] text-white px-4 py-2 rounded-lg shadow hover:bg-orange-600"
            >
              <img src={sp} alt="Shopee" className="w-6 h-6" />
              melgalangamarshmallow
            </a>
            {/* Email */}
<a
  href="mailto:marhsmallowmelgalanga@gmail.com"
  className="flex items-center gap-2 bg-[#E48243] text-white px-4 py-2 rounded-lg shadow hover:bg-red-700"
>
  <img
    src="https://cdn-icons-png.flaticon.com/512/732/732200.png"
    alt="Email"
    className="w-6 h-6"
  />
  melgalangamarshmallow@gmail.com
</a>

          </div>
        </section>

        {/* === INFO TERBARU === */}
        <section>
          <h2 className="text-3xl font-extrabold text-black mb-6">
            DAPATKAN INFO TERBARU
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/melgalanga?utm_source=qr&igsh=MTJvbGZlNDY4cHdzcQ=="
              className="flex items-center gap-2 bg-[#E48243] text-white px-4 py-2 rounded-lg shadow hover:bg-pink-600"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/174/174855.png"
                alt="Instagram"
                className="w-6 h-6"
              />
              @melgalanga
            </a>
            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@marshmallowmelgalanga?_t=ZS-8xyyStVsxmc&_r=1"
              className="flex items-center gap-2 bg-[#E48243] text-white px-4 py-2 rounded-lg shadow hover:bg-gray-800"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/3046/3046122.png"
                alt="TikTok"
                className="w-6 h-6"
              />
              @marshmallowmelgalanga
            </a>
            {/* YouTube */}
            <a
              href="https://youtube.com/@marshmallowmelgalanga?si=4f5A9yHSzAdQsBTB"
              className="flex items-center gap-2 bg-[#E48243] text-white px-4 py-2 rounded-lg shadow hover:bg-red-700"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png"
                alt="YouTube"
                className="w-6 h-6"
              />
              @MarshmallowMELGALANGA
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Kontak;
