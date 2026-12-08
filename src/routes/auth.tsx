import { useEffect, useState } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

const TITLE = "Sign in | Sangram Salgar";
const DESCRIPTION = "Sign in to manage the blog on sangramsalgar.lovable.app.";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  // The magic link returns to /auth with a session in the URL hash;
  // supabase-js picks it up and fires SIGNED_IN — then head to the admin.
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN") navigate({ to: "/blog/admin", replace: true });
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const sendLink = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!value || state === "sending") return;
    setState("sending");
    setError("");
    const { error: err } = await supabase.auth.signInWithOtp({
      email: value,
      options: { emailRedirectTo: `${window.location.origin}/auth` },
    });
    if (err) {
      setError(
        err.message.includes("rate limit")
          ? "Too many sign-in emails sent. Please wait a minute and try again."
          : "Could not send the sign-in link. Please try again.",
      );
      setState("error");
      return;
    }
    setState("sent");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="panel w-full max-w-md p-8">
        <Link to="/" className="font-display text-[0.72rem] font-bold tracking-[0.24em] hover:text-accent">
          SANGRAM SALGAR
        </Link>
        <p className="eyebrow mt-8 text-accent-soft-glow">Blog admin</p>
        <h1 className="mt-2 text-2xl font-semibold">Sign in to manage posts</h1>

        {state === "sent" ? (
          <div className="mt-6 space-y-3">
            <p className="text-sm leading-relaxed text-muted-foreground">
              A sign-in link is on its way to <span className="text-foreground">{email}</span>. Open it on this device
              to continue.
            </p>
            <button
              type="button"
              onClick={() => setState("idle")}
              className="text-xs text-accent hover:underline"
            >
              Use a different email
            </button>
          </div>
        ) : (
          <form onSubmit={sendLink} className="mt-6 space-y-4">
            <label className="block text-sm">
              <span className="text-muted-foreground">Email address</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent/60"
              />
            </label>
            {error ? <p className="text-sm text-red-400">{error}</p> : null}
            <button
              type="submit"
              disabled={state === "sending"}
              className="w-full rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110 disabled:opacity-60"
            >
              {state === "sending" ? "Sending…" : "Email me a sign-in link"}
            </button>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Only the blog owner's account can publish posts. Everyone else signing in sees the public site only.
            </p>
          </form>
        )}

        <Link to="/" className="mt-8 inline-block text-xs text-muted-foreground hover:text-accent">
          ← Back to portfolio
        </Link>
      </div>
    </div>
  );
}
