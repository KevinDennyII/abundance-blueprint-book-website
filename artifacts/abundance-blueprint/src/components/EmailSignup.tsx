import { useState, type SyntheticEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { submitKitForm, type KitFormType } from "@/lib/kit-form";

type EmailSignupProps = {
  form?: KitFormType;
  title?: string;
  description?: string;
  buttonText?: string;
  reassurance?: string;
  successTitle?: string;
  successMessage?: string;
  /** Wider, shorter layout for the site footer */
  compact?: boolean;
};

const defaults: Record<
  KitFormType,
  Required<
    Pick<
      EmailSignupProps,
      | "title"
      | "description"
      | "buttonText"
      | "reassurance"
      | "successTitle"
      | "successMessage"
    >
  >
> = {
  chapter1: {
    title: "Get Chapter 1 Free",
    description:
      "Get Chapter 1 free, plus The Long Money Letter, my weekly email about the life beneath the numbers. Unsubscribe anytime.",
    buttonText: "Send Me Chapter 1",
    reassurance: "",
    successTitle: "Thank you.",
    successMessage: "Chapter 1 is on its way to your inbox.",
  },
  circle: {
    title: "Join The Long Money Circle",
    description:
      "Enter your email to join the free community and start the conversation.",
    buttonText: "Join the Circle",
    reassurance: "It's free. No spam. Just real conversations about money and what's beneath it.",
    successTitle: "You're in.",
    successMessage: "Check your inbox for next steps from The Long Money Circle.",
  },
  okayinaire: {
    title: "Become an okayinaire",
    description:
      "Get the Long Money Concepts newsletter: practical steps for building wealth that buys back your time.",
    buttonText: "Count me in!",
    reassurance: "We respect your privacy. Unsubscribe at anytime.",
    successTitle: "You're in.",
    successMessage:
      "Welcome to the okayinaires. Watch your inbox for your first letter.",
  },
  live: {
    title: "New dates are on the way.",
    description:
      "Leave your email and you'll be the first to know when a conversation is set near you.",
    buttonText: "Let me know",
    reassurance: "No spam. Just new Long Money Live dates.",
    successTitle: "Got it, thank you.",
    successMessage: "We'll let you know when new dates are set.",
  },
};

export function EmailSignup({
  form = "chapter1",
  title,
  description,
  buttonText,
  reassurance,
  successTitle,
  successMessage,
  compact = false,
}: EmailSignupProps) {
  const copy = defaults[form];
  const reassuranceText = reassurance ?? copy.reassurance;
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const result = await submitKitForm(
      email,
      form,
      form === "live" ? { tag: "long-money-live" } : undefined,
    );

    setIsSubmitting(false);

    if (result.ok) {
      setSubmitted(true);
      setEmail("");
      return;
    }

    setError(result.error);
  };

  return (
    <div
      className={
        compact
          ? "w-full bg-primary text-primary-foreground p-5 rounded-xl shadow-lg border border-primary-foreground/10"
          : "w-full max-w-md mx-auto bg-primary text-primary-foreground p-8 rounded-xl shadow-lg border border-primary-foreground/10"
      }
    >
      <div className={compact ? "mb-4 text-left" : "text-center mb-6"}>
        <h3
          className={
            compact
              ? "font-serif text-2xl mb-1 text-accent"
              : "font-serif text-3xl mb-2 text-accent"
          }
        >
          {title ?? copy.title}
        </h3>
        <p
          className={
            compact
              ? "text-sm opacity-90 leading-snug font-sans"
              : "text-sm opacity-90 leading-relaxed font-sans"
          }
        >
          {description ?? copy.description}
        </p>
      </div>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center p-4 bg-accent/10 rounded-lg border border-accent/20"
        >
          <p className="font-serif text-xl text-accent mb-1">
            {successTitle ?? copy.successTitle}
          </p>
          <p className="text-sm opacity-80">
            {successMessage ?? copy.successMessage}
          </p>
        </motion.div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className={
            compact
              ? "flex flex-col sm:flex-row gap-2 sm:items-stretch"
              : "flex flex-col gap-3"
          }
        >
          <Input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={
              compact
                ? "flex-1 bg-background/10 border-background/20 text-white placeholder:text-white/50 focus-visible:ring-accent"
                : "bg-background/10 border-background/20 text-white placeholder:text-white/50 focus-visible:ring-accent"
            }
            data-testid={`input-email-signup-${form}`}
          />
          <Button
            type="submit"
            disabled={isSubmitting}
            className={
              compact
                ? "sm:w-auto shrink-0 bg-accent text-accent-foreground hover:bg-accent/90 font-medium transition-colors px-5"
                : "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-medium transition-colors"
            }
            data-testid={`button-email-submit-${form}`}
          >
            {isSubmitting ? "Submitting..." : (buttonText ?? copy.buttonText)}
          </Button>
          {!compact ? (
            <>
              {error ? (
                <p className="text-xs text-center text-red-200" role="alert">
                  {error}
                </p>
              ) : null}
              {reassuranceText ? (
                <p className="text-xs text-center opacity-60 mt-1">
                  {reassuranceText}
                </p>
              ) : null}
            </>
          ) : null}
        </form>
      )}
      {compact ? (
        <div className="mt-2 flex flex-col gap-1">
          {error ? (
            <p className="text-xs text-red-200" role="alert">
              {error}
            </p>
          ) : null}
          {reassuranceText ? (
            <p className="text-xs opacity-60">{reassuranceText}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
