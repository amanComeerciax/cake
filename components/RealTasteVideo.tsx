"use client";
import React from 'react';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

const RealTasteVideo = () => {
  return (
    <section id="about" className="relative w-full h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/real-taste-bg.png)' }}
      >
        <div className="absolute inset-0 bg-dark/70 backdrop-blur-sm"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6 uppercase">
            Real Taste
          </h2>
          <p className="text-white/80 text-lg md:text-xl italic mb-12 max-w-2xl mx-auto font-serif">
            &quot;A Light, Sour Wheat Dough With Roasted Walnuts And Freshly Picked Rosemary, Thyme, Poppy Seeds, Parsley And Sage&quot;
          </p>

          <div className="flex flex-col items-center">
            <button className="w-20 h-20 bg-white/20 hover:bg-white/30 backdrop-blur border border-white/50 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 mb-4 group">
              <Play fill="currentColor" size={32} className="ml-2 text-white group-hover:text-primary transition-colors" />
            </button>
            <span className="text-white font-medium uppercase tracking-widest text-sm">
              Watch Intro Video — About Us
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RealTasteVideo;
