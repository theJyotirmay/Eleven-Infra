import React from 'react';
import { motion } from 'framer-motion';
import { Home, Building2, TrendingUp, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="group-hover:stroke-white stroke-[#173B63] transition-colors duration-300" strokeWidth="1.25">
        <rect x="4" y="10" width="24" height="18" />
        <path d="M2 10L16 2L30 10" />
        <line x1="16" y1="18" x2="16" y2="28" />
        <line x1="10" y1="18" x2="10" y2="22" />
        <line x1="22" y1="18" x2="22" y2="22" />
      </svg>
    ),
    title: 'Residential Development',
    subtitle: 'Signature Communities',
    desc: 'where we redefine modern living with our exceptional residential projects.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="group-hover:stroke-white stroke-[#173B63] transition-colors duration-300" strokeWidth="1.25">
        <rect x="6" y="4" width="20" height="24" />
        <line x1="11" y1="8" x2="15" y2="8" />
        <line x1="11" y1="13" x2="15" y2="13" />
        <line x1="11" y1="18" x2="15" y2="18" />
        <line x1="17" y1="8" x2="21" y2="8" />
        <line x1="17" y1="13" x2="21" y2="13" />
        <line x1="17" y1="18" x2="21" y2="18" />
        <rect x="13" y="23" width="6" height="5" />
      </svg>
    ),
    title: 'Commercial Development',
    subtitle: 'Dynamic Workspace Solutions',
    desc: 'At Commercial Developments, we are dedicated to creating dynamic environments that inspire success and growth for businesses of all sizes.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="group-hover:stroke-white stroke-[#173B63] transition-colors duration-300" strokeWidth="1.25">
        <circle cx="16" cy="16" r="12" />
        <path d="M12 20L16 16L20 20" />
        <path d="M16 12L16 22" />
        <circle cx="16" cy="8" r="2" />
      </svg>
    ),
    title: 'Investors',
    subtitle: 'Strategic Wealth Growth',
    desc: 'Whether you’re a seasoned investor or exploring real estate for the first time, we provide the resources and expertise to help you achieve your financial goals.',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-neutral-soft text-luxury-navy">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-20">
          <div className="max-w-xl space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[12px] text-luxury-navy-light uppercase tracking-[0.25em] font-semibold"
            >
              Our Offerings
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-serif text-4xl md:text-5xl font-normal leading-tight"
            >
              Curated Development <br />
              <span className="italic font-light">Capabilities.</span>
            </motion.h2>
          </div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-luxury-navy-light/70 max-w-sm text-sm font-light leading-relaxed text-left md:text-right"
          >
            We manage the entire lifecycle of exceptional projects—from strict global location acquisition and pure design sketching to bespoke engineering and final delivery.
          </motion.p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ 
                y: -6,
                boxShadow: '0 25px 50px -12px rgba(23, 59, 99, 0.08)'
              }}
              className="bg-white p-10 lg:p-12 border border-neutral-gray flex flex-col justify-between items-start text-left transition-all duration-300 relative group min-h-[420px]"
            >
              <div>
                {/* SVG Icon container */}
                <div className="w-14 h-14 bg-neutral-soft flex items-center justify-center mb-8 border border-neutral-gray group-hover:bg-luxury-navy transition-colors duration-300">
                  {service.icon}
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] text-luxury-navy-light/50 uppercase tracking-[0.2em] font-semibold">
                    {service.subtitle}
                  </p>
                  <h3 className="font-serif text-xl lg:text-2xl font-normal tracking-wide group-hover:text-luxury-navy transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-luxury-navy-light/70 text-sm font-light leading-relaxed pt-3">
                    {service.desc}
                  </p>
                </div>
              </div>

              {/* Action Link at bottom */}
              <div className="mt-8 flex items-center space-x-2 text-luxury-navy/60 group-hover:text-luxury-navy transition-colors">
                <a href="#contact" className="text-[11px] uppercase tracking-widest font-semibold hover:underline underline-offset-4">
                  Inquire Capabilities
                </a>
                <ArrowRight size={13} className="group-hover:translate-x-1.5 transition-transform duration-300" />
              </div>

              {/* Subtle top-bar expand line */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-luxury-navy transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
