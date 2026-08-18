-- AMS initial DB schema
-- File: sql/migrations/001_init.sql

BEGIN;

-- Organizations (multi-tenant)
CREATE TABLE IF NOT EXISTS organizations (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL,
    short_code text UNIQUE NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
);

-- Users
CREATE TABLE IF NOT EXISTS users (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,
    name text,
    email text NOT NULL UNIQUE,
    role text NOT NULL DEFAULT 'author', -- admin|chair|reviewer|author
    affiliation text,
    metadata jsonb,
    created_at timestamptz NOT NULL DEFAULT now()
);

-- Conferences
CREATE TABLE IF NOT EXISTS conferences (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id uuid REFERENCES organizations(id) ON DELETE CASCADE,
    name text NOT NULL,
    short_code text NOT NULL,
    timezone text,
    created_at timestamptz NOT NULL DEFAULT now()
);

-- Calls for Papers (CFPs)
CREATE TABLE IF NOT EXISTS cfps (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    conference_id uuid REFERENCES conferences(id) ON DELETE CASCADE,
    title text NOT NULL,
    description text,
    submission_start timestamptz,
    submission_end timestamptz,
    blind_mode text NOT NULL DEFAULT 'single', -- none|single|double
    max_authors int DEFAULT 5,
    settings jsonb DEFAULT '{}'::jsonb,
    created_at timestamptz NOT NULL DEFAULT now()
);

-- Tracks
CREATE TABLE IF NOT EXISTS tracks (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    cfp_id uuid REFERENCES cfps(id) ON DELETE CASCADE,
    name text NOT NULL,
    chair_id uuid REFERENCES users(id),
    created_at timestamptz NOT NULL DEFAULT now()
);

-- Submissions
CREATE TABLE IF NOT EXISTS submissions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    cfp_id uuid REFERENCES cfps(id) ON DELETE CASCADE,
    track_id uuid REFERENCES tracks(id),
    title text NOT NULL,
    abstract_text text,
    authors jsonb NOT NULL DEFAULT '[]'::jsonb, -- array of {name,affiliation,email,orcid}
    submitter_id uuid REFERENCES users(id),
    status text NOT NULL DEFAULT 'submitted', -- submitted|under_review|revision|accepted|rejected
    anonymized boolean NOT NULL DEFAULT false,
    metadata jsonb DEFAULT '{}'::jsonb,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

-- Submission files
CREATE TABLE IF NOT EXISTS submission_files (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    submission_id uuid REFERENCES submissions(id) ON DELETE CASCADE,
    filename text NOT NULL,
    storage_path text NOT NULL, -- e.g. supabase storage path or s3 key
    filetype text,
    size bigint,
    is_anonymized boolean NOT NULL DEFAULT false,
    uploaded_at timestamptz NOT NULL DEFAULT now()
);

-- Reviewers (extra metadata)
CREATE TABLE IF NOT EXISTS reviewers (
    user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    expertise_tags text[],
    capacity int DEFAULT 0,
    metadata jsonb,
    created_at timestamptz NOT NULL DEFAULT now()
);

-- Review assignments
CREATE TABLE IF NOT EXISTS review_assignments (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    submission_id uuid REFERENCES submissions(id) ON DELETE CASCADE,
    reviewer_id uuid REFERENCES users(id) ON DELETE CASCADE,
    assigned_by uuid REFERENCES users(id),
    assigned_at timestamptz NOT NULL DEFAULT now(),
    completed_at timestamptz,
    status text NOT NULL DEFAULT 'assigned' -- assigned|completed|declined
);

-- Reviews
CREATE TABLE IF NOT EXISTS reviews (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    assignment_id uuid REFERENCES review_assignments(id) ON DELETE CASCADE,
    reviewer_id uuid REFERENCES users(id) ON DELETE CASCADE,
    scores jsonb, -- rubric scores
    comments text,
    recommendation text,
    submitted_at timestamptz NOT NULL DEFAULT now()
);

-- Decisions
CREATE TABLE IF NOT EXISTS decisions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    submission_id uuid REFERENCES submissions(id) ON DELETE CASCADE,
    decision text NOT NULL, -- accept|reject|revise
    note text,
    decided_by uuid REFERENCES users(id),
    decided_at timestamptz NOT NULL DEFAULT now()
);

-- Notifications
CREATE TABLE IF NOT EXISTS notifications (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES users(id) ON DELETE CASCADE,
    type text,
    payload jsonb,
    sent_at timestamptz
);

-- Audit logs
CREATE TABLE IF NOT EXISTS audit_logs (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES users(id),
    action text NOT NULL,
    object_type text,
    object_id uuid,
    metadata jsonb,
    created_at timestamptz NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_submissions_cfp ON submissions(cfp_id);
CREATE INDEX IF NOT EXISTS idx_reviews_assignment ON reviews(assignment_id);

COMMIT;
