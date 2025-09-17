import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Calendar, Star } from 'lucide-react';
import { Footer } from '../components/Footer';

// The props interface is kept for consistency with App.tsx,
// though `events` and `onManageEvent` are not used in this specific view.
interface DashboardProps {
  events: any[];
  onCreateEvent: () => void;
  onManageEvent: (id: string) => void;
}

export function Dashboard({ onCreateEvent }: DashboardProps) {
  // Animation variants for the main container to stagger children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Animation variants for individual child elements
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    // This main container centers the content vertically and horizontally.
    // It takes up the full screen height minus the header/padding.
    <div className="flex items-center justify-center min-h-[calc(100vh-6rem)] pt-24 pb-16">
      <motion.div
        className="text-center flex flex-col items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Animated Card Stack Visual */}
        <motion.div className="relative w-64 h-40 mb-8" variants={itemVariants}>
          {/* Card 3 (Back) */}
          <motion.div
            className="absolute w-full h-full bg-[#1a1a1a] border border-white/10 rounded-2xl shadow-2xl"
            initial={{ y: 0, rotate: -8, scale: 0.9 }}
            animate={{
              y: [0, -8, 0],
              transition: {
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }}
          />
          {/* Card 2 (Middle) */}
          <motion.div
            className="absolute w-full h-full bg-[#1a1a1a] border border-white/10 rounded-2xl shadow-2xl"
            initial={{ y: 0, rotate: 0, scale: 0.95 }}
            animate={{
              y: [0, -10, 0],
              transition: {
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.2,
              },
            }}
          />
          {/* Card 1 (Front) */}
          <motion.div
            className="absolute w-full h-full bg-[#222222] border border-white/20 rounded-2xl shadow-2xl flex flex-col justify-between p-4"
            initial={{ y: 0, rotate: 5 }}
            animate={{
              y: [0, -12, 0],
              transition: {
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.4,
              },
            }}
          >
            <div className="flex items-center justify-between">
              <div className="w-16 h-2 bg-white/10 rounded-full" />
              <Star size={14} className="text-gray-500" />
            </div>
            <div className="space-y-2">
              <div className="w-full h-2 bg-white/10 rounded-full" />
              <div className="w-3/4 h-2 bg-white/10 rounded-full" />
            </div>
            <div className="flex items-center space-x-2">
              <Calendar size={12} className="text-gray-500" />
              <div className="w-20 h-2 bg-white/10 rounded-full" />
            </div>
          </motion.div>
        </motion.div>

        {/* Messaging */}
        <motion.h1
          className="text-3xl md:text-4xl font-bold text-white mb-3"
          variants={itemVariants}
        >
          Your Dashboard is Ready
        </motion.h1>

        <motion.p
          className="text-gray-400 mb-8 max-w-sm"
          variants={itemVariants}
        >
          It looks like you haven't created any events yet. Let's change that!
        </motion.p>

        {/* Call to Action Button */}
        <motion.div variants={itemVariants}>
          <motion.button
            onClick={onCreateEvent}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 bg-white text-black px-8 py-4 rounded-full font-semibold text-lg transition-transform shadow-lg shadow-white/5"
          >
            <Plus size={22} />
            <span>Create Your First Event</span>
          </motion.button>
        </motion.div>
      </motion.div>
     
    </div>
     
  );
}