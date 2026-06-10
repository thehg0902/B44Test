import React from 'react';
import Navbar from '../components/tangy/Navbar';
import HeroSection from '../components/tangy/HeroSection';
import SectionDivider from '../components/tangy/SectionDivider';
import AboutSection from '../components/tangy/AboutSection';
import MenuSection from '../components/tangy/MenuSection';
import ReviewsSection from '../components/tangy/ReviewsSection';
import GallerySection from '../components/tangy/GallerySection';
import WhySection from '../components/tangy/WhySection';
import VisitSection from '../components/tangy/VisitSection';
import InstagramSection from '../components/tangy/InstagramSection';
import Footer from '../components/tangy/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <SectionDivider />
      <AboutSection />
      <SectionDivider />
      <MenuSection />
      <SectionDivider />
      <ReviewsSection />
      <SectionDivider />
      <GallerySection />
      <SectionDivider />
      <WhySection />
      <SectionDivider />
      <VisitSection />
      <SectionDivider />
      <InstagramSection />
      <Footer />
    </div>
  );
}