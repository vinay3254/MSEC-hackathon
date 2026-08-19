import { ProblemStatement, TeamRegistration, Announcement, TeamFinderPost, PastWinner } from '../types';
import { 
  INITIAL_PROBLEM_STATEMENTS, 
  INITIAL_ANNOUNCEMENTS, 
  INITIAL_TEAM_FINDER_POSTS, 
  INITIAL_SAMPLE_REGISTRATIONS, 
  PAST_WINNERS 
} from './mockData';

const PS_STORAGE_KEY = 'sih2026_problem_statements_v1';
const REGISTRATIONS_STORAGE_KEY = 'sih2026_registrations_v1';
const DRAFT_REG_KEY = 'sih2026_registration_draft_v1';
const ANNOUNCEMENTS_KEY = 'sih2026_announcements_v1';
const TEAM_POSTS_KEY = 'sih2026_team_posts_v1';
const CURRENT_TEAM_KEY = 'sih2026_current_team_id_v1';
const BOOKMARKS_KEY = 'sih2026_bookmarked_ps_v1';
const PAST_WINNERS_KEY = 'sih2026_past_winners_v1';

// Problem Statements
export function getStoredProblemStatements(): ProblemStatement[] {
  try {
    const raw = localStorage.getItem(PS_STORAGE_KEY);
    const bookmarks = getBookmarkedPsIds();
    let data: ProblemStatement[] = raw ? JSON.parse(raw) : INITIAL_PROBLEM_STATEMENTS;
    return data.map(ps => ({
      ...ps,
      isBookmarked: bookmarks.includes(ps.id)
    }));
  } catch (e) {
    return INITIAL_PROBLEM_STATEMENTS;
  }
}

export const getProblemStatements = getStoredProblemStatements;

export function saveStoredProblemStatements(data: ProblemStatement[]) {
  localStorage.setItem(PS_STORAGE_KEY, JSON.stringify(data));
}

export function getBookmarkedPsIds(): string[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export const getBookmarks = getBookmarkedPsIds;

export function togglePsBookmark(id: string): string[] {
  const current = getBookmarkedPsIds();
  const next = current.includes(id) ? current.filter(x => x !== id) : [...current, id];
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
  return next;
}

export const toggleBookmark = togglePsBookmark;

// Registrations
export function getStoredRegistrations(): TeamRegistration[] {
  try {
    const raw = localStorage.getItem(REGISTRATIONS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_REGISTRATIONS));
      return INITIAL_SAMPLE_REGISTRATIONS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_SAMPLE_REGISTRATIONS;
  }
}

export const getRegistrations = getStoredRegistrations;

export function saveRegistration(reg: TeamRegistration): TeamRegistration[] {
  const current = getStoredRegistrations();
  const existingIdx = current.findIndex(r => r.id === reg.id || r.teamId === reg.teamId);
  let updated: TeamRegistration[];
  if (existingIdx >= 0) {
    updated = [...current];
    updated[existingIdx] = reg;
  } else {
    updated = [reg, ...current];
  }
  localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(updated));
  setCurrentTeamId(reg.teamId);
  return updated;
}

export function deleteRegistration(id: string): TeamRegistration[] {
  const current = getStoredRegistrations();
  const updated = current.filter(r => r.id !== id && r.teamId !== id);
  localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function updateRegistrationStatus(teamId: string, status: TeamRegistration['status'], score?: number, feedback?: string): TeamRegistration[] {
  const current = getStoredRegistrations();
  const updated = current.map(r => {
    if (r.teamId === teamId) {
      return {
        ...r,
        status,
        score: score !== undefined ? score : r.score,
        reviewerFeedback: feedback !== undefined ? feedback : r.reviewerFeedback
      };
    }
    return r;
  });
  localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

// Registration Draft
export function getRegistrationDraft(): Partial<TeamRegistration> | null {
  try {
    const raw = localStorage.getItem(DRAFT_REG_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveRegistrationDraft(draft: Partial<TeamRegistration>) {
  localStorage.setItem(DRAFT_REG_KEY, JSON.stringify(draft));
}

export function clearRegistrationDraft() {
  localStorage.removeItem(DRAFT_REG_KEY);
}

// Current Team Session
export function getCurrentTeamId(): string | null {
  try {
    return localStorage.getItem(CURRENT_TEAM_KEY) || 'SIH2026-SW-4891';
  } catch {
    return 'SIH2026-SW-4891';
  }
}

export function setCurrentTeamId(teamId: string) {
  localStorage.setItem(CURRENT_TEAM_KEY, teamId);
}

// Announcements
export function getStoredAnnouncements(): Announcement[] {
  try {
    const raw = localStorage.getItem(ANNOUNCEMENTS_KEY);
    if (!raw) {
      localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(INITIAL_ANNOUNCEMENTS));
      return INITIAL_ANNOUNCEMENTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_ANNOUNCEMENTS;
  }
}

export const getAnnouncements = getStoredAnnouncements;

export function addAnnouncement(ann: Announcement): Announcement[] {
  const current = getStoredAnnouncements();
  const updated = [ann, ...current];
  localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(updated));
  return updated;
}

// Team Finder Posts
export function getStoredTeamPosts(): TeamFinderPost[] {
  try {
    const raw = localStorage.getItem(TEAM_POSTS_KEY);
    if (!raw) {
      localStorage.setItem(TEAM_POSTS_KEY, JSON.stringify(INITIAL_TEAM_FINDER_POSTS));
      return INITIAL_TEAM_FINDER_POSTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_TEAM_FINDER_POSTS;
  }
}

export const getTeamPosts = getStoredTeamPosts;

export function addTeamPost(post: TeamFinderPost): TeamFinderPost[] {
  const current = getStoredTeamPosts();
  const updated = [post, ...current];
  localStorage.setItem(TEAM_POSTS_KEY, JSON.stringify(updated));
  return updated;
}

// Past Winners
export function getStoredPastWinners(): PastWinner[] {
  try {
    const raw = localStorage.getItem(PAST_WINNERS_KEY);
    if (!raw) {
      localStorage.setItem(PAST_WINNERS_KEY, JSON.stringify(PAST_WINNERS));
      return PAST_WINNERS;
    }
    return JSON.parse(raw);
  } catch {
    return PAST_WINNERS;
  }
}

export const getPastWinners = getStoredPastWinners;
