import { useState, useRef } from "react";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { ShimmeringText } from "@/components/ui/shimmering-text";
import { BlurFade } from "@/components/ui/blur-fade";

// ================= FOOTER DATA =================

const contactDetails = {
  email: "asiminfo964@gmail.com",
  phone: "+92 344 3033749",
  phoneHref: "tel:+923443033749",
  location: "Pakistan (Available Remote Worldwide)",
};

// Aapke portfolio ke actual section IDs ke mutabiq navigation links
const navLinks = [
  { label: "Home", id: "hero" },
  { label: "About Me", id: "about" },
  { label: "Featured Work", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

// 8 Live Client Storefronts (Image paths ko public folder ki screenshots se match kar lena)
const liveStores = [
  {
    id: "hairmax",
    name: "HairMax",
    domain: "hairmax.com",
    url: "https://hairmax.com",
    category: "Hair Health & Wellness D2C",
    highlight: "Shopify Plus • Flagship Store",
    tagline: "Primary D2C storefront in HairMax's 4-site ecosystem.",
    image: "/hairmax.png",
  },
  {
    id: "hairmax-direct",
    name: "HairMax Direct",
    domain: "hairmaxdirect.com",
    url: "https://hairmaxdirect.com",
    category: "Direct Response E-Commerce",
    highlight: "Conversion-Focused Funnel",
    tagline: "Dedicated direct-response store built for paid acquisition.",
    image: "/hairmax-direct.png",
  },
  {
    id: "myhairmax",
    name: "MyHairMax",
    domain: "myhairmax.com",
    url: "https://myhairmax.com",
    category: "Customer Portal & Store",
    highlight: "Multi-Store Ecosystem",
    tagline: "Ongoing OS 2.0 maintenance, tracking, and UX enhancements.",
    image: "/myhairmax.png",
  },
  {
    id: "center-hair-health",
    name: "Center for Hair Health",
    domain: "centerforhairhealth.org",
    url: "https://centerforhairhealth.org",
    category: "Medical & Educational Hub",
    highlight: "HairMax Ecosystem",
    tagline: "Brand authority and educational storefront integration.",
    image: "/center-hair-health.png",
  },
  {
    id: "printfresh",
    name: "Printfresh",
    domain: "printfresh.com",
    url: "https://printfresh.com",
    category: "Lifestyle & Sleepwear D2C",
    highlight: "1.5-Year Retention",
    tagline: "Reusable OS 2.0 sections and seasonal campaign templates.",
    image: "/printfresh.png",
  },
  {
    id: "nextrition",
    name: "Nextrition Pet",
    domain: "nextritionpet.com",
    url: "https://nextritionpet.com",
    category: "Pet Nutrition D2C",
    highlight: "Custom Landing Pages",
    tagline: "Modular Liquid sections for independent marketing launches.",
    image: "/nextrition.png",
  },
  {
    id: "jona",
    name: "Jona Health",
    domain: "jona.health",
    url: "https://jona.health",
    category: "Microbiome & Health Tech",
    highlight: "Dynamic JSON Templates",
    tagline: "Figma-to-Shopify responsive storefront architecture.",
    image: "/jona.png",
  },
  {
    id: "ventasuper",
    name: "Venta Super",
    domain: "ventasuper.com",
    url: "https://ventasuper.com",
    category: "International E-Commerce",
    highlight: "Checkout & CRO Support",
    tagline: "Custom theme upgrades, GMC feeds, and checkout reliability.",
    image: "/ventasuper.png",
  },
];

// ================= COMPONENT =================

const Footer = () => {
  // Currently hovered store track karne ke liye state
  const [hoveredStore, setHoveredStore] = useState(null);
  // Desktop par floating preview card ki vertical position
  const [previewTop, setPreviewTop] = useState(120);
  // Store list container ka reference
  const directoryRef = useRef(null);

  // Jab user kisi store row par hover kare to preview card ko us row ke paas move karna
  const handleRowEnter = (store, e) => {
    setHoveredStore(store);

    if (directoryRef.current) {
      const containerRect = directoryRef.current.getBoundingClientRect();
      const rowRect = e.currentTarget.getBoundingClientRect();

      // Row ka center calculate karna container ke hisaab se
      const rowMid = rowRect.top - containerRect.top + rowRect.height / 2;

      // Card container se bahar na nikle is liye min aur max limit lagana
      const clampedTop = Math.max(
        110,
        Math.min(rowMid, containerRect.height - 130)
      );
      setPreviewTop(clampedTop);
    }
  };

  // Kisi bhi section par smooth scroll karne ka simple function
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="relative border-t border-white/10 pt-24 sm:pt-28 pb-12 overflow-hidden">
      {/* Subtle Background Glow (Same Theme) */}
      <div className="pointer-events-none absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* ================= INTERACTIVE 8-STORE DIRECTORY ================= */}
        <div id="store-directory" className="pt-4 pb-16 ">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <BlurFade inView direction="up" duration={0.5} delay={0.05}>
              <div>
                <p className="text-xl tracking-[0.18em] uppercase text-primary mb-2 font-medium">
                  Production Portfolio Index
                </p>
                <h3 className="text-3xl sm:text-4xl font-bold text-secondary-foreground tracking-tight">
                  8 Live{" "}
                  <span className="font-serif italic font-normal text-white">
                    Client Storefronts
                  </span>
                </h3>
              </div>
            </BlurFade>

            <BlurFade inView direction="up" duration={0.5} delay={0.12}>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Hover any storefront to preview &nbsp;·&nbsp; Click to visit live
                site
              </p>
            </BlurFade>
          </div>

          <div
            ref={directoryRef}
            onMouseLeave={() => setHoveredStore(null)}
            className="relative border-y border-white/10 divide-y divide-white/10"
          >
            {liveStores.map((store, idx) => {
              const isHovered = hoveredStore?.id === store.id;
              const isDimmed = hoveredStore !== null && !isHovered;

              return (
                <BlurFade
                  key={store.id}
                  inView
                  direction="up"
                  duration={0.45}
                  delay={0.04 + idx * 0.04}
                >
                  <a
                    href={store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={(e) => handleRowEnter(store, e)}
                    onFocus={() => setHoveredStore(store)}
                    onBlur={() => setHoveredStore(null)}
                    className={`group grid grid-cols-1 md:grid-cols-12 items-center gap-2 md:gap-4 py-5 sm:py-6 px-2 sm:px-3 transition-all duration-300 ${
                      isDimmed ? "opacity-35" : "opacity-100"
                    }`}
                  >
                    {/* Left: Store Name + Glowing Primary Dot on Hover */}
                    <div className="md:col-span-5 flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`inline-block w-2 h-2 rounded-full bg-primary shadow-[0_0_12px_currentColor] text-primary transition-all duration-300 shrink-0 animate-pulse ${
                          isHovered
                            ? "opacity-100 scale-100 mr-0"
                            : "opacity-0 scale-50 -ml-5"
                        }`}
                      />
                      <span className="font-serif text-xl sm:text-2xl text-foreground group-hover:text-white tracking-tight transition-colors">
                        {store.name}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground/80 hidden sm:inline">
                        {store.domain}
                      </span>
                    </div>

                    {/* Center-Right: Category / Industry */}
                    <div className="md:col-span-4 text-xs sm:text-sm text-muted-foreground">
                      {store.category}
                    </div>

                    {/* Far-Right: Visit Live Store Link */}
                    <div className="md:col-span-3 flex md:justify-end items-center">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                          isHovered
                            ? "text-foreground opacity-100 translate-x-0"
                            : "text-muted-foreground opacity-70 md:opacity-0 md:-translate-x-2"
                        }`}
                      >
                        <span>Visit Live Store</span>
                        <ArrowUpRight className="w-4 h-4 text-primary" />
                      </span>
                    </div>
                  </a>
                </BlurFade>
              );
            })}

            {/* Floating Store Preview Card (Pure CSS Transition — No Motion Library) */}
            <div
              style={{ top: `${previewTop}px` }}
              className={`pointer-events-none hidden lg:block absolute left-[62%] -translate-y-1/2 z-20 w-72 rounded-2xl glass-strong border border-white/15 shadow-2xl overflow-hidden transition-all duration-300 ease-out ${
                hoveredStore
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95"
              }`}
            >
              {hoveredStore && (
                <>
                  <div className="relative aspect-[16/10] bg-card overflow-hidden">
                    <img
                      src={hoveredStore.image}
                      alt={`${hoveredStore.name} storefront preview`}
                      className="w-full h-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded glass text-[10px] font-mono text-foreground">
                      {hoveredStore.domain}
                    </span>
                  </div>

                  <div className="p-4">
                    <p className="text-[14px] font-medium text-primary">
                      {hoveredStore.highlight}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {hoveredStore.tagline}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* ================= UPPER FOOTER: 2-COLUMN SPLIT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-white/10">
          {/* Left: Closing Pitch + Let's Connect Button */}
          <BlurFade
            inView
            direction="up"
            duration={0.5}
            delay={0.08}
            className="lg:col-span-6"
          >
            <p className="text-xl tracking-[0.18em] uppercase text-primary mb-4 font-medium">
              Start a Conversation
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold leading-tight text-secondary-foreground max-w-lg">
              Ready to elevate your{" "}
              <span className="font-serif italic font-normal text-white">
                Shopify storefront?
              </span>
            </h2>

            <p className="mt-5 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
              Available for senior Shopify Online Store 2.0 engagements,
              multi-store leadership, CRO sprints, and long-term technical
              retainers worldwide.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="group inline-flex items-center gap-2.5 text-lg font-medium text-foreground pb-1.5 border-b border-white/30 hover:border-primary hover:text-primary transition-colors cursor-pointer"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="w-5 h-5 text-primary transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </BlurFade>

          {/* Right: Direct Contact + Quick Navigation */}
          <BlurFade
            inView
            direction="up"
            duration={0.5}
            delay={0.16}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-10"
          >
            {/* Direct Contact */}
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-muted-foreground mb-5 font-medium">
                Direct Contact
              </p>

              <div className="space-y-4 text-sm">
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="flex items-center gap-3 text-foreground/90 hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <span className="break-all">{contactDetails.email}</span>
                </a>

                <a
                  href={contactDetails.phoneHref}
                  className="flex items-center gap-3 text-foreground/90 hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <span>{contactDetails.phone}</span>
                </a>

                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span>{contactDetails.location}</span>
                </div>
              </div>
            </div>

            {/* Quick Navigation Links */}
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-muted-foreground mb-5 font-medium">
                Navigation
              </p>

              <ul className="space-y-3 text-sm">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(link.id)}
                      className="text-foreground/80 hover:text-primary transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </BlurFade>
        </div>

        {/* ================= OVERSIZED GRADIENT WATERMARK ================= */}
        <BlurFade inView direction="up" duration={0.5} delay={0.1}>
          <div
            aria-hidden="true"
            className="py-12 sm:py-16 lg:py-20 select-none overflow-hidden"
          >
            {/* <p className="font-serif text-center uppercase tracking-[0.06em] leading-[0.9] text-[clamp(2.4rem,9.2vw,8.5rem)] whitespace-nowrap bg-gradient-to-b from-white/25 via-primary/30 to-transparent bg-clip-text text-transparent">
              MUHAMMAD ASIM
            </p> */}
            <p className="font-serif text-center uppercase tracking-[0.06em] leading-[0.9] text-[clamp(2.4rem,9.2vw,8.5rem)] whitespace-nowrap">
              <ShimmeringText
                duration={3400}
                text="MUHAMMAD ASIM"
                baseColor="rgba(255, 255, 255, 0.50)"
                shimmerColor="white"
              />
            </p>
          </div>
        </BlurFade>

        {/* ================= BOTTOM COPYRIGHT BAR ================= */}
        <BlurFade inView direction="up" duration={0.45} delay={0.15}>
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>&copy; 2026 Muhammad Asim. All rights reserved.</p>
            <p>Senior Shopify Theme Developer &amp; E-Commerce Solutions Specialist</p>
          </div>
        </BlurFade>
      </div>
    </footer>
  );
};

export default Footer;