use axum::{
    extract::{Multipart, State},
    http::StatusCode,
    response::IntoResponse,
    Json,
};
use serde_json::json;
use std::path::Path;
use tokio::fs::{create_dir_all, File};
use tokio::io::AsyncWriteExt;

use crate::errors::AppError;
use crate::state::AppState;

pub async fn upload_file(
    State(state): State<AppState>,
    mut multipart: Multipart,
) -> Result<impl IntoResponse, AppError> {
    create_dir_all(&state.config.upload_dir)
        .await
        .map_err(|e| AppError::Internal(format!("Failed to create upload dir: {}", e)))?;

    let mut file_url = String::new();
    let mut original_name = String::new();
    let mut size_bytes = 0;

    while let Some(field) = multipart
        .next_field()
        .await
        .map_err(|e| AppError::BadRequest(format!("Multipart parse error: {}", e)))?
    {
        let _name = field.name().unwrap_or("file").to_string();
        let file_name = field
            .file_name()
            .map(|f| f.to_string())
            .unwrap_or_else(|| format!("upload-{}.bin", uuid::Uuid::new_v4()));

        original_name = file_name.clone();

        // Validate extension: PDF, PPT, PPTX, PNG, JPG
        let ext = Path::new(&file_name)
            .extension()
            .and_then(|s| s.to_str())
            .unwrap_or("")
            .to_lowercase();

        let allowed = [
            "pdf", "ppt", "pptx", "png", "jpg", "jpeg", "doc", "docx", "zip",
        ];
        if !allowed.contains(&ext.as_str()) {
            return Err(AppError::BadRequest(format!(
                "Invalid file type '.{}'. Allowed: PDF, PPT, PPTX, PNG, JPG, ZIP.",
                ext
            )));
        }

        let unique_filename = format!("{}-{}", uuid::Uuid::new_v4(), file_name);
        let save_path = Path::new(&state.config.upload_dir).join(&unique_filename);

        let data = field
            .bytes()
            .await
            .map_err(|e| AppError::BadRequest(format!("Failed to read file bytes: {}", e)))?;

        size_bytes = data.len();

        let mut file = File::create(&save_path)
            .await
            .map_err(|e| AppError::Internal(format!("Failed to save file: {}", e)))?;

        file.write_all(&data)
            .await
            .map_err(|e| AppError::Internal(format!("Failed to write file: {}", e)))?;

        file_url = format!("/uploads/{}", unique_filename);
        break; // Only first file processed
    }

    if file_url.is_empty() {
        return Err(AppError::BadRequest("No file uploaded".to_string()));
    }

    Ok((
        StatusCode::CREATED,
        Json(json!({
            "success": true,
            "message": "File uploaded successfully",
            "fileName": original_name,
            "url": file_url,
            "size": size_bytes
        })),
    ))
}
