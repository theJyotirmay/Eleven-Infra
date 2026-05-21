import React from 'react';
import { Logo } from './Navbar';
import { Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-luxury-navy text-white pt-24 pb-12 border-t border-white/5 relative z-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16">
          
          {/* Col 1: Brand & Logo */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <a href="#hero">
              <Logo light={true} />
            </a>
            <p className="text-white/60 text-xs font-light leading-relaxed max-w-sm">
              Eleven Infra is a dynamic and forward-thinking real estate company based in the vibrant city of Ahmedabad. We specialize in transforming visions into reality through exceptional commercial and residential developments.
            </p>
            <p className="text-white/40 text-[10px] uppercase tracking-widest font-semibold">
              RERA Reg No: PR/GJ/AHMEDABAD/PALDI/ELEVEN
            </p>
          </div>

          {/* Col 2: Locations / HQ */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-white/50 font-semibold">Offices</h4>
            <div className="space-y-4 text-xs font-light text-white/70">
              <div>
                <p className="font-serif text-white/90 text-sm">Ahmedabad HQ</p>
                <p className="mt-1 leading-relaxed">
                  Eleven The Oracle,<br />
                  Opposite Patel Tours & Travel,<br />
                  Paldi, Ahmedabad, Gujarat, India
                </p>
              </div>
            </div>
          </div>

          {/* Col 3: Directories & Sub-links */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-white/50 font-semibold">Directory</h4>
            <ul className="space-y-3 text-xs font-light text-white/70">
              <li>
                <a href="#hero" className="hover:text-white transition-colors duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="#philosophy" className="hover:text-white transition-colors duration-300">
                  About Us
                </a>
              </li>
              <li>
                <a href="#featured" className="hover:text-white transition-colors duration-300">
                  Projects
                </a>
                <ul className="pl-3 mt-1.5 space-y-1 border-l border-white/10 text-[11px] text-white/50">
                  <li>
                    <a href="#featured" className="hover:text-white transition-colors">
                      Eleven The Oracle
                    </a>
                  </li>
                  <li>
                    <a href="#featured" className="hover:text-white transition-colors">
                      Eleven Aangan
                    </a>
                  </li>
                </ul>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors duration-300">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Advisory Desk */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-[11px] uppercase tracking-[0.25em] text-white/50 font-semibold">Advisory Desk</h4>
            <div className="space-y-4 text-xs font-light text-white/70">
              <p>For custom residential or commercial inquiry, or to schedule a private site visit, please contact us:</p>
              <div className="flex items-center space-x-3 mt-2">
                <Phone size={13} className="text-white/40" />
                <a href="tel:+918401149611" className="hover:text-white transition-colors">+91 84011 49611</a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={13} className="text-white/40" />
                <a href="mailto:eleven.infra.11@gmail.com" className="hover:text-white hover:underline cursor-pointer">
                  eleven.infra.11@gmail.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Divider hairline */}
        <div className="w-full h-[1px] bg-white/10" />

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 text-[10px] text-white/40 uppercase tracking-widest font-semibold">
          <div className="text-center md:text-left">
            <p>&copy; 2026 – Eleven Infra. All rights reserved.</p>
          </div>
          
          {/* Prominent Elegant Credit */}
          <div className="text-center md:text-right flex flex-col items-center md:items-end gap-1">
            <span className="text-[9px] text-white/30 lowercase tracking-[0.1em] font-light">creative & marketing agency</span>
            <a 
              href="#" 
              className="text-white/60 hover:text-white tracking-[0.2em] transition-all duration-300 font-bold hover:scale-[1.02] inline-block"
            >
              Powered by Forbidden Fruit Advertising
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
