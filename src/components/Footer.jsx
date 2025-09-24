import React from "react";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import logo from "../assets/logo.png";
import sp from "../assets/sp.png"; 
import em from "../assets/em.png";

const Footer = () => {
  const menuItems = [
    { name: "Beranda", link: "/" },
    { name: "Tentang Kami", link: "/tentang-kami" },
    { name: "Produk", link: "/produk" },
    { name: "Informasi", link: "/informasi" },
    { name: "Promo & Kontak", link: "/kontak" },
  ];

  const socialLinks = [
    {
      icon: <FaWhatsapp className="w-7 h-7 text-green-500" />,
      link: "https://wa.me/6282134073466",
    },
    {
      icon: <img src={em} alt="Email" className="w-7 h-7" />,
      link: "mailto:marhsmallowmelgalanga@gmail.com",
    },
    {
      icon: <FaInstagram className="w-7 h-7 text-pink-500" />,
      link: "https://www.instagram.com/melgalanga?utm_source=qr&igsh=MTJvbGZlNDY4cHdzcQ==",
    },
    {
      icon: <FaTiktok className="w-7 h-7 text-black" />,
      link: "https://www.tiktok.com/@marshmallowmelgalanga?_t=ZS-8xyyStVsxmc&_r=1",
    },
    {
      icon: <FaYoutube className="w-7 h-7 text-red-600" />,
      link: "https://youtube.com/@marshmallowmelgalanga?si=4f5A9yHSzAdQsBTB",
    },
    {
      icon: <img src={sp} alt="Shopee" className="w-7 h-7" />,
      link: "https://id.shp.ee/miHsgap",
    },
  ];

  return (
    <footer className="bg-[#d68f53] text-black w-full">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col lg:flex-row items-center justify-between gap-6">
        
       {/* Logo + Alamat */}
<div className="flex flex-row items-center gap-4 text-left">
  <img src={logo} alt="Logo" className="w-20 h-20" />
  <a
    href="https://www.google.com/maps/place/Kalipanggang+02%2F10,+Candirejo,+Tuntang,+Kab.+Semarang"
    target="_blank"
    rel="noopener noreferrer"
    className="text-xs sm:text-sm leading-relaxed hover:underline"
  >
    Kalipanggang 02/10, Candirejo,
    <br />
    Tuntang, Kab. Semarang
  </a>
</div>


        {/* Menu + Sosial Media */}
        <div className="flex flex-col items-center">
          <ul className="flex flex-wrap justify-center gap-2 sm:gap-4 lg:space-x-6 text-xs sm:text-sm md:text-base font-medium">
            {menuItems.map((item, index) => (
              <li
                key={index}
                className="flex items-center space-x-2 sm:space-x-4"
              >
                <Link
                  to={item.link}
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  className="hover:underline hover:font-semibold"
                >
                  {item.name}
                </Link>
                {index < menuItems.length - 1 && (
                  <span className="hidden sm:block border-r border-black h-4" />
                )}
              </li>
            ))}
          </ul>

          {/* Sosial Media */}
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform duration-200"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center py-3 text-xs sm:text-sm font-semibold border-t border-black">
        Copyright © {new Date().getFullYear()} Melgalanga Marshmallow. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;