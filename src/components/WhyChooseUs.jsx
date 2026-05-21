import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Heart, Sun, MapPin, Users, Award } from 'lucide-react';

const features = [
  {
    icon: <Leaf className="w-6 h-6 stroke-[1.25]" />,
    title: '1. Join Our Green Community',
    desc: 'Our 2 BHK residential apartments are designed with solar-powered common amenities and beautiful garden areas, providing a green, serene, and cost-effective lifestyle.',
  },
  {
    icon: <Heart className="w-6 h-6 stroke-[1.25]" />,
    title: '2. Joyous Living',
    desc: 'Building not just structures, but vibrant, thriving communities that enhance the quality of life for residents.',
  },
  {
    icon: <Sun className="w-6 h-6 stroke-[1.25]" />,
    title: '3. Sustainability',
    desc: 'Committed to environmentally responsible practices and materials that promote long-term sustainability and community well-being.',
  },
  {
    icon: <MapPin className="w-6 h-6 stroke-[1.25]" />,
    title: '4. Excellence In Prime Location',
    desc: 'Where prime location meets unparalleled opportunity. Situated in the heart of Ahmedabad, our commercial spaces offer the ideal setting for businesses to thrive and succeed.',
  },
  {
    icon: <Users className="w-6 h-6 stroke-[1.25]" />,
    title: '5. Community And Networking',
    desc: 'Join a vibrant community of businesses and professionals at Eleven The Oracle.',
  },
  {
    icon: <Award className="w-6 h-6 stroke-[1.25]" />,
    title: '6. Quality Craftsmanship',
    desc: 'Delivering top-tier construction and design that meet the highest standards of quality and excellence.',
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-24 bg-white text-luxury-navy">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[12px] text-luxury-navy-light uppercase tracking-[0.25em] font-semibold"
          >
            Why Choose Us.
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl md:text-5xl font-normal leading-tight"
          >
            Crafting Homes With Care <br />
            <span className="italic font-light">And Excellence</span>
          </motion.h2>
          <div className="w-12 h-[1px] bg-luxury-navy/30 mx-auto mt-4" />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: idx * 0.08 }}
              whileHover={{ 
                y: -6,
                boxShadow: '0 20px 40px rgba(23, 59, 99, 0.05)'
              }}
              className="bg-neutral-soft p-8 lg:p-10 border border-neutral-gray flex flex-col items-start text-left transition-all duration-300 relative group"
            >
              {/* Feature Icon */}
              <div className="w-12 h-12 bg-white flex items-center justify-center text-luxury-navy border border-neutral-gray mb-6 group-hover:bg-luxury-navy group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>

              {/* Feature Title */}
              <h3 className="font-serif text-lg lg:text-xl font-normal mb-3 tracking-wide">
                {feature.title}
              </h3>

              {/* Feature Description */}
              <p className="text-luxury-navy-light/75 text-sm font-light leading-relaxed">
                {feature.desc}
              </p>

              {/* Decorative subtle border hover effect */}
              <div className="absolute top-0 left-0 w-[3px] h-0 bg-luxury-navy group-hover:h-full transition-all duration-300" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
