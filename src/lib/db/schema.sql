-- ============================================================================
-- EDUCAST DATABASE SCHEMA
-- PostgreSQL 15+ / Supabase Schema with RLS, Constraints & Scheduling Indexes
-- Default Timezone: Asia/Kolkata
-- ============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. COLLEGES
CREATE TABLE IF NOT EXISTS colleges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(50) UNIQUE NOT NULL,
    city VARCHAR(100) NOT NULL,
    timezone VARCHAR(50) DEFAULT 'Asia/Kolkata',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. BUILDINGS
CREATE TABLE IF NOT EXISTS buildings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    college_id UUID NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(30) NOT NULL,
    default_walk_from_hostel_min INT DEFAULT 8,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. ROOMS
CREATE TABLE IF NOT EXISTS rooms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    building_id UUID NOT NULL REFERENCES buildings(id) ON DELETE CASCADE,
    code VARCHAR(50) NOT NULL,
    floor INT DEFAULT 1,
    capacity INT DEFAULT 60,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(building_id, code)
);

-- 4. BATCHES (e.g., B.Tech CSE 5th Sem - Sec B)
CREATE TABLE IF NOT EXISTS batches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    college_id UUID NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(50) NOT NULL,
    academic_year VARCHAR(20) NOT NULL,
    semester INT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(college_id, code)
);

-- 5. USERS
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    college_id UUID REFERENCES colleges(id) ON DELETE SET NULL,
    batch_id UUID REFERENCES batches(id) ON DELETE SET NULL,
    name VARCHAR(150) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    email VARCHAR(255),
    role VARCHAR(30) DEFAULT 'student' CHECK (role IN ('student', 'class_rep', 'faculty', 'admin')),
    channel VARCHAR(30) DEFAULT 'whatsapp' CHECK (channel IN ('whatsapp', 'sms', 'push')),
    language VARCHAR(10) DEFAULT 'en' CHECK (language IN ('en', 'hi')),
    reminder_style VARCHAR(30) DEFAULT 'balanced' CHECK (reminder_style IN ('early_bird', 'balanced', 'last_call')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. FACULTY
CREATE TABLE IF NOT EXISTS faculty (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    college_id UUID NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    title VARCHAR(50) DEFAULT 'Prof.',
    department VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(255),
    office_room_id UUID REFERENCES rooms(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. SUBJECTS (With 2-letter monogram stamp e.g. "TD", "OS")
CREATE TABLE IF NOT EXISTS subjects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    batch_id UUID NOT NULL REFERENCES batches(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(30) NOT NULL,
    monogram VARCHAR(4) NOT NULL, -- e.g. "TD", "OS", "CN"
    is_muted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. WALKING TIMES (Custom per student from hostel/residence)
CREATE TABLE IF NOT EXISTS walking_times (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    building_id UUID NOT NULL REFERENCES buildings(id) ON DELETE CASCADE,
    walking_minutes INT NOT NULL DEFAULT 8,
    UNIQUE(user_id, building_id)
);

-- 9. LECTURE SLOTS (Recurring schedule: day 1 = Monday to 7 = Sunday)
CREATE TABLE IF NOT EXISTS lecture_slots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    batch_id UUID NOT NULL REFERENCES batches(id) ON DELETE CASCADE,
    subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    room_id UUID NOT NULL REFERENCES rooms(id) ON DELETE RESTRICT,
    faculty_id UUID NOT NULL REFERENCES faculty(id) ON DELETE RESTRICT,
    day_of_week INT NOT NULL CHECK (day_of_week BETWEEN 1 AND 7),
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. LECTURE INSTANCES (Dated occurrences with live status)
CREATE TABLE IF NOT EXISTS lecture_instances (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slot_id UUID REFERENCES lecture_slots(id) ON DELETE SET NULL,
    batch_id UUID NOT NULL REFERENCES batches(id) ON DELETE CASCADE,
    subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    room_id UUID NOT NULL REFERENCES rooms(id) ON DELETE RESTRICT,
    faculty_id UUID NOT NULL REFERENCES faculty(id) ON DELETE RESTRICT,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    status VARCHAR(30) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'cancelled', 'room_changed', 'moved', 'online', 'extra_class')),
    note TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. CHANGE EVENTS (Cast Broadcasts with before/after audit)
CREATE TABLE IF NOT EXISTS change_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    instance_id UUID NOT NULL REFERENCES lecture_instances(id) ON DELETE CASCADE,
    broadcaster_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    change_type VARCHAR(30) NOT NULL,
    old_data JSONB NOT NULL,
    new_data JSONB NOT NULL,
    note VARCHAR(280),
    broadcast_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. NOTIFICATION RULES (Per user or per subject custom lead times)
CREATE TABLE IF NOT EXISTS notification_rules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE, -- NULL = global default
    lead_time_minutes INT NOT NULL, -- e.g. 30, 10, 0
    is_enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, subject_id, lead_time_minutes)
);

-- 13. NOTIFICATION JOBS (Engine Queue for WhatsApp, SMS, Push)
CREATE TABLE IF NOT EXISTS notification_jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    instance_id UUID NOT NULL REFERENCES lecture_instances(id) ON DELETE CASCADE,
    change_event_id UUID REFERENCES change_events(id) ON DELETE CASCADE,
    channel VARCHAR(30) NOT NULL CHECK (channel IN ('whatsapp', 'sms', 'push')),
    run_at TIMESTAMPTZ NOT NULL,
    status VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'sent', 'failed', 'cancelled')),
    attempts INT DEFAULT 0,
    max_attempts INT DEFAULT 3,
    last_error TEXT,
    idempotency_key VARCHAR(100) UNIQUE NOT NULL,
    payload JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. DELIVERY LOGS
CREATE TABLE IF NOT EXISTS delivery_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    job_id UUID REFERENCES notification_jobs(id) ON DELETE SET NULL,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    channel VARCHAR(30) NOT NULL,
    provider_message_id VARCHAR(100),
    status VARCHAR(30) NOT NULL CHECK (status IN ('queued', 'sent', 'delivered', 'read', 'failed')),
    error_message TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. ATTENDANCE MEMORY
CREATE TABLE IF NOT EXISTS attendance (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    instance_id UUID NOT NULL REFERENCES lecture_instances(id) ON DELETE CASCADE,
    status VARCHAR(30) NOT NULL CHECK (status IN ('attended', 'skipped', 'late')),
    notes VARCHAR(255),
    marked_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, instance_id)
);

-- 16. ASSIGNMENTS & EXAM PINS
CREATE TABLE IF NOT EXISTS assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    due_date DATE NOT NULL,
    due_time TIME,
    is_exam BOOLEAN DEFAULT FALSE,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 17. PREFERENCES
CREATE TABLE IF NOT EXISTS preferences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    quiet_hours_enabled BOOLEAN DEFAULT TRUE,
    quiet_hours_start TIME DEFAULT '22:30',
    quiet_hours_end TIME DEFAULT '07:00',
    exam_mode BOOLEAN DEFAULT FALSE,
    holiday_mode BOOLEAN DEFAULT FALSE,
    morning_brief_enabled BOOLEAN DEFAULT TRUE,
    morning_brief_time TIME DEFAULT '07:45',
    min_attendance_target INT DEFAULT 75,
    walking_hostel_min INT DEFAULT 8,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 18. STUDENT FLAGS (e.g., Prof not arrived, Running late)
CREATE TABLE IF NOT EXISTS flags (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    instance_id UUID NOT NULL REFERENCES lecture_instances(id) ON DELETE CASCADE,
    flag_type VARCHAR(50) NOT NULL CHECK (flag_type IN ('prof_not_arrived', 'running_late')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- PERFORMANCE INDEXES (Optimized for Sub-Second Scheduling & Timetable Lookups)
-- ============================================================================

-- Fast lookup for notification engine: pending jobs due to execute
CREATE INDEX IF NOT EXISTS idx_notification_jobs_run ON notification_jobs(status, run_at)
WHERE status = 'pending';

-- Fast lookup for today's lectures per batch
CREATE INDEX IF NOT EXISTS idx_lecture_instances_batch_date ON lecture_instances(batch_id, date, start_time);

-- Fast lookup for user attendance calculations
CREATE INDEX IF NOT EXISTS idx_attendance_user ON attendance(user_id);

-- Fast lookup for batch slots
CREATE INDEX IF NOT EXISTS idx_lecture_slots_batch_day ON lecture_slots(batch_id, day_of_week);

-- Idempotency and Deduplication index
CREATE INDEX IF NOT EXISTS idx_notification_jobs_idempotency ON notification_jobs(idempotency_key);

-- Flags count per instance
CREATE INDEX IF NOT EXISTS idx_flags_instance ON flags(instance_id, flag_type);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE notification_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE notification_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE change_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE flags ENABLE ROW LEVEL SECURITY;

-- 1. Users can read/write their own user record
CREATE POLICY user_self_policy ON users
    FOR ALL
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- 2. Preferences self policy
CREATE POLICY preferences_self_policy ON preferences
    FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- 3. Attendance self policy
CREATE POLICY attendance_self_policy ON attendance
    FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- 4. Notification rules self policy
CREATE POLICY notification_rules_self_policy ON notification_rules
    FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- 5. Broadcasts viewable by batch members, insertable by class_rep or faculty or admin
CREATE POLICY change_events_read ON change_events
    FOR SELECT
    USING (TRUE);

CREATE POLICY change_events_insert ON change_events
    FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM users
            WHERE users.id = auth.uid()
            AND users.role IN ('class_rep', 'faculty', 'admin')
        )
    );
