import React from "react";
import Card from "./cards";

const Features = () => {
  return (
    <section className="relative w-full py-12 bg-gradient-to-br from-slate-50 via-sky-50/20 via-violet-50/30 to-slate-100 overflow-hidden">
      {/* Background Gradient Blobs */}
      <div className="absolute top-[-200px] left-[-200px] w-[400px] h-[400px] bg-gradient-to-br from-sky-200/40 to-blue-200/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-150px] right-[-150px] w-[350px] h-[350px] bg-gradient-to-br from-violet-200/40 to-purple-200/40 rounded-full blur-3xl"></div>
      <div className="absolute top-[20%] right-[20%] w-[250px] h-[250px] bg-gradient-to-br from-emerald-200/30 to-teal-200/30 rounded-full blur-2xl"></div>
      <div className="absolute bottom-[30%] left-[10%] w-[300px] h-[300px] bg-gradient-to-br from-rose-200/25 to-pink-200/25 rounded-full blur-2xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 z-10">

        {/* Heading */}
        <div className="text-center mb-12 px-4 sm:px-0">
          <p className="inline-block rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-blue-600 mb-4">
            Key features
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-950">
            Everything you need to build faster
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600 text-base md:text-lg">
            Modern components built for SaaS products and landing pages, designed to help you ship polished UI faster.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {/* card 1 */}
            <Card
              icon="⚡"
              title="Fast Performance"
              description="Optimized React components for speed."
            />
          {/* card 2 */}
            <Card
              icon="🎨"
              title="Modern UI"
              description="Clean SaaS-inspired design system."
            />
          {/* card 3 */}
            <Card
            icon="📱"
            title="Responsive"
            description="Works on all screen sizes."
            />
          {/* card 4 */}
            <Card
              icon="📊"
              title="Analytics Dashboard"
              description="Built-in charts and data visualization components."
            />
          {/* card 5 */}
            <Card
              icon="🔄"
              title="Easy Integrations"
              description="Seamless integration with popular APIs and services."
            />
          {/* card 6 */}
            <Card
            icon="�️"
            title="Security First"
            description="Secure by default with best practices implemented."
            />

          

        </div>
      </div>
    </section>
  );
};

export default Features;