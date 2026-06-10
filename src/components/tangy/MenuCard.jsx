import React from 'react';
import { motion } from 'framer-motion';

export default function MenuCard({ item, index, isVisible }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1 * index, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <div className="bg-card rounded-2xl overflow-hidden border border-border/50 hover:shadow-lg transition-all duration-700">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
          />
          {item.popular && (
            <div className="absolute top-3 right-3 bg-soft-gold text-espresso text-[10px] tracking-widest uppercase font-semibold px-3 py-1.5 rounded-full">
              Popular
            </div>
          )}
        </div>
        <div className="p-5">
          <p className="text-[10px] tracking-[0.25em] uppercase text-sage font-medium mb-1.5">
            {item.category}
          </p>
          <h3 className="font-display text-lg text-espresso">{item.name}</h3>
          <p className="text-muted-foreground text-sm mt-1.5 leading-relaxed">{item.description}</p>
        </div>
      </div>
    </motion.div>
  );
}