import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const HERO_IMAGE = "https://media.base44.com/images/public/user_6a1723953a50cbe074d5d594/1735822d3_ChatGPTImageJun10202603_20_42PM.png";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Tangy Cafe interior with steaming coffee cup on wooden table, golden hour sunlight"
          className="w-full h-full object-cover" />
        
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/40 via-espresso/20 to-espresso/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-soft-gold text-sm md:text-base tracking-[0.35em] uppercase font-body mb-4">
          
          Markham, Ontario
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-display tracking-wide text-shadow-hero text-9xl sm:text-9xl md:text-9xl lg:text-9xl">
          
          Tangy Cafe
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-6 md:mt-8">
          
          <p className="font-display italic text-cream/90 text-xl md:text-2xl lg:text-3xl tracking-wide">
            Slow Sip. Stay.
          </p>
          <p className="text-cream/70 font-body text-sm md:text-base mt-4 max-w-lg mx-auto leading-relaxed">
            Handcrafted coffee, fresh pastries, and a cozy corner in the heart of Markham.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-col sm:flex-row gap-4 mt-10">
          
          <a
            href="#menu"
            className="px-8 py-3.5 bg-soft-gold/90 text-espresso text-sm tracking-widest uppercase font-medium rounded-full hover:bg-soft-gold transition-all duration-500 backdrop-blur-sm">
            
            View Menu
          </a>
          <a
            href="#visit"
            className="px-8 py-3.5 border border-cream/40 text-cream text-sm tracking-widest uppercase font-medium rounded-full hover:bg-cream/10 transition-all duration-500 backdrop-blur-sm">
            
            Visit Us
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px bg-cream/40 animate-breathe" />
        <ChevronDown className="w-4 h-4 text-cream/50 animate-float" />
      </div>
    </section>);

}