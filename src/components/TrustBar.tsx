import { Instagram } from "lucide-react";

const links = [
  { name: "Instagram", handle: "@lumistel.atelier", url: "https://www.instagram.com/lumistel_candles/" },
  { name: "Pinterest", handle: "lumistel · curated boards", url: "https://www.pinterest.com/lumistel_candles/" },
  { name: "Etsy", handle: "Star Seller · LUMISTEL", url: "https://www.etsy.com/shop/LUMISTEL" },
  { name: "Faire", handle: "Wholesale · Available", url: "https://www.faire.com" },
];

const TrustBar = () => (
  <section className="border-y border-border/40 py-10 px-6 lg:px-12 bg-onyx/40">
    <div className="max-w-[1500px] mx-auto">
      <p className="text-center text-[10px] uppercase tracking-[0.5em] text-muted-foreground mb-8">
        As lit and loved across
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-6">
        {links.map((l) => (
          <a
            key={l.name}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 text-cream hover:text-ember transition-colors duration-500"
          >
            {l.name === "Instagram" && <Instagram className="w-4 h-4" />}
            <div className="flex flex-col">
              <span className="font-display text-xl tracking-wide">{l.name}</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground group-hover:text-ember/70">
                {l.handle}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default TrustBar;
