use axum::{
    extract::{Path, State},
    http::{header, HeaderMap, HeaderValue, StatusCode},
    response::IntoResponse,
    Json,
};
use jsonwebtoken::{encode, EncodingKey, Header};
use serde_json::json;

use crate::errors::AppError;
use crate::middleware::auth::AdminAuth;
use crate::models::{
    AdminClaims, Announcement, AnnouncementCreateRequest, LoginRequest, StatusUpdateRequest,
};
use crate::state::AppState;

pub async fn admin_login(
    State(state): State<AppState>,
    Json(payload): Json<LoginRequest>,
) -> Result<impl IntoResponse, AppError> {
    if payload.password != state.config.admin_password {
        return Err(AppError::Unauthorized(
            "Invalid admin credentials".to_string(),
        ));
    }

    let exp = chrono::Utc::now()
        .checked_add_signed(chrono::Duration::hours(24))
        .expect("Valid timestamp")
        .timestamp() as usize;

    let claims = AdminClaims {
        sub: payload
            .email
            .unwrap_or_else(|| "admin@sih2026.gov.in".to_string()),
        role: "admin".to_string(),
        exp,
    };

    let token = encode(
        &Header::default(),
        &claims,
        &EncodingKey::from_secret(state.config.jwt_secret.as_bytes()),
    )
    .map_err(|e| AppError::Internal(format!("Failed to generate JWT: {}", e)))?;

    Ok((
        StatusCode::OK,
        Json(json!({
            "success": true,
            "token": token,
            "expiresIn": 86400,
            "role": "admin"
        })),
    ))
}

pub async fn get_admin_registrations(
    _admin: AdminAuth,
    State(state): State<AppState>,
) -> Result<impl IntoResponse, AppError> {
    let regs = state.registrations.read().await;
    Ok((
        StatusCode::OK,
        Json(json!({
            "success": true,
            "count": regs.len(),
            "registrations": *regs
        })),
    ))
}

pub async fn update_registration_status(
    _admin: AdminAuth,
    State(state): State<AppState>,
    Path(id): Path<String>,
    Json(payload): Json<StatusUpdateRequest>,
) -> Result<impl IntoResponse, AppError> {
    let mut regs = state.registrations.write().await;
    let reg = regs
        .iter_mut()
        .find(|r| r.id == id || r.team_id.eq_ignore_ascii_case(&id))
        .ok_or_else(|| AppError::NotFound(format!("Registration with ID '{}' not found", id)))?;

    reg.status = payload.status;
    if let Some(nc) = payload.assigned_nodal_center {
        reg.assigned_nodal_center = Some(nc.clone());
        reg.nodal_center = Some(nc);
    }
    if let Some(sc) = payload.score {
        reg.score = Some(sc);
    }
    if let Some(fb) = payload.reviewer_feedback {
        reg.reviewer_feedback = Some(fb);
    }

    let reg_clone = reg.clone();
    let config = state.config.clone();
    tokio::spawn(async move {
        let notifier = crate::services::notifications::NotificationService::new(config);
        let _ = notifier.send_status_update_notification(&reg_clone).await;
    });

    Ok((
        StatusCode::OK,
        Json(json!({
            "success": true,
            "message": "Team registration status updated successfully",
            "registration": reg.clone()
        })),
    ))
}

pub async fn create_announcement(
    _admin: AdminAuth,
    State(state): State<AppState>,
    Json(payload): Json<AnnouncementCreateRequest>,
) -> Result<impl IntoResponse, AppError> {
    if payload.title.trim().is_empty() {
        return Err(AppError::BadRequest("Title is required".to_string()));
    }
    if payload.content.trim().is_empty() {
        return Err(AppError::BadRequest("Content is required".to_string()));
    }

    let id = format!("ann-{}", uuid::Uuid::new_v4());
    let date = chrono::Utc::now().format("%B %d, %Y").to_string();

    let new_ann = Announcement {
        id,
        title: payload.title,
        category: payload.category,
        date,
        content: payload.content,
        is_pinned: Some(payload.is_pinned),
        author: payload
            .author
            .or_else(|| Some("SIH 2026 Admin Office".to_string())),
        link_text: None,
        action_label: payload.action_label,
        action_link: payload.action_link,
    };

    let mut ann = state.announcements.write().await;
    ann.insert(0, new_ann.clone());

    Ok((
        StatusCode::CREATED,
        Json(json!({
            "success": true,
            "message": "Announcement created and published",
            "announcement": new_ann
        })),
    ))
}

pub async fn export_registrations_csv(
    _admin: AdminAuth,
    State(state): State<AppState>,
) -> Result<impl IntoResponse, AppError> {
    let csv_data = state.generate_csv_export().await?;

    let mut headers = HeaderMap::new();
    headers.insert(
        header::CONTENT_TYPE,
        HeaderValue::from_static("text/csv; charset=utf-8"),
    );
    headers.insert(
        header::CONTENT_DISPOSITION,
        HeaderValue::from_static("attachment; filename=\"sih2026_registrations_export.csv\""),
    );

    Ok((StatusCode::OK, headers, csv_data))
}
