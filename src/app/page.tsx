import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Achievements } from "@/components/achievements";
import { Certificates, type CertificateItem } from "@/components/certificates";
import { Education } from "@/components/education";
import { Resume } from "@/components/resume";
import { Games } from "@/components/games";
import { Contact } from "@/components/contact";
import { Footer, FloatingActions } from "@/components/footer";
import { certificates } from "@/data/certificates";
import { projects } from "@/data/projects";
import { publicFile } from "@/lib/files";
import { site } from "@/config/site";
import { siteUrl } from "@/lib/site-url";

export const revalidate = 3600;

export default function Home() {
  const certs: CertificateItem[] = certificates.map((c) => ({
    ...c,
    file: publicFile(`/certificates/${c.id}.pdf`),
    image: publicFile(...["webp", "png", "jpg", "jpeg"].map((e) => `/certificates/${c.id}.${e}`)),
  }));
  const photo = publicFile("/profile.webp", "/profile.jpg", "/profile.jpeg", "/profile.png");
  const emailReady = Boolean(process.env.RESEND_API_KEY);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: siteUrl,
    jobTitle: "Software Developer",
    alumniOf: "Lovely Professional University",
    sameAs: [site.links.github, site.links.linkedin, site.links.leetcode, site.links.hackerrank],
  };

  return (
    <>
      <div className="splash" aria-hidden="true">
        <span className="font-display text-4xl font-bold gradient-text">PRV</span>
        <span className="loadbar" />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#main" className="btn btn-primary fixed left-4 top-4 z-[60] -translate-y-32 focus:translate-y-0">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero photo={photo} stats={[["200+", "DSA problems solved"], [String(projects.length), "Featured projects"], [String(certificates.length), "Certificates"]]} />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Achievements />
        <Certificates items={certs} />
        <Education />
        <Resume />
        <Games />
        <Contact emailReady={emailReady} />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
