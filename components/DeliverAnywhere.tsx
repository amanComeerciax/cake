"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const DeliverAnywhere = () => {
  return (
    <section className="bg-primary-light/40 py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-bold text-sm uppercase tracking-wider mb-2">We Deliver Anywhere</p>
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-dark mb-6 leading-tight">
              WE DELIVER FRESH <br className="hidden md:block" /> BAKES EVERYWHERE
            </h2>
            <p className="text-text-muted text-lg mb-8 max-w-lg">
              No matter where you are, you can enjoy the fresh, warm, and delightful taste of Love Cake bakery. We ensure fast and safe delivery right to your doorstep.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-colors shadow-lg">
                Get Started
              </button>
              <button className="bg-white hover:bg-gray-50 text-dark px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-colors shadow-md">
                See More
              </button>
            </div>
          </motion.div>

          {/* Right Content - Collage */}
          <div className="relative h-[400px] md:h-[500px] w-full mt-10 lg:mt-0">
            {/* Background decorative blob */}
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl transform scale-75"></div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="absolute top-0 left-0 md:left-10 w-40 md:w-48 bg-white p-3 pb-8 rounded-lg shadow-xl z-20"
            >
              <div className="w-full aspect-square relative mb-2">
                <Image src="/images/deliver-birthday-cake.png" alt="Birthday Cake" fill className="object-cover rounded" />
              </div>
              <p className="text-center font-bold text-dark text-sm">Birthday Cake</p>
              <p className="text-center text-primary font-bold text-xs">$45.00</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: 15 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 8 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute top-10 right-0 md:right-10 w-44 md:w-52 bg-white p-3 pb-8 rounded-lg shadow-xl z-10"
            >
              <div className="w-full aspect-square relative mb-2 bg-pink-50">
                <Image src="/images/hero-cupcake.png" alt="Cupcake" fill className="object-cover rounded" />
              </div>
              <p className="text-center font-bold text-dark text-sm">Cupcake Box</p>
              <p className="text-center text-primary font-bold text-xs">$20.00</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -12 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute bottom-10 left-10 md:left-20 w-36 md:w-44 bg-white p-3 pb-8 rounded-lg shadow-xl z-30"
            >
              <div className="w-full aspect-square relative mb-2 bg-pink-100">
                <Image src="/images/deliver-chocolate-bar.png" alt="Chocolate Bar" fill className="object-cover rounded" />
              </div>
              <p className="text-center font-bold text-dark text-sm">Choco Bar</p>
              <p className="text-center text-primary font-bold text-xs">$15.00</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute bottom-0 right-10 md:right-20 w-48 md:w-56 bg-white p-3 pb-8 rounded-lg shadow-xl z-20"
            >
              <div className="w-full aspect-square relative mb-2 bg-pink-50">
                <Image src="/images/delicious-cake-with-fruits-Photoroom.png" alt="Fruit Cake" fill className="object-cover rounded" />
              </div>
              <p className="text-center font-bold text-dark text-sm">Fruit Cake</p>
              <p className="text-center text-primary font-bold text-xs">$35.00</p>
            </motion.div>
            
          </div>

        </div>
      </div>
    </section>
  );
};

export default DeliverAnywhere;
