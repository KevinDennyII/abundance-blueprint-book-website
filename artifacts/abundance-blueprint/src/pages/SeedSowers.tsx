import { Link } from "wouter";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { usePageMotion } from "@/lib/page-motion";
import { PageMeta } from "@/lib/seo";
import { SEED_SOWERS_PATH, SOW_A_SEED_URL } from "@/lib/social";

const GIFT_AMOUNTS = ["$5", "$10", "$20", "$50"] as const;

const GIFT_DISCLAIMER =
  "Gifts to Long Money Concepts, LLC are not tax-deductible charitable donations. Giving is never required to be a Seed Sower.";

const pillars = [
  {
    title: "It's the S in HEALS™.",
    body: "Sow Seeds — Receive and Pass Forward. What we're given is meant to keep going.",
  },
  {
    title: "It's optional.",
    body: "No sign-up, no schedule, no quota. Plant what you can, when you can.",
  },
  {
    title: "It's yours.",
    body: "Share what helped you, open a door, or start a money conversation with someone who needs it.",
  },
] as const;

function SeedGraphic() {
  return (
    <svg
      viewBox="0 0 400 140"
      role="img"
      aria-label="A seed growing into a sprout, a seedling and a plant, with a dotted arc carrying a new seed back to the start"
      className="mx-auto mb-5 block h-auto"
      style={{ width: "min(300px, 80%)" }}
      fill="none"
      stroke="#EFD88A"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 120 H380" strokeOpacity=".5" />
      <path d="M342 34 Q200 -14 66 96" strokeDasharray="2 9" strokeOpacity=".8" />
      <ellipse cx="50" cy="112" rx="9" ry="6" fill="#EFD88A" />
      <path d="M150 120 V102" />
      <path
        d="M150 108 C158 103 163 95 161 90 C153 92 149 100 150 108Z"
        fill="#EFD88A"
        fillOpacity=".25"
      />
      <path d="M250 120 V75" />
      <path
        d="M250 100 C260 94 266 84 264 78 C254 80 249 90 250 100Z"
        fill="#EFD88A"
        fillOpacity=".25"
      />
      <path
        d="M250 88 C240 82 234 72 236 66 C246 68 251 78 250 88Z"
        fill="#EFD88A"
        fillOpacity=".25"
      />
      <path d="M350 120 V42" />
      <path
        d="M350 100 C362 93 369 81 367 74 C355 76 349 88 350 100Z"
        fill="#EFD88A"
        fillOpacity=".25"
      />
      <path
        d="M350 86 C338 79 331 67 333 60 C345 62 351 74 350 86Z"
        fill="#EFD88A"
        fillOpacity=".25"
      />
      <path
        d="M350 72 C360 66 366 56 364 50 C354 52 349 62 350 72Z"
        fill="#EFD88A"
        fillOpacity=".25"
      />
      <path
        d="M350 58 C341 53 336 45 338 40 C346 42 350 50 350 58Z"
        fill="#EFD88A"
        fillOpacity=".25"
      />
      <ellipse cx="350" cy="36" rx="5" ry="7" fill="#EFD88A" />
    </svg>
  );
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function SeedSowers() {
  const { fadeInUp, staggerContainer } = usePageMotion();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <PageMeta path={SEED_SOWERS_PATH} />
      <Navbar />

      <main className="flex-1 pt-28 md:pt-32">
        <section className="bg-primary text-primary-foreground py-16 md:py-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="container mx-auto px-4 md:px-6 max-w-3xl flex flex-col items-center text-center"
          >
            <motion.p
              variants={fadeInUp}
              className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-accent m-0"
            >
              Seed Sowers
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-5 w-full">
              <SeedGraphic />
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="font-serif text-5xl md:text-6xl font-semibold leading-[1.05] text-primary-foreground m-0"
            >
              Someone planted a seed in you.
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="mt-4 font-sans text-lg leading-relaxed text-primary-foreground/85 max-w-xl m-0"
            >
              Seed Sowers are readers, members and friends who believe that what
              we learn, overcome and receive shouldn&apos;t end with us. Pass it
              forward, in your own way.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="mt-8 flex flex-wrap justify-center gap-3"
            >
              <button
                type="button"
                onClick={() => scrollToId("ways")}
                className="inline-flex min-h-12 items-center rounded-full bg-accent px-7 font-sans text-base font-bold text-accent-foreground transition-colors hover:bg-accent/90"
              >
                Ways to sow
              </button>
              <button
                type="button"
                onClick={() => scrollToId("sow-a-seed")}
                className="inline-flex min-h-12 items-center rounded-full border-2 border-accent px-7 font-sans text-base font-bold text-accent transition-colors hover:bg-accent/10"
              >
                Plant a seed with a gift
              </button>
            </motion.div>
          </motion.div>
        </section>

        <section className="bg-card py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl flex flex-col gap-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
              className="max-w-2xl flex flex-col gap-4"
            >
              <motion.h2
                variants={fadeInUp}
                className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-primary leading-tight m-0"
              >
                It started with a seed.
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="font-sans text-lg leading-relaxed text-foreground m-0"
              >
                In October 2007, Ms. Ruth co-signed for me on faith. She
                didn&apos;t know me. Someone she trusted vouched for me, and she
                decided that was enough. She never saw everything that seed grew
                into: the business, the book, and the work I get to do now.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {pillars.map((pillar) => (
                <motion.div
                  key={pillar.title}
                  variants={fadeInUp}
                  className="bg-background rounded-[18px] p-8 flex flex-col gap-3"
                >
                  <h3 className="font-serif text-2xl font-semibold text-primary m-0">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-base leading-relaxed text-foreground m-0">
                    {pillar.body}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="ways" className="scroll-mt-28 py-16 md:py-20">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
            <div>
              <p className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-primary m-0 mb-3">
                Ways to sow
              </p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-primary leading-tight m-0">
                Plant what you can, when you can.
              </h2>
            </div>
            <ul className="list-none m-0 p-0 grid gap-5">
              <li>
                <b className="block font-serif text-2xl font-semibold text-primary leading-tight mb-1">
                  Ask your library to carry it.
                </b>
                <span className="font-sans text-base leading-relaxed">
                  Starting January 26, request <em>Abundance Blueprint</em>{" "}
                  through Libby or your library&apos;s suggest-a-purchase form.
                  It&apos;s free, and it reaches readers who can&apos;t buy the
                  book.
                </span>
              </li>
              <li>
                <b className="block font-serif text-2xl font-semibold text-primary leading-tight mb-1">
                  Share an honest review.
                </b>
                <span className="font-sans text-base leading-relaxed">
                  After launch day, tell other readers what the book meant to
                  you. If you got a free advance copy, say so in your review.
                </span>
              </li>
              <li>
                <b className="block font-serif text-2xl font-semibold text-primary leading-tight mb-1">
                  Pass it along.
                </b>
                <span className="font-sans text-base leading-relaxed">
                  Share a post or a Long Money Letter, or invite someone to{" "}
                  <Link href="/circle" className="text-primary underline-offset-4 hover:underline">
                    The Long Money Circle
                  </Link>
                  .
                </span>
              </li>
              <li>
                <b className="block font-serif text-2xl font-semibold text-primary leading-tight mb-1">
                  Open a door.
                </b>
                <span className="font-sans text-base leading-relaxed">
                  Know a church, library or group of 10–30 people? Connect us
                  for a free{" "}
                  <Link href="/live" className="text-primary underline-offset-4 hover:underline">
                    There&apos;s Life Beneath the Numbers
                  </Link>{" "}
                  workshop.
                </span>
              </li>
              <li>
                <b className="block font-serif text-2xl font-semibold text-primary leading-tight mb-1">
                  Bring a friend.
                </b>
                <span className="font-sans text-base leading-relaxed">
                  Come to a Long Money Live event with someone who needs this
                  conversation.
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section
          id="sow-a-seed"
          className="scroll-mt-28 bg-primary text-primary-foreground py-16 md:py-20"
        >
          <div className="container mx-auto px-4 md:px-6 max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <p className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-accent m-0 mb-3">
                Plant a seed
              </p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-primary-foreground leading-tight m-0">
                Give, if it&apos;s on your heart.
              </h2>
              <p className="mt-4 font-sans text-lg leading-relaxed text-primary-foreground/85 m-0">
                A Sow a Seed gift of any size supports the free work: free tools
                in the Long Money Library, the Long Money Circle, and free
                community workshops.
              </p>
            </div>
            <div className="bg-background text-foreground rounded-[18px] p-8">
              <h3 className="font-serif text-2xl font-semibold text-primary m-0 mb-4">
                Sow a Seed
              </h3>
              <div
                className="flex flex-wrap items-center gap-2.5 mb-6"
                aria-label="Gift amounts offered"
              >
                {GIFT_AMOUNTS.map((amount) => (
                  <span
                    key={amount}
                    className="rounded-full bg-card px-4 py-1 font-sans text-[15px] font-semibold text-primary"
                  >
                    {amount}
                  </span>
                ))}
              </div>
              <a
                href={SOW_A_SEED_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center rounded-full bg-primary px-7 font-sans text-base font-bold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Sow a seed
              </a>
              <p className="mt-4 mb-0 font-sans text-[13px] leading-relaxed text-[#6E6676]">
                {GIFT_DISCLAIMER}
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20 text-center">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-primary leading-tight m-0">
              Thank you for planting.
            </h2>
            <p className="mt-4 mb-7 font-sans text-lg leading-relaxed text-foreground max-w-xl mx-auto">
              What we learn, overcome and receive shouldn&apos;t end with us. —
              La&apos;Toya
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/circle"
                className="inline-flex min-h-12 items-center rounded-full bg-primary px-7 font-sans text-base font-bold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Join The Long Money Circle
              </Link>
              <Link
                href="/live"
                className="inline-flex min-h-12 items-center rounded-full border-2 border-primary px-7 font-sans text-base font-bold text-primary transition-colors hover:bg-card"
              >
                See Long Money Live
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
