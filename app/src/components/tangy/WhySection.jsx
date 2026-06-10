import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from './useScrollAnimation';
import { Coffee, Croissant, Leaf, Heart, MapPin, Star } from 'lucide-react';

const reasons = [
  { icon: Coffee, title: 'Specialty Coffee', description: 'Carefully sourced and crafted' },
  { icon: Croissant, title: 'Fresh Daily Pastries', description: 'Baked in-house every morning' },
  { icon: Leaf, title: 'Cozy Atmosphere', description: 'Warm and welcoming space' },
  { icon: Heart, title: 'Community Focused', description: 'Your neighborhood café' },
  { icon: MapPin, title: 'Markham Location', description: 'Conveniently located on Hwy 7' },
  { icon: Star, title: '4.9 Star Rating', description: '550+ happy reviews' },
];

export default function WhySection() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="py-24 md:py-32 px-6 md:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <p className="text-soft-gold text-sm tracking-[0.3em] uppercase font-body mb-4">The Experience</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-espresso">
            Why Customers Love Tangy
          </h2>
          <div className="w-12 h-px bg-sage mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {reasons.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 * index }}
              className="group text-center p-6 md:p-8 rounded-2xl border border-border/50 hover:border-soft-gold/30 bg-card hover:shadow-md transition-all duration-700"
            >
              <div className="w-14 h-14 rounded-full bg-warm-beige group-hover:bg-soft-gold/20 flex items-center justify-center mx-auto transition-colors duration-500">
                <item.icon className="w-6 h-6 text-coffee-brown" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-lg text-espresso mt-5">{item.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}