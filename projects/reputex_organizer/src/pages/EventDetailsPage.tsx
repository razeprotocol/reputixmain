// src/components/EventDetailsPage.tsx

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Calendar, MapPin, Users, Clock, CheckCircle, AlertCircle, User, Zap, Star } from 'lucide-react';

// --- TYPE DEFINITIONS ---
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
    reputationBonus?: number;
}

interface EventDetailsPageProps {
    event: Event;
    onBack: () => void;
}

// --- NEW: A reusable component for info rows ---
const InfoRow = ({ icon, title, description, className = '' }: { icon: React.ReactNode; title: string; description: string | number; className?: string }) => (
    <div className={`flex items-start space-x-4 ${className}`}>
        <div className="flex-shrink-0 text-white/50">{icon}</div>
        <div>
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="text-gray-400 text-sm">{description}</p>
        </div>
    </div>
);

// --- UPDATED: SpotlightCard with a cleaner aesthetic ---
const SpotlightCard = ({ children }: { children: React.ReactNode }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [mousePosition, setMousePosition] = useState({ x: -1, y: -1 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (cardRef.current) {
            const rect = cardRef.current.getBoundingClientRect();
            setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        }
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setMousePosition({ x: -1, y: -1 })}
            className="relative bg-white/5 rounded-2xl p-8 border border-white/10 overflow-hidden transition-colors duration-300"
        >
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{ background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(147, 197, 253, 0.1) 0%, transparent 40%)` }}
                animate={{ opacity: mousePosition.x > -1 ? 1 : 0 }}
                transition={{ duration: 0.3 }}
            />
            <motion.div
                className="absolute inset-0 rounded-2xl pointer-events-none border border-white/20 transition-opacity"
                animate={{ opacity: mousePosition.x > -1 ? 1 : 0 }}
                transition={{ duration: 0.3 }}
            />
            <div className="relative z-10">{children}</div>
        </div>
    );
};

export function EventDetailsPage({ event, onBack }: EventDetailsPageProps) {
    const [isRegistered, setIsRegistered] = useState(false);
    const [showApplicationForm, setShowApplicationForm] = useState(false);
    const [applicationData, setApplicationData] = useState({ motivation: '' });

    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"]
    });
    const parallaxY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

    const { date, time } = {
        date: new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
        time: new Date(`${event.date}T${event.time}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
    };

    const handleRegister = () => {
        if (event.requireApproval) {
            setShowApplicationForm(true);
        } else {
            setIsRegistered(true);
        }
    };

    const handleApplicationSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setShowApplicationForm(false);
        setIsRegistered(true);
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i: number = 0) => ({
            opacity: 1, y: 0,
            transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
        }),
    };

    return (
        <div className="relative text-white">
            {/* Full-screen background image with overlay */}
            <div 
                className="fixed inset-0 z-0 bg-cover bg-center" 
                style={{ backgroundImage: 'url(/ed-bg.jpg)' }}
            >
                <div className="absolute inset-0 bg-black/30" />
            </div>

            {/* Main content container */}
            <div className="relative z-10 pt-24 pb-16 min-h-screen">
                <div className="container mx-auto px-4 max-w-7xl">
                    <motion.button onClick={onBack} className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-8" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <ArrowLeft size={18} /><span>Back to Events</span>
                    </motion.button>

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-3 space-y-8">
                            {/* Hero Image Section */}
                            <motion.div ref={heroRef} className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-white/5 shadow-2xl" variants={itemVariants} initial="hidden" animate="visible">
                                <motion.img
                                    src={event.eventImage || 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=1200'}
                                    alt={event.name}
                                    style={{ y: parallaxY }}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />
                                <div className="absolute bottom-0 left-0 p-8">
                                    <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-lg">{event.name}</h1>
                                </div>
                            </motion.div>

                            {/* Event Description and Tags */}
                            <SpotlightCard>
                                <h2 className="text-3xl font-bold text-white mb-4">About This Event</h2>
                                <p className="text-gray-300 leading-relaxed whitespace-pre-line">{event.description}</p>
                                {event.skillTags && event.skillTags.length > 0 && (
                                    <>
                                        <div className="border-b border-white/10 my-6"></div>
                                        <h2 className="text-xl font-semibold text-white mb-4">Skills & Topics</h2>
                                        <div className="flex flex-wrap gap-2">
                                            {event.skillTags.map(tag => (
                                                <motion.div
                                                    key={tag}
                                                    className="bg-white/10 text-gray-200 px-3 py-1 rounded-full text-sm font-medium"
                                                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
                                                >
                                                    {tag}
                                                </motion.div>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </SpotlightCard>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-2">
                            <motion.div className="sticky top-24 space-y-6" variants={itemVariants} initial="hidden" animate="visible" custom={2}>
                                {/* Main Info Card */}
                                <SpotlightCard>
                                    <div className="space-y-6">
                                        <InfoRow
                                            icon={<Calendar size={20} />}
                                            title="Date & Time"
                                            description={`${date} at ${time}`}
                                        />
                                        <InfoRow
                                            icon={<MapPin size={20} />}
                                            title="Location"
                                            description={event.location}
                                        />
                                        <InfoRow
                                            icon={<Users size={20} />}
                                            title="Participants"
                                            description={`${event.participants} Registered`}
                                        />
                                        {event.reputationBonus && (
                                            <InfoRow
                                                icon={<Star size={20} />}
                                                title="Reputation Bonus"
                                                description={`+${event.reputationBonus} points`}
                                            />
                                        )}
                                    </div>
                                    <div className="pt-6 border-t border-white/10 mt-6">
                                        {isRegistered ? (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="text-center bg-green-500/10 p-6 rounded-lg"
                                            >
                                                <CheckCircle className="mx-auto text-green-400 mb-2" size={32} />
                                                <h3 className="font-semibold text-green-400">{event.requireApproval ? 'Application Submitted' : 'You are Registered!'}</h3>
                                                <p className="text-sm text-green-400/80 mt-1">{event.requireApproval ? 'We will notify you upon approval.' : 'Event details sent to your wallet.'}</p>
                                            </motion.div>
                                        ) : (
                                            <>
                                                {event.requireApproval && !showApplicationForm && (
                                                    <div className="flex items-start space-x-3 bg-blue-500/10 p-3 rounded-lg mb-4">
                                                        <AlertCircle className="text-blue-400 mt-0.5 flex-shrink-0" size={16} />
                                                        <p className="text-blue-300 text-sm">This event requires organizer approval. You'll need to submit a brief application.</p>
                                                    </div>
                                                )}
                                                <motion.button onClick={handleRegister} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="w-full bg-blue-500 hover:bg-blue-600 text-white px-6 py-4 rounded-full font-semibold text-lg transition-colors duration-300">
                                                    {event.requireApproval ? 'Apply to Join' : 'Register Now'}
                                                </motion.button>
                                            </>
                                        )}
                                    </div>
                                </SpotlightCard>

                                {/* Organizer Card */}
                                <div className="bg-white/5 rounded-2xl p-6 border border-white/10 flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center"><User size={24} className="text-gray-400" /></div>
                                    <div>
                                        <h3 className="font-semibold text-white">Organized by RepuTix</h3>
                                        <p className="text-sm text-gray-400">Trusted Organizer</p>
                                    </div>
                                </div>

                                {/* Interactive Map Section - RELOCATED */}
                                <div className="bg-white/5 rounded-2xl p-6 border border-white/10 group">
                                    <h2 className="text-xl font-semibold text-white mb-4">Venue Location</h2>
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block relative rounded-xl overflow-hidden cursor-pointer"
                                    >
                                        <div className="w-full aspect-[4/3] relative">
                                            <div className="absolute inset-0 bg-white/10 flex items-center justify-center">
                                                <MapPin size={48} className="text-white animate-pulse" />
                                            </div>
                                            <div className="absolute bottom-2 left-2 p-2 bg-black/70 rounded-lg backdrop-blur-sm text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                View on Google Maps
                                            </div>
                                        </div>
                                    </a>
                                    <p className="text-gray-400 text-sm mt-4">
                                        Click the pin to open this location on Google Maps.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Application Modal */}
            <AnimatePresence>
                {showApplicationForm && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-[#1a1a1a] rounded-2xl border border-white/10 w-full max-w-lg shadow-2xl">
                            <div className="p-8">
                                <h2 className="text-2xl font-bold text-white mb-2">Apply for {event.name}</h2>
                                <p className="text-gray-400 mb-6">Tell the organizer why you'd be a great fit.</p>
                                <form onSubmit={handleApplicationSubmit} className="space-y-6">
                                    <div>
                                        <label htmlFor="motivation" className="block text-sm font-medium text-gray-300 mb-2">Why do you want to attend? <span className="text-red-500">*</span></label>
                                        <textarea
                                            id="motivation"
                                            value={applicationData.motivation}
                                            onChange={(e) => setApplicationData({ motivation: e.target.value })}
                                            rows={5}
                                            className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-colors duration-300"
                                            placeholder="Share your motivation, relevant experience, and what you hope to gain..."
                                            required
                                        />
                                    </div>
                                    <div className="flex items-center space-x-4 pt-4">
                                        <motion.button type="button" onClick={() => setShowApplicationForm(false)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full bg-white/10 text-white py-3 rounded-full font-semibold transition-colors">Cancel</motion.button>
                                        <motion.button type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-full font-semibold transition-colors">Submit Application</motion.button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}