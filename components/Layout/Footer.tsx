import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gec-navy text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-display font-bold text-gec-gold">GEC Autonomous</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering the next generation of engineers and leaders through world-class education, innovation, and ethical values.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-gec-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gec-gold transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gec-gold transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gec-gold transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-6 border-b border-gray-700 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3">
              <li><NavLink to="/about" className="text-gray-400 hover:text-white text-sm transition-colors">About Us</NavLink></li>
              <li><NavLink to="/academics" className="text-gray-400 hover:text-white text-sm transition-colors">Academics</NavLink></li>
              <li><NavLink to="/admissions" className="text-gray-400 hover:text-white text-sm transition-colors">Admissions</NavLink></li>
              <li><NavLink to="/placements" className="text-gray-400 hover:text-white text-sm transition-colors">Placements</NavLink></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Alumni</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-6 border-b border-gray-700 pb-2 inline-block">Support</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Anti-Ragging Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Grievance Redressal</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Student Portal</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Faculty Login</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-6 border-b border-gray-700 pb-2 inline-block">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400 text-sm">
                <MapPin size={18} className="mt-1 text-gec-gold flex-shrink-0" />
                <span>Gandhi Vihar, Badaraghunathpur, Madanpur, Bhubaneswar, Odisha 752054</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 text-sm">
                <Phone size={18} className="text-gec-gold flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 text-sm">
                <Mail size={18} className="text-gec-gold flex-shrink-0" />
                <span>info@gec.edu.in</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Gandhi Engineering College. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed & Developed by GEC Tech Team</p>
        </div>
      </div>
    </footer>
  );
};