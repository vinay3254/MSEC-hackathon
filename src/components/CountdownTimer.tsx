import React, { useState, useEffect } from 'react';
import { Calendar, Clock, AlertTriangle, CheckCircle2, ChevronRight, BellRing } from 'lucide-react';

interface CountdownTimerProps {
  onRegisterClick?: () => void;
  onExploreClick?: () => void;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({ onRegisterClick, onExploreClick }) => {
  // Target date: SIH 2026 Internal Hackathon nomination & registration deadline
  const targetDate = new Date('2026-10-15T23:59:59').getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 42,
    hours: 14,
    minutes: 38,
    seconds: 22,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const milestones = [
    { label: 'Problem Statements Live', date: 'Aug 01, 2026', status: 'completed' },
    { label: 'College Internal Hackathon', date: 'Aug 15 - Oct 15, 2026', status: 'current' },
    { label: 'AICTE Idea Scrutiny & Results', date: 'Nov 05, 2026', status: 'upcoming' },
    { label: 'Grand Finale (36-Hour PoC)', date: 'Dec 18 - 20, 2026', status: 'upcoming' },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative overflow-hidden">
      {/* Subtle warm decorative gradient */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-50/80 to-amber-50/40 rounded-full blur-2xl pointer-events-none -mr-20 -mt-20" />

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold mb-2">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              Live Stage: College Nominations Active
            </div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              Registration & Idea Submission Window
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Submit your team proposal before the internal college nomination closure.
            </p>
          </div>

          {/* Time digits grid */}
          <div className="flex items-center gap-2 sm:gap-3">
            {[
              { val: timeLeft.days, unit: 'DAYS' },
              { val: timeLeft.hours, unit: 'HOURS' },
              { val: timeLeft.minutes, unit: 'MINS' },
              { val: timeLeft.seconds, unit: 'SECS' },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 sm:p-3 min-w-[62px] sm:min-w-[72px] text-center shadow-xs"
              >
                <span className="block font-black text-2xl sm:text-3xl text-slate-900 tabular-nums">
                  {String(item.val).padStart(2, '0')}
                </span>
                <span className="block text-[9px] font-bold text-slate-500 tracking-wider">
                  {item.unit}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* SIH 2026 Milestones roadmap */}
        <div className="mt-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center justify-between">
            <span>SIH 2026 Official Timeline</span>
            <span className="text-orange-600 font-semibold normal-case">Phase 2 of 4</span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-xl border text-xs transition-all ${
                  m.status === 'completed'
                    ? 'bg-slate-50 border-slate-200 text-slate-600'
                    : m.status === 'current'
                    ? 'bg-orange-50/70 border-orange-300 text-slate-800 ring-1 ring-orange-200 shadow-xs'
                    : 'bg-slate-50/50 border-slate-100 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-slate-500">
                    Step 0{idx + 1}
                  </span>
                  {m.status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                  {m.status === 'current' && <span className="text-[10px] bg-orange-600 text-white px-1.5 py-0.2 rounded font-black">CURRENT</span>}
                </div>
                <h5 className="font-bold text-slate-900 text-xs leading-snug">{m.label}</h5>
                <p className="text-[11px] text-slate-500 mt-1">{m.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
