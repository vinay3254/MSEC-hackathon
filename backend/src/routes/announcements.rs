use axum::{extract::State, http::StatusCode, response::IntoResponse, Json};
use serde_json::json;

use crate::errors::AppError;
use crate::state::AppState;

pub async fn list_announcements(
    State(state): State<AppState>,
) -> Result<impl IntoResponse, AppError> {
    let mut ann = state.announcements.read().await.clone();

    // Sort with pinned announcements at the top
    ann.sort_by(|a, b| {
        let a_pinned = a.is_pinned.unwrap_or(false);
        let b_pinned = b.is_pinned.unwrap_or(false);
        b_pinned.cmp(&a_pinned)
    });

    Ok((
        StatusCode::OK,
        Json(json!({
            "success": true,
            "count": ann.len(),
            "announcements": ann
        })),
    ))
}
