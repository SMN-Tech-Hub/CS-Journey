export function SkillMatrix() {
  const skillGroups = [
    {
      label: "Languages & Core CS",
      skills: ["Java", "Python", "TypeScript", "JavaScript", "SQL", "HTML & CSS"],
    },
    {
      label: "Frameworks, Tools & Systems",
      skills: ["Next.js", "React", "Tailwind CSS", "Git & GitHub", "Computer Vision", "RF Tech"],
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {skillGroups.map((group) => (
        <div
          key={group.label}
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
        >
          <h3 className="mb-3 font-mono text-xs font-bold uppercase text-slate-500">
            {group.label}
          </h3>
          <div className="flex flex-wrap gap-2">
            {group.skills.map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs text-slate-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}