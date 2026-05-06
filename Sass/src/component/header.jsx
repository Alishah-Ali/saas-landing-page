import React, { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <div className="text-xl font-bold text-slate-900">
          Robox<span className="text-blue-500">UI</span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 text-slate-600 font-medium">
          <a href="#" className="relative overflow-hidden text-slate-600 transition-all duration-300 hover:text-blue-600 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full">
            Home
          </a>
          <a href="#" className="relative overflow-hidden text-slate-600 transition-all duration-300 hover:text-blue-600 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full">
            Features
          </a>
          <a href="#" className="relative overflow-hidden text-slate-600 transition-all duration-300 hover:text-blue-600 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full">
            Pricing
          </a>
          <a href="#" className="relative overflow-hidden text-slate-600 transition-all duration-300 hover:text-blue-600 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full">
            Blog
          </a>
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-slate-600 hover:text-slate-900">
            Sign In
          </button>
          <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-gray-800 transition">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-slate-700">
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/95 border-t border-slate-200 px-6 py-4 space-y-4 shadow-sm backdrop-blur-sm">
          <a href="#" className="block text-slate-700">Home</a>
          <a href="#" className="block text-slate-700">Features</a>
          <a href="#" className="block text-slate-700">Pricing</a>
          <a href="#" className="block text-slate-700">Blog</a>

          <button className="w-full bg-slate-900 text-white py-2 rounded-full hover:bg-slate-800 transition">
            Get Started
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;