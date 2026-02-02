
import React from 'react';
import { UserRole } from '../types';
import { Language, translations } from '../i18n';
import { User as UserIcon, Store, ShieldCheck, PartyPopper } from 'lucide-react';

interface Props {
  lang: Language;
  onSelect: (role: UserRole) => void;
}

const RoleSelection: React.FC<Props> = ({ lang, onSelect }) => {
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-yellow-400 flex flex-col items-center justify-center p-6">
      <div className="text-center mb-12 animate-bounce-slow">
        <h1 className="text-7xl font-bungee text-purple-700 drop-shadow-xl mb-2">{t.title}</h1>
        <p className="text-xl text-purple-900 font-bold flex items-center justify-center gap-2">
          {t.welcome} <PartyPopper className="text-orange-600" />
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <RoleButton 
          onClick={() => onSelect('CUSTOMER')}
          icon={UserIcon}
          label={t.customer}
          color="green"
          desc={lang === 'ar' ? 'اشترك في السحوبات واربح' : 'Join draws & claim prizes'}
        />
        <RoleButton 
          onClick={() => onSelect('MERCHANT')}
          icon={Store}
          label={t.merchant}
          color="orange"
          desc={lang === 'ar' ? 'أنشئ سحوبات وكافئ زبائنك' : 'Create draws & reward shoppers'}
        />
        <RoleButton 
          onClick={() => onSelect('ADMIN')}
          icon={ShieldCheck}
          label={t.admin}
          color="purple"
          desc={lang === 'ar' ? 'إدارة النظام والمستخدمين' : 'System & User Management'}
        />
      </div>
    </div>
  );
};

const RoleButton = ({ onClick, icon: Icon, label, color, desc }: any) => {
  const colorMap: any = {
    green: 'hover:bg-green-500 border-green-600',
    orange: 'hover:bg-orange-500 border-orange-600',
    purple: 'hover:bg-purple-600 border-purple-800'
  };

  return (
    <button 
      onClick={onClick}
      className={`bg-white transition-all duration-300 rounded-[40px] p-10 shadow-2xl flex flex-col items-center gap-4 group transform hover:-translate-y-3 border-b-[12px] ${colorMap[color]}`}
    >
      <div className="p-6 bg-gray-50 group-hover:bg-white rounded-[30px] transition-colors">
        <Icon size={56} className={`text-${color}-600`} />
      </div>
      <span className="text-3xl font-bungee text-gray-800 group-hover:text-white">{label}</span>
      <p className="text-sm text-gray-400 group-hover:text-white/80 text-center font-bold">{desc}</p>
    </button>
  );
};

export default RoleSelection;
