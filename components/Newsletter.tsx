"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const Newsletter = () => {
  return (
    <section className="relative w-full bg-primary py-24 overflow-hidden">
      {/* Decorative overlapping image */}
      <motion.div 
        initial={{ opacity: 0, x: -50, rotate: -20 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="hidden md:block absolute -bottom-20 -left-10 w-80 h-80 z-0 pointer-events-none"
      >
        <Image src="/images/newsletter-cupcake.png" alt="Cupcake" fill className="object-contain" />
      </motion.div>

      <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-4">
            Get Sweet Deals & Updates!
          </h2>
          <p className="text-white/90 text-lg mb-10 max-w-xl mx-auto">
            Subscribe to our newsletter and be the first to know about new products, exclusive discounts, and sweet bakery news.
          </p>

          <form className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto bg-white p-2 rounded-2xl sm:rounded-full shadow-2xl">
            <input 
              type="email" 
              placeholder="Enter your email address..." 
              className="flex-1 bg-transparent border-none outline-none px-4 sm:px-6 py-3 text-dark placeholder:text-gray-400"
              required
            />
            <button 
              type="submit" 
              className="bg-primary hover:bg-pink-600 text-white px-8 py-3 rounded-xl sm:rounded-full font-bold uppercase tracking-wider transition-colors"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
