import { GraduationCap, Laptop, Database, Trophy, BookOpen, Layers } from "lucide-react";
import { Reveal, Section } from "./ui";

const education = [
  { school: "Lovely Professional University", detail: "Bachelor of Technology · Computer Science and Engineering", meta: "Aug 2023 – Present · Pursuing · CGPA 7.33", place: "Phagwara, Punjab" },
  { school: "Project High School", detail: "Intermediate (PCM)", meta: "Mar 2021 – May 2022 · 82.8%", place: "Koderma, Jharkhand" },
  { school: "Project High School", detail: "Matriculation", meta: "Mar 2019 – May 2020 · 86.2%", place: "Koderma, Jharkhand" },
];

const experience = [
  { Icon: BookOpen, kind: "Summer training", title: "Data Structures: Deep Dive Using C — E-Box (Jun – Aug 2025)", text: "Linked lists, stacks, queues, trees, heaps, graphs and hash tables in C, with pointer, memory and complexity practice." },
  { Icon: Laptop, kind: "Personal projects", title: "Full-stack application development", text: "Built and shipped applications with React on the front end and Spring Boot, Node.js or PHP on the back end." },
  { Icon: Database, kind: "Personal projects", title: "Databases and REST APIs", text: "Designed REST APIs with JWT authentication over MongoDB, PostgreSQL and MySQL." },
  { Icon: Trophy, kind: "Competitions", title: "Coding challenges and hackathons", text: "Cleared two coding rounds in Code-A-Haunt and keep practising DSA on LeetCode and HackerRank." },
];

export function Education() {
  return (
    <Section id="education" title="Education & Experience">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="min-w-0">
          <h3 className="mb-5 flex items-center gap-2 text-xl font-bold"><GraduationCap className="text-cyan" />Education</h3>
          <ol className="space-y-5 border-l-2 border-line pl-5">
            {education.map((e) => (
              <li key={e.detail} className="relative">
                <span className="absolute -left-[1.72rem] top-5 size-3 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500" />
                <Reveal className="card lift p-4">
                  <p className="font-semibold">{e.school}</p>
                  <p className="text-sm">{e.detail}</p>
                  <p className="text-sm text-muted">{e.meta}<br />{e.place}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <div className="min-w-0">
          <h3 className="mb-5 flex items-center gap-2 text-xl font-bold"><Layers className="text-purple" />Experience & Learning</h3>
          <ul className="space-y-4">
            {experience.map(({ Icon, kind, title, text }) => (
              <li key={title}><Reveal className="card lift flex gap-4 p-4">
                <Icon className="mt-1 shrink-0 text-purple" size={20} />
                <div><p className="text-xs font-semibold text-cyan">{kind}</p><p className="font-semibold">{title}</p><p className="text-sm text-muted">{text}</p></div>
              </Reveal></li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
