const Footer = () => (
  <footer className="border-t border-border/40 mt-32 px-6 lg:px-12 py-20">
    <div className="max-w-[1500px] mx-auto grid md:grid-cols-4 gap-12">
      <div className="md:col-span-2">
        <h3 className="font-display text-4xl text-cream mb-3">Lumistel</h3>
        <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
          Sculptural candles, hand-poured in small batches. Every piece begins as a drawing,
          becomes a mold, and ends as light in your home.
        </p>
        <p className="text-[11px] uppercase tracking-[0.3em] text-ember mt-6">
          Hand-poured in Los Angeles · Wholesale Available
        </p>
        <div className="flex items-center gap-5 mt-5 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <a href="https://www.etsy.com/shop/LUMISTEL" target="_blank" rel="noopener noreferrer" className="hover:text-ember transition-colors">Etsy</a>
          <a href="https://www.pinterest.com/lumistel_candles/" target="_blank" rel="noopener noreferrer" className="hover:text-ember transition-colors">Pinterest</a>
          <a href="https://www.instagram.com/lumistel_candles/" target="_blank" rel="noopener noreferrer" className="hover:text-ember transition-colors">Instagram</a>
          <a href="mailto:hello@lumistel.com" className="hover:text-ember transition-colors">Wholesale</a>
        </div>
        <div className="gold-divider w-32 mt-8" />
      </div>
      <div>
        <h4 className="text-[10px] uppercase tracking-[0.3em] text-ember mb-4">Atelier</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>Our Story</li>
          <li>The Process</li>
          <li>Sustainability</li>
          <li>Trade & Design</li>
        </ul>
      </div>
      <div>
        <h4 className="text-[10px] uppercase tracking-[0.3em] text-ember mb-4">Care</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>Burn Guide</li>
          <li>Shipping</li>
          <li>Returns</li>
          <li>Contact</li>
        </ul>
      </div>
    </div>
    <div className="max-w-[1500px] mx-auto mt-16 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
      <p>© MMXXIV Lumistel Atelier — All rights reserved</p>
      <p>Made by hand · Poured in small batches</p>
    </div>
  </footer>
);

export default Footer;
