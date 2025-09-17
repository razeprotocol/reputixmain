// src/pages/ProfilePage.tsx

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Wallet, Star, Award, History, Edit, LogOut, Upload, X } from 'lucide-react';

// --- TYPE DEFINITIONS ---
interface UserProfile {
  name: string;
  avatarUrl?: string;
  walletAddress: string;
  reputation: number;
  bio: string;
  dob?: string;       // Date of Birth
  contact?: string;   // Contact email or other info
}
interface Credential {
  id: string;
  eventName: string;
  date: string;
  imageUrl: string;
}
interface PastEvent {
    id: string;
    name: string;
    date: string;
    location: string;
}
interface ProfilePageProps {
  user: UserProfile; // This will be the initial/default user data
  credentials: Credential[];
  pastEvents: PastEvent[];
  onNavigateToEvent: (eventId: string) => void;
  onDisconnectWallet: () => void;
}

// --- Utility to convert a file to a Base64 string for localStorage ---
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};


// --- Edit Profile Modal Component ---
const EditProfileModal = ({ user, onSave, onClose }) => {
    const [formData, setFormData] = useState<UserProfile>(user);
    const avatarInputRef = useRef<HTMLInputElement>(null);

    const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const base64 = await fileToBase64(file);
            setFormData(prev => ({ ...prev, avatarUrl: base64 }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                className="bg-[#1a1a1a] rounded-2xl border border-white/10 w-full max-w-lg"
            >
                <div className="p-8">
                    <h2 className="text-2xl font-bold text-white mb-6">Edit Profile</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Avatar Upload */}
                        <div className="flex items-center space-x-4">
                            <div className="w-20 h-20 bg-white/5 rounded-full flex-shrink-0 relative">
                                {formData.avatarUrl ? (
                                    <img src={formData.avatarUrl} alt="Avatar" className="w-full h-full object-cover rounded-full" />
                                ) : (
                                    <User size={32} className="text-gray-400 m-auto" />
                                )}
                            </div>
                            <div>
                                <input type="file" ref={avatarInputRef} onChange={handleAvatarChange} className="hidden" accept="image/*" />
                                <button type="button" onClick={() => avatarInputRef.current?.click()} className="bg-white/10 px-4 py-2 rounded-full text-sm font-semibold hover:bg-white/20">Upload Photo</button>
                                <p className="text-xs text-gray-500 mt-2">PNG, JPG, GIF up to 5MB.</p>
                            </div>
                        </div>
                        {/* Form Fields */}
                        <div>
                            <label className="text-sm font-medium text-gray-300">Name</label>
                            <input type="text" value={formData.name} onChange={e => setFormData(p => ({...p, name: e.target.value}))} className="w-full mt-2 bg-white/5 p-3 rounded-lg border border-white/10" required />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-300">Bio</label>
                            <textarea value={formData.bio} onChange={e => setFormData(p => ({...p, bio: e.target.value}))} rows={3} className="w-full mt-2 bg-white/5 p-3 rounded-lg border border-white/10 resize-none" />
                        </div>
                         <div className="grid grid-cols-2 gap-4">
                             <div>
                                <label className="text-sm font-medium text-gray-300">Date of Birth</label>
                                <input type="date" value={formData.dob} onChange={e => setFormData(p => ({...p, dob: e.target.value}))} className="w-full mt-2 bg-white/5 p-3 rounded-lg border border-white/10" />
                            </div>
                             <div>
                                <label className="text-sm font-medium text-gray-300">Contact Email</label>
                                <input type="email" value={formData.contact} onChange={e => setFormData(p => ({...p, contact: e.target.value}))} className="w-full mt-2 bg-white/5 p-3 rounded-lg border border-white/10" />
                            </div>
                        </div>
                        {/* Actions */}
                        <div className="flex space-x-4 pt-4">
                            <button type="button" onClick={onClose} className="w-full py-3 bg-white/10 rounded-full font-semibold">Cancel</button>
                            <button type="submit" className="w-full py-3 bg-white text-black rounded-full font-semibold">Save Changes</button>
                        </div>
                    </form>
                </div>
            </motion.div>
        </motion.div>
    );
};


// --- Main Profile Page Component ---
export function ProfilePage({ user: initialUser, credentials, pastEvents, onNavigateToEvent, onDisconnectWallet }: ProfilePageProps) {
  
  const [userProfile, setUserProfile] = useState<UserProfile>(initialUser);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  // --- localStorage Logic ---
  // On component mount, try to load the profile from localStorage.
  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    } else {
        // If nothing is saved, use the initial prop data
        setUserProfile(initialUser);
    }
  }, [initialUser]);

  // Handler to save the updated profile to state and localStorage.
  const handleSaveProfile = (updatedProfile: UserProfile) => {
    setUserProfile(updatedProfile);
    localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    setIsEditModalOpen(false);
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number = 0) => ({
      opacity: 1, y: 0,
      transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
    }),
  };

  return (
    <>
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" animate="visible" variants={itemVariants} className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">My Profile</h1>
            <p className="text-gray-400 text-lg">Your on-chain reputation and event history.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column (Sticky Sidebar) */}
            <motion.div className="lg:col-span-1 lg:sticky top-24 h-fit" initial="hidden" animate="visible" variants={itemVariants} custom={1}>
              <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10">
                <div className="text-center">
                  <div className="w-24 h-24 bg-white/5 rounded-full mx-auto mb-4 flex items-center justify-center">
                    {userProfile.avatarUrl ? (
                      <img src={userProfile.avatarUrl} alt={userProfile.name} className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <User size={40} className="text-gray-400" />
                    )}
                  </div>
                  <h2 className="text-2xl font-bold text-white">{userProfile.name}</h2>
                  <div className="flex items-center justify-center space-x-2 text-gray-400 mt-1">
                    <Wallet size={14} />
                    <span>{userProfile.walletAddress}</span>
                  </div>
                </div>

                <div className="border-b border-white/10 my-6"></div>

                <div className="text-center">
                  <p className="text-gray-400 text-sm mb-1">Reputation Score</p>
                  <p className="text-5xl font-bold bg-gradient-to-br from-blue-400 to-purple-400 bg-clip-text text-transparent">{userProfile.reputation}</p>
                </div>

                <div className="border-b border-white/10 my-6"></div>

                <div>
                  <h3 className="font-semibold text-white mb-2">About</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{userProfile.bio || "No bio yet. Click 'Edit Profile' to add one."}</p>
                </div>

                <div className="mt-8 space-y-3">
                  <motion.button onClick={() => setIsEditModalOpen(true)} whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="w-full flex items-center justify-center space-x-2 bg-white/10 text-white py-3 rounded-full font-semibold">
                    <Edit size={16}/><span>Edit Profile</span>
                  </motion.button>
                  <motion.button onClick={onDisconnectWallet} whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="w-full flex items-center justify-center space-x-2 text-red-400 hover:bg-red-500/10 py-3 rounded-full font-semibold">
                    <LogOut size={16}/><span>Disconnect</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Right Column (Main Content) */}
            <div className="lg:col-span-2 space-y-8">
              <motion.div className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10" initial="hidden" animate="visible" variants={itemVariants} custom={2}>
                <h2 className="text-2xl font-semibold text-white mb-6">Verifiable Credentials</h2>
                {credentials.length > 0 ? (
                  <motion.div className="grid grid-cols-2 sm:grid-cols-3 gap-4" variants={{ visible: { transition: { staggerChildren: 0.05 }}}}>
                    {credentials.map(cred => (
                      <motion.div key={cred.id} variants={itemVariants} whileHover={{scale: 1.05, y: -5}} className="aspect-square bg-white/5 rounded-xl overflow-hidden cursor-pointer group relative">
                        <img src={cred.imageUrl} alt={cred.eventName} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-end">
                          <p className="font-bold text-white text-sm leading-tight">{cred.eventName}</p>
                          <p className="text-xs text-gray-300">{cred.date}</p>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <div className="text-center py-12 border-2 border-dashed border-white/10 rounded-lg">
                    <Award size={32} className="mx-auto text-gray-500 mb-4" />
                    <h3 className="font-semibold text-white">No Credentials Yet</h3>
                    <p className="text-gray-400">Attend events to earn verifiable badges.</p>
                  </div>
                )}
              </motion.div>

              <motion.div className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10" initial="hidden" animate="visible" variants={itemVariants} custom={3}>
                <h2 className="text-2xl font-semibold text-white mb-6">Event History</h2>
                {pastEvents.length > 0 ? (
                  <ul className="space-y-3">
                    {pastEvents.map(event => (
                      <motion.li key={event.id} whileHover={{scale: 1.02}} onClick={() => onNavigateToEvent(event.id)} className="p-4 bg-white/5 rounded-lg flex justify-between items-center cursor-pointer hover:bg-white/10 transition-colors">
                        <div>
                          <p className="font-semibold text-white">{event.name}</p>
                          <p className="text-sm text-gray-400">{event.location}</p>
                        </div>
                        <p className="text-sm text-gray-300">{event.date}</p>
                      </motion.li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-center py-12 border-2 border-dashed border-white/10 rounded-lg">
                    <History size={32} className="mx-auto text-gray-500 mb-4" />
                    <h3 className="font-semibold text-white">No Past Events</h3>
                    <p className="text-gray-400">Your attended events will appear here.</p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      
      <AnimatePresence>
        {isEditModalOpen && (
            <EditProfileModal 
                user={userProfile}
                onSave={handleSaveProfile}
                onClose={() => setIsEditModalOpen(false)}
            />
        )}
      </AnimatePresence>
    </>
  );
}