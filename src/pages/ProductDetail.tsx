import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { getProduct, getRelated } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { SEO } from "@/lib/seo";
import { Minus, Plus, Truck, ShieldCheck, Flame, Check } from "lucide-react";

const ProductDetail = () => {
  const { slug } = useParams();
  const product = slug ? getProduct(slug) : undefined;
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [imgIdx, setImgIdx] = useState(0);

  if (!product) return <Navigate to="/store" replace />;

  // Build varied gallery using product image with different framing classes
  const galleryFrames = [
    "object-cover object-center",
    "object-cover object-top scale-110",
    "object-cover object-center scale-125",
    "object-cover object-bottom scale-105",
  ];
  const related = getRelated(product, 3);

  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    image: [product.image],
    description: product.story,
    sku: product.id,
    brand: { "@type": "Brand", name: "Lumistel" },
    offers: {
      "@type": "Offer",
      url: typeof window !== "undefined" ? window.location.href : "",
      priceCurrency: "USD",
      price: product.price,
      availability: product.inStock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`${product.name} — Hand-Poured Sculptural Candle | Lumistel`}
        description={`${product.story.slice(0, 155)}`}
        type="product"
        image={product.image}
        jsonLd={jsonLd}
      />
      <Nav />

      <main className="pt-32 pb-32 px-6 lg:px-12">
        <div className="max-w-[1500px] mx-auto">
          <nav className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-10">
            <Link to="/" className="hover:text-ember">Atelier</Link> /{" "}
            <Link to="/creations" className="hover:text-ember">{product.collection}</Link> /{" "}
            <span className="text-cream">{product.name.split("—")[0].trim()}</span>
          </nav>

          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20">
            {/* Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-[4/5] bg-onyx product-shadow overflow-hidden vignette">
                <img
                  src={product.image}
                  alt={`${product.name} — view ${imgIdx + 1}`}
                  className={`absolute inset-0 w-full h-full transition-all duration-700 ${galleryFrames[imgIdx]}`}
                />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {galleryFrames.map((f, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIdx(i)}
                    aria-label={`View angle ${i + 1}`}
                    className={`aspect-square overflow-hidden border transition-all ${
                      i === imgIdx ? "border-ember" : "border-border opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={product.image} alt="" className={`w-full h-full ${f}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="lg:pt-8">
              <p className="text-[10px] uppercase tracking-[0.5em] text-ember mb-4">
                {product.collection}{product.subcategory ? ` · ${product.subcategory}` : ""}
              </p>
              <h1 className="font-display text-5xl md:text-6xl text-cream leading-[1.05] mb-6">{product.name}</h1>

              <div className="flex items-baseline gap-4 mb-3">
                <span className="font-display text-4xl text-ember">${product.price}</span>
                <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{product.burnHours}h burn time</span>
              </div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-ember/80 mb-8 flex items-center gap-2">
                <Check className="w-3 h-3" /> {product.inStock} in stock · ships in 3–5 days
              </p>

              <div className="gold-divider mb-8" />

              <p className="text-base text-muted-foreground leading-relaxed mb-8">{product.story}</p>

              <p className="text-sm text-cream/90 leading-relaxed mb-10 italic font-display">
                Notes of {product.scent.toLowerCase()}.
              </p>

              <dl className="grid grid-cols-2 gap-y-4 gap-x-8 mb-10 text-sm">
                <SpecRow label="Material" value={product.material.join(", ")} />
                <SpecRow label="Color" value={product.color.join(", ")} />
                <SpecRow label="Height" value={`${product.height} cm`} />
                <SpecRow label="Width × Length" value={`${product.width} × ${product.length} cm`} />
                <SpecRow label="Burn time" value={`${product.burnHours} hours`} />
                <SpecRow label="Wick" value="Crackling wood, single" />
              </dl>

              <div className="flex items-stretch gap-4 mb-8">
                <div className="flex items-center border border-border">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-4 text-muted-foreground hover:text-ember" aria-label="Decrease">
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-10 text-center text-cream tabular-nums">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="px-4 py-4 text-muted-foreground hover:text-ember" aria-label="Increase">
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <button
                  onClick={() => add(product, qty)}
                  className="hidden md:flex flex-1 items-center justify-center bg-cream text-onyx px-8 py-4 text-[11px] uppercase tracking-[0.3em] hover:bg-ember transition-colors duration-500"
                >
                  Add to Bag — ${(product.price * qty).toLocaleString()}
                </button>
              </div>

              <a
                href="https://www.etsy.com/shop/LUMISTEL"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center border border-ember/60 text-ember px-8 py-3.5 text-[11px] uppercase tracking-[0.3em] hover:bg-ember hover:text-onyx transition-colors duration-500 mb-8"
              >
                Buy on Etsy →
              </a>

              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/60">
                <Trust icon={<Truck className="w-4 h-4" />} label="Free shipping" sub="Over $120" />
                <Trust icon={<Flame className="w-4 h-4" />} label="Hand-poured" sub="Small batches" />
                <Trust icon={<ShieldCheck className="w-4 h-4" />} label="Lifetime relight" sub="Free wick service" />
              </div>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <section className="mt-32">
              <div className="flex items-end justify-between mb-12">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.5em] text-ember mb-3">More from {product.collection}</p>
                  <h2 className="font-display text-4xl text-cream">You may also love</h2>
                </div>
                <Link to="/creations" className="hidden md:block text-[11px] uppercase tracking-[0.3em] text-muted-foreground hover:text-ember">
                  View all →
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                {related.map((p) => <ProductCard key={p.id} p={p} />)}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />

      {/* Sticky buy bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-background/90 backdrop-blur-xl border-t border-border/60">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-12 py-4 flex items-center justify-between gap-4">
          <div className="hidden sm:flex items-center gap-4 min-w-0">
            <img src={product.image} alt="" className="w-12 h-12 object-cover bg-onyx" />
            <div className="min-w-0">
              <p className="font-display text-lg text-cream truncate">{product.name.split("—")[0].trim()}</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">${product.price} · in stock</p>
            </div>
          </div>
          <button
            onClick={() => add(product, qty)}
            className="flex-1 sm:flex-none sm:min-w-[280px] bg-cream text-onyx px-8 py-3.5 text-[11px] uppercase tracking-[0.3em] hover:bg-ember transition-colors duration-500"
          >
            Add to Bag — ${(product.price * qty).toLocaleString()}
          </button>
        </div>
      </div>
    </div>
  );
};

const SpecRow = ({ label, value }: { label: string; value: string }) => (
  <div>
    <dt className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-1">{label}</dt>
    <dd className="text-cream">{value}</dd>
  </div>
);

const Trust = ({ icon, label, sub }: { icon: React.ReactNode; label: string; sub: string }) => (
  <div className="text-center">
    <div className="text-ember flex justify-center mb-2">{icon}</div>
    <p className="text-xs text-cream uppercase tracking-[0.2em]">{label}</p>
    <p className="text-[10px] text-muted-foreground mt-0.5">{sub}</p>
  </div>
);

export default ProductDetail;
