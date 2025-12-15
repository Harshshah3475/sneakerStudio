"use client";
import React, { useState, useEffect } from "react";
import { Menu, X, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onOpenAuth: () => void;
}

import { useAuth } from "@/contexts/AuthProvider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import Link from "next/link";

export const Navbar = ({ onOpenAuth }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center transform -rotate-12">
            <Zap className="text-white w-5 h-5" fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900">
            Sneaker<span className="text-indigo-600">Studio</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
           <Link
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
          >
            Home
          </Link>
          <Link
            href="customize"
            className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
          >
            Customize
          </Link>
          <Link
            href="/my-customizations"
            className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
          >
            My Customizations
          </Link>
          <Link
            href="#gallery"
            className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
          >
            Gallery
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated && user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-900">
                  {user.name || user.email.split("@")[0]}
                </span>
                <Avatar className="w-8 h-8 border border-gray-200">
                  <AvatarImage
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`}
                  />
                  <AvatarFallback>{user.email[0].toUpperCase()}</AvatarFallback>
                </Avatar>
              </div>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <button
                    className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    title="Log Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      You will be logged out of your account.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={logout}
                      className="bg-red-600 hover:bg-red-700 text-white"
                    >
                      Log Out
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="text-sm font-medium text-gray-600 hover:text-indigo-600 px-4 py-2"
            >
              Log In
            </button>
          )}

          <button
            onClick={onOpenAuth}
            className="bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-gray-200"
          >
            Start Designing
          </button>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="text-gray-900" />
          ) : (
            <Menu className="text-gray-900" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              <a href="#features" className="text-gray-600 font-medium">
                Features
              </a>
              <a href="#gallery" className="text-gray-600 font-medium">
                Gallery
              </a>
              {isAuthenticated ? (
                <button
                  onClick={logout}
                  className="text-red-600 font-medium text-left"
                >
                  Log Out
                </button>
              ) : (
                <button
                  onClick={onOpenAuth}
                  className="text-indigo-600 font-medium text-left"
                >
                  Log In
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
