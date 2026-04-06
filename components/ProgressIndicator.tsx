"use client";

interface Props {
  messageCount: number;
  figureName: string;
  eraColor: string;
}

const milestones = [
  { threshold: 0, label: "Introduction", emoji: "👋" },
  { threshold: 4, label: "Getting acquainted", emoji: "🤝" },
  { threshold: 10, label: "Learning history", emoji: "📜" },
  { threshold: 18, label: "Deep conversation", emoji: "🔍" },
  { threshold: 28, label: "History scholar", emoji: "🎓" },
];

export default function ProgressIndicator({
  messageCount,
  figureName,
  eraColor,
}: Props) {
  const aiMessages = Math.floor(messageCount / 2);
  const maxMessages = 30;
  const percent = Math.min((aiMessages / maxMessages) * 100, 100);

  const currentMilestone = [...milestones]
    .reverse()
    .find((m) => aiMessages >= m.threshold) || milestones[0];

  const nextMilestone = milestones.find((m) => aiMessages < m.threshold);

  return (
    <div className="bg-parchment-50 border border-parchment-200 rounded-xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{currentMilestone.emoji}</span>
          <div>
            <p className="text-xs text-ink-light font-serif uppercase tracking-wide">
              Learning Progress
            </p>
            <p className="text-sm font-semibold text-ink font-serif">
              {currentMilestone.label}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-ink-light font-serif">with</p>
          <p className="text-xs font-bold text-ink font-serif truncate max-w-[120px]">
            {figureName}
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-parchment-200 rounded-full h-3 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${Math.max(percent, 4)}%`,
            backgroundColor: eraColor,
          }}
        />
      </div>

      {nextMilestone && (
        <p className="text-xs text-ink-light mt-1.5 font-serif text-right">
          {nextMilestone.threshold - aiMessages} more exchange
          {nextMilestone.threshold - aiMessages !== 1 ? "s" : ""} to reach{" "}
          <span className="font-semibold">{nextMilestone.label}</span>
        </p>
      )}
      {!nextMilestone && (
        <p className="text-xs text-ink-light mt-1.5 font-serif text-right">
          {currentMilestone.emoji} Maximum depth reached — you&apos;re a history scholar!
        </p>
      )}
    </div>
  );
}
