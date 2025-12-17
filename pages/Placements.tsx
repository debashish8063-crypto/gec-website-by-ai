import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { PLACEMENT_STATS } from '../constants';
import { Reveal } from '../components/ui/Reveal';
import { Briefcase, TrendingUp, Users } from 'lucide-react';

export const Placements: React.FC = () => {
  return (
    <div className="pt-20 bg-white">
      {/* Header */}
      <div className="bg-gec-navy py-16 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">Placements</h1>
        <p className="text-xl text-gray-300">Turning Dreams into Careers</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Key Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
           <Reveal>
              <div className="p-8 bg-blue-50 rounded-2xl border border-blue-100 text-center">
                 <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                    <TrendingUp size={32} />
                 </div>
                 <h3 className="text-4xl font-bold text-gec-navy mb-2">24 LPA</h3>
                 <p className="text-gray-600 font-medium">Highest Package 2023</p>
              </div>
           </Reveal>
           <Reveal delay={0.1}>
              <div className="p-8 bg-amber-50 rounded-2xl border border-amber-100 text-center">
                 <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600">
                    <Briefcase size={32} />
                 </div>
                 <h3 className="text-4xl font-bold text-gec-navy mb-2">120+</h3>
                 <p className="text-gray-600 font-medium">Recruiters Visited</p>
              </div>
           </Reveal>
           <Reveal delay={0.2}>
              <div className="p-8 bg-green-50 rounded-2xl border border-green-100 text-center">
                 <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                    <Users size={32} />
                 </div>
                 <h3 className="text-4xl font-bold text-gec-navy mb-2">920+</h3>
                 <p className="text-gray-600 font-medium">Students Placed</p>
              </div>
           </Reveal>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
           <Reveal>
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                 <h3 className="text-xl font-bold text-gec-navy mb-6">Placement Growth (Students Placed)</h3>
                 <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                       <BarChart data={PLACEMENT_STATS}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="year" axisLine={false} tickLine={false} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip 
                             contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                          />
                          <Bar dataKey="placed" fill="#1e40af" radius={[4, 4, 0, 0]} barSize={40} />
                       </BarChart>
                    </ResponsiveContainer>
                 </div>
              </div>
           </Reveal>

           <Reveal delay={0.2}>
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                 <h3 className="text-xl font-bold text-gec-navy mb-6">Package Trends (LPA)</h3>
                 <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                       <LineChart data={PLACEMENT_STATS}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="year" axisLine={false} tickLine={false} />
                          <YAxis axisLine={false} tickLine={false} />
                          <Tooltip 
                             contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                          />
                          <Legend />
                          <Line type="monotone" dataKey="highestPackage" stroke="#d97706" strokeWidth={3} dot={{r: 4}} />
                          <Line type="monotone" dataKey="averagePackage" stroke="#1e40af" strokeWidth={3} dot={{r: 4}} />
                       </LineChart>
                    </ResponsiveContainer>
                 </div>
              </div>
           </Reveal>
        </div>

        {/* Training Process */}
        <div className="bg-gray-50 rounded-3xl p-8 md:p-12">
           <h2 className="text-3xl font-display font-bold text-center text-gec-navy mb-12">Our Training Methodology</h2>
           <div className="grid md:grid-cols-4 gap-6">
              {[
                 { step: '01', title: 'Assessment', desc: 'Skill gap analysis for every student in 1st year.' },
                 { step: '02', title: 'Training', desc: 'Soft skills & Aptitude training from 2nd year.' },
                 { step: '03', title: 'Mock Drives', desc: 'Simulated interviews and coding tests in 3rd year.' },
                 { step: '04', title: 'Placement', desc: 'Final recruitment drives in 4th year.' }
              ].map((item, idx) => (
                 <div key={idx} className="relative p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <span className="text-6xl font-bold text-gray-100 absolute top-2 right-2 -z-10">{item.step}</span>
                    <h4 className="text-xl font-bold text-gec-blue mb-3">{item.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                 </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};