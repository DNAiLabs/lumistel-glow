import { Link, useLocation } from "react-router-dom";
import { Search, ShoppingBag, User } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/store", label: "Store" },
  { to: "/creations", label: "Creations" },
  { to: "/club", label: "The Club" },
  { to: "/journal", label: "Journal" },
];

const Nav = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-700",
        scrolled ? "bg-background/85 backdrop-blur-xl border-b border-border/40" : "bg-transparent"
      )}
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        <nav className="hidden md:flex items-center gap-10 flex-1 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          {links.slice(0, 2).map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={cn(
                "hover:text-ember transition-colors duration-500",
                pathname.startsWith(l.to) && "text-cream"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link to="/" className="flex flex-col items-center group">
          <span className="font-display text-3xl tracking-[0.15em] text-cream group-hover:text-ember transition-colors duration-500">
            LUMISTEL
          </span>
          <span className="text-[9px] uppercase tracking-[0.5em] text-muted-foreground mt-0.5">
            Atelier · est. MMXXIV
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10 flex-1 justify-end text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          {links.slice(2).map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={cn(
                "hover:text-ember transition-colors duration-500",
                pathname.startsWith(l.to) && "text-cream"
              )}
            >
              {l.label}
            </Link>
          ))}
          <div className="flex items-center gap-5 pl-4 border-l border-border/40">
            <button aria-label="Search"><Search className="w-4 h-4 hover:text-ember transition-colors" /></button>
            <button aria-label="Account"><User className="w-4 h-4 hover:text-ember transition-colors" /></button>
            <button aria-label="Cart" className="relative">
              <ShoppingBag className="w-4 h-4 hover:text-ember transition-colors" />
              <span className="absolute -top-1.5 -right-2 text-[9px] text-ember">2</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Nav;
