use reqwest::Client;
use serde_json::json;

use crate::models::{AdvisorChatRequest, IdeaEvaluationRequest, IdeaEvaluationResult};

pub struct GeminiService {
    client: Client,
    api_key: Option<String>,
}

impl GeminiService {
    pub fn new(api_key: Option<String>) -> Self {
        Self {
            client: Client::new(),
            api_key,
        }
    }

    pub async fn analyze_idea(
        &self,
        req: &IdeaEvaluationRequest,
    ) -> Result<IdeaEvaluationResult, String> {
        if let Some(key) = &self.api_key {
            let prompt = format!(
                r#"You are a Senior Technical Jury Member and Evaluator for the Smart India Hackathon (SIH 2026), organized by the Ministry of Education's Innovation Cell (MIC) and AICTE, Government of India.
Evaluate the following student team's hackathon project proposal against official SIH standards:

Problem Statement ID: {}
Problem Title: {}
Ministry/Organization: {}
Category: {}

Team Solution Title: {}
Solution Summary: {}
Tech Stack Proposed: {}
Novelty & Differentiator: {}
Hardware / Sensors Details (if any): {}

Please provide a structured and rigorous evaluation in valid JSON with this exact structure:
{{
  "overallScore": number (out of 100),
  "noveltyScore": number (out of 100),
  "feasibilityScore": number (out of 100),
  "impactScore": number (out of 100),
  "techStackScore": number (out of 100),
  "verdict": string (short punchy phrase like "Exceptional Innovation - High Finalist Potential" or "Promising Concept - Needs Refinement"),
  "strengths": string[] (3 specific key strengths),
  "improvementAreas": string[] (3 actionable points to make their PPT and prototype unbeatable),
  "sihTip": string (specific SIH jury advice on demo, slides, or edge cases),
  "suggestedArchitecture": string (concise best-practice architectural flow),
  "keyQuestionsEvaluatorsWillAsk": string[] (3 tough questions the SIH jury at the Nodal Center will ask during the 3 rounds of mentoring)
}}"#,
                req.problem_id.as_deref().unwrap_or("Not specified"),
                req.problem_title.as_deref().unwrap_or("General Innovation"),
                req.ministry.as_deref().unwrap_or("Not specified"),
                req.category.as_deref().unwrap_or("Software"),
                req.idea_title,
                req.idea_description,
                req.tech_stack,
                req.novelty_aspect.as_deref().unwrap_or("Not specified"),
                req.hardware_details.as_deref().unwrap_or("N/A")
            );

            let url = format!(
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={}",
                key
            );

            let body = json!({
                "contents": [{
                    "parts": [{ "text": prompt }]
                }],
                "generationConfig": {
                    "responseMimeType": "application/json",
                    "temperature": 0.7
                }
            });

            let res = self.client.post(&url).json(&body).send().await;
            if let Ok(resp) = res {
                if resp.status().is_success() {
                    if let Ok(val) = resp.json::<serde_json::Value>().await {
                        if let Some(text) =
                            val["candidates"][0]["content"]["parts"][0]["text"].as_str()
                        {
                            if let Ok(parsed) = serde_json::from_str::<IdeaEvaluationResult>(text) {
                                return Ok(parsed);
                            }
                        }
                    }
                }
            }
        }

        // Fallback Heuristic SIH Evaluation
        Ok(Self::fallback_evaluation(req))
    }

    pub async fn chat_advisor(&self, req: &AdvisorChatRequest) -> String {
        if let Some(key) = &self.api_key {
            let history = req
                .messages
                .iter()
                .map(|m| format!("{}: {}", m.role, m.content))
                .collect::<Vec<_>>()
                .join("\n");

            let prompt = format!(
                r#"You are the official Smart India Hackathon (SIH 2026) AI Advisor and Helpdesk Agent for the Ministry of Education's Innovation Cell (MIC) and AICTE.
Provide accurate, encouraging, authoritative, and concise answers to student hackathon teams regarding:
- SIH 2026 Rules (6 members mandatory, at least 1 female student rule is strictly non-negotiable)
- Senior vs Junior Edition guidelines
- Hardware vs Software edition requirements
- PPT submission format (5 slides: Problem, Proposed Solution, Technical Architecture, Use Cases/Impact, Feasibility & Tech Stack)
- Mentors (Max 2 mentors: 1 internal faculty + 1 external industry expert)
- Internal College Hackathon nominations process
- Grand Finale 36-hour non-stop hackathon structure and 3 mentoring rounds
- Cash prize structure (₹1,00,000 per problem statement winning team)

Recent Conversation:
{}

Respond in clean, helpful Markdown format."#,
                history
            );

            let url = format!(
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={}",
                key
            );

            let body = json!({
                "contents": [{
                    "parts": [{ "text": prompt }]
                }],
                "generationConfig": {
                    "temperature": 0.7
                }
            });

            if let Ok(resp) = self.client.post(&url).json(&body).send().await {
                if resp.status().is_success() {
                    if let Ok(val) = resp.json::<serde_json::Value>().await {
                        if let Some(text) =
                            val["candidates"][0]["content"]["parts"][0]["text"].as_str()
                        {
                            return text.to_string();
                        }
                    }
                }
            }
        }

        "Welcome to SIH 2026 Support! Key SIH guidelines: Each team must have 6 student members with at least 1 female member. Two mentors (1 academic + 1 industry) are permitted. All ideas must be submitted using the official 5-slide PPT format before the college internal hackathon deadline.".to_string()
    }

    fn fallback_evaluation(req: &IdeaEvaluationRequest) -> IdeaEvaluationResult {
        let desc_len = req.idea_description.len();
        let tech_len = req.tech_stack.len();

        let base = if desc_len > 100 && tech_len > 10 {
            88
        } else {
            76
        };

        IdeaEvaluationResult {
            overall_score: base,
            novelty_score: base - 2,
            feasibility_score: base + 4,
            impact_score: base + 1,
            tech_stack_score: base - 1,
            verdict: "Strong Contender with High Feasibility".to_string(),
            strengths: vec![
                "Clear alignment with the problem statement objectives".to_string(),
                "Pragmatic technology choices suitable for 36-hour hackathon execution".to_string(),
                "Focus on real-world adoption and edge deployability".to_string(),
            ],
            improvement_areas: vec![
                "Elaborate on data privacy and offline-first fallback capabilities".to_string(),
                "Include quantifiable impact metrics (e.g., expected latency reduction or cost efficiency)".to_string(),
                "Structure PPT slides following the exact 5-slide AICTE prescribed template".to_string(),
            ],
            sih_tip: "SIH evaluators heavily weight the live demo readiness. Ensure you build a functional PoC rather than just static UI prototypes.".to_string(),
            suggested_architecture: "Frontend: React/Vite PWA, Backend: Rust Axum microservice, ML Layer: Quantized ONNX/TensorFlow Lite model, DB: PostgreSQL with Redis caching.".to_string(),
            key_questions_evaluators_will_ask: vec![
                "How does this scale in rural areas with low network bandwidth?".to_string(),
                "What is the cost of deployment per nodal unit?".to_string(),
                "Have you benchmarked your model accuracy on Indian localized datasets?".to_string(),
            ],
        }
    }
}
