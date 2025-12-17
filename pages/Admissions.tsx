import React, { useState } from 'react';
import { Reveal } from '../components/ui/Reveal';
import { Check } from 'lucide-react';

export const Admissions: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', course: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! Our admission counselor will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', course: '' });
  };

  return (
    <div className="pt-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid lg:grid-cols-5 gap-12">
          
          {/* Information Side */}
          <div className="lg:col-span-3">
             <Reveal>
               <h1 className="text-4xl md:text-5xl font-display font-bold text-gec-navy mb-6">Admission 2024</h1>
               <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                 Join GEC Autonomous and embark on a journey of excellence. We accept JEE Main and OJEE ranks for B.Tech admissions.
               </p>

               <div className="bg-white p-8 rounded-2xl shadow-sm mb-8">
                  <h3 className="text-2xl font-bold text-gec-navy mb-4">Eligibility Criteria</h3>
                  <ul className="space-y-4">
                     {[
                        'Passed 10+2 examination with Physics and Mathematics as compulsory subjects.',
                        'Obtained at least 45% marks (40% for reserved category) in the above subjects.',
                        'Valid score in JEE Main / OJEE 2024.'
                     ].map((item, i) => (
                        <li key={i} className="flex items-start text-gray-600">
                           <div className="mt-1 mr-3 bg-green-100 p-1 rounded-full text-green-600 flex-shrink-0">
                              <Check size={14} />
                           </div>
                           <span>{item}</span>
                        </li>
                     ))}
                  </ul>
               </div>

               <div className="bg-gec-navy text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
                  <div className="relative z-10">
                     <h3 className="text-2xl font-bold mb-4">Scholarships Available</h3>
                     <p className="text-gray-300 mb-6">We offer merit-based scholarships for meritorious students and financial aid for EWS categories.</p>
                     <button className="text-gec-gold font-bold hover:text-white transition-colors underline">Download Scholarship Policy</button>
                  </div>
                  <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-gec-gold/20 rounded-full blur-2xl"></div>
               </div>
             </Reveal>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-2">
             <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-gec-gold sticky top-24">
                <h3 className="text-2xl font-bold text-gec-navy mb-6">Admission Enquiry</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input 
                        required 
                        type="text" 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gec-gold focus:border-transparent outline-none transition-all"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                      <input 
                        required 
                        type="email" 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gec-gold focus:border-transparent outline-none transition-all"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input 
                        required 
                        type="tel" 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gec-gold focus:border-transparent outline-none transition-all"
                        placeholder="+91 9876543210"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Interested Course</label>
                      <select 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gec-gold focus:border-transparent outline-none transition-all bg-white"
                        value={formData.course}
                        onChange={(e) => setFormData({...formData, course: e.target.value})}
                      >
                         <option value="">Select a course</option>
                         <option value="cse">B.Tech - CSE</option>
                         <option value="ece">B.Tech - ECE</option>
                         <option value="mech">B.Tech - Mech</option>
                         <option value="civil">B.Tech - Civil</option>
                         <option value="mba">MBA</option>
                      </select>
                   </div>
                   <button type="submit" className="w-full bg-gec-navy text-white font-bold py-3 rounded-lg hover:bg-gec-blue transition-colors shadow-lg mt-2">
                      Submit Enquiry
                   </button>
                </form>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};