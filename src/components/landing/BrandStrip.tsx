"use client";
import React from "react";

export const BrandStrip = () => {
  return (
    <div className="border-y border-gray-100 bg-gray-50/50 py-10">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm font-semibold text-gray-400 mb-6 uppercase tracking-widest">
          Trusted by creators from
        </p>
        <div className="flex flex-wrap justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          {["Nike", "Adidas", "Puma", "Reebok", "New Balance"].map((brand) => (
            <span key={brand} className="text-xl font-black text-gray-800">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
