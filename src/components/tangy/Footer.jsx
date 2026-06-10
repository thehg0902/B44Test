import React from 'react';
import { Instagram, MapPin, Phone } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit', href: '#visit' },
];

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream/80">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-12 md:gap-16">
          {/* Brand */}
          <div>
            <h3 className="font-display text-3xl md:text-4xl text-cream mb-4">Tangy Cafe</h3>
            <p className="text-cream/50 text-sm leading-relaxed max-w-xs">
              Handcrafted coffee, fresh pastries, and a cozy corner in the heart of Markham.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-soft-gold text-xs tracking-[0.3em] uppercase mb-5">Navigate</p>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-cream/60 text-sm hover:text-soft-gold transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-soft-gold text-xs tracking-[0.3em] uppercase mb-5">Contact</p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-cream/40 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                <p className="text-cream/60 text-sm">
                  3623 Hwy 7 #108<br />Markham, ON L3R 8X6
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-cream/40 flex-shrink-0" strokeWidth={1.5} />
                <a href="tel:9053051058" className="text-cream/60 text-sm hover:text-soft-gold transition-colors">
                  (905) 305-1058
                </a>
              </div>
              <a
                href="https://instagram.com/tangycafe_toronto"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-cream/60 hover:text-soft-gold transition-colors"
              >
                <Instagram className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
                <span className="text-sm">@tangycafe_toronto</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-cream/10 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/30 text-xs tracking-wide">
            © {new Date().getFullYear()} Tangy Cafe. All rights reserved.
          </p>
          <p className="text-cream/20 text-xs font-display italic">
            Slow Sip. Stay.
          </p>
        </div>
      </div>

      {/* Oversized brand mark */}
      <div className="overflow-hidden h-20 md:h-28 relative">
        <p className="font-display text-[8rem] md:text-[14rem] text-cream/[0.03] leading-none text-center -mt-12 md:-mt-20 select-none">
          Tangy
        </p>
      </div>
    </footer>
  );
}