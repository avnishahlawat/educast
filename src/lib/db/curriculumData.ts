// ============================================================================
// B.TECH CSE CURRICULUM & SUBJECTS (All 4 Years)
// Official AKTU Scheme with Subject Codes & Monograms
// ============================================================================

export interface SubjectSpec {
  code: string;
  name: string;
  monogram: string;
  semester: 1 | 3 | 5 | 7;
  year: 1 | 2 | 3 | 4;
  isLab: boolean;
}

export const ACTIVE_CURRICULUM: SubjectSpec[] = [
  // --- 1ST YEAR (SEMESTER 1 - BASIC ENGINEERING) ---
  { code: "BAS202", name: "Engineering Chemistry", monogram: "EC", semester: 1, year: 1, isLab: false },
  { code: "BAS203", name: "Engineering Mathematics-II", monogram: "M2", semester: 1, year: 1, isLab: false },
  { code: "BEC201", name: "Fundamentals of Electronics Engineering", monogram: "FEE", semester: 1, year: 1, isLab: false },
  { code: "BCS201", name: "Programming for Problem Solving", monogram: "PPS", semester: 1, year: 1, isLab: false },
  { code: "BAS205", name: "Soft Skills", monogram: "SS", semester: 1, year: 1, isLab: false },
  { code: "BAS252", name: "Engineering Chemistry Lab", monogram: "ECL", semester: 1, year: 1, isLab: true },
  { code: "BEC251", name: "Basic Electronics Engineering Lab", monogram: "BEL", semester: 1, year: 1, isLab: true },
  { code: "BCS251", name: "Programming for Problem Solving Lab", monogram: "PPL", semester: 1, year: 1, isLab: true },
  { code: "BWS251", name: "Workshop Practice / Graphics Lab", monogram: "WP", semester: 1, year: 1, isLab: true },
  { code: "BVA251", name: "Sports and Yoga-II / NSS-II", monogram: "SY", semester: 1, year: 1, isLab: true },

  // --- 2ND YEAR (SEMESTER 3) ---
  { code: "BAS303", name: "Mathematics-III / Transform Calculus", monogram: "M3", semester: 3, year: 2, isLab: false },
  { code: "BVE301", name: "Universal Human Value & Professional Ethics", monogram: "UHV", semester: 3, year: 2, isLab: false },
  { code: "BCS301", name: "Data Structure", monogram: "DS", semester: 3, year: 2, isLab: false },
  { code: "BCS302", name: "Computer Organization and Architecture", monogram: "COA", semester: 3, year: 2, isLab: false },
  { code: "BCS303", name: "Discrete Structures & Theory of Logic", monogram: "DSTL", semester: 3, year: 2, isLab: false },
  { code: "BCC301", name: "Cyber Security / Python Programming", monogram: "CSP", semester: 3, year: 2, isLab: false },
  { code: "BCS351", name: "Data Structure Lab", monogram: "DSL", semester: 3, year: 2, isLab: true },
  { code: "BCS352", name: "Computer Organization and Architecture Lab", monogram: "COL", semester: 3, year: 2, isLab: true },
  { code: "BCS353", name: "Web Designing Workshop", monogram: "WDW", semester: 3, year: 2, isLab: true },

  // --- 3RD YEAR (SEMESTER 5 - CSE-15 KC-402) ---
  { code: "BCS501", name: "Database Management System", monogram: "DBMS", semester: 5, year: 3, isLab: false },
  { code: "BCS502", name: "Web Technology", monogram: "WT", semester: 5, year: 3, isLab: false },
  { code: "BCS503", name: "Design and Analysis of Algorithm", monogram: "DAA", semester: 5, year: 3, isLab: false },
  { code: "BNC501", name: "Constitution of India", monogram: "COI", semester: 5, year: 3, isLab: false },
  { code: "BCS054", name: "Object Oriented System Design (OOSD)", monogram: "OOSD", semester: 5, year: 3, isLab: false },
  { code: "BCS504", name: "Data Analytics / Machine Learning", monogram: "MLT", semester: 5, year: 3, isLab: false },
  { code: "BCS551", name: "Database Management System Lab", monogram: "DBL", semester: 5, year: 3, isLab: true },
  { code: "BCS552", name: "Web Technology Lab", monogram: "WTL", semester: 5, year: 3, isLab: true },
  { code: "BCS553", name: "Algorithm Lab", monogram: "AAL", semester: 5, year: 3, isLab: true },

  // --- 4TH YEAR (SEMESTER 7) ---
  { code: "BCS701", name: "Artificial Intelligence", monogram: "AI", semester: 7, year: 4, isLab: false },
  { code: "BCS702", name: "Departmental Elective-IV (Cloud / NLP)", monogram: "DE4", semester: 7, year: 4, isLab: false },
  { code: "BOEM02", name: "Open Elective-II (Cyber / Quantum)", monogram: "OE2", semester: 7, year: 4, isLab: false },
  { code: "BCS751", name: "Artificial Intelligence Lab", monogram: "AIL", semester: 7, year: 4, isLab: true },
  { code: "BCS752", name: "Mini Project / Internship Assessment", monogram: "MP", semester: 7, year: 4, isLab: true },
  { code: "BCS753", name: "Major Project-I", monogram: "PRJ", semester: 7, year: 4, isLab: true },
  { code: "BCS754", name: "Startup and Entrepreneurial Activity Assessment", monogram: "SEA", semester: 7, year: 4, isLab: true },
];

export const COLLEGE_SECTIONS = [
  "CSE-11", "CSE-12", "CSE-13", "CSE-14", "CSE-15", "CSE-16",
  "CSE-21", "CSE-22", "CSE-23", "CSE-24",
];

export function getSubjectsByYear(year: 1 | 2 | 3 | 4): SubjectSpec[] {
  return ACTIVE_CURRICULUM.filter((s) => s.year === year);
}

export function getSubjectsBySemester(sem: 1 | 3 | 5 | 7): SubjectSpec[] {
  return ACTIVE_CURRICULUM.filter((s) => s.semester === sem);
}
