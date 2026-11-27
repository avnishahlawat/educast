# Educast - Academic Timetable and Lecture Notification Platform

Department of Computer Science and Engineering  
ABES Engineering College (ABESEC), Ghaziabad  
Full Stack Development (FSD) Project Submission (Session 2026-27)

---

## 1. Project Information

- Project Name: Educast
- Institution: ABES Engineering College, Ghaziabad (AKTU College Code: 032)
- Department: Computer Science and Engineering
- Project Type: Full Stack Web Application / PWA

### Team Members

- Avnish Kumar (Branch: CSE, Section: CSE-15)
- Ayush Krishna Sharma (Branch: CSE, Section: CSE-15)

---

## 2. Live Deployment URL

- Deployed Render URL: https://educast-9oib.onrender.com/
- Login Portal: https://educast-9oib.onrender.com/login
- Local Development URL: http://localhost:3000

---

## 3. User Login Credentials (All Roles)

The platform opens directly to the login portal (`/login`) for unauthenticated visitors and implements role-based access control for Administrators, Faculty, and Students. All accounts use the password `password123`.

- Admin Username: `ADMIN001` | Admin Password: `password123` (use the **Faculty Portal** tab on `/login`)
- Student Username: `2400320100289` | Student Password: `password123` (use the **Student Portal** tab on `/login`)

| User Role | Username / Identifier | Password | Access Scope and Responsibilities |
| :--- | :--- | :--- | :--- |
| Administrator | ADMIN001 | password123 | Campus management, holiday declarations, timetable ingestion, delivery monitoring |
| Faculty (HOD) | PROF101 | password123 | Dr. Pankaj Kumar Sharma (HOD & Professor). Lesson records and department broadcasts |
| Faculty (Teacher) | ASST318 | password123 | Mr. Vinay Singh (Design and Analysis of Algorithms - BCS 503). Room KC-402 |
| Faculty (Teacher) | ASST335 | password123 | Ms. Tanvi Shree (Database Management Systems - BCS 501). Room KC-402 |
| Faculty (Teacher) | ASST380 | password123 | Ms. Tripti Panday (Database Management Systems - BCS 501). Room KC-401 |
| Faculty (Teacher) | ASSC201 | password123 | Dr. Jitendra Kumar Jindal (Associate Professor). Room KC-401 |
| Faculty (Teacher) | ASSC210 | password123 | Dr. Seema (Machine Learning Techniques - BCS 055). Room KC-401 |
| Student (CSE-15) | 2400320100289 | password123 | Aarav Sharma (3rd Year, Semester 5, Section CSE-15). Primary room KC-402 |
| Student (CSE-15) | 2400320100312 | password123 | Aanya Tyagi (3rd Year, Semester 5, Section CSE-15). Primary room KC-402 |
| Student (CSE-14) | 2400320100217 | password123 | Aayush Saxena (3rd Year, Semester 5, Section CSE-14). Primary room KC-401 |
| Student (CSE-16) | 2400320100361 | password123 | Aditya Kapoor (3rd Year, Semester 5, Section CSE-16). Primary room KC-403 |

---

## 4. Campus Structure and Classroom Allocation

- Campus: ABES Engineering College, Ghaziabad
- Academic Session: 2026-27 (Odd Semester, August 1 to December 31)
- Working Days: Monday through Friday (8 periods daily, 08:50 to 16:30)
- Weekend Policy: Saturday and Sunday are strictly college off days.

### Classroom Allocations (Cluster-2)

- Section CSE-14: Class Room KC-401 (Kalpana Chawla Block, 4th Floor)
- Section CSE-15: Class Room KC-402 (Kalpana Chawla Block, 4th Floor)
- Section CSE-16: Class Room KC-403 (Kalpana Chawla Block, 4th Floor)
- Laboratories: KC Lab 9 and KC Lab 10 (4th Floor), Lab 20 and Lab 23 (5th Floor)

---

## 5. Technology Stack

- Frontend: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- State and Offline Storage: Dexie.js (IndexedDB), LocalStorage
- Messaging and API: Next.js Route Handlers, Twilio REST API, Meta Graph API
- Testing: Vitest test suite (`npm test`)

---

## 6. Authors and Maintenance

- Avnish Kumar, B.Tech CSE (Section CSE-15)
- Ayush Krishna Sharma, B.Tech CSE (Section CSE-15)
- Department of Computer Science and Engineering
- ABES Engineering College, Ghaziabad

Copyright 2026 ABESEC Ghaziabad. All Rights Reserved.
