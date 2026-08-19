import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  Filter, 
  Download, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Users, 
  Building, 
  Award, 
  FileText, 
  Send, 
  Trash2,
  Edit,
  MapPin,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TeamRegistration, SubmissionStatus, Announcement } from '../types';
import { saveRegistration, deleteRegistration, addAnnouncement } from '../data/storage';

interface AdminPageProps {
  registrations: TeamRegistration[];
  onUpdateRegistration: (reg: TeamRegistration) => void;
  onDeleteRegistration: (id: string) => void;
  onAddAnnouncement: (announcement: Announcement) => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({
  registrations,
  onUpdateRegistration,
  onDeleteRegistration,
  onAddAnnouncement,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [selectedReg, setSelectedReg] = useState<TeamRegistration | null>(null);
  
  // Status change modal state
  const [newStatus, setNewStatus] = useState<SubmissionStatus>('Submitted');
  const [newScore, setNewScore] = useState<number>(85);
  const [newFeedback, setNewFeedback] = useState<string>('');
  const [newNodalCenter, setNewNodalCenter] = useState<string>('IIT Roorkee - Tech Park Block');

  // Broadcast announcement modal
  const [isBroadcastOpen, setIsBroadcastOpen] = useState(false);
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastContent, setBroadcastContent] = useState('');
  const [broadcastCategory, setBroadcastCategory] = useState<'Important' | 'Schedule' | 'Guidelines' | 'Results'>('Important');

  // Metrics
  const totalRegistrations = registrations.length;
  const softwareCount = registrations.filter(r => r.category === 'Software').length;
  const hardwareCount = registrations.filter(r => r.category === 'Hardware').length;
  const shortlistedCount = registrations.filter(r => r.status === 'Shortlisted' || r.status === 'NodalCenterAllotted').length;
  const femaleDiversityCompliantCount = registrations.filter(r => r.members.some(m => m.gender === 'Female')).length;

  const filteredRegistrations = registrations.filter((r) => {
    const q = search.toLowerCase();
    const matchesSearch =
      r.teamName.toLowerCase().includes(q) ||
      r.teamId.toLowerCase().includes(q) ||
      r.collegeName.toLowerCase().includes(q) ||
      r.problemStatementId.toLowerCase().includes(q);

    if (!matchesSearch) return false;
    if (statusFilter !== 'All' && r.status !== statusFilter) return false;
    if (categoryFilter !== 'All' && r.category !== categoryFilter) return false;

    return true;
  });

  const handleOpenStatusModal = (reg: TeamRegistration) => {
    setSelectedReg(reg);
    setNewStatus(reg.status);
    setNewScore(reg.score || 85);
    setNewFeedback(reg.reviewerFeedback || '');
    setNewNodalCenter(reg.nodalCenter || 'IIT Roorkee - Tech Park');
  };

  const handleSaveStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReg) return;

    const updated: TeamRegistration = {
      ...selectedReg,
      status: newStatus,
      score: newScore,
      reviewerFeedback: newFeedback,
      nodalCenter: newStatus === 'NodalCenterAllotted' || newStatus === 'Winner' ? newNodalCenter : selectedReg.nodalCenter,
    };

    saveRegistration(updated);
    onUpdateRegistration(updated);
    setSelectedReg(null);

    if (newStatus === 'Shortlisted' || newStatus === 'Winner') {
      confetti({ particleCount: 70, spread: 60 });
    }
  };

  const handleExportCSV = () => {
    const headers = ['Team ID', 'Team Name', 'College', 'Category', 'PS Code', 'Status', 'Score', 'Leader', 'Members Count'];
    const rows = filteredRegistrations.map(r => [
      r.teamId,
      `"${r.teamName.replace(/"/g, '""')}"`,
      `"${r.collegeName.replace(/"/g, '""')}"`,
      r.category,
      r.problemStatementId,
      r.status,
      r.score || 'N/A',
      `"${r.members[0]?.name || ''}"`,
      r.members.length
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `SIH2026_Admin_Registrations_Export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleBroadcastSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastContent) return;

    const newNotice: Announcement = {
      id: `ann-${Date.now()}`,
      title: broadcastTitle,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      category: broadcastCategory,
      content: broadcastContent,
      author: 'AICTE National Organizing Secretariat',
      isPinned: true
    };

    addAnnouncement(newNotice);
    onAddAnnouncement(newNotice);
    setIsBroadcastOpen(false);
    setBroadcastTitle('');
    setBroadcastContent('');
  };

  const getStatusBadge = (status: SubmissionStatus) => {
    switch (status) {
      case 'Shortlisted':
        return <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold">Shortlisted</span>;
      case 'UnderReview':
        return <span className="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold">Under Review</span>;
      case 'NodalCenterAllotted':
        return <span className="px-2.5 py-1 rounded-md bg-purple-100 text-purple-800 border border-purple-200 text-xs font-bold">Nodal Center Allotted</span>;
      case 'Winner':
        return <span className="px-2.5 py-1 rounded-md bg-amber-200 text-amber-900 border border-amber-300 text-xs font-bold">Winner 🏆</span>;
      case 'Rejected':
        return <span className="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 border border-rose-200 text-xs font-bold">Not Selected</span>;
      default:
        return <span className="px-2.5 py-1 rounded-md bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold">Submitted</span>;
    }
  };

  return (
    <div className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 space-y-8 animate-in fade-in">
      
      {/* Admin Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            AICTE / MIC Executive Scrutiny Portal
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            SIH 2026 Admin Scrutiny Console
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Audit team submissions, check 1-female compliance, update evaluation scores, allot Grand Finale Nodal Centers, and broadcast notices.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsBroadcastOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-700 text-white transition-all shadow-xs"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Broadcast Notice</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-orange-600" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Analytics KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Teams</span>
          <div className="text-2xl font-black text-slate-900 mt-1">{totalRegistrations}</div>
          <span className="text-[10px] text-slate-500 font-medium">All registered entries</span>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Software Edition</span>
          <div className="text-2xl font-black text-indigo-600 mt-1">{softwareCount}</div>
          <span className="text-[10px] text-slate-500 font-medium">Web / App / AI / Cloud</span>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Hardware Edition</span>
          <div className="text-2xl font-black text-amber-600 mt-1">{hardwareCount}</div>
          <span className="text-[10px] text-slate-500 font-medium">IoT / Embedded / Robotics</span>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Shortlisted</span>
          <div className="text-2xl font-black text-emerald-600 mt-1">{shortlistedCount}</div>
          <span className="text-[10px] text-slate-500 font-medium">Grand Finale Candidates</span>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs col-span-2 lg:col-span-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Female Diversity</span>
          <div className="text-2xl font-black text-pink-600 mt-1">
            {totalRegistrations > 0 ? Math.round((femaleDiversityCompliantCount / totalRegistrations) * 100) : 100}%
          </div>
          <span className="text-[10px] text-slate-500 font-medium">AICTE 1-Female Rule</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Team Name, ID, College, or PS Code..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-orange-500 font-medium"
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

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {/* Status filter dropdown */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-orange-500 font-medium"
            >
              <option value="All">All Statuses</option>
              <option value="Submitted">Submitted</option>
              <option value="UnderReview">Under Review</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="NodalCenterAllotted">Nodal Center Allotted</option>
              <option value="Winner">Winner</option>
              <option value="Rejected">Rejected</option>
            </select>

            {/* Category filter dropdown */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-orange-500 font-medium"
            >
              <option value="All">All Categories</option>
              <option value="Software">Software</option>
              <option value="Hardware">Hardware</option>
            </select>
          </div>
        </div>
      </div>

      {/* Registrations Data Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <th className="py-3 px-4 font-bold">Team Reference ID</th>
                <th className="py-3 px-4 font-bold">Team Name & College</th>
                <th className="py-3 px-4 font-bold">Category</th>
                <th className="py-3 px-4 font-bold">Problem Statement</th>
                <th className="py-3 px-4 font-bold">Evaluation Status</th>
                <th className="py-3 px-4 font-bold">Score</th>
                <th className="py-3 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRegistrations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500">
                    No registrations found matching the filters.
                  </td>
                </tr>
              ) : (
                filteredRegistrations.map((reg) => {
                  const hasFemaleMember = reg.members.some(m => m.gender === 'Female');

                  return (
                    <tr key={reg.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-900 whitespace-nowrap">
                        {reg.teamId}
                      </td>

                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="font-bold text-slate-900">{reg.teamName}</div>
                        <div className="text-[11px] text-slate-500 truncate">{reg.collegeName}</div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                            hasFemaleMember ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                          }`}>
                            {hasFemaleMember ? '1+ Female' : 'No Female!'}
                          </span>
                          <span className="text-[9px] text-slate-500 font-semibold">{reg.members.length} Members</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                          reg.category === 'Hardware'
                            ? 'bg-amber-100 text-amber-800 border border-amber-200'
                            : 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                        }`}>
                          {reg.category}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 max-w-xs">
                        <span className="text-orange-700 font-bold font-mono">{reg.problemStatementId}</span>
                        <div className="text-[11px] text-slate-600 truncate">{reg.problemStatementTitle}</div>
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {getStatusBadge(reg.status)}
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap font-bold text-slate-900">
                        {reg.score ? `${reg.score}/100` : '--'}
                      </td>

                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenStatusModal(reg)}
                            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                            title="Scrutiny & Grade Team"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => {
                              if (confirm(`Are you sure you want to remove team ${reg.teamName}?`)) {
                                deleteRegistration(reg.id);
                                onDeleteRegistration(reg.id);
                              }
                            }}
                            className="p-1.5 rounded-lg bg-slate-100 hover:bg-rose-100 text-slate-500 hover:text-rose-600 transition-colors"
                            title="Delete Submission"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Scrutiny Modal */}
      {selectedReg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-orange-600" />
                  Evaluate Team {selectedReg.teamName} ({selectedReg.teamId})
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedReg.collegeName} • {selectedReg.category} Edition
                </p>
              </div>
              <button
                onClick={() => setSelectedReg(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Solution Summary Brief */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
              <span className="font-bold text-slate-900 block">Proposed Solution:</span>
              <p className="font-semibold text-orange-700">{selectedReg.ideaTitle}</p>
              <p className="text-slate-600 leading-relaxed text-[11px]">{selectedReg.ideaSummary}</p>
              <div className="text-slate-500 pt-1">
                <strong>Tech Stack:</strong> {selectedReg.techStack}
              </div>
            </div>

            <form onSubmit={handleSaveStatus} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Update Evaluation Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as SubmissionStatus)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 font-bold"
                >
                  <option value="Submitted">Submitted</option>
                  <option value="UnderReview">Under Review</option>
                  <option value="Shortlisted">Shortlisted for Grand Finale</option>
                  <option value="NodalCenterAllotted">Nodal Center Allotted</option>
                  <option value="Winner">Winner (Grand Finale Awardee)</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Evaluation Score (0 - 100)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={newScore}
                  onChange={(e) => setNewScore(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 font-bold text-sm"
                />
              </div>

              {(newStatus === 'NodalCenterAllotted' || newStatus === 'Shortlisted' || newStatus === 'Winner') && (
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Allotted Grand Finale Nodal Center
                  </label>
                  <input
                    type="text"
                    value={newNodalCenter}
                    onChange={(e) => setNewNodalCenter(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                    placeholder="e.g. IIT Roorkee / Manipal University Jaipur / MIT World Peace University"
                  />
                </div>
              )}

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Official Reviewer Feedback / Scrutiny Notes
                </label>
                <textarea
                  rows={3}
                  value={newFeedback}
                  onChange={(e) => setNewFeedback(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 leading-relaxed"
                  placeholder="Provide guidance to the team regarding their technical architecture..."
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedReg(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-700 text-white transition-all shadow-xs"
                >
                  Save Evaluation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Broadcast Modal */}
      {isBroadcastOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Send className="w-5 h-5 text-orange-600" />
                  Broadcast Official Notice
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Publish notices visible on the Landing Page and Team Dashboards.
                </p>
              </div>
              <button
                onClick={() => setIsBroadcastOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBroadcastSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Notice Category</label>
                <select
                  value={broadcastCategory}
                  onChange={(e) => setBroadcastCategory(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                >
                  <option value="Important">Important</option>
                  <option value="Schedule">Schedule</option>
                  <option value="Guidelines">Guidelines</option>
                  <option value="Results">Results</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Announcement Title</label>
                <input
                  type="text"
                  required
                  value={broadcastTitle}
                  onChange={(e) => setBroadcastTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                  placeholder="e.g. Grand Finale Hardware Component Dispatch Rules Released"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Notice Details</label>
                <textarea
                  rows={4}
                  required
                  value={broadcastContent}
                  onChange={(e) => setBroadcastContent(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 leading-relaxed"
                  placeholder="Detailed guidelines, dates, links, or instructions..."
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsBroadcastOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-700 text-white transition-all shadow-xs"
                >
                  Publish Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
