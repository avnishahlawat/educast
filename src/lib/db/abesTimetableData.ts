// ============================================================================
// ABES ENGINEERING COLLEGE, GHAZIABAD - TIMETABLE ENGINE
// Official Computer Science & Engineering Schedules for CSE-13, CSE-14, CSE-15, CSE-16
// 5th Semester (Session 2026-27 w.e.f. Aug 1 - Dec 31)
// 8 Periods of 50 minutes (08:50 - 16:30)
// College strictly OFF on Saturday & Sunday
// ============================================================================

import { LectureInstance } from "./types";

export interface PeriodSlot {
  period: number;
  start: string;
  end: string;
  label: string;
}

export const OFFICIAL_PERIODS: PeriodSlot[] = [
  { period: 1, start: "08:50", end: "09:40", label: "Period 1" },
  { period: 2, start: "09:40", end: "10:30", label: "Period 2" },
  // Tea break: 10:30 to 10:40 (10 min)
  { period: 3, start: "10:40", end: "11:30", label: "Period 3" },
  { period: 4, start: "11:30", end: "12:20", label: "Period 4" },
  { period: 5, start: "12:20", end: "13:10", label: "Period 5" },
  // Lunch break: 13:10 to 14:00 (50 min)
  { period: 6, start: "14:00", end: "14:50", label: "Period 6" },
  { period: 7, start: "14:50", end: "15:40", label: "Period 7" },
  { period: 8, start: "15:40", end: "16:30", label: "Period 8" },
];

function getIsoDate(offsetDays = 0): string {
  const d = new Date(Date.now() + offsetDays * 86400000);
  return d.toISOString().split("T")[0];
}

// ============================================================================
// CSE-14 FULL TIMETABLE (Class Room: KC-401)
// Faculty: TP (Ms. Tripti Panday), AC (Ms. Anshika Chaudhary), JKJ (Dr. Jitendra Kumar Jindal)
// NN (Ms. Naincy), DR. SEEMA, SP (Ms. Swati Pandey), Mr. SATISH, SA (Ms. Shruti Agarwal)
// ============================================================================
export function generateCSE14Schedule(dayOfWeek: number, dateStr?: string): LectureInstance[] {
  const date = dateStr || getIsoDate(0);
  if (dayOfWeek === 0 || dayOfWeek === 6) return []; // College OFF on Sat/Sun

  if (dayOfWeek === 1) { // Monday
    return [
      {
        id: `cse14-${date}-p1`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 1,
        subject_id: "sub-qalr",
        room_id: "room-kc-401", faculty_id: "fac-satish",
        date, start_time: "08:50", end_time: "09:40", status: "scheduled",
        unit_number: "Module 1", unit_name: "Quantitative Aptitude & Logical Reasoning",
        topic_planned: "Number Systems, Permutations & Combinations",
        note: "Class Room KC-401. Mr. Satish.",
      },
      {
        id: `cse14-${date}-p2`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 2,
        subject_id: "sub-qalr",
        room_id: "room-kc-401", faculty_id: "fac-satish",
        date, start_time: "09:40", end_time: "10:30", status: "scheduled",
        unit_number: "Module 1", unit_name: "Quantitative Aptitude",
        topic_planned: "Data Interpretation & Syllogisms",
        note: "Class Room KC-401.",
      },
      {
        id: `cse14-${date}-p3-4`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 3,
        subject_id: "sub-domain-trg",
        room_id: "room-kc-401", faculty_id: "fac-assc-5",
        date, start_time: "10:40", end_time: "12:20", status: "scheduled",
        unit_number: "Track 1", unit_name: "Domain Training (DS / AIML / Cloud / Cyber)",
        topic_planned: "Specialized Industry Track Curriculum",
        note: "Continuous 2-period domain track.",
      },
      {
        id: `cse14-${date}-p5`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 5,
        subject_id: "sub-bcs055",
        room_id: "room-kc-401", faculty_id: "fac-seema",
        date, start_time: "12:20", end_time: "13:10", status: "scheduled",
        unit_number: "Unit 2", unit_name: "Supervised Learning Paradigms",
        topic_planned: "Linear Regression & Gradient Descent Optimization",
        note: "Dr. Seema.",
      },
      {
        id: `cse14-${date}-p6`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 6,
        subject_id: "sub-applied-ai",
        room_id: "room-kc-401", faculty_id: "fac-asst-35",
        date, start_time: "14:00", end_time: "14:50", status: "scheduled",
        unit_number: "Unit 1", unit_name: "Applied AI Domain Architecture",
        topic_planned: "Deep Learning Foundations & Computer Vision Pipelines",
        note: "Ms. Tanvi Shree / Ms. Manisha.",
      },
      {
        id: `cse14-${date}-p7-8`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 7,
        subject_id: "sub-bcs551",
        room_id: "room-kc-lab-10", faculty_id: "fac-tp",
        date, start_time: "14:50", end_time: "16:30", status: "scheduled",
        unit_number: "Lab Exp 5", unit_name: "DBMS Lab (G1) / Web Tech Lab (G2)",
        topic_planned: "G1: KC Lab 10 (Ms. Tripti) / G2: KC Lab 9 (Ms. Anshika)",
        note: "Continuous 2-period practical session.",
      },
    ];
  }

  if (dayOfWeek === 2) { // Tuesday
    return [
      {
        id: `cse14-${date}-p1`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 1,
        subject_id: "sub-bcs055",
        room_id: "room-kc-401", faculty_id: "fac-seema",
        date, start_time: "08:50", end_time: "09:40", status: "scheduled",
        unit_number: "Unit 2", unit_name: "Machine Learning Techniques",
        topic_planned: "Logistic Regression and Maximum Likelihood Estimation",
      },
      {
        id: `cse14-${date}-p2`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 2,
        subject_id: "sub-bcs503",
        room_id: "room-kc-401", faculty_id: "fac-assc-1",
        date, start_time: "09:40", end_time: "10:30", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Design & Analysis of Algorithm",
        topic_planned: "Greedy Algorithms: Fractional Knapsack & Huffman Coding",
        note: "Dr. Jitendra Kumar Jindal (JKJ).",
      },
      {
        id: `cse14-${date}-p3`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 3,
        subject_id: "sub-bcs503",
        room_id: "room-kc-401", faculty_id: "fac-assc-1",
        date, start_time: "10:40", end_time: "11:30", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Design & Analysis of Algorithm",
        topic_planned: "Optimal Merge Patterns & Activity Selection",
        note: "Dr. Jitendra Kumar Jindal.",
      },
      {
        id: `cse14-${date}-p4-5`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 4,
        subject_id: "sub-dsa",
        room_id: "room-kc-401", faculty_id: "fac-dsa",
        date, start_time: "11:30", end_time: "13:10", status: "scheduled",
        unit_number: "Module 3", unit_name: "DSA Placement Training",
        topic_planned: "Binary Search Trees, Heaps and Priority Queues",
      },
      {
        id: `cse14-${date}-p6-7`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 6,
        subject_id: "sub-fsd",
        room_id: "room-kc-401", faculty_id: "fac-fsd",
        date, start_time: "14:00", end_time: "15:40", status: "scheduled",
        unit_number: "Track 2", unit_name: "Full Stack Development (FSD)",
        topic_planned: "Node.js REST APIs and Express middleware",
      },
      {
        id: `cse14-${date}-p8`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 8,
        subject_id: "sub-bcs502",
        room_id: "room-kc-401", faculty_id: "fac-asst-70",
        date, start_time: "15:40", end_time: "16:30", status: "scheduled",
        unit_number: "Unit 2", unit_name: "Web Technology",
        topic_planned: "CSS3 Flexbox, Grid and Responsive Design",
        note: "Ms. Anshika Chaudhary (AC).",
      },
    ];
  }

  if (dayOfWeek === 3) { // Wednesday
    return [
      {
        id: `cse14-${date}-p1-2`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 1,
        subject_id: "sub-fsd",
        room_id: "room-kc-401", faculty_id: "fac-fsd",
        date, start_time: "08:50", end_time: "10:30", status: "scheduled",
        unit_number: "Track 2", unit_name: "Full Stack Development (FSD)",
        topic_planned: "MongoDB schema design with Mongoose ODM",
      },
      {
        id: `cse14-${date}-p3`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 3,
        subject_id: "sub-bcs502",
        room_id: "room-kc-401", faculty_id: "fac-asst-70",
        date, start_time: "10:40", end_time: "11:30", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Web Technology",
        topic_planned: "JavaScript ES6+ features, arrow functions, destructuring",
      },
      {
        id: `cse14-${date}-p4-5`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 4,
        subject_id: "sub-dsa",
        room_id: "room-kc-401", faculty_id: "fac-dsa",
        date, start_time: "11:30", end_time: "13:10", status: "scheduled",
        unit_number: "Module 4", unit_name: "DSA Placement Training",
        topic_planned: "Graph Traversals (BFS, DFS) & Shortest Path (Dijkstra)",
      },
      {
        id: `cse14-${date}-p6`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 6,
        subject_id: "sub-bcs501",
        room_id: "room-kc-401", faculty_id: "fac-tp",
        date, start_time: "14:00", end_time: "14:50", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Database Management System",
        topic_planned: "Relational Algebra: Select, Project, Join, Division",
        note: "Ms. Tripti Panday (TP).",
      },
      {
        id: `cse14-${date}-p7-8`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 7,
        subject_id: "sub-bcs553",
        room_id: "room-kc-lab-20", faculty_id: "fac-asst-52",
        date, start_time: "14:50", end_time: "16:30", status: "scheduled",
        unit_number: "Lab Exp 6", unit_name: "DAA Lab (G1) / DBMS Lab (G2)",
        topic_planned: "G1: Lab 20 (Ms. Shruti Agarwal) / G2: Lab 23 (Ms. Tripti)",
      },
    ];
  }

  if (dayOfWeek === 4) { // Thursday
    return [
      {
        id: `cse14-${date}-p1`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 1,
        subject_id: "sub-bcs054",
        room_id: "room-kc-401", faculty_id: "fac-asst-68",
        date, start_time: "08:50", end_time: "09:40", status: "scheduled",
        unit_number: "Unit 3", unit_name: "OOSD with C++",
        topic_planned: "Operator Overloading and Friend Functions",
        note: "Ms. Naincy (NN).",
      },
      {
        id: `cse14-${date}-p2`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 2,
        subject_id: "sub-applied-ai",
        room_id: "room-kc-401", faculty_id: "fac-asst-35",
        date, start_time: "09:40", end_time: "10:30", status: "scheduled",
        unit_number: "Unit 2", unit_name: "Applied AI Domain Training",
        topic_planned: "Convolutional Neural Networks (CNN) architecture",
      },
      {
        id: `cse14-${date}-p3-4`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 3,
        subject_id: "sub-domain-trg",
        room_id: "room-kc-401", faculty_id: "fac-assc-5",
        date, start_time: "10:40", end_time: "12:20", status: "scheduled",
        unit_number: "Track 1", unit_name: "Domain Training (DS / Cloud / Cyber)",
        topic_planned: "Containerization with Docker & Kubernetes pods",
      },
      {
        id: `cse14-${date}-p5`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 5,
        subject_id: "sub-dsa",
        room_id: "room-kc-401", faculty_id: "fac-dsa",
        date, start_time: "12:20", end_time: "13:10", status: "scheduled",
        unit_number: "Module 5", unit_name: "DSA Placement Training",
        topic_planned: "Dynamic Programming: Longest Common Subsequence",
      },
      {
        id: `cse14-${date}-p6`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 6,
        subject_id: "sub-bcs054",
        room_id: "room-kc-401", faculty_id: "fac-asst-68",
        date, start_time: "14:00", end_time: "14:50", status: "scheduled",
        unit_number: "Unit 3", unit_name: "OOSD with C++",
        topic_planned: "Polymorphism, Virtual Functions and Abstract Classes",
      },
      {
        id: `cse14-${date}-p7`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 7,
        subject_id: "sub-bcs502",
        room_id: "room-kc-401", faculty_id: "fac-asst-70",
        date, start_time: "14:50", end_time: "15:40", status: "scheduled",
        unit_number: "Unit 4", unit_name: "Web Technology",
        topic_planned: "AJAX and Fetch API with asynchronous promises",
      },
      {
        id: `cse14-${date}-p8`,
        batch_id: "batch-y3-cse14",
        year: 3, semester: 5, section: "CSE-14", period_number: 8,
        subject_id: "sub-bcs055",
        room_id: "room-kc-401", faculty_id: "fac-seema",
        date, start_time: "15:40", end_time: "16:30", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Machine Learning Techniques",
        topic_planned: "Decision Trees & Random Forests with Gini Impurity",
      },
    ];
  }

  // Friday (day 5)
  return [
    {
      id: `cse14-${date}-p1-2`,
      batch_id: "batch-y3-cse14",
      year: 3, semester: 5, section: "CSE-14", period_number: 1,
      subject_id: "sub-bcs552",
      room_id: "room-kc-lab-10", faculty_id: "fac-asst-70",
      date, start_time: "08:50", end_time: "10:30", status: "scheduled",
      unit_number: "Lab Exp 7", unit_name: "Web Tech Lab (G1) / DAA Lab (G2)",
      topic_planned: "G1: KC Lab 10 (Ms. Anshika) / G2: KC Lab 9 (Ms. Shruti)",
    },
    {
      id: `cse14-${date}-p3`,
      batch_id: "batch-y3-cse14",
      year: 3, semester: 5, section: "CSE-14", period_number: 3,
      subject_id: "sub-bcs501",
      room_id: "room-kc-401", faculty_id: "fac-tp",
      date, start_time: "10:40", end_time: "11:30", status: "scheduled",
      unit_number: "Unit 4", unit_name: "Database Management System",
      topic_planned: "SQL Subqueries, Aggregations and Complex Joins",
    },
    {
      id: `cse14-${date}-p4`,
      batch_id: "batch-y3-cse14",
      year: 3, semester: 5, section: "CSE-14", period_number: 4,
      subject_id: "sub-soft-skill",
      room_id: "room-kc-401", faculty_id: "fac-asst-44",
      date, start_time: "11:30", end_time: "12:20", status: "scheduled",
      unit_number: "Module 3", unit_name: "Soft Skills Training",
      topic_planned: "Technical Presentation & Email Etiquette",
      note: "Ms. Swati Pandey (SP).",
    },
    {
      id: `cse14-${date}-p5`,
      batch_id: "batch-y3-cse14",
      year: 3, semester: 5, section: "CSE-14", period_number: 5,
      subject_id: "sub-bcs503",
      room_id: "room-kc-401", faculty_id: "fac-assc-1",
      date, start_time: "12:20", end_time: "13:10", status: "scheduled",
      unit_number: "Unit 4", unit_name: "Design & Analysis of Algorithm",
      topic_planned: "Dynamic Programming: Matrix Chain Multiplication",
    },
    {
      id: `cse14-${date}-p6`,
      batch_id: "batch-y3-cse14",
      year: 3, semester: 5, section: "CSE-14", period_number: 6,
      subject_id: "sub-bcs501",
      room_id: "room-kc-401", faculty_id: "fac-tp",
      date, start_time: "14:00", end_time: "14:50", status: "scheduled",
      unit_number: "Unit 4", unit_name: "Database Management System",
      topic_planned: "Normalization: 1NF, 2NF, 3NF and BCNF",
    },
    {
      id: `cse14-${date}-p7`,
      batch_id: "batch-y3-cse14",
      year: 3, semester: 5, section: "CSE-14", period_number: 7,
      subject_id: "sub-bcs503",
      room_id: "room-kc-401", faculty_id: "fac-assc-1",
      date, start_time: "14:50", end_time: "15:40", status: "scheduled",
      unit_number: "Unit 4", unit_name: "Design & Analysis of Algorithm",
      topic_planned: "Backtracking: N-Queens & Subset Sum Problems",
    },
    {
      id: `cse14-${date}-p8`,
      batch_id: "batch-y3-cse14",
      year: 3, semester: 5, section: "CSE-14", period_number: 8,
      subject_id: "sub-bcs054",
      room_id: "room-kc-401", faculty_id: "fac-asst-68",
      date, start_time: "15:40", end_time: "16:30", status: "scheduled",
      unit_number: "Unit 4", unit_name: "OOSD with C++",
      topic_planned: "Exception Handling and Templates in C++",
    },
  ];
}

// ============================================================================
// CSE-15 FULL TIMETABLE (Class Room: KC-402)
// Faculty: TS (Ms. Tanvi Shree), AC (Ms. Anshika Chaudhary), VS (Mr. Vinay Singh)
// Mr. SUNIL, Mr. DEEPAK (Mr. Deepak Kanojia), SP (Ms. Swati Pandey), AB (Mr. Ashish Bajpai)
// ============================================================================
export function generateCSE15Schedule(dayOfWeek: number, dateStr?: string): LectureInstance[] {
  const date = dateStr || getIsoDate(0);
  if (dayOfWeek === 0 || dayOfWeek === 6) return []; // Sat/Sun OFF

  if (dayOfWeek === 1) { // Monday
    return [
      {
        id: `cse15-${date}-p1-2`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 1,
        subject_id: "sub-fsd",
        room_id: "room-kc-402", faculty_id: "fac-asst-8",
        date, start_time: "08:50", end_time: "10:30", status: "scheduled",
        unit_number: "Module 2", unit_name: "Full Stack Development (FSD)",
        topic_planned: "React Component Lifecycle & Custom Hooks",
        note: "Mr. Ashish Bajpai (AB). KC-402.",
      },
      {
        id: `cse15-${date}-p3-4`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 3,
        subject_id: "sub-domain-trg",
        room_id: "room-kc-402", faculty_id: "fac-asst-18",
        date, start_time: "10:40", end_time: "12:20", status: "scheduled",
        unit_number: "Track 1", unit_name: "Domain Training (DS / Cloud / Cyber)",
        topic_planned: "Specialized Industry Track: Deep Learning & AWS VPC",
        note: "Continuous 2-period domain session.",
      },
      {
        id: `cse15-${date}-p5`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 5,
        subject_id: "sub-bcs502",
        room_id: "room-kc-402", faculty_id: "fac-asst-70",
        date, start_time: "12:20", end_time: "13:10", status: "scheduled",
        unit_number: "Unit 2", unit_name: "Web Technology",
        topic_planned: "DOM manipulation and event listeners in JavaScript",
        note: "Ms. Anshika Chaudhary (AC).",
      },
      {
        id: `cse15-${date}-p6`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 6,
        subject_id: "sub-applied-ai",
        room_id: "room-kc-402", faculty_id: "fac-asst-12",
        date, start_time: "14:00", end_time: "14:50", status: "scheduled",
        unit_number: "Unit 1", unit_name: "Applied AI Domain Training",
        topic_planned: "Convolutional Filters, Pooling and Transfer Learning",
        note: "Mr. Anurag Gupta (AG) / Mr. Sunil.",
      },
      {
        id: `cse15-${date}-p7`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 7,
        subject_id: "sub-bcs501",
        room_id: "room-kc-402", faculty_id: "fac-asst-35",
        date, start_time: "14:50", end_time: "15:40", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Database Management System",
        topic_planned: "Functional Dependencies & Armstrong Axioms",
        note: "Ms. Tanvi Shree (TS).",
      },
      {
        id: `cse15-${date}-p8`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 8,
        subject_id: "sub-bcs054",
        room_id: "room-kc-402", faculty_id: "fac-sunil",
        date, start_time: "15:40", end_time: "16:30", status: "scheduled",
        unit_number: "Unit 2", unit_name: "OOSD with C++",
        topic_planned: "Constructors, Destructors and Memory Management",
        note: "Mr. Sunil.",
      },
    ];
  }

  if (dayOfWeek === 2) { // Tuesday
    return [
      {
        id: `cse15-${date}-p1-2`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 1,
        subject_id: "sub-bcs551",
        room_id: "room-kc-lab-10", faculty_id: "fac-asst-35",
        date, start_time: "08:50", end_time: "10:30", status: "scheduled",
        unit_number: "Lab Exp 6", unit_name: "DBMS Lab (G1) / Web Tech Lab (G2)",
        topic_planned: "G1: KC Lab 10 (Ms. Tanvi Shree) / G2: KC Lab 9 (Ms. Varsha Saxena)",
      },
      {
        id: `cse15-${date}-p3-4`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 3,
        subject_id: "sub-qalr",
        room_id: "room-kc-402", faculty_id: "fac-satish",
        date, start_time: "10:40", end_time: "12:20", status: "scheduled",
        unit_number: "Module 2", unit_name: "Quantitative Aptitude & Logical Reasoning",
        topic_planned: "Time, Speed & Distance, Blood Relations, Seating Arrangements",
        note: "Mr. Satish.",
      },
      {
        id: `cse15-${date}-p5`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 5,
        subject_id: "sub-bcs503",
        room_id: "room-kc-402", faculty_id: "fac-asst-18",
        date, start_time: "12:20", end_time: "13:10", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Design & Analysis of Algorithm",
        topic_planned: "Greedy Technique: Minimum Spanning Trees (Prim & Kruskal)",
        note: "Mr. Vinay Singh (VS).",
      },
      {
        id: `cse15-${date}-p6`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 6,
        subject_id: "sub-bcs054",
        room_id: "room-kc-402", faculty_id: "fac-sunil",
        date, start_time: "14:00", end_time: "14:50", status: "scheduled",
        unit_number: "Unit 3", unit_name: "OOSD with C++",
        topic_planned: "Inheritance: Single, Multiple, Hierarchical & Diamond Problem",
      },
      {
        id: `cse15-${date}-p7`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 7,
        subject_id: "sub-bcs502",
        room_id: "room-kc-402", faculty_id: "fac-asst-70",
        date, start_time: "14:50", end_time: "15:40", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Web Technology",
        topic_planned: "Form validation with Regex & HTML5 Constraint API",
      },
      {
        id: `cse15-${date}-p8`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 8,
        subject_id: "sub-bcs503",
        room_id: "room-kc-402", faculty_id: "fac-asst-18",
        date, start_time: "15:40", end_time: "16:30", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Design & Analysis of Algorithm",
        topic_planned: "Disjoint Set Union (DSU) Data Structure",
      },
    ];
  }

  if (dayOfWeek === 3) { // Wednesday
    return [
      {
        id: `cse15-${date}-p1-2`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 1,
        subject_id: "sub-dsa",
        room_id: "room-kc-402", faculty_id: "fac-dsa",
        date, start_time: "08:50", end_time: "10:30", status: "scheduled",
        unit_number: "Module 3", unit_name: "DSA Placement Training",
        topic_planned: "Segment Trees & Trie Data Structures",
      },
      {
        id: `cse15-${date}-p3`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 3,
        subject_id: "sub-bcs054",
        room_id: "room-kc-402", faculty_id: "fac-sunil",
        date, start_time: "10:40", end_time: "11:30", status: "scheduled",
        unit_number: "Unit 3", unit_name: "OOSD with C++",
        topic_planned: "Virtual Destructors & RTTI in C++",
      },
      {
        id: `cse15-${date}-p4`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 4,
        subject_id: "sub-applied-ai",
        room_id: "room-kc-402", faculty_id: "fac-asst-12",
        date, start_time: "11:30", end_time: "12:20", status: "scheduled",
        unit_number: "Unit 2", unit_name: "Applied AI Domain Training",
        topic_planned: "Recurrent Neural Networks (RNN) and LSTMs for NLP",
      },
      {
        id: `cse15-${date}-p5`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 5,
        subject_id: "sub-bcs055",
        room_id: "room-kc-402", faculty_id: "fac-asst-6",
        date, start_time: "12:20", end_time: "13:10", status: "scheduled",
        unit_number: "Unit 2", unit_name: "Machine Learning Techniques",
        topic_planned: "Support Vector Machines (SVM) & Kernel Functions",
        note: "Mr. Deepak Kanojia.",
      },
      {
        id: `cse15-${date}-p6-7`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 6,
        subject_id: "sub-fsd",
        room_id: "room-kc-402", faculty_id: "fac-asst-8",
        date, start_time: "14:00", end_time: "15:40", status: "scheduled",
        unit_number: "Module 3", unit_name: "Full Stack Development (FSD)",
        topic_planned: "Authentication with JWT & OAuth2 in React",
      },
      {
        id: `cse15-${date}-p8`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 8,
        subject_id: "sub-bcs501",
        room_id: "room-kc-402", faculty_id: "fac-asst-35",
        date, start_time: "15:40", end_time: "16:30", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Database Management System",
        topic_planned: "Lossless Join Decomposition and Dependency Preservation",
      },
    ];
  }

  if (dayOfWeek === 4) { // Thursday
    return [
      {
        id: `cse15-${date}-p1`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 1,
        subject_id: "sub-bcs055",
        room_id: "room-kc-402", faculty_id: "fac-asst-6",
        date, start_time: "08:50", end_time: "09:40", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Machine Learning Techniques",
        topic_planned: "K-Means Clustering and Hierarchical Clustering",
      },
      {
        id: `cse15-${date}-p2`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 2,
        subject_id: "sub-bcs503",
        room_id: "room-kc-402", faculty_id: "fac-asst-18",
        date, start_time: "09:40", end_time: "10:30", status: "scheduled",
        unit_number: "Unit 4", unit_name: "Design & Analysis of Algorithm",
        topic_planned: "Dynamic Programming: 0/1 Knapsack Problem",
      },
      {
        id: `cse15-${date}-p3-4`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 3,
        subject_id: "sub-domain-trg",
        room_id: "room-kc-402", faculty_id: "fac-asst-18",
        date, start_time: "10:40", end_time: "12:20", status: "scheduled",
        unit_number: "Track 1", unit_name: "Domain Training (DS / Cloud / Cyber)",
        topic_planned: "DevOps CI/CD Pipelines with GitHub Actions",
      },
      {
        id: `cse15-${date}-p5`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 5,
        subject_id: "sub-dsa",
        room_id: "room-kc-402", faculty_id: "fac-dsa",
        date, start_time: "12:20", end_time: "13:10", status: "scheduled",
        unit_number: "Module 4", unit_name: "DSA Placement Training",
        topic_planned: "Bit Manipulation and Mathematical Algorithms",
      },
      {
        id: `cse15-${date}-p6-7`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 6,
        subject_id: "sub-bcs553",
        room_id: "room-kc-lab-9", faculty_id: "fac-asst-18",
        date, start_time: "14:00", end_time: "15:40", status: "scheduled",
        unit_number: "Lab Exp 7", unit_name: "DAA Lab (G1) / DBMS Lab (G2)",
        topic_planned: "G1: KC Lab 9 (Mr. Vinay Singh) / G2: KC Lab 10 (Ms. Tanvi Shree)",
      },
      {
        id: `cse15-${date}-p8`,
        batch_id: "batch-y3-cse15",
        year: 3, semester: 5, section: "CSE-15", period_number: 8,
        subject_id: "sub-bcs502",
        room_id: "room-kc-402", faculty_id: "fac-asst-70",
        date, start_time: "15:40", end_time: "16:30", status: "scheduled",
        unit_number: "Unit 4", unit_name: "Web Technology",
        topic_planned: "Node.js Event Loop, Streams and Buffers",
      },
    ];
  }

  // Friday (day 5)
  return [
    {
      id: `cse15-${date}-p1`,
      batch_id: "batch-y3-cse15",
      year: 3, semester: 5, section: "CSE-15", period_number: 1,
      subject_id: "sub-bcs503",
      room_id: "room-kc-402", faculty_id: "fac-asst-18",
      date, start_time: "08:50", end_time: "09:40", status: "scheduled",
      unit_number: "Unit 4", unit_name: "Design & Analysis of Algorithm",
      topic_planned: "Dynamic Programming: Longest Common Subsequence",
    },
    {
      id: `cse15-${date}-p2`,
      batch_id: "batch-y3-cse15",
      year: 3, semester: 5, section: "CSE-15", period_number: 2,
      subject_id: "sub-bcs055",
      room_id: "room-kc-402", faculty_id: "fac-asst-6",
      date, start_time: "09:40", end_time: "10:30", status: "scheduled",
      unit_number: "Unit 4", unit_name: "Machine Learning Techniques",
      topic_planned: "Principal Component Analysis (PCA) for Dimensionality Reduction",
    },
    {
      id: `cse15-${date}-p3`,
      batch_id: "batch-y3-cse15",
      year: 3, semester: 5, section: "CSE-15", period_number: 3,
      subject_id: "sub-bcs501",
      room_id: "room-kc-402", faculty_id: "fac-asst-35",
      date, start_time: "10:40", end_time: "11:30", status: "scheduled",
      unit_number: "Unit 4", unit_name: "Database Management System",
      topic_planned: "ACID Properties, Transaction Schedules and Serializability",
    },
    {
      id: `cse15-${date}-p4-5`,
      batch_id: "batch-y3-cse15",
      year: 3, semester: 5, section: "CSE-15", period_number: 4,
      subject_id: "sub-dsa",
      room_id: "room-kc-402", faculty_id: "fac-dsa",
      date, start_time: "11:30", end_time: "13:10", status: "scheduled",
      unit_number: "Module 5", unit_name: "DSA Placement Training",
      topic_planned: "Graph Algorithms: Topological Sort & Strongly Connected Components",
    },
    {
      id: `cse15-${date}-p6-7`,
      batch_id: "batch-y3-cse15",
      year: 3, semester: 5, section: "CSE-15", period_number: 6,
      subject_id: "sub-bcs552",
      room_id: "room-kc-lab-10", faculty_id: "fac-varsha",
      date, start_time: "14:00", end_time: "15:40", status: "scheduled",
      unit_number: "Lab Exp 8", unit_name: "Web Tech Lab (G1) / DAA Lab (G2)",
      topic_planned: "G1: KC Lab 10 (Ms. Varsha Saxena) / G2: KC Lab 9 (Mr. Vinay Singh)",
    },
    {
      id: `cse15-${date}-p8`,
      batch_id: "batch-y3-cse15",
      year: 3, semester: 5, section: "CSE-15", period_number: 8,
      subject_id: "sub-soft-skill",
      room_id: "room-kc-402", faculty_id: "fac-asst-44",
      date, start_time: "15:40", end_time: "16:30", status: "scheduled",
      unit_number: "Module 4", unit_name: "Soft Skills Training",
      topic_planned: "Interview Facing Skills & Body Language",
    },
  ];
}

// ============================================================================
// CSE-16 FULL TIMETABLE (Class Room: KC-403)
// Faculty: AG (Mr. Anurag Gupta), Mr. Rishabh, VS (Mr. Vinay Singh), Ms. NAINCY
// SA (Ms. Shruti Agarwal), SP (Ms. Swati Pandey), RM (Ms. Rohini Mittal)
// ============================================================================
export function generateCSE16Schedule(dayOfWeek: number, dateStr?: string): LectureInstance[] {
  const date = dateStr || getIsoDate(0);
  if (dayOfWeek === 0 || dayOfWeek === 6) return []; // Sat/Sun OFF

  if (dayOfWeek === 1) { // Monday
    return [
      {
        id: `cse16-${date}-p1-2`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 1,
        subject_id: "sub-bcs553",
        room_id: "room-kc-lab-20", faculty_id: "fac-manisha",
        date, start_time: "08:50", end_time: "10:30", status: "scheduled",
        unit_number: "Lab Exp 5", unit_name: "DAA Lab (G1) / DBMS Lab (G2)",
        topic_planned: "G1: Lab 20 (Ms. Manisha) / G2: Lab 23 (Mr. Anurag Gupta)",
      },
      {
        id: `cse16-${date}-p3-4`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 3,
        subject_id: "sub-domain-trg",
        room_id: "room-kc-403", faculty_id: "fac-asst-12",
        date, start_time: "10:40", end_time: "12:20", status: "scheduled",
        unit_number: "Track 1", unit_name: "Domain Training (DS / Cloud / Cyber)",
        topic_planned: "Advanced Machine Learning Pipelines & Cloud Native Microservices",
      },
      {
        id: `cse16-${date}-p5`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 5,
        subject_id: "sub-bcs054",
        room_id: "room-kc-403", faculty_id: "fac-asst-68",
        date, start_time: "12:20", end_time: "13:10", status: "scheduled",
        unit_number: "Unit 2", unit_name: "OOSD with C++",
        topic_planned: "Encapsulation, Dynamic Memory Allocation and References",
        note: "Ms. Naincy (NN).",
      },
      {
        id: `cse16-${date}-p6`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 6,
        subject_id: "sub-bcs503",
        room_id: "room-kc-403", faculty_id: "fac-asst-18",
        date, start_time: "14:00", end_time: "14:50", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Design & Analysis of Algorithm",
        topic_planned: "Greedy Choice Property: Huffman Codes & Proof of Correctness",
        note: "Mr. Vinay Singh (VS).",
      },
      {
        id: `cse16-${date}-p7-8`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 7,
        subject_id: "sub-bcs502",
        room_id: "room-kc-403", faculty_id: "fac-rishabh",
        date, start_time: "14:50", end_time: "16:30", status: "scheduled",
        unit_number: "Unit 2", unit_name: "Web Technology",
        topic_planned: "CSS Grid layout & Semantic HTML5 structures",
        note: "Mr. Rishabh.",
      },
    ];
  }

  if (dayOfWeek === 2) { // Tuesday
    return [
      {
        id: `cse16-${date}-p1`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 1,
        subject_id: "sub-bcs503",
        room_id: "room-kc-403", faculty_id: "fac-asst-18",
        date, start_time: "08:50", end_time: "09:40", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Design & Analysis of Algorithm",
        topic_planned: "Graph Greedy: Kruskal Algorithm using Union-Find",
      },
      {
        id: `cse16-${date}-p2`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 2,
        subject_id: "sub-bcs501",
        room_id: "room-kc-403", faculty_id: "fac-asst-12",
        date, start_time: "09:40", end_time: "10:30", status: "scheduled",
        unit_number: "Unit 2", unit_name: "Database Management System",
        topic_planned: "ER to Relational Schema Mapping and Integrity Constraints",
        note: "Mr. Anurag Gupta (AG).",
      },
      {
        id: `cse16-${date}-p3-4`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 3,
        subject_id: "sub-fsd",
        room_id: "room-kc-403", faculty_id: "fac-rohini",
        date, start_time: "10:40", end_time: "12:20", status: "scheduled",
        unit_number: "Module 2", unit_name: "Full Stack Development (FSD)",
        topic_planned: "React Router, State Management with Redux Toolkit",
        note: "Ms. Rohini Mittal (RM).",
      },
      {
        id: `cse16-${date}-p5`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 5,
        subject_id: "sub-bcs501",
        room_id: "room-kc-403", faculty_id: "fac-asst-12",
        date, start_time: "12:20", end_time: "13:10", status: "scheduled",
        unit_number: "Unit 2", unit_name: "Database Management System",
        topic_planned: "Tuple Relational Calculus vs Domain Relational Calculus",
      },
      {
        id: `cse16-${date}-p6`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 6,
        subject_id: "sub-bcs055",
        room_id: "room-kc-403", faculty_id: "fac-asst-52",
        date, start_time: "14:00", end_time: "14:50", status: "scheduled",
        unit_number: "Unit 2", unit_name: "Machine Learning Techniques",
        topic_planned: "K-Nearest Neighbors (KNN) and Distance Metrics",
        note: "Ms. Shruti Agarwal (SA).",
      },
      {
        id: `cse16-${date}-p7-8`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 7,
        subject_id: "sub-dsa",
        room_id: "room-kc-403", faculty_id: "fac-dsa",
        date, start_time: "14:50", end_time: "16:30", status: "scheduled",
        unit_number: "Module 3", unit_name: "DSA Placement Training",
        topic_planned: "Dynamic Programming on Trees & Bitmask DP",
      },
    ];
  }

  if (dayOfWeek === 3) { // Wednesday
    return [
      {
        id: `cse16-${date}-p1-2`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 1,
        subject_id: "sub-qalr",
        room_id: "room-kc-403", faculty_id: "fac-satish",
        date, start_time: "08:50", end_time: "10:30", status: "scheduled",
        unit_number: "Module 2", unit_name: "Quantitative Aptitude & Logical Reasoning",
        topic_planned: "Probability, Mixtures & Alligations, Logical Clocks",
      },
      {
        id: `cse16-${date}-p3`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 3,
        subject_id: "sub-bcs503",
        room_id: "room-kc-403", faculty_id: "fac-asst-18",
        date, start_time: "10:40", end_time: "11:30", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Design & Analysis of Algorithm",
        topic_planned: "Dijkstra Algorithm with Fibonacci Heap bounds",
      },
      {
        id: `cse16-${date}-p4-5`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 4,
        subject_id: "sub-bcs552",
        room_id: "room-kc-lab-23", faculty_id: "fac-asst-41",
        date, start_time: "11:30", end_time: "13:10", status: "scheduled",
        unit_number: "Lab Exp 6", unit_name: "Web Tech Lab (G1) / DAA Lab (G2)",
        topic_planned: "G1: Lab 23 (Ms. Neha Gaur) / G2: Lab 20 (Mr. Vinay / Ms. Shruti)",
      },
      {
        id: `cse16-${date}-p6`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 6,
        subject_id: "sub-soft-skill",
        room_id: "room-kc-403", faculty_id: "fac-asst-44",
        date, start_time: "14:00", end_time: "14:50", status: "scheduled",
        unit_number: "Module 3", unit_name: "Soft Skills Training",
        topic_planned: "Group Discussion dynamics and conflict resolution",
      },
      {
        id: `cse16-${date}-p7`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 7,
        subject_id: "sub-bcs503",
        room_id: "room-kc-403", faculty_id: "fac-asst-18",
        date, start_time: "14:50", end_time: "15:40", status: "scheduled",
        unit_number: "Unit 4", unit_name: "Design & Analysis of Algorithm",
        topic_planned: "Bellman-Ford Algorithm and Negative Cycle Detection",
      },
      {
        id: `cse16-${date}-p8`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 8,
        subject_id: "sub-bcs502",
        room_id: "room-kc-403", faculty_id: "fac-rishabh",
        date, start_time: "15:40", end_time: "16:30", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Web Technology",
        topic_planned: "JavaScript Asynchronous Event Loop & Microtasks",
      },
    ];
  }

  if (dayOfWeek === 4) { // Thursday
    return [
      {
        id: `cse16-${date}-p1-2`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 1,
        subject_id: "sub-dsa",
        room_id: "room-kc-403", faculty_id: "fac-dsa",
        date, start_time: "08:50", end_time: "10:30", status: "scheduled",
        unit_number: "Module 4", unit_name: "DSA Placement Training",
        topic_planned: "Advanced Graph Algorithms: Tarjan's Bridge-Finding",
      },
      {
        id: `cse16-${date}-p3`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 3,
        subject_id: "sub-domain-trg",
        room_id: "room-kc-403", faculty_id: "fac-asst-12",
        date, start_time: "10:40", end_time: "11:30", status: "scheduled",
        unit_number: "Track 1", unit_name: "Domain Training",
        topic_planned: "Container Security and Network Segmentation",
      },
      {
        id: `cse16-${date}-p4-5`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 4,
        subject_id: "sub-bcs551",
        room_id: "room-kc-lab-9", faculty_id: "fac-asst-35",
        date, start_time: "11:30", end_time: "13:10", status: "scheduled",
        unit_number: "Lab Exp 7", unit_name: "DBMS Lab (G1) / Web Tech Lab (G2)",
        topic_planned: "G1: KC Lab 9 (Ms. Tanvi Shree) / G2: KC Lab 10 (Ms. Anshika)",
      },
      {
        id: `cse16-${date}-p6`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 6,
        subject_id: "sub-bcs055",
        room_id: "room-kc-403", faculty_id: "fac-asst-52",
        date, start_time: "14:00", end_time: "14:50", status: "scheduled",
        unit_number: "Unit 3", unit_name: "Machine Learning Techniques",
        topic_planned: "Ensemble Learning: Bagging, Boosting and AdaBoost",
      },
      {
        id: `cse16-${date}-p7-8`,
        batch_id: "batch-y3-cse16",
        year: 3, semester: 5, section: "CSE-16", period_number: 7,
        subject_id: "sub-fsd",
        room_id: "room-kc-403", faculty_id: "fac-rohini",
        date, start_time: "14:50", end_time: "16:30", status: "scheduled",
        unit_number: "Module 3", unit_name: "Full Stack Development (FSD)",
        topic_planned: "Deployment of MERN Stack application to cloud server",
      },
    ];
  }

  // Friday (day 5)
  return [
    {
      id: `cse16-${date}-p1`,
      batch_id: "batch-y3-cse16",
      year: 3, semester: 5, section: "CSE-16", period_number: 1,
      subject_id: "sub-bcs054",
      room_id: "room-kc-403", faculty_id: "fac-asst-68",
      date, start_time: "08:50", end_time: "09:40", status: "scheduled",
      unit_number: "Unit 3", unit_name: "OOSD with C++",
      topic_planned: "Virtual Base Classes & Runtime Type Identification",
    },
    {
      id: `cse16-${date}-p2`,
      batch_id: "batch-y3-cse16",
      year: 3, semester: 5, section: "CSE-16", period_number: 2,
      subject_id: "sub-bcs501",
      room_id: "room-kc-403", faculty_id: "fac-asst-12",
      date, start_time: "09:40", end_time: "10:30", status: "scheduled",
      unit_number: "Unit 3", unit_name: "Database Management System",
      topic_planned: "Relational Query Optimization and Heuristic Trees",
    },
    {
      id: `cse16-${date}-p3`,
      batch_id: "batch-y3-cse16",
      year: 3, semester: 5, section: "CSE-16", period_number: 3,
      subject_id: "sub-bcs054",
      room_id: "room-kc-403", faculty_id: "fac-asst-68",
      date, start_time: "10:40", end_time: "11:30", status: "scheduled",
      unit_number: "Unit 4", unit_name: "OOSD with C++",
      topic_planned: "Standard Template Library (STL): Vectors, Maps and Sets",
    },
    {
      id: `cse16-${date}-p4-5`,
      batch_id: "batch-y3-cse16",
      year: 3, semester: 5, section: "CSE-16", period_number: 4,
      subject_id: "sub-dsa",
      room_id: "room-kc-403", faculty_id: "fac-dsa",
      date, start_time: "11:30", end_time: "13:10", status: "scheduled",
      unit_number: "Module 5", unit_name: "DSA Placement Training",
      topic_planned: "String Matching: KMP Algorithm and Rabin-Karp",
    },
    {
      id: `cse16-${date}-p6`,
      batch_id: "batch-y3-cse16",
      year: 3, semester: 5, section: "CSE-16", period_number: 6,
      subject_id: "sub-bcs055",
      room_id: "room-kc-403", faculty_id: "fac-asst-52",
      date, start_time: "14:00", end_time: "14:50", status: "scheduled",
      unit_number: "Unit 4", unit_name: "Machine Learning Techniques",
      topic_planned: "Neural Networks: Backpropagation & Activation Functions",
    },
    {
      id: `cse16-${date}-p7-8`,
      batch_id: "batch-y3-cse16",
      year: 3, semester: 5, section: "CSE-16", period_number: 7,
      subject_id: "sub-applied-ai",
      room_id: "room-kc-403", faculty_id: "fac-asst-12",
      date, start_time: "14:50", end_time: "16:30", status: "scheduled",
      unit_number: "Unit 3", unit_name: "Applied AI Domain Training",
      topic_planned: "Natural Language Processing with Transformers & BERT",
      note: "Continuous 2-period lab walkthrough with Mr. Anurag Gupta.",
    },
  ];
}

// Master Schedule Dispatcher by Section & Date
export function getScheduleForSectionAndDate(section: string, dateStr: string): LectureInstance[] {
  const d = new Date(dateStr);
  const day = d.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat

  // College is OFF on Saturday and Sunday
  if (day === 0 || day === 6) return [];

  const sec = section.toUpperCase();
  if (sec === "CSE-14") return generateCSE14Schedule(day, dateStr);
  if (sec === "CSE-16") return generateCSE16Schedule(day, dateStr);
  // Default to CSE-15 (or CSE-13 using CSE-15 core structure)
  return generateCSE15Schedule(day, dateStr);
}

// Today's default schedule for CSE-15
export function generateCSE15TodaySchedule(): LectureInstance[] {
  const todayStr = getIsoDate(0);
  const day = new Date().getDay();
  const effectiveDay = day >= 1 && day <= 5 ? day : 1; // Default to Monday if viewing on weekend
  return generateCSE15Schedule(effectiveDay, todayStr);
}

// General Dispatcher
export function getScheduleByYearAndSection(year: number, section?: string, dateStr?: string): LectureInstance[] {
  const date = dateStr || getIsoDate(0);
  const sec = (section || "CSE-15").toUpperCase();
  return getScheduleForSectionAndDate(sec, date);
}
