import Layout from "@/components/Layout";
import { Mail, Linkedin, Instagram } from "lucide-react";

const AboutPage = () => {
  return (
    <Layout>
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-accent mb-4 opacity-0 animate-fade-in">
                About Me
              </p>
              <h1 className="font-display text-5xl lg:text-6xl font-semibold text-foreground mb-8 opacity-0 animate-fade-in" style={{ animationDelay: "100ms" }}>
                Storyteller.
                <br />
                <span className="italic font-normal">Strategist. Builder.</span>
              </h1>

              <div className="space-y-6 text-lg text-muted-foreground opacity-0 animate-fade-in" style={{ animationDelay: "200ms" }}>
                <p>
                  I run social and digital marketing for four brands at Adamit Productions —
                  60,000+ followers, 200,000+ views a month — and spent Summer 2025 at Roc Nation,
                  where I pitched a cross-brand campaign for Paper Planes and rebuilt the client
                  database and reminder system the digital media team runs on. I'm currently a
                  junior at Brandeis University, pursuing a dual BA in Business (Marketing)
                  and Film, Television & Interactive Media.
                </p>
                <p>
                  What connects that work is the same instinct in both directions: I build the
                  story and the system behind it. A branding guide is only as good as the
                  reporting process that keeps it consistent; a campaign pitch is only as good
                  as the database that makes sure the right person acts on it. I approach
                  marketing with that balance of creativity and structure.
                </p>
                <p>
                  I'm especially interested in roles that combine brand storytelling,
                  social strategy, and entertainment marketing — ideally somewhere fast-paced
                  and collaborative, where I can help a team connect with its audience and
                  build the systems that make that connection repeatable.
                </p>
              </div>

              <div className="mt-8 p-6 bg-accent/10 border border-accent/30 rounded-lg opacity-0 animate-fade-in" style={{ animationDelay: "250ms" }}>
                <p className="text-accent font-medium text-center">
                  🎯 Actively seeking a Summer 2027 internship in film &amp; TV production, development, or entertainment marketing
                </p>
              </div>

              <div className="mt-12 flex items-center gap-6 opacity-0 animate-fade-in" style={{ animationDelay: "300ms" }}>
                <a
                  href="mailto:arfuller18@gmail.com"
                  className="flex items-center gap-2 text-foreground hover:text-accent transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>Email</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/allison-fuller-031075280/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-foreground hover:text-accent transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <div className="relative opacity-0 animate-fade-in" style={{ animationDelay: "200ms" }}>
              <div className="aspect-[3/4] bg-card rounded-lg overflow-hidden">
                <img
                  src="/headshot-portrait.jpg"
                  alt="Allison Fuller"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/10 rounded-lg" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/5 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl font-semibold text-foreground mb-4 text-center">
            Skills & Expertise
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Brandeis University | Dual BA in Business (Marketing) & Film/TV/Media | GPA: 3.9<br />
            Presidential Scholar | Dean's List 2024-2025
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Digital Marketing",
                skills: ["Social Media Strategy", "Brand Strategy", "Campaign Development", "SEO & Content Marketing", "Email Marketing", "A/B Testing", "Trend Analysis"],
              },
              {
                title: "Technical Tools",
                skills: ["Metricool", "Manychat", "Google Ads", "Mailchimp", "WordPress", "Click Up", "Microsoft Suite"],
              },
              {
                title: "Content & Production",
                skills: ["Adobe Premiere Pro", "CapCut", "Canva", "Video Editing", "Copywriting", "Content Creation", "Client Outreach"],
              },
            ].map((category, index) => (
              <div
                key={category.title}
                className="p-8 bg-background rounded-lg opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="font-display text-xl font-semibold text-foreground mb-6">
                  {category.title}
                </h3>
                <ul className="space-y-3">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-muted-foreground flex items-center gap-3"
                    >
                      <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
