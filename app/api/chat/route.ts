import Groq from "groq-sdk";
import { getFigureById } from "@/lib/figures";

export async function POST(request: Request) {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error:
          "GROQ_API_KEY is not configured. Please add it to your .env.local file.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  const { messages, figureId } = await request.json();

  const figure = getFigureById(figureId);
  if (!figure) {
    return new Response(JSON.stringify({ error: "Historical figure not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  const groq = new Groq({ apiKey });

  const groqMessages = [
    { role: "system" as const, content: figure.systemPrompt },
    ...messages.map((msg: { role: string; content: string }) => ({
      role: msg.role as "user" | "assistant",
      content: msg.content,
    })),
  ];

  let stream;
  try {
    stream = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: groqMessages,
      stream: true,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Groq API error";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  const readableStream = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content ?? "";
          if (text) {
            controller.enqueue(new TextEncoder().encode(text));
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });

  return new Response(readableStream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
