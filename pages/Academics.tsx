import React, { useState } from 'react';
import { DEPARTMENTS } from '../constants';
import { Reveal } from '../components/ui/Reveal';
import { ArrowRight, BookOpen } from 'lucide-react';

export const Academics: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'UG' | 'PG' | 'Diploma'>('UG');

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="bg-gec-navy py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Academic Programs</h1>
        <p className="text-gray-400">Discover our wide range of industry-aligned courses.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white rounded-full p-1 shadow-md border border-gray-200">
            {(['UG', 'PG', 'Diploma'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-full text-sm font-bold transition-all ${
                  activeTab === tab 
                    ? 'bg-gec-navy text-white shadow-lg' 
                    : 'text-gray-500 hover:text-gec-navy'
                }`}
              >
                {tab === 'UG' ? 'B.Tech' : tab === 'PG' ? 'M.Tech / MBA' : 'Diploma'}
              </button>
            ))}
          </div>
        </div>

        {/* Departments Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DEPARTMENTS.map((dept, idx) => (
            <Reveal key={dept.id} delay={idx * 0.1}>
              <div className="bg-white rounded-xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100 h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gec-navy/20 group-hover:bg-gec-navy/0 transition-colors z-10"></div>
                  <img 
                    src={dept.image} 
                    alt={dept.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gec-navy mb-2">{dept.name}</h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-3">{dept.description}</p>
                  
                  <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
                     <span className="text-xs text-gray-400 font-medium">HOD: {dept.hod}</span>
                     <button className="text-gec-gold hover:text-gec-blue font-bold text-sm flex items-center gap-1 transition-colors">
                        Details <ArrowRight size={14} />
                     </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Academic Calendar CTA */}
        <div className="mt-20 bg-white p-8 rounded-2xl shadow-lg border-l-8 border-gec-gold flex flex-col md:flex-row items-center justify-between gap-6">
           <div>
              <h3 className="text-2xl font-bold text-gec-navy flex items-center gap-3">
                 <BookOpen className="text-gec-gold" /> Academic Calendar 2024
              </h3>
              <p className="text-gray-500 mt-2">Download the complete schedule of exams, holidays, and events.</p>
           </div>
           <button className="px-6 py-3 bg-gray-100 hover:bg-gec-navy hover:text-white text-gec-navy font-bold rounded-lg transition-colors flex items-center gap-2">
              Download PDF <ArrowRight size={18} />
           </button>
        </div>
      </div>
    </div>
  );
};