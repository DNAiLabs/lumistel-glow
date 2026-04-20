import { useMemo, useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products, collections, Product } from "@/data/products";
import { cn } from "@/lib/utils";
import { ChevronDown, X } from "lucide-react";

type Filters = {
  materials: string[];
  colors: string[];
  hMin: number; hMax: number;
  wMin: number; wMax: number;
  lMin: number; lMax: number;
};

const MATERIALS = ["Soy", "Beeswax", "Coconut"];
const COLORS = ["Onyx", "Cream", "Red", "Burgundy", "Pink", "Gold"];

const Creations = () => {
  const [activeCol, setActiveCol] = useState<typeof collections[number] | "All">("All");
  const [f, setF] = useState<Filters>({
    materials: [], colors: [],
    hMin: 0, hMax: 30, wMin: 0, wMax: 30, lMin: 0, lMax: 30,
  });

  const toggle = (key: "materials" | "colors", v: string) => {
    setF((s) => ({
      ...s,
      [key]: s[key].includes(v) ? s[key].filter((x) => x !== v) : [...s[key], v],
    }));
  };

  const filtered: Product[] = useMemo(() => {
    return products.filter((p) => {
      if (activeCol !== "All" && p.collection !== activeCol) return false;
      if (f.materials.length && !f.materials.some((m) => p.material.includes(m as never))) return false;
      if (f.colors.length && !f.colors.some((c) => p.color.includes(c as never))) return false;
      if (p.height < f.hMin || p.height > f.hMax) return false;
      if (p.width < f.wMin || p.width > f.wMax) return false;
      if (p.length < f.lMin || p.length > f.lMax) return false;
      return true;
    });
  }, [activeCol, f]);

  const activeFilterCount =
    f.materials.length + f.colors.length +
    (f.hMin > 0 || f.hMax < 30 ? 1 : 0) +
    (f.wMin > 0 || f.wMax < 30 ? 1 : 0) +
    (f.lMin > 0 || f.lMax < 30 ? 1 : 0);

  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <header className="pt-32 pb-10 px-6 lg:px-12 border-b border-border/40">
        <div className="max-w-[1500px] mx-auto">
          <p className="text-[10px] uppercase tracking-[0.5em] text-ember mb-4">The Archive</p>
          <h1 className="font-display text-6xl md:text-7xl text-cream mb-8">Creations</h1>

          {/* Top horizontal collections nav */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-6 px-6 lg:mx-0 lg:px-0 scrollbar-hide">
            {(["All", ...collections] as const).map((c) => (
              <button
                key={c}
                onClick={() => setActiveCol(c)}
                className={cn(
                  "shrink-0 px-6 py-3 text-[11px] uppercase tracking-[0.3em] border transition-all duration-500",
                  activeCol === c
                    ? "border-ember bg-ember text-onyx"
                    : "border-border text-muted-foreground hover:border-ember/40 hover:text-cream"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 py-12 grid lg:grid-cols-[260px_1fr] gap-12">
        {/* Left granular filters */}
        <aside className="space-y-10">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl text-cream">Refine</h2>
            {activeFilterCount > 0 && (
              <button
                onClick={() => setF({ materials: [], colors: [], hMin: 0, hMax: 30, wMin: 0, wMax: 30, lMin: 0, lMax: 30 })}
                className="text-[10px] uppercase tracking-[0.25em] text-ember flex items-center gap-1"
              >
                <X className="w-3 h-3" /> Clear ({activeFilterCount})
              </button>
            )}
          </div>

          <FilterGroup label="Material">
            {MATERIALS.map((m) => (
              <CheckRow key={m} label={m} checked={f.materials.includes(m)} onClick={() => toggle("materials", m)} />
            ))}
          </FilterGroup>

          <FilterGroup label="Color">
            <div className="grid grid-cols-3 gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => toggle("colors", c)}
                  className={cn(
                    "py-2 px-2 text-[10px] uppercase tracking-[0.2em] border transition-all",
                    f.colors.includes(c) ? "border-ember bg-ember/10 text-cream" : "border-border text-muted-foreground hover:border-ember/40"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup label="Exact Size (cm)">
            <RangeRow label="Height" min={f.hMin} max={f.hMax}
              onMin={(v) => setF({ ...f, hMin: v })} onMax={(v) => setF({ ...f, hMax: v })} />
            <RangeRow label="Width" min={f.wMin} max={f.wMax}
              onMin={(v) => setF({ ...f, wMin: v })} onMax={(v) => setF({ ...f, wMax: v })} />
            <RangeRow label="Length" min={f.lMin} max={f.lMax}
              onMin={(v) => setF({ ...f, lMin: v })} onMax={(v) => setF({ ...f, lMax: v })} />
            <p className="text-[10px] text-muted-foreground italic mt-3 leading-relaxed">
              Filter by the exact dimensions of your shelf, mantel or alcove.
            </p>
          </FilterGroup>
        </aside>

        {/* Grid */}
        <section>
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/40">
            <p className="text-xs text-muted-foreground uppercase tracking-[0.25em]">
              {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
            </p>
            <button className="text-xs uppercase tracking-[0.25em] text-cream flex items-center gap-2">
              Sort: Curated <ChevronDown className="w-3 h-3" />
            </button>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-32">
              <p className="font-display text-2xl text-cream mb-2">No pieces match this exact configuration.</p>
              <p className="text-sm text-muted-foreground">Loosen a filter to reveal more of the archive.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              {filtered.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </section>
      </div>

      <Footer />
    </div>
  );
};

const FilterGroup = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <h3 className="text-[10px] uppercase tracking-[0.4em] text-ember mb-4 pb-3 border-b border-border/60">{label}</h3>
    <div className="space-y-2">{children}</div>
  </div>
);

const CheckRow = ({ label, checked, onClick }: { label: string; checked: boolean; onClick: () => void }) => (
  <button onClick={onClick} className="flex items-center gap-3 w-full text-left group">
    <span className={cn(
      "w-3.5 h-3.5 border flex items-center justify-center transition-all",
      checked ? "border-ember bg-ember" : "border-muted-foreground/40 group-hover:border-ember"
    )}>
      {checked && <span className="w-1.5 h-1.5 bg-onyx" />}
    </span>
    <span className={cn("text-sm transition-colors", checked ? "text-cream" : "text-muted-foreground group-hover:text-cream")}>
      {label}
    </span>
  </button>
);

const RangeRow = ({ label, min, max, onMin, onMax }: { label: string; min: number; max: number; onMin: (v: number) => void; onMax: (v: number) => void }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
      <span>{label}</span>
      <span className="text-cream">{min}–{max}cm</span>
    </div>
    <div className="flex gap-2">
      <input type="number" value={min} onChange={(e) => onMin(Number(e.target.value))}
        className="w-full bg-input border border-border px-2 py-1.5 text-xs text-cream focus:border-ember outline-none" />
      <input type="number" value={max} onChange={(e) => onMax(Number(e.target.value))}
        className="w-full bg-input border border-border px-2 py-1.5 text-xs text-cream focus:border-ember outline-none" />
    </div>
  </div>
);

export default Creations;
