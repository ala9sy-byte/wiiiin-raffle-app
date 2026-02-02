
import React, { useState, useEffect, useRef } from 'react';
import { User, Draw, Coupon, PointRecord, GoldenWarranty, GroupRaffle, StarPackage, MerchantOffer } from '../types';
import { db } from '../db';
import { Language, translations } from '../i18n';
import CouponTicket from '../components/CouponTicket';
import { 
  LayoutDashboard, PlusCircle, Ticket, LogOut, DollarSign, Gift, 
  Settings, Zap, CheckCircle2, Coins, Users, Plus, Award, Star, ShieldCheck, 
  Camera, FileText, Store, CreditCard, ArrowRight, Download, RefreshCw, ChevronRight, Save, Trophy,
  ShoppingCart, Sparkles, Tag, Percent, LayoutGrid, XCircle, Megaphone
} from 'lucide-react';

interface Props {
  lang: Language;
  setLang: (l: Language) => void;
  user: User;
  onLogout: () => void;
  onUpdateUser: (u: User) => void;
}

const MerchantDashboard: React.FC<Props> = ({ lang, setLang, user, onLogout, onUpdateUser }) => {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<'DASHBOARD' | 'COUPONS' | 'POINTS' | 'WARRANTY' | 'DISCOUNT' | 'PROFILE' | 'GROUP_RAFFLES' | 'BUY_STARS' | 'OFFERS'>('DASHBOARD');
  
  // State for forms
  const [custId, setCustId] = useState('');
  const [prodName, setProdName] = useState('');
  const [serial, setSerial] = useState('');
  const [amount, setAmount] = useState('');
  const [warrantyImage, setWarrantyImage] = useState<string | null>(null);
  const [verifyStatus, setVerifyStatus] = useState<'IDLE' | 'LOADING' | 'VERIFIED' | 'ERROR'>('IDLE');
  const [lastIssuedCoupon, setLastIssuedCoupon] = useState<Coupon | null>(null);
  const [groupRaffles, setGroupRaffles] = useState<GroupRaffle[]>(db.getGroupRaffles());
  
  // Offers State
  const [offers, setOffers] = useState<MerchantOffer[]>(db.getMerchantOffers(user.id));
  const [offCategory, setOffCategory] = useState('');
  const [offPercent, setOffPercent] = useState('');
  const [offDesc, setOffDesc] = useState('');

  // Profile State
  const [profileName, setProfileName] = useState(user.name);
  const [profileActivity, setProfileActivity] = useState(user.company_activity || '');
  const [profileLogo, setProfileLogo] = useState(user.merchant_logo || '');
  const [isSaving, setIsSaving] = useState(false);

  const isSubscriber = user.merchant_type === 'SUBSCRIBER';
  const fileRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const handleAddOffer = (e: React.FormEvent) => {
    e.preventDefault();
    const newOffer: MerchantOffer = {
      id: Math.random().toString(36).substr(2, 9),
      merchant_id: user.id,
      category: offCategory,
      discount_percentage: parseInt(offPercent),
      description: offDesc,
      is_active: true,
      created_at: new Date().toISOString()
    };
    db.addOffer(newOffer);
    setOffers(db.getMerchantOffers(user.id));
    setOffCategory(''); setOffPercent(''); setOffDesc('');
    alert(lang === 'ar' ? "تم نشر العرض بنجاح!" : "Offer published successfully!");
  };

  const handleToggleOffer = (oid: string) => {
    db.toggleOffer(oid);
    setOffers(db.getMerchantOffers(user.id));
  };

  const handleBuyStars = (pkg: StarPackage) => {
    const confirmBuy = window.confirm(lang === 'ar' ? `هل ترغب في شراء ${pkg.stars_count} نجمة مقابل ${pkg.price} درهم؟` : `Buy ${pkg.stars_count} stars for ${pkg.price} AED?`);
    if (confirmBuy) {
      const updatedUser = { ...user, stars_balance: (user.stars_balance || 0) + pkg.stars_count };
      db.updateUser(updatedUser);
      onUpdateUser(updatedUser);
      alert(lang === 'ar' ? "تمت إضافة النجوم لرصيدك بنجاح!" : "Stars added successfully!");
    }
  };

  const handleIssueTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = db.getUsers().find(u => u.qr_code === custId || u.id === custId);
    if (!customer) return alert(lang === 'ar' ? "العميل غير موجود!" : "Customer not found!");
    const val = parseFloat(amount);
    if (isNaN(val) || val <= 0) return alert(lang === 'ar' ? "يرجى إدخال مبلغ صحيح" : "Invalid amount");
    // Added 'status' property to fix missing property error
    const newCoupon: Coupon = {
      id: Math.random().toString(36).substr(2, 9),
      merchant_id: user.id,
      merchant_name: user.name,
      merchant_logo: user.merchant_logo,
      customer_id: customer.id,
      customer_name: customer.name,
      customer_qr: customer.qr_code || customer.id,
      value: val,
      currency: 'AED',
      exchange_rate: 1,
      created_at: new Date().toISOString(),
      ticket_no: Math.floor(100000 + Math.random() * 900000).toString(),
      status: 'ACTIVE'
    };
    db.addCoupon(newCoupon);
    setLastIssuedCoupon(newCoupon);
    setAmount(''); setCustId('');
  };

  const handleGivePoints = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = db.getUsers().find(u => u.qr_code === custId || u.id === custId);
    if (!customer) return alert(lang === 'ar' ? "العميل غير موجود!" : "Customer not found!");
    const val = parseFloat(amount);
    const points = Math.floor(val * 0.1); 
    if ((user.stars_balance || 0) < points) return alert(lang === 'ar' ? "رصيد النجوم غير كافٍ." : "Insufficient stars.");
    const pointRecord: PointRecord = {
      id: Math.random().toString(36).substr(2, 9),
      merchant_id: user.id,
      merchant_name: user.name,
      customer_id: customer.id,
      points: points,
      value_spent: val,
      created_at: new Date().toISOString()
    };
    const updatedMerchant = { ...user, stars_balance: (user.stars_balance || 0) - points };
    db.updateUser(updatedMerchant);
    onUpdateUser(updatedMerchant);
    db.addPointRecord(pointRecord);
    alert(lang === 'ar' ? `تم منح ${points} نجمة للعميل!` : `Granted ${points} stars!`);
    setAmount(''); setCustId('');
  };

  const handleIssueWarranty = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = db.getUsers().find(u => u.qr_code === custId || u.id === custId);
    if (!customer) return alert(lang === 'ar' ? "العميل غير موجود!" : "Customer not found!");
    const newW: GoldenWarranty = {
      id: Math.random().toString(36).substr(2, 9),
      merchant_id: user.id,
      merchant_name: user.name,
      customer_id: customer.id,
      product_name: prodName,
      serial_number: serial,
      invoice_image: warrantyImage || undefined,
      expiry_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'ACTIVE',
      created_at: new Date().toISOString()
    };
    db.addWarranty(newW);
    alert(lang === 'ar' ? "تم توثيق الضمان الذهبي بنجاح!" : "Warranty Certified!");
    setCustId(''); setProdName(''); setSerial(''); setWarrantyImage(null);
  };

  const handleVerifyCard = () => {
    if (!custId) return;
    setVerifyStatus('LOADING');
    setTimeout(() => {
      const customer = db.getUsers().find(u => u.qr_code === custId || u.id === custId);
      if (customer) setVerifyStatus('VERIFIED');
      else { setVerifyStatus('ERROR'); alert(lang === 'ar' ? "الرمز غير صالح" : "Invalid Code"); }
    }, 800);
  };

  const NavIcon = ({ id, icon: Icon, label }: any) => (
    <button onClick={() => { setActiveTab(id); setLastIssuedCoupon(null); }} className={`w-full flex items-center gap-4 p-5 rounded-[25px] font-bold transition-all ${activeTab === id ? 'bg-orange-500 text-white shadow-xl translate-x-2' : 'text-gray-400 hover:bg-orange-50'}`}>
      <Icon size={22} /> {label}
    </button>
  );

  return (
    <div className="flex h-screen bg-[#F8F9FD]">
      <aside className="w-80 bg-white border-r border-gray-100 p-8 flex flex-col hidden lg:flex">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-purple-700 rounded-xl flex items-center justify-center text-white"><Zap fill="currentColor" size={24} /></div>
          <h2 className="text-2xl font-bungee text-purple-700 leading-none">WIIIIIN</h2>
        </div>
        <nav className="flex-1 space-y-2 overflow-y-auto pr-2 scrollbar-hide">
          <NavIcon id="DASHBOARD" icon={LayoutDashboard} label={t.home} />
          <NavIcon id="OFFERS" icon={Percent} label={t.manageOffers} />
          <NavIcon id="BUY_STARS" icon={Sparkles} label={lang === 'ar' ? 'شراء نجوم' : 'Buy Stars'} />
          <NavIcon id="GROUP_RAFFLES" icon={Trophy} label={lang === 'ar' ? 'السحوبات الجماعية' : 'Group Raffles'} />
          {isSubscriber && <NavIcon id="COUPONS" icon={PlusCircle} label={t.createCoupon} />}
          <NavIcon id="POINTS" icon={Star} label={t.givePoints} />
          <NavIcon id="WARRANTY" icon={ShieldCheck} label={t.issueWarranty} />
          <NavIcon id="DISCOUNT" icon={CreditCard} label={lang === 'ar' ? 'تفعيل الخصم' : 'Apply Discount'} />
          <NavIcon id="PROFILE" icon={Settings} label={t.profile} />
        </nav>
        <button onClick={onLogout} className="mt-auto flex items-center gap-4 px-6 py-4 text-red-500 font-bold hover:bg-red-50 rounded-2xl transition-all"><LogOut size={22} /> {t.logout}</button>
      </aside>

      <main className="flex-1 overflow-y-auto p-12">
        {activeTab === 'DASHBOARD' && (
          <div className="space-y-10 animate-in fade-in duration-500">
             <div className="bg-white p-10 rounded-[50px] shadow-sm border border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-6">
                   <div className="w-20 h-20 bg-gray-50 rounded-[30px] p-2 flex items-center justify-center overflow-hidden shadow-inner">
                      {user.merchant_logo ? <img src={user.merchant_logo} className="w-full h-full object-contain" /> : <Store className="text-gray-300" size={40} />}
                   </div>
                   <div>
                      <h1 className="text-4xl font-bold text-gray-800">{user.name}</h1>
                      <div className="flex items-center gap-2 mt-2">
                         <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${isSubscriber ? 'bg-purple-600 text-white' : 'bg-green-500 text-white'}`}>
                           {isSubscriber ? t.subscriber : t.partner}
                         </span>
                         <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">{user.company_activity}</span>
                      </div>
                   </div>
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{lang === 'ar' ? 'رصيد النجوم' : 'Stars Balance'}</p>
                   <div className="flex items-center gap-3 justify-end">
                      <Star className="text-yellow-500" fill="currentColor" size={24} />
                      <span className="text-4xl font-bungee text-gray-900">{(user.stars_balance || 0).toLocaleString()}</span>
                   </div>
                </div>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard label="Offers" value={offers.length} icon={Tag} color="bg-pink-500" />
                <StatCard label="Warranties" value={db.getWarrantiesByMerchant(user.id).length} icon={ShieldCheck} color="bg-yellow-500" />
                <StatCard label="Stars Given" value={db.getPointsByMerchant(user.id).reduce((a,b)=>a+b.points,0)} icon={Star} color="bg-green-500" />
                <StatCard label="Tickets" value={db.getCouponsForMerchant(user.id).length} icon={Gift} color="bg-orange-500" />
             </div>
          </div>
        )}

        {activeTab === 'OFFERS' && (
          <div className="max-w-4xl mx-auto space-y-12 animate-in slide-in-from-right-10 duration-500">
             <div className="bg-white p-12 rounded-[60px] shadow-2xl border border-gray-50">
                <h2 className="text-3xl font-bungee text-pink-600 mb-8 flex items-center gap-4"><PlusCircle size={32} /> {t.createOffer}</h2>
                <form onSubmit={handleAddOffer} className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">{t.category}</label>
                         <input value={offCategory} onChange={e=>setOffCategory(e.target.value)} className="w-full p-5 bg-gray-50 rounded-[25px] font-bold outline-none border-none" placeholder={lang==='ar'?'الأدوات الكهربائية':'e.g. Food, Tools'} required />
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">{t.discountPercent}</label>
                         <input type="number" value={offPercent} onChange={e=>setOffPercent(e.target.value)} className="w-full p-5 bg-gray-50 rounded-[25px] font-bold outline-none border-none" placeholder="10%" required />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">{lang==='ar'?'وصف العرض':'Offer Description'}</label>
                      <textarea value={offDesc} onChange={e=>setOffDesc(e.target.value)} className="w-full p-5 bg-gray-50 rounded-[25px] font-bold outline-none border-none h-32" placeholder={lang==='ar'?'اكتب تفاصيل الخصم هنا...':'Write discount details...'} required />
                   </div>
                   <button className="w-full bg-pink-500 text-white py-6 rounded-[35px] font-black text-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 border-b-8 border-pink-700">
                      <Megaphone size={28} /> {lang==='ar'?'نشر العرض الآن':'PUBLISH OFFER NOW'}
                   </button>
                </form>
             </div>

             <div className="space-y-6 pb-20">
                <h3 className="text-2xl font-bungee text-gray-800">{t.activeOffers}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {offers.map(off => (
                     <div key={off.id} className={`bg-white p-8 rounded-[40px] shadow-sm border-2 ${off.is_active ? 'border-pink-200' : 'border-gray-100 opacity-60'} transition-all`}>
                        <div className="flex justify-between items-start mb-4">
                           <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-500"><Percent size={24} /></div>
                              <div>
                                 <h4 className="font-bold text-lg leading-none">{off.category}</h4>
                                 <p className="text-[10px] font-black text-pink-500 uppercase tracking-widest mt-1">{off.discount_percentage}% OFF</p>
                              </div>
                           </div>
                           <button onClick={() => handleToggleOffer(off.id)} className={`p-2 rounded-xl ${off.is_active ? 'text-red-400 bg-red-50' : 'text-green-400 bg-green-50'}`}>
                              {off.is_active ? <XCircle size={20} /> : <CheckCircle2 size={20} />}
                           </button>
                        </div>
                        <p className="text-gray-400 font-medium text-sm mb-6">{off.description}</p>
                        <div className="flex justify-between items-center text-[10px] font-black text-gray-300 uppercase">
                           <span>{new Date(off.created_at).toLocaleDateString()}</span>
                           <span className={off.is_active ? 'text-green-500' : 'text-red-400'}>{off.is_active ? 'ACTIVE' : 'INACTIVE'}</span>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {activeTab === 'WARRANTY' && (
           <div className="max-w-2xl mx-auto space-y-12 animate-in slide-in-from-bottom-10">
              <div className="bg-gradient-to-br from-purple-700 to-indigo-900 p-12 rounded-[60px] shadow-2xl text-white relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                 <h2 className="text-3xl font-bungee mb-4 flex items-center gap-4"><ShieldCheck size={40} className="text-yellow-400" /> {t.joinGoldenWarranty}</h2>
                 <p className="text-purple-100 text-lg font-medium opacity-80 mb-8">{t.productPeak}</p>
                 <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-white/10 p-4 rounded-3xl border border-white/10 backdrop-blur-sm"><h4 className="font-black text-yellow-400 text-sm mb-1">BRAND TRUST</h4><p className="text-xs opacity-60">زيادة ثقة العميل بمنتجك فوراً</p></div>
                    <div className="bg-white/10 p-4 rounded-3xl border border-white/10 backdrop-blur-sm"><h4 className="font-black text-yellow-400 text-sm mb-1">E-DOCUMENT</h4><p className="text-xs opacity-60">توثيق إلكتروني كامل للضمان</p></div>
                 </div>
                 <button className="bg-yellow-400 text-purple-900 px-10 py-5 rounded-[30px] font-black text-xl shadow-xl hover:scale-105 active:scale-95 transition-all">
                    ACTIVATE PLATFORM NOW
                 </button>
              </div>

              <div className="bg-white p-12 rounded-[60px] shadow-2xl border border-gray-50">
                 <h3 className="text-2xl font-bungee text-gray-800 mb-8">{t.issueWarranty}</h3>
                 <form onSubmit={handleIssueWarranty} className="space-y-6">
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Customer QR / Code</label>
                       <input value={custId} onChange={e=>setCustId(e.target.value)} className="w-full p-5 bg-gray-50 rounded-[25px] font-bold text-xl text-center outline-none border-none" placeholder="CUST-XXX" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <input value={prodName} onChange={e=>setProdName(e.target.value)} className="w-full p-5 bg-gray-50 rounded-[25px] font-bold text-center outline-none border-none" placeholder="Product Name" required />
                       <input value={serial} onChange={e=>setSerial(e.target.value)} className="w-full p-5 bg-gray-50 rounded-[25px] font-bold text-center outline-none border-none" placeholder="Serial Number" required />
                    </div>
                    <button className="w-full bg-yellow-500 text-purple-900 py-6 rounded-[35px] font-black text-2xl shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 border-b-8 border-yellow-700 mt-4">
                       <Zap size={28} fill="currentColor" /> {lang === 'ar' ? 'توثيق الضمان الذهبي' : 'CERTIFY WARRANTY'}
                    </button>
                 </form>
              </div>
           </div>
        )}

        {/* Existing tabs follow... */}
        {activeTab === 'BUY_STARS' && (
          <div className="space-y-12 animate-in slide-in-from-bottom-10 duration-500 pb-20">
             <div className="text-center max-w-2xl mx-auto mb-10"><h2 className="text-5xl font-bungee text-gray-800 mb-4">{lang === 'ar' ? 'شحن رصيد النجوم' : 'Top Up Stars'}</h2></div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {db.getStarPackages().map(pkg => (
                  <div key={pkg.id} className="bg-white p-10 rounded-[50px] shadow-xl border-2 border-gray-50 hover:border-purple-200 transition-all flex flex-col items-center text-center group">
                     <div className="w-20 h-20 bg-purple-50 rounded-3xl flex items-center justify-center text-purple-600 mb-6 group-hover:scale-110 transition-transform"><Sparkles size={40} /></div>
                     <h3 className="text-2xl font-bold text-gray-800 mb-2">{pkg.name}</h3>
                     <div className="flex items-center gap-2 mb-2"><Star className="text-yellow-500" fill="currentColor" size={24} /><span className="text-5xl font-bungee text-gray-900">{pkg.stars_count.toLocaleString()}</span></div>
                     <p className="text-gray-400 font-bold mb-10 text-lg">{pkg.price} AED</p>
                     <button onClick={() => handleBuyStars(pkg)} className="w-full bg-purple-600 text-white py-5 rounded-[30px] font-black text-xl shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"><ShoppingCart size={24} /> {lang === 'ar' ? 'شراء الآن' : 'BUY NOW'}</button>
                  </div>
                ))}
             </div>
          </div>
        )}

        {activeTab === 'POINTS' && (
           <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-10 duration-500">
             <div className="bg-white p-12 rounded-[60px] shadow-2xl border border-gray-50 text-center mb-6">
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">{lang === 'ar' ? 'رصيدك الحالي للتحويل' : 'Your Distributable Balance'}</p>
                <div className="flex items-center justify-center gap-2"><Star className="text-yellow-500" fill="currentColor" size={28} /><span className="text-4xl font-bungee">{(user.stars_balance || 0).toLocaleString()}</span></div>
             </div>
             <div className="bg-white p-12 rounded-[60px] shadow-2xl border border-gray-50">
                <div className="flex items-center gap-4 mb-10 text-green-600"><Star size={40} fill="currentColor" /><h2 className="text-4xl font-bungee">{t.givePoints}</h2></div>
                <form onSubmit={handleGivePoints} className="space-y-8">
                  <input value={custId} onChange={e=>setCustId(e.target.value)} className="w-full p-6 bg-gray-50 rounded-[30px] font-bold text-2xl text-center outline-none border-none" placeholder="CUST-XXX" required />
                  <input type="number" value={amount} onChange={e=>setAmount(e.target.value)} className="w-full p-6 bg-gray-50 rounded-[30px] font-bold text-2xl text-center outline-none border-none" placeholder="0.00" required />
                  <button className="w-full bg-green-500 text-white py-8 rounded-[40px] font-black text-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all border-b-8 border-green-700">{lang === 'ar' ? 'منح النجوم' : 'GRANT STARS'}</button>
                </form>
             </div>
           </div>
        )}

        {activeTab === 'GROUP_RAFFLES' && (
          <div className="space-y-10 animate-in slide-in-from-right-10 duration-500 pb-20">
             <h2 className="text-4xl font-bungee text-gray-800 mb-6">{lang === 'ar' ? 'حملات السحوبات الجماعية' : 'Group Raffle Campaigns'}</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {groupRaffles.map(raffle => (
                   <div key={raffle.id} className="bg-white rounded-[50px] shadow-xl border border-gray-100 overflow-hidden group">
                      <div className="h-56 relative overflow-hidden"><img src={raffle.image_url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /></div>
                      <div className="p-8 space-y-6">
                         <h3 className="text-2xl font-bold text-gray-800 mb-2">{raffle.title}</h3>
                         <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden shadow-inner">
                            <div className="bg-gradient-to-r from-purple-500 to-orange-500 h-full transition-all duration-1000" style={{ width: `${(raffle.joined_merchants.length/raffle.target_merchants)*100}%` }}></div>
                         </div>
                         <button className="w-full py-5 bg-purple-700 text-white rounded-[30px] font-black text-xl shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3">
                            <Zap size={24} fill="currentColor" /> {lang === 'ar' ? 'اشترك في هذا السحب' : 'JOIN THIS RAFFLE'}
                         </button>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

const StatCard = ({ label, value, icon: Icon, color }: any) => (
  <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-50 group hover:shadow-xl transition-all text-center">
    <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:rotate-6 transition-transform mx-auto shadow-lg`}><Icon size={28} /></div>
    <h3 className="text-4xl font-bungee text-gray-900 mb-2">{value}</h3>
    <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">{label}</p>
  </div>
);

export default MerchantDashboard;
