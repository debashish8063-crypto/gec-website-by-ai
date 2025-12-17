import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, GraduationCap, LogIn } from 'lucide-react';
import { NAV_ITEMS } from '../../constants';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Remove 'Admin' from regular nav items, we will handle it separately
  const publicNavItems = NAV_ITEMS.filter(item => item.label !== 'Admin');

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-2 shadow-lg' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gec-gold rounded-full flex items-center justify-center text-gec-navy shadow-lg group-hover:scale-110 transition-transform">
              <GraduationCap size={24} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-display font-bold tracking-wide ${scrolled ? 'text-white' : 'text-white'}`}>GEC</span>
              <span className={`text-[10px] tracking-[0.2em] font-sans font-medium uppercase ${scrolled ? 'text-gray-300' : 'text-gray-200'}`}>Autonomous</span>
            </div>
          </NavLink>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {publicNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `text-sm font-medium tracking-wide transition-colors relative hover:text-gec-gold ${
                  isActive ? 'text-gec-gold' : (scrolled ? 'text-white' : 'text-white')
                }`}
              >
                {item.label}
              </NavLink>
            ))}
            
            <button 
              onClick={() => navigate('/login')}
              className={`flex items-center gap-2 text-sm font-medium hover:text-gec-gold transition-colors ${scrolled ? 'text-white' : 'text-white'}`}
            >
              <LogIn size={16} /> Login
            </button>

            <a
              href="#apply"
              className="bg-gec-gold hover:bg-gec-lightGold text-gec-navy px-5 py-2 rounded-full text-sm font-bold transition-all shadow-md hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Apply Now
            </a>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${scrolled ? 'text-white' : 'text-white'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-nav border-t border-gray-700"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {publicNavItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${
                    isActive ? 'bg-gec-blue text-white' : 'text-gray-300 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                  to="/login"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800"
                >
                  Login Portal
              </NavLink>
              <div className="pt-4">
                <button className="w-full bg-gec-gold text-gec-navy px-4 py-3 rounded-md font-bold text-center">
                  Apply Online 2024
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};