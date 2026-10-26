import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ENQUIRY_TOPICS, TOPIC_LABELS, submitEnquiry, type EnquiryResult } from "@/lib/contact.functions";
import { Reveal, Section, SectionHeading } from "./primitives";

type Status = "idle" | "sending" | "sent" | "error";

const inputClasses =
  "w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-all duration-300 focus:border-accent/70 focus:shadow-[0_0_0_3px_color-mix(in_srgb,currentColor_10%,transparent)]";

export function EnquiryForm() {
  const submit = useServerFn(submitEnquiry);
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const raw = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      topic: String(formData.get("topic") ?? "other"),
      message: String(formData.get("message") ?? ""),
    };

    setStatus("sending");
    setFeedback("");
    const result: EnquiryResult = await submit({ data: raw });
    if (result.ok) {
      setStatus("sent");
      form.reset();
    } else {
      setStatus("error");
      setFeedback(result.message);
    }
  }

  return (
    <Section id="send-message">
      <SectionHeading
        eyebrow="Send a Message"
        title="Or Write to Me Directly."
        lead="Tell me who you are and what you have in mind — I read every message and reply personally."
      />
      <Reveal delay={100} className="mt-12 max-w-2xl">
        {status === "sent" ? (
          <div className="panel border-gradient p-8 text-center" role="status">
            <span aria-hidden className="grid mx-auto size-12 place-items-center rounded-full border border-accent/60 bg-accent-soft text-xl text-accent">
              ✓
            </span>
            <h3 className="text-prism mt-4 text-xl font-semibold">Message received.</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Thank you for reaching out — I'll get back to you soon. For anything urgent, email works fastest.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-6 rounded-full border border-border px-5 py-2 text-xs font-medium text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="panel p-6 md:p-8" noValidate={false}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-xs font-medium tracking-wide text-muted-foreground">Your name</span>
                <input name="name" type="text" required minLength={2} maxLength={100} placeholder="Full name" className={inputClasses} />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-medium tracking-wide text-muted-foreground">Email</span>
                <input name="email" type="email" required maxLength={255} placeholder="you@example.com" className={inputClasses} />
              </label>
            </div>
            <label className="mt-4 grid gap-1.5">
              <span className="text-xs font-medium tracking-wide text-muted-foreground">Topic</span>
              <select name="topic" defaultValue="collaboration" className={inputClasses}>
                {ENQUIRY_TOPICS.map((topic) => (
                  <option key={topic} value={topic} className="bg-background">
                    {TOPIC_LABELS[topic]}
                  </option>
                ))}
              </select>
            </label>
            <label className="mt-4 grid gap-1.5">
              <span className="text-xs font-medium tracking-wide text-muted-foreground">Message</span>
              <textarea
                name="message"
                required
                minLength={20}
                maxLength={2000}
                rows={5}
                placeholder="What would you like to discuss?"
                className={`${inputClasses} resize-y`}
              />
            </label>
            {status === "error" ? (
              <p role="alert" className="mt-4 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {feedback}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={status === "sending"}
              className="group relative mt-6 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {status === "sending" ? "Sending…" : "Send Message"}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
            <p className="mt-4 text-xs text-muted-foreground">
              Your message goes straight to my inbox records — no newsletters, no sharing.
            </p>
          </form>
        )}
      </Reveal>
    </Section>
  );
}
