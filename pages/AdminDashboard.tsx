import React, { useState, useEffect } from 'react';
import { UserRole } from '../types';
import { LATEST_NEWS } from '../constants';
import { getAllStudents } from '../utils/mockBackend';
import { Users, FileText, Bell, LogOut, Settings, Search, Filter, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('students');
  const [students] = useState(getAllStudents());
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleLogout = () => {
    // In a real app, clear auth tokens here
    navigate('/');
    window.location.reload(); // Simple reload to clear app state for demo
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.id.includes(searchTerm)
  );

  return (
    <div className="pt-20 min-h-screen bg-gray-100">
      <div className="flex flex-col md:flex-row h-[calc(100vh-80px)]">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 bg-gec-navy text-white p-6 md:block">
           <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <Settings className="text-gec-gold" /> Admin Panel
           </h2>
           <nav className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
              <button onClick={() => setActiveTab('students')} className={`flex-shrink-0 flex items-center gap-3 px-4 py-3 rounded transition-colors ${activeTab === 'students' ? 'bg-gec-blue' : 'hover:bg-white/10'}`}>
                 <Users size={18} /> Students
              </button>
              <button onClick={() => setActiveTab('notices')} className={`flex-shrink-0 flex items-center gap-3 px-4 py-3 rounded transition-colors ${activeTab === 'notices' ? 'bg-gec-blue' : 'hover:bg-white/10'}`}>
                 <Bell size={18} /> Notices
              </button>
              <button onClick={() => setActiveTab('content')} className={`flex-shrink-0 flex items-center gap-3 px-4 py-3 rounded transition-colors ${activeTab === 'content' ? 'bg-gec-blue' : 'hover:bg-white/10'}`}>
                 <FileText size={18} /> CMS
              </button>
           </nav>
           <div className="hidden md:block absolute bottom-6 left-6">
              <button onClick={handleLogout} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                 <LogOut size={18} /> Logout
              </button>
           </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
           <div className="flex justify-between items-center mb-8">
              <h1 className="text-2xl font-bold text-gray-800 capitalize">{activeTab} Management</h1>
              <div className="flex items-center gap-4">
                 <div className="text-right hidden sm:block">
                   <span className="block text-sm font-bold text-gec-navy">Administrator</span>
                   <span className="block text-xs text-gray-500">IT Department</span>
                 </div>
                 <div className="w-10 h-10 bg-gec-blue rounded-full text-white flex items-center justify-center font-bold shadow-md border-2 border-white">AD</div>
              </div>
           </div>

           {/* --- STUDENTS TAB --- */}
           {activeTab === 'students' && (
              <div className="space-y-6">
                 {/* Filters */}
                 <div className="flex flex-col sm:flex-row gap-4 justify-between">
                    <div className="relative flex-1 max-w-md">
                       <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                       <input 
                          type="text" 
                          placeholder="Search by Name or Roll No..." 
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gec-blue"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                       />
                    </div>
                    <div className="flex gap-2">
                       <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">
                          <Filter size={18} /> Filter
                       </button>
                       <button className="flex items-center gap-2 px-4 py-2 bg-gec-navy text-white rounded-lg hover:bg-gray-800">
                          <Download size={18} /> Export
                       </button>
                    </div>
                 </div>

                 {/* Table */}
                 <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                       <table className="w-full text-left">
                          <thead className="bg-gray-50 text-gray-500 font-medium text-xs uppercase tracking-wider">
                             <tr>
                                <th className="px-6 py-4">Student</th>
                                <th className="px-6 py-4">Department</th>
                                <th className="px-6 py-4">Year</th>
                                <th className="px-6 py-4">CGPA</th>
                                <th className="px-6 py-4">Attendance</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Action</th>
                             </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                             {filteredStudents.map((student) => (
                                <tr key={student.id} className="hover:bg-blue-50/30 transition-colors">
                                   <td className="px-6 py-4">
                                      <div className="flex items-center gap-3">
                                         <img src={student.image} alt="" className="w-8 h-8 rounded-full bg-gray-200" />
                                         <div>
                                            <p className="font-bold text-gray-800 text-sm">{student.name}</p>
                                            <p className="text-xs text-gray-400">#{student.id}</p>
                                         </div>
                                      </div>
                                   </td>
                                   <td className="px-6 py-4 text-sm text-gray-600">{student.department}</td>
                                   <td className="px-6 py-4 text-sm text-gray-600">{student.year}</td>
                                   <td className="px-6 py-4 text-sm font-medium text-gray-800">{student.cgpa}</td>
                                   <td className="px-6 py-4">
                                      <div className="flex items-center gap-2">
                                         <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div 
                                              className={`h-full rounded-full ${student.attendance < 75 ? 'bg-red-500' : 'bg-green-500'}`} 
                                              style={{ width: `${student.attendance}%` }}
                                            ></div>
                                         </div>
                                         <span className="text-xs text-gray-500">{student.attendance}%</span>
                                      </div>
                                   </td>
                                   <td className="px-6 py-4">
                                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                         student.feesStatus === 'Paid' ? 'bg-green-100 text-green-700' :
                                         student.feesStatus === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                         'bg-red-100 text-red-700'
                                      }`}>
                                         {student.feesStatus}
                                      </span>
                                   </td>
                                   <td className="px-6 py-4 text-right">
                                      <button className="text-gec-blue hover:text-gec-navy text-sm font-medium">View</button>
                                   </td>
                                </tr>
                             ))}
                          </tbody>
                       </table>
                    </div>
                 </div>
              </div>
           )}

           {/* --- NOTICES TAB --- */}
           {activeTab === 'notices' && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                 <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="font-bold text-gray-700">Recent Notices</h3>
                    <button className="bg-gec-gold text-gec-navy px-4 py-2 rounded font-bold text-sm hover:bg-gec-lightGold">
                       + Upload Notice
                    </button>
                 </div>
                 <div className="divide-y divide-gray-100">
                    {LATEST_NEWS.map(news => (
                       <div key={news.id} className="p-4 flex justify-between items-center hover:bg-gray-50">
                          <div>
                             <h4 className="font-semibold text-gec-navy">{news.title}</h4>
                             <p className="text-xs text-gray-500">{news.date} • {news.category}</p>
                          </div>
                          <div className="flex gap-2">
                             <button className="text-blue-600 text-sm hover:underline">Edit</button>
                             <button className="text-red-500 text-sm hover:underline">Delete</button>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
           )}
           
           {activeTab === 'content' && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center text-gray-500">
                 <FileText size={48} className="mx-auto mb-4 text-gray-300" />
                 <p>Page content editor placeholder.</p>
              </div>
           )}
        </div>
      </div>
    </div>
  );
};