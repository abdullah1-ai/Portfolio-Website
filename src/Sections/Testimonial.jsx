import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";
const testimonials = [
  {
    quote:
      "Pedro is one of the most talented engineers I've worked with. His attention to detail and ability to translate complex requirements into elegant solutions is remarkable.",
    author: "Sarah Chen",
    role: "CTO, Tech Innovators Inc.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    quote:
      "Working with Pedro was a game-changer for our project. He delivered ahead of schedule with code quality that set a new standard for our team.",
    author: "Michael Rodriguez",
    role: "Product Manager, Digital Solutions",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
  {
    quote:
      "Pedro's expertise in React and TypeScript helped us rebuild our entire frontend in record time. His architectural decisions continue to pay dividends.",
    author: "Emily Watson",
    role: "Engineering Lead, StartUp Labs",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
  {
    quote:
      "Not only is Pedro technically brilliant, but he's also a fantastic communicator and team player. He elevated everyone around him.",
    author: "David Kim",
    role: "CEO, Innovation Hub",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const previous = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };
  return (
    <section id="testimonials" className="my-20 overflow-hidden pb-15">
      <div className="container px-6 mx-auto relative">
        <div className="absolute bg-primary/10 top-1/4 left-1/4 blur-3xl -z-10 h-64 w-64" />
        {/* Header */}
        <div className="">
          <h2 className="text-2xl uppercase font-medium tracking-wide text-primary pb-4 text-center ">
            What People Say
          </h2>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground text-center mb-2">
            Kind words from{" "}
            <span className="font-serif italic font-normal text-white">
              {" "}
              amazing people.
            </span>
          </h2>
        </div>

        <div className="glass p-6 rounded-2xl max-w-3xl mx-auto my-10 h-fit relative animate-fade-in  animation-delay-100">
          <div className="absolute glow-div inset-0 rounded-2xl -z-10" />
          <p className="p-3 rounded-full bg-primary inline-block hover:bg-primary/80 absolute -top-5">
            <Quote />
          </p>
          {/* Qoate */}
          <div className={`relative flex flex-col gap-4`}>
            <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8 pt-4">
              "{testimonials[activeIndex].quote}"
            </blockquote>
            <div className="flex gap-4">
              <div className=" rounded-2xl ring-4 ring-primary/10 overflow-hidden inline-block">
                <img
                  src={testimonials[activeIndex].avatar}
                  alt=""
                  className="bg-cover w-20 h-20 "
                />
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-md text-foreground">
                  {testimonials[activeIndex].author}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonials[activeIndex].role}
                </p>
              </div>
            </div>
            {/* Controls */}
            <div className="absolute -bottom-[110px] left-1/2 flex items-center -translate-x-1/2 animate-fade-in  animation-delay-200">
              <button className="glass rounded-full p-2" onClick={previous}>
                <ChevronLeft size={"1.5rem"} />
              </button>
              <div className="flex items-center gap-1">
                {testimonials.map((_, i) => (
                  <button
                    onClick={() => {
                      setActiveIndex(i);
                    }}
                    key={i}
                    className={`rounded-full h-2 bg-primary ${i === activeIndex ? "w-8 " : "w-2  "}`}
                  />
                ))}
              </div>
              <button className="glass rounded-full p-2" onClick={next}>
                <ChevronRight size={"1.5rem"} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
