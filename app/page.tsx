"use client";

import { useState } from "react";
import Timeline from "@/components/Timeline";
import { figures } from "@/lib/figures";

export default function HomePage() {
  // Session progress: figureId -> total message count (user + assistant)
  const [sessionProgress] = useState<Record<string, number>>({});

  const totalFigures = figures.length;
  const figuresStarted = Object.keys(sessionProgress).filter(
    (id) => sessionProgress[id] > 0
  ).length;

  return (
    <main className="min-h-screen bg-parchment-50">
      {/* Header */}
      <header className="text-center px-4 pt-10 pb-8">
        <div className="inline-block mb-3">
          <span className="text-4xl">📜</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold font-serif text-ink tracking-tight">
          History Alive
        </h1>
        <p className="mt-3 text-base text-ink-light font-serif max-w-xl mx-auto">
          Step into the past. Have real conversations with the people who shaped
          history — and discover their stories firsthand.
        </p>

        {/* Session stats */}
        {figuresStarted > 0 && (
          <div className="mt-4 inline-flex items-center gap-2 bg-parchment-100 border border-parchment-200 rounded-full px-4 py-2 text-sm font-serif">
            <span className="text-parchment-600">📚</span>
            <span className="text-ink-light">
              You&apos;ve met{" "}
              <strong className="text-ink">{figuresStarted}</strong> of{" "}
              {totalFigures} figures this session
            </span>
          </div>
        )}
      </header>

      {/* Decorative divider */}
      <div className="flex items-center gap-4 px-8 mb-8 max-w-2xl mx-auto">
        <div className="flex-1 h-px bg-parchment-300" />
        <span className="text-parchment-400 text-lg">✦</span>
        <div className="flex-1 h-px bg-parchment-300" />
      </div>

      {/* Timeline */}
      <section className="px-4 max-w-5xl mx-auto pb-16">
        <p className="text-center text-sm text-ink-light font-serif mb-8 italic">
          Select a time period to explore its historical figures
        </p>
        <Timeline sessionProgress={sessionProgress} />
      </section>

      {/* How it works */}
      <section className="px-4 max-w-2xl mx-auto pb-16">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-px bg-parchment-300" />
          <span className="text-parchment-500 font-serif font-bold text-sm uppercase tracking-wider">
            How it works
          </span>
          <div className="flex-1 h-px bg-parchment-300" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              icon: "🗓️",
              title: "Choose an Era",
              desc: "Pick a historical period from the timeline and explore the figures within it.",
            },
            {
              icon: "💬",
              title: "Start Chatting",
              desc: "Ask questions, listen to their stories, and let the conversation guide you through history.",
            },
            {
              icon: "🎓",
              title: "Track Progress",
              desc: "Watch your understanding deepen as you have more exchanges with each figure.",
            },
          ].map((step) => (
            <div
              key={step.title}
              className="bg-white/60 border border-parchment-200 rounded-2xl p-4 text-center shadow-sm"
            >
              <div className="text-3xl mb-2">{step.icon}</div>
              <h3 className="font-bold font-serif text-ink mb-1">
                {step.title}
              </h3>
              <p className="text-xs text-ink-light font-serif leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
