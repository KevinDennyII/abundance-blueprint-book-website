import { Link } from "wouter";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CoachAccountableHostEmbed } from "@/components/CoachAccountableHostEmbed";
import { usePageMotion } from "@/lib/page-motion";
import { PageMeta } from "@/lib/seo";
import { HOST_WORKSHOP_PATH } from "@/lib/social";

export default function HostWorkshop() {
  const { fadeInUp, staggerContainer } = usePageMotion();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <PageMeta path={HOST_WORKSHOP_PATH} />
      <Navbar />

      <main className="flex-1 pt-28 md:pt-32">
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="flex flex-col gap-4 mb-8 md:mb-10"
            >
              <motion.p
                variants={fadeInUp}
                className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-primary m-0"
              >
                Long Money Live
              </motion.p>
              <motion.h1
                variants={fadeInUp}
                className="font-serif text-4xl md:text-5xl font-semibold text-primary leading-tight m-0"
              >
                Host a workshop
              </motion.h1>
              <motion.p
                variants={fadeInUp}
                className="font-sans text-lg leading-relaxed text-foreground m-0"
              >
                Choose the hosting option that fits your group, then share a few
                details so I can show up prepared.
              </motion.p>
              <motion.p
                variants={fadeInUp}
                className="font-sans text-lg leading-relaxed text-foreground m-0"
              >
                Workplace workshops are paid. Community conversations for
                libraries, churches, and local groups stay free.
              </motion.p>
              <motion.p variants={fadeInUp} className="m-0">
                <Link
                  href="/live"
                  className="font-sans text-base text-primary underline-offset-4 hover:underline"
                >
                  Back to Long Money Live
                </Link>
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="overflow-hidden rounded-2xl border border-border bg-white"
            >
              <CoachAccountableHostEmbed />
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
