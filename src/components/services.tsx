import { Database, MonitorSmartphone, Server } from "lucide-react";
import { Reveal, Section } from "./ui";

const services = [
  { Icon: MonitorSmartphone, title: "Frontend Development", text: "Responsive interfaces with React.js, Tailwind CSS, HTML and CSS that work well on phones and desktops." },
  { Icon: Server, title: "Backend & REST APIs", text: "APIs and authentication with Spring Boot, Node.js and Express.js, including JWT-based login." },
  { Icon: Database, title: "Databases & Data", text: "Data modelling and queries in MongoDB, PostgreSQL and MySQL, plus CSV, Excel and JSON processing." },
];

export function Services() {
  return (
    <Section id="services" title="What I Do" intro="The kind of work I have done in my own projects and would love to do on your team.">
      <ul className="grid gap-5 md:grid-cols-3">
        {services.map(({ Icon, title, text }, i) => (
          <li key={title}>
            <Reveal delay={i * 0.08} className="card lift h-full p-7 text-center">
              <span className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-purple-500/10 text-purple"><Icon size={28} /></span>
              <h3 className="mb-2 text-xl font-semibold">{title}</h3>
              <p className="text-muted">{text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
