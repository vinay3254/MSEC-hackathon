import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Layers, 
  Bookmark, 
  BookmarkCheck, 
  Building, 
  Sparkles, 
  ArrowRight, 
  Download, 
  Cpu, 
  FileText, 
  CheckCircle2, 
  SlidersHorizontal,
  X,
  Share2
} from 'lucide-react';
import { ProblemStatement } from '../types';

interface ProblemStatementsPageProps {
  problemStatements: ProblemStatement[];
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  onOpenProblemDetail: (ps: ProblemStatement) => void;
  onSelectForRegistration: (ps: ProblemStatement) => void;
  onEvaluateWithAI: (ps: ProblemStatement) => void;
}

export const ProblemStatementsPage: React.FC<ProblemStatementsPageProps> = ({
  problemStatements,
  bookmarkedIds,
  onToggleBookmark,
  onOpenProblemDetail,
  onSelectForRegistration,
  onEvaluateWithAI
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Software' | 'Hardware'>('All');
  const [selectedMinistry, setSelectedMinistry] = useState<string>('All');
  const [selectedDomain, setSelectedDomain] = useState<string>('All');
  const [selectedComplexity, setSelectedComplexity] = useState<string>('All');
  const [showOnlyBookmarks, setShowOnlyBookmarks] = useState(false);
  const [sortBy, setSortBy] = useState<'popular' | 'code' | 'title'>('popular');

  // Extract unique ministries and domains for filters
  const ministries = useMemo(() => {
    const set = new Set(problemStatements.map(p => p.ministry));
    return ['All', ...Array.from(set)];
  }, [problemStatements]);

  const domains = useMemo(() => {
    const set = new Set(problemStatements.map(p => p.domain));
    return ['All', ...Array.from(set)];
  }, [problemStatements]);

  // Filter and sort logic
  const filteredProblems = useMemo(() => {
    return problemStatements
      .filter((p) => {
        // Search query
        const query = search.toLowerCase();
        const matchesSearch =
          p.title.toLowerCase().includes(query) ||
          p.sihCode.toLowerCase().includes(query) ||
          p.organization.toLowerCase().includes(query) ||
          p.ministry.toLowerCase().includes(query) ||
          p.tags.some(t => t.toLowerCase().includes(query));

        if (!matchesSearch) return false;

        // Category
        if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;

        // Ministry
        if (selectedMinistry !== 'All' && p.ministry !== selectedMinistry) return false;

        // Domain
        if (selectedDomain !== 'All' && p.domain !== selectedDomain) return false;

        // Complexity
        if (selectedComplexity !== 'All' && p.complexity !== selectedComplexity) return false;

        // Bookmarks
        if (showOnlyBookmarks && !bookmarkedIds.includes(p.id)) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'popular') return b.submittedCount - a.submittedCount;
        if (sortBy === 'code') return a.sihCode.localeCompare(b.sihCode);
        return a.title.localeCompare(b.title);
      });
  }, [
    problemStatements,
    search,
    selectedCategory,
    selectedMinistry,
    selectedDomain,
    selectedComplexity,
    showOnlyBookmarks,
    bookmarkedIds,
    sortBy
  ]);

  // Export to CSV
  const handleExportCSV = () => {
    const headers = ['SIH Code', 'Title', 'Ministry', 'Organization', 'Domain', 'Category', 'Complexity', 'Prize', 'Applications'];
    const rows = filteredProblems.map(p => [
      p.sihCode,
      `"${p.title.replace(/"/g, '""')}"`,
      `"${p.ministry}"`,
      `"${p.organization}"`,
      `"${p.domain}"`,
      p.category,
      p.complexity,
      p.prizeAmount,
      p.submittedCount
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `SIH2026_Problem_Statements_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleResetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedMinistry('All');
    setSelectedDomain('All');
    setSelectedComplexity('All');
    setShowOnlyBookmarks(false);
  };

  return (
    <div className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 space-y-8">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold mb-2">
            <Layers className="w-3.5 h-3.5" />
            Official Repository (2026 Edition)
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Explore SIH 2026 Problem Statements
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Filter challenges from Union Ministries, PSUs, State Governments, and Industry Partners. Choose a statement to start your team registration.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-orange-600" />
            <span>Export Filtered (CSV)</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
        {/* Top row: Search input + Category pills + Bookmarks toggle */}
        <div className="flex flex-col lg:flex-row gap-3 items-center justify-between">
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by keyword, SIH code, tag, or ministry..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-orange-500"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            {/* Category tabs */}
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
              {(['All', 'Software', 'Hardware'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedCategory === cat
                      ? 'bg-white text-orange-600 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Bookmarks toggle */}
            <button
              onClick={() => setShowOnlyBookmarks(!showOnlyBookmarks)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                showOnlyBookmarks
                  ? 'bg-amber-100 text-amber-800 border-amber-300'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 text-amber-600" />
              <span>Saved ({bookmarkedIds.length})</span>
            </button>
          </div>
        </div>

        {/* Dropdown Filters row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Ministry / Org</label>
            <select
              value={selectedMinistry}
              onChange={(e) => setSelectedMinistry(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-orange-500 font-medium"
            >
              {ministries.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Domain / Theme</label>
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-orange-500 font-medium"
            >
              {domains.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Complexity</label>
            <select
              value={selectedComplexity}
              onChange={(e) => setSelectedComplexity(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-orange-500 font-medium"
            >
              <option value="All">All Complexities</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Sort Statements</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-orange-500 font-medium"
            >
              <option value="popular">Most Popular / High Application</option>
              <option value="code">SIH Code (Ascending)</option>
              <option value="title">Problem Title (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Results summary bar */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
          <span>
            Showing <strong className="text-slate-900">{filteredProblems.length}</strong> problem statements matching criteria
          </span>
          {(search || selectedCategory !== 'All' || selectedMinistry !== 'All' || selectedDomain !== 'All' || selectedComplexity !== 'All' || showOnlyBookmarks) && (
            <button
              onClick={handleResetFilters}
              className="text-orange-600 hover:text-orange-700 font-semibold underline text-xs"
            >
              Reset All Filters
            </button>
          )}
        </div>
      </div>

      {/* Problem Statements Grid */}
      {filteredProblems.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No problem statements matched your filters</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search terms or resetting the ministry/category filters to view available statements.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 mt-2"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProblems.map((ps) => {
            const isBookmarked = bookmarkedIds.includes(ps.id);
            return (
              <div
                key={ps.id}
                className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-6 shadow-xs hover:shadow-md flex flex-col justify-between transition-all group"
              >
                <div className="space-y-3.5">
                  {/* Top metadata pill bar */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-orange-800 bg-orange-100 px-2.5 py-0.5 rounded-md border border-orange-200">
                        {ps.sihCode}
                      </span>
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                        ps.category === 'Hardware'
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                      }`}>
                        {ps.category} Edition
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        ps.complexity === 'Hard' ? 'bg-rose-100 text-rose-800' :
                        ps.complexity === 'Medium' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {ps.complexity}
                      </span>
                      <button
                        onClick={() => onToggleBookmark(ps.id)}
                        className={`p-1.5 rounded-lg border transition-colors ${
                          isBookmarked
                            ? 'bg-amber-100 text-amber-700 border-amber-300'
                            : 'bg-slate-50 text-slate-400 border-slate-200 hover:text-slate-700 hover:bg-slate-100'
                        }`}
                        title={isBookmarked ? 'Bookmarked' : 'Bookmark'}
                      >
                        {isBookmarked ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  {/* Title */}
                  <h3
                    onClick={() => onOpenProblemDetail(ps)}
                    className="font-bold text-slate-900 text-base leading-snug cursor-pointer group-hover:text-orange-600 transition-colors"
                  >
                    {ps.title}
                  </h3>

                  {/* Ministry & Org */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="font-semibold text-slate-800">{ps.organization}</span>
                    <span>•</span>
                    <span className="text-slate-500 truncate">{ps.ministry}</span>
                  </div>

                  {/* Description snippet */}
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {ps.description}
                  </p>

                  {/* Domain & Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                      {ps.domain}
                    </span>
                    {ps.tags.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className="text-[10px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="pt-5 mt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">Winning Prize</span>
                      <span className="text-xs font-black text-emerald-700">{ps.prizeAmount}</span>
                    </div>
                    <div className="text-right sm:text-left">
                      <span className="text-[10px] uppercase font-bold text-slate-500 block">Submitted</span>
                      <span className="text-xs font-bold text-indigo-700">{ps.submittedCount} Teams</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => onEvaluateWithAI(ps)}
                      className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 text-xs font-bold flex items-center gap-1 transition-colors"
                      title="Analyze with AI Evaluator"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                      <span className="hidden sm:inline">AI Review</span>
                    </button>

                    <button
                      onClick={() => onOpenProblemDetail(ps)}
                      className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
                    >
                      Details
                    </button>

                    <button
                      onClick={() => onSelectForRegistration(ps)}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-orange-600 text-white hover:bg-orange-700 transition-all shadow-xs active:scale-95"
                    >
                      <span>Register</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
