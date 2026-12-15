import { useRef, useState } from "react";
import Button from "../Components/Button";
import {
  Send,
  Mail,
  MapPin,
  Phone,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import { BlurFade } from "@/components/ui/blur-fade";
const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "asiminfo964@gmail.com",
    href: "mailto:asiminfo964@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+92 344 3033749",
    href: "tel:+923443033749",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Pakistan (Available Remote Worldwide)",
    href: "#",
  },
];

const isEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [submit, setSubmit] = useState(false);
  const [error, setError] = useState("");
  const [isError, setIsError] = useState(false);
  const Name = useRef("");
  const Email = useRef("");
  const Message = useRef("");
  const handleSubmitForm = (e) => {
    e.preventDefault();
  };
  async function handleSubmit(name, email, message) {
    if (name === "") {
      setIsError(true);
      setError("Please Enter Your Name");
      setTimeout(() => {
        setIsError(false);
      }, 3000);
      return;
    } else if (email === "") {
      setIsError(true);
      setError("Please Enter Your Email");
      setTimeout(() => {
        setIsError(false);
      }, 3000);
      return;
    } else if (isEmail(email) === false) {
      setIsError(true);
      setError("Enter Valid Email");
      setTimeout(() => {
        setIsError(false);
      }, 3000);
      return;
    } else if (message === "") {
      setIsError(true);
      setError("Please Enter Your Message");
      setTimeout(() => {
        setIsError(false);
      }, 3000);
      return;
    } else {
      setLoading(true);
      try {
        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
          throw new Error(
            "EmailJS configuration is missing. Please check your environment variables.",
          );
        }

        await emailjs.send(
          serviceId,
          templateId,
          {
            name: name,
            email: email,
            message: message,
          },
          publicKey,
        );

        setSubmit(true);
        Name.current.value = "";
        Email.current.value = "";
        Message.current.value = "";
      } catch (err) {
        console.log(err);
        setIsError(true);
        setError(err?.message || "Something went wrong");
      } finally {
        setLoading(false);
        setTimeout(() => {
          setSubmit(false);
        }, 3000);
      }
    }
  }

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div
        className="absolute bottom-1/2 right-1/4 w-96
        h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 "
      />
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading Section */}
        <div className="flex items-center justify-center pt-6">
          <div className="mx-auto mb-16 max-w-4xl px-2 text-center relative">
            <BlurFade inView direction="up" duration={0.5} delay={0.05}>
              <span className="text-secondary-foreground text-2xl font-medium tracking-wider uppercase">
                Get In Touch
              </span>
            </BlurFade>

            <BlurFade inView direction="up" duration={0.5} delay={0.12}>
              <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
                Let's build and scale{" "}
                <span className="font-serif italic font-normal text-white">
                  your Shopify store.
                </span>
              </h2>
            </BlurFade>

            <BlurFade inView direction="up" duration={0.5} delay={0.2}>
              <p className="text-muted-foreground text-sm md:text-xl">
                Have a Shopify project, Online Store 2.0 rebuild, or long-term D2C
                partnership in mind? Let's discuss how I can help grow your brand.
              </p>
            </BlurFade>
          </div>
        </div>

        {/* Contact */}
        <div className="grid md:grid-cols-2 gap-4 lg:gap-6 items-start justify-items-stretch xs:items-center xs:justify-items-center">
          <BlurFade
            inView
            direction="up"
            duration={0.5}
            delay={0.12}
            className="w-full min-w-0 max-w-lg mx-auto"
          >
            <form
              onSubmit={handleSubmitForm}
              className="w-full min-w-0 max-w-lg mx-auto p-4 sm:p-6 glass-strong rounded-2xl outline-none relative shrink-0 space-y-3 ring-1 ring-secondary/10"
            >
            <div className="flex flex-col gap-2">
              <label htmlFor="">Name</label>
              <input
                onInput={() => {
                  setIsError(false);
                }}
                ref={Name}
                required
                type="text"
                placeholder="Your Name..."
                className="glass outline-none ring ring-muted focus:ring-1  focus:ring-primary/40 rounded-xl p-1 "
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="">Email</label>
              <input
                onInput={() => {
                  setIsError(false);
                }}
                ref={Email}
                required
                type="text"
                placeholder="your@gmail.com"
                className="glass outline-none ring ring-muted focus:ring-1  focus:ring-primary/40 rounded-xl px-2 py-1 "
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="">Message</label>
              <textarea
                onInput={() => {
                  setIsError(false);
                }}
                ref={Message}
                required
                name=""
                id=""
                placeholder="Tell me about your Shopify store or project..."
                className="glass outline-none ring ring-muted focus:ring-1  focus:ring-primary/40 rounded-xl p-1 "
                rows={5}
              ></textarea>
            </div>

            <div
              className=""
              onClick={() => {
                handleSubmit(
                  Name.current.value,
                  Email.current.value,
                  Message.current.value,
                );
              }}
            >
              <Button
                className=" flex justify-center items-center gap-2 w-full mt-5"
                type="submit"
              >
                {loading ? (
                  "Submitting..."
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5 " />
                  </>
                )}
              </Button>
            </div>
            {isError && (
              <div className="w-full h-fit p-6 bg-red-500/20 rounded-2xl flex items-center gap-2">
                <AlertCircle className="w-5 h-5 " /> {error}
              </div>
            )}
            {submit && (
              <div className="w-full h-fit p-6 bg-green-500/20 rounded-2xl  flex items-center gap-2">
                <CheckCircle className="w-5 h-5" /> Message Send Successfully
              </div>
            )}
            </form>
          </BlurFade>

          <div className="flex w-full min-w-0 max-w-lg mx-auto flex-col gap-4">
            <div
              className="absolute top-1/2 left-1/4 w-96
        h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
            />
            <BlurFade inView direction="up" duration={0.5} delay={0.2}>
              <div className="glass rounded-2xl flex flex-col gap-4 p-4 sm:p-6 relative">
                <h1 className="text-foreground text-xl font-semibold">
                  Contact Info
                </h1>

                {/* contact inflo details  */}
                <div className=" flex flex-col gap-3">
                  {contactInfo.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 sm:gap-4"
                    >
                      <div className="p-3 sm:p-4 bg-primary/10 inline-block rounded-2xl text-primary shrink-0">
                        <item.icon />
                      </div>
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <p className="text-foreground">{item.label}</p>
                        <p className="text-muted-foreground break-words">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </BlurFade>
            {/* Currently Availabe Details */}
            <BlurFade inView direction="up" duration={0.5} delay={0.28}>
              <div className="p-4 glass rounded-2xl ring-1 ring-secondary flex flex-col gap-2 min-w-0">
                <h1 className="flex gap-2 items-center ">
                  {" "}
                  <span className="h-3 w-3 bg-green-500 inline-block animate-pulse rounded-full"></span>
                  Currently Available
                </h1>
                <p className="text-muted-foreground text-md break-words">
                  {" "}
                  Open to Senior Shopify Developer roles, custom OS 2.0 projects,
                  and long-term D2C store retainers worldwide. Drop a message to
                  discuss your storefront goals, and I'll get back to you shortly.
                </p>
              </div>
            </BlurFade>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;