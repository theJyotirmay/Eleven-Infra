import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone } from 'lucide-react';
import bgSkyscraper from '../assets/AANGAN 1.webp';

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Premium Commercial',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate luxury API submission
    setTimeout(() => {
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <section id="contact" className="relative py-28 bg-luxury-navy text-white overflow-hidden">
      {/* Background Image of high-rise at twilight */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center opacity-30 select-none pointer-events-none"
        style={{ backgroundImage: `url(${bgSkyscraper})` }}
      />

      {/* Gradient Mask */}
      <div className="absolute inset-0 bg-gradient-to-r from-luxury-navy via-luxury-navy/90 to-luxury-navy/80 z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy via-transparent to-luxury-navy z-10" />

      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* Left Column: Direct Inquiries & Office Info */}
          <div className="lg:col-span-5 text-left space-y-10">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-[12px] text-white/50 uppercase tracking-[0.25em] font-semibold"
              >
                Get In Touch
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-serif text-4xl md:text-5xl font-normal leading-tight text-white"
              >
                Initiate a private <br />
                <span className="italic font-light text-white/80">consultation.</span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white/70 text-sm font-light leading-relaxed max-w-md"
            >
              Whether you are looking to acquire a premium 2 BHK residential apartment, explore prime commercial developments, or seek custom real estate guidance, our advisory team is prepared to represent you.
            </motion.p>

            {/* Direct Details list */}
            <div className="space-y-6 pt-4 border-t border-white/10 max-w-md text-left">
              <div className="flex items-start space-x-4">
                <MapPin size={18} className="text-white/50 mt-1 shrink-0" />
                <div>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">Headquarters</p>
                  <p className="text-sm font-light text-white/95 mt-0.5">Eleven The Oracle, Opp. Patel Tours and Travel, Paldi, Ahmedabad, Gujarat, India</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail size={18} className="text-white/50 mt-1 shrink-0" />
                <div>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">Electronic Inquiries</p>
                  <a href="mailto:eleven.infra.11@gmail.com" className="text-sm font-light text-white/95 mt-0.5 hover:text-white hover:underline cursor-pointer block">
                    eleven.infra.11@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone size={18} className="text-white/50 mt-1 shrink-0" />
                <div>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">Telephone advisory</p>
                  <a href="tel:+918401149611" className="text-sm font-light text-white/95 mt-0.5 hover:text-white hover:underline cursor-pointer block">
                    +91 84011 49611
                  </a>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-5 pt-6 border-t border-white/10 max-w-md">
              <a href="#" className="text-white/60 hover:text-white transition-colors duration-300" aria-label="Facebook">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors duration-300" aria-label="Instagram">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors duration-300" aria-label="YouTube">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163c-.272-1.018-1.077-1.823-2.095-2.095C19.544 3.5 12 3.5 12 3.5s-7.544 0-9.403.568C1.579 4.34 1.054 5.145.782 6.163.218 8.022.218 12 .218 12s0 3.978.564 5.837c.272 1.018 1.077 1.823 2.095 2.095 1.859.568 9.403.568 9.403.568s7.544 0 9.403-.568c1.018-.272 1.823-1.077 2.095-2.095.564-1.859.564-5.837.564-5.837s0-3.978-.564-5.837zm-14.248 9.493V8.344L15.438 12l-6.188 3.656z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Floating Contact Form */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-luxury-dark w-full max-w-[580px] p-8 md:p-12 shadow-2xl"
            >
              {isSubmitted ? (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-16 space-y-4"
                >
                  <div className="w-16 h-16 border border-white/20 rounded-full flex items-center justify-center mx-auto text-white">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-2xl font-normal pt-2">Submission Received</h3>
                  <p className="text-white/60 text-sm font-light max-w-sm mx-auto leading-relaxed">
                    An advisory representative from our Eleven Infra office will contact you within the next 12 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="text-left pb-2 border-b border-white/10">
                    <h3 className="font-serif text-2xl font-normal text-white">Schedule Private Liaison</h3>
                    <p className="text-white/50 text-[11px] uppercase tracking-widest mt-1">
                      Complete details for personalized follow-up
                    </p>
                  </div>

                  {/* Input Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                    {/* Full Name */}
                    <div className="relative group">
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-transparent border-b border-white/20 py-2.5 px-0 text-sm font-light text-white focus:outline-none focus:border-white transition-colors duration-300"
                        placeholder="Full Name"
                      />
                    </div>

                    {/* Email */}
                    <div className="relative group">
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-transparent border-b border-white/20 py-2.5 px-0 text-sm font-light text-white focus:outline-none focus:border-white transition-colors duration-300"
                        placeholder="Email Address"
                      />
                    </div>

                    {/* Telephone */}
                    <div className="relative group">
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full bg-transparent border-b border-white/20 py-2.5 px-0 text-sm font-light text-white focus:outline-none focus:border-white transition-colors duration-300"
                        placeholder="Telephone Number"
                      />
                    </div>

                    {/* Primary Interest */}
                    <div className="relative text-left">
                      <select
                        value={form.interest}
                        onChange={(e) => setForm({ ...form, interest: e.target.value })}
                        className="w-full bg-transparent border-b border-white/20 py-2.5 px-0 text-sm font-light text-white/80 focus:text-white focus:outline-none focus:border-white transition-colors duration-300 cursor-pointer"
                      >
                        <option value="Premium Commercial" className="bg-luxury-navy text-white py-2">Premium Commercial (Eleven The Oracle)</option>
                        <option value="Premium Residential" className="bg-luxury-navy text-white py-2">Premium Residential (Eleven Aangan)</option>
                        <option value="Investor Relations" className="bg-luxury-navy text-white py-2">Investor Relations</option>
                        <option value="General Inquiry" className="bg-luxury-navy text-white py-2">General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="relative text-left">
                    <textarea
                      rows="4"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-transparent border-b border-white/20 py-2 px-0 text-sm font-light text-white focus:outline-none focus:border-white transition-colors duration-300 resize-none"
                      placeholder="Share your specific search parameters or architectural desires..."
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-white text-luxury-navy font-semibold text-[13px] uppercase tracking-[0.2em] py-4.5 hover:bg-neutral-soft transition-colors duration-300 shadow-2xl"
                  >
                    Submit Advisory Request
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
