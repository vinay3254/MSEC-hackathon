use sqlx::postgres::PgPoolOptions;
use sqlx::PgPool;
use tracing::info;

pub async fn create_db_pool(database_url: &str) -> Result<PgPool, sqlx::Error> {
    info!("🔌 Connecting to PostgreSQL / Supabase database...");

    let pool = PgPoolOptions::new()
        .max_connections(10)
        .connect(database_url)
        .await?;

    info!("✅ PostgreSQL / Supabase connection established.");

    // Run schema initialization if needed
    let migration_sql = include_str!("../../migrations/0001_init.sql");
    sqlx::raw_sql(migration_sql).execute(&pool).await?;
    info!("✅ Database schema verified and initialized.");

    Ok(pool)
}
