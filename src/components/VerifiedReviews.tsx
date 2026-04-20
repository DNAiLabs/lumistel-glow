import r1 from "@/assets/review-1.jpg";
import r2 from "@/assets/review-2.jpg";
import r3 from "@/assets/review-3.jpg";
import r4 from "@/assets/review-4.jpg";
import { Star } from "lucide-react";

const reviews = [
  {
    img: r1,
    name: "Amelia R.",
    location: "Brooklyn, NY",
    source: "Etsy Verified",
    rating: 5,
    quote: "The Medusa lives on my mantel. Guests don't believe it's a candle — and now I almost don't want to burn it.",
  },
  {
    img: r2,
    name: "Hugo P.",
    location: "Paris, FR",
    source: "Faire Wholesale",
    rating: 5,
    quote: "We stock these at the boutique. Our shelves have never looked more considered.",
  },
  {
    img: r3,
    name: "Sasha M.",
    location: "Edinburgh, UK",
    source: "Etsy Verified",
    rating: 5,
    quote: "The book stack is the most thoughtful gift I've ever received — and the cedar scent is divine.",
  },
  {
    img: r4,
    name: "Inés C.",
    location: "Barcelona, ES",
    source: "Direct",
    rating: 5,
    quote: "Used the bouquets as wedding centerpieces. Twelve months later I'm still burning the last one.",
  },
];

const VerifiedReviews = () => (
  <section className="py-32 px-6 lg:px-12">
    <div className="max-w-[1500px] mx-auto">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <p className="text-[10px] uppercase tracking-[0.5em] text-ember mb-4">Verified Proof</p>
        <h2 className="font-display text-5xl md:text-6xl text-cream mb-6 text-balance">
          Lit by collectors, designers and one very particular grandmother.
        </h2>
        <div className="gold-divider w-24 mx-auto" />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {reviews.map((r, i) => (
          <article
            key={i}
            className="group relative bg-card border border-border/50 hover-lift"
          >
            <div className="relative aspect-square overflow-hidden">
              <img src={r.img} alt={`Customer photo by ${r.name}`} loading="lazy" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute top-3 left-3 text-[9px] uppercase tracking-[0.25em] text-ember bg-onyx-deep/80 backdrop-blur px-2.5 py-1 border border-ember/30">
                {r.source}
              </div>
            </div>
            <div className="p-6">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="w-3 h-3 fill-ember text-ember" />
                ))}
              </div>
              <p className="text-sm text-cream leading-relaxed font-display italic mb-4">"{r.quote}"</p>
              <div className="flex items-baseline justify-between text-[10px] uppercase tracking-[0.25em]">
                <span className="text-cream">{r.name}</span>
                <span className="text-muted-foreground">{r.location}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default VerifiedReviews;
