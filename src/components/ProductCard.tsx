import { Link } from "react-router-dom";
import { Product } from "@/data/products";

const ProductCard = ({ p }: { p: Product }) => (
  <Link to={`/product/${p.slug}`} className="group block hover-lift">
    <div className="relative aspect-[4/5] overflow-hidden bg-onyx mb-5 product-shadow">
      <img
        src={p.image}
        alt={p.name}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
      />
      <div className="absolute top-3 left-3 text-[9px] uppercase tracking-[0.3em] text-ember bg-onyx-deep/70 backdrop-blur px-2.5 py-1">
        {p.collection}
      </div>
    </div>
    <div className="flex items-baseline justify-between gap-3 mb-1.5">
      <h3 className="font-display text-xl text-cream leading-tight">{p.name.split("—")[0].trim()}</h3>
      <span className="text-[11px] uppercase tracking-[0.2em] text-ember whitespace-nowrap">${p.price}</span>
    </div>
    <p className="text-xs text-muted-foreground tracking-wider">
      {p.material.join(" · ")} · {p.height}×{p.width}×{p.length}cm
    </p>
  </Link>
);

export default ProductCard;
