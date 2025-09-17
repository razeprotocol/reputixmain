import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Users, Compass, ArrowRight, Star, Zap, Shield, ChevronLeft, ChevronRight } from 'lucide-react';
import { Footer } from '../components/Footer'; 
// Interfaces remain the same
interface Event {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  description: string;
  participants: number;
  capacity?: number;
  ticketType: 'free' | 'paid';
  requireApproval: boolean;
  eventImage?: string;
  skillTags?: string[];
}

interface LandingPageProps {
  events: Event[];
  onCreateEvent: () => void;
  onExploreEvents: () => void;
  onViewEvent: (eventId: string) => void;
  onConnectWallet: () => void;
  connectedWallet: string | null;
}

export function LandingPage({ events, onCreateEvent, onExploreEvents, onViewEvent }: LandingPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const circlesOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  // State for the arc carousel
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselEvents = events; // Use all events provided

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % carouselEvents.length);
  };
  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + carouselEvents.length) % carouselEvents.length);
  };
  
  // Create refs for sections to apply scroll animations
  const featuresRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: featuresScrollYProgress } = useScroll({
    target: featuresRef,
    offset: ["start 0.8", "end 0.2"]
  });

  const featuresHeadingY = useTransform(featuresScrollYProgress, [0, 1], [50, 0]);
  const featuresHeadingOpacity = useTransform(featuresScrollYProgress, [0, 0.5], [0, 1]);

  return (
      <div ref={containerRef} className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0 opacity-40" src="/bg.mp4" />
        <div className="absolute inset-0 bg-black/10 z-0" />
        <motion.div style={{ opacity: circlesOpacity }} className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl" />
        </motion.div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-6xl md:text-8xl font-bold mb-6">
            The Future of<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-400">Verifiable Reputation</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
            Create events, build reputation, and earn verifiable NFT credentials.
            Join the next generation of skill validation powered by blockchain technology.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <motion.button onClick={onCreateEvent} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center space-x-2 bg-white text-black px-6 py-3 rounded-full font-semibold transition-transform">
              <Zap size={18} /><span>Create Event</span>
            </motion.button>
            <motion.button onClick={onExploreEvents} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center space-x-2 bg-white/10 text-white px-6 py-3 rounded-full font-semibold transition-transform">
              <Compass size={18} /><span>Explore</span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* --- MODIFIED Featured Events Section with Arc Carousel --- */}
      <section className="py-12 flex flex-col items-center justify-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-8 relative z-10"
        >
          <h2 className="text-7xl font-bold mb-4">Featured Events</h2>
          <p className="text-xl text-gray-400 max-w-xl mx-auto">
            Discover upcoming events and build your reputation.
          </p>
        </motion.div>

        <div className="relative h-[600px] -mt-32 w-full max-w-6xl mx-auto">
          {/* Arc Carousel Container */}
          <div className="absolute inset-0 flex items-center justify-center">
            {carouselEvents.map((event, index) => {
              const offset = index - activeIndex;
              // To create the infinite loop effect, calculate a "wrap-around" offset
              let normalizedOffset = offset;
              if (Math.abs(normalizedOffset) > carouselEvents.length / 2) {
                normalizedOffset = normalizedOffset > 0 ? normalizedOffset - carouselEvents.length : normalizedOffset + carouselEvents.length;
              }

              const angle = normalizedOffset * 25;
              const radius = 450;
              const yOffset = 100;

              const x = radius * Math.sin(angle * (Math.PI / 180));
              const y = radius * (1 - Math.cos(angle * (Math.PI / 180))) * 0.6 + yOffset;
              const scale = 1 - Math.abs(normalizedOffset) * 0.15; // Adjusted scale for more events
              const opacity = 1 - Math.abs(normalizedOffset) * 0.25; // Adjusted opacity for more events
              const zIndex = carouselEvents.length - Math.abs(normalizedOffset);

              return (
                <motion.div
                  key={event.id}
                  className="absolute w-64 h-64 cursor-pointer group" // Made cards bigger
                  onClick={() => onViewEvent(event.id)}
                  initial={false}
                  animate={{ x, y, scale, rotate: angle, opacity, zIndex }}
                  transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                >
                  <div className="relative w-full h-full bg-[#1a1a1a] rounded-3xl overflow-hidden border border-white/10 shadow-lg">
                    <img src={event.eventImage || 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800'} alt={event.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent p-4 flex flex-col justify-end">
                      <h3 className="font-semibold text-lg text-white leading-tight">{event.name}</h3>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Carousel Controls */}
          <motion.button
            onClick={handlePrev}
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            className="absolute top-1/2 left-0 md:left-10 transform -translate-y-1/2 w-14 h-14 bg-white/10 border border-white/20 rounded-full flex items-center justify-center z-20"
          >
            <ChevronLeft size={24} />
          </motion.button>
          <motion.button
            onClick={handleNext}
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            className="absolute top-1/2 right-0 md:right-10 transform -translate-y-1/2 w-14 h-14 bg-white/10 border border-white/20 rounded-full flex items-center justify-center z-20"
          >
            <ChevronRight size={24} />
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-12 relative z-10"
        >
          <motion.button
            onClick={onExploreEvents}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 bg-white text-black px-6 py-3 rounded-full font-semibold transition-transform"
          >
            <span>View All Events</span>
            <ArrowRight size={18} />
          </motion.button>
        </motion.div>
      </section>

      {/* --- MODIFIED Features Section --- */}
      <div ref={featuresRef}>
        <section className="py-20 bg-black text-white">
  <div className="container mx-auto px-6 max-w-7xl">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
        Why RepuTix?
      </h2>
      <p className="text-lg md:text-xl text-gray-400 max-w-xl mx-auto">
        Unlock a new standard of trust and professional credibility.
      </p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        { title: 'Verifiable Credentials', description: 'Earn NFT badges that prove your skills and attendance, creating a decentralized and trustworthy record of your accomplishments.' },
        { title: 'Reputation System', description: 'Build a trustworthy reputation score based on your active participation and verified attendance at events, workshops, and conferences.' },
        { title: 'AI-Powered Matching', description: 'Get personalized event recommendations and connect with professionals who share your interests and career goals, all powered by our intelligent AI.' }
      ].map((feature, index) => (
        <div
          key={feature.title}
          className="relative p-8 rounded-2xl border border-gray-800 transition-all duration-500 ease-in-out hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
        >
          <div className="relative z-10 flex flex-col h-full">
            <h3 className="text-2xl font-bold mb-3 text-blue-400">
              {feature.title}
            </h3>
            <p className="text-gray-300 leading-relaxed flex-grow">
              {feature.description}
            </p>
            {/* Optional: Add a subtle animated border on hover */}
            <span className="absolute inset-0 rounded-2xl border-2 border-transparent transition-all duration-500 ease-in-out transform scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100" style={{
              backgroundImage: 'linear-gradient(to right, #4F46E5, #3B82F6, #1D4ED8)',
            }}></span>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
        {/* Footer */}
         <Footer />
      </div>
    </div>
  );
}