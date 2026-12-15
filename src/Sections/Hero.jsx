import Button from "../Components/Button";
import { ArrowRight, ChevronsDown, Download } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Link } from "react-scroll";
import cvPdf from "../Assets/Muhammad_Asim_CV.pdf";
import { GradientText } from "@/components/ui/gradient-text";

const Hero = () => {
  // Apne actual GitHub aur LinkedIn links yahan update kar lein
  const socialLinks = [
    {
      icon: <FaGithub size={"1.5rem"} />,
      href: "https://github.com/your-github-username",
    },
    {
      icon: <FaLinkedinIn size={"1.5rem"} />,
      href: "https://www.linkedin.com/in/your-linkedin-username/",
    },
  ];

  // Shopify & E-Commerce tech stack for marquee
  const skills = [
    "Shopify",
    "Shopify Plus",
    "Online Store 2.0",
    "Shopify Liquid",
    "JSON Schemas",
    "AJAX Cart API",
    "Section Rendering API",
    "Metafields & Metaobjects",
    "Shopify CLI",
    "HTML5",
    "CSS3",
    "JavaScript (ES6+)",
    "React.js",
    "Klaviyo",
    "Recharge",
    "GA4 & GTM",
    "Custom Pixels",
    "GMC",
    "CRO & Speed",
    "Git & GitHub",
  ];

  return (
    <section id="hero" className="min-h-screen overflow-hidden z-0 relative">
      {/* Image Add Code */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/hero-bg.jpg"
          alt="Hero Background"
          className="h-full w-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Floating Dots Code */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full z-10"
            style={{
              backgroundColor: "#20B2A6",
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `slow-drift ${
                15 + Math.random() * 20
              }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container px-6 mx-auto pt-3 md:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 z-20 mt-15 gap-5">
          {/* Details Section */}
          <div className="flex flex-col gap-3">
            {/* Top Role Badge */}
            <div className="glass px-3 py-1 rounded-full w-fit text-primary hidden md:inline-flex items-center gap-2 cursor-pointer font-medium text-sm md:text-lg animate-fade-in animation-delay-100">
              <span className="inline-block w-2 h-2 bg-primary rounded-full" />
              <span>Senior Shopify Developer</span>
              <span className="inline-block w-2 h-2 bg-primary rounded-full" />
              <span>OS 2.0 & E-Commerce</span>
            </div>

            {/* Main Headline */}
            <div className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-tight animate-fade-in animation-delay-200">
              Building{" "}
              {/* <span className="glow-text inline-block">Shopify</span> */}
              <GradientText glow text="Shopify" />
              <br />
              storefronts that
              <br />
              <span className="font-serif italic">convert.</span>
            </div>

            {/* Bio Paragraph */}
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl animate-fade-in animation-delay-300 mt-3 leading-relaxed">
              Hi, I'm Muhammad Asim, a Senior Shopify Theme Developer &
              E-Commerce Solutions Specialist with 4+ years of experience
              building and scaling high-converting D2C stores. I specialize in
              Online Store 2.0, custom Liquid architecture, page speed
              optimization, and analytics integrations like GA4, GTM, Klaviyo,
              and Custom Pixels.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-5 animate-fade-in animation-delay-400">
              <Link
                to={"contact"}
                smooth={true}
                duration={500}
                offset={-100}
                className="flex"
              >
                <Button className="flex flex-row items-center gap-2 lg:px-8 lg:py-4 lg:text-lg px-4 py-2 text-sm">
                  Contact Me <ArrowRight size={"1.2rem"} />
                </Button>
              </Link>
              <a href={cvPdf} download="Muhammad_Asim_CV.pdf" className="">
                <button className="button lg:text-[18px] glass glow flex items-center gap-2 shadow-inside text-foreground lg:px-8 lg:py-4 lg:text-lg px-4 py-2 text-sm">
                  <Download size={"1.2rem"} /> Download CV
                  <svg className="glow-container">
                    <rect
                      pathLength="100"
                      strokeLinecap="round"
                      className="glow-blur"
                    ></rect>
                    <rect
                      pathLength="100"
                      strokeLinecap="round"
                      className="glow-line"
                    ></rect>
                  </svg>
                </button>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-6 animate-fade-in animation-delay-500">
              <p className="text-xl text-muted-foreground">Follow Me:</p>
              <div className="flex items-center gap-4">
                {socialLinks.map((item, i) => (
                  <a
                    className="glass p-3 shadow-inside rounded-full text-primary hover:text-foreground"
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    key={i}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Image Section */}
          <div className="mt-4 w-full max-w-md mx-auto relative animate-fade-in animation-delay-300">
            <div className="relative rounded-lg mx-auto">
              <div className="absolute inset-0 glass glow-div animate-pulse rounded-lg" />
              <div className="relative z-10 p-1">
                <img
                  src="/Picture1.jpeg"
                  className="object-cover rounded-2xl w-full aspect-[4/5]"
                  alt="Muhammad Asim"
                />

                <div className="absolute -bottom-2 -right-2 glass p-2 rounded-2xl animate-floating animation-delay-500">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span className="w-3 h-3 inline-block bg-green-500 rounded-full animate-pulse" />
                    <p>Available Remote</p>
                  </div>
                </div>
                <div className="absolute -top-2 -left-2 glass-strong p-2 rounded-2xl animate-floating animation-delay-500">
                  <p className="text-primary text-2xl font-semibold">4+</p>
                  <p className="text-sm text-muted-foreground">Years Exp.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          {/* Skills Section */}
          <div className="py-9 animate-fade-in animation-delay-600">
            <p className="text-center pb-4 text-xl text-muted-foreground font-semibold">
              Technologies I work with
            </p>
            <div className="flex animate-marquee cursor-pointer">
              {[...skills, ...skills].map((item, index) => {
                return (
                  <div
                    className="px-4 md:px-8 shrink-0 text-muted-foreground/50 hover:text-muted-foreground text-xl transition-colors font-semibold"
                    key={index}
                  >
                    <p>{item}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Scroll Down Indicator */}
          <div className="flex justify-center text-lg text-muted-foreground font-semibold animate-fade-in animation-delay-500">
            <Link
              className="flex flex-col items-center gap-2 cursor-pointer"
              smooth={true}
              duration={500}
              offset={-100}
              to="about"
            >
              
              <p>Scroll</p>
              <p className="animate-bounce">
                   <ChevronsDown />
              </p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;