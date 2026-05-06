import React from "react";

const Card = ({ icon, title, description }) => {
  return (
    <div
      className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm 
                 hover:bg-blue-600 hover:shadow-lg transition-all duration-300"
    >
      {/* Icon */}
      <div className="text-3xl mb-4 transition-colors duration-300 group-hover:text-white">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold mb-2 text-gray-900 transition-colors duration-300 group-hover:text-white">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 transition-colors duration-300 group-hover:text-white/90">
        {description}
      </p>
    </div>
  );
};

export default Card;