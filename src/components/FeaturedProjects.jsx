import React from 'react';
import { motion } from 'react-scroll';
import { motion as m } from 'framer-motion';
import { MapPin, ArrowUpRight, Maximize2, Space } from 'lucide-react';
import img1 from '../assets/oracle 1.png';
import img2 from '../assets/AANGAN 1.webp';

const projects = [
  {
    id: 1,
    title: 'Eleven The Oracle',
    location: 'Paldi, Ahmedabad, Gujarat',
    price: 'Starts from ₹1 Cr',
    sqft: '80,000 Sq Ft',
    image: img1,
    category: 'COMMERCIAL DEVELOPMENT',
    sizeClass: 'lg:col-span-6 md:col-span-12',
  },
  {
    id: 2,
    title: 'Eleven Aangan',
    location: 'Janta Nagar, Chandlodia',
    price: 'Starts from ₹62 L',
    sqft: '150,000 Sq Ft',
    image: img2,
    category: 'RESIDENTIAL DEVELOPMENT',
    sizeClass: 'lg:col-span-6 md:col-span-12',
  },
];

const FeaturedProjects = () => {
  return (
    <section id="featured" className="py-24 bg-white text-luxury-navy">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="max-w-xl space-y-4">
            <m.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[12px] text-luxury-navy-light uppercase tracking-[0.25em] font-semibold"
            >
              Where Happiness Lives
            </m.div>
            <m.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-serif text-4xl md:text-5xl font-normal leading-tight"
            >
              Featured Projects.
            </m.h2>
          </div>
          
          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-luxury-navy-light/70 max-w-sm text-sm font-light leading-relaxed text-left md:text-right"
          >
            Discover our collection of landmark real estate developments in Ahmedabad. Composed with uncompromising quality craftsmanship, sustainability, and prime locations.
          </m.p>
        </div>

        {/* Asymmetric Grid Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <m.div
              key={project.id}
              className={`${project.sizeClass} group cursor-pointer relative overflow-hidden`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              {/* Image Container with Zoom effect */}
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-soft">
                <m.img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                
                {/* Cinematic Ambient Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy/80 via-luxury-navy/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
                
                {/* Upper Left category tag */}
                <div className="absolute top-6 left-6 z-20">
                  <span className="text-[10px] tracking-[0.25em] text-white bg-luxury-navy/90 backdrop-blur-md px-3.5 py-1.5 font-medium">
                    {project.category}
                  </span>
                </div>

                {/* Floating details icon */}
                <m.div 
                  whileHover={{ scale: 1.1 }}
                  className="absolute top-6 right-6 z-20 w-10 h-10 bg-white/20 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"
                >
                  <Maximize2 size={16} />
                </m.div>

                {/* Bottom floating details panel */}
                <div className="absolute bottom-0 left-0 w-full p-6 lg:p-10 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
                  <div className="space-y-2.5 text-left">
                    <div className="flex flex-wrap items-center gap-3 text-white/80">
                      <div className="flex items-center space-x-1">
                        <MapPin size={13} className="shrink-0 text-white/60" />
                        <span className="text-xs uppercase tracking-widest font-light">{project.location}</span>
                      </div>
                      <span className="text-white/30 hidden sm:inline">|</span>
                      <div className="flex items-center space-x-1">
                        <Space size={13} className="shrink-0 text-white/60" />
                        <span className="text-xs uppercase tracking-widest font-light">{project.sqft}</span>
                      </div>
                    </div>
                    <h3 className="font-serif text-2xl lg:text-3xl font-normal leading-tight group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex flex-col items-start sm:items-end justify-end text-left sm:text-right">
                    <p className="text-white/50 text-[10px] uppercase tracking-widest font-medium">Price Point</p>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-serif text-white font-medium">{project.price}</span>
                      <ArrowUpRight size={16} className="text-white opacity-65 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Extra Subtle Divider Hover Line */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-30" />
            </m.div>
          ))}
        </div>

        {/* View All CTAs */}
        <m.div 
          className="mt-20 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <m.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center space-x-4 border border-luxury-navy/20 px-10 py-5 text-luxury-navy uppercase tracking-[0.2em] text-[12px] font-semibold hover:border-luxury-navy hover:bg-luxury-navy hover:text-white transition-all duration-300"
          >
            <span>INQUIRE ABOUT PROJECTS</span>
            <ArrowUpRight size={16} />
          </m.a>
        </m.div>

      </div>
    </section>
  );
};

export default FeaturedProjects;
