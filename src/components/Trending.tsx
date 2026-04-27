import { Link } from "react-router-dom";
import { products } from "@/data/products";

const trendingSlugs = ["medusa-serpent", "geometric-bear", "rose-bloom", "classic-pillar", "french-bulldog", "peony-bloom"];

const Trending = () => {
  const items = trendingSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter(Boolean)
    .slice(0, 6);

  return (
    <section className="py-32 px-6 lg:px-12">
      <div className="max-w-[1500px] mx-auto">
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-[10px] uppercase tracking-[0.5em] text-ember mb-4">Currently Coveted</p>
            <h2 className="font-display text-5xl md:text-6xl text-cream">Trending in the atelier</h2>
          </div>
          <Link to="/store" className="hidden md:inline-block text-[11px] uppercase tracking-[0.3em] text-muted-foreground hover:text-ember transition-colors">
            View all {products.length} pieces →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-10">
          {items.slice(0, 3).map((p, i) => (
            <Link to={`/product/${p!.slug}`} key={p!.id} className="group hover-lift">
              <div className="relative aspect-[4/5] overflow-hidden bg-onyx mb-6 product-shadow">
                <img
                  src={p!.image}
                  alt={p!.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1800ms] group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 text-[9px] uppercase tracking-[0.3em] text-ember bg-onyx-deep/60 backdrop-blur px-3 py-1.5">
                  №{String(i + 1).padStart(2, "0")} · Trending
                </div>
              </div>
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="font-display text-2xl text-cream">{p!.name.split("—")[0].trim()}</h3>
                <span className="text-[11px] uppercase tracking-[0.2em] text-ember">${p!.price}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{p!.story.split(".")[0]}.</p>
            </Link>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-3 gap-3 md:hidden">
          {items.slice(3).map((p) => (
            <Link to={`/product/${p!.slug}`} key={p!.id} className="aspect-square bg-onyx overflow-hidden">
              <img src={p!.image} alt={p!.name} className="w-full h-full object-cover" loading="lazy" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trending;
