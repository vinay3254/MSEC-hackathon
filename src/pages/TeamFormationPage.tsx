import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  UserPlus, 
  Sparkles, 
  CheckCircle2, 
  Mail, 
  Phone, 
  MapPin, 
  X, 
  Briefcase, 
  Cpu, 
  Code2, 
  MessageSquare,
  AlertTriangle
} from 'lucide-react';
import { TeamFinderPost, TeamRole, Gender } from '../types';
import { addTeamPost } from '../data/storage';
import { createTeamPost } from '../api';

interface TeamFormationPageProps {
  posts: TeamFinderPost[];
  onAddNewPost: (post: TeamFinderPost) => void;
  onNavigate: (path: string) => void;
}

export const TeamFormationPage: React.FC<TeamFormationPageProps> = ({
  posts,
  onAddNewPost,
  onNavigate,
}) => {
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedRole, setSelectedRole] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<string>('All');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [connectSuccessToast, setConnectSuccessToast] = useState<string | null>(null);

  // Modal form state
  const [formAuthorName, setFormAuthorName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCollege, setFormCollege] = useState('');
  const [formState, setFormState] = useState('Maharashtra');
  const [formRole, setFormRole] = useState<TeamRole>('AI / ML Engineer');
  const [formGender, setFormGender] = useState<Gender>('Female');
  const [formSkillsInput, setFormSkillsInput] = useState('React, PyTorch, Node.js');
  const [formLookingFor, setFormLookingFor] = useState('');
  const [formBio, setFormBio] = useState('');
  const [formContact, setFormContact] = useState('');
  const [formPostType, setFormPostType] = useState<'Student Looking for Team' | 'Team Looking for Members'>('Student Looking for Team');
  const [formTeamName, setFormTeamName] = useState('');
  const [formDomain, setFormDomain] = useState('Smart Education');

  // Filtered posts
  const filteredPosts = posts.filter((p) => {
    const query = search.toLowerCase();
    const matchesSearch =
      p.authorName.toLowerCase().includes(query) ||
      p.college.toLowerCase().includes(query) ||
      p.skills.some(s => s.toLowerCase().includes(query)) ||
      p.lookingFor.toLowerCase().includes(query) ||
      (p.currentTeamName && p.currentTeamName.toLowerCase().includes(query));

    if (!matchesSearch) return false;

    if (selectedType !== 'All' && p.postType !== selectedType) return false;
    if (selectedRole !== 'All' && p.role !== selectedRole) return false;
    if (selectedSkill !== 'All' && !p.skills.some(s => s.toLowerCase() === selectedSkill.toLowerCase())) return false;

    return true;
  });

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formAuthorName || !formEmail || !formCollege || !formLookingFor) return;

    const skillsArray = formSkillsInput
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const newPost: TeamFinderPost = {
      id: `post-${Date.now()}`,
      authorName: formAuthorName,
      authorEmail: formEmail,
      college: formCollege,
      state: formState,
      role: formRole,
      gender: formGender,
      skills: skillsArray.length ? skillsArray : ['Full Stack', 'Problem Solving'],
      lookingFor: formLookingFor,
      bio: formBio || 'Passionate student developer excited to build for SIH 2026.',
      contactTelegramOrPhone: formContact || formEmail,
      postType: formPostType,
      currentTeamName: formPostType === 'Team Looking for Members' ? formTeamName : undefined,
      targetDomain: formDomain,
      createdAt: 'Just now',
    };

    createTeamPost(newPost).catch(() => {});
    onAddNewPost(newPost);
    setIsCreateModalOpen(false);

    // Reset fields
    setFormAuthorName('');
    setFormEmail('');
    setFormCollege('');
    setFormLookingFor('');
    setFormBio('');
    setFormContact('');
  };

  const handleConnect = (post: TeamFinderPost) => {
    setConnectSuccessToast(`Contact details for ${post.authorName} copied to clipboard! Reach out at ${post.contactTelegramOrPhone}`);
    navigator.clipboard.writeText(post.contactTelegramOrPhone);
    setTimeout(() => setConnectSuccessToast(null), 4000);
  };

  return (
    <div className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 space-y-8">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-2">
            <Users className="w-3.5 h-3.5" />
            Matchmaking & Teammate Finder
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Find Teammates for SIH 2026
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Complete your 6-member team roster or find an ambitious team. Ensure your team fulfills the mandatory 1-female representation criteria.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-amber-600 text-white hover:from-orange-700 hover:to-amber-700 transition-all shadow-xs active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Post Profile / Team Requirement</span>
        </button>
      </div>

      {connectSuccessToast && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{connectSuccessToast}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by skill, college, name, or looking for..."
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
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
              {[
                { id: 'All', label: 'All Listings' },
                { id: 'Student Looking for Team', label: 'Students Looking' },
                { id: 'Team Looking for Members', label: 'Teams Hiring' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedType(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedType === tab.id
                      ? 'bg-white text-orange-600 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quick skill filter chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
          <span className="text-[10px] font-bold uppercase text-slate-500 mr-1">Filter Skill:</span>
          {['All', 'React', 'Node.js', 'Python', 'PyTorch', 'Solidity', 'ESP32', 'Robotics', 'Flutter', 'UI/UX'].map((skill) => (
            <button
              key={skill}
              onClick={() => setSelectedSkill(skill)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                selectedSkill === skill
                  ? 'bg-orange-100 text-orange-800 border-orange-300'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      {/* Post cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => {
          const isTeamPost = post.postType === 'Team Looking for Members';

          return (
            <div
              key={post.id}
              className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-6 shadow-xs hover:shadow-md flex flex-col justify-between transition-all group"
            >
              <div className="space-y-4">
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-md border ${
                    isTeamPost
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  }`}>
                    {post.postType}
                  </span>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    post.gender === 'Female' ? 'bg-pink-100 text-pink-800' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {post.gender}
                  </span>
                </div>

                {/* Author / Team Title */}
                <div>
                  <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-orange-600 transition-colors">
                    {post.authorName}
                  </h3>
                  {post.currentTeamName && (
                    <p className="text-xs font-semibold text-orange-700 mt-0.5">
                      Team: {post.currentTeamName}
                    </p>
                  )}
                  <p className="text-xs text-slate-600 flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="truncate">{post.college}, {post.state}</span>
                  </p>
                </div>

                {/* Role and Domain */}
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-semibold">Primary Role:</span>
                    <span className="font-bold text-slate-900">{post.role}</span>
                  </div>
                  {post.targetDomain && (
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-semibold">Theme / Domain:</span>
                      <span className="font-semibold text-orange-700">{post.targetDomain}</span>
                    </div>
                  )}
                </div>

                {/* Looking for */}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Looking For:</span>
                  <p className="text-xs font-semibold text-slate-800 bg-amber-50/50 p-2 rounded-lg border border-amber-100">
                    {post.lookingFor}
                  </p>
                </div>

                {/* Bio */}
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {post.bio}
                </p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {post.skills.map((s, idx) => (
                    <span key={idx} className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action footer */}
              <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[10px] text-slate-500">{post.createdAt}</span>

                <button
                  onClick={() => handleConnect(post)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-700 text-white transition-all shadow-xs active:scale-95"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Connect / Invite</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Profile Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-orange-600" />
                  Post Your Profile / Requirement
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Reach thousands of student innovators across India preparing for SIH 2026.
                </p>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Listing Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Student Looking for Team',
                    'Team Looking for Members'
                  ].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormPostType(type as any)}
                      className={`p-2.5 rounded-xl border text-center font-bold transition-all ${
                        formPostType === type
                          ? 'bg-orange-50 border-orange-500 text-orange-950 ring-2 ring-orange-200'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {formPostType === 'Team Looking for Members' && (
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Your Team Name</label>
                  <input
                    type="text"
                    required
                    value={formTeamName}
                    onChange={(e) => setFormTeamName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500 font-medium"
                    placeholder="e.g. NexusInnovators"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={formAuthorName}
                    onChange={(e) => setFormAuthorName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                    placeholder="e.g. Priya Sharma"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Gender</label>
                  <select
                    value={formGender}
                    onChange={(e) => setFormGender(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="Female">Female (High Demand)</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email ID</label>
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                    placeholder="priya@college.edu"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Telegram / Mobile Contact</label>
                  <input
                    type="text"
                    value={formContact}
                    onChange={(e) => setFormContact(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                    placeholder="@priya_tech or +91 98765..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">College Name</label>
                  <input
                    type="text"
                    required
                    value={formCollege}
                    onChange={(e) => setFormCollege(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                    placeholder="e.g. COEP Pune"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">State</label>
                  <input
                    type="text"
                    value={formState}
                    onChange={(e) => setFormState(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                    placeholder="e.g. Maharashtra"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Role</label>
                <select
                  value={formRole}
                  onChange={(e) => setFormRole(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                >
                  <option value="AI / ML Engineer">AI / ML Engineer</option>
                  <option value="Full Stack Developer">Full Stack Developer</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Architect">Backend Architect</option>
                  <option value="Embedded / IoT Engineer">Embedded / IoT Engineer</option>
                  <option value="UI / UX Designer">UI / UX Designer</option>
                  <option value="Mobile App Developer">Mobile App Developer</option>
                  <option value="Hardware Specialist">Hardware Specialist</option>
                  <option value="Team Leader">Team Leader</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Key Technical Skills (Comma separated)</label>
                <input
                  type="text"
                  value={formSkillsInput}
                  onChange={(e) => setFormSkillsInput(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                  placeholder="e.g. PyTorch, FastAPI, Next.js, Docker"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Looking For (Short Headline)</label>
                <input
                  type="text"
                  required
                  value={formLookingFor}
                  onChange={(e) => setFormLookingFor(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                  placeholder="e.g. Looking for a Smart Agriculture or Healthcare team"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Bio / Past Hackathon Experience</label>
                <textarea
                  rows={3}
                  value={formBio}
                  onChange={(e) => setFormBio(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
                  placeholder="Tell potential teammates about your projects, hackathons won, or repos..."
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-700 text-white transition-all shadow-xs"
                >
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
