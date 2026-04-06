"use client";

import { useState } from "react";
import Link from "next/link";
import { eras, getFiguresByEra, HistoricalFigure } from "@/lib/figures";
import AnimatedAvatar from "./AnimatedAvatar";

interface Props {
  sessionProgress: Record<string, number>;
}

export default function Timeline({ sessionProgress }: Props) {
  const [activeEra, setActiveEra] = useState<string | null>(null);

  return (
    <div className="w-full">
      {/* Timeline track */}
      <div className="relative flex items-center justify-center gap-0 mb-12">
        {/* Line */}
        <div className="absolute left-1/2 -translate-x-1/2 w-[70%] h-1 bg-gradient-to-r from-parchment-300 via-parchment-400 to-parchment-300 rounded-full top-8" />

        {eras.map((era, idx) => (
          <div
            key={era.id}
            className="relative flex flex-col items-center"
            style={{ width: "50%", maxWidth: 320 }}
          >
            {/* Year label above */}
            <span
              className="text-xs font-serif font-semibold mb-1.5"
              style={{ color: era.color }}
            >
              {era.years}
            </span>

            {/* Node button */}
            <button
              onClick={() =>
                setActiveEra(activeEra === era.id ? null : era.id)
              }
              className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg border-4 transition-all duration-300 hover:scale-110 active:scale-100"
              style={{
                backgroundColor:
                  activeEra === era.id ? era.color : "#fdf8f0",
                borderColor: era.color,
                color: activeEra === era.id ? era.accentColor : era.color,
                boxShadow:
                  activeEra === era.id
                    ? `0 0 0 4px ${era.color}33, 0 8px 20px ${era.color}44`
                    : undefined,
              }}
              aria-expanded={activeEra === era.id}
              aria-label={`${era.name} era`}
            >
              {era.icon}
            </button>

            {/* Era name below node */}
            <button
              onClick={() =>
                setActiveEra(activeEra === era.id ? null : era.id)
              }
              className="mt-2 text-center"
            >
              <p
                className="text-sm font-bold font-serif leading-tight"
                style={{ color: era.color }}
              >
                {era.name}
              </p>
              <p className="text-xs text-ink-light font-serif mt-0.5 max-w-[160px]">
                {era.description}
              </p>
            </button>

            {/* Connector dot at center */}
            {idx === 0 && (
              <div
                className="absolute right-0 top-8 w-3 h-3 rounded-full border-2 z-0"
                style={{
                  borderColor: "transparent",
                  backgroundColor: "#e0c080",
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Figure cards panel */}
      {activeEra && (
        <div className="animate-fade-in">
          {eras
            .filter((e) => e.id === activeEra)
            .map((era) => {
              const eraFigures = getFiguresByEra(era.id);
              return (
                <div key={era.id}>
                  <h2
                    className="text-center text-2xl font-bold font-serif mb-6"
                    style={{ color: era.color }}
                  >
                    {era.icon} {era.name}
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 px-2">
                    {eraFigures.map((figure) => (
                      <FigureCard
                        key={figure.id}
                        figure={figure}
                        eraColor={era.color}
                        eraAccent={era.accentColor}
                        messageCount={sessionProgress[figure.id] || 0}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
        </div>
      )}

      {!activeEra && (
        <p className="text-center text-ink-light font-serif italic text-sm mt-2">
          Click a time period above to meet its historical figures
        </p>
      )}
    </div>
  );
}

function FigureCard({
  figure,
  eraColor,
  eraAccent,
  messageCount,
}: {
  figure: HistoricalFigure;
  eraColor: string;
  eraAccent: string;
  messageCount: number;
}) {
  const hasStarted = messageCount > 0;
  const progress = Math.min((Math.floor(messageCount / 2) / 30) * 100, 100);

  return (
    <Link href={`/figure/${figure.id}`}>
      <div
        className="group relative bg-parchment-50 border-2 rounded-2xl p-3 flex flex-col items-center gap-2 cursor-pointer transition-all duration-200 hover:shadow-xl hover:-translate-y-1 active:scale-98"
        style={{
          borderColor: hasStarted ? eraColor : "#e0c080",
          backgroundColor: hasStarted ? eraColor + "08" : undefined,
        }}
      >
        {/* Progress ring indicator */}
        {hasStarted && (
          <div
            className="absolute top-2 right-2 w-5 h-5 rounded-full text-white flex items-center justify-center text-xs font-bold"
            style={{ backgroundColor: eraColor, fontSize: "9px" }}
          >
            {Math.round(progress)}%
          </div>
        )}

        {/* Avatar */}
        <div className="relative">
          <div
            className="absolute inset-0 rounded-full blur-lg opacity-0 group-hover:opacity-30 transition-opacity"
            style={{ backgroundColor: eraAccent }}
          />
          <AnimatedAvatar
            config={figure.avatarConfig}
            isSpeaking={false}
            name={figure.name}
            size={80}
          />
        </div>

        {/* Name */}
        <p
          className="text-xs font-bold font-serif text-center leading-tight"
          style={{ color: eraColor }}
        >
          {figure.name}
        </p>
        <p className="text-xs text-ink-light font-serif text-center leading-tight">
          {figure.role.split(" & ")[0]}
        </p>

        {/* Progress bar */}
        {hasStarted && (
          <div className="w-full bg-parchment-200 rounded-full h-1.5 overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{ width: `${progress}%`, backgroundColor: eraColor }}
            />
          </div>
        )}

        {/* Chat button hint */}
        <div
          className="text-xs font-serif font-semibold px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-all -mt-1"
          style={{ backgroundColor: eraColor, color: eraAccent }}
        >
          {hasStarted ? "Continue →" : "Chat →"}
        </div>
      </div>
    </Link>
  );
}
