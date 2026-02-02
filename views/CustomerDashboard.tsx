
import React, { useState, useEffect } from 'react';
import { User, Draw, Coupon, PointRecord, GoldenWarranty, GroupRaffle } from '../types';
import { db } from '../db';
import { Language, translations } from '../i18n';
import QRCode from 'react-qr-code';
import { 
  Home, QrCode as QrIcon, Ticket, Trophy, User as UserIcon, 
  LogOut, Star, Gift, ChevronRight, ShieldCheck, Wallet, Store, CreditCard, Clock, Zap, MapPin, 
  ShoppingBag, Calendar, Flag, Navigation, Camera, Save, RefreshCw
} from 'lucide-react';

interface Props {
  lang: Language;
  setLang: (l: Language) => void;
  user: User;
  onLogout: () => void;
  onUpdateUser: (u: User) => void;
}

const CustomerDashboard: React.FC<Props> = ({ lang, setLang, user, onLogout, onUpdateUser }) => {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<'HOME' | 'STORES' | 'TICKETS' | 'QR' | 'PROFILE'>('HOME');
  const [warranties, setWarranties] = useState<GoldenWarranty[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [nearbyMerchants, setNearbyMerchants] = useState<User[]>([]);
  
  // Profile State
  const [profName, setProfName] = useState(user.name);
  const [profNationality, setProfNationality] = useState(user.nationality || '');
  const [profBirthday, setProfBirthday] = useState(user.birthday || '');
  const [profAddress, setProfAddress] = useState(user.address || '');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setWarranties(db.getWarrantiesByCustomer(user.id));
    setCoupons(db.getCouponsForCustomer(user.id));
    setNearbyMerchants(db.getUsers().filter(u => u.role === 'MERCHANT'));
  }, [user.id, activeTab]);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    const updated = { 
      ...user, 
      name: profName, 
      nationality: profNationality, 
      birthday: profBirthday, 
      address: profAddress 
    };
    setTimeout(() => {
      db.updateUser(updated);
      onUpdateUser(updated);
      setIsSaving(false);
      alert(lang === 'ar' ? "تم تحديث الملف الشخصي" : "Profile Updated");
    }, 800);
  };

  return (
    <div className="flex flex-col h-screen bg-[#F8F9FD] pb-24 overflow-hidden">
      <header className="bg-white px-8 py-6 flex items-center justify-between shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-purple-700 rounded-xl flex items-center justify-center text-white"><Zap fill="currentColor" size={24} /></div>
           <h1 className="text-3xl font-bungee text-purple-700 leading-none">WIIIIIN</h1>
        </div>
        <div className="flex items-center gap-4">
           <div className="text-right">
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{t.myPoints}</p>
              <div className="flex items-center gap-1">
                 <Star className="text-yellow-500" fill="currentColor" size={14} />
                 <span className="text-lg font-black text-gray-800">{(user.stars_balance || 0).toLocaleString()}</span>
              </div>
           </div>
           <button onClick={onLogout} className="p-3 text-red-500 bg-red-50 rounded-2xl hover:bg-red-100 transition-colors"><LogOut size={20}/></button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
        {activeTab === 'HOME' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-500 pb-20">
             {/* Digital Membership Card */}
             <div className="relative h-64 w-full perspective-1000">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-800 via-indigo-900 to-black rounded-[45px] shadow-2xl p-10 text-white flex flex-col justify-between overflow-hidden border-2 border-white/20">
                   <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-yellow-400/20 to-transparent rounded-full -mr-32 -mt-32 blur-3xl"></div>
                   <div className="flex justify-between items-start z-10">
                      <div><p className="text-[10px] font-black uppercase tracking-[0.4em] text-yellow-400 mb-1">PLATINUM MEMBER</p><h3 className="text-3xl font-bungee tracking-tighter">WIIIIIN PASS</h3></div>
                      <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20"><ShieldCheck size={28} className="text-yellow-400" /></div>
                   </div>
                   <div className="z-10"><p className="text-2xl font-black tracking-widest mb-1">{user.name.toUpperCase()}</p><p className="font-mono text-sm opacity-50"># {user.qr_code}</p></div>
                   <div className="flex justify-between items-end z-10">
                      <div className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50">EXCLUSIVE REWARDS PLATFORM</div>
                      <div className="bg-white p-2 rounded-2xl shadow-xl transform hover:scale-110 transition-transform"><QRCode value={user.qr_code || user.id} size={55} /></div>
                   </div>
                </div>
             </div>

             {/* Quick Actions / Stats */}
             <div className="grid grid-cols-2 gap-4">
                <button onClick={()=>setActiveTab('STORES')} className="bg-white p-6 rounded-[40px] shadow-sm border border-gray-50 flex flex-col items-center gap-3 hover:shadow-xl transition-all group">
                   <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform"><Navigation size={28} /></div>
                   <div className="text-center"><p className="text-lg font-bungee text-gray-800">{nearbyMerchants.length}</p><p className="text-[10px] font-black text-gray-400 uppercase">{t.nearbyShops}</p></div>
                </button>
                <button onClick={()=>setActiveTab('TICKETS')} className="bg-white p-6 rounded-[40px] shadow-sm border border-gray-50 flex flex-col items-center gap-3 hover:shadow-xl transition-all group">
                   <div className="w-14 h-14 bg-orange-50 text-orange-500 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform"><Ticket size={28} /></div>
                   <div className="text-center"><p className="text-lg font-bungee text-gray-800">{coupons.filter(c=>c.status==='ACTIVE').length}</p><p className="text-[10px] font-black text-gray-400 uppercase">{t.coupons}</p></div>
                </button>
             </div>

             {/* Star Wallet Summary */}
             <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-8 rounded-[45px] shadow-xl text-white flex items-center justify-between">
                <div>
                   <p className="text-xs font-black uppercase tracking-widest opacity-80 mb-2">{t.starsWallet}</p>
                   <div className="flex items-center gap-3"><Star fill="currentColor" size={32} /> <span className="text-4xl font-bungee">{(user.stars_balance || 0).toLocaleString()}</span></div>
                </div>
                <button className="bg-white/20 backdrop-blur-md px-6 py-4 rounded-3xl font-black text-xs uppercase tracking-widest border border-white/30 hover:bg-white/40 transition-all">
                   {lang==='ar'?'استبدال':'REDEEM'}
                </button>
             </div>
          </div>
        )}

        {activeTab === 'STORES' && (
          <div className="space-y-8 animate-in slide-in-from-right-10 duration-500 pb-20">
             <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bungee text-gray-800">{t.nearbyShops}</h2>
                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl"><MapPin size={24} /></div>
             </div>
             <div className="space-y-4">
                {nearbyMerchants.map(m => (
                   <div key={m.id} className="bg-white p-5 rounded-[40px] shadow-sm border border-gray-100 flex items-center justify-between group hover:shadow-md transition-all">
                      <div className="flex items-center gap-5">
                         <div className="w-16 h-16 rounded-[25px] bg-gray-50 p-2 flex items-center justify-center border border-gray-100 overflow-hidden">
                            {m.merchant_logo ? <img src={m.merchant_logo} className="w-full h-full object-contain" /> : <Store className="text-gray-300" />}
                         </div>
                         <div>
                            <h4 className="font-bold text-gray-800 text-lg leading-none mb-1">{m.name}</h4>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{m.company_activity}</p>
                            <div className="flex items-center gap-1 mt-2">
                               <span className="text-[10px] bg-green-50 text-green-600 px-3 py-1 rounded-full font-black uppercase">Active Draws</span>
                               <span className="text-[10px] text-gray-300 font-bold">• 1.2 KM Away</span>
                            </div>
                         </div>
                      </div>
                      <button className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-purple-600 group-hover:text-white transition-all"><ChevronRight /></button>
                   </div>
                ))}
             </div>
          </div>
        )}

        {activeTab === 'TICKETS' && (
           <div className="space-y-8 animate-in slide-in-from-bottom-10 duration-500 pb-20">
              <h2 className="text-3xl font-bungee text-gray-800">{t.coupons}</h2>
              <div className="space-y-4">
                 {coupons.length > 0 ? coupons.map(c => (
                    <div key={c.id} className={`bg-white p-8 rounded-[45px] shadow-sm border-2 ${c.status === 'WINNER' ? 'border-yellow-400' : 'border-gray-50'} relative overflow-hidden group`}>
                       {c.status === 'WINNER' && <div className="absolute top-0 right-0 bg-yellow-400 text-white px-8 py-2 font-black uppercase text-[10px] transform rotate-45 translate-x-6 translate-y-2">WINNER</div>}
                       <div className="flex justify-between items-start mb-6">
                          <div className="flex items-center gap-4">
                             <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500"><Ticket size={24} /></div>
                             <div>
                                <h4 className="font-bold text-lg">{c.merchant_name}</h4>
                                <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">#{c.ticket_no}</p>
                             </div>
                          </div>
                          <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                             c.status === 'ACTIVE' ? 'bg-green-50 text-green-600' : 
                             c.status === 'EXPIRED' ? 'bg-red-50 text-red-400' : 'bg-yellow-50 text-yellow-600'
                          }`}>
                             {c.status === 'ACTIVE' ? t.active : c.status === 'EXPIRED' ? t.expired : t.winner}
                          </div>
                       </div>
                       <div className="flex items-end justify-between border-t border-gray-50 pt-6">
                          <div>
                             <p className="text-[9px] font-black text-gray-400 uppercase mb-1">Entry Value</p>
                             <p className="text-2xl font-black text-gray-800">{c.value} <span className="text-sm font-bold opacity-40">{c.currency}</span></p>
                          </div>
                          <button className="p-4 bg-gray-50 rounded-2xl text-purple-600 hover:bg-purple-600 hover:text-white transition-all"><RefreshCw size={20}/></button>
                       </div>
                    </div>
                 )) : (
                    <div className="text-center py-20 bg-white rounded-[50px] border-2 border-dashed border-gray-100">
                       <Gift size={64} className="mx-auto text-gray-200 mb-4" />
                       <p className="text-gray-400 font-bold">{lang==='ar'?'لا توجد تذاكر حالياً':'No tickets found yet'}</p>
                    </div>
                 )}
              </div>
           </div>
        )}

        {activeTab === 'PROFILE' && (
           <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-right-10 duration-500 pb-20">
              <div className="flex items-center justify-between mb-2">
                 <h2 className="text-3xl font-bungee text-gray-800">{t.profile}</h2>
                 <button onClick={onLogout} className="text-red-500 font-black text-xs uppercase tracking-widest flex items-center gap-2 px-4 py-2 bg-red-50 rounded-xl hover:bg-red-100 transition-all"><LogOut size={14}/> {t.logout}</button>
              </div>

              <div className="bg-white p-10 rounded-[50px] shadow-sm border border-gray-50 flex flex-col items-center text-center">
                 <div className="relative mb-6">
                    <div className="w-32 h-32 bg-purple-50 rounded-[45px] p-2 border-4 border-white shadow-xl overflow-hidden">
                       {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : <UserIcon className="w-full h-full text-purple-200 p-6" />}
                    </div>
                    <button className="absolute bottom-1 right-1 p-3 bg-purple-600 text-white rounded-2xl shadow-xl hover:scale-110 active:scale-95 transition-all"><Camera size={18} /></button>
                 </div>
                 <h3 className="text-2xl font-black text-gray-800">{profName}</h3>
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">{profNationality || "WIIIIIN MEMBER"}</p>
              </div>

              <form onSubmit={handleUpdateProfile} className="bg-white p-10 rounded-[50px] shadow-sm border border-gray-50 space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">{t.customer}</label>
                       <div className="relative">
                          <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18}/>
                          <input value={profName} onChange={e=>setProfName(e.target.value)} className="w-full pl-14 p-5 bg-gray-50 rounded-[25px] font-bold outline-none focus:ring-4 focus:ring-purple-50 transition-all border-none" required />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">{t.nationality}</label>
                       <div className="relative">
                          <Flag className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18}/>
                          <input value={profNationality} onChange={e=>setProfNationality(e.target.value)} className="w-full pl-14 p-5 bg-gray-50 rounded-[25px] font-bold outline-none border-none" />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">{t.birthday}</label>
                       <div className="relative">
                          <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18}/>
                          <input type="date" value={profBirthday} onChange={e=>setProfBirthday(e.target.value)} className="w-full pl-14 p-5 bg-gray-50 rounded-[25px] font-bold outline-none border-none" />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">{t.address}</label>
                       <div className="relative">
                          <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={18}/>
                          <input value={profAddress} onChange={e=>setProfAddress(e.target.value)} className="w-full pl-14 p-5 bg-gray-50 rounded-[25px] font-bold outline-none border-none" />
                       </div>
                    </div>
                 </div>
                 
                 <button type="submit" disabled={isSaving} className="w-full bg-purple-700 text-white py-6 rounded-[35px] font-black text-xl shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 border-b-8 border-purple-900 mt-4">
                    {isSaving ? <RefreshCw className="animate-spin" /> : <Save size={24} />} {t.saveProfile}
                 </button>
              </form>
           </div>
        )}

        {activeTab === 'QR' && (
           <div className="flex flex-col items-center py-12 animate-in zoom-in-95 duration-500 pb-20">
              <div className="bg-white p-16 rounded-[80px] shadow-2xl border-8 border-purple-100 mb-10 group hover:rotate-2 transition-transform duration-500 relative">
                 <div className="absolute inset-4 border-2 border-dashed border-purple-100 rounded-[60px]"></div>
                 <QRCode value={user.qr_code || user.id} size={220} fgColor="#4c1d95" />
              </div>
              <h2 className="text-5xl font-bungee text-gray-800 mb-2 leading-none">{user.qr_code}</h2>
              <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.4em] text-center max-w-xs">{lang === 'ar' ? 'امسح الرمز في المتجر للحصول على النقاط وتوثيق الضمان' : 'SCAN AT STORE TO CLAIM STARS & WARRANTY'}</p>
           </div>
        )}
      </main>

      {/* Modern Bottom Navigation */}
      <nav className="bg-white/90 backdrop-blur-xl fixed bottom-0 left-0 right-0 p-6 flex justify-around border-t border-gray-100 shadow-[0_-15px_40px_rgba(0,0,0,0.05)] rounded-t-[55px] z-50">
        <NavIcon icon={Home} label={t.home} active={activeTab === 'HOME'} onClick={() => setActiveTab('HOME')} />
        <NavIcon icon={ShoppingBag} label={lang==='ar'?'المتاجر':'Stores'} active={activeTab === 'STORES'} onClick={() => setActiveTab('STORES')} />
        <div className="relative -top-14">
           <button onClick={() => setActiveTab('QR')} className="bg-purple-700 text-white p-7 rounded-[35px] shadow-[0_20px_40px_rgba(107,33,168,0.4)] border-8 border-[#F8F9FD] transform hover:scale-110 active:scale-90 transition-all">
              <QrIcon size={35} />
           </button>
        </div>
        <NavIcon icon={Ticket} label={t.coupons} active={activeTab === 'TICKETS'} onClick={() => setActiveTab('TICKETS')} />
        <NavIcon icon={UserIcon} label={t.profile} active={activeTab === 'PROFILE'} onClick={() => setActiveTab('PROFILE')} />
      </nav>
    </div>
  );
};

const NavIcon = ({ icon: Icon, active, onClick, label }: any) => (
  <button onClick={onClick} className="flex flex-col items-center gap-1.5 transition-all">
     <div className={`p-2.5 rounded-2xl transition-all ${active ? 'bg-purple-50 text-purple-700 scale-110' : 'text-gray-300'}`}>
        <Icon size={26} strokeWidth={active ? 2.5 : 2} />
     </div>
     <span className={`text-[8px] font-black uppercase tracking-widest ${active ? 'text-purple-700 opacity-100' : 'text-gray-300 opacity-0'}`}>{label}</span>
  </button>
);

export default CustomerDashboard;
