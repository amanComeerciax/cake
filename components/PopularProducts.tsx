"use client";
import React from 'react';
import Image from 'next/image';
import { Star, Search, ShoppingCart, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const products = [
  { id: 1, name: 'Lavender Cake', image: '/images/newsletter-cupcake.png', hueClass: 'hue-rotate-[240deg] saturate-150', oldPrice: '$70.00', newPrice: '$60.00', rating: 5, showIcons: false },
  { id: 2, name: 'Vanilla Dream', image: '/images/newsletter-cupcake.png', hueClass: 'sepia-[.3] hue-rotate-[-30deg] brightness-110', oldPrice: '$65.00', newPrice: '$55.00', rating: 5, showIcons: true },
  { id: 3, name: 'Strawberry Blast', image: '/images/newsletter-cupcake.png', hueClass: 'hue-rotate-0 saturate-150', oldPrice: '$80.00', newPrice: '$70.00', rating: 4, showIcons: false },
  { id: 4, name: 'Chocolate Mud', image: '/images/newsletter-cupcake.png', hueClass: 'sepia hue-rotate-[-30deg] saturate-50 brightness-75', oldPrice: '$75.00', newPrice: '$65.00', rating: 5, showIcons: false },
  { id: 5, name: 'Matcha Magic', image: '/images/newsletter-cupcake.png', hueClass: 'hue-rotate-[90deg] saturate-150 brightness-90', oldPrice: '$85.00', newPrice: '$70.00', rating: 4, showIcons: false },
  { id: 6, name: 'Blueberry Bliss', image: '/images/newsletter-cupcake.png', hueClass: 'hue-rotate-[190deg] saturate-200 brightness-90', oldPrice: '$60.00', newPrice: '$50.00', rating: 5, showIcons: false },
];

const PopularProducts = () => {
  return (
    <section id="products" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-dark uppercase">
            Popular Products
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-primary-light/30 rounded-3xl p-6 pt-0 relative flex flex-col items-center group hover:bg-primary-light/50 transition-colors"
            >
              {/* Product Image - Floating above card */}
              <div className="w-48 h-48 -mt-12 relative group-hover:-translate-y-4 transition-transform duration-300">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill 
                  className={`object-contain drop-shadow-xl ${product.hueClass}`}
                />
              </div>

              {/* Hover Icons Overlay (Shown mainly on 2nd card as example or on hover) */}
              <div className={`absolute top-1/3 flex gap-2 transition-all duration-300 ${product.showIcons ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                <button className="bg-white p-2 rounded-full text-dark hover:bg-primary hover:text-white transition-colors shadow-lg">
                  <Search size={18} />
                </button>
                <button className="bg-white p-2 rounded-full text-dark hover:bg-primary hover:text-white transition-colors shadow-lg">
                  <ShoppingCart size={18} />
                </button>
                <button className="bg-white p-2 rounded-full text-dark hover:bg-primary hover:text-white transition-colors shadow-lg">
                  <Heart size={18} />
                </button>
              </div>

              {/* Content */}
              <div className="flex flex-col items-center mt-6 w-full">
                <div className="flex text-yellow-400 mb-2">
                  {[...Array(product.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                  {[...Array(5 - product.rating)].map((_, i) => (
                    <Star key={i + product.rating} size={16} className="text-gray-300" />
                  ))}
                </div>
                <h3 className="font-heading font-bold text-xl text-dark mb-2">{product.name}</h3>
                <div className="flex items-center gap-3">
                  <span className="text-text-muted line-through font-medium">{product.oldPrice}</span>
                  <span className="text-primary font-bold text-xl">{product.newPrice}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="bg-cream hover:bg-cream/80 text-dark px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-colors shadow-md">
            View All Products
          </button>
        </div>

      </div>
    </section>
  );
};

export default PopularProducts;
