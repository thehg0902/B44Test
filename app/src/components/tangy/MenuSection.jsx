import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from './useScrollAnimation';
import MenuCard from './MenuCard';

const menuItems = [
  {
    name: 'Hazelnut Latte',
    description: 'Rich espresso with smooth hazelnut flavor',
    category: 'Coffee',
    image: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/5a5c0d688_generated_23a4ceca.png',
    popular: true,
  },
  {
    name: 'Orange Americano Fizz',
    description: 'Refreshing citrus coffee experience',
    category: 'Coffee',
    image: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/50b4fc3aa_generated_a81180a5.png',
    popular: false,
  },
  {
    name: 'Iced Caramel Latte',
    description: 'Sweet and balanced signature drink',
    category: 'Coffee',
    image: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/b5efbdad5_generated_ffbb5cbc.png',
    popular: true,
  },
  {
    name: 'Pistachio Cruffin',
    description: 'Customer favorite with rich pistachio cream',
    category: 'Pastry',
    image: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/1c638c5cc_generated_9c09c91b.png',
    popular: true,
  },
  {
    name: 'Miso Caramel Apple Croissant',
    description: 'Seasonal specialty with umami sweetness',
    category: 'Pastry',
    image: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/e0f47cebc_generated_25ee9f5d.png',
    popular: false,
  },
  {
    name: 'Pain Au Chocolat',
    description: 'Classic French pastry, fresh baked daily',
    category: 'Pastry',
    image: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/ca890e090_generated_194c8074.png',
    popular: false,
  },
];

export default function MenuSection() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="menu" className="py-24 md:py-32 px-6 md:px-8 bg-warm-beige/40" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <p className="text-soft-gold text-sm tracking-[0.3em] uppercase font-body mb-4">Crafted With Care</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-espresso">
            Featured Menu
          </h2>
          <div className="w-12 h-px bg-sage mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {menuItems.map((item, index) => (
            <MenuCard key={item.name} item={item} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}