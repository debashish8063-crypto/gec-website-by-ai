import React from 'react';
import { Student } from '../types';
import { User, BookOpen, Clock, AlertCircle, CheckCircle, TrendingUp, Calendar, Download } from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';

interface StudentDashboardProps {
  student: Student;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ student }) => {
  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      
      {/* Header Profile */}
      <div className="bg-gec-navy text-white pb-24 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden">
                <img src={student.image} alt={student.name} className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl font-display font-bold">{student.name}</h1>
              <p className="text-gec-gold font-medium mt-1">{student.id} | {student.department}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4">
                <span className="bg-white/10 px-3 py-1 rounded-full text-sm backdrop-blur-sm">Year: {student.year}</span>
                <span className="bg-white/10 px-3 py-1 rounded-full text-sm backdrop-blur-sm">Sem: {student.year * 2}</span>
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${student.feesStatus === 'Paid' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                  Fees: {student.feesStatus}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-12">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Reveal delay={0.1}>
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">Overall CGPA</p>
                <h3 className="text-3xl font-bold text-gec-navy mt-1">{student.cgpa}</h3>
              </div>
              <div className="w-12 h-12 bg-blue-50 text-gec-blue rounded-full flex items-center justify-center">
                <TrendingUp size={24} />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">Attendance</p>
                <h3 className={`text-3xl font-bold mt-1 ${student.attendance < 75 ? 'text-red-500' : 'text-green-600'}`}>
                  {student.attendance}%
                </h3>
              </div>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${student.attendance < 75 ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'}`}>
                <Clock size={24} />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">Active Subjects</p>
                <h3 className="text-3xl font-bold text-gec-navy mt-1">6</h3>
              </div>
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center">
                <BookOpen size={24} />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Alerts */}
            {student.feesStatus !== 'Paid' && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg flex items-start gap-3">
                <AlertCircle className="text-red-500 mt-1" />
                <div>
                  <h4 className="font-bold text-red-800">Fee Payment Overdue</h4>
                  <p className="text-sm text-red-600">Please clear your outstanding dues to avoid penalties. Contact accounts immediately.</p>
                </div>
              </div>
            )}
            {student.attendance < 75 && (
              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg flex items-start gap-3">
                <AlertCircle className="text-amber-600 mt-1" />
                <div>
                  <h4 className="font-bold text-amber-800">Low Attendance Warning</h4>
                  <p className="text-sm text-amber-700">Your attendance is below 75%. You may be debarred from exams.</p>
                </div>
              </div>
            )}

            {/* Timetable/Schedule Placeholder */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
               <h3 className="font-bold text-lg text-gec-navy mb-4 flex items-center gap-2">
                 <Calendar size={20} className="text-gec-gold" /> Today's Schedule
               </h3>
               <div className="space-y-3">
                  {[
                    { time: '09:00 AM', subject: 'Data Structures', room: 'LH-101' },
                    { time: '11:00 AM', subject: 'Digital Logic', room: 'LH-104' },
                    { time: '02:00 PM', subject: 'Computer Networks Lab', room: 'LAB-2' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors border-l-2 border-gec-blue/20">
                      <div className="w-24 text-sm font-bold text-gray-500">{item.time}</div>
                      <div className="flex-1 font-semibold text-gec-navy">{item.subject}</div>
                      <div className="text-sm text-gray-400">{item.room}</div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
               <h3 className="font-bold text-lg text-gec-navy mb-4">Quick Downloads</h3>
               <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-600">
                    <Download size={16} /> Exam Admit Card
                  </button>
                  <button className="flex items-center justify-center gap-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-600">
                    <Download size={16} /> Grade Sheet
                  </button>
                  <button className="flex items-center justify-center gap-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-600">
                    <Download size={16} /> Fee Receipt
                  </button>
                  <button className="flex items-center justify-center gap-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-600">
                    <Download size={16} /> Bonafide Cert
                  </button>
               </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="font-bold text-gray-700 mb-4 text-sm uppercase">Personal Details</h3>
                <div className="space-y-4 text-sm">
                   <div>
                      <span className="block text-gray-400 text-xs">Email ID</span>
                      <span className="font-medium text-gray-800">{student.email}</span>
                   </div>
                   <div>
                      <span className="block text-gray-400 text-xs">Phone</span>
                      <span className="font-medium text-gray-800">{student.phone}</span>
                   </div>
                   <div>
                      <span className="block text-gray-400 text-xs">Date of Birth</span>
                      <span className="font-medium text-gray-800">15 Aug 2002</span>
                   </div>
                   <div>
                      <span className="block text-gray-400 text-xs">Blood Group</span>
                      <span className="font-medium text-gray-800">O+</span>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};