import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="pt-20 bg-gray-50 min-h-screen">
      <div className="bg-gec-navy py-16 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Contact Us</h1>
        <p className="text-xl text-gray-300">We'd love to hear from you</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
           
           {/* Contact Info */}
           <div className="space-y-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm flex items-start space-x-4">
                 <div className="bg-blue-100 p-3 rounded-full text-gec-blue">
                    <MapPin size={24} />
                 </div>
                 <div>
                    <h3 className="font-bold text-lg text-gec-navy mb-1">Campus Address</h3>
                    <p className="text-gray-600 leading-relaxed">
                       Gandhi Engineering College,<br/>
                       Gandhi Vihar, Badaraghunathpur,<br/>
                       Madanpur, Bhubaneswar, Odisha 752054
                    </p>
                 </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm flex items-start space-x-4">
                 <div className="bg-amber-100 p-3 rounded-full text-amber-600">
                    <Phone size={24} />
                 </div>
                 <div>
                    <h3 className="font-bold text-lg text-gec-navy mb-1">Phone Numbers</h3>
                    <p className="text-gray-600">Admission: +91 98765 43210</p>
                    <p className="text-gray-600">Reception: 0674 - 1234567</p>
                 </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm flex items-start space-x-4">
                 <div className="bg-green-100 p-3 rounded-full text-green-600">
                    <Mail size={24} />
                 </div>
                 <div>
                    <h3 className="font-bold text-lg text-gec-navy mb-1">Email Addresses</h3>
                    <p className="text-gray-600">info@gec.edu.in</p>
                    <p className="text-gray-600">admissions@gec.edu.in</p>
                 </div>
              </div>
           </div>

           {/* Map */}
           <div className="bg-white p-2 rounded-2xl shadow-lg h-[500px] overflow-hidden">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3743.568391807667!2d85.73367121548175!3d20.235216186432657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a86500000001%3A0x6b6f72834078e478!2sGandhi%20Engineering%20College%20(GEC)%2C%20Bhubaneswar!5e0!3m2!1sen!2sin!4v1697368000000!5m2!1sen!2sin" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen={true} 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
               className="rounded-xl"
             ></iframe>
           </div>

        </div>
      </div>
    </div>
  );
};