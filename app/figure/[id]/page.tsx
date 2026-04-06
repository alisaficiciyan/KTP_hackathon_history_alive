import { getFigureById, figures } from "@/lib/figures";
import ChatInterface from "@/components/ChatInterface";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return figures.map((f) => ({ id: f.id }));
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}) {
  const figure = getFigureById(params.id);
  if (!figure) return { title: "Not Found" };
  return {
    title: `Chat with ${figure.name} — History Alive`,
    description: figure.shortBio,
  };
}

export default function FigurePage({ params }: { params: { id: string } }) {
  const figure = getFigureById(params.id);
  if (!figure) notFound();

  const eraColor = figure.eraId === "american-revolution" ? "#1e3a5f" : "#4a1a1a";
  const eraAccent = figure.eraId === "american-revolution" ? "#c8a951" : "#d4761a";

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#fdf8f0" }}>
      {/* Top nav */}
      <nav
        className="flex items-center justify-between px-4 py-3 border-b border-parchment-200 bg-parchment-50/80 backdrop-blur-sm sticky top-0 z-20"
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-serif font-semibold hover:opacity-70 transition-opacity"
          style={{ color: eraColor }}
        >
          ← Home
        </Link>
        <div className="flex items-center gap-2">
          <span
            className="text-xs font-serif font-bold px-2.5 py-1 rounded-full"
            style={{ backgroundColor: eraColor + "18", color: eraColor }}
          >
            {figure.era}
          </span>
        </div>
      </nav>

      {/* Chat interface — fills remaining height */}
      <div className="flex-1 overflow-hidden flex flex-col max-w-2xl mx-auto w-full">
        <ChatInterface figure={figure} />
      </div>
    </div>
  );
}
