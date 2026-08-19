use std::env;

#[derive(Clone, Debug)]
pub struct Config {
    pub host: String,
    pub port: u16,
    pub jwt_secret: String,
    pub admin_password: String,
    pub gemini_api_key: Option<String>,
    pub upload_dir: String,
    pub resend_api_key: Option<String>,
    pub notification_email_from: String,
    pub database_url: Option<String>,
}

impl Config {
    pub fn from_env() -> Self {
        dotenvy::dotenv().ok();
        dotenvy::from_filename("backend/.env").ok();
        dotenvy::from_filename("../.env").ok();

        let host = env::var("HOST").unwrap_or_else(|_| "0.0.0.0".to_string());
        let port = env::var("PORT")
            .ok()
            .and_then(|p| p.parse().ok())
            .unwrap_or(8088);
        let jwt_secret =
            env::var("JWT_SECRET").unwrap_or_else(|_| "sih-2026-super-secret-jwt-key".to_string());
        let admin_password = env::var("ADMIN_PASSWORD").unwrap_or_else(|_| "admin123".to_string());
        let gemini_api_key = env::var("GEMINI_API_KEY").ok();
        let upload_dir = env::var("UPLOAD_DIR").unwrap_or_else(|_| "uploads".to_string());
        let resend_api_key = env::var("RESEND_API_KEY").ok();
        let notification_email_from = env::var("NOTIFICATION_EMAIL_FROM")
            .unwrap_or_else(|_| "SIH 2026 Notifications <no-reply@sih2026.gov.in>".to_string());
        let database_url = env::var("DATABASE_URL")
            .or_else(|_| env::var("SUPABASE_DATABASE_URL"))
            .ok();

        Self {
            host,
            port,
            jwt_secret,
            admin_password,
            gemini_api_key,
            upload_dir,
            resend_api_key,
            notification_email_from,
            database_url,
        }
    }
}
