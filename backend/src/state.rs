use crate::config::Config;
use crate::errors::AppError;
use crate::models::*;
use rand::Rng;
use std::sync::Arc;
use tokio::sync::RwLock;

#[derive(Clone)]
pub struct AppState {
    pub config: Config,
    pub pool: Option<sqlx::PgPool>,
    pub registrations: Arc<RwLock<Vec<TeamRegistration>>>,
    pub problem_statements: Arc<RwLock<Vec<ProblemStatement>>>,
    pub announcements: Arc<RwLock<Vec<Announcement>>>,
    pub team_finder_posts: Arc<RwLock<Vec<TeamFinderPost>>>,
}

impl AppState {
    pub fn new(config: Config) -> Self {
        Self::with_pool(config, None)
    }

    pub fn with_pool(config: Config, pool: Option<sqlx::PgPool>) -> Self {
        let (ps, ann, reg, tf) = Self::get_initial_data();

        Self {
            config,
            pool,
            registrations: Arc::new(RwLock::new(reg)),
            problem_statements: Arc::new(RwLock::new(ps)),
            announcements: Arc::new(RwLock::new(ann)),
            team_finder_posts: Arc::new(RwLock::new(tf)),
        }
    }

    pub fn generate_team_id(&self, category: &EditionCategory) -> String {
        let prefix = match category {
            EditionCategory::Software => "SW",
            EditionCategory::Hardware => "HW",
        };
        let mut rng = rand::thread_rng();
        let num: u32 = rng.gen_range(1000..9999);
        format!("SIH2026-{}-{}", prefix, num)
    }

    fn get_initial_data() -> (
        Vec<ProblemStatement>,
        Vec<Announcement>,
        Vec<TeamRegistration>,
        Vec<TeamFinderPost>,
    ) {
        let ps = vec![
            ProblemStatement {
                id: "SIH-1542".to_string(),
                sih_code: "SIH-1542".to_string(),
                title: "AI-Powered Automated Railway Track Crack & Obstacle Detection with Drone Integration".to_string(),
                organization: "Ministry of Railways (Indian Railways)".to_string(),
                ministry: "Ministry of Railways".to_string(),
                domain: "Transportation & Logistics".to_string(),
                category: EditionCategory::Hardware,
                complexity: "Hard".to_string(),
                description: "Develop an edge-computed autonomous aerial and rail-mounted robotic vision system that identifies minute cracks, missing fasteners, rail-joint anomalies, and foreign obstructions in real-time, operating in diverse Indian weather conditions.".to_string(),
                expected_output: "A working hardware prototype with LiDAR/RGB fusion cameras, edge-inference compute module (Jetson/Coral), alerting dashboard with geo-tagged alerts and integration to Indian Railways safety center API.".to_string(),
                dataset_or_reference: Some("IRCTC Track Inspection Standard operating guidelines + open rail dataset".to_string()),
                tags: vec!["Edge AI".to_string(), "Computer Vision".to_string(), "Robotics".to_string(), "LiDAR".to_string(), "Embedded Systems".to_string()],
                submitted_count: 42,
                prize_amount: "₹1,00,000".to_string(),
            },
            ProblemStatement {
                id: "SIH-1543".to_string(),
                sih_code: "SIH-1543".to_string(),
                title: "Dynamic Satellite Imagery Analysis for Crop Yield Estimation & Crop Disease Outbreak Forecast".to_string(),
                organization: "Indian Space Research Organisation (ISRO)".to_string(),
                ministry: "Department of Space".to_string(),
                domain: "Agriculture & Rural Development".to_string(),
                category: EditionCategory::Software,
                complexity: "Medium".to_string(),
                description: "Build an automated multi-spectral GIS platform utilizing MOSDAC/Bhuvan satellite data to classify crop health, estimate seasonal yield across Indian districts, and forecast pest or blight outbreaks using historical climate models.".to_string(),
                expected_output: "Interactive Web Dashboard + Farmer-facing multilingual mobile app with automated heatmaps, prescription advisory, and district level yield prediction charts.".to_string(),
                dataset_or_reference: Some("Bhuvan ISRO Open Satellite Feeds & ICAR Crop Disease Repository".to_string()),
                tags: vec!["Satellite GIS".to_string(), "Deep Learning".to_string(), "PyTorch".to_string(), "Multilingual".to_string(), "Climate AI".to_string()],
                submitted_count: 78,
                prize_amount: "₹1,00,000".to_string(),
            },
            ProblemStatement {
                id: "SIH-1544".to_string(),
                sih_code: "SIH-1544".to_string(),
                title: "Decentralized Academic Credential Verification & Anti-Fake Degree Detection on India Chain".to_string(),
                organization: "All India Council for Technical Education (AICTE)".to_string(),
                ministry: "Ministry of Education".to_string(),
                domain: "Smart Education".to_string(),
                category: EditionCategory::Software,
                complexity: "Medium".to_string(),
                description: "Implement a zero-knowledge verifiable credential system for university degrees and marksheets compliant with DigiLocker and National Academic Depository (NAD), enabling instant employer verification without exposing private student records.".to_string(),
                expected_output: "Full-stack verifiable blockchain credential issuer portal for universities, student wallet PWA, and instant 1-second QR/cryptographic verification widget for hiring agencies.".to_string(),
                dataset_or_reference: Some("NAD API specs & W3C Verifiable Credentials standard".to_string()),
                tags: vec!["Blockchain".to_string(), "Zero-Knowledge Proofs".to_string(), "Smart Contracts".to_string(), "DigiLocker".to_string(), "TypeScript".to_string()],
                submitted_count: 65,
                prize_amount: "₹1,00,000".to_string(),
            },
            ProblemStatement {
                id: "SIH-1545".to_string(),
                sih_code: "SIH-1545".to_string(),
                title: "Smart IoT-Enabled Solar Microgrid Energy Trading & Load Balancing for Remote Villages".to_string(),
                organization: "Ministry of Power / REC Limited".to_string(),
                ministry: "Ministry of Power".to_string(),
                domain: "Clean & Green Technology".to_string(),
                category: EditionCategory::Hardware,
                complexity: "Hard".to_string(),
                description: "Design a bi-directional smart energy meter and automated microgrid controller that allows rural households with rooftop solar panels to peer-to-peer trade excess units and automatically balances battery storage to prevent blackout surges.".to_string(),
                expected_output: "Hardware IoT energy meter unit with ESP32/STM32 + LoRaWAN module, cloud telemetry hub, and automated micro-settlement ledger interface.".to_string(),
                dataset_or_reference: Some("National Solar Mission Grid Protocol Standards".to_string()),
                tags: vec!["IoT".to_string(), "Solar Power".to_string(), "P2P Trading".to_string(), "LoRaWAN".to_string(), "Firmware".to_string(), "Green Tech".to_string()],
                submitted_count: 31,
                prize_amount: "₹1,00,000".to_string(),
            },
        ];

        // Seed Announcements
        let ann = vec![
            Announcement {
                id: "ann-1".to_string(),
                title: "SIH 2026 Problem Statements Released — Submission Window Now Open!".to_string(),
                category: "Important".to_string(),
                date: "August 18, 2026".to_string(),
                content: "The Ministry of Education’s Innovation Cell and AICTE have officially released 250+ problem statements across 18 sectors. College Internal Hackathons must be conducted before the deadline to nominate top 30 teams (including mandatory junior and female representation).".to_string(),
                is_pinned: Some(true),
                author: Some("AICTE Innovation Cell".to_string()),
                link_text: None,
                action_label: Some("View Problem Statements".to_string()),
                action_link: Some("/dashboard".to_string()),
            },
            Announcement {
                id: "ann-2".to_string(),
                title: "Mandatory Rule Reminder: 6 Members & At Least 1 Female Student per Team".to_string(),
                category: "Evaluation".to_string(),
                date: "August 15, 2026".to_string(),
                content: "Teams are reminded that as per official SIH guidelines, every participating team must comprise exactly 6 students with at least one female team member. Nominations failing this criterion will be automatically rejected during AICTE scrutiny.".to_string(),
                is_pinned: Some(true),
                author: Some("SIH Organizing Committee".to_string()),
                link_text: None,
                action_label: Some("Check Team Guidelines".to_string()),
                action_link: Some("/register".to_string()),
            },
        ];

        // Seed Sample Registration
        let reg = vec![
            TeamRegistration {
                id: "reg-101".to_string(),
                team_id: "SIH2026-SW-4891".to_string(),
                team_name: "SatyaKavach".to_string(),
                college_name: "National Institute of Technology, Karnataka (NITK Surathkal)".to_string(),
                college_aicte_code: "1-42981044".to_string(),
                state: "Karnataka".to_string(),
                category: EditionCategory::Software,
                problem_statement_id: "SIH-1544".to_string(),
                problem_statement_title: "Decentralized Academic Credential Verification & Anti-Fake Degree Detection on India Chain".to_string(),
                ministry: "Ministry of Education".to_string(),
                submission_date: "2026-08-18".to_string(),
                status: "Shortlisted for Grand Finale".to_string(),
                score: Some(94),
                reviewer_feedback: Some("Outstanding architecture utilizing zero-knowledge proofs with DigiLocker compatibility.".to_string()),
                assigned_nodal_center: Some("Nodal Center 14: IIT Hyderabad".to_string()),
                nodal_center: Some("IIT Hyderabad".to_string()),
                idea_title: "VeriTrust: Self-Sovereign Academic Credentials on Polygon PoS".to_string(),
                idea_summary: "A turnkey platform for Indian state universities to issue tamper-proof verifiable degrees.".to_string(),
                tech_stack: "React 19, TypeScript, Solidity, Express, IPFS, Tailwind CSS".to_string(),
                hardware_components: None,
                ppt_file_name: Some("SatyaKavach_SIH2026_Proposal.pdf".to_string()),
                ppt_file_url: Some("/uploads/sample_ppt.pdf".to_string()),
                members: vec![
                    TeamMember {
                        id: "m-1".to_string(),
                        name: "Sneha Kulkarni".to_string(),
                        email: "sneha.k@nitk.edu.in".to_string(),
                        phone: "+91 94812 33490".to_string(),
                        gender: Gender::Female,
                        college_roll: "22CS104".to_string(),
                        role: "Team Leader".to_string(),
                        academic_year: "3rd Year".to_string(),
                        github_url: Some("https://github.com/sneha-kulkarni".to_string()),
                        linkedin_url: Some("https://linkedin.com/in/sneha-k".to_string()),
                    },
                    TeamMember {
                        id: "m-2".to_string(),
                        name: "Arjun Menon".to_string(),
                        email: "arjun.m@nitk.edu.in".to_string(),
                        phone: "+91 94812 33491".to_string(),
                        gender: Gender::Male,
                        college_roll: "22CS108".to_string(),
                        role: "Backend Architect".to_string(),
                        academic_year: "3rd Year".to_string(),
                        github_url: None,
                        linkedin_url: None,
                    },
                    TeamMember {
                        id: "m-3".to_string(),
                        name: "Priyanka Rao".to_string(),
                        email: "priyanka.r@nitk.edu.in".to_string(),
                        phone: "+91 94812 33492".to_string(),
                        gender: Gender::Female,
                        college_roll: "22CS115".to_string(),
                        role: "UI / UX Designer".to_string(),
                        academic_year: "3rd Year".to_string(),
                        github_url: None,
                        linkedin_url: None,
                    },
                    TeamMember {
                        id: "m-4".to_string(),
                        name: "Tanmay Bhat".to_string(),
                        email: "tanmay.b@nitk.edu.in".to_string(),
                        phone: "+91 94812 33493".to_string(),
                        gender: Gender::Male,
                        college_roll: "22CS120".to_string(),
                        role: "Full Stack Developer".to_string(),
                        academic_year: "3rd Year".to_string(),
                        github_url: None,
                        linkedin_url: None,
                    },
                    TeamMember {
                        id: "m-5".to_string(),
                        name: "Karthik Hegde".to_string(),
                        email: "karthik.h@nitk.edu.in".to_string(),
                        phone: "+91 94812 33494".to_string(),
                        gender: Gender::Male,
                        college_roll: "22CS129".to_string(),
                        role: "Mobile App Developer".to_string(),
                        academic_year: "3rd Year".to_string(),
                        github_url: None,
                        linkedin_url: None,
                    },
                    TeamMember {
                        id: "m-6".to_string(),
                        name: "Ananya Prabhu".to_string(),
                        email: "ananya.p@nitk.edu.in".to_string(),
                        phone: "+91 94812 33495".to_string(),
                        gender: Gender::Female,
                        college_roll: "22CS134".to_string(),
                        role: "AI / ML Engineer".to_string(),
                        academic_year: "3rd Year".to_string(),
                        github_url: None,
                        linkedin_url: None,
                    },
                ],
                mentors: vec![
                    Mentor {
                        name: "Dr. Radhakrishna Bhat".to_string(),
                        email: "rbhat@nitk.edu.in".to_string(),
                        phone: "+91 98450 11234".to_string(),
                        designation: "Professor & Head, Dept of CSE".to_string(),
                        mentor_type: "Faculty / Academic".to_string(),
                        organization: "NITK Surathkal".to_string(),
                    }
                ],
            }
        ];

        // Seed Team Finder
        let tf = vec![TeamFinderPost {
            id: "post-1".to_string(),
            author_name: "Aarav Sharma".to_string(),
            author_email: "aarav.sharma@coep.ac.in".to_string(),
            college: "College of Engineering Pune (COEP)".to_string(),
            state: "Maharashtra".to_string(),
            role: "AI / ML Engineer".to_string(),
            gender: Gender::Male,
            skills: vec![
                "PyTorch".to_string(),
                "Computer Vision".to_string(),
                "FastAPI".to_string(),
            ],
            looking_for:
                "Looking to join a Software or Hardware team working on ISRO or Railway statements."
                    .to_string(),
            bio: "3rd Year Computer Engineering student with edge AI experience.".to_string(),
            contact_telegram_or_phone: "@aarav_ml / +91 98231 44512".to_string(),
            post_type: "Student Looking for Team".to_string(),
            current_team_name: None,
            target_domain: Some("Agriculture & Space Tech".to_string()),
            created_at: "2 hours ago".to_string(),
        }];

        (ps, ann, reg, tf)
    }

    pub async fn create_registration(
        &self,
        req: RegistrationRequest,
    ) -> Result<TeamRegistration, AppError> {
        req.validate_sih_rules().map_err(AppError::Validation)?;

        let mut regs = self.registrations.write().await;

        // Check duplicate team name
        if regs
            .iter()
            .any(|r| r.team_name.eq_ignore_ascii_case(&req.team_name))
        {
            return Err(AppError::Conflict(format!(
                "A team with the name '{}' is already registered.",
                req.team_name
            )));
        }

        let team_id = self.generate_team_id(&req.category);
        let id = format!("reg-{}", uuid::Uuid::new_v4());
        let submission_date = chrono::Utc::now().format("%Y-%m-%d").to_string();

        let new_reg = TeamRegistration {
            id,
            team_id: team_id.clone(),
            team_name: req.team_name,
            college_name: req.college_name,
            college_aicte_code: req.college_aicte_code,
            state: req.state,
            category: req.category,
            problem_statement_id: req.problem_statement_id,
            problem_statement_title: req.problem_statement_title,
            ministry: req.ministry,
            members: req.members,
            mentors: req.mentors,
            idea_title: req.idea_title,
            idea_summary: req.idea_summary,
            tech_stack: req.tech_stack,
            hardware_components: req.hardware_components,
            ppt_file_name: req.ppt_file_name,
            ppt_file_url: req.ppt_file_url,
            status: "Submitted".to_string(),
            submission_date,
            score: None,
            reviewer_feedback: None,
            assigned_nodal_center: None,
            nodal_center: None,
        };

        regs.push(new_reg.clone());
        Ok(new_reg)
    }

    pub async fn find_registration_by_team_id(&self, team_id: &str) -> Option<TeamRegistration> {
        let regs = self.registrations.read().await;
        regs.iter()
            .find(|r| r.team_id.eq_ignore_ascii_case(team_id) || r.id.eq_ignore_ascii_case(team_id))
            .cloned()
    }

    pub async fn update_registration(
        &self,
        team_id: &str,
        update: RegistrationUpdateRequest,
    ) -> Result<TeamRegistration, AppError> {
        let mut regs = self.registrations.write().await;
        let index = regs
            .iter()
            .position(|r| {
                r.team_id.eq_ignore_ascii_case(team_id) || r.id.eq_ignore_ascii_case(team_id)
            })
            .ok_or_else(|| {
                AppError::NotFound(format!("Team registration '{}' not found", team_id))
            })?;

        let reg = &mut regs[index];
        if let Some(name) = update.team_name {
            reg.team_name = name;
        }
        if let Some(title) = update.idea_title {
            reg.idea_title = title;
        }
        if let Some(summary) = update.idea_summary {
            reg.idea_summary = summary;
        }
        if let Some(stack) = update.tech_stack {
            reg.tech_stack = stack;
        }
        if let Some(hw) = update.hardware_components {
            reg.hardware_components = Some(hw);
        }
        if let Some(ppt_name) = update.ppt_file_name {
            reg.ppt_file_name = Some(ppt_name);
        }
        if let Some(ppt_url) = update.ppt_file_url {
            reg.ppt_file_url = Some(ppt_url);
        }
        if let Some(members) = update.members {
            reg.members = members;
        }
        if let Some(mentors) = update.mentors {
            reg.mentors = mentors;
        }

        Ok(reg.clone())
    }

    pub async fn generate_csv_export(&self) -> Result<String, AppError> {
        let regs = self.registrations.read().await;
        let mut wtr = csv::WriterBuilder::new().from_writer(vec![]);

        wtr.write_record(&[
            "Team ID",
            "Team Name",
            "College Name",
            "AICTE Code",
            "State",
            "Category",
            "Problem ID",
            "Problem Title",
            "Idea Title",
            "Tech Stack",
            "Leader Name",
            "Leader Email",
            "Leader Phone",
            "Status",
            "Score",
            "Nodal Center",
            "Submission Date",
        ])?;

        for r in regs.iter() {
            let leader = r.members.first();
            let leader_name = leader.map(|m| m.name.as_str()).unwrap_or("");
            let leader_email = leader.map(|m| m.email.as_str()).unwrap_or("");
            let leader_phone = leader.map(|m| m.phone.as_str()).unwrap_or("");
            let score_str = r.score.map(|s| s.to_string()).unwrap_or_default();
            let cat_str = match r.category {
                EditionCategory::Software => "Software",
                EditionCategory::Hardware => "Hardware",
            };

            wtr.write_record(&[
                &r.team_id,
                &r.team_name,
                &r.college_name,
                &r.college_aicte_code,
                &r.state,
                cat_str,
                &r.problem_statement_id,
                &r.problem_statement_title,
                &r.idea_title,
                &r.tech_stack,
                leader_name,
                leader_email,
                leader_phone,
                &r.status,
                &score_str,
                r.assigned_nodal_center.as_deref().unwrap_or(""),
                &r.submission_date,
            ])?;
        }

        let bytes = wtr
            .into_inner()
            .map_err(|e| AppError::Internal(e.to_string()))?;
        String::from_utf8(bytes).map_err(|e| AppError::Internal(e.to_string()))
    }
}
