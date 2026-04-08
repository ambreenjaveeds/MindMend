import { useState, useEffect, useRef } from "react";
import { Wind, MapPin, Sparkles, BookOpen, ChevronDown, ChevronUp } from "lucide-react";

const affirmations = [
  "I am worthy of love and kindness — including from myself.",
  "This feeling is temporary. I have survived hard days before.",
  "I am doing the best I can with what I have right now.",
  "My emotions are valid, and I am safe to feel them.",
  "I am stronger than I think, and braver than I feel.",
  "I deserve peace. I am allowed to take up space.",
  "Every small step I take counts. Progress is progress.",
  "I am not my thoughts. I can observe them and let them pass.",
  "I am growing, healing, and becoming more every day.",
  "Being kind to myself is not weakness — it is wisdom.",
];

const journalPrompts = [
  "What is one thing that happened today that I'm grateful for, even if it was small?",
  "What emotion am I feeling most strongly right now, and where do I feel it in my body?",
  "If I could tell my past self one kind thing, what would it be?",
  "What is one worry I'm carrying? What would I say to a friend with the same worry?",
  "What does my ideal 'safe space' look like? Describe it in detail.",
  "What's one thing I did this week that I'm proud of?",
  "Who or what made me feel supported recently? How did that feel?",
  "What is something I want to let go of, and what would releasing it feel like?",
  "If today had a colour, what would it be and why?",
  "What does 'healing' mean to me personally?",
];

const groundingSteps = [
  { sense: "SEE", count: 5, icon: "👁️", color: "from-violet-100 to-purple-50", border: "border-violet-200", text: "text-violet-700", prompt: "Name 5 things you can see around you right now." },
  { sense: "TOUCH", count: 4, icon: "✋", color: "from-emerald-100 to-teal-50", border: "border-emerald-200", text: "text-emerald-700", prompt: "Name 4 things you can physically touch nearby." },
  { sense: "HEAR", count: 3, icon: "👂", color: "from-yellow-100 to-amber-50", border: "border-yellow-200", text: "text-yellow-700", prompt: "Name 3 things you can hear right now." },
  { sense: "SMELL", count: 2, icon: "👃", color: "from-pink-100 to-rose-50", border: "border-pink-200", text: "text-pink-700", prompt: "Name 2 things you can smell (or remember a smell you love)." },
  { sense: "TASTE", count: 1, icon: "👅", color: "from-blue-100 to-sky-50", border: "border-blue-200", text: "text-blue-700", prompt: "Name 1 thing you can taste (or take a sip of water)." },
];

function BreathingExercise() {
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale" | "rest">("inhale");
  const [count, setCount] = useState(0);
  const [cycle, setCycle] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const phaseConfig = {
    inhale: { duration: 4, next: "hold" as const, label: "Breathe In", color: "bg-violet-200 border-violet-300" },
    hold:   { duration: 2, next: "exhale" as const, label: "Hold", color: "bg-emerald-200 border-emerald-300" },
    exhale: { duration: 6, next: "rest" as const, label: "Breathe Out", color: "bg-pink-200 border-pink-300" },
    rest:   { duration: 1, next: "inhale" as const, label: "Rest", color: "bg-yellow-100 border-yellow-200" },
  };

  useEffect(() => {
    if (!isRunning) return;
    const cfg = phaseConfig[phase];
    let elapsed = 0;
    intervalRef.current = setInterval(() => {
      elapsed++;
      setCount(elapsed);
      if (elapsed >= cfg.duration) {
        clearInterval(intervalRef.current!);
        setPhase(cfg.next);
        setCount(0);
        if (cfg.next === "inhale") setCycle((c) => c + 1);
      }
    }, 1000);
    return () => clearInterval(intervalRef.current!);
  }, [isRunning, phase]);

  const handleToggle = () => {
    if (isRunning) {
      clearInterval(intervalRef.current!);
      setIsRunning(false);
      setPhase("inhale");
      setCount(0);
      setCycle(0);
    } else {
      setIsRunning(true);
    }
  };

  const cfg = phaseConfig[phase];

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
        {/* Outer ripple */}
        {isRunning && (
          <div className={`absolute inset-0 rounded-full border-4 ${cfg.color} opacity-30 animate-ping`} style={{ animationDuration: '2s' }} />
        )}
        {/* Main circle */}
        <div
          className={`absolute rounded-full border-4 transition-all duration-1000 ease-in-out ${cfg.color} ${isRunning ? "breathe-circle" : ""}`}
          style={{
            width: 160,
            height: 160,
            animationDuration: `${phaseConfig[phase].duration}s`,
          }}
        />
        {/* Inner circle */}
        <div
          className={`relative z-10 w-24 h-24 rounded-full flex flex-col items-center justify-center border-2 ${cfg.color} transition-all duration-1000 ${isRunning ? "breathe-circle-inner" : ""}`}
          style={{ animationDuration: `${phaseConfig[phase].duration}s` }}
        >
          <div className="text-2xl font-bold text-violet-700" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {isRunning ? phaseConfig[phase].duration - count : "4"}
          </div>
          <div className="text-xs text-muted-foreground">sec</div>
        </div>
      </div>

      <div className="text-center">
        <div className="text-lg font-bold text-violet-700" style={{ fontFamily: 'Poppins, sans-serif' }}>
          {isRunning ? cfg.label : "Ready?"}
        </div>
        {cycle > 0 && <div className="text-sm text-muted-foreground mt-1">{cycle} cycle{cycle !== 1 ? 's' : ''} completed</div>}
      </div>

      <button
        data-testid="button-breathing-toggle"
        onClick={handleToggle}
        className={`px-8 py-3 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105 ${
          isRunning ? "bg-red-400 hover:bg-red-500" : "gradient-primary"
        }`}
      >
        {isRunning ? "Stop" : "Start Breathing"}
      </button>
    </div>
  );
}

function GroundingExercise() {
  const [currentStep, setCurrentStep] = useState(0);
  const [checked, setChecked] = useState<boolean[]>(new Array(5).fill(false));

  const handleCheck = (idx: number) => {
    const newChecked = [...checked];
    newChecked[idx] = true;
    setChecked(newChecked);
    if (idx < 4) setCurrentStep(idx + 1);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setChecked(new Array(5).fill(false));
  };

  const allDone = checked.every(Boolean);

  return (
    <div className="space-y-3">
      {groundingSteps.map((step, i) => (
        <div
          key={i}
          data-testid={`grounding-step-${i}`}
          className={`bg-gradient-to-r ${step.color} border ${step.border} rounded-2xl p-4 flex items-start gap-3 transition-all duration-300 ${
            i === currentStep && !checked[i] ? "shadow-md scale-[1.02]" : i > currentStep ? "opacity-50" : ""
          }`}
        >
          <div className="text-2xl">{step.icon}</div>
          <div className="flex-1">
            <div className={`text-xs font-bold ${step.text} mb-1`}>
              {step.count} — {step.sense}
            </div>
            <div className="text-sm text-foreground">{step.prompt}</div>
          </div>
          {!checked[i] && i === currentStep && (
            <button
              data-testid={`button-grounding-done-${i}`}
              onClick={() => handleCheck(i)}
              className={`text-xs font-semibold ${step.text} bg-white/70 px-3 py-1.5 rounded-full border ${step.border} hover:bg-white transition`}
            >
              Done ✓
            </button>
          )}
          {checked[i] && <div className="text-emerald-500 font-bold text-lg">✓</div>}
        </div>
      ))}

      {allDone && (
        <div className="bg-gradient-to-r from-violet-100 to-emerald-100 rounded-2xl p-4 text-center animate-fade-in-up">
          <div className="text-2xl mb-2">🌟</div>
          <div className="font-bold text-violet-700">Amazing work!</div>
          <div className="text-sm text-muted-foreground mb-3">You just completed a full grounding exercise.</div>
          <button onClick={handleReset} className="text-xs text-violet-600 underline">Reset</button>
        </div>
      )}
    </div>
  );
}

function AffirmationGenerator() {
  const [affirmation, setAffirmation] = useState<string>(affirmations[0]);
  const [visible, setVisible] = useState(true);

  const newAffirmation = () => {
    setVisible(false);
    setTimeout(() => {
      const next = affirmations[Math.floor(Math.random() * affirmations.length)];
      setAffirmation(next);
      setVisible(true);
    }, 300);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div
        className={`bg-gradient-to-br from-violet-50 to-pink-50 border border-violet-100 rounded-2xl p-6 text-center shadow-sm transition-all duration-300 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        <div className="text-4xl mb-4">✨</div>
        <p className="text-lg font-medium text-violet-800 leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
          "{affirmation}"
        </p>
      </div>
      <button
        data-testid="button-new-affirmation"
        onClick={newAffirmation}
        className="gradient-primary text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-all"
      >
        New Affirmation
      </button>
    </div>
  );
}

function JournalPromptGenerator() {
  const [prompt, setPrompt] = useState<string>(journalPrompts[0]);
  const [visible, setVisible] = useState(true);

  const newPrompt = () => {
    setVisible(false);
    setTimeout(() => {
      const next = journalPrompts[Math.floor(Math.random() * journalPrompts.length)];
      setPrompt(next);
      setVisible(true);
    }, 300);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div
        className={`bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-6 text-center shadow-sm transition-all duration-300 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        <div className="text-4xl mb-4">📖</div>
        <p className="text-lg font-medium text-amber-800 leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
          {prompt}
        </p>
      </div>
      <button
        data-testid="button-new-journal-prompt"
        onClick={newPrompt}
        className="gradient-yellow text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-all"
        style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}
      >
        New Prompt
      </button>
    </div>
  );
}

const tools = [
  {
    id: "breathing",
    icon: <Wind size={24} className="text-violet-500" />,
    title: "1-Minute Breathing Exercise",
    desc: "Box breathing to calm your nervous system",
    color: "from-violet-100 to-purple-50",
    border: "border-violet-200",
    component: <BreathingExercise />,
  },
  {
    id: "grounding",
    icon: <MapPin size={24} className="text-emerald-500" />,
    title: "5-4-3-2-1 Grounding",
    desc: "Come back to the present moment through your senses",
    color: "from-emerald-100 to-teal-50",
    border: "border-emerald-200",
    component: <GroundingExercise />,
  },
  {
    id: "affirmation",
    icon: <Sparkles size={24} className="text-pink-500" />,
    title: "Positive Affirmation Generator",
    desc: "A gentle reminder of your worth and strength",
    color: "from-pink-100 to-rose-50",
    border: "border-pink-200",
    component: <AffirmationGenerator />,
  },
  {
    id: "journal",
    icon: <BookOpen size={24} className="text-amber-500" />,
    title: "Journal Prompt Generator",
    desc: "A thoughtful prompt to start writing and reflecting",
    color: "from-yellow-100 to-amber-50",
    border: "border-yellow-200",
    component: <JournalPromptGenerator />,
  },
];

export function Toolkit() {
  const [openTool, setOpenTool] = useState<string | null>("breathing");

  return (
    <main className="min-h-screen gradient-hero py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10 animate-fade-in-up">
          <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Self-Help Toolkit
          </h1>
          <p className="text-muted-foreground text-lg">
            Immediate tools for when you need a moment of calm or clarity.
          </p>
        </div>

        <div className="space-y-4">
          {tools.map((tool, i) => (
            <div
              key={tool.id}
              data-testid={`card-tool-${tool.id}`}
              className={`bg-gradient-to-br ${tool.color} border ${tool.border} rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in-up delay-${(i + 1) * 100}`}
            >
              <button
                data-testid={`button-tool-toggle-${tool.id}`}
                onClick={() => setOpenTool(openTool === tool.id ? null : tool.id)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    {tool.icon}
                  </div>
                  <div>
                    <div className="font-bold text-foreground" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {tool.title}
                    </div>
                    <div className="text-sm text-muted-foreground">{tool.desc}</div>
                  </div>
                </div>
                {openTool === tool.id ? (
                  <ChevronUp size={20} className="text-muted-foreground flex-shrink-0" />
                ) : (
                  <ChevronDown size={20} className="text-muted-foreground flex-shrink-0" />
                )}
              </button>

              {openTool === tool.id && (
                <div className="px-5 pb-6 animate-fade-in-up">
                  <div className="h-px bg-white/60 mb-5" />
                  {tool.component}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 glass rounded-2xl p-5 text-center border border-violet-100 animate-fade-in-up delay-500">
          <p className="text-sm text-muted-foreground">
            These tools are meant to support you, but they're not a substitute for professional care.
            <br />
            If you're struggling, please reach out to a trusted adult or our{" "}
            <a href="/crisis-safe" className="text-violet-600 font-semibold underline">Crisis Support page</a>.
          </p>
        </div>
      </div>
    </main>
  );
}
