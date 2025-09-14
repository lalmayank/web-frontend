'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Expand, Volume2, VolumeX, X, Play, Pause } from 'lucide-react';

// --- TYPE DEFINITIONS ---
interface Experience {
  id: number;
  title: string;
  location: string;
  tagline: string;
  image: string;
  video: string;
}

// --- MOCK DATA ---
const experiences: Experience[] = [
    {
    id: 1,
    title: 'DZUKOU VALLEY',
    location: 'NAGALAND',
    tagline: 'Trek Through the Valley of Flowers',
    image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.lostwithpurpose.com%2Fwp-content%2Fuploads%2F2017%2F06%2FDSC07177.jpg&f=1&nofb=1&ipt=5026b13d7f5c0d988c9bb7fbbae1e0fda88c3fa3d423a2f2d3e5c14a682eb8b2',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-top-view-of-a-lonesome-road-in-the-middle-of-the-1524-large.mp4',
  },
  {
    id: 2,
    title: 'LIVING ROOT BRIDGES',
    location: 'MEGHALAYA',
    tagline: 'Discover Nature\'s Architecture',
    image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.XWpcfIcEJ9CumjEKst4TcQHaFV%3Fpid%3DApi&f=1&ipt=46bef2b19dba518cfd219112c0bd09bf41b32001fa27c86c67f06e4586b02347&ipo=images',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-road-in-the-middle-of-a-forest-4481-large.mp4',
  },
  {
    id: 3,
    title: 'TSONGMO LAKE',
    location: 'SIKKIM',
    tagline: 'Ride to the Glacial Heights',
    image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.q3mMMhkZ3OdigQ9TLh-wOAHaEK%3Fr%3D0%26pid%3DApi&f=1&ipt=17be9c6520df96aca72a299d081b6a967980a7281ce4e02de325dbb5423bd94a&ipo=images',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-road-in-the-mountains-of-a-beautiful-place-4482-large.mp4',
  },
  {
    id: 4,
    title: 'NAMDAPHA PARK',
    location: 'ARUNACHAL',
    tagline: 'Into the Wilds of the East',
    image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.SeOGvTquEtMIqs7TtELAGwAAAA%3Fr%3D0%26pid%3DApi&f=1&ipt=edc8ed64c00153b10999856295b0b8e0704a0d0afa795ed5b1469e16e4e212f9&ipo=images',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-dense-forest-in-a-mountain-canyon-4480-large.mp4',
  },
];


const ExplorerPage = ({ onExit }: { onExit: () => void }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [taglineVisible, setTaglineVisible] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  
  const activeExperience = experiences[activeIndex];

  const handleScroll = useCallback(() => {
    if (!carouselRef.current) return;
    const cardWidth = carouselRef.current.children[0].clientWidth;
    const newIndex = Math.round(carouselRef.current.scrollLeft / cardWidth);
    
    if (newIndex !== activeIndex) {
      setTaglineVisible(false);
      setTimeout(() => { setActiveIndex(newIndex); setTaglineVisible(true); }, 300);
    }
  }, [activeIndex]);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    let scrollTimeout: NodeJS.Timeout;
    const debouncedScroll = () => { clearTimeout(scrollTimeout); scrollTimeout = setTimeout(handleScroll, 150); };
    carousel.addEventListener('scroll', debouncedScroll);
    return () => carousel.removeEventListener('scroll', debouncedScroll);
  }, [handleScroll]);

  return (
    <motion.section 
        className="h-screen w-screen fixed top-0 left-0 z-50 bg-black text-white overflow-hidden font-sans"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7 }}
    >
      <video ref={videoRef} key={activeExperience.video} className="absolute inset-0 w-full h-full object-cover" src={activeExperience.video} autoPlay loop muted playsInline />
      <div className="absolute inset-0 bg-black/40" />
      
      <div className="relative z-10 h-full flex flex-col p-6 md:p-8 lg:p-12">
        <header className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
                <div className="w-1 h-6 bg-yellow-400"></div>
                <p className="text-lg font-bold tracking-widest uppercase">{activeExperience.title}</p>
            </div>
            <button onClick={onExit} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X size={24} /></button>
        </header>
        
        <div className="flex-1 flex flex-col justify-center items-center space-y-8">
            <h1 className={`text-4xl md:text-6xl font-bold transition-opacity duration-300 ${taglineVisible ? 'opacity-100' : 'opacity-0'}`}>{activeExperience.tagline}</h1>
            <div ref={carouselRef} className="w-full h-[400px] flex overflow-x-auto snap-x snap-mandatory scrollbar-hide pt-4" style={{ paddingLeft: 'calc(50% - 13rem)', paddingRight: 'calc(50% - 13rem)' }}>
                {experiences.map((exp, index) => (
                    <div key={exp.id} className="snap-center shrink-0 w-[26rem] px-4">
                        <div className={`relative h-full w-full rounded-2xl overflow-hidden transition-all duration-500 ease-in-out ${activeIndex === index ? 'transform scale-100 opacity-100' : 'transform scale-90 opacity-60'}`}>
                            <img src={exp.image} alt={exp.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-6 text-white">
                                <h2 className="text-3xl font-bold uppercase tracking-wider">{exp.title}</h2>
                                <p className="text-lg opacity-80">{exp.location}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        
        <footer className="w-full backdrop-blur-md bg-black/30 rounded-2xl p-4 flex items-center justify-between">
            {/* Footer content can be added back here if needed */}
            <div className="text-sm opacity-70">Interactive Experience</div>
            <button className="p-3 hover:bg-white/10 rounded-full transition-colors"><Expand size={24} /></button>
        </footer>
      </div>
    </motion.section>
  );
};

export default ExplorerPage;