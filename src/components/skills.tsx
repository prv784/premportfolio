"use client";
import { motion } from "motion/react";
import { Blocks, Code, Database, Globe, Server, Wrench, Network, Cpu, Boxes, ListTree, Plug } from "lucide-react";
import { SiApachemaven, SiC, SiCplusplus, SiCss, SiExpress, SiGit, SiGithub, SiHtml5, SiIntellijidea, SiJavascript, SiMongodb, SiMysql, SiNodedotjs, SiOpenjdk, SiPhp, SiPostgresql, SiPostman, SiPython, SiReact, SiSpringboot, SiTailwindcss, SiVite } from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import { projects } from "@/data/projects";
import { Reveal, Section } from "./ui";

type Icon = React.ComponentType<{ size?: number; className?: string }>;
type Skill = [name: string, Icon: Icon];

const groups: { title: string; Icon: Icon; skills: Skill[] }[] = [
  { title: "Programming Languages", Icon: Code, skills: [["Java", SiOpenjdk], ["JavaScript", SiJavascript], ["Python", SiPython], ["C++", SiCplusplus], ["C", SiC], ["PHP", SiPhp], ["SQL", Database]] },
  { title: "Frontend", Icon: Globe, skills: [["React.js", SiReact], ["Tailwind CSS", SiTailwindcss], ["HTML", SiHtml5], ["CSS", SiCss], ["JavaScript", SiJavascript]] },
  { title: "Backend", Icon: Server, skills: [["Node.js", SiNodedotjs], ["Express.js", SiExpress], ["Spring Boot", SiSpringboot], ["Java", SiOpenjdk], ["REST APIs", Plug]] },
  { title: "Databases", Icon: Database, skills: [["MongoDB", SiMongodb], ["MySQL", SiMysql], ["PostgreSQL", SiPostgresql]] },
  { title: "Tools & Platforms", Icon: Wrench, skills: [["Git", SiGit], ["GitHub", SiGithub], ["Postman", SiPostman], ["VS Code", Code], ["IntelliJ IDEA", SiIntellijidea], ["Maven", SiApachemaven], ["Vite", SiVite], ["AWS", FaAws]] },
  { title: "Core Computer Science", Icon: Blocks, skills: [["Data Structures & Algorithms", ListTree], ["Object-Oriented Programming", Boxes], ["DBMS", Database], ["Operating Systems", Cpu], ["Computer Networks", Network]] },
];

/** Evidence, not self-rated percentages: how many featured projects use each skill. */
const uses = (name: string) => projects.filter((p) => p.tech.includes(name)).length;

export function Skills() {
  return (
    <Section id="skills" title="Technical Skills" intro="Technical skills and working knowledge. Each bar shows how many of my featured projects use that technology.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => (
          <Reveal key={g.title} delay={(i % 3) * 0.08} className="card lift p-5">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-bold"><g.Icon size={20} className="text-purple" />{g.title}</h3>
            <ul className="space-y-3">
              {g.skills.map(([name, I]) => {
                const n = uses(name);
                return (
                  <li key={name} className="flex items-center gap-3 text-sm">
                    <I size={18} className="shrink-0 text-cyan" />
                    <span className="flex-1">{name}</span>
                    {n > 0 && (
                      <span className="flex items-center gap-2" title={`Used in ${n} of ${projects.length} featured projects`}>
                        <span className="h-1.5 w-20 overflow-hidden rounded-full bg-line">
                          <motion.span className="block h-full rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500" initial={{ width: 0 }} whileInView={{ width: `${(n / projects.length) * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
                        </span>
                        <span className="w-8 text-right font-mono text-xs text-muted">{n}/{projects.length}<span className="sr-only"> projects</span></span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
