import { Link } from "react-router-dom";
import { Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { Plus } from "lucide-react";

const ProductCard = ({ p }: { p: Product }) => {
  const { add } = useCart();
  return (
    <div className="group block hover-lift">
      <Link to={`/product/${p.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-onyx mb-5 product-shadow inner-glow-hover">
          <img
            src={p.image}
            alt={p.name}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
          />
          <div className="absolute top-3 left-3 text-[9px] uppercase tracking-[0.3em] text-ember bg-onyx-deep/70 backdrop-blur px-2.5 py-1">
            {p.collection}
          </div>
          <button
            onClick={(e) => { e.preventDefault(); add(p, 1); }}
            aria-label={`Add ${p.name} to bag`}
            className="absolute bottom-3 right-3 w-10 h-10 bg-cream text-onyx flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 hover:bg-ember"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </Link>
      <Link to={`/product/${p.slug}`} className="block">
        <div className="flex items-baseline justify-between gap-3 mb-1.5">
          <h3 className="font-display text-xl text-cream leading-tight">{p.name.split("—")[0].trim()}</h3>
          <span className="text-[11px] uppercase tracking-[0.2em] text-ember whitespace-nowrap">${p.price}</span>
        </div>
        <p className="text-xs text-muted-foreground tracking-wider">
          {p.material.join(" · ")} · {p.height}×{p.width}×{p.length}cm
        </p>
      </Link>
    </div>
  );
};

export default ProductCard;
