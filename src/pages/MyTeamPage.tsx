import React, { useState } from 'react';
import { 
  Users, 
  CheckCircle2, 
  Clock, 
  Building, 
  FileText, 
  Download, 
  Sparkles, 
  Upload, 
  MapPin, 
  ShieldCheck, 
  AlertCircle, 
  Calendar,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TeamRegistration, ProblemStatement } from '../types';
import { saveRegistration } from '../data/storage';

interface MyTeamPageProps {
  registrations: TeamRegistration[];
  problemStatements: ProblemStatement[];
  onOpenAIEvaluator: (ps?: ProblemStatement) => void;
  onUpdateRegistration: (reg: TeamRegistration) => void;
}

export const MyTeamPage: React.FC<MyTeamPageProps> = ({
  registrations,
  problemStatements,
  onOpenAIEvaluator,
  onUpdateRegistration,
}) => {
  const [selectedRegId, setSelectedRegId] = useState<string>(registrations[0]?.id || '');
  const [isUploadingPPT, setIsUploadingPPT] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const activeReg = registrations.find(r => r.id === selectedRegId) || registrations[0];
  const activeProblem = problemStatements.find(p => p.id === activeReg?.problemStatementId);

  const stages = [
    { key: 'Submitted', label: 'Team Registration', desc: 'Online submission recorded' },
    { key: 'InternalCollegeNominated', label: 'College Internal Hackathon', desc: 'Top 30 nomination' },
    { key: 'Shortlisted', label: 'AICTE National Evaluation', desc: 'Jury score & PS screening' },
    { key: 'NodalCenterAllotted', label: 'Nodal Center Allotted', desc: 'Physical hackathon venue' },
    { key: 'Winner', label: 'Grand Finale & Results', desc: '36-hour build & evaluation' }
  ];

  const getStageIndex = (status: string) => {
    switch (status) {
      case 'Submitted': return 0;
      case 'UnderReview': return 0;
      case 'InternalCollegeNominated': return 1;
      case 'Shortlisted': return 2;
      case 'NodalCenterAllotted': return 3;
      case 'Winner': return 4;
      default: return 0;
    }
  };

  const currentStageIndex = activeReg ? getStageIndex(activeReg.status) : 0;

  const handlePPTUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeReg) return;

    setIsUploadingPPT(true);
    setTimeout(() => {
      const updated: TeamRegistration = {
        ...activeReg,
        pptFileName: file.name
      };
      saveRegistration(updated);
      onUpdateRegistration(updated);
      setIsUploadingPPT(false);
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
      confetti({ particleCount: 50, spread: 50 });
    }, 800);
  };

  if (!activeReg) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <Users className="w-12 h-12 text-slate-400 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900">No Registered Teams Found</h2>
        <p className="text-xs text-slate-500">
          Register your 6-member team to track scrutiny results and nodal center allocations.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 space-y-8 animate-in fade-in">
      
      {/* Header with Team Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold mb-2">
            <Users className="w-3.5 h-3.5" />
            Team Submission & Scrutiny Portal
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <span>Team {activeReg.teamName}</span>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-orange-100 border border-orange-200 text-orange-800">
              {activeReg.teamId}
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {activeReg.collegeName} • {activeReg.category} Edition
          </p>
        </div>

        {/* Switch team dropdown if multiple */}
        {registrations.length > 1 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-semibold">Switch Team:</span>
            <select
              value={selectedRegId}
              onChange={(e) => setSelectedRegId(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-orange-500 font-medium"
            >
              {registrations.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.teamName} ({r.teamId})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {uploadSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>New 5-Slide Presentation updated successfully!</span>
        </div>
      )}

      {/* Visual Roadmap & Pipeline Status */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">
            National Evaluation & Grand Finale Pipeline
          </h3>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-800 border border-orange-200">
            Current Status: {activeReg.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {stages.map((st, idx) => {
            const isCompleted = idx <= currentStageIndex;
            const isCurrent = idx === currentStageIndex;
            return (
              <div
                key={st.key}
                className={`p-4 rounded-xl border relative transition-all ${
                  isCurrent
                    ? 'bg-orange-50 border-orange-500 text-orange-950 ring-2 ring-orange-200 shadow-xs'
                    : isCompleted
                    ? 'bg-emerald-50/60 border-emerald-200 text-slate-900'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono font-bold text-slate-500">
                    STAGE 0{idx + 1}
                  </span>
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </div>
                <h4 className="font-bold text-xs text-slate-900 leading-tight">{st.label}</h4>
                <p className="text-[10px] text-slate-500 mt-1">{st.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reviewer Feedback & Nodal Center Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Nodal Center Allotment Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
            <MapPin className="w-4 h-4 text-orange-600" />
            Nodal Center & Grand Finale Details
          </h3>

          {activeReg.nodalCenter ? (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Allotted Center</span>
                <span className="font-bold text-emerald-700">{activeReg.nodalCenter}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Hackathon Dates</span>
                <span className="font-bold text-slate-900">Aug 28 - Aug 30, 2026 (36 Hours)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Travel Allowance</span>
                <span className="text-slate-700">Reimbursed as per AICTE 3-Tier AC norms</span>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
              <span className="font-bold text-slate-900 block">Awaiting College Scrutiny Shortlist</span>
              <p>Nodal center locations will be allocated once your team clears the AICTE national round.</p>
            </div>
          )}

          {activeReg.reviewerFeedback && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
              <span className="text-[10px] uppercase font-bold text-orange-700 block">Jury / SPOC Feedback</span>
              <p className="text-slate-800 leading-relaxed font-medium">{activeReg.reviewerFeedback}</p>
            </div>
          )}
        </div>

        {/* 5-Slide PPT Management */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <FileText className="w-4 h-4 text-orange-600" />
              Idea Presentation PPT
            </h3>
            <button
              onClick={() => onOpenAIEvaluator(activeProblem)}
              className="flex items-center gap-1 text-xs font-bold text-purple-700 hover:text-purple-800 bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-200 transition-colors"
            >
              <Sparkles className="w-3 h-3 text-purple-600" />
              <span>AI Score Check</span>
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-slate-500 text-[10px] uppercase font-bold block">Current Uploaded File</span>
                <span className="font-mono text-slate-900 font-bold">{activeReg.pptFileName || 'SIH2026_Proposal.pptx'}</span>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold">
                Verified
              </span>
            </div>

            <div className="pt-2 border-t border-slate-200">
              <label className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-dashed border-slate-300 hover:border-orange-500 text-xs font-bold text-slate-700 hover:text-orange-600 cursor-pointer transition-colors bg-white">
                <Upload className="w-3.5 h-3.5" />
                <span>{isUploadingPPT ? 'Uploading...' : 'Replace with Revised 5-Slide PPT'}</span>
                <input
                  type="file"
                  accept=".ppt,.pptx,.pdf"
                  onChange={handlePPTUpload}
                  disabled={isUploadingPPT}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

      </div>

      {/* Team Roster List (6 Verified Members) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
          <Users className="w-4 h-4 text-orange-600" />
          Verified Team Members ({activeReg.members.length} Members)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeReg.members.map((member, idx) => (
            <div key={member.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">{member.name}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  member.gender === 'Female' ? 'bg-pink-100 text-pink-800 border border-pink-200' : 'bg-slate-200 text-slate-700'
                }`}>
                  {member.gender}
                </span>
              </div>
              <p className="text-orange-700 font-semibold text-[11px]">{member.role}</p>
              <div className="text-slate-500 text-[11px] space-y-0.5 pt-1 border-t border-slate-200">
                <p>Roll: <span className="font-mono text-slate-800">{member.collegeRoll}</span></p>
                <p className="truncate">{member.email}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
