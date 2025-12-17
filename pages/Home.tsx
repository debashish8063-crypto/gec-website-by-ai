import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, CheckCircle, Play } from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';
import { HERO_STATS, LATEST_NEWS, TESTIMONIALS } from '../constants';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Video/Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="Campus" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gec-navy via-gec-navy/80 to-gec-navy/40"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-gec-gold/20 border border-gec-gold/40 text-gec-gold text-sm font-semibold tracking-wider mb-6 backdrop-blur-sm">
              ADMISSIONS OPEN 2024-25
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              Crafting <span className="gradient-text">Engineers</span>,<br />
              Creating <span className="text-white">Leaders.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
              Experience world-class education with NAAC A+ accreditation, cutting-edge labs, and a vibrant campus life in the heart of Odisha.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/admissions" className="w-full sm:w-auto px-8 py-4 bg-gec-gold hover:bg-gec-lightGold text-gec-navy rounded-full font-bold text-lg transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2 group">
                Apply Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/about" className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white/30 hover:bg-white/10 text-white rounded-full font-bold text-lg transition-all backdrop-blur-sm flex items-center justify-center gap-2">
                <Play size={18} fill="currentColor" /> Virtual Tour
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/50 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-gec-navy py-12 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {HERO_STATS.map((stat, idx) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <div className="flex flex-col items-center justify-center text-center p-4 group">
                  <div className="mb-4 text-gec-gold p-3 bg-gec-gold/10 rounded-full group-hover:bg-gec-gold group-hover:text-gec-navy transition-colors">
                    <stat.icon size={32} />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</h3>
                  <p className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-gec-gold/20 rounded-tl-3xl -z-10"></div>
                <img 
                  src="https://picsum.photos/800/1000?random=10" 
                  alt="Students in Library" 
                  className="rounded-lg shadow-2xl w-full object-cover h-[500px]"
                />
                <div className="absolute bottom-[-20px] right-[-20px] bg-white p-6 shadow-xl rounded-lg max-w-xs hidden md:block border border-gray-100">
                  <p className="text-gec-navy font-serif italic text-lg">"Excellence is not a skill, it is an attitude."</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div>
                <h4 className="text-gec-gold font-bold uppercase tracking-wider mb-2">About GEC</h4>
                <h2 className="text-4xl font-display font-bold text-gec-navy mb-6">A Legacy of <br/>Innovation & Integrity</h2>
                <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                  Established in 2006, Gandhi Engineering College has been a pioneer in technical education in Eastern India. With autonomous status and NAAC A+ grade, we offer a curriculum that blends theoretical depth with practical application.
                </p>
                <ul className="space-y-4 mb-8">
                  {['AICTE Approved & Autonomous', 'State-of-the-art Research Labs', 'Strong Industry Connect'].map((item, i) => (
                    <li key={i} className="flex items-center text-gray-700">
                      <CheckCircle className="text-gec-gold mr-3" size={20} /> {item}
                    </li>
                  ))}
                </ul>
                <Link to="/about" className="text-gec-blue font-bold hover:text-gec-navy flex items-center gap-2 transition-colors">
                  Read our full story <ArrowRight size={18} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* News & Updates Parallax */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-100 skew-x-12 transform origin-top translate-x-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-gec-navy">Latest News & Events</h2>
              <div className="h-1 w-20 bg-gec-gold mt-2"></div>
            </div>
            <Link to="/downloads" className="mt-4 md:mt-0 flex items-center text-gray-600 hover:text-gec-blue transition-colors">
              View all notices <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {LATEST_NEWS.map((news) => (
              <Reveal key={news.id} width="100%">
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100 h-full flex flex-col">
                  <div className="flex justify-between items-center mb-4">
                    <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wide ${
                      news.category === 'Academic' ? 'bg-blue-100 text-blue-800' :
                      news.category === 'Placement' ? 'bg-green-100 text-green-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {news.category}
                    </span>
                    <span className="text-gray-400 text-sm">{news.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gec-navy mb-3 line-clamp-2 hover:text-gec-blue cursor-pointer transition-colors">
                    {news.title}
                  </h3>
                  <div className="mt-auto pt-4 border-t border-gray-100">
                     <a href="#" className="text-sm font-medium text-gray-500 hover:text-gec-gold flex items-center">
                        Read More <ArrowRight size={14} className="ml-1" />
                     </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recruiters Carousel */}
      <section className="py-16 bg-gec-navy overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 text-center mb-10">
            <h2 className="text-2xl font-serif text-white opacity-80">Our Top Recruiters</h2>
         </div>
         <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {/* Doubled for seamless loop */}
            {[1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8].map((i, idx) => (
               <div key={idx} className="w-40 h-16 bg-white/10 rounded flex items-center justify-center backdrop-blur-sm shrink-0 hover:bg-white/20 transition-colors cursor-pointer">
                  <span className="text-white font-bold text-xl opacity-70">LOGO {i}</span>
               </div>
            ))}
         </div>
         <style>{`
            .animate-marquee {
               animation: marquee 25s linear infinite;
            }
            @keyframes marquee {
               0% { transform: translateX(0); }
               100% { transform: translateX(-50%); }
            }
         `}</style>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gec-blue text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to Define Your Future?</h2>
          <p className="text-xl text-blue-100 mb-10 font-light">
            Join the league of extraordinary engineers. Applications for the academic year 2024-25 are closing soon.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/admissions" className="px-10 py-4 bg-gec-gold text-gec-navy font-bold rounded-full text-lg shadow-lg hover:bg-white transition-colors">
              Apply Online
            </Link>
            <Link to="/contact" className="px-10 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full text-lg hover:bg-white hover:text-gec-blue transition-colors">
              Enquire Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};