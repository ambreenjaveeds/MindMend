import { Heart, Phone, MessageSquare, ExternalLink } from "lucide-react";

const helplines = [
  {
    name: "iCall – TISS",
    number: "9152987821",
    desc: "Free counselling helpline by Tata Institute of Social Sciences",
    available: "Mon–Sat, 8am–10pm",
    type: "call",
  },
  {
    name: "Vandrevala Foundation",
    number: "1860-2662-345",
    desc: "24/7 mental health helpline across India",
    available: "24 hours / 7 days",
    type: "call",
  },
  {
    name: "NIMHANS SNEHI",
    number: "080-46110007",
    desc: "National mental health helpline",
    available: "Mon–Sat, 8am–8pm",
    type: "call",
  },
  {
    name: "iCall SMS / WhatsApp",
    number: "9152987821",
    desc: "Message-based support if calling feels too hard",
    available: "Mon–Sat, 8am–10pm",
    type: "message",
  },
];

const groundingSteps = [
  {
    step: "1",
    title: "Pause & Breathe",
    desc: "Take 3 slow, deep breaths. In through your nose for 4 counts, out through your mouth for 6. Repeat. You are safe right now, in this moment.",
    icon: "🌬️",
    color: "from-violet-100 to-purple-50 border-violet-200",
  },
  {
    step: "2",
    title: "Ground Yourself",
    desc: "Feel your feet on the floor. Press them down firmly. Look around and name 3 things you can see. You are here. You are present.",
    icon: "🌱",
    color: "from-emerald-100 to-teal-50 border-emerald-200",
  },
  {
    step: "3",
    title: "Reach Out",
    desc: "You don't have to face this alone. Tell someone you trust how you're feeling, or call one of the helplines below. Asking for help is an act of courage.",
    icon: "🤝",
    color: "from-pink-100 to-rose-50 border-pink-200",
  },
  {
    step: "4",
    title: "Be Kind to Yourself",
    desc: "Whatever you're going through, you deserve compassion and support. You matter. This pain is temporary, and help is available.",
    icon: "💙",
    color: "from-blue-100 to-sky-50 border-blue-200",
  },
];

export function CrisisSafe() {
  return (
    <main className="min-h-screen py-12 px-6" style={{ background: "linear-gradient(135deg, #fdf2f8 0%, #f0fdf4 50%, #eff6ff 100%)" }}>
      <div className="max-w-2xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-10 animate-fade-in-up">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center shadow-sm animate-pulse-soft">
              <Heart size={32} className="text-rose-500 fill-rose-200" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3 text-rose-700" style={{ fontFamily: 'Poppins, sans-serif' }}>
            You Are Not Alone
          </h1>
          <p className="text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
            If you're feeling overwhelmed, scared, or in crisis — you've come to the right place.  
            <strong className="text-foreground"> Help is here, and you deserve it.</strong>
          </p>
        </div>

        {/* Immediate message */}
        <div className="glass border border-rose-100 rounded-2xl p-6 mb-8 text-center shadow-sm animate-fade-in-up delay-100">
          <p className="text-base leading-relaxed text-foreground">
            Whatever you're feeling right now — pain, hopelessness, fear — those feelings are real and valid.
            You do not have to act on every thought. You can get through this moment.
            <strong className="block mt-2 text-violet-700">Take a breath. We're here with you.</strong>
          </p>
        </div>

        {/* De-escalation Steps */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
            What to do right now
          </h2>
          <div className="space-y-3">
            {groundingSteps.map((step, i) => (
              <div
                key={i}
                data-testid={`crisis-step-${i}`}
                className={`bg-gradient-to-r ${step.color} border rounded-2xl p-4 flex items-start gap-4 animate-fade-in-up`}
                style={{ animationDelay: `${(i + 2) * 0.1}s` }}
              >
                <div className="text-2xl flex-shrink-0">{step.icon}</div>
                <div>
                  <div className="font-bold text-foreground mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    Step {step.step}: {step.title}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Helplines */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Helplines in India
          </h2>
          <p className="text-center text-sm text-muted-foreground mb-4">
            These are free, confidential, and safe to call or message.
          </p>
          <div className="space-y-3">
            {helplines.map((line, i) => (
              <div
                key={i}
                data-testid={`helpline-${i}`}
                className="bg-white border border-violet-100 rounded-2xl p-4 flex items-center justify-between gap-4 shadow-sm hover:shadow-md transition-all animate-fade-in-up"
                style={{ animationDelay: `${(i + 2) * 0.1}s` }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    {line.type === "call" ? (
                      <Phone size={18} className="text-violet-600" />
                    ) : (
                      <MessageSquare size={18} className="text-emerald-600" />
                    )}
                  </div>
                  <div>
                    <div className="font-bold text-foreground text-sm">{line.name}</div>
                    <div className="text-xs text-muted-foreground">{line.desc}</div>
                    <div className="text-xs text-violet-600 mt-0.5">{line.available}</div>
                  </div>
                </div>
                <a
                  href={`tel:${line.number.replace(/[^0-9]/g, "")}`}
                  data-testid={`link-helpline-${i}`}
                  className="flex items-center gap-1 bg-violet-100 text-violet-700 px-3 py-1.5 rounded-full text-sm font-bold hover:bg-violet-200 transition flex-shrink-0"
                >
                  {line.number} <ExternalLink size={12} />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Safe reminder */}
        <div className="bg-gradient-to-br from-violet-100 to-emerald-100 border border-violet-200 rounded-2xl p-6 text-center animate-fade-in-up">
          <div className="text-3xl mb-3">💙</div>
          <p className="font-semibold text-violet-800 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
            You are worthy of love, support, and help.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This platform does not provide emergency services. If you are in immediate danger,
            please call <strong>112 (Emergency India)</strong> or go to your nearest hospital.
            You matter, and professionals are ready to help you.
          </p>
        </div>
      </div>
    </main>
  );
}
