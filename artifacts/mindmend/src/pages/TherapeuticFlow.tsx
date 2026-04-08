import { useState, useEffect, useRef, useCallback } from "react";
import { useSearch } from "wouter";
import { Mascot } from "@/components/Mascot";
import type { MascotMood } from "@/components/Mascot";
import { Send, RefreshCw } from "lucide-react";

type Role = "user" | "ai";

interface Message {
  id: string;
  role: Role;
  text: string;
}

const stepLabels = ["Opening", "Exploring", "Reflecting", "Growing", "Closing"] as const;

const moodOpeners: Record<string, string> = {
  happy:       "I'm feeling happy today!",
  sad:         "I'm feeling really sad right now.",
  overwhelmed: "I'm feeling completely overwhelmed.",
  anxious:     "I'm feeling anxious and worried.",
  angry:       "I'm feeling angry and frustrated.",
  numb:        "I'm feeling numb and disconnected.",
};

const suggestions: Record<string, string[]> = {
  happy:       ["I feel happy because…", "Something going well is…", "I want to celebrate…"],
  sad:         ["I feel sad because…", "I've been missing…", "What's weighing on me is…"],
  overwhelmed: ["Everything feels like too much because…", "I'm struggling with…", "I can't stop thinking about…"],
  anxious:     ["I'm worried about…", "What scares me is…", "I keep thinking 'what if'…"],
  angry:       ["I feel angry because…", "It wasn't fair when…", "What I really want is…"],
  numb:        ["I feel disconnected from…", "I haven't been feeling much lately because…", "I want to talk about…"],
};

const mascotMoodMap: Record<string, MascotMood> = {
  happy: "happy", sad: "sad", overwhelmed: "overwhelmed",
  anxious: "anxious", angry: "angry", numb: "numb",
};

const moodEmoji: Record<string, string> = {
  happy: "😊", sad: "😢", overwhelmed: "😵", anxious: "😰", angry: "😤", numb: "😶",
};

export function TherapeuticFlow() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const mood = params.get("mood") ?? localStorage.getItem("mindmend_last_mood") ?? "happy";

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [step, setStep] = useState(0);
  const [initDone, setInitDone] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const aiMsgRef = useRef<string>("");

  const mascotMood = mascotMoodMap[mood] ?? "default";
  const moodSuggestions = suggestions[mood] ?? suggestions.happy;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Create a conversation and send an opening message automatically
  useEffect(() => {
    if (initDone) return;
    setInitDone(true);
    initConversation();
  }, []);

  const initConversation = async () => {
    try {
      // Create a new conversation
      const res = await fetch("/api/openai/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: `MindMend – ${mood} session` }),
      });
      if (!res.ok) throw new Error("Failed to create conversation");
      const conv = await res.json();
      setConversationId(conv.id);

      // Send the opener automatically to get SERENITY's first greeting
      const opener = moodOpeners[mood] ?? "I want to talk about how I'm feeling.";
      await streamMessage(conv.id, opener, true);
    } catch {
      // Fallback greeting if API fails
      addAiMessage("Hi, I'm SERENITY — your compassionate companion. I'm here with you, and your feelings are safe here. How would you like to start?");
    }
  };

  const addAiMessage = (text: string) => {
    const msg: Message = { id: `ai-${Date.now()}`, role: "ai", text };
    setMessages((prev) => [...prev, msg]);
  };

  const streamMessage = useCallback(async (convId: number, content: string, isOpener = false) => {
    setIsTyping(true);
    aiMsgRef.current = "";

    // Add a placeholder AI message that we'll stream into
    const msgId = `ai-stream-${Date.now()}`;
    setMessages((prev) => [...prev, { id: msgId, role: "ai", text: "" }]);

    try {
      const response = await fetch(`/api/openai/conversations/${convId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (!response.ok || !response.body) throw new Error("Stream failed");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (!jsonStr) continue;
          try {
            const parsed = JSON.parse(jsonStr);
            if (parsed.content) {
              aiMsgRef.current += parsed.content;
              const current = aiMsgRef.current;
              setMessages((prev) =>
                prev.map((m) => (m.id === msgId ? { ...m, text: current } : m))
              );
            }
            if (parsed.done) {
              setIsTyping(false);
              if (!isOpener) setStep((s) => Math.min(s + 1, stepLabels.length - 1));
            }
            if (parsed.error) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === msgId
                    ? { ...m, text: "I'm here with you — there was a small hiccup on my end. Please try sharing again." }
                    : m
                )
              );
              setIsTyping(false);
            }
          } catch {
            // Skip malformed chunks
          }
        }
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId
            ? { ...m, text: "I'm here with you — there was a small hiccup. Please try again." }
            : m
        )
      );
      setIsTyping(false);
    }
  }, []);

  const handleSend = async () => {
    if (!input.trim() || isTyping || conversationId === null) return;
    const text = input.trim();
    setInput("");

    // Add user message to UI
    setMessages((prev) => [...prev, { id: `user-${Date.now()}`, role: "user", text }]);

    await streamMessage(conversationId, text);
  };

  const handleSuggestion = (sug: string) => {
    setInput(sug);
    inputRef.current?.focus();
  };

  const handleReset = async () => {
    setMessages([]);
    setStep(0);
    setConversationId(null);
    // Directly kick off a new conversation
    setTimeout(() => {
      initConversation();
    }, 100);
  };

  return (
    <main className="min-h-screen gradient-hero py-6 px-4">
      <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-100px)]">
        {/* Header */}
        <div className="glass rounded-2xl p-4 mb-4 flex items-center justify-between shadow-sm border border-violet-100">
          <div className="flex items-center gap-3">
            <Mascot mood={mascotMood} size={44} animate={true} />
            <div>
              <div className="font-bold text-foreground" style={{ fontFamily: 'Poppins, sans-serif' }}>SERENITY</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                Your compassionate companion · {moodEmoji[mood]} {mood}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-xs text-muted-foreground text-right hidden sm:block">
              Step {step + 1}/{stepLabels.length}
              <br />
              <span className="text-violet-600 font-semibold">{stepLabels[step]}</span>
            </div>
            <button
              onClick={handleReset}
              data-testid="button-reset-flow"
              className="p-2 rounded-full hover:bg-muted transition text-muted-foreground hover:text-foreground"
              title="Start a new session"
            >
              <RefreshCw size={16} />
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-2 px-1 mb-4">
          {stepLabels.map((s, i) => (
            <div key={s} className="flex-1 flex flex-col items-center gap-1">
              <div
                className={`h-2 rounded-full transition-all duration-500 w-full ${
                  i <= step ? "bg-violet-400" : "bg-muted"
                }`}
              />
              <span
                className={`text-[9px] hidden sm:block ${
                  i <= step ? "text-violet-600 font-semibold" : "text-muted-foreground"
                }`}
              >
                {s}
              </span>
            </div>
          ))}
        </div>

        {/* Chat area */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1 mb-4">
          {messages.length === 0 && !isTyping && (
            <div className="flex justify-center items-center h-32">
              <div className="text-center text-muted-foreground text-sm">
                <div className="animate-pulse mb-2">💜</div>
                Starting your session…
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              data-testid={`message-${msg.role}-${msg.id}`}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in-up`}
            >
              {msg.role === "ai" && (
                <div className="mr-2 mt-1 flex-shrink-0">
                  <Mascot mood={mascotMood} size={28} animate={false} />
                </div>
              )}
              <div
                className={`max-w-[82%] px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user" ? "chat-user" : "chat-ai text-foreground"
                } ${msg.text === "" ? "opacity-50" : ""}`}
              >
                {msg.text || (
                  <span className="flex gap-1 items-center">
                    <span className="typing-dot w-2 h-2 rounded-full bg-violet-400" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-violet-400" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-violet-400" />
                  </span>
                )}
              </div>
            </div>
          ))}

          {/* Typing indicator - shown when waiting for stream to start */}
          {isTyping && messages[messages.length - 1]?.role !== "ai" && (
            <div className="flex justify-start animate-fade-in-up">
              <div className="mr-2 mt-1 flex-shrink-0">
                <Mascot mood={mascotMood} size={28} animate={false} />
              </div>
              <div className="chat-ai px-4 py-3 flex gap-1 items-center">
                <div className="typing-dot w-2 h-2 rounded-full bg-violet-400" />
                <div className="typing-dot w-2 h-2 rounded-full bg-violet-400" />
                <div className="typing-dot w-2 h-2 rounded-full bg-violet-400" />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Suggestion chips — only show before user sends first message */}
        {messages.filter((m) => m.role === "user").length === 0 && !isTyping && (
          <div className="flex flex-wrap gap-2 mb-3">
            {moodSuggestions.map((sug, i) => (
              <button
                key={i}
                data-testid={`button-suggestion-${i}`}
                onClick={() => handleSuggestion(sug)}
                className="text-xs bg-white border border-violet-200 text-violet-700 px-3 py-1.5 rounded-full hover:bg-violet-50 transition-all"
              >
                {sug}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="glass rounded-2xl p-3 border border-violet-100 flex gap-2 shadow-sm">
          <input
            ref={inputRef}
            data-testid="input-chat-message"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Share what's on your mind…"
            className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
            disabled={isTyping || conversationId === null}
          />
          <button
            data-testid="button-send-message"
            onClick={handleSend}
            disabled={!input.trim() || isTyping || conversationId === null}
            className={`gradient-primary text-white p-2.5 rounded-xl transition-all ${
              input.trim() && !isTyping && conversationId !== null
                ? "opacity-100 hover:scale-105"
                : "opacity-40 cursor-not-allowed"
            }`}
          >
            <Send size={16} />
          </button>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-2">
          SERENITY is a supportive companion, not a substitute for professional care.{" "}
          <a href="/crisis-safe" className="text-violet-600 underline">Need urgent support?</a>
        </p>
      </div>
    </main>
  );
}
