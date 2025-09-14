'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Music, ShieldCheck, Shirt } from 'lucide-react';

// Animation variants for the list items
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.5,
    },
  }),
};

const CulturalExperiencesSection = () => {
  const culturalHighlights = [
    {
      icon: <ShieldCheck size={28} className="text-yellow-400" />,
      title: "Vibrant Festivals",
      description: "Witness the energy of festivals like Bihu in Assam and the Hornbill Festival in Nagaland, showcasing rich traditions."
    },
    {
      icon: <Shirt size={28} className="text-yellow-400" />,
      title: "Unique Handicrafts",
      description: "Discover the intricate art of handwoven textiles, and bamboo & cane crafts unique to each state."
    },
    {
      icon: <Leaf size={28} className="text-yellow-400" />,
      title: "Authentic Cuisine",
      description: "Taste unique flavors characterized by bamboo shoots, aromatic herbs, and exotic spices."
    },
    {
      icon: <Music size={28} className="text-yellow-400" />,
      title: "Folk Music & Dance",
      description: "Experience the soul of the region through lively folk performances like the Bihu and Cheraw dances."
    }
  ];

  return (
    <section className="bg-gray-900 text-white py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Text and Highlights Column */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="order-2 md:order-1"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Authentic Cultural Experiences</h2>
          <p className="text-lg text-gray-300 mb-10">
            Immerse yourself in the rich heritage of Northeast India. Stay with local tribes, experience traditional festivals, learn ancient crafts, and taste authentic cuisine that tells stories of generations.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
            {culturalHighlights.map((item, i) => (
              <motion.div 
                key={item.title}
                custom={i}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                className="flex items-start space-x-4"
              >
                <div className="flex-shrink-0 bg-gray-800 p-3 rounded-full">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <button className="bg-yellow-500 text-black font-semibold px-8 py-3 rounded-md hover:bg-yellow-400 transition-colors">
            Discover Culture
          </button>
        </motion.div>

        {/* Image Column */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="order-1 md:order-2"
        >
          <img src="https://images.unsplash.com/photo-1604694405419-5a5026c5a5e3?q=80&w=1974" alt="Cultural Experience" className="rounded-lg shadow-2xl" />
        </motion.div>
      </div>
    </section>
  );
};

export default CulturalExperiencesSection;