import React from 'react';
import { Reveal } from '../components/ui/Reveal';
import { Quote } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-gray-100 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-gec-navy mb-4">About GEC</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A sanctuary of learning where tradition meets technology, nurturing the innovators of tomorrow.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        
        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <Reveal>
            <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-gec-gold h-full">
              <h3 className="text-2xl font-bold text-gec-navy mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                To be a world-class institution for technical education and research, fostering innovation, entrepreneurship, and ethical leadership to serve the global society.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-gec-blue h-full">
              <h3 className="text-2xl font-bold text-gec-navy mb-4">Our Mission</h3>
              <ul className="space-y-3 text-gray-600 leading-relaxed">
                <li className="flex gap-2"><span className="text-gec-blue">•</span> To provide quality education through state-of-the-art infrastructure.</li>
                <li className="flex gap-2"><span className="text-gec-blue">•</span> To promote research and collaborative development.</li>
                <li className="flex gap-2"><span className="text-gec-blue">•</span> To inculcate ethical values and social responsibility.</li>
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Chairman's Message */}
        <div className="bg-gec-navy rounded-3xl p-8 md:p-12 text-white relative overflow-hidden mb-24">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <Quote size={120} />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/3">
              <img src="https://picsum.photos/400/500" alt="Chairman" className="rounded-xl shadow-2xl border-4 border-gec-gold/30" />
            </div>
            <div className="w-full md:w-2/3">
              <h3 className="text-gec-gold font-bold uppercase tracking-widest mb-2">Chairman's Message</h3>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Building the Future, <br/>One Student at a Time</h2>
              <p className="text-gray-300 leading-relaxed text-lg mb-6">
                "At Gandhi Engineering College, we believe that education is not just about acquiring knowledge but about igniting a passion for learning. We are committed to creating an environment where students are challenged to think critically and empowered to become global change-makers."
              </p>
              <div>
                <p className="text-xl font-bold text-white">Dr. Satya Prakash</p>
                <p className="text-gec-gold">Chairman, GEC Group</p>
              </div>
            </div>
          </div>
        </div>

        {/* History Timeline - Simplified */}
        <div className="mb-24">
           <h2 className="text-3xl font-display font-bold text-center text-gec-navy mb-12">Our Journey</h2>
           <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
              {[
                 { year: '2006', title: 'Inception', desc: 'GEC established with 4 branches.' },
                 { year: '2012', title: 'Expansion', desc: 'Added MBA and M.Tech programs.' },
                 { year: '2018', title: 'Autonomous', desc: 'Granted Autonomous status by UGC.' },
                 { year: '2023', title: 'NAAC A+', desc: 'Achieved prestigious NAAC A+ accreditation.' }
              ].map((item, idx) => (
                 <Reveal key={idx}>
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                       <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-gec-gold text-slate-500 group-[.is-active]:text-emerald-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 ml-0 md:ml-auto md:mr-auto z-10 font-bold text-xs">
                          {item.year}
                       </div>
                       <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl shadow-md border border-gray-100">
                          <h3 className="font-bold text-gec-navy">{item.title}</h3>
                          <p className="text-sm text-gray-500">{item.desc}</p>
                       </div>
                    </div>
                 </Reveal>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};