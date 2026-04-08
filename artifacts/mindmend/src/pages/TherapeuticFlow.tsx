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
  timestamp: number;
}

type FlowStep = "validation" | "grounding" | "reframing" | "mapping" | "closing";

interface FlowConfig {
  validation: string[];
  grounding: string[];
  reframing: string[];
  mapping: string[];
  closing: string[];
}

const flowResponses: Record<string, FlowConfig> = {
  happy: {
    validation: [
      "It's so wonderful that you're feeling happy today! 🌟 That positive energy deserves to be noticed and appreciated.",
      "Happiness is something worth reflecting on. What's been lighting you up today?",
    ],
    grounding: [
      "Let's take a moment to really soak in this good feeling. Can you name 3 things you see around you right now that bring you joy?",
      "Sometimes when we feel good, we rush past it. What does this happiness feel like in your body?",
    ],
    reframing: [
      "Positive emotions are like sunlight — they give us energy to grow. What's one thing you want to do with this good energy today?",
      "When you reflect on what made today feel good, what does that tell you about what matters to you?",
    ],
    mapping: [
      "Let's connect the dots: What thought led to this happy feeling? What action did you take (or want to take) as a result?",
      "Understanding what brings you joy is powerful self-knowledge. Thought → Happy feeling → what action does this inspire?",
    ],
    closing: [
      "You did something important today — you paused and noticed how you feel. That's a skill that takes real courage. Keep spreading that light! 🌻",
      "Remember this feeling! You can always come back here and revisit what made today feel good. Take care of yourself! 💛",
    ],
  },
  sad: {
    validation: [
      "I hear you. Feeling sad is completely valid — your emotions are real and they matter. You don't have to pretend to be okay. 💙",
      "Sadness can feel really heavy. Thank you for being brave enough to name it. I'm right here with you.",
    ],
    grounding: [
      "Let's try something gentle. Can you feel your feet on the floor right now? Take a slow breath with me... in for 4 counts, out for 6. You're safe here.",
      "When sadness feels overwhelming, grounding helps. What are 5 things you can see around you right now? Take your time.",
    ],
    reframing: [
      "Sadness often tells us something important about what we care about deeply. Is there something or someone you're missing or grieving right now?",
      "Even in sad moments, there's something that matters to you underneath. What is this sadness trying to tell you?",
    ],
    mapping: [
      "Let's gently explore: Was there a thought or situation that brought this sadness on? Noticing the Thought → Feeling → Action cycle can help us understand.",
      "Sometimes sadness comes from our inner critic. What story are you telling yourself right now? Is it 100% true?",
    ],
    closing: [
      "You showed up for yourself today, and that matters more than you know. Be gentle with yourself — healing is not linear. 💙 You're not alone.",
      "Every wave of sadness does pass. Take it one breath at a time. Reach out to someone you trust, and remember — I'm always here. 💙",
    ],
  },
  overwhelmed: {
    validation: [
      "Feeling overwhelmed is a real, valid signal — your mind is telling you it's carrying a lot right now. That takes courage to acknowledge. 💜",
      "When everything feels like too much, that's your nervous system asking for a pause. You're not broken — you're human.",
    ],
    grounding: [
      "Let's slow down together. Try the 5-4-3-2-1 technique: Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste. I'll wait here.",
      "Take a deep breath with me. In slowly for 4 counts... hold for 2... out for 6. Again. Your nervous system is starting to settle.",
    ],
    reframing: [
      "When we're overwhelmed, everything feels urgent and impossible. But right now — in this moment — what is the ONE smallest thing you could handle?",
      "What would you say to a close friend who felt exactly as you do right now? That compassion belongs to you too.",
    ],
    mapping: [
      "Overwhelm often comes from trying to carry everything at once. What's the main thought/worry driving this feeling? Can we look at it together?",
      "Let's map this: The thought (everything is too much) → the overwhelmed feeling → what urge or action does it create?",
    ],
    closing: [
      "You handled today one breath at a time — and that is enough. Overwhelm eases. Be kind to yourself tonight. 💜",
      "You don't have to solve everything right now. You just have to take the next small step. I'm proud of you for being here. 💜",
    ],
  },
  anxious: {
    validation: [
      "Anxiety can make everything feel uncertain and scary. Those feelings are real, and you deserve support in working through them. 💚",
      "Feeling anxious is your mind trying to protect you, even when it's hard. You're brave for naming it.",
    ],
    grounding: [
      "Let's ground you with box breathing: Breathe IN for 4 counts, HOLD for 4, OUT for 4, HOLD for 4. Repeat 3 times. I'll be here with you.",
      "Feel your feet on the ground. Press them down gently. That's real, solid support beneath you. You are safe right now, in this moment.",
    ],
    reframing: [
      "Anxiety often whispers worst-case scenarios. What's one more realistic outcome for the thing you're worried about right now?",
      "Let's challenge the anxious thought: On a scale of 1–10, how likely is the worst case? What evidence supports the better outcome?",
    ],
    mapping: [
      "Anxiety has a pattern: a worry-thought → uneasy feeling → avoidance or escape behavior. Which worry-thought is looping for you right now?",
      "What's the thought behind the anxiety? Let's look at it clearly. Often, naming it takes away some of its power.",
    ],
    closing: [
      "You faced your anxiety today instead of running from it — that's genuine courage. Keep practicing those breathing tools. You've got this. 💚",
      "Anxiety is not a life sentence. Every time you work through it, you grow stronger. I believe in you. 💚",
    ],
  },
  angry: {
    validation: [
      "Your anger is valid. Something happened that felt unfair, disrespectful, or hurtful, and anger is a natural response to that. 🔴",
      "Anger is information — it tells us something important has been crossed or threatened. Thank you for being honest about how you feel.",
    ],
    grounding: [
      "Before we explore the anger, let's cool it down a little. Try this: take 3 slow, deep breaths. Feel your hands — are they tense? Try to soften them.",
      "Anger needs movement sometimes. If you can, try taking 10 slow steps or gently squeezing something soft. That can help discharge the intensity.",
    ],
    reframing: [
      "Underneath anger, there's often something else — hurt, fear, or a need that isn't being met. What do you think is underneath your anger right now?",
      "What would you want the person or situation you're angry about to understand? What's the core message beneath the anger?",
    ],
    mapping: [
      "Let's trace it: What happened → what thought/interpretation did you have → what did the anger make you want to do?",
      "Anger often escalates when we feel powerless. What is one small thing within your control right now, even if the situation isn't fair?",
    ],
    closing: [
      "You chose to feel your anger instead of exploding — that takes real strength. Your emotions don't control you. You do. 🧡",
      "Anger, when channeled wisely, can create positive change. Channel yours well. You've got real power in you. 🧡",
    ],
  },
  numb: {
    validation: [
      "Feeling numb or disconnected is a real emotional experience — sometimes our mind and heart protect us by going quiet for a while. That's okay. 🩶",
      "Numbness is valid. It can happen when things have felt too heavy for too long. You're not broken — you're protected.",
    ],
    grounding: [
      "Let's try something gentle to reconnect. Notice the temperature of the air around you. Breathe slowly. Touch something textured nearby. Can you feel it?",
      "Grounding through the senses can help when we feel disconnected. What's one thing you can smell or taste right now? No rush.",
    ],
    reframing: [
      "Numbness often follows pain — the mind protecting a heart that's been through a lot. What do you think you might be protecting yourself from feeling?",
      "If you could feel something right now — anything at all — what do you think it might be? It's safe to explore here.",
    ],
    mapping: [
      "Sometimes numbness is the 'action' our mind takes when feelings become too overwhelming. What happened recently that might have been really difficult?",
      "Thought → feeling → numbness: Can we gently trace back to what triggered this disconnection?",
    ],
    closing: [
      "You showed up today, even feeling numb — that matters. Rest when you need it. Reconnecting takes time and that's okay. 🩶",
      "Numbness always shifts eventually. You're allowed to take this slowly. Be gentle with yourself. I'm always here. 🩶",
    ],
  },
};

const suggestions: Record<string, string[]> = {
  happy: ["I feel happy because…", "Something going well for me is…", "I want to celebrate…"],
  sad: ["I feel sad because…", "I've been missing…", "What's weighing on me is…"],
  overwhelmed: ["Everything feels like too much because…", "I'm struggling with…", "I can't stop thinking about…"],
  anxious: ["I'm worried about…", "What scares me is…", "I keep thinking 'what if'…"],
  angry: ["I feel angry because…", "It wasn't fair when…", "What I really want is…"],
  numb: ["I feel disconnected from…", "I haven't been feeling much lately because…", "I want to talk about…"],
};

const stepLabels: FlowStep[] = ["validation", "grounding", "reframing", "mapping", "closing"];

export function TherapeuticFlow() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const mood = params.get("mood") ?? localStorage.getItem("mindmend_last_mood") ?? "happy";

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState<number>(0);
  const [isTyping, setIsTyping] = useState(false);
  const [responseIndex, setResponseIndex] = useState(0);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const getFlowStep = (): FlowStep => stepLabels[Math.min(step, stepLabels.length - 1)];

  const getAiResponse = useCallback((userText: string): string => {
    const cfg = flowResponses[mood] ?? flowResponses.happy;
    const flowStep = getFlowStep();
    const responses = cfg[flowStep];
    const idx = responseIndex % responses.length;
    return responses[idx];
  }, [mood, step, responseIndex]);

  useEffect(() => {
    // Initial greeting
    const timer = setTimeout(() => {
      const cfg = flowResponses[mood] ?? flowResponses.happy;
      const greeting = cfg.validation[0];
      addAiMessage(greeting);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  function addAiMessage(text: string) {
    const msg: Message = {
      id: `ai-${Date.now()}`,
      role: "ai",
      text,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, msg]);
  }

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      text: input.trim(),
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const aiResp = getAiResponse(input);
      setIsTyping(false);
      addAiMessage(aiResp);
      setStep((s) => Math.min(s + 1, stepLabels.length - 1));
      setResponseIndex((r) => r + 1);
    }, 1500 + Math.random() * 800);
  };

  const handleSuggestion = (sug: string) => {
    setInput(sug);
    inputRef.current?.focus();
  };

  const handleReset = () => {
    setMessages([]);
    setStep(0);
    setResponseIndex(0);
    setTimeout(() => {
      const cfg = flowResponses[mood] ?? flowResponses.happy;
      addAiMessage(cfg.validation[0]);
    }, 300);
  };

  const moodSuggestions = suggestions[mood] ?? suggestions.happy;
  const progressPct = ((step) / (stepLabels.length - 1)) * 100;

  const mascotMoodMap: Record<string, MascotMood> = {
    happy: "happy",
    sad: "sad",
    overwhelmed: "overwhelmed",
    anxious: "anxious",
    angry: "angry",
    numb: "numb",
  };
  const mascotMood = mascotMoodMap[mood] ?? "default";

  const moodEmoji: Record<string, string> = {
    happy: "😊",
    sad: "😢",
    overwhelmed: "😵",
    anxious: "😰",
    angry: "😤",
    numb: "😶",
  };

  return (
    <main className="min-h-screen gradient-hero py-6 px-4">
      <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-100px)]">
        {/* Header */}
        <div className="glass rounded-2xl p-4 mb-4 flex items-center justify-between shadow-sm border border-violet-100">
          <div className="flex items-center gap-3">
            <Mascot mood={mascotMood} size={44} animate={true} />
            <div>
              <div className="font-bold text-foreground" style={{ fontFamily: 'Poppins, sans-serif' }}>MindMend Companion</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                Here with you · Feeling {moodEmoji[mood]} {mood}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-xs text-muted-foreground text-right hidden sm:block">
              Step {Math.min(step + 1, stepLabels.length)}/{stepLabels.length}
              <br />
              <span className="capitalize text-violet-600 font-semibold">{getFlowStep()}</span>
            </div>
            <button
              onClick={handleReset}
              data-testid="button-reset-flow"
              className="p-2 rounded-full hover:bg-muted transition text-muted-foreground hover:text-foreground"
              title="Start over"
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
              <span className={`text-[9px] capitalize hidden sm:block ${i <= step ? "text-violet-600 font-semibold" : "text-muted-foreground"}`}>
                {s}
              </span>
            </div>
          ))}
        </div>

        {/* Chat area */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1 mb-4">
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
                className={`max-w-[80%] px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user" ? "chat-user" : "chat-ai text-foreground"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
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

        {/* Suggestion chips */}
        {messages.length < 3 && (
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
            disabled={isTyping}
          />
          <button
            data-testid="button-send-message"
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className={`gradient-primary text-white p-2.5 rounded-xl transition-all ${
              input.trim() && !isTyping ? "opacity-100 hover:scale-105" : "opacity-40 cursor-not-allowed"
            }`}
          >
            <Send size={16} />
          </button>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-2">
          This is a supportive tool, not a substitute for professional help.{" "}
          <a href="/crisis-safe" className="text-violet-600 underline">Need urgent support?</a>
        </p>
      </div>
    </main>
  );
}
