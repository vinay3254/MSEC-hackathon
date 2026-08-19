-- SIH 2026 Supabase / PostgreSQL Schema Migration
-- 0001_init.sql

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Problem Statements Table
CREATE TABLE IF NOT EXISTS problem_statements (
    id VARCHAR(64) PRIMARY KEY,
    sih_code VARCHAR(64) NOT NULL UNIQUE,
    title TEXT NOT NULL,
    organization TEXT NOT NULL,
    ministry TEXT NOT NULL,
    domain VARCHAR(128) NOT NULL,
    category VARCHAR(32) NOT NULL CHECK (category IN ('Software', 'Hardware')),
    complexity VARCHAR(32) NOT NULL CHECK (complexity IN ('Easy', 'Medium', 'Hard')),
    description TEXT NOT NULL,
    expected_output TEXT NOT NULL,
    dataset_or_reference TEXT,
    tags TEXT[] NOT NULL DEFAULT '{}',
    submitted_count INTEGER NOT NULL DEFAULT 0,
    prize_amount VARCHAR(64) NOT NULL DEFAULT '₹1,00,000',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_problem_statements_category ON problem_statements(category);
CREATE INDEX IF NOT EXISTS idx_problem_statements_domain ON problem_statements(domain);

-- 2. Team Registrations Table
CREATE TABLE IF NOT EXISTS team_registrations (
    id VARCHAR(64) PRIMARY KEY,
    team_id VARCHAR(64) NOT NULL UNIQUE,
    team_name VARCHAR(255) NOT NULL UNIQUE,
    college_name TEXT NOT NULL,
    college_aicte_code VARCHAR(64) NOT NULL,
    state VARCHAR(128) NOT NULL,
    category VARCHAR(32) NOT NULL CHECK (category IN ('Software', 'Hardware')),
    problem_statement_id VARCHAR(64) NOT NULL,
    problem_statement_title TEXT NOT NULL,
    ministry TEXT NOT NULL,
    idea_title TEXT NOT NULL,
    idea_summary TEXT NOT NULL,
    tech_stack TEXT NOT NULL,
    hardware_components TEXT,
    ppt_file_name VARCHAR(255),
    ppt_file_url TEXT,
    status VARCHAR(64) NOT NULL DEFAULT 'Submitted',
    submission_date DATE NOT NULL DEFAULT CURRENT_DATE,
    score INTEGER CHECK (score >= 0 AND score <= 100),
    reviewer_feedback TEXT,
    assigned_nodal_center TEXT,
    nodal_center TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_team_registrations_status ON team_registrations(status);
CREATE INDEX IF NOT EXISTS idx_team_registrations_ps_id ON team_registrations(problem_statement_id);

-- 3. Team Members Table
CREATE TABLE IF NOT EXISTS team_members (
    id VARCHAR(64) PRIMARY KEY,
    registration_id VARCHAR(64) NOT NULL REFERENCES team_registrations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(64) NOT NULL,
    gender VARCHAR(32) NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
    college_roll VARCHAR(64) NOT NULL,
    role VARCHAR(128) NOT NULL,
    academic_year VARCHAR(64) NOT NULL,
    github_url TEXT,
    linkedin_url TEXT
);

CREATE INDEX IF NOT EXISTS idx_team_members_reg_id ON team_members(registration_id);

-- 4. Mentors Table
CREATE TABLE IF NOT EXISTS mentors (
    id VARCHAR(64) PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    registration_id VARCHAR(64) NOT NULL REFERENCES team_registrations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(64) NOT NULL,
    designation VARCHAR(128) NOT NULL,
    mentor_type VARCHAR(64) NOT NULL,
    organization VARCHAR(255) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_mentors_reg_id ON mentors(registration_id);

-- 5. Announcements Table
CREATE TABLE IF NOT EXISTS announcements (
    id VARCHAR(64) PRIMARY KEY,
    title TEXT NOT NULL,
    category VARCHAR(64) NOT NULL,
    date VARCHAR(64) NOT NULL,
    content TEXT NOT NULL,
    is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
    author VARCHAR(255) DEFAULT 'SIH 2026 Admin Office',
    link_text TEXT,
    action_label VARCHAR(128),
    action_link TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_announcements_pinned ON announcements(is_pinned DESC);

-- 6. Team Finder Posts Table
CREATE TABLE IF NOT EXISTS team_finder_posts (
    id VARCHAR(64) PRIMARY KEY,
    author_name VARCHAR(255) NOT NULL,
    author_email VARCHAR(255) NOT NULL,
    college TEXT NOT NULL,
    state VARCHAR(128) NOT NULL,
    role VARCHAR(128) NOT NULL,
    gender VARCHAR(32) NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
    skills TEXT[] NOT NULL DEFAULT '{}',
    looking_for TEXT NOT NULL,
    bio TEXT NOT NULL,
    contact_telegram_or_phone VARCHAR(255) NOT NULL,
    post_type VARCHAR(64) NOT NULL,
    current_team_name VARCHAR(255),
    target_domain VARCHAR(128),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_team_finder_role ON team_finder_posts(role);
CREATE INDEX IF NOT EXISTS idx_team_finder_domain ON team_finder_posts(target_domain);
