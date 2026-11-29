const skills = ["C / C++", "Java", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python / FastAPI", "PostgreSQL", "MySQL", "Docker", "Git / CI/CD"];

export function SkillMatrix() {
  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => <span key={skill} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-700">{skill}</span>)}
    </div>
  );
}
