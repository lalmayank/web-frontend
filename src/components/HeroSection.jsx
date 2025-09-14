'use client';
import React from 'react';
import { motion } from 'framer-motion';

// The component now accepts an onClick prop
const HeroSection = () => {
  return (
    <section className="relative h-screen bg-cover bg-center text-white flex flex-col justify-center items-center text-center cursor-pointer" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1605648437349-38313a3b04b9?q=80&w=2070&auto-format&fit=crop')" }}>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight"
        >
          Natural Wonders & Adventure
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl max-w-3xl mx-auto mt-6 text-gray-200"
        >
          From the living root bridges of Meghalaya to the snow-capped peaks of Arunachal Pradesh. Discover waterfalls, wildlife sanctuaries, and mountain peaks that offer unparalleled natural beauty.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <button 
            className="mt-8 bg-yellow-500 text-black font-semibold px-8 py-3 rounded-md hover:bg-yellow-400 transition-colors"
          >
            Explore Destinations
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;