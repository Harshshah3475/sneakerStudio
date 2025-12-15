"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { PRODUCTS } from "@/lib/data";

export default function CustomizePage() {
  const [showAuth, setShowAuth] = React.useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar onOpenAuth={() => setShowAuth(true)} />

      <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your Canvas
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Select a silhouette to start your customization journey. Each model
            offers unique custom options.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <Link
              key={product.id}
              href={`/customize/studio/${product.id}`}
              className="group block"
            >
              <div className="bg-slate-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-transparent hover:border-indigo-100 relative overflow-hidden h-full flex flex-col">
                <div className="aspect-[4/3] bg-white rounded-xl mb-6 overflow-hidden relative">
                  <img
                    src={product.baseImage}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-slate-900 shadow-sm">
                    ${product.price}
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-slate-600 mb-6 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex items-center gap-2 mb-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Customizable:
                    </span>
                    <div className="flex gap-1 flex-wrap">
                      {product.customizableParts.map((part) => (
                        <span
                          key={part}
                          className="px-2 py-1 bg-white border border-slate-100 rounded-md text-xs text-slate-600 capitalize"
                        >
                          {part}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-between text-indigo-600 font-semibold group-hover:translate-x-1 transition-transform">
                  <span>Start Designing</span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>
          ))}

          {/* Coming Soon Card */}
          <div className="bg-slate-50/50 rounded-2xl p-8 border border-dashed border-slate-300 flex flex-col items-center justify-center text-center opacity-70">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <ShoppingBag className="w-6 h-6 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              More Coming Soon
            </h3>
            <p className="text-slate-600">
              We are working on adding more classic silhouettes to our
              collection.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
