import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types';
import { generateCaptcha, sendMockOTP, authenticateStudent } from '../utils/mockBackend';
import { Shield, User, Lock, RefreshCw, KeyRound, GraduationCap } from 'lucide-react';

interface LoginProps {
  onLogin: (role: UserRole, userData?: any) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'student' | 'admin'>('student');
  
  // Form States
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // Security States
  const [captcha, setCaptcha] = useState({ question: '', answer: 0 });
  const [userCaptcha, setUserCaptcha] = useState('');
  const [showTwoFactor, setShowTwoFactor] = useState(false);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setUserCaptcha('');
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 1. Basic Validation
    if (username !== 'admin' || password !== 'admin123') {
      setError('Invalid admin credentials');
      refreshCaptcha();
      return;
    }

    // 2. CAPTCHA Validation
    if (parseInt(userCaptcha) !== captcha.answer) {
      setError('Incorrect CAPTCHA answer');
      refreshCaptcha();
      return;
    }

    // 3. Initiate 2FA
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowTwoFactor(true);
      alert('Mock OTP sent to your device: 1234'); // Simulating SMS
    }, 1000);
  };

  const verifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === '1234') {
      onLogin(UserRole.ADMIN);
      navigate('/admin');
    } else {
      setError('Invalid OTP');
    }
  };

  const handleStudentLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      const student = authenticateStudent(username, password);
      setIsLoading(false);
      
      if (student) {
        onLogin(UserRole.STUDENT, student);
        navigate('/student/dashboard');
      } else {
        setError('Invalid Roll Number or Password (Try 101 / password)');
      }
    }, 800);
  };

  return (
    <div className="pt-24 pb-12 min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-gray-200">
        
        {/* Header */}
        <div className="bg-gec-navy p-6 text-center">
          <h2 className="text-2xl font-display font-bold text-white mb-1">GEC Portal Login</h2>
          <p className="text-gray-400 text-sm">Secure Access Gateway</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button 
            className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${activeTab === 'student' ? 'text-gec-blue border-b-2 border-gec-blue bg-blue-50/50' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => { setActiveTab('student'); setError(''); setShowTwoFactor(false); }}
          >
            <GraduationCap size={18} /> Student
          </button>
          <button 
            className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${activeTab === 'admin' ? 'text-gec-gold border-b-2 border-gec-gold bg-yellow-50/50' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => { setActiveTab('admin'); setError(''); setShowTwoFactor(false); }}
          >
            <Shield size={18} /> Admin
          </button>
        </div>

        {/* Body */}
        <div className="p-8">
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-200 text-red-700 rounded-lg text-sm flex items-center gap-2">
              <Shield size={14} /> {error}
            </div>
          )}

          {activeTab === 'student' ? (
            <form onSubmit={handleStudentLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    required
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gec-blue focus:border-transparent outline-none"
                    placeholder="e.g. 101"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input 
                    type="password" 
                    required
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gec-blue focus:border-transparent outline-none"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1 text-right">Default: password</p>
              </div>
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-gec-blue hover:bg-gec-navy text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {isLoading ? 'Authenticating...' : 'Login as Student'}
              </button>
            </form>
          ) : (
            <>
              {!showTwoFactor ? (
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Admin ID</label>
                    <div className="relative">
                      <Shield className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input 
                        type="text" 
                        required
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gec-gold focus:border-transparent outline-none"
                        placeholder="admin"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input 
                        type="password" 
                        required
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gec-gold focus:border-transparent outline-none"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                  </div>
                  
                  {/* CAPTCHA */}
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Security Check</label>
                    <div className="flex items-center gap-3">
                      <div className="bg-white border border-gray-300 px-4 py-2 rounded-md font-mono text-lg font-bold tracking-widest select-none text-gec-navy">
                        {captcha.question}
                      </div>
                      <button type="button" onClick={refreshCaptcha} className="text-gray-400 hover:text-gec-gold">
                        <RefreshCw size={18} />
                      </button>
                      <input 
                        type="number" 
                        required
                        className="w-20 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gec-gold outline-none"
                        placeholder="?"
                        value={userCaptcha}
                        onChange={(e) => setUserCaptcha(e.target.value)}
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full bg-gec-navy hover:bg-black text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 border border-gec-gold/50"
                  >
                    {isLoading ? 'Verifying...' : 'Proceed Securely'}
                  </button>
                </form>
              ) : (
                <form onSubmit={verifyOTP} className="space-y-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                      <KeyRound size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800">Two-Factor Authentication</h3>
                    <p className="text-sm text-gray-500 mt-1">Enter the 4-digit code sent to your registered mobile ending in **89.</p>
                  </div>

                  <div>
                    <input 
                      type="text" 
                      maxLength={4}
                      autoFocus
                      className="w-full text-center text-3xl tracking-[1em] font-mono py-4 border-2 border-gray-300 rounded-lg focus:border-gec-gold focus:ring-0 outline-none transition-all"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="____"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-colors shadow-lg"
                  >
                    Verify & Login
                  </button>
                  <button 
                    type="button"
                    onClick={() => setShowTwoFactor(false)}
                    className="w-full text-sm text-gray-500 hover:text-gray-800"
                  >
                    Back to Login
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};