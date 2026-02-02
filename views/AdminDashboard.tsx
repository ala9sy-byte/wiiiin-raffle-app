
import React, { useState, useEffect } from 'react';
import { User, Draw, Campaign, SalesRecord, MerchantPackage, GroupRaffle } from '../types';
import { db } from '../db';
import { Language, translations } from '../i18n';
import { 
  BarChart3, Users, Store, Trophy, Megaphone, 
  LogOut, Settings, UserCheck, UserX, Sparkles, 
  Coins, Briefcase, Plus, CheckCircle, Target, Briefcase as SalesIcon, Zap, Image as ImageIcon
} from 'lucide-react';

interface Props {
  lang: Language;
  setLang: (l: Language) => void;
  user: User;
  onLogout: () => void;
  onUpdateUser: (u: User) => void;
}

const AdminDashboard: React.FC<Props> = ({ lang, setLang, user, onLogout, onUpdateUser }) => {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<'STATS' | 'USERS' | 'MERCHANTS' | 'DRAWS' | 'CAMPAIGNS' | 'SALES' | 'GROUP_RAFFLES' | 'PROFILE'>('STATS');
  const [merchants, setMerchants] = useState<User[]>([]);
  const [groupRaffles, setGroupRaffles] = useState<GroupRaffle[]>(db.getGroupRaffles());

  // Form State
  const [newTitle, setNewTitle] = useState('');
  const [newPrize, setNewPrize] = useState('');
  const [newTarget, setNewTarget] = useState(50);
  const [newImage, setNewImage] = useState('');

  useEffect(() => {
    setMerchants(db.getUsers().filter(u => u.role === 'MERCHANT'));
    setGroupRaffles(db.getGroupRaffles());
  }, [activeTab]);

  const handleAddGroupRaffle = (e: React.FormEvent) => {
    e.preventDefault();
    const raffle: GroupRaffle = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTitle,
      prize_name: newPrize,
      image_url: newImage || 'https://images.unsplash.com/photo-1512351735134-2242b2f0bf19?q=80&w=800',
      target_merchants: newTarget,
      joined_merchants: [],
      status: 'PENDING',
      description: 'سحب جديد من إدارة Wiiiiin.',
      created_at: new Date().toISOString()
    };
    db.addGroupRaffle(raffle);
    setGroupRaffles(db.getGroupRaffles());
    alert(lang === 'ar' ? "تمت إضافة السحب الجماعي بنجاح!" : "Group Raffle added successfully!");
    setNewTitle(''); setNewPrize(''); setNewTarget(50); setNewImage('');
  };

  const SidebarItem = ({ id, icon: Icon, label }: any) => (
    <button onClick={() => setActiveTab(id)} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${activeTab === id ? 'bg-purple-600 text-white shadow-xl translate-x-2' : 'text-gray-400 hover:bg-purple-50'}`}>
      <Icon size={22} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-[#F8F9FD]">
      <aside className="w-72 bg-white border-r border-gray-100 p-8 flex flex-col hidden lg:flex">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center text-white font-bungee shadow-lg">W</div>
          <h2 className="text-2xl font-bungee text-purple-700 leading-none">WIIIIIN</h2>
        </div>
        <nav className="flex-1 space-y-2 overflow-y-auto">
          <SidebarItem id="STATS" icon={BarChart3} label={t.stats} />
          <SidebarItem id="GROUP_RAFFLES" icon={Trophy} label={lang === 'ar' ? 'السحوبات الجماعية' : 'Group Raffles'} />
          <SidebarItem id="USERS" icon={Users} label={t.manageUsers} />
          <SidebarItem id="MERCHANTS" icon={Store} label={t.manageMerchants} />
          <SidebarItem id="SALES" icon={SalesIcon} label={t.salesAgents} />
          <SidebarItem id="PROFILE" icon={Settings} label={t.profile} />
        </nav>
        <button onClick={onLogout} className="mt-auto flex items-center gap-4 px-6 py-4 text-red-500 font-bold hover:bg-red-50 rounded-2xl transition-all"><LogOut size={22} /> {t.logout}</button>
      </aside>

      <main className="flex-1 overflow-y-auto p-12">
        {activeTab === 'STATS' && (
          <div className="space-y-10 animate-in fade-in duration-500">
            <h1 className="text-4xl font-bold text-gray-900 leading-tight">{lang === 'ar' ? 'لوحة التحكم والرقابة' : 'Control & Audit Center'}</h1>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <StatCard label="Total Merchants" value={merchants.length} icon={Store} color="bg-orange-500" />
              <StatCard label="Group Raffles" value={groupRaffles.length} icon={Trophy} color="bg-purple-500" />
              <StatCard label="Active Agents" value={db.getUsers().filter(u=>u.role==='ADMIN' && u.agent_code).length} icon={Users} color="bg-blue-500" />
              <StatCard label="Live Revenue" value="128K" icon={Coins} color="bg-green-500" />
            </div>
          </div>
        )}

        {activeTab === 'GROUP_RAFFLES' && (
          <div className="space-y-12 animate-in slide-in-from-bottom-10 duration-500">
             <div className="bg-white p-12 rounded-[50px] shadow-2xl border border-gray-100">
                <h2 className="text-3xl font-bungee text-purple-700 mb-8 flex items-center gap-4">
                  <Plus size={32} /> {lang === 'ar' ? 'إنشاء سحب جماعي جديد' : 'New Group Raffle'}
                </h2>
                <form onSubmit={handleAddGroupRaffle} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">{lang === 'ar' ? 'عنوان الحملة' : 'Campaign Title'}</label>
                      <input value={newTitle} onChange={e=>setNewTitle(e.target.value)} className="w-full p-5 bg-gray-50 rounded-[25px] border-none font-bold outline-none" placeholder="Rolls Royce Raffle..." required />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">{lang === 'ar' ? 'اسم الجائزة' : 'Prize Name'}</label>
                      <input value={newPrize} onChange={e=>setNewPrize(e.target.value)} className="w-full p-5 bg-gray-50 rounded-[25px] border-none font-bold outline-none" placeholder="Rolls-Royce Ghost..." required />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">{lang === 'ar' ? 'عدد الشركات المطلوب' : 'Target Merchants'}</label>
                      <input type="number" value={newTarget} onChange={e=>setNewTarget(parseInt(e.target.value))} className="w-full p-5 bg-gray-50 rounded-[25px] border-none font-bold outline-none" required />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-4">{lang === 'ar' ? 'رابط صورة الجائزة' : 'Prize Image URL'}</label>
                      <div className="relative">
                         <ImageIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                         <input value={newImage} onChange={e=>setNewImage(e.target.value)} className="w-full p-5 pl-14 bg-gray-50 rounded-[25px] border-none font-bold outline-none" placeholder="https://..." />
                      </div>
                   </div>
                   <button className="md:col-span-2 bg-purple-700 text-white py-6 rounded-[35px] font-black text-2xl shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-4 border-b-8 border-purple-900 mt-4">
                      <Zap fill="currentColor" size={28} /> {lang === 'ar' ? 'تفعيل السحب الجماعي فوراً' : 'ACTIVATE GROUP RAFFLE'}
                   </button>
                </form>
             </div>

             <div className="space-y-6">
                <h3 className="text-2xl font-bungee text-gray-800">{lang === 'ar' ? 'السحوبات الجماعية القائمة' : 'Current Group Raffles'}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   {groupRaffles.map(r => (
                     <div key={r.id} className="bg-white p-6 rounded-[40px] shadow-sm border border-gray-50 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-1.5 bg-purple-500"></div>
                        <h4 className="text-lg font-bold mb-1">{r.title}</h4>
                        <p className="text-xs text-gray-400 mb-6 font-bold uppercase">{r.prize_name}</p>
                        <div className="flex justify-between items-center text-sm font-black text-purple-600 mb-2">
                           <span>{r.joined_merchants.length} / {r.target_merchants}</span>
                           <span>{Math.floor((r.joined_merchants.length/r.target_merchants)*100)}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
                           <div className="bg-purple-600 h-full transition-all duration-1000" style={{ width: `${(r.joined_merchants.length/r.target_merchants)*100}%` }}></div>
                        </div>
                        <button className="w-full py-3 bg-gray-50 text-gray-400 rounded-xl font-bold group-hover:bg-purple-50 group-hover:text-purple-600 transition-all">
                           {lang === 'ar' ? 'إدارة المشاركين' : 'Manage Joined'}
                        </button>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

const StatCard = ({ label, value, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-[40px] shadow-sm border border-gray-50 group hover:shadow-md transition-all">
    <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center text-white mb-4 group-hover:rotate-6 transition-transform shadow-lg`}><Icon size={24} /></div>
    <h3 className="text-3xl font-bold text-gray-900 mb-1 leading-none">{value}</h3>
    <p className="text-gray-400 font-bold uppercase text-[9px] tracking-widest">{label}</p>
  </div>
);

export default AdminDashboard;
