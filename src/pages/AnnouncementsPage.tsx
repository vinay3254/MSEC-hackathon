import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  Download, 
  FileText, 
  Calendar, 
  ExternalLink, 
  Pin, 
  Building, 
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { Announcement } from '../types';

interface AnnouncementsPageProps {
  announcements: Announcement[];
}

export const AnnouncementsPage: React.FC<AnnouncementsPageProps> = ({ announcements }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filtered = announcements.filter((a) => {
    const query = search.toLowerCase();
    const matchesSearch =
      a.title.toLowerCase().includes(query) ||
      a.content.toLowerCase().includes(query) ||
      a.author.toLowerCase().includes(query);

    if (!matchesSearch) return false;
    if (selectedCategory !== 'All' && a.category !== selectedCategory) return false;

    return true;
  });

  const handleDownloadTemplate = (docName: string) => {
    const text = `Official Smart India Hackathon 2026 Template\nDocument: ${docName}\nIssued by AICTE & Ministry of Education Innovation Cell.`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = docName;
    link.click();
  };

  return (
    <div className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold mb-2">
            <Bell className="w-3.5 h-3.5" />
            AICTE & MoE Innovation Cell Circulars
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Official Notices & Announcements
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Verified updates, deadlines, problem statement amendments, and evaluation rubrics released by the National Organizing Committee.
          </p>
        </div>
      </div>

      {/* Official Downloadable Resources Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Download className="w-4 h-4 text-orange-600" />
          Official Templates & Reference Kits
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              title: 'Official 5-Slide Idea PPT Template',
              file: 'SIH2026_Idea_Presentation_Template.pptx',
              desc: 'Mandatory standard format for college nomination upload.'
            },
            {
              title: 'College Internal Hackathon Guidelines',
              file: 'SIH2026_College_Internal_Hackathon_Guide.pdf',
              desc: 'Instructions for College SPOCs and jury members.'
            },
            {
              title: 'Hardware Edition Reimbursement Rules',
              file: 'SIH2026_Hardware_Components_Guidelines.pdf',
              desc: 'Component purchase and travel allowance criteria.'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1">
                <span className="font-bold text-slate-900 text-xs block">{item.title}</span>
                <p className="text-[11px] text-slate-500">{item.desc}</p>
              </div>
              <button
                onClick={() => handleDownloadTemplate(item.file)}
                className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold bg-white hover:bg-slate-100 text-orange-700 border border-slate-200 transition-colors w-full cursor-pointer shadow-xs"
              >
                <Download className="w-3.5 h-3.5 text-orange-600" />
                <span>Download File</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search circulars..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 font-medium"
          />
        </div>

        <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-200 w-full sm:w-auto">
          {['All', 'Important', 'Schedule', 'Guidelines', 'Results'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-orange-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className={`bg-white border rounded-2xl p-6 shadow-xs space-y-3 transition-all ${
              item.isPinned ? 'border-orange-300 bg-orange-50/20' : 'border-slate-200'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {item.isPinned && (
                  <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-orange-600 text-white">
                    <Pin className="w-3 h-3" />
                    Pinned Urgent
                  </span>
                )}
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  item.category === 'Important' ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                  item.category === 'Schedule' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                  'bg-sky-100 text-sky-800 border border-sky-200'
                }`}>
                  {item.category}
                </span>
                <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {item.date}
                </span>
              </div>

              <span className="text-[11px] text-slate-500 font-medium">{item.author}</span>
            </div>

            <h3 className="font-extrabold text-slate-900 text-base leading-snug">
              {item.title}
            </h3>

            <p className="text-xs text-slate-700 leading-relaxed font-normal">
              {item.content}
            </p>

            {item.linkText && (
              <div className="pt-2 border-t border-slate-100">
                <button
                  onClick={() => handleDownloadTemplate('SIH2026_Official_Circular.pdf')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{item.linkText}</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};
