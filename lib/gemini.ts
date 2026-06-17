import { GoogleGenerativeAI } from "@google/generative-ai";
import { rolePrompts } from "@/lib/prompts";
import type { ChatMessage, UserRole } from "@/lib/types";

export async function streamGeminiResponse(
  messages: ChatMessage[],
  role: UserRole,
) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY ortam değişkeni tanımlı değil.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL ?? "gemini-2.0-flash",
    systemInstruction: rolePrompts[role],
  });

  const history = messages.slice(0, -1).map((message) => ({
    role: message.role === "assistant" ? "model" : "user",
    parts: [{ text: message.content }],
  }));

  const lastMessage = messages[messages.length - 1];

  if (!lastMessage || lastMessage.role !== "user") {
    throw new Error("Son mesaj kullanıcıdan gelmelidir.");
  }

  const chat = model.startChat({ history });
  const result = await chat.sendMessageStream(lastMessage.content);

  return result.stream;
}
