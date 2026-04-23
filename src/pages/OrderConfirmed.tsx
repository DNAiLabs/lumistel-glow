import { Link } from "react-router-dom";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { SEO } from "@/lib/seo";
import { Check } from "lucide-react";

const OrderConfirmed = () => (
  <div className="min-h-screen bg-background">
    <SEO title="Order Confirmed — Lumistel" description="Thank you for your Lumistel order." />
    <Nav />
    <main className="pt-40 pb-32 px-6 lg:px-12">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-16 h-16 rounded-full border-2 border-ember mx-auto mb-8 flex items-center justify-center ember-glow">
          <Check className="w-7 h-7 text-ember" />
        </div>
        <p className="text-[10px] uppercase tracking-[0.5em] text-ember mb-4">Order Received</p>
        <h1 className="font-display text-5xl md:text-6xl text-cream mb-6">Thank you.</h1>
        <p className="text-muted-foreground text-lg leading-relaxed mb-3">
          Your order is being prepared in the atelier. A confirmation will arrive in your inbox within minutes.
        </p>
        <p className="text-xs text-muted-foreground/70 mb-12">
          Each piece is hand-poured to order — please allow 3–5 days for finishing before shipment.
        </p>
        <div className="gold-divider mb-12 max-w-xs mx-auto" />
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/store" className="bg-cream text-onyx px-8 py-4 text-[11px] uppercase tracking-[0.3em] hover:bg-ember transition-colors duration-500">
            Browse the Store
          </Link>
          <Link to="/" className="px-8 py-4 text-[11px] uppercase tracking-[0.3em] text-cream border border-border hover:border-ember transition-colors">
            Return Home
          </Link>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default OrderConfirmed;
