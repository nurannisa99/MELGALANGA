import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png"; // ganti sesuai lokasi logo kamu

const Nav = () => {
  const [open, setOpen] = useState(false);

  const baseClass =
    "px-4 py-2 rounded-md font-bold transition-colors duration-200";
  const activeClass = "bg-[#F1C9A9] text-black"; // warna aktif
  const inactiveClass = "text-white hover:text-gray-200"; // warna normal

  return (
    <nav className="bg-[#D89056] sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <NavLink to="/" className="flex items-center space-x-2">
          <img src={logo} alt="Logo" className="h-14 w-auto" />
        </NavLink>

        {/* Menu Desktop */}
        <div className="hidden md:flex space-x-8 text-lg">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            BERANDA
          </NavLink>
          <NavLink
            to="/tentang-kami"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            TENTANG KAMI
          </NavLink>
          <NavLink
            to="/produk"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            PRODUK
          </NavLink>
          <NavLink
            to="/informasi"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            INFORMASI
          </NavLink>
          <NavLink
            to="/kontak"
            className={({ isActive }) =>
              `${baseClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            PROMO & KONTAK
          </NavLink>
        </div>

        {/* Mobile Button */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)} className="text-white">
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {open && (
        <div className="md:hidden bg-[#D89056] px-6 py-4 space-y-3 text-center">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `block ${baseClass} ${
                isActive ? activeClass : "text-white hover:text-gray-200"
              }`
            }
            onClick={() => setOpen(false)}
          >
            BERANDA
          </NavLink>
          <NavLink
            to="/tentang-kami"
            className={({ isActive }) =>
              `block ${baseClass} ${
                isActive ? activeClass : "text-white hover:text-gray-200"
              }`
            }
            onClick={() => setOpen(false)}
          >
            TENTANG KAMI
          </NavLink>
          <NavLink
            to="/produk"
            className={({ isActive }) =>
              `block ${baseClass} ${
                isActive ? activeClass : "text-white hover:text-gray-200"
              }`
            }
            onClick={() => setOpen(false)}
          >
            PRODUK
          </NavLink>
          <NavLink
            to="/informasi"
            className={({ isActive }) =>
              `block ${baseClass} ${
                isActive ? activeClass : "text-white hover:text-gray-200"
              }`
            }
            onClick={() => setOpen(false)}
          >
            INFORMASI
          </NavLink>
          <NavLink
            to="/kontak"
            className={({ isActive }) =>
              `block ${baseClass} ${
                isActive ? activeClass : "text-white hover:text-gray-200"
              }`
            }
            onClick={() => setOpen(false)}
          >
            KONTAK
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Nav;
