import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";

export function FeaturedWork() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const scrollToCaseStudies = () => {
    const element = document.querySelector("#case-studies");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="work"
      ref={ref}
      className="py-24 lg:py-32 bg-card/30"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-meta uppercase tracking-widest text-primary mb-4 block">
              Portfolio
            </span>
            <h2 className="text-section" data-testid="text-work-title">
              Featured Work
            </h2>
          </div>
          <p className="text-body-lg text-muted-foreground max-w-lg">
            A selection of our most impactful projects, crafted for brands that
            believe in the power of visual storytelling.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              data-testid={`card-project-${project.id}`}
            >
              <div className="relative aspect-video rounded-md overflow-hidden bg-muted">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                    hoveredProject === project.id
                      ? "scale-105 blur-0"
                      : "scale-100 blur-[1px]"
                  }`}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent transition-opacity duration-300 ${
                    hoveredProject === project.id ? "opacity-80" : "opacity-60"
                  }`}
                />

                <div
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                    hoveredProject === project.id
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                >
                  <motion.div
                    initial={false}
                    animate={{
                      scale: hoveredProject === project.id ? 1 : 0.8,
                    }}
                    className="w-16 h-16 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center"
                  >
                    <Play className="w-6 h-6 text-primary-foreground fill-current ml-1" />
                  </motion.div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Badge
                      variant="secondary"
                      className="bg-background/80 backdrop-blur-sm text-xs"
                    >
                      {project.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-1">{project.title}</h3>
                  <p className="text-sm text-muted-foreground">{project.client}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex justify-center mt-12"
        >
          <Button
            variant="outline"
            size="lg"
            onClick={scrollToCaseStudies}
            className="group"
            data-testid="button-view-case-studies"
          >
            Explore Case Studies
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
