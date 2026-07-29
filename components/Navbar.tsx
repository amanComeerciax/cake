"use client";
import React, { useState } from 'react';
import { ShoppingCart, User, Menu, X, Search } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'All Products', href: '#products' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <>
      <nav className="w-full bg-white sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20 md:h-24">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0 w-40 sm:w-56 md:w-64">
              <div className="relative w-full h-14 sm:h-16 md:h-20">
                <Image src="/images/File-Photoroom.png" alt="Logo" fill className="object-contain object-left" priority />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-dark hover:text-primary transition-colors font-medium text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Mobile/Desktop Search Bar */}
            <div className="flex-1 mx-2 sm:mx-6 flex justify-center lg:justify-end xl:justify-center">
              <div className="relative w-full max-w-[140px] sm:max-w-xs">
                 <input 
                   type="text" 
                   placeholder="Search..." 
                   className="w-full bg-gray-100/80 rounded-full py-1.5 sm:py-2 px-3 pl-8 outline-none focus:ring-1 focus:ring-primary text-xs sm:text-sm text-dark placeholder:text-gray-500 transition-all focus:bg-white" 
                 />
                 <Search className="absolute left-2.5 top-[7px] sm:top-[9px] text-gray-400" size={14} />
              </div>
            </div>

            {/* Right Side Icons & CTA */}
            <div className="flex items-center justify-end gap-3 sm:gap-4 shrink-0 w-40 sm:w-56 md:w-64">
              <button className="text-dark hover:text-primary transition-colors">
                <User size={20} />
              </button>
              <button className="text-dark hover:text-primary transition-colors relative">
                <ShoppingCart size={20} />
                <span className="absolute -top-1 -right-2 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  2
                </span>
              </button>
              <button className="hidden sm:block bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-full font-bold text-xs uppercase tracking-wider transition-transform hover:scale-105">
                Log In
              </button>
              
              {/* Mobile Menu Toggle */}
              <button 
                className="md:hidden text-dark"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-50 md:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 w-64 bg-white z-50 shadow-xl p-6 md:hidden flex flex-col"
            >
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-2">
                  <div className="relative w-40 h-12">
                    <Image src="/images/File-Photoroom.png" alt="Logo" fill className="object-contain object-left" />
                  </div>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X size={24} className="text-dark" />
                </button>
              </div>
              
              <div className="flex flex-col space-y-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-medium text-dark hover:text-primary"
                  >
                    {link.name}
                  </Link>
                ))}
                <button className="bg-primary text-white w-full py-3 rounded-full font-bold uppercase tracking-wider mt-4">
                  Log In
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
