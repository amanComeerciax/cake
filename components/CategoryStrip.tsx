"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const categories = [
  { name: 'Bubble Box', image: '/images/image-Photoroom.png', price: 'Starting at $54.59' },
  { name: 'Mother Day', image: '/images/delicious-cake-with-fruits-Photoroom.png', price: 'Starting at $60.00' },
  { name: 'Wedding', image: '/images/42192bfa-63cb-43d8-9833-b6d08c0eeb53-Photoroom.png', price: 'Starting at $150.00' },
  { name: 'Birthday Cake', image: '/images/chatgpt-hero-cake.png', price: 'Starting at $45.00' },
];

const CategoryStrip = () => {
  return (
    <section className="bg-white py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-bold text-sm uppercase tracking-wider mb-2">Perfect Ingredient</p>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-dark mb-12 uppercase">
            A Few Of Our Cake
          </h2>
        </motion.div>

        {/* Horizontal scroll on mobile, flex row on desktop */}
        <div className="flex overflow-x-auto md:flex-wrap justify-start md:justify-center gap-8 md:gap-16 lg:gap-24 pb-8 md:pb-0 hide-scrollbar w-full">
          {categories.map((category, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center flex-shrink-0 group cursor-pointer"
            >
              <div className="w-[140px] h-[140px] mb-4 relative drop-shadow-[0_15px_20px_rgba(0,0,0,0.15)] group-hover:-translate-y-2 transition-transform duration-300">
                <div className="w-full h-full relative group-hover:scale-110 transition-transform duration-500">
                  <Image 
                    src={category.image} 
                    alt={category.name} 
                    fill 
                    className="object-contain"
                  />
                </div>
              </div>
              <h3 className="font-bold text-dark text-lg group-hover:text-primary transition-colors mt-2">{category.name}</h3>
              <p className="text-text-muted text-sm">{category.price}</p>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default CategoryStrip;
