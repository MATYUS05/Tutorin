import React, { useState } from "react";
import car1 from "./assets/car1.jpeg";
import car2 from "./assets/car2.jpg";
import car3 from "./assets/car3.jpeg";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { HiUserGroup, HiOutlineLink, HiOutlineUser } from "react-icons/hi";

const guruSiswaImg =
  "https://placehold.co/350x230/a9d1f7/224957?text=Guru+Siswa";
const kelompokImg = "https://placehold.co/350x230/d6e4f0/224957?text=Kelompok";
const siswaSmaImg = "https://placehold.co/300x470/b8d9f5/224957?text=Siswa+SMA";

function App() {
  const [open, setOpen] = useState(false);
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="pt-24 max-w-7xl mx-auto px-6 md:px-10" id="home">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50 h-16 flex items-center justify-between px-6">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-6 md:gap-10">
          <div className="text-xl md:text-2xl font-bold text-slate-800">
            Tutorin
          </div>

          {/* Desktop Menu */}
          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8">
            <li
              onClick={() => scrollToSection("home")}
              className="cursor-pointer font-medium text-gray-600 hover:text-teal-600"
            >
              Home
            </li>
            <li
              onClick={() => scrollToSection("courses")}
              className="cursor-pointer font-medium text-gray-600 hover:text-teal-600"
            >
              Courses
            </li>
            <li
              onClick={() => scrollToSection("services")}
              className="cursor-pointer font-medium text-gray-600 hover:text-teal-600"
            >
              Services
            </li>
            <li
              onClick={() => scrollToSection("about")}
              className="cursor-pointer font-medium text-gray-600 hover:text-teal-600"
            >
              About Us
            </li>
          </ul>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex gap-4">
          <button className="py-2 px-4 md:py-3 md:px-6 rounded-lg font-semibold bg-blue-100 text-slate-800 border border-blue-200">
            Sign In
          </button>
          <button className="py-2 px-4 md:py-3 md:px-6 rounded-lg font-semibold bg-teal-600 text-white shadow-lg shadow-teal-600/30">
            Get Started
          </button>
        </div>

        {/* HAMBURGER MENU */}
        <button
          className="md:hidden flex flex-col gap-[5px]"
          onClick={() => setOpen(true)}
        >
          <span className="w-6 h-[3px] bg-slate-800 rounded"></span>
          <span className="w-6 h-[3px] bg-slate-800 rounded"></span>
          <span className="w-6 h-[3px] bg-slate-800 rounded"></span>
        </button>

        {/* OVERLAY */}
        {open && (
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setOpen(false)}
          ></div>
        )}

        {/* MOBILE SLIDE MENU */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-white shadow-xl z-50 p-6 transform transition-transform duration-300 
            ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <button
            className="text-xl font-bold mb-6"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>

          <ul className="flex flex-col gap-6 text-lg">
            <li
              onClick={() => {
                scrollToSection("home");
                setOpen(false);
              }}
              className="cursor-pointer hover:text-teal-600"
            >
              Home
            </li>
            <li
              onClick={() => {
                scrollToSection("courses");
                setOpen(false);
              }}
              className="cursor-pointer hover:text-teal-600"
            >
              Courses
            </li>
            <li
              onClick={() => {
                scrollToSection("services");
                setOpen(false);
              }}
              className="cursor-pointer hover:text-teal-600"
            >
              Services
            </li>
            <li
              onClick={() => {
                scrollToSection("about");
                setOpen(false);
              }}
              className="cursor-pointer hover:text-teal-600"
            >
              About Us
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-3">
            <button className="py-3 w-full rounded-lg font-semibold bg-blue-100 text-slate-800 border border-blue-200">
              Sign In
            </button>
            <button className="py-3 w-full rounded-lg font-semibold bg-teal-600 text-white shadow-lg shadow-teal-600/30">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <main className="flex flex-col-reverse lg:flex-row items-center gap-12 py-6">
        {/* LEFT TEXT BLOCK */}
        <div className="flex-1 flex flex-col text-center lg:text-left">
          <h1 className="text-3xl md:text-5xl font-bold text-slate-800 leading-tight mb-5">
            Akses Tanpa Batas ke Berbagai Sumber Pendidikan
          </h1>

          <p className="text-base md:text-lg text-gray-600 mb-8">
            Belajar Tanpa Batas, Kapan Saja dan di Mana Saja - untuk Siswa,
            Guru, dan Pembelajar Seumur Hidup.
          </p>

          <div className="flex gap-4 justify-center lg:justify-start mb-10">
            <button className="py-2 px-4 md:py-3 md:px-6 rounded-lg font-semibold bg-blue-100 text-slate-800 border border-blue-200">
              Learn More
            </button>
            <button className="py-2 px-4 md:py-3 md:px-6 rounded-lg font-semibold bg-teal-600 text-white shadow-lg shadow-teal-600/30">
              Get Started
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 justify-center lg:justify-start mb-8">
            <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-md min-w-[120px]">
              <HiUserGroup size={24} className="text-teal-600" />
              <div>
                <strong className="text-xl md:text-2xl">140K</strong>
                <span className="block text-sm text-gray-600">
                  Pelajar Aktif
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-md min-w-[120px]">
              <HiOutlineLink size={24} className="text-teal-600" />
              <div>
                <strong className="text-xl md:text-2xl">3</strong>
                <span className="block text-sm text-gray-600">Layanan</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-md min-w-[120px]">
              <HiOutlineUser size={24} className="text-teal-600" />
              <div>
                <strong className="text-xl md:text-2xl">45K</strong>
                <span className="block text-sm text-gray-600">Guru</span>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 justify-center lg:justify-start">
            <a className="flex justify-center items-center w-9 h-9 rounded-full bg-blue-100 text-slate-800">
              <FaFacebookF />
            </a>
            <a className="flex justify-center items-center w-9 h-9 rounded-full bg-blue-100 text-slate-800">
              <FaLinkedinIn />
            </a>
            <a className="flex justify-center items-center w-9 h-9 rounded-full bg-blue-100 text-slate-800">
              <FaInstagram />
            </a>
            <a className="flex justify-center items-center w-9 h-9 rounded-full bg-blue-100 text-slate-800">
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE BLOCK — appears FIRST on HP/Tablet */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <div className="flex gap-4 md:gap-6">
            {/* Left Column Small Images */}
            <div className="flex flex-col gap-4 md:gap-6">
              <img
                src={car1}
                alt="Guru"
                className="w-[150px] h-[140px] md:w-[200px] md:h-[180px] rounded-2xl shadow-xl object-cover"
              />
              <img
                src={car3}
                alt="Kelompok"
                className="w-[150px] h-[140px] md:w-[200px] md:h-[180px] rounded-2xl shadow-xl object-cover"
              />
            </div>

            {/* Big Right Image */}
            <img
              src={car2}
              alt="Siswa SMA"
              className="w-[180px] h-[300px] md:w-[280px] md:h-[430px] rounded-2xl shadow-xl object-cover"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
