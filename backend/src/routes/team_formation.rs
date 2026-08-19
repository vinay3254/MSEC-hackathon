use axum::{
    extract::{Query, State},
    http::StatusCode,
    response::IntoResponse,
    Json,
};
use serde::Deserialize;
use serde_json::json;

use crate::errors::AppError;
use crate::models::{TeamFinderCreateRequest, TeamFinderPost};
use crate::state::AppState;

#[derive(Debug, Deserialize, Default)]
pub struct TeamFinderFilterParams {
    pub role: Option<String>,
    pub domain: Option<String>,
    #[serde(rename = "postType")]
    pub post_type: Option<String>,
    pub search: Option<String>,
}

pub async fn list_team_posts(
    State(state): State<AppState>,
    Query(params): Query<TeamFinderFilterParams>,
) -> Result<impl IntoResponse, AppError> {
    let posts = state.team_finder_posts.read().await;

    let filtered: Vec<_> = posts
        .iter()
        .filter(|p| {
            if let Some(role) = &params.role {
                if !role.is_empty() && !role.eq_ignore_ascii_case("all") {
                    if !p.role.to_lowercase().contains(&role.to_lowercase()) {
                        return false;
                    }
                }
            }

            if let Some(domain) = &params.domain {
                if !domain.is_empty() && !domain.eq_ignore_ascii_case("all") {
                    if let Some(target) = &p.target_domain {
                        if !target.to_lowercase().contains(&domain.to_lowercase()) {
                            return false;
                        }
                    } else {
                        return false;
                    }
                }
            }

            if let Some(pt) = &params.post_type {
                if !pt.is_empty() && !pt.eq_ignore_ascii_case("all") {
                    if !p.post_type.eq_ignore_ascii_case(pt) {
                        return false;
                    }
                }
            }

            if let Some(search) = &params.search {
                let s = search.to_lowercase();
                let in_author = p.author_name.to_lowercase().contains(&s);
                let in_college = p.college.to_lowercase().contains(&s);
                let in_looking = p.looking_for.to_lowercase().contains(&s);
                let in_bio = p.bio.to_lowercase().contains(&s);
                let in_skills = p.skills.iter().any(|sk| sk.to_lowercase().contains(&s));

                if !in_author && !in_college && !in_looking && !in_bio && !in_skills {
                    return false;
                }
            }

            true
        })
        .cloned()
        .collect();

    Ok((
        StatusCode::OK,
        Json(json!({
            "success": true,
            "count": filtered.len(),
            "posts": filtered
        })),
    ))
}

pub async fn create_team_post(
    State(state): State<AppState>,
    Json(payload): Json<TeamFinderCreateRequest>,
) -> Result<impl IntoResponse, AppError> {
    if payload.author_name.trim().is_empty() {
        return Err(AppError::BadRequest("Author name is required".to_string()));
    }
    if payload.author_email.trim().is_empty() || !payload.author_email.contains('@') {
        return Err(AppError::BadRequest(
            "Valid author email is required".to_string(),
        ));
    }
    if payload.looking_for.trim().is_empty() {
        return Err(AppError::BadRequest(
            "Please describe what you are looking for".to_string(),
        ));
    }

    let id = format!("post-{}", uuid::Uuid::new_v4());
    let new_post = TeamFinderPost {
        id,
        author_name: payload.author_name,
        author_email: payload.author_email,
        college: payload.college,
        state: payload.state,
        role: payload.role,
        gender: payload.gender,
        skills: payload.skills,
        looking_for: payload.looking_for,
        bio: payload.bio,
        contact_telegram_or_phone: payload.contact_telegram_or_phone,
        post_type: payload.post_type,
        current_team_name: payload.current_team_name,
        target_domain: payload.target_domain,
        created_at: "Just now".to_string(),
    };

    let mut posts = state.team_finder_posts.write().await;
    posts.insert(0, new_post.clone());

    Ok((
        StatusCode::CREATED,
        Json(json!({
            "success": true,
            "message": "Team listing published successfully",
            "post": new_post
        })),
    ))
}
