import { useEffect, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ShopifyBuyProduct } from "@/components/ShopifyBuyProduct";
import { usePageMotion } from "@/lib/page-motion";
import { PageMeta } from "@/lib/seo";
import { SHOPIFY_CRISIS_PRINT, SHOPIFY_GUIDES } from "@/lib/shopify-buy-button";
import {
  CRISIS_CARD,
  FREE_TOOL_CARDS,
  LIBRARY_SECTIONS,
  VISIBLE_EVERYDAY_TOOL_CARDS,
  VISIBLE_LIBRARY_SECTIONS,
  type LibraryCard,
  type LibrarySectionId,
} from "@/lib/library-catalog";
import { MERCH_SHOP_URL, WORKSHOP_WAITLIST_URL } from "@/lib/social";

const CARD =
  "flex h-full flex-col gap-2.5 rounded-[18px] border border-[#E8DCC0] bg-white p-5 md:p-6 text-left";

type GuideConfig = (typeof SHOPIFY_GUIDES)[keyof typeof SHOPIFY_GUIDES];

function CardKind({ children }: { children: ReactNode }) {
  return (
    <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#7D6420]">
      {children}
    </p>
  );
}

function CardAction({
  href,
  external,
  download,
  tone = "solid",
  children,
}: {
  href: string | null;
  external?: boolean;
  download?: boolean;
  tone?: "solid" | "outline";
  children: ReactNode;
}) {
  const className =
    tone === "outline"
      ? "inline-flex min-h-12 w-full items-center justify-center rounded-[10px] border border-primary bg-white px-3 text-center text-[15px] font-medium leading-snug text-primary"
      : "inline-flex min-h-12 w-full items-center justify-center rounded-[10px] bg-primary px-3 text-center text-[15px] font-medium leading-snug text-primary-foreground";

  if (!href) {
    return (
      <button type="button" className={`${className} opacity-50`} disabled>
        {children}
      </button>
    );
  }

  if (download) {
    return (
      <a href={href} download className={className}>
        {children}
      </a>
    );
  }

  if (external || href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function LibraryItemCard({ card }: { card: LibraryCard }) {
  return (
    <article className={CARD}>
      <CardKind>{card.kind}</CardKind>
      <h3 className="font-serif text-[1.5rem] leading-[1.15] font-semibold text-primary">
        {card.title}
      </h3>
      <p className="text-[15px] leading-relaxed text-[#5E534B]">{card.audience}</p>
      <p className="text-sm font-medium text-primary">{card.price}</p>
      <div className="mt-auto flex flex-col gap-2">
        <CardAction
          href={card.href}
          external={card.external}
          download={card.download}
        >
          {card.actionLabel}
        </CardAction>
        {card.secondaryAction ? (
          <CardAction
            href={card.secondaryAction.href}
            external={card.secondaryAction.external}
            download={card.secondaryAction.download}
            tone="outline"
          >
            {card.secondaryAction.label}
          </CardAction>
        ) : null}
      </div>
    </article>
  );
}

function GuideCard({
  guide,
  onSeeGuide,
}: {
  guide: GuideConfig;
  onSeeGuide: (guide: GuideConfig) => void;
}) {
  return (
    <article className={CARD}>
      <div className="flex items-center justify-between gap-3">
        <CardKind>{guide.eyebrow}</CardKind>
        {guide.badgeTone === "new" ? (
          <span className="rounded-full bg-secondary px-2.5 py-1 font-sans text-[11px] font-semibold text-primary">
            NEW
          </span>
        ) : null}
      </div>
      <h3 className="font-serif text-[1.5rem] leading-[1.15] font-semibold text-primary">
        {guide.title}
      </h3>
      <p className="text-[15px] leading-relaxed text-[#5E534B]">{guide.audience}</p>
      <p className="text-sm font-medium text-primary">{guide.priceLabel}</p>
      <button
        type="button"
        className="mt-auto inline-flex min-h-12 w-full items-center justify-center rounded-[10px] bg-primary px-3 text-[15px] font-medium text-primary-foreground"
        onClick={() => onSeeGuide(guide)}
      >
        See the guide
      </button>
    </article>
  );
}

function CardRow({
  columns,
  swipeCount,
  hideSwipeHint = false,
  children,
}: {
  columns: 3 | 4;
  swipeCount: number;
  hideSwipeHint?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      {hideSwipeHint ? null : (
        <p className="mb-3 text-right text-[13px] text-[#6E6259] md:hidden">
          {swipeCount} · swipe →
        </p>
      )}
      <div
        className={`library-card-row ${
          columns === 3 ? "library-card-row-3" : "library-card-row-4"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export default function Library() {
  const { fadeInUp, staggerContainer } = usePageMotion();
  const [activeSection, setActiveSection] = useState<LibrarySectionId>("free");
  const [selectedGuide, setSelectedGuide] = useState<GuideConfig | null>(null);

  useEffect(() => {
    const sections = LIBRARY_SECTIONS.map((section) =>
      document.getElementById(section.id),
    ).filter((node): node is HTMLElement => node !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = visible?.target.id;
        if (id && LIBRARY_SECTIONS.some((section) => section.id === id)) {
          setActiveSection(id as LibrarySectionId);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <PageMeta path="/library" />
      <Navbar />

      <main className="flex-1 pt-[5.75rem] md:pt-36">
        <aside
          aria-labelledby="library-free-courses-heading"
          className="border-y border-[#E6D3A8] bg-[#F4E6CD]"
        >
          <div className="container mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5 md:flex-nowrap md:gap-6 md:px-6 md:py-3.5">
            <h2
              id="library-free-courses-heading"
              className="w-full font-serif text-[0.95rem] leading-tight font-semibold text-primary md:w-auto md:text-lg"
            >
              Want all the free email courses?
            </h2>
            <p className="min-w-0 flex-1 text-[12px] leading-snug text-[#5E534B] md:text-sm">
              Sign up once and get all four, one at a time.
            </p>
            <a
              href="https://longmoneyconcepts.com/free"
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-[10px] bg-primary px-3 text-[13px] font-medium text-primary-foreground md:min-h-12 md:px-5 md:text-[15px]"
            >
              Start my first course
            </a>
          </div>
        </aside>

        <section className="pb-16 md:pb-24">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="pt-4 md:pt-14 pb-4 md:pb-7 flex flex-col gap-2.5 md:gap-3.5"
            >
              <motion.p
                variants={fadeInUp}
                className="font-sans text-xs font-semibold tracking-[0.22em] uppercase text-[#7D6420]"
              >
                Guides, tools &amp; programs
              </motion.p>
              <motion.h1
                variants={fadeInUp}
                className="font-serif text-[2.6rem] md:text-6xl leading-[1.05] font-semibold text-primary"
              >
                The Long Money Library
              </motion.h1>
              <motion.p
                variants={fadeInUp}
                className="text-base md:text-lg text-[#5E534B] leading-relaxed max-w-2xl"
              >
                Guides, tools, and programs that map back to the HEALS™
                framework, and the work of building real financial harmony.
              </motion.p>
            </motion.div>
          </div>

          <nav
            aria-label="Library sections"
            className="sticky top-[5.25rem] md:top-[7rem] z-40 border-b border-[#EDE3CF] bg-background/95 backdrop-blur-md"
          >
            <div className="container mx-auto max-w-6xl px-4 md:px-6">
              <div className="library-section-tabs flex gap-2 overflow-x-auto py-3 md:flex-wrap md:overflow-visible">
                {VISIBLE_LIBRARY_SECTIONS.map((section) => {
                  const active = activeSection === section.id;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className={`shrink-0 rounded-full border px-4 py-3 text-sm font-medium transition-colors ${
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-[#E1D3B3] bg-white text-primary hover:border-primary/40"
                      }`}
                    >
                      {section.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </nav>

          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <section id="free" className="scroll-mt-40 md:scroll-mt-48 pt-5 md:pt-14 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <p className="font-sans text-xs font-semibold tracking-[0.22em] uppercase text-[#7D6420]">
                  Free · Start here
                </p>
                <p className="text-[15px] leading-relaxed text-[#5E534B]">
                  No cost, no catch. Start with whichever fits where you are this
                  week.
                </p>
              </div>

              <article className="rounded-[18px] border border-[#E6D3A8] bg-[#F4E6CD] p-6 md:px-9 md:py-8 flex flex-col md:flex-row md:items-center gap-5 md:gap-7">
                <div className="flex-1 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-serif text-[1.85rem] md:text-[2.1rem] leading-[1.15] font-semibold text-primary">
                      {CRISIS_CARD.title}
                    </h2>
                    <span className="rounded-full bg-primary px-3 py-2 font-sans text-xs font-medium tracking-[0.1em] text-white">
                      FREE
                    </span>
                  </div>
                  <p className="text-[15px] leading-relaxed text-[#5E534B]">
                    {CRISIS_CARD.audience}
                  </p>
                  <p className="text-sm leading-relaxed text-[#5E534B]">
                    {CRISIS_CARD.includes}
                  </p>
                </div>
                <div className="flex w-full flex-col gap-2 md:w-[280px]">
                  <Link
                    href={CRISIS_CARD.href}
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-[10px] bg-primary px-3 text-center text-[15px] font-medium leading-snug text-primary-foreground"
                  >
                    {CRISIS_CARD.actionLabel}
                  </Link>
                  <ShopifyBuyProduct
                    className="shopify-buy-slot shopify-buy-slot-card"
                    productId={SHOPIFY_CRISIS_PRINT.productId}
                    variantId={SHOPIFY_CRISIS_PRINT.variantId}
                    nodeId={SHOPIFY_CRISIS_PRINT.nodeId}
                    buttonText={SHOPIFY_CRISIS_PRINT.buttonText}
                    tone="outline"
                    layout="card"
                  />
                </div>
              </article>

              <div className="flex items-baseline justify-between gap-3 md:hidden">
                <h2 className="font-serif text-[1.35rem] font-semibold text-primary">
                  More free tools
                </h2>
                <p className="text-[13px] text-[#6E6259]">
                  {FREE_TOOL_CARDS.length} · swipe →
                </p>
              </div>
              <CardRow columns={4} swipeCount={FREE_TOOL_CARDS.length} hideSwipeHint>
                {FREE_TOOL_CARDS.map((card) => (
                  <LibraryItemCard key={card.id} card={card} />
                ))}
              </CardRow>
            </section>

            {VISIBLE_EVERYDAY_TOOL_CARDS.length > 0 ? (
              <section id="tools" className="scroll-mt-40 md:scroll-mt-48 pt-10 md:pt-14 flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <p className="font-sans text-xs font-semibold tracking-[0.22em] uppercase text-[#7D6420]">
                    Everyday Tools
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#5E534B]">
                    Small tools for the money moments that come up every month.
                  </p>
                </div>
                <CardRow
                  columns={4}
                  swipeCount={VISIBLE_EVERYDAY_TOOL_CARDS.length}
                >
                  {VISIBLE_EVERYDAY_TOOL_CARDS.map((card) => (
                    <LibraryItemCard key={card.id} card={card} />
                  ))}
                </CardRow>
              </section>
            ) : null}

            <section id="guides" className="scroll-mt-40 md:scroll-mt-48 pt-10 md:pt-14 flex flex-col gap-5">
              <p className="font-sans text-xs font-semibold tracking-[0.22em] uppercase text-[#7D6420]">
                Guides
              </p>
              <CardRow columns={3} swipeCount={Object.keys(SHOPIFY_GUIDES).length}>
                {(Object.values(SHOPIFY_GUIDES) as GuideConfig[]).map((guide) => (
                  <GuideCard
                    key={guide.productId}
                    guide={guide}
                    onSeeGuide={setSelectedGuide}
                  />
                ))}
              </CardRow>
              <p className="text-sm leading-relaxed text-[#5E534B]">
                Print prices plus MD sales tax.{" "}
                <strong className="text-primary">Bought a guide?</strong> Join{" "}
                <Link
                  href="/libraryhours"
                  className="text-primary underline-offset-4 hover:underline"
                >
                  Library Hours
                </Link>
                , a free monthly Q&amp;A, or book a{" "}
                <Link
                  href="/walkthrough"
                  className="text-primary underline-offset-4 hover:underline"
                >
                  Guide Walkthrough
                </Link>{" "}
                ($149).
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-10 md:pt-14">
              <section id="programs" className="scroll-mt-40 md:scroll-mt-48 flex flex-col gap-5">
                <p className="font-sans text-xs font-semibold tracking-[0.22em] uppercase text-[#7D6420]">
                  Programs
                </p>
                <article className={CARD}>
                  <CardKind>Self-paced · Coming soon</CardKind>
                  <h3 className="font-serif text-[1.5rem] leading-[1.15] font-semibold text-primary">
                    Financial Foundations Workshop
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#5E534B]">
                    Build real confidence with structure and clear guidance,
                    grounded in the same five foundations, on your own schedule.
                  </p>
                  <p className="text-sm font-medium text-primary">$97</p>
                  {WORKSHOP_WAITLIST_URL ? (
                    <CardAction href={WORKSHOP_WAITLIST_URL} external>
                      Join the waitlist
                    </CardAction>
                  ) : (
                    <Button variant="outline" disabled className="mt-auto min-h-12 rounded-[10px]">
                      Join the waitlist
                    </Button>
                  )}
                </article>
              </section>

              <section id="shop" className="scroll-mt-40 md:scroll-mt-48 flex flex-col gap-5">
                <p className="font-sans text-xs font-semibold tracking-[0.22em] uppercase text-[#7D6420] md:text-[#7D6420]">
                  Shop
                </p>
                <article className="flex h-full flex-col gap-2.5 rounded-[18px] bg-primary p-6 text-left">
                  <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#EFD88A] md:hidden">
                    Merch
                  </p>
                  <h2 className="font-serif text-[1.75rem] leading-[1.15] font-semibold text-white">
                    Long Money Shop
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#E6DDF0]">
                    Everyday pieces carrying the words already part of how you
                    think about money.
                  </p>
                  <a
                    href={MERCH_SHOP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto self-start py-3 text-[15px] font-medium text-[#EFD88A]"
                  >
                    Visit the shop →
                  </a>
                </article>
              </section>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <Dialog
        open={selectedGuide !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedGuide(null);
        }}
      >
        <DialogContent className="bg-background sm:rounded-[18px]">
          {selectedGuide ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl text-primary">
                  {selectedGuide.title}
                </DialogTitle>
                <DialogDescription className="text-[#5E534B]">
                  Choose digital or print. Print prices plus MD sales tax.
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-lg bg-white border border-[#E8DCC0] px-4 py-4 flex flex-col gap-2">
                  <p className="font-sans text-[10px] tracking-wider uppercase text-[#7D6420]">
                    Digital
                  </p>
                  <p className="font-serif text-lg text-primary">
                    {selectedGuide.digital.priceLabel}
                  </p>
                  <ShopifyBuyProduct
                    className="mt-auto shopify-buy-slot"
                    productId={selectedGuide.productId}
                    variantId={selectedGuide.digital.variantId}
                    nodeId={selectedGuide.digital.nodeId}
                    buttonText={selectedGuide.digital.buttonText}
                    tone="solid"
                  />
                </div>
                <div className="rounded-lg bg-white border border-[#E8DCC0] px-4 py-4 flex flex-col gap-2">
                  <p className="font-sans text-[10px] tracking-wider uppercase text-[#7D6420]">
                    Print
                  </p>
                  <p className="text-sm text-primary">
                    {selectedGuide.print.priceLabel}
                  </p>
                  <ShopifyBuyProduct
                    className="mt-auto shopify-buy-slot"
                    productId={selectedGuide.productId}
                    variantId={selectedGuide.print.variantId}
                    nodeId={selectedGuide.print.nodeId}
                    buttonText={selectedGuide.print.buttonText}
                    tone="outline"
                  />
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
