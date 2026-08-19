export type EditionCategory = 'Software' | 'Hardware';

export type Gender = 'Male' | 'Female' | 'Other';

export type TeamRole =
  | 'Team Leader'
  | 'Full Stack Developer'
  | 'AI / ML Engineer'
  | 'Embedded / IoT Engineer'
  | 'UI / UX Designer'
  | 'Backend Architect'
  | 'Mobile App Developer'
  | 'Hardware Specialist';

export interface ProblemStatement {
  id: string;
  sihCode: string;
  title: string;
  organization: string;
  ministry: string;
  domain: string;
  category: EditionCategory;
  description: string;
  expectedOutput: string;
  datasetOrReference?: string;
  complexity: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
  submittedCount: number;
  prizeAmount: string;
  isBookmarked?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  gender: Gender;
  collegeRoll: string;
  role: TeamRole;
  academicYear: '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | 'Postgraduate';
  githubUrl?: string;
  linkedinUrl?: string;
}

export interface Mentor {
  name: string;
  email: string;
  phone: string;
  designation: string;
  type: 'Faculty / Academic' | 'Industry Expert';
  organization: string;
}

export type RegistrationStatus =
  | 'Submitted'
  | 'UnderReview'
  | 'InternalCollegeNominated'
  | 'Shortlisted'
  | 'NodalCenterAllotted'
  | 'Winner'
  | 'Rejected'
  | 'College Internal Scrutiny'
  | 'Shortlisted for Grand Finale'
  | 'Under Evaluation'
  | 'Action Required'
  | 'Completed';

export type SubmissionStatus = RegistrationStatus;

export interface TeamRegistration {
  id: string;
  teamId: string; // e.g. SIH2026-SW-1082
  teamName: string;
  collegeName: string;
  collegeAicteCode: string;
  state: string;
  category: EditionCategory;
  problemStatementId: string;
  problemStatementTitle: string;
  ministry: string;
  members: TeamMember[];
  mentors: Mentor[];
  ideaTitle: string;
  ideaSummary: string;
  techStack: string;
  hardwareComponents?: string;
  pptFileName?: string;
  pptFileUrl?: string;
  status: RegistrationStatus;
  submissionDate: string;
  score?: number;
  reviewerFeedback?: string;
  assignedNodalCenter?: string;
  nodalCenter?: string;
}

export interface Announcement {
  id: string;
  title: string;
  category: 'Important' | 'Evaluation' | 'Nodal Center' | 'Schedule' | 'Webinar' | 'Guidelines' | 'Results';
  date: string;
  content: string;
  isPinned?: boolean;
  author?: string;
  linkText?: string;
  actionLabel?: string;
  actionLink?: string;
}

export interface TeamFinderPost {
  id: string;
  authorName: string;
  authorEmail: string;
  college: string;
  state: string;
  role: TeamRole;
  gender: Gender;
  skills: string[];
  lookingFor: string;
  bio: string;
  contactTelegramOrPhone: string;
  postType: 'Student Looking for Team' | 'Team Looking for Members';
  currentTeamName?: string;
  targetDomain?: string;
  createdAt: string;
}

export interface PastWinner {
  id: string;
  year: string;
  teamName: string;
  college: string;
  problemStatement: string;
  ministry: string;
  category: EditionCategory;
  prize: string;
  solutionOverview: string;
  impactMetrics: string;
  keyTech: string[];
}

export interface IdeaEvaluationResult {
  overallScore: number;
  noveltyScore: number;
  feasibilityScore: number;
  impactScore: number;
  techStackScore: number;
  verdict: string;
  strengths: string[];
  improvementAreas: string[];
  sihTip: string;
  suggestedArchitecture: string;
  keyQuestionsEvaluatorsWillAsk: string[];
}
