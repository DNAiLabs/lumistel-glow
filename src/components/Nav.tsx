import { Link, useLocation } from "react-router-dom";
import { Search, ShoppingBag, User } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";

const links = [
  { to: "/store", label: "Store" },
  { to: "/creations", label: "Creations" },
  { to: "/club", label: "The Club" },
  { to: "/journal", label: "Journal" },
];

const Nav = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const { count, open } = useCart();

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
        scrolled
          ? "bg-background/70 backdrop-blur-md border-b border-border/40"
          : "bg-background/30 backdrop-blur-md"
      )}
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-4">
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

        <Link to="/" className="flex flex-col items-center group shrink-0">
          <span className="font-display text-2xl md:text-3xl tracking-[0.15em] text-cream group-hover:text-ember transition-colors duration-500">
            LUMISTEL
          </span>
          <span className="hidden md:block text-[9px] uppercase tracking-[0.5em] text-muted-foreground mt-0.5">
            Atelier · est. MMXXIV
          </span>
        </Link>

        <div className="flex md:flex-1 items-center justify-end gap-6 md:gap-10 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          <nav className="hidden md:flex items-center gap-10">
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
          </nav>
          <div className="flex items-center gap-5 md:pl-4 md:border-l md:border-border/40">
            <button aria-label="Search" className="hidden sm:block"><Search className="w-4 h-4 hover:text-ember transition-colors" /></button>
            <Link to="/store" aria-label="Account" className="hidden sm:block md:hidden text-[11px]">Store</Link>
            <button aria-label="Account" className="hidden sm:block"><User className="w-4 h-4 hover:text-ember transition-colors" /></button>
            <button aria-label="Cart" className="relative" onClick={open}>
              <ShoppingBag className="w-5 h-5 hover:text-ember transition-colors" />
              {count > 0 && (
                <span className="absolute -top-2 -right-2 text-[9px] text-onyx bg-ember w-4 h-4 rounded-full flex items-center justify-center tabular-nums">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Nav;
