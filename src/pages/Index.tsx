import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import { getWorkProjects, projects } from "@/lib/data";

const capabilities = [
  {
    title: "Entertainment & Brand",
    description: "Cross-brand campaign strategy and content for entertainment-industry clients, from concept to presentation.",
  },
  {
    title: "Content & Social Systems",
    description: "Multi-brand social strategy, branding guides, and the reporting cadence that keeps them consistent.",
  },
  {
    title: "Systems & Product",
    description: "The databases, automations, and processes that make the creative work repeatable.",
  },
];

const Index = () => {
  const featuredProjects = getWorkProjects();
  const experienceItems = [...projects].sort((a, b) => a.tier - b.tier);

  return (
    <Layout>
      <Hero />

      <div id="work">
        <ProjectGrid
          projects={featuredProjects}
          title="Selected Work"
          subtitle="Campaign strategy and content work, and the systems built to run it."
        />
      </div>

      <section className="py-20 lg:py-32 bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-foreground mb-6">
              Storyteller.
              <br />
              <span className="italic font-normal">Strategist. Builder.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              I'm a junior at Brandeis University studying Business and Film, and I'm
              actively seeking a Summer 2027 internship in film &amp; TV production, development,
              or entertainment marketing.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Whether it's pitching a cross-brand campaign or rebuilding the database behind it,
              I move between storytelling and the systems that support it.
            </p>
            <a
              href="/contact"
              className="inline-flex px-8 py-4 bg-foreground text-background text-sm font-medium tracking-wide uppercase rounded-full hover:bg-accent transition-colors duration-300"
            >
              Let's Connect
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {capabilities.map((capability) => (
              <div key={capability.title} className="p-8 bg-background rounded-lg">
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {capability.title}
                </h3>
                <p className="text-muted-foreground">{capability.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <h2 className="font-display text-3xl font-semibold text-foreground mb-10">
            Experience
          </h2>
          <div className="divide-y divide-border border-t border-b border-border">
            {experienceItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-5"
              >
                <div>
                  <p className="font-display text-lg text-foreground">
                    {item.client || item.title}
                  </p>
                  <p className="text-sm text-muted-foreground">{item.role}</p>
                </div>
                <p className="text-sm text-muted-foreground uppercase tracking-widest">
                  {item.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
