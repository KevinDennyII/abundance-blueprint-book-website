import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EmailSignup } from "@/components/EmailSignup";
import { PageMeta } from "@/lib/seo";
import { motion, type Variants } from "framer-motion";
import { Link } from "wouter";
import frontCover from "@assets/AB_Front_Cover_1779852599997.png";
import authorPhoto from "@assets/LaToya_Ray_Author.png";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <PageMeta path="/" />
      <Navbar />

      <main className="flex-1">
        {/* Hero — 3 columns: copy | cover | Chapter 1 signup */}
        <section className="relative pt-32 pb-14 md:pt-36 md:pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-[auto_minmax(0,1.15fr)_minmax(0,1fr)] gap-8 lg:gap-10 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="relative mx-auto w-[10.5rem] sm:w-[12rem] lg:w-[13.5rem] order-1"
              >
                <div className="absolute -inset-2 bg-gradient-to-tr from-secondary/20 to-primary/20 blur-xl rounded-full opacity-50" />
                <Link
                  href="/book"
                  className="relative z-10 block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  aria-label="Explore Abundance Blueprint on the book page"
                  data-testid="link-hero-book-cover"
                >
                  <img
                    src={frontCover}
                    alt="Abundance Blueprint book cover"
                    className="w-full h-auto drop-shadow-xl rounded-sm transition-transform duration-300 hover:scale-[1.02]"
                  />
                </Link>
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="min-w-0 order-2"
              >
                <motion.p
                  variants={fadeInUp}
                  className="font-sans text-sm font-medium tracking-[0.18em] uppercase text-secondary mb-3"
                >
                  Long Money Concepts
                  <span className="mx-2.5 text-secondary/50" aria-hidden="true">
                    ·
                  </span>
                  New book release
                </motion.p>
                <motion.h1
                  variants={fadeInUp}
                  className="text-3xl md:text-4xl xl:text-5xl font-serif text-primary leading-[1.1] mb-3"
                >
                  Abundance Blueprint
                </motion.h1>
                <motion.p
                  variants={fadeInUp}
                  className="text-lg md:text-xl text-secondary mb-4 font-serif"
                >
                  A Journey to Financial Harmony
                </motion.p>
                <motion.p
                  variants={fadeInUp}
                  className="text-base text-muted mb-5 leading-relaxed"
                >
                  There&apos;s life beneath the numbers — a memoir-driven guide
                  to healing the story beneath the spending, debt, hustle, and
                  exhaustion.
                </motion.p>
                <motion.div variants={fadeInUp}>
                  <Link
                    href="/book"
                    className="inline-block font-sans text-sm font-medium tracking-wide uppercase text-primary border-b border-primary pb-1 hover:text-secondary hover:border-secondary transition-colors"
                    data-testid="link-hero-book-page"
                  >
                    Explore the book
                  </Link>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="min-w-0 w-full order-3 [&_>div]:max-w-none [&_>div]:mx-0"
              >
                <EmailSignup />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Quote Section */}
        <section className="py-24 bg-primary text-primary-foreground text-center px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="max-w-4xl mx-auto"
          >
            <p className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight mb-8 text-accent italic">
              &ldquo;Your past explains you. It does not confine you.&rdquo;
            </p>
            <p className="font-sans tracking-widest uppercase text-sm opacity-80">
              — La'Toya Ray, CPA
            </p>
          </motion.div>
        </section>

        {/* Framework Teaser */}
        <section className="py-24 bg-card px-4">
          <div className="container mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <motion.h2
                variants={fadeInUp}
                className="font-serif text-3xl md:text-5xl text-primary mb-6"
              >
                The HEALS™ Framework
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-muted text-lg">
                Five pillars of financial harmony built from the inside out.
              </motion.p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {[
                {
                  letter: "H",
                  title: "Honor",
                  desc: "The Story You Inherited",
                },
                { letter: "E", title: "Educate", desc: "Yourself" },
                { letter: "A", title: "Act", desc: "Your Way Into New Beliefs" },
                { letter: "L", title: "Live", desc: "Inside What You Build" },
                { letter: "S", title: "Sow", desc: "Seeds" },
              ].map((item, i) => (
                <motion.div
                  key={item.letter}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-background p-8 rounded-xl shadow-sm border border-border text-center hover:border-secondary/50 transition-colors"
                >
                  <span className="font-serif text-5xl text-secondary block mb-4">
                    {item.letter}
                  </span>
                  <h3 className="font-serif text-xl text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/about#heals-framework"
                className="inline-block font-sans text-sm font-medium tracking-wide uppercase text-primary border-b border-primary pb-1 hover:text-secondary hover:border-secondary transition-colors"
              >
                Explore the Framework
              </Link>
            </div>
          </div>
        </section>

        {/* Author Teaser */}
        <section className="py-24 px-4">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="max-w-md mx-auto md:mx-0 w-full"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-border">
                  <img
                    src={authorPhoto}
                    alt="La'Toya Ray, CPA"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </motion.div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="max-w-lg"
              >
                <motion.h2
                  variants={fadeInUp}
                  className="font-serif text-3xl md:text-4xl text-primary mb-6"
                >
                  Meet La'Toya Ray
                </motion.h2>
                <motion.p
                  variants={fadeInUp}
                  className="text-muted leading-relaxed mb-6"
                >
                  La'Toya Ray, CPA understands that money is never just about
                  numbers. Behind every bank statement, budget, debt balance,
                  and financial decision is a human story — one shaped by
                  survival, family dynamics, fear, identity, hope, and healing.
                </motion.p>
                <motion.p
                  variants={fadeInUp}
                  className="text-muted leading-relaxed mb-8"
                >
                  She grew up inside financial instability and built a
                  million-dollar real estate portfolio anyway — through a CPA
                  license, a loan modification, twenty years of client work, and
                  a woman named Ms. Ruth who co-signed a car when it mattered
                  most.
                </motion.p>
                <motion.div variants={fadeInUp}>
                  <Link
                    href="/about#her-story"
                    className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors font-medium"
                  >
                    Read Her Story
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
