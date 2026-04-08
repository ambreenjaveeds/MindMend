import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Mascot } from "./Mascot";
import { Menu, X, Heart } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/mood", label: "Mood Check" },
  { href: "/toolkit", label: "Toolkit" },
  { href: "/about", label: "About" },
  { href: "/crisis-safe", label: "Crisis Support", urgent: true },
];

export function Navbar() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="glass sticky top-0 z-50 px-4 py-3 shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8">
            <Mascot size={32} animate={false} />
          </div>
          <span className="font-bold text-xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
            <span className="text-violet-500">Mind</span>
            <span className="text-emerald-500">Mend</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-testid={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                link.urgent
                  ? "bg-red-100 text-red-600 hover:bg-red-200"
                  : location === link.href
                  ? "bg-violet-100 text-violet-700"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {link.urgent ? <span className="flex items-center gap-1"><Heart size={12} className="fill-red-500 text-red-500" /> {link.label}</span> : link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/mood"
          data-testid="nav-cta-start"
          className="hidden md:inline-flex items-center gap-2 gradient-primary text-white px-5 py-2 rounded-full text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105"
        >
          Start Mood Check
        </Link>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-full hover:bg-muted transition"
          onClick={() => setMenuOpen(!menuOpen)}
          data-testid="button-mobile-menu"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden mt-3 pb-3 border-t border-border pt-3 flex flex-col gap-1 animate-fade-in-up">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                link.urgent
                  ? "bg-red-50 text-red-600"
                  : location === link.href
                  ? "bg-violet-100 text-violet-700"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/mood"
            onClick={() => setMenuOpen(false)}
            className="gradient-primary text-white px-4 py-3 rounded-xl text-sm font-semibold text-center mt-1"
          >
            Start Mood Check
          </Link>
        </div>
      )}
    </nav>
  );
}
