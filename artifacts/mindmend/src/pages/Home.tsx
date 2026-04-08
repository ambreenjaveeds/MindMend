import { Link } from "wouter";
import { Mascot } from "@/components/Mascot";
import { ArrowRight, Sparkles, Shield, Brain } from "lucide-react";

const features = [
  {
    icon: <Brain className="text-violet-500" size={28} />,
    title: "AI-Guided CBT Conversations",
    desc: "Evidence-based Cognitive Behavioral Therapy principles woven into every conversation, helping you reshape unhelpful thought patterns.",
    color: "from-violet-100 to-purple-50",
    delay: "delay-100",
  },
  {
    icon: <Sparkles className="text-emerald-500" size={28} />,
    title: "Mood-Adaptive Support",
    desc: "Your emotional state is heard and reflected. Our responses shift with your mood — offering what you need, when you need it.",
    color: "from-emerald-100 to-teal-50",
    delay: "delay-200",
  },
  {
    icon: <Shield className="text-pink-500" size={28} />,
    title: "Crisis Safety Toolkit",
    desc: "Immediate, calm support when things feel heavy. Grounding exercises, helplines, and step-by-step safety guidance — always accessible.",
    color: "from-pink-100 to-rose-50",
    delay: "delay-300",
  },
];

export function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero min-h-[90vh] flex flex-col items-center justify-center px-6 py-16 text-center relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-8 left-8 w-32 h-32 rounded-full bg-violet-200 opacity-30 blur-3xl" />
        <div className="absolute bottom-12 right-12 w-40 h-40 rounded-full bg-emerald-200 opacity-30 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-24 h-24 rounded-full bg-pink-200 opacity-25 blur-2xl" />

        {/* Floating orbs */}
        <div className="absolute top-20 right-20 w-4 h-4 rounded-full bg-yellow-300 opacity-60 animate-bounce-soft" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-32 left-24 w-3 h-3 rounded-full bg-violet-400 opacity-50 animate-bounce-soft" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-10 w-5 h-5 rounded-full bg-emerald-300 opacity-50 animate-bounce-soft" style={{ animationDelay: '1.5s' }} />

        <div className="max-w-3xl mx-auto relative z-10">
          {/* Mascot */}
          <div className="flex justify-center mb-6">
            <Mascot mood="happy" size={140} animate={true} />
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-violet-600 font-semibold mb-6 shadow-sm border border-violet-100 animate-fade-in-up">
            <Sparkles size={14} className="text-yellow-400" />
            Youth Mental Wellness Platform
          </div>

          <h1
            className="text-4xl md:text-6xl font-bold leading-tight mb-6 animate-fade-in-up delay-100"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            <span className="text-violet-600">MindMend</span>
            <br />
            <span className="text-foreground">Your Personal</span>
            <br />
            <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Therapeutic Companion
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10 animate-fade-in-up delay-200 leading-relaxed">
            A safe, compassionate space built for young minds.  
            Talk through what you're feeling, discover coping tools, and find your way back to calm.
          </p>

          <div className="flex flex-wrap gap-4 justify-center animate-fade-in-up delay-300">
            <Link
              href="/mood"
              data-testid="button-start-mood-check"
              className="gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              Start Mood Check <ArrowRight size={18} />
            </Link>
            <Link
              href="/toolkit"
              data-testid="button-explore-tools"
              className="bg-white/80 backdrop-blur-sm text-violet-700 border border-violet-200 px-8 py-4 rounded-full text-lg font-semibold shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              Explore Tools
            </Link>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 flex flex-col items-center gap-2 animate-bounce-soft text-muted-foreground opacity-60">
          <div className="w-5 h-8 border-2 border-current rounded-full flex justify-center pt-1">
            <div className="w-1 h-2 bg-current rounded-full animate-bounce" />
          </div>
          <span className="text-xs font-medium">Scroll to explore</span>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              How MindMend Supports You
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Evidence-based tools designed with the science of CBT and DBT, built for young people aged 13–19.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                data-testid={`card-feature-${i}`}
                className={`bg-gradient-to-br ${feature.color} rounded-2xl p-6 border border-white shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-fade-in-up ${feature.delay}`}
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CBT / DBT Info Section */}
      <section className="py-20 px-6 gradient-hero">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Science meets compassion
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            MindMend is grounded in Cognitive Behavioral Therapy (CBT) and Dialectical Behavior Therapy (DBT) — proven approaches that help you understand the link between thoughts, feelings, and actions.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {[
              { label: "Validation", emoji: "💬", desc: "Your feelings are always valid" },
              { label: "Grounding", emoji: "🌱", desc: "Stay present in tough moments" },
              { label: "Reframing", emoji: "✨", desc: "See situations in a new light" },
            ].map((item, i) => (
              <div key={i} className="glass rounded-2xl p-5 text-center shadow-sm">
                <div className="text-3xl mb-2">{item.emoji}</div>
                <div className="font-bold text-violet-700 mb-1">{item.label}</div>
                <div className="text-sm text-muted-foreground">{item.desc}</div>
              </div>
            ))}
          </div>
          <Link
            href="/mood"
            data-testid="button-begin-journey"
            className="gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
          >
            Begin Your Journey <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-border py-8 px-6 text-center text-sm text-muted-foreground">
        <div className="flex justify-center mb-3">
          <Mascot size={40} animate={false} />
        </div>
        <p className="font-semibold text-foreground mb-1">MindMend</p>
        <p>Built with care for youth mental wellness. This platform is not a substitute for professional mental health care.</p>
        <p className="mt-2">
          In crisis? Visit our{" "}
          <Link href="/crisis-safe" className="text-violet-600 underline font-semibold">Crisis Support page</Link>.
        </p>
      </footer>
    </main>
  );
}
