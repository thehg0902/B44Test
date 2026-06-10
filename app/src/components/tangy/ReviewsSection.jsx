import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from './useScrollAnimation';
import { Star } from 'lucide-react';

const reviews = [
  {
    text: "The hazelnut latte was absolutely delicious and the service was top notch.",
    author: "Sarah M.",
  },
  {
    text: "Amazing people, amazing drinks. The hot hazelnut latte was immaculate.",
    author: "David L.",
  },
  {
    text: "The oat latte was smooth and silky. The black sesame cookie was delightful.",
    author: "Emily W.",
  },
];

function StarRating() {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-soft-gold text-soft-gold" />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="reviews" className="py-24 md:py-32 px-6 md:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-6"
        >
          <p className="text-soft-gold text-sm tracking-[0.3em] uppercase font-body mb-4">What People Say</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-espresso">
            Customer Reviews
          </h2>
          <div className="w-12 h-px bg-sage mx-auto mt-6" />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-8 mb-16 mt-8"
        >
          <div className="text-center">
            <p className="font-display text-3xl md:text-4xl text-espresso">4.9</p>
            <p className="text-sm text-muted-foreground mt-1">Rating</p>
          </div>
          <div className="w-px h-10 bg-border" />
          <div className="text-center">
            <p className="font-display text-3xl md:text-4xl text-espresso">550+</p>
            <p className="text-sm text-muted-foreground mt-1">Reviews</p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.15 }}
              className="bg-card rounded-2xl p-8 border border-border/50"
            >
              <StarRating />
              <p className="font-display italic text-foreground/80 text-lg leading-relaxed mt-5">
                "{review.text}"
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-warm-beige flex items-center justify-center">
                  <span className="text-xs font-medium text-coffee-brown">
                    {review.author.charAt(0)}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground font-medium">{review.author}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}