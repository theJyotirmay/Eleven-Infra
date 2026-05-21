import React from 'react';
import { motion } from 'framer-motion';
import imgInterior from '../assets/Aangan 2.webp';
import imgExterior from '../assets/oracle 1.png';

const AboutMission = () => {
  return (
    <section id="philosophy" className="py-24 bg-neutral-soft text-luxury-navy overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Overlapping Architectural Image Collage */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            
            {/* Primary Large Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 1.0, ease: 'easeOut' }}
              className="w-11/12 aspect-[4/5] relative overflow-hidden bg-white shadow-2xl"
            >
              <img
                src={imgInterior}
                alt="Penthouse double-height lounge interior"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-luxury-navy/5" />
            </motion.div>

            {/* Overlapping Small Architectural Image */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, delay: 0.3, ease: 'easeOut' }}
              className="absolute -bottom-8 -right-4 w-3/5 aspect-square border-8 border-neutral-soft bg-white shadow-2xl overflow-hidden hidden sm:block z-10"
            >
              <img
                src={imgExterior}
                alt="Modern villa exterior reflecting pool"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-luxury-navy/10" />
            </motion.div>

            {/* Micro Decorative Grid lines */}
            <div className="absolute -top-6 -left-6 w-32 h-32 border-l border-t border-luxury-navy/15 pointer-events-none hidden sm:block" />
          </div>

          {/* Right Column: Editorial brand manifesto */}
          <div className="lg:col-span-6 flex flex-col items-start text-left space-y-8">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-[12px] text-luxury-navy-light uppercase tracking-[0.25em] font-semibold"
              >
                ELEVEN INFRA
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-serif text-4xl md:text-5xl font-normal leading-tight"
              >
                Our Mission & <br />
                <span className="italic font-light">Forward Vision.</span>
              </motion.h2>
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-2"
              >
                <h4 className="text-xs uppercase tracking-widest text-luxury-navy font-semibold">Our Mission</h4>
                <p className="text-luxury-navy-light/80 text-sm md:text-base font-light leading-relaxed tracking-wide">
                  At Eleven Infra, our mission is to transform visions into reality by developing innovative, sustainable, and exceptional residential and commercial spaces.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="space-y-2"
              >
                <h4 className="text-xs uppercase tracking-widest text-luxury-navy font-semibold">Our Vision</h4>
                <p className="text-luxury-navy-light/80 text-sm md:text-base font-light leading-relaxed tracking-wide">
                  Our vision at Eleven Infra is to be a leading force in shaping the future of urban and suburban landscapes through the creation of innovative, sustainable, and inspiring residential and commercial developments.
                </p>
              </motion.div>
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="pt-2"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center space-x-2 bg-luxury-navy text-white text-[12px] uppercase tracking-[0.2em] font-semibold px-7 py-4 hover:bg-luxury-navy-light transition-all duration-300"
              >
                <span>MORE ABOUT US</span>
                <span className="text-sm">→</span>
              </motion.a>
            </motion.div>

            {/* Numerical Statistics Grid */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-8 pt-8 w-full border-t border-luxury-navy/10"
            >
              <div>
                <p className="font-serif text-3xl md:text-4xl font-normal text-luxury-navy">2+</p>
                <p className="text-[10px] text-luxury-navy-light/60 uppercase tracking-widest mt-1 font-semibold">Signature Projects</p>
              </div>
              <div>
                <p className="font-serif text-3xl md:text-4xl font-normal text-luxury-navy">230K+</p>
                <p className="text-[10px] text-luxury-navy-light/60 uppercase tracking-widest mt-1 font-semibold">Sq Ft Scale</p>
              </div>
              <div>
                <p className="font-serif text-3xl md:text-4xl font-normal text-luxury-navy">100%</p>
                <p className="text-[10px] text-luxury-navy-light/60 uppercase tracking-widest mt-1 font-semibold">Green Commits</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutMission;
