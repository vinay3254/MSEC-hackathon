use axum::{
    extract::{Path, State},
    http::StatusCode,
    response::IntoResponse,
    Json,
};
use serde_json::json;

use crate::errors::AppError;
use crate::models::{RegistrationRequest, RegistrationUpdateRequest};
use crate::services::notifications::NotificationService;
use crate::state::AppState;

pub async fn register_team(
    State(state): State<AppState>,
    Json(payload): Json<RegistrationRequest>,
) -> Result<impl IntoResponse, AppError> {
    let registration = state.create_registration(payload).await?;

    // Asynchronously dispatch confirmation notification in the background
    let config = state.config.clone();
    let reg_clone = registration.clone();
    tokio::spawn(async move {
        let notifier = NotificationService::new(config);
        let _ = notifier.send_registration_confirmation(&reg_clone).await;
    });

    Ok((
        StatusCode::CREATED,
        Json(json!({
            "success": true,
            "message": "Team successfully registered for SIH 2026",
            "teamId": registration.team_id,
            "registration": registration
        })),
    ))
}

pub async fn get_registration(
    State(state): State<AppState>,
    Path(team_id): Path<String>,
) -> Result<impl IntoResponse, AppError> {
    let reg = state
        .find_registration_by_team_id(&team_id)
        .await
        .ok_or_else(|| AppError::NotFound(format!("Team with ID '{}' not found.", team_id)))?;

    Ok((
        StatusCode::OK,
        Json(json!({
            "success": true,
            "registration": reg
        })),
    ))
}

pub async fn update_registration(
    State(state): State<AppState>,
    Path(team_id): Path<String>,
    Json(payload): Json<RegistrationUpdateRequest>,
) -> Result<impl IntoResponse, AppError> {
    let updated = state.update_registration(&team_id, payload).await?;

    Ok((
        StatusCode::OK,
        Json(json!({
            "success": true,
            "message": "Registration updated successfully",
            "registration": updated
        })),
    ))
}

pub async fn list_participants(
    State(state): State<AppState>,
) -> Result<impl IntoResponse, AppError> {
    let regs = state.registrations.read().await;
    Ok((
        StatusCode::OK,
        Json(json!({
            "success": true,
            "count": regs.len(),
            "teams": *regs
        })),
    ))
}
