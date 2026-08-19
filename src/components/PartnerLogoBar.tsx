import React from 'react';
import { ShieldCheck, Sparkles, Building, Award } from 'lucide-react';

export const PartnerLogoBar: React.FC = () => {
  const partners = [
    {
      name: 'Lovable',
      category: 'AI App Builder',
      badge: 'AI Partner',
      color: 'hover:text-rose-600',
      iconText: '❤️ Lovable',
    },
    {
      name: 'Mozilla',
      category: 'Open Web & Privacy',
      badge: 'Open Source',
      color: 'hover:text-amber-600',
      iconText: '🦊 Mozilla',
    },
    {
      name: 'PwC',
      category: 'Consulting & Jury',
      badge: 'Knowledge Partner',
      color: 'hover:text-orange-600',
      iconText: '💎 PwC',
    },
    {
      name: 'Figma',
      category: 'UI/UX Design',
      badge: 'Design Track',
      color: 'hover:text-purple-600',
      iconText: '🎨 Figma',
    },
    {
      name: 'GitHub',
      category: 'Code Collaboration',
      badge: 'Developer Cloud',
      color: 'hover:text-slate-900',
      iconText: '🐙 GitHub',
    },
    {
      name: 'Resend',
      category: 'Email & Notifications',
      badge: 'Infrastructure',
      color: 'hover:text-emerald-600',
      iconText: '✉️ Resend',
    },
    {
      name: 'LangChain',
      category: 'AI Agent Frameworks',
      badge: 'GenAI Tools',
      color: 'hover:text-teal-600',
      iconText: '🦜🔗 LangChain',
    },
    {
      name: '1Password',
      category: 'Secrets & Security',
      badge: 'Security Suite',
      color: 'hover:text-blue-600',
      iconText: '🔒 1Password',
    },
  ];

  const institutionalPartners = [
    { name: 'Ministry of Education', label: 'Govt. of India', icon: '🏛️' },
    { name: 'AICTE', label: 'National Council', icon: '🎓' },
    { name: 'Innovation Cell (MIC)', label: 'Organizing Secretariat', icon: '💡' },
    { name: 'Startup India', label: 'Incubation Grant', icon: '🚀' },
    { name: 'AWS Educate', label: 'Cloud Credits', icon: '☁️' },
    { name: 'Intel Innovation', label: 'Hardware Track', icon: '⚡' },
  ];

  return (
    <div className="w-full bg-white border-y border-slate-200 py-8 shadow-xs">
      <div className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 space-y-6">
        
        {/* Top Header Label */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-black uppercase tracking-widest text-slate-500">
              Official Technology & Innovation Ecosystem Partners
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
              SIH 2026 Edition
            </span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">
            Over ₹1 Crore in Grants, Cloud Credits, Developer Tools & Incubation Access
          </span>
        </div>

        {/* Primary 8-Partner Logo Strip requested by user */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 w-full">
          {partners.map((p, idx) => (
            <div
              key={idx}
              className="bg-slate-50 hover:bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-3.5 flex flex-col items-center justify-center text-center transition-all group shadow-2xs hover:shadow-xs cursor-default"
            >
              <div className="text-base sm:text-lg font-black text-slate-800 group-hover:scale-105 transition-transform tracking-tight">
                {p.iconText}
              </div>
              <span className="text-[10px] font-bold text-slate-500 mt-1 truncate w-full">
                {p.category}
              </span>
              <span className="mt-1.5 text-[9px] font-bold px-1.5 py-0.2 rounded bg-slate-200/80 text-slate-700 group-hover:bg-orange-100 group-hover:text-orange-800 transition-colors">
                {p.badge}
              </span>
            </div>
          ))}
        </div>

        {/* Institutional & Govt Ecosystem Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-3 border-t border-slate-100">
          {institutionalPartners.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50/70 border border-slate-200/80">
              <span className="text-base">{item.icon}</span>
              <div className="truncate">
                <span className="text-xs font-bold text-slate-800 block truncate">{item.name}</span>
                <span className="text-[9px] text-slate-500 block truncate">{item.label}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
