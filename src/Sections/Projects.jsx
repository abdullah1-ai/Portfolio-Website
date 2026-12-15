import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-scroll";
import Button from "../Components/Button";
import { BlurFade } from "@/components/ui/blur-fade";

const Projects = () => {
  // Live Shopify client projects ka data
  // Image paths (/project1.png etc.) ko public folder mein apni store screenshots se replace kar lena
  const projects = [
    {
      category: "Shopify Plus • Multi-Store Ecosystem",
      title: "HairMax",
      subtitle: "Hair Health & Wellness D2C, USA (4 Live Sites)",
      domain: "hairmax.com",
      description:
        "Led full-cycle Shopify development and zero-downtime deployments for 2+ years across HairMax’s 4-site ecosystem—hairmax.com, hairmaxdirect.com, myhairmax.com, and centerforhairhealth.org.",
      highlights: [
        "Built scalable Online Store 2.0 templates, custom sections, and conversion-focused storefront features",
        "Configured GA4, GTM, Shopify Custom Pixels, Klaviyo, and GMC for accurate paid attribution",
        "Audited Liquid templates and JS assets to improve Core Web Vitals and mobile checkout funnels",
      ],
      tags: ["Shopify Plus", "Online Store 2.0", "GA4 & Custom Pixels", "CRO"],
      image: "/hairmax.png",
      link: "https://hairmax.com",
    },
    {
      category: "Shopify Storefront • 1.5-Year Retention",
      title: "Printfresh",
      subtitle: "Lifestyle & Sleepwear Brand, USA",
      domain: "printfresh.com",
      description:
        "Served as a core Shopify developer over an 18-month engagement, empowering the brand’s marketing and design teams with flexible, reusable storefront components.",
      highlights: [
        "Engineered reusable Online Store 2.0 sections and seasonal campaign templates",
        "Translated Figma designs into pixel-perfect, mobile-first Liquid and ES6+ components",
        "Maintained clean theme architecture with ongoing feature rollouts and bug fixes",
      ],
      tags: ["Shopify Liquid", "Online Store 2.0", "JSON Templates", "Mobile-First UI"],
      image: "/printfresh.png",
      link: "https://printfresh.com",
    },
    {
      category: "Shopify OS 2.0 • Custom Landing Pages",
      title: "Nextrition Pet",
      subtitle: "Pet Nutrition D2C, USA",
      domain: "nextritionpet.com",
      description:
        "Built high-converting custom landing pages and modular Liquid sections designed so the marketing team can launch and iterate on campaigns independently.",
      highlights: [
        "Developed dynamic JSON templates with flexible Shopify theme editor settings",
        "Focused on fast page loads and clean responsive layouts across mobile and desktop",
        "Integrated third-party e-commerce apps seamlessly without bloating theme speed",
      ],
      tags: ["Online Store 2.0", "Custom Landing Pages", "Liquid", "Performance"],
      image: "/nextrition.png",
      link: "https://nextritionpet.com",
    },
    {
      category: "Shopify Storefront • Health & Wellness",
      title: "Jona Health",
      subtitle: "Microbiome & Health Tech D2C, USA",
      domain: "jona.health",
      description:
        "Engineered conversion-focused storefront templates and modular Liquid components tailored for a modern health-tech D2C brand.",
      highlights: [
        "Converted Figma prototypes into crisp, responsive HTML5, CSS3, and Liquid sections",
        "Built dynamic JSON templates to simplify ongoing content and campaign updates",
        "Partnered directly with designers and PMs to ship iterations on tight timelines",
      ],
      tags: ["Shopify Liquid", "JSON Schemas", "JavaScript (ES6+)", "Responsive UI"],
      image: "/jona.png",
      link: "https://jona.health",
    },
    {
      category: "Shopify Engineering • Ongoing Support",
      title: "Venta Super",
      subtitle: "E-Commerce Storefront, International",
      domain: "ventasuper.com",
      description:
        "Delivered custom theme enhancements, checkout reliability improvements, and continuous technical maintenance across desktop and mobile viewports.",
      highlights: [
        "Implemented custom storefront upgrades and resolved cross-device UI issues",
        "Improved checkout stability and storefront responsiveness for higher conversion",
        "Supported tracking, product feeds, and third-party app integrations",
      ],
      tags: ["Shopify Theme", "Checkout Optimization", "GMC & Tracking", "Maintenance"],
      image: "/ventasuper.png",
      link: "https://ventasuper.com",
    },
  ];

  return (
    <section id="projects" className="relative overflow-hidden py-20">
      {/* Background Glow Effects */}
      <div className="pointer-events-none absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="py-10">
          {/* Header */}
          <BlurFade inView direction="up" duration={0.5} delay={0.05}>
            <h2 className="text-2xl uppercase font-medium tracking-wide text-primary pb-6 text-center">
              Featured Work
            </h2>
          </BlurFade>

          <BlurFade inView direction="up" duration={0.5} delay={0.12}>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight text-secondary-foreground text-center mb-2">
              Live Shopify stores
              <span className="font-serif italic font-normal text-white">
                {" "}
                built to convert.
              </span>
            </h2>
          </BlurFade>

          <BlurFade inView direction="up" duration={0.5} delay={0.2}>
            <p className="text-muted-foreground text-sm md:text-xl text-center max-w-2xl mx-auto">
              Selected US & international D2C brands engineered with Online Store
              2.0, custom Liquid architecture, and performance-first UX.
            </p>
          </BlurFade>

          {/* Alternating Projects List (Video Layout) */}
          <div className="flex flex-col gap-20 lg:gap-28 pt-16 pb-8">
            {projects.map((item, index) => {
              // Har 2nd project par image aur text ki side swap hogi
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.title}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center"
                >
                  {/* ===== BROWSER MOCKUP IMAGE SIDE ===== */}
                  <BlurFade
                    inView
                    direction="up"
                    duration={0.5}
                    delay={0.05}
                    className={isEven ? "lg:order-1" : "lg:order-2"}
                  >
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="block glass rounded-2xl overflow-hidden border border-white/10 hover:border-primary/40 transition-all duration-500"
                    >
                      {/* Top Browser Bar (3 dots + domain) */}
                      <div className="flex items-center gap-3 px-4 py-3 bg-white/5 border-b border-white/10">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                        </div>
                        <span className="text-xs text-muted-foreground tracking-wide truncate">
                          {item.domain}
                        </span>
                      </div>

                      {/* Website Screenshot */}
                      <div className="overflow-hidden aspect-[16/10]">
                        <img
                          className="block w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                          src={item.image}
                          alt={item.title}
                        />
                      </div>
                    </a>
                  </BlurFade>

                  {/* ===== PROJECT DETAILS SIDE ===== */}
                  <BlurFade
                    inView
                    direction="up"
                    duration={0.5}
                    delay={0.15}
                    className={isEven ? "lg:order-2" : "lg:order-1"}
                  >
                    {/* Eyebrow Category */}
                    <p className="text-sm font-medium text-primary">
                      {item.category}
                    </p>

                    {/* Project Title */}
                    <h3 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
                      {item.title}
                    </h3>

                    {/* Niche / Location Subtitle */}
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.subtitle}
                    </p>

                    {/* Short Summary */}
                    <p className="text-base text-foreground/90 mt-5 leading-relaxed">
                      {item.description}
                    </p>

                    {/* 3 Dash Bullet Highlights */}
                    <ul className="space-y-2 mt-5 text-sm md:text-base text-muted-foreground">
                      {item.highlights.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-primary/80 shrink-0">—</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech / Scope Line with Middle Dots */}
                    <p className="text-xs md:text-sm text-muted-foreground/80 mt-6">
                      {item.tags.join("  ·  ")}
                    </p>

                    {/* Visit Site Button */}
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-lg glass border border-white/15 text-sm font-medium text-foreground hover:border-primary/60 hover:text-primary transition-all duration-300"
                    >
                      Visit site
                      <ArrowUpRight size="1rem" />
                    </a>
                  </BlurFade>
                </div>
              );
            })}
          </div>

          {/* View More Projects CTA -> Scrolls to 8-Store Directory */}
          <BlurFade inView direction="up" duration={0.5} delay={0.1}>
            <div className="mt-8 flex justify-center">
              <Link
                to="store-directory"
                smooth={true}
                duration={600}
                offset={-100}
              >
                <Button
                  type="button"
                  className="group inline-flex items-center gap-2.5"
                >
                  <span>View More Projects</span>
                  <ArrowDown
                    size="1.1rem"
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                </Button>
              </Link>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
};

export default Projects;