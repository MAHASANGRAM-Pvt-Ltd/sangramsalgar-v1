import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { MessageCircle, X } from "lucide-react";

import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { PROFILE } from "@/lib/portfolio-data";

const SUGGESTIONS = [
  "What is AgriSmart?",
  "Tell me about MAHASANGRAM",
  "How can we collaborate?",
];

function Panel({ onClose }: { onClose: () => void }) {
  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const [input, setInput] = useState("");
  const busy = status === "submitted" || status === "streaming";

  const submit = (text: string) => {
    const value = text.trim();
    if (!value || busy) return;
    sendMessage({ text: value });
    setInput("");
  };

  return (
    <div
      className="panel fixed right-4 bottom-4 z-90 flex h-[min(34rem,80vh)] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden p-0"
      style={{ animation: "fade-rise 0.35s ease-out both" }}
    >
      <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div>
          <p className="eyebrow">Ask about Sangram</p>
          <p className="text-xs text-muted-foreground">Answers based on this portfolio</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close assistant"
          className="rounded-full border border-border p-1.5 transition-colors hover:border-accent/60 hover:text-accent"
        >
          <X className="size-4" />
        </button>
      </header>

      <Conversation className="flex-1">
        <ConversationContent className="gap-5 p-4">
          {messages.length === 0 ? (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Hi — ask me anything about {PROFILE.shortName}&apos;s work, projects, experience or how to
                get in touch.
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => submit(s)}
                    className="rounded-full border border-border px-3 py-1.5 text-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {messages.map((message) => (
            <Message from={message.role} key={message.id}>
              <MessageContent
                variant={message.role === "user" ? "contained" : "flat"}
                className={message.role === "user" ? "bg-primary text-primary-foreground" : ""}
              >
                {message.parts.map((part, i) =>
                  part.type === "text" ? (
                    <MessageResponse key={i}>{part.text}</MessageResponse>
                  ) : null,
                )}
              </MessageContent>
            </Message>
          ))}

          {status === "submitted" ? <Shimmer className="text-sm">Thinking...</Shimmer> : null}
          {error ? (
            <p className="text-sm text-destructive">
              {error.message || "The assistant is unavailable right now."} You can email{" "}
              {PROFILE.email} instead.
            </p>
          ) : null}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div className="border-t border-border p-3">
        <PromptInput
          onSubmit={(_, event) => {
            event.preventDefault();
            submit(input);
          }}
        >
          <PromptInputTextarea
            value={input}
            onChange={(e) => setInput(e.currentTarget.value)}
            placeholder="Ask a question..."
          />
          <PromptInputFooter className="justify-end">
            <PromptInputSubmit status={status} disabled={!input.trim() && !busy} />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
}

export function Assistant() {
  const [open, setOpen] = useState(false);

  if (open) return <Panel onClose={() => setOpen(false)} />;

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="glow-hover fixed right-4 bottom-4 z-90 flex items-center gap-2 rounded-full border border-accent/40 bg-surface-2/90 px-4 py-3 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/70 hover:text-accent"
      aria-label="Open the portfolio assistant"
    >
      <MessageCircle className="size-4 text-accent" />
      <span className="hidden sm:inline">Ask about my work</span>
    </button>
  );
}
