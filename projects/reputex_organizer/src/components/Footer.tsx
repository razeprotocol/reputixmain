// src/components/Footer.tsx

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// --- UPDATED: ReputixLogo now contains the blending overlay ---
const ReputixLogo = () => {
    const fontClass = "font-sans font-black text-white uppercase";

    return (
        // This container is full-width and centered to hold the video
        <div className="relative w-screen left-1/2 p-10 -translate-x-1/2 h-auto">
            {/* Video background layer */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover z-10 opacity-20"
              src="/footer.mp4"
            />

            {/* --- ADDED: Gradient overlay to blend with the background --- */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-black to-transparent z-15" />
            
            {/* The text content, layered on top of the video and overlay */}
            <div className={`relative z-20 flex items-center justify-center text-[18vw] md:text-[14vw] lg:text-[12vw] leading-none ${fontClass}`}>
                <span>REPU</span>
                <div className="relative w-[0.7em] h-[1em]">
                    <div className="absolute top-0 left-0 w-full h-[0.2em] bg-white" />
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[0.2em] h-full bg-white" />
                </div>
                <span>IX</span>
            </div>
        </div>
    );
};

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} className="flex items-center space-x-2 text-white hover:text-gray-400 transition-colors group">
        <span>{children}</span>
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
    </a>
);


export function Footer() {
  return (
    // overflow-hidden is important here to contain the full-width video logo
    // Restored vertical padding for better blending
    <footer className="bg-black text-white pt-10 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 gap-x-8 mb-12 font-sans text-sm uppercase tracking-wider">
                
                <div className="md:col-span-5 space-y-4">
                    <p className="text-gray-400">Sign up for the latest work, news & insights</p>
                    <form className="flex items-center border-b border-gray-600 focus-within:border-white transition-colors py-2">
                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none"
                        />
                        <button type="submit" className="text-white hover:text-gray-400">
                            <ArrowRight size={16} />
                        </button>
                    </form>
                </div>

                <div className="md:col-span-2 md:col-start-7 space-y-4">
                    <FooterLink href="#">Twitter</FooterLink>
                    <FooterLink href="#">Discord</FooterLink>
                    <FooterLink href="#">GitHub</FooterLink>
                </div>

                <div className="md:col-span-2 space-y-4">
                    <FooterLink href="#">Terms</FooterLink>
                    <FooterLink href="#">Privacy Policy</FooterLink>
                    <FooterLink href="#">Cookies</FooterLink>
                </div>
                
                <div className="md:col-span-2 text-gray-400 space-y-1">
                    <p>&copy; 2025</p>
                    <p>THE REPUTIX PROJECT</p>
                </div>
            </div>
        </div>

        {/* The ReputixLogo is placed outside the container to allow it to be full-width */}
        <ReputixLogo />
    </footer>
  );
}