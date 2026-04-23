import { Link } from "react-router-dom";
import hero from "@/assets/hero-collection.jpg";
import medusa from "@/assets/candle-medusa.jpg";
import puppy from "@/assets/candle-puppy.jpg";
import books from "@/assets/candle-books.jpg";

const featured = [
  { img: medusa, name: "Medusa", tag: "Mythology", slug: "medusa", offset: "translate-y-12" },
  { img: puppy, name: "A Cute Puppy", tag: "Pet", slug: "a-cute-puppy", offset: "" },
  { img: books, name: "Vintage Books", tag: "Library", slug: "vintage-book-set", offset: "translate-y-20" },
];

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-20 overflow-hidden vignette grain">
      <div className="absolute inset-0">
        <img
          src={hero}
          alt="Lumistel sculptural candle collection"
          className="w-full h-full object-cover opacity-60 animate-slow-pan"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/70" />
      </div>

      <div className="relative max-w-[1500px] mx-auto px-6 lg:px-12 pt-24 pb-32 grid lg:grid-cols-12 gap-12 items-center min-h-[calc(100vh-5rem)]">
        <div className="lg:col-span-6 space-y-8 animate-fade-up">
          <p className="text-[10px] uppercase tracking-[0.5em] text-ember">Volume I — The Sculpted Light</p>
          <h1 className="font-display text-6xl md:text-7xl lg:text-8xl leading-[0.95] text-cream text-balance">
            Light, but <em className="text-ember">made</em> by hand.
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-md leading-relaxed">
            Sculptural candles cast from clay, poured in beeswax and soy, finished
            with gold leaf. Each piece is an object first — a flame, second.
          </p>
          <div className="flex items-center gap-6 pt-4">
            <Link
              to="/store"
              className="group inline-flex items-center gap-3 bg-cream text-onyx px-8 py-4 text-[11px] uppercase tracking-[0.3em] hover:bg-ember transition-all duration-500"
            >
              Enter the Store
              <span className="w-0 group-hover:w-8 h-px bg-onyx transition-all duration-500" />
            </Link>
            <Link
              to="/creations"
              className="text-[11px] uppercase tracking-[0.3em] text-cream border-b border-ember/40 pb-1 hover:border-ember transition-colors"
            >
              Browse Creations
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-3 gap-3 lg:gap-4">
          {featured.map((p, i) => (
            <Link
              key={p.name}
              to={`/product/${p.slug}`}
              className={`group block ${p.offset} animate-fade-up`}
              style={{ animationDelay: `${0.3 + i * 0.15}s` }}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-onyx product-shadow">
                <img
                  src={p.img}
                  alt={p.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-onyx-deep/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-[9px] uppercase tracking-[0.3em] text-ember">{p.tag}</p>
                  <p className="font-display text-lg text-cream mt-1">{p.name}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.5em] text-muted-foreground animate-pulse">
        Scroll
      </div>
    </section>
  );
};

export default Hero;
