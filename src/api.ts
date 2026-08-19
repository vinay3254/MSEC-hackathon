import { ProblemStatement, TeamRegistration, Announcement, TeamFinderPost, IdeaEvaluationResult } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8088';

export async function fetchHealth() {
  const res = await fetch(`${API_BASE}/api/health`);
  return res.json();
}

export async function fetchProblemStatements(filters?: {
  category?: string;
  domain?: string;
  complexity?: string;
  search?: string;
}): Promise<ProblemStatement[]> {
  const params = new URLSearchParams();
  if (filters?.category) params.append('category', filters.category);
  if (filters?.domain) params.append('domain', filters.domain);
  if (filters?.complexity) params.append('complexity', filters.complexity);
  if (filters?.search) params.append('search', filters.search);

  const res = await fetch(`${API_BASE}/api/problem-statements?${params.toString()}`);
  const json = await res.json();
  return json.problems || [];
}

export async function fetchAnnouncements(): Promise<Announcement[]> {
  const res = await fetch(`${API_BASE}/api/announcements`);
  const json = await res.json();
  return json.announcements || [];
}

export async function fetchTeamPosts(filters?: {
  role?: string;
  domain?: string;
  postType?: string;
  search?: string;
}): Promise<TeamFinderPost[]> {
  const params = new URLSearchParams();
  if (filters?.role) params.append('role', filters.role);
  if (filters?.domain) params.append('domain', filters.domain);
  if (filters?.postType) params.append('postType', filters.postType);
  if (filters?.search) params.append('search', filters.search);

  const res = await fetch(`${API_BASE}/api/team-formation?${params.toString()}`);
  const json = await res.json();
  return json.posts || [];
}

export async function createTeamPost(payload: Partial<TeamFinderPost>): Promise<{ success: boolean; post?: TeamFinderPost; error?: string }> {
  const res = await fetch(`${API_BASE}/api/team-formation`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function registerTeam(payload: Partial<TeamRegistration>): Promise<{
  success: boolean;
  teamId?: string;
  registration?: TeamRegistration;
  error?: string;
  details?: string[];
}> {
  const res = await fetch(`${API_BASE}/api/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function getRegistration(teamId: string): Promise<{ success: boolean; registration?: TeamRegistration; error?: string }> {
  const res = await fetch(`${API_BASE}/api/register/${encodeURIComponent(teamId)}`);
  return res.json();
}

export async function updateRegistration(
  teamId: string,
  payload: Partial<TeamRegistration>
): Promise<{ success: boolean; registration?: TeamRegistration; error?: string }> {
  const res = await fetch(`${API_BASE}/api/register/${encodeURIComponent(teamId)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function uploadFile(file: File): Promise<{ success: boolean; url?: string; fileName?: string; error?: string }> {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch(`${API_BASE}/api/upload`, {
    method: 'POST',
    body: formData,
  });
  return res.json();
}

export async function analyzeIdea(payload: {
  problemId?: string;
  problemTitle?: string;
  ministry?: string;
  category?: string;
  ideaTitle: string;
  ideaDescription: string;
  techStack: string;
  noveltyAspect?: string;
  hardwareDetails?: string;
}): Promise<{ success: boolean; evaluation?: IdeaEvaluationResult; error?: string }> {
  const res = await fetch(`${API_BASE}/api/analyze-idea`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function advisorChat(messages: Array<{ role: string; content: string }>): Promise<{ reply: string }> {
  const res = await fetch(`${API_BASE}/api/advisor-chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  });
  return res.json();
}

export async function adminLogin(password: string, email?: string): Promise<{ success: boolean; token?: string; error?: string }> {
  const res = await fetch(`${API_BASE}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password, email }),
  });
  return res.json();
}

export async function adminGetRegistrations(token: string): Promise<{ success: boolean; registrations?: TeamRegistration[]; error?: string }> {
  const res = await fetch(`${API_BASE}/api/admin/registrations`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function adminUpdateStatus(
  token: string,
  id: string,
  payload: { status: string; assignedNodalCenter?: string; score?: number; reviewerFeedback?: string }
): Promise<{ success: boolean; registration?: TeamRegistration; error?: string }> {
  const res = await fetch(`${API_BASE}/api/admin/registrations/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function adminCreateAnnouncement(
  token: string,
  payload: { title: string; category: string; content: string; isPinned?: boolean; actionLabel?: string; actionLink?: string }
): Promise<{ success: boolean; announcement?: Announcement; error?: string }> {
  const res = await fetch(`${API_BASE}/api/admin/announcements`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export function getAdminExportUrl(token: string): string {
  return `${API_BASE}/api/admin/export`;
}
