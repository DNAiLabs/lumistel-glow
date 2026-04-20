import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { ChevronDown } from "lucide-react";

const Store = () => (
  <div className="min-h-screen bg-background">
    <Nav />
    <header className="pt-32 pb-12 px-6 lg:px-12 border-b border-border/40">
      <div className="max-w-[1500px] mx-auto">
        <p className="text-[10px] uppercase tracking-[0.5em] text-ember mb-4">Shop the Atelier</p>
        <h1 className="font-display text-6xl md:text-7xl text-cream mb-3">Store</h1>
        <p className="text-muted-foreground max-w-xl">Every piece, hand-poured and ready to ship within 48 hours.</p>
      </div>
    </header>
    <div className="max-w-[1500px] mx-auto px-6 lg:px-12 py-12">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/40">
        <p className="text-xs text-muted-foreground uppercase tracking-[0.25em]">{products.length} pieces</p>
        <button className="text-xs uppercase tracking-[0.25em] text-cream flex items-center gap-2">
          Sort: Curated <ChevronDown className="w-3 h-3" />
        </button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
        {products.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
    <Footer />
  </div>
);

export default Store;
