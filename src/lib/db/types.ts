// ============================================================================
// EDUCAST DATA TYPES & INTERFACES
// ============================================================================

export type UserRole = "student" | "class_rep" | "faculty" | "admin";
export type NotificationChannel = "whatsapp" | "sms" | "push";
export type ReminderStyle = "early_bird" | "balanced" | "last_call";
export type LectureStatus = "scheduled" | "cancelled" | "room_changed" | "moved" | "online" | "extra_class";
export type ChangeType = "cancelled" | "room_changed" | "moved" | "online" | "extra_class" | "started" | "ended";
export type AttendanceStatus = "attended" | "skipped" | "late";
export type FlagType = "prof_not_arrived" | "running_late";
export type JobStatus = "pending" | "processing" | "sent" | "failed" | "cancelled";
export type DeliveryStatus = "queued" | "sent" | "delivered" | "read" | "failed";
export type LectureState = "upcoming" | "in_progress" | "concluded";

export interface User {
  id: string;
  college_id: string;
  batch_id: string;
  name: string;
  phone: string;
  roll_no?: string;        // 13-digit roll number e.g. "2400320100289"
  faculty_id?: string;     // e.g. "PROF101"
  password?: string;
  year?: 1 | 2 | 3 | 4;
  semester?: 1 | 3 | 5 | 7;
  section?: string;        // e.g. "CSE-11", "CSE-15"
  email?: string;
  role: UserRole;
  channel: NotificationChannel;
  language: "en" | "hi";
  reminder_style: ReminderStyle;
  created_at?: string;
}

export interface College {
  id: string;
  name: string;
  code: string;
  city: string;
  timezone: string;
}

export interface Building {
  id: string;
  college_id: string;
  name: string;
  code: string;
  default_walk_from_hostel_min: number;
}

export interface Room {
  id: string;
  building_id: string;
  code: string;
  floor: number;
  capacity: number;
}

export interface Batch {
  id: string;
  college_id: string;
  name: string;
  code: string;
  academic_year: string;
  year: 1 | 2 | 3 | 4;
  semester: 1 | 3 | 5 | 7;
  section: string;
  default_room_code?: string;
}

export interface Faculty {
  id: string;
  college_id: string;
  faculty_id: string;
  name: string;
  title: string;
  department: string;
  phone?: string;
  email?: string;
  office_room_id?: string;
}

export interface Subject {
  id: string;
  batch_id?: string;
  year?: 1 | 2 | 3 | 4;
  semester?: 1 | 3 | 5 | 7;
  name: string;
  code: string;
  monogram: string;
  is_muted?: boolean;
}

export interface LectureSlot {
  id: string;
  batch_id: string;
  subject_id: string;
  room_id: string;
  faculty_id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  is_active: boolean;
}

export interface LectureInstance {
  id: string;
  slot_id?: string;
  batch_id: string;
  year?: 1 | 2 | 3 | 4;
  semester?: 1 | 3 | 5 | 7;
  section?: string;
  period_number?: number; // 1 to 8
  subject_id: string;
  room_id: string;
  faculty_id: string;
  date: string;
  start_time: string;
  end_time: string;
  status: LectureStatus;
  note?: string;

  // Pedagogical Faculty Tracking
  unit_number?: string;    // e.g. "Unit 3"
  unit_name?: string;      // e.g. "Relational Query Optimization"
  topic_planned?: string;  // e.g. "Heuristic Query Optimization & Cost Models"
  topic_discussed?: string;// e.g. "Completed Section 3.2. Covered cost models. Exercise 3.4 due Wednesday"
  lecture_state?: LectureState;
  started_at?: string;
  ended_at?: string;

  // Hydrated fields
  subject?: Subject;
  room?: Room;
  building?: Building;
  faculty?: Faculty;
  change_event?: ChangeEvent;
  assignment_pin?: Assignment;
  attendance_status?: AttendanceStatus;
  prof_flag_count?: number;
}

export interface HolidayEntry {
  date: string; // YYYY-MM-DD
  reason: string;
  declared_by?: string;
}

export interface TopicLogEntry {
  id: string;
  date: string; // YYYY-MM-DD
  lecture_id: string;
  unit_number?: string;
  unit_name?: string;
  topic_taught: string;
  faculty_id: string;
  faculty_name: string;
  logged_at: string;
}

export interface CalendarDayInfo {
  date: string;
  dayOfWeek: number; // 0=Sun, 1=Mon ... 6=Sat
  isWeekend: boolean; // Sat or Sun
  isHoliday: boolean;
  holidayReason?: string;
  lecturesCount: number;
}

export interface ChangeEvent {
  id: string;
  instance_id: string;
  broadcaster_id: string;
  broadcaster_name?: string;
  broadcaster_role?: string;
  change_type: ChangeType;
  old_data: {
    room_code?: string;
    building?: string;
    start_time?: string;
    end_time?: string;
    status?: string;
  };
  new_data: {
    room_code?: string;
    building?: string;
    start_time?: string;
    end_time?: string;
    status?: string;
    online_link?: string;
    unit_number?: string;
    unit_name?: string;
    topic_planned?: string;
    topic_discussed?: string;
  };
  note?: string;
  broadcast_at: string;
}

export interface Assignment {
  id: string;
  subject_id: string;
  title: string;
  due_date: string;
  due_time?: string;
  is_exam: boolean;
  description?: string;
}

export interface AttendanceRecord {
  id: string;
  user_id: string;
  instance_id: string;
  status: AttendanceStatus;
  notes?: string;
  marked_at: string;
}

export interface UserPreferences {
  user_id: string;
  quiet_hours_enabled: boolean;
  quiet_hours_start: string;
  quiet_hours_end: string;
  exam_mode: boolean;
  holiday_mode: boolean;
  morning_brief_enabled: boolean;
  morning_brief_time: string;
  min_attendance_target: number;
  walking_hostel_min: number;
}

export interface StudentFlag {
  id: string;
  user_id: string;
  instance_id: string;
  flag_type: FlagType;
  created_at: string;
}

export interface NotificationJob {
  id: string;
  user_id: string;
  instance_id: string;
  change_event_id?: string;
  channel: NotificationChannel;
  run_at: string;
  status: JobStatus;
  attempts: number;
  max_attempts: number;
  last_error?: string;
  idempotency_key: string;
  payload: {
    recipient_phone: string;
    template_name: string;
    language: "en" | "hi";
    variables: Record<string, string>;
    bypass_quiet_hours?: boolean;
  };
}

export interface DeliveryLog {
  id: string;
  job_id: string;
  user_id: string;
  channel: NotificationChannel;
  provider_message_id: string;
  status: DeliveryStatus;
  error_message?: string;
  created_at: string;
}

export interface SemesterLectureDetail {
  id: string;
  lectureNumber: number;
  date: string;
  dayName: string;
  startTime: string;
  endTime: string;
  periodNumber?: number;
  roomId: string;
  roomCode: string;
  facultyName: string;
  facultyId: string;
  unitNumber: string;
  unitName: string;
  topic: string;
  topicDiscussed?: string;
  status: "conducted" | "in_progress" | "upcoming";
  isConducted: boolean;
  isLive: boolean;
  hasCustomLog: boolean;
}

export interface SubjectSemesterReport {
  subjectId: string;
  subjectCode: string;
  subjectName: string;
  monogram: string;
  roomCode: string;
  facultyName: string;
  facultyId: string;
  section: string;
  totalLectures: number;
  conductedCount: number;
  upcomingCount: number;
  completionPercent: number;
  lectures: SemesterLectureDetail[];
}
