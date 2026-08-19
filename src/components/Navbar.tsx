import React, { useState } from 'react';
import { 
  Sparkles, 
  Menu, 
  X, 
  Layers, 
  UserPlus, 
  Users, 
  Bell, 
  Trophy, 
  ShieldAlert, 
  Home,
  CheckCircle2,
  BrainCircuit,
  MessageSquare
} from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  registeredTeamsCount?: number;
  onOpenAIEvaluator: () => void;
  onOpenAdvisorChat: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  registeredTeamsCount,
  onOpenAIEvaluator,
  onOpenAdvisorChat
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Problem Statements', path: '/dashboard', icon: Layers },
    { label: 'Team Registration', path: '/register', icon: UserPlus },
    { label: 'Find Teammates', path: '/team-formation', icon: Users },
    { label: 'Announcements', path: '/announcements', icon: Bell },
    { label: 'Hall of Fame', path: '/gallery', icon: Trophy },
    { label: 'My Team', path: '/my-team', icon: CheckCircle2 },
    { label: 'Admin Portal', path: '/admin', icon: ShieldAlert },
  ];

  const handleNav = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-sm">
      {/* Top micro banner */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-500 to-emerald-600 text-white font-semibold text-xs py-1.5 px-4 text-center tracking-wide flex items-center justify-center gap-2">
        <span className="bg-slate-950 text-white px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">
          Official Portal
        </span>
        <span>Smart India Hackathon 2026 (SIH 2026) • Ministry of Education & AICTE Initiative</span>
      </div>

      <div className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <div 
            id="sih-nav-brand"
            className="flex items-center gap-3 cursor-pointer group select-none"
            onClick={() => handleNav('/')}
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 via-amber-400 to-emerald-500 p-0.5 shadow-sm group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-emerald-600 text-sm tracking-tighter">
                  SIH
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-lg tracking-tight text-slate-900">SMART INDIA</span>
                <span className="bg-orange-600 text-white text-[11px] font-black px-1.5 py-0.5 rounded shadow-sm">2026</span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium tracking-wide uppercase">
                World's Biggest Open Innovation Model
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  id={`nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => handleNav(item.path)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-orange-50 text-orange-600 border border-orange-200 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-orange-600' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Tools */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              id="nav-btn-ai-evaluator"
              onClick={onOpenAIEvaluator}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-500 hover:to-indigo-500 transition-all shadow-sm hover:scale-105 active:scale-95"
            >
              <BrainCircuit className="w-3.5 h-3.5 text-purple-200" />
              <span>AI Idea Reviewer</span>
            </button>

            <button
              id="nav-btn-ai-advisor"
              onClick={onOpenAdvisorChat}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 border border-slate-200 transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span>SIH Advisor</span>
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={onOpenAIEvaluator}
              className="p-2 rounded-lg bg-purple-50 text-purple-700 border border-purple-200"
              title="AI Idea Reviewer"
            >
              <BrainCircuit className="w-4 h-4" />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 shadow-lg">
          <div className="grid grid-cols-2 gap-2 pt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNav(item.path)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold text-left transition-all ${
                    isActive
                      ? 'bg-orange-50 text-orange-700 border border-orange-200 font-bold'
                      : 'text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-orange-600' : 'text-slate-400'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAIEvaluator();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm"
            >
              <BrainCircuit className="w-4 h-4" />
              AI Idea Reviewer & Scoring Tool
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdvisorChat();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              SIH Rules & FAQ AI Advisor
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
