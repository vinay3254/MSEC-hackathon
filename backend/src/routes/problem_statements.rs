use axum::{
    extract::{Query, State},
    http::StatusCode,
    response::IntoResponse,
    Json,
};
use serde::Deserialize;
use serde_json::json;

use crate::errors::AppError;
use crate::models::EditionCategory;
use crate::state::AppState;

#[derive(Debug, Deserialize, Default)]
pub struct ProblemFilterParams {
    pub category: Option<String>,
    pub domain: Option<String>,
    pub complexity: Option<String>,
    pub search: Option<String>,
}

pub async fn list_problem_statements(
    State(state): State<AppState>,
    Query(params): Query<ProblemFilterParams>,
) -> Result<impl IntoResponse, AppError> {
    let ps = state.problem_statements.read().await;

    let filtered: Vec<_> = ps
        .iter()
        .filter(|p| {
            if let Some(cat) = &params.category {
                if !cat.is_empty() && !cat.eq_ignore_ascii_case("all") {
                    let matches = match (cat.to_lowercase().as_str(), &p.category) {
                        ("software", EditionCategory::Software) => true,
                        ("hardware", EditionCategory::Hardware) => true,
                        _ => false,
                    };
                    if !matches {
                        return false;
                    }
                }
            }

            if let Some(domain) = &params.domain {
                if !domain.is_empty() && !domain.eq_ignore_ascii_case("all") {
                    if !p.domain.to_lowercase().contains(&domain.to_lowercase()) {
                        return false;
                    }
                }
            }

            if let Some(comp) = &params.complexity {
                if !comp.is_empty() && !comp.eq_ignore_ascii_case("all") {
                    if !p.complexity.eq_ignore_ascii_case(comp) {
                        return false;
                    }
                }
            }

            if let Some(search) = &params.search {
                let s = search.to_lowercase();
                let in_title = p.title.to_lowercase().contains(&s);
                let in_code = p.sih_code.to_lowercase().contains(&s);
                let in_desc = p.description.to_lowercase().contains(&s);
                let in_org = p.organization.to_lowercase().contains(&s);
                let in_tags = p.tags.iter().any(|t| t.to_lowercase().contains(&s));

                if !in_title && !in_code && !in_desc && !in_org && !in_tags {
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
            "problems": filtered
        })),
    ))
}
