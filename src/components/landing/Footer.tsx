"use client";
import React from "react";
import { Zap } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-indigo-600 rounded-md flex items-center justify-center transform -rotate-12">
              <Zap className="text-white w-3 h-3" fill="currentColor" />
            </div>
            <span className="text-lg font-bold text-gray-900">
              Sneaker<span className="text-indigo-600">Studio</span>
            </span>
          </div>
          <p className="text-sm text-gray-500">
            Empowering creativity through technology. Design the shoes you've
            always wanted.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 mb-4">Product</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>
              <a href="#" className="hover:text-indigo-600">
                Customizer
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-indigo-600">
                Gallery
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-indigo-600">
                Pricing
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>
              <a href="#" className="hover:text-indigo-600">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-indigo-600">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-indigo-600">
                Blog
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 mb-4">Legal</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>
              <a href="#" className="hover:text-indigo-600">
                Privacy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-indigo-600">
                Terms
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-gray-400">
          © 2025 Sneaker Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
