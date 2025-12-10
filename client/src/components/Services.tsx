import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Film, Clapperboard, Rocket, Building2, Camera, Palette } from "lucide-react";
import { Card } from "@/components/ui/card";
import { services } from "@/lib/data";

const iconMap: Record<string, typeof Film> = {
  Film,
  Clapperboard,
  Rocket,
  Building2,
  Camera,
  Palette,
};

export function Services() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-meta uppercase tracking-widest text-primary mb-4 block">
            What We Do
          </span>
          <h2 className="text-section mb-6" data-testid="text-services-title">
            Signature Services
          </h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            From initial concept to final delivery, we offer comprehensive production
            services that bring your vision to life with cinematic excellence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Film;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card
                  className="group p-6 h-full bg-card/50 backdrop-blur-sm border-border/50 hover-elevate transition-all duration-400"
                  data-testid={`card-service-${service.id}`}
                >
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
