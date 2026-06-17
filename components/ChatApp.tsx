"use client";

import { useEffect, useRef, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { MessageBubble } from "@/components/MessageBubble";
import { RoleSelector } from "@/components/RoleSelector";
import { roleLabels, starterPrompts } from "@/lib/prompts";
import type { ChatMessage, UserRole } from "@/lib/types";

export function ChatApp() {
  const { data: session } = useSession();
  const [role, setRole] = useState<UserRole>("teacher");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();

    if (!trimmed || isLoading) {
      return;
    }

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];

    setMessages(nextMessages);
    setInput("");
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages, role }),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error ?? "Yanıt alınamadı.");
      }

      if (!response.body) {
        throw new Error("Akış yanıtı alınamadı.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";

      setMessages((current) => [
        ...current,
        { role: "assistant", content: "" },
      ]);

      while (true) {
        const { done, value } = await reader.read();

        if (done) {
          break;
        }

        assistantText += decoder.decode(value, { stream: true });

        setMessages((current) => {
          const updated = [...current];
          updated[updated.length - 1] = {
            role: "assistant",
            content: assistantText,
          };
          return updated;
        });
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Beklenmeyen bir hata oluştu.";
      setError(message);
      setMessages((current) => current.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  function resetChat() {
    setMessages([]);
    setError(null);
    setInput("");
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-6 sm:px-6">
      <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-600">Eren K12 · Kurum AI</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Gemini Destekli Eğitim Asistanı
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Yalnızca <span className="font-medium text-slate-800">@eren.k12.tr</span>{" "}
              hesaplarıyla erişilebilen, öğretmen, öğrenci ve yönetim için rol
              tabanlı yapay zeka desteği.
            </p>
            {session?.user?.email ? (
              <p className="mt-3 text-xs font-medium text-slate-500">
                Giriş: {session.user.email}
              </p>
            ) : null}
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => void signOut({ callbackUrl: "/giris" })}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Çıkış yap
            </button>
            <button
              type="button"
              onClick={resetChat}
              disabled={isLoading || messages.length === 0}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Sohbeti sıfırla
            </button>
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-3 text-sm font-medium text-slate-700">Kullanıcı rolü</p>
          <RoleSelector value={role} onChange={setRole} disabled={isLoading} />
        </div>
      </header>

      <main className="mt-6 flex flex-1 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="max-w-xl rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-10">
                <h2 className="text-lg font-semibold text-slate-900">
                  {roleLabels[role]} modunda başlayın
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Aşağıdaki örneklerden birini seçebilir veya kendi sorunuzu
                  yazabilirsiniz.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  {starterPrompts[role].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm text-slate-700 transition hover:border-blue-300 hover:bg-blue-50"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((message, index) => (
              <MessageBubble
                key={`${message.role}-${index}`}
                role={message.role}
                content={message.content || (isLoading ? "Yanıt hazırlanıyor..." : "")}
              />
            ))
          )}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="border-t border-slate-200 bg-white p-4 sm:p-6"
        >
          {error ? (
            <p className="mb-3 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row">
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={`${roleLabels[role]} olarak sorunuzu yazın...`}
              rows={3}
              disabled={isLoading}
              className="min-h-[96px] flex-1 resize-none rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300 sm:self-end"
            >
              {isLoading ? "Gönderiliyor..." : "Gönder"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
