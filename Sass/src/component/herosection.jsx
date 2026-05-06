import React from "react";

const Hero = () => {
  return (
    <section className="relative w-full min-h-[80vh] bg-slate-50 overflow-hidden pt-24 md:pt-28 pb-8">

      {/* Background Blur Blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-sky-200 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-violet-200 rounded-full blur-3xl opacity-40"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start z-10">

        {/* LEFT CONTENT */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] bg-blue-600 text-white shadow-sm shadow-sky-100 mb-4">
            <span className="text-base">🚀</span>
            <span>Build faster with modern UI</span>
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-slate-950 leading-tight">
            Design & launch SaaS products with beautiful UI components
          </h1>

          <p className="text-slate-600 mt-6 text-lg">
            A fully responsive React + Tailwind system inspired by modern SaaS
            platforms. Build landing pages faster with reusable components.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-slate-800 transition">
              Get Started
            </button>

            <button className="border border-slate-300 px-6 py-3 rounded-full hover:bg-slate-100 transition">
              View Demo
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-10 text-sm text-slate-500">
            <div>
              <p className="text-slate-950 font-bold text-xl">15k+</p>
              Users
            </div>
            <div>
              <p className="text-slate-950 font-bold text-xl">120+</p>
              Components
            </div>
            <div>
              <p className="text-slate-950 font-bold text-xl">24/7</p>
              Support
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE / DASHBOARD MOCKUP */}
        <div className="relative flex justify-center">

          {/* Floating Card 1 */}
          <div className="absolute top-10 left-0 bg-white shadow-lg rounded-xl p-3 w-32 animate-bounce">
            <p className="text-xs text-gray-500">Revenue</p>
            <p className="font-bold text-green-500">+24%</p>
          </div>

          {/* Main Image Card */}
          <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-slate-200 w-full max-w-md">

            {/* Fake dashboard image */}
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
              alt="dashboard"
              className="w-full h-60 object-cover"
            />

            <div className="p-5">
              <h3 className="font-semibold text-lg">Analytics Dashboard</h3>
              <p className="text-gray-500 text-sm mt-1">
                Real-time insights for your SaaS product
              </p>

              <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                Open Dashboard
              </button>
            </div>
          </div>

          {/* Floating Card 2 */}
          <div className="absolute bottom-10 right-0 bg-white shadow-lg rounded-xl p-3 w-32">
            <p className="text-xs text-slate-500">Users</p>
            <p className="font-bold text-sky-600">12.4k</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;