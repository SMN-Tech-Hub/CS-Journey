import type { BlogPost } from "@/types/blog";

export const posts: BlogPost[] = [
  {
    id: 'year-1-freshman-cs',
    category: '1st Year',
    orderLabel: '01 / 08',
    semester: '1st Year • 1st & 2nd Sem',
    date: ' September 2023 - August 2024',
    readTime: '6 min read',
    title: 'Hello, World & First steps: Surviving My Freshman Year in CS',
    subtitle:
      'Gerealizing past syntax errors, understanding the basics, and realizing what computer science really is.',
    tags: ['1st-year', 'cs-basics', 'html', 'css'],
    images: ["/images/FIRST YEAR.png"],
    featured: false,
    content: [
      {
        type: 'heading',
        id: 'subjects-covered',
        text: 'Subjects Covered'
      },
      {
        type: 'paragraph',
        text: 'My first year as a BS Computer Science student in the Philippines was a major adjustment that completely changed how I approach problems. Stepping into college felt like learning a whole new language, especially as I balanced a packed schedule with demanding laboratory deadlines. In the beginning, getting used to the fast pace of technical lessons and debugging stubborn errors required a lot of patience and trial and error.'
      },
      {
        type: 'paragraph',
        text: 'Over two semesters, however, those late nights in the computer lab slowly turned into small victories. I went from knowing very little about how computers actually operate to understanding the logic behind software and building functional programs from scratch. Looking back, my freshman year was both challenging and rewarding, giving me a solid foundation for the rest of my degree.'
      },
      {
        type: 'heading',
        id: 'flagship-project',
        text: 'Freshman Project: Medical Eye Chart in HTML & CSS'
      },
      {
        type: 'paragraph',
        text: 'For our final Project, I built a simple, clean digital medical eye chart using just pure HTML and CSS, focusing on typography, alignment, and scaling text sizes accurately.'
      },
    {
      type: 'image',
      src: '/images/FIRST YEAR.png',
      alt: 'Screenshot of my Medical Eye Chart project, showing the layout and typography of the chart.',
      caption: 'Medical Eye Chart Project'
   },
      {
        type: 'code',
        language: 'HTML',
        code: `<!DOCTYPE html>
<html>
<head>
<title>Medical Eye</title>
<style>
Body {
  Text-align: center;
  Font-family: "Courier New";
  Font-weight: bold;
}
H1 { margin: 1em 0em -2.5em 0em; }
P {
  Font-size: 20px;
  Line-height: 0;
}
Div {
  Width: 500px;
  Height: 25px;
}
.green { background-color: green; }
.red { background-color: red; }
.em10 { font-size: 10em; }
.em7_5 { font-size: 7.5em; }
.em6 { font-size: 6em; }
.em4_5 { font-size: 4.5em; }
.em4 { font-size: 4em; }
.em3 { font-size: 3em; }
.em2 { font-size: 2em; }
.em1_5 { font-size: 1.5em; }
.em1 { font-size: 1em; }
</style>
</head>
<body>
<h1>Medical Eye Test</h1>
<p class="em10">A</p>
<p class="em7_5">D F</p>
<p class="em6">H Z P</p>
<p class="em4_5">T X U S D</p>
<p class="em4">Z A D N H</p>
<center><div class="green"></div></center>
<p class="em3">P N T U H X</p>
<p class="em2">U A Z N F D T</p>
<center><div class="red"></div></center>
<p class="em1_5">C E T O P F</p>
<p class="em1">T C P D O</p>
</body>
</html>`
      },
      {
        type: 'heading',
        id: 'challenges-faced',
        text: 'Challenges Faced'
      },
      {
        type: 'paragraph',
        text: 'Getting layout precision and visual hierarchy right using only HTML and CSS was trickier than expected. Sizing text accurately across scaled levels (classes), keeping line spacing tight without overlapping rows, and aligning colored blocks (elements) cleanly tested my attention to detail. It was also easy to feel behind when classmates finished exercises quickly while I was still adjusting margins, spacing, and structure from scratch.'
      },
      {
        type: 'heading',
        id: 'lessons-learned',
        text: 'Lessons Learned'
      },
      {
        type: 'paragraph',
        text: 'Early CS labs taught me that writing clean markup and styles is less about rushing to type and more about planning layout structure and visual hierarchy first. Sketching how elements stack and scale on paper made CSS units and box behavior much easier to reason through.'
      },
      {
        type: 'callout',
        title: '1st Year Takeaway',
        text: 'Dont guess why a layout looks off—inspect element styles step by step, check syntax and browser behavior carefully, and trust the process of building strong fundamentals from first principles.'
      }
      ]
  },
  {
    id: 'year-2-dsa-oop',
    category: '2nd Year',
    orderLabel: '02 / 08',
    semester: '2nd Year • 1st & 2nd Sem',
    date: 'September 2024 - August 2025',
    readTime: '6 min read',
    title: 'Photoshop Edits and Visual Design: My 2nd Year in CS',
    subtitle:
      'Practicing photo editing, basic visual adjustments, and putting together simple image layouts.',
    tags: ['2nd-year', 'visual-design'],
    images: ["/images/Photoshop.jpg"],
    featured: false,
    content: [
      {
        type: 'heading',
        id: 'subjects-covered',
        text: 'Subjects Covered'
      },
      {
  type: 'image',
  src: '/images/Photoshop.jpg',
  alt: 'Last Day',
  caption: 'My Project'
},
      {
        type: 'paragraph',
        text: 'Second year included practical work in Adobe Photoshop focused on editing pictures—such as cropping, color and lighting adjustments, background cleanup, and preparing images cleanly.'
      },
      {
        type: 'heading',
        id: 'Project',
        text: 'Project: Photo Editing & Touch-Up Set'
      },
      {
        type: 'paragraph',
        text: 'For our visual lab activity, we edited a set of pictures in Photoshop to improve clarity, balance colors and lighting, and keep the results clean and consistent.'
      },
      {
        type: 'heading',
        id: 'challenges-faced',
        text: 'Challenges Faced'
      },
      {
        type: 'paragraph',
        text: 'Getting edits to look natural instead of over-processed took patience, especially when balancing lighting, colors, and fine edges without leaving rough spots.'
      },
      {
        type: 'heading',
        id: 'lessons-learned',
        text: 'Lessons Learned'
      },
      {
        type: 'paragraph',
        text: 'Good photo editing is all about subtle adjustments and paying attention to small details so the final image looks clean and intentional.'
      }
    ]
  },
  {
    id: 'year-3-fullstack-se',
    category: '3rd Year',
    orderLabel: '03 / 08',
    semester: '3rd Year • 1st & 2nd Sem',
    date: 'September 2025 - August 2026',
    readTime: '4 min read',
    title: '3rd Year: Practical Systems and Team Work',
    subtitle: 'Working through Subjects, building a practical project, and learning from real bottlenecks.',
    tags: ['3rd-year', 'comscie', 'project', 'teamwork'],
    images: ["/images/3rd year.png"],
    featured: false,
    content: [
    {
      type: 'heading',
      id: 'subjects-covered',
      text: 'Subjects Covered'
    },
    {
      type: 'paragraph',
      text: 'In third year, we focused on more practical Computer Science topics and applying what we learned to real tasks and projects.'
    },
    {
      type: 'heading',
      id: 'year-3-project',
      text: '3rd Year Project'
    },
    {
      type: 'paragraph',
      text: 'In our 3rd year project, our team built a relational database for a fast-food chain modeled after Jollibee. We created interconnected tables for menu items, orders, customers, employees, and inventory, then exported the entire database structure and queries into a .sql file. I handled database normalization, table creation (CREATE TABLE), and writing SQL queries to simulate daily store transactions.'
    },
     {
  type: 'image',
  src: '/images/3rd year.png',
  alt: 'Screenshot of our database project for a fast-food chain, showing interconnected tables and sample queries.',
  caption: '3rd Year Project'
},
    {
      type: 'code',
      language: 'sql',
      code: `CREATE DATABASE yellow_cab;

CREATE TYPE MENU_CATEGORY AS ENUM (
  'Pizza',
  'NY-Style Original Crust Pizzas',
  'NY-Style Thin Crust Pizzas',
  'Dear Darla Pizzas',
  'Chicken',
  'Pasta',
  'Group Bundles',
  'Party Trays',
  'Solos',
  'Dessert and Beverages',
  'Ready to Cook'
);

CREATE TABLE menus (
  menu_id SERIAL PRIMARY KEY,
  menu_name VARCHAR(255) NOT NULL,
  menu_description TEXT,
  menu_category MENU_CATEGORY DEFAULT 'Pizza',
  menu_price NUMERIC NOT NULL
);

-- ...rest of your yellow_cab.sql script`,
},
    {
      type: 'heading',
      id: 'challenges-faced',
      text: 'Challenges Faced'
    },
    {
      type: 'paragraph',
      text: 'Structuring table relationships for a fast-food operation—such as connecting orders, menu items, and inventory without duplicate data or broken foreign keys—was one of our main hurdles. We also had to prevent missing values, invalid entries, and accidental deletions by setting up proper data types and constraints, while debugging multi-table queries and making sure the exported .sql file ran cleanly from scratch.'
    },
    {
      type: 'heading',
      id: 'lessons-learned',
      text: 'Lessons Learned'
    },
    {
      type: 'paragraph',
      text: 'Planning the database schema upfront saved us from major rewrites once we started adding test data and running queries. Enforcing primary keys, foreign keys, and constraints proved essential for keeping order and inventory records reliable, and testing the .sql file on a fresh database ensured it imported smoothly without execution errors.'
    }
  ]
  },
  {
    id: 'year-4-thesis-production',
    category: '4th Year',
    orderLabel: '04 / 08',
    semester: '4th Year • 1st Sem',
    date: 'September 2026 - August 2027',
    readTime: '7 min read',
    title: 'Thesis, Deadlines & Defence: My Final Year as a CS Student',
    subtitle:
      'Late nights, research, and finally defending my undergraduate thesis',
    tags: ['4th-year', 'thesis', 'iot', 'devops'],
     images: ["/images/Prototype.jpeg"],
    featured: true,
    content: [
      {
        type: 'heading',
        id: 'subjects-covered',
        text: 'Subjects Covered'
      },
           {
  type: 'image',
  src: '/images/Prototype.jpeg',
  alt: 'Last Day',
  caption: 'Our Prototype Picture'
},
      {
        type: 'paragraph',
        text: 'First semester of Senior Year revolved around CS Thesis 1 (IoT), alongside HCI 102: Human-Computer Interaction, SP 101: Social Issues and Professional Practice, SE: Software Engineering, and our 500-Hour Industry OJT Internship. Everything we had studied over three years converged into building, evaluating, and defending an original undergraduate research system, culminating in our thesis project: DEVELOPMENT OF AN AI-BASED PROTOTYPE FOR HERITAGE ARTIFACT DAMAGE PROGRESSION MONITORING USING COMPUTER VISION & RF TECHNOLOGY, alongside completing our 500-hour industry internship.'
      },
      {
        type: 'paragraph',
        text: 'Human-Computer Interaction and Software Engineering guided us in designing intuitive interfaces and structured, maintainable architectures, while Social Issues and Professional Practice grounded our technical decisions in ethical and professional standards. Together with hands-on industry immersion during our OJT, these courses provided the foundation needed to integrate computer vision, RF technology, and IoT into a cohesive heritage preservation system.'
      },
      {
        type: 'heading',
        id: 'flagship-project',
        text: 'Undergraduate Thesis: DEVELOPMENT OF AN AI-BASED PROTOTYPE FOR HERITAGE ARTIFACT DAMAGE PROGRESSION MONITORING USING COMPUTER VISION & RF TECHNOLOGY'
      },
      {
        type: 'paragraph',
        text: 'Because heritage artifacts are vulnerable to gradual deterioration from aging, environmental conditions, and physical handling that traditional inspection methods often miss, our group developed RAVEN (Radio Frequency & A.I. Vision Evaluation Node). Combining artificial intelligence, computer vision, and radio frequency technology, this non-invasive monitoring prototype tracks structural and surface changes early to support proactive artifact preservation'
      },    
      {
        type: 'heading',
        id: 'challenges-faced',
        text: 'Challenges Faced'
      },
      {
        type: 'paragraph',
        text: 'We faced several challenges during the thesis, including integrating computer vision with RF technology, ensuring real-time data processing, and maintaining system reliability under varying environmental conditions. Debugging sensor data inconsistencies and optimizing AI model performance for accurate damage detection required iterative testing and collaboration across disciplines.'
      },
      {
        type: 'heading',
        id: 'lessons-learned',
        text: 'Lessons Learned'
      },
      {
        type: 'paragraph',
        text: 'The thesis experience reinforced the importance of interdisciplinary collaboration, rigorous testing, and ethical considerations in technology development. It also highlighted the value of clear documentation and effective communication when presenting complex technical solutions to both technical and non-technical audiences.'
      },
      {
        type: 'callout',
        title: '4th Year Takeaway',
        text: 'Successfully defending an undergraduate thesis requires not only technical proficiency but also the ability to articulate the significance and impact of your work. The experience of integrating AI, computer vision, and RF technology into a cohesive system has prepared me for future challenges in the field of computer science.'
      }
    ]
  },
  {
    id: 'ojt-1-onboarding-first-pr',
    category: 'OJT',
    orderLabel: '05 / 08',
    semester: 'OJT Log #1 • Week 1-5 (187 / 500 hrs)',
    date: 'August 04, 2026 - Sep 05, 2026',
    readTime: '6 min read',
    title: 'OJT Begins: New Environment, New Lessons',
    subtitle:
      'Onboarding, learning the workflow, and submitting my first pull request.',
    tags: ['ojt', 'nextjs', 'typescript', 'docker'],
    images: ["/images/ojt-desk.jpg"],
    featured: false,
    content: [
      {
  type: 'heading',
  id: 'New Environment',
  text: 'First Week Experience'
},
{
  type: 'image',
  src: '/images/ojt-desk.jpg',
  alt: 'My OJT desk and monitor setup during my first week',
  caption: 'Week 1 desk setup and workplace familiarization during my 500-hour OJT.'
},
      {
        type: 'paragraph',
        text: 'During the first week of my 500-hour industry OJT internship, my focus centered on **IT Orientation and Workplace Familiarization**, bridging the gap between academic Computer Science theory and day-to-day enterprise operations. The onboarding process began with an overview of company policies, workplace safety, organizational structure, and core IT protocols—including data privacy guidelines, network security standards, and internal ticketing workflows. I spent the week getting acquainted with the team, touring the facilities, and setting up my local development environment with the required company credentials, version control access, and communication tools. Observing how different departments rely on IT infrastructure for daily operations helped me understand where technical support and software systems fit into the broader business workflow, laying a solid foundation for the hands-on tasks ahead.'
      },
      {
        type: 'heading',
        id: 'Week 2 to Week 5',
        text: 'Week 2 to 5: Tackling Real Tasks'
      },
      {
        type: 'paragraph',
        text: 'In Week 2 to Week 5, From there, I transitioned into Database Management and Data Handling, organizing, validating, and updating live production records while practicing strict access controls, routine backups, and data sanitization to maintain system integrity. Alongside data tasks, my immersion in Technical Support and Troubleshooting gave me hands-on experience diagnosing hardware, software, and network issues across departments, isolating root causes under time constraints, and documenting clear solutions for end users.'
      },
      {
        type: 'heading',
        id: 'challenges-and-takeaways',
        text: 'Challenges'
      },
      {
        type: 'paragraph',
        text: 'Transitioning from academic coursework to a live corporate environment during my 500-hour industry OJT internship brought several practical challenges, beginning with the initial learning curve of adapting to established enterprise databases, internal ticketing workflows, and proprietary company tools. Handling live production records also meant facing strict data validation and integrity pressure, where ensuring zero errors during encoding, deduplication, and updating was essential to prevent minor formatting inconsistencies from disrupting downstream reports. Simultaneously, troubleshooting hardware, software, and network issues under real-time operational demands tested my ability to isolate root causes quickly to minimize staff downtime across departments. Beyond the technical hurdles, translating complex system errors into clear, jargon-free guidance for non-technical employees—all while balancing OJT deliverables alongside senior thesis milestones—demanded patience, structured documentation, and disciplined time management.'
      },
      {
        type: 'callout',
        title: 'OJT Log #1 Takeaway',
        text: 'The first weeks of my OJT internship taught me that technical proficiency alone is insufficient; effective communication, meticulous attention to detail, and adaptability to dynamic workflows are equally critical for success in a professional environment.'
      }
    ]
  },
  {
    id: 'ojt-2-production-apis-sprints',
    category: 'OJT',
    orderLabel: '06 / 08',
    semester: 'OJT Log #2 • Weeks 6 to 9 (337/ 486 hrs)',
    date: 'Sep 07, 2026 - Oct 09, 2026',
    readTime: '6 min read',
    title: 'OJT Mid-Point',
    subtitle:
      'System Analysis and Documentation, Web/Application Development Tasks',
    tags: ['ojt', 'api-development', 'nextjs', 'postgresql'],
    images: ["/images/2nd Pic.jpg"],
    featured: false,
    content: [
      {
        type: 'heading',
        id: 'mid-point-tasks',
        text: 'Mid-Point Tasks & Responsibilities'
      },
      {
      type: 'image',
      src: '/images/2nd Pic.jpg',
      alt: 'My OJT desk and monitor setup during my mid-point weeks',
},
      {
        type: 'paragraph',
        text: 'During my Systems Analysis and Documentation tasks, I worked on mapping existing business workflows, identifying operational bottlenecks, and translating stakeholder requirements into clear system specifications, process flows, and technical documentation. Writing structured requirements, data/process notes, and clear reference guides helped align daily operations with software logic while keeping changes traceable and easy for teammates to maintain. Transitioning into Web and Application Development tasks allowed me to turn those specifications into functional interfaces and application features, building responsive components, connecting front-end views with backend logic and data workflows, and refining layouts and interactions through iterative testing. Combining systems analysis with hands-on development made it easier to spot edge cases early, keep the codebase clean and modular, and deliver practical web features that fit real day-to-day needs.'
      },
      {
        type: 'heading',
        id: 'challenges-faced',
        text: 'Challenges Faced'
      },
      {
        type: 'paragraph',
        text: 'Working on Systems Analysis and Documentation alongside Web and Application Development during my OJT introduced a distinct set of technical and collaborative challenges. Translating ambiguous stakeholder requests into concrete functional requirements and process flows often meant uncovering hidden edge cases or undocumented legacy rules that were not immediately obvious during initial discussions. Keeping technical documentation synchronized with rapidly evolving feature updates also required constant discipline so that system specs never fell behind actual implementation. On the development side, integrating new responsive UI components with existing backend endpoints, handling asynchronous data states cleanly, and debugging layout or cross-browser inconsistencies under tight sprint timelines tested my problem-solving skills—especially when balancing production code reviews and revisions alongside senior thesis milestones.'
      },
      {
        type: 'heading',
        id: 'Lessons-learned',
        text: 'Lessons Learned'
      },
      {
        type: 'paragraph',
        text: 'Completing my 500-hour industry OJT internship alongside my final year of Computer Science taught me that technical execution is only half of building effective systems—clear communication, thorough documentation, and disciplined planning are equally critical. Working with live production databases, troubleshooting real-time operational issues, and translating stakeholder requirements into functional web features showed me how small details like data validation, clean architecture, and up-to-date system specs directly impact everyday business reliability.'
      },
      {
        type: 'callout',
        title: 'OJT Log #2 Takeaway',
        text: 'The mid-point of my OJT internship reinforced that successful software development is not just about writing code—it is about understanding the business context, documenting processes clearly, and delivering features that genuinely solve user problems while maintaining system integrity'
      }
    ]
  },
  {
    id: 'ojt-3-500hrs',
    category: 'OJT',
    orderLabel: '07 / 08',
    semester: 'OJT Log #3 • Weeks 9 to13 (500 / 500 hrs)',
    date: 'Nov 07, 2026',
    readTime: '7 min read',
    title: 'Completing the Journey: My Last Days of OJT',
    subtitle:
      'Finishing my tasks, hitting 500 hours, and taking everything Ive learned with me.',
    tags: ['ojt', 'feature-launch', '500-hours'],
    images: ["/images/Last day.jpeg"],
    featured: true,
    content: [
      {
        type: 'heading',
        id: 'week-10-to-week-13-experience',
        text: 'My Week 10 to Week 13 Experience'
      },
       {
      type: 'image',
      src: '/images/Last day.jpeg',
      alt: 'My OJT desk and monitor setup during my mid-point weeks',
},
      {
        type: 'paragraph',
        text: 'During my IT Operations and Project Support tasks, I helped coordinate day-to-day technical workflows, track task progress and deliverables, maintain operational checklists, and support smooth coordination across team members and project timelines. Keeping status updates clear, organizing project requirements, and assisting with routine operational checks helped ensure tasks moved forward without bottlenecks or missed handoffs. Alongside operations, my Software Development Support responsibilities involved assisting with code maintenance, testing features and bug fixes, reviewing pull requests or component behavior, and preparing clean updates so releases stayed reliable and well-documented. Working across both areas gave me a broader perspective on how structured project tracking and dependable software support keep day-to-day engineering work running smoothly;'
      },
      {
        type: 'heading',
        id: 'Challenges-faced',
        text: 'Challenges Faced'
      },
      {
        type: 'paragraph',
        text: 'Balancing IT Operations and Project Support alongside Software Development Support brought distinct operational and technical challenges, starting with the need to juggle overlapping task priorities, shifting timelines, and concurrent deliverables without letting routine handoffs slip through the cracks. Coordinating dependencies across team members meant dealing with incomplete status updates or sudden scope adjustments that required proactive follow-up to keep operational checklists accurate. On the software development side, diving into an existing codebase to reproduce subtle bugs, verify fixes across edge cases, and ensure new updates did not introduce regressions tested my attention to detail—especially under tight release schedules where maintaining clean, consistent documentation had to happen alongside rapid testing and troubleshooting.'
      },
      {
        type: 'heading',
        id: 'completing-500-hours',
        text: 'Signing Off on 500 Hours'
      },
      {
        type: 'paragraph',
        text: 'Completing my 500-Hour Industry OJT Internship marks a major milestone in my Computer Science journey—the moment where classroom concepts, late-night debugging sessions, and theoretical frameworks officially met real-world industry execution. Over the course of those 500 hours, moving from initial workplace orientation and technical troubleshooting to live database handling, systems analysis, web development, and IT operations support gave me firsthand insight into how professional engineering teams collaborate, adapt, and ship reliable solutions under real operational timelines. Signing off on this internship leaves me not just with practical technical experience and stronger professional discipline, but with the confidence to carry these lessons forward into completing our RAVEN thesis and stepping into the tech industry after graduation.'
      },
      {
        type: 'callout',
        title: 'OJT Log #3 Takeaway',
        text: 'Completing my 500-hour OJT internship reinforced that success in professional software engineering is built on a foundation of technical skill, clear communication, disciplined workflow management, and the ability to adapt to evolving project needs—all of which are essential for delivering reliable, user-centered solutions in real-world contexts.'
      }
    ]
  },
  {
    id: 'final-reflection-four-years',
    category: 'Final Reflection',
    orderLabel: '08 / 08',
    semester: 'Capstone Reflection • BSCS Journey Complete',
    date: 'November 30, 2026',
    readTime: '7 min read',
    title: '4 Years & 500 Hours Later: What Computer Science Truly Taught Me',
    subtitle:
      'Looking back the skills I gained, the challenges I overcome, and the person Ive become.',
    tags: ['final-reflection', 'career', 'bscs', 'software-engineering'],
    images: ["/images/Ojt Pic.jpg"],
    featured: true,
    content: [
       {
      type: 'image',
      src: '/images/Ojt Pic.jpg',
      alt: 'My final week',
      caption: 'Group Picture with my groupmates and our OJT supervisor during our last week of the 500-hour internship.'
   },
      {
        type: 'heading',
        id: 'final-reflection',
        text: 'How CS Theory Quietly Powered My OJT'
      },
      {
        type: 'paragraph',
        text: 'There were semesters when Discrete Math proofs, Automata diagrams, and Operating System concepts felt miles away from real-world industry work. Yet once I stepped into my 500-hour OJT internship, those exact fundamentals quietly became my daily toolkit. When validating and deduplicating live production records, database normalization, relational schemas, and query optimization kept me from breaking downstream reports. During web and application development tasks, Software Engineering principles like modularity, separation of concerns, and clean system documentation turned messy stakeholder requests into maintainable features. Even courses like Human-Computer Interaction and Social Issues and Professional Practice shaped how I communicated—helping me translate complex troubleshooting steps into plain, jargon-free guidance for non-technical staff and treat data privacy and access controls with real accountability. What once felt like abstract classroom theory turned out to be the mental framework that helped me navigate unfamiliar enterprise tools and solve production problems with confidence.'
      },
      {
        type: 'heading',
        id: 'Three Core Takeaways I Carry Forward',
        text: 'Three Core Takeaways I Carry Forward'
      },
      {
        type: 'paragraph',
        text: 'Looking back across four years of Computer Science, three core takeaways stand out that I will carry into every project ahead. First, clarity always beats cleverness—whether writing system specifications during my OJT or debugging across hardware and software on a Raspberry Pi, simple, readable architecture consistently outperforms overly complex code. Second, documentation is part of the product, not an afterthought; skipping process flows, condition logs, or changelogs only creates bottlenecks later, a lesson reinforced both by my OJT software support tasks and RAVENs automated reporting workflow. Finally, adaptability matters far more than knowing everything upfront—walking into unfamiliar enterprise tools or combining Computer Vision with Radio Frequency sensing proved that with a structured way to isolate root causes and a willingness to learn fast, no technical problem is out of reach.'
      },
      {
        type: 'heading',
        id: 'ready-for-whats-next',
        text: 'Ready for Chapter Next'
      },
      {
        type: 'paragraph',
        text: 'As I close this chapter of my Computer Science journey, I feel prepared to step into the tech industry with a solid foundation of both theoretical knowledge and practical experience. The combination of rigorous coursework, hands-on projects, and a comprehensive OJT internship has equipped me with the skills, mindset, and confidence to tackle complex problems, collaborate effectively in diverse teams, and continue learning in an ever-evolving field. I am excited to apply these lessons to future challenges and contribute meaningfully to the world of technology.'
      },
      {
        type: 'callout',
        title: 'Final Reflection',
        text: 'The journey through four years of Computer Science and a 500-hour OJT internship has been transformative, teaching me that success in technology is built on clarity, documentation, and adaptability. These lessons will guide me as I step into the next chapter of my career, ready to face new challenges and continue growing as a developer.'
      }
    ]
  }
];
