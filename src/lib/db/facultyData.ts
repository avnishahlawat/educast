// ============================================================================
// OFFICIAL COLLEGE FACULTY DIRECTORY
// Categorized by Designation: Professors, Associate Professors, Assistant Professors, PG Faculty
// ============================================================================

export interface FacultyMember {
  id: string;
  name: string;
  title: "Prof." | "Dr." | "Mr." | "Ms.";
  designation: "Professor" | "Associate Professor" | "Assistant Professor" | "Post Graduation Faculty";
  department: string;
  email: string;
  facultyId: string;
}

export const PROFESSORS: string[] = [
  "Dr. Pankaj Kumar Sharma",
  "Dr. Rakesh Ranjan",
  "Dr. Manu Singh",
  "Dr. Rohit Rastogi",
  "Dr. Kadambri Agarwal",
  "Dr. Anshul Tickoo",
  "Dr. Anil Kumar Dubey",
];

export const ASSOCIATE_PROFESSORS: string[] = [
  "Dr. Jitendra Kumar",
  "Dr. Sandhya Avasthi",
  "Dr. Neha Gupta",
  "Dr. Shanu Sharma",
  "Dr. Shruti Gupta",
  "Dr. Somya Srivastava",
  "Dr. Vipin Sharma",
  "Dr. Anshika Agarwal",
];

export const ASSISTANT_PROFESSORS: string[] = [
  "Ms. Vandana Sharma",
  "Mr. Akhilesh Kumar Srivastava",
  "Mr. Varun Kumar",
  "Dr. Shweta Roy",
  "Dr. Vivek Srivastava",
  "Mr. Deepak Kanojia",
  "Mr. Sumit Agarwal",
  "Mr. Abhishek Kumar Shukla",
  "Mr. Arvind Kumar",
  "Ms. Kanchan Dixit",
  "Ms. Pooja Singhal",
  "Mr. Anurag Gupta",
  "Mr. Gaurav Vats",
  "Ms. Madhvi Gaur",
  "Mr. Devendra Kumar Misra",
  "Ms. Laxmi Saraswat",
  "Ms. Abhilasha Varshney",
  "Mr. Vinay Singh",
  "Ms. Sapna Jain",
  "Ms. Neetu Bansla",
  "Ms. Malvika Gupta",
  "Dr. Disha Mohini Pathak",
  "Mr. Dhaneshwar Kumar",
  "Mr. Praveen Kumar Rai",
  "Mr. Vaibhav Ranjan",
  "Mr. Vivek Kumar",
  "Mr. Aditya Tandon",
  "Ms. Babli Kumari",
  "Ms. Aditi Arora",
  "Ms. Anita Rani",
  "Ms. Sarita Yadav",
  "Ms. Shweta Singh",
  "Ms. Medha Malik",
  "Ms. Sonia Lamba",
  "Ms. Tanvi Shree",
  "Ms. Satwik Teotia",
  "Mr. Chandrahas Mishra",
  "Ms. Jyoti Sharma",
  "Ms. Shivani Trivedi",
  "Ms. Nepali Singla",
  "Ms. Neha Gaur",
  "Ms. Nidhi Yadav",
  "Ms. Jasmine",
  "Ms. Swati",
  "Ms. Bharati Shukla",
  "Ms. Yashi Rastogi",
  "Ms. Harsiddhi Singhdev",
  "Ms. Ayushi Agarwal",
  "Ms. Apoorva Singh",
  "Ms. Ashtha Goyal",
  "Mr. Vikas Maurya",
  "Ms. Shruti Agarwal",
  "Ms. Komal",
  "Mr. Abhishek Yadav",
  "Mr. Sanghpriya Gautam",
  "Mr. Vikky",
  "Mr. Shashank Swaroop",
  "Ms. Shruti Keshari",
  "Mr. Mayank Mittal",
  "Ms. Tanushri",
  "Ms. Mansi Mahendru",
  "Ms. Nidhi Shalya",
  "Mr. Abhishek Chaudhary",
  "Ms. Akshita Sharma",
  "Ms. Anuksha Srivastava",
  "Ms. Ashi Agarwal",
  "Ms. Shailja Varshney",
  "Ms. Nainsi Jain",
  "Mr. Ravi Sikka",
  "Ms. Anshika Chaudhary",
  "Ms. Beena Srivastava",
  "Mr. Rahul Kumar",
  "Mr. Arshad Ali",
  "Ms. Divya Maheshwari",
  "Pratik Singh",
];

export const PG_FACULTY: string[] = [
  "Dr. Sandhya Avasthi",
  "Dr. Kadambri Agarwal",
];

function sanitizeId(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 10);
}

function extractTitle(name: string): "Prof." | "Dr." | "Mr." | "Ms." {
  if (name.startsWith("Dr.")) return "Dr.";
  if (name.startsWith("Prof.")) return "Prof.";
  if (name.startsWith("Ms.")) return "Ms.";
  return "Mr.";
}

// Build complete structured directory
export const ALL_FACULTY: FacultyMember[] = [
  ...PROFESSORS.map((name, i) => ({
    id: `fac-prof-${i + 1}`,
    facultyId: `PROF${101 + i}`,
    name,
    title: extractTitle(name),
    designation: "Professor" as const,
    department: "Computer Science & Engineering",
    email: `${sanitizeId(name)}@college.edu.in`,
  })),
  ...ASSOCIATE_PROFESSORS.map((name, i) => ({
    id: `fac-assoc-${i + 1}`,
    facultyId: `ASSC${201 + i}`,
    name,
    title: extractTitle(name),
    designation: "Associate Professor" as const,
    department: "Computer Science & Engineering",
    email: `${sanitizeId(name)}@college.edu.in`,
  })),
  ...ASSISTANT_PROFESSORS.map((name, i) => ({
    id: `fac-asst-${i + 1}`,
    facultyId: `ASST${301 + i}`,
    name,
    title: extractTitle(name),
    designation: "Assistant Professor" as const,
    department: "Computer Science & Engineering",
    email: `${sanitizeId(name)}@college.edu.in`,
  })),
];

export function getFacultyByName(name: string): FacultyMember | undefined {
  return ALL_FACULTY.find((f) => f.name.toLowerCase() === name.toLowerCase());
}
