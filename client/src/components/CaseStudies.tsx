import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Quote, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { caseStudies } from "@/lib/data";

export function CaseStudies() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeStudy, setActiveStudy] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const currentStudy = caseStudies[activeStudy];

  const nextStudy = () => {
    setActiveStudy((prev) => (prev + 1) % caseStudies.length);
  };

  const prevStudy = () => {
    setActiveStudy((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
  };

  return (
    <section
      id="case-studies"
      ref={ref}
      className="py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-meta uppercase tracking-widest text-primary mb-4 block">
            Deep Dives
          </span>
          <h2 className="text-section mb-6" data-testid="text-case-studies-title">
            Case Studies
          </h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Go behind the scenes of our most impactful projects. Explore the strategy,
            execution, and results that define our approach.
          </p>
        </motion.div>

        <div className="flex items-center justify-center gap-4 mb-8">
          <Button
            variant="outline"
            size="icon"
            onClick={prevStudy}
            data-testid="button-prev-study"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div className="flex gap-2">
            {caseStudies.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveStudy(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === activeStudy
                    ? "bg-primary w-6"
                    : "bg-muted hover:bg-muted-foreground/50"
                }`}
                data-testid={`button-study-indicator-${index}`}
              />
            ))}
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={nextStudy}
            data-testid="button-next-study"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        <motion.div
          key={currentStudy.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12"
        >
          <div className="lg:col-span-3 relative">
            <motion.div
              style={{ y: backgroundY }}
              className="relative aspect-video rounded-md overflow-hidden"
            >
              <img
                src={currentStudy.heroImage}
                alt={currentStudy.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </motion.div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {currentStudy.behindTheScenes.map((image, index) => (
                <div
                  key={index}
                  className="aspect-video rounded-md overflow-hidden bg-muted"
                >
                  <img
                    src={image}
                    alt={`Behind the scenes ${index + 1}`}
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="secondary">{currentStudy.category}</Badge>
              </div>
              <h3
                className="text-subhead mb-2"
                data-testid={`text-study-title-${currentStudy.id}`}
              >
                {currentStudy.title}
              </h3>
              <p className="text-muted-foreground">{currentStudy.client}</p>
            </div>

            <Card className="p-5 bg-card/50 border-border/50">
              <h4 className="text-sm font-semibold uppercase tracking-wide text-primary mb-3">
                Concept
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {currentStudy.concept}
              </p>
            </Card>

            <Card className="p-5 bg-card/50 border-border/50">
              <h4 className="text-sm font-semibold uppercase tracking-wide text-primary mb-3">
                Storyboard
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {currentStudy.storyboard}
              </p>
            </Card>

            <Card className="p-5 bg-card/50 border-border/50">
              <h4 className="text-sm font-semibold uppercase tracking-wide text-primary mb-3">
                Execution
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {currentStudy.execution}
              </p>
            </Card>

            <Card className="p-5 bg-card/50 border-border/50">
              <h4 className="text-sm font-semibold uppercase tracking-wide text-primary mb-3">
                Outcomes
              </h4>
              <ul className="space-y-2">
                {currentStudy.outcomes.map((outcome, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </Card>

            {currentStudy.testimonial && (
              <Card className="p-5 bg-primary/5 border-primary/20">
                <Quote className="w-6 h-6 text-primary mb-3" />
                <p className="text-sm italic leading-relaxed mb-4">
                  "{currentStudy.testimonial.quote}"
                </p>
                <div>
                  <p className="text-sm font-medium">{currentStudy.testimonial.author}</p>
                  <p className="text-xs text-muted-foreground">
                    {currentStudy.testimonial.role}
                  </p>
                </div>
              </Card>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
