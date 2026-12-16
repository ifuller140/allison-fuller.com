import Layout from "@/components/Layout";
import { Download } from "lucide-react";

// To update the resume: replace public/resume.pdf and public/resume.jpg
// (the .jpg is a picture of page 1 of the PDF).
const ResumePage = () => {
  return (
    <Layout>
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 opacity-0 animate-fade-in">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-accent mb-4">
                Resume
              </p>
              <h1 className="font-display text-5xl lg:text-6xl font-semibold text-foreground">
                Experience at a Glance
              </h1>
            </div>
            <a
              href="/resume.pdf"
              download="Allison Fuller Resume.pdf"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-foreground text-background text-sm font-medium tracking-wide uppercase rounded-full hover:bg-accent transition-colors duration-300 self-start sm:self-auto"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </a>
          </div>

          <div
            className="max-w-4xl mx-auto bg-white rounded-lg shadow-2xl border border-border overflow-hidden opacity-0 animate-fade-in"
            style={{ animationDelay: "150ms" }}
          >
            <img
              src="/resume.jpg"
              alt="Allison Fuller's resume"
              className="w-full h-auto block"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ResumePage;
