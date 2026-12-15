import { BlurFade } from "@/components/ui/blur-fade";

const experiences = [
  {
    period: "Jan 2025 — Present",
    role: "Senior Shopify Theme Developer",
    company: "Digital Brains",
    description:
      "Spearheading full-cycle Shopify development, feature rollouts, and zero-downtime deployments across HairMax’s 4-site ecosystem and Venta Super. Act as primary technical lead translating business goals into scalable Online Store 2.0 solutions, optimizing Core Web Vitals and conversion funnels, and managing analytics and attribution pipelines across GA4, GTM, Shopify Custom Pixels, GMC, and Klaviyo.",
    technologies: [
      "Shopify Plus",
      "Online Store 2.0",
      "Liquid",
      "JavaScript (ES6+)",
      "GA4 & GTM",
      "Custom Pixels",
      "Klaviyo",
      "GMC",
    ],
    current: true,
  },
  {
    period: "Aug 2022 — Nov 2024",
    role: "Shopify Theme Developer",
    company: "Intangible Solutions",
    description:
      "Served as a core Shopify developer for Printfresh over an 18-month engagement, building reusable Online Store 2.0 sections, seasonal campaign templates, and custom storefront features. Engineered high-converting landing pages and dynamic JSON templates for Nextrition Pet and Jona Health, translating Figma designs into pixel-perfect, mobile-first storefronts alongside cross-functional agency teams.",
    technologies: [
      "Shopify Liquid",
      "Online Store 2.0",
      "JSON Templates",
      "HTML5 & CSS3",
      "JavaScript (ES6+)",
      "jQuery",
      "Third-Party Apps",
    ],
    current: false,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/4 w-96
       h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Heading Section */}
        <div className="flex items-center justify-center pt-6">
          <div className="max-w-4xl mb-16 text-center relative">
            <BlurFade inView direction="up" duration={0.5} delay={0.05}>
              <span className="text-secondary-foreground text-2xl font-medium tracking-wider uppercase">
                Experience
              </span>
            </BlurFade>

            <BlurFade inView direction="up" duration={0.5} delay={0.12}>
              <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
                Scaling D2C brands{" "}
                <span className="font-serif italic font-normal text-white">
                  with reliable Shopify engineering.
                </span>
              </h2>
            </BlurFade>

            <BlurFade inView direction="up" duration={0.5} delay={0.2}>
              <p className="text-muted-foreground text-sm md:text-xl">
                4+ years of Online Store 2.0 architecture, technical leadership,
                and long-term storefront growth for international e-commerce
                brands.
              </p>
            </BlurFade>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative top-5 grid md:grid-cols-2 gap-8"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-foreground animate-ping opacity-75" />
                  )}
                </div>

                {/* Content */}
                <BlurFade
                  inView
                  direction="up"
                  duration={0.5}
                  delay={0.1}
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}
                  >
                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mt-4">
                      {exp.description}
                    </p>
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        idx % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </BlurFade>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;