'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Expand, Volume2, VolumeX, X, Play, Pause, Facebook, Instagram, Twitter } from 'lucide-react';

// --- TYPE DEFINITIONS ---
interface Experience {
  id: number;
  title: string;
  location: string;
  tagline: string;
  image: string;
  video: string;
  distance: string;
  elevation: string;
  stats: {
    label: string;
    value: string;
  }[];
}

interface Destination {
    name: string;
    description: string;
    image: string;
}

interface Testimonial {
    quote: string;
    author: string;
    location: string;
    avatar: string;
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
    distance: '17 KM',
    elevation: '2452 M',
    stats: [
        { label: 'Avg. Duration', value: '2 Days' },
        { label: 'Best Season', value: 'June - Sept' },
        { label: 'Terrain', value: 'Rolling Hills' },
    ],
  },
  {
    id: 2,
    title: 'LIVING ROOT BRIDGES',
    location: 'MEGHALAYA',
    tagline: 'Discover Nature\'s Architecture',
    image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.XWpcfIcEJ9CumjEKst4TcQHaFV%3Fpid%3DApi&f=1&ipt=46bef2b19dba518cfd219112c0bd09bf41b32001fa27c86c67f06e4586b02347&ipo=images',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-road-in-the-middle-of-a-forest-4481-large.mp4',
    distance: '10 KM',
    elevation: '1400 M',
    stats: [
        { label: 'Structure', value: 'Bio-engineered' },
        { label: 'Age', value: '100+ Years' },
        { label: 'Location', value: 'Nongriat Village' },
    ],
  },
  {
    id: 3,
    title: 'TSONGMO LAKE',
    location: 'SIKKIM',
    tagline: 'Ride to the Glacial Heights',
    image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.q3mMMhkZ3OdigQ9TLh-wOAHaEK%3Fr%3D0%26pid%3DApi&f=1&ipt=17be9c6520df96aca72a299d081b6a967980a7281ce4e02de325dbb5423bd94a&ipo=images',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-road-in-the-mountains-of-a-beautiful-place-4482-large.mp4',
    distance: '40 KM',
    elevation: '3753 M',
    stats: [
        { label: 'Status', value: 'Sacred Lake' },
        { label: 'Winter', value: 'Frozen' },
        { label: 'Attraction', value: 'Yak Rides' },
    ],
  },
  {
    id: 4,
    title: 'NAMDAPHA PARK',
    location: 'ARUNACHAL',
    tagline: 'Into the Wilds of the East',
    image: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.SeOGvTquEtMIqs7TtELAGwAAAA%3Fr%3D0%26pid%3DApi&f=1&ipt=edc8ed64c00153b10999856295b0b8e0704a0d0afa795ed5b1469e16e4e212f9&ipo=images',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-dense-forest-in-a-mountain-canyon-4480-large.mp4',
    distance: 'N/A',
    elevation: '200-4571 M',
    stats: [
        { label: 'Biodiversity', value: 'Hotspot' },
        { label: 'Big Cats', value: '4 Species' },
        { label: 'Exploration', value: 'Trekking' },
    ],
  },
];

const popularDestinations: Destination[] = [
    { name: "Shillong", description: "The Scotland of the East, known for its pleasant climate and rolling hills.", image: "https://images.unsplash.com/photo-1609252811153-a0723828d84a?q=80&w=1974" },
    { name: "Tawang", description: "Home to the largest monastery in India, offering stunning mountain views.", image: "https://images.unsplash.com/photo-1626815343452-9b23b3a3e6b2?q=80&w=2070" },
    { name: "Kaziranga", description: "A World Heritage Site, famous for the one-horned rhinoceros.", image: "https://images.unsplash.com/photo-1594188360667-160a3b2b48e8?q=80&w=2070" },
    { name: "Majuli", description: "The largest river island in the world, a center of Vaishnavite culture.", image: "https://images.unsplash.com/photo-1625974128913-431242385b62?q=80&w=2070" },
    { name: "Gangtok", description: "The vibrant capital of Sikkim, nestled in the Himalayan mountains.", image: "https://images.unsplash.com/photo-1599493345138-9556a3c53a6a?q=80&w=1974" },
    { name: "Ziro Valley", description: "Famous for its pine-clad hills, rice fields, and the Apatani tribe.", image: "https://images.unsplash.com/photo-1617531332231-985555d48725?q=80&w=2070" },
];

const testimonials: Testimonial[] = [
    { quote: "An absolutely unforgettable journey. The landscapes were surreal, and the experience was seamless from start to finish. I've never seen anything like the Dzukou Valley.", author: "Aarav Sharma", location: "Mumbai", avatar: "https://randomuser.me/api/portraits/men/32.jpg" },
    { quote: "The living root bridges in Meghalaya felt like stepping into another world. This trip was perfectly curated, showing us the true magic of the Northeast. Highly recommended!", author: "Priya Patel", location: "Ahmedabad", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
    { quote: "From the serene Tsongmo Lake to the bustling streets of Gangtok, every moment was an adventure. The team behind this platform knows how to craft a truly special experience.", author: "Rohan Das", location: "Kolkata", avatar: "https://randomuser.me/api/portraits/men/36.jpg" },
];


// --- SUB-COMPONENTS ---

const IntroSection = ({ isVisible }: { isVisible: boolean }) => (
  <div className={`fixed inset-0 transition-opacity duration-1000 z-50 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1605648437349-38313a3b04b9?q=80&w=2070&auto=format&fit=crop')" }} />
    <div className="absolute inset-0 bg-black/40" />
    <div className="relative z-10 h-full flex flex-col">
      <header className="flex justify-end items-center p-6 md:p-8 space-x-4">
        <button className="text-white hover:text-gray-300 transition-colors">Login</button>
        <button className="bg-yellow-500 text-white font-semibold px-4 py-2 rounded-md hover:bg-yellow-600 transition-colors">Sign Up</button>
      </header>
      <div className="flex-1 flex flex-col justify-center items-center text-center px-4">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight">
          Discover the Magic <br /> of
        </h1>
        <h2 className="font-sans font-bold text-6xl md:text-8xl lg:text-9xl text-yellow-400 mt-2">
          Northeast India
        </h2>
        <p className="text-white text-lg md:text-xl max-w-2xl mt-6">
          Experience the untouched beauty, rich culture, and breathtaking landscapes of India's hidden paradise.
        </p>
      </div>
    </div>
  </div>
);

const ExplorerSection = ({ isVisible }: { isVisible: boolean }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [taglineVisible, setTaglineVisible] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoProgress, setVideoProgress] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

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

  const togglePlay = () => {
    if (videoRef.current) {
        if(videoRef.current.paused) { videoRef.current.play(); setIsPlaying(true); } 
        else { videoRef.current.pause(); setIsPlaying(false); }
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
        videoRef.current.muted = !videoRef.current.muted;
        setIsMuted(videoRef.current.muted);
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
        const progress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
        setVideoProgress(progress);
    }
  }

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) { document.documentElement.requestFullscreen(); } 
    else if (document.exitFullscreen) { document.exitFullscreen(); }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (isVisible) {
      video?.play(); setIsPlaying(true);
      video?.addEventListener('timeupdate', handleTimeUpdate);
    } else {
      video?.pause(); setIsPlaying(false);
    }
    return () => video?.removeEventListener('timeupdate', handleTimeUpdate);
  }, [isVisible]);

  return (
    <section className="h-screen w-screen flex-shrink-0 relative bg-black text-white overflow-hidden font-sans">
      <video ref={videoRef} key={activeExperience.video} className="absolute inset-0 w-full h-full object-cover" src={activeExperience.video} autoPlay loop muted={isMuted} playsInline />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 h-full flex flex-col p-6 md:p-8 lg:p-12">
        <header className="flex justify-between items-center"><div className="flex items-center space-x-2"><div className="w-1 h-6 bg-white"></div><p className="text-lg font-bold tracking-widest uppercase">{activeExperience.title}</p></div><button className="p-2 hover:bg-white/10 rounded-full transition-colors"><X size={24} /></button></header>
        <div className="flex-1 flex flex-col justify-center items-center space-y-8"><h1 className={`text-4xl md:text-6xl font-bold transition-opacity duration-300 ${taglineVisible ? 'opacity-100' : 'opacity-0'}`}>{activeExperience.tagline}</h1><div ref={carouselRef} className="w-full h-[400px] flex overflow-x-auto snap-x snap-mandatory scrollbar-hide pt-4" style={{ paddingLeft: 'calc(50% - 13rem)', paddingRight: 'calc(50% - 13rem)' }}>{experiences.map((exp, index) => (<div key={exp.id} className="snap-center shrink-0 w-[26rem] px-4"><div className={`relative h-full w-full rounded-2xl overflow-hidden transition-all duration-500 ease-in-out ${activeIndex === index ? 'transform scale-100 opacity-100' : 'transform scale-90 opacity-60'}`}><img src={exp.image} alt={exp.title} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div><div className="absolute bottom-0 left-0 p-6 text-white"><h2 className="text-3xl font-bold uppercase tracking-wider">{exp.title}</h2><p className="text-lg opacity-80">{exp.location}</p></div></div></div>))}</div></div>
        <footer className="w-full backdrop-blur-md bg-black/30 rounded-2xl p-4 flex items-center justify-between"><div className="flex items-center space-x-8"><button onClick={togglePlay} className="text-white hover:text-gray-300">{isPlaying ? <Pause size={24} /> : <Play size={24} />}</button><div className="w-48 h-1 bg-white/20 rounded-full"><div className="h-full bg-white rounded-full" style={{ width: `${videoProgress}%` }}></div></div><button onClick={toggleMute} className="flex items-center space-x-2">{isMuted ? <VolumeX size={24}/> : <Volume2 size={24} />}</button></div><div className="flex items-center space-x-6"><div className="text-center"><p className="text-2xl font-semibold">{activeExperience.distance}</p><p className="text-xs uppercase opacity-70">Distance</p></div><div className="text-center"><p className="text-2xl font-semibold">{activeExperience.elevation}</p><p className="text-xs uppercase opacity-70">Elevation</p></div>{activeExperience.stats.map(stat => (<div className="hidden md:block text-center" key={stat.label}><p className="text-2xl font-semibold">{stat.value}</p><p className="text-xs uppercase opacity-70">{stat.label}</p></div>))}</div><div className="flex items-center space-x-4"><button onClick={toggleFullScreen} className="p-3 hover:bg-white/10 rounded-full transition-colors"><Expand size={24} /></button></div></footer>
      </div>
    </section>
  );
};

const PopularDestinationsSection = () => (
    <section className="bg-white text-gray-800 py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Popular Destinations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {popularDestinations.map(dest => (
                    <div key={dest.name} className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                        <img src={dest.image} alt={dest.name} className="w-full h-56 object-cover" />
                        <div className="p-6">
                            <h3 className="text-2xl font-bold mb-2">{dest.name}</h3>
                            <p className="text-gray-600">{dest.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const TestimonialsSection = () => (
    <section className="bg-gray-50 text-gray-800 py-20 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">What Our Travelers Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                {testimonials.map((testimonial, index) => (
                    <div key={index} className="bg-white p-8 rounded-lg shadow-md">
                        <img src={testimonial.avatar} alt={testimonial.author} className="w-20 h-20 mx-auto rounded-full -mt-16 border-4 border-white" />
                        <p className="text-gray-600 italic my-4">"{testimonial.quote}"</p>
                        <p className="font-bold text-lg">{testimonial.author}</p>
                        <p className="text-gray-500">{testimonial.location}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const Footer = () => (
    <footer className="bg-gray-800 text-white py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
                <h3 className="text-xl font-bold mb-4">Northeast Explorer</h3>
                <p className="text-gray-400">Your gateway to the hidden paradise of India. Curated experiences for the modern traveler.</p>
            </div>
            <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-gray-400">
                    <li><a href="#" className="hover:text-white">Home</a></li>
                    <li><a href="#" className="hover:text-white">Destinations</a></li>
                    <li><a href="#" className="hover:text-white">About Us</a></li>
                    <li><a href="#" className="hover:text-white">Contact</a></li>
                </ul>
            </div>
            <div>
                <h4 className="font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-gray-400">
                    <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                </ul>
            </div>
            <div>
                <h4 className="font-semibold mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                    <a href="#" className="text-gray-400 hover:text-white"><Twitter /></a>
                    <a href="#" className="text-gray-400 hover:text-white"><Facebook /></a>
                    <a href="#" className="text-gray-400 hover:text-white"><Instagram /></a>
                </div>
            </div>
        </div>
        <div className="text-center text-gray-500 mt-8 pt-8 border-t border-gray-700">
            <p>&copy; {new Date().getFullYear()} Northeast Explorer. All Rights Reserved.</p>
        </div>
    </footer>
);


// --- MAIN PAGE COMPONENT ---
export default function NorthEastTourismPage() {
  const [view, setView] = useState('intro');

  useEffect(() => {
    const timer = setTimeout(() => {
      setView('explorer');
    }, 4000); // Change view after 4 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative bg-white">
      <IntroSection isVisible={view === 'intro'} />

      <div className={`transition-opacity duration-1000 ${view === 'explorer' ? 'opacity-100' : 'opacity-0'}`}>
         <ExplorerSection isVisible={view === 'explorer'} />
         <PopularDestinationsSection />
         <TestimonialsSection />
         <Footer />
      </div>
    </main>
  );
}

