"use client";
import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { BrandStrip } from "@/components/landing/BrandStrip";
import { Gallery } from "@/components/landing/Gallery";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";
import { AuthModal } from "@/components/landing/AuthModal";

export default function SneakerStudioLanding() {
  const [showAuth, setShowAuth] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar onOpenAuth={() => setShowAuth(true)} />

      {/* Auth Modal Portal */}
      <AnimatePresence>
        {showAuth && (
          <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
        )}
      </AnimatePresence>

      <main>
        <Hero onOpenAuth={() => setShowAuth(true)} />
        <BrandStrip />
        <Gallery />
        <CTA onOpenAuth={() => setShowAuth(true)} />
      </main>

      <Footer />
    </div>
  );
}
