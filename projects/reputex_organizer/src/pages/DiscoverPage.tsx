// src/components/EventDetailsPage.tsx

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Calendar, MapPin, Users } from 'lucide-react';
import { Footer } from '../components/Footer';

// Assumes the Event interface is defined in a shared types file or App.tsx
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

interface DiscoverPageProps {
    events: Event[];
    onViewEvent: (eventId: string) => void;
}

// A reusable, styled select component for filters
const FilterSelect = ({ value, onChange, children }: { value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; children: React.ReactNode }) => (
    <select
        value={value}
        onChange={onChange}
        className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
    >
        {children}
    </select>
);

export function DiscoverPage({ events, onViewEvent }: DiscoverPageProps) {
    const [filters, setFilters] = useState({
        search: '',
        dateRange: 'all',
    });

    const filteredEvents = useMemo(() => {
        return events.filter(event => {
            // Search filter (name and description)
            if (filters.search && !event.name.toLowerCase().includes(filters.search.toLowerCase()) && !event.description.toLowerCase().includes(filters.search.toLowerCase())) {
                return false;
            }

            // Date range filter
            if (filters.dateRange !== 'all') {
                const eventDate = new Date(event.date);
                const now = new Date();
                now.setHours(0, 0, 0, 0); // Normalize to start of day
                const timeDiff = eventDate.getTime() - now.getTime();
                const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

                switch (filters.dateRange) {
                    case 'today':
                        if (eventDate.toDateString() !== now.toDateString()) return false;
                        break;
                    case 'week':
                        if (dayDiff < 0 || dayDiff > 7) return false;
                        break;
                    case 'month':
                        if (dayDiff < 0 || dayDiff > 30) return false;
                        break;
                }
            }
            return true;
        });
    }, [events, filters]);

    const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    const clearFilters = () => setFilters({ search: '', dateRange: 'all' });

    const hasActiveFilters = filters.search || filters.dateRange !== 'all';

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
    };

    return (
        <div className="relative text-white">
            {/* Full-screen background image with overlay */}
            {/* <div
                className="fixed inset-0 z-0 bg-cover bg-center"
                style={{ backgroundImage: 'url(/ed-bg.jpg)' }}
            >
                <div className="absolute inset-0 bg-black/30" />
            </div> */}

            {/* Main content container */}
            <div className="relative z-10 pt-24 pb-16 min-h-screen">
                <div className="container mx-auto px-4">
                    {/* Page Header */}
                    <motion.div initial="hidden" animate="visible" variants={itemVariants} className="mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Discover Events</h1>
                        <p className="text-gray-400 text-lg">Find new opportunities and connect with the community.</p>
                    </motion.div>

                    {/* Filters Bar */}
                    <motion.div initial="hidden" animate="visible" variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 items-center">
                        <div className="md:col-span-1 relative">
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                            <input
                                type="text"
                                placeholder="Search events..."
                                value={filters.search}
                                onChange={e => setFilters(p => ({ ...p, search: e.target.value }))}
                                className="w-full bg-black/50 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
                            />
                        </div>
                        <div className="md:col-span-1">
                            <FilterSelect value={filters.dateRange} onChange={e => setFilters(p => ({ ...p, dateRange: e.target.value }))}>
                                <option value="all">All Dates</option>
                                <option value="today">Today</option>
                                <option value="week">This Week</option>
                                <option value="month">This Month</option>
                            </FilterSelect>
                        </div>
                        <div className="md:col-span-1 flex justify-start md:justify-end">
                            {hasActiveFilters && (
                                <motion.button onClick={clearFilters} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center space-x-2 text-sm text-gray-400 hover:text-white">
                                    <X size={16} />
                                    <span>Clear Filters</span>
                                </motion.button>
                            )}
                        </div>
                    </motion.div>

                    {/* Results Grid */}
                    <AnimatePresence>
                        {filteredEvents.length > 0 ? (
                            <motion.div
                                key={JSON.stringify(filters)} // Re-trigger animation on filter change
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                            >
                                {filteredEvents.map(event => (
                                    <motion.div
                                        key={event.id}
                                        variants={itemVariants}
                                        whileHover={{ y: -5, transition: { duration: 0.2 } }}
                                        onClick={() => onViewEvent(event.id)}
                                        className="bg-black/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-colors cursor-pointer flex flex-col"
                                    >
                                        <div className="aspect-[16/9] bg-white/5">
                                            <img src={event.eventImage || 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800'} alt={event.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="p-6 flex flex-col flex-grow">
                                            <h3 className="font-semibold text-xl text-white mb-2">{event.name}</h3>
                                            <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">{event.description}</p>
                                            <div className="mt-auto space-y-3 text-sm text-gray-300">
                                                <div className="flex items-center space-x-2"><Calendar size={14} /><span>{formatDate(event.date)}</span></div>
                                                <div className="flex items-center space-x-2"><MapPin size={14} /><span>{event.location}</span></div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="empty-state"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center py-20"
                            >
                                <div className="w-20 h-20 bg-black/50 border border-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                    <Search size={32} className="text-gray-400" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-2">No Events Found</h3>
                                <p className="text-gray-400 mb-6">Try adjusting your search or filters to find what you're looking for.</p>
                                {hasActiveFilters && (
                                    <motion.button
                                        onClick={clearFilters}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="bg-white text-black px-6 py-3 rounded-full font-semibold"
                                    >
                                        Clear Filters
                                    </motion.button>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                
            </div>
        </div>
    );
}

