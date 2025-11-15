import React from "react";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 px-6 md:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Tutorin</h2>
          <p className="text-gray-300">
            Platform belajar modern dengan akses tak terbatas ke berbagai sumber pendidikan.
          </p>

          {/* SOCIALS */}
          <div className="flex gap-4 mt-5">
            <a className="w-9 h-9 rounded-full bg-white/10 flex justify-center items-center hover:bg-white/20">
              <FaFacebookF size={18} />
            </a>
            <a className="w-9 h-9 rounded-full bg-white/10 flex justify-center items-center hover:bg-white/20">
              <FaLinkedinIn size={18} />
            </a>
            <a className="w-9 h-9 rounded-full bg-white/10 flex justify-center items-center hover:bg-white/20">
              <FaInstagram size={18} />
            </a>
            <a className="w-9 h-9 rounded-full bg-white/10 flex justify-center items-center hover:bg-white/20">
              <FaYoutube size={18} />
            </a>
          </div>
        </div>

        {/* MENU 1 */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Menu</h3>
          <ul className="flex flex-col gap-2 text-gray-300">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Courses</a></li>
            <li><a href="#" className="hover:text-white">Services</a></li>
            <li><a href="#" className="hover:text-white">About Us</a></li>
          </ul>
        </div>

        {/* MENU 2 */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Support</h3>
          <ul className="flex flex-col gap-2 text-gray-300">
            <li><a href="#" className="hover:text-white">Help Center</a></li>
            <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Contact</h3>
          <ul className="flex flex-col gap-2 text-gray-300">
            <li>Email: support@tutorin.com</li>
            <li>Phone: +62 812-3456-7890</li>
            <li>Location: Tangerang, Indonesia</li>
          </ul>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="text-center text-gray-400 mt-10 border-t border-white/10 pt-6">
        © {new Date().getFullYear()} Tutorin — All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
