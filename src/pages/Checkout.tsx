import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";
import { SEO } from "@/lib/seo";
import { toast } from "@/hooks/use-toast";
import { Lock, CreditCard, ShieldCheck, Truck } from "lucide-react";

const Checkout = () => {
  const { items, subtotal, clear } = useCart();
  const nav = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) return <Navigate to="/store" replace />;

  const shipping = subtotal >= 120 ? 0 : 12;
  const tax = +(subtotal * 0.08).toFixed(2);
  const total = subtotal + shipping + tax;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast({
        title: "Order received",
        description: "Connect Shopify or Stripe to start accepting live payments. Your order details are ready.",
      });
      clear();
      setSubmitting(false);
      nav("/order-confirmed");
    }, 900);
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Secure Checkout — Lumistel Atelier"
        description="Complete your Lumistel candle order with secure checkout. Free shipping on orders over $120. Hand-poured artisan candles."
      />
      <Nav />
      <main className="pt-32 pb-24 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-12">
            <p className="text-[10px] uppercase tracking-[0.5em] text-ember mb-3">Step 02 of 02</p>
            <h1 className="font-display text-5xl md:text-6xl text-cream">Checkout</h1>
          </div>

          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16">
            {/* Form */}
            <form onSubmit={onSubmit} className="space-y-10">
              <Section step="01" title="Contact">
                <Field label="Email" name="email" type="email" placeholder="you@domain.com" required />
                <label className="flex items-center gap-2 text-xs text-muted-foreground mt-3">
                  <input type="checkbox" defaultChecked className="accent-ember" /> Email me about new pieces & studio releases
                </label>
              </Section>

              <Section step="02" title="Shipping address">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="First name" name="fname" required />
                  <Field label="Last name" name="lname" required />
                </div>
                <Field label="Address" name="addr" required />
                <Field label="Apartment, suite (optional)" name="addr2" />
                <div className="grid grid-cols-3 gap-4">
                  <Field label="City" name="city" required />
                  <Field label="State" name="state" required />
                  <Field label="ZIP" name="zip" required />
                </div>
                <Field label="Phone" name="phone" type="tel" required />
              </Section>

              <Section step="03" title="Payment">
                <div className="border border-ember/40 bg-ember/5 px-4 py-3 mb-4 flex items-center gap-3">
                  <Lock className="w-3.5 h-3.5 text-ember" />
                  <p className="text-[11px] uppercase tracking-[0.2em] text-cream">All transactions are encrypted</p>
                </div>
                <Field label="Card number" name="card" placeholder="1234 1234 1234 1234" required icon={<CreditCard className="w-4 h-4" />} />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Expiry (MM/YY)" name="exp" required />
                  <Field label="CVC" name="cvc" required />
                </div>
                <Field label="Name on card" name="cardname" required />
              </Section>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-cream text-onyx px-8 py-5 text-[11px] uppercase tracking-[0.3em] hover:bg-ember transition-colors duration-500 disabled:opacity-60"
              >
                {submitting ? "Processing…" : `Complete Order — $${total.toLocaleString()}`}
              </button>

              <div className="flex items-center justify-center gap-6 pt-4">
                <Trust icon={<ShieldCheck className="w-3.5 h-3.5" />} label="Secure checkout" />
                <Trust icon={<Truck className="w-3.5 h-3.5" />} label="Insured shipping" />
                <Trust icon={<Lock className="w-3.5 h-3.5" />} label="SSL encrypted" />
              </div>
            </form>

            {/* Order summary */}
            <aside className="lg:sticky lg:top-28 self-start bg-onyx/40 border border-border/40 p-6 lg:p-8">
              <h2 className="font-display text-2xl text-cream mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6 max-h-80 overflow-y-auto pr-2">
                {items.map((line) => (
                  <div key={line.product.id} className="flex gap-3 pb-4 border-b border-border/30 last:border-0">
                    <div className="relative shrink-0">
                      <img src={line.product.image} alt={line.product.name} className="w-16 h-20 object-cover bg-onyx" />
                      <span className="absolute -top-1.5 -right-1.5 bg-ember text-onyx text-[9px] w-5 h-5 flex items-center justify-center rounded-full tabular-nums">{line.qty}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-base text-cream leading-tight truncate">{line.product.name.split("—")[0].trim()}</p>
                      <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{line.product.collection}</p>
                    </div>
                    <span className="text-sm text-ember tabular-nums">${(line.product.price * line.qty).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 text-sm">
                <Row label="Subtotal" value={`$${subtotal.toLocaleString()}`} />
                <Row label="Shipping" value={shipping === 0 ? "Free" : `$${shipping}`} />
                <Row label="Estimated tax" value={`$${tax.toLocaleString()}`} />
                <div className="gold-divider my-3" />
                <Row label="Total" value={`$${total.toLocaleString()}`} bold />
              </div>

              <Link to="/store" className="block text-center text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-ember mt-6">
                ← Continue browsing
              </Link>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

const Section = ({ step, title, children }: { step: string; title: string; children: React.ReactNode }) => (
  <section>
    <div className="flex items-baseline gap-3 mb-5">
      <span className="text-[10px] uppercase tracking-[0.4em] text-ember">{step}</span>
      <h2 className="font-display text-2xl text-cream">{title}</h2>
    </div>
    <div className="space-y-4">{children}</div>
  </section>
);

const Field = ({ label, icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; icon?: React.ReactNode }) => (
  <label className="block">
    <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-1.5 block">{label}</span>
    <div className="relative">
      <input
        {...props}
        className="w-full bg-onyx-deep/60 border border-border/60 focus:border-ember outline-none px-4 py-3.5 text-cream placeholder-muted-foreground/50 text-sm transition-colors"
      />
      {icon && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>}
    </div>
  </label>
);

const Row = ({ label, value, bold }: { label: string; value: string; bold?: boolean }) => (
  <div className="flex justify-between">
    <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
    <span className={`tabular-nums ${bold ? "font-display text-xl text-ember" : "text-cream"}`}>{value}</span>
  </div>
);

const Trust = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
    <span className="text-ember">{icon}</span> {label}
  </div>
);

export default Checkout;
