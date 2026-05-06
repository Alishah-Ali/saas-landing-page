import React from "react";

const Testimonials = () => {
  return (
    <section className="w-full py-8 bg-blue-600 overflow-hidden relative">
      <div className="relative max-w-7xl mx-auto px-6 z-10">

        {/* Heading */}
        <div className="text-center mb-8 px-4 sm:px-0">
          <p className="inline-block rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-sky-700 mb-4">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            What our users say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-blue-100 text-base md:text-lg">
            Trusted by developers and startups worldwide for building beautiful, functional products.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 items-start">

          {/* Testimonials Container - Left */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          <div className="group bg-white/10 backdrop-blur-sm p-6 rounded-[28px] border border-white/20 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl hover:bg-white/20 relative overflow-hidden">
            <div className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br from-white/10 to-blue-200/20 rounded-full blur-lg"></div>
            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
                alt="Ali Khan"
                className="w-12 h-12 rounded-full object-cover border-2 border-white/30"
              />
              <div>
                <h4 className="font-semibold text-white">Ali Khan</h4>
                <p className="text-sm text-blue-100">Full-stack Developer</p>
              </div>
            </div>
            <blockquote className="text-blue-50 italic text-sm">
              "This UI kit helped me build my SaaS landing page in just 2 days. Super clean and easy to use."
            </blockquote>
            <div className="flex text-yellow-300 mt-3">
              ★★★★★
            </div>
          </div>

          <div className="group bg-white/10 backdrop-blur-sm p-6 rounded-[28px] border border-white/20 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl hover:bg-white/20 relative overflow-hidden">
            <div className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br from-white/10 to-purple-200/20 rounded-full blur-lg"></div>
            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
                alt="Sara Ahmed"
                className="w-12 h-12 rounded-full object-cover border-2 border-white/30"
              />
              <div>
                <h4 className="font-semibold text-white">Sara Ahmed</h4>
                <p className="text-sm text-blue-100">UI/UX Designer</p>
              </div>
            </div>
            <blockquote className="text-blue-50 italic text-sm">
              "Perfect structure for React projects. Everything is reusable and well organized."
            </blockquote>
            <div className="flex text-yellow-300 mt-3">
              ★★★★★
            </div>
          </div>

            </div>

            <div className="flex justify-center mt-6 w-full">
              <div className="w-full sm:w-1/2">

          <div className="group bg-white/10 backdrop-blur-sm p-6 rounded-[28px] border border-white/20 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl hover:bg-white/20 relative overflow-hidden">
            <div className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br from-white/10 to-teal-200/20 rounded-full blur-lg"></div>
            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
                alt="John Doe"
                className="w-12 h-12 rounded-full object-cover border-2 border-white/30"
              />
              <div>
                <h4 className="font-semibold text-white">John Doe</h4>
                <p className="text-sm text-blue-100">Startup Founder</p>
              </div>
            </div>
            <blockquote className="text-blue-50 italic text-sm">
              "Looks like a real startup website. Great for portfolio projects and impressing investors."
            </blockquote>
            <div className="flex text-yellow-300 mt-3">
              ★★★★★
            </div>
          </div>

            </div>
            </div>
          </div>

          {/* Illustration - Right */}
          <div className="relative flex justify-center lg:col-span-1">
            <div className="relative">
              {/* Main illustration */}
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop"
                alt="Testimonials illustration"
                className="w-full max-w-md rounded-2xl shadow-2xl"
              />
              {/* Floating elements */}
              <div className="absolute -top-4 -left-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                <span className="text-2xl">💬</span>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                <span className="text-2xl">⭐</span>
              </div>
              <div className="absolute top-1/2 -right-8 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                <span className="text-lg">👍</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;