import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { getProjectById, getWorkProjects } from "@/lib/data";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-2xl font-semibold text-foreground mb-4">{children}</h2>
);

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item} className="flex gap-3 text-lg text-muted-foreground leading-relaxed">
        <span className="mt-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = getProjectById(id || "");

  if (!project) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-center">
            <h1 className="font-display text-4xl font-semibold text-foreground mb-4">
              Project Not Found
            </h1>
            <Link to="/" className="text-accent hover:underline">
              Return Home
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  // Previous / next only step through the main case studies
  const workProjects = getWorkProjects();
  const currentIndex = workProjects.findIndex((p) => p.id === id);
  const prevProject = currentIndex > 0 ? workProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < workProjects.length - 1 ? workProjects[currentIndex + 1] : null;

  const hasCaseStudy = !!(project.challenge || project.whatIDid?.length || project.results?.length);
  const showSlides = project.images.length > 1;

  return (
    <Layout>
      <article className="pt-32 pb-20">
        <div className="container mx-auto px-6 lg:px-12">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors mb-8 opacity-0 animate-fade-in"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm uppercase tracking-widest">Back to Work</span>
          </Link>

          <div className="max-w-4xl">
            <p
              className="text-sm font-medium uppercase tracking-[0.3em] text-accent mb-4 opacity-0 animate-fade-in"
              style={{ animationDelay: "100ms" }}
            >
              {project.date} — {project.tags.join(" · ")}
            </p>
            <h1
              className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 opacity-0 animate-fade-in"
              style={{ animationDelay: "150ms" }}
            >
              {project.title}
            </h1>
            <p className="text-xl text-muted-foreground opacity-0 animate-fade-in" style={{ animationDelay: "200ms" }}>
              {project.description}
            </p>
          </div>
        </div>

        {/* Media: video first (if any), then slides / stills */}
        <div className="container mx-auto px-6 lg:px-12 mt-16 space-y-10 opacity-0 animate-fade-in" style={{ animationDelay: "250ms" }}>
          {project.videoUrl && (
            <div className="max-w-5xl mx-auto aspect-video w-full bg-black rounded-lg overflow-hidden shadow-2xl">
              <iframe
                src={project.videoUrl}
                title={project.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}

          {showSlides ? (
            <Carousel className="w-full max-w-5xl mx-auto" opts={{ loop: true }}>
              <CarouselContent>
                {project.images.map((image, index) => (
                  <CarouselItem key={image}>
                    <div className="aspect-video bg-card rounded-lg overflow-hidden shadow-xl">
                      <img
                        src={image}
                        alt={`${project.title}, image ${index + 1} of ${project.images.length}`}
                        className="w-full h-full object-contain bg-black/5"
                        loading={index === 0 ? "eager" : "lazy"}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-2 md:-left-12" />
              <CarouselNext className="right-2 md:-right-12" />
            </Carousel>
          ) : (
            project.images[0] &&
            !project.videoUrl && (
              <div className="max-w-5xl mx-auto aspect-video bg-card overflow-hidden rounded-lg shadow-xl">
                <img src={project.images[0]} alt={project.title} className="w-full h-full object-cover" />
              </div>
            )
          )}
        </div>

        <div className="container mx-auto px-6 lg:px-12 mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-12 opacity-0 animate-fade-in" style={{ animationDelay: "300ms" }}>
              {hasCaseStudy ? (
                <>
                  {project.challenge && (
                    <section>
                      <SectionHeading>The Challenge</SectionHeading>
                      <p className="text-lg text-muted-foreground leading-relaxed">{project.challenge}</p>
                    </section>
                  )}
                  {project.whatIDid && project.whatIDid.length > 0 && (
                    <section>
                      <SectionHeading>What I Did</SectionHeading>
                      <BulletList items={project.whatIDid} />
                      {project.whatIDid2 && (
                        <div className="mt-8">
                          <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                            {project.whatIDid2.heading}
                          </h3>
                          <BulletList items={project.whatIDid2.items} />
                        </div>
                      )}
                    </section>
                  )}
                  {project.results && project.results.length > 0 && (
                    <section>
                      <SectionHeading>The Result</SectionHeading>
                      {project.results.length === 1 ? (
                        <p className="text-lg text-muted-foreground leading-relaxed">{project.results[0]}</p>
                      ) : (
                        <BulletList items={project.results} />
                      )}
                    </section>
                  )}
                </>
              ) : (
                <section>
                  <SectionHeading>About the Project</SectionHeading>
                  <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {project.fullDescription || project.description}
                  </p>
                </section>
              )}
            </div>

            <aside className="space-y-8 opacity-0 animate-fade-in" style={{ animationDelay: "350ms" }}>
              <div>
                <h3 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-2">Role</h3>
                <p className="text-foreground">{project.role}</p>
              </div>

              {project.client && (
                <div>
                  <h3 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-2">
                    Organization
                  </h3>
                  <p className="text-foreground">{project.client}</p>
                </div>
              )}

              {project.credits && project.credits.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-2">
                    Credits
                  </h3>
                  <ul className="space-y-1">
                    {project.credits.map((credit) => (
                      <li key={credit} className="text-foreground">
                        {credit}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.tools.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-2">
                    Skills & Tools
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span key={tool} className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>

        {(prevProject || nextProject) && (
          <div className="container mx-auto px-6 lg:px-12 mt-20 pt-20 border-t border-border">
            <div className="flex justify-between items-center gap-6">
              {prevProject ? (
                <Link
                  to={`/project/${prevProject.id}`}
                  className="group flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 flex-shrink-0 group-hover:-translate-x-1 transition-transform" />
                  <div>
                    <p className="text-xs uppercase tracking-widest mb-1">Previous</p>
                    <p className="font-display text-lg text-foreground">{prevProject.title}</p>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextProject ? (
                <Link
                  to={`/project/${nextProject.id}`}
                  className="group flex items-center gap-4 text-right text-muted-foreground hover:text-foreground transition-colors"
                >
                  <div>
                    <p className="text-xs uppercase tracking-widest mb-1">Next</p>
                    <p className="font-display text-lg text-foreground">{nextProject.title}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>
        )}
      </article>
    </Layout>
  );
};

export default ProjectDetail;
