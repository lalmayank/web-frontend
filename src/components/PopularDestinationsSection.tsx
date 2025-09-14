'use client';
import React from 'react';
import { motion } from 'framer-motion';

const popularDestinations = [
    { name: "Darjeeling", description: "World-famous tea gardens and mountain views.", image: "https://images.unsplash.com/photo-1583344383326-5d8f6f59b6d6?q=80&w=1974", rating: 4.8 },
    { name: "Tawang", description: "Ancient monasteries and pristine mountain landscapes.", image: "https://images.unsplash.com/photo-1626815343452-9b23b3a3e6b2?q=80&w=2070", rating: 4.7 },
    { name: "Kaziranga", description: "Home of the one-horned rhinoceros.", image: "https://images.unsplash.com/photo-1594188360667-160a3b2b48e8?q=80&w=2070", rating: 4.9 },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
    },
  }),
};

const PopularDestinationsSection = () => (
    <section className="bg-gray-800 text-white py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8 }}
              className="font-serif text-4xl md:text-5xl font-bold text-center mb-12"
            >
              Popular Destinations
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {popularDestinations.map((dest, i) => (
                    <motion.div 
                      key={dest.name} 
                      className="bg-gray-900 rounded-lg shadow-lg overflow-hidden"
                      variants={cardVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.5 }}
                      custom={i}
                    >
                        <div className="relative">
                          <img src={dest.image} alt={dest.name} className="w-full h-64 object-cover" />
                          <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full flex items-center space-x-1 text-sm">
                            <span>⭐</span>
                            <span>{dest.rating}</span>
                          </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-2xl font-bold mb-2">{dest.name}</h3>
                            <p className="text-gray-400">{dest.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);

export default PopularDestinationsSection;