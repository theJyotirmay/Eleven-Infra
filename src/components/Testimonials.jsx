import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import bgImage from '../assets/oracle  2.webp';

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-32 bg-luxury-navy overflow-hidden">
      {/* Background Image with dark overlay */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center opacity-25 select-none pointer-events-none"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      
      {/* Soft Blue Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-navy via-luxury-navy/90 to-luxury-navy z-10" />

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center space-y-12">
        
        {/* Section Header */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[12px] text-white/60 uppercase tracking-[0.25em] font-semibold"
          >
            Investor Perspective
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl md:text-5xl font-normal text-white"
          >
            Client Satisfaction
          </motion.h2>
          <div className="w-12 h-[1px] bg-white/20 mx-auto mt-4" />
        </div>

        {/* Testimonial Card Container */}
        <div className="relative flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="glass-luxury-dark p-8 md:p-16 max-w-4xl shadow-2xl relative"
          >
            {/* Quote Icon */}
            <Quote className="w-10 h-10 text-white/10 mx-auto mb-6 shrink-0" />

            {/* Quote text */}
            <p className="font-serif text-lg md:text-2xl font-light italic leading-relaxed text-white/95 max-w-3xl mx-auto">
              "Investing in this commercial project has been one of the best decisions I’ve made. The prime location, modern infrastructure, and seamless connectivity make it an ideal space for business growth."
            </p>

            {/* Client Info */}
            <div className="mt-8 space-y-1">
              <p className="text-white font-medium tracking-widest text-sm uppercase">
                Jay Patel
              </p>
              <p className="text-white/50 text-[11px] uppercase tracking-widest font-semibold">
                Investor &nbsp; | &nbsp; Eleven The Oracle
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
