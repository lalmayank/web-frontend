'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
  'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.m4wPFcpL0UhLYIDq9UT8dQHaFE%3Fpid%3DApi&f=1&ipt=698927cbfeb9dbe4ce56129f2036d30ea10a6944b8877844b32a7f594b5efc10&ipo=images',
  'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.6uG5Whkpi3cSt3vVsVM7tAHaE8%3Fpid%3DApi&f=1&ipt=333f95657a5c90923795beee8cd61d8d312458b20ac37761bfa7052e969e8ac8&ipo=images',
  'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.RxmZ2MrOb9QaOQJTsDMxqgHaEK%3Fpid%3DApi&f=1&ipt=fca2db22edbbf63cafc20edc300845512298f843c340ff463f81f97f00e9f179&ipo=images'
];

const MarvelIntro = ({ onComplete }: { onComplete: () => void }) => {
  const [index, setIndex] = useState(0);
  const [showTitle, setShowTitle] = useState(false);
  const [isExiting, setIsExiting] = useState(false); // Controls the final fade-out

  useEffect(() => {
    // Cycle through images
    if (!showTitle && index < images.length - 1) {
      const timer = setTimeout(() => setIndex(index + 1), 400);
      return () => clearTimeout(timer);
    } 
    // After last image, show title, then start the exit process
    else if (!showTitle) {
      const titleTimer = setTimeout(() => setShowTitle(true), 500);
      const exitTimer = setTimeout(() => setIsExiting(true), 2500); // Start fading out after title is shown
      
      return () => {
        clearTimeout(titleTimer);
        clearTimeout(exitTimer);
      };
    }
  }, [index, showTitle]);

  const title = "Northeast Explorer";

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isExiting && (
        <motion.div
          key="intro-container"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Image animation */}
          <AnimatePresence>
            {!showTitle && (
              <motion.img
                key={index}
                src={images[index]}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1.2 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute w-full h-full object-cover"
              />
            )}
          </AnimatePresence>
          
          {/* Title animation */}
          <AnimatePresence>
            {showTitle && (
              <motion.h1
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="relative z-10 font-serif text-4xl md:text-6xl text-white tracking-widest bg-black/50 p-4 rounded-lg"
              >
                {title}
              </motion.h1>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MarvelIntro;