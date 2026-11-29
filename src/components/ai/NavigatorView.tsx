"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Lock,
  MessageSquareHeart,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { defaultNavigatorProvider } from "@/features/ai/provider";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import type { NavigatorMessage } from "@/types/shecanreach";

export function NavigatorView() {
  const { language, services, t } = useApp();
  const [messages, setMessages] = useState<NavigatorMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const msgCounterRef = useRef(0);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const askQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    msgCounterRef.current += 1;
    const userMsg: NavigatorMessage = {
      id: `user-${msgCounterRef.current}`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const reply = await defaultNavigatorProvider.respond(trimmed, {
        language,
        services,
        history: nextHistory,
      });

      msgCounterRef.current += 1;
      const assistantMsg: NavigatorMessage = {
        id: `assistant-${msgCounterRef.current}`,
        role: "assistant",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        ...reply,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void askQuestion(input);
  };

  const clearConversation = () => {
    setMessages([]);
    setInput("");
  };

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left column: Intro + Privacy + Directory link */}
          <div className="space-y-6 lg:col-span-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-violet/25 bg-lavender px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-plum">
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>{t.navigator.localModeBadge}</span>
              </div>
              <h1 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-plum sm:text-4xl">
                {t.navigator.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {t.navigator.subtitle}
              </p>
            </div>

            <div className="rounded-2xl border border-violet/20 bg-lavender/65 p-5">
              <p className="flex items-center gap-2 text-sm font-bold text-plum">
                <Sparkles className="h-4 w-4 text-violet" aria-hidden="true" />
                <span>{t.navigator.privacyBoxTitle}</span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink sm:text-sm">
                {t.navigator.privacyBoxBody}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button href="/support" variant="primary" size="md" className="w-full sm:w-auto">
                <span>{t.navigator.browseDirectory}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              {messages.length > 0 && (
                <Button
                  onClick={clearConversation}
                  variant="outline"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.navigator.clearChat}</span>
                </Button>
              )}
            </div>
          </div>

          {/* Right column: Conversation Interface */}
          <div className="lg:col-span-8">
            <div className="flex min-h-[34rem] flex-col justify-between rounded-3xl border border-border bg-surface-elevated shadow-sm">
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-plum text-white">
                    <MessageSquareHeart className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-plum">
                      {t.nav.navigator}
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      {defaultNavigatorProvider.displayName}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={clearConversation}
                  disabled={messages.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-plum hover:text-plum disabled:opacity-40 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{t.navigator.clearChat}</span>
                </button>
              </div>

              {/* Messages Feed */}
              <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
                {/* Welcome Bubble */}
                <div className="max-w-xl rounded-2xl rounded-tl-sm border border-border bg-surface p-4 text-sm leading-relaxed text-ink">
                  {t.navigator.welcomeMessage}
                </div>

                {/* Suggested Chips */}
                <div>
                  <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    {t.navigator.suggestedLabel}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {t.navigator.suggestedQuestions.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => void askQuestion(question)}
                        className="rounded-full border border-violet/25 bg-bg px-3.5 py-1.5 text-left text-xs font-medium text-plum transition-colors hover:border-plum hover:bg-lavender cursor-pointer"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Conversation Thread */}
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex flex-col",
                      msg.role === "user" ? "items-end" : "items-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-xl rounded-2xl px-4 py-3.5 text-sm leading-relaxed whitespace-pre-line",
                        msg.role === "user"
                          ? "rounded-tr-sm bg-plum text-white"
                          : "rounded-tl-sm border border-border bg-surface text-ink"
                      )}
                    >
                      {msg.piiDetected && (
                        <div className="mb-3 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-50 p-2.5 text-xs text-amber-900">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{t.navigator.piiWarning}</span>
                        </div>
                      )}

                      {msg.safetyNotice && (
                        <div className="mb-3 flex items-start gap-2 rounded-xl border border-plum/25 bg-lavender p-2.5 text-xs font-semibold text-plum">
                          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{msg.safetyNotice}</span>
                        </div>
                      )}

                      <p>{msg.content}</p>

                      {msg.references && msg.references.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2 border-t border-border/70 pt-3">
                          {msg.references.map((ref) => (
                            <Link
                              key={ref.id}
                              href={ref.href}
                              className="inline-flex items-center gap-1 rounded-full bg-surface-elevated px-3 py-1 text-xs font-medium text-plum shadow-2xs transition-colors hover:bg-lavender"
                            >
                              <span>{ref.label}</span>
                              <ArrowRight className="h-3 w-3" aria-hidden="true" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                    <span className="mt-1 px-1 font-mono text-[10px] text-ink-muted">
                      {msg.timestamp}
                    </span>
                  </div>
                ))}

                {loading && (
                  <div className="max-w-xs rounded-2xl rounded-tl-sm border border-border bg-surface px-4 py-3 text-xs text-ink-muted">
                    Preparing guidance from approved prototype knowledge...
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              {/* Input Form */}
              <form
                onSubmit={handleSubmit}
                className="border-t border-border p-4 sm:px-6"
              >
                <div className="flex items-center gap-2">
                  <label htmlFor="navigator-input" className="sr-only">
                    {t.navigator.inputPlaceholder}
                  </label>
                  <input
                    id="navigator-input"
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={t.navigator.inputPlaceholder}
                    className="flex-1 rounded-full border border-border bg-bg px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-plum focus:outline-none"
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={!input.trim() || loading}
                  >
                    <span>{t.navigator.send}</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
