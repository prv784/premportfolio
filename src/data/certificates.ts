export type Certificate = {
  /** To attach a file: add public/certificates/<id>.pdf (and optionally <id>.webp/.png/.jpg) */
  id: string;
  title: string;
  issuer: string;
  group: "University & NPTEL" | "Coursera" | "MongoDB" | "Udemy" | "Infosys Springboard" | "Training & Events";
  date?: string;
  note?: string;
  verify?: string;
};

const coursera = (code: string) => `https://coursera.org/verify/${code}`;

export const certificates: Certificate[] = [
  { id: "nptel-cloud-computing", title: "Cloud Computing", issuer: "NPTEL", group: "University & NPTEL", date: "Apr 2025", note: "12-week course · score 75", verify: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS11S153730222204246077" },
  { id: "freecodecamp-javascript", title: "JavaScript", issuer: "freeCodeCamp", group: "Training & Events", date: "Mar 2026", verify: "https://www.freecodecamp.org/certification/prv784/javascript-v9" },
  { id: "ebox-data-structures", title: "Data Structures: Deep Dive Using C", issuer: "E-Box", group: "Training & Events", date: "Jun – Aug 2025", note: "Summer training", verify: "https://apipro.e-box.co.in/course/previewCourseCompletionCertificate?code=c712af65-ef39-47f6-ad90-ce1b3a08c7ab" },

  { id: "coursera-bits-and-bytes", title: "The Bits and Bytes of Computer Networking", issuer: "Google · Coursera", group: "Coursera", date: "Sep 2024", verify: coursera("DC8B7YRPLO5Y") },
  { id: "coursera-tcpip", title: "TCP/IP and Advanced Topics", issuer: "University of Colorado · Coursera", group: "Coursera", date: "Nov 2024", verify: coursera("JX30B883BKQY") },
  { id: "coursera-network-communication", title: "Fundamentals of Network Communication", issuer: "University of Colorado · Coursera", group: "Coursera", date: "Oct 2024", verify: coursera("XPPX1Q0O7BDX") },
  { id: "coursera-hardware-os", title: "Introduction to Hardware and Operating Systems", issuer: "IBM · Coursera", group: "Coursera", date: "Sep 2024", verify: coursera("HE4RV4QOXK4P") },
  { id: "coursera-digital-systems", title: "Digital Systems: From Logic Gates to Processors", issuer: "Universitat Autònoma de Barcelona · Coursera", group: "Coursera", date: "Sep 2024", verify: coursera("U9A3R5SKAUDR") },
  { id: "coursera-sdlc", title: "Software Development Processes and Methodologies", issuer: "University of Minnesota · Coursera", group: "Coursera", date: "May 2024", verify: coursera("43PXBH2HHZZR") },
  { id: "coursera-word-forms", title: "Word Forms and Simple Present Tense", issuer: "UC Irvine · Coursera", group: "Coursera", date: "May 2024", verify: coursera("TLXWLNP8VFE2") },
  { id: "coursera-excel", title: "Excel Basics for Data Analysis", issuer: "IBM · Coursera", group: "Coursera", date: "Jan 2024", verify: coursera("7AWQJGFPG6EU") },
  { id: "coursera-ux", title: "Introduction to User Experience Design", issuer: "Georgia Tech · Coursera", group: "Coursera", date: "Oct 2023", verify: coursera("MAU9AGSMDUSU") },

  { id: "mongodb-document-model", title: "MongoDB and the Document Model", issuer: "MongoDB", group: "MongoDB", date: "Jun 2025", note: "ID MDBe16u1yq4kr" },
  { id: "mongodb-relational-to-document", title: "Relational to Document Model", issuer: "MongoDB", group: "MongoDB", date: "Jun 2025", note: "ID MDB34mdkw7o7i" },
  { id: "mongodb-crud", title: "CRUD Operations", issuer: "MongoDB", group: "MongoDB", date: "Jun 2025", note: "ID MDBwfjj0y1vi0" },
  { id: "mongodb-query-optimization", title: "Query Optimization", issuer: "MongoDB", group: "MongoDB", date: "Jun 2025", note: "ID MDB6h3qfs0er8" },
  { id: "mongodb-replication", title: "Replication in MongoDB", issuer: "MongoDB", group: "MongoDB", date: "Jun 2025", note: "ID MDB652h8gm438" },
  { id: "mongodb-atlas-security", title: "Secure MongoDB Atlas: AuthN and AuthZ", issuer: "MongoDB", group: "MongoDB", date: "Jun 2025", note: "ID MDB9czp0ob3bm" },
  { id: "mongodb-rag", title: "RAG with MongoDB", issuer: "MongoDB", group: "MongoDB", date: "Jun 2025", note: "ID MDBlmfkmaefh9" },

  { id: "udemy-master-genai", title: "Master Generative AI & Generative AI tools (ChatGPT & more)", issuer: "Udemy", group: "Udemy", date: "Aug 2025", note: "14 hours", verify: "https://ude.my/UC-cc9eb1b9-2df3-4cc4-87b2-8a7aefae033f" },
  { id: "udemy-build-genai", title: "Build Generative AI Apps and Solutions with No-Code Tools", issuer: "Udemy", group: "Udemy", date: "Aug 2025", note: "5.5 hours", verify: "https://ude.my/UC-105f339a-8c1d-40f3-8123-ca9ad6fb240b" },
  { id: "udemy-chatgpt", title: "ChatGPT Made Easy: AI Essentials for Beginners", issuer: "Udemy", group: "Udemy", date: "Aug 2025", note: "37 minutes", verify: "https://ude.my/UC-009fc11a-92a9-48e9-ab08-1125d26fc8f2" },

  { id: "springboard-computational-theory", title: "Computational Theory: Language Principle & Finite Automata Theory", issuer: "Infosys Springboard", group: "Infosys Springboard", date: "Aug 2025" },
  { id: "springboard-oop-python", title: "Object Oriented Programming using Python", issuer: "Infosys Springboard", group: "Infosys Springboard", date: "Mar 2024" },
  { id: "springboard-python", title: "Introduction to Python", issuer: "Infosys Springboard", group: "Infosys Springboard", date: "Jan 2024" },
  { id: "springboard-stock-market", title: "Indian Stock Markets – An Overview", issuer: "Infosys Springboard", group: "Infosys Springboard", date: "Oct 2023" },

  { id: "iamneo-dsa", title: "Data Structures and Algorithm", issuer: "iamneo · LPU", group: "University & NPTEL", date: "Dec 2024", note: "72-hour course" },
  { id: "iamneo-oop", title: "Object Oriented Programming", issuer: "iamneo · LPU", group: "University & NPTEL", date: "Dec 2024", note: "72-hour course" },
  { id: "neocolab-java", title: "Java Programming", issuer: "NeoColab", group: "University & NPTEL" },
  { id: "hackathon-march-2024", title: "Hackathon – Certificate of Participation", issuer: "Hackathon", group: "Training & Events", date: "Mar 2024", note: "8–10 March 2024" },
];
