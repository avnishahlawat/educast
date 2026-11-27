// ============================================================================
// EDUCAST SUBJECT SYLLABUS DATA (Session 2026-27 w.e.f. Aug 1 - Dec 31)
// Official AKTU Unit-wise Curriculum & Pedagogical Lecture Progressions
// ============================================================================

export interface SyllabusLectureTopic {
  unitNumber: string;
  unitName: string;
  topic: string;
}

export const SUBJECT_SYLLABUS_MAP: Record<string, SyllabusLectureTopic[]> = {
  // --- BCS 501: Database Management System ---
  BCS501: [
    { unitNumber: "Unit 1", unitName: "Introduction to Databases & ER Modeling", topic: "Introduction to Database Systems, Schema vs Instances, 3-Tier Architecture." },
    { unitNumber: "Unit 1", unitName: "Introduction to Databases & ER Modeling", topic: "Entity Relationship Model: Entity Sets, Attributes, Relationship Sets & Cardinalities." },
    { unitNumber: "Unit 1", unitName: "Introduction to Databases & ER Modeling", topic: "Enhanced ER (EER) Modeling: Specialization, Generalization and Aggregation." },
    { unitNumber: "Unit 1", unitName: "Introduction to Databases & ER Modeling", topic: "Relational Model Concepts: Domains, Tuples, Relations, Candidate Keys & Foreign Keys." },
    { unitNumber: "Unit 1", unitName: "Introduction to Databases & ER Modeling", topic: "Relational Algebra: Selection, Projection, Cartesian Product, Set Operations." },
    { unitNumber: "Unit 1", unitName: "Introduction to Databases & ER Modeling", topic: "Relational Algebra: Joins (Theta, Equi, Natural, Outer Joins) and Division Operator." },
    { unitNumber: "Unit 1", unitName: "Introduction to Databases & ER Modeling", topic: "Tuple Relational Calculus & Domain Relational Calculus with Query Examples." },
    { unitNumber: "Unit 1", unitName: "Introduction to Databases & ER Modeling", topic: "ER-to-Relational Schema Mapping Algorithms & Integrity Constraints Validation." },

    { unitNumber: "Unit 2", unitName: "SQL & Relational Database Design", topic: "SQL Basics: DDL, DML, DCL Commands, Primary & Foreign Key Constraints." },
    { unitNumber: "Unit 2", unitName: "SQL & Relational Database Design", topic: "Advanced SQL Queries: Nested Subqueries, Correlated Subqueries, Aggregate Functions." },
    { unitNumber: "Unit 2", unitName: "SQL & Relational Database Design", topic: "SQL Joins: Inner, Left Outer, Right Outer, and Full Outer Joins with Complex Filters." },
    { unitNumber: "Unit 2", unitName: "SQL & Relational Database Design", topic: "Database Views, Assertions, Triggers and Stored Procedures Architecture." },
    { unitNumber: "Unit 2", unitName: "SQL & Relational Database Design", topic: "Informal Design Guidelines for Relation Schemas, Redundancy & Anomalies." },
    { unitNumber: "Unit 2", unitName: "SQL & Relational Database Design", topic: "Functional Dependencies: Definition, Closure of Attribute Set, Armstrong Axioms." },
    { unitNumber: "Unit 2", unitName: "SQL & Relational Database Design", topic: "Minimal Cover of Functional Dependencies & Equivalence of Sets of FDs." },
    { unitNumber: "Unit 2", unitName: "SQL & Relational Database Design", topic: "Lossless Join Decomposition & Dependency Preservation Properties." },

    { unitNumber: "Unit 3", unitName: "Normalization Theory", topic: "Normal Forms: First Normal Form (1NF) and Second Normal Form (2NF) Decomposition." },
    { unitNumber: "Unit 3", unitName: "Normalization Theory", topic: "Third Normal Form (3NF): Definition, Synthesis Algorithm and Verification." },
    { unitNumber: "Unit 3", unitName: "Normalization Theory", topic: "Boyce-Codd Normal Form (BCNF): Definition, Testing and Decomposition." },
    { unitNumber: "Unit 3", unitName: "Normalization Theory", topic: "Multi-valued Dependencies (MVD) & Fourth Normal Form (4NF)." },
    { unitNumber: "Unit 3", unitName: "Normalization Theory", topic: "Join Dependencies (JD) and Fifth Normal Form (5NF / Project-Join NF)." },
    { unitNumber: "Unit 3", unitName: "Normalization Theory", topic: "Comprehensive Numerical Problem Solving on Normalization Decomposition." },
    { unitNumber: "Unit 3", unitName: "Normalization Theory", topic: "Denormalization Strategies and Practical OLTP vs OLAP Design Tradeoffs." },

    { unitNumber: "Unit 4", unitName: "Transaction Processing & Concurrency", topic: "Transaction Concept: States of Transaction and ACID Properties." },
    { unitNumber: "Unit 4", unitName: "Transaction Processing & Concurrency", topic: "Concurrent Executions and Schedules: Conflict and View Serializability." },
    { unitNumber: "Unit 4", unitName: "Transaction Processing & Concurrency", topic: "Testing for Serializability: Precedence Graphs & Topological Sort." },
    { unitNumber: "Unit 4", unitName: "Transaction Processing & Concurrency", topic: "Recoverability, Cascading Rollbacks, and Cascadeless Schedules." },
    { unitNumber: "Unit 4", unitName: "Transaction Processing & Concurrency", topic: "Lock-Based Protocols: Shared/Exclusive Locks & Two-Phase Locking (2PL)." },
    { unitNumber: "Unit 4", unitName: "Transaction Processing & Concurrency", topic: "Strict 2PL, Rigorous 2PL, and Deadlock Handling (Prevention, Detection, Recovery)." },
    { unitNumber: "Unit 4", unitName: "Transaction Processing & Concurrency", topic: "Timestamp-Based Protocols: Thomas Write Rule and Validation Techniques." },
    { unitNumber: "Unit 4", unitName: "Transaction Processing & Concurrency", topic: "Multiple Granularity Locking and Tree-Based Locking Protocols." },

    { unitNumber: "Unit 5", unitName: "Recovery, Indexing & Query Processing", topic: "Failure Classification, Storage Structures and Log-Based Recovery." },
    { unitNumber: "Unit 5", unitName: "Recovery, Indexing & Query Processing", topic: "Deferred Database Modification vs Immediate Database Modification Recovery." },
    { unitNumber: "Unit 5", unitName: "Recovery, Indexing & Query Processing", topic: "Checkpoints Mechanism and ARIES Recovery Algorithm Overview." },
    { unitNumber: "Unit 5", unitName: "Recovery, Indexing & Query Processing", topic: "File Organization: Heap, Ordered (Sorted) Files, and Hashing." },
    { unitNumber: "Unit 5", unitName: "Recovery, Indexing & Query Processing", topic: "Indexing Structures: Primary, Clustering, Secondary and Multilevel Indices." },
    { unitNumber: "Unit 5", unitName: "Recovery, Indexing & Query Processing", topic: "B-Tree Indices: Structure, Search, Insertion and Deletion Algorithms." },
    { unitNumber: "Unit 5", unitName: "Recovery, Indexing & Query Processing", topic: "B+ Tree Indices: Balanced Multi-level Indexing, Range Queries." },
    { unitNumber: "Unit 5", unitName: "Recovery, Indexing & Query Processing", topic: "Query Processing Overview: Parsing, Translation, Heuristic Query Optimization." },
    { unitNumber: "Unit 5", unitName: "Recovery, Indexing & Query Processing", topic: "Cost-Based Query Optimization & Join Order Selection." },
    { unitNumber: "Unit 5", unitName: "Recovery, Indexing & Query Processing", topic: "Semester Revision, AKTU Question Paper Walkthrough & Doubt Clearing." },
  ],

  // --- BCS 502: Web Technology ---
  BCS502: [
    { unitNumber: "Unit 1", unitName: "Web Foundations & Responsive UI", topic: "Web Architecture, HTTP/HTTPS Protocol Lifecycle, DNS & Web Servers." },
    { unitNumber: "Unit 1", unitName: "Web Foundations & Responsive UI", topic: "HTML5 Semantic Elements: header, nav, main, section, article, footer, aside." },
    { unitNumber: "Unit 1", unitName: "Web Foundations & Responsive UI", topic: "HTML5 Web Forms: Input Types, Validation Attributes and Accessible Markup." },
    { unitNumber: "Unit 1", unitName: "Web Foundations & Responsive UI", topic: "CSS3 Box Model, Display properties (block, inline, inline-block, none)." },
    { unitNumber: "Unit 1", unitName: "Web Foundations & Responsive UI", topic: "CSS3 Flexbox Architecture: Justify Content, Align Items, Flex Grow/Shrink." },
    { unitNumber: "Unit 1", unitName: "Web Foundations & Responsive UI", topic: "CSS3 Grid Layout: Template Columns/Rows, Grid Areas, Fractional Units (fr)." },
    { unitNumber: "Unit 1", unitName: "Web Foundations & Responsive UI", topic: "Responsive Web Design: Viewport Meta Tag, CSS Media Queries, Mobile-First Breakpoints." },
    { unitNumber: "Unit 1", unitName: "Web Foundations & Responsive UI", topic: "CSS Transitions, Transforms, Keyframe Animations and Performance Optimization." },

    { unitNumber: "Unit 2", unitName: "JavaScript ES6+ & DOM Engineering", topic: "JavaScript Fundamentals: Scope (var, let, const), Hoisting, Execution Context." },
    { unitNumber: "Unit 2", unitName: "JavaScript ES6+ & DOM Engineering", topic: "ES6+ Features: Arrow Functions, Destructuring, Spread/Rest Operators, Template Literals." },
    { unitNumber: "Unit 2", unitName: "JavaScript ES6+ & DOM Engineering", topic: "DOM Tree Traversal, Node Selection, Class Manipulation and Dynamic Element Creation." },
    { unitNumber: "Unit 2", unitName: "JavaScript ES6+ & DOM Engineering", topic: "Event Bubbling, Event Capturing, Event Delegation and Custom Events." },
    { unitNumber: "Unit 2", unitName: "JavaScript ES6+ & DOM Engineering", topic: "Asynchronous JavaScript: Event Loop, Call Stack, Callback Queue, Microtask Queue." },
    { unitNumber: "Unit 2", unitName: "JavaScript ES6+ & DOM Engineering", topic: "JavaScript Promises: States, Chaining (.then, .catch, .finally), Promise.all/allSettled." },
    { unitNumber: "Unit 2", unitName: "JavaScript ES6+ & DOM Engineering", topic: "Async/Await Paradigm, Error Handling with Try/Catch, Fetch API with JSON." },
    { unitNumber: "Unit 2", unitName: "JavaScript ES6+ & DOM Engineering", topic: "Client-Side Storage: LocalStorage, SessionStorage, IndexedDB, Cookies." },

    { unitNumber: "Unit 3", unitName: "Backend Engineering with Node.js & Express", topic: "Node.js Runtime Architecture, V8 Engine, Libuv, Non-blocking I/O Model." },
    { unitNumber: "Unit 3", unitName: "Backend Engineering with Node.js & Express", topic: "Node.js Core Modules: fs, path, http, events, and NPM Package Management." },
    { unitNumber: "Unit 3", unitName: "Backend Engineering with Node.js & Express", topic: "Express.js Setup: Application Routing, Request & Response Lifecycle." },
    { unitNumber: "Unit 3", unitName: "Backend Engineering with Node.js & Express", topic: "Express Middleware: Built-in, Third-party (cors, morgan), Custom Logger Middlewares." },
    { unitNumber: "Unit 3", unitName: "Backend Engineering with Node.js & Express", topic: "RESTful API Architecture Principles, HTTP Verbs (GET, POST, PUT, DELETE, PATCH)." },
    { unitNumber: "Unit 3", unitName: "Backend Engineering with Node.js & Express", topic: "CRUD Operations Implementation with MongoDB / PostgreSQL Integration." },
    { unitNumber: "Unit 3", unitName: "Backend Engineering with Node.js & Express", topic: "Request Body Parsing, Query Parameters, Route Parameters and Input Validation (Zod/Joi)." },
    { unitNumber: "Unit 3", unitName: "Backend Engineering with Node.js & Express", topic: "Centralized Error Handling in Express APIs and Standardized HTTP Status Codes." },

    { unitNumber: "Unit 4", unitName: "Frontend Frameworks & React.js", topic: "Single Page Application (SPA) vs Multi-Page Architecture, Virtual DOM Mechanics." },
    { unitNumber: "Unit 4", unitName: "Frontend Frameworks & React.js", topic: "React Basics: JSX Syntax, Functional Components, Props and Component Composition." },
    { unitNumber: "Unit 4", unitName: "Frontend Frameworks & React.js", topic: "React Hooks: useState for Local State, Controlled Form Inputs, Derived State." },
    { unitNumber: "Unit 4", unitName: "Frontend Frameworks & React.js", topic: "React Hooks: useEffect for Side Effects, Dependency Array Pitfalls, Cleanup Functions." },
    { unitNumber: "Unit 4", unitName: "Frontend Frameworks & React.js", topic: "Conditional Rendering, List Rendering with Keys, Performance Rules." },
    { unitNumber: "Unit 4", unitName: "Frontend Frameworks & React.js", topic: "State Lifting, Prop Drilling Solutions, React Context API for Global State." },
    { unitNumber: "Unit 4", unitName: "Frontend Frameworks & React.js", topic: "React Router DOM: BrowserRouter, Routes, Route, Link, NavLink, useParams, useNavigate." },
    { unitNumber: "Unit 4", unitName: "Frontend Frameworks & React.js", topic: "Custom React Hooks Design for Data Fetching & Window Dimensions." },

    { unitNumber: "Unit 5", unitName: "Web Security, PWA & Cloud Deployment", topic: "Web Security Threats: Cross-Site Scripting (XSS) Prevention & Content Security Policy." },
    { unitNumber: "Unit 5", unitName: "Web Security, PWA & Cloud Deployment", topic: "Cross-Site Request Forgery (CSRF) & SameSite Cookie Policies." },
    { unitNumber: "Unit 5", unitName: "Web Security, PWA & Cloud Deployment", topic: "Authentication Architecture: JWT (JSON Web Tokens), Refresh Tokens, bcrypt Password Hashing." },
    { unitNumber: "Unit 5", unitName: "Web Security, PWA & Cloud Deployment", topic: "Progressive Web Apps (PWA): Web App Manifest, Service Worker Lifecycle." },
    { unitNumber: "Unit 5", unitName: "Web Security, PWA & Cloud Deployment", topic: "Service Worker Caching Strategies: Cache-First, Network-First, Stale-While-Revalidate." },
    { unitNumber: "Unit 5", unitName: "Web Security, PWA & Cloud Deployment", topic: "Web Push Notifications API & Background Sync Capabilities." },
    { unitNumber: "Unit 5", unitName: "Web Security, PWA & Cloud Deployment", topic: "Build Optimization: Tree Shaking, Minification, Code Splitting, Lighthouse Audits." },
    { unitNumber: "Unit 5", unitName: "Web Security, PWA & Cloud Deployment", topic: "Semester Summary, Full-Stack Project Evaluation & Exam Preparation." },
  ],

  // --- BCS 503: Design & Analysis of Algorithm ---
  BCS503: [
    { unitNumber: "Unit 1", unitName: "Asymptotic Analysis & Recurrences", topic: "Algorithm Definition, Space & Time Complexity, Worst, Best & Average Case." },
    { unitNumber: "Unit 1", unitName: "Asymptotic Analysis & Recurrences", topic: "Asymptotic Notations: Big-O, Big-Omega, Big-Theta, Little-o, Little-Omega Definitions & Proofs." },
    { unitNumber: "Unit 1", unitName: "Asymptotic Analysis & Recurrences", topic: "Recurrence Relations: Substitution Method with Induction Proofs." },
    { unitNumber: "Unit 1", unitName: "Asymptotic Analysis & Recurrences", topic: "Recurrence Relations: Recursion Tree Method with Height & Work per Level." },
    { unitNumber: "Unit 1", unitName: "Asymptotic Analysis & Recurrences", topic: "Master's Theorem for Divide-and-Conquer Recurrences & Extended Master Method." },
    { unitNumber: "Unit 1", unitName: "Asymptotic Analysis & Recurrences", topic: "Divide and Conquer: Merge Sort Analysis and Lower Bound for Comparison Sort." },
    { unitNumber: "Unit 1", unitName: "Asymptotic Analysis & Recurrences", topic: "Divide and Conquer: Quick Sort, Randomized Quick Sort & Partitioning Algorithms." },
    { unitNumber: "Unit 1", unitName: "Asymptotic Analysis & Recurrences", topic: "Linear Time Sorting: Counting Sort, Radix Sort and Bucket Sort." },

    { unitNumber: "Unit 2", unitName: "Advanced Data Structures & Disjoint Sets", topic: "Binary Search Trees: Search, Insertion, Deletion and Inorder Traversal." },
    { unitNumber: "Unit 2", unitName: "Advanced Data Structures & Disjoint Sets", topic: "Red-Black Trees: Properties, Left & Right Rotations, Insertion Rebalancing Cases." },
    { unitNumber: "Unit 2", unitName: "Advanced Data Structures & Disjoint Sets", topic: "Red-Black Trees: Deletion Algorithms and Double Black Node Handling." },
    { unitNumber: "Unit 2", unitName: "Advanced Data Structures & Disjoint Sets", topic: "Binomial Heaps: Definition, Structure, Union, Extract-Min Algorithms." },
    { unitNumber: "Unit 2", unitName: "Advanced Data Structures & Disjoint Sets", topic: "Fibonacci Heaps: Amortized Analysis, Cascading Cut, Decrease-Key Operation." },
    { unitNumber: "Unit 2", unitName: "Advanced Data Structures & Disjoint Sets", topic: "Disjoint Set Data Structure (Union-Find): Find and Union Operations." },
    { unitNumber: "Unit 2", unitName: "Advanced Data Structures & Disjoint Sets", topic: "Disjoint Sets Optimization: Union by Rank and Path Compression (Inverse Ackermann)." },

    { unitNumber: "Unit 3", unitName: "Greedy Technique & Dynamic Programming", topic: "Greedy Strategy Characteristics: Greedy Choice Property and Optimal Substructure." },
    { unitNumber: "Unit 3", unitName: "Greedy Technique & Dynamic Programming", topic: "Fractional Knapsack Problem and Activity Selection Problem." },
    { unitNumber: "Unit 3", unitName: "Greedy Technique & Dynamic Programming", topic: "Huffman Coding Algorithm: Prefix Codes, Tree Construction and Compression." },
    { unitNumber: "Unit 3", unitName: "Greedy Technique & Dynamic Programming", topic: "Minimum Spanning Tree: Prim's Algorithm using Priority Queue." },
    { unitNumber: "Unit 3", unitName: "Greedy Technique & Dynamic Programming", topic: "Minimum Spanning Tree: Kruskal's Algorithm using Disjoint Sets." },
    { unitNumber: "Unit 3", unitName: "Greedy Technique & Dynamic Programming", topic: "Dynamic Programming Principles: Overlapping Subproblems and Memoization vs Tabulation." },
    { unitNumber: "Unit 3", unitName: "Greedy Technique & Dynamic Programming", topic: "0/1 Knapsack Problem: State Transition Table, Space Optimization." },
    { unitNumber: "Unit 3", unitName: "Greedy Technique & Dynamic Programming", topic: "Longest Common Subsequence (LCS): Recurrence, Table Construction, Backtracking." },
    { unitNumber: "Unit 3", unitName: "Greedy Technique & Dynamic Programming", topic: "Matrix Chain Multiplication: Optimal Parenthesization, Recurrence and Complexity." },

    { unitNumber: "Unit 4", unitName: "Graph Algorithms & Network Flow", topic: "Graph Representations: Adjacency Matrix and Adjacency List Tradeoffs." },
    { unitNumber: "Unit 4", unitName: "Graph Algorithms & Network Flow", topic: "Breadth-First Search (BFS) & Depth-First Search (DFS) with Edge Classifications." },
    { unitNumber: "Unit 4", unitName: "Graph Algorithms & Network Flow", topic: "Topological Sort & Strongly Connected Components (Kosaraju & Tarjan Algorithms)." },
    { unitNumber: "Unit 4", unitName: "Graph Algorithms & Network Flow", topic: "Single Source Shortest Path: Dijkstra's Algorithm with Non-Negative Weights." },
    { unitNumber: "Unit 4", unitName: "Graph Algorithms & Network Flow", topic: "Single Source Shortest Path: Bellman-Ford Algorithm with Negative Weight Cycles." },
    { unitNumber: "Unit 4", unitName: "Graph Algorithms & Network Flow", topic: "All-Pairs Shortest Path: Floyd-Warshall Algorithm Dynamic Programming Matrix." },
    { unitNumber: "Unit 4", unitName: "Graph Algorithms & Network Flow", topic: "Maximum Flow Problem: Flow Networks, Residual Capacity, Augmenting Paths." },
    { unitNumber: "Unit 4", unitName: "Graph Algorithms & Network Flow", topic: "Ford-Fulkerson Method and Edmonds-Karp Implementation." },

    { unitNumber: "Unit 5", unitName: "String Matching & Complexity Classes", topic: "String Matching: Naive String Matching Algorithm and Worst Case Analysis." },
    { unitNumber: "Unit 5", unitName: "String Matching & Complexity Classes", topic: "Rabin-Karp String Matching: Rolling Hash Function and Spurious Hits." },
    { unitNumber: "Unit 5", unitName: "String Matching & Complexity Classes", topic: "Knuth-Morris-Pratt (KMP) Algorithm: Prefix Function Computation and Matching." },
    { unitNumber: "Unit 5", unitName: "String Matching & Complexity Classes", topic: "Backtracking Strategy: N-Queens Problem and Subset Sum Problem." },
    { unitNumber: "Unit 5", unitName: "String Matching & Complexity Classes", topic: "Branch and Bound Technique: 15-Puzzle Problem and Traveling Salesperson." },
    { unitNumber: "Unit 5", unitName: "String Matching & Complexity Classes", topic: "Tractable vs Intractable Problems: Complexity Classes P, NP, NP-Hard, NP-Complete." },
    { unitNumber: "Unit 5", unitName: "String Matching & Complexity Classes", topic: "Polynomial-Time Reductions and Cook-Levin Theorem Overview." },
    { unitNumber: "Unit 5", unitName: "String Matching & Complexity Classes", topic: "Standard NP-Complete Problems: 3-SAT, Vertex Cover, Clique, Hamiltonian Cycle." },
    { unitNumber: "Unit 5", unitName: "String Matching & Complexity Classes", topic: "Approximation Algorithms: Vertex Cover and Traveling Salesperson Problem." },
    { unitNumber: "Unit 5", unitName: "String Matching & Complexity Classes", topic: "Course Conclusion, Comprehensive Review & AKTU Question Solving." },
  ],

  // --- BCS 054: Object Oriented System Design with C++ ---
  BCS054: [
    { unitNumber: "Unit 1", unitName: "Object-Oriented Paradigms & C++ Foundations", topic: "Object Orientation: Abstraction, Encapsulation, Modularity, Hierarchy." },
    { unitNumber: "Unit 1", unitName: "Object-Oriented Paradigms & C++ Foundations", topic: "Classes, Objects, Inline Functions, Memory Management (new/delete)." },
    { unitNumber: "Unit 1", unitName: "Object-Oriented Paradigms & C++ Foundations", topic: "Constructors: Default, Parameterized, Copy Constructor, Deep vs Shallow Copy." },
    { unitNumber: "Unit 1", unitName: "Object-Oriented Paradigms & C++ Foundations", topic: "Destructors, Static Data Members, Static Member Functions, Const Member Functions." },
    { unitNumber: "Unit 1", unitName: "Object-Oriented Paradigms & C++ Foundations", topic: "Inheritance Types: Single, Multilevel, Multiple, Hierarchical, Hybrid." },
    { unitNumber: "Unit 1", unitName: "Object-Oriented Paradigms & C++ Foundations", topic: "Access Specifiers in Inheritance & Ambiguity Resolution in Multiple Inheritance." },
    { unitNumber: "Unit 1", unitName: "Object-Oriented Paradigms & C++ Foundations", topic: "Polymorphism: Compile-Time (Function Overloading, Operator Overloading)." },
    { unitNumber: "Unit 1", unitName: "Object-Oriented Paradigms & C++ Foundations", topic: "Run-Time Polymorphism: Virtual Functions, Pure Virtual Functions, Abstract Classes." },

    { unitNumber: "Unit 2", unitName: "UML & Structural Modeling", topic: "UML Architecture: 4+1 View Model of Software Architecture." },
    { unitNumber: "Unit 2", unitName: "UML & Structural Modeling", topic: "Class Diagrams: Classes, Interfaces, Associations, Multiplicity, Roles." },
    { unitNumber: "Unit 2", unitName: "UML & Structural Modeling", topic: "Class Relationships: Aggregation vs Composition, Generalization, Dependency." },
    { unitNumber: "Unit 2", unitName: "UML & Structural Modeling", topic: "Object Diagrams: Snapshot Modeling, Instances and Links." },
    { unitNumber: "Unit 2", unitName: "UML & Structural Modeling", topic: "Component Diagrams & Deployment Diagrams for Hardware-Software Mapping." },
    { unitNumber: "Unit 2", unitName: "UML & Structural Modeling", topic: "Package Diagrams: Grouping Elements, Visibilities and Import/Access Dependencies." },

    { unitNumber: "Unit 3", unitName: "Behavioral Modeling & State Machines", topic: "Use Case Modeling: Actors, Use Cases, <<include>> and <<extend>> Relationships." },
    { unitNumber: "Unit 3", unitName: "Behavioral Modeling & State Machines", topic: "Sequence Diagrams: Lifelines, Synchronous/Asynchronous Messages, Activation Bars." },
    { unitNumber: "Unit 3", unitName: "Behavioral Modeling & State Machines", topic: "Communication (Collaboration) Diagrams: Object Interactions and Sequence Numbering." },
    { unitNumber: "Unit 3", unitName: "Behavioral Modeling & State Machines", topic: "Activity Diagrams: Action States, Control Flows, Decision Nodes, Swimlanes, Fork/Join." },
    { unitNumber: "Unit 3", unitName: "Behavioral Modeling & State Machines", topic: "State Machine Diagrams: States, Transitions, Events, Guards, Actions, Superstates." },

    { unitNumber: "Unit 4", unitName: "Object-Oriented Design Patterns", topic: "Design Pattern Principles: Single Responsibility, Open-Closed, Liskov, DIP." },
    { unitNumber: "Unit 4", unitName: "Object-Oriented Design Patterns", topic: "Creational Patterns: Singleton Pattern Implementation (Thread-Safe in C++)." },
    { unitNumber: "Unit 4", unitName: "Object-Oriented Design Patterns", topic: "Creational Patterns: Factory Method and Abstract Factory Pattern." },
    { unitNumber: "Unit 4", unitName: "Object-Oriented Design Patterns", topic: "Structural Patterns: Adapter Pattern (Object Adapter vs Class Adapter)." },
    { unitNumber: "Unit 4", unitName: "Object-Oriented Design Patterns", topic: "Structural Patterns: Composite Pattern and Decorator Pattern." },
    { unitNumber: "Unit 4", unitName: "Object-Oriented Design Patterns", topic: "Behavioral Patterns: Observer Pattern for Event Notification Systems." },
    { unitNumber: "Unit 4", unitName: "Object-Oriented Design Patterns", topic: "Behavioral Patterns: Strategy Pattern and Command Pattern." },

    { unitNumber: "Unit 5", unitName: "Advanced C++ & STL Architecture", topic: "Exception Handling: Try, Catch, Throw, Multiple Catches, Re-throwing." },
    { unitNumber: "Unit 5", unitName: "Advanced C++ & STL Architecture", topic: "Templates: Function Templates, Class Templates, Template Specialization." },
    { unitNumber: "Unit 5", unitName: "Advanced C++ & STL Architecture", topic: "Standard Template Library (STL): Sequence Containers (vector, deque, list)." },
    { unitNumber: "Unit 5", unitName: "Advanced C++ & STL Architecture", topic: "STL Associative Containers (set, multiset, map, multimap) & Unordered Maps." },
    { unitNumber: "Unit 5", unitName: "Advanced C++ & STL Architecture", topic: "STL Iterators, Functors and Generic Algorithms (sort, find, transform)." },
    { unitNumber: "Unit 5", unitName: "Advanced C++ & STL Architecture", topic: "Smart Pointers in Modern C++: unique_ptr, shared_ptr, weak_ptr." },
    { unitNumber: "Unit 5", unitName: "Advanced C++ & STL Architecture", topic: "Case Study & End-Semester Project Review: ATM / LMS System Architecture." },
  ],

  // --- BCS 055: Machine Learning Techniques ---
  BCS055: [
    { unitNumber: "Unit 1", unitName: "Foundations of Machine Learning", topic: "Introduction to Machine Learning, Types of Learning: Supervised, Unsupervised, Reinforcement." },
    { unitNumber: "Unit 1", unitName: "Foundations of Machine Learning", topic: "Hypothesis Space, Inductive Bias, Version Spaces and Candidate Elimination." },
    { unitNumber: "Unit 1", unitName: "Foundations of Machine Learning", topic: "Model Evaluation: Train/Validation/Test Split, K-Fold Cross Validation." },
    { unitNumber: "Unit 1", unitName: "Foundations of Machine Learning", topic: "Evaluation Metrics: Confusion Matrix, Precision, Recall, F1-Score, ROC-AUC Curves." },
    { unitNumber: "Unit 1", unitName: "Foundations of Machine Learning", topic: "Overfitting vs Underfitting: Bias-Variance Decomposition and Trade-off." },

    { unitNumber: "Unit 2", unitName: "Supervised Learning: Regression & Classification", topic: "Linear Regression: Cost Function, Ordinary Least Squares, Normal Equation." },
    { unitNumber: "Unit 2", unitName: "Supervised Learning: Regression & Classification", topic: "Gradient Descent: Batch, Stochastic (SGD) and Mini-Batch Optimization." },
    { unitNumber: "Unit 2", unitName: "Supervised Learning: Regression & Classification", topic: "Regularization Techniques: Ridge Regression (L2) and Lasso Regression (L1)." },
    { unitNumber: "Unit 2", unitName: "Supervised Learning: Regression & Classification", topic: "Logistic Regression: Sigmoid Function, Log-Loss Formulation, Decision Boundaries." },
    { unitNumber: "Unit 2", unitName: "Supervised Learning: Regression & Classification", topic: "Multiclass Classification: One-vs-Rest (OvR) and Softmax Regression." },
    { unitNumber: "Unit 2", unitName: "Supervised Learning: Regression & Classification", topic: "K-Nearest Neighbors (KNN): Distance Metrics, Choice of K, Curse of Dimensionality." },

    { unitNumber: "Unit 3", unitName: "Tree-Based Models & Support Vector Machines", topic: "Decision Trees: Information Gain, Entropy, Gini Impurity (ID3, C4.5, CART)." },
    { unitNumber: "Unit 3", unitName: "Tree-Based Models & Support Vector Machines", topic: "Decision Tree Pruning (Pre-pruning, Post-pruning) to Prevent Overfitting." },
    { unitNumber: "Unit 3", unitName: "Tree-Based Models & Support Vector Machines", topic: "Ensemble Learning: Bagging and Random Forests Architecture." },
    { unitNumber: "Unit 3", unitName: "Tree-Based Models & Support Vector Machines", topic: "Boosting Algorithms: AdaBoost Principles and Gradient Boosted Decision Trees (GBDT)." },
    { unitNumber: "Unit 3", unitName: "Tree-Based Models & Support Vector Machines", topic: "Support Vector Machines: Maximum Margin Hyperplane, Support Vectors, Hard Margin." },
    { unitNumber: "Unit 3", unitName: "Tree-Based Models & Support Vector Machines", topic: "SVM Soft Margin Formulation (Slack Variables) and C Parameter Tuning." },
    { unitNumber: "Unit 3", unitName: "Tree-Based Models & Support Vector Machines", topic: "Kernel Trick: Polynomial, RBF (Gaussian) and Sigmoid Kernels in SVM." },

    { unitNumber: "Unit 4", unitName: "Unsupervised Learning & Clustering", topic: "Unsupervised Learning Overview: Clustering, Density Estimation, Association Rules." },
    { unitNumber: "Unit 4", unitName: "Unsupervised Learning & Clustering", topic: "K-Means Clustering: Algorithm, Centroid Initialization, Elbow Method, Silhouette Score." },
    { unitNumber: "Unit 4", unitName: "Unsupervised Learning & Clustering", topic: "Hierarchical Clustering: Agglomerative vs Divisive, Dendrograms, Linkage Criteria." },
    { unitNumber: "Unit 4", unitName: "Unsupervised Learning & Clustering", topic: "Density-Based Clustering: DBSCAN, Core Points, Border Points, Noise Handling." },
    { unitNumber: "Unit 4", unitName: "Unsupervised Learning & Clustering", topic: "Dimensionality Reduction: Principal Component Analysis (PCA) Eigenvalue Formulation." },
    { unitNumber: "Unit 4", unitName: "Unsupervised Learning & Clustering", topic: "Singular Value Decomposition (SVD) and Feature Extraction Applications." },

    { unitNumber: "Unit 5", unitName: "Neural Networks & Modern Machine Learning", topic: "Biological vs Artificial Neuron: Perceptron Model and Learning Rule." },
    { unitNumber: "Unit 5", unitName: "Neural Networks & Modern Machine Learning", topic: "Multi-Layer Perceptron (MLP): Architecture, Hidden Layers, Forward Propagation." },
    { unitNumber: "Unit 5", unitName: "Neural Networks & Modern Machine Learning", topic: "Activation Functions: Sigmoid, Tanh, ReLU, Leaky ReLU, Softmax." },
    { unitNumber: "Unit 5", unitName: "Neural Networks & Modern Machine Learning", topic: "Backpropagation Algorithm: Chain Rule of Calculus, Error Gradient Computation." },
    { unitNumber: "Unit 5", unitName: "Neural Networks & Modern Machine Learning", topic: "Deep Learning Optimization: Momentum, RMSprop, Adam Optimizer, Dropout." },
    { unitNumber: "Unit 5", unitName: "Neural Networks & Modern Machine Learning", topic: "Semester Summary, Scikit-Learn Model Pipeline Walkthrough & Exam Prep." },
  ],

  // --- FSD: Full Stack Development ---
  FSD: [
    { unitNumber: "Module 1", unitName: "Modern JavaScript & Node Architecture", topic: "Asynchronous Event Loop, Callbacks, Promises, and Modern Async/Await." },
    { unitNumber: "Module 1", unitName: "Modern JavaScript & Node Architecture", topic: "Node.js Streams, Buffers, File System and Microservices Communication." },
    { unitNumber: "Module 2", unitName: "Express RESTful APIs & Data Models", topic: "Express Router Design, Custom Middlewares and Zod Schema Validation." },
    { unitNumber: "Module 2", unitName: "Express RESTful APIs & Data Models", topic: "Database Modeling with Prisma ORM / Mongoose: Relations & Aggregations." },
    { unitNumber: "Module 3", unitName: "React State Management & UI Pipelines", topic: "React 18 Hooks, Custom Hook Architecture and UI Component Libraries." },
    { unitNumber: "Module 3", unitName: "React State Management & UI Pipelines", topic: "Server-State Management: TanStack Query (React Query) for Caching & Sync." },
    { unitNumber: "Module 4", unitName: "Authentication & Web Security", topic: "JWT Tokens, HTTP-only Cookies, CSRF/CORS Protection & RBAC." },
    { unitNumber: "Module 4", unitName: "Authentication & Web Security", topic: "File Upload Pipelines (Multer, Cloudinary, AWS S3) & CDN Integration." },
    { unitNumber: "Module 5", unitName: "DevOps & Cloud Deployment", topic: "Docker Containerization of Full-Stack Apps & Multi-Stage Builds." },
    { unitNumber: "Module 5", unitName: "DevOps & Cloud Deployment", topic: "CI/CD GitHub Actions & Production Deployment to Cloud Providers." },
  ],

  // --- APPLIED-AI: Applied AI Domain Training ---
  "APPLIED-AI": [
    { unitNumber: "Track 1", unitName: "Deep Learning Foundations", topic: "Tensors, Computational Graphs and PyTorch Neural Network Implementation." },
    { unitNumber: "Track 1", unitName: "Deep Learning Foundations", topic: "Convolutional Neural Networks (CNN): Conv2D, Pooling, ResNet Architectures." },
    { unitNumber: "Track 2", unitName: "Computer Vision & Object Detection", topic: "Object Detection Paradigms: YOLO Architecture, Non-Max Suppression, mAP." },
    { unitNumber: "Track 2", unitName: "Computer Vision & Object Detection", topic: "Image Segmentation: U-Net for Biomedical and Autonomous Navigation." },
    { unitNumber: "Track 3", unitName: "Natural Language Processing & Transformers", topic: "Recurrent Networks (RNN/LSTM) to Self-Attention Mechanisms." },
    { unitNumber: "Track 3", unitName: "Natural Language Processing & Transformers", topic: "Transformer Architecture: Multi-Head Attention, BERT and GPT Tokenization." },
    { unitNumber: "Track 4", unitName: "Large Language Models & GenAI", topic: "Fine-Tuning LLMs with LoRA / QLoRA and Retrieval-Augmented Generation (RAG)." },
    { unitNumber: "Track 4", unitName: "Large Language Models & GenAI", topic: "Vector Databases (ChromaDB, Pinecone) & LangChain Production Workflows." },
  ],

  // --- LABS ---
  BCS551: [
    { unitNumber: "Lab", unitName: "DBMS Practical Lab", topic: "Exp 1: Installation of Oracle / MySQL / PostgreSQL and Database Schema Creation." },
    { unitNumber: "Lab", unitName: "DBMS Practical Lab", topic: "Exp 2: Executing DDL Statements: CREATE, ALTER, DROP, TRUNCATE with Key Constraints." },
    { unitNumber: "Lab", unitName: "DBMS Practical Lab", topic: "Exp 3: Executing DML Statements: INSERT, UPDATE, DELETE with WHERE Conditionals." },
    { unitNumber: "Lab", unitName: "DBMS Practical Lab", topic: "Exp 4: Formulating Complex SQL Queries involving Nested Queries and Aggregate Functions." },
    { unitNumber: "Lab", unitName: "DBMS Practical Lab", topic: "Exp 5: Implementing SQL Joins: Natural Join, Inner Join, Outer Joins with Filtering." },
    { unitNumber: "Lab", unitName: "DBMS Practical Lab", topic: "Exp 6: Creating Database Views and Implementing Complex Queries on Views." },
    { unitNumber: "Lab", unitName: "DBMS Practical Lab", topic: "Exp 7: Writing PL/SQL Blocks: Variables, Conditional Controls and Loops." },
    { unitNumber: "Lab", unitName: "DBMS Practical Lab", topic: "Exp 8: Writing PL/SQL Cursors (Implicit and Explicit) with Record Fetching." },
    { unitNumber: "Lab", unitName: "DBMS Practical Lab", topic: "Exp 9: Creating Stored Procedures and Stored Functions with IN/OUT Parameters." },
    { unitNumber: "Lab", unitName: "DBMS Practical Lab", topic: "Exp 10: Writing Database Triggers for Automated Auditing and Integrity Enforcement." },
    { unitNumber: "Lab", unitName: "DBMS Practical Lab", topic: "Exp 11: Transaction Control in PL/SQL: COMMIT, ROLLBACK, SAVEPOINT Verifications." },
    { unitNumber: "Lab", unitName: "DBMS Practical Lab", topic: "Exp 12: Mini Project Database Schema Implementation and Viva Assessment." },
  ],

  BCS552: [
    { unitNumber: "Lab", unitName: "Web Technology Practical Lab", topic: "Exp 1: Design of a Responsive College Portal Homepage using Semantic HTML5." },
    { unitNumber: "Lab", unitName: "Web Technology Practical Lab", topic: "Exp 2: Styling Components with CSS3 Flexbox and CSS Grid Responsive Media Queries." },
    { unitNumber: "Lab", unitName: "Web Technology Practical Lab", topic: "Exp 3: Client-side Form Validation using JavaScript Regular Expressions." },
    { unitNumber: "Lab", unitName: "Web Technology Practical Lab", topic: "Exp 4: Dynamic DOM Manipulation: Interactive To-Do / Event Booking Application." },
    { unitNumber: "Lab", unitName: "Web Technology Practical Lab", topic: "Exp 5: Asynchronous Data Retrieval using Fetch API and Weather / News JSON APIs." },
    { unitNumber: "Lab", unitName: "Web Technology Practical Lab", topic: "Exp 6: Building a Node.js HTTP Server and Serving Static & Dynamic Assets." },
    { unitNumber: "Lab", unitName: "Web Technology Practical Lab", topic: "Exp 7: Creating Express.js RESTful API endpoints for Student Management CRUD." },
    { unitNumber: "Lab", unitName: "Web Technology Practical Lab", topic: "Exp 8: Connecting Express API with MongoDB using Mongoose Models." },
    { unitNumber: "Lab", unitName: "Web Technology Practical Lab", topic: "Exp 9: Implementing User Authentication with JWT and Password Hashing." },
    { unitNumber: "Lab", unitName: "Web Technology Practical Lab", topic: "Exp 10: Developing a Single Page React Application with React Router." },
    { unitNumber: "Lab", unitName: "Web Technology Practical Lab", topic: "Exp 11: Implementing Service Worker Offline Caching & Web Manifest for PWA." },
    { unitNumber: "Lab", unitName: "Web Technology Practical Lab", topic: "Exp 12: Deployment of Full-Stack Application on Cloud and Lab Viva Assessment." },
  ],

  BCS553: [
    { unitNumber: "Lab", unitName: "DAA Practical Lab", topic: "Exp 1: Implementation of Merge Sort and Analysis of Time and Space Complexities." },
    { unitNumber: "Lab", unitName: "DAA Practical Lab", topic: "Exp 2: Implementation of Quick Sort with Randomized Pivot Selection." },
    { unitNumber: "Lab", unitName: "DAA Practical Lab", topic: "Exp 3: Implementation of Heap Sort and Priority Queue Construction." },
    { unitNumber: "Lab", unitName: "DAA Practical Lab", topic: "Exp 4: Solving Fractional Knapsack Problem using Greedy Technique." },
    { unitNumber: "Lab", unitName: "DAA Practical Lab", topic: "Exp 5: Finding Minimum Spanning Tree using Prim's and Kruskal's Algorithms." },
    { unitNumber: "Lab", unitName: "DAA Practical Lab", topic: "Exp 6: Solving 0/1 Knapsack Problem using Dynamic Programming." },
    { unitNumber: "Lab", unitName: "DAA Practical Lab", topic: "Exp 7: Computing Longest Common Subsequence (LCS) using Dynamic Programming." },
    { unitNumber: "Lab", unitName: "DAA Practical Lab", topic: "Exp 8: Matrix Chain Multiplication: Optimal Parenthesization and Table Construction." },
    { unitNumber: "Lab", unitName: "DAA Practical Lab", topic: "Exp 9: Finding Shortest Paths using Dijkstra's and Bellman-Ford Algorithms." },
    { unitNumber: "Lab", unitName: "DAA Practical Lab", topic: "Exp 10: All-Pairs Shortest Path using Floyd-Warshall Algorithm." },
    { unitNumber: "Lab", unitName: "DAA Practical Lab", topic: "Exp 11: Solving N-Queens Problem using Backtracking." },
    { unitNumber: "Lab", unitName: "DAA Practical Lab", topic: "Exp 12: Implementation of KMP String Matching Algorithm and Lab Viva." },
  ],
};

export function getSyllabusTopic(subjectCode: string, lectureIndex: number): SyllabusLectureTopic {
  const cleanCode = subjectCode.toUpperCase().replace(/[^A-Z0-9]/g, "");
  // Try exact match or prefix
  let matched = SUBJECT_SYLLABUS_MAP[cleanCode];
  if (!matched) {
    if (cleanCode.includes("501") || cleanCode.includes("DBMS")) matched = SUBJECT_SYLLABUS_MAP["BCS501"];
    else if (cleanCode.includes("502") || cleanCode.includes("WT")) matched = SUBJECT_SYLLABUS_MAP["BCS502"];
    else if (cleanCode.includes("503") || cleanCode.includes("DAA")) matched = SUBJECT_SYLLABUS_MAP["BCS503"];
    else if (cleanCode.includes("054") || cleanCode.includes("OOSD")) matched = SUBJECT_SYLLABUS_MAP["BCS054"];
    else if (cleanCode.includes("055") || cleanCode.includes("ML")) matched = SUBJECT_SYLLABUS_MAP["BCS055"];
    else if (cleanCode.includes("FSD")) matched = SUBJECT_SYLLABUS_MAP["FSD"];
    else if (cleanCode.includes("AI")) matched = SUBJECT_SYLLABUS_MAP["APPLIED-AI"];
    else if (cleanCode.includes("551")) matched = SUBJECT_SYLLABUS_MAP["BCS551"];
    else if (cleanCode.includes("552")) matched = SUBJECT_SYLLABUS_MAP["BCS552"];
    else if (cleanCode.includes("553")) matched = SUBJECT_SYLLABUS_MAP["BCS553"];
    else matched = SUBJECT_SYLLABUS_MAP["BCS501"]; // Fallback
  }

  const idx = (lectureIndex - 1) % matched.length;
  return matched[idx];
}
