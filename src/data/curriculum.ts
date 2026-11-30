import type { CurriculumItem } from "@/types/curriculum";

export const curriculum: CurriculumItem[] = [
  {
    year: '1st Year',
    subtitle: 'Hello, World & First steps in Programming',
    
    subjects: [
      'GE4-MMW: Mathematics in the Modern World',
      'GE6-AA: Art Appreciation',
      'GE7-STS: Science, Technology and Society',
      'FIL 1: Filipino 1',
      'CC101: Introduction to Computing',
      'CC102: Computer Programming 1',
      'DS 101: Discrete Structure 1',
      'PL 101: Programming Languages',
      'PE 1: Physical Education 1',
      'NSTP 1: National Service Training Program 1',
      'GE1- US: Understanding the Self',
      'GE3-TCW: The Contemporary World',
      'FIL 2: Filipino 2',
      'MTH 101: College Algebra',
      'CC103: Computer Programming 2',
      'DS 102: Discrete Structure 2',
      'PE 2: Physical Education 2',
      'NSTP 2: National Service Training Program 2'
    ],
    project: 'Medical Eye Chart in HTML & CSS',
    stack: ['HTML', 'CSS', 'JavaScript', 'Git']
  },
  {
    year: '2nd Year',
    subtitle: 'Photoshop Edits and Visual Design',
    
    subjects: [
      'GE5-PC: Purposive Communication',
      'GE10-MST: Mathematics, Science and Technology',
      'GE12-AH: Arts and Humanities',
      'ACTG 101: Fundamentals of Accounting 1',
      'CC104: Data Structures and Algorithms',
      'SDF 104: Object-Oriented Programming',
      'IAS 101: Information Assurance and Security 1',
      'SF 101: Software Fundamentals',
      'PE3: Physical Education 3',
      'GE2-RPH: Readings in Philippine History',
      'GE 11-SSP: Social Science and Philosophy',
      'GV 101: Graphics and Visual Computing',
      'AL 101: Algorithms and Complexity',
      'AL 102: Automata Theory and Formal Languages',
      'IAS 102: Information Assurance and Security 2',
      'FIS 101: Fundamentals of Information Systems',
      'PE4: Physical Education 4',
    ],
    project: 'Photo Editing & Touch-Up Set',
    stack: ['Adobe Photoshop']
  },
  {
    year: '3rd Year 1st sem& 2nd sem',
    subtitle: 'Practical Systems and Team Work',
    
    subjects: [
      'AL 102: Automata & Formal Languages',
      'AR 101: Architecture & Organization',
      'CC 105: Information Management',
      'GE 11: Social Science & Philosophy',
      'IS 101: Information Systems',
      'IS 103: IT infrastructure & Network Technologies',
      'SIA: Sysytems Integration',
      'GE9-TL: The Life and Works of Rizal',
      'GE8-ETH: Ethics',
      'HCI 101: Human-Computer Interaction 1',
      'NC 101: Networks and Communications',
      'CC 106: Application Development & Emerging Technologies',
      'PD 101: Parallel and Distributed Computing',
    ],
    project: 'Database for a fast-food chain modeled after Jollibee',
    stack: ['Database Design', 'SQL', 'JavaScript', 'React', 'Node.js']
  },
  {
    year: '4th Year & OJT',
    subtitle: 'Thesis Research & OJT',
    
    subjects: [
      'CS Thesis 1 (IoT)',
      'HCI102: Human-Computer Interaction',
      'SP 101: Social issues and Professional Ethicsp Practice',
      'SE: Software Engineering',
      '500-Hour Industry OJT Internship'
    ],
    project: 'Thesis Project: DEVELOPMENT OF AN AI-BASED PROTOTYPE FOR HERITAGE ARTIFACT DAMAGE PROGRESSION MONITORING USING COMPUTER VISION & RF TECHNOLOGY and 500-Hour OJT Internship Completion',
    stack: ['GitHub', 'Next.js', 'Python', 'Docker']
  }
];
