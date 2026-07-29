"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Play, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative w-full bg-[#EA3E7B] overflow-hidden min-h-[90vh] flex items-center pt-24 pb-12">
      {/* Decorative Doodles Background */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        
        {/* Top-Left Cupcake with Hearts */}
        <svg className="absolute top-8 left-8 w-20 h-20 text-white opacity-80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Wrapper */}
          <path d="M 25 55 L 30 90 L 70 90 L 75 55" />
          <path d="M 35 57 L 38 88 M 45 58 L 47 89 M 55 58 L 53 89 M 65 57 L 62 88" />
          {/* Frosting */}
          <path d="M 20 55 C 20 40 40 35 50 30 C 60 35 80 40 80 55 Z" />
          <path d="M 20 55 C 30 65 70 65 80 55" />
          {/* Hearts */}
          <path d="M 50 15 C 45 5 35 10 40 20 L 50 30 L 60 20 C 65 10 55 5 50 15 Z" />
          <path d="M 30 30 C 25 20 15 25 20 35 L 30 45 L 40 35 C 45 25 35 20 30 30 Z" />
          <path d="M 70 30 C 65 20 55 25 60 35 L 70 45 L 80 35 C 85 25 75 20 70 30 Z" />
        </svg>

        {/* Mid-Left Donut */}
        <svg className="absolute top-[35%] left-16 w-24 h-24 text-white -rotate-12 opacity-80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="50" cy="50" r="38" />
          <circle cx="50" cy="50" r="14" />
          {/* Wavy Frosting */}
          <path d="M 20 35 C 30 25 45 35 60 20 C 75 30 85 45 75 60 C 85 75 70 85 55 75 C 40 85 25 75 20 60 C 10 45 25 30 20 35 Z" />
          {/* Sprinkles */}
          <line x1="35" y1="28" x2="40" y2="25" />
          <line x1="65" y1="30" x2="70" y2="35" />
          <line x1="75" y1="50" x2="80" y2="55" />
          <line x1="30" y1="60" x2="25" y2="55" />
          <line x1="50" y1="72" x2="55" y2="76" />
          <line x1="25" y1="45" x2="28" y2="50" />
        </svg>

        {/* Bottom-Left Donut */}
        <svg className="absolute bottom-10 left-12 w-32 h-32 text-white rotate-[15deg] opacity-80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="50" cy="50" r="38" />
          <circle cx="50" cy="50" r="14" />
          {/* Wavy Frosting */}
          <path d="M 20 35 C 30 25 45 35 60 20 C 75 30 85 45 75 60 C 85 75 70 85 55 75 C 40 85 25 75 20 60 C 10 45 25 30 20 35 Z" />
          {/* Sprinkles */}
          <line x1="35" y1="28" x2="40" y2="25" />
          <line x1="65" y1="30" x2="70" y2="35" />
          <line x1="75" y1="50" x2="80" y2="55" />
          <line x1="30" y1="60" x2="25" y2="55" />
          <line x1="50" y1="72" x2="55" y2="76" />
          <line x1="25" y1="45" x2="28" y2="50" />
        </svg>

        {/* Bottom-Right Cupcake */}
        <svg className="absolute bottom-8 right-[25%] w-24 h-24 text-white opacity-40 rotate-[10deg]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Wrapper */}
          <path d="M 25 55 L 30 90 L 70 90 L 75 55" />
          <path d="M 35 57 L 38 88 M 45 58 L 47 89 M 55 58 L 53 89 M 65 57 L 62 88" />
          {/* Frosting Base */}
          <path d="M 20 55 C 20 40 40 35 50 30 C 60 35 80 40 80 55 Z" />
          <path d="M 20 55 C 30 65 70 65 80 55" />
          {/* Swirls */}
          <path d="M 30 45 C 45 40 60 50 70 45" />
          <path d="M 40 35 C 50 30 60 35 60 30" />
          {/* Sparkles */}
          <path d="M 20 20 L 25 15 L 30 20 L 25 25 Z" fill="currentColor" stroke="none" />
          <path d="M 75 25 L 80 20 L 85 25 L 80 30 Z" fill="currentColor" stroke="none" />
        </svg>

      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Content (Text) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 flex flex-col items-start pt-10"
          >
            <h1 className="text-[3.5rem] md:text-7xl lg:text-[5rem] font-heading font-bold text-[#FDF0DE] leading-[1.05] mb-6">
              FROM OUR<br />OVEN TO<br />YOUR HEART
            </h1>
            <p className="text-white/90 text-sm md:text-[15px] max-w-[320px] mb-10 leading-relaxed font-light">
              Our bakery offers lovingly prepared goods that not only taste great but also embody the trust you place in us.
            </p>
            <button className="bg-[#FFFCE4] text-[#86925B] hover:bg-white transition-colors px-10 py-3.5 rounded-full font-bold text-sm tracking-wide shadow-xl">
              ORDER NOW
            </button>
          </motion.div>

          {/* Center Content (Cake & Blob) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative h-[500px] md:h-[650px] w-full flex justify-center items-center mt-12 lg:mt-0"
          >
            {/* The Cream Blob */}
            <div className="absolute w-[260px] h-[340px] sm:w-[320px] sm:h-[400px] md:w-[380px] md:h-[480px] bg-[#FEF6CC] rounded-[48px] z-0 flex flex-col justify-center items-center overflow-hidden shadow-2xl shadow-pink-900/20 pt-16">
               {/* Faint text inside blob */}
               <span className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-[#E3DAA9]/60 tracking-wider text-center leading-[1.1] uppercase">
                 THE<br/>CHEESECAKE<br/>CORNER
               </span>
            </div>

            {/* Main Cake Image */}
            <motion.div 
              initial={{ opacity: 0, y: -150 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, type: "spring", bounce: 0.4 }}
              className="relative z-10 w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] md:w-[620px] md:h-[620px] -mt-16 sm:-mt-24"
            >
              <Image 
                src="/images/chatgpt-hero-cake.png" 
                alt="Delicious Strawberry Cake" 
                fill 
                className="object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.35)]"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </motion.div>

            {/* Floating Badges */}
            {/* 1. Top Love Cake Badge */}
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute top-10 left-0 sm:top-12 sm:left-4 md:top-14 lg:-left-2 bg-white/40 backdrop-blur-md rounded-[20px] pr-8 pl-2 py-2 flex items-center gap-3 z-30 shadow-lg border border-white/40 w-max"
            >
              <div className="w-10 h-10 rounded-full bg-white overflow-hidden relative shadow-sm">
                 <Image src="/images/chatgpt-hero-cake.png" alt="Cake" fill className="object-cover p-1" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-dark">The Cheesecake Corner</span>
                <div className="flex text-primary mt-0.5 mb-0.5 gap-[1px]">
                  {[...Array(5)].map((_, i) => <Star key={i} size={8} fill="currentColor" stroke="none" />)}
                </div>
                <span className="text-[10px] text-text-muted font-bold">$50.0</span>
              </div>
            </motion.div>

            {/* 2. Bottom Right American Cake Badge */}
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[90px] right-0 sm:bottom-32 sm:right-4 md:bottom-40 lg:-right-6 bg-white/40 backdrop-blur-md rounded-[20px] pr-8 pl-2 py-2 flex items-center gap-3 z-30 shadow-lg border border-white/40"
            >
              <div className="w-10 h-10 rounded-full bg-white overflow-hidden relative shadow-sm">
                 <Image src="/images/chatgpt-hero-cake.png" alt="Cake" fill className="object-cover p-1" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-dark">American Cake</span>
                <div className="flex text-primary mt-0.5 mb-0.5 gap-[1px]">
                  {[...Array(5)].map((_, i) => <Star key={i} size={8} fill="currentColor" stroke="none" />)}
                </div>
                <span className="text-[10px] text-text-muted font-bold">$35.0</span>
              </div>
            </motion.div>

            {/* 3. Bottom Left Courier Badge */}
            <motion.div 
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-2 left-0 right-0 mx-auto sm:right-auto sm:bottom-16 sm:left-4 md:bottom-24 lg:-left-16 bg-gradient-to-r from-white to-pink-50 rounded-full pl-2 pr-2 py-2 flex items-center gap-3 z-30 shadow-xl w-[210px] justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-2xl relative shadow-inner">
                   👨🏻‍🍳
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-extrabold text-dark leading-tight">Divyang Sonar</span>
                  <span className="text-[10px] text-text-muted mt-0.5 font-medium">Owner</span>
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white shadow-md cursor-pointer hover:bg-pink-600 transition-colors">
                <Phone size={14} fill="currentColor" />
              </div>
            </motion.div>

          </motion.div>

          {/* Right Content (Cupcake, text, thumbnails) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-3 flex flex-col justify-center items-start lg:items-end mt-12 lg:mt-0 relative"
          >


             {/* Floating Cupcake */}
             <div className="hidden md:block w-44 h-44 absolute -top-32 -left-8 z-30">
               <Image src="/images/newsletter-cupcake.png" alt="Cupcake" fill className="object-contain drop-shadow-xl" />
             </div>

             {/* Text Block */}
             <p className="text-white text-[13px] font-medium mb-6 max-w-[160px] text-center lg:text-left mt-4 md:mt-[90px] w-full mx-auto lg:mx-0 lg:ml-10">
               Quality You Can Taste, Trust You Can Feel
             </p>

             {/* Thumbnails */}
             <div className="flex flex-col gap-5 w-full lg:w-[90%] xl:w-[85%] ml-auto">
               <div className="w-full h-[120px] rounded-[24px] overflow-hidden relative shadow-lg group cursor-pointer">
                 <Image src="/images/real-taste-bg.png" alt="Thumb 1" fill className="object-cover brightness-75 group-hover:scale-105 transition-transform duration-500" />
               </div>
               <div className="w-full h-[120px] rounded-[24px] overflow-hidden relative shadow-lg group cursor-pointer flex items-center justify-center">
                 <Image src="/images/hero-hands-dough.png" alt="Thumb 2" fill className="object-cover brightness-[0.4] group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute bg-white/20 backdrop-blur-sm border border-white/30 text-white w-10 h-10 rounded-full z-10 flex items-center justify-center group-hover:bg-primary transition-colors">
                   <Play size={18} fill="currentColor" className="ml-0.5" />
                 </div>
               </div>
             </div>
          </motion.div>

        </div>


      </div>
    </section>
  );
};

export default Hero;
