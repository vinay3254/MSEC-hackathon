import React from 'react';
import { 
  CheckCircle2, 
  Download, 
  Share2, 
  ArrowRight, 
  Building, 
  Users, 
  FileText, 
  Sparkles, 
  Copy, 
  Calendar, 
  ExternalLink,
  ShieldCheck,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TeamRegistration } from '../types';
import { BadgeGenerator } from '../components/BadgeGenerator';

interface RegisterSuccessPageProps {
  registration: TeamRegistration;
  onNavigate: (path: string) => void;
}

export const RegisterSuccessPage: React.FC<RegisterSuccessPageProps> = ({
  registration,
  onNavigate,
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopyTeamId = () => {
    navigator.clipboard.writeText(registration.teamId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadReceipt = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.5 }
    });

    const receiptContent = `
===========================================================
SMART INDIA HACKATHON 2026 (SIH 2026) - OFFICIAL RECEIPT
Ministry of Education Innovation Cell (MIC) & AICTE
===========================================================
TEAM REFERENCE ID: ${registration.teamId}
SUBMISSION TIMESTAMP: ${registration.submissionDate}
STATUS: SUBMITTED (Internal College Scrutiny)

TEAM DETAILS:
- Team Name: ${registration.teamName}
- Institution: ${registration.collegeName}
- AICTE Permanent Institute ID: ${registration.collegeAicteCode}
- State: ${registration.state}
- Category: ${registration.category} Edition

PROBLEM STATEMENT:
- PS Code: ${registration.problemStatementId}
- Title: ${registration.problemStatementTitle}
- Ministry: ${registration.ministry}

PROPOSED SOLUTION:
- Project Title: ${registration.ideaTitle}
- Tech Stack: ${registration.techStack}

TEAM MEMBERS (${registration.members.length} Members - Verified):
${registration.members.map((m, i) => `  ${i + 1}. ${m.name} (${m.role}) - Roll: ${m.collegeRoll} | Gender: ${m.gender}`).join('\n')}

MENTORS:
${registration.mentors.map((m, i) => `  ${i + 1}. ${m.name} (${m.type}) - ${m.organization}`).join('\n')}

===========================================================
Important Note: Please hand over this receipt to your College Single Point of Contact (SPOC)
before the Internal College Hackathon date.
===========================================================
    `;

    const blob = new Blob([receiptContent], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `SIH2026_Registration_Pass_${registration.teamId}.txt`;
    link.click();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      
      {/* Top Success Banner */}
      <div className="bg-gradient-to-br from-emerald-50 via-white to-orange-50 border border-emerald-200 rounded-3xl p-8 shadow-xs relative overflow-hidden text-center sm:text-left">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Registration Successfully Recorded
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Team <span className="text-orange-600">{registration.teamName}</span> is Registered!
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
              Your 6-member team has been registered for <strong>Smart India Hackathon 2026</strong>. Your submission is now in queue for College Internal Scrutiny.
            </p>
          </div>

          {/* Unique Team ID Display Card */}
          <div className="bg-white border border-emerald-200 rounded-2xl p-5 text-center min-w-[240px] shadow-sm space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">
              Official Team Reference ID
            </span>
            <div className="text-2xl font-mono font-black text-slate-900">
              {registration.teamId}
            </div>
            <button
              onClick={handleCopyTeamId}
              className="inline-flex items-center gap-1 text-xs text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg border border-slate-200 transition-colors font-medium"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
              <span>{copied ? 'Copied ID!' : 'Copy Team ID'}</span>
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-3">
          <button
            onClick={handleDownloadReceipt}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-all shadow-md active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>Download Official Registration Receipt</span>
          </button>

          <button
            onClick={() => onNavigate('/my-team')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 transition-all shadow-xs"
          >
            <Users className="w-4 h-4 text-orange-600" />
            <span>Go to My Team Submission Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Summary Review Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Team & Institution Info */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
            <Building className="w-4 h-4 text-orange-600" />
            Institution & Problem Details
          </h3>

          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">College Name</span>
              <span className="font-bold text-slate-900 text-right">{registration.collegeName}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">AICTE Permanent ID</span>
              <span className="font-mono text-slate-700 font-semibold">{registration.collegeAicteCode}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Edition Category</span>
              <span className="font-bold text-emerald-700">{registration.category} Edition</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Target Problem Statement</span>
              <span className="font-bold text-orange-600">{registration.problemStatementId}</span>
            </div>
            <div className="py-1">
              <span className="text-slate-500 block mb-0.5">Problem Title</span>
              <p className="text-slate-800 font-semibold leading-relaxed">{registration.problemStatementTitle}</p>
            </div>
          </div>
        </div>

        {/* Card 2: 6 Verified Members & Diversity */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Users className="w-4 h-4 text-orange-600" />
              Verified Team Members (6/6)
            </h3>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
              Female Diversity Verified
            </span>
          </div>

          <div className="space-y-2 text-xs">
            {registration.members.map((m, idx) => (
              <div key={m.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-500">#{idx + 1}</span>
                  <span className="font-bold text-slate-900">{m.name}</span>
                  <span className="text-[10px] text-slate-500">({m.role})</span>
                </div>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                  m.gender === 'Female' ? 'bg-purple-100 text-purple-800' : 'bg-slate-200 text-slate-700'
                }`}>
                  {m.gender}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Next Steps Action Checklist */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          Mandatory Next Steps for College Internal Hackathon
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="text-[10px] font-bold text-orange-600 block">STEP 1</span>
            <h4 className="font-bold text-slate-900">Inform College SPOC</h4>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              Submit your Team ID receipt to your College SIH Single Point of Contact (SPOC) or Innovation Cell Lead.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="text-[10px] font-bold text-orange-600 block">STEP 2</span>
            <h4 className="font-bold text-slate-900">Build Working Demo Prototype</h4>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              Internal jury evaluators score teams heavily on live code/hardware PoC demo rather than just PPT slides.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="text-[10px] font-bold text-orange-600 block">STEP 3</span>
            <h4 className="font-bold text-slate-900">Share Your Participant Badge</h4>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              Generate and download your official badge below to showcase your hackathon journey on social channels!
            </p>
          </div>
        </div>
      </div>

      {/* Personalized Badge Generator */}
      <div>
        <BadgeGenerator
          initialName={registration.members[0]?.name || 'Student Name'}
          initialTeamName={registration.teamName}
          initialCollege={registration.collegeName}
          initialRole={registration.members[0]?.role || 'Team Leader'}
          initialCategory={registration.category}
          initialTeamId={registration.teamId}
        />
      </div>

    </div>
  );
};
