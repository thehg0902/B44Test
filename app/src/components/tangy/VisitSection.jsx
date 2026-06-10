import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from './useScrollAnimation';
import { MapPin, Phone, Clock, Navigation, ExternalLink } from 'lucide-react';

export default function VisitSection() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="visit" className="py-24 md:py-32 px-6 md:px-8 bg-warm-beige/40" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <p className="text-soft-gold text-sm tracking-[0.3em] uppercase font-body mb-4">Find Us</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-espresso">
            Visit Tangy Cafe
          </h2>
          <div className="w-12 h-px bg-sage mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-card flex items-center justify-center flex-shrink-0 border border-border/50">
                <MapPin className="w-5 h-5 text-coffee-brown" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-display text-lg text-espresso mb-1">Address</h3>
                <p className="text-foreground/70 leading-relaxed">
                  3623 Hwy 7 #108<br />
                  Markham, ON L3R 8X6
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-card flex items-center justify-center flex-shrink-0 border border-border/50">
                <Phone className="w-5 h-5 text-coffee-brown" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-display text-lg text-espresso mb-1">Phone</h3>
                <a href="tel:9053051058" className="text-foreground/70 hover:text-soft-gold transition-colors">
                  (905) 305-1058
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-card flex items-center justify-center flex-shrink-0 border border-border/50">
                <Clock className="w-5 h-5 text-coffee-brown" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-display text-lg text-espresso mb-1">Hours</h3>
                <div className="text-foreground/70 space-y-1">
                  <p><span className="font-medium text-foreground/80">Mon – Fri:</span> 8:00 AM – 6:00 PM</p>
                  <p><span className="font-medium text-foreground/80">Sat – Sun:</span> 8:30 AM – 6:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href="https://maps.google.com/?q=3623+Hwy+7+%23108+Markham+ON+L3R+8X6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-espresso text-cream text-sm tracking-widest uppercase font-medium rounded-full hover:bg-coffee-brown transition-all duration-500"
              >
                <Navigation className="w-4 h-4" />
                Directions
              </a>
              <a
                href="tel:9053051058"
                className="flex items-center gap-2 px-6 py-3 border border-border text-foreground text-sm tracking-widest uppercase font-medium rounded-full hover:bg-card transition-all duration-500"
              >
                <Phone className="w-4 h-4" />
                Call
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="rounded-2xl overflow-hidden border border-border/50 h-[350px] md:h-full min-h-[350px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2878.5!2d-79.3278!3d43.8563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4d5f1d5a5a5a5%3A0x1234567890abcdef!2s3623%20ON-7%20%23108%2C%20Markham%2C%20ON%20L3R%208X6!5e0!3m2!1sen!2sca!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'sepia(20%) saturate(80%) brightness(95%)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Tangy Cafe Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}