import React from "react";
import { FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-blue-500 text-white py-14">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-10">

        {/* LEFT SIDE */}
        <div className="max-w-sm">
          {/* Logo */}
          <h2 className="text-2xl font-bold">RoboxUI</h2>

          {/* Company Detail */}
          <p className="mt-4 text-blue-100 text-sm leading-relaxed">
            Build modern SaaS websites faster using clean and reusable UI
            components. Designed for startups and developers.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6 text-lg">
            <FaFacebookF className="cursor-pointer hover:opacity-80" />
            <FaTwitter className="cursor-pointer hover:opacity-80" />
            <FaYoutube className="cursor-pointer hover:opacity-80" />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="grid grid-cols-2 gap-10">

          {/* Help Menu */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Help Menu</h3>
            <ul className="space-y-2 text-blue-100">
              <li><a href="#" className="hover:text-white">About</a></li>
              <li><a href="#" className="hover:text-white">Features</a></li>
              <li><a href="#" className="hover:text-white">Works</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
            </ul>
          </div>

          {/* Support / Legal */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-blue-100">
              <li><a href="#" className="hover:text-white">Contact</a></li>
              <li><a href="#" className="hover:text-white">Help & Support</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className="text-center mt-10 text-sm text-blue-100 border-t border-blue-400 pt-6">
        © 2026 RoboxUI. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;