import React, { useState, useEffect } from 'react';
import { X, Sparkles, BrainCircuit, CheckCircle2, AlertCircle, HelpCircle, Loader2, ArrowRight, BookOpen, RefreshCw } from 'lucide-react';
import { IdeaEvaluationResult, ProblemStatement } from '../types';

interface AIIdeaReviewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProblem?: ProblemStatement;
  onUseIdea?: (idea: { title: string; summary: string; techStack: string }, ps?: ProblemStatement) => void;
}

export const AIIdeaReviewerModal: React.FC<AIIdeaReviewerModalProps> = ({
  isOpen,
  onClose,
  initialProblem,
  onUseIdea,
}) => {
  const [problemId, setProblemId] = useState('SIH-1544');
  const [problemTitle, setProblemTitle] = useState('Decentralized Academic Credential Verification & Anti-Fake Degree Detection');
  const [ministry, setMinistry] = useState('Ministry of Education');
  const [category, setCategory] = useState<'Software' | 'Hardware'>('Software');
  
  const [ideaTitle, setIdeaTitle] = useState('VeriTrust: DigiLocker-Integrated Zero Knowledge Credential Verifier');
  const [ideaDescription, setIdeaDescription] = useState('An end-to-end decentralized solution where universities issue cryptographically signed JSON-LD student degrees on a Layer-2 blockchain. Employers can scan a QR code and verify credentials in 1 second using zero-knowledge proofs without exposing GPA or confidential personal data.');
  const [techStack, setTechStack] = useState('React 19, TypeScript, Solidity, Ethers.js, Express, IPFS, PostgreSQL, Docker');
  const [noveltyAspect, setNoveltyAspect] = useState('Zero-knowledge proof privacy preservation + offline QR verification fallback for rural recruiters.');
  const [hardwareDetails, setHardwareDetails] = useState('');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IdeaEvaluationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialProblem) {
      setProblemId(initialProblem.sihCode || initialProblem.id);
      setProblemTitle(initialProblem.title);
      setMinistry(initialProblem.ministry);
      setCategory(initialProblem.category);
    }
  }, [initialProblem]);

  if (!isOpen) return null;

  const handleAnalyze = async () => {
    if (!ideaTitle.trim() || !ideaDescription.trim()) {
      setError('Please provide at least an Idea Title and Solution Summary.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/analyze-idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemId,
          problemTitle,
          ministry,
          category,
          ideaTitle,
          ideaDescription,
          techStack,
          noveltyAspect,
          hardwareDetails: category === 'Hardware' ? hardwareDetails : undefined,
        }),
      });

      const data = await res.json();
      if (data.success && data.evaluation) {
        setResult(data.evaluation);
      } else {
        throw new Error(data.error || 'Evaluation could not be generated');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to connect to evaluation engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Modal Header */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 border border-purple-200 flex items-center justify-center text-purple-700">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                SIH 2026 AI Idea Reviewer & Scoring Engine
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200 font-bold">
                  Gemini Evaluator
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                Benchmark your solution pitch against official AICTE/SIH jury rubrics before submitting.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {!result ? (
            /* Input form */
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Problem Statement ID</label>
                  <input
                    type="text"
                    value={problemId}
                    onChange={(e) => setProblemId(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600 font-mono"
                    placeholder="e.g. SIH-1544"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Ministry / Department</label>
                  <input
                    type="text"
                    value={ministry}
                    onChange={(e) => setMinistry(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
                    placeholder="e.g. Ministry of Railways"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Edition Category</label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setCategory('Software')}
                      className={`flex-1 py-2 rounded-lg font-bold transition-all ${
                        category === 'Software'
                          ? 'bg-purple-600 text-white shadow-xs'
                          : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      Software
                    </button>
                    <button
                      type="button"
                      onClick={() => setCategory('Hardware')}
                      className={`flex-1 py-2 rounded-lg font-bold transition-all ${
                        category === 'Hardware'
                          ? 'bg-purple-600 text-white shadow-xs'
                          : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      Hardware
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Problem Statement Title</label>
                <input
                  type="text"
                  value={problemTitle}
                  onChange={(e) => setProblemTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
                  placeholder="Official problem statement title"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Your Team's Proposed Solution Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={ideaTitle}
                  onChange={(e) => setIdeaTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600 font-medium"
                  placeholder="e.g. SmartTrack: AI Autonomous Track Health Inspection"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Detailed Solution Pitch & Architecture <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={ideaDescription}
                  onChange={(e) => setIdeaDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600 leading-relaxed"
                  placeholder="Describe your solution, workflow, algorithms, data flow, and user experience..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Proposed Tech Stack & Frameworks</label>
                  <input
                    type="text"
                    value={techStack}
                    onChange={(e) => setTechStack(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
                    placeholder="e.g. React 19, Python, PyTorch, ROS2, ESP32"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Novelty & Key Differentiator</label>
                  <input
                    type="text"
                    value={noveltyAspect}
                    onChange={(e) => setNoveltyAspect(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
                    placeholder="What makes your solution unique compared to existing systems?"
                  />
                </div>
              </div>

              {category === 'Hardware' && (
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Hardware Sensors, Microcontrollers & Bill of Materials</label>
                  <input
                    type="text"
                    value={hardwareDetails}
                    onChange={(e) => setHardwareDetails(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:border-purple-600"
                    placeholder="e.g. Raspberry Pi 5, LiDAR A1, MQ4 Sensor, LoRa Transceiver module"
                  />
                </div>
              )}

              <div className="pt-2">
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleAnalyze}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 transition-all shadow-md active:scale-98 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Evaluating against SIH Jury Benchmarks...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Run AI Idea Evaluation & Jury Prediction
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* Result View */
            <div className="space-y-6 animate-in fade-in">
              {/* Verdict & Overall Score Hero */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold tracking-wider uppercase text-purple-700">
                    Jury Prediction Verdict
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">
                    {result.verdict}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 max-w-xl">
                    {result.sihTip}
                  </p>
                </div>

                <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-xl border border-purple-200 shadow-xs">
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Overall SIH Index</span>
                    <span className="text-2xl font-black text-purple-700">
                      {result.overallScore}/100
                    </span>
                  </div>
                  <div className="w-12 h-12 rounded-full border-4 border-purple-600 flex items-center justify-center font-black text-purple-800 text-xs">
                    {result.overallScore}%
                  </div>
                </div>
              </div>

              {/* 4-Metric Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Novelty & Uniqueness', val: result.noveltyScore, color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' },
                  { label: 'Feasibility in 36 Hrs', val: result.feasibilityScore, color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200' },
                  { label: 'Societal & Ministry Impact', val: result.impactScore, color: 'text-sky-700', bg: 'bg-sky-50', border: 'border-sky-200' },
                  { label: 'Tech Stack Viability', val: result.techStackScore, color: 'text-purple-700', bg: 'bg-purple-50', border: 'border-purple-200' },
                ].map((m, idx) => (
                  <div key={idx} className={`p-3 rounded-xl ${m.bg} border ${m.border} text-center`}>
                    <span className="text-[10px] text-slate-600 font-semibold block">{m.label}</span>
                    <span className={`text-xl font-black ${m.color} block mt-0.5`}>{m.val}/100</span>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-current h-full rounded-full" style={{ width: `${m.val}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Strengths & Improvements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                  <h4 className="font-bold text-emerald-800 flex items-center gap-1.5 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Key Jury Strengths
                  </h4>
                  <ul className="space-y-1.5 text-slate-700 text-xs">
                    {result.strengths.map((s, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
                  <h4 className="font-bold text-amber-800 flex items-center gap-1.5 text-xs">
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                    Crucial Areas to Improve in PPT
                  </h4>
                  <ul className="space-y-1.5 text-slate-700 text-xs">
                    {result.improvementAreas.map((a, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-amber-600 font-bold">•</span>
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Recommended Architecture Flow */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <h4 className="font-bold text-indigo-900 flex items-center gap-1.5 text-xs">
                  <BookOpen className="w-4 h-4 text-indigo-600" />
                  Recommended System Architecture
                </h4>
                <p className="text-slate-800 font-mono text-[11px] leading-relaxed bg-white p-3 rounded-lg border border-slate-200">
                  {result.suggestedArchitecture}
                </p>
              </div>

              {/* Tough Nodal Center Jury Questions */}
              <div className="p-4 rounded-xl bg-purple-50/60 border border-purple-200 space-y-2">
                <h4 className="font-bold text-purple-900 flex items-center gap-1.5 text-xs">
                  <HelpCircle className="w-4 h-4 text-purple-600" />
                  Tough Questions SIH Nodal Center Jury Will Ask
                </h4>
                <div className="space-y-1.5">
                  {result.keyQuestionsEvaluatorsWillAsk.map((q, i) => (
                    <div key={i} className="p-2.5 rounded-lg bg-white border border-purple-100 text-slate-800 text-xs flex items-start gap-2">
                      <span className="text-purple-700 font-bold shrink-0">Q{i + 1}:</span>
                      <span>{q}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold text-xs transition-all"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Modify & Re-Evaluate
                </button>

                {onUseIdea && (
                  <button
                    type="button"
                    onClick={() => {
                      onUseIdea({
                        title: ideaTitle,
                        summary: ideaDescription,
                        techStack: techStack
                      }, initialProblem);
                      onClose();
                    }}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs hover:from-emerald-700 hover:to-teal-700 transition-all shadow-md"
                  >
                    <span>Use this Refined Idea in Team Registration Form</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
