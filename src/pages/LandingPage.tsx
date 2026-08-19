import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Users, 
  Trophy, 
  BrainCircuit, 
  ShieldCheck, 
  ExternalLink, 
  Search, 
  Building, 
  Cpu, 
  FileSpreadsheet, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp,
  Download,
  AlertTriangle,
  Flame,
  Award,
  Zap,
  Activity,
  MapPin,
  TrendingUp,
  Check
} from 'lucide-react';
import { CountdownTimer } from '../components/CountdownTimer';
import { BadgeGenerator } from '../components/BadgeGenerator';
import { Hero3DVisualization } from '../components/Hero3DVisualization';
import { PartnerLogoBar } from '../components/PartnerLogoBar';
import { ProblemStatement, PastWinner } from '../types';

interface LandingPageProps {
  onNavigate: (path: string) => void;
  problemStatements: ProblemStatement[];
  pastWinners: PastWinner[];
  onOpenProblemDetail: (ps: ProblemStatement) => void;
  onOpenAIEvaluator: () => void;
  onOpenAdvisorChat: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
  problemStatements,
  pastWinners,
  onOpenProblemDetail,
  onOpenAIEvaluator,
  onOpenAdvisorChat
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState('');

  const themes = [
    { title: 'Smart Education', desc: 'EdTech, DigiLocker, Anti-Fraud', count: 32, icon: '🎓' },
    { title: 'Transportation & Logistics', desc: 'Railways, Drones, Fleet AI', count: 28, icon: '🚄' },
    { title: 'Agriculture & Rural Dev', desc: 'Yield AI, Satellite GIS, Irrigation', count: 35, icon: '🌾' },
    { title: 'Clean & Green Tech', desc: 'Solar Microgrids, EV, Carbon Tracker', count: 24, icon: '🌱' },
    { title: 'MedTech / HealthTech', desc: 'Telemedicine, Indic Voice EHR', count: 30, icon: '🩺' },
    { title: 'Cyber Security', desc: 'OSINT, Dark Web, Anti-UPI Fraud', count: 22, icon: '🛡️' },
    { title: 'Robotics & Drones', desc: 'Underground Swarms, Defence', count: 19, icon: '🤖' },
    { title: 'Disaster Management', desc: 'Flood SAR, Early Warning SMS', count: 18, icon: '🌊' },
    { title: 'Smart Automation', desc: 'Govt ERP, Document Parsing', count: 26, icon: '⚙️' },
    { title: 'Renewable Energy', desc: 'Smart Grids, Battery Storage', count: 21, icon: '⚡' },
    { title: 'Blockchain & Cybersecurity', desc: 'Land Registry, Supply Chain', count: 17, icon: '🔗' },
    { title: 'Heritage & Culture', desc: 'Tourism AR/VR, Monument GIS', count: 15, icon: '🏛️' },
  ];

  const faqs = [
    {
      q: 'What is the mandatory team composition rule for SIH 2026?',
      a: 'Every participating team MUST comprise exactly 6 student members with at least ONE female student member. Teams with fewer or more than 6 members, or teams with zero female members, will be automatically disqualified during AICTE verification.'
    },
    {
      q: 'How many mentors can a team register with?',
      a: 'Each team can have a maximum of 2 mentors. Typically, one is an internal faculty member from the college (mandatory) and the second can be an industry expert/technical alumnus (recommended for hardware projects).'
    },
    {
      q: 'What is the format required for the initial idea presentation?',
      a: 'Teams must upload a 5-slide PPT strictly adhering to the official AICTE format: Slide 1: Team & College Info, Slide 2: Problem Statement Analysis, Slide 3: Proposed System Architecture, Slide 4: Feasibility & Innovation, Slide 5: Tech Stack & Deployment Roadmap.'
    },
    {
      q: 'How are teams selected from each college?',
      a: 'Each college must organize an Internal College Hackathon to shortlist and nominate their top teams (maximum 30 teams per institution, including mandatory junior edition and female-led teams) to the national AICTE portal.'
    },
    {
      q: 'What is the prize amount for winning teams?',
      a: 'The winning team for each problem statement receives a cash prize of ₹1,00,000 (Rupees One Lakh), along with national recognition, certificates from AICTE & the Ministry, and fast-tracked incubation support under Startup India.'
    }
  ];

  const filteredFaqs = faqs.filter(f => 
    f.q.toLowerCase().includes(faqSearch.toLowerCase()) || 
    f.a.toLowerCase().includes(faqSearch.toLowerCase())
  );

  return (
    <div className="w-full space-y-12 sm:space-y-16 pb-16">
      
      {/* 1. Hero Section - Full Responsive Wide 2-Column Layout */}
      <section className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-6 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Hero Copy & Actions (7 Cols on desktop) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* National Live Edition Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 shadow-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-orange-900 tracking-wide">
                SMART INDIA HACKATHON 2026 • 9th NATIONWIDE EDITION
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
              Build Code for Bharat. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-600 to-emerald-600">
                Transform India's Future.
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-slate-600 text-sm sm:text-base xl:text-lg leading-relaxed max-w-2xl font-normal">
              World’s biggest open innovation hackathon by the <strong>Ministry of Education</strong> & <strong>AICTE</strong>. Join 500,000+ student innovators solving real-world challenges for 50+ Union Ministries, PSUs, and Industry Leaders.
            </p>

            {/* Mandatory Compliance Notice */}
            <div className="inline-flex items-center gap-2.5 p-3 rounded-2xl bg-orange-50/80 border border-orange-200 text-orange-900 text-xs w-full max-w-xl shadow-xs">
              <AlertTriangle className="w-4 h-4 text-orange-600 shrink-0" />
              <span>
                <strong>Mandatory Rule:</strong> Exactly <strong>6 students</strong> per team with at least <strong>1 female member</strong>.
              </span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-btn-register"
                onClick={() => onNavigate('/register')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-black bg-orange-600 text-white hover:bg-orange-700 transition-all shadow-lg shadow-orange-500/20 active:scale-95 cursor-pointer"
              >
                <span>Register 6-Member Team</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-btn-explore-ps"
                onClick={() => onNavigate('/dashboard')}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl text-xs sm:text-sm font-bold bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 transition-all shadow-xs active:scale-95 cursor-pointer"
              >
                <Layers className="w-4 h-4 text-orange-600" />
                <span>Explore 250+ Problem Statements</span>
              </button>

              <button
                id="hero-btn-ai-evaluator"
                onClick={onOpenAIEvaluator}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl text-xs sm:text-sm font-bold bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 transition-all shadow-xs active:scale-95 cursor-pointer"
              >
                <BrainCircuit className="w-4 h-4 text-purple-600" />
                <span>AI Idea Reviewer</span>
              </button>
            </div>

            {/* Quick Live Highlights bar */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-600 font-medium">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" />
                ₹1 Lakh Cash Prize per Theme
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" />
                100+ Physical Nodal Centers
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" />
                Direct Startup India Incubation
              </span>
            </div>

          </div>

          {/* Right Column: Interactive 3D Mesh & Live Nodal Radar (5 Cols on desktop) */}
          <div className="lg:col-span-5 w-full">
            <Hero3DVisualization />
          </div>

        </div>
      </section>

      {/* 2. Official Technology & Innovation Partner Logo Bar (Full Width across viewport) */}
      <section className="w-full">
        <PartnerLogoBar />
      </section>

      {/* 3. Live Countdown & Roadmap Component */}
      <section className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <CountdownTimer
          onRegisterClick={() => onNavigate('/register')}
          onExploreClick={() => onNavigate('/dashboard')}
        />
      </section>

      {/* 4. National Impact Metrics */}
      <section className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { label: 'Problem Statements', val: '250+', sub: 'From 50+ Ministries & PSUs', icon: Layers, color: 'text-orange-600', bg: 'bg-orange-50/60', border: 'border-orange-200' },
            { label: 'Total Prize Money', val: '₹1+ Crore', sub: '₹1 Lakh per Winning Team', icon: Trophy, color: 'text-amber-600', bg: 'bg-amber-50/60', border: 'border-amber-200' },
            { label: 'Participating Colleges', val: '12,500+', sub: 'Pan-India Engineering & Tech', icon: Building, color: 'text-emerald-600', bg: 'bg-emerald-50/60', border: 'border-emerald-200' },
            { label: 'Grand Finale Nodal Centers', val: '100+ Centers', sub: '36-Hour Non-stop PoC Build', icon: Cpu, color: 'text-sky-600', bg: 'bg-sky-50/60', border: 'border-sky-200' },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className={`bg-white border ${stat.border} rounded-2xl p-5 sm:p-6 shadow-xs`}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-500">{stat.label}</span>
                  <div className={`p-2.5 rounded-xl ${stat.bg}`}>
                    <Icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                </div>
                <div className={`text-2xl sm:text-3xl xl:text-4xl font-black ${stat.color} tracking-tight`}>
                  {stat.val}
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-1.5">{stat.sub}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Innovation Themes & Domains Grid */}
      <section className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              National Focus Areas
            </div>
            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-black text-slate-900 tracking-tight">
              18 Disruptive Innovation Themes
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Select a domain matching your team’s expertise to filter relevant problem statements.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/dashboard')}
            className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-orange-600 hover:text-orange-700"
          >
            <span>View All Problem Statements</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {themes.map((theme, idx) => (
            <div
              key={idx}
              onClick={() => onNavigate('/dashboard')}
              className="bg-white border border-slate-200 hover:border-orange-300 p-4 rounded-2xl cursor-pointer hover:shadow-md transition-all group shadow-xs"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{theme.icon}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                  {theme.count} PS
                </span>
              </div>
              <h3 className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-orange-600 transition-colors">
                {theme.title}
              </h3>
              <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">{theme.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Featured Problem Statements Spotlight */}
      <section className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold mb-2">
              <Flame className="w-3.5 h-3.5" />
              Hot Trending Statements
            </div>
            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-black text-slate-900 tracking-tight">
              High-Impact Ministry Challenges
            </h2>
          </div>

          <button
            onClick={() => onNavigate('/dashboard')}
            className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-orange-600 hover:text-orange-700"
          >
            <span>Explore All 250+ Statements</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {problemStatements.slice(0, 3).map((ps) => (
            <div
              key={ps.id}
              className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-orange-800 bg-orange-100 px-2.5 py-0.5 rounded-md border border-orange-200">
                    {ps.sihCode}
                  </span>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    ps.category === 'Hardware' ? 'bg-amber-100 text-amber-800' : 'bg-indigo-100 text-indigo-800'
                  }`}>
                    {ps.category} Edition
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug group-hover:text-orange-600 transition-colors line-clamp-2">
                  {ps.title}
                </h3>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {ps.description}
                </p>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 pt-1">
                  <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{ps.organization}</span>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-semibold block">Prize Money</span>
                  <span className="text-xs font-bold text-emerald-700">{ps.prizeAmount}</span>
                </div>
                <button
                  onClick={() => onOpenProblemDetail(ps)}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center gap-1 transition-colors"
                >
                  <span>Details & PPT Guide</span>
                  <ArrowRight className="w-3 h-3 text-slate-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Social Badge & ID Pass Generator Banner */}
      <section className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <BadgeGenerator />
      </section>

      {/* 8. Past Winners & Hall of Fame Highlights */}
      <section className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold mb-2">
              <Trophy className="w-3.5 h-3.5 text-amber-600" />
              SIH Hall of Fame
            </div>
            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-black text-slate-900 tracking-tight">
              Winning Innovations That Scaled
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Previous grand finale champion solutions now deployed by Government of India departments.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/gallery')}
            className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-orange-600 hover:text-orange-700"
          >
            <span>View Full Hall of Fame</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {pastWinners.slice(0, 2).map((w) => (
            <div key={w.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-200">
                      {w.year} 1st Prize Winner
                    </span>
                    <span className="text-[10px] text-slate-500 font-semibold">{w.category} Edition</span>
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-base">{w.teamName}</h3>
                  <p className="text-xs text-slate-600">{w.college}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                    {w.prize}
                  </span>
                </div>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1.5">
                <span className="text-[10px] font-bold uppercase text-slate-500 block">Problem: {w.problemStatement}</span>
                <p className="leading-relaxed">{w.solutionOverview}</p>
                <p className="text-[11px] text-emerald-700 font-semibold pt-1">
                  🚀 Impact: {w.impactMetrics}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {w.keyTech.map((t, i) => (
                  <span key={i} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium border border-slate-200">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. FAQs & Search */}
      <section className="w-full max-w-5xl 2xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
            <HelpCircle className="w-3.5 h-3.5 text-orange-600" />
            Frequently Asked Questions
          </div>
          <h2 className="text-2xl sm:text-3xl xl:text-4xl font-black text-slate-900 tracking-tight">
            Everything You Need to Know
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Rules, eligibility, team size, evaluation, and grand finale schedule.
          </p>
        </div>

        {/* Search bar for FAQs */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={faqSearch}
            onChange={(e) => setFaqSearch(e.target.value)}
            placeholder="Search questions (e.g., female member, PPT format, mentors, prizes)..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 shadow-xs"
          />
        </div>

        {/* FAQ Accordion list */}
        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all shadow-xs"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-slate-900 hover:text-orange-600"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-orange-600 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions? Ask AI Advisor */}
        <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="text-2xl">🤖</span>
            <div>
              <p className="font-bold text-emerald-950">Have a specific question about your team or idea?</p>
              <p className="text-emerald-700 text-xs">Chat with the instant SIH 2026 AI Rules Advisor</p>
            </div>
          </div>
          <button
            onClick={onOpenAdvisorChat}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors shadow-xs shrink-0"
          >
            Launch AI Advisor
          </button>
        </div>
      </section>

    </div>
  );
};
