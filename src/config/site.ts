/**
 * Everything personal lives here. Edit this file to update the whole site.
 */
export const site = {
  name: "Prem Ranjan Verma",
  firstName: "Prem",
  title: "Prem Ranjan Verma | Software Developer Portfolio",
  description:
    "Explore the portfolio of Prem Ranjan Verma, a software developer skilled in Java, React, Spring Boot, JavaScript, and full-stack development.",
  roles: ["Software Developer", "Full Stack Developer", "Java Developer", "Problem Solver"],
  location: "India",
  cgpa: "7.33",

  // International format, digits only (no +, spaces or dashes)
  whatsappNumber: "917488045465",
  whatsappMessage:
    "Hello Prem, I visited your portfolio and would like to connect with you regarding an opportunity.",
  email: "premranjanv784@gmail.com",
  emailSubject: "Opportunity – Connecting Through Your Portfolio",

  handles: { github: "prv784", leetcode: "prv784", hackerrank: "prv784" },
  links: {
    github: "https://github.com/prv784",
    linkedin: "https://www.linkedin.com/in/premranjanverma/",
    leetcode: "https://leetcode.com/u/prv784/",
    hackerrank: "https://www.hackerrank.com/profile/prv784",
  },

  // Replace the file in /public/resume (and /public/resume/preview.png) to update
  resume: "/resume/Prem-latest-CV.pdf",
  resumePreview: "/resume/preview.png",
};

export const whatsappLink = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const mailtoLink = (subject: string = site.emailSubject, body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const nav = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Portfolio" },
  { id: "achievements", label: "Achievements" },
  { id: "certificates", label: "Certificates" },
  { id: "education", label: "Education" },
  { id: "resume", label: "Resume" },
  { id: "play", label: "Play" },
  { id: "contact", label: "Contact" },
];
