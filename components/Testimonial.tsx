"use client";
import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Testimonial = () => {
  return (
    <section id="testimonials" className="bg-[#FFF6F8] py-20 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-xl md:text-2xl font-bold text-dark uppercase tracking-widest font-heading">
            What Our Customers Say
          </h2>
        </div>

        {/* Testimonial Container with Decorations */}
        <div className="relative flex justify-center items-center mt-10">
          
          {/* Left Decoration (Cupcake Sketch) */}
          <motion.div 
            initial={{ opacity: 0, x: -30, rotate: -5 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="hidden md:block absolute -left-16 lg:-left-36 bottom-[-30px] z-20 w-48 h-48 lg:w-64 lg:h-64 pointer-events-none"
          >
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-gray-800">
              {/* Scattered Dots */}
              <circle cx="30" cy="140" r="1.5" fill="currentColor"/>
              <circle cx="20" cy="120" r="2.5" fill="currentColor"/>
              <circle cx="40" cy="160" r="1" fill="currentColor"/>
              <circle cx="170" cy="150" r="2" fill="currentColor"/>
              <circle cx="180" cy="130" r="1.5" fill="currentColor"/>
              
              {/* Wrapper */}
              <path d="M55 120 L70 180 C70 185 130 185 130 180 L145 120" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#ffffff"/>
              {/* Wrapper folds */}
              <path d="M70 120 L80 180 M85 120 L92 182 M100 120 L100 182 M115 120 L108 182 M130 120 L120 180" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              
              {/* Frosting Base */}
              <path d="M45 120 C40 100 55 90 65 85 C60 70 70 55 85 50 C95 40 110 40 115 50 C130 55 140 70 135 85 C145 90 160 100 155 120 C160 130 145 135 140 125 C120 135 80 135 60 125 C55 135 40 130 45 120 Z" fill="#ffffff" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              
              {/* Frosting swirls (inner lines) */}
              <path d="M55 110 C65 95 85 95 95 80 M70 85 C85 70 105 70 115 55 M145 110 C135 95 115 95 105 80" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>

              {/* Cherry */}
              <circle cx="100" cy="35" r="14" fill="#ef4444" stroke="#ef4444" strokeWidth="2"/>
              <path d="M100 21 C105 10 115 5 130 15" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
            </svg>
          </motion.div>

          {/* Right Decoration (Cupcake Sketch) */}
          <motion.div 
            initial={{ opacity: 0, x: 30, rotate: 25 }}
            whileInView={{ opacity: 1, x: 0, rotate: 15 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="hidden md:block absolute -right-16 lg:-right-36 top-[-20px] z-20 w-48 h-48 lg:w-64 lg:h-64 pointer-events-none"
          >
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-gray-800">
              {/* Scattered Dots */}
              <circle cx="170" cy="140" r="1.5" fill="currentColor"/>
              <circle cx="180" cy="120" r="2.5" fill="currentColor"/>
              <circle cx="160" cy="160" r="1" fill="currentColor"/>
              <circle cx="30" cy="150" r="2" fill="currentColor"/>
              <circle cx="20" cy="130" r="1.5" fill="currentColor"/>
              
              {/* Wrapper */}
              <path d="M55 120 L70 180 C70 185 130 185 130 180 L145 120" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#ffffff"/>
              {/* Wrapper folds */}
              <path d="M70 120 L80 180 M85 120 L92 182 M100 120 L100 182 M115 120 L108 182 M130 120 L120 180" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              
              {/* Frosting Base */}
              <path d="M45 120 C40 100 55 90 65 85 C60 70 70 55 85 50 C95 40 110 40 115 50 C130 55 140 70 135 85 C145 90 160 100 155 120 C160 130 145 135 140 125 C120 135 80 135 60 125 C55 135 40 130 45 120 Z" fill="#ffffff" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              
              {/* Frosting swirls (inner lines) */}
              <path d="M55 110 C65 95 85 95 95 80 M70 85 C85 70 105 70 115 55 M145 110 C135 95 115 95 105 80" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>

              {/* Cherry */}
              <circle cx="100" cy="35" r="14" fill="#ef4444" stroke="#ef4444" strokeWidth="2"/>
              <path d="M100 21 C95 10 85 5 70 15" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
            </svg>
          </motion.div>

          {/* The White Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.05)] max-w-2xl mx-auto w-full flex flex-col md:flex-row items-center md:items-start gap-8 z-10 relative"
          >
            {/* Avatar */}
            <div className="flex-shrink-0 relative">
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-white shadow-lg relative bg-blue-100">
                <Image src="/images/testimonial-avatar.png" alt="Customer" fill className="object-cover" />
              </div>
            </div>

            {/* Content */}
            <div className="flex-grow flex flex-col text-center md:text-left">
              {/* Stars */}
              <div className="flex justify-center md:justify-start text-yellow-400 mb-2 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" stroke="none" />
                ))}
              </div>
              
              <h3 className="font-heading font-extrabold text-xl text-dark mb-3">Variety of Flavors</h3>
              
              <p className="text-text-muted text-sm leading-relaxed mb-6">
                &quot;I absolutely love their baked goods. The variety of flavors is amazing and everything tastes so fresh. Highly recommend them for any occasion!&quot;
              </p>
              
              <div>
                <p className="font-bold text-dark text-sm uppercase tracking-wide">Kathi Tancredanox</p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Testimonial;
