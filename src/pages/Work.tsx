import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import ScrollReveal from "@/components/ScrollReveal";
import BracketLabel from "@/components/BracketLabel";
import { motion } from "framer-motion";
const heroBg = "/assets/hero-bg.jpg";
const project1 = "/assets/project-1.jpg";
const project2 = "/assets/project-2.jpg";

const engagements = [
  {
    title: "₹9M MARGIN EXPANSION",
    category: "OPERATIONS · SUBSTATION",
    description:
      "Problem: job creation in the Substation department was manual and slow. Action: scoped and deployed agentic AI workflows that automate it end to end. Result: INR 9M of margin expansion.",
  },
  {
    title: "96% FASTER REPORTING",
    category: "ANALYTICS · SELF-SERVE",
    description:
      "Replaced a request-and-wait reporting cycle with an AI-driven self-serve dashboard, cutting report generation time by 96% and putting decisions in business hands.",
  },
  {
    title: "100+ INSPECTIONS A DAY",
    category: "DECISIONING · TESTING OPS",
    description:
      "Scoped and launched an LLM-based decisioning tool that evaluates 100+ daily inspection reports, taking the manual load off the Testing department.",
  },
  {
    title: "3.8M CONSUMERS",
    category: "CUSTOMER EXPERIENCE · 3 STATES",
    description:
      "Resolved critical bottlenecks in CRM and billing for 3.8M consumers, then enabled scalable complaint handling for 20,000+ daily callers with a voicebot on the IVR.",
  },
  {
    title: "20-PERSON TEAM, 50+ APPS",
    category: "PROGRAMME DELIVERY · TEAM ENABLEMENT",
    description:
      "Streamlined delivery pipelines for a 20-member team, speeding execution across 50+ major applications, and automated ingestion of 28 call-centre reports to strengthen the enterprise data foundation.",
  },
  {
    title: "200+ APP PORTFOLIO REVIEW",
    category: "DIAGNOSTIC · MODERNISATION",
    description:
      "Assessed migration feasibility across 200+ legacy applications and built a monitoring view across 200+ applications and 20+ databases to catch faults before users did.",
  },
];

const sideBuilds = [
  {
    title: "PARKIFY",
    category: "SMART PARKING · HACKATHON RUNNER-UP",
    image: project1,
    description: "A smart-parking product built end to end, recognised as runner-up at Hack4Bengal 2.0.",
    externalUrl: "https://www.youtube.com/watch?v=RXgsfuxWJ3E&feature=youtu.be",
    githubUrl: "https://github.com/Parkify-Official",
  },
  {
    title: "AI PORTFOLIO CHAT",
    category: "GENAI · PERSONAL PROJECT",
    image: project2,
    description: "An AI assistant that answers questions about my background, built to learn what makes GenAI products useful.",
    externalUrl: "https://chat.sbk2k1.in/",
    githubUrl: "https://github.com/sbk2k1/sbk-llm-1",
  },
];

const Work = () => {
  return (
    <div className="bg-background min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-background/50" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
        >
          <BracketLabel topChar="実" bottomChar="績" />
        </motion.div>

        <div className="relative z-10 w-full">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="text-massive text-massive-hero text-foreground flex justify-between items-end px-2 md:px-4 leading-none"
          >
            <span>IM</span>
            <span>PACT</span>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section className="px-6 md:px-10 py-20 md:py-32">
        <ScrollReveal>
          <p className="bracket-text mb-16">[{engagements.length} ENGAGEMENTS · RPSG VENTURES]</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {engagements.map((project, i) => (
            <ProjectCard key={i} {...project} index={i} />
          ))}
        </div>
      </section>

      {/* Side builds */}
      <section className="px-6 md:px-10 pb-20 md:pb-32">
        <ScrollReveal>
          <p className="bracket-text mb-16">[BEYOND THE DAY JOB]</p>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {sideBuilds.map((project, i) => (
            <ProjectCard key={i} {...project} index={i} />
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 md:px-10 py-20 border-t border-border">
        <div className="flex items-center gap-8 mb-12">
          <BracketLabel topChar="信" bottomChar="念" />
          <ScrollReveal>
            <p className="bracket-text">[THE NUMBERS]</p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <ScrollReveal>
            <p className="text-massive text-6xl md:text-8xl text-foreground">₹9M</p>
            <p className="font-mono-nav text-muted-foreground mt-2">MARGIN EXPANSION</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="text-massive text-6xl md:text-8xl text-foreground">3.8M+</p>
            <p className="font-mono-nav text-muted-foreground mt-2">CONSUMERS SERVED</p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-massive text-6xl md:text-8xl text-gold">96%</p>
            <p className="font-mono-nav text-muted-foreground mt-2">LESS TIME TO REPORT</p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <p className="text-massive text-6xl md:text-8xl text-foreground">20K+</p>
            <p className="font-mono-nav text-muted-foreground mt-2">DAILY CALLERS SUPPORTED</p>
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-16 max-w-2xl">
          <p className="font-display text-lg text-foreground/70">
            Work at the intersection of{" "}
            <span className="text-gold">[strategy]</span>,{" "}
            <span className="text-gold">[operations]</span>, and{" "}
            <span className="text-gold">[technology]</span>, judged by one
            thing: the outcome for the business.
          </p>
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
};

export default Work;
