import React from "react";
import produk2 from "../assets/produk2.png"; // Melgalanga Toples
import produk3 from "../assets/produk3.png"; // Melgalanga Ecer
import jahe from "../assets/jahe.png"; // gambar jahe sesuai desain

const Produk = () => {
  return (
    <div className="bg-[#FFF4BF] min-h-screen pt-24 pb-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">
         {/* === Hiasan Gambar Jahe === */}
              <img
                src={jahe}
                alt="Hiasan Jahe"
                className="absolute top-10 right-0 w-70 opacity-80 hidden md:block"
              />
        
        {/* Judul */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-black mb-12">
          PRODUK MELGALANGA
        </h1>

        {/* Produk */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md overflow-hidden text-center">
            <img
              src={produk2}
              alt="Melgalanga Toples"
              className="w-full h-64 object-cover"
            />
            <div className="py-3 bg-white">
              <p className="font-semibold text-gray-800">Melgalanga Toples 
                200 g</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden text-center">
            <img
              src={produk3}
              alt="Melgalanga Ecer"
              className="w-full h-64 object-cover"
            />
            <div className="py-3 bg-white">
              <p className="font-semibold text-gray-800">Melgalanga 
                Ecer 5 g</p>
            </div>
          </div>
        </div>

        {/* Tombol Deskripsi Produk */}
        <div className="flex justify-center mb-10">
          <span className="bg-[#B87333] text-white font-bold py-3 px-6 rounded-lg shadow-md text-lg">
            DESKRIPSI PRODUK
          </span>
        </div>

        {/* Deskripsi */}
        <div className="max-w-4xl mx-auto text-gray-800 space-y-5 text-justify md:text-lg leading-relaxed">
          <p>
            MELGALANGA Marshmallow adalah camilan lembut yang dirancang khusus
            untuk menjadi pelega tenggorokan alami. Dengan kadar gula yang
            rendah, produk ini aman dan nyaman dikonsumsi tanpa khawatir
            kelebihan gula. Keunggulan MELGALANGA terletak pada perpaduan bahan
            herbal pilihan, yaitu jahe gajah dan jahe emprit yang terkenal
            dengan sifat anti-inflamasi dan kehangatannya, kencur yang membantu
            meredakan iritasi tenggorokan.
          </p>
          <p>
            Sebagai pemanis tambahan, MELGALANGA menggunakan stevia, pemanis
            alami tanpa kalori, sehingga semakin sehat dan cocok untuk Anda yang
            memperhatikan asupan gula. Kombinasi istimewa ini menjadikan
            MELGALANGA tidak hanya lezat tetapi juga efektif membantu meredakan
            tenggorokan yang gatal, kering, atau terasa tidak nyaman.
          </p>
          <p>
            Nikmati kelembutan marshmallow dengan sentuhan herbal alami.
            MELGALANGA hadir sebagai solusi praktis dan nikmat untuk menjaga
            kenyamanan tenggorokan Anda setiap hari.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Produk;
