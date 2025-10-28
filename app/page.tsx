"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Leaf, Star } from "lucide-react";

export default function App() {
  
  return (
    <div className="bg-linear-to-b from-yellow-100 to-green-100 min-h-screen flex flex-col items-center text-gray-800 scroll-smooth">
      {/* ✅ Navbar Baru */}
      <nav className="w-full py-4 px-8 bg-white/80 backdrop-blur-md shadow-md fixed top-0 z-50 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <img src="logo-beras.png" alt="logo" className="w-8 h-8" />
          <h1 className="text-2xl font-bold text-green-700">BERAS PUNEL</h1>
        </div>
        <button
          // onClick={scrollToCTA}
          className="bg-green-600/90 hover:bg-green-700/90 text-white px-5 py-2 rounded-full font-semibold transition"
        >
          <a href="https://wa.me/6282332904617">Pesan Sekarang</a>
        </button>
      </nav>

      {/* Hero */}
      <section className="flex flex-col md:flex-row justify-center items-center w-full pt-28 px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center md:text-left max-w-lg"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-green-700 mb-4">
            Nasi Lebih Punel, Rasa Lebih Nikmat
          </h2>
          <p className="text-lg mb-6 text-gray-700">
            Hadirkan kehangatan keluarga di setiap suapan. <br />
            <span className="font-semibold text-green-800">
              BERAS PUNEL — alami, lembut, dan wangi.
            </span>
          </p>
          <button
            // onClick={scrollToCTA}
            className="bg-green-600/90 hover:bg-green-700/90 text-white px-6 py-3 rounded-full font-semibold flex items-center mx-auto md:mx-0 transition"
          >
            <ShoppingCart className="mr-2" />{" "}
            <a href="https://wa.me/6282332904617">Beli Sekarang</a>
          </button>
        </motion.div>

        <motion.img
          src="logo-beras-2.png"
          alt="beras pulen"
          className="w-80 md:w-[400px] rounded-3xl shadow-lg mt-10 md:mt-0 md:ml-12"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        />
      </section>

      {/* ✅ Fitur Keunggulan (tidak diubah) */}
      <section className="w-full py-20 bg-white mt-16 px-6 text-center">
        <h3 className="text-3xl font-bold text-green-700 mb-10">
          Kenapa Harus BERAS PUNEL?
        </h3>
        <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
          {[
            {
              icon: <Leaf className="w-10 h-10 text-green-600 mx-auto mb-4" />,
              title: "100% Alami",
              desc: "Tanpa bahan pengawet, langsung dari sawah pilihan.",
            },
            {
              icon: <Star className="w-10 h-10 text-yellow-500 mx-auto mb-4" />,
              title: "Punel & Wangi",
              desc: "Setiap butirnya lembut, harum, dan menggugah selera.",
            },
            {
              icon: (
                <ShoppingCart className="w-10 h-10 text-green-600 mx-auto mb-4" />
              ),
              title: "Harga Bersahabat",
              desc: "Kualitas premium dengan harga ramah di kantong.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-green-50 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition"
            >
              {item.icon}
              <h4 className="text-xl font-bold mb-2">{item.title}</h4>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ✅ CTA Baru */}
      <section
        id="pesan"
        className="relative text-center py-28 px-6 w-full bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1590080875831-5a5db77cf0a5?auto=format&fit=crop&w=1200&q=80')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-green-800/70 backdrop-blur-sm"></div>

        <div className="relative z-10 text-white max-w-2xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl font-extrabold mb-4"
          >
            Saatnya Beralih ke Beras Alami
            {/* <img src="logo-padi" width={10} height={10}/> */}
          </motion.h3>
          <p className="mb-6 text-lg text-green-50">
            Dapatkan cita rasa punel dan wangi alami setiap hari. Kirim ke rumah
            Anda — segar langsung dari sawah!
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="bg-yellow-300/90 text-green-800 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-yellow-300/90 transition"
          >
            <a href="https://wa.me/6282332904617">Pesan Sekarang</a>
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 bg-linear-to-b from-yellow-100 to-green-100 text-black font-bold text-md text-center w-full">
        <p>© 2025 BERAS PUNEL — Lembut, Punel, dan Alami</p>
      </footer>
    </div>
  );
}
