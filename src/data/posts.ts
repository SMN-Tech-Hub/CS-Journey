import type { BlogPost } from "@/types/blog";

export const posts: BlogPost[] = [
  {
    id: 'year-1-freshman-cs',
    category: '1st Year',
    orderLabel: '01 / 08',
    semester: '1st Year • 1st & 2nd Sem',
    date: 'May 18, 2023',
    readTime: '6 min read',
    title: 'Hello, World & Segmentation Faults: Surviving Freshman CS',
    subtitle:
      'From staring at a blinking terminal cursor in C/C++ to proving truth tables in Discrete Math€”how my first year in BS Computer Science broke and rebuilt the way I think.',
    tags: ['1st-year', 'c-cpp', 'discrete-math', 'foundations'],
    featured: false,
    content: [
      {
        type: 'heading',
        id: 'subjects-covered',
        text: 'Subjects Covered'
      },
      {
        type: 'paragraph',
        text: 'Entering my first year of BS Computer Science in the Philippines felt like stepping onto an unfamiliar planet. Our core freshman load centered on Introduction to Computing, Computer Programming 1 & 2 (taught primarily in C and C++), and Discrete Mathematics. While general education subjects kept our schedules packed, it was those foundational CS courses that demanded late nights in the computer lab.'
      },
      {
        type: 'paragraph',
        text: 'Introduction to Computing demystified binary arithmetic, hexadecimal conversions, CPU architecture, and how high-level instructions translate down to machine opcodes. Simultaneously, Computer Programming 1 and 2 moved rapidly from basic control structures and arrays into functions, file handling, structs, and raw pointers. Discrete Mathematics tied everything together with propositional logic, set theory, combinatorics, and mathematical induction.'
      },
      {
        type: 'heading',
        id: 'flagship-project',
        text: 'Freshman Project: CLI Student Grade & Payroll System in C'
      },
      {
        type: 'paragraph',
        text: 'For our final Computer Programming 2 lab requirement, we were prohibited from using external GUI libraries or databases. I built a menu-driven Command-Line Interface (CLI) Student Grade & Part-Time Student Assistant Payroll System written purely in standard C, persisting records into structured binary and CSV text files.'
      },
      {
        type: 'code',
        language: 'c',
        code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char studentId[16];
    char fullName[64];
    float midterms;
    float finals;
    int hoursWorked;
} StudentRecord;

float computeGeneralWeightedAverage(const StudentRecord *rec) {
    // Pointer dereferencing to avoid copying the entire struct on the stack
    return (rec->midterms * 0.40f) + (rec->finals * 0.60f);
}

int main(void) {
    StudentRecord s1 = {"2022-01482", "J. Dela Cruz", 1.75f, 1.50f, 32};
    printf("Student: %s (%s)\\n", s1.fullName, s1.studentId);
    printf("Computed GWA: %.2f\\n", computeGeneralWeightedAverage(&s1));
    return 0;
}`
      },
      {
        type: 'heading',
        id: 'challenges-faced',
        text: 'Challenges Faced'
      },
      {
        type: 'paragraph',
        text: 'Pointers, dynamic memory allocation with malloc() and free(), and buffer overflows were my biggest adversaries. Watching a program compile cleanly only to crash two seconds later with "Segmentation fault (core dumped)" tested my patience every single week. Beyond syntax errors, imposter syndrome hit hard whenever classmates finished lab exercises in thirty minutes while I was still tracing off-by-one loop bounds on scratch paper.'
      },
      {
        type: 'heading',
        id: 'lessons-learned',
        text: 'Lessons Learned'
      },
      {
        type: 'paragraph',
        text: 'Freshman year taught me that programming is 20% typing and 80% structured problem-solving before touching the keyboard. Drawing memory boxes and arrows on paper turned abstract pointer arithmetic into something concrete.'
      },
      {
        type: 'callout',
        title: '1st Year Takeaway',
        text: 'Never guess why code is broken€”trace variable states step by step, read compiler warnings carefully, and embrace the struggle of learning fundamentals from first principles.'
      }
    ]
  },
  {
    id: 'year-2-dsa-oop',
    category: '2nd Year',
    orderLabel: '02 / 08',
    semester: '2nd Year • 1st & 2nd Sem',
    date: 'May 24, 2024',
    readTime: '6 min read',
    title: 'Big-O, Linked Lists, and Late-Night Debugging',
    subtitle:
      'Transitioning from procedural C scripts to Object-Oriented Java, analyzing asymptotic time complexity, and designing normalized relational databases.',
    tags: ['2nd-year', 'dsa', 'java-oop', 'mysql'],
    featured: false,
    content: [
      {
        type: 'heading',
        id: 'subjects-covered',
        text: 'Subjects Covered'
      },
      {
        type: 'paragraph',
        text: 'Sophomore year marked the leap from writing code that merely works to writing code that is modular, reusable, and computationally efficient. Our core subjects included Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP) in Java, Database Management Systems (DBMS / SQL), and Digital Logic Design.'
      },
      {
        type: 'paragraph',
        text: 'In DSA, we implemented Singly and Doubly Linked Lists, Stacks, Queues, Binary Search Trees, Hash Tables, and Graph traversals (BFS/DFS) from scratch. Digital Logic Design grounded us in Boolean algebra, Karnaugh maps, multiplexers, and sequential flip-flop circuits.'
      },
      {
        type: 'heading',
        id: 'flagship-project',
        text: 'Sophomore Project: Campus Library & Inventory Management System'
      },
      {
        type: 'paragraph',
        text: 'Combining OOP principles with relational database design, I developed a desktop Campus Library & Equipment Inventory Management System using Java Swing for the interface and MySQL via JDBC for persistence. It supported barcode-style ISBN lookup, automated overdue penalty calculations, and role-based librarian logins.'
      },
      {
        type: 'code',
        language: 'java',
        code: `// Replacing an O(n^2) nested scan with O(1) HashMap lookup for book ISBN indexing
public class CatalogIndex {
    private final Map<String, BookItem> isbnMap = new HashMap<>();

    public void registerBook(BookItem book) {
        isbnMap.put(book.getIsbn(), book);
    }

    public Optional<BookItem> findByIsbn(String isbn) {
        return Optional.ofNullable(isbnMap.get(isbn));
    }
}`
      },
      {
        type: 'heading',
        id: 'challenges-faced',
        text: 'Challenges Faced'
      },
      {
        type: 'paragraph',
        text: 'Asymptotic Big-O analysis and recursion required rewiring my intuition€”especially visualizing call-stack frames during tree traversals and backtracking problems. On the database side, normalizing messy real-world borrowing logs up to Third Normal Form (3NF) without creating awkward join bottlenecks took multiple schema redesigns.'
      },
      {
        type: 'heading',
        id: 'lessons-learned',
        text: 'Lessons Learned'
      },
      {
        type: 'paragraph',
        text: 'Choosing the right data structure solves half the problem before a single loop is written. Similarly, a clean, normalized relational schema prevents countless data-integrity bugs at the application layer.'
      },
      {
        type: 'callout',
        title: '2nd Year Takeaway',
        text: 'Encapsulation and clean interfaces save future-you from rewriting entire modules when requirements inevitably change mid-semester.'
      }
    ]
  },
  {
    id: 'year-3-fullstack-se',
    category: '3rd Year',
    orderLabel: '03 / 08',
    semester: '3rd Year • 1st & 2nd Sem',
    date: 'May 29, 2025',
    readTime: '7 min read',
    title: 'From Localhost to Full-Stack: Building Systems That Scale',
    subtitle:
      'Working inside a 4-person Scrum team, surviving Git merge conflicts, understanding OS concurrency, and shipping our first web platform.',
    tags: ['3rd-year', 'full-stack', 'react-node', 'postgresql', 'scrum'],
    featured: false,
    content: [
      {
        type: 'heading',
        id: 'subjects-covered',
        text: 'Subjects Covered'
      },
      {
        type: 'paragraph',
        text: 'Junior year felt like the bridge between academic computer science and modern software industry workflows. Our coursework spanned Software Engineering, Operating Systems (process scheduling, deadlocks, semaphores, virtual memory), Web & Mobile Development, Automata & Formal Languages, and Artificial Intelligence.'
      },
      {
        type: 'paragraph',
        text: 'Studying Finite Automata, Regular Expressions, and Context-Free Grammars gave me a new appreciation for how compilers and parsers work under the hood, while Operating Systems explained why race conditions happen when threads share mutable state.'
      },
      {
        type: 'heading',
        id: 'flagship-project',
        text: 'Junior Project: Barangay Health & Appointment Portal'
      },
      {
        type: 'paragraph',
        text: 'For Software Engineering, our 4-person Scrum team partnered with a local community health center to design a Barangay Health & Appointment Portal built with React, Node.js/Express, and PostgreSQL. Residents could book vaccination and checkup slots online, while health workers managed queue triage and medicine inventory.'
      },
      {
        type: 'code',
        language: 'javascript',
        code: `// Express REST endpoint preventing double-booked clinic slots via transaction
app.post('/api/appointments', authenticateResident, async (req, res) => {
  const { slotDate, timeBlock, serviceType } = req.body;
  try {
    const existing = await pool.query(
      'SELECT id FROM appointments WHERE slot_date = $1 AND time_block = $2 AND status = $3',
      [slotDate, timeBlock, 'CONFIRMED']
    );
    if (existing.rows.length >= 5) {
      return res.status(409).json({ error: 'Selected clinic time block is already full.' });
    }
    const created = await pool.query(
      'INSERT INTO appointments (resident_id, slot_date, time_block, service_type) VALUES ($1, $2, $3, $4) RETURNING *',
      [req.user.id, slotDate, timeBlock, serviceType]
    );
    res.status(201).json(created.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Internal server error while booking slot.' });
  }
});`
      },
      {
        type: 'heading',
        id: 'challenges-faced',
        text: 'Challenges Faced'
      },
      {
        type: 'paragraph',
        text: 'Collaborating in a 4-developer Git repository was a baptism by fire. During our second sprint, overlapping edits on shared React components and API routes triggered massive merge conflicts at 2:00 AM. Managing asynchronous REST states, JWT token refreshes, and consistent form validation across frontend and backend also tested our coordination.'
      },
      {
        type: 'heading',
        id: 'lessons-learned',
        text: 'Lessons Learned'
      },
      {
        type: 'paragraph',
        text: 'Great code fails without team discipline. Adopting feature branches, Pull Request reviews, clear API contracts, and short daily standups turned chaotic late-night merges into predictable sprint deliveries.'
      },
      {
        type: 'callout',
        title: '3rd Year Takeaway',
        text: 'Software engineering is a team sport€”clean Git hygiene, API documentation, and clear communication matter just as much as technical skill.'
      }
    ]
  },
  {
    id: 'year-4-thesis-production',
    category: '4th Year',
    orderLabel: '04 / 08',
    semester: '4th Year • 1st Sem',
    date: 'Jan 20, 2026',
    readTime: '7 min read',
    title: 'Thesis Defense, Late Nights, and Shipping Production Code',
    subtitle:
      'Integrating IoT ultrasonic water-level telemetry with a Python/FastAPI predictive model and React dashboard€”and defending our work before the thesis panel.',
    tags: ['4th-year', 'thesis', 'fastapi', 'iot', 'devops'],
    featured: true,
    content: [
      {
        type: 'heading',
        id: 'subjects-covered',
        text: 'Subjects Covered'
      },
      {
        type: 'paragraph',
        text: 'First semester of Senior Year revolved around CS Thesis 1 & 2, alongside Information Assurance & Security, Cloud Computing & DevOps, and Networks & Communications. Everything we had studied over three years converged into building, evaluating, and defending an original undergraduate research system.'
      },
      {
        type: 'paragraph',
        text: 'Information Assurance pushed us to audit OWASP Top 10 vulnerabilities, encrypt sensitive payloads, and enforce strict role-based access control, while Cloud & DevOps taught us containerization with Docker and automated CI pipelines.'
      },
      {
        type: 'heading',
        id: 'flagship-project',
        text: 'Undergraduate Thesis: Predictive Flood Risk & Drainage Monitoring Dashboard'
      },
      {
        type: 'paragraph',
        text: 'Living in Cavite where sudden monsoon downpours quickly overwhelm street drainage, our group built an IoT-assisted Predictive Flood Risk & Drainage Monitoring Dashboard. ESP32 microcontrollers equipped with ultrasonic water-level and rain-gauge sensors streamed real-time telemetry to a Python/FastAPI backend running a time-series regression model, visualized on a live React map interface.'
      },
      {
        type: 'code',
        language: 'python',
        code: `# FastAPI telemetry ingestion & short-horizon flood risk classification
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class SensorReading(BaseModel):
    node_id: str
    water_level_cm: float
    rainfall_mm_hr: float
    rate_of_rise_cm_min: float

@app.post("/api/v1/telemetry")
def evaluate_flood_risk(reading: SensorReading):
    risk_score = (reading.water_level_cm * 0.55) + (reading.rate_of_rise_cm_min * 12.0)
    alert_level = "CRITICAL" if risk_score >= 85 else "ADVISORY" if risk_score >= 55 else "NORMAL"
    return {"node": reading.node_id, "risk_score": round(risk_score, 2), "status": alert_level}`
      },
      {
        type: 'heading',
        id: 'challenges-faced',
        text: 'Challenges Faced'
      },
      {
        type: 'paragraph',
        text: 'Hardware-software integration introduced messy real-world variables that simulators never warn you about: noisy ultrasonic sensor spikes during heavy rain, intermittent Wi-Fi packet drops, and calibrating threshold accuracy without false alarms. During our oral defense, the panel challenged our model’s edge-case behavior and asked for stricter statistical validation.'
      },
      {
        type: 'heading',
        id: 'lessons-learned',
        text: 'Lessons Learned'
      },
      {
        type: 'paragraph',
        text: 'Implementing median filtering on incoming sensor packets and adding offline buffer queues on the microcontroller dramatically stabilized our data pipeline. Facing tough panel questions taught me how to defend architectural trade-offs with empirical metrics rather than guesswork.'
      },
      {
        type: 'callout',
        title: '4th Year Takeaway',
        text: 'Real-world systems must be resilient to bad inputs, network dropouts, and edge cases€”testing under imperfect conditions separates demos from dependable engineering.'
      }
    ]
  },
  {
    id: 'ojt-1-onboarding-first-pr',
    category: 'OJT',
    orderLabel: '05 / 08',
    semester: 'OJT Log #1 • Weeks 1–3 (120 / 486 hrs)',
    date: 'Feb 24, 2026',
    readTime: '6 min read',
    title: 'OJT Week 1–3: Onboarding, Legacy Codebases, and My First Merged PR',
    subtitle:
      'Stepping into my 486-hour internship as a Junior Full-Stack Developer Intern, spinning up Docker containers, and navigating a 100,000+ line TypeScript/Next.js repository.',
    tags: ['ojt', 'nextjs', 'typescript', 'docker', 'first-pr'],
    featured: false,
    content: [
      {
        type: 'heading',
        id: 'onboarding-environment',
        text: 'Onboarding & Environment Setup'
      },
      {
        type: 'paragraph',
        text: 'Walking into my first week as a Junior Full-Stack Developer Intern for our required 486-hour On-the-Job Training (OJT) was both thrilling and intimidating. Instead of starting from an empty folder like in school projects, my tech lead granted me access to an enterprise Next.js, TypeScript, and Node.js monorepo powering an internal logistics and operations suite.'
      },
      {
        type: 'paragraph',
        text: 'My first three days were spent configuring SSH keys, setting up environment secrets, running multi-container Docker Compose services locally, and tracing how authentication middleware, Prisma ORM schemas, and shared UI packages interacted.'
      },
      {
        type: 'heading',
        id: 'first-ticket-bugfix',
        text: 'First Ticket: Fixing a Pagination & Filter State Bug'
      },
      {
        type: 'paragraph',
        text: 'In Week 2, I was assigned a low-risk starter bug on Jira: whenever operations staff filtered shipment logs by date range on page 3, the UI kept page=3 in the URL query string, returning an empty table even when matching records existed on page 1. Tracing the custom React hook and backend query builder showed exactly where the page offset needed to reset.'
      },
      {
        type: 'code',
        language: 'typescript',
        code: `// Resetting pagination offset whenever active filter criteria change
export function useShipmentFilters(initialStatus: ShipmentStatus = 'ALL') {
  const [status, setStatus] = useState<ShipmentStatus>(initialStatus);
  const [page, setPage] = useState<number>(1);

  const updateStatusFilter = useCallback((nextStatus: ShipmentStatus) => {
    setStatus(nextStatus);
    setPage(1); // Prevent stale out-of-bounds page index on filtered queries
  }, []);

  return { status, page, setPage, updateStatusFilter };
}`
      },
      {
        type: 'heading',
        id: 'challenges-and-takeaways',
        text: 'Challenges & First Merged PR'
      },
      {
        type: 'paragraph',
        text: 'The biggest hurdle during Weeks 1–3 was overcoming the hesitation to ask questions when stuck in unfamiliar legacy modules. My mentor shared a golden rule: spend 30 focused minutes debugging and reading logs first; if still blocked, bring what you tried and ask clearly. Seeing my first Pull Request pass CI checks, receive approval from a senior engineer, and merge into develop was an unforgettable milestone.'
      },
      {
        type: 'callout',
        title: 'OJT Log #1 Takeaway',
        text: 'In production engineering, reading existing code accurately is a superpower. Take notes on folder conventions, git history, and test patterns before writing a single line.'
      }
    ]
  },
  {
    id: 'ojt-2-production-apis-sprints',
    category: 'OJT',
    orderLabel: '06 / 08',
    semester: 'OJT Log #2 • Weeks 4–8 (310 / 486 hrs)',
    date: 'Apr 03, 2026',
    readTime: '6 min read',
    title: 'OJT Mid-Point: Debugging Production APIs & Sprint Ceremonies',
    subtitle:
      'Participating in daily standups, optimizing slow PostgreSQL endpoints, writing automated Jest integration tests, and growing through candid code reviews.',
    tags: ['ojt', 'postgresql', 'testing', 'agile-sprints', 'code-review'],
    featured: false,
    content: [
      {
        type: 'heading',
        id: 'sprint-rhythm',
        text: 'Finding My Rhythm in Agile Sprints'
      },
      {
        type: 'paragraph',
        text: 'By Week 5, daily 15-minute standups, sprint planning, backlog grooming, and bi-weekly retrospectives felt like second nature. I transitioned from tiny UI bug fixes to owning full-stack Jira tickets spanning API endpoints, database indexing, and frontend state synchronization.'
      },
      {
        type: 'heading',
        id: 'optimizing-slow-queries',
        text: 'Debugging an N+1 Query Bottleneck'
      },
      {
        type: 'paragraph',
        text: 'One of my most rewarding mid-point tasks involved investigating why an internal vendor summary endpoint took nearly 2.8 seconds to load. Running EXPLAIN ANALYZE on PostgreSQL revealed an N+1 query loop fetching summary counts per vendor alongside a missing composite index. Consolidating the query with a single grouped join and adding an index brought response latency down to 95 milliseconds.'
      },
      {
        type: 'code',
        language: 'sql',
        code: `-- Adding a composite index to eliminate sequential scans on frequent status + date lookups
CREATE INDEX CONCURRENTLY idx_dispatch_logs_status_created_at
ON dispatch_logs (status, created_at DESC);

-- Single aggregated query replacing per-vendor loop queries
SELECT v.id, v.vendor_name, COUNT(d.id) AS completed_dispatches
FROM vendors v
LEFT JOIN dispatch_logs d
  ON d.vendor_id = v.id AND d.status = 'DELIVERED'
GROUP BY v.id, v.vendor_name
ORDER BY completed_dispatches DESC;`
      },
      {
        type: 'heading',
        id: 'testing-and-reviews',
        text: 'Code Reviews & Automated Testing'
      },
      {
        type: 'paragraph',
        text: 'Working closely with QA engineers taught me to think adversarially about my own code€”testing empty payloads, timezone boundaries, and unauthorized role requests. Writing Jest unit and API integration tests became mandatory before marking any ticket "Ready for QA," and receiving detailed code review comments elevated my TypeScript type safety dramatically.'
      },
      {
        type: 'callout',
        title: 'OJT Log #2 Takeaway',
        text: 'Never take code review feedback personally€”every nitpick on naming, edge-case guards, or query performance is free mentorship from engineers with years of battle scars.'
      }
    ]
  },
  {
    id: 'ojt-3-shipping-feature-486hrs',
    category: 'OJT',
    orderLabel: '07 / 08',
    semester: 'OJT Log #3 • Weeks 9–12 (486 / 486 hrs)',
    date: 'May 14, 2026',
    readTime: '7 min read',
    title: 'OJT Final Stretch: Shipping an Internal Feature & Completing 486 Hours',
    subtitle:
      'Taking an automated CSV/PDF Audit Report Export feature from technical spec to staging deployment, writing runbooks, and presenting at our final sprint demo.',
    tags: ['ojt', 'feature-launch', 'architecture', '486-hours'],
    featured: true,
    content: [
      {
        type: 'heading',
        id: 'end-to-end-feature',
        text: 'Owning an End-to-End Internal Feature'
      },
      {
        type: 'paragraph',
        text: 'For the final stretch of my internship, my tech lead trusted me to build an Automated Audit Report Export module for the operations team. Previously, coordinators manually exported raw database dumps and stitched spreadsheets together every Friday. My feature allowed filtered multi-department reports to be generated asynchronously as clean CSV or formatted PDF summaries.'
      },
      {
        type: 'code',
        language: 'typescript',
        code: `// Streaming paginated records into a CSV export buffer without exhausting Node heap memory
export async function generateAuditCsvStream(
  filters: AuditReportFilters,
  onChunk: (csvRow: string) => void
): Promise<number> {
  onChunk('BatchID,Department,ProcessedBy,Status,CompletedAt\\n');
  let cursor: string | undefined = undefined;
  let totalExported = 0;

  while (true) {
    const batch = await auditRepository.fetchBatch({ ...filters, cursor, limit: 250 });
    if (batch.items.length === 0) break;

    for (const row of batch.items) {
      onChunk(\`\${row.batchId},\${row.department},\${row.operator},\${row.status},\${row.completedAt}\\n\`);
      totalExported++;
    }
    cursor = batch.nextCursor;
  }
  return totalExported;
}`
      },
      {
        type: 'heading',
        id: 'docs-and-sprint-demo',
        text: 'Documentation, Staging QA & Sprint Demo'
      },
      {
        type: 'paragraph',
        text: 'Before deploying to staging, I wrote concise technical documentation covering API payload schemas, rate limits, and troubleshooting steps so future developers could maintain the module effortlessly. Presenting the live working feature during our final Sprint Review€”and seeing the operations lead immediately confirm how much weekly manual work it saved€”was the proudest moment of my internship.'
      },
      {
        type: 'heading',
        id: 'completing-486-hours',
        text: 'Signing Off on 486 Hours'
      },
      {
        type: 'paragraph',
        text: 'On my final day, after submitting my completion report, receiving my supervisor evaluation, and logging hour 486 of 486, I realized how much my mindset had evolved. I no longer felt like a student peeking into the industry€”I felt like a capable junior engineer ready to contribute from day one.'
      },
      {
        type: 'callout',
        title: 'OJT Log #3 Takeaway',
        text: 'A feature isn’t truly "done" when it works on localhost€”it’s done when it is tested, documented, deployed cleanly, and solving a real user’s problem.'
      }
    ]
  },
  {
    id: 'final-reflection-four-years',
    category: 'Final Reflection',
    orderLabel: '08 / 08',
    semester: 'Capstone Reflection • BSCS Journey Complete',
    date: 'May 30, 2026',
    readTime: '7 min read',
    title: '486 Hours & Four Years Later: What Computer Science Actually Taught Me',
    subtitle:
      'Synthesizing the journey from memorizing C syntax in freshman lab to shipping production software€”and what lies ahead as I step into a full-time engineering career.',
    tags: ['final-reflection', 'career', 'bscs', 'software-engineering'],
    featured: true,
    content: [
      {
        type: 'heading',
        id: 'from-syntax-to-systems',
        text: 'From Memorizing Syntax to Engineering Maintainable Systems'
      },
      {
        type: 'paragraph',
        text: 'Looking back at my 1st-year self panicking over missing semicolons and segmentation faults, it is humbling to see how far four years of consistent effort can take you. Early on, I thought becoming a good programmer meant memorizing every library function and language trick. Four years of coursework, a hardware-software thesis, and 486 hours of OJT taught me the exact opposite: languages and frameworks change rapidly, while clarity of thought, fundamentals, and empathy for the end user endure.'
      },
      {
        type: 'heading',
        id: 'how-theory-unlocked-practice',
        text: 'How CS Theory Quietly Powered My OJT'
      },
      {
        type: 'paragraph',
        text: 'There were semesters when Discrete Math proofs, Automata diagrams, and Operating System scheduling algorithms felt distant from web development. Yet during my internship, every single one of those foundations surfaced when it mattered most: Big-O intuition helped me spot an N+1 SQL bottleneck, OS concurrency concepts helped me reason about async race conditions, and discrete boolean logic kept complex UI state machines clean and bug-free.'
      },
      {
        type: 'heading',
        id: 'core-pillars',
        text: 'Three Core Takeaways I Carry Forward'
      },
      {
        type: 'paragraph',
        text: 'First, break intimidating problems into verifiable pieces: whether debugging an IoT sensor stream or a 100,000-line monorepo, isolating inputs and outputs always reveals the truth. Second, communicate proactively: clear pull request descriptions, honest standup updates, and thoughtful questions accelerate entire teams. Third, stay curious and humble: software engineering is a craft of lifelong learning.'
      },
      {
        type: 'heading',
        id: 'ready-for-whats-next',
        text: 'Ready for Chapter Next'
      },
      {
        type: 'paragraph',
        text: 'With 8 semesters behind me, an undergraduate thesis defended, and 486 OJT hours completed, I am stepping into the industry excited to build reliable, user-centered software as a Junior Software Engineer. To any freshman currently staring at a compiler error at midnight: keep going€”every bug you trace today is quietly building the engineer you will become.'
      },
      {
        type: 'callout',
        title: 'Final Reflection',
        text: 'Computer Science didn’t just teach me how to write code for machines€”it taught me how to think clearly, collaborate with people, and turn ambiguous ideas into working reality.'
      }
    ]
  }
];
