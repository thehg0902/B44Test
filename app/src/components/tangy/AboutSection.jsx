import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from './useScrollAnimation';
import { Coffee, Croissant, Users, Leaf } from 'lucide-react';

const ABOUT_IMAGE = "https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/f3e37d88e_generated_ef8987a7.png";

const features = [
  { icon: Coffee, label: 'Specialty Coffee' },
  { icon: Croissant, label: 'Freshly Baked Pastries' },
  { icon: Users, label: 'Local Community' },
  { icon: Leaf, label: 'Relaxing Environment' },
];

export default function AboutSection() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden">
              <img
                src={ABOUT_IMAGE}
                alt="Barista pouring latte art at Tangy Cafe"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 md:w-32 md:h-32 rounded-full bg-soft-gold/20 blur-2xl" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-soft-gold text-sm tracking-[0.3em] uppercase font-body mb-4">Our Story</p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-espresso leading-tight">
              A Place To<br />Slow Down
            </h2>
            <div className="w-12 h-px bg-sage mt-6 mb-8" />
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed font-body">
              At Tangy Cafe, every cup is carefully crafted and every pastry is baked fresh to create a café experience that feels warm, personal, and memorable.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">
              {features.map((feat, i) => (
                <motion.div
                  key={feat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-warm-beige flex items-center justify-center flex-shrink-0">
                    <feat.icon className="w-4.5 h-4.5 text-coffee-brown" strokeWidth={1.5} />
                  </div>
                  <span className="text-sm text-foreground/80 font-medium">{feat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}