import { Briefcase, GraduationCap, School, Sparkles } from "lucide-react";
import { Reveal, Section } from "./ui";
import { Terminal } from "./terminal";

const cards = [
  { Icon: GraduationCap, label: "Education", value: "B.Tech CSE" },
  { Icon: School, label: "University", value: "Lovely Professional University" },
  { Icon: Briefcase, label: "Focus", value: "Software Development" },
  { Icon: Sparkles, label: "Status", value: "Open to Opportunities" },
];

export function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal className="min-w-0 space-y-4 text-muted">
          <p className="text-lg text-text">I&apos;m a Computer Science and Engineering student at Lovely Professional University with a strong interest in software development and building real-world applications.</p>
          <p>I have hands-on experience working with Java, JavaScript, React, Node.js, Spring Boot, databases, and modern web technologies.</p>
          <p>I enjoy developing projects, solving Data Structures and Algorithms problems, and continuously improving my technical and problem-solving skills.</p>
          <p>My goal is to become a skilled software engineer and contribute to meaningful technology products.</p>
          <ul className="grid grid-cols-2 gap-3 pt-2">
            {cards.map(({ Icon, label, value }) => (
              <li key={label} className="card lift p-4">
                <Icon className="mb-2 text-cyan" size={22} />
                <p className="text-xs">{label}</p>
                <p className="text-sm font-semibold text-text">{value}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0"><Terminal /></Reveal>
      </div>
    </Section>
  );
}
