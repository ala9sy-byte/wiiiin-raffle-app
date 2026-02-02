
import React, { useState, useEffect } from 'react';
import { User, UserRole } from './types';
import { db } from './db';
import { Language, translations } from './i18n';
import RoleSelection from './views/RoleSelection';
import Login from './views/Login';
import CustomerDashboard from './views/CustomerDashboard';
import MerchantDashboard from './views/MerchantDashboard';
import AdminDashboard from './views/AdminDashboard';
import { Wifi, WifiOff, Languages } from 'lucide-react';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>((localStorage.getItem('wiiiin_lang') as Language) || 'en');
  const [currentView, setCurrentView] = useState<'LANG_SELECT' | 'ROLE_SELECT' | 'LOGIN' | 'APP'>('LANG_SELECT');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    const handleStatusChange = () => {
      setIsOnline(navigator.onLine);
      if (navigator.onLine) {
        setIsSyncing(true);
        db.syncPendingActions().then(() => setIsSyncing(false));
      }
    };
    window.addEventListener('online', handleStatusChange);
    window.addEventListener('offline', handleStatusChange);
    
    const savedUser = localStorage.getItem('wiiiin_session');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser(parsed);
      setSelectedRole(parsed.role);
      setCurrentView('APP');
    }

    return () => {
      window.removeEventListener('online', handleStatusChange);
      window.removeEventListener('offline', handleStatusChange);
    };
  }, []);

  const changeLang = (l: Language) => {
    setLang(l);
    localStorage.setItem('wiiiin_lang', l);
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedRole(null);
    setCurrentView('LANG_SELECT');
    localStorage.removeItem('wiiiin_session');
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('wiiiin_session', JSON.stringify(updatedUser));
  };

  const handleStartWithLang = (l: Language) => {
    changeLang(l);
    setCurrentView('ROLE_SELECT');
  };

  if (currentView === 'LANG_SELECT') {
    return (
      <div className="min-h-screen bg-purple-700 flex flex-col items-center justify-center p-6 text-white">
        <h1 className="text-6xl font-bungee mb-12 animate-bounce-slow">WIIIIIN</h1>
        <div className="flex flex-col gap-4 w-full max-w-xs">
          <button onClick={() => handleStartWithLang('ar')} className="bg-yellow-400 text-purple-900 py-6 rounded-3xl font-bold text-2xl shadow-xl flex items-center justify-center gap-3">
            <Languages /> العربية
          </button>
          <button onClick={() => handleStartWithLang('en')} className="bg-white text-purple-900 py-6 rounded-3xl font-bold text-2xl shadow-xl flex items-center justify-center gap-3">
            <Languages /> English
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col ${lang === 'ar' ? 'rtl' : 'ltr'}`} style={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}>
      <div className={`fixed top-0 left-0 right-0 z-50 text-[10px] font-bold text-center py-1 transition-all ${!isOnline ? 'bg-red-500 text-white' : isSyncing ? 'bg-blue-500 text-white' : 'h-0 overflow-hidden'}`}>
        {!isOnline ? <div className="flex items-center justify-center gap-1"><WifiOff size={10}/> {t.offlineMode}</div> : <div className="animate-pulse">{t.syncing}</div>}
      </div>

      {currentView === 'ROLE_SELECT' && <RoleSelection lang={lang} onSelect={(r) => { setSelectedRole(r); setCurrentView('LOGIN'); }} />}
      {currentView === 'LOGIN' && selectedRole && <Login lang={lang} role={selectedRole} onBack={() => setCurrentView('ROLE_SELECT')} onLogin={(u) => { setUser(u); setCurrentView('APP'); localStorage.setItem('wiiiin_session', JSON.stringify(u)); }} />}
      
      {currentView === 'APP' && user && (
        <>
          {user.role === 'CUSTOMER' && <CustomerDashboard lang={lang} setLang={changeLang} user={user} onLogout={handleLogout} onUpdateUser={handleUpdateUser} />}
          {user.role === 'MERCHANT' && <MerchantDashboard lang={lang} setLang={changeLang} user={user} onLogout={handleLogout} onUpdateUser={handleUpdateUser} />}
          {user.role === 'ADMIN' && <AdminDashboard lang={lang} setLang={changeLang} user={user} onLogout={handleLogout} onUpdateUser={handleUpdateUser} />}
        </>
      )}
    </div>
  );
};

export default App;
