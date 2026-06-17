import { streamGeminiResponse } from "@/lib/gemini";
import { requireInstitutionSession } from "@/lib/session";
import type { ChatRequest } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const session = await requireInstitutionSession();

    if (!session) {
      return Response.json(
        { error: "Bu hizmete erişmek için @eren.k12.tr hesabıyla giriş yapmalısınız." },
        { status: 401 },
      );
    }

    const body = (await request.json()) as ChatRequest;

    if (!body.messages?.length) {
      return Response.json({ error: "Mesaj listesi boş olamaz." }, { status: 400 });
    }

    if (!body.role) {
      return Response.json({ error: "Kullanıcı rolü gerekli." }, { status: 400 });
    }

    const stream = await streamGeminiResponse(body.messages, body.role);
    const encoder = new TextEncoder();

    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.text();

            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }

          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Beklenmeyen bir hata oluştu.";

    return Response.json({ error: message }, { status: 500 });
  }
}
