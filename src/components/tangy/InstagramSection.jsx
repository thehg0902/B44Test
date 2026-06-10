import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from './useScrollAnimation';
import { Instagram } from 'lucide-react';

const instagramImages = [
  { src: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/6151960cc_generated_b8f4c5e9.png', alt: 'Espresso being pulled' },
  { src: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/f6c806f7e_generated_aa043263.png', alt: 'Café flat lay' },
  { src: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/e4fd4699c_generated_15070a26.png', alt: 'Barista pouring latte art' },
  { src: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/74f5bef19_generated_bc688078.png', alt: 'Cozy café corner' },
];

export default function InstagramSection() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="py-24 md:py-32 px-6 md:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-12"
        >
          <Instagram className="w-7 h-7 text-soft-gold mx-auto mb-4" strokeWidth={1.5} />
          <h2 className="font-display text-3xl md:text-4xl text-espresso">
            Follow Our Daily Brews
          </h2>
          <a
            href="https://instagram.com/tangycafe_toronto"
            target="_blank"
            rel="noopener noreferrer"
            className="text-soft-gold text-sm tracking-wide hover:underline mt-3 inline-block"
          >
            @tangycafe_toronto
          </a>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {instagramImages.map((img, index) => (
            <motion.a
              key={index}
              href="https://instagram.com/tangycafe_toronto"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 * index }}
              className="group relative aspect-square rounded-xl overflow-hidden"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/30 transition-all duration-500 flex items-center justify-center">
                <Instagram className="w-8 h-8 text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}