import { useEffect, useState } from "react";

type MascotMood = "happy" | "sad" | "overwhelmed" | "anxious" | "angry" | "numb" | "default";

interface MascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
  animate?: boolean;
}

export function Mascot({ mood = "default", size = 120, className = "", animate = true }: MascotProps) {
  const [eyePos, setEyePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!animate) return;
    const interval = setInterval(() => {
      setEyePos({
        x: Math.random() * 4 - 2,
        y: Math.random() * 4 - 2,
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [animate]);

  const moodColors: Record<MascotMood, { body: string; cheek: string; aura: string }> = {
    happy:       { body: "#A78BFA", cheek: "#F9A8D4", aura: "#FDE68A" },
    sad:         { body: "#93C5FD", cheek: "#BAE6FD", aura: "#BAE6FD" },
    overwhelmed: { body: "#C4B5FD", cheek: "#DDD6FE", aura: "#EDE9FE" },
    anxious:     { body: "#6EE7B7", cheek: "#A7F3D0", aura: "#D1FAE5" },
    angry:       { body: "#FCA5A5", cheek: "#FCD34D", aura: "#FDE68A" },
    numb:        { body: "#D1D5DB", cheek: "#E5E7EB", aura: "#F3F4F6" },
    default:     { body: "#A78BFA", cheek: "#F9A8D4", aura: "#FDE68A" },
  };

  const colors = moodColors[mood];

  const getMouthPath = () => {
    switch (mood) {
      case "happy":   return "M 42 72 Q 60 88 78 72";
      case "sad":     return "M 42 80 Q 60 65 78 80";
      case "overwhelmed": return "M 42 76 Q 60 70 78 76";
      case "anxious": return "M 42 75 Q 60 82 78 75";
      case "angry":   return "M 42 80 Q 60 68 78 80";
      case "numb":    return "M 42 76 L 78 76";
      default:        return "M 42 72 Q 60 88 78 72";
    }
  };

  const getEyebrowPath = () => {
    switch (mood) {
      case "angry":       return { left: "M 36 44 Q 48 38 52 42", right: "M 68 42 Q 72 38 84 44" };
      case "sad":         return { left: "M 36 48 Q 48 44 52 48", right: "M 68 48 Q 72 44 84 48" };
      case "overwhelmed": return { left: "M 36 46 Q 48 42 52 44", right: "M 68 44 Q 72 42 84 46" };
      default:            return { left: "M 36 48 Q 48 46 52 48", right: "M 68 48 Q 72 46 84 48" };
    }
  };

  const eyebrows = getEyebrowPath();

  return (
    <div className={`relative inline-block ${animate ? "animate-float" : ""} ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width={size} height={size}>
        {/* Aura / glow */}
        <ellipse cx="60" cy="110" rx="35" ry="8" fill={colors.aura} opacity="0.4" />
        
        {/* Body */}
        <circle cx="60" cy="60" r="48" fill={colors.body} />
        
        {/* Highlights */}
        <ellipse cx="40" cy="36" rx="12" ry="8" fill="white" opacity="0.3" transform="rotate(-20 40 36)" />
        
        {/* Eyes */}
        <g transform={`translate(${eyePos.x}, ${eyePos.y})`}>
          <circle cx="44" cy="56" r="10" fill="white" />
          <circle cx="76" cy="56" r="10" fill="white" />
          <circle cx="46" cy="57" r="5" fill="#3B1D8A" />
          <circle cx="78" cy="57" r="5" fill="#3B1D8A" />
          <circle cx="48" cy="54" r="2" fill="white" />
          <circle cx="80" cy="54" r="2" fill="white" />
          {/* Eye sparkle for happy mood */}
          {mood === "happy" && (
            <>
              <circle cx="50" cy="52" r="1" fill="white" />
              <circle cx="82" cy="52" r="1" fill="white" />
            </>
          )}
          {/* Wide eyes for overwhelmed/anxious */}
          {(mood === "overwhelmed" || mood === "anxious") && (
            <>
              <circle cx="44" cy="56" r="12" fill="white" fillOpacity="0.3" />
              <circle cx="76" cy="56" r="12" fill="white" fillOpacity="0.3" />
            </>
          )}
        </g>

        {/* Eyebrows */}
        <path d={eyebrows.left} stroke="#3B1D8A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d={eyebrows.right} stroke="#3B1D8A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        
        {/* Mouth */}
        <path d={getMouthPath()} stroke="#3B1D8A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        
        {/* Cheeks */}
        <ellipse cx="28" cy="70" rx="10" ry="6" fill={colors.cheek} opacity="0.6" />
        <ellipse cx="92" cy="70" rx="10" ry="6" fill={colors.cheek} opacity="0.6" />
        
        {/* Ears / horns (little bumps for cuteness) */}
        <circle cx="22" cy="32" r="8" fill={colors.body} />
        <circle cx="98" cy="32" r="8" fill={colors.body} />
        <circle cx="22" cy="32" r="4" fill={colors.aura} opacity="0.6" />
        <circle cx="98" cy="32" r="4" fill={colors.aura} opacity="0.6" />

        {/* Stars / sparkles for happy */}
        {mood === "happy" && (
          <>
            <path d="M 14 50 L 16 46 L 18 50 L 22 52 L 18 54 L 16 58 L 14 54 L 10 52 Z" fill="#FDE68A" opacity="0.8" />
            <path d="M 98 38 L 100 34 L 102 38 L 106 40 L 102 42 L 100 46 L 98 42 L 94 40 Z" fill="#F9A8D4" opacity="0.8" />
          </>
        )}

        {/* Sweat drop for overwhelmed/anxious */}
        {(mood === "overwhelmed" || mood === "anxious") && (
          <ellipse cx="96" cy="40" rx="4" ry="6" fill="#BAE6FD" opacity="0.7" />
        )}

        {/* ZZZ for numb */}
        {mood === "numb" && (
          <>
            <text x="85" y="28" fill="#9CA3AF" fontSize="10" fontWeight="bold" opacity="0.6">z</text>
            <text x="92" y="18" fill="#9CA3AF" fontSize="14" fontWeight="bold" opacity="0.5">z</text>
          </>
        )}
      </svg>
    </div>
  );
}

export type { MascotMood };
