use axum::{extract::State, http::StatusCode, response::IntoResponse, Json};
use serde_json::json;

use crate::errors::AppError;
use crate::models::{AdvisorChatRequest, AdvisorChatResponse, IdeaEvaluationRequest};
use crate::services::gemini::GeminiService;
use crate::state::AppState;

pub async fn analyze_idea(
    State(state): State<AppState>,
    Json(payload): Json<IdeaEvaluationRequest>,
) -> Result<impl IntoResponse, AppError> {
    if payload.idea_title.trim().is_empty() {
        return Err(AppError::BadRequest("Idea title is required".to_string()));
    }
    if payload.idea_description.trim().is_empty() {
        return Err(AppError::BadRequest(
            "Idea description is required".to_string(),
        ));
    }

    let gemini = GeminiService::new(state.config.gemini_api_key.clone());
    let evaluation = gemini
        .analyze_idea(&payload)
        .await
        .map_err(AppError::Internal)?;

    Ok((
        StatusCode::OK,
        Json(json!({
            "success": true,
            "evaluation": evaluation
        })),
    ))
}

pub async fn advisor_chat(
    State(state): State<AppState>,
    Json(payload): Json<AdvisorChatRequest>,
) -> Result<impl IntoResponse, AppError> {
    let gemini = GeminiService::new(state.config.gemini_api_key.clone());
    let reply = gemini.chat_advisor(&payload).await;

    Ok((StatusCode::OK, Json(AdvisorChatResponse { reply })))
}
