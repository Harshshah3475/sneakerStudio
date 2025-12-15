"use client";
import React from "react";
import { ArrowRight, ChevronRight } from "lucide-react";

export const Gallery = () => {
  return (
    <section
      id="gallery"
      className="py-24 bg-gray-900 text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Trending Designs
            </h2>
            <p className="text-gray-400">
              See what the community is building today.
            </p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors font-medium">
            View Gallery <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Neon Nights",
              author: "Alex D.",
              img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              tag: "Runner",
            },
            {
              name: "Urban Jungle",
              author: "Sarah K.",
              img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              tag: "Street",
            },
            {
              name: "Classic Redux",
              author: "Mike R.",
              img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              tag: "Retro",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-gray-800"
            >
              <img
                src={item.img}
                alt={item.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2 block">
                  {item.tag}
                </span>
                <h3 className="text-xl font-bold mb-1">{item.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-300">
                    by {item.author}
                  </span>
                  <button className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <button className="text-indigo-400 font-medium">
            View All Designs
          </button>
        </div>
      </div>
    </section>
  );
};
