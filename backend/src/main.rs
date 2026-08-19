use axum::{
    extract::DefaultBodyLimit,
    http::{header, Method},
    response::IntoResponse,
    routing::{get, patch, post},
    Json, Router,
};
use serde_json::json;
use std::net::SocketAddr;
use tower_http::cors::{Any, CorsLayer};
use tower_http::services::ServeDir;
use tower_http::trace::TraceLayer;
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};

pub mod config;
pub mod db;
pub mod errors;
pub mod middleware;
pub mod models;
pub mod routes;
pub mod services;
pub mod state;

pub async fn health_check() -> impl IntoResponse {
    Json(json!({
        "status": "ok",
        "service": "SIH 2026 Rust Backend",
        "timestamp": chrono::Utc::now().to_rfc3339()
    }))
}

pub fn create_app(app_state: state::AppState) -> Router {
    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods([
            Method::GET,
            Method::POST,
            Method::PUT,
            Method::PATCH,
            Method::DELETE,
            Method::OPTIONS,
        ])
        .allow_headers([header::CONTENT_TYPE, header::AUTHORIZATION, header::ACCEPT]);

    let upload_dir = app_state.config.upload_dir.clone();

    Router::new()
        .route("/api/health", get(health_check))
        // Team Registration routes
        .route("/api/register", post(routes::register::register_team))
        .route(
            "/api/register/:team_id",
            get(routes::register::get_registration).put(routes::register::update_registration),
        )
        .route(
            "/api/participants",
            get(routes::register::list_participants),
        )
        // Public Catalog & Community
        .route(
            "/api/problem-statements",
            get(routes::problem_statements::list_problem_statements),
        )
        .route(
            "/api/announcements",
            get(routes::announcements::list_announcements),
        )
        .route(
            "/api/team-formation",
            get(routes::team_formation::list_team_posts)
                .post(routes::team_formation::create_team_post),
        )
        // AI Services
        .route("/api/analyze-idea", post(routes::ai::analyze_idea))
        .route("/api/advisor-chat", post(routes::ai::advisor_chat))
        // File Uploads
        .route("/api/upload", post(routes::upload::upload_file))
        // Admin Auth & Protected Management
        .route("/api/admin/login", post(routes::admin::admin_login))
        .route(
            "/api/admin/registrations",
            get(routes::admin::get_admin_registrations),
        )
        .route(
            "/api/admin/registrations/:id",
            patch(routes::admin::update_registration_status),
        )
        .route(
            "/api/admin/announcements",
            post(routes::admin::create_announcement),
        )
        .route(
            "/api/admin/export",
            get(routes::admin::export_registrations_csv),
        )
        // Serve uploads directory
        .nest_service("/uploads", ServeDir::new(upload_dir))
        // 25 MB max body limit for PPT/document uploads
        .layer(DefaultBodyLimit::max(25 * 1024 * 1024))
        .layer(cors)
        .layer(TraceLayer::new_for_http())
        .with_state(app_state)
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    tracing_subscriber::registry()
        .with(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "sih_backend=debug,tower_http=debug,axum=trace".into()),
        )
        .with(tracing_subscriber::fmt::layer())
        .init();

    let cfg = config::Config::from_env();

    let pool = if let Some(ref db_url) = cfg.database_url {
        match db::create_db_pool(db_url).await {
            Ok(p) => Some(p),
            Err(e) => {
                tracing::warn!("⚠️ Could not connect to PostgreSQL/Supabase: {}. Falling back to in-memory state.", e);
                None
            }
        }
    } else {
        tracing::info!("ℹ️ No DATABASE_URL configured. Running with in-memory thread-safe state.");
        None
    };

    let app_state = state::AppState::with_pool(cfg.clone(), pool);
    let app = create_app(app_state);

    let addr: SocketAddr = format!("{}:{}", cfg.host, cfg.port).parse()?;
    tracing::info!(
        "🦀 SIH 2026 Rust Backend server listening on http://{}",
        addr
    );

    let listener = tokio::net::TcpListener::bind(addr).await?;
    axum::serve(listener, app).await?;

    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::models::*;
    use axum::body::to_bytes;
    use axum::http::{header, Request, StatusCode};
    use tower::ServiceExt;

    fn create_valid_registration_payload(team_name: &str) -> RegistrationRequest {
        RegistrationRequest {
            team_name: team_name.to_string(),
            college_name: "MIT Pune".to_string(),
            college_aicte_code: "1-99887766".to_string(),
            state: "Maharashtra".to_string(),
            category: EditionCategory::Software,
            problem_statement_id: "SIH-1543".to_string(),
            problem_statement_title: "Satellite Imagery Analysis".to_string(),
            ministry: "Department of Space".to_string(),
            members: (1..=6)
                .map(|i| TeamMember {
                    id: format!("mem-{}", i),
                    name: format!("Member {}", i),
                    email: format!("mem{}@mitpune.edu.in", i),
                    phone: format!("+91 99887 7660{}", i),
                    gender: if i == 6 { Gender::Female } else { Gender::Male },
                    college_roll: format!("ROLL-MIT-{}", i),
                    role: "Developer".to_string(),
                    academic_year: "3rd Year".to_string(),
                    github_url: None,
                    linkedin_url: None,
                })
                .collect(),
            mentors: vec![Mentor {
                name: "Dr. Sharma".to_string(),
                email: "sharma@mitpune.edu.in".to_string(),
                phone: "+91 98765 00000".to_string(),
                designation: "Associate Professor".to_string(),
                mentor_type: "Faculty / Academic".to_string(),
                organization: "MIT Pune".to_string(),
            }],
            idea_title: "CropYield AI Satellite Pipeline".to_string(),
            idea_summary: "Transformer models applied to Bhuvan satellite telemetry".to_string(),
            tech_stack: "Python, PyTorch, Axum, React".to_string(),
            hardware_components: None,
            ppt_file_name: Some("Proposal.pdf".to_string()),
            ppt_file_url: Some("/uploads/proposal.pdf".to_string()),
        }
    }

    #[tokio::test]
    async fn test_health_check_endpoint() {
        let cfg = config::Config::from_env();
        let app_state = state::AppState::new(cfg);
        let app = create_app(app_state);
        let response = app
            .oneshot(
                Request::builder()
                    .uri("/api/health")
                    .body(axum::body::Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::OK);
        let body = to_bytes(response.into_body(), usize::MAX).await.unwrap();
        let json: serde_json::Value = serde_json::from_slice(&body).unwrap();
        assert_eq!(json["status"], "ok");
    }

    #[tokio::test]
    async fn test_team_registration_and_lookup_flow() {
        let cfg = config::Config::from_env();
        let app_state = state::AppState::new(cfg);
        let app = create_app(app_state);

        let payload = create_valid_registration_payload("AgriVision Pioneers");

        let req = Request::builder()
            .method("POST")
            .uri("/api/register")
            .header(header::CONTENT_TYPE, "application/json")
            .body(axum::body::Body::from(
                serde_json::to_vec(&payload).unwrap(),
            ))
            .unwrap();

        let response = app.clone().oneshot(req).await.unwrap();
        assert_eq!(response.status(), StatusCode::CREATED);

        let body = to_bytes(response.into_body(), usize::MAX).await.unwrap();
        let json: serde_json::Value = serde_json::from_slice(&body).unwrap();
        assert_eq!(json["success"], true);
    }

    #[tokio::test]
    async fn test_ai_idea_review_and_advisor_chat() {
        let cfg = config::Config::from_env();
        let app_state = state::AppState::new(cfg);
        let app = create_app(app_state);

        // 1. Idea Reviewer
        let idea_body = json!({
            "problemId": "SIH-1542",
            "problemTitle": "Track Crack Detection",
            "ideaTitle": "Autonomous RailBot with Jetson LiDAR",
            "ideaDescription": "Edge AI equipped rover with high speed cameras and ROS2 mapping.",
            "techStack": "Rust, ROS2, PyTorch, Jetson Orin"
        });

        let req_idea = Request::builder()
            .method("POST")
            .uri("/api/analyze-idea")
            .header(header::CONTENT_TYPE, "application/json")
            .body(axum::body::Body::from(
                serde_json::to_vec(&idea_body).unwrap(),
            ))
            .unwrap();

        let res_idea = app.clone().oneshot(req_idea).await.unwrap();
        assert_eq!(res_idea.status(), StatusCode::OK);
        let body_idea = to_bytes(res_idea.into_body(), usize::MAX).await.unwrap();
        let json_idea: serde_json::Value = serde_json::from_slice(&body_idea).unwrap();
        assert_eq!(json_idea["success"], true);
        assert!(json_idea["evaluation"]["overallScore"].as_u64().unwrap() > 60);

        // 2. Advisor Chat
        let chat_body = json!({
            "messages": [
                { "role": "user", "content": "How many members are required in SIH 2026?" }
            ]
        });

        let req_chat = Request::builder()
            .method("POST")
            .uri("/api/advisor-chat")
            .header(header::CONTENT_TYPE, "application/json")
            .body(axum::body::Body::from(
                serde_json::to_vec(&chat_body).unwrap(),
            ))
            .unwrap();

        let res_chat = app.oneshot(req_chat).await.unwrap();
        assert_eq!(res_chat.status(), StatusCode::OK);
        let body_chat = to_bytes(res_chat.into_body(), usize::MAX).await.unwrap();
        let json_chat: serde_json::Value = serde_json::from_slice(&body_chat).unwrap();
        assert!(!json_chat["reply"].as_str().unwrap().is_empty());
    }

    #[tokio::test]
    async fn test_admin_auth_management_and_csv_export() {
        let cfg = config::Config::from_env();
        let app_state = state::AppState::new(cfg);
        let app = create_app(app_state);

        let valid_login = json!({ "password": "admin123" });
        let req_login = Request::builder()
            .method("POST")
            .uri("/api/admin/login")
            .header(header::CONTENT_TYPE, "application/json")
            .body(axum::body::Body::from(
                serde_json::to_vec(&valid_login).unwrap(),
            ))
            .unwrap();

        let res_login = app.clone().oneshot(req_login).await.unwrap();
        assert_eq!(res_login.status(), StatusCode::OK);
        let body_login = to_bytes(res_login.into_body(), usize::MAX).await.unwrap();
        let json_login: serde_json::Value = serde_json::from_slice(&body_login).unwrap();
        let token = json_login["token"].as_str().unwrap();

        let req_export = Request::builder()
            .method("GET")
            .uri("/api/admin/export")
            .header(header::AUTHORIZATION, format!("Bearer {}", token))
            .body(axum::body::Body::empty())
            .unwrap();

        let res_export = app.oneshot(req_export).await.unwrap();
        assert_eq!(res_export.status(), StatusCode::OK);
        let csv_bytes = to_bytes(res_export.into_body(), usize::MAX).await.unwrap();
        let csv_text = String::from_utf8(csv_bytes.to_vec()).unwrap();
        assert!(csv_text.contains("Team ID,Team Name"));
    }

    #[tokio::test]
    async fn test_registration_validation_and_conflict_handling() {
        let cfg = config::Config::from_env();
        let app_state = state::AppState::new(cfg);
        let app = create_app(app_state);

        let mut payload = create_valid_registration_payload("UniqueTeamOne");

        // 1. First registration should succeed
        let req1 = Request::builder()
            .method("POST")
            .uri("/api/register")
            .header(header::CONTENT_TYPE, "application/json")
            .body(axum::body::Body::from(
                serde_json::to_vec(&payload).unwrap(),
            ))
            .unwrap();
        let res1 = app.clone().oneshot(req1).await.unwrap();
        assert_eq!(res1.status(), StatusCode::CREATED);

        // 2. Duplicate team name should return 409 Conflict
        let req_dup = Request::builder()
            .method("POST")
            .uri("/api/register")
            .header(header::CONTENT_TYPE, "application/json")
            .body(axum::body::Body::from(
                serde_json::to_vec(&payload).unwrap(),
            ))
            .unwrap();
        let res_dup = app.clone().oneshot(req_dup).await.unwrap();
        assert_eq!(res_dup.status(), StatusCode::CONFLICT);

        // 3. Rule violation: 0 female members -> 422 Unprocessable Entity
        payload.team_name = "UniqueTeamTwo".to_string();
        for m in payload.members.iter_mut() {
            m.gender = Gender::Male;
        }
        let req_bad_rules = Request::builder()
            .method("POST")
            .uri("/api/register")
            .header(header::CONTENT_TYPE, "application/json")
            .body(axum::body::Body::from(
                serde_json::to_vec(&payload).unwrap(),
            ))
            .unwrap();
        let res_bad_rules = app.clone().oneshot(req_bad_rules).await.unwrap();
        assert_eq!(res_bad_rules.status(), StatusCode::UNPROCESSABLE_ENTITY);

        // 4. Lookup non-existent team -> 404
        let req_404 = Request::builder()
            .method("GET")
            .uri("/api/register/SIH2026-SW-NONEXISTENT")
            .body(axum::body::Body::empty())
            .unwrap();
        let res_404 = app.oneshot(req_404).await.unwrap();
        assert_eq!(res_404.status(), StatusCode::NOT_FOUND);
    }

    #[tokio::test]
    async fn test_admin_jwt_security_rejections() {
        let cfg = config::Config::from_env();
        let app_state = state::AppState::new(cfg);
        let app = create_app(app_state);

        // 1. Missing header
        let req1 = Request::builder()
            .method("GET")
            .uri("/api/admin/registrations")
            .body(axum::body::Body::empty())
            .unwrap();
        let res1 = app.clone().oneshot(req1).await.unwrap();
        assert_eq!(res1.status(), StatusCode::UNAUTHORIZED);

        // 2. Malformed header (not Bearer)
        let req2 = Request::builder()
            .method("GET")
            .uri("/api/admin/registrations")
            .header(header::AUTHORIZATION, "Basic admin:admin123")
            .body(axum::body::Body::empty())
            .unwrap();
        let res2 = app.clone().oneshot(req2).await.unwrap();
        assert_eq!(res2.status(), StatusCode::UNAUTHORIZED);

        // 3. Forged JWT token
        let req3 = Request::builder()
            .method("GET")
            .uri("/api/admin/registrations")
            .header(header::AUTHORIZATION, "Bearer invalid.jwt.token")
            .body(axum::body::Body::empty())
            .unwrap();
        let res3 = app.oneshot(req3).await.unwrap();
        assert_eq!(res3.status(), StatusCode::UNAUTHORIZED);
    }

    #[tokio::test]
    async fn test_multipart_file_upload_validation() {
        let cfg = config::Config::from_env();
        let app_state = state::AppState::new(cfg);
        let app = create_app(app_state);

        // Multipart boundary body with valid PDF
        let boundary = "---------------------------974767299852498929531610575";
        let body = format!(
            "--{boundary}\r\n\
            Content-Disposition: form-data; name=\"file\"; filename=\"SIH_Presentation.pdf\"\r\n\
            Content-Type: application/pdf\r\n\r\n\
            %PDF-1.4 Mock PDF Content for SIH 2026\r\n\
            --{boundary}--\r\n"
        );

        let req = Request::builder()
            .method("POST")
            .uri("/api/upload")
            .header(
                header::CONTENT_TYPE,
                format!("multipart/form-data; boundary={boundary}"),
            )
            .body(axum::body::Body::from(body))
            .unwrap();

        let res = app.clone().oneshot(req).await.unwrap();
        assert_eq!(res.status(), StatusCode::CREATED);
        let bytes = to_bytes(res.into_body(), usize::MAX).await.unwrap();
        let json: serde_json::Value = serde_json::from_slice(&bytes).unwrap();
        assert_eq!(json["success"], true);
        assert!(json["url"].as_str().unwrap().starts_with("/uploads/"));

        // Test invalid file extension (.exe)
        let bad_body = format!(
            "--{boundary}\r\n\
            Content-Disposition: form-data; name=\"file\"; filename=\"malicious.exe\"\r\n\
            Content-Type: application/octet-stream\r\n\r\n\
            Mock executable binary\r\n\
            --{boundary}--\r\n"
        );

        let bad_req = Request::builder()
            .method("POST")
            .uri("/api/upload")
            .header(
                header::CONTENT_TYPE,
                format!("multipart/form-data; boundary={boundary}"),
            )
            .body(axum::body::Body::from(bad_body))
            .unwrap();

        let bad_res = app.oneshot(bad_req).await.unwrap();
        assert_eq!(bad_res.status(), StatusCode::BAD_REQUEST);
    }

    #[tokio::test]
    async fn test_notification_service_dispatch() {
        let cfg = config::Config::from_env();
        let notifier = crate::services::notifications::NotificationService::new(cfg.clone());

        let reg = TeamRegistration {
            id: "reg-test-1".to_string(),
            team_id: "SIH2026-SW-9999".to_string(),
            team_name: "TestNotifyTeam".to_string(),
            college_name: "Test Institute of Technology".to_string(),
            college_aicte_code: "1-12345".to_string(),
            state: "Delhi".to_string(),
            category: EditionCategory::Software,
            problem_statement_id: "SIH-1544".to_string(),
            problem_statement_title: "Credential Verification".to_string(),
            ministry: "Ministry of Education".to_string(),
            members: vec![TeamMember {
                id: "m-1".to_string(),
                name: "Leader Name".to_string(),
                email: "leader@test.com".to_string(),
                phone: "+91 99999 88888".to_string(),
                gender: Gender::Female,
                college_roll: "ROLL-01".to_string(),
                role: "Team Leader".to_string(),
                academic_year: "3rd Year".to_string(),
                github_url: None,
                linkedin_url: None,
            }],
            mentors: vec![],
            idea_title: "VeriTrust".to_string(),
            idea_summary: "Blockchain credentials".to_string(),
            tech_stack: "Rust".to_string(),
            hardware_components: None,
            ppt_file_name: None,
            ppt_file_url: None,
            status: "Shortlisted for Grand Finale".to_string(),
            submission_date: "2026-08-19".to_string(),
            score: Some(95),
            reviewer_feedback: Some("Excellent demo.".to_string()),
            assigned_nodal_center: Some("IIT Roorkee".to_string()),
            nodal_center: Some("IIT Roorkee".to_string()),
        };

        // Confirmation dispatch should succeed (in simulated mode)
        let conf_res = notifier.send_registration_confirmation(&reg).await;
        assert!(conf_res.is_ok());

        // Status update dispatch should succeed (in simulated mode)
        let status_res = notifier.send_status_update_notification(&reg).await;
        assert!(status_res.is_ok());
    }
}
