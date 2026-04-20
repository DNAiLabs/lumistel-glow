import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const tiers = [
  { name: "Atelier", price: 64, candles: "1 sculpted candle", per: "month", featured: false },
  { name: "Curator", price: 168, candles: "3 sculpted + 1 pillar", per: "month", featured: true },
  { name: "Patron", price: 320, candles: "Full quarterly archive (6 pieces)", per: "quarter", featured: false },
];

const categories = ["Mythology", "Pets", "Flowers", "Everyday"];

const ClubSection = () => {
  const [mode, setMode] = useState<"surprise" | "pick">("surprise");
  const [picked, setPicked] = useState<string[]>(["Mythology", "Pets"]);
  const [tier, setTier] = useState("Curator");

  const toggle = (c: string) => {
    if (picked.includes(c)) setPicked(picked.filter((x) => x !== c));
    else if (picked.length < 4) setPicked([...picked, c]);
  };

  return (
    <section className="relative py-32 px-6 lg:px-12 overflow-hidden grain">
      <div className="absolute inset-0 opacity-30" style={{ background: "var(--gradient-ember)" }} />
      <div className="relative max-w-[1500px] mx-auto">
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <p className="text-[10px] uppercase tracking-[0.5em] text-ember mb-4 flex items-center justify-center gap-2">
            <Sparkles className="w-3 h-3" /> The Club · By Invitation Open
          </p>
          <h2 className="font-display text-6xl md:text-7xl text-cream mb-6 text-balance">
            A new sculpture, every month.
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Members receive a hand-poured sculpture before it's released to the public.
            Skip, swap or pause — your atelier, your rhythm.
          </p>
        </div>

        {/* Tier picker */}
        <div className="grid md:grid-cols-3 gap-5 mb-16 max-w-5xl mx-auto">
          {tiers.map((t) => (
            <button
              key={t.name}
              onClick={() => setTier(t.name)}
              className={cn(
                "text-left p-8 border transition-all duration-500 hover-lift",
                tier === t.name
                  ? "border-ember bg-onyx ember-glow"
                  : "border-border bg-card hover:border-ember/40",
                t.featured && "md:scale-105"
              )}
            >
              {t.featured && (
                <span className="inline-block text-[9px] uppercase tracking-[0.3em] text-ember border border-ember/40 px-2 py-0.5 mb-4">
                  Most Loved
                </span>
              )}
              <h3 className="font-display text-3xl text-cream mb-1">{t.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="font-display text-4xl text-ember">${t.price}</span>
                <span className="text-xs text-muted-foreground">/{t.per}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-6">{t.candles}</p>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li className="flex gap-2"><Check className="w-3 h-3 text-ember mt-0.5 shrink-0" /> Free shipping, always</li>
                <li className="flex gap-2"><Check className="w-3 h-3 text-ember mt-0.5 shrink-0" /> Member-only releases</li>
                <li className="flex gap-2"><Check className="w-3 h-3 text-ember mt-0.5 shrink-0" /> Skip or pause anytime</li>
              </ul>
            </button>
          ))}
        </div>

        {/* Override toggle */}
        <div className="max-w-3xl mx-auto bg-card/60 border border-border/60 p-10">
          <p className="text-[10px] uppercase tracking-[0.4em] text-ember mb-5">Override · Curate Your Box</p>
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button
              onClick={() => setMode("surprise")}
              className={cn(
                "flex-1 py-4 px-6 text-[11px] uppercase tracking-[0.3em] border transition-all duration-500",
                mode === "surprise"
                  ? "border-ember bg-ember/10 text-cream"
                  : "border-border text-muted-foreground hover:border-ember/40"
              )}
            >
              ✦ Surprise Me
            </button>
            <button
              onClick={() => setMode("pick")}
              className={cn(
                "flex-1 py-4 px-6 text-[11px] uppercase tracking-[0.3em] border transition-all duration-500",
                mode === "pick"
                  ? "border-ember bg-ember/10 text-cream"
                  : "border-border text-muted-foreground hover:border-ember/40"
              )}
            >
              ◇ Pick My 4 Categories
            </button>
          </div>

          {mode === "pick" && (
            <div className="animate-fade-up">
              <p className="text-xs text-muted-foreground mb-4">
                Selected {picked.length} of 4 categories
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => toggle(c)}
                    className={cn(
                      "py-3 px-4 text-xs uppercase tracking-[0.2em] border transition-all duration-300",
                      picked.includes(c)
                        ? "border-ember bg-ember text-onyx"
                        : "border-border text-muted-foreground hover:border-ember/50 hover:text-cream"
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {mode === "surprise" && (
            <p className="text-sm text-cream font-display italic text-center py-6">
              Trust the atelier. We'll send a piece you didn't know you needed.
            </p>
          )}

          <button className="w-full mt-8 py-4 bg-cream text-onyx text-[11px] uppercase tracking-[0.3em] hover:bg-ember transition-colors duration-500">
            Begin Membership — {tier}
          </button>
        </div>
      </div>
    </section>
  );
};

export default ClubSection;
