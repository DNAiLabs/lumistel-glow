import { Link } from "react-router-dom";
import pillars from "@/assets/candle-pillars.jpg";
import flowers from "@/assets/candle-flowers.jpg";
import tooth from "@/assets/candle-tooth.jpg";

const items = [
  { img: pillars, name: "Pillars", slug: "pillars", desc: "The triptych. Cream beeswax in graduated heights.", price: "From $96" },
  { img: flowers, name: "Botanical Flowers", slug: "botanical-flowers", desc: "Hand-sculpted bouquet that never wilts — until you light it.", price: "$88" },
  { img: tooth, name: "The Tooth", slug: "the-tooth", desc: "Anatomical molar, pearl wax, brushed gold root.", price: "$58" },
];

const Trending = () => (
  <section className="py-32 px-6 lg:px-12">
    <div className="max-w-[1500px] mx-auto">
      <div className="flex items-end justify-between mb-16">
        <div>
          <p className="text-[10px] uppercase tracking-[0.5em] text-ember mb-4">Currently Coveted</p>
          <h2 className="font-display text-5xl md:text-6xl text-cream">Trending in the atelier</h2>
        </div>
        <Link to="/store" className="hidden md:inline-block text-[11px] uppercase tracking-[0.3em] text-muted-foreground hover:text-ember transition-colors">
          View all 84 pieces →
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-10">
        {items.map((item, i) => (
          <Link
            to={`/product/${item.slug}`}
            key={item.name}
            className="group hover-lift"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-onyx mb-6 product-shadow">
              <img
                src={item.img}
                alt={item.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1800ms] group-hover:scale-110"
              />
              <div className="absolute top-4 left-4 text-[9px] uppercase tracking-[0.3em] text-ember bg-onyx-deep/60 backdrop-blur px-3 py-1.5">
                №{String(i + 1).padStart(2, "0")} · Trending
              </div>
            </div>
            <div className="flex items-baseline justify-between mb-2">
              <h3 className="font-display text-2xl text-cream">{item.name}</h3>
              <span className="text-[11px] uppercase tracking-[0.2em] text-ember">{item.price}</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default Trending;
