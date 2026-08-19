import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AIIdeaReviewerModal } from './components/AIIdeaReviewerModal';
import { AIAdvisorChatDrawer } from './components/AIAdvisorChatDrawer';
import { ProblemStatementDetailModal } from './components/ProblemStatementDetailModal';

// Pages
import { LandingPage } from './pages/LandingPage';
import { ProblemStatementsPage } from './pages/ProblemStatementsPage';
import { RegisterPage } from './pages/RegisterPage';
import { RegisterSuccessPage } from './pages/RegisterSuccessPage';
import { TeamFormationPage } from './pages/TeamFormationPage';
import { AnnouncementsPage } from './pages/AnnouncementsPage';
import { GalleryPage } from './pages/GalleryPage';
import { MyTeamPage } from './pages/MyTeamPage';
import { AdminPage } from './pages/AdminPage';

// Types & Data
import { ProblemStatement, TeamRegistration, TeamFinderPost, Announcement, PastWinner } from './types';
import { 
  getProblemStatements, 
  getBookmarks, 
  toggleBookmark, 
  getRegistrations, 
  getTeamPosts, 
  getAnnouncements, 
  getPastWinners 
} from './data/storage';
import { fetchProblemStatements, fetchAnnouncements, fetchTeamPosts } from './api';

export default function App() {
  // Navigation State
  const [currentPath, setCurrentPath] = useState<string>('/');

  // App Data State from LocalStorage / Mock
  const [problemStatements, setProblemStatements] = useState<ProblemStatement[]>([]);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [registrations, setRegistrations] = useState<TeamRegistration[]>([]);
  const [teamPosts, setTeamPosts] = useState<TeamFinderPost[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [pastWinners, setPastWinners] = useState<PastWinner[]>([]);

  // Modals & Drawers
  const [isAIEvaluatorOpen, setIsAIEvaluatorOpen] = useState(false);
  const [isAdvisorChatOpen, setIsAdvisorChatOpen] = useState(false);
  const [detailModalProblem, setDetailModalProblem] = useState<ProblemStatement | null>(null);

  // Cross-page state transfers
  const [selectedPsForRegistration, setSelectedPsForRegistration] = useState<ProblemStatement | null>(null);
  const [refinedIdeaForRegistration, setRefinedIdeaForRegistration] = useState<{
    title: string;
    summary: string;
    techStack: string;
  } | null>(null);
  const [latestCompletedRegistration, setLatestCompletedRegistration] = useState<TeamRegistration | null>(null);

  // Initial Data Load
  useEffect(() => {
    // Immediate fallback load from local storage
    setProblemStatements(getProblemStatements());
    setBookmarkedIds(getBookmarks());
    setRegistrations(getRegistrations());
    setTeamPosts(getTeamPosts());
    setAnnouncements(getAnnouncements());
    setPastWinners(getPastWinners());

    // Fetch fresh live data from Rust backend
    fetchProblemStatements().then((data) => {
      if (data && data.length > 0) setProblemStatements(data);
    }).catch(() => {});

    fetchAnnouncements().then((data) => {
      if (data && data.length > 0) setAnnouncements(data);
    }).catch(() => {});

    fetchTeamPosts().then((data) => {
      if (data && data.length > 0) setTeamPosts(data);
    }).catch(() => {});
  }, []);

  // Handle URL hash changes or internal navigations
  const navigate = (path: string) => {
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toggle Bookmark
  const handleToggleBookmark = (id: string) => {
    const updated = toggleBookmark(id);
    setBookmarkedIds(updated);
  };

  // Handle AI Idea Evaluation Request
  const handleOpenAIEvaluator = (ps?: ProblemStatement) => {
    if (ps) {
      setSelectedPsForRegistration(ps);
    }
    setIsAIEvaluatorOpen(true);
  };

  // Handle Use Refined Idea in Registration
  const handleUseRefinedIdeaInRegistration = (idea: { title: string; summary: string; techStack: string }, ps?: ProblemStatement) => {
    setRefinedIdeaForRegistration(idea);
    if (ps) {
      setSelectedPsForRegistration(ps);
    }
    setIsAIEvaluatorOpen(false);
    navigate('/register');
  };

  // Handle Select PS for Registration
  const handleSelectPSForRegistration = (ps: ProblemStatement) => {
    setSelectedPsForRegistration(ps);
    navigate('/register');
  };

  // Handle Registration Complete
  const handleRegistrationComplete = (newReg: TeamRegistration) => {
    setRegistrations(prev => [newReg, ...prev.filter(r => r.id !== newReg.id)]);
    setLatestCompletedRegistration(newReg);
    navigate('/register-success');
  };

  // Handle Update Registration from MyTeam or Admin
  const handleUpdateRegistration = (updated: TeamRegistration) => {
    setRegistrations(prev => prev.map(r => r.id === updated.id ? updated : r));
    if (latestCompletedRegistration?.id === updated.id) {
      setLatestCompletedRegistration(updated);
    }
  };

  // Handle Delete Registration from Admin
  const handleDeleteRegistration = (id: string) => {
    setRegistrations(prev => prev.filter(r => r.id !== id));
  };

  // Handle Add Team Post
  const handleAddTeamPost = (post: TeamFinderPost) => {
    setTeamPosts(prev => [post, ...prev]);
  };

  // Handle Add Announcement
  const handleAddAnnouncement = (ann: Announcement) => {
    setAnnouncements(prev => [ann, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Global Navigation Header */}
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        registeredTeamsCount={registrations.length}
        onOpenAIEvaluator={() => handleOpenAIEvaluator()}
        onOpenAdvisorChat={() => setIsAdvisorChatOpen(true)}
      />

      {/* Main Page Router */}
      <main className="flex-1">
        {currentPath === '/' && (
          <LandingPage
            onNavigate={navigate}
            problemStatements={problemStatements}
            pastWinners={pastWinners}
            onOpenProblemDetail={(ps) => setDetailModalProblem(ps)}
            onOpenAIEvaluator={() => handleOpenAIEvaluator()}
            onOpenAdvisorChat={() => setIsAdvisorChatOpen(true)}
          />
        )}

        {currentPath === '/dashboard' && (
          <ProblemStatementsPage
            problemStatements={problemStatements}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={handleToggleBookmark}
            onOpenProblemDetail={(ps) => setDetailModalProblem(ps)}
            onSelectForRegistration={handleSelectPSForRegistration}
            onEvaluateWithAI={(ps) => handleOpenAIEvaluator(ps)}
          />
        )}

        {currentPath === '/register' && (
          <RegisterPage
            selectedProblemStatement={selectedPsForRegistration}
            initialRefinedIdea={refinedIdeaForRegistration}
            problemStatements={problemStatements}
            onRegistrationComplete={handleRegistrationComplete}
            onOpenAIEvaluator={() => handleOpenAIEvaluator(selectedPsForRegistration || undefined)}
          />
        )}

        {currentPath === '/register-success' && latestCompletedRegistration && (
          <RegisterSuccessPage
            registration={latestCompletedRegistration}
            onNavigate={navigate}
          />
        )}

        {currentPath === '/team-formation' && (
          <TeamFormationPage
            posts={teamPosts}
            onAddNewPost={handleAddTeamPost}
            onNavigate={navigate}
          />
        )}

        {currentPath === '/announcements' && (
          <AnnouncementsPage
            announcements={announcements}
          />
        )}

        {currentPath === '/gallery' && (
          <GalleryPage
            pastWinners={pastWinners}
          />
        )}

        {currentPath === '/my-team' && (
          <MyTeamPage
            registrations={registrations}
            problemStatements={problemStatements}
            onOpenAIEvaluator={(ps) => handleOpenAIEvaluator(ps)}
            onUpdateRegistration={handleUpdateRegistration}
          />
        )}

        {currentPath === '/admin' && (
          <AdminPage
            registrations={registrations}
            onUpdateRegistration={handleUpdateRegistration}
            onDeleteRegistration={handleDeleteRegistration}
            onAddAnnouncement={handleAddAnnouncement}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={navigate} />

      {/* AI Idea Reviewer Modal */}
      <AIIdeaReviewerModal
        isOpen={isAIEvaluatorOpen}
        onClose={() => setIsAIEvaluatorOpen(false)}
        initialProblem={selectedPsForRegistration || undefined}
        onUseIdea={handleUseRefinedIdeaInRegistration}
      />

      {/* Problem Statement Detail Modal */}
      <ProblemStatementDetailModal
        problem={detailModalProblem}
        onClose={() => setDetailModalProblem(null)}
        isBookmarked={detailModalProblem ? bookmarkedIds.includes(detailModalProblem.id) : false}
        onToggleBookmark={handleToggleBookmark}
        onSelectForRegistration={handleSelectPSForRegistration}
        onEvaluateWithAI={(ps) => handleOpenAIEvaluator(ps)}
      />

      {/* Floating AI Advisor Chat Drawer */}
      <AIAdvisorChatDrawer
        isOpen={isAdvisorChatOpen}
        onClose={() => setIsAdvisorChatOpen(false)}
      />

      {/* Floating Trigger Button for AI Advisor on bottom right */}
      {!isAdvisorChatOpen && (
        <button
          onClick={() => setIsAdvisorChatOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-slate-950 font-black text-xs shadow-2xl hover:scale-105 active:scale-95 transition-all border border-emerald-400/40"
          title="Ask AI Rules Advisor"
        >
          <span className="text-base">🤖</span>
          <span className="hidden sm:inline">SIH Rules Advisor</span>
          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
        </button>
      )}

    </div>
  );
}
