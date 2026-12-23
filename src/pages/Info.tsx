import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import SplitText from "@/components/SplitText";
import BracketLabel from "@/components/BracketLabel";
import ServicesMarquee from "@/components/ServicesMarquee";
import { motion } from "framer-motion";
const portrait = "/assets/portrait.jpg";

const experience = [
  { year: "2026 — 2028", role: "MBA", company: "IIM SHILLONG" },
  { year: "OCT 2024 — JUN 2026", role: "Executive, IT (earlier Management Trainee)", company: "RPSG VENTURES" },
  { year: "MAY — JUL 2023", role: "Intern, IT: legacy portfolio and monitoring", company: "RPSG VENTURES" },
  { year: "JUN — NOV 2022", role: "Intern, Data Science", company: "CONTELLIGENZ" },
  { year: "JAN — APR 2022", role: "Intern, Backend Engineering", company: "COURSENATOR" },
  { year: "2020 — 2024", role: "B.Tech, Computer Science", company: "KGEC (93.20%)" },
];

const Info = () => {
  return (
    <div className="bg-background min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-muted/30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[30%] z-10">
          <motion.img
            src={portrait}
            alt="Portrait"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.55, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="w-64 md:w-80 h-auto object-cover brightness-75"
            width={1200}
            height={1600}
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute inset-0 flex items-center justify-center z-20 -translate-x-3 -translate-y-3"
          >
            <BracketLabel topChar="簡" bottomChar="介" />
          </motion.div>
        </div>

        <div className="relative z-10 w-full">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="text-massive text-massive-hero text-foreground flex justify-between items-end px-2 md:px-4 leading-none"
          >
            <span>IN</span>
            <span>FO</span>
          </motion.div>
        </div>
      </section>

      {/* Bio Intro */}
      <section className="px-6 md:px-10 py-20 md:py-32">
        <div className="max-w-4xl">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-5xl font-light text-foreground leading-tight">
              <SplitText text="a consultant at heart, who embeds with the business and delivers the outcome" />
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="mt-12">
            <p className="font-display text-lg text-foreground/70 leading-relaxed max-w-3xl">
              I am an MBA candidate (Class of 2028) at IIM Shillong, with 20
              months of experience inside RPSG Ventures, a large Indian
              conglomerate with power distribution and retail businesses. I started in
              engineering, but the work that mattered most was never about the
              code. It was about finding the real problem, getting the right
              people aligned, and making sure the solution changed a number
              the business cares about.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3} className="mt-8">
            <p className="font-display text-lg text-foreground/70 leading-relaxed max-w-3xl">
              That is how I think about forward-deployed work: sit with the
              team closest to the problem, scope tightly, ship something real,
              and stay until it is adopted. I have done this across operations,
              customer service, analytics and AI in a business serving millions
              of consumers. I am now building the strategy, finance and
              leadership toolkit to do it at a larger scale.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 md:px-10 py-16 border-y border-border">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
          <ScrollReveal>
            <p className="text-massive text-6xl md:text-8xl text-foreground">₹9M</p>
            <p className="font-mono-nav text-muted-foreground mt-2">MARGIN EXPANSION</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="text-massive text-6xl md:text-8xl text-foreground">96%</p>
            <p className="font-mono-nav text-muted-foreground mt-2">LESS REPORTING TIME</p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-massive text-6xl md:text-8xl text-foreground">3.8M</p>
            <p className="font-mono-nav text-muted-foreground mt-2">CONSUMERS SERVED</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-6 md:px-10 py-20 md:py-32">
        <ScrollReveal>
          <h3 className="font-display text-2xl md:text-4xl font-bold text-foreground leading-snug max-w-3xl">
            I WORK WHERE{" "}
            <span className="text-gold">strategy</span>,{" "}
            <span className="text-gold">operations</span>, and{" "}
            <span className="text-gold">technology</span> meet the customer
          </h3>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
          {[
            {
              num: "01",
              title: "Structure the Problem",
              desc: "I start by turning an ambiguous business situation into a clear question, a hypothesis and a way to measure success. Training through the McKinsey Forward programme and the BCG strategy simulation sharpened a habit I already had.",
            },
            {
              num: "02",
              title: "Deploy, Don't Just Advise",
              desc: "I stay close to the work through pilot, rollout and adoption. Because I can build and prototype myself, I can move from recommendation to working solution without long hand-offs.",
            },
            {
              num: "03",
              title: "AI With a Business Case",
              desc: "I use AI where it changes the economics: lower cost, faster decisions, better service. If a simpler process fix does the job, I will say so. Every initiative has an owner, a metric and a payback story.",
            },
          ].map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <p className="bracket-text mb-3">[{item.num}]</p>
              <h4 className="font-display text-xl font-semibold text-foreground mb-4">
                {item.title}
              </h4>
              <p className="font-display text-foreground/60 leading-relaxed">
                {item.desc}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="px-6 md:px-10 py-20 border-t border-border">
        <ScrollReveal>
          <p className="bracket-text mb-12">[EXPERIENCE & EDUCATION]</p>
        </ScrollReveal>

        {experience.map((item, i) => (
          <ScrollReveal key={i} delay={i * 0.1}>
            <div className="flex flex-col md:flex-row md:items-center justify-between py-6 border-b border-border group hover:border-gold transition-colors">
              <span className="font-mono-nav text-muted-foreground group-hover:text-gold transition-colors">
                {item.year}
              </span>
              <span className="font-display text-xl text-foreground mt-2 md:mt-0">
                {item.role}
              </span>
              <span className="font-mono-nav text-muted-foreground mt-1 md:mt-0">
                {item.company}
              </span>
            </div>
          </ScrollReveal>
        ))}
      </section>

      {/* Services */}
      <section className="py-20">
        <ScrollReveal>
          <p className="bracket-text px-6 md:px-10 mb-8">[HOW I CAN HELP]</p>
        </ScrollReveal>
        <ServicesMarquee />
      </section>

      <Footer />
    </div>
  );
};

export default Info;
