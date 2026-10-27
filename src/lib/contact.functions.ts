import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";

export const ENQUIRY_TOPICS = [
  "collaboration",
  "research",
  "speaking",
  "media",
  "mentorship",
  "other",
] as const;

export const TOPIC_LABELS: Record<(typeof ENQUIRY_TOPICS)[number], string> = {
  collaboration: "Collaboration / partnership",
  research: "Research partnership",
  speaking: "Speaking / workshop",
  media: "Media & press",
  mentorship: "Mentorship",
  other: "Something else",
};

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(255, "Email must be under 255 characters."),
  topic: z.enum(ENQUIRY_TOPICS),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters so I can respond properly.")
    .max(2000, "Message must be under 2000 characters."),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type EnquiryResult = { ok: true } | { ok: false; message: string };

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => {
    const parsed = enquirySchema.safeParse(input);
    if (!parsed.success) {
      const first = parsed.error.issues[0];
      return {
        ok: false as const,
        message: first?.message ?? "Please check the form and try again.",
      };
    }
    return parsed.data;
  })
  .handler(async ({ data }): Promise<EnquiryResult> => {
    // inputValidator can short-circuit with an EnquiryResult-shaped failure.
    if ("ok" in data) return data;

    const request = getRequest();
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const { rateLimit } = await import("./contact-rate.server");
    if (!rateLimit(`enquiry:${ip}`)) {
      return {
        ok: false,
        message: "Too many messages sent just now. Please wait a minute and try again.",
      };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      name: data.name,
      email: data.email,
      topic: data.topic,
      message: data.message,
    });
    if (error) {
      console.error("contact_submissions insert failed:", error.message);
      return {
        ok: false,
        message: "Something went wrong while sending. Please try again or email me directly.",
      };
    }
    return { ok: true };
  });
