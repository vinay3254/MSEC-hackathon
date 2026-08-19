import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  AlertCircle, 
  UserPlus, 
  ArrowRight, 
  ArrowLeft, 
  Upload, 
  Sparkles, 
  FileText, 
  Info, 
  Trash2, 
  Plus, 
  ShieldCheck, 
  Building, 
  Users, 
  Cpu, 
  HelpCircle,
  Save,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ProblemStatement, TeamMember, Mentor, TeamRegistration, EditionCategory, Gender, TeamRole } from '../types';
import { getRegistrationDraft, saveRegistrationDraft, clearRegistrationDraft, saveRegistration } from '../data/storage';
import { registerTeam } from '../api';

interface RegisterPageProps {
  selectedProblemStatement?: ProblemStatement | null;
  initialRefinedIdea?: { title: string; summary: string; techStack: string } | null;
  problemStatements: ProblemStatement[];
  onRegistrationComplete: (registration: TeamRegistration) => void;
  onOpenAIEvaluator: () => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({
  selectedProblemStatement,
  initialRefinedIdea,
  problemStatements,
  onRegistrationComplete,
  onOpenAIEvaluator,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [draftSavedToast, setDraftSavedToast] = useState(false);

  // Form State
  // Step 1: Team & Institution Info
  const [teamName, setTeamName] = useState('QuantumInnovators');
  const [collegeName, setCollegeName] = useState('National Institute of Technology, Karnataka');
  const [collegeAicteCode, setCollegeAicteCode] = useState('1-42981044');
  const [state, setState] = useState('Karnataka');
  const [category, setCategory] = useState<EditionCategory>('Software');
  const [selectedPsId, setSelectedPsId] = useState<string>(selectedProblemStatement?.id || 'SIH-1544');

  // Step 2: 6 Team Members (Strict SIH Rule)
  const [members, setMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'Sneha Kulkarni',
      email: 'sneha.k@nitk.edu.in',
      phone: '+91 98450 12345',
      gender: 'Female',
      collegeRoll: '22CS104',
      role: 'Team Leader',
      academicYear: '3rd Year',
      githubUrl: 'https://github.com/sneha-k',
      linkedinUrl: 'https://linkedin.com/in/sneha-k'
    },
    {
      id: '2',
      name: 'Arjun Menon',
      email: 'arjun.m@nitk.edu.in',
      phone: '+91 98450 12346',
      gender: 'Male',
      collegeRoll: '22CS108',
      role: 'Backend Architect',
      academicYear: '3rd Year'
    },
    {
      id: '3',
      name: 'Priyanka Rao',
      email: 'priyanka.r@nitk.edu.in',
      phone: '+91 98450 12347',
      gender: 'Female',
      collegeRoll: '22CS115',
      role: 'UI / UX Designer',
      academicYear: '3rd Year'
    },
    {
      id: '4',
      name: 'Tanmay Bhat',
      email: 'tanmay.b@nitk.edu.in',
      phone: '+91 98450 12348',
      gender: 'Male',
      collegeRoll: '22CS120',
      role: 'Full Stack Developer',
      academicYear: '3rd Year'
    },
    {
      id: '5',
      name: 'Karthik Hegde',
      email: 'karthik.h@nitk.edu.in',
      phone: '+91 98450 12349',
      gender: 'Male',
      collegeRoll: '22CS129',
      role: 'Mobile App Developer',
      academicYear: '3rd Year'
    },
    {
      id: '6',
      name: 'Ananya Prabhu',
      email: 'ananya.p@nitk.edu.in',
      phone: '+91 98450 12350',
      gender: 'Female',
      collegeRoll: '22CS134',
      role: 'AI / ML Engineer',
      academicYear: '3rd Year'
    }
  ]);

  // Step 3: Mentors
  const [mentors, setMentors] = useState<Mentor[]>([
    {
      name: 'Dr. Radhakrishna Bhat',
      email: 'rbhat@nitk.edu.in',
      phone: '+91 98450 99887',
      designation: 'Professor & Head, Department of CSE',
      type: 'Faculty / Academic',
      organization: 'NITK Surathkal'
    }
  ]);

  // Step 4: Idea Proposal & PPT
  const [ideaTitle, setIdeaTitle] = useState(
    initialRefinedIdea?.title || 'VeriTrust: Self-Sovereign Academic Credentials on Polygon PoS with Zero-Knowledge Verifier'
  );
  const [ideaSummary, setIdeaSummary] = useState(
    initialRefinedIdea?.summary || 'A turnkey platform for Indian state universities to issue tamper-proof verifiable JSON-LD degrees that can be verified in 300ms by HR recruiters without database query bottlenecks.'
  );
  const [techStack, setTechStack] = useState(
    initialRefinedIdea?.techStack || 'React 19, TypeScript, Solidity, Ethers.js, Express, IPFS, PostgreSQL, Docker'
  );
  const [hardwareComponents, setHardwareComponents] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState<string>('SIH2026_VeriTrust_Idea_Presentation.pptx');
  const [uploadProgress, setUploadProgress] = useState<number>(100);

  // Auto-sync problem statement if passed as prop
  useEffect(() => {
    if (selectedProblemStatement) {
      setSelectedPsId(selectedProblemStatement.id);
      setCategory(selectedProblemStatement.category);
    }
  }, [selectedProblemStatement]);

  useEffect(() => {
    if (initialRefinedIdea) {
      setIdeaTitle(initialRefinedIdea.title);
      setIdeaSummary(initialRefinedIdea.summary);
      setTechStack(initialRefinedIdea.techStack);
    }
  }, [initialRefinedIdea]);

  // Validation Checks
  const activeProblem = problemStatements.find(p => p.id === selectedPsId) || problemStatements[0];
  const femaleMembersCount = members.filter(m => m.gender === 'Female').length;
  const isFemaleRuleSatisfied = femaleMembersCount >= 1;
  const hasExact6Members = members.length === 6;
  const hasLeader = members.some(m => m.role === 'Team Leader');
  const isStep1Valid = teamName.trim().length >= 3 && collegeName.trim().length >= 3 && collegeAicteCode.trim().length >= 2;
  const isStep2Valid = hasExact6Members && isFemaleRuleSatisfied && hasLeader && members.every(m => m.name.trim() && m.email.trim() && m.collegeRoll.trim());
  const isStep3Valid = mentors.length >= 1 && mentors.every(m => m.name.trim() && m.email.trim() && m.organization.trim());
  const isStep4Valid = ideaTitle.trim().length >= 5 && ideaSummary.trim().length >= 20 && techStack.trim().length >= 3;

  // Auto-save draft
  const handleSaveDraft = () => {
    saveRegistrationDraft({
      teamName,
      collegeName,
      collegeAicteCode,
      state,
      category,
      problemStatementId: selectedPsId,
      members,
      mentors,
      ideaTitle,
      ideaSummary,
      techStack,
      hardwareComponents
    });
    setDraftSavedToast(true);
    setTimeout(() => setDraftSavedToast(false), 3000);
  };

  // Member management
  const handleAddMember = () => {
    if (members.length >= 6) return;
    const newId = String(Date.now());
    setMembers([
      ...members,
      {
        id: newId,
        name: '',
        email: '',
        phone: '',
        gender: 'Male',
        collegeRoll: '',
        role: 'Full Stack Developer',
        academicYear: '3rd Year'
      }
    ]);
  };

  const handleRemoveMember = (id: string) => {
    if (members.length <= 1) return;
    setMembers(members.filter(m => m.id !== id));
  };

  const handleMemberChange = (id: string, field: keyof TeamMember, value: any) => {
    setMembers(members.map(m => {
      if (m.id === id) {
        return { ...m, [field]: value };
      }
      // If setting this member as Team Leader, unset any previous leader
      if (field === 'role' && value === 'Team Leader') {
        return m.role === 'Team Leader' ? { ...m, role: 'Full Stack Developer' } : m;
      }
      return m;
    }));
  };

  // Mentor management
  const handleAddMentor = () => {
    if (mentors.length >= 2) return;
    setMentors([
      ...mentors,
      {
        name: '',
        email: '',
        phone: '',
        designation: '',
        type: 'Industry Expert',
        organization: ''
      }
    ]);
  };

  const handleRemoveMentor = (index: number) => {
    setMentors(mentors.filter((_, i) => i !== index));
  };

  const handleMentorChange = (index: number, field: keyof Mentor, value: any) => {
    const updated = [...mentors];
    updated[index] = { ...updated[index], [field]: value };
    setMentors(updated);
  };

  // PPT File Upload simulation
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
      setUploadProgress(0);
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 25;
        });
      }, 150);
    }
  };

  // Final Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isStep1Valid || !isStep2Valid || !isStep3Valid || !isStep4Valid) {
      alert('Please resolve all validation errors before submitting.');
      return;
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newTeamId = `SIH2026-${category === 'Software' ? 'SW' : 'HW'}-${randomSuffix}`;

    const newRegistration: TeamRegistration = {
      id: `reg-${Date.now()}`,
      teamId: newTeamId,
      teamName,
      collegeName,
      collegeAicteCode,
      state,
      category,
      problemStatementId: activeProblem?.id || selectedPsId,
      problemStatementTitle: activeProblem?.title || 'Custom Innovation',
      ministry: activeProblem?.ministry || 'Ministry of Education',
      members,
      mentors,
      ideaTitle,
      ideaSummary,
      techStack,
      hardwareComponents: category === 'Hardware' ? hardwareComponents : undefined,
      pptFileName: uploadedFileName,
      status: 'Submitted',
      submissionDate: new Date().toISOString().slice(0, 10),
      score: 88,
      reviewerFeedback: 'Submitted successfully for College Internal Hackathon Scrutiny.',
    };

    try {
      const apiRes = await registerTeam(newRegistration);
      if (apiRes.success && apiRes.registration) {
        newRegistration = apiRes.registration;
      }
    } catch {
      // Local fallback in case server is temporarily unavailable
    }

    saveRegistration(newRegistration);
    clearRegistrationDraft();

    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });

    onRegistrationComplete(newRegistration);
  };

  return (
    <div className="w-full max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 space-y-8">
      
      {/* Top Banner with Draft Status */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold mb-2">
            <UserPlus className="w-3.5 h-3.5" />
            Official SIH 2026 Team Registration Form
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Register Your 6-Member Team
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Compliant with AICTE & Ministry of Education Nomination Protocols.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors shadow-xs"
          >
            <Save className="w-3.5 h-3.5 text-emerald-600" />
            <span>Save Draft</span>
          </button>

          <button
            type="button"
            onClick={onOpenAIEvaluator}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100 transition-colors shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            <span>AI Review Idea</span>
          </button>
        </div>
      </div>

      {draftSavedToast && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Your registration draft has been saved locally! You can continue anytime.</span>
        </div>
      )}

      {/* 4-Step Progress Indicator */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { step: 1, label: 'Team & College', valid: isStep1Valid },
            { step: 2, label: '6 Members & Diversity', valid: isStep2Valid },
            { step: 3, label: 'Mentors (1-2)', valid: isStep3Valid },
            { step: 4, label: 'Idea & 5-Slide PPT', valid: isStep4Valid },
          ].map((s) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setCurrentStep(s.step)}
              className={`p-3 rounded-xl border text-left transition-all ${
                currentStep === s.step
                  ? 'bg-orange-50 border-orange-500 text-orange-900 ring-2 ring-orange-200 shadow-xs'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                  Step 0{s.step}
                </span>
                {s.valid && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
              </div>
              <p className="text-xs font-bold truncate text-slate-900">{s.label}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Registration Form Container */}
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* STEP 1: Team & Institution Info */}
        {currentStep === 1 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6 animate-in fade-in">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Building className="w-5 h-5 text-orange-600" />
                Step 1: Team Details & Selected Problem Statement
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Specify your team name and map it to an official SIH 2026 problem statement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Team Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 font-medium"
                  placeholder="e.g. QuantumInnovators"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  College / Institution Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 font-medium"
                  placeholder="e.g. National Institute of Technology, Karnataka"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  College AICTE Permanent Institute ID <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={collegeAicteCode}
                  onChange={(e) => setCollegeAicteCode(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 font-mono"
                  placeholder="e.g. 1-42981044"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  State / Union Territory <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 font-medium"
                  placeholder="e.g. Karnataka"
                />
              </div>
            </div>

            {/* Edition Category */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Edition Category <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(['Software', 'Hardware'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                      category === cat
                        ? 'border-orange-500 bg-orange-50 text-orange-950 ring-2 ring-orange-200'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <div>
                      <span className="font-bold text-xs block text-slate-900">{cat} Edition</span>
                      <span className="text-[10px] text-slate-500">
                        {cat === 'Software' ? 'Web, Mobile, AI/ML, Cloud, Web3' : 'IoT, Embedded, Robotics, Sensors, Drone'}
                      </span>
                    </div>
                    {category === cat && <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Target Problem Statement Select */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Select Problem Statement <span className="text-rose-500">*</span>
              </label>
              <select
                value={selectedPsId}
                onChange={(e) => {
                  setSelectedPsId(e.target.value);
                  const found = problemStatements.find(p => p.id === e.target.value);
                  if (found) setCategory(found.category);
                }}
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 font-medium"
              >
                {problemStatements.map((ps) => (
                  <option key={ps.id} value={ps.id}>
                    [{ps.sihCode}] {ps.title} ({ps.category} - {ps.ministry})
                  </option>
                ))}
              </select>
            </div>

            {/* Problem Statement Card preview */}
            {activeProblem && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-orange-700 font-mono">
                    {activeProblem.sihCode} • {activeProblem.domain}
                  </span>
                  <span className="text-xs font-bold text-emerald-700">Prize: {activeProblem.prizeAmount}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-900">{activeProblem.title}</h4>
                <p className="text-[11px] text-slate-600 line-clamp-2">{activeProblem.description}</p>
              </div>
            )}

            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                disabled={!isStep1Valid}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-700 disabled:opacity-40 text-white transition-all shadow-xs"
              >
                <span>Continue to Step 2: Team Members</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Strict 6 Members + Diversity Rule */}
        {currentStep === 2 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6 animate-in fade-in">
            <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-orange-600" />
                  Step 2: Team Members (Strictly 6 Students)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  AICTE guidelines strictly require exactly 6 student members with at least 1 female student member.
                </p>
              </div>

              {/* Diversity status chips */}
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                  hasExact6Members
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    : 'bg-rose-100 text-rose-800 border border-rose-200'
                }`}>
                  {hasExact6Members ? <Check className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                  {members.length}/6 Members
                </span>

                <span className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                  isFemaleRuleSatisfied
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    : 'bg-rose-100 text-rose-800 border border-rose-200'
                }`}>
                  {isFemaleRuleSatisfied ? <Check className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                  {femaleMembersCount} Female Member(s)
                </span>
              </div>
            </div>

            {/* Non-compliance Banner if female rule or 6-member rule broken */}
            {(!isFemaleRuleSatisfied || !hasExact6Members || !hasLeader) && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-bold">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                  <span>Compliance Alert:</span>
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-[11px] text-rose-700 pl-1">
                  {!hasExact6Members && <li>Team must have exactly 6 members (currently {members.length}).</li>}
                  {!isFemaleRuleSatisfied && <li>At least ONE member must be Female.</li>}
                  {!hasLeader && <li>One member must be designated as 'Team Leader'.</li>}
                </ul>
              </div>
            )}

            {/* Member Cards Grid */}
            <div className="space-y-4">
              {members.map((member, index) => (
                <div
                  key={member.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 relative group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center">
                        {index + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-900">
                        {member.name || `Student Member ${index + 1}`}
                      </span>
                      {member.role === 'Team Leader' && (
                        <span className="px-2 py-0.5 rounded-md bg-orange-100 text-orange-800 border border-orange-200 text-[10px] font-bold">
                          Team Leader
                        </span>
                      )}
                      {member.gender === 'Female' && (
                        <span className="px-2 py-0.5 rounded-md bg-pink-100 text-pink-800 border border-pink-200 text-[10px] font-bold">
                          Female
                        </span>
                      )}
                    </div>

                    {members.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveMember(member.id)}
                        className="p-1 rounded text-slate-400 hover:text-rose-600 transition-colors"
                        title="Remove Member"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={member.name}
                        onChange={(e) => handleMemberChange(member.id, 'name', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-orange-500"
                        placeholder="Student Name"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Email ID</label>
                      <input
                        type="email"
                        required
                        value={member.email}
                        onChange={(e) => handleMemberChange(member.id, 'email', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-orange-500"
                        placeholder="student@college.edu"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Mobile No</label>
                      <input
                        type="tel"
                        value={member.phone}
                        onChange={(e) => handleMemberChange(member.id, 'phone', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-orange-500"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">College Roll No</label>
                      <input
                        type="text"
                        required
                        value={member.collegeRoll}
                        onChange={(e) => handleMemberChange(member.id, 'collegeRoll', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-orange-500 font-mono"
                        placeholder="e.g. 22CS104"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Gender</label>
                      <select
                        value={member.gender}
                        onChange={(e) => handleMemberChange(member.id, 'gender', e.target.value as Gender)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-orange-500"
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Role in Team</label>
                      <select
                        value={member.role}
                        onChange={(e) => handleMemberChange(member.id, 'role', e.target.value as TeamRole)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-orange-500"
                      >
                        <option value="Team Leader">Team Leader</option>
                        <option value="Full Stack Developer">Full Stack Developer</option>
                        <option value="Frontend Developer">Frontend Developer</option>
                        <option value="Backend Architect">Backend Architect</option>
                        <option value="AI / ML Engineer">AI / ML Engineer</option>
                        <option value="Embedded / IoT Engineer">Embedded / IoT Engineer</option>
                        <option value="UI / UX Designer">UI / UX Designer</option>
                        <option value="Mobile App Developer">Mobile App Developer</option>
                        <option value="Hardware Specialist">Hardware Specialist</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Academic Year</label>
                      <select
                        value={member.academicYear}
                        onChange={(e) => handleMemberChange(member.id, 'academicYear', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-orange-500"
                      >
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                        <option value="4th Year">4th Year</option>
                        <option value="Postgraduate / MTech / MCA">Postgraduate / MTech / MCA</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">GitHub Profile (Optional)</label>
                      <input
                        type="url"
                        value={member.githubUrl || ''}
                        onChange={(e) => handleMemberChange(member.id, 'githubUrl', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-orange-500"
                        placeholder="https://github.com/username"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Member Button if < 6 */}
            {members.length < 6 && (
              <button
                type="button"
                onClick={handleAddMember}
                className="w-full py-3 border border-dashed border-slate-300 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-50 flex items-center justify-center gap-2 text-xs font-bold transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Add Team Member ({members.length}/6)</span>
              </button>
            )}

            <div className="flex justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 1</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                disabled={!isStep2Valid}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-700 disabled:opacity-40 text-white transition-all shadow-xs"
              >
                <span>Continue to Step 3: Mentors</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Mentors (1 Faculty Mandatory, 1 Industry Optional) */}
        {currentStep === 3 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6 animate-in fade-in">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-orange-600" />
                Step 3: Mentors (Max 2 Mentors)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Every team can register up to 2 mentors (1 College Faculty Member is mandatory).
              </p>
            </div>

            <div className="space-y-4">
              {mentors.map((mentor, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">
                      Mentor {idx + 1}: {mentor.name || 'Details'} ({mentor.type})
                    </span>
                    {mentors.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveMentor(idx)}
                        className="text-slate-400 hover:text-rose-600 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Mentor Name</label>
                      <input
                        type="text"
                        required
                        value={mentor.name}
                        onChange={(e) => handleMentorChange(idx, 'name', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-orange-500"
                        placeholder="Dr. / Prof. / Mr. Mentor Name"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Email ID</label>
                      <input
                        type="email"
                        required
                        value={mentor.email}
                        onChange={(e) => handleMentorChange(idx, 'email', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-orange-500"
                        placeholder="mentor@institution.edu"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Contact Phone</label>
                      <input
                        type="tel"
                        value={mentor.phone}
                        onChange={(e) => handleMentorChange(idx, 'phone', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-orange-500"
                        placeholder="+91 98765 00000"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Designation</label>
                      <input
                        type="text"
                        value={mentor.designation}
                        onChange={(e) => handleMentorChange(idx, 'designation', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-orange-500"
                        placeholder="e.g. Associate Professor / Lead Architect"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Organization / College</label>
                      <input
                        type="text"
                        required
                        value={mentor.organization}
                        onChange={(e) => handleMentorChange(idx, 'organization', e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-orange-500"
                        placeholder="e.g. NITK / Tata Consultancy Services"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Mentor Classification</label>
                      <select
                        value={mentor.type}
                        onChange={(e) => handleMentorChange(idx, 'type', e.target.value as any)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-orange-500"
                      >
                        <option value="Faculty / Academic">Faculty / Academic</option>
                        <option value="Industry Expert">Industry Expert</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {mentors.length < 2 && (
              <button
                type="button"
                onClick={handleAddMentor}
                className="w-full py-2.5 border border-dashed border-slate-300 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-50 flex items-center justify-center gap-2 text-xs font-bold transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add 2nd Mentor (Industry / Co-Faculty)</span>
              </button>
            )}

            <div className="flex justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 2</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep(4)}
                disabled={!isStep3Valid}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-700 disabled:opacity-40 text-white transition-all shadow-xs"
              >
                <span>Continue to Step 4: Idea & PPT Upload</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Idea Proposal & 5-Slide PPT Upload */}
        {currentStep === 4 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6 animate-in fade-in">
            <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-orange-600" />
                  Step 4: Solution Architecture & Official 5-Slide PPT
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Finalize your team's technical solution summary and attach your PowerPoint slide deck.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenAIEvaluator}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-50 text-purple-700 border border-purple-200 text-xs font-bold hover:bg-purple-100 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                <span>Run AI Review</span>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Proposed Solution Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={ideaTitle}
                  onChange={(e) => setIdeaTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 font-medium"
                  placeholder="e.g. VeriTrust: Self-Sovereign Academic Credentials on Polygon PoS"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Detailed Solution Pitch & Architecture Flow <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={ideaSummary}
                  onChange={(e) => setIdeaSummary(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 leading-relaxed"
                  placeholder="Describe technical workflows, API design, algorithms, database structure, and user journey..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Proposed Tech Stack & Frameworks <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={techStack}
                  onChange={(e) => setTechStack(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                  placeholder="e.g. React 19, TypeScript, Solidity, Ethers.js, Express, IPFS, PostgreSQL, Docker"
                />
              </div>

              {category === 'Hardware' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Hardware Bill of Materials & Sensors <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={hardwareComponents}
                    onChange={(e) => setHardwareComponents(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                    placeholder="e.g. ESP32, Raspberry Pi 5, LiDAR A1, LoRa module, Solenoid valves"
                  />
                </div>
              )}

              {/* PPT Upload Zone */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center justify-between">
                  <span>Upload Official 5-Slide Presentation (.PPTX or .PDF) <span className="text-rose-500">*</span></span>
                  <span className="text-[10px] text-slate-400">Max size 25MB</span>
                </label>

                <div className="border-2 border-dashed border-slate-200 hover:border-orange-400 bg-slate-50 rounded-2xl p-6 text-center transition-all cursor-pointer relative">
                  <input
                    type="file"
                    accept=".pptx,.ppt,.pdf"
                    onChange={handleFileUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mx-auto">
                      <Upload className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        {uploadedFileName ? uploadedFileName : 'Click or Drag & Drop PPTX/PDF File'}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Must follow 5-Slide Structure (Slide 1: Team, Slide 2: Problem, Slide 3: Architecture, Slide 4: Feasibility, Slide 5: Tech Stack)
                      </p>
                    </div>

                    {uploadProgress > 0 && (
                      <div className="max-w-xs mx-auto pt-2">
                        <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1 font-semibold">
                          <span>Upload Progress</span>
                          <span className="text-emerald-700 font-bold">{uploadProgress}%</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-emerald-600 h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>

            {/* Final Submission Notice */}
            <div className="p-3.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-900 text-xs flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
              <span>
                By submitting this form, you certify that all 6 team members are bonafide students of the mentioned institution and that this original solution complies with AICTE SIH 2026 hackathon ethics.
              </span>
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Step 3</span>
              </button>

              <button
                type="submit"
                disabled={!isStep1Valid || !isStep2Valid || !isStep3Valid || !isStep4Valid}
                className="flex items-center gap-2 px-8 py-3 rounded-xl text-xs font-black bg-gradient-to-r from-orange-600 to-amber-600 text-white hover:from-orange-700 hover:to-amber-700 transition-all shadow-lg active:scale-95 disabled:opacity-40"
              >
                <span>Submit Final Team Registration</span>
                <Check className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </form>
    </div>
  );
};
