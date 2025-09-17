import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Compass, Home, Wallet, X, Menu, User, FileText, LogOut } from 'lucide-react';
import type { Page } from '../App'; 

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  connectedWallet: string | null;
  onConnectWallet: () => void;
  onDisconnectWallet: () => void;
  docsUrl: string;
}

export function Header({ currentPage, onNavigate, connectedWallet, onConnectWallet, onDisconnectWallet, docsUrl }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const truncateWalletAddress = (address: string) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // --- Navigation Items Logic ---
  const baseNavItems = [
    { id: 'landing' as Page, label: 'Home', icon: Home },
    { id: 'discover' as Page, label: 'Discover', icon: Compass },
  ];

  const connectedNavItems = [
    { id: 'dashboard' as Page, label: 'My Events', icon: Calendar },
    { id: 'profile' as Page, label: 'Profile', icon: User },
  ];

  const docsNavItem = { id: 'docs' as const, label: 'Docs', icon: FileText, href: docsUrl };
  
  const allNavItemsForMobile = connectedWallet
    ? [...baseNavItems, docsNavItem, ...connectedNavItems]
    : [...baseNavItems, docsNavItem];

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4"
      >
        <div className={`w-[95%] max-w-6xl flex items-center justify-between h-16 px-6 rounded-2xl border border-white/10 bg-black/30 backdrop-blur-lg transition-shadow duration-300 ${isScrolled ? 'shadow-lg' : ''}`}>
          
          {/* --- UPDATED LOGO SECTION --- */}
          <motion.div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('landing')} whileHover={{ scale: 1.05 }}>
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-8 h-8 rounded-lg object-cover" // Styled to fit the container
            >
              <source src="/logo.mp4" type="video/mp4" />
            </video>
            <span className="hidden sm:block font-semibold text-lg text-white">RepuTix</span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2 bg-white/5 p-1 rounded-full">
            {baseNavItems.map((item) => (
              <motion.button key={item.id} onClick={() => onNavigate(item.id)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={`relative flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${currentPage === item.id ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
                {currentPage === item.id && <motion.div layoutId="active-pill" className="absolute inset-0 bg-white/10 rounded-full" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
                <item.icon size={16} /><span className="relative">{item.label}</span>
              </motion.button>
            ))}
            <motion.a href={docsUrl} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="relative flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium text-gray-400 hover:text-white transition-colors">
              <FileText size={16} /><span className="relative">Docs</span>
            </motion.a>
            {connectedWallet && connectedNavItems.map((item) => (
              <motion.button key={item.label} onClick={() => onNavigate(item.id)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={`relative flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${currentPage === item.id ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
                {currentPage === item.id && <motion.div layoutId="active-pill" className="absolute inset-0 bg-white/10 rounded-full" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
                <item.icon size={16} /><span className="relative">{item.label}</span>
              </motion.button>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {connectedWallet ? (
              <div className="relative" ref={profileRef}>
                <motion.button onClick={() => setIsProfileOpen(!isProfileOpen)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-transparent hover:border-white/20"><User size={20} /></motion.button>
                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute top-14 right-0 w-60 bg-[#1a1a1a] border border-white/10 rounded-xl shadow-lg p-2">
                      <div className="px-3 py-2 border-b border-white/10 mb-2">
                        <p className="text-sm font-medium text-white">Connected Wallet</p><p className="text-xs text-gray-400">{truncateWalletAddress(connectedWallet)}</p>
                      </div>
                      <button onClick={() => { onDisconnectWallet(); setIsProfileOpen(false); }} className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-md transition-colors"><LogOut size={16} /><span>Disconnect</span></button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <motion.button onClick={onConnectWallet} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="hidden md:flex items-center space-x-2 px-4 py-2 bg-white text-black rounded-full font-semibold text-sm">
                <Wallet size={16} /><span>Connect Wallet</span>
              </motion.button>
            )}
            <div className="md:hidden"><motion.button onClick={() => setIsMenuOpen(!isMenuOpen)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 rounded-full bg-white/10">{isMenuOpen ? <X size={20} /> : <Menu size={20} />}</motion.button></div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="fixed top-24 left-4 right-4 z-40 p-4 bg-black/50 backdrop-blur-lg border border-white/10 rounded-2xl md:hidden">
            <nav className="flex flex-col space-y-1">
              {allNavItemsForMobile.map((item) =>
                item.href ? (
                  <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 p-3 rounded-lg text-base font-medium text-gray-400 hover:bg-white/5"><item.icon size={20} /><span>{item.label}</span></a>
                ) : (
                  <button key={item.label} onClick={() => { onNavigate(item.id as Page); setIsMenuOpen(false); }} className={`flex items-center space-x-3 p-3 rounded-lg text-base font-medium transition-colors ${currentPage === item.id ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5'}`}><item.icon size={20} /><span>{item.label}</span></button>
                )
              )}
              <div className="border-t border-white/10 my-2"></div>
              {connectedWallet ? (
                <button onClick={() => { onDisconnectWallet(); setIsMenuOpen(false); }} className="flex items-center space-x-3 p-3 rounded-lg text-base font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300"><LogOut size={20} /><span>Disconnect</span></button>
              ) : (
                <button onClick={() => { onConnectWallet(); setIsMenuOpen(false); }} className="flex items-center space-x-3 p-3 rounded-lg text-base font-medium bg-white/10 text-white"><Wallet size={20} /><span>Connect Wallet</span></button>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}