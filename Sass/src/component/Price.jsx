import React from "react";

const Pricing = () => {
  return (
    <section className="w-full py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            Pricing that suits you better
          </h2>
          <p className="text-gray-600 mt-4">
            We designed and tested prototypes that helped identify pain points in account creation process. Together, we shaped the new standard
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* STARTER */}
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
            <h3 className="text-lg font-semibold text-gray-700">Starter</h3>

            <p className="text-4xl font-bold mt-4">
              $9<span className="text-lg text-gray-500">/mo</span>
            </p>

            <p className="text-gray-600 mt-2">
              Perfect for individuals getting started.
            </p>

            <ul className="mt-6 space-y-3 text-gray-600">
              <li>✔ 5 Projects</li>
              <li>✔ Basic Analytics</li>
              <li>✔ Email Support</li>
              <li>✔ Community Access</li>
            </ul>

            <button className="mt-8 w-full bg-black text-white py-3 rounded-full hover:bg-gray-800 transition">
              Get Started
            </button>
          </div>

          {/* PRO (Highlighted) */}
          <div className="bg-blue-600 text-white p-8 rounded-2xl shadow-xl flex flex-col relative">

            {/* Badge */}
            <span className="absolute top-4 right-4 bg-white text-blue-600 text-xs px-3 py-1 rounded-full font-semibold">
              Most Popular
            </span>

            <h3 className="text-lg font-semibold">Pro</h3>

            <p className="text-4xl font-bold mt-4">
              $29<span className="text-lg opacity-80">/mo</span>
            </p>

            <p className="mt-2 opacity-90">
              Best for growing startups and teams.
            </p>

            <ul className="mt-6 space-y-3">
              <li>✔ Unlimited Projects</li>
              <li>✔ Advanced Analytics</li>
              <li>✔ Priority Support</li>
              <li>✔ Team Collaboration</li>
              <li>✔ API Access</li>
            </ul>

            <button className="mt-8 w-full bg-white text-black py-3 rounded-full hover:bg-gray-100 transition">
              Get Started
            </button>
          </div>

          {/* ENTERPRISE */}
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
            <h3 className="text-lg font-semibold text-gray-700">Enterprise</h3>

            <p className="text-4xl font-bold mt-4">
              $99<span className="text-lg text-gray-500">/mo</span>
            </p>

            <p className="text-gray-600 mt-2">
              For large teams and organizations.
            </p>

            <ul className="mt-6 space-y-3 text-gray-600">
              <li>✔ Everything in Pro</li>
              <li>✔ Dedicated Manager</li>
              <li>✔ Custom Integrations</li>
              <li>✔ 24/7 Support</li>
            </ul>

            <button className="mt-8 w-full bg-black text-white py-3 rounded-full hover:bg-gray-800 transition">
              Contact Sales
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;