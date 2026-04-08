import { Link } from "wouter";
import { Mascot } from "@/components/Mascot";
import { Brain, Heart, Users, Lightbulb, ArrowRight } from "lucide-react";

const whyPoints = [
  {
    icon: <Brain size={24} className="text-violet-500" />,
    title: "Evidence-Based Approach",
    desc: "Every conversation flow, every tool, every suggestion is grounded in Cognitive Behavioral Therapy (CBT) and Dialectical Behavior Therapy (DBT) — two of the most effective, researched psychological frameworks for emotional wellbeing.",
    color: "from-violet-100 to-purple-50 border-violet-200",
  },
  {
    icon: <Heart size={24} className="text-pink-500" />,
    title: "Youth-First Design",
    desc: "Designed specifically for ages 13–19, MindMend speaks the language of young people. No clinical jargon, no scary interfaces — just a warm, safe, judgment-free space to feel and heal.",
    color: "from-pink-100 to-rose-50 border-pink-200",
  },
  {
    icon: <Users size={24} className="text-emerald-500" />,
    title: "Accessible to All",
    desc: "Mental health support shouldn't depend on who you know or what you can afford. MindMend is free, always available, and designed to meet young people wherever they are.",
    color: "from-emerald-100 to-teal-50 border-emerald-200",
  },
  {
    icon: <Lightbulb size={24} className="text-yellow-500" />,
    title: "Safe & Responsible",
    desc: "Safety is built in. Every piece of content is carefully designed to be supportive without being triggering. MindMend never suggests harmful actions and always encourages professional support.",
    color: "from-yellow-100 to-amber-50 border-yellow-200",
  },
];

const approaches = [
  {
    abbr: "CBT",
    name: "Cognitive Behavioral Therapy",
    desc: "CBT helps us understand the link between thoughts, feelings, and actions. By identifying and challenging unhelpful thought patterns, we can change how we feel and behave. MindMend's conversation flows are structured around CBT principles: validation → grounding → reframing → thought-emotion-action mapping.",
    color: "bg-violet-500",
  },
  {
    abbr: "DBT",
    name: "Dialectical Behavior Therapy",
    desc: "DBT builds emotional resilience through mindfulness, distress tolerance, emotion regulation, and interpersonal effectiveness. MindMend's grounding exercises, breathing tools, and crisis support content are all inspired by DBT principles.",
    color: "bg-emerald-500",
  },
];

export function About() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="gradient-hero py-16 px-6">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <div className="flex justify-center mb-6">
            <Mascot mood="happy" size={100} animate={true} />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            About <span className="text-violet-600">MindMend</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            A student-built platform for youth mental wellness, created with compassion, science, and the belief that every young person deserves support.
          </p>
        </div>
      </section>

      {/* Innovation section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-block bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              Hackathon Project
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Therapeutic Conversation Flow Generator for Youth Mental Wellness
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              MindMend was built as a response to one of the biggest gaps in youth mental health: accessible, immediate, non-judgmental support. Most teenagers don't know where to start when it comes to understanding their emotions. Therapist waitlists are long, stigma is real, and most "mental health apps" feel clinical and cold.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              MindMend changes that. It meets young people where they are — on their phones, in their bedrooms, in their most vulnerable moments — with warmth, structure, and evidence-based guidance.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {whyPoints.map((point, i) => (
              <div
                key={i}
                data-testid={`about-card-${i}`}
                className={`bg-gradient-to-br ${point.color} border rounded-2xl p-5 animate-fade-in-up`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-3 shadow-sm">
                  {point.icon}
                </div>
                <h3 className="font-bold mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {point.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CBT/DBT Section */}
      <section className="gradient-hero py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8" style={{ fontFamily: 'Poppins, sans-serif' }}>
            The Science Behind MindMend
          </h2>
          <div className="space-y-4">
            {approaches.map((approach, i) => (
              <div
                key={i}
                className="glass border border-white rounded-2xl p-6 shadow-sm animate-fade-in-up"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-12 h-12 ${approach.color} rounded-xl flex items-center justify-center`}>
                    <span className="text-white font-bold text-sm">{approach.abbr}</span>
                  </div>
                  <div>
                    <div className="font-bold text-foreground" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {approach.name}
                    </div>
                    <div className="text-xs text-violet-600 font-semibold">{approach.abbr}</div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{approach.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What makes it unique */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
            What Makes MindMend Unique
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              "Adaptive chat that changes tone based on selected mood",
              "Animated mascot that responds to your emotional state",
              "Structured CBT micro-guidance in every conversation",
              "5-4-3-2-1 grounding, breathing exercises, journaling tools",
              "Remembers your last mood via local storage",
              "Crisis support with India-specific helplines",
              "Completely safe, supportive content for ages 13–19",
              "Fully responsive — works on any device",
            ].map((point, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-foreground">
                <span className="text-violet-500 mt-0.5">✓</span>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero py-12 px-6">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Ready to start your journey?
          </h2>
          <p className="text-muted-foreground mb-6">
            This is a safe, compassionate space built just for you.
          </p>
          <Link
            href="/mood"
            data-testid="button-about-start"
            className="gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
          >
            Begin Mood Check <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
