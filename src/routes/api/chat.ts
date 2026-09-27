import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";
import {
  AGRISMART_FEATURES,
  AGRISMART_FLOW,
  AWARDS,
  CIVIC_WORK,
  COLLABORATE_AREAS,
  EXPERIENCE,
  FAQ,
  FOCUS_AREAS,
  METRICS,
  PROFILE,
  PROJECTS,
  SPEAKING_ENGAGEMENTS,
  SPEAKING_TOPICS,
  TIMELINE,
} from "@/lib/portfolio-data";

function buildSystemPrompt() {
  return [
    `You are the assistant on the personal portfolio of ${PROFILE.name} (${PROFILE.roles.join(", ")}), founder of ${PROFILE.company} (founded ${PROFILE.founded}), based in ${PROFILE.location}.`,
    `Answer questions from visitors about his work, projects, experience, achievements and how to collaborate.`,
    `Rules: only use the facts below. If something is not covered, say you do not have that detail and suggest emailing ${PROFILE.email} or visiting the Contact page. Never invent facts, dates, numbers or links. Keep answers short (2-5 sentences or a small bullet list), warm and professional. Use markdown. Suggest relevant pages: /about, /projects, /projects/agrismart, /experience, /speaking, /contact.`,
    `CONTACT: email ${PROFILE.email}, phone ${PROFILE.phone}, LinkedIn ${PROFILE.linkedin}.`,
    `HEADLINE: ${PROFILE.headline} — ${PROFILE.sub}`,
    `FOCUS AREAS: ${FOCUS_AREAS.join("; ")}`,
    `KEY NUMBERS: ${METRICS.map((m) => `${"raw" in m ? m.raw : m.value}${m.suffix ?? ""} ${m.label}`).join("; ")}`,
    `TIMELINE: ${JSON.stringify(TIMELINE)}`,
    `PROJECTS: ${JSON.stringify(PROJECTS)}`,
    `AGRISMART ARCHITECTURE (pipeline steps): ${JSON.stringify(AGRISMART_FLOW)}`,
    `AGRISMART CAPABILITIES: ${AGRISMART_FEATURES.join("; ")}`,
    `CIVIC WORK: ${JSON.stringify(CIVIC_WORK)}`,
    `EXPERIENCE: ${JSON.stringify(EXPERIENCE)}`,
    `AWARDS: ${JSON.stringify(AWARDS)}`,
    `SPEAKING TOPICS: ${JSON.stringify(SPEAKING_TOPICS)}`,
    `SPEAKING ENGAGEMENTS: ${JSON.stringify(SPEAKING_ENGAGEMENTS)}`,
    `COLLABORATION: ${JSON.stringify(COLLABORATE_AREAS)}`,
    `FAQ: ${JSON.stringify(FAQ)}`,
  ].join("\n\n");
}

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env["LOVABLE_API_KEY"];
        if (!apiKey) {
          return new Response(
            JSON.stringify({ error: "The assistant is not configured yet." }),
            { status: 500, headers: { "content-type": "application/json" } },
          );
        }

        const { messages } = (await request.json()) as { messages: UIMessage[] };
        const gateway = createLovableAiGatewayProvider(apiKey);

        const result = streamText({
          model: gateway("google/gemini-3.7-flash"),
          system: buildSystemPrompt(),
          messages: await convertToModelMessages(messages ?? []),
        });

        return result.toUIMessageStreamResponse({
          onError: (error) =>
            error instanceof Error ? error.message : "The assistant is unavailable right now.",
        });
      },
    },
  },
});
