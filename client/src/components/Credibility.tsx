import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Quote } from "lucide-react";
import {
  SiApple,
  SiGoogle,
  SiNike,
  SiMercedes,
  SiSony,
  SiNetflix,
  SiSpotify,
  SiAirbnb,
  SiAdobe,
  SiSamsung,
} from "react-icons/si";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { awards, testimonials } from "@/lib/data";

const brandIcons: Record<string, typeof SiApple> = {
  Apple: SiApple,
  Google: SiGoogle,
  Nike: SiNike,
  Mercedes: SiMercedes,
  Sony: SiSony,
  Netflix: SiNetflix,
  Spotify: SiSpotify,
  Airbnb: SiAirbnb,
  Adobe: SiAdobe,
  Samsung: SiSamsung,
};

export function Credibility() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 lg:py-32 bg-card/30"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-meta uppercase tracking-widest text-primary mb-4 block">
            Recognition
          </span>
          <h2 className="text-section" data-testid="text-credibility-title">
            Trusted by Industry Leaders
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-20 relative overflow-hidden"
        >
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <div className="flex animate-marquee">
            {[...awards, ...awards].map((award, index) => (
              <div
                key={`${award.id}-${index}`}
                className="flex items-center gap-3 px-8 py-4 border-r border-border/30 whitespace-nowrap"
              >
                <Trophy className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">{award.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {award.category} • {award.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-20"
        >
          <h3 className="text-center text-sm uppercase tracking-widest text-muted-foreground mb-10">
            Brands We've Worked With
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 lg:gap-12">
            {Object.entries(brandIcons).map(([name, Icon], index) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                className="flex items-center justify-center group"
                data-testid={`logo-client-${name.toLowerCase()}`}
              >
                <Icon className="w-10 h-10 text-muted-foreground/50 group-hover:text-foreground transition-colors duration-300" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-center text-sm uppercase tracking-widest text-muted-foreground mb-10">
            What Our Clients Say
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              >
                <Card
                  className="p-6 h-full bg-card/50 border-border/50"
                  data-testid={`card-testimonial-${testimonial.id}`}
                >
                  <Quote className="w-8 h-8 text-primary/30 mb-4" />
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={testimonial.image} alt={testimonial.author} />
                      <AvatarFallback>
                        {testimonial.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{testimonial.author}</p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
