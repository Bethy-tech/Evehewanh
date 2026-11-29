"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Loader2, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const serviceOptions = [
  "Brand Identity",
  "Product Design",
  "Next.js Engineering",
  "Design System",
  "Fractional Advisory",
];

const budgetOptions = [
  "$10k – $20k",
  "$20k – $40k",
  "$40k – $75k",
  "$75k+",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Product Design",
  ]);
  const [budget, setBudget] = useState("$20k – $40k");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          services: selectedServices,
          budget,
          message,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error ?? "Something went wrong. Please double-check your details."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ??
          "Thanks for reaching out — Beth will reply within two business days."
      );
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Unable to send right now. Please email hello@beth.studio.");
    }
  };

  return (
    <div className="rounded-[2rem] border border-border bg-surface-elevated p-6 sm:p-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h2 className="font-serif text-2xl text-ink sm:text-3xl">
            Tell us about your project
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Prefer email? Reach out directly anytime.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-ink cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-sage" />
              <span>Copied {siteConfig.email}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-ink-muted" />
              <span>{siteConfig.email}</span>
            </>
          )}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        <div className="space-y-2.5">
          <label className="block font-mono text-xs uppercase tracking-wider text-ink-muted">
            What are we building together?
          </label>
          <div className="flex flex-wrap gap-2">
            {serviceOptions.map((service) => {
              const active = selectedServices.includes(service);
              return (
                <button
                  key={service}
                  type="button"
                  onClick={() => toggleService(service)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-sm",
                    active
                      ? "border-accent bg-accent-soft text-accent"
                      : "border-border bg-bg text-ink-muted hover:border-ink/40 hover:text-ink"
                  )}
                >
                  {service}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-ink"
            >
              Your name *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Morgan"
              className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-ink"
            >
              Work email *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@company.com"
              className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="contact-company"
              className="block text-sm font-medium text-ink"
            >
              Company or studio
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Northstar Labs"
              className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-budget"
              className="block text-sm font-medium text-ink"
            >
              Estimated investment
            </label>
            <select
              id="contact-budget"
              name="budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
            >
              {budgetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-ink"
          >
            Project goals &amp; timeline *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share a brief overview of your product, target launch window, and what success looks like..."
            className="w-full resize-y rounded-xl border border-border bg-bg px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
          />
        </div>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={cn(
              "rounded-xl border px-4 py-3 text-sm",
              status === "success"
                ? "border-sage/30 bg-sage/10 text-sage"
                : "border-accent/30 bg-accent-soft text-accent"
            )}
          >
            {feedback}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending inquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Send project inquiry</span>
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
