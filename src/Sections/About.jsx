import { Code2, Layers, BarChart3, Users, Award } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";

const About = () => {
  // Right side ke 4 highlight cards ka data
  const highlights = [
    {
      icon: Layers,
      title: "Shopify OS 2.0 Architecture",
      description:
        "Building custom themes, modular Liquid sections, and dynamic JSON templates that scale easily.",
    },
    {
      icon: Code2,
      title: "High-Converting Storefronts",
      description:
        "Crafting fast, mobile-first landing pages and smooth checkout flows focused on Core Web Vitals and CRO.",
    },
    {
      icon: BarChart3,
      title: "Tracking & Integrations",
      description:
        "Setting up GA4, GTM, Shopify Custom Pixels, Klaviyo, Recharge, and GMC for accurate attribution.",
    },
    {
      icon: Users,
      title: "Long-Term Brand Leadership",
      description:
        "4+ years of hands-on delivery, including leading HairMax's 4-site ecosystem and supporting Printfresh.",
    },
  ];

  // Screenshot wale style ki 3-row skills list ka data
  const techStack = [
    {
      label: "Shopify",
      items:
        "Shopify, Shopify Plus, Online Store 2.0, Custom Themes, JSON Templates & Schemas, AJAX Cart API, Section Rendering API, Metafields & Metaobjects, Shopify CLI",
    },
    {
      label: "Code",
      items:
        "Shopify Liquid, HTML5, CSS3, JavaScript (ES6+), React.js, jQuery, Mobile-First UI, Git & GitHub",
    },
    {
      label: "Tracking & speed",
      items:
        "GA4, Google Tag Manager (GTM), Shopify Custom Pixels, Klaviyo, Recharge Subscriptions, Google Merchant Center (GMC), Core Web Vitals, CRO, Technical SEO",
    },
  ];

  return (
    <section id="about" className="my-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* ================= LEFT CONTENT ================= */}
          <div>
            {/* Section Title */}
            <BlurFade inView direction="up" duration={0.5} delay={0.05}>
              <h1 className="text-2xl uppercase font-medium tracking-wide text-primary/90 pb-6">
                About me
              </h1>
            </BlurFade>

            {/* Main Headline */}
            <BlurFade inView direction="up" duration={0.5} delay={0.12}>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight text-secondary-foreground">
                IT degree,{" "}
                <span className="font-serif italic font-normal text-white">
                  e-commerce mindset.
                </span>
              </h2>
            </BlurFade>

            {/* Intro Paragraphs (Screenshot Style) */}
            <BlurFade inView direction="up" duration={0.5} delay={0.2}>
              <div className="flex flex-col gap-4 text-base md:text-lg text-muted-foreground mt-5">
                <p className="text-foreground/90 font-medium leading-relaxed">
                  I care about the parts of a Shopify store nobody notices until
                  they cost you sales: page speed, broken tracking pixels, and
                  checkouts that actually convert.
                </p>

                <p className="leading-relaxed">
                  After four years of building and managing live D2C
                  stores—including leading HairMax’s 4-site ecosystem and
                  supporting brands like Printfresh—I’d rather build a clean,
                  scalable solution than patch over a messy theme. Sometimes that
                  means a full Online Store 2.0 rebuild, sometimes modular landing
                  pages your marketing team can run solo, and sometimes just
                  fixing the three things slowing down your funnel.
                </p>
              </div>
            </BlurFade>

            {/* 3-Row Tech Stack List (Exact Screenshot Layout) */}
            <BlurFade inView direction="up" duration={0.5} delay={0.28}>
              <div className="mt-8 border-t border-white/10">
                {techStack.map((row, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-4 border-b border-white/10 text-sm md:text-base"
                  >
                    {/* Left Label */}
                    <span className="text-muted-foreground font-medium">
                      {row.label}
                    </span>

                    {/* Right Skills Text */}
                    <p className="sm:col-span-2 text-foreground leading-relaxed">
                      {row.items}
                    </p>
                  </div>
                ))}
              </div>
            </BlurFade>

            {/* Bottom Glow Glass Box */}
            <BlurFade inView direction="up" duration={0.5} delay={0.35}>
              <div className="relative mt-6">
                <div className="glow-div rounded-2xl animate-pulse absolute inset-0" />
                <div className="glass p-6 rounded-2xl relative z-10 flex items-start gap-4">
                  {/* Icon Box (Right side cards jaisa same style) */}
                  <div className="text-primary bg-primary/10 w-fit p-3.5 rounded-2xl shrink-0">
                    <Award size="1.5rem" />
                  </div>

                  {/* Heading + Text */}
                  <div>
                    <p className="text-lg font-semibold text-foreground">
                      Proven Track Record
                    </p>
                    <p className="text-sm md:text-base text-muted-foreground mt-1 leading-relaxed">
                      4+ years of Shopify & OS 2.0 engineering across 8+ live US &
                      international D2C stores — focused on clean code, fast load
                      times, and long-term client retention.
                    </p>
                  </div>
                </div>
              </div>
            </BlurFade>
          </div>

          {/* ================= RIGHT CONTENT ================= */}
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <BlurFade
                    key={index}
                    inView
                    direction="up"
                    duration={0.5}
                    delay={0.15 + index * 0.08}
                    className="h-full"
                  >
                    <div className="flex flex-col gap-4 glass p-6 md:p-8 rounded-2xl h-full">
                      <div className="text-primary bg-primary/10 w-fit p-4 rounded-2xl">
                        <Icon size="1.5rem" />
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-foreground">
                          {item.title}
                        </p>
                        <p className="text-muted-foreground mt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </BlurFade>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
