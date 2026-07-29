"use client";
import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const articles = [
  {
    id: 1,
    title: 'Chocolate Cornstarch Pudding',
    category: 'Recipe',
    excerpt: 'Learn how to make this rich and creamy chocolate pudding with simple ingredients you already have.',
    image: '/images/article-1.png',
    authorName: 'Sarah Baker',
    authorImage: '/images/chef-avatar.png',
    date: 'Oct 12, 2023',
  },
  {
    id: 2,
    title: 'The Secret to Perfect Macarons',
    category: 'Tips',
    excerpt: 'Master the art of French macarons with our step-by-step guide and troubleshooting tips.',
    image: '/images/article-2.png',
    authorName: 'John Dough',
    authorImage: '/images/chef-avatar.png', // Reusing chef avatar
    date: 'Oct 05, 2023',
  },
  {
    id: 3,
    title: '5 Cake Trends for 2024',
    category: 'Inspiration',
    excerpt: 'From vintage piping to minimalist designs, discover what is trending in the cake world this year.',
    image: '/images/article-3.png',
    authorName: 'Emma Frost',
    authorImage: '/images/chef-avatar.png',
    date: 'Sep 28, 2023',
  }
];

const Articles = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <p className="text-primary font-bold text-sm uppercase tracking-wider mb-2">Read Our Blog</p>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-dark uppercase">
            Our New Articles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div 
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative w-full h-64 rounded-3xl overflow-hidden mb-6">
                <Image 
                  src={article.image} 
                  alt={article.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider">
                  {article.category}
                </div>
              </div>
              
              <h3 className="font-heading font-bold text-xl text-dark mb-3 group-hover:text-primary transition-colors">
                {article.title}
              </h3>
              <p className="text-text-muted mb-6 line-clamp-2">
                {article.excerpt}
              </p>
              
              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden relative">
                    <Image src={article.authorImage} alt={article.authorName} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-dark">{article.authorName}</p>
                    <p className="text-[10px] text-text-muted uppercase tracking-wider">{article.date}</p>
                  </div>
                </div>
                <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-dark group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors">
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="bg-dark hover:bg-black text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-colors shadow-md">
            View All Articles
          </button>
        </div>

      </div>
    </section>
  );
};

export default Articles;
