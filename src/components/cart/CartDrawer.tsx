import { Link } from "react-router-dom";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/contexts/CartContext";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";

const CartDrawer = () => {
  const { items, isOpen, close, setQty, remove, subtotal, count } = useCart();
  const shipping = subtotal >= 120 || subtotal === 0 ? 0 : 12;

  return (
    <Sheet open={isOpen} onOpenChange={(v) => !v && close()}>
      <SheetContent side="right" className="w-full sm:max-w-md bg-background border-border/60 p-0 flex flex-col">
        <SheetHeader className="px-6 pt-6 pb-4 border-b border-border/40">
          <SheetTitle className="font-display text-2xl text-cream text-left flex items-baseline justify-between">
            <span>Your Bag</span>
            <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground font-sans">
              {count} {count === 1 ? "piece" : "pieces"}
            </span>
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="w-10 h-10 text-ember/60 mb-4" />
            <p className="font-display text-2xl text-cream mb-2">Your bag is empty</p>
            <p className="text-sm text-muted-foreground mb-8">Begin curating your atelier.</p>
            <Link to="/store" onClick={close} className="bg-cream text-onyx px-8 py-3.5 text-[11px] uppercase tracking-[0.3em] hover:bg-ember transition-colors duration-500">
              Enter the Store
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
              {items.map((line) => (
                <div key={line.product.id} className="flex gap-4 pb-5 border-b border-border/30 last:border-0">
                  <Link to={`/product/${line.product.slug}`} onClick={close} className="shrink-0">
                    <img src={line.product.image} alt={line.product.name} className="w-20 h-24 object-cover bg-onyx" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <Link to={`/product/${line.product.slug}`} onClick={close} className="font-display text-lg text-cream leading-tight hover:text-ember transition-colors">
                        {line.product.name.split("—")[0].trim()}
                      </Link>
                      <button onClick={() => remove(line.product.id)} aria-label="Remove" className="text-muted-foreground hover:text-ember">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-1">{line.product.collection}</p>
                    <div className="flex items-end justify-between mt-3">
                      <div className="flex items-center border border-border/60">
                        <button onClick={() => setQty(line.product.id, line.qty - 1)} className="px-2.5 py-1.5 text-muted-foreground hover:text-ember">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm text-cream tabular-nums">{line.qty}</span>
                        <button onClick={() => setQty(line.product.id, line.qty + 1)} className="px-2.5 py-1.5 text-muted-foreground hover:text-ember">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm text-ember tabular-nums">${(line.product.price * line.qty).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border/40 px-6 py-5 space-y-3 bg-onyx-deep/40">
              <Row label="Subtotal" value={`$${subtotal.toLocaleString()}`} />
              <Row label="Shipping" value={shipping === 0 ? "Complimentary" : `$${shipping}`} muted />
              {shipping > 0 && (
                <p className="text-[10px] text-ember/80 uppercase tracking-[0.2em]">
                  ${(120 - subtotal).toFixed(0)} away from free shipping
                </p>
              )}
              <div className="gold-divider my-2" />
              <Row label="Total" value={`$${(subtotal + shipping).toLocaleString()}`} bold />
              <Link
                to="/checkout"
                onClick={close}
                className="block text-center bg-cream text-onyx px-8 py-4 text-[11px] uppercase tracking-[0.3em] hover:bg-ember transition-colors duration-500 mt-3"
              >
                Proceed to Checkout
              </Link>
              <Link
                to="/store"
                onClick={close}
                className="block text-center text-[11px] uppercase tracking-[0.3em] text-muted-foreground hover:text-ember pt-1"
              >
                Continue browsing
              </Link>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

const Row = ({ label, value, muted, bold }: { label: string; value: string; muted?: boolean; bold?: boolean }) => (
  <div className="flex justify-between text-sm">
    <span className={muted ? "text-muted-foreground text-xs uppercase tracking-[0.2em]" : "text-xs uppercase tracking-[0.2em] text-muted-foreground"}>{label}</span>
    <span className={`tabular-nums ${bold ? "font-display text-xl text-ember" : "text-cream"}`}>{value}</span>
  </div>
);

export default CartDrawer;
