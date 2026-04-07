"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Bot, SendHorizontal } from "lucide-react";
import SectionCard from "@/components/SectionCard";
import { api, getApiErrorMessage } from "@/lib/api";

const welcomeMessage = {
  role: "assistant",
  text:
    "Hello. I can help with basic health questions, medicine reminders, doctor booking, and symptom guidance. How can I support you today?",
  suggestions: ["I have fever and cough", "How do I book an appointment?", "How do reminders work?"]
};

export default function ChatbotPage() {
  const [messages, setMessages] = useState([welcomeMessage]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  // Sends a chat message to the backend chatbot service.
  const sendMessage = async (messageToSend = currentMessage) => {
    const trimmedMessage = messageToSend.trim();

    if (!trimmedMessage) {
      return;
    }

    const userMessage = { role: "user", text: trimmedMessage };
    setMessages((previous) => [...previous, userMessage]);
    setCurrentMessage("");

    try {
      setIsSending(true);
      const { data } = await api.post("/chatbot", { message: trimmedMessage });

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.response.reply,
          suggestions: data.response.suggestions || []
        }
      ]);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <SectionCard
      title="Health Chatbot"
      description="Ask common healthcare questions and get quick rule-based guidance."
    >
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="surface-card flex h-[620px] flex-col bg-white/70 p-4">
          <div className="flex items-center gap-3 border-b border-ink/10 pb-4">
            <div className="rounded-2xl bg-accent/10 p-3 text-accent">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl">Care assistant</h3>
              <p className="text-sm">Rule-based support for common health queries</p>
            </div>
          </div>

          <div className="mt-4 flex-1 space-y-4 overflow-y-auto pr-1">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-[24px] px-4 py-3 text-sm leading-6 ${
                    message.role === "user"
                      ? "bg-accent text-white"
                      : "border border-ink/10 bg-base text-ink"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          <form
            className="mt-4 flex gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              type="text"
              placeholder="Ask a health question..."
              value={currentMessage}
              onChange={(event) => setCurrentMessage(event.target.value)}
            />
            <button type="submit" className="primary-button px-4" disabled={isSending}>
              <SendHorizontal className="h-4 w-4" />
            </button>
          </form>
        </div>

        <SectionCard
          title="Suggested prompts"
          description="Tap any prompt to continue the conversation quickly."
        >
          <div className="grid gap-3">
            {messages
              .filter((message) => message.role === "assistant")
              .slice(-2)
              .flatMap((message) => message.suggestions || [])
              .map((suggestion, index) => (
                <button
                  key={`${suggestion}-${index}`}
                  type="button"
                  onClick={() => sendMessage(suggestion)}
                  className="rounded-2xl border border-ink/10 bg-white/80 px-4 py-4 text-left text-sm font-medium text-ink hover:bg-accent/10"
                >
                  {suggestion}
                </button>
              ))}
          </div>
        </SectionCard>
      </div>
    </SectionCard>
  );
}
