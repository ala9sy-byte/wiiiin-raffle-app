
import React from 'react';
import QRCode from 'react-qr-code';
import { Coupon } from '../types';
import { Language, translations } from '../i18n';
import { Scissors, Zap, ShieldCheck, Ticket } from 'lucide-react';

interface Props {
  coupon: Coupon;
  lang: Language;
}

const CouponTicket: React.FC<Props> = ({ coupon, lang }) => {
  const t = translations[lang];
  const isAr = lang === 'ar';
  const displayValue = (coupon.value * (coupon.exchange_rate || 1)).toFixed(2);

  return (
    <div className="w-full max-w-sm mx-auto my-6 filter drop-shadow-2xl animate-in zoom-in-95 duration-500">
      <div className="bg-white rounded-[40px] overflow-hidden flex flex-col border border-gray-100">
        
        {/* Top Section - Merchant Branding */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 text-white relative">
          <div className="flex justify-between items-start z-10 relative">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-2xl p-1.5 flex items-center justify-center shadow-inner">
                {coupon.merchant_logo ? (
                  <img src={coupon.merchant_logo} alt="Logo" className="w-full h-full object-contain" />
                ) : (
                  <Zap className="text-orange-500" />
                )}
              </div>
              <div>
                <h4 className="text-[10px] font-bungee opacity-70 leading-none mb-1 uppercase tracking-wider">{lang === 'ar' ? 'الشركة' : 'Merchant'}</h4>
                <p className="font-bold text-lg leading-tight">{coupon.merchant_name}</p>
              </div>
            </div>
            <div className="text-right">
              <h4 className="text-[10px] font-bungee opacity-70 leading-none mb-1 uppercase tracking-wider">{lang === 'ar' ? 'رقم التذكرة' : 'Ticket No.'}</h4>
              <p className="font-mono font-bold text-sm tracking-tighter">#{coupon.ticket_no}</p>
            </div>
          </div>

          <div className="mt-8 flex justify-between items-end z-10 relative">
            <div>
              <h4 className="text-[10px] font-bungee opacity-70 mb-1 uppercase tracking-wider">{lang === 'ar' ? 'قيمة الفاتورة' : 'Bill Amount'}</h4>
              <p className="text-4xl font-black">{displayValue} <span className="text-lg font-bold opacity-80">{coupon.currency}</span></p>
            </div>
            <div className="bg-white p-2 rounded-xl shadow-lg">
               <QRCode value={`VERIFY_${coupon.id}`} size={50} />
            </div>
          </div>

          <Ticket className="absolute -bottom-6 -left-6 w-32 h-32 opacity-10 transform -rotate-12" />
        </div>

        {/* Perforation Divider */}
        <div className="relative h-6 bg-gray-50 flex items-center justify-center overflow-hidden">
          <div className="absolute left-0 -translate-x-1/2 w-8 h-8 bg-gray-50 rounded-full border border-gray-200 shadow-inner"></div>
          <div className="absolute right-0 translate-x-1/2 w-8 h-8 bg-gray-50 rounded-full border border-gray-200 shadow-inner"></div>
          <div className="w-full border-t-4 border-dashed border-gray-200"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 py-1 text-gray-300">
             <Scissors size={14} />
          </div>
        </div>

        {/* Bottom Section - Customer Verification */}
        <div className="p-8 flex flex-col items-center bg-white">
          <div className="p-4 bg-gray-50 rounded-[40px] shadow-inner mb-6 border-4 border-white">
             <QRCode value={coupon.customer_qr} size={140} fgColor="#1F2937" />
          </div>
          
          <div className="text-center mb-6">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-1">{lang === 'ar' ? 'رمز التحقق للعميل' : 'Customer Verification'}</p>
            <p className="font-bungee text-2xl text-orange-600 tracking-widest">{coupon.customer_qr}</p>
          </div>

          <div className="w-full pt-6 border-t border-gray-50 flex justify-between items-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
            <div className="flex items-center gap-1">
              <ShieldCheck size={12} className="text-green-500" /> SECURE TICKET
            </div>
            <span>{new Date(coupon.created_at).toLocaleDateString(lang === 'ar' ? 'ar-AE' : 'en-US')}</span>
          </div>
        </div>

      </div>
      
      {/* Decorative Shadow for mobile */}
      <div className="absolute -bottom-4 left-10 right-10 h-10 bg-black/5 blur-xl -z-10 rounded-full"></div>
    </div>
  );
};

export default CouponTicket;
