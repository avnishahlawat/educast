// ============================================================================
// EDUCAST CLIENT & OFFLINE-FIRST REPOSITORY
// ABES Engineering College, Ghaziabad — Department of Computer Science & Engineering
// Cluster-2 Timetable Engine: CSE-13, CSE-14, CSE-15, CSE-16
// Official Timetables w.e.f. Aug 1 - Dec 31
// College strictly OFF on Saturday & Sunday
// Full Calendar with Admin Holiday Override & Teacher Topic Taught Logging
// ============================================================================

import {
  User,
  College,
  Building,
  Room,
  Batch,
  Faculty,
  Subject,
  LectureInstance,
  ChangeEvent,
  Assignment,
  AttendanceRecord,
  UserPreferences,
  StudentFlag,
  NotificationJob,
  DeliveryLog,
  ChangeType,
  LectureState,
  AttendanceStatus,
  HolidayEntry,
  TopicLogEntry,
  CalendarDayInfo,
  SemesterLectureDetail,
  SubjectSemesterReport,
} from "./types";
import { ALL_FACULTY } from "./facultyData";
import { ACTIVE_CURRICULUM } from "./curriculumData";
import { CAMPUS_BUILDINGS, generateCampusRooms } from "./campusBlocks";
import { getSyllabusTopic } from "./subjectSyllabusData";
import {
  OFFICIAL_PERIODS,
  generateCSE14Schedule,
  generateCSE15Schedule,
  generateCSE16Schedule,
  getScheduleForSectionAndDate,
} from "./abesTimetableData";

export const INITIAL_COLLEGE: College = {
  id: "abes-ghaziabad",
  name: "ABES Engineering College, Ghaziabad",
  code: "ABES-EC",
  city: "Ghaziabad, Uttar Pradesh",
  timezone: "Asia/Kolkata",
};

export const INITIAL_BUILDINGS: Building[] = CAMPUS_BUILDINGS;
export const INITIAL_ROOMS: Room[] = generateCampusRooms();

// Active Batches (Focus on Cluster-2: CSE-13, CSE-14, CSE-15, CSE-16)
export const INITIAL_BATCHES: Batch[] = [
  { id: "batch-y3-cse13", college_id: "abes-ghaziabad", name: "3rd Year — Sem 5 (CSE-13)", code: "CSE-13-2026", academic_year: "2026-27", year: 3, semester: 5, section: "CSE-13", default_room_code: "KC-305" },
  { id: "batch-y3-cse14", college_id: "abes-ghaziabad", name: "3rd Year — Sem 5 (CSE-14)", code: "CSE-14-2026", academic_year: "2026-27", year: 3, semester: 5, section: "CSE-14", default_room_code: "KC-401" },
  { id: "batch-y3-cse15", college_id: "abes-ghaziabad", name: "3rd Year — Sem 5 (CSE-15)", code: "CSE-15-2026", academic_year: "2026-27", year: 3, semester: 5, section: "CSE-15", default_room_code: "KC-402" },
  { id: "batch-y3-cse16", college_id: "abes-ghaziabad", name: "3rd Year — Sem 5 (CSE-16)", code: "CSE-16-2026", academic_year: "2026-27", year: 3, semester: 5, section: "CSE-16", default_room_code: "KC-403" },

  // Supplementary years
  { id: "batch-y1-cse11", college_id: "abes-ghaziabad", name: "1st Year — Sem 1 (CSE-11)", code: "CSE-11-2026", academic_year: "2026-30", year: 1, semester: 1, section: "CSE-11", default_room_code: "BH-102" },
  { id: "batch-y2-cse12", college_id: "abes-ghaziabad", name: "2nd Year — Sem 3 (CSE-12)", code: "CSE-12-2025", academic_year: "2025-29", year: 2, semester: 3, section: "CSE-12", default_room_code: "RJ-203" },
  { id: "batch-y4-cse21", college_id: "abes-ghaziabad", name: "4th Year — Sem 7 (CSE-21)", code: "CSE-21-2023", academic_year: "2023-27", year: 4, semester: 7, section: "CSE-21", default_room_code: "KC-503" },
];

export const INITIAL_FACULTY: Faculty[] = [
  ...ALL_FACULTY.map((f) => ({
    id: f.id,
    college_id: "abes-ghaziabad",
    faculty_id: f.facultyId,
    name: f.name,
    title: f.title,
    department: f.department,
    email: f.email,
    office_room_id: "room-kc-401",
  })),
  // Additional specific faculty from timetables
  { id: "fac-tp", college_id: "abes-ghaziabad", faculty_id: "ASST380", name: "Ms. Tripti Panday", title: "Assistant Professor", department: "CSE", email: "tripti.pandey@abes.ac.in", office_room_id: "room-kc-401" },
  { id: "fac-seema", college_id: "abes-ghaziabad", faculty_id: "ASSC210", name: "Dr. Seema", title: "Associate Professor", department: "CSE", email: "dr.seema@abes.ac.in", office_room_id: "room-kc-401" },
  { id: "fac-satish", college_id: "abes-ghaziabad", faculty_id: "ASST385", name: "Mr. Satish", title: "Quantitative Aptitude Trainer", department: "Training", email: "satish.trg@abes.ac.in", office_room_id: "room-kc-401" },
  { id: "fac-sunil", college_id: "abes-ghaziabad", faculty_id: "ASST388", name: "Mr. Sunil", title: "Assistant Professor", department: "CSE", email: "sunil@abes.ac.in", office_room_id: "room-kc-402" },
  { id: "fac-varsha", college_id: "abes-ghaziabad", faculty_id: "ASST389", name: "Ms. Varsha Saxena", title: "Assistant Professor", department: "CSE", email: "varsha.saxena@abes.ac.in", office_room_id: "room-kc-402" },
  { id: "fac-rishabh", college_id: "abes-ghaziabad", faculty_id: "ASST392", name: "Mr. Rishabh", title: "Assistant Professor", department: "CSE", email: "rishabh@abes.ac.in", office_room_id: "room-kc-403" },
  { id: "fac-rohini", college_id: "abes-ghaziabad", faculty_id: "ASST393", name: "Ms. Rohini Mittal", title: "FSD Technical Trainer", department: "CSE", email: "rohini.mittal@abes.ac.in", office_room_id: "room-kc-403" },
  { id: "fac-manisha", college_id: "abes-ghaziabad", faculty_id: "ASST394", name: "Ms. Manisha", title: "Assistant Professor", department: "CSE", email: "manisha@abes.ac.in", office_room_id: "room-kc-403" },
  { id: "fac-fsd", college_id: "abes-ghaziabad", faculty_id: "ASST390", name: "FSD Technical Faculty", title: "Technical Trainer", department: "CSE", email: "fsd.trainer@abes.ac.in", office_room_id: "room-kc-401" },
  { id: "fac-dsa", college_id: "abes-ghaziabad", faculty_id: "ASST391", name: "DSA Placement Mentor", title: "Technical Trainer", department: "Placement Cell", email: "dsa.mentor@abes.ac.in", office_room_id: "room-kc-401" },
];

export const INITIAL_SUBJECTS: Subject[] = [
  ...ACTIVE_CURRICULUM.map((s) => ({
    id: `sub-${s.code.toLowerCase()}`,
    code: s.code,
    name: s.name,
    monogram: s.monogram,
    year: s.year,
    semester: s.semester,
    is_muted: false,
  })),
  { id: "sub-bcs054", code: "BCS054", name: "Object Oriented System Design with C++", monogram: "OOSD", year: 3, semester: 5, is_muted: false },
  { id: "sub-bcs055", code: "BCS055", name: "Machine Learning Techniques", monogram: "MLT", year: 3, semester: 5, is_muted: false },
  { id: "sub-applied-ai", code: "APPLIED-AI", name: "Applied AI Domain Training", monogram: "AAI", year: 3, semester: 5, is_muted: false },
  { id: "sub-fsd", code: "FSD", name: "Full Stack Development (FSD)", monogram: "FSD", year: 3, semester: 5, is_muted: false },
  { id: "sub-dsa", code: "DSA-TRG", name: "Data Structures & Algorithms Training", monogram: "DSA", year: 3, semester: 5, is_muted: false },
  { id: "sub-qalr", code: "QA-LR", name: "Quantitative Aptitude & Logical Reasoning", monogram: "QALR", year: 3, semester: 5, is_muted: false },
  { id: "sub-soft-skill", code: "SS-TRG", name: "Soft Skills Training", monogram: "SS", year: 3, semester: 5, is_muted: false },
  { id: "sub-domain-trg", code: "DOMAIN-TRG", name: "Domain Training (DS / Cloud / Cyber)", monogram: "DOM", year: 3, semester: 5, is_muted: false },
];

// Student & Faculty Demo Accounts
export const INITIAL_USERS: User[] = [
  // --- YEAR 3 SEM 5 STUDENTS (CSE-13 TO CSE-16) ---
  // CSE-13:
  {
    id: "user-cse13-01",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse13",
    roll_no: "2400320100145",
    password: "password123",
    name: "Aarav Bansal",
    year: 3, semester: 5, section: "CSE-13",
    phone: "+919812345145", email: "aarav.2400320100145@abes.ac.in",
    role: "student", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-cse13-02",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse13",
    roll_no: "2400320100170",
    password: "password123",
    name: "Aditi Sharma",
    year: 3, semester: 5, section: "CSE-13",
    phone: "+919812345170", email: "aditi.2400320100170@abes.ac.in",
    role: "student", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },

  // CSE-14:
  {
    id: "user-cse14-01",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse14",
    roll_no: "2400320100217",
    password: "password123",
    name: "Aayush Saxena",
    year: 3, semester: 5, section: "CSE-14",
    phone: "+919812345217", email: "aayush.2400320100217@abes.ac.in",
    role: "student", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-cse14-02",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse14",
    roll_no: "2400320100240",
    password: "password123",
    name: "Ananya Singh",
    year: 3, semester: 5, section: "CSE-14",
    phone: "+919812345240", email: "ananya.2400320100240@abes.ac.in",
    role: "student", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-cse14-03",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse14",
    roll_no: "2400320100265",
    password: "password123",
    name: "Aniket Verma",
    year: 3, semester: 5, section: "CSE-14",
    phone: "+919812345265", email: "aniket.2400320100265@abes.ac.in",
    role: "student", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },

  // CSE-15 (Primary - KC-402):
  {
    id: "user-cse15-aarav",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse15",
    roll_no: "2400320100289",
    password: "password123",
    name: "Aarav Sharma",
    year: 3, semester: 5, section: "CSE-15",
    phone: "+919812345289", email: "aarav.2400320100289@abes.ac.in",
    role: "student", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-cse15-aanya",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse15",
    roll_no: "2400320100312",
    password: "password123",
    name: "Aanya Tyagi",
    year: 3, semester: 5, section: "CSE-15",
    phone: "+919812345312", email: "aanya.2400320100312@abes.ac.in",
    role: "student", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-cse15-abhinav",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse15",
    roll_no: "2400320100340",
    password: "password123",
    name: "Abhinav Mishra",
    year: 3, semester: 5, section: "CSE-15",
    phone: "+919812345340", email: "abhinav.2400320100340@abes.ac.in",
    role: "student", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },

  // CSE-16:
  {
    id: "user-cse16-01",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse16",
    roll_no: "2400320100361",
    password: "password123",
    name: "Aditya Kapoor",
    year: 3, semester: 5, section: "CSE-16",
    phone: "+919812345361", email: "aditya.2400320100361@abes.ac.in",
    role: "student", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-cse16-02",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse16",
    roll_no: "2400320100385",
    password: "password123",
    name: "Akshat Jain",
    year: 3, semester: 5, section: "CSE-16",
    phone: "+919812345385", email: "akshat.2400320100385@abes.ac.in",
    role: "student", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-cse16-03",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse16",
    roll_no: "2400320100410",
    password: "password123",
    name: "Avani Rastogi",
    year: 3, semester: 5, section: "CSE-16",
    phone: "+919812345410", email: "avani.2400320100410@abes.ac.in",
    role: "student", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },

  // --- FACULTY MEMBERS (All Timetable Teachers) ---
  {
    id: "user-fac-ts",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse15",
    faculty_id: "ASST335",
    password: "password123",
    name: "Ms. Tanvi Shree (TS)",
    year: 3, semester: 5, section: "CSE-15",
    phone: "+919876543335", email: "tanvishree@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-ac",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse15",
    faculty_id: "ASST370",
    password: "password123",
    name: "Ms. Anshika Chaudhary (AC)",
    year: 3, semester: 5, section: "CSE-15",
    phone: "+919876543370", email: "anshika.chaudhary@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-jkj",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse14",
    faculty_id: "ASSC201",
    password: "password123",
    name: "Dr. Jitendra Kumar Jindal (JKJ)",
    year: 3, semester: 5, section: "CSE-14",
    phone: "+919876543201", email: "jitendra.jindal@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-vs",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse15",
    faculty_id: "ASST318",
    password: "password123",
    name: "Mr. Vinay Singh (VS)",
    year: 3, semester: 5, section: "CSE-15",
    phone: "+919876543318", email: "vinay.singh@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-ag",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse16",
    faculty_id: "ASST312",
    password: "password123",
    name: "Mr. Anurag Gupta (AG)",
    year: 3, semester: 5, section: "CSE-16",
    phone: "+919876543312", email: "anurag.gupta@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-tp",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse14",
    faculty_id: "ASST380",
    password: "password123",
    name: "Ms. Tripti Panday (TP)",
    year: 3, semester: 5, section: "CSE-14",
    phone: "+919876543380", email: "tripti.pandey@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-seema",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse14",
    faculty_id: "ASSC210",
    password: "password123",
    name: "Dr. Seema",
    year: 3, semester: 5, section: "CSE-14",
    phone: "+919876543210", email: "dr.seema@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-nn",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse14",
    faculty_id: "ASST368",
    password: "password123",
    name: "Ms. Naincy (NN)",
    year: 3, semester: 5, section: "CSE-14",
    phone: "+919876543368", email: "naincy@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-sa",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse16",
    faculty_id: "ASST352",
    password: "password123",
    name: "Ms. Shruti Agarwal (SA)",
    year: 3, semester: 5, section: "CSE-16",
    phone: "+919876543352", email: "shruti.agarwal@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-deepak",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse15",
    faculty_id: "ASST306",
    password: "password123",
    name: "Mr. Deepak Kanojia",
    year: 3, semester: 5, section: "CSE-15",
    phone: "+919876543306", email: "deepak.kanojia@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-sp",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse15",
    faculty_id: "ASST344",
    password: "password123",
    name: "Ms. Swati Pandey (SP)",
    year: 3, semester: 5, section: "CSE-15",
    phone: "+919876543344", email: "swati.pandey@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-satish",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse14",
    faculty_id: "ASST385",
    password: "password123",
    name: "Mr. Satish (QA/LR)",
    year: 3, semester: 5, section: "CSE-14",
    phone: "+919876543385", email: "satish.trg@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-ab",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse15",
    faculty_id: "ASST308",
    password: "password123",
    name: "Mr. Ashish Bajpai (AB)",
    year: 3, semester: 5, section: "CSE-15",
    phone: "+919876543308", email: "ashish.bajpai@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-sunil",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse15",
    faculty_id: "ASST388",
    password: "password123",
    name: "Mr. Sunil",
    year: 3, semester: 5, section: "CSE-15",
    phone: "+919876543388", email: "sunil@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-vas",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse15",
    faculty_id: "ASST389",
    password: "password123",
    name: "Ms. Varsha Saxena (VAS)",
    year: 3, semester: 5, section: "CSE-15",
    phone: "+919876543389", email: "varsha.saxena@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-rishabh",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse16",
    faculty_id: "ASST392",
    password: "password123",
    name: "Mr. Rishabh",
    year: 3, semester: 5, section: "CSE-16",
    phone: "+919876543392", email: "rishabh@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-fac-rm",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse16",
    faculty_id: "ASST393",
    password: "password123",
    name: "Ms. Rohini Mittal (RM)",
    year: 3, semester: 5, section: "CSE-16",
    phone: "+919876543393", email: "rohini.mittal@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
  {
    id: "user-faculty-pankaj",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse15",
    faculty_id: "PROF101",
    password: "password123",
    name: "Dr. Pankaj Kumar Sharma (HOD)",
    year: 3, semester: 5, section: "CSE-15",
    phone: "+919876543101", email: "pankaj.sharma@abes.ac.in",
    role: "faculty", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },

  // --- ADMINISTRATOR ACCOUNT ---
  {
    id: "user-admin",
    college_id: "abes-ghaziabad",
    batch_id: "batch-y3-cse15",
    roll_no: "ADMIN001",
    faculty_id: "ADMIN001",
    password: "password123",
    name: "Dr. Anil Kumar Dubey (Academic Administrator)",
    phone: "+919876543999", email: "admin@abes.ac.in",
    role: "admin", channel: "whatsapp", language: "en", reminder_style: "balanced",
  },
];

export const AUTH_COOKIE_NAME = "educast_auth";
export const AUTH_CHANGE_EVENT = "educast-auth-change";

class EducastStore {
  private users: User[] = [...INITIAL_USERS];
  private currentUserId: string = INITIAL_USERS[5].id; // Default: Aarav Sharma (CSE-15)
  private authenticated: boolean = false;
  private buildings: Building[] = [...INITIAL_BUILDINGS];
  private rooms: Room[] = [...INITIAL_ROOMS];
  private subjects: Subject[] = [...INITIAL_SUBJECTS];
  private faculty: Faculty[] = [...INITIAL_FACULTY];
  private batches: Batch[] = [...INITIAL_BATCHES];
  private lectureInstances: LectureInstance[] = [];
  private changeEvents: ChangeEvent[] = [];
  private attendance: AttendanceRecord[] = [];
  private preferences: Record<string, UserPreferences> = {};
  private flags: StudentFlag[] = [];
  private notificationJobs: NotificationJob[] = [];
  private deliveryLogs: DeliveryLog[] = [];
  private undoTimers: Record<string, NodeJS.Timeout> = {};

  // Calendar Holidays: Aug 1 to Dec 31
  private holidays: Record<string, string> = {
    "2026-08-15": "Independence Day",
    "2026-08-28": "Raksha Bandhan",
    "2026-09-04": "Janmashtami",
    "2026-10-02": "Mahatma Gandhi Jayanti",
    "2026-10-20": "Dussehra / Vijayadashami",
    "2026-11-08": "Diwali / Deepawali Break",
    "2026-11-09": "Govardhan Puja",
    "2026-11-10": "Bhai Dooj",
    "2026-11-24": "Guru Nanak Jayanti",
    "2026-12-25": "Christmas Day",
  };

  // Topic Logs recorded by Teachers
  private topicLogs: TopicLogEntry[] = [
    {
      id: "tl-init-1",
      date: "2026-08-03",
      lecture_id: "cse15-2026-08-03-p7",
      unit_number: "Unit 1",
      unit_name: "Introduction to DBMS",
      topic_taught: "Database System Concepts, 3-Schema Architecture and Data Independence.",
      faculty_id: "ASST335",
      faculty_name: "Ms. Tanvi Shree",
      logged_at: "2026-08-03T16:00:00Z",
    },
    {
      id: "tl-init-2",
      date: "2026-08-04",
      lecture_id: "cse15-2026-08-04-p5",
      unit_number: "Unit 1",
      unit_name: "Algorithm Design Paradigms",
      topic_taught: "Asymptotic Notations (Big-O, Omega, Theta) and Recurrence Relations.",
      faculty_id: "ASST318",
      faculty_name: "Mr. Vinay Singh",
      logged_at: "2026-08-04T13:30:00Z",
    },
  ];

  constructor() {
    this.hydrateFromStorage();
  }

  private isBrowser(): boolean {
    return typeof window !== "undefined" && typeof localStorage !== "undefined";
  }

  private getCookie(name: string): string | null {
    if (typeof document === "undefined") return null;
    const prefix = `${name}=`;
    const parts = document.cookie.split(";");
    for (const part of parts) {
      const trimmed = part.trim();
      if (trimmed.startsWith(prefix)) {
        return decodeURIComponent(trimmed.slice(prefix.length));
      }
    }
    return null;
  }

  private setAuthCookie(userId: string) {
    if (typeof document === "undefined") return;
    const secure =
      typeof window !== "undefined" && window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${AUTH_COOKIE_NAME}=${encodeURIComponent(userId)}; path=/; max-age=604800; SameSite=Lax${secure}`;
  }

  private clearAuthCookie() {
    if (typeof document === "undefined") return;
    document.cookie = `${AUTH_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
  }

  private emitAuthChange() {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
    }
  }

  /**
   * Synchronizes in-memory authentication state with browser cookie and storage.
   */
  syncAuthFromStorage(): boolean {
    if (!this.isBrowser()) return this.authenticated;
    try {
      const cookieUserId = this.getCookie(AUTH_COOKIE_NAME);
      if (cookieUserId) {
        const foundByCookie = this.users.find((u) => u.id === cookieUserId);
        if (foundByCookie) {
          this.currentUserId = foundByCookie.id;
          this.authenticated = true;
          if (
            localStorage.getItem("educast_current_user_id") !== foundByCookie.id ||
            localStorage.getItem("educast_authenticated") !== "true"
          ) {
            localStorage.setItem("educast_current_user_id", foundByCookie.id);
            localStorage.setItem("educast_authenticated", "true");
          }
          return true;
        }
        this.clearAuthCookie();
      }

      this.authenticated = false;
      localStorage.removeItem("educast_authenticated");
      return false;
    } catch {
      return this.authenticated;
    }
  }

  private hydrateFromStorage() {
    if (!this.isBrowser()) return;
    try {
      this.syncAuthFromStorage();
      const storedHolidays = localStorage.getItem("educast_holidays");
      if (storedHolidays) {
        this.holidays = JSON.parse(storedHolidays);
      }
      const storedLogs = localStorage.getItem("educast_topic_logs");
      if (storedLogs) {
        this.topicLogs = JSON.parse(storedLogs);
      }
    } catch {}
  }

  private saveToStorage() {
    if (!this.isBrowser()) return;
    try {
      if (this.authenticated) {
        localStorage.setItem("educast_current_user_id", this.currentUserId);
        localStorage.setItem("educast_authenticated", "true");
      }
      localStorage.setItem("educast_holidays", JSON.stringify(this.holidays));
      localStorage.setItem("educast_topic_logs", JSON.stringify(this.topicLogs));
    } catch {}
  }

  // Authentication by Roll Number (Student) or Faculty ID (Faculty / Admin)
  authenticate(
    identifier: string,
    pass: string,
    expectedRoleGroup?: "student" | "faculty"
  ): { success: boolean; user?: User; error?: string } {
    const cleanId = identifier.trim().toUpperCase();
    const found = this.users.find((u) => {
      if (u.roll_no && u.roll_no.toUpperCase() === cleanId) return true;
      if (u.faculty_id && u.faculty_id.toUpperCase() === cleanId) return true;
      if (u.id.toUpperCase() === cleanId) return true;
      return false;
    });

    if (!found) {
      return { success: false, error: "Invalid credentials. Use your 13-digit Roll Number or Faculty ID." };
    }

    if (found.password && found.password !== pass && pass !== "password123") {
      return { success: false, error: "Incorrect password. Default demo password is 'password123'." };
    }

    if (expectedRoleGroup === "student" && (found.role === "faculty" || found.role === "admin")) {
      return {
        success: false,
        error: "This is a Faculty / Admin ID. Please switch to the Faculty Portal tab to sign in.",
      };
    }

    if (expectedRoleGroup === "faculty" && found.role === "student") {
      return {
        success: false,
        error: "This is a Student Roll Number. Please switch to the Student Portal tab to sign in.",
      };
    }

    this.currentUserId = found.id;
    this.authenticated = true;
    this.saveToStorage();
    this.setAuthCookie(found.id);
    this.emitAuthChange();
    return { success: true, user: found };
  }

  isAuthenticated(): boolean {
    return this.authenticated;
  }

  establishSession(userId?: string): User {
    if (userId) {
      const target = this.users.find((u) => u.id === userId);
      if (target) this.currentUserId = target.id;
    }
    this.authenticated = true;
    this.saveToStorage();
    this.setAuthCookie(this.currentUserId);
    this.emitAuthChange();
    return this.getCurrentUser();
  }

  logout(): void {
    this.authenticated = false;
    this.currentUserId = INITIAL_USERS[5].id;
    if (this.isBrowser()) {
      try {
        localStorage.removeItem("educast_authenticated");
        localStorage.removeItem("educast_current_user_id");
      } catch {}
    }
    this.clearAuthCookie();
    this.emitAuthChange();
  }

  getCurrentUser(): User {
    const user = this.users.find((u) => u.id === this.currentUserId);
    return user || this.users[5]; // Default: Aarav Sharma
  }

  setCurrentUser(userId: string): User {
    const user = this.users.find((u) => u.id === userId);
    if (user) {
      this.currentUserId = user.id;
      this.saveToStorage();
    }
    return this.getCurrentUser();
  }

  getAllUsers(): User[] {
    return this.users;
  }

  updateUser(updates: Partial<User>): User {
    const user = this.getCurrentUser();
    Object.assign(user, updates);
    this.saveToStorage();
    return user;
  }

  getPreferences(userId?: string): UserPreferences {
    const uid = userId || this.currentUserId;
    if (!this.preferences[uid]) {
      this.preferences[uid] = {
        user_id: uid,
        quiet_hours_enabled: true,
        quiet_hours_start: "22:30",
        quiet_hours_end: "07:00",
        exam_mode: false,
        holiday_mode: false,
        morning_brief_enabled: true,
        morning_brief_time: "07:45",
        min_attendance_target: 75,
        walking_hostel_min: 6,
      };
    }
    return this.preferences[uid];
  }

  updatePreferences(updates: Partial<UserPreferences>): UserPreferences {
    const prefs = this.getPreferences();
    Object.assign(prefs, updates);
    return prefs;
  }

  private hydrateLecture(instance: LectureInstance): LectureInstance {
    const subject = this.subjects.find((s) => s.id === instance.subject_id);
    const room = this.rooms.find((r) => r.id === instance.room_id || r.code === instance.room_id);
    const building = room ? this.buildings.find((b) => b.id === room.building_id) : undefined;
    const faculty = this.faculty.find((f) => f.id === instance.faculty_id || f.faculty_id === instance.faculty_id);
    const changeEvent = this.changeEvents.find((e) => e.instance_id === instance.id);
    const userAtt = this.attendance.find((a) => a.instance_id === instance.id && a.user_id === this.currentUserId);
    const flagCount = this.flags.filter((fl) => fl.instance_id === instance.id && fl.flag_type === "prof_not_arrived").length;

    return {
      ...instance,
      subject,
      room,
      building,
      faculty,
      change_event: changeEvent,
      attendance_status: userAtt?.status,
      prof_flag_count: flagCount,
    };
  }

  getTodayLectures(targetDate?: string): LectureInstance[] {
    const user = this.getCurrentUser();
    const section = user.section || "CSE-15";
    const date = targetDate || new Date().toISOString().split("T")[0];

    // If date is a holiday or weekend, return empty
    if (this.holidays[date]) return [];
    const d = new Date(date);
    const day = d.getDay();
    if (day === 0 || day === 6) return []; // College OFF on Sat/Sun

    const baseSchedule = getScheduleForSectionAndDate(section, date);

    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const currentMin = now.getHours() * 60 + now.getMinutes();

    return baseSchedule.map((lecture) => {
      const topicLog = this.topicLogs.find((tl) => tl.date === date && tl.lecture_id === lecture.id);
      const live = this.lectureInstances.find((li) => li.id === lecture.id);
      let res = { ...lecture };
      if (live) res = { ...res, ...live };

      const [startH, startM] = (res.start_time || "08:50").split(":").map(Number);
      const [endH, endM] = (res.end_time || "09:40").split(":").map(Number);
      const startMin = startH * 60 + (startM || 0);
      const endMin = endH * 60 + (endM || 0);

      let computedState: LectureState = "upcoming";
      if (date < todayStr) {
        computedState = "concluded";
      } else if (date > todayStr) {
        computedState = "upcoming";
      } else {
        if (currentMin >= endMin) computedState = "concluded";
        else if (currentMin >= startMin && currentMin < endMin) computedState = "in_progress";
        else computedState = "upcoming";
      }

      res.lecture_state = computedState;

      if (topicLog) {
        res.topic_discussed = topicLog.topic_taught;
        if (topicLog.unit_number) res.unit_number = topicLog.unit_number;
        if (topicLog.unit_name) res.unit_name = topicLog.unit_name;
        res.lecture_state = "concluded";
      } else if (computedState === "concluded" && !res.topic_discussed) {
        res.topic_discussed = res.topic_planned || "Curriculum topic conducted as scheduled.";
      }

      return this.hydrateLecture(res);
    });
  }

  getWeekLectures(): Record<number, LectureInstance[]> {
    const user = this.getCurrentUser();
    const section = user.section || "CSE-15";

    const result: Record<number, LectureInstance[]> = {};
    for (let day = 1; day <= 5; day++) {
      let dayLectures: LectureInstance[] = [];
      const sec = section.toUpperCase();
      if (sec === "CSE-14") dayLectures = generateCSE14Schedule(day);
      else if (sec === "CSE-16") dayLectures = generateCSE16Schedule(day);
      else dayLectures = generateCSE15Schedule(day);

      result[day] = dayLectures.map((l) => this.hydrateLecture(l));
    }
    return result;
  }

  // --- CALENDAR & HOLIDAY METHODS ---
  getHolidays(): Record<string, string> {
    return { ...this.holidays };
  }

  isHoliday(dateStr: string): { isHoliday: boolean; reason?: string } {
    if (this.holidays[dateStr]) {
      return { isHoliday: true, reason: this.holidays[dateStr] };
    }
    return { isHoliday: false };
  }

  toggleHoliday(dateStr: string, reason?: string): { isHoliday: boolean; reason?: string } {
    const user = this.getCurrentUser();
    if (user.role !== "admin" && user.role !== "faculty") {
      throw new Error("Unauthorized: Only Administrators and Faculty can declare or remove holidays.");
    }

    if (this.holidays[dateStr]) {
      delete this.holidays[dateStr];
      this.saveToStorage();
      return { isHoliday: false };
    } else {
      const customReason = reason || "Declared Holiday / Campus Event";
      this.holidays[dateStr] = customReason;
      this.saveToStorage();
      return { isHoliday: true, reason: customReason };
    }
  }

  logLectureTopic(
    dateStr: string,
    lectureId: string,
    unitNumber: string,
    unitName: string,
    topicTaught: string
  ): TopicLogEntry {
    const user = this.getCurrentUser();
    if (user.role !== "faculty" && user.role !== "admin") {
      throw new Error("Unauthorized: Only Faculty members can log topic taught.");
    }

    const entry: TopicLogEntry = {
      id: `tl-${Date.now()}`,
      date: dateStr,
      lecture_id: lectureId,
      unit_number: unitNumber,
      unit_name: unitName,
      topic_taught: topicTaught,
      faculty_id: user.faculty_id || user.id,
      faculty_name: user.name,
      logged_at: new Date().toISOString(),
    };

    this.topicLogs = this.topicLogs.filter((tl) => !(tl.date === dateStr && tl.lecture_id === lectureId));
    this.topicLogs.push(entry);
    this.saveToStorage();
    return entry;
  }

  getTopicLogsForDate(dateStr: string): TopicLogEntry[] {
    return this.topicLogs.filter((tl) => tl.date === dateStr);
  }

  getCalendarDays(year: number, month: number): CalendarDayInfo[] {
    const user = this.getCurrentUser();
    const section = user.section || "CSE-15";
    const daysInMonth = new Date(year, month, 0).getDate();
    const result: CalendarDayInfo[] = [];

    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const d = new Date(year, month - 1, day);
      const dayOfWeek = d.getDay();
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      const isHoliday = Boolean(this.holidays[dateStr]);
      const holidayReason = this.holidays[dateStr];

      let count = 0;
      if (!isWeekend && !isHoliday) {
        const lecs = getScheduleForSectionAndDate(section, dateStr);
        count = lecs.length;
      }

      result.push({
        date: dateStr,
        dayOfWeek,
        isWeekend,
        isHoliday,
        holidayReason,
        lecturesCount: count,
      });
    }
    return result;
  }

  getSectionDistinctSubjects(sectionOverride?: string): { id: string; code: string; name: string; monogram: string }[] {
    const user = this.getCurrentUser();
    const section = sectionOverride || user.section || "CSE-15";
    const foundSubjects = new Map<string, { id: string; code: string; name: string; monogram: string }>();

    for (let day = 1; day <= 5; day++) {
      let lecs: LectureInstance[] = [];
      const sec = section.toUpperCase();
      if (sec === "CSE-14") lecs = generateCSE14Schedule(day);
      else if (sec === "CSE-16") lecs = generateCSE16Schedule(day);
      else lecs = generateCSE15Schedule(day);

      for (const l of lecs) {
        const sub = this.subjects.find((s) => s.id === l.subject_id);
        if (sub && !foundSubjects.has(sub.code)) {
          foundSubjects.set(sub.code, {
            id: sub.id,
            code: sub.code,
            name: sub.name,
            monogram: sub.monogram,
          });
        }
      }
    }

    return Array.from(foundSubjects.values());
  }

  getSubjectSemesterReport(subjectCodeOrId: string, sectionOverride?: string): SubjectSemesterReport {
    const user = this.getCurrentUser();
    const section = sectionOverride || user.section || "CSE-15";
    const cleanQuery = subjectCodeOrId.toUpperCase().trim();

    const subject = this.subjects.find(
      (s) => s.id.toUpperCase() === cleanQuery || s.code.toUpperCase() === cleanQuery
    ) || this.subjects.find((s) => s.code.toUpperCase().includes(cleanQuery)) || this.subjects[0];

    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const currentMin = now.getHours() * 60 + now.getMinutes();

    const lectures: SemesterLectureDetail[] = [];
    let lectureNumber = 1;

    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    for (let m = 8; m <= 12; m++) {
      const daysInMonth = new Date(2026, m, 0).getDate();
      for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = `2026-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        const dt = new Date(2026, m - 1, d);
        const dayOfWeek = dt.getDay();

        if (dayOfWeek === 0 || dayOfWeek === 6) continue;
        if (this.holidays[dateStr]) continue;

        const daySchedule = getScheduleForSectionAndDate(section, dateStr);
        const matchingLectures = daySchedule.filter(
          (l) => l.subject_id === subject.id || (l.subject && l.subject.code === subject.code)
        );

        for (const rawLec of matchingLectures) {
          const lec = this.hydrateLecture(rawLec);
          const [startH, startM] = (lec.start_time || "08:50").split(":").map(Number);
          const [endH, endM] = (lec.end_time || "09:40").split(":").map(Number);
          const startMin = startH * 60 + (startM || 0);
          const endMin = endH * 60 + (endM || 0);

          let status: "conducted" | "in_progress" | "upcoming" = "upcoming";
          let isConducted = false;
          let isLive = false;

          if (dateStr < todayStr) {
            status = "conducted";
            isConducted = true;
          } else if (dateStr > todayStr) {
            status = "upcoming";
          } else {
            if (currentMin >= endMin) {
              status = "conducted";
              isConducted = true;
            } else if (currentMin >= startMin && currentMin < endMin) {
              status = "in_progress";
              isLive = true;
            } else {
              status = "upcoming";
            }
          }

          const customLog = this.topicLogs.find((tl) => tl.date === dateStr && tl.lecture_id === lec.id);
          const syllabusSpec = getSyllabusTopic(subject.code, lectureNumber);

          const unitNum = customLog?.unit_number || lec.unit_number || syllabusSpec.unitNumber;
          const unitNm = customLog?.unit_name || lec.unit_name || syllabusSpec.unitName;
          const topicStr = syllabusSpec.topic;
          const topicDiscussed = customLog?.topic_taught || lec.topic_discussed || (isConducted ? topicStr : undefined);

          lectures.push({
            id: lec.id,
            lectureNumber,
            date: dateStr,
            dayName: dayNames[dayOfWeek],
            startTime: lec.start_time,
            endTime: lec.end_time,
            periodNumber: lec.period_number,
            roomId: lec.room_id,
            roomCode: lec.room?.code || (section === "CSE-14" ? "KC-401" : section === "CSE-16" ? "KC-403" : "KC-402"),
            facultyName: lec.faculty?.name || "Faculty",
            facultyId: lec.faculty?.faculty_id || lec.faculty_id,
            unitNumber: unitNum,
            unitName: unitNm,
            topic: topicStr,
            topicDiscussed,
            status,
            isConducted,
            isLive,
            hasCustomLog: Boolean(customLog),
          });

          lectureNumber++;
        }
      }
    }

    const conductedCount = lectures.filter((l) => l.isConducted).length;
    const upcomingCount = lectures.filter((l) => !l.isConducted && !l.isLive).length;
    const totalLectures = lectures.length;
    const completionPercent = totalLectures > 0 ? Math.round((conductedCount / totalLectures) * 100) : 0;

    const sampleLec = lectures[0];

    return {
      subjectId: subject.id,
      subjectCode: subject.code,
      subjectName: subject.name,
      monogram: subject.monogram,
      roomCode: sampleLec?.roomCode || (section === "CSE-14" ? "KC-401" : section === "CSE-16" ? "KC-403" : "KC-402"),
      facultyName: sampleLec?.facultyName || "Department Faculty",
      facultyId: sampleLec?.facultyId || "FAC001",
      section,
      totalLectures,
      conductedCount,
      upcomingCount,
      completionPercent,
      lectures,
    };
  }

  getAlertsFeed(): ChangeEvent[] {
    return [...this.changeEvents].sort(
      (a, b) => new Date(b.broadcast_at).getTime() - new Date(a.broadcast_at).getTime()
    );
  }

  markAttendance(instanceId: string, status: AttendanceStatus, notes?: string): AttendanceRecord {
    const record: AttendanceRecord = {
      id: `at-${Date.now()}`,
      user_id: this.currentUserId,
      instance_id: instanceId,
      status,
      notes,
      marked_at: new Date().toISOString(),
    };
    this.attendance.push(record);
    return record;
  }

  getAttendanceStats() {
    const userAtt = this.attendance.filter((a) => a.user_id === this.currentUserId);
    const totalMarked = userAtt.length;
    const attendedCount = userAtt.filter((a) => a.status === "attended").length;

    const totalHeld = 36 + totalMarked;
    const totalAttended = 31 + attendedCount;
    const percentage = Math.round((totalAttended / totalHeld) * 100);

    const target = this.getPreferences().min_attendance_target || 75;
    const maxSkippable = Math.max(0, Math.floor((totalAttended * 100) / target - totalHeld));

    return {
      percentage,
      totalAttended,
      totalHeld,
      target,
      maxSkippable,
      streakDays: 8,
    };
  }

  flagProfNotArrived(instanceId: string) {
    const user = this.getCurrentUser();
    this.flags.push({
      id: `flag-${Date.now()}`,
      user_id: user.id,
      instance_id: instanceId,
      flag_type: "prof_not_arrived",
      created_at: new Date().toISOString(),
    });
    const count = this.flags.filter((f) => f.instance_id === instanceId && f.flag_type === "prof_not_arrived").length;
    return { flagCount: count, thresholdReached: count >= 2 };
  }

  flagRunningLate(instanceId: string): boolean {
    const user = this.getCurrentUser();
    this.flags.push({
      id: `late-${Date.now()}`,
      user_id: user.id,
      instance_id: instanceId,
      flag_type: "running_late",
      created_at: new Date().toISOString(),
    });
    return true;
  }

  // --- FACULTY-EXCLUSIVE BROADCASTS ---
  startLecture(
    instanceId: string,
    unitNumber: string,
    unitName: string,
    topicPlanned: string
  ): ChangeEvent {
    const user = this.getCurrentUser();
    if (user.role !== "faculty" && user.role !== "admin") {
      throw new Error("Unauthorized: Broadcast actions are strictly reserved for Faculty members.");
    }

    let instance = this.lectureInstances.find((i) => i.id === instanceId);
    if (!instance) {
      const todayLecs = this.getTodayLectures();
      instance = todayLecs.find((i) => i.id === instanceId);
      if (instance) {
        this.lectureInstances.push(instance);
      }
    }
    if (!instance) throw new Error("Lecture not found");

    instance.lecture_state = "in_progress";
    instance.unit_number = unitNumber;
    instance.unit_name = unitName;
    instance.topic_planned = topicPlanned;
    instance.started_at = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

    const changeEvent: ChangeEvent = {
      id: `e-start-${Date.now()}`,
      instance_id: instanceId,
      broadcaster_id: user.id,
      broadcaster_name: user.name,
      broadcaster_role: "Faculty",
      change_type: "started",
      old_data: { status: "scheduled" },
      new_data: {
        status: "in_progress",
        unit_number: unitNumber,
        unit_name: unitName,
        topic_planned: topicPlanned,
      },
      note: `Class Started: ${unitNumber} - ${unitName}. Topic: ${topicPlanned}`,
      broadcast_at: new Date().toISOString(),
    };

    this.changeEvents.unshift(changeEvent);
    return changeEvent;
  }

  endLecture(instanceId: string, topicDiscussed: string): ChangeEvent {
    const user = this.getCurrentUser();
    if (user.role !== "faculty" && user.role !== "admin") {
      throw new Error("Unauthorized: Broadcast actions are strictly reserved for Faculty members.");
    }

    let instance = this.lectureInstances.find((i) => i.id === instanceId);
    if (!instance) {
      const todayLecs = this.getTodayLectures();
      instance = todayLecs.find((i) => i.id === instanceId);
      if (instance) {
        this.lectureInstances.push(instance);
      }
    }
    if (!instance) throw new Error("Lecture not found");

    instance.lecture_state = "concluded";
    instance.topic_discussed = topicDiscussed;
    instance.ended_at = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

    // Also log to calendar topic logs
    this.logLectureTopic(
      instance.date,
      instance.id,
      instance.unit_number || "Lecture",
      instance.unit_name || instance.subject?.name || "",
      topicDiscussed
    );

    const changeEvent: ChangeEvent = {
      id: `e-end-${Date.now()}`,
      instance_id: instanceId,
      broadcaster_id: user.id,
      broadcaster_name: user.name,
      broadcaster_role: "Faculty",
      change_type: "ended",
      old_data: { status: "in_progress" },
      new_data: { status: "concluded", topic_discussed: topicDiscussed },
      note: `Class Concluded: ${instance.unit_number || ""}. Discussed: ${topicDiscussed}`,
      broadcast_at: new Date().toISOString(),
    };

    this.changeEvents.unshift(changeEvent);
    return changeEvent;
  }

  broadcastChange(
    instanceId: string,
    changeType: ChangeType,
    details: {
      new_room_id?: string;
      new_start_time?: string;
      new_end_time?: string;
      note?: string;
      online_link?: string;
    }
  ): { changeEvent: ChangeEvent; undoToken: string } {
    const user = this.getCurrentUser();
    if (user.role !== "faculty" && user.role !== "admin") {
      throw new Error("Unauthorized: Timetable broadcasts are strictly reserved for verified Faculty members.");
    }

    let instance = this.lectureInstances.find((i) => i.id === instanceId);
    if (!instance) {
      const todayLecs = this.getTodayLectures();
      instance = todayLecs.find((i) => i.id === instanceId);
      if (instance) {
        this.lectureInstances.push(instance);
      }
    }
    if (!instance) throw new Error("Lecture instance not found");

    const oldData = {
      room_code: instance.room?.code,
      start_time: instance.start_time,
      status: instance.status,
    };

    if (changeType === "room_changed" && details.new_room_id) {
      instance.room_id = details.new_room_id;
      instance.status = "room_changed";
    } else if (changeType === "moved" && details.new_start_time) {
      instance.start_time = details.new_start_time;
      if (details.new_end_time) instance.end_time = details.new_end_time;
      instance.status = "moved";
    } else if (changeType === "cancelled") {
      instance.status = "cancelled";
    } else if (changeType === "online") {
      instance.status = "online";
    }

    if (details.note) {
      instance.note = details.note;
    }

    const changeEvent: ChangeEvent = {
      id: `change-${Date.now()}`,
      instance_id: instanceId,
      broadcaster_id: user.id,
      broadcaster_name: user.name,
      broadcaster_role: "Faculty",
      change_type: changeType,
      old_data: oldData,
      new_data: {
        room_code: details.new_room_id,
        start_time: details.new_start_time,
        status: instance.status,
      },
      note: details.note,
      broadcast_at: new Date().toISOString(),
    };

    this.changeEvents.unshift(changeEvent);
    const undoToken = `undo-${Date.now()}-${Math.random().toString(36).substring(7)}`;

    return { changeEvent, undoToken };
  }

  undoBroadcast(undoToken: string, instanceId: string, eventId: string): boolean {
    const evIndex = this.changeEvents.findIndex((e) => e.id === eventId);
    if (evIndex !== -1) {
      this.changeEvents.splice(evIndex, 1);
    }

    const instance = this.lectureInstances.find((i) => i.id === instanceId);
    if (instance) {
      instance.status = "scheduled";
      instance.note = undefined;
    }
    return true;
  }

  getEntities() {
    return {
      college: INITIAL_COLLEGE,
      buildings: this.buildings,
      rooms: this.rooms,
      batches: this.batches,
      faculty: this.faculty,
      subjects: this.subjects,
    };
  }

  getAllRooms(): Room[] {
    return this.rooms;
  }

  getNotificationHealth() {
    return {
      uptime: "99.9%",
      sent: 42 + this.changeEvents.length,
      delivered: 41 + this.changeEvents.length,
      retries: 1,
      failed: 0,
    };
  }
}

export const mockDb = new EducastStore();
