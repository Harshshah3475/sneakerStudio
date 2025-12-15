"use client";
import React from "react";

interface CTAProps {
  onOpenAuth: () => void;
}

export const CTA = ({ onOpenAuth }: CTAProps) => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6">
          Ready to make your mark?
        </h2>
        <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto">
          Join thousands of designers and sneakerheads creating the future of
          footwear. It's free to start.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={onOpenAuth}
            className="px-8 py-4 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
          >
            Get Started for Free
          </button>
        </div>
        <p className="mt-6 text-xs text-gray-400">
          No credit card required for basic plan.
        </p>
      </div>

      {/* Abstract Background Shapes */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-yellow-100 rounded-full blur-3xl opacity-50 -z-10" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-50 -z-10" />
    </section>
  );
};
