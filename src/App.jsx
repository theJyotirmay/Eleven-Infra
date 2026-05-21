import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProjects from './components/FeaturedProjects';
import AboutMission from './components/AboutMission';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-white text-luxury-navy selection:bg-luxury-navy selection:text-white">
      {/* Premium Sticky Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Featured Projects Grid */}
        <FeaturedProjects />

        {/* Philosophy / About Section */}
        <AboutMission />

        {/* Why Choose Us / Pillars */}
        <WhyChooseUs />

        {/* Services / Offerings */}
        <Services />

        {/* Testimonials Quote Slider */}
        <Testimonials />

        {/* Contact Form with Skyscraper sunset backdrop */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
