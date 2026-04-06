"use client";

import { useState, useRef, useEffect } from "react";
import AnimatedAvatar from "./AnimatedAvatar";
import ProgressIndicator from "./ProgressIndicator";
import { HistoricalFigure } from "@/lib/figures";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface Props {
  figure: HistoricalFigure;
}

export default function ChatInterface({ figure }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentSubtitle, setCurrentSubtitle] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const hasGreeted = useRef(false);

  const eraColor = figure.eraId === "american-revolution" ? "#1e3a5f" : "#4a1a1a";
  const eraAccent = figure.eraId === "american-revolution" ? "#c8a951" : "#d4761a";

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, currentSubtitle]);

  // Auto-greet on mount
  useEffect(() => {
    if (hasGreeted.current) return;
    hasGreeted.current = true;
    sendMessage(null, true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function sendMessage(userText: string | null, isGreeting = false) {
    if (isLoading) return;
    if (!isGreeting && (!userText || !userText.trim())) return;

    const newMessages: Message[] = isGreeting
      ? []
      : [
          ...messages,
          { role: "user" as const, content: userText!.trim() },
        ];

    if (!isGreeting) {
      setMessages(newMessages);
      setInput("");
    }

    setIsLoading(true);
    setIsSpeaking(true);
    setCurrentSubtitle("");
    setError(null);

    const apiMessages = isGreeting
      ? [
          {
            role: "user" as const,
            content:
              "Please introduce yourself briefly and ask me one question to start our conversation.",
          },
        ]
      : newMessages;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: apiMessages,
          figureId: figure.id,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Something went wrong.");
      }

      const reader = response.body!.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        assistantText += chunk;
        setCurrentSubtitle(assistantText);
      }

      const finalMessages: Message[] = isGreeting
        ? [{ role: "assistant", content: assistantText }]
        : [...newMessages, { role: "assistant", content: assistantText }];

      setMessages(finalMessages);
      setCurrentSubtitle("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setIsSpeaking(false);
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  const displayedSubtitle =
    currentSubtitle ||
    (messages.length > 0 &&
      messages[messages.length - 1].role === "assistant"
      ? messages[messages.length - 1].content
      : "");

  return (
    <div className="flex flex-col h-full">
      {/* Avatar + subtitle section */}
      <div
        className="relative flex flex-col items-center pt-8 pb-6 px-4"
        style={{ background: `linear-gradient(180deg, ${eraColor}22 0%, transparent 100%)` }}
      >
        {/* Era badge */}
        <div
          className="mb-3 px-3 py-1 rounded-full text-xs font-semibold font-serif tracking-wide"
          style={{ backgroundColor: eraColor, color: eraAccent }}
        >
          {figure.era} · {figure.years}
        </div>

        {/* Avatar */}
        <div className="relative">
          <div
            className="absolute inset-0 rounded-full blur-xl opacity-30"
            style={{ backgroundColor: eraAccent }}
          />
          <AnimatedAvatar
            config={figure.avatarConfig}
            isSpeaking={isSpeaking}
            name={figure.name}
            size={160}
          />
        </div>

        <h2
          className="mt-3 text-xl font-bold font-serif"
          style={{ color: eraColor }}
        >
          {figure.name}
        </h2>
        <p className="text-xs text-ink-light font-serif">{figure.role}</p>

        {/* Subtitle / speech box */}
        <div
          className="mt-4 w-full max-w-lg min-h-[64px] bg-white/80 backdrop-blur-sm border rounded-2xl px-4 py-3 text-sm font-serif text-ink shadow-sm relative"
          style={{ borderColor: eraColor + "40" }}
        >
          {isLoading && !displayedSubtitle && (
            <span className="text-ink-light italic">
              {figure.name.split(" ")[0]} is thinking
              <span className="animate-pulse">...</span>
            </span>
          )}
          {displayedSubtitle && (
            <p className="leading-relaxed">
              {displayedSubtitle}
              {isSpeaking && (
                <span className="inline-block w-1.5 h-4 ml-0.5 bg-ink animate-pulse align-middle" />
              )}
            </p>
          )}
          {!isLoading && !displayedSubtitle && (
            <span className="text-ink-light italic text-xs">
              Ask {figure.name.split(" ")[0]} something...
            </span>
          )}
          {/* Speech bubble tail */}
          <div
            className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-white/80 border-l border-t rotate-45"
            style={{ borderColor: eraColor + "40" }}
          />
        </div>
      </div>

      {/* Progress indicator */}
      <div className="px-4 mb-3">
        <ProgressIndicator
          messageCount={messages.length}
          figureName={figure.name}
          eraColor={eraColor}
        />
      </div>

      {/* Chat history */}
      <div className="flex-1 overflow-y-auto px-4 space-y-3 pb-2">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-slide-up`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm font-serif shadow-sm ${
                msg.role === "user"
                  ? "text-white rounded-br-sm"
                  : "bg-parchment-50 text-ink border border-parchment-200 rounded-bl-sm"
              }`}
              style={
                msg.role === "user"
                  ? { backgroundColor: eraColor }
                  : undefined
              }
            >
              {msg.role === "assistant" && (
                <p className="text-xs font-bold mb-1" style={{ color: eraColor }}>
                  {figure.name.split(" ")[0]}
                </p>
              )}
              <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700 font-serif">
            <strong>Error:</strong> {error}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 pb-4 pt-2 border-t border-parchment-200 bg-parchment-50">
        <div className="flex gap-2 items-end">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Ask ${figure.name.split(" ")[0]} something...`}
            disabled={isLoading}
            rows={2}
            className="flex-1 resize-none rounded-xl border border-parchment-300 bg-white px-4 py-2.5 text-sm font-serif text-ink placeholder:text-ink-light/60 focus:outline-none focus:ring-2 disabled:opacity-50 shadow-sm"
            style={{ "--tw-ring-color": eraColor } as React.CSSProperties}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={isLoading || !input.trim()}
            className="rounded-xl px-4 py-2.5 text-sm font-bold font-serif text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 active:scale-95 shadow-md"
            style={{ backgroundColor: eraColor }}
          >
            Send
          </button>
        </div>
        <p className="text-xs text-ink-light/60 mt-1.5 font-serif text-center">
          Press Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
