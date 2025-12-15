"use client";
import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const SneakerPreview = () => {
  const [activeColor, setActiveColor] = useState("red");

  const colors = [
    {
      name: "red",
      hex: "#ef4444",
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    },
    {
      name: "blue",
      hex: "#3b82f6",
      img: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    },
    {
      name: "green",
      hex: "#22c55e",
      img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    },
  ];

  const currentSneaker =
    colors.find((c) => c.name === activeColor) || colors[0];

  return (
    <div className="relative w-full max-w-lg mx-auto aspect-square bg-gray-50 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-indigo-100 border border-white">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-100 rounded-full blur-3xl opacity-50 transform -translate-x-1/2 translate-y-1/2" />

      {/* Interactive UI Overlay */}
      <div className="absolute top-6 left-6 z-20 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-sm border border-white/50">
        <div className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">
          Customize Upper
        </div>
        <div className="flex gap-2">
          {colors.map((c) => (
            <button
              key={c.name}
              onClick={() => setActiveColor(c.name)}
              className={`w-8 h-8 rounded-full border-2 transition-all ${
                activeColor === c.name
                  ? "border-gray-900 scale-110"
                  : "border-transparent hover:scale-105"
              }`}
              style={{ backgroundColor: c.hex }}
              aria-label={`Select ${c.name}`}
            />
          ))}
        </div>
      </div>

      <div className="absolute top-6 right-6 z-20 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-white/50 flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
        <span className="text-xs font-bold text-gray-800">AI Enabled</span>
      </div>

      {/* Main Image with Transitions */}
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeColor}
            src={currentSneaker.img}
            alt="Sneaker Preview"
            initial={{ opacity: 0, x: 50, rotate: 10 }}
            animate={{ opacity: 1, x: 0, rotate: -12 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="w-full h-auto drop-shadow-xl"
          />
        </AnimatePresence>
      </div>

      {/* Bottom Card */}
      <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-sm flex justify-between items-center z-20">
        <div>
          <div className="text-sm font-bold text-gray-900">Nike Air Max 90</div>
          <div className="text-xs text-gray-500">Custom Series</div>
        </div>
        <div className="font-mono font-bold text-indigo-600">$145.00</div>
      </div>
    </div>
  );
};
