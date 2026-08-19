import React from 'react';
import { X, Bookmark, BookmarkCheck, ExternalLink, Award, FileText, ArrowRight, Building, Sparkles, Cpu, Layers } from 'lucide-react';
import { ProblemStatement } from '../types';

interface ProblemStatementDetailModalProps {
  problem: ProblemStatement | null;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onSelectForRegistration: (problem: ProblemStatement) => void;
  onEvaluateWithAI: (problem: ProblemStatement) => void;
}

export const ProblemStatementDetailModal: React.FC<ProblemStatementDetailModalProps> = ({
  problem,
  onClose,
  isBookmarked,
  onToggleBookmark,
  onSelectForRegistration,
  onEvaluateWithAI
}) => {
  if (!problem) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-150">
        
        {/* Modal Header */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-orange-100 text-orange-800 border border-orange-200">
                {problem.sihCode}
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                problem.category === 'Hardware' 
                  ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                  : 'bg-indigo-100 text-indigo-800 border border-indigo-200'
              }`}>
                {problem.category} Edition
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                {problem.domain}
              </span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 leading-snug">
              {problem.title}
            </h2>
            <p className="text-xs text-slate-600 flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-medium text-slate-800">{problem.organization}</span> • <span>{problem.ministry}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleBookmark(problem.id)}
              className={`p-2 rounded-lg border transition-colors ${
                isBookmarked
                  ? 'bg-amber-100 text-amber-700 border-amber-300 shadow-xs'
                  : 'bg-white text-slate-500 border-slate-200 hover:text-slate-900 hover:bg-slate-50'
              }`}
              title={isBookmarked ? 'Bookmarked' : 'Bookmark Problem'}
            >
              {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs leading-relaxed text-slate-700">
          
          {/* Key Facts Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Category</span>
              <span className="font-bold text-slate-900 text-xs">{problem.category}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Complexity</span>
              <span className="font-bold text-orange-600 text-xs">{problem.complexity}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Winning Prize</span>
              <span className="font-bold text-emerald-700 text-xs">{problem.prizeAmount}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block">National Ideas</span>
              <span className="font-bold text-indigo-700 text-xs">{problem.submittedCount} Teams Applied</span>
            </div>
          </div>

          {/* Problem Statement Detailed Description */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              Problem Description & Background
            </h3>
            <p className="text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200 leading-relaxed text-xs">
              {problem.description}
            </p>
          </div>

          {/* Expected Solution & Deliverables */}
          <div className="space-y-2">
            <h3 className="font-bold text-emerald-800 text-xs uppercase tracking-wider">
              Expected Output & Deliverables
            </h3>
            <p className="text-emerald-900 bg-emerald-50/70 p-4 rounded-xl border border-emerald-200 leading-relaxed text-xs">
              {problem.expectedOutput}
            </p>
          </div>

          {/* Dataset & References */}
          {problem.datasetOrReference && (
            <div className="space-y-1.5">
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                Dataset / Standard References
              </h3>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 font-mono text-[11px]">
                <FileText className="w-4 h-4 text-orange-600 shrink-0" />
                <span>{problem.datasetOrReference}</span>
              </div>
            </div>
          )}

          {/* Key Tech Tags */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              Recommended Technologies & Domains
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {problem.tags.map((tag, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 border border-slate-200 font-medium text-[11px]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Official SIH 5-Slide Presentation Structure Guide */}
          <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-200 space-y-2">
            <h4 className="font-bold text-indigo-950 flex items-center gap-2 text-xs">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              Official 5-Slide PPT Guide for This Problem
            </h4>
            <p className="text-[11px] text-slate-600">
              AICTE requires all nominated teams to upload an idea PPT adhering strictly to:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-[10px] pt-1">
              <div className="p-2 rounded bg-white border border-indigo-100 text-slate-700 shadow-xs">
                <span className="font-bold text-orange-600 block">Slide 1</span>
                <span>Team & College Info</span>
              </div>
              <div className="p-2 rounded bg-white border border-indigo-100 text-slate-700 shadow-xs">
                <span className="font-bold text-orange-600 block">Slide 2</span>
                <span>Problem Analysis</span>
              </div>
              <div className="p-2 rounded bg-white border border-indigo-100 text-slate-700 shadow-xs">
                <span className="font-bold text-orange-600 block">Slide 3</span>
                <span>System Architecture</span>
              </div>
              <div className="p-2 rounded bg-white border border-indigo-100 text-slate-700 shadow-xs">
                <span className="font-bold text-orange-600 block">Slide 4</span>
                <span>Use Cases & Impact</span>
              </div>
              <div className="p-2 rounded bg-white border border-indigo-100 text-slate-700 shadow-xs">
                <span className="font-bold text-orange-600 block">Slide 5</span>
                <span>Tech Stack & Plan</span>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onEvaluateWithAI(problem);
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100 transition-all shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            AI Idea Reviewer for this PS
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectForRegistration(problem);
              }}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl text-xs font-bold bg-orange-600 text-white hover:bg-orange-700 transition-all shadow-md active:scale-95"
            >
              <span>Register Team for this Problem</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
