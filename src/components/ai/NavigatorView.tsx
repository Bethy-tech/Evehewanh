"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Mic,
  RotateCcw,
  Send,
  ShieldAlert,
  Square,
  Volume2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { defaultNavigatorProvider } from "@/features/ai/provider";
import { cn } from "@/lib/utils";
import type { LanguageCode, NavigatorMessage } from "@/types/shecanreach";

type VoiceState = "ready" | "listening" | "processing" | "speaking" | "error";

interface BrowserRecognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: {
    results: ArrayLike<ArrayLike<{ transcript: string }>>;
  }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

type BrowserRecognitionConstructor = new () => BrowserRecognition;
type TalkCopy = {
  suggestions: string[];
  placeholder: string;
  send: string;
  ready: string;
  listening: string;
  processing: string;
  speaking: string;
  errorStatus: string;
  voiceUnavailable: string;
  permissionDenied: string;
  recognitionError: string;
  networkError: string;
  noSpeech: string;
  languageNotSupported: string;
  serviceDenied: string;
  audioCaptureError: string;
  startError: string;
  speechNote: string;
  oromoNote: string;
  stopListening: string;
  startListening: string;
  repeat: string;
  clear: string;
};

const COPY: Record<"en" | "am" | "om", TalkCopy> = {
  en: {
    suggestions: ["What is GBV?", "I need help.", "What are my rights?"],
    placeholder: "Write a message...",
    send: "Send message",
    ready: "Ready",
    listening: "Listening",
    processing: "Thinking",
    speaking: "Speaking",
    errorStatus: "Voice needs attention",
    voiceUnavailable: "Voice is unavailable. You can type instead.",
    permissionDenied: "Microphone permission denied. You can type instead.",
    recognitionError: "Could not recognize speech. Try again or type.",
    networkError: "Speech recognition could not reach its service (network). Check your connection or type instead.",
    noSpeech: "No speech was detected (no-speech). Try again or type instead.",
    languageNotSupported: "This browser's speech service does not support the selected language (language-not-supported). You can type instead.",
    serviceDenied: "The browser blocked its speech recognition service (service-not-allowed). You can type instead.",
    audioCaptureError: "The microphone audio could not be captured (audio-capture). Check access or type instead.",
    startError: "Could not start the microphone. Check its permission or type instead.",
    speechNote: "Speech recognition is handled by your browser or device.",
    oromoNote: "Oromo text responses may appear in English.",
    stopListening: "Stop listening",
    startListening: "Start voice input",
    repeat: "Repeat response",
    clear: "Clear conversation",
  },
  am: {
    suggestions: ["GBV ምንድን ነው?", "እርዳታ እፈልጋለሁ።", "መብቶቼ ምንድን ናቸው?"],
    placeholder: "መልዕክት ይጻፉ...",
    send: "መልዕክት ላክ",
    ready: "ዝግጁ",
    listening: "በማዳመጥ ላይ",
    processing: "በማሰብ ላይ",
    speaking: "በመናገር ላይ",
    errorStatus: "የድምፅ አገልግሎቱ ችግር አጋጥሞታል",
    voiceUnavailable: "ድምፅ አልተገኘም። መጻፍ ይችላሉ።",
    permissionDenied: "የማይክሮፎን ፈቃድ አልተሰጠም። መጻፍ ይችላሉ።",
    recognitionError: "ድምፁን መለየት አልተቻለም። እንደገና ይሞክሩ ወይም ይጻፉ።",
    networkError: "የድምፅ ማወቂያ አገልግሎቱ ከኔትወርክ ጋር መገናኘት አልቻለም (network)። ግንኙነቱን ያረጋግጡ ወይም ይጻፉ።",
    noSpeech: "ድምፅ አልተሰማም (no-speech)። እንደገና ይሞክሩ ወይም ይጻፉ።",
    languageNotSupported: "የአሳሹ የድምፅ ማወቂያ አገልግሎት የተመረጠውን ቋንቋ አይደግፍም (language-not-supported)። ይጻፉ።",
    serviceDenied: "አሳሹ የድምፅ ማወቂያ አገልግሎቱን ከልክሏል (service-not-allowed)። ይጻፉ።",
    audioCaptureError: "የማይክሮፎኑን ድምፅ መቅረጽ አልተቻለም (audio-capture)። ፈቃዱን ያረጋግጡ ወይም ይጻፉ።",
    startError: "ማይክሮፎኑን ማስጀመር አልተቻለም። ፈቃዱን ያረጋግጡ ወይም ይጻፉ።",
    speechNote: "የድምፅ ማወቂያ በአሳሽዎ ወይም በመሣሪያዎ ይሰራል።",
    oromoNote: "የኦሮምኛ ጽሑፍ ምላሾች በእንግሊዝኛ ሊታዩ ይችላሉ።",
    stopListening: "ማዳመጥ አቁም",
    startListening: "ድምፅ ጀምር",
    repeat: "ምላሹን ድገም",
    clear: "ውይይቱን አጽዳ",
  },
  om: {
    suggestions: ["GBV jechuun maal?", "Gargaarsa nan barbaada.", "Mirgi koo maal fa'i?"],
    placeholder: "Ergaa barreessi...",
    send: "Ergaa ergi",
    ready: "Qophaa'e",
    listening: "Dhaggeeffachaa jira",
    processing: "Yaadaa jira",
    speaking: "Dubachaa jira",
    errorStatus: "Tajaajilli sagalee rakkoo qaba",
    voiceUnavailable: "Sagaleen hin hojjenne. Barreessuu dandeessa.",
    permissionDenied: "Hayyamni maayikirofoonii hin kennamne. Barreessuu dandeessa.",
    recognitionError: "Sagalee hubachuun hin danda'amne. Irra deebi'i ykn barreessi.",
    networkError: "Tajaajilli sagalee networkiin wal qunnamuu hin dandeenye (network). Walqabsiisa ilaali ykn barreessi.",
    noSpeech: "Sagaleen hin dhaga'amne (no-speech). Irra deebi'i ykn barreessi.",
    languageNotSupported: "Tajaajilli sagalee biraawzarii afaan filatame kana hin deeggaru (language-not-supported). Barreessi.",
    serviceDenied: "Biraawzariin tajaajila sagalee dhowwe (service-not-allowed). Barreessi.",
    audioCaptureError: "Sagalee maayikirofoonii qabachuun hin danda'amne (audio-capture). Hayyama ilaali ykn barreessi.",
    startError: "Maayikirofoonii banuun hin danda'amne. Hayyama isaa mirkaneessi ykn barreessi.",
    speechNote: "Sagalee beekuun biraawzarii ykn meeshaa kee irratti raawwatama.",
    oromoNote: "Deebiin barreeffamaa Afaan Oromoo yeroo tokko tokko Ingiliffaan mul'achuu danda'a.",
    stopListening: "Dhaggeeffachuu dhaabi",
    startListening: "Sagalee jalqabi",
    repeat: "Deebii irra deebi'i",
    clear: "Haasa'a qulqulleessi",
  },
};

function getSpeechLocale(language: LanguageCode): string {
  if (language === "am") return "am-ET";
  if (language === "om") return "om-ET";
  return "en-US";
}

function getRecognitionErrorMessage(error: string, copy: TalkCopy): string {
  switch (error) {
    case "not-allowed":
      return copy.permissionDenied;
    case "network":
      return copy.networkError;
    case "no-speech":
      return copy.noSpeech;
    case "language-not-supported":
      return copy.languageNotSupported;
    case "service-not-allowed":
      return copy.serviceDenied;
    case "audio-capture":
      return copy.audioCaptureError;
    default:
      return copy.recognitionError;
  }
}

export function NavigatorView() {
  const { language, services, t } = useApp();
  const copy =
    language === "am" || language === "om" ? COPY[language] : COPY.en;
  const [messages, setMessages] = useState<NavigatorMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [voiceState, setVoiceState] = useState<VoiceState>("ready");
  const [voiceError, setVoiceError] = useState("");
  const recognitionRef = useRef<BrowserRecognition | null>(null);
  const msgCounterRef = useRef(0);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    bottomRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }, [messages, loading]);

  const askQuestion = async (questionText: string, fromVoice = false) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setVoiceError("");
    if (fromVoice) setVoiceState("processing");
    else setVoiceState((current) => (current === "error" ? "ready" : current));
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
      if (fromVoice) setVoiceState("ready");
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void askQuestion(input);
  };

  const clearConversation = () => {
    recognitionRef.current?.stop();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setVoiceState("ready");
    setVoiceError("");
    setMessages([]);
    setInput("");
  };

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  const stopListening = () => {
    recognitionRef.current?.stop();
    setVoiceState("ready");
  };

  const startListening = () => {
    setVoiceError("");
    const speechWindow = window as unknown as {
      SpeechRecognition?: BrowserRecognitionConstructor;
      webkitSpeechRecognition?: BrowserRecognitionConstructor;
    };
    const Recognition =
      speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;

    if (!Recognition) {
      setVoiceError(copy.voiceUnavailable);
      setVoiceState("error");
      return;
    }

    try {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      const recognition = new Recognition();
      recognition.lang = getSpeechLocale(language);
      recognition.interimResults = false;
      recognition.continuous = false;
      recognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript?.trim();
        if (transcript) void askQuestion(transcript, true);
      };
      recognition.onerror = (event) => {
        if (event.error === "aborted") {
          setVoiceError("");
          setVoiceState("ready");
          return;
        }
        setVoiceError(getRecognitionErrorMessage(event.error, copy));
        setVoiceState("error");
      };
      recognition.onend = () => {
        setVoiceState((current) => (current === "listening" ? "ready" : current));
      };
      recognitionRef.current = recognition;
      recognition.start();
      setVoiceState("listening");
    } catch {
      setVoiceError(copy.startError);
      setVoiceState("error");
    }
  };

  const repeatLastResponse = () => {
    const lastAssistant = [...messages]
      .reverse()
      .find((message) => message.role === "assistant");
    if (!lastAssistant || !("speechSynthesis" in window)) {
      setVoiceError(copy.voiceUnavailable);
      setVoiceState("error");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(lastAssistant.content);
    utterance.lang = getSpeechLocale(language);
    utterance.rate = 0.94;
    utterance.onstart = () => setVoiceState("speaking");
    utterance.onend = () => setVoiceState("ready");
    utterance.onerror = () => {
      setVoiceError(copy.voiceUnavailable);
      setVoiceState("error");
    };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const handleComposerKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (input.trim() && !loading) void askQuestion(input);
    }
  };

  const conversationStarted = messages.length > 0;
  const statusLabel = loading
    ? copy.processing
    : voiceState === "listening"
      ? copy.listening
      : voiceState === "speaking"
        ? copy.speaking
        : voiceState === "error"
          ? copy.errorStatus
          : copy.ready;

  return (
    <section className="flex h-[calc(100dvh-4rem)] min-h-[540px] flex-col bg-white px-4 sm:h-[calc(100dvh-4.5rem)] sm:px-6">
      <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col">
        <div className="flex shrink-0 justify-end pt-3">
          {conversationStarted && (
            <button
              type="button"
              onClick={clearConversation}
              aria-label={copy.clear}
              title={copy.clear}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#53715E] transition hover:bg-[#F0F6F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5E42]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex min-h-0 flex-1 flex-col">
          {!conversationStarted && (
            <div className="flex flex-1 flex-col items-center justify-center py-4">
              <button
                type="button"
                onClick={voiceState === "listening" ? stopListening : startListening}
                disabled={loading}
                aria-label={voiceState === "listening" ? copy.stopListening : copy.startListening}
                aria-pressed={voiceState === "listening"}
                className={cn(
                  "relative flex h-32 w-32 items-center justify-center rounded-full bg-[#E8F3EB] text-[#1E5E42] transition-all duration-200 hover:bg-[#DDEDE1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E5E42] disabled:cursor-wait disabled:opacity-70 sm:h-36 sm:w-36",
                  voiceState === "listening" && "animate-pulse ring-8 ring-[#E8F3EB]/60",
                  voiceState === "speaking" && "ring-8 ring-[#E8F3EB]/60"
                )}
              >
                {voiceState === "listening" ? (
                  <Square className="h-8 w-8 fill-current" aria-hidden="true" />
                ) : (
                  <Mic className="h-12 w-12" strokeWidth={1.7} aria-hidden="true" />
                )}
              </button>

              <p className="mt-4 text-sm font-medium text-[#315D40]" role="status" aria-live="polite">
                {statusLabel}
              </p>
              <p className="mt-1 text-center text-[11px] text-[#718579]">{copy.speechNote}</p>
              {language === "om" && (
                <p className="mt-1 text-center text-[11px] text-[#718579]">{copy.oromoNote}</p>
              )}
              {voiceError && voiceState === "error" && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-center text-xs text-[#8A4B18]" role="alert">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {voiceError}
                </p>
              )}
            </div>
          )}

          {conversationStarted && (
            <div
              className="min-h-0 flex-1 space-y-5 overflow-y-auto px-1 py-3"
              role="log"
              aria-live="polite"
              aria-relevant="additions"
            >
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
                      "max-w-[90%] rounded-3xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line sm:max-w-[80%]",
                      msg.role === "user"
                        ? "rounded-br-md bg-[#1E5E42] text-white"
                        : "rounded-bl-md bg-[#F2F7F3] text-[#20372A]"
                    )}
                  >
                    {msg.piiDetected && (
                      <div className="mb-3 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-50 p-2.5 text-xs text-amber-900">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{t.navigator.piiWarning}</span>
                      </div>
                    )}

                    {msg.safetyNotice && (
                      <div className="mb-3 flex items-start gap-2 rounded-xl border border-[#C6D9CB] bg-white p-2.5 text-xs font-semibold text-[#315D40]">
                        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{msg.safetyNotice}</span>
                      </div>
                    )}

                    <p>{msg.content}</p>

                    {msg.references && msg.references.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2 border-t border-[#D9E7DC] pt-3">
                        {msg.references.map((ref) => (
                          <Link
                            key={ref.id}
                            href={ref.href}
                            className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#1E5E42] transition-colors hover:bg-[#E8F3EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5E42]"
                          >
                            <span>{ref.label}</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <p className="px-2 text-sm text-[#718579]" role="status">
                  {copy.processing}
                </p>
              )}

              {messages.some((message) => message.role === "assistant") && !loading && (
                <div className="flex justify-start">
                  <button
                    type="button"
                    onClick={repeatLastResponse}
                    aria-label={copy.repeat}
                    title={copy.repeat}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#53715E] transition hover:bg-[#F0F6F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5E42]"
                  >
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}

        </div>

        <div className="shrink-0 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
          {conversationStarted && (
            <div className="mb-2 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#315D40]" role="status" aria-live="polite">
                  {statusLabel}
                </p>
                {voiceError && voiceState === "error" && (
                  <p className="mt-1 text-xs leading-relaxed text-[#8A4B18]" role="alert">
                    {voiceError}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={voiceState === "listening" ? stopListening : startListening}
                disabled={loading}
                aria-label={voiceState === "listening" ? copy.stopListening : copy.startListening}
                aria-pressed={voiceState === "listening"}
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F3EB] text-[#1E5E42] transition hover:bg-[#DDEDE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5E42] disabled:cursor-wait disabled:opacity-50",
                  voiceState === "listening" && "animate-pulse ring-2 ring-[#A7C9AF]"
                )}
              >
                {voiceState === "listening" ? (
                  <Square className="h-4 w-4 fill-current" aria-hidden="true" />
                ) : (
                  <Mic className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          )}

          {!conversationStarted && (
            <div className="mb-3 flex flex-wrap justify-center gap-2">
              {copy.suggestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => void askQuestion(question)}
                  disabled={loading}
                  className="rounded-full border border-[#DCEADF] bg-white px-3.5 py-2 text-xs text-[#45624E] transition hover:bg-[#F0F6F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5E42] disabled:opacity-50 sm:text-sm"
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-end gap-2 rounded-[1.75rem] border border-[#D8E5DB] bg-[#FBFDFC] p-2 shadow-sm focus-within:border-[#8FB49A] focus-within:ring-2 focus-within:ring-[#E8F3EB]"
          >
            <label htmlFor="navigator-input" className="sr-only">
              {copy.placeholder}
            </label>
            <textarea
              id="navigator-input"
              rows={1}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleComposerKeyDown}
              placeholder={copy.placeholder}
              aria-label={copy.placeholder}
              className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-3 text-sm text-[#20372A] outline-none placeholder:text-[#89998D]"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label={copy.send}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1E5E42] text-white transition hover:bg-[#267350] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5E42] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
