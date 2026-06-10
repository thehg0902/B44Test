import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from './useScrollAnimation';

const galleryImages = [
  { src: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/1b64712c4_generated_0b128f58.png', alt: 'Coffee and croissant from above', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/3037eda68_generated_3a5baece.png', alt: 'Latte art close-up', span: 'col-span-1 row-span-2' },
  { src: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/0ea58280d_generated_173a5d4a.png', alt: 'Fresh pastries display', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/35af07c9d_generated_a606c696.png', alt: 'Minimalist café interior', span: 'col-span-1 row-span-2' },
  { src: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/e4c6a6e13_generated_20b53bb1.png', alt: 'Customer enjoying coffee', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/6a29c1d31783daf5222aa76e/cb740a695_generated_7692c3ef.png', alt: 'Pour-over coffee preparation', span: 'col-span-1 row-span-2' },
];

export default function GallerySection() {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <section id="gallery" className="py-24 md:py-32 px-6 md:px-8 bg-warm-beige/40" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <p className="text-soft-gold text-sm tracking-[0.3em] uppercase font-body mb-4">Moments</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-espresso">
            Gallery
          </h2>
          <div className="w-12 h-px bg-sage mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[200px] md:auto-rows-[240px] gap-3 md:gap-4">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.1 * index }}
              className={`${img.span} group relative rounded-xl overflow-hidden cursor-pointer`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/20 transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}