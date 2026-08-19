use reqwest::Client;
use serde_json::json;

use crate::config::Config;
use crate::models::TeamRegistration;

pub struct NotificationService {
    client: Client,
    config: Config,
}

impl NotificationService {
    pub fn new(config: Config) -> Self {
        Self {
            client: Client::new(),
            config,
        }
    }

    pub async fn send_registration_confirmation(
        &self,
        reg: &TeamRegistration,
    ) -> Result<(), String> {
        let leader = reg.members.first();
        let leader_email = leader.map(|m| m.email.as_str()).unwrap_or("");
        let leader_name = leader.map(|m| m.name.as_str()).unwrap_or("Team Leader");

        let subject = format!(
            "SIH 2026: Registration Confirmed for Team {}",
            reg.team_name
        );
        let html_content = format!(
            r#"<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded: 8px;">
                <h2 style="color: #4f46e5;">Smart India Hackathon 2026</h2>
                <p>Dear <strong>{}</strong>,</p>
                <p>Your team <strong>{}</strong> has been successfully registered for SIH 2026!</p>
                <div style="background-color: #f8fafc; padding: 15px; border-left: 4px solid #4f46e5; margin: 20px 0;">
                    <p style="margin: 0 0 8px;"><strong>Team ID:</strong> {}</p>
                    <p style="margin: 0 0 8px;"><strong>Problem Statement:</strong> {} ({})</p>
                    <p style="margin: 0 0 8px;"><strong>Category:</strong> {:?}</p>
                    <p style="margin: 0 0 8px;"><strong>Submission Date:</strong> {}</p>
                    <p style="margin: 0;"><strong>Status:</strong> {}</p>
                </div>
                <p>Please prepare for your College Internal Hackathon Scrutiny. Ensure your PPT complies with the official 5-slide AICTE guidelines.</p>
                <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
                <p style="font-size: 12px; color: #64748b;">Ministry of Education's Innovation Cell (MIC) & AICTE, Government of India</p>
            </div>"#,
            leader_name,
            reg.team_name,
            reg.team_id,
            reg.problem_statement_title,
            reg.problem_statement_id,
            reg.category,
            reg.submission_date,
            reg.status
        );

        self.dispatch_email(leader_email, &subject, &html_content)
            .await
    }

    pub async fn send_status_update_notification(
        &self,
        reg: &TeamRegistration,
    ) -> Result<(), String> {
        let leader = reg.members.first();
        let leader_email = leader.map(|m| m.email.as_str()).unwrap_or("");
        let leader_name = leader.map(|m| m.name.as_str()).unwrap_or("Team Leader");

        let subject = format!(
            "SIH 2026 Status Update: Team {} is {}",
            reg.team_name, reg.status
        );
        let nodal = reg
            .assigned_nodal_center
            .as_deref()
            .unwrap_or("To be announced");
        let score = reg
            .score
            .map(|s| format!("{}/100", s))
            .unwrap_or_else(|| "N/A".to_string());

        let html_content = format!(
            r#"<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded: 8px;">
                <h2 style="color: #059669;">SIH 2026 Official Evaluation Notice</h2>
                <p>Dear <strong>{}</strong>,</p>
                <p>There is an update to your team's evaluation status for <strong>{}</strong> (ID: {}).</p>
                <div style="background-color: #ecfdf5; padding: 15px; border-left: 4px solid #059669; margin: 20px 0;">
                    <p style="margin: 0 0 8px;"><strong>New Status:</strong> <span style="color: #059669; font-weight: bold;">{}</span></p>
                    <p style="margin: 0 0 8px;"><strong>Score:</strong> {}</p>
                    <p style="margin: 0 0 8px;"><strong>Assigned Nodal Center:</strong> {}</p>
                    <p style="margin: 0;"><strong>Reviewer Feedback:</strong> {}</p>
                </div>
                <p>Check the live portal dashboard for complete details.</p>
            </div>"#,
            leader_name,
            reg.team_name,
            reg.team_id,
            reg.status,
            score,
            nodal,
            reg.reviewer_feedback
                .as_deref()
                .unwrap_or("Keep up the great work!")
        );

        self.dispatch_email(leader_email, &subject, &html_content)
            .await
    }

    async fn dispatch_email(&self, to: &str, subject: &str, html: &str) -> Result<(), String> {
        if to.trim().is_empty() {
            return Ok(());
        }

        if let Some(key) = &self.config.resend_api_key {
            let body = json!({
                "from": self.config.notification_email_from,
                "to": [to],
                "subject": subject,
                "html": html
            });

            let res = self
                .client
                .post("https://api.resend.com/emails")
                .bearer_auth(key)
                .json(&body)
                .send()
                .await;

            match res {
                Ok(resp) if resp.status().is_success() => {
                    tracing::info!("📧 Notification email successfully dispatched to {}", to);
                    Ok(())
                }
                Ok(resp) => {
                    let err_text = resp.text().await.unwrap_or_default();
                    tracing::warn!("Failed to dispatch email via Resend: {}", err_text);
                    Err(err_text)
                }
                Err(e) => {
                    tracing::warn!("Error connecting to email provider: {}", e);
                    Err(e.to_string())
                }
            }
        } else {
            // Simulated local dispatch for development
            tracing::info!("📧 [SIMULATED EMAIL] To: {} | Subject: {}", to, subject);
            Ok(())
        }
    }
}
