import { useState } from "react";
import { useLocation } from "wouter";
import { Mascot } from "@/components/Mascot";
import type { MascotMood } from "@/components/Mascot";

type Mood = {
  id: string;
  label: string;
  emoji: string;
  desc: string;
  color: string;
  bgColor: string;
  mascotMood: MascotMood;
};

const moods: Mood[] = [
  {
    id: "happy",
    label: "Happy",
    emoji: "😊",
    desc: "Feeling good today!",
    color: "text-yellow-600",
    bgColor: "from-yellow-100 to-amber-50 border-yellow-200",
    mascotMood: "happy",
  },
  {
    id: "sad",
    label: "Sad",
    emoji: "😢",
    desc: "Feeling down or low",
    color: "text-blue-600",
    bgColor: "from-blue-100 to-sky-50 border-blue-200",
    mascotMood: "sad",
  },
  {
    id: "overwhelmed",
    label: "Overwhelmed",
    emoji: "😵",
    desc: "Too much to handle",
    color: "text-purple-600",
    bgColor: "from-purple-100 to-violet-50 border-purple-200",
    mascotMood: "overwhelmed",
  },
  {
    id: "anxious",
    label: "Anxious",
    emoji: "😰",
    desc: "Worried or uneasy",
    color: "text-emerald-600",
    bgColor: "from-emerald-100 to-teal-50 border-emerald-200",
    mascotMood: "anxious",
  },
  {
    id: "angry",
    label: "Angry",
    emoji: "😤",
    desc: "Frustrated or upset",
    color: "text-red-600",
    bgColor: "from-red-100 to-rose-50 border-red-200",
    mascotMood: "angry",
  },
  {
    id: "numb",
    label: "Numb",
    emoji: "😶",
    desc: "Disconnected or empty",
    color: "text-gray-600",
    bgColor: "from-gray-100 to-slate-50 border-gray-200",
    mascotMood: "numb",
  },
];

export function MoodCheck() {
  const [selected, setSelected] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  const selectedMood = moods.find((m) => m.id === selected);

  const handleSelect = (moodId: string) => {
    setSelected(moodId);
    localStorage.setItem("mindmend_last_mood", moodId);
  };

  const handleContinue = () => {
    if (!selected) return;
    setLocation(`/flow?mood=${selected}`);
  };

  return (
    <main className="min-h-screen gradient-hero py-12 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 animate-fade-in-up">
          <div className="flex justify-center mb-6">
            <Mascot
              mood={selectedMood?.mascotMood ?? "default"}
              size={110}
              animate={true}
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
            How are you feeling today?
          </h1>
          <p className="text-muted-foreground text-lg">
            No judgment here. Just pick what feels closest to right now.
          </p>
        </div>

        {/* Mood Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
          {moods.map((mood, i) => (
            <button
              key={mood.id}
              data-testid={`button-mood-${mood.id}`}
              onClick={() => handleSelect(mood.id)}
              className={`mood-btn bg-gradient-to-br ${mood.bgColor} border-2 rounded-2xl p-5 text-center transition-all cursor-pointer
                animate-fade-in-up ${i < 2 ? 'delay-100' : i < 4 ? 'delay-200' : 'delay-300'}
                ${selected === mood.id ? "selected ring-2 ring-violet-400 ring-offset-2" : ""}
              `}
            >
              <div className="text-4xl mb-2">{mood.emoji}</div>
              <div className={`font-bold text-base ${mood.color}`}>{mood.label}</div>
              <div className="text-xs text-muted-foreground mt-1">{mood.desc}</div>
            </button>
          ))}
        </div>

        {/* Selected mood message */}
        {selectedMood && (
          <div className="glass rounded-2xl p-5 text-center mb-6 animate-fade-in-up border border-violet-100">
            <p className="text-muted-foreground text-sm mb-1">You selected</p>
            <p className="text-xl font-bold text-violet-700">
              {selectedMood.emoji} {selectedMood.label}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {getMoodMessage(selectedMood.id)}
            </p>
          </div>
        )}

        {/* Continue Button */}
        <div className="text-center animate-fade-in-up delay-500">
          <button
            data-testid="button-continue-to-flow"
            onClick={handleContinue}
            disabled={!selected}
            className={`gradient-primary text-white px-10 py-4 rounded-full text-lg font-semibold shadow-lg transition-all duration-300
              ${selected ? "hover:shadow-xl hover:scale-105 opacity-100" : "opacity-40 cursor-not-allowed"}
            `}
          >
            Let's Talk →
          </button>
          <p className="text-xs text-muted-foreground mt-3">
            Your feelings are safe and private here
          </p>
        </div>
      </div>
    </main>
  );
}

function getMoodMessage(moodId: string): string {
  const messages: Record<string, string> = {
    happy: "That's wonderful! Let's reflect on what's going well.",
    sad: "It's okay to feel sad. I'm here to listen and support you.",
    overwhelmed: "You're carrying a lot right now. Let's take it one step at a time.",
    anxious: "Anxiety can feel heavy. We'll breathe through this together.",
    angry: "Your anger is valid. Let's find a safe way to work through it.",
    numb: "Feeling numb is real too. Let's gently explore what you need.",
  };
  return messages[moodId] ?? "";
}
