import type { CurriculumItem } from "@/types/curriculum";

export const curriculum: CurriculumItem[] = [
  {
    year: '1st Year',
    subtitle: 'Foundations & Low-Level Thinking',
    
    subjects: [
      'Introduction to Computing',
      'Computer Programming 1 & 2 (C / C++)',
      'Discrete Mathematics'
    ],
    project: 'CLI Student Grade & Payroll System in C',
    stack: ['C', 'C++', 'GCC / CLI', 'File I/O', 'Pointers & Memory']
  },
  {
    year: '2nd Year',
    subtitle: 'Algorithms, OOP & Data Modeling',
    
    subjects: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (Java)',
      'Database Management Systems (SQL)',
      'Digital Logic Design'
    ],
    project: 'Campus Library & Inventory System (Java Swing + MySQL)',
    stack: ['Java', 'MySQL', 'JDBC', 'Big-O Analysis', '3NF Schemas']
  },
  {
    year: '3rd Year',
    subtitle: 'Full-Stack Web & Team Engineering',
    
    subjects: [
      'Software Engineering (Agile / Scrum)',
      'Operating Systems',
      'Web & Mobile Development',
      'Automata & Formal Languages',
      'Artificial Intelligence'
    ],
    project: 'Barangay Health & Appointment Portal (React + Express + PostgreSQL)',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Git & Scrum']
  },
  {
    year: '4th Year & OJT',
    subtitle: 'Thesis Research & Production Engineering',
    
    subjects: [
      'CS Thesis 1 & 2 (IoT + ML Flood Risk)',
      'Information Assurance & Security',
      'Cloud Computing & DevOps',
      'Networks & Communications',
      '486-Hour Industry OJT Internship'
    ],
    project: 'Predictive Flood Dashboard & Enterprise Audit Export Feature',
    stack: ['TypeScript', 'Next.js', 'Python / FastAPI', 'Docker', 'Jest & CI/CD']
  }
];
