import React from 'react';
import { Shield, Award, HelpCircle, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-white text-slate-600 border-t border-slate-200 text-xs">
      <div className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1: About SIH */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-500 via-amber-400 to-emerald-500 p-0.5">
                <div className="w-full h-full bg-white rounded-[7px] flex items-center justify-center font-black text-xs text-slate-900 shadow-xs">
                  SIH
                </div>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Smart India Hackathon 2026</h3>
                <p className="text-[11px] text-slate-500">Ministry of Education's Innovation Cell & AICTE</p>
              </div>
            </div>
            <p className="text-slate-600 text-xs leading-relaxed max-w-md">
              Smart India Hackathon (SIH) is a nationwide initiative by the Government of India to provide students with a platform to solve pressing problems faced by ministries, departments, industries, and non-profit organizations.
            </p>
            <div className="flex items-center gap-2 pt-1 text-slate-500 text-[11px]">
              <span>Jointly organized by:</span>
              <span className="font-semibold text-slate-800">MoE</span> •
              <span className="font-semibold text-slate-800">MIC</span> •
              <span className="font-semibold text-slate-800">AICTE</span> •
              <span className="font-semibold text-slate-800">Persistent Systems</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-3">Quick Navigation</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('/dashboard')} className="hover:text-orange-600 transition-colors">
                  Problem Statements (250+)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/register')} className="hover:text-orange-600 transition-colors">
                  Team Registration Form
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/team-formation')} className="hover:text-orange-600 transition-colors">
                  Teammate Matchmaking Board
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/announcements')} className="hover:text-orange-600 transition-colors">
                  Official Announcements
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/gallery')} className="hover:text-orange-600 transition-colors">
                  Past Editions & Winners
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Guidelines & Downloads */}
          <div>
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-3">Guidelines & Docs</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-1.5 hover:text-slate-900 cursor-pointer">
                <span>Official Idea PPT Format</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </li>
              <li className="flex items-center gap-1.5 hover:text-slate-900 cursor-pointer">
                <span>Team Composition Norms</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </li>
              <li className="flex items-center gap-1.5 hover:text-slate-900 cursor-pointer">
                <span>Internal College Hackathon Manual</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </li>
              <li className="flex items-center gap-1.5 hover:text-slate-900 cursor-pointer">
                <span>Evaluation Rubrics & Scoring</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </li>
              <li className="flex items-center gap-1.5 hover:text-slate-900 cursor-pointer">
                <span>Hardware Component Logistics</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </li>
            </ul>
          </div>

          {/* Col 4: National Helpdesk */}
          <div>
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-3">Helpdesk & Contact</h4>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 select-all font-medium">sih2026@aicte-india.org</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">011-29581335 / 29581338</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span className="text-slate-500 text-[11px] leading-tight">
                  AICTE HQ, Nelson Mandela Marg, Vasant Kunj, New Delhi 110070
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 Smart India Hackathon. All Rights Reserved. Ministry of Education & AICTE, Govt. of India.</p>
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('/admin')} className="text-slate-600 hover:text-slate-900 underline">
              Admin & Nodal Officer Login
            </button>
            <span>•</span>
            <span className="text-slate-600 font-medium">Designed for Atmanirbhar Bharat 🇮🇳</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
