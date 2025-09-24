import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import TentangKami from "./pages/TentangKami";
import Beranda from "./pages/Beranda"; // kalau ada halaman beranda
import Produk from "./pages/Produk";
import Informasi from "./pages/Informasi";
import Kontak from "./pages/Kontak";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Nav />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Beranda />} />
            <Route path="/tentang-kami" element={<TentangKami />} />
             <Route path="/produk" element={<Produk/>} />
             <Route path="/informasi" element={<Informasi/>} />
             <Route path="/kontak" element={<Kontak/>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
