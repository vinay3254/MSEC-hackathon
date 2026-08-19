import React, { useState } from 'react';
import { 
  Trophy, 
  Award, 
  Search, 
  ExternalLink, 
  Building, 
  Sparkles, 
  Cpu, 
  Rocket, 
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { PastWinner } from '../types';

interface GalleryPageProps {
  pastWinners: PastWinner[];
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ pastWinners }) => {
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [search, setSearch] = useState('');

  const filtered = pastWinners.filter((w) => {
    const query = search.toLowerCase();
    const matches =
      w.teamName.toLowerCase().includes(query) ||
      w.college.toLowerCase().includes(query) ||
      w.problemStatement.toLowerCase().includes(query) ||
      w.keyTech.some(t => t.toLowerCase().includes(query));

    if (!matches) return false;
    if (selectedYear !== 'All' && String(w.year) !== selectedYear) return false;
    if (selectedCategory !== 'All' && w.category !== selectedCategory) return false;

    return true;
  });

  return (
    <div className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold mb-2">
            <Trophy className="w-3.5 h-3.5 text-amber-600" />
            Smart India Hackathon Hall of Fame
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Past Champions & Scaled Innovations
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Explore national grand finale winners from previous SIH editions whose prototypes were adopted by Government Ministries and scaled into successful deep-tech startups.
          </p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col lg:flex-row gap-4 items-center justify-between">
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by team, college, tech..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 font-medium"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Year pills */}
          <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-200">
            {['All', '2025', '2024', '2023'].map((yr) => (
              <button
                key={yr}
                onClick={() => setSelectedYear(yr)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedYear === yr
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {yr}
              </button>
            ))}
          </div>

          {/* Category pills */}
          <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-200">
            {['All', 'Software', 'Hardware'].map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === c
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Winners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((winner) => (
          <div
            key={winner.id}
            className="bg-white border border-slate-200 hover:border-amber-300 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4 transition-all"
          >
            <div className="space-y-3">
              {/* Header Badge */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                    SIH {winner.year} 1st Place
                  </span>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                    winner.category === 'Hardware' ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-indigo-50 text-indigo-800 border border-indigo-200'
                  }`}>
                    {winner.category}
                  </span>
                </div>

                <span className="text-xs font-black text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  {winner.prize}
                </span>
              </div>

              {/* Team and College */}
              <div>
                <h3 className="text-lg font-black text-slate-900">{winner.teamName}</h3>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5 font-medium">
                  <Building className="w-3.5 h-3.5 text-slate-400" />
                  <span>{winner.college}</span>
                </p>
              </div>

              {/* Problem and Solution */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-2">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">Problem Statement</span>
                  <p className="font-semibold text-slate-900 mt-0.5">{winner.problemStatement}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">Solution Architecture</span>
                  <p className="text-slate-700 leading-relaxed mt-0.5">{winner.solutionOverview}</p>
                </div>
              </div>

              {/* Real World Impact */}
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs flex items-start gap-2 text-emerald-900">
                <Rocket className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 block">Real-World Deployment</span>
                  <span className="text-[11px] text-emerald-800">{winner.impactMetrics}</span>
                </div>
              </div>

              {/* Key Tech Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {winner.keyTech.map((tech, idx) => (
                  <span key={idx} className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
