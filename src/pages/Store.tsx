import { useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products, collections } from "@/data/products";
import { SEO } from "@/lib/seo";
import { ChevronDown } from "lucide-react";

type Sort = "curated" | "price-asc" | "price-desc" | "burn";

const Store = () => {
  const [sort, setSort] = useState<Sort>("curated");
  const [filterCol, setFilterCol] = useState<string | null>(null);

  let list = filterCol ? products.filter((p) => p.collection === filterCol) : [...products];
  if (sort === "price-asc") list = list.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list = list.sort((a, b) => b.price - a.price);
  if (sort === "burn") list = list.sort((a, b) => b.burnHours - a.burnHours);

  const next: Record<Sort, Sort> = {
    curated: "price-asc", "price-asc": "price-desc", "price-desc": "burn", burn: "curated",
  };
  const sortLabel: Record<Sort, string> = {
    curated: "Curated", "price-asc": "Price: Low → High", "price-desc": "Price: High → Low", burn: "Longest Burn",
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="The Store — Sculptural Hand-Poured Candles | Lumistel Atelier"
        description="Shop every Lumistel piece — sculptural soy and beeswax candles hand-poured in our atelier. Mythology, animals, botanical and everyday objects. Free US shipping over $120."
      />
      <Nav />
      <header className="pt-32 pb-12 px-6 lg:px-12 border-b border-border/40">
        <div className="max-w-[1500px] mx-auto">
          <p className="text-[10px] uppercase tracking-[0.5em] text-ember mb-4">Shop the Atelier</p>
          <h1 className="font-display text-6xl md:text-7xl text-cream mb-3">Store</h1>
          <p className="text-muted-foreground max-w-xl">Every piece, hand-poured and ready to ship within 48 hours.</p>
        </div>
      </header>
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 py-12">
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <button
            onClick={() => setFilterCol(null)}
            className={`text-[11px] uppercase tracking-[0.25em] px-4 py-2 border transition-colors ${
              filterCol === null ? "border-ember text-ember" : "border-border text-muted-foreground hover:text-cream"
            }`}
          >
            All ({products.length})
          </button>
          {collections.map((c) => {
            const n = products.filter((p) => p.collection === c).length;
            return (
              <button
                key={c}
                onClick={() => setFilterCol(c)}
                className={`text-[11px] uppercase tracking-[0.25em] px-4 py-2 border transition-colors ${
                  filterCol === c ? "border-ember text-ember" : "border-border text-muted-foreground hover:text-cream"
                }`}
              >
                {c} ({n})
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/40">
          <p className="text-xs text-muted-foreground uppercase tracking-[0.25em]">{list.length} pieces</p>
          <button
            onClick={() => setSort(next[sort])}
            className="text-xs uppercase tracking-[0.25em] text-cream flex items-center gap-2 hover:text-ember transition-colors"
          >
            Sort: {sortLabel[sort]} <ChevronDown className="w-3 h-3" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Store;
