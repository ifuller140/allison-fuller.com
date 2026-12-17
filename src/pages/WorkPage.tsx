import { useState } from "react";
import Layout from "@/components/Layout";
import ProjectGrid from "@/components/ProjectGrid";
import { getWorkProjects, getMoreWork, tags, Tag } from "@/lib/data";
import { cn } from "@/lib/utils";

const WorkPage = () => {
  const [activeTag, setActiveTag] = useState<Tag | "All">("All");
  const workProjects = getWorkProjects();
  const filteredProjects =
    activeTag === "All" ? workProjects : workProjects.filter((p) => p.tags.includes(activeTag));
  const moreWork = getMoreWork().filter((p) => activeTag === "All" || p.tags.includes(activeTag));

  return (
    <Layout>
      <section className="pt-32 pb-8">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-accent mb-4 opacity-0 animate-fade-in">
              Selected Work
            </p>
            <h1 className="font-display text-5xl lg:text-6xl font-semibold text-foreground mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "100ms" }}>
              Storytelling & Systems
            </h1>
            <p className="text-lg text-muted-foreground opacity-0 animate-fade-in" style={{ animationDelay: "200ms" }}>
              Campaign strategy, content production, and the systems work underneath both —
              filter by discipline to see how each piece fits together.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mt-10 opacity-0 animate-fade-in" style={{ animationDelay: "250ms" }}>
            {(["All", ...tags] as const).map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-medium tracking-wide uppercase transition-colors duration-300 border",
                  activeTag === tag
                    ? "bg-foreground text-background border-foreground"
                    : "bg-transparent text-muted-foreground border-border hover:border-accent hover:text-accent"
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      <ProjectGrid projects={filteredProjects} title="" />

      {moreWork.length > 0 && (
        <div className="-mt-16">
          <ProjectGrid
            projects={moreWork}
            title="More Work"
            subtitle="Class case studies and programs."
          />
        </div>
      )}
    </Layout>
  );
};

export default WorkPage;
