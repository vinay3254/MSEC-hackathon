use axum::{
    async_trait,
    extract::{FromRef, FromRequestParts},
    http::{header, request::Parts},
};
use jsonwebtoken::{decode, DecodingKey, Validation};

use crate::errors::AppError;
use crate::models::AdminClaims;
use crate::state::AppState;

pub struct AdminAuth(pub AdminClaims);

#[async_trait]
impl<S> FromRequestParts<S> for AdminAuth
where
    S: Send + Sync,
    AppState: FromRef<S>,
{
    type Rejection = AppError;

    async fn from_request_parts(parts: &mut Parts, state_ref: &S) -> Result<Self, Self::Rejection> {
        let auth_header = parts
            .headers
            .get(header::AUTHORIZATION)
            .and_then(|h| h.to_str().ok())
            .ok_or_else(|| {
                AppError::Unauthorized("Missing Authorization header with Bearer token".to_string())
            })?;

        if !auth_header.starts_with("Bearer ") {
            return Err(AppError::Unauthorized(
                "Invalid Authorization format. Expected Bearer <token>".to_string(),
            ));
        }

        let token = &auth_header["Bearer ".len()..];
        let app_state = AppState::from_ref(state_ref);

        let token_data = decode::<AdminClaims>(
            token,
            &DecodingKey::from_secret(app_state.config.jwt_secret.as_bytes()),
            &Validation::default(),
        )
        .map_err(|e| AppError::Unauthorized(format!("Invalid or expired token: {}", e)))?;

        if token_data.claims.role != "admin" {
            return Err(AppError::Forbidden(
                "Administrator privileges required".to_string(),
            ));
        }

        Ok(AdminAuth(token_data.claims))
    }
}
