
import React, { useState } from 'react';
import { UserRole, User } from '../types';
import { db } from '../db';
import { Language } from '../i18n';
import { ArrowLeft, Mail, Lock, LogIn, Zap, Fingerprint } from 'lucide-react';

interface Props {
  lang: Language;
  role: UserRole;
  onBack: () => void;
  onLogin: (user: User) => void;
}

const Login: React.FC<Props> = ({ lang, role, onBack, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = db.getUserByEmail(email);
    
    // In demo, we just check email and a fixed dummy password pattern
    if (user && user.role === role && password === '@@@123@@@') {
      onLogin(user);
    } else {
      setError(lang === 'ar' ? 'بيانات الدخول غير صحيحة!' : 'Invalid credentials or role mismatch!');
    }
  };

  const handleQuickLogin = () => {
    let demoEmail = '';
    switch(role) {
      case 'ADMIN': demoEmail = 'ala@gmail.com'; break;
      case 'MERCHANT': demoEmail = 'ala1@gmail.com'; break;
      case 'CUSTOMER': demoEmail = 'ala2@gmail.com'; break;
    }
    
    const user = db.getUserByEmail(demoEmail);
    if (user) {
      setEmail(demoEmail);
      setPassword('@@@123@@@');
      // Adding a small delay to show the "typing" effect visually before login
      setTimeout(() => onLogin(user), 300);
    }
  };

  const getTheme = () => {
    switch(role) {
      case 'CUSTOMER': return 'from-green-400 to-green-600';
      case 'MERCHANT': return 'from-orange-400 to-orange-600';
      case 'ADMIN': return 'from-purple-500 to-purple-700';
    }
  };

  const getBtnColor = () => {
    switch(role) {
      case 'CUSTOMER': return 'bg-green-500';
      case 'MERCHANT': return 'bg-orange-500';
      case 'ADMIN': return 'bg-purple-600';
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getTheme()} flex items-center justify-center p-6`}>
      <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-md p-10 overflow-hidden relative animate-in zoom-in-95 duration-500">
        <button onClick={onBack} className="absolute top-8 left-8 text-gray-400 hover:text-gray-600 transition-colors">
          <ArrowLeft size={24} />
        </button>

        <div className="text-center mb-10 mt-4">
          <h2 className="text-4xl font-bungee text-gray-800 mb-2">{lang === 'ar' ? 'تسجيل الدخول' : 'Welcome Back!'}</h2>
          <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">
            {lang === 'ar' ? 'الدخول كـ' : 'Logging in as'} <span className="text-purple-600">{role}</span>
          </p>
        </div>

        {/* Quick Login Button */}
        <button 
          onClick={handleQuickLogin}
          className="w-full mb-8 bg-yellow-400 text-purple-900 py-5 rounded-[25px] font-black text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 active:scale-95 transition-all flex items-center justify-center gap-3 border-b-4 border-yellow-600"
        >
          <Zap size={24} fill="currentColor" />
          {lang === 'ar' ? 'دخول سريع للتجربة' : 'QUICK DEMO LOGIN'}
        </button>

        <div className="relative flex items-center justify-center mb-8">
           <div className="absolute w-full border-t border-gray-100"></div>
           <span className="relative bg-white px-4 text-[10px] font-bold text-gray-300 uppercase tracking-widest">{lang === 'ar' ? 'أو يدوياً' : 'Or Manual Entry'}</span>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-2xl mb-6 text-sm font-bold border border-red-100 text-center animate-shake">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">{lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}</label>
            <div className="relative">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full bg-gray-50 border-none focus:ring-4 focus:ring-purple-50 rounded-2xl py-5 pl-14 pr-6 outline-none transition-all font-bold text-gray-700"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">{lang === 'ar' ? 'كلمة السر' : 'Password'}</label>
            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50 border-none focus:ring-4 focus:ring-purple-50 rounded-2xl py-5 pl-14 pr-6 outline-none transition-all font-bold text-gray-700"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className={`w-full ${getBtnColor()} text-white py-5 rounded-[25px] font-bold text-xl shadow-lg hover:shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-2`}
          >
            <LogIn size={22} />
            {lang === 'ar' ? 'دخول' : 'LOG IN'}
          </button>
        </form>

        <div 
          onClick={handleQuickLogin}
          className="mt-10 p-5 bg-purple-50 rounded-3xl border border-purple-100 cursor-pointer hover:bg-purple-100 transition-colors group"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] text-purple-400 font-bold uppercase tracking-widest">{lang === 'ar' ? 'بيانات حساب التجربة' : 'Demo Account Credentials'}</p>
            <Fingerprint size={16} className="text-purple-300 group-hover:text-purple-500" />
          </div>
          <p className="text-xs text-purple-900 font-bold leading-relaxed">
            {role === 'ADMIN' && 'Email: ala@gmail.com'}
            {role === 'MERCHANT' && 'Email: ala1@gmail.com'}
            {role === 'CUSTOMER' && 'Email: ala2@gmail.com'}
            <br/>
            Pass: @@@123@@@
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
