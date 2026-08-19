use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub enum EditionCategory {
    Software,
    Hardware,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub enum Gender {
    Male,
    Female,
    Other,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TeamMember {
    pub id: String,
    pub name: String,
    pub email: String,
    pub phone: String,
    pub gender: Gender,
    #[serde(rename = "collegeRoll")]
    pub college_roll: String,
    pub role: String,
    #[serde(rename = "academicYear")]
    pub academic_year: String,
    #[serde(rename = "githubUrl", skip_serializing_if = "Option::is_none")]
    pub github_url: Option<String>,
    #[serde(rename = "linkedinUrl", skip_serializing_if = "Option::is_none")]
    pub linkedin_url: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Mentor {
    pub name: String,
    pub email: String,
    pub phone: String,
    pub designation: String,
    #[serde(rename = "type")]
    pub mentor_type: String,
    pub organization: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TeamRegistration {
    pub id: String,
    #[serde(rename = "teamId")]
    pub team_id: String,
    #[serde(rename = "teamName")]
    pub team_name: String,
    #[serde(rename = "collegeName")]
    pub college_name: String,
    #[serde(rename = "collegeAicteCode")]
    pub college_aicte_code: String,
    pub state: String,
    pub category: EditionCategory,
    #[serde(rename = "problemStatementId")]
    pub problem_statement_id: String,
    #[serde(rename = "problemStatementTitle")]
    pub problem_statement_title: String,
    pub ministry: String,
    pub members: Vec<TeamMember>,
    pub mentors: Vec<Mentor>,
    #[serde(rename = "ideaTitle")]
    pub idea_title: String,
    #[serde(rename = "ideaSummary")]
    pub idea_summary: String,
    #[serde(rename = "techStack")]
    pub tech_stack: String,
    #[serde(rename = "hardwareComponents", skip_serializing_if = "Option::is_none")]
    pub hardware_components: Option<String>,
    #[serde(rename = "pptFileName", skip_serializing_if = "Option::is_none")]
    pub ppt_file_name: Option<String>,
    #[serde(rename = "pptFileUrl", skip_serializing_if = "Option::is_none")]
    pub ppt_file_url: Option<String>,
    pub status: String,
    #[serde(rename = "submissionDate")]
    pub submission_date: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub score: Option<u32>,
    #[serde(rename = "reviewerFeedback", skip_serializing_if = "Option::is_none")]
    pub reviewer_feedback: Option<String>,
    #[serde(
        rename = "assignedNodalCenter",
        skip_serializing_if = "Option::is_none"
    )]
    pub assigned_nodal_center: Option<String>,
    #[serde(rename = "nodalCenter", skip_serializing_if = "Option::is_none")]
    pub nodal_center: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ProblemStatement {
    pub id: String,
    #[serde(rename = "sihCode")]
    pub sih_code: String,
    pub title: String,
    pub organization: String,
    pub ministry: String,
    pub domain: String,
    pub category: EditionCategory,
    pub complexity: String,
    pub description: String,
    #[serde(rename = "expectedOutput")]
    pub expected_output: String,
    #[serde(rename = "datasetOrReference", skip_serializing_if = "Option::is_none")]
    pub dataset_or_reference: Option<String>,
    pub tags: Vec<String>,
    #[serde(rename = "submittedCount")]
    pub submitted_count: u32,
    #[serde(rename = "prizeAmount")]
    pub prize_amount: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Announcement {
    pub id: String,
    pub title: String,
    pub category: String,
    pub date: String,
    pub content: String,
    #[serde(rename = "isPinned", skip_serializing_if = "Option::is_none")]
    pub is_pinned: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub author: Option<String>,
    #[serde(rename = "linkText", skip_serializing_if = "Option::is_none")]
    pub link_text: Option<String>,
    #[serde(rename = "actionLabel", skip_serializing_if = "Option::is_none")]
    pub action_label: Option<String>,
    #[serde(rename = "actionLink", skip_serializing_if = "Option::is_none")]
    pub action_link: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TeamFinderPost {
    pub id: String,
    #[serde(rename = "authorName")]
    pub author_name: String,
    #[serde(rename = "authorEmail")]
    pub author_email: String,
    pub college: String,
    pub state: String,
    pub role: String,
    pub gender: Gender,
    pub skills: Vec<String>,
    #[serde(rename = "lookingFor")]
    pub looking_for: String,
    pub bio: String,
    #[serde(rename = "contactTelegramOrPhone")]
    pub contact_telegram_or_phone: String,
    #[serde(rename = "postType")]
    pub post_type: String,
    #[serde(rename = "currentTeamName", skip_serializing_if = "Option::is_none")]
    pub current_team_name: Option<String>,
    #[serde(rename = "targetDomain", skip_serializing_if = "Option::is_none")]
    pub target_domain: Option<String>,
    #[serde(rename = "createdAt")]
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RegistrationRequest {
    #[serde(rename = "teamName")]
    pub team_name: String,
    #[serde(rename = "collegeName")]
    pub college_name: String,
    #[serde(rename = "collegeAicteCode")]
    pub college_aicte_code: String,
    pub state: String,
    pub category: EditionCategory,
    #[serde(rename = "problemStatementId")]
    pub problem_statement_id: String,
    #[serde(rename = "problemStatementTitle")]
    pub problem_statement_title: String,
    pub ministry: String,
    pub members: Vec<TeamMember>,
    pub mentors: Vec<Mentor>,
    #[serde(rename = "ideaTitle")]
    pub idea_title: String,
    #[serde(rename = "ideaSummary")]
    pub idea_summary: String,
    #[serde(rename = "techStack")]
    pub tech_stack: String,
    #[serde(rename = "hardwareComponents")]
    pub hardware_components: Option<String>,
    #[serde(rename = "pptFileName")]
    pub ppt_file_name: Option<String>,
    #[serde(rename = "pptFileUrl")]
    pub ppt_file_url: Option<String>,
}

impl RegistrationRequest {
    pub fn validate_sih_rules(&self) -> Result<(), Vec<String>> {
        let mut errors = Vec::new();

        if self.team_name.trim().is_empty() {
            errors.push("Team name is required.".to_string());
        }
        if self.college_name.trim().is_empty() {
            errors.push("College name is required.".to_string());
        }
        if self.idea_title.trim().is_empty() {
            errors.push("Idea title is required.".to_string());
        }
        if self.idea_summary.trim().is_empty() {
            errors.push("Idea summary / problem solution is required.".to_string());
        }

        // SIH Rule 1: Exactly 6 student members
        if self.members.len() != 6 {
            errors.push(format!(
                "SIH 2026 rule violation: Exactly 6 student team members are mandatory (provided: {}).",
                self.members.len()
            ));
        }

        // SIH Rule 2: At least 1 female team member
        let female_count = self
            .members
            .iter()
            .filter(|m| m.gender == Gender::Female)
            .count();
        if female_count == 0 {
            errors.push("SIH 2026 diversity rule violation: At least 1 female team member is strictly mandatory.".to_string());
        }

        // SIH Rule 3: Max 2 mentors
        if self.mentors.len() > 2 {
            errors.push(
                "SIH 2026 rule violation: Maximum of 2 mentors permitted (1 faculty + 1 industry)."
                    .to_string(),
            );
        }

        // SIH Rule 4: Unique emails & college rolls among members
        let mut emails = std::collections::HashSet::new();
        let mut rolls = std::collections::HashSet::new();
        for (i, m) in self.members.iter().enumerate() {
            if m.name.trim().is_empty() {
                errors.push(format!("Member #{}: Name is required.", i + 1));
            }
            if m.email.trim().is_empty() || !m.email.contains('@') {
                errors.push(format!("Member #{}: Valid email is required.", i + 1));
            } else if !emails.insert(m.email.to_lowercase()) {
                errors.push(format!("Duplicate email found: {}", m.email));
            }

            if m.college_roll.trim().is_empty() {
                errors.push(format!(
                    "Member #{}: College roll / student ID is required.",
                    i + 1
                ));
            } else if !rolls.insert(m.college_roll.to_lowercase()) {
                errors.push(format!("Duplicate college roll found: {}", m.college_roll));
            }
        }

        if errors.is_empty() {
            Ok(())
        } else {
            Err(errors)
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RegistrationUpdateRequest {
    #[serde(rename = "teamName", skip_serializing_if = "Option::is_none")]
    pub team_name: Option<String>,
    #[serde(rename = "ideaTitle", skip_serializing_if = "Option::is_none")]
    pub idea_title: Option<String>,
    #[serde(rename = "ideaSummary", skip_serializing_if = "Option::is_none")]
    pub idea_summary: Option<String>,
    #[serde(rename = "techStack", skip_serializing_if = "Option::is_none")]
    pub tech_stack: Option<String>,
    #[serde(rename = "hardwareComponents", skip_serializing_if = "Option::is_none")]
    pub hardware_components: Option<String>,
    #[serde(rename = "pptFileName", skip_serializing_if = "Option::is_none")]
    pub ppt_file_name: Option<String>,
    #[serde(rename = "pptFileUrl", skip_serializing_if = "Option::is_none")]
    pub ppt_file_url: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub members: Option<Vec<TeamMember>>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub mentors: Option<Vec<Mentor>>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AnnouncementCreateRequest {
    pub title: String,
    pub category: String,
    pub content: String,
    #[serde(rename = "isPinned", default)]
    pub is_pinned: bool,
    pub author: Option<String>,
    #[serde(rename = "actionLabel")]
    pub action_label: Option<String>,
    #[serde(rename = "actionLink")]
    pub action_link: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TeamFinderCreateRequest {
    #[serde(rename = "authorName")]
    pub author_name: String,
    #[serde(rename = "authorEmail")]
    pub author_email: String,
    pub college: String,
    pub state: String,
    pub role: String,
    pub gender: Gender,
    pub skills: Vec<String>,
    #[serde(rename = "lookingFor")]
    pub looking_for: String,
    pub bio: String,
    #[serde(rename = "contactTelegramOrPhone")]
    pub contact_telegram_or_phone: String,
    #[serde(rename = "postType")]
    pub post_type: String,
    #[serde(rename = "currentTeamName")]
    pub current_team_name: Option<String>,
    #[serde(rename = "targetDomain")]
    pub target_domain: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StatusUpdateRequest {
    pub status: String,
    #[serde(rename = "assignedNodalCenter")]
    pub assigned_nodal_center: Option<String>,
    pub score: Option<u32>,
    #[serde(rename = "reviewerFeedback")]
    pub reviewer_feedback: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LoginRequest {
    pub password: String,
    pub email: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LoginResponse {
    pub token: String,
    pub expires_in: usize,
    pub role: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AdminClaims {
    pub sub: String,
    pub role: String,
    pub exp: usize,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct IdeaEvaluationRequest {
    #[serde(rename = "problemId")]
    pub problem_id: Option<String>,
    #[serde(rename = "problemTitle")]
    pub problem_title: Option<String>,
    pub ministry: Option<String>,
    pub category: Option<String>,
    #[serde(rename = "ideaTitle")]
    pub idea_title: String,
    #[serde(rename = "ideaDescription")]
    pub idea_description: String,
    #[serde(rename = "techStack")]
    pub tech_stack: String,
    #[serde(rename = "noveltyAspect")]
    pub novelty_aspect: Option<String>,
    #[serde(rename = "hardwareDetails")]
    pub hardware_details: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct IdeaEvaluationResult {
    #[serde(rename = "overallScore")]
    pub overall_score: u32,
    #[serde(rename = "noveltyScore")]
    pub novelty_score: u32,
    #[serde(rename = "feasibilityScore")]
    pub feasibility_score: u32,
    #[serde(rename = "impactScore")]
    pub impact_score: u32,
    #[serde(rename = "techStackScore")]
    pub tech_stack_score: u32,
    pub verdict: String,
    pub strengths: Vec<String>,
    #[serde(rename = "improvementAreas")]
    pub improvement_areas: Vec<String>,
    #[serde(rename = "sihTip")]
    pub sih_tip: String,
    #[serde(rename = "suggestedArchitecture")]
    pub suggested_architecture: String,
    #[serde(rename = "keyQuestionsEvaluatorsWillAsk")]
    pub key_questions_evaluators_will_ask: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ChatMessage {
    pub role: String,
    pub content: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AdvisorChatRequest {
    pub messages: Vec<ChatMessage>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AdvisorChatResponse {
    pub reply: String,
}
