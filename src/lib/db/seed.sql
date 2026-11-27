-- ============================================================================
-- EDUCAST SEED DATA
-- Realistic Indian College Seed Data (IIT / BITS / NIT style)
-- ============================================================================

-- Clean slate (for development/testing)
TRUNCATE TABLE flags, assignments, attendance, delivery_logs, notification_jobs, 
notification_rules, change_events, lecture_instances, lecture_slots, walking_times, 
subjects, faculty, rooms, batches, buildings, preferences, users, colleges CASCADE;

-- 1. College
INSERT INTO colleges (id, name, code, city, timezone)
VALUES (
    'c0000000-0000-0000-0000-000000000001',
    'National Institute of Technology, Bangalore',
    'NITB',
    'Bengaluru',
    'Asia/Kolkata'
);

-- 2. Buildings
INSERT INTO buildings (id, college_id, name, code, default_walk_from_hostel_min)
VALUES
    ('b0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000001', 'Lecture Hall Complex', 'LHC', 9),
    ('b0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000001', 'Computer Science Dept', 'CS-BLOCK', 6),
    ('b0000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-000000000001', 'Bharti Electrical Block', 'BHARTI', 11);

-- 3. Rooms
INSERT INTO rooms (id, building_id, code, floor, capacity)
VALUES
    ('r0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'LHC-204', 2, 90),
    ('r0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000001', 'LHC-101', 1, 120),
    ('r0000000-0000-0000-0000-000000000003', 'b0000000-0000-0000-0000-000000000002', 'CS-304', 3, 75),
    ('r0000000-0000-0000-0000-000000000004', 'b0000000-0000-0000-0000-000000000002', 'Systems Lab 2', 1, 45),
    ('r0000000-0000-0000-0000-000000000005', 'b0000000-0000-0000-0000-000000000003', 'Bharti-Auditorium', 1, 150);

-- 4. Batches
INSERT INTO batches (id, college_id, name, code, academic_year, semester)
VALUES
    ('ba000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000001', 'B.Tech CSE - 5th Sem (Sec B)', 'CSE-5B-2026', '2026-2027', 5),
    ('ba000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000001', 'B.Tech ECE - 5th Sem (Sec A)', 'ECE-5A-2026', '2026-2027', 5);

-- 5. Faculty
INSERT INTO faculty (id, college_id, name, title, department, phone, email, office_room_id)
VALUES
    ('f0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000001', 'Dr. Arvind Sundaram', 'Prof.', 'Computer Science', '+919876543210', 'arvind.s@nitb.ac.in', 'r0000000-0000-0000-0000-000000000003'),
    ('f0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000001', 'Dr. Meenakshi Sharma', 'Assoc. Prof.', 'Computer Science', '+919876543211', 'm.sharma@nitb.ac.in', 'r0000000-0000-0000-0000-000000000003'),
    ('f0000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-000000000001', 'Prof. K. Venkatesh', 'Prof.', 'Computer Science', '+919876543212', 'k.venkatesh@nitb.ac.in', 'r0000000-0000-0000-0000-000000000004'),
    ('f0000000-0000-0000-0000-000000000004', 'c0000000-0000-0000-0000-000000000001', 'Dr. Priya Nambiar', 'Asst. Prof.', 'Mathematics', '+919876543213', 'priya.n@nitb.ac.in', 'r0000000-0000-0000-0000-000000000001');

-- 6. Subjects with 2-letter Monograms
INSERT INTO subjects (id, batch_id, name, code, monogram, is_muted)
VALUES
    ('s0000000-0000-0000-0000-000000000001', 'ba000000-0000-0000-0000-000000000001', 'Operating Systems', 'CS301', 'OS', FALSE),
    ('s0000000-0000-0000-0000-000000000002', 'ba000000-0000-0000-0000-000000000001', 'Database Management Systems', 'CS302', 'DB', FALSE),
    ('s0000000-0000-0000-0000-000000000003', 'ba000000-0000-0000-0000-000000000001', 'Computer Networks', 'CS303', 'CN', FALSE),
    ('s0000000-0000-0000-0000-000000000004', 'ba000000-0000-0000-0000-000000000001', 'Design & Analysis of Algorithms', 'CS304', 'DA', FALSE),
    ('s0000000-0000-0000-0000-000000000005', 'ba000000-0000-0000-0000-000000000001', 'Probability & Statistics', 'MA301', 'PS', FALSE);

-- 7. Users (Student, Class Rep, Admin)
INSERT INTO users (id, college_id, batch_id, name, phone, email, role, channel, language, reminder_style)
VALUES
    ('u0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000001', 'ba000000-0000-0000-0000-000000000001', 'Aarav Patel', '+919812345678', 'aarav.patel@nitb.ac.in', 'student', 'whatsapp', 'en', 'balanced'),
    ('u0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000001', 'ba000000-0000-0000-0000-000000000001', 'Rohan Verma (CR)', '+919812345679', 'rohan.v@nitb.ac.in', 'class_rep', 'whatsapp', 'en', 'early_bird'),
    ('u0000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-000000000001', 'ba000000-0000-0000-0000-000000000001', 'Prof. Arvind Sundaram', '+919876543210', 'arvind.s@nitb.ac.in', 'faculty', 'whatsapp', 'en', 'balanced');

-- 8. User Preferences
INSERT INTO preferences (user_id, quiet_hours_enabled, quiet_hours_start, quiet_hours_end, morning_brief_enabled, morning_brief_time, min_attendance_target, walking_hostel_min)
VALUES
    ('u0000000-0000-0000-0000-000000000001', TRUE, '22:30', '07:00', TRUE, '07:45', 75, 8),
    ('u0000000-0000-0000-0000-000000000002', TRUE, '23:00', '06:30', TRUE, '07:30', 75, 6);

-- 9. Notification Rules
INSERT INTO notification_rules (user_id, subject_id, lead_time_minutes, is_enabled)
VALUES
    ('u0000000-0000-0000-0000-000000000001', NULL, 30, TRUE),
    ('u0000000-0000-0000-0000-000000000001', NULL, 10, TRUE),
    ('u0000000-0000-0000-0000-000000000001', NULL, 0, TRUE);

-- 10. Recurring Lecture Slots (Mon=1, Tue=2, Wed=3, Thu=4, Fri=5)
INSERT INTO lecture_slots (id, batch_id, subject_id, room_id, faculty_id, day_of_week, start_time, end_time)
VALUES
    -- Monday
    ('sl000000-0000-0000-0000-000000000001', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000001', 'r0000000-0000-0000-0000-000000000003', 'f0000000-0000-0000-0000-000000000001', 1, '09:00', '09:50'),
    ('sl000000-0000-0000-0000-000000000002', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000002', 'r0000000-0000-0000-0000-000000000001', 'f0000000-0000-0000-0000-000000000002', 1, '10:00', '10:50'),
    ('sl000000-0000-0000-0000-000000000003', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000003', 'r0000000-0000-0000-0000-000000000004', 'f0000000-0000-0000-0000-000000000003', 1, '11:45', '12:35'),
    ('sl000000-0000-0000-0000-000000000004', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000004', 'r0000000-0000-0000-0000-000000000002', 'f0000000-0000-0000-0000-000000000001', 1, '14:00', '15:30'),

    -- Tuesday
    ('sl000000-0000-0000-0000-000000000005', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000005', 'r0000000-0000-0000-0000-000000000001', 'f0000000-0000-0000-0000-000000000004', 2, '09:00', '09:50'),
    ('sl000000-0000-0000-0000-000000000006', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000001', 'r0000000-0000-0000-0000-000000000003', 'f0000000-0000-0000-0000-000000000001', 2, '10:00', '10:50'),
    ('sl000000-0000-0000-0000-000000000007', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000002', 'r0000000-0000-0000-0000-000000000002', 'f0000000-0000-0000-0000-000000000002', 2, '11:45', '12:35'),

    -- Wednesday
    ('sl000000-0000-0000-0000-000000000008', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000003', 'r0000000-0000-0000-0000-000000000004', 'f0000000-0000-0000-0000-000000000003', 3, '09:00', '10:30'),
    ('sl000000-0000-0000-0000-000000000009', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000004', 'r0000000-0000-0000-0000-000000000001', 'f0000000-0000-0000-0000-000000000001', 3, '11:00', '11:50'),

    -- Thursday
    ('sl000000-0000-0000-0000-000000000010', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000005', 'r0000000-0000-0000-0000-000000000002', 'f0000000-0000-0000-0000-000000000004', 4, '09:00', '09:50'),
    ('sl000000-0000-0000-0000-000000000011', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000001', 'r0000000-0000-0000-0000-000000000003', 'f0000000-0000-0000-0000-000000000001', 4, '10:00', '10:50'),
    ('sl000000-0000-0000-0000-000000000012', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000002', 'r0000000-0000-0000-0000-000000000001', 'f0000000-0000-0000-0000-000000000002', 4, '14:00', '15:30'),

    -- Friday
    ('sl000000-0000-0000-0000-000000000013', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000004', 'r0000000-0000-0000-0000-000000000001', 'f0000000-0000-0000-0000-000000000001', 5, '09:00', '09:50'),
    ('sl000000-0000-0000-0000-000000000014', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000003', 'r0000000-0000-0000-0000-000000000004', 'f0000000-0000-0000-0000-000000000003', 5, '10:00', '10:50');

-- 11. Assignments / Exam Pins
INSERT INTO assignments (id, subject_id, title, due_date, due_time, is_exam, description)
VALUES
    ('a0000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000001', 'Pintos Kernel Threading Milestone 2', CURRENT_DATE + INTERVAL '2 days', '23:59', FALSE, 'Submit git tag and report to Moodle.'),
    ('a0000000-0000-0000-0000-000000000002', 's0000000-0000-0000-0000-000000000003', 'Packet Sniffer Lab Report', CURRENT_DATE + INTERVAL '5 days', '17:00', FALSE, 'Wireshark traces analysis.'),
    ('a0000000-0000-0000-0000-000000000003', 's0000000-0000-0000-0000-000000000002', 'Mid-Term Exam (Relational Algebra & SQL)', CURRENT_DATE + INTERVAL '8 days', '09:00', TRUE, 'LHC-101 closed-book exam.');

-- 12. Realistic Sample Lecture Instances for TODAY and This Week
-- Generated dynamically for current date so live app instantly has rich data
INSERT INTO lecture_instances (id, slot_id, batch_id, subject_id, room_id, faculty_id, date, start_time, end_time, status, note)
VALUES
    -- Past or early lecture today
    ('i0000000-0000-0000-0000-000000000001', 'sl000000-0000-0000-0000-000000000001', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000001', 'r0000000-0000-0000-0000-000000000003', 'f0000000-0000-0000-0000-000000000001', CURRENT_DATE, '09:00', '09:50', 'scheduled', 'Virtual memory paging algorithms'),
    -- Mid lecture today with room change broadcast
    ('i0000000-0000-0000-0000-000000000002', 'sl000000-0000-0000-0000-000000000002', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000002', 'r0000000-0000-0000-0000-000000000004', 'f0000000-0000-0000-0000-000000000002', CURRENT_DATE, '10:00', '10:50', 'room_changed', 'Projector fault in LHC-204; shifted to Systems Lab 2'),
    -- Next Up lecture today
    ('i0000000-0000-0000-0000-000000000003', 'sl000000-0000-0000-0000-000000000003', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000003', 'r0000000-0000-0000-0000-000000000001', 'f0000000-0000-0000-0000-000000000003', CURRENT_DATE, '11:45', '12:35', 'scheduled', 'TCP Congestion Control & Reno vs Vegas'),
    -- Afternoon lecture today (Cancelled)
    ('i0000000-0000-0000-0000-000000000004', 'sl000000-0000-0000-0000-000000000004', 'ba000000-0000-0000-0000-000000000001', 's0000000-0000-0000-0000-000000000004', 'r0000000-0000-0000-0000-000000000002', 'f0000000-0000-0000-0000-000000000001', CURRENT_DATE, '14:00', '15:30', 'cancelled', 'Prof. Arvind at Senate meeting; makeup on Friday');

-- 13. Change Events (for the Cast Stamp & Alerts Feed)
INSERT INTO change_events (id, instance_id, broadcaster_id, change_type, old_data, new_data, note, broadcast_at)
VALUES
    (
        'e0000000-0000-0000-0000-000000000001',
        'i0000000-0000-0000-0000-000000000002',
        'u0000000-0000-0000-0000-000000000002',
        'room_changed',
        '{"room_code": "LHC-204", "building": "LHC"}',
        '{"room_code": "Systems Lab 2", "building": "CS-BLOCK"}',
        'Projector bulb blown in LHC-204. Dr. Meenakshi shifted class to Systems Lab 2.',
        NOW() - INTERVAL '35 minutes'
    ),
    (
        'e0000000-0000-0000-0000-000000000002',
        'i0000000-0000-0000-0000-000000000004',
        'u0000000-0000-0000-0000-000000000002',
        'cancelled',
        '{"status": "scheduled"}',
        '{"status": "cancelled"}',
        'Prof. Arvind attending Academic Senate. Go library or canteen.',
        NOW() - INTERVAL '15 minutes'
    );

-- 14. Seed Attendance History (for realistic percentage and threshold warnings)
INSERT INTO attendance (user_id, instance_id, status, notes)
VALUES
    ('u0000000-0000-0000-0000-000000000001', 'i0000000-0000-0000-0000-000000000001', 'attended', 'Arrived 2 min early');
