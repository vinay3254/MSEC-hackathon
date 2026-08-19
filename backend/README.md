# SIH 2026 Rust Backend

Industrial-strength, asynchronous REST API service for Smart India Hackathon 2026 built with **Rust**, **Axum 0.7**, **Tokio**, and **Tower-HTTP**.

---

## 🛠️ Stack & Technologies

- **Language**: Rust 2021 edition
- **Web Framework**: [Axum 0.7](https://github.com/tokio-rs/axum)
- **Async Runtime**: [Tokio 1.38](https://tokio.rs/)
- **Serialization**: Serde & Serde JSON
- **Auth**: JsonWebToken (JWT) Bearer Auth
- **Security / Middleware**: CORS, TraceLayer, DefaultBodyLimit (25 MB)
- **File Uploads**: Multipart streaming for `.pdf` and `.pptx` presentations
- **AI Engine**: Google Gemini REST client with heuristic SIH evaluators

---

## 🚀 Quick Start

### 1. Run Development Server
```bash
cargo run
# Server will listen on http://0.0.0.0:8088
```

### 2. Run Test Suite
```bash
cargo test
```

### 3. Build Optimized Binary
```bash
cargo build --release
```

### 4. Run via Docker Compose
```bash
docker compose up --build
```

---

## 📋 Environment Variables

| Variable | Default | Description |
| :--- | :--- | :--- |
| `HOST` | `0.0.0.0` | Bind host address |
| `PORT` | `8088` | Bind port number |
| `JWT_SECRET` | `sih-2026-super-secret-jwt-key` | Secret key used for admin JWT signing |
| `ADMIN_PASSWORD` | `admin123` | Password for admin authentication |
| `UPLOAD_DIR` | `uploads` | Local directory for uploaded PPTs and docs |
| `GEMINI_API_KEY` | _(Optional)_ | Google Gemini API key for live AI scoring |

---

## 📡 API Reference & Examples

### Health Check
```bash
curl http://localhost:8088/api/health
```

### Register Team
```bash
curl -X POST http://localhost:8088/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "teamName": "Quantum Innovators",
    "collegeName": "NIT Surathkal",
    "collegeAicteCode": "1-42981044",
    "state": "Karnataka",
    "category": "Software",
    "problemStatementId": "SIH-1544",
    "problemStatementTitle": "Academic Credential Verification",
    "ministry": "Ministry of Education",
    "members": [
      {
        "id": "1",
        "name": "Sneha K",
        "email": "sneha@nitk.edu.in",
        "phone": "+91 98450 12345",
        "gender": "Female",
        "collegeRoll": "22CS104",
        "role": "Team Leader",
        "academicYear": "3rd Year"
      },
      { "id": "2", "name": "Arjun M", "email": "arjun@nitk.edu.in", "phone": "+91 98450 12346", "gender": "Male", "collegeRoll": "22CS108", "role": "Backend", "academicYear": "3rd Year" },
      { "id": "3", "name": "Priyanka R", "email": "priyanka@nitk.edu.in", "phone": "+91 98450 12347", "gender": "Female", "collegeRoll": "22CS115", "role": "Designer", "academicYear": "3rd Year" },
      { "id": "4", "name": "Tanmay B", "email": "tanmay@nitk.edu.in", "phone": "+91 98450 12348", "gender": "Male", "collegeRoll": "22CS120", "role": "FullStack", "academicYear": "3rd Year" },
      { "id": "5", "name": "Karthik H", "email": "karthik@nitk.edu.in", "phone": "+91 98450 12349", "gender": "Male", "collegeRoll": "22CS129", "role": "Mobile", "academicYear": "3rd Year" },
      { "id": "6", "name": "Ananya P", "email": "ananya@nitk.edu.in", "phone": "+91 98450 12350", "gender": "Female", "collegeRoll": "22CS134", "role": "AI/ML", "academicYear": "3rd Year" }
    ],
    "mentors": [],
    "ideaTitle": "VeriTrust ZK Credentials",
    "ideaSummary": "Self-sovereign university degrees on blockchain with zero knowledge verification.",
    "techStack": "Rust, React, Solidity, IPFS"
  }'
```

### Search Problem Statements
```bash
curl "http://localhost:8088/api/problem-statements?category=software&search=railway"
```

### Admin Login & Protected Data
```bash
# 1. Login
TOKEN=$(curl -s -X POST http://localhost:8088/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"password": "admin123"}' | jq -r .token)

# 2. Get registrations
curl -H "Authorization: Bearer $TOKEN" http://localhost:8088/api/admin/registrations

# 3. Export CSV
curl -H "Authorization: Bearer $TOKEN" http://localhost:8088/api/admin/export -o registrations.csv
```
